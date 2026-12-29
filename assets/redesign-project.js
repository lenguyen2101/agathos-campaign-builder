/* Agathos redesign concept: Project page logic.
   Markup lives in redesign-project.html (template #rd-page). Runtime: assets/redesign.js.
   Photo order and captions, the share link, the online and offline totals and the Who We Are text
   are the live values of agathos.be/projects/Nepal-Flash-Flood-Relief-Program-102475 (21/12/2026).
   The gifts brought in by Agathos (GitLab #246, assets/task246-data.js) and the milestones (#245,
   assets/task245-data.js) are sample data: they split the same S$17,417 and S$74,000.
     ?tab=contributions   opens that tab
     ?state=<key>         a sample state of the milestones: part, none, zero, all, over, long */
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
  /* The season list at the end of the page shows this many rows before "Show all". */
  const LIST_MAX = 4;
  const PROJECT = 'nepal';

  class ProjectPage extends RD.Page {
    constructor() {
      super();
      const k = RD.query('state');
      this.ms = k ? MS.save(MS.preset(k)) : MS.load();
      if (RD.query('tab') === 'contributions') this.state = { tab: 3 };
      /* recorded or edited in another tab */
      window.addEventListener('storage', () => { this.ms = MS.load(); this.setState({}); });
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
    st() { return Object.assign({ season: 1, sm: false, p: 0, notify: false, all: false, tab: 0, bd: false, mo: false, lb: false, lbi: 0, share: false, copied: false, who: false }, this.state || {}); }
    photoSet(season) { return season === 1 ? [0, 1, 2, 3, 4, 5, 6] : [7, 8, 9]; }
    start() {
      clearInterval(this._timer);
      this._timer = setInterval(() => {
        if (this._dead) return;
        const s = this.st();
        if (s.lb) return;
        this.setState({ p: (s.p + 1) % this.photoSet(s.season).length });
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
    stepLb(d) {
      const s = this.st();
      const n = this.photoSet(s.season).length;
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
    /* the Give card, its milestones, Recent Donations and the Contributions tab */
    giftVals(t) {
      const M = GIV.money, C = GIV.COPY, T = MS.COPY, open = this.st().mo, p = MS.progress(this.ms.seasons[1], t.raised), sum = p.n ? MS.summary(p, t.raised, open) : null;
      const pct = (t.raised / t.goal * 100).toFixed(1).replace('.0', '') + '%';
      const all = GIV.contributions(PROJECT).map((d) => ({
        name: d.name, date: GIV.long(d.date), amount: M(d.amount), agathos: d.agathos, anon: d.anon, letter: d.anon ? '' : d.name.charAt(0).toUpperCase(),
        av: d.anon ? 'av an' : 'av', r: d.agathos ? 'r ag' : 'r'
      }));
      return {
        give: {
          raised: M(t.raised), goal: M(t.goal), count: t.count, days: t.days, pct: pct, plain: !p.n, fill: 'width: ' + Math.min(100, t.raised / t.goal * 100).toFixed(1) + '%',
          parts: [[C.online, t.online]].concat(t.agathos ? [[C.tag, t.agathos]] : [], [[C.offline, t.offline]]).map((x) => ({ name: x[0], amount: M(x[1]) })),
          bdCls: t.agathos ? 'bdp rows' : 'bdp', season: M(t.raised) + ' raised · ' + t.count + ' gifts', carry: t.count + ' supporters carry over'
        },
        gifts: { all: all, recent: all.slice(0, 3), tag: C.tag, note: C.tagNote, any: all.some((d) => d.agathos), line: C.line(t.count, M(t.raised), M(t.goal)) },
        ms: p.n ? {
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
      const set = this.photoSet(s.season);
      const total = set.length;
      const p = s.p % total;
      const active = set[p];
      const pick = (k) => () => { this.setState({ p: set.indexOf(k) }); this.start(); };
      const step = (d) => () => { this.setState({ p: (p + d + total) % total }); this.start(); };
      const g = (k) => 'opacity: ' + (k === active ? 1 : 0) + (PHOTOS[k].focus ? '; object-position: ' + PHOTOS[k].focus : '');
      const t = (k) => {
        if (set.indexOf(k) < 0) return 'display: none';
        return k === active ? 'opacity: 1; border-color: #354FA2; transform: translateY(-3px)' : 'opacity: 0.78; border-color: transparent';
      };
      const lbi = s.lbi % total;
      const lbk = set[lbi];
      const data = this.seasonData();
      const sel = data[s.season - 1];
      const pickS = (n) => () => { this.setState({ season: n, p: 0, notify: false, sm: false }); this.start(); };
      const money = MS.totals(this.ms, PROJECT);
      const bgClose = (cls, key) => (e) => { if (e.target && e.target.classList && e.target.classList.contains(cls)) this.setState({ [key]: false }); };
      const vals = {
        stageRef: this._sref || (this._sref = (el) => {
          if (el && !this._on) { this._on = true; this.start(); }
          const o = this.st();
          document.documentElement.style.overflow = o.lb || o.share || o.who || (o.sm && RD.isMobile()) ? 'hidden' : '';
        }),
        seasons: data.map((d) => ({ n: d.n, name: d.name, line: d.line, on: d.n === s.season, pick: () => { pickS(d.n)(); this.closeSeasons(); }, cls: 'sko st-' + d.status })),
        seasonCount: data.length,
        manySeasons: data.length > LIST_MAX,
        seasonsOpen: s.sm,
        seasonMenu: s.sm && !RD.isMobile(),
        seasonSheet: s.sm && RD.isMobile(),
        toggleSeasons: () => (s.sm ? this.closeSeasons() : this.openSeasons()),
        closeSeasons: () => this.closeSeasons(),
        closeSeasonsBg: (e) => { if (e.target && e.target.classList && e.target.classList.contains('fsheet-bg')) this.closeSeasons(); },
        isOpen: sel.status === 'open', notOpen: sel.status !== 'open',
        sel: { n: sel.n, name: sel.name, line: sel.line, cls: 'sks st-' + sel.status, when: sel.when, lead: sel.status === 'next' ? 'Same page and same link. The ' + money.count + ' supporters of Season 1 carry over, so nobody starts from zero.' : 'This season is planned and its dates are not fixed yet. It will open on this same page, with the supporters of earlier seasons already on board.' },
        ptabs: ['Project', 'Message Board', 'Updates', 'Contributions'].map((label, k) => ({ label: label, on: s.tab === k, pick: () => this.setState({ tab: k }) })),
        similar: SIMILAR.map(id => AGXCards.project(window.AGX.projects.find(x => x.id === id))),
        isT0: s.tab === 0, isT1: s.tab === 1, isT2: s.tab === 2, isT3: s.tab === 3,
        all: s.all,
        toggleAll: () => this.setState({ all: !s.all }),
        allLabel: s.all ? 'Show fewer seasons' : 'Show all ' + data.length + ' seasons',
        prev: step(-1), next: step(1),
        cur: { n: p + 1, total: total, caption: PHOTOS[active].caption || '', hasCap: !!PHOTOS[active].caption },
        openLb: () => { this.setState({ lb: true, lbi: p }); },
        lbOpen: s.lb,
        lb: { n: lbi + 1, total: total, src: IMG + PHOTOS[lbk].src, alt: 'Photo ' + (lbi + 1) + ' of ' + total + ': ' + PHOTOS[lbk].label, cap: PHOTOS[lbk].caption || '', hasCap: !!PHOTOS[lbk].caption },
        lbThumbs: set.map((k, i) => ({ src: IMG + PHOTOS[k].src, label: 'Photo ' + (i + 1) + ': ' + PHOTOS[k].label, cur: i === lbi, cls: i === lbi ? 'lb-t on' : 'lb-t', pick: () => this.setState({ lbi: i }) })),
        lbPrev: () => this.stepLb(-1),
        lbNext: () => this.stepLb(1),
        lbClose: () => this.closeLb(),
        lbBg: (e) => { const c = e.target && e.target.classList; if (c && (c.contains('lb') || c.contains('lb-stage'))) this.closeLb(); },
        bdOpen: s.bd,
        toggleBd: () => this.setState({ bd: !s.bd }),
        notify: s.notify,
        toggleNotify: () => this.setState({ notify: !s.notify }),
        notifyCls: s.notify ? 'btn btn-s' : 'btn btn-y',
        notifyLabel: s.notify ? 'You will hear first' : 'Tell me when it opens',
        notifyNote: s.notify ? 'We will email you the day Season ' + sel.n + ' opens. Tap again to undo.' : 'One email on opening day. Nothing else.',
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
      for (let k = 1; k <= data.length; k++) { vals['ps' + k] = pickS(k); vals['row' + k] = (k > LIST_MAX && !s.all ? 'display: none' : (k === s.season ? 'background: #F5FAFF' : 'background: transparent')); }
      for (let k = 0; k < PHOTOS.length; k++) { vals['g' + k] = g(k); vals['t' + k] = t(k); vals['pick' + k] = pick(k); }
      Object.assign(vals, this.navVals(), this.giftVals(money));
      return vals;
    }
  }

  RD.mount(ProjectPage);
  RD.reveal('.pane > .pb, .trust, .recent, .who, .blk > .h2, .blk > .sub, .tl, .simh, .simg .pcard');
})();
