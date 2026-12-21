/* Agathos redesign concept: Support a Cause page logic. Markup: redesign-support-a-cause.html. Data: window.AGX.
   Filters, URL parameters and resets follow agathos.be/support-a-cause:
   - switching tab resets that tab's filters and drops the other tab's parameters
   - status or country change resets the category; any filter change goes back to the first page
   - 6 cards a page, "Load More" adds the next 6 */
(function () {
  'use strict';

  const A = window.AGX;
  const L = A.causeLabels;
  const SIZE = 6;
  const STATUS = [{ value: 'ONGOING', label: 'Status: Ongoing' }, { value: 'COMPLETED', label: 'Status: Completed' }];
  const P_COUNTRIES = [{ value: 'ALL', label: 'Country: All' }].concat(
    Array.from(new Set(A.projects.map(p => p.country).filter(Boolean))).sort().map(c => ({ value: c, label: c })));
  const O_COUNTRIES = [{ value: 'ALL', label: 'Country: All' }].concat(
    Object.keys(A.orgIdsByCountry).map(k => ({ value: k, label: A.orgIdsByCountry[k].name }))
      .sort((a, b) => a.label.localeCompare(b.label)));
  const P_DEFAULTS = { pStatus: 'ONGOING', pCat: 'ALL', pCountry: 'ALL', pPage: 0 };
  const O_DEFAULTS = { oCat: 'ALL', oCountry: 'ALL', oPage: 0 };

  const int = v => { const n = parseInt(v, 10); return isNaN(n) || n < 0 ? 0 : n; };

  function fromUrl() {
    const q = RD.query;
    return {
      tab: q('tab') === 'organizations' ? 'organizations' : 'projects',
      pStatus: q('projectStatus') === 'COMPLETED' ? 'COMPLETED' : 'ONGOING',
      pCat: q('projectCategory') || 'ALL',
      pCountry: q('projectCountry') || 'ALL',
      pPage: int(q('projectPage')),
      oCat: q('organizationCategory') || 'ALL',
      oCountry: q('organizationCountry') || 'ALL',
      oPage: 0,
      modal: false
    };
  }

  function toUrl(s) {
    const p = new URLSearchParams();
    p.set('tab', s.tab);
    if (s.tab === 'projects') {
      p.set('projectStatus', s.pStatus);
      p.set('projectCategory', s.pCat);
      p.set('projectCountry', s.pCountry);
      p.set('projectPage', String(s.pPage));
    } else {
      p.set('organizationCategory', s.oCat);
      p.set('organizationCountry', s.oCountry);
      p.set('organizationPage', String(s.oPage));
    }
    const url = location.pathname + '?' + p.toString();
    if (url !== location.pathname + location.search) history.replaceState(null, '', url);
  }

  function chip(key, label, count, active, pick) {
    return { label: label, count: count, on: key === active, pick: () => pick(key) };
  }

  class SupportPage extends RD.Page {
    constructor() {
      super();
      this.state = fromUrl();
      document.addEventListener('keydown', e => {
        if (e.key === 'Escape' && this.state.modal) this.setState({ modal: false });
      });
    }

    go(patch) {
      this.setState(patch);
      toUrl(this.state);
    }

    projects(s) {
      return A.projects.filter(p => p.status === s.pStatus &&
        (s.pCat === 'ALL' || p.causes.indexOf(s.pCat) >= 0) &&
        (s.pCountry === 'ALL' || p.country === s.pCountry));
    }

    orgs(s) {
      const cat = s.oCat === 'ALL' ? null : new Set(A.orgIdsByCause[s.oCat] || []);
      const where = s.oCountry === 'ALL' ? null : new Set((A.orgIdsByCountry[s.oCountry] || { ids: [] }).ids);
      return A.orgs.filter(o => (!cat || cat.has(o.id)) && (!where || where.has(o.id)));
    }

    orgCauseCounts(s) {
      if (s.oCountry === 'ALL') return A.orgCauseCounts;
      const where = new Set((A.orgIdsByCountry[s.oCountry] || { ids: [] }).ids);
      return A.orgCauseCounts
        .map(c => ({ causeName: c.causeName, projectCount: (A.orgIdsByCause[c.causeName] || []).filter(id => where.has(id)).length }))
        .filter(c => c.projectCount > 0);
    }

    renderVals() {
      const s = this.state;
      const isProjects = s.tab === 'projects';
      const pickP = k => this.go({ pCat: k, pPage: 0 });
      const pickO = k => this.go({ oCat: k, oPage: 0 });

      const pAll = isProjects ? this.projects(s) : [];
      const pShown = pAll.slice(0, (s.pPage + 1) * SIZE);
      const oAll = isProjects ? [] : this.orgs(s);
      const oShown = oAll.slice(0, (s.oPage + 1) * SIZE);

      const pChips = [chip('ALL', 'All Categories', 0, s.pCat, pickP)].concat(
        (A.projectCauseCounts[s.pStatus] || []).filter(c => L[c.causeName])
          .map(c => chip(c.causeName, L[c.causeName], c.projectCount, s.pCat, pickP)));
      const oChips = [chip('ALL', 'All Categories', 0, s.oCat, pickO)].concat(
        this.orgCauseCounts(s).filter(c => L[c.causeName])
          .map(c => chip(c.causeName, L[c.causeName], c.projectCount, s.oCat, pickO)));

      const sync = v => el => { if (el.value !== v) el.value = v; };

      return Object.assign(this.navVals(), {
        tabs: [
          { label: 'Projects', on: isProjects, pick: () => { if (!isProjects) this.go(Object.assign({ tab: 'projects' }, P_DEFAULTS)); } },
          { label: 'Organizations', on: !isProjects, pick: () => { if (isProjects) this.go(Object.assign({ tab: 'organizations' }, O_DEFAULTS)); } }
        ],
        isProjects: isProjects,
        isOrgs: !isProjects,

        pChips: pChips,
        statusOpts: STATUS,
        pCountryOpts: P_COUNTRIES,
        pStatusRef: sync(s.pStatus),
        pCountryRef: sync(s.pCountry),
        pickStatus: e => this.go({ pStatus: e.target.value, pCat: 'ALL', pPage: 0 }),
        pickPCountry: e => this.go({ pCountry: e.target.value, pCat: 'ALL', pPage: 0 }),
        pCards: pShown.map(p => AGXCards.project(p)),
        pHas: pShown.length > 0,
        pNone: isProjects && pAll.length === 0,
        pMore: pShown.length < pAll.length,
        pLoadMore: () => this.go({ pPage: s.pPage + 1 }),

        oChips: oChips,
        oCountryOpts: O_COUNTRIES,
        oCountryRef: sync(s.oCountry),
        pickOCountry: e => this.go({ oCountry: e.target.value, oCat: 'ALL', oPage: 0 }),
        oCards: oShown.map(o => AGXCards.org(o)),
        oHas: oShown.length > 0,
        oNone: !isProjects && oAll.length === 0,
        oMore: oShown.length < oAll.length,
        oLoadMore: () => this.go({ oPage: s.oPage + 1 }),

        modal: !!s.modal,
        openCreate: () => this.setState({ modal: true }),
        closeModal: () => this.setState({ modal: false }),
        closeModalBg: e => { if (e.target && e.target.classList && e.target.classList.contains('amodal')) this.setState({ modal: false }); }
      });
    }
  }

  toUrl(RD.mount(SupportPage).state);
})();
