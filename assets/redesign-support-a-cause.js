/* Agathos redesign concept: Support a Cause page logic. Markup: redesign-support-a-cause.html. Data: window.AGX.
   Filters, URL parameters and resets follow agathos.be/support-a-cause:
   - switching tab resets that tab's filters and drops the other tab's parameters
   - status or country change resets the category; any filter change goes back to the first page
   - 6 cards a page, "Load More" adds the next 6
   Category chips: desktop shows the chips that fit on one line plus "+N more" (the rest open in an
   All Categories panel); a selected chip that would be hidden takes the last visible place, as the
   live mobile row does.
   Phones follow the live mobile page: chips wrap to at most 3 lines plus "+N more", which opens an
   All Categories bottom sheet (picking a chip closes it); the Status / Country row sits under the chips. */
(function () {
  'use strict';

  const A = window.AGX;
  const L = A.causeLabels;
  const SIZE = 6;
  const CARDS = '.sc-grid .pcard, .sc-grid .ocard';
  const STATUS = [{ value: 'ONGOING', label: 'Ongoing' }, { value: 'COMPLETED', label: 'Completed' }];
  const P_COUNTRIES = [{ value: 'ALL', label: 'All' }].concat(
    Array.from(new Set(A.projects.map(p => p.country).filter(Boolean))).sort().map(c => ({ value: c, label: c })));
  const O_COUNTRIES = [{ value: 'ALL', label: 'All' }].concat(
    Object.keys(A.orgIdsByCountry).map(k => ({ value: k, label: A.orgIdsByCountry[k].name }))
      .sort((a, b) => a.label.localeCompare(b.label)));
  const P_DEFAULTS = { pStatus: 'ONGOING', pCat: 'ALL', pCountry: 'ALL', pPage: 0 };
  const O_DEFAULTS = { oCat: 'ALL', oCountry: 'ALL', oPage: 0 };

  const int = v => { const n = parseInt(v, 10); return isNaN(n) || n < 0 ? 0 : n; };

  function fromUrl() {
    const q = RD.query;
    return {
      tab: q('tab') === 'organizations' ? 'organizations' : 'projects',
      pStatus: q('projectStatus') === 'COMPLETED' ? 'COMPLETED' : 'ONGOING',
      pCat: q('projectCategory') || 'ALL',
      pCountry: q('projectCountry') || 'ALL',
      pPage: int(q('projectPage')),
      oCat: q('organizationCategory') || 'ALL',
      oCountry: q('organizationCountry') || 'ALL',
      oPage: 0,
      modal: false,
      cats: false,
      sel: '',
      q: '',
      fit: null
    };
  }

  function toUrl(s) {
    const p = new URLSearchParams();
    p.set('tab', s.tab);
    if (s.tab === 'projects') {
      p.set('projectStatus', s.pStatus);
      p.set('projectCategory', s.pCat);
      p.set('projectCountry', s.pCountry);
      p.set('projectPage', String(s.pPage));
    } else {
      p.set('organizationCategory', s.oCat);
      p.set('organizationCountry', s.oCountry);
      p.set('organizationPage', String(s.oPage));
    }
    const url = location.pathname + '?' + p.toString();
    if (url !== location.pathname + location.search) history.replaceState(null, '', url);
  }

  function chip(key, label, count, active, pick) {
    return { key: key, label: label, count: count, on: key === active, all: key === 'ALL',
      icon: key === 'ALL' ? '' : AGXCards.causeIcon(key), pick: () => pick(key) };
  }

  const labelOf = (opts, v) => (opts.find(o => o.value === v) || opts[0]).label;

  /* How many lines a row of widths takes when wrapped at width w. */
  function lines(ws, w, gap) {
    let n = 1, x = -1;
    ws.forEach(v => { if (x < 0) x = v; else if (x + gap + v > w) { n++; x = v; } else x += gap + v; });
    return n;
  }

  /* The live site's fitting rule: the most leading chips that fit in maxLines with a "+N more"
     chip after them; a selected chip past that point replaces the last one shown. */
  function fitChips(keys, widths, w, gap, maxLines, moreW, selected) {
    if (!keys.length || w <= 0 || widths.length !== keys.length) return keys;
    const withMore = (idx) => {
      const ws = idx.map(i => widths[i]);
      return lines(idx.length < keys.length ? ws.concat(moreW) : ws, w, gap);
    };
    const all = keys.map((k, i) => i);
    if (lines(widths, w, gap) <= maxLines) return keys;
    const pick = (m) => {
      const idx = all.slice(0, m);
      const si = keys.indexOf(selected);
      if (m > 0 && si >= m) idx[m - 1] = si;
      return idx;
    };
    let m = 0;
    while (m < keys.length && withMore(pick(m + 1)) <= maxLines) m++;
    while (m > 0 && withMore(pick(m)) > maxLines) m--;
    return pick(m).map(i => keys[i]);
  }

  class SupportPage extends RD.Page {
    constructor() {
      super();
      this.state = fromUrl();
      document.addEventListener('keydown', e => {
        if (this.state.sel) {
          if (e.key === 'Escape' || e.key === 'Tab') { e.preventDefault(); this.closeSel(); return; }
          const input = document.querySelector('.fq');
          const opts = Array.prototype.slice.call(document.querySelectorAll('.fmenu .fopt'));
          if (e.key === 'Enter' && input && document.activeElement === input) {
            e.preventDefault();
            if (opts[0]) opts[0].click();
            return;
          }
          if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return;
          e.preventDefault();
          const i = opts.indexOf(document.activeElement);
          if (e.key === 'ArrowUp' && i <= 0 && input) { input.focus(); return; }
          const n = e.key === 'ArrowDown' ? Math.min(opts.length - 1, i + 1) : Math.max(0, i - 1);
          if (opts[n]) opts[n].focus();
          return;
        }
        if (e.key !== 'Escape') return;
        if (this.state.cats) this.setState({ cats: false });
        else if (this.state.modal) this.setState({ modal: false });
      });
      let raf = 0;
      window.addEventListener('resize', () => {
        cancelAnimationFrame(raf);
        raf = requestAnimationFrame(() => this.setState({}));
      });
    }

    chipsRef(el, chips, selected, sig) {
      const box = el.parentNode;
      const meas = box.querySelector('.fmeasure');
      if (!meas) return;
      const w = box.getBoundingClientRect().width;
      const cs = meas.querySelectorAll('.fchip:not(.fmore)');
      const more = meas.querySelector('.fmore');
      const widths = Array.prototype.map.call(cs, c => c.getBoundingClientRect().width);
      const gap = parseFloat(getComputedStyle(el).columnGap) || 8;
      const maxLines = RD.isMobile() ? 3 : 1;
      const keys = fitChips(chips.map(c => c.key), widths, w, gap, maxLines, more ? more.getBoundingClientRect().width : 0, selected);
      const fit = { sig: sig, keys: keys.join('|') };
      const old = this.state.fit;
      if (!old || old.sig !== fit.sig || old.keys !== fit.keys) this.setState({ fit: fit });
    }

    go(patch) {
      this.setState(patch);
      toUrl(this.state);
    }

    closeSel() {
      this.refocus = this.state.sel;
      this.setState({ sel: '', q: '' });
    }

    /* A freshly opened menu moves focus to its selected option, as a native select does;
       a searchable one (Country, as on agathos.be) puts the caret in its field instead. */
    menuRef(el, search) {
      if (this.menuEl === el) return;
      this.menuEl = el;
      if (search) return;
      (el.querySelector('[aria-selected="true"]') || el.querySelector('.fopt')).focus();
    }

    qRef(el) {
      if (this.qEl === el) return;
      this.qEl = el;
      el.focus();
    }

    projects(s) {
      return A.projects.filter(p => p.status === s.pStatus &&
        (s.pCat === 'ALL' || p.causes.indexOf(s.pCat) >= 0) &&
        (s.pCountry === 'ALL' || p.country === s.pCountry));
    }

    orgs(s) {
      const cat = s.oCat === 'ALL' ? null : new Set(A.orgIdsByCause[s.oCat] || []);
      const where = s.oCountry === 'ALL' ? null : new Set((A.orgIdsByCountry[s.oCountry] || { ids: [] }).ids);
      return A.orgs.filter(o => (!cat || cat.has(o.id)) && (!where || where.has(o.id)));
    }

    orgCauseCounts(s) {
      if (s.oCountry === 'ALL') return A.orgCauseCounts;
      const where = new Set((A.orgIdsByCountry[s.oCountry] || { ids: [] }).ids);
      return A.orgCauseCounts
        .map(c => ({ causeName: c.causeName, projectCount: (A.orgIdsByCause[c.causeName] || []).filter(id => where.has(id)).length }))
        .filter(c => c.projectCount > 0);
    }

    renderVals() {
      const s = this.state;
      const isProjects = s.tab === 'projects';
      const pickP = k => this.go({ pCat: k, pPage: 0, cats: false });
      const pickO = k => this.go({ oCat: k, oPage: 0, cats: false });

      const pAll = isProjects ? this.projects(s) : [];
      const pShown = pAll.slice(0, (s.pPage + 1) * SIZE);
      const oAll = isProjects ? [] : this.orgs(s);
      const oShown = oAll.slice(0, (s.oPage + 1) * SIZE);

      const cat = isProjects ? s.pCat : s.oCat;
      const pick = isProjects ? pickP : pickO;
      const counts = isProjects ? (A.projectCauseCounts[s.pStatus] || []) : this.orgCauseCounts(s);
      const chips = [chip('ALL', 'All Categories', 0, cat, pick)].concat(
        counts.filter(c => L[c.causeName]).map(c => chip(c.causeName, L[c.causeName], c.projectCount, cat, pick)));
      const mobile = RD.isMobile();
      const sig = [s.tab, s.pStatus, s.pCountry, s.oCountry, cat, mobile ? 'm' : 'd'].join('|');
      const fit = s.fit && s.fit.sig === sig ? s.fit.keys.split('|') : null;
      const chipsShown = fit ? chips.filter(c => fit.indexOf(c.key) >= 0) : chips;
      const catsOpen = !!s.cats && chips.length > chipsShown.length;

      const sel = (key, cap, opts, v, def, pickSel, search) => {
        const open = s.sel === key;
        const searching = open && !!search;
        const typed = searching ? s.q.trim().toLowerCase() : '';
        const shown = typed ? opts.filter(o => o.label.toLowerCase().indexOf(typed) >= 0) : opts;
        const cls = v === def ? 'fpill' : 'fpill on';
        return {
          cap: cap,
          value: labelOf(opts, v),
          cls: cls,
          qcls: cls + ' fq-on',
          open: open,
          searching: searching,
          btn: !searching,
          query: searching ? s.q : '',
          onQuery: e => this.setState({ q: e.target.value }),
          qRef: el => this.qRef(el),
          none: shown.length === 0,
          toggle: () => this.setState({ sel: open ? '' : key, q: '', cats: false }),
          close: () => this.closeSel(),
          pillRef: el => { if (this.refocus === key) { this.refocus = null; el.focus(); } },
          menuRef: el => this.menuRef(el, searching),
          opts: shown.map(o => ({
            label: o.label,
            on: o.value === v,
            pick: () => { this.refocus = key; if (o.value === v) this.setState({ sel: '', q: '' }); else pickSel(o.value); }
          }))
        };
      };
      const pickStatus = v => this.go({ pStatus: v, pCat: 'ALL', pPage: 0, cats: false, sel: '', q: '' });
      const pickPCountry = v => this.go({ pCountry: v, pCat: 'ALL', pPage: 0, cats: false, sel: '', q: '' });
      const pickOCountry = v => this.go({ oCountry: v, oCat: 'ALL', oPage: 0, cats: false, sel: '', q: '' });

      return Object.assign(this.navVals(), {
        tabs: [
          { label: 'Projects', on: isProjects, pick: () => { if (!isProjects) this.go(Object.assign({ tab: 'projects', cats: false }, P_DEFAULTS)); } },
          { label: 'Organizations', on: !isProjects, pick: () => { if (isProjects) this.go(Object.assign({ tab: 'organizations', cats: false }, O_DEFAULTS)); } }
        ],
        isProjects: isProjects,
        isOrgs: !isProjects,
        panelLabel: isProjects ? 'Projects' : 'Organizations',
        sels: isProjects
          ? [sel('pStatus', 'Status', STATUS, s.pStatus, 'ONGOING', pickStatus),
             sel('pCountry', 'Country', P_COUNTRIES, s.pCountry, 'ALL', pickPCountry, true)]
          : [sel('oCountry', 'Country', O_COUNTRIES, s.oCountry, 'ALL', pickOCountry, true)],
        selsTop: !mobile,
        selsBelow: mobile,

        chips: chips,
        chipsN: chips.length,
        chipsShown: chipsShown,
        hidden: chips.length - chipsShown.length,
        chipsRef: el => this.chipsRef(el, chips, cat, sig),
        catsOpen: catsOpen,
        catsPanel: catsOpen && !mobile,
        catsSheet: catsOpen && mobile,
        cats: chips,
        toggleCats: () => this.setState({ cats: !s.cats }),
        closeCats: () => this.setState({ cats: false }),
        closeCatsBg: e => { if (e.target && e.target.classList && e.target.classList.contains('fsheet-bg')) this.setState({ cats: false }); },
        lockRef: this._lref || (this._lref = el => {
          document.documentElement.style.overflow = el.querySelector('.fsheet') ? 'hidden' : '';
        }),

        pCards: pShown.map(p => AGXCards.project(p)),
        pHas: pShown.length > 0,
        pNone: isProjects && pAll.length === 0,
        pMore: pShown.length < pAll.length,
        pLoadMore: () => RD.revealAdded(CARDS, () => this.go({ pPage: s.pPage + 1 })),

        oCards: oShown.map(o => AGXCards.org(o)),
        oHas: oShown.length > 0,
        oNone: !isProjects && oAll.length === 0,
        oMore: oShown.length < oAll.length,
        oLoadMore: () => RD.revealAdded(CARDS, () => this.go({ oPage: s.oPage + 1 })),

        modal: !!s.modal,
        openCreate: () => this.setState({ modal: true }),
        closeModal: () => this.setState({ modal: false }),
        closeModalBg: e => { if (e.target && e.target.classList && e.target.classList.contains('amodal')) this.setState({ modal: false }); }
      });
    }
  }

  toUrl(RD.mount(SupportPage).state);
  RD.reveal(CARDS);
})();
