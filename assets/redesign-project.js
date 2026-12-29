/* Agathos redesign concept: Project page logic.
   Markup lives in redesign-project.html (template #rd-page). Runtime: assets/redesign.js.
   Photo order and captions, the share link, the online and offline totals and the Who We Are text
   are the live values of agathos.be/projects/Nepal-Flash-Flood-Relief-Program-102475 (21/12/2026).
   The gifts brought in by Agathos (GitLab #246, assets/task246-data.js) and the milestones (#245,
   assets/task245-data.js) are sample data: they split the same S$17,417 and S$74,000.
   Seasons (#240, assets/redesign-seasons.js) are on the page only when the project owner has started
   one and Agathos has approved it. Without one the page has no season on it.
     ?tab=contributions   opens that tab
     ?season=<key>        a sample state of the seasons: one, review, open, later
     ?state=<key>         a sample state of the milestones, with no new season: part, none, zero, all, over, long */
(function () {
  'use strict';

  const IMG = 'assets/img/redesign/';
  /* Similar Projects: the same three, drawn from the live list with the shared card. */
  const SIMILAR = [110603, 69302, 94504];
  const SHARE_URL = 'https://agathos.be/projects-template/Nepal-Flash-Flood-Relief-Program-102475';
  /* Live photoIndex 0-9. Only the last photo has a caption on the live page. */
  const PHOTOS = [
    { src: 'nepal-flood-town.jpg', label: 'buildings along the river after the flood' },
    { src: 'nepal-unloading.jpg', label: 'volunteers unloading a truck' },
    { src: 'nepal-distribution.jpg', label: 'food sacks at a village distribution' },
    { src: 'nepal-handover-portrait.jpg', label: 'handover day', focus: '50% 40%' },
    { src: 'nepal-woman-relief.jpg', label: 'a woman carrying relief home', focus: '50% 24%' },
    { src: 'nepal-box-handover.jpg', label: 'a box of food changes hands' },
    { src: 'nepal-relief-bags.jpg', label: 'relief bags laid out' },
    { src: 'nepal-river-crossing.jpg', label: 'crossing the river by cable' },
    { src: 'nepal-roadside.jpg', label: 'roadside distribution' },
    { src: 'nepal-survey.jpg', label: 'looking over the flooded area', caption: 'NCF Nepal initially visited to Nuwakot flood area.' }
  ];
  const PROJECT = RDS.PROJECT, SC = SEA.COPY;
  const CHIP = { open: 'chip chip-g', next: 'chip chip-y', done: 'chip chip-n' };

  class ProjectPage extends RD.Page {
    constructor() {
      super();
      const k = RD.query('state'), q = RD.query('season');
      if (k || RDS.known(q)) RDS.state(k ? 'one' : q);
      if (k) MS.save(MS.preset(k));
      Object.assign(this, RDS.read());
      if (RD.query('tab') === 'contributions') this.state = { tab: 3 };
      /* a gift, a milestone or a season saved in another tab */
      window.addEventListener('storage', (e) => {
        if (!RDS.isMine(e.key)) return;
        Object.assign(this, RDS.read());
        this.setState(e.key === SEA.KEY ? { season: 0, sm: false, notify: false } : {});
      });
      document.addEventListener('keydown', (e) => {
        const s = this.st();
        if (s.lb) {
          if (e.key === 'Escape') this.closeLb();
          else if (e.key === 'ArrowLeft') this.stepLb(-1);
          else if (e.key === 'ArrowRight') this.stepLb(1);
          return;
        }
        if (s.sm) {
          const opts = [...document.querySelectorAll('.sko')], i = opts.indexOf(document.activeElement);
          if (e.key === 'Escape' || e.key === 'Tab') { e.preventDefault(); this.closeSeasons(); }
          else if (e.key === 'ArrowDown') { e.preventDefault(); opts[Math.min(opts.length - 1, i + 1)].focus(); }
          else if (e.key === 'ArrowUp') { e.preventDefault(); opts[Math.max(0, i - 1)].focus(); }
          return;
        }
        if (e.key !== 'Escape') return;
        if (s.share) this.setState({ share: false });
        else if (s.who) this.setState({ who: false });
      });
    }
    componentWillUnmount() { this._dead = true; clearInterval(this._timer); clearTimeout(this._copyT); }
    st() { return Object.assign({ season: 0, sm: false, p: 0, notify: false, tab: 0, bd: false, mo: false, lb: false, lbi: 0, share: false, copied: false, who: false }, this.state || {}); }
    start() {
      clearInterval(this._timer);
      this._timer = setInterval(() => {
        if (this._dead) return;
        const s = this.st();
        if (s.lb) return;
        this.setState({ p: (s.p + 1) % PHOTOS.length });
      }, 7000);
    }
    openSeasons() {
      this.setState({ sm: true });
      const on = document.querySelector('.sko[aria-pressed="true"]');
      if (on) on.focus({ preventScroll: true });
    }
    closeSeasons() {
      this.setState({ sm: false });
      const b = document.querySelector('.skb');
      if (b) b.focus({ preventScroll: true });
    }
    /* from the list at the end of the page, or from the closed season: back up to the picker */
    toTop() {
      const still = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      document.getElementById('seasontop').scrollIntoView({ behavior: still ? 'auto' : 'smooth', block: 'start' });
      document.querySelector('.skb').focus({ preventScroll: true });
    }
    stepLb(d) {
      const s = this.st();
      const n = PHOTOS.length;
      this.setState({ lbi: (s.lbi + d + n) % n });
    }
    closeLb() {
      this.setState({ lb: false, p: this.st().lbi });
      this.start();
    }
    copyLink() {
      if (navigator.clipboard) navigator.clipboard.writeText(SHARE_URL);
      else {
        const t = document.createElement('textarea');
        t.value = SHARE_URL;
        document.body.appendChild(t);
        t.select();
        document.execCommand('copy');
        t.remove();
      }
      clearTimeout(this._copyT);
      this.setState({ copied: true });
      this._copyT = setTimeout(() => { if (!this._dead) this.setState({ copied: false }); }, 2000);
    }
    /* the Give card of the picked season, its milestones, Recent Donations and the Contributions tab */
    giftVals(t, d, many) {
      const M = GIV.money, C = GIV.COPY, T = MS.COPY, open = this.st().mo, L = SEA.LIVE, S1 = SEA.S1, two = d.n === 2;
      if (two) t = { raised: d.raised, goal: d.goal, count: d.count, days: SEA.days(SEA.NOW, d.end), online: d.raised, agathos: 0, offline: 0 };
      /* a closed season has nothing left to reach, so it shows its total and no milestones */
      const p = MS.progress(this.ms.seasons[d.n], t.raised), show = p.n && d.status === 'open', sum = show ? MS.summary(p, t.raised, open) : null;
      const pct = (t.raised / t.goal * 100).toFixed(1).replace('.0', '') + '%';
      const row = (g) => ({
        name: g.name, date: GIV.long(g.date), amount: M(g.amount), agathos: g.agathos, anon: g.anon, letter: g.anon ? '' : g.name.charAt(0).toUpperCase(),
        av: g.anon ? 'av an' : 'av', r: g.agathos ? 'r ag' : 'r'
      });
      const one = GIV.contributions(PROJECT).map(row), groups = [{ title: many ? SC.season(1) : '', line: C.line(S1.donors, M(S1.raised), M(S1.goal)), list: one }];
      let recent = one;
      if (this.sea.state === 'open') {
        const s2 = RDS.list(this.sea)[1];
        recent = L.recent.map((g) => row({ amount: SEA.amount(g[0]), date: g[1], name: g[2], anon: g[2] === 'guest' }));
        groups.unshift({ title: s2.title, line: C.line(s2.count, M(s2.raised), M(s2.goal)), list: recent });
      }
      return {
        give: {
          raised: M(t.raised), goal: M(t.goal), plain: !show, fill: 'width: ' + Math.min(100, t.raised / t.goal * 100).toFixed(1) + '%',
          trio: [{ v: t.count, t: 'contributions' }].concat(d.status === 'open' ? [{ v: t.days, t: 'days to go' }] : [], [{ v: pct, t: 'of ' + M(t.goal) }]),
          past: d.status === 'done' ? SC.thanks : two ? SC.past(M(S1.raised), S1.donors) : '',
          parts: [[C.online, t.online]].concat(t.agathos ? [[C.tag, t.agathos]] : [], [[C.offline, t.offline]]).map((x) => ({ name: x[0], amount: M(x[1]) })),
          bdCls: t.agathos ? 'bdp rows' : 'bdp'
        },
        gifts: { groups: groups, recent: recent.slice(0, 3), tag: C.tag, note: C.tagNote, any: one.some((g) => g.agathos) },
        ms: show ? {
          open: open, toggle: () => this.setState({ mo: !open }), bar: T.bar(p.done, p.n, M(t.raised), M(t.goal)), reached: ' ' + T.reached,
          head: sum.head, sub: sum.sub, toGo: MS.toGo(p, t.raised),
          list: p.list.map((x) => ({
            text: x.text, amount: M(x.amount), done: x.done, now: x.next, todo: !x.done && !x.next, cls: x.done ? 'done' : x.next ? 'now' : '',
            grow: 'flex-grow: ' + x.width.toFixed(3), fill: 'width: ' + x.fill.toFixed(2) + '%'
          }))
        } : null
      };
    }
    renderVals() {
      const s = this.st();
      const total = PHOTOS.length;
      const p = s.p % total;
      const pick = (k) => () => { this.setState({ p: k }); this.start(); };
      const step = (d) => () => { this.setState({ p: (p + d + total) % total }); this.start(); };
      const g = (k) => 'opacity: ' + (k === p ? 1 : 0) + (PHOTOS[k].focus ? '; object-position: ' + PHOTOS[k].focus : '');
      const t = (k) => (k === p ? 'opacity: 1; border-color: #354FA2; transform: translateY(-3px)' : 'opacity: 0.78; border-color: transparent');
      const lbi = s.lbi % total;
      const data = RDS.shown(this.sea), many = data.length > 0;
      const sel = many ? data[(s.season || RDS.now(this.sea)) - 1] : RDS.list(this.sea)[0];
      /* only the Give card changes: the photos, the story and the link belong to the page */
      const pickS = (n) => () => this.setState({ season: n, notify: false, sm: false, mo: false, bd: false });
      const S1 = SEA.S1, M = GIV.money;
      const text = (d) => SC.goal(M(d.goal)) + ' · ' + (d.status === 'done' ? SC.ended : SC.ends)(SEA.long(d.end));
      const meta = (d) => (d.status === 'next' ? SC.carry(S1.donors) : M(d.raised) + ' raised · ' + SC.donors(d.count));
      const bgClose = (cls, key) => (e) => { if (e.target && e.target.classList && e.target.classList.contains(cls)) this.setState({ [key]: false }); };
      const vals = {
        stageRef: this._sref || (this._sref = (el) => {
          if (el && !this._on) { this._on = true; this.start(); }
          const o = this.st();
          document.documentElement.style.overflow = o.lb || o.share || o.who || (o.sm && RD.isMobile()) ? 'hidden' : '';
        }),
        sc: SC,
        hasSeasons: many,
        seasons: data.map((d) => ({
          n: d.n, title: d.title, line: d.line, chip: d.chip, tag: CHIP[d.status], text: text(d), meta: meta(d), on: d.n === sel.n, cls: 'sko st-' + d.status, row: 'tlr st-' + d.status,
          pick: () => { pickS(d.n)(); this.closeSeasons(); },
          go: (e) => { e.preventDefault(); pickS(d.n)(); this.toTop(); }
        })),
        seasonsOpen: s.sm,
        seasonMenu: s.sm && !RD.isMobile(),
        seasonSheet: s.sm && RD.isMobile(),
        toggleSeasons: () => (s.sm ? this.closeSeasons() : this.openSeasons()),
        closeSeasons: () => this.closeSeasons(),
        closeSeasonsBg: (e) => { if (e.target && e.target.classList && e.target.classList.contains('fsheet-bg')) this.closeSeasons(); },
        isGive: sel.status !== 'next', notOpen: sel.status === 'next', ps2: () => { pickS(2)(); this.toTop(); },
        sel: {
          title: sel.title, line: sel.line, cls: 'sks st-' + sel.status, chipCls: CHIP[sel.status], open: sel.status === 'open', done: sel.status === 'done',
          chip: SC.season(sel.n) + ' · ' + (sel.status === 'next' ? SC.wait : sel.chip), lead: SC.lead(S1.donors)
        },
        ptabs: ['Project', 'Message Board', 'Updates', 'Contributions'].map((label, k) => ({ label: label, on: s.tab === k, pick: () => this.setState({ tab: k }) })),
        similar: SIMILAR.map(id => AGXCards.project(window.AGX.projects.find(x => x.id === id))),
        isT0: s.tab === 0, isT1: s.tab === 1, isT2: s.tab === 2, isT3: s.tab === 3,
        prev: step(-1), next: step(1),
        cur: { n: p + 1, total: total, caption: PHOTOS[p].caption || '', hasCap: !!PHOTOS[p].caption },
        openLb: () => { this.setState({ lb: true, lbi: p }); },
        lbOpen: s.lb,
        lb: { n: lbi + 1, total: total, src: IMG + PHOTOS[lbi].src, alt: 'Photo ' + (lbi + 1) + ' of ' + total + ': ' + PHOTOS[lbi].label, cap: PHOTOS[lbi].caption || '', hasCap: !!PHOTOS[lbi].caption },
        lbThumbs: PHOTOS.map((x, i) => ({ src: IMG + x.src, label: 'Photo ' + (i + 1) + ': ' + x.label, cur: i === lbi, cls: i === lbi ? 'lb-t on' : 'lb-t', pick: () => this.setState({ lbi: i }) })),
        lbPrev: () => this.stepLb(-1),
        lbNext: () => this.stepLb(1),
        lbClose: () => this.closeLb(),
        lbBg: (e) => { const c = e.target && e.target.classList; if (c && (c.contains('lb') || c.contains('lb-stage'))) this.closeLb(); },
        bdOpen: s.bd,
        toggleBd: () => this.setState({ bd: !s.bd }),
        notify: s.notify,
        toggleNotify: () => this.setState({ notify: !s.notify }),
        notifyCls: s.notify ? 'btn btn-s' : 'btn btn-y',
        notifyLabel: s.notify ? SC.notifyOn : SC.notify,
        notifyNote: s.notify ? SC.notifyOnNote : SC.notifyNote,
        shareOpen: s.share,
        openShare: () => this.setState({ share: true, copied: false }),
        closeShare: () => this.setState({ share: false }),
        closeShareBg: bgClose('pm-bg', 'share'),
        copy: () => this.copyLink(),
        copied: s.copied, notCopied: !s.copied,
        copyLabel: s.copied ? 'Copied' : 'Copy',
        copyCls: s.copied ? 'sh-c on' : 'sh-c',
        whoOpen: s.who,
        openWho: () => this.setState({ who: true }),
        closeWho: () => this.setState({ who: false }),
        closeWhoBg: bgClose('pm-bg', 'who')
      };
      for (let k = 0; k < PHOTOS.length; k++) { vals['g' + k] = g(k); vals['t' + k] = t(k); vals['pick' + k] = pick(k); }
      Object.assign(vals, this.navVals(), this.giftVals(MS.totals(this.ms, PROJECT), sel, many));
      return vals;
    }
  }

  RD.mount(ProjectPage);
  RD.reveal('.pane > .pb, .trust, .recent, .who, .blk > .h2, .blk > .sub, .tl, .simh, .simg .pcard');
})();
