/* Agathos redesign concept: the frame around the admin pages and the project owner's
   Manage Project pages. One frame, two menus. On top of assets/redesign.js.

   The page template (#rd-page) holds only what goes in the main column. RDC.mount puts the
   header, the menu and the toast around it, then hands over to RD.mount.

     class HeroPage extends RDC.Page { view() { return {...}; } }
     RDC.mount(HeroPage, { area: 'admin', on: 'Homepage Hero' });

   RDC.Page gives each page
     this.openDlg(name, extra)   opens a dialog: state.dlg = name; focus goes to [data-first]
     this.closeDlg()             closes it and gives the focus back
     this.toast(text)            a short confirmation, read out by screen readers
     this.focus(selector)        focus after a render
   Esc closes the open dialog or dropdown (state.menu), Tab stays inside a dialog. */
(function (global) {
  'use strict';

  /* Same names as the menus of today. The admin menu loses one level: its three-level tree becomes
     groups with their pages, all visible. */
  const MENUS = {
    admin: [
      ['', [['Dashboard']]],
      ['Application', [['Project'], ['Impact Report'], ['Event'], ['Ticket'], ['Campaign']]],
      ['Site Content', [['Homepage Hero', 'redesign-admin-hero.html'], ['Other Slides']]],
      ['Financials', [['Generous Givers', 'redesign-admin-givers.html'], ['Recon Overview'], ['Disbursement Report']]],
      ['Users', [['User'], ['Role'], ['Organization']]],
      ['System', [['Health'], ['Configuration'], ['Logs']]]
    ],
    owner: [
      ['Set Up', [['Project Information'], ['Giving Settings', 'redesign-manage-giving.html'], ['Item Donations'], ['Volunteers']]],
      ['While Live', [['Seasons', 'redesign-manage-seasons.html'], ['Updates'], ['Transactions']]],
      ['Wrap Up', [['Impact Report']]]
    ]
  };
  const AREA = {
    admin: { title: 'Admin', sub: '', back: '', backHref: '', who: 'A', whoName: 'admin' },
    owner: { title: 'Manage Project', sub: 'Nepal Flash Flood Relief Program', back: 'Back to Project Page', backHref: 'redesign-project.html', who: 'N', whoName: 'National Churches Fellowship of Nepal' }
  };

  const LIST = '<rd-for list="{{cs.menu}}" as="mg"><div class="cs-grp"><rd-if value="{{mg.name}}"><small>{{mg.name}}</small></rd-if>' +
    '<rd-for list="{{mg.items}}" as="mi"><a href="{{mi.href}}" aria-current="{{mi.cur}}">{{mi.name}}</a></rd-for></div></rd-for>';

  function frame(inner) {
    return '<div class="agx cs">' +
      '<header class="hd"><div class="hd-in">' +
        '<a class="logo" href="redesign.html"><img src="assets/img/redesign/agathos-logo.png" alt="agathos"></a>' +
        '<span class="cs-area">{{cs.title}}</span>' +
        '<div class="hd-r"><rd-if value="{{cs.back}}"><a class="btn btn-o btn-sm only-d" href="{{cs.backHref}}">{{cs.back}}</a></rd-if>' +
          '<span class="me" role="img" aria-label="{{cs.whoLabel}}">{{cs.who}}</span>' +
          '<button class="burger" type="button" onClick="{{toggleMenu}}" aria-expanded="{{menuOpen}}" aria-controls="cs-sheet" aria-label="Menu"><svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M3 6h14M3 10h14M3 14h14" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg></button>' +
        '</div></div>' +
        '<rd-if value="{{menuOpen}}"><nav class="cs-sheet only-m" id="cs-sheet" aria-label="{{cs.title}}"><rd-if value="{{cs.back}}"><a class="btn btn-o" href="{{cs.backHref}}">{{cs.back}}</a></rd-if>' + LIST + '</nav></rd-if>' +
      '</header>' +
      '<div class="wrap cs-g"><nav class="cs-nav only-d" aria-label="{{cs.title}}"><rd-if value="{{cs.sub}}"><b class="cs-sub">{{cs.sub}}</b></rd-if>' + LIST + '</nav>' +
      '<main class="cs-main">' + inner + '</main></div>' +
      '<div class="cs-say" role="status"><rd-if value="{{toastText}}"><span class="cs-toast"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>{{toastText}}</span></rd-if></div>' +
      '</div>';
  }

  let opts = {};

  class ConsolePage extends RD.Page {
    constructor() {
      super();
      document.addEventListener('keydown', (e) => this.onKey(e));
    }
    /* the page's own values; it implements this instead of renderVals */
    view() { return {}; }
    renderVals() {
      const a = AREA[opts.area];
      return Object.assign({}, this.navVals(), {
        cs: {
          title: a.title, sub: a.sub, back: a.back, backHref: a.backHref, who: a.who, whoLabel: 'Signed in as ' + a.whoName,
          menu: MENUS[opts.area].map((g) => ({ name: g[0], items: g[1].map((i) => ({ name: i[0], href: i[1] || '#', cur: i[0] === opts.on ? 'page' : null })) }))
        },
        toastText: (this.state && this.state.toast) || ''
      }, this.view());
    }
    focus(sel) {
      const e = sel && document.querySelector(sel);
      if (e) e.focus({ preventScroll: false });
      return !!e;
    }
    openDlg(name, extra) {
      if (!(this.state && this.state.dlg)) this._from = document.activeElement;
      this.setState(Object.assign({ dlg: name }, extra));
      document.documentElement.style.overflow = 'hidden';
      this.focus('.pm [data-first]') || this.focus('.pm-x');
    }
    /* back: where the focus goes when the button that opened the dialog is gone */
    closeDlg(back) {
      const from = this._from;
      this._from = null;
      document.documentElement.style.overflow = '';
      this.setState({ dlg: '' });
      if (from && document.contains(from) && from !== document.body) from.focus();
      else this.focus(back);
    }
    toast(text) {
      clearTimeout(this._tt);
      this.setState({ toast: text });
      this._tt = setTimeout(() => this.setState({ toast: '' }), 3200);
    }
    closeBg() { return (e) => { if (e.target.classList && e.target.classList.contains('pm-bg')) this.closeDlg(); }; }
    onKey(e) {
      const s = this.state || {};
      if (s.dlg) {
        if (e.key === 'Escape') { e.preventDefault(); this.closeDlg(); }
        if (e.key !== 'Tab') return;
        const all = [...document.querySelectorAll('.pm button, .pm input, .pm textarea, .pm a[href]')].filter((x) => !x.disabled && x.offsetParent);
        const i = all.indexOf(document.activeElement);
        if (e.shiftKey ? i <= 0 : i === all.length - 1 || i < 0) { e.preventDefault(); all[e.shiftKey ? all.length - 1 : 0].focus(); }
        return;
      }
      if (s.menu) {
        const o = [...document.querySelectorAll('.fopt')], i = o.indexOf(document.activeElement);
        if (e.key === 'Escape' || e.key === 'Tab') { e.preventDefault(); this.closeMenu(); }
        else if (e.key === 'ArrowDown') { e.preventDefault(); o[Math.min(o.length - 1, i + 1)].focus(); }
        else if (e.key === 'ArrowUp') { e.preventDefault(); o[Math.max(0, i - 1)].focus(); }
        return;
      }
      if (s.menuOpen && e.key === 'Escape') { this.setState({ menuOpen: false }); this.focus('.burger'); }
    }
    /* a dropdown drawn by the page (.fmenu); id is the button that opens it */
    openMenu(name) {
      this.setState({ menu: name });
      this.focus('.fopt[aria-selected="true"]') || this.focus('.fopt');
    }
    closeMenu() {
      const n = this.state.menu;
      this.setState({ menu: '' });
      this.focus('#' + n);
    }
  }

  function mount(PageClass, o) {
    opts = o;
    const t = document.getElementById('rd-page');
    t.textContent = frame(t.textContent);
    return RD.mount(PageClass);
  }

  global.RDC = { Page: ConsolePage, mount: mount };
})(window);
