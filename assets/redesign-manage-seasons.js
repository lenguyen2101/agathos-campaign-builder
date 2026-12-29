/* Agathos redesign concept: Manage Project › Seasons (GitLab #240). The owner starts a new season in
   two short steps and tells the donors of the last one. Same rules and copy as /task240-manage
   (assets/task240-data.js); the season model is in assets/redesign-seasons.js. What is saved here
   shows on redesign-project.html and redesign-manage-giving.html.
     ?state=<key>   a sample state: one, review, open, later. What the owner typed is kept, so
                    open and later also stand for "Agathos has approved it" */
(function () {
  'use strict';
  const C = SEA.COPY, S1 = SEA.S1, L = SEA.LIVE, M = SEA.money, PHOTO = 'assets/img/redesign/nepal-distribution.jpg';
  const CHIP = { open: 'chip chip-g', next: 'chip chip-y', done: 'chip chip-n' };

  class SeasonsPage extends RDC.Page {
    constructor() {
      super();
      const q = RD.query('state');
      this.sea = RDS.known(q) ? RDS.state(q) : RDS.read().sea;
      this.state = {};
      window.addEventListener('storage', (e) => {
        if (!RDS.isMine(e.key) || this.state.dlg) return;
        this.sea = RDS.read().sea;
        this.setState({});
      });
    }
    keep(sea) { this.sea = RDS.save(sea); }
    onKey(e) {
      if (e.key === 'Enter' && e.target.hasAttribute && e.target.hasAttribute('data-enter')) { e.preventDefault(); this.next(); return; }
      super.onKey(e);
    }
    /* from one step to the other the dialog stays, so it goes back to its top */
    step(name, extra, focus) {
      this.openDlg(name, extra);
      document.querySelector('.pm').scrollTop = 0;
      this.focus(focus);
    }

    /* ---------- the two steps ---------- */
    form(f) { this.step('s1', { f: f, err: {} }, '#se-name'); }
    startNew() { this.form({ name: '', goal: '', end: '', opens: '', tell: true, note: '', auto: '' }); }
    editNow() {
      const s = SEA.season2(this.sea), auto = C.note(s.name);
      this.form({ name: s.name, goal: M(s.goal).slice(2), end: SEA.dmy(s.end), opens: s.opens ? SEA.dmy(s.opens) : '', tell: s.tell, note: s.note || auto, auto: auto });
    }
    /* an error goes away as soon as it is fixed */
    put(k, v) {
      const f = Object.assign({}, this.state.f, { [k]: v }), now = SEA.check(f), err = {};
      Object.keys(this.state.err).forEach((x) => { if (now[x]) err[x] = now[x]; });
      this.setState({ f: f, err: err });
    }
    next() {
      const f = Object.assign({}, this.state.f), err = SEA.check(f);
      if (Object.keys(err).length) { this.setState({ err: err }); this.focus('.pm [aria-invalid="true"]'); return; }
      /* the message follows the name until the owner rewrites it */
      if (!f.note || f.note === f.auto) f.note = f.auto = C.note(f.name.trim());
      this.step('s2', { f: f, noteErr: '' }, '#se-tell');
    }
    draft() {
      const f = this.state.f;
      return { name: f.name.trim(), goal: SEA.amount(f.goal), end: SEA.iso(f.end), opens: SEA.iso(f.opens), tell: f.tell, note: f.note.trim() };
    }
    noteOk() {
      if (this.state.f.note.trim()) return true;
      this.setState({ noteErr: C.err.note });
      this.focus('#se-note');
      return false;
    }
    submit() {
      if (this.state.f.tell && !this.noteOk()) return;
      this.keep(SEA.preset('review', { draft: this.draft() }));
      this.closeDlg('[data-edit]');
    }
    sendNow() {
      if (!this.noteOk()) return;
      const s = Object.assign(SEA.season2(this.sea), { note: this.state.f.note.trim() });
      this.keep(Object.assign({}, this.sea, { draft: s, told: true }));
      this.closeDlg('[data-mail]');
      this.toast(C.told(S1.mail));
    }
    withdraw() {
      this.keep(SEA.preset('one'));
      this.closeDlg('[data-start]');
      this.toast(C.withdrawn);
    }
    remind() {
      this.keep(Object.assign({}, this.sea, { reminded: true }));
      this.setState({});
      this.focus('.se-ok');
    }

    /* ---------- what the page says ---------- */
    row(d) {
      const st = d.status, dot = ' · ', got = C.raised(M(d.raised), M(d.goal)) + dot + C.donors(d.count);
      return {
        n: d.n, title: d.title, chip: d.chip, cls: 'se-n ' + st, chipCls: CHIP[st],
        line: (st === 'next' ? C.goal(M(d.goal)) : got) + dot + (st === 'done' ? C.ended : C.ends)(SEA.dmy(d.end))
      };
    }
    /* the answer to "do my donors know?", in words first and numbers second */
    donors(s) {
      const m = this.sea, rest = S1.mail - L.visited;
      if (m.state === 'later') return s.tell ? { title: C.soonT(SEA.dmy(s.opens)), text: C.soon(S1.mail, S1.donors), mail: true } : { title: C.dontT, text: C.wontTell, edit: true };
      if (!s.tell && !m.told) return { title: C.dontT, text: C.dont(S1.mail, S1.donors), tell: C.tellNow(S1.mail) };
      const v = m.told ? [S1.mail, 0, 0] : [S1.mail, L.visited, L.again];
      return {
        title: C.knowT, text: C.know(S1.mail, S1.donors, SEA.dmy(m.told ? SEA.NOW : SEA.OPENED)), mail: true,
        stats: C.stats.map((t, i) => ({ t: t, v: String(v[i]) })),
        remind: m.told || m.reminded ? '' : C.remindTo(rest), reminded: m.reminded ? C.reminded(rest) : ''
      };
    }
    fields() {
      const f = this.state.f, err = this.state.err;
      return [
        ['name', C.name, C.namePh, { max: SEA.NAME_MAX, first: true, wrap: 'fd se-all' }],
        ['goal', C.goalL, 'e.g. 60,000', { mode: 'numeric', pre: 'S$' }],
        ['end', C.endL, C.datePh, { max: 10 }],
        ['opens', C.opensL, C.datePh, { max: 10, hint: C.opensHint, wrap: 'fd se-all' }]
      ].map((x) => {
        const id = 'se-' + x[0], e = err[x[0]] || '', o = x[3];
        return Object.assign({
          id: id, eid: id + 'e', hid: id + 'h', by: id + 'e' + (o.hint ? ' ' + id + 'h' : ''), wrap: 'fd', label: x[1], ph: x[2], value: f[x[0]], err: e, bad: e ? 'true' : null, cls: 'fd-b' + (e ? ' bad' : ''),
          first: false, max: null, mode: 'text', pre: '', hint: '', put: (ev) => this.put(x[0], ev.target.value)
        }, o);
      });
    }
    view() {
      const s = this.state, st = this.sea.state, two = SEA.season2(this.sea), rows = RDS.list(this.sea).map((d) => this.row(d)).reverse();
      /* with no new season the project is just the project: no number, no season */
      if (!two) Object.assign(rows[0], { n: '', img: PHOTO, title: SEA.PROJECT });
      const v = {
        c: C, canStart: !two, rows: rows, more: st === 'open', close: () => this.closeDlg(), closeBg: this.closeBg(),
        pend: st === 'review' ? { sent: C.sent(SEA.dmy(SEA.TODAY)), text: C.pend + ' ' + (two.opens ? C.whenOn(SEA.dmy(two.opens)) : C.whenNow) + ' ' + (two.tell ? C.willTell(S1.mail) : C.wontTell) } : null,
        dn: st === 'open' || st === 'later' ? this.donors(two) : null,
        start: () => this.startNew(), edit: () => this.editNow(), drop: () => this.openDlg('wd'), withdraw: () => this.withdraw(), remind: () => this.remind(), see: () => this.openDlg('seen'),
        tell: () => this.step('tell', { f: { tell: true, note: two.note || C.note(two.name) }, noteErr: '' }, '#se-note')
      };
      const mail = (d) => [{ note: d.note || C.note(d.name), title: C.season(2) + ': ' + d.name, line: C.goal(M(d.goal)) + ' · ' + C.ends(SEA.dmy(d.end)) }];
      if (s.dlg === 'wd') v.wd = true;
      if (s.dlg === 'seen') { v.seen = true; v.mails = mail(two); }
      if (s.dlg === 's1') v.s1 = { step: C.step(1), fields: this.fields(), next: () => this.next() };
      if (s.dlg === 's2' || s.dlg === 'tell') {
        const f = s.f, now = s.dlg === 'tell';
        v.mails = mail(now ? Object.assign({}, two, { note: f.note }) : this.draft());
        v.s2 = {
          step: now ? '' : C.step(2), intro: C.tellI(S1.mail, S1.donors, S1.donors - S1.mail), on: f.tell, flip: () => this.setState({ f: Object.assign({}, f, { tell: !f.tell }) }),
          max: SEA.NOTE_MAX, count: f.note.length + ' / ' + SEA.NOTE_MAX, cls: 'fd-b area' + (s.noteErr ? ' bad' : ''), bad: s.noteErr ? 'true' : null, err: s.noteErr,
          put: (e) => this.setState({ f: Object.assign({}, f, { note: e.target.value }), noteErr: '' }), ref: (el) => { if (el.value !== f.note) el.value = f.note; },
          backL: now ? C.cancel : C.back, back: () => (now ? this.closeDlg() : this.step('s1', { err: {} }, '#se-name')),
          goL: now ? C.sendNow : C.submit, go: () => (now ? this.sendNow() : this.submit())
        };
      }
      return v;
    }
  }

  RDC.mount(SeasonsPage, { area: 'owner', on: 'Seasons' });
})();
