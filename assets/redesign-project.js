/* Agathos redesign concept: Project page logic.
   Markup lives in redesign-project.html (template #rd-page). Runtime: assets/redesign.js. */
(function () {
  'use strict';

  class ProjectPage extends RD.Page {
    componentWillUnmount() { this._dead = true; clearInterval(this._timer); }
    st() { return Object.assign({ season: 1, p: 0, freq: 'once', notify: false, r: 0, all: false, tab: 0 }, this.state || {}); }
    count(season) { return season === 1 ? 7 : 3; }
    start() {
      clearInterval(this._timer);
      this._timer = setInterval(() => {
        if (this._dead) return;
        const s = this.st();
        this.setState({ p: (s.p + 1) % this.count(s.season) });
      }, 7000);
    }
    renderVals() {
      const s = this.st();
      const total = this.count(s.season);
      const offset = s.season === 1 ? 0 : 7;
      const active = offset + (s.p % total);
      const captions = [
        'Food sacks reach families at a village distribution.',
        'Volunteers unload a truck of supplies by hand.',
        'A relief bag and a water filter, carried home.',
        'A box of food changes hands in front of the stockpile.',
        'Handover day: a relief pack for each household.',
        'Relief bags laid out and counted before a distribution.',
        'A roadside distribution above the valley.',
        'Buildings along the river after the flood.',
        'With the crossing gone, people go over the river by cable.',
        'Looking over the flooded town on the first visit.'
      ];
      const focus = { 2: '50% 24%', 4: '50% 40%' };
      const pick = (k) => () => { this.setState({ p: k - offset }); this.start(); };
      const step = (d) => () => { this.setState({ p: (s.p + d + total) % total }); this.start(); };
      const g = (k) => 'opacity: ' + (k === active ? 1 : 0) + (focus[k] ? '; object-position: ' + focus[k] : '');
      const t = (k) => {
        const mine = k >= offset && k < offset + total;
        if (!mine) return 'display: none';
        return k === active ? 'opacity: 1; border-color: #354FA2; transform: translateY(-3px)' : 'opacity: 0.78; border-color: transparent';
      };
      const tab = (on) => on ? 'background: #FFFFFF; color: #354FA2; box-shadow: 0 6px 16px rgba(53,79,162,0.12)' : 'background: transparent; color: #646E85';
      const data = this.seasonData();
      const sel = data[s.season - 1];
      const pickS = (n) => () => { this.setState({ season: n, p: 0, notify: false, r: Math.max(0, Math.min(3, n - 2)) }); this.start(); };
      const off = Math.min(s.r * 294, 818);
      const seg = (on) => on ? 'background: #FFFFFF; color: #354FA2; box-shadow: 0 4px 12px rgba(53,79,162,0.12)' : 'background: transparent; color: #646E85';
      const monthly = s.freq === 'monthly';
      const vals = {
        stageRef: this._sref || (this._sref = (el) => { if (el && !this._on) { this._on = true; this.start(); } }),
        total: data.length,
        seasons: data.map((d) => ({ n: d.n, name: d.name, line: d.line, on: d.n === s.season, pick: pickS(d.n), tab: tab(d.n === s.season), badge: d.n === s.season ? 'background: #354FA2; color: #FFFFFF' : 'background: #DFF0FE; color: #354FA2' })),
        railStyle: 'transform: translateX(-' + off + 'px)',
        railPrev: () => this.setState({ r: Math.max(0, s.r - 1) }),
        railNext: () => this.setState({ r: Math.min(3, s.r + 1) }),
        railPrevS: s.r === 0 ? 'opacity: 0.4' : 'opacity: 1',
        railNextS: s.r === 3 ? 'opacity: 0.4' : 'opacity: 1',
        isOpen: sel.status === 'open', notOpen: sel.status !== 'open',
        sel: { n: sel.n, when: sel.when, lead: sel.status === 'next' ? 'Same page and same link. The 65 supporters of Season 1 carry over, so nobody starts from zero.' : 'This season is planned and its dates are not fixed yet. It will open on this same page, with the supporters of earlier seasons already on board.' },
        ptabs: ['Project', 'Message Board', 'Updates', 'Contributions'].map((label, k) => ({ label: label, on: s.tab === k, pick: () => this.setState({ tab: k }), s: s.tab === k ? 'color: #354FA2; border-bottom-color: #354FA2' : 'color: #646E85; border-bottom-color: transparent' })),
        isT0: s.tab === 0, isT1: s.tab === 1, isT2: s.tab === 2, isT3: s.tab === 3,
        all: s.all,
        toggleAll: () => this.setState({ all: !s.all }),
        allLabel: s.all ? 'Show fewer seasons' : 'Show all ' + data.length + ' seasons',
        prev: step(-1), next: step(1),
        cur: { n: (s.p % total) + 1, total: total, caption: captions[active] },
        once: () => this.setState({ freq: 'once' }), monthly: () => this.setState({ freq: 'monthly' }),
        isOnce: !monthly, isMonthly: monthly,
        segOnce: seg(!monthly), segMonthly: seg(monthly),
        cta: monthly ? 'Give monthly' : 'Give now',
        freqNote: monthly ? 'A monthly gift carries on into the next season. Change or stop it any time.' : 'One gift to Season 1. You will get updates as the relief reaches families.',
        notify: s.notify,
        toggleNotify: () => this.setState({ notify: !s.notify }),
        notifyBtn: s.notify ? 'background: #EAF5FE; color: #354FA2; box-shadow: none' : 'background: #F7CE54; color: #1F2433; box-shadow: 0 10px 24px rgba(247,206,84,0.34)',
        notifyLabel: s.notify ? 'You will hear first' : 'Tell me when it opens',
        notifyNote: s.notify ? 'We will email you the day Season ' + sel.n + ' opens. Tap again to undo.' : 'One email on opening day. Nothing else.'
      };
      for (let k = 1; k <= data.length; k++) { vals['ps' + k] = pickS(k); vals['row' + k] = (k > 4 && !s.all ? 'display: none' : (k === s.season ? 'background: #F5FAFF' : 'background: transparent')); }
      for (let k = 0; k < 10; k++) { vals['g' + k] = g(k); vals['t' + k] = t(k); vals['pick' + k] = pick(k); }
      Object.assign(vals, this.navVals());
      return vals;
    }
  }

  RD.mount(ProjectPage);
})();
