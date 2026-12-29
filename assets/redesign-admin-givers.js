/* Agathos redesign concept: Generous Givers in the admin console (GitLab #246).
   Gifts, rules and copy are in assets/task246-data.js, shared with /task246 and with the project
   pages: a gift recorded here shows on redesign-project.html.
     ?state=sample   back to the sample gifts
     ?state=empty    no gifts yet */
(function () {
  'use strict';
  const G = GIV, C = G.COPY, M = G.money;
  const NEED = ['project', 'amount', 'received', 'ref', 'donor'];
  const blank = () => ({ project: '', amount: '', received: '', ref: '', donor: '', shown: true, pub: '', note: '' });

  class GiversPage extends RDC.Page {
    constructor() {
      super();
      const k = RD.query('state');
      if (k === 'sample') G.reset();
      if (k === 'empty') G.write([]);
      this.state = Object.assign({ q: '', filter: '', menu: '' }, this.read());
      window.addEventListener('hashchange', () => {
        if (this.state.dlg) this.closeDlg();
        this.setState(Object.assign({ menu: '', menuOpen: false }, this.read()));
        window.scrollTo(0, 0);
        this.focus('h1');
      });
    }
    /* the screen in the address */
    read() {
      const p = location.hash.replace(/^#\/?/, '').split('/'), g = p[1] ? G.get(p[1]) : null;
      if (p[0] === 'new') return { screen: 'form', id: null, form: blank(), err: {} };
      if (p[0] === 'edit' && g) return { screen: 'form', id: g.id, err: {}, form: Object.assign(blank(), { project: g.project, amount: M(g.amount).slice(2), received: g.received, ref: g.ref, donor: g.donor, shown: g.shown, pub: g.pub, note: g.note }) };
      if (p[0] === 'gift' && g) return { screen: 'gift', id: g.id };
      return { screen: 'list', id: null };
    }
    /* an error goes away as soon as it is fixed */
    put(k, v) {
      const form = Object.assign({}, this.state.form, { [k]: v }), err = Object.assign({}, this.state.err);
      if (err[k] && !G.check(form, this.state.id)[k]) delete err[k];
      this.setState({ form: form, err: err });
    }
    save() {
      const s = this.state, err = G.check(s.form, s.id), first = NEED.find((k) => err[k]);
      this.setState({ err: err });
      if (first) { this.focus('#g-' + first); return; }
      G.save(s.form, s.id);
      this.toast(s.id ? C.updated : C.added);
      location.hash = '#/';
    }
    remove(g) {
      G.remove(g.id);
      this._from = null;
      this.closeDlg();
      this.toast(C.deleted);
      if (this.state.screen === 'list') this.focus('h1'); else location.hash = '#/';
    }
    preview(f) {
      const name = f.shown ? (f.pub.trim() || f.donor.trim() || C.showName) : C.anon, a = G.parseAmount(f.amount);
      return { name: name, anon: !f.shown, letter: f.shown ? name.charAt(0).toUpperCase() : '', avCls: f.shown ? 'gg-av' : 'gg-av an', amount: M(a), date: f.received ? G.long(f.received) : '', project: G.projectName(f.project) };
    }
    input(k, label, hint, more) {
      const s = this.state, e = s.err[k];
      return Object.assign({ id: 'g-' + k, label: label, type: 'text', value: s.form[k], set: (ev) => this.put(k, ev.target.value), cls: 'fd-b' + (e ? ' bad' : ''), bad: e ? 'true' : null, err: e || '', eid: 'e-' + k, hid: 'h-' + k, hint: hint || '', desc: 'e-' + k + ' h-' + k }, more);
    }
    formVals() {
      const s = this.state, f = s.form, old = s.id && G.get(s.id), p = G.payout(old), lock = !!(old && p.paid), off = { off: lock, cls: 'fd-b' + (lock ? ' off' : s.err.amount ? ' bad' : '') };
      return {
        title: old ? C.editT : C.add, back: old ? '#/gift/' + old.id : '#/', locked: lock, save: () => this.save(),
        noteCls: lock ? 'nt y gg-nt' : 'nt gg-nt', note: lock ? C.locked(G.dmy(p.date)) : C.willPay(G.dmy(p.date)),
        projectName: G.projectName(f.project) || C.projectPh, projectErr: s.err.project || '', projectCls: 'fd-b gg-pb' + (lock ? ' off' : s.err.project ? ' bad' : '') + (f.project ? '' : ' ph'),
        open: s.menu === 'g-project', pickOpen: () => this.openMenu('g-project'),
        projects: G.PROJECTS.map((x) => ({ name: x.name, on: x.id === f.project, pick: () => { this.put('project', x.id); this.closeMenu(); } })),
        top: [
          this.input('amount', C.amount, '', Object.assign({ mode: 'decimal' }, off)),
          this.input('received', C.received, '', { type: 'date', max: G.TODAY, off: lock, cls: 'fd-b' + (lock ? ' off' : s.err.received ? ' bad' : '') })
        ],
        mid: [this.input('ref', C.ref, C.refHint), this.input('donor', C.donor, C.donorHint)],
        shown: f.shown, anon: !f.shown, nameCls: f.shown ? 'gg-o on' : 'gg-o', anonCls: f.shown ? 'gg-o' : 'gg-o on',
        asName: () => this.put('shown', true), asAnon: () => this.put('shown', false),
        end: (f.shown ? [this.input('pub', C.pub, C.pubHint)] : []).concat([this.input('note', C.note, C.noteHint)])
      };
    }
    ask(g) { return () => this.openDlg('del', { gone: g.id }); }
    view() {
      const s = this.state, c = C.cols;
      const v = {
        c: C, isList: s.screen === 'list', isForm: s.screen === 'form', isGift: s.screen === 'gift',
        closeBg: this.closeBg(), close: () => this.closeDlg(), menuClose: () => this.closeMenu()
      };
      const gone = s.dlg === 'del' && G.get(s.gone);
      if (gone) v.del = { body: C.delB(M(gone.amount), gone.donor, G.projectName(gone.project)), go: () => this.remove(gone) };
      if (v.isList) {
        const all = G.list(), l = G.search(s.q, s.filter);
        Object.assign(v, {
          q: s.q, setQ: (e) => this.setState({ q: e.target.value }), some: all.length > 0, empty: !all.length, noMatch: all.length > 0 && !l.length, hasRows: l.length > 0,
          cols: [c[2], c[1], c[3], c[0], c[4], c[5], c[6]], cReceived: c[0], cBy: c[5], total: C.total(l.length, M(G.sum(l))),
          filterName: G.projectName(s.filter) || C.all, filterLabel: C.project + ': ' + (G.projectName(s.filter) || C.all), filterOpen: s.menu === 'gg-pick', pickOpen: () => this.openMenu('gg-pick'),
          filters: [{ id: '', name: C.all }].concat(G.PROJECTS).map((x) => ({ name: x.name, on: x.id === s.filter, pick: () => { this.setState({ filter: x.id }); this.closeMenu(); } })),
          clear: () => { this.setState({ q: '', filter: '' }); this.focus('#gg-q'); },
          rows: l.map((g) => {
            const p = G.payout(g);
            return {
              href: '#/gift/' + g.id, edit: '#/edit/' + g.id, donor: g.donor, as: g.shown ? C.byName : C.byAnon, project: G.projectName(g.project), amount: M(g.amount), received: G.dmy(g.received), by: g.by,
              paid: p.paid ? C.paid(G.dmy(p.date)) : '', next: p.paid ? '' : G.dmy(p.date), locked: p.paid, del: this.ask(g),
              editLabel: C.edit + ' the gift from ' + g.donor, delLabel: p.paid ? C.noDel : C.del + ' the gift from ' + g.donor, delTitle: p.paid ? C.noDel : C.del
            };
          })
        });
      }
      if (v.isForm) { v.f = this.formVals(); v.pv = this.preview(s.form); }
      if (v.isGift) {
        const g = G.get(s.id) || {}, p = G.payout(g.id ? g : null);
        if (g.id) {
          const r = [[C.project, G.projectName(g.project)], [c[3], M(g.amount)], [C.received, G.dmy(g.received)], [C.ref, g.ref], [C.donor, g.donor], [C.showAs, G.publicName(g)],
            [C.payout, p.paid ? C.paid(G.dmy(p.date)) : G.dmy(p.date)], [C.recorded, C.by(g.by, G.dmy(g.recorded))]].concat(g.note ? [[C.note.replace(' (optional)', ''), g.note]] : []);
          v.d = { rows: r.map((x) => ({ k: x[0], v: x[1] })), locked: p.paid ? C.locked(G.dmy(p.date)) : '', canDel: !p.paid, del: this.ask(g), edit: '#/edit/' + g.id };
          v.pv = this.preview(g);
        }
      }
      return v;
    }
  }

  RDC.mount(GiversPage, { area: 'admin', on: 'Generous Givers' });
})();
