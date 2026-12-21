/* Agathos redesign concept: project and organisation card values, shared by the Campaign and Support a Cause pages.
   Data: window.AGX (assets/redesign-sac-data.js). The rules follow the live cards on agathos.be:
   - amount only on Appeal pages whose fund is goal-based or goal-less; "of S$goal" only when goal-based
   - Introductory pages: "Find Out More"; completed or archived pages, and pages with no fund: "View Details"
   - trust marks under the by-line, except on Introductory pages; Tax-deductible and Completed on the photo
   Concept choices: the country only (no city), the bar and % of the Home cards. */
(function (global) {
  'use strict';

  var IMG = 'assets/img/redesign/';
  var TRUST = { AGATHOS_VERIFIED: 'agathos Trustmark', CHARITY_REGISTERED: 'Registered Charity' };
  var TRUST_ICON = { AGATHOS_VERIFIED: IMG + 'badges/agathos-trustmark.svg', CHARITY_REGISTERED: IMG + 'badges/registered-charity.svg' };
  /* The live cause icons (agathos.be/content/images/icons/cause-icons), saved under the cause key. */
  var CAUSE_ICON = ['ANIMALWELFARE', 'ARTS', 'CHILDREN', 'COMMUNITY', 'DISABILITY', 'DISCIPLESHIP', 'EDUCATION', 'ELDERLY', 'ENVIRONMENT',
    'FAMILIES', 'FOODSECURITY', 'GENDER_EQUALITY', 'HEALTHCARE', 'HUMANITARIAN', 'LEGACY', 'MARKETPLACE_INNOVATION', 'MARRIAGE_FAMILY',
    'MENTALHEALTH', 'MISSIONS_EVANGELISM', 'POVERTY', 'SPORTS', 'WATER_SANITATION', 'WORSHIP_PRAYER'];
  var CAUSE_ALIAS = { ANIMAL: 'ANIMALWELFARE', GENDER: 'GENDER_EQUALITY' };

  function causeIcon(c) {
    var k = CAUSE_ALIAS[c] || c;
    return CAUSE_ICON.indexOf(k) >= 0 ? IMG + 'causes/' + k + '.svg' : '';
  }

  function money(n, cur) {
    var sym = !cur || cur === 'SGD' ? 'S$' : cur === 'USD' ? 'US$' : cur + ' ';
    var whole = Math.round(n * 100) % 100 === 0;
    return sym + Number(n).toLocaleString('en-US', { minimumFractionDigits: whole ? 0 : 2, maximumFractionDigits: 2 });
  }

  function initials(name) {
    var w = String(name || '').replace(/[^A-Za-z0-9 ]/g, ' ').trim().split(/\s+/);
    return ((w[0] || '').charAt(0) + (w[1] || '').charAt(0)).toUpperCase() || '·';
  }

  function project(p) {
    var labels = global.AGX.causeLabels;
    var intro = p.pageType === 'INTRODUCTORY';
    var done = p.status === 'COMPLETED' || p.status === 'ARCHIVED';
    var funded = p.fundVariant === 'goal-based' || p.fundVariant === 'goal-less';
    var showAmt = !intro && p.pageType === 'APPEAL' && funded;
    var goalBased = showAmt && p.fundVariant === 'goal-based' && p.goal > 0;
    var pct = goalBased ? p.raised / p.goal * 100 : 0;
    var btn = intro ? 'Find Out More' : (done || !funded) ? 'View Details' : '';
    var by = p.orgName || p.userName || '';
    var trust = intro ? [] : (p.trust || []).map(function (t) {
      return { label: TRUST[t] || t, icon: TRUST_ICON[t] || '', cls: t === 'CHARITY_REGISTERED' ? 'tm tm-c' : 'tm tm-a' };
    });
    return {
      id: p.id,
      href: p.id === 102475 ? 'redesign-project.html' : '#',
      title: p.title,
      img: p.img ? IMG + p.img : '',
      phCls: p.img ? 'ph' : 'ph none',
      tax: !!p.taxDeduction,
      done: done,
      hasBadge: !!p.taxDeduction || done,
      cause: p.causes && p.causes.length ? (labels[p.causes[0]] || p.causes[0]) : '',
      causeIcon: p.causes && p.causes.length ? causeIcon(p.causes[0]) : '',
      causes: (p.causes || []).map(function (c) { return labels[c] || c; }),
      country: p.country || '',
      by: by,
      logo: p.orgLogo ? IMG + p.orgLogo : '',
      noLogo: !p.orgLogo,
      initials: initials(by),
      trust: trust,
      hasTrust: trust.length > 0,
      showAmt: showAmt,
      showBar: goalBased,
      barStyle: 'width: ' + Math.min(100, pct).toFixed(1) + '%',
      amt: showAmt ? money(p.raised, p.currency) : '',
      amtSub: goalBased ? 'raised of ' + money(p.goal, p.currency) : 'raised',
      pct: goalBased ? Math.round(pct).toLocaleString('en-US') + '%' : '',
      btn: btn,
      hasFoot: showAmt || !!btn
    };
  }

  function org(o) {
    var name = o.name || '';
    return {
      id: o.id,
      name: name,
      banner: o.banner ? IMG + o.banner : '',
      noBanner: !o.banner,
      letter: name.charAt(0).toUpperCase(),
      logo: o.logo ? IMG + o.logo : '',
      noLogo: !o.logo,
      initials: initials(name),
      charity: !!o.registeredCharity,
      about: o.about || '',
      causes: (o.causes || []).map(function (c) { return global.AGX.causeLabels[c] || c; }),
      causeBadges: (o.causes || []).map(function (c) { return { label: global.AGX.causeLabels[c] || c, icon: causeIcon(c) }; }),
      hasCauses: !!(o.causes && o.causes.length),
      place: o.country || ''
    };
  }

  global.AGXCards = { project: project, org: org, money: money, causeIcon: causeIcon };
})(window);
