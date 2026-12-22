/* Agathos redesign concept: Campaign page logic. Markup: redesign-campaign.html. Data: window.AGX.campaign.
   The floating "Start Giving" bar follows agathos.be: shown once half the banner has scrolled away,
   hidden while the "In this campaign" section is on screen; its button scrolls to that section. */
(function () {
  'use strict';

  const A = window.AGX;
  const C = A.campaign;
  const byId = id => A.projects.find(p => p.id === id);

  class CampaignPage extends RD.Page {
    constructor() {
      super();
      this.heroLow = false;
      this.causesIn = false;
      this.els = {};
      this.watching = false;
    }

    watch() {
      const hero = this.els.hero, causes = this.els.causes;
      if (this.watching || !hero || !causes || typeof IntersectionObserver === 'undefined') return;
      this.watching = true;
      new IntersectionObserver(([e]) => {
        this.heroLow = (e && typeof e.intersectionRatio === 'number' ? e.intersectionRatio : 1) <= 0.5;
        this.syncFloat();
      }, { threshold: [0, 0.5, 1] }).observe(hero);
      new IntersectionObserver(([e]) => {
        this.causesIn = !!(e && e.isIntersecting);
        this.syncFloat();
      }).observe(causes);
    }

    syncFloat() {
      const on = this.heroLow && !this.causesIn;
      if (on !== !!(this.state && this.state.floatOn)) this.setState({ floatOn: on });
    }

    renderVals() {
      const s = Object.assign({ floatOn: false }, this.state || {});
      const linked = C.linkedIds.map(byId);
      const spot = byId(C.spotlightId);
      const sum = C.summary;
      const events = 0;
      const pct = sum.goal > 0 ? Math.min(100, sum.funded / sum.goal * 100) : 0;
      return Object.assign(this.navVals(), {
        c: C,
        raised: AGXCards.money(sum.funded, 'SGD'),
        showGoal: !!C.showGoal && sum.goal > 0,
        goalBar: 'width: ' + pct.toFixed(1) + '%',
        goalLine: 'of ' + AGXCards.money(sum.goal, 'SGD') + ' goal',
        causeCount: String(sum.causes),
        donorCount: String(sum.donors),
        s: spot ? AGXCards.project(spot) : {},
        cards: linked.map(AGXCards.project),
        floatCls: s.floatOn ? 'cp-float on' : 'cp-float',
        floatText: linked.length + ' Causes' + (events > 0 ? ' · ' + events + ' events' : ''),
        startGiving: () => {
          const el = this.els.causes;
          if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        },
        heroRef: el => { this.els.hero = el; this.watch(); },
        causesRef: el => { this.els.causes = el; this.watch(); }
      });
    }
  }

  RD.mount(CampaignPage);
  RD.reveal('.cp-about-h, .cp-about-b, .cp-spot, .cp-all .h2, .cp-all .sub, .cp-grid .pcard');
})();
