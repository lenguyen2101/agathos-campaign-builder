/* Agathos redesign concept: Donate page logic.
   Markup lives in redesign-donate.html (template #rd-page). Runtime: assets/redesign.js. */
(function () {
  'use strict';

  /* Review shortcuts. redesign-donate.html?state=<name> opens the flow in that state:
     filled, love, errors, min, claim, details, details-errors, guest.
     ?user=in starts signed in, ?tax=off starts with tax deduction switched off. */
  const FILLED = { amount: '100', lg: 0, pay: 'card' };
  const PRESETS = {
    filled: FILLED,
    love: Object.assign({}, FILLED, { drawer: true, draft: 0 }),
    errors: { tried: true },
    min: { amount: '30', lg: 0, pay: 'paynow' },
    claim: Object.assign({}, FILLED, { step: 'claim' }),
    details: Object.assign({}, FILLED, { step: 'details' }),
    'details-errors': Object.assign({}, FILLED, { step: 'details', triedD: true, name: 'Tan Mei Ling', nric: 'S12345' }),
    guest: Object.assign({}, FILLED, { step: 'email' })
  };
  const START = Object.assign({}, PRESETS[RD.query('state')] || {},
    RD.query('user') === 'in' ? { guest: false } : {},
    RD.query('tax') === 'off' ? { taxOn: false } : {});

  class DonatePage extends RD.Page {
    renderVals() {
      const MOBILE = RD.isMobile();
      const INIT = START;
      const MIN = 50;
      const TIERS = [5, 10, 15];
      const LINES = [
        'Keeps Agathos free of platform fees for every cause.',
        'Helps our team check and support each project on Agathos.',
        'Helps us bring more partners and causes onto Agathos.'
      ];
      const s = Object.assign({ step: 'form', guest: true, taxOn: true, amount: '', lg: 0, lgOther: '', pay: '', drawer: false, draft: 0, draftOther: '', paySheet: false, tried: false, triedD: false, triedE: false, name: '', nric: '', email: '', consent: false, updates: false }, INIT, this.state || {});
      const set = (o) => this.setState(o);
      const val = (e) => (e && e.target && e.target.value != null) ? String(e.target.value) : (typeof e === 'string' ? e : '');
      const money = (v) => { v = v.replace(/[^0-9.]/g, ''); const p = v.split('.'); return p.length > 1 ? p[0].slice(0, 6) + '.' + p.slice(1).join('').slice(0, 2) : p[0].slice(0, 6); };
      const cents = (v) => { const n = Math.round(parseFloat(v) * 100); return isFinite(n) && n > 0 ? n : 0; };
      const fmt = (c) => { const d = c % 100 === 0 ? String(c / 100) : (c / 100).toFixed(2); const q = d.split('.'); q[0] = q[0].replace(/\B(?=(\d{3})+(?!\d))/g, ','); return 'S$' + q.join('.'); };
      const amountC = cents(s.amount);
      const lgOf = (k, other) => k === 'other' ? cents(other) : Math.round(amountC * TIERS[k] / 100);
      const lgC = lgOf(s.lg, s.lgOther);
      const totalC = amountC + lgC;
      const eligible = s.taxOn && amountC >= MIN * 100;
      const formOK = amountC > 0 && !!s.pay;
      const emailOK = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s.email.trim());
      const nricOK = /^[STFGM]\d{7}[A-Z]$/i.test(s.nric.trim());
      const payName = s.pay === 'card' ? 'Credit card' : (s.pay === 'paynow' ? 'PayNow' : '');
      const errAmount = s.tried && amountC <= 0;
      const errPay = s.tried && !s.pay;
      const formN = (errAmount ? 1 : 0) + (errPay ? 1 : 0);
      const errName = s.triedD && !s.name.trim();
      const errNric = s.triedD && !nricOK;
      const errEmailD = s.triedD && s.guest && !emailOK;
      const errConsent = s.triedD && !s.consent;
      const detN = (errName ? 1 : 0) + (errNric ? 1 : 0) + (errEmailD ? 1 : 0) + (errConsent ? 1 : 0);
      const errEmailE = s.triedE && !emailOK;
      const many = (n) => n === 1 ? 'Check the highlighted field to continue.' : 'Check the ' + n + ' highlighted fields to continue.';
      const go = (asUser) => {
        if (!formOK) return set({ tried: true });
        const guest = asUser ? false : s.guest;
        set({ tried: false, guest: guest, drawer: false, paySheet: false, step: eligible ? 'claim' : (guest ? 'email' : 'pay') });
      };
      const cur = MOBILE ? s.draft : s.lg;
      const curOther = MOBILE ? s.draftOther : s.lgOther;
      const titles = { form: 'Donate', claim: 'Claim Tax Deduction', details: 'Tax Deduction Details', email: 'Donate As Guest', pay: 'Secure Payment' };
      const backTo = { claim: 'form', details: 'claim', email: eligible ? 'claim' : 'form' };
      return {
        title: titles[s.step],
        canBack: !!backTo[s.step],
        back: () => set({ step: backTo[s.step] || 'form' }),
        isForm: s.step === 'form', isClaim: s.step === 'claim', isDetails: s.step === 'details', isEmail: s.step === 'email', isPay: s.step === 'pay',
        guest: s.guest, user: !s.guest, taxOn: s.taxOn, taxOff: !s.taxOn,
        guestCls: 'sw' + (s.guest ? ' on' : ''), userCls: 'sw' + (!s.guest ? ' on' : ''),
        taxOnCls: 'sw' + (s.taxOn ? ' on' : ''), taxOffCls: 'sw' + (!s.taxOn ? ' on' : ''),
        setGuest: () => set({ guest: true, step: 'form' }), setUser: () => set({ guest: false, step: 'form' }),
        setTaxOn: () => set({ taxOn: true, step: 'form' }), setTaxOff: () => set({ taxOn: false, step: 'form' }),
        amount: s.amount,
        setAmount: (e) => set({ amount: money(val(e)) }),
        amtCls: 'amt' + (errAmount ? ' bad' : ''),
        errAmount: errAmount,
        minText: 'S$' + MIN,
        taxNone: s.taxOn && amountC <= 0,
        taxBelow: s.taxOn && amountC > 0 && !eligible,
        taxOk: eligible,
        taxGap: fmt(Math.max(0, MIN * 100 - amountC)),
        lgMain: s.lg === 'other' ? (lgC ? fmt(lgC) : 'S$0') : (amountC ? fmt(lgC) : TIERS[s.lg] + '%'),
        hasLgChip: s.lg === 'other' || amountC > 0,
        lgChip: s.lg === 'other' ? 'Other amount' : TIERS[s.lg] + '%',
        openDrawer: () => set({ drawer: true, paySheet: false, draft: s.lg, draftOther: s.lgOther }),
        closeDrawer: () => set({ drawer: false }),
        saveDrawer: () => set({ drawer: false, lg: s.draft, lgOther: s.draftOther }),
        drawer: s.drawer && s.step === 'form',
        tiers: TIERS.map((p, i) => ({
          main: amountC ? fmt(Math.round(amountC * p / 100)) : p + '%',
          hasPct: amountC > 0, pct: p + '%', line: LINES[i], on: cur === i,
          cls: 'tier' + (cur === i ? ' on' : ''),
          pick: () => MOBILE ? set({ draft: i }) : set({ lg: i, drawer: false })
        })),
        otherOn: cur === 'other',
        otherCls: 'tier' + (cur === 'other' ? ' on' : ''),
        otherVal: curOther,
        otherDone: !MOBILE && cur === 'other',
        pickOther: () => MOBILE ? set({ draft: 'other' }) : set({ lg: 'other' }),
        setOther: (e) => MOBILE ? set({ draft: 'other', draftOther: money(val(e)) }) : set({ lg: 'other', lgOther: money(val(e)) }),
        pays: [['card', 'Credit card', ''], ['paynow', 'PayNow', 'For Singapore Only · ']].map((p) => ({
          name: p[1], pre: p[2], on: s.pay === p[0], isCard: p[0] === 'card', isPaynow: p[0] === 'paynow',
          cls: 'opt' + (s.pay === p[0] ? ' on' : ''),
          pick: () => set({ pay: p[0], paySheet: false })
        })),
        payNone: !s.pay, payChosen: !!s.pay, payName: payName, payPre: s.pay === 'paynow' ? 'For Singapore Only · ' : '',
        payRowCls: 'row dash' + (errPay ? ' bad' : ''),
        openPay: () => set({ paySheet: true, drawer: false }), closePay: () => set({ paySheet: false }),
        paySheet: s.paySheet && s.step === 'form' && MOBILE,
        errPay: errPay,
        formErr: formN > 0, formErrText: many(formN),
        goLogin: () => go(true), goGuest: () => go(false), goUser: () => go(true),
        apply: () => set({ step: 'details' }),
        noThanks: () => set({ step: s.guest ? 'email' : 'pay' }),
        name: s.name, nric: s.nric, email: s.email,
        setName: (e) => set({ name: val(e) }), setNric: (e) => set({ nric: val(e).toUpperCase().slice(0, 9) }), setEmail: (e) => set({ email: val(e) }),
        nameCls: 'in' + (errName ? ' bad' : ''), nricCls: 'in' + (errNric ? ' bad' : ''),
        emailCls: 'in' + (errEmailD ? ' bad' : ''), emailECls: 'in' + (errEmailE ? ' bad' : ''),
        errName: errName, okName: !errName, errNric: errNric, errEmailD: errEmailD, errEmailE: errEmailE, errConsent: errConsent,
        nricMsg: s.nric.trim() ? 'Check your NRIC/FIN. It has 9 characters, for example S1234567D.' : 'Enter your NRIC/FIN.',
        emailMsg: s.email.trim() ? 'Enter a valid email address, for example name@email.com.' : 'Enter your email address.',
        consent: s.consent, updates: s.updates,
        consentCls: 'ck' + (errConsent ? ' bad' : ''),
        toggleConsent: () => set({ consent: !s.consent }), toggleUpdates: () => set({ updates: !s.updates }),
        detErr: detN > 0, detErrText: many(detN),
        submitDetails: () => (s.name.trim() && nricOK && (!s.guest || emailOK) && s.consent) ? set({ triedD: false, step: 'pay' }) : set({ triedD: true }),
        submitEmail: () => emailOK ? set({ triedE: false, step: 'pay' }) : set({ triedE: true }),
        restart: () => set({ step: 'form', tried: false, triedD: false, triedE: false }),
        sideCls: 'pside st-' + s.step,
        phdCls: backTo[s.step] ? 'phd hb' : 'phd',
        amountText: fmt(amountC), lgText: fmt(lgC), totalText: fmt(totalC),
        showPayRow: s.step !== 'form' && !!s.pay,
        showTag: s.step === 'details',
        payLine: 'You will pay ' + fmt(totalC) + (payName ? ' by ' + payName : '') + ' on the secure AXS payment page.'
      };
    }
  }

  RD.mount(DonatePage);
})();
