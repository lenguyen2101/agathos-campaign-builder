/* Agathos redesign concept: Home page logic.
   Markup lives in redesign.html (template #rd-page). Runtime: assets/redesign.js. */
(function () {
  'use strict';

  /* Make a difference today: these four, drawn from the live list with the shared card. */
  const HOME_CARDS = [102475, 110603, 69302, 94504];

  class HomePage extends RD.Page {
    componentWillUnmount() { this._dead = true; clearInterval(this._timer); }
    st() { return Object.assign({ i: 0, prev: -1, c: 0 }, this.state || {}); }
    go(to) { const s = this.st(); const n = 6; const i = ((to % n) + n) % n; this.setState({ i: i, prev: s.i }); }
    start() {
      clearInterval(this._timer);
      this._timer = setInterval(() => { if (this._dead) return; this.go(this.st().i + 1); }, 5000);
    }
    renderVals() {
      const s = this.st();
      const slides = [
        { k: 'Impact giving for the hidden', t: 'Hidden Causes. Visible Impact.', size: 'xl', d: 'Where faith finds the forgotten.\nA collective movement by a group of Christian Leaders who serve or support social & community charities to reflect God\u2019s heart.', cta: 'View Campaign', href: 'redesign-campaign.html' },
        { k: 'Agathos community', t: 'We\u2019re proud of you, Daniel', size: 'xl', d: 'Our co-founder, Daniel Long, is the 2026 Marketplace Impact Award winner at the Salt&Light Inspiration Awards', cta: 'Read the article' },
        { k: 'Impact story: YWAM Beirut Impact', t: 'Agathos champions Christian ground-up initiatives', size: 'l', d: '45,000 hot meals distributed in Lebanon to displaced families', cta: '' },
        { k: 'Impact story: Mission Seed Fund', t: 'Agathos stands behind Singapore\u2019s call to the Great Commission', size: 'l', d: '$199,000 raised in support of home-grown missionaries from Singapore', cta: 'Support the Cause' },
        { k: 'Impact story: Lakeside Family Services', t: 'Agathos empowers everyday Christians who aspire to make a difference', size: 'm', d: 'A youth-led initiative raised $18,000 for disadvantaged families through a walkathon', cta: '' },
        { k: 'Agathos crowdsourcing', t: 'Be part of something bigger', size: 'xl', d: 'Agathos champions Christian ground-up initiatives. Join our partners as they make a difference in their communities.', cta: 'Browse Initiatives' }
      ];
      const n = slides.length;
      const cur = slides[s.i];
      const nx = (s.i + 1) % n;
      const hs = (k) => k === s.i ? 'z-index: 2; clip-path: inset(0 0 0 0); transition: clip-path 1.1s cubic-bezier(.7,0,.2,1)' : (k === s.prev ? 'z-index: 1; clip-path: inset(0 0 0 0); transition: none' : 'z-index: 0; clip-path: inset(0 0 0 100%); transition: none');
      const maxC = 1;
      const vals = Object.assign(this.navVals(), {
        stageRef: this._sref || (this._sref = (el) => { if (el && !this._on) { this._on = true; this.start(); } }),
        slide: { k: cur.k, t: cur.t, d: cur.d, cta: cur.cta, href: cur.href || 'redesign-project.html', cls: 'ht ' + cur.size, n: '0' + (s.i + 1) },
        nextT: slides[nx].t,
        dashes: slides.map((x, k) => ({ s: k < s.i ? 'width: 100%; transition: none' : (k === s.i ? 'width: 100%; transition: width 5s linear' : 'width: 0; transition: none') })),
        hprev: () => { this.go(s.i - 1); this.start(); },
        hnext: () => { this.go(s.i + 1); this.start(); },
        homeCards: HOME_CARDS.map(id => AGXCards.project(window.AGX.projects.find(x => x.id === id))),
        ctrack: 'transform: translateX(-' + (s.c * 408) + 'px)',
        cprev: () => this.setState({ c: Math.max(0, s.c - 1) }),
        cnext: () => this.setState({ c: Math.min(maxC, s.c + 1) }),
        cprevS: s.c === 0 ? 'opacity: 0.4' : 'opacity: 1',
        cnextS: s.c === maxC ? 'opacity: 0.4' : 'opacity: 1'
      });
      for (let k = 0; k < n; k++) { vals['h' + k] = hs(k); vals['u' + k] = 'opacity: ' + (k === nx ? 1 : 0); }
      return vals;
    }
  }

  /* S$1M+ counts in thousands without the plus: "S$640K+" is wider than its card. */
  const COUNTS = {
    '91': { to: 91, text: n => String(n) },
    'S$1M+': { to: 1000, text: n => 'S$' + n + 'K' },
    '2,500+': { to: 2500, text: n => n.toLocaleString('en-US') + '+' }
  };

  function countUp(card, delay) {
    const node = card.querySelector('.num').firstChild, end = node.nodeValue, c = COUNTS[end];
    if (!c) return;
    const t0 = performance.now() + delay;
    const tick = (now) => {
      const p = Math.min(1, Math.max(0, (now - t0) / 1600));
      node.nodeValue = p === 1 ? end : c.text(Math.round(c.to * (1 - Math.pow(1 - p, 3))));
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }

  RD.mount(HomePage);
  RD.reveal('.impact .eyebrow, .impact .h2, .sec .ch, .ctrack .pcard, .partners .h2, .pg .pt, .rh, .rg .rf, .tp .pol, .tp .tt, .verse .wrap');
  RD.reveal('.imp-g .st', countUp);
})();
