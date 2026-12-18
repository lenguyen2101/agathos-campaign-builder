/* Agathos redesign concept: shared runtime for the redesign-*.html pages.

   Each page keeps its markup as a template in <script type="text/html" id="rd-page">
   and its state in a small class (assets/redesign-<page>.js). No build step, no
   dependencies, works from file:// and from any static server.

   Template syntax
     {{name}}  {{item.name}}          text, or a whole attribute value, taken from renderVals()
     <rd-if value="{{cond}}">…</rd-if>
     <rd-for list="{{items}}" as="it">…</rd-for>
     onClick="{{fn}}"                 click handler
     onChange="{{fn}}"                input handler (text fields: every keystroke, checkboxes: on change)
     ref="{{fn}}"                     called with the element after every render

   A page
     class HomePage extends RD.Page { renderVals() { return {...}; } }
     RD.mount(HomePage);
   this.setState({...}) re-renders. The live DOM is patched in place, so focus,
   carets and CSS transitions survive a render.

   Responsive
     At or below RD.MOBILE_MAX px the root element gets class "m" (the mobile layout,
     written as ".agx.m …" rules) and RD.isMobile() is true. The desktop layout is a
     fixed 1200px column, so between the two breakpoints it is scaled down to fit. */
(function (global) {
  'use strict';

  var MOBILE_MAX = 820;
  var DESKTOP_MIN = 1280;
  var mq = global.matchMedia ? global.matchMedia('(max-width: ' + MOBILE_MAX + 'px)') : null;
  var mounted = [];

  function isMobile() { return !!(mq && mq.matches); }

  function query(name) {
    var m = new RegExp('[?&]' + name + '=([^&#]*)').exec(global.location.search || '');
    return m ? decodeURIComponent(m[1].replace(/\+/g, ' ')) : '';
  }

  /* ---------- template to HTML string ---------- */

  var EVENT_ATTR = { onClick: 'data-rd-click', onChange: 'data-rd-input', ref: 'data-rd-ref' };

  function get(scope, path) {
    path = path.trim();
    if (path === 'true') return true;
    if (path === 'false') return false;
    var parts = path.split('.'), v = scope;
    for (var i = 0; i < parts.length; i++) { if (v == null) return undefined; v = v[parts[i]]; }
    return v;
  }

  function escText(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;'); }
  function escAttr(s) { return String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;'); }

  function subst(s, scope, reg) {
    s = s.replace(/\s([\w-]+)="\{\{([^}]+)\}\}"/g, function (m, attr, hole) {
      var v = get(scope, hole);
      if (typeof v === 'function') {
        if (!EVENT_ATTR[attr]) return '';
        reg.push(v);
        return ' ' + EVENT_ATTR[attr] + '="' + (reg.length - 1) + '"';
      }
      if (v === undefined || v === null) return '';
      if (typeof v === 'boolean') {
        if (/^aria-/.test(attr)) return ' ' + attr + '="' + v + '"';
        return v ? ' ' + attr : '';
      }
      return ' ' + attr + '="' + escAttr(v) + '"';
    });
    return s.replace(/\{\{([^}]+)\}\}/g, function (m, hole) {
      var v = get(scope, hole);
      return v == null || typeof v === 'function' ? '' : escText(v);
    });
  }

  function renderTemplate(t, scope, reg) {
    var out = '', pos = 0, open = /<(rd-for|rd-if)\b([^>]*)>/g;
    for (;;) {
      open.lastIndex = pos;
      var m = open.exec(t);
      if (!m) { out += subst(t.slice(pos), scope, reg); break; }
      out += subst(t.slice(pos, m.index), scope, reg);
      var tag = m[1], depth = 1, end = -1, mm;
      var any = new RegExp('<(/?)' + tag + '\\b[^>]*>', 'g');
      any.lastIndex = open.lastIndex;
      while ((mm = any.exec(t))) { depth += mm[1] ? -1 : 1; if (depth === 0) { end = mm.index; break; } }
      if (end < 0) throw new Error('RD: unclosed <' + tag + '>');
      var inner = t.slice(open.lastIndex, end);
      if (tag === 'rd-for') {
        var list = get(scope, /list="\{\{([^}]+)\}\}"/.exec(m[2])[1]) || [];
        var as = /as="(\w+)"/.exec(m[2])[1];
        for (var i = 0; i < list.length; i++) {
          var child = Object.create(scope);
          child[as] = list[i];
          out += renderTemplate(inner, child, reg);
        }
      } else if (get(scope, /value="\{\{([^}]+)\}\}"/.exec(m[2])[1])) {
        out += renderTemplate(inner, scope, reg);
      }
      pos = any.lastIndex;
    }
    return out;
  }

  /* ---------- patch the live DOM towards a freshly rendered tree ---------- */

  /* Every element of a page template gets a data-k number when the page mounts, so a
     rendered element can always be matched to the one it was in the previous render. */
  function stamp(tpl) {
    var n = 0;
    return tpl.replace(/<([a-zA-Z][\w-]*)(?=[\s>\/])/g, function (m, tag) {
      return tag === 'rd-if' || tag === 'rd-for' ? m : m + ' data-k="' + (n++) + '"';
    });
  }

  function same(a, b) {
    if (a.nodeType !== b.nodeType || a.nodeName !== b.nodeName) return false;
    return a.nodeType !== 1 || a.getAttribute('data-k') === b.getAttribute('data-k');
  }

  function syncAttrs(a, b) {
    var i, at = b.attributes;
    for (i = 0; i < at.length; i++) {
      if (a.getAttribute(at[i].name) !== at[i].value) a.setAttribute(at[i].name, at[i].value);
    }
    at = a.attributes;
    for (i = at.length - 1; i >= 0; i--) {
      if (!b.hasAttribute(at[i].name)) a.removeAttribute(at[i].name);
    }
    if (a.tagName === 'INPUT') {
      if (a.type === 'checkbox' || a.type === 'radio') {
        var c = b.hasAttribute('checked');
        if (a.checked !== c) a.checked = c;
      } else {
        var v = b.getAttribute('value') || '';
        if (a.value !== v) a.value = v;
      }
    }
  }

  function morphChildren(a, b) {
    var ac = a.firstChild, bc = b.firstChild, nextB, gone;
    while (bc) {
      nextB = bc.nextSibling;
      if (ac && same(ac, bc)) { morph(ac, bc); ac = ac.nextSibling; }
      else {
        /* A block before this one appeared or went away: find the element this one was
           in the last render, so fields keep their node (and their focus and caret). */
        var hit = null, probe = ac;
        if (bc.nodeType === 1) {
          for (; probe; probe = probe.nextSibling) {
            if (probe.nodeType === 1 && same(probe, bc)) { hit = probe; break; }
          }
        }
        if (hit) {
          while (ac !== hit) { gone = ac; ac = ac.nextSibling; a.removeChild(gone); }
          morph(ac, bc);
          ac = ac.nextSibling;
        } else a.insertBefore(bc, ac);
      }
      bc = nextB;
    }
    while (ac) { gone = ac; ac = ac.nextSibling; a.removeChild(gone); }
  }

  function morph(a, b) {
    if (a.nodeType !== 1) { if (a.nodeValue !== b.nodeValue) a.nodeValue = b.nodeValue; return; }
    syncAttrs(a, b);
    morphChildren(a, b);
  }

  /* ---------- pages ---------- */

  function Logic() { this.state = undefined; }
  Logic.prototype.setState = function (patch) {
    var prev = this.state || {};
    this.state = Object.assign({}, prev, typeof patch === 'function' ? patch(prev) : patch);
    if (this._render) this._render();
  };
  Logic.prototype.renderVals = function () { return {}; };

  /* Shared by every redesign page: the mobile menu and the sample season list. */
  class Page extends Logic {
    navVals() {
      const open = !!(this.state && this.state.menuOpen);
      return { menuOpen: open, toggleMenu: () => this.setState({ menuOpen: !open }) };
    }
    seasonData() {
      return [
        { n: 1, name: 'Immediate relief', status: 'open', line: 'Open now · Aug to Dec 2026', when: 'August to December 2026', label: 'Open now', meta: 'S$17,417 raised · 65 gifts' },
        { n: 2, name: 'Recovery and rebuilding', status: 'next', line: 'Opens January 2027', when: 'Opens January 2027', label: 'Opens January 2027', meta: '65 supporters carry over' },
        { n: 3, name: 'Safe water for every village', status: 'plan', line: 'Planned for mid 2027', when: 'Planned for mid 2027', label: 'Planned', meta: 'Mid 2027' },
        { n: 4, name: 'Back to school', status: 'plan', line: 'Planned for late 2027', when: 'Planned for late 2027', label: 'Planned', meta: 'Late 2027' },
        { n: 5, name: 'Livelihoods', status: 'plan', line: 'Planned for 2028', when: 'Planned for 2028', label: 'Planned', meta: '2028' },
        { n: 6, name: 'Ready for the next monsoon', status: 'plan', line: 'Planned for 2028', when: 'Planned for 2028', label: 'Planned', meta: '2028' }
      ];
    }
  }

  function mount(PageClass, opts) {
    opts = opts || {};
    var root = document.getElementById(opts.root || 'rd-app');
    var tpl = stamp(document.getElementById(opts.template || 'rd-page').textContent);
    var page = new PageClass();
    var reg = [], busy = false, again = false;

    function render() {
      if (busy) { again = true; return; }
      busy = true;
      try {
        var nextReg = [];
        var holder = document.createElement('div');
        holder.innerHTML = renderTemplate(tpl, page.renderVals(), nextReg);
        var top = holder.firstElementChild;
        if (top) top.classList.toggle('m', isMobile());
        morphChildren(root, holder);
        reg = nextReg;
        var refs = root.querySelectorAll('[data-rd-ref]');
        for (var i = 0; i < refs.length; i++) {
          var fn = reg[refs[i].getAttribute('data-rd-ref')];
          if (fn) fn(refs[i]);
        }
      } finally { busy = false; }
      if (again) { again = false; render(); }
    }

    function fit() {
      var w = document.documentElement.clientWidth;
      var z = !isMobile() && w < DESKTOP_MIN ? w / DESKTOP_MIN : 1;
      root.style.zoom = z === 1 ? '' : String(z);
    }

    root.addEventListener('click', function (e) {
      var t = e.target && e.target.closest ? e.target : e.target && e.target.parentNode;
      if (!t || !t.closest) return;
      var el = t.closest('[data-rd-click]');
      if (el && root.contains(el)) {
        var fn = reg[el.getAttribute('data-rd-click')];
        if (fn) fn(e);
      }
      var link = t.closest('a[href="#"]');
      if (link && root.contains(link)) e.preventDefault();
    });

    function field(e) {
      var el = e.target;
      if (!el || !el.getAttribute) return;
      var id = el.getAttribute('data-rd-input');
      if (id == null) return;
      var toggle = el.type === 'checkbox' || el.type === 'radio';
      if ((e.type === 'change') !== toggle) return;
      var fn = reg[id];
      if (fn) fn(e);
    }
    root.addEventListener('input', field);
    root.addEventListener('change', field);

    page._render = render;
    mounted.push({ render: render, fit: fit });
    fit();
    render();
    return page;
  }

  function refresh() { for (var i = 0; i < mounted.length; i++) { mounted[i].fit(); mounted[i].render(); } }
  if (mq) {
    if (mq.addEventListener) mq.addEventListener('change', refresh);
    else if (mq.addListener) mq.addListener(refresh);
  }
  global.addEventListener('resize', function () { for (var i = 0; i < mounted.length; i++) mounted[i].fit(); });

  global.RD = {
    MOBILE_MAX: MOBILE_MAX,
    DESKTOP_MIN: DESKTOP_MIN,
    Logic: Logic,
    Page: Page,
    mount: mount,
    isMobile: isMobile,
    query: query,
    render: renderTemplate
  };
})(window);
