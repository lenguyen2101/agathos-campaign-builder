/* Agathos: the seasons of a project (GitLab #240) together with the goal and milestones of each one (#245).
   For /task245 and /task245-settings (data-project="kalimantan", the seasons of /task240) and for the redesign
   pages redesign-project, redesign-manage-seasons and redesign-manage-giving (data-project="nepal").
   Rules and copy are in assets/task240-data.js. Season 1 is the page as it is now: its figures are the ones of
   the giving box (assets/task246-data.js), its goal and milestones those of assets/task245-data.js. Season 2 is
   there once the owner starts one; its goal is part of the season, its milestones are kept with the others.

     RDS.read()        {sea, ms}: the saved season and the goal and milestones that go with it
     RDS.save(sea)     saves the season; a season that is withdrawn takes its milestones with it
     RDS.list(sea)     every season, the first one first
     RDS.shown(sea)    the ones donors see: none until a new season is approved
     RDS.now(sea)      the number of the season that is open */
(function (global) {
  'use strict';

  const PROJECT = document.currentScript.dataset.project, START = '2026-08-28', C = SEA.COPY;

  function figures(ms) {
    const t = MS.totals(ms, PROJECT);
    SEA.use(PROJECT, { raised: t.raised, goal: t.goal, donors: t.count });
  }
  function sync(ms, sea) {
    const s = SEA.season2(sea), k = ms.seasons[2];
    if (!s) { k.ms = []; k.req = null; }
    else if (k.goal !== s.goal) {
      k.ms = MS.changeGoal(k, s.goal, sea.state === 'open' ? SEA.LIVE.raised : 0).ms;
      k.goal = s.goal;
    }
    return ms;
  }
  function read() {
    const ms = MS.load(), sea = SEA.load();
    figures(ms);
    return { ms: sync(ms, sea), sea: sea };
  }
  function save(sea) {
    SEA.save(sea);
    MS.save(sync(MS.load(), sea));
    return sea;
  }

  /* status: open, next (not open yet) or done */
  function list(sea) {
    const s = SEA.season2(sea), open = sea.state === 'open', S1 = SEA.S1, L = SEA.LIVE;
    const l = [{
      n: 1, name: '', title: C.season(1), status: open ? 'done' : 'open', chip: open ? C.closed : C.open, start: START, end: open ? SEA.OPENED : S1.end, goal: S1.goal, raised: S1.raised, count: S1.donors,
      line: open ? C.closed + ' · ' + SEA.money(S1.raised) + ' raised' : C.open + ' · ' + SEA.days(SEA.TODAY, S1.end) + ' days' + C.toGo
    }];
    if (s) l.push({
      n: 2, name: s.name, title: C.season(2) + ': ' + s.name, status: open ? 'open' : 'next', chip: open ? C.open : sea.state === 'review' ? C.inReview : C.opensOn(SEA.dmy(s.opens)),
      start: open ? SEA.OPENED : s.opens, end: s.end, goal: s.goal, raised: open ? L.raised : 0, count: open ? L.donors : 0,
      line: open ? C.open + ' · ' + SEA.days(SEA.NOW, s.end) + ' days' + C.toGo : s.opens ? C.opensOn(SEA.long(s.opens)) : ''
    });
    return l;
  }

  figures(MS.load());
  global.RDS = {
    PROJECT: PROJECT, read: read, save: save, list: list,
    shown: (sea) => (sea.state === 'open' || sea.state === 'later' ? list(sea) : []),
    now: (sea) => (sea.state === 'open' ? 2 : 1),
    known: (k) => SEA.STATES.some((s) => s[0] === k),
    /* one of SEA.STATES, keeping what the owner typed: there is no approve button on these pages */
    state: (k) => save(SEA.preset(k, SEA.load())),
    /* one of MS.STATES or MS.OWNER_STATES, with the season it is about; sampleOf says which one is on screen */
    sample: (k) => { save(SEA.preset(k === 'two' ? 'open' : 'one')); MS.save(MS.preset(k)); },
    sampleOf: (ms, sea) => ((sea.state === 'open' ? ms.state === 'two' : sea.state === 'one' && ms.state !== 'two') ? ms.state : ''),
    isMine: (key) => key === SEA.KEY || key === MS.KEY || key === GIV.KEY
  };
})(window);
