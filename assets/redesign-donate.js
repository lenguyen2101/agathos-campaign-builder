/* Agathos redesign concept: Donate page logic.
   Markup lives in redesign-donate.html (template #rd-page). Runtime: assets/redesign.js.
   The flow, its words and its rules follow /task237 on main (assets/task237.js, GitLab #237,
   with Josias's round of 18/12/2026); only the look is the redesign's. */
(function () {
  'use strict';

  /* the project the donation goes to: redesign-donate.html is Nepal, ?project=34751 is "Please Support agathos".
     tiers and tax come from the live project: 34751 has defaultLoveGiftTier STANDARD (10/15/20) and taxDeduction false (22/12/2026).
     bar: the concept preview switches at the top. */
  const IMG = 'assets/img/redesign/';
  const PROJECTS = {
    '102475': { title: 'Nepal Flash Flood Relief Program', photo: IMG + 'nepal-flood-town.jpg', alt: 'Flooded town in Nepal', by: 'NCF Nepal', logo: IMG + 'owner-nepal.jpg', logoCls: '', back: 'redesign-project.html', bar: true, tiers: '5', tax: true },
    '34751': { title: 'Please Support agathos', photo: IMG + 'agathos-team-office.jpg', alt: 'The agathos team at the office', by: 'agathos', logo: IMG + 'owner-agathos.jpg', logoCls: 'lo', back: 'redesign-project-private.html', bar: false, tiers: '10', tax: false }
  };
  const PID = PROJECTS[RD.query('project')] ? RD.query('project') : '102475';
  const PRJ = PROJECTS[PID];
  /* Donate is a popup on the live project page: coming back from it does not open the Private Project popup again */
  sessionStorage.setItem('agxDonate', PID);

  const TIERS = { '5': [5, 10, 15], '10': [10, 15, 20] };
  /* the line under each tier is a draft for the team (task237 plan D2) */
  const WHY = [
    'Keeps Agathos free of platform fees for every cause.',
    'Helps our team check and support each project on Agathos.',
    'Helps us bring more partners and causes onto Agathos.'
  ];
  /* stand-in for the paragraph on what Agathos stands for (Josias, 18/12: "Copy pending"): the homepage's line from the team */
  const ABOUT = 'Agathos doesn\u2019t charge platform fees. We depend on love gifts from donors like you so that we can continue supporting our partners.';
  const PAY = [
    { v: 'card', name: 'Credit card', note: '', monthly: true },
    { v: 'paynow', name: 'PayNow', note: 'For Singapore Only', monthly: false }
  ];
  const TITLES = { form: 'Donate', claim: 'Claim Tax Deduction', details: 'Tax Deduction Details', email: 'Donate As Guest' };
  const TO_PAY = 'Opens the AXS payment page, as today';
  const TO_LOGIN = 'Opens Log In / Sign Up, as today';

  function num(v) { const x = parseFloat(v); return isFinite(x) && x > 0 ? x : 0; }
  /* typing: digits and one point, two decimals at most */
  function clean(v) {
    v = String(v).replace(/[^\d.]/g, '');
    const i = v.indexOf('.');
    if (i >= 0) v = v.slice(0, i + 1) + v.slice(i + 1).replace(/\./g, '').slice(0, 2);
    return v.replace(/^0+(?=\d)/, '');
  }
  /* S$105, S$1.85, S$1,250: whole dollars without decimals */
  function fmt(c) {
    const d = c % 100 === 0 ? String(c / 100) : (c / 100).toFixed(2);
    const q = d.split('.');
    q[0] = q[0].replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    return 'S$' + q.join('.');
  }
  function emailOk(v) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(v).trim()); }
  function val(e) { return e && e.target && e.target.value != null ? String(e.target.value) : ''; }
  function reduced() { return !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches); }

  /* Review shortcuts. redesign-donate.html?state=<name> opens the flow in that state:
     filled, love, other, claim, details, guest. ?user=in starts signed in, ?tax=off starts with
     tax deduction off, ?tiers=10 uses the 10/15/20 tiers (default 5/10/15), ?gift=monthly starts on Monthly Donation. */
  const tiersQ = TIERS[RD.query('tiers')] ? RD.query('tiers') : PRJ.tiers;
  const FILLED = { amount: '100', lg: 0, pay: 'card' };
  const otherQ = String(Math.round(100 * TIERS[tiersQ][0] / 100));
  const PRESETS = {
    filled: FILLED,
    love: Object.assign({}, FILLED, { drawer: true, draft: 0 }),
    other: Object.assign({}, FILLED, { drawer: true, lg: 'other', lgOther: otherQ, otherAuto: true, draft: 'other', draftOther: otherQ, draftAuto: true }),
    claim: Object.assign({}, FILLED, { step: 'claim' }),
    details: Object.assign({}, FILLED, { step: 'details' }),
    guest: Object.assign({}, FILLED, { step: 'email' })
  };
  const BASE = {
    step: 'form', dir: '', guest: true, taxOn: true, tiers: '5',
    gift: 'once', agree: false, agreeErr: false,
    amount: '', lg: 0, lgOther: '', otherAuto: false, pay: '',
    drawer: false, drawerOut: false, draft: 0, draftOther: '', draftAuto: false,
    paySheet: false, payOut: false,
    name: '', nric: '', email: '', consent: false, updates: false,
    toast: '', toastOn: false
  };
  const START = Object.assign({}, PRESETS[RD.query('state')] || {}, { tiers: tiersQ },
    RD.query('user') === 'in' ? { guest: false } : {},
    RD.query('tax') === 'off' || !PRJ.tax ? { taxOn: false } : {},
    RD.query('gift') === 'monthly' ? { gift: 'monthly' } : {});

  class DonatePage extends RD.Page {
    st() { return Object.assign({}, BASE, START, this.state || {}); }

    amountC(s) { return Math.round(num(s.amount) * 100); }
    /* a tier's gift is rounded off to whole dollars, as production does today (Josias, 18/12): S$111 at 15% is S$17, not S$16.65 */
    tierC(s, i) { return Math.round(num(s.amount) * TIERS[s.tiers][i] / 100) * 100; }
    /* Other Amount opens filled with the default tier's gift (5% or 10%), as a plain number the donor can backspace */
    otherDefault(s) { const c = this.tierC(s, 0); return c ? String(c / 100) : ''; }
    lgC(s) { return s.lg === 'other' ? Math.round(num(s.lgOther) * 100) : this.tierC(s, s.lg); }
    /* Give Once / Monthly Donation, as production: monthly takes only the methods that can recur (the card), so it is picked already;
       the method picked for Give Once is kept for when the donor switches back */
    pays(s) { return s.gift === 'monthly' ? PAY.filter((p) => p.monthly) : PAY; }
    payV(s) { const m = this.pays(s); return m.length === 1 ? m[0].v : s.pay; }
    setGift(v) { clearTimeout(this._drawer); clearTimeout(this._paySheet); this.setState({ gift: v, agree: false, agreeErr: false, drawer: false, drawerOut: false, paySheet: false, payOut: false }); }
    /* when the button of the step can be pressed (task237 plan D11) */
    canGo(s) {
      if (s.step === 'email') return emailOk(s.email);
      if (s.step === 'details') return !!s.name.trim() && !!s.nric.trim() && (!s.guest || emailOk(s.email)) && s.consent;
      if (s.step === 'claim') return true;
      return this.amountC(s) > 0 && !!this.payV(s);
    }

    focus(sel, caretEnd) {
      const el = document.querySelector('#rd-app ' + sel);
      if (!el) return;
      el.focus({ preventScroll: true });
      if (caretEnd) { const n = el.value.length; el.setSelectionRange(n, n); }
    }
    toast(msg) {
      clearTimeout(this._tt);
      this.setState({ toast: msg, toastOn: true });
      this._tt = setTimeout(() => this.setState({ toastOn: false }), 2400);
    }

    /* a new step: the content slides in from the side it comes from (forward from the right, Back from the left) */
    goStep(name, dir) {
      clearTimeout(this._drawer); clearTimeout(this._paySheet);
      this.setState({ step: name, dir: dir || 'fwd', drawer: false, drawerOut: false, paySheet: false, payOut: false });
      this.focus('.phd h2');
    }
    back() { const s = this.st(); this.goStep(s.step === 'claim' || !s.taxOn ? 'form' : 'claim', 'back'); }
    /* Continue (signed in), Donate As Guest, Continue to Payment (task237 plan Part 2) */
    goOn() {
      const s = this.st();
      if (!this.canGo(s)) return;
      if (s.step === 'form' && s.gift === 'monthly' && !s.agree) {
        this.setState({ agreeErr: true });
        this.focus('.mcf input');
        const box = document.querySelector('#rd-app .mcf');
        if (box.scrollIntoView) box.scrollIntoView({ block: 'center', behavior: reduced() ? 'auto' : 'smooth' });
        return;
      }
      if (s.step === 'form' && s.taxOn) return this.goStep('claim');
      if (s.step === 'form' && s.guest) return this.goStep('email');
      this.toast(TO_PAY);
    }
    noThanks() { if (this.st().guest) this.goStep('email'); else this.toast(TO_PAY); }
    /* switching guest or tax on the review bar starts the panel again from its first screen */
    restart(patch) {
      clearTimeout(this._drawer); clearTimeout(this._paySheet);
      this.setState(Object.assign({ step: 'form', dir: '', drawer: false, drawerOut: false, paySheet: false, payOut: false }, patch));
    }

    /* closing a layer: it stays on screen while it slides away (the reverse of its opening), then goes */
    shut(key, outKey, patch) {
      clearTimeout(this['_' + key]);
      if (reduced()) { this.setState(Object.assign({}, patch, { [key]: false, [outKey]: false })); return; }
      this.setState(Object.assign({}, patch, { [outKey]: true }));
      this['_' + key] = setTimeout(() => this.setState({ [key]: false, [outKey]: false }), 200);
    }

    /* the love gift tiers. Desktop: a drawer over the right column, a tier closes it at once, Other Amount keeps it open to type;
       the shade or Esc close it. Phone: a sheet; picks wait for Save, and ×, the shade or Esc put back what was there */
    openDrawer() {
      const s = this.st();
      clearTimeout(this._drawer);
      this.setState({ drawer: true, drawerOut: false, paySheet: false, payOut: false, draft: s.lg, draftOther: s.lgOther, draftAuto: s.otherAuto });
      this.focus('.drw button.tier.on, .drw .tier.on > .tb');
    }
    closeDrawer(patch) { this.shut('drawer', 'drawerOut', patch); this.focus('.lgrow'); }
    saveDrawer() { const s = this.st(); this.closeDrawer({ lg: s.draft, lgOther: s.draftOther, otherAuto: s.draftAuto }); }
    pickTier(i) { if (RD.isMobile()) this.setState({ draft: i }); else this.closeDrawer({ lg: i }); }
    keys() { return RD.isMobile() ? ['draft', 'draftOther', 'draftAuto'] : ['lg', 'lgOther', 'otherAuto']; }
    /* Other Amount: the field appears filled with the default tier's gift; a number the donor typed is kept,
       a filled-in default follows the amount when Other is picked again */
    pickOther() {
      const s = this.st(), k = this.keys();
      const first = s[k[0]] !== 'other';
      const patch = { [k[0]]: 'other' };
      if (first && (s[k[1]] === '' || s[k[2]])) { const d = this.otherDefault(s); patch[k[1]] = d; patch[k[2]] = d !== ''; }
      this.setState(patch);
      this.focus('.drw .oi', first);
    }
    setOther(e) { const k = this.keys(); this.setState({ [k[0]]: 'other', [k[1]]: clean(val(e)), [k[2]]: false }); }

    /* phone: one line opens "Select Payment Method" from the bottom; a pick closes it */
    openPay() { clearTimeout(this._paySheet); this.setState({ paySheet: true, payOut: false, drawer: false, drawerOut: false }); this.focus('.pys .ib'); }
    closePay(patch) { this.shut('paySheet', 'payOut', patch); this.focus('.paysum'); }
    pickPay(v) { if (this.st().paySheet) this.closePay({ pay: v }); else this.setState({ pay: v }); }

    onKey(e) {
      if (e.key !== 'Escape') return;
      const s = this.st();
      if (s.paySheet && !s.payOut) return this.closePay();
      if (s.drawer && !s.drawerOut) return this.closeDrawer();
      location.href = PRJ.back;
    }

    renderVals() {
      const s = this.st(), M = RD.isMobile();
      const P = TIERS[s.tiers];
      const amountC = this.amountC(s), lgC = this.lgC(s), totalC = amountC + lgC;
      const cur = M ? s.draft : s.lg, curOther = M ? s.draftOther : s.lgOther;
      const monthly = s.gift === 'monthly', pays = this.pays(s), pay = this.payV(s), payFixed = pays.length === 1;
      const payM = PAY.filter((p) => p.v === pay)[0];
      const sw = (on) => 'sw' + (on ? ' on' : '');
      const go = s.dir ? ' go-' + s.dir : '';
      return {
        prj: PRJ, stageCls: 'stage' + (PRJ.bar ? '' : ' nb'),
        title: TITLES[s.step],
        canBack: s.step !== 'form',
        back: () => this.back(),
        phdCls: s.step !== 'form' ? 'phd hb' : 'phd',
        mainCls: 'pmain' + go,
        sideCls: 'pside st-' + s.step + go,
        isForm: s.step === 'form', isClaim: s.step === 'claim', isDetails: s.step === 'details', isEmail: s.step === 'email',
        isOnce: !monthly, isMonthly: monthly, guestOnce: s.guest && !monthly,
        onceCls: 'seg' + (monthly ? '' : ' on'), monthlyCls: 'seg' + (monthly ? ' on' : ''),
        giveOnce: () => this.setGift('once'), giveMonthly: () => this.setGift('monthly'),
        agree: s.agree, agreeErr: s.agreeErr,
        agreeCls: 'ck' + (s.agree ? ' on' : '') + (s.agreeErr ? ' bad' : ''),
        toggleAgree: () => this.setState({ agree: !s.agree, agreeErr: false }),
        guest: s.guest, user: !s.guest, taxOn: s.taxOn, taxOff: !s.taxOn,

        t5: s.tiers === '5', t10: s.tiers === '10', t5Cls: sw(s.tiers === '5'), t10Cls: sw(s.tiers === '10'),
        setT5: () => this.setState({ tiers: '5' }), setT10: () => this.setState({ tiers: '10' }),
        guestCls: sw(s.guest), userCls: sw(!s.guest), taxOnCls: sw(s.taxOn), taxOffCls: sw(!s.taxOn),
        setGuest: () => this.restart({ guest: true }), setUser: () => this.restart({ guest: false }),
        setTaxOn: () => this.restart({ taxOn: true }), setTaxOff: () => this.restart({ taxOn: false }),
        /* a click on the shade around the panel closes it */
        stageClick: (e) => { if (e.target.classList && e.target.classList.contains('stage')) location.href = PRJ.back; },

        amount: s.amount,
        setAmount: (e) => this.setState({ amount: clean(val(e)) }),
        /* desktop: the amount field takes the focus when the panel opens */
        amtRef: this._aref || (this._aref = (el) => { if (this._af) return; this._af = true; if (!RD.isMobile()) el.focus({ preventScroll: true }); }),
        /* the line in the form: the gift in dollars once there is an amount, with its % beside it; after a pick, production's menu reads "Other" */
        lgMain: s.lg === 'other' || amountC ? fmt(lgC) : P[s.lg] + '%',
        hasLgChip: s.lg === 'other' || amountC > 0,
        lgChip: s.lg === 'other' ? 'Other' : P[s.lg] + '%',
        lgRowCls: 'row lgrow' + (s.drawer && !s.drawerOut ? ' on' : ''),
        openDrawer: () => this.openDrawer(),

        pays: pays.map((p) => ({
          name: p.name, pre: p.note ? p.note + ' · ' : '', on: pay === p.v, isCard: p.v === 'card', isPaynow: p.v === 'paynow',
          cls: 'opt' + (pay === p.v ? ' on' : ''), pick: () => { if (!payFixed) this.pickPay(p.v); }
        })),
        payNone: !pay, payChosen: !!pay && !payFixed, payFixed: payFixed, payName: payM ? payM.name : '',
        payIsCard: pay === 'card', payIsPaynow: pay === 'paynow',
        openPay: () => this.openPay(),
        paySheet: s.paySheet && s.step === 'form' && M,
        payCls: 'dw pys' + (s.payOut ? ' out' : ''),
        closePay: () => this.closePay(),

        drawer: s.drawer && s.step === 'form',
        drawerCls: 'dw lgd' + (s.drawerOut ? ' out' : ''),
        closeDrawer: () => this.closeDrawer(),
        saveDrawer: () => this.saveDrawer(),
        about: ABOUT,
        tiers: P.map((p, i) => ({
          main: amountC ? fmt(this.tierC(s, i)) : p + '%', hasPct: amountC > 0, pct: p + '%', line: WHY[i],
          on: cur === i, cls: 'tier' + (cur === i ? ' on' : ''), pick: () => this.pickTier(i)
        })),
        otherOn: cur === 'other',
        otherCls: 'tier other' + (cur === 'other' ? ' on' : ''),
        otherVal: curOther,
        /* desktop: the field sits in the Other card, shown once it is picked; phone: under the cards */
        otherInCard: !M && cur === 'other',
        otherBelow: M && cur === 'other',
        /* phone: the cards show the amount only; the line of the chosen tier sits once under them */
        whyBelow: M && cur !== 'other',
        whyText: cur !== 'other' ? WHY[cur] : '',
        pickOther: () => this.pickOther(),
        setOther: (e) => this.setOther(e),

        apply: () => this.goStep('details'),
        noThanks: () => this.noThanks(),
        name: s.name, nric: s.nric, email: s.email,
        setName: (e) => this.setState({ name: val(e) }),
        setNric: (e) => this.setState({ nric: val(e) }),
        setEmail: (e) => this.setState({ email: val(e) }),
        consent: s.consent, updates: s.updates,
        toggleConsent: () => this.setState({ consent: !s.consent }),
        toggleUpdates: () => this.setState({ updates: !s.updates }),

        amountText: fmt(amountC), lgText: fmt(lgC), totalText: fmt(totalC),
        /* from S$1,000 the total is set a little smaller, so "Total Donation" and the amount stay on one line; "/ Month" takes room, so monthly goes by length */
        totCls: monthly ? (fmt(totalC).length > 8 ? 'xl' : fmt(totalC).length > 6 ? 'long' : '') : totalC >= 100000 ? 'long' : '',
        showPayRow: s.step !== 'form' && !!pay,
        showTag: s.step === 'details',
        goOff: !this.canGo(s),
        goOn: () => this.goOn(),
        goLogin: () => this.toast(TO_LOGIN),

        toastCls: 'toast' + (s.toastOn ? ' show' : ''),
        toastMsg: s.toast
      };
    }
  }

  const page = RD.mount(DonatePage);
  document.addEventListener('keydown', (e) => page.onKey(e));
})();
