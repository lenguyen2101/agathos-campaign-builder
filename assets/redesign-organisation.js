/* Agathos redesign concept: Organisation page logic.
   Markup lives in redesign-organisation.html (template #rd-page). Runtime: assets/redesign.js. */
(function () {
  'use strict';

  class OrganisationPage extends RD.Page {
    renderVals() {
      const s = Object.assign({ tab: 0, open: false }, this.state || {});
      const tab = (label, k, n) => ({ label: label, n: n, on: s.tab === k, pick: () => this.setState({ tab: k }), s: s.tab === k ? 'color: #354FA2; border-bottom-color: #354FA2' : 'color: #646E85; border-bottom-color: transparent' });
      return Object.assign(this.navVals(), {
        tabs: [tab('Projects', 0, '5'), tab('Events', 1, '0')],
        projPane: s.tab === 0 ? '' : 'display: none',
        evPane: s.tab === 1 ? '' : 'display: none',
        aboutCls: s.open ? 'ab-t' : 'ab-t clamp',
        aboutOpen: s.open,
        aboutLabel: s.open ? 'Show less' : 'Read more',
        toggleAbout: () => this.setState({ open: !s.open })
      });
    }
  }

  RD.mount(OrganisationPage);
})();
