/* Agathos redesign concept: Manage Project › Giving Settings, with a goal and milestones for every
   season (GitLab #245). Milestone rules and copy are in assets/task245-data.js, shared with
   /task245-settings; the change request follows /task230. What the owner saves here shows on
   redesign-project.html.
     ?state=<key>   a sample state: part, none, all, pending, up, down */
(function () {
  'use strict';
  const C = MS.COPY, M = GIV.money, PROJECT = 'nepal';
  const START = '28/08/2026', END = '01/08/2027';
  const LIVE = 'This project is live, so changes here need to be reviewed by Agathos.';
  const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const two = (n) => (n < 10 ? '0' : '') + n;
  const sentAt = (d) => d.getDate() + ' ' + MON[d.getMonth()] + ' ' + d.getFullYear() + ', ' + two(d.getHours()) + ':' + two(d.getMinutes());
  const day = (s) => {
    const m = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(s.trim());
    const d = m && new Date(+m[3], +m[2] - 1, +m[1]);
    return d && d.getDate() === +m[1] && d.getMonth() === +m[2] - 1 ? d : null;
  };
  /* the two things that need a review once the project is live */
  const ASK = {
    goal: { name: 'fundraising goal', title: 'Change Fundraising Goal', intro: 'This project has received donations, so changes to the goal need Agathos\'s approval. Tell us the new amount and why, and we\'ll review it.', nowL: 'Current Fundraising Goal', newL: 'New Fundraising Goal', whyPh: 'e.g. Material costs rose, so we need to raise more' },
    end: { name: 'end date', title: 'Change End Date', intro: 'The start date can\'t change once donations have come in. You can request a new end date, and we\'ll review it.', nowL: 'Current End Date', newL: 'New Fundraising End Date', whyPh: 'e.g. We need more time to reach our goal' }
  };

  class GivingPage extends RDC.Page {
    constructor() {
      super();
      const k = RD.query('state');
      this.m = k ? MS.save(MS.preset(k)) : MS.load();
      this.state = { season: 1, endReq: null };
      window.addEventListener('storage', (e) => { if (e.key === MS.KEY && !this.state.dlg) { this.m = MS.load(); this.setState({}); } });
    }
    onKey(e) {
      if (e.key === 'Enter' && e.target.hasAttribute && e.target.hasAttribute('data-enter')) { e.preventDefault(); this.saveGoal(); return; }
      super.onKey(e);
    }
    cur() { return this.m.seasons[this.state.season]; }
    raised() { return this.state.season === 1 ? MS.totals(this.m, PROJECT).raised : 0; }
    keep() { this.m.state = ''; MS.save(this.m); }

    /* ---------- milestones ---------- */
    editRows(change) {
      const rows = this.state.rows.map((r) => Object.assign({}, r));
      const at = change(rows);
      this.setState({ rows: rows, err: [] });
      this.focus('#mg-' + Math.min(at, rows.length - 1) + 't');
    }
    /* an error goes away as soon as it is fixed */
    put(i, k, v) {
      const rows = this.state.rows.map((r, j) => (j === i ? Object.assign({}, r, { [k]: v }) : r));
      const now = MS.check(rows, this.cur(), this.raised()), err = this.state.err.map((e, j) => ({ text: e.text && now[j].text, amount: e.amount && now[j].amount }));
      this.setState({ rows: rows, err: err });
    }
    saveRows() {
      const err = MS.check(this.state.rows, this.cur(), this.raised());
      if (MS.bad(err)) { this.setState({ err: err }); this.focus('.pm [aria-invalid="true"]'); return; }
      this.cur().ms = MS.commit(this.state.rows);
      this.done('[data-ms]', C.saved);
    }
    done(focus, text) { this.keep(); this.closeDlg(focus); this.toast(text); }
    editor() {
      const s = this.state, rows = s.rows, n = rows.length;
      return {
        title: C.dlg(s.season), full: n >= MS.MAX, canClear: MS.full(this.cur()).length > 0 && !rows.some((r) => r.locked),
        /* a new row goes in front of the last one, which is always the goal */
        add: () => this.editRows((l) => { l.splice(l.length - 1, 0, { text: '', amount: '', locked: false }); return l.length - 2; }),
        clear: () => { this.cur().ms = []; this.done('[data-ms]', C.saved); },
        save: () => this.saveRows(),
        rows: rows.map((r, i) => {
          const last = i === n - 1, e = s.err[i] || {}, id = 'mg-' + i, name = 'Milestone ' + (i + 1) + ': ';
          return {
            n: i + 1, text: r.text, amount: r.amount, max: MS.TEXT_MAX, count: r.text.length + ' / ' + MS.TEXT_MAX, last: last, own: !last, locked: r.locked, lockIcon: r.locked && !last, goal: M(this.cur().goal),
            tid: id + 't', aid: id + 'a', teid: id + 'te', aeid: id + 'ae', textL: name + C.colText, amtL: name + C.colAmt + ' (S$)',
            textCls: 'fd-b' + (e.text ? ' bad' : ''), textBad: e.text ? 'true' : null, textErr: e.text || '',
            amtCls: 'fd-b' + (r.locked ? ' off' : e.amount ? ' bad' : ''), amtBad: e.amount ? 'true' : null, amtErr: e.amount || '',
            setText: (ev) => this.put(i, 'text', ev.target.value), setAmt: (ev) => this.put(i, 'amount', ev.target.value),
            free: !last && !r.locked, stay: n <= MS.MIN, delL: C.remove(i + 1), del: () => this.editRows((l) => { l.splice(i, 1); return i; })
          };
        })
      };
    }

    /* ---------- the goal of a season that has not opened ---------- */
    saveGoal() {
      const v = GIV.parseAmount(this.state.val), s = this.cur();
      if (!v) { this.setState({ valErr: C.err.goal }); this.focus('#mg-g'); return; }
      s.ms = MS.changeGoal(s, v, 0).ms;
      s.goal = v;
      this.done('[data-goal]', C.goalSaved);
    }

    /* ---------- change requests ---------- */
    req(f) { return f === 'goal' ? MS.request(this.m.seasons[1]) : this.state.endReq; }
    show(f, v) { return f === 'goal' ? M(v) : v; }
    now(f) { return f === 'goal' ? M(this.m.seasons[1].goal) : END; }
    parsed(f) {
      const v = this.state.val;
      if (f === 'goal') { const n = GIV.parseAmount(v); return n && n !== this.m.seasons[1].goal ? n : null; }
      const d = day(v);
      return d && d > day(START) && v.trim() !== END ? v.trim() : null;
    }
    store(f, r) {
      if (f === 'goal') { this.m.seasons[1].req = r && { value: r.value, reason: r.reason, at: r.at.toISOString() }; this.keep(); }
      else this.setState({ endReq: r });
      this.closeDlg('[data-' + f + ']');
    }
    openAsk(f) { return () => this.openDlg('ask', { f: f, val: f === 'goal' ? M(this.m.seasons[1].goal).slice(2) : END, why: '' }); }
    pend(f) {
      const r = this.req(f);
      return r && { req: true, sent: 'Sent ' + sentAt(r.at) + ' · change ' + (f === 'end' ? 'end date ' : '') + 'to ' + this.show(f, r.value), view: () => this.openDlg('seen', { f: f }), drop: () => this.openDlg('drop', { f: f }) };
    }

    view() {
      const s = this.state, one = s.season === 1, sea = this.cur(), raised = this.raised(), p = MS.progress(sea, raised);
      const v = {
        c: C, live: LIVE, close: () => this.closeDlg(), closeBg: this.closeBg(),
        seasons: this.seasonData().map((d) => ({
          n: d.n, label: C.season(d.n), name: d.name, on: d.n === s.season, state: this.m.seasons[d.n].open ? C.open : C.closed, cls: this.m.seasons[d.n].open ? 'mg-st on' : 'mg-st',
          pick: () => this.setState({ season: d.n })
        })),
        goal: Object.assign({
          value: sea.goal ? M(sea.goal) : C.notSet, cls: sea.goal ? 'mg-v num' : 'mg-v un', note: one ? (this.req('goal') ? '' : LIVE) : C.early,
          act: one ? (this.req('goal') ? '' : 'Request a change') : sea.goal ? C.changeGoal : C.setGoal,
          open: one ? this.openAsk('goal') : () => this.openDlg('set', { val: sea.goal ? M(sea.goal).slice(2) : '', valErr: '' })
        }, one ? this.pend('goal') : null),
        dates: one ? Object.assign({ start: START, end: END, free: !this.req('end'), open: this.openAsk('end') }, this.pend('end')) : null,
        edit: () => { this.openDlg('ed', { rows: MS.draft(sea, raised), err: [] }); this.focus('#mg-0t'); },
        msEmpty: p.n ? '' : sea.goal ? C.none : C.noGoal(s.season), canAdd: !!sea.goal,
        ms: p.n ? {
          bar: C.bar(p.done, p.n, M(raised), M(sea.goal)), toGo: MS.toGo(p, raised), pending: one && !!this.req('goal'), newLast: sea.ms[sea.ms.length - 1].text ? '' : C.newLast(M(sea.goal)),
          list: p.list.map((x) => ({
            text: x.text, amount: M(x.amount), done: x.done, now: x.next, todo: !x.done && !x.next, cls: x.done ? 'done' : x.next ? 'now' : '',
            grow: 'flex-grow: ' + x.width.toFixed(3), fill: 'width: ' + x.fill.toFixed(2) + '%'
          }))
        } : null
      };
      if (s.dlg === 'ed') v.ed = this.editor();
      if (s.dlg === 'set') {
        v.set = { title: C.goalT(s.season), value: s.val, put: (e) => this.setState({ val: e.target.value, valErr: '' }), err: s.valErr, bad: s.valErr ? 'true' : null, cls: 'fd-b' + (s.valErr ? ' bad' : ''), note: MS.goalNote(sea, GIV.parseAmount(s.val), 0), save: () => this.saveGoal() };
      }
      if (s.dlg === 'ask') {
        const A = ASK[s.f], g = s.f === 'goal', value = this.parsed(s.f);
        v.ask = Object.assign({}, A, {
          now: this.now(s.f), money: g, mode: g ? 'decimal' : 'numeric', ph: g ? null : 'DD/MM/YYYY', max: g ? null : 10, value: s.val, put: (e) => this.setState({ val: e.target.value }),
          note: g ? MS.goalNote(sea, GIV.parseAmount(s.val), raised) : '', putWhy: (e) => this.setState({ why: e.target.value }), whyRef: (el) => { if (el.value !== s.why) el.value = s.why; }, count: s.why.length + ' / 500',
          wait: !value || !s.why.trim(), send: () => this.store(s.f, { value: value, reason: s.why.trim(), at: new Date() })
        });
      }
      if (s.dlg === 'seen') { const r = this.req(s.f); v.seen = { nowL: ASK[s.f].nowL, now: this.now(s.f), next: this.show(s.f, r.value), why: r.reason, drop: () => this.openDlg('drop') }; }
      if (s.dlg === 'drop') {
        const r = this.req(s.f), n = ASK[s.f].name;
        v.drop = { body: 'Your request to change the ' + n + ' to ' + this.show(s.f, r.value) + ' will be cancelled. The ' + n + ' stays at ' + this.now(s.f) + ', and you can send a new request later.', go: () => this.store(s.f, null) };
      }
      return v;
    }
  }

  RDC.mount(GivingPage, { area: 'owner', on: 'Giving Settings' });
})();
