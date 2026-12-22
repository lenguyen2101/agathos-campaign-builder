/* Agathos redesign concept: private project page logic. Markup: redesign-project-private.html.
   Content is agathos.be/projects/Please-Support-agathos-34751 (22/12/2026), an unlisted project.
   As on the live page, a private project opens its popup on every visit and again from "Learn more",
   has no "Support a Cause" step in the breadcrumb and no Similar Projects.
   The live list shows a donor's username, or "guest". Here the rows given by an account carry sample
   usernames (no real donor is named) and guests show as "A supporter". */
(function () {
  'use strict';

  const SHARE_URL = 'https://agathos.be/projects-template/Please-Support-agathos-34751';
  /* The latest ten, newest first: date (Singapore time), S$, who (none: a guest). */
  const GIFTS = [
    ['30 Sep 2026', 10, 'grace.lim'], ['27 Sep 2026', 1, 'daniel_koh'], ['18 Sep 2026', 4000, 'offline'], ['7 Sep 2026', 300, 'hannahtan'], ['3 Sep 2026', 70, 'joshua.ng'],
    ['21 Oct 2025', 500], ['20 Oct 2025', 20], ['20 Oct 2025', 50, 'rachelwong'], ['20 Oct 2025', 20], ['20 Oct 2025', 50]
  ].map(([date, amt, by]) => {
    const offline = by === 'offline', person = !!by && !offline;
    return {
      date: date, amt: 'S$' + amt.toLocaleString('en-US'), who: offline ? 'Raised offline' : by || 'A supporter',
      offline: offline, person: person, guest: !by, ini: person ? by.charAt(0).toUpperCase() : ''
    };
  });

  /* back from Donate (a popup on this same page on the live site): the Private Project popup stays closed */
  const FROM_DONATE = sessionStorage.getItem('agxDonate') === '34751';
  sessionStorage.removeItem('agxDonate');

  class PrivateProjectPage extends RD.Page {
    constructor() {
      super();
      document.addEventListener('keydown', (e) => {
        if (e.key !== 'Escape') return;
        const s = this.st();
        if (s.pv) this.setState({ pv: false });
        else if (s.lb) this.setState({ lb: false });
        else if (s.share) this.setState({ share: false });
      });
    }
    st() { return Object.assign({ pv: !FROM_DONATE, tab: 0, bd: false, lb: false, share: false, copied: false }, this.state || {}); }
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
      this._copyT = setTimeout(() => this.setState({ copied: false }), 2000);
    }
    renderVals() {
      const s = this.st();
      const bgClose = (cls, key) => (e) => { if (e.target && e.target.classList && e.target.classList.contains(cls)) this.setState({ [key]: false }); };
      return Object.assign(this.navVals(), {
        stageRef: () => {
          const o = this.st();
          document.documentElement.style.overflow = o.pv || o.lb || o.share ? 'hidden' : '';
          if (!o.pv) this._pvEl = null;
        },
        pvOpen: s.pv,
        pvRef: (el) => { if (this._pvEl !== el) { this._pvEl = el; el.focus({ preventScroll: true }); } },
        openPv: () => this.setState({ pv: true }),
        closePv: () => this.setState({ pv: false }),
        closePvBg: bgClose('amodal', 'pv'),
        ptabs: ['Project', 'Message Board', 'Updates', 'Contributions'].map((label, k) => ({ label: label, on: s.tab === k, pick: () => this.setState({ tab: k }) })),
        isT0: s.tab === 0, isT1: s.tab === 1, isT2: s.tab === 2, isT3: s.tab === 3,
        gifts: GIFTS,
        recent: GIFTS.slice(0, 3),
        allGifts: () => { this.setState({ tab: 3 }); document.querySelector('.ptabs').scrollIntoView({ behavior: 'smooth', block: 'start' }); },
        bdOpen: s.bd,
        toggleBd: () => this.setState({ bd: !s.bd }),
        lbOpen: s.lb,
        openLb: () => this.setState({ lb: true }),
        lbClose: () => this.setState({ lb: false }),
        lbBg: (e) => { const c = e.target && e.target.classList; if (c && (c.contains('lb') || c.contains('lb-stage'))) this.setState({ lb: false }); },
        shareOpen: s.share,
        openShare: () => this.setState({ share: true, copied: false }),
        closeShare: () => this.setState({ share: false }),
        closeShareBg: bgClose('pm-bg', 'share'),
        copy: () => this.copyLink(),
        copied: s.copied, notCopied: !s.copied,
        copyLabel: s.copied ? 'Copied' : 'Copy',
        copyCls: s.copied ? 'sh-c on' : 'sh-c'
      });
    }
  }

  RD.mount(PrivateProjectPage);
  RD.reveal('.pane > .pb, .trust, .recent, .who');
})();
