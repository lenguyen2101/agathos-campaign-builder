/* Agathos redesign concept: Join an Event page logic. Markup: redesign-events.html. Data: window.AGX_EVENTS.
   Follows agathos.be/events:
   - Upcoming = events with status ONGOING, Past = COMPLETED; both pages fetch 6 at a time sorted by start time
     (oldest first, also on Past), "See more" adds the next 6
   - the events shown so far are grouped by date; groups run oldest first on Upcoming and newest first on Past
   - filters (one choice per group, a second tap clears it): Location Singapore; Date today, this week (Sunday to
     Saturday, labelled "This weekend"), this month, each meaning the event starts and ends inside that span;
     Ticket Type free or paid
   - a paid event with no active ticket shows "Sold Out"; a finished one "Event Ended"; otherwise "Free" or
     "From" and its lowest active ticket price
   Times are shown in Singapore time. "Now" is the day the data was copied (21/12/2026), so the page stays as it was. */
(function () {
  'use strict';

  // Hidden on the concept only (anh, 21/12/2026: the thumbnail of "Antioch Campus 2027" looks bad); the data file stays as copied.
  const HIDDEN = [44];
  const EVENTS = window.AGX_EVENTS.events.filter(e => HIDDEN.indexOf(e.id) < 0);
  const SIZE = 6;
  const CARDS = '.ev-date, .ev-card';
  const SG = 8 * 3600 * 1000;
  const NOW = Date.parse('2026-12-21T12:00:00+08:00');
  const IMG = 'assets/img/redesign/';
  const FILTERS = [
    { key: 'country', label: 'Location', opts: [['SG', 'Singapore']] },
    { key: 'date', label: 'Date', opts: [['today', 'Today'], ['weekend', 'This weekend'], ['month', 'This month']] },
    { key: 'ticketType', label: 'Ticket Type', opts: [['FREE', 'Free'], ['PAID', 'Paid']] }
  ];

  const sg = iso => new Date(Date.parse(iso) + SG);
  const p2 = n => String(n).padStart(2, '0');
  const dmy = d => p2(d.getUTCDate()) + '/' + p2(d.getUTCMonth() + 1) + '/' + d.getUTCFullYear();
  const my = d => p2(d.getUTCMonth() + 1) + '/' + d.getUTCFullYear();
  const hm = d => p2(d.getUTCHours()) + ':' + p2(d.getUTCMinutes());

  /* start and end of today, this week and this month in Singapore time, as epoch ms */
  function span(kind) {
    const n = new Date(NOW + SG);
    const y = n.getUTCFullYear(), m = n.getUTCMonth(), d = n.getUTCDate();
    let from, to;
    if (kind === 'today') { from = Date.UTC(y, m, d); to = Date.UTC(y, m, d + 1); }
    else if (kind === 'weekend') { const s = d - n.getUTCDay(); from = Date.UTC(y, m, s); to = Date.UTC(y, m, s + 7); }
    else { from = Date.UTC(y, m, 1); to = Date.UTC(y, m + 1, 1); }
    return [from - SG, to - SG - 1];
  }

  function groupOf(e) {
    const s = sg(e.start), en = e.end ? sg(e.end) : s;
    if (dmy(s) === dmy(en)) return dmy(s);
    if (my(s) === my(en)) return p2(s.getUTCDate()) + '-' + p2(en.getUTCDate()) + '/' + my(s);
    return dmy(s) + '-' + dmy(en);
  }

  function initials(name) {
    const w = String(name || '').replace(/[^A-Za-z0-9 ]/g, ' ').trim().split(/\s+/);
    return ((w[0] || '').charAt(0) + (w[1] || '').charAt(0)).toUpperCase() || '·';
  }

  function view(e) {
    const s = sg(e.start), en = e.end ? sg(e.end) : s;
    const time = dmy(s) === dmy(en) ? hm(s) + ' - ' + hm(en) : 'Starts at ' + hm(s);
    const where = [e.address1, e.city, e.country].map(x => x == null ? '' : x).join(' ');
    const free = e.eventType === 'FREE';
    const t = e.tickets;
    const soldOut = !free && t && (t.active === 0 || t.allSoldOut);
    const ended = !!e.end && Date.parse(e.end) < NOW;
    const by = e.orgId ? e.orgName : e.userName;
    let stLabel, price = '', stCls = 'ev-st';
    if (soldOut) stLabel = 'Sold Out';
    else if (ended) stLabel = 'Event Ended';
    else if (free) { stLabel = 'Free'; stCls = 'ev-st free'; }
    else { stLabel = 'From'; price = AGXCards.money(t ? t.minPrice : 0, e.currency); }
    return {
      id: e.id,
      title: e.title,
      img: e.img ? IMG + e.img : '',
      when: time + ' • ' + where,
      by: by || '',
      logo: e.orgLogo ? IMG + e.orgLogo : '',
      noLogo: !e.orgLogo,
      initials: initials(by),
      stLabel: stLabel,
      stCls: stCls,
      price: price
    };
  }

  function fromUrl() {
    const q = RD.query;
    const pick = (key, allowed) => allowed.indexOf(q(key)) >= 0 ? q(key) : '';
    return {
      past: q('tab') === 'past',
      country: pick('country', ['SG']),
      date: pick('date', ['today', 'weekend', 'month']),
      ticketType: pick('ticketType', ['FREE', 'PAID']),
      page: 0,
      sheet: false,
      modal: false
    };
  }

  function toUrl(s) {
    const p = new URLSearchParams();
    if (s.past) p.set('tab', 'past');
    if (s.country) p.set('country', s.country);
    if (s.date) p.set('date', s.date);
    if (s.ticketType) p.set('ticketType', s.ticketType);
    const qs = p.toString();
    const url = location.pathname + (qs ? '?' + qs : '');
    if (url !== location.pathname + location.search) history.replaceState(null, '', url);
  }

  class EventsPage extends RD.Page {
    constructor() {
      super();
      this.state = fromUrl();
      document.addEventListener('keydown', e => {
        if (e.key !== 'Escape') return;
        if (this.state.modal) this.setState({ modal: false });
        else if (this.state.sheet) this.setState({ sheet: false });
      });
    }

    go(patch) {
      this.setState(patch);
      toUrl(this.state);
    }

    matches(s) {
      const range = s.date ? span(s.date) : null;
      return EVENTS.filter(e => e.status === (s.past ? 'COMPLETED' : 'ONGOING') &&
        (!s.country || e.country === s.country) &&
        (!s.ticketType || e.eventType === s.ticketType) &&
        (!range || (Date.parse(e.start) >= range[0] && Date.parse(e.end) <= range[1])));
    }

    renderVals() {
      const s = this.state;
      const all = this.matches(s);
      const shown = all.slice(0, (s.page + 1) * SIZE);
      const byLabel = {};
      shown.forEach(e => {
        const k = groupOf(e);
        if (!byLabel[k]) byLabel[k] = { label: k, sort: Date.parse(e.start), events: [] };
        byLabel[k].events.push(view(e));
      });
      const groups = Object.keys(byLabel).map(k => byLabel[k])
        .sort((a, b) => s.past ? b.sort - a.sort : a.sort - b.sort)
        .map((g, i) => Object.assign(g, { cls: i === 0 ? 'ev-g first' : 'ev-g' }));
      const fcount = ['country', 'date', 'ticketType'].filter(k => s[k]).length;

      return Object.assign(this.navVals(), {
        upCount: String(EVENTS.filter(e => e.status === 'ONGOING').length),
        tabs: [
          { label: 'Upcoming', on: !s.past, pick: () => { if (s.past) this.go({ past: false, country: '', date: '', ticketType: '', page: 0 }); } },
          { label: 'Past', on: s.past, pick: () => { if (!s.past) this.go({ past: true, country: '', date: '', ticketType: '', page: 0 }); } }
        ],
        fgroups: FILTERS.map(f => ({
          label: f.label,
          opts: f.opts.map(([v, label]) => ({
            label: label,
            on: s[f.key] === v,
            pick: () => this.go({ [f.key]: s[f.key] === v ? '' : v, page: 0 })
          }))
        })),
        clearAll: () => this.go({ country: '', date: '', ticketType: '', page: 0 }),
        fcount: fcount ? String(fcount) : '',
        fbtnCls: fcount ? 'ev-fbtn on' : 'ev-fbtn',
        openSheet: () => this.setState({ sheet: true }),
        closeSheet: () => this.setState({ sheet: false }),
        closeSheetBg: e => { if (e.target && e.target.classList && e.target.classList.contains('ev-sheet-bg')) this.setState({ sheet: false }); },
        sheet: !!s.sheet,

        groups: groups,
        has: shown.length > 0,
        none: all.length === 0,
        more: shown.length < all.length,
        seeMore: () => RD.revealAdded(CARDS, () => this.setState({ page: s.page + 1 })),

        modal: !!s.modal,
        openCreate: () => this.setState({ modal: true }),
        closeModal: () => this.setState({ modal: false }),
        closeModalBg: e => { if (e.target && e.target.classList && e.target.classList.contains('amodal')) this.setState({ modal: false }); }
      });
    }
  }

  toUrl(RD.mount(EventsPage).state);
  RD.reveal(CARDS + ', .ev-filters, .ev-create');
})();
