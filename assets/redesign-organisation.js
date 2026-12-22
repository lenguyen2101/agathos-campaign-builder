/* Agathos redesign concept: Organisation page logic.
   Markup lives in redesign-organisation.html (template #rd-page). Runtime: assets/redesign.js.
   Data: window.AGX_ORGS (assets/redesign-org-data.js) for the organisation, window.AGX for its project cards.
   No id opens The Treasure Box Singapore; ?id=574 opens National Churches Fellowship of Nepal; ?tab=events opens Events.
   The rules follow agathos.be/organization/<slug>: the place line is city, state, country of the first location; the address
   is address1, city, state, country, postal code; a social link is labelled by its type, a website by its host name;
   the project cards carry no by-line. Concept choice: country names instead of the stored codes. */
(function () {
  'use strict';

  const IMG = 'assets/img/redesign/';
  const COUNTRY = { SG: 'Singapore', NP: 'Nepal' };
  const SOCIAL_NAME = { TWITTER: 'X', INSTAGRAM: 'Instagram', FACEBOOK: 'Facebook', LINKEDIN: 'LinkedIn' };
  const SOCIAL_IMG = { TWITTER: 'x.png', INSTAGRAM: 'instagram.png', FACEBOOK: 'facebook.png', LINKEDIN: 'linkedin.png' };
  const SOCIAL_BASE = { TWITTER: 'https://x.com/', INSTAGRAM: 'https://instagram.com/', FACEBOOK: 'https://facebook.com/', LINKEDIN: 'https://linkedin.com/in/' };

  const query = new URLSearchParams(location.search);
  const ORG = window.AGX_ORGS[query.get('id')] || window.AGX_ORGS[71];
  const SHARE_URL = 'https://agathos.be/organization/' + ORG.slug;

  function social(s) {
    let url = null;
    try { url = new URL(s.accountAddress); } catch (e) { url = null; }
    const img = SOCIAL_IMG[s.type] ? IMG + 'social/' + SOCIAL_IMG[s.type] : '';
    return {
      name: url ? (SOCIAL_NAME[s.type] || url.hostname) : s.accountAddress,
      link: url ? s.accountAddress : (SOCIAL_BASE[s.type] || 'https://') + s.accountAddress,
      img: img,
      globe: !img
    };
  }

  class OrganisationPage extends RD.Page {
    constructor() {
      super();
      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && this.st().share) this.setState({ share: false });
      });
      window.addEventListener('resize', () => {
        cancelAnimationFrame(this._raf);
        this._raf = requestAnimationFrame(() => { if (!this._dead) this.setState({}); });
      });
    }
    componentWillUnmount() { this._dead = true; clearTimeout(this._copyT); }
    st() { return Object.assign({ tab: query.get('tab') === 'events' ? 'events' : 'projects', open: false, long: false, share: false, copied: false }, this.state || {}); }
    pickTab(t) {
      this.setState({ tab: t });
      const p = new URLSearchParams(location.search);
      if (t === 'events') p.set('tab', 'events'); else p.delete('tab');
      const q = p.toString();
      history.replaceState(null, '', location.pathname + (q ? '?' + q : ''));
    }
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
      this._copyT = setTimeout(() => { if (!this._dead) this.setState({ copied: false }); }, 2000);
    }
    renderVals() {
      const s = this.st();
      const o = ORG;
      const c = AGXCards.org(o);
      const loc = o.location;
      const country = COUNTRY[loc.country] || loc.country;
      const place = [loc.city, loc.state, country].filter(Boolean).join(', ');
      const address = [loc.address1, loc.city, loc.state, country, loc.postalCode].filter(Boolean).join(', ');
      const socials = o.socials.filter((x) => x.accountAddress).map(social);
      const cards = o.projects.map((id) => AGXCards.project(window.AGX.projects.find((p) => p.id === id)));
      const tab = (label, key) => ({ label: label, on: s.tab === key, pick: () => this.pickTab(key) });
      const enc = encodeURIComponent;
      return Object.assign(this.navVals(), {
        rootRef: this._rref || (this._rref = () => {
          document.documentElement.style.overflow = this.st().share ? 'hidden' : '';
        }),
        banner: c.banner, noBanner: c.noBanner, letter: c.letter, bannerAlt: o.name + ' banner',
        logo: c.logo, noLogo: c.noLogo, initials: c.initials, logoAlt: o.name + ' logo',
        name: o.name,
        place: place,
        charity: c.charity,
        hasSub: !!place || c.charity,
        causes: c.causeBadges,
        hasCauses: c.causeBadges.length > 0,
        about: o.causeDetails,
        aboutCls: s.open ? 'ab-t' : 'ab-t clamp',
        aboutRef: this._aref || (this._aref = (el) => {
          if (!el || this.st().open) return;
          const long = el.scrollHeight > el.clientHeight + 1;
          if (long !== this.st().long) this.setState({ long: long });
        }),
        aboutLong: s.long || s.open,
        aboutOpen: s.open,
        aboutLabel: s.open ? 'Show less' : 'Read more',
        toggleAbout: () => this.setState({ open: !s.open }),
        email: loc.email || '', mailto: 'mailto:' + loc.email,
        phone: loc.phone || '', tel: 'tel:' + loc.phone,
        address: address,
        socials: socials,
        hasSocials: socials.length > 0,
        tabs: [tab('Projects', 'projects'), tab('Events', 'events')],
        isProjects: s.tab === 'projects',
        isEvents: s.tab === 'events',
        pCards: cards,
        pHas: cards.length > 0,
        pNone: cards.length === 0,
        shareOpen: s.share,
        openShare: () => this.setState({ share: true, copied: false }),
        closeShare: () => this.setState({ share: false }),
        closeShareBg: (e) => { if (e.target && e.target.classList && e.target.classList.contains('pm-bg')) this.setState({ share: false }); },
        shareUrl: SHARE_URL,
        qr: IMG + o.qr,
        qrName: 'QRCode-' + o.name + '.png',
        fbHref: 'https://www.facebook.com/sharer/sharer.php?u=' + enc(SHARE_URL) + '&quote=' + enc(o.name) + '&hashtag=%23agathos',
        waHref: 'https://api.whatsapp.com/send?text=' + enc(SHARE_URL),
        copy: () => this.copyLink(),
        copied: s.copied, notCopied: !s.copied,
        copyLabel: s.copied ? 'Copied' : 'Copy',
        copyCls: s.copied ? 'sh-c on' : 'sh-c'
      });
    }
  }

  RD.mount(OrganisationPage);
  RD.reveal('.about, .og .pcard');
})();
