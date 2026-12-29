/* Agathos redesign concept: Homepage Hero in the admin console (GitLab #244).
   The slides, the rule that decides what is on the homepage and every line of copy are in
   assets/task244-data.js, shared with /task244, so a change saved on one shows on the other. */
(function () {
  'use strict';
  const H = HERO244, C = H.COPY;
  const LABEL = { eyebrow: 'Eyebrow', title: 'Title', subtitle: 'Subtitle', ctaLabel: 'CTA label' };
  const BANNER = [
    ['bannerDesktop', 'Desktop banner', '1920 × 1080px · ratio 16:9', 'hr-up'],
    ['bannerMobile', 'Mobile banner', '375 × 667px · ratio 9:16', 'hr-up mob']
  ];

  class HeroPage extends RDC.Page {
    constructor() {
      super();
      this.m = H.load();
      this.blob = {};
      this.state = { dirty: false, at: 0, ended: false, say: '' };
      window.addEventListener('beforeunload', (e) => { if (this.state.dirty) { e.preventDefault(); e.returnValue = ''; } });
    }
    row(id, sel) { return '.hr-r[data-id="' + id + '"] ' + sel; }
    shift(id, d, sel) {
      const rows = H.view(this.m).rows, at = H.move(this.m, id, d);
      if (!at) return;
      this.setState({ dirty: true, say: C.moved(rows.find((r) => r.s.id === id).s.title, at, rows.length) });
      /* at the top or the bottom one of the two buttons goes off, so the focus moves to the other */
      this.focus(this.row(id, sel) + ':not([disabled])') || this.focus(this.row(id, '[data-mv]:not([disabled])'));
    }
    onKey(e) {
      const g = e.target.closest && e.target.closest('[data-grip]');
      if (g && (e.key === 'ArrowUp' || e.key === 'ArrowDown')) {
        e.preventDefault();
        this.shift(g.closest('.hr-r').dataset.id, e.key === 'ArrowUp' ? -1 : 1, '[data-grip]');
        return;
      }
      super.onKey(e);
    }
    /* Dragging moves the row itself; the new order is read from the page when it is dropped. */
    dragging(el) {
      if (el._drag) return;
      el._drag = true;
      let from = null;
      el.addEventListener('dragstart', (e) => {
        from = e.target.closest('.hr-r');
        e.dataTransfer.effectAllowed = 'move';
        e.dataTransfer.setData('text/plain', from.dataset.id);
        setTimeout(() => from && from.classList.add('moving'), 0);
      });
      el.addEventListener('dragover', (e) => {
        const r = e.target.closest('.hr-r');
        if (!from) return;
        e.preventDefault();
        if (!r || r === from) return;
        const b = r.getBoundingClientRect();
        el.insertBefore(from, e.clientY - b.top > b.height / 2 ? r.nextSibling : r);
      });
      el.addEventListener('dragend', () => {
        const was = JSON.stringify(this.m.order);
        from = null;
        H.reorder(this.m, [...el.querySelectorAll('.hr-r')].map((r) => r.dataset.id));
        this.setState(JSON.stringify(this.m.order) === was ? {} : { dirty: true });
      });
    }
    image(s) { return (s.kind === 'default' && (this.blob.bannerMobile || this.blob.bannerDesktop)) || s.mobile || s.desktop || null; }
    drawRow(r, i, n) {
      const s = r.s, o = r.o, t = s.title || 'Untitled', k = C.tag[s.kind];
      return {
        id: s.id, cls: 'hr-r' + (o.live ? '' : ' held'), drag: o.ended ? null : 'true', movable: !o.ended, first: i === 0, last: i === n - 1,
        img: this.image(s), pos: o.live ? r.pos : 0, kind: k.charAt(0) + k.slice(1).toLowerCase(), eyebrow: s.eyebrow, title: t, out: o.text, outCls: 'hr-o ' + o.icon,
        live: o.live, off: o.icon === 'off', wait: o.icon === 'wait', over: o.icon === 'ended', fix: o.icon === 'fix',
        grip: C.grip(t), up: C.up(t), down: C.down(t), goUp: () => this.shift(s.id, -1, '[data-mv="-1"]'), goDown: () => this.shift(s.id, 1, '[data-mv="1"]'),
        own: s.kind !== 'default', on: r.on, sw: C.sw(t), edit: s.edit, editLabel: C.edit + ' ' + t,
        toggle: () => {
          this.m.on[s.id] = !this.m.on[s.id];
          this.setState({ dirty: true, say: H.outcome(this.m, s).text });
          this.focus(this.row(s.id, '[data-sw]'));
        }
      };
    }
    set(k) { return (e) => { this.m.def[k] = e.target.value; this.setState({ dirty: true }); }; }
    view() {
      const s = this.state, m = this.m, v = H.view(m), live = v.rows.filter((r) => r.o.live), n = live.length, at = s.at % n, now = live[at].s;
      const go = (d) => () => this.setState({ at: (at + d + n) % n });
      return {
        c: C,
        hint: (RD.isMobile() ? C.leadTouch : C.lead) + C.hint,
        count: s.dirty ? C.countDirty(v.live, v.total) : C.count(v.live, v.total),
        saveState: s.dirty ? 'Unsaved changes' : 'Saved',
        say: s.say,
        lists: [{ show: true, id: null, ref: (el) => this.dragging(el), rows: v.rows.map((r, i) => this.drawRow(r, i, v.rows.length)) }]
          .concat(v.ended.length ? [{ ended: true, show: s.ended, id: 'hr-ended', label: C.ended(v.ended.length), rows: v.ended.map((r) => this.drawRow(r)) }] : []),
        toggleEnded: () => this.setState({ ended: !s.ended }),
        fields: Object.keys(LABEL).map((k) => ({
          id: 'hr-' + k, label: LABEL[k], line: k !== 'subtitle', area: k === 'subtitle', max: H.MAX[k] || null, value: m.def[k], count: m.def[k].length + ' / ' + H.MAX[k], set: this.set(k),
          hint: k === 'ctaLabel' ? 'The slide links to the homepage causes list automatically.' : '',
          ref: (el) => { if (el.value !== m.def[k]) el.value = m.def[k]; }
        })),
        banners: BANNER.map((b) => ({
          label: b[1], hint: b[2], cls: b[3], src: this.blob[b[0]] || m.def[b[0]] || null, act: m.def[b[0]] ? 'Change' : 'Choose', aria: b[1] + ': choose an image',
          pick: (e) => {
            const f = e.target.files[0];
            if (!f) return;
            this.blob[b[0]] = URL.createObjectURL(f);
            m.def[b[0]] = 'assets/img/banners/' + f.name;
            this.setState({ dirty: true });
          }
        })),
        pv: { img: this.image(now), eyebrow: now.eyebrow, title: now.title, subtitle: now.subtitle, cta: now.cta || 'View Campaign', at: (at + 1) + ' / ' + n, prev: go(-1), next: go(1) },
        save: () => { H.save(m); this.setState({ dirty: false }); this.toast(C.saved); },
        reset: () => { this.m = H.reset(); this.blob = {}; this.setState({ dirty: false, at: 0 }); this.toast(C.reset); }
      };
    }
  }

  RDC.mount(HeroPage, { area: 'admin', on: 'Homepage Hero' });
})();
