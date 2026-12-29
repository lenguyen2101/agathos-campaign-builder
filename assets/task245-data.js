/* ============================================================================
   Agathos: Giving milestones, GitLab #245. The sample goal and milestones of each
   season, the rules, and every line of copy. No markup here: /task245,
   /task245-settings, redesign-manage-giving.html and redesign-project.html all read
   this file. The amount raised comes from assets/task246-data.js. Sample data, kept
   in this browser under KEY.
   ============================================================================ */
var MS=(function(){
'use strict';

var KEY='agathos.milestones.v1', MIN=2, MAX=5, TEXT_MAX=60;

/* A milestone is {text, amount}. Amounts add up: "reached when the total is". The last one has no amount of its
   own, it is always the goal, so the two can never disagree. */
var LIST=[
  {text:'First supplies on the way', amount:10000},
  {text:'Safe shelter for 100 families', amount:30000},
  {text:'First-aid kits for every shelter', amount:50000},
  {text:'The whole season funded'}
];
function clone(x){ return JSON.parse(JSON.stringify(x)); }
/* raised: null = what the gifts add up to; a number = a sample state for the review */
function seed(){
  return {state:'part', raised:null, seasons:{
    1:{open:true,  goal:74000, ms:clone(LIST), req:null},
    2:{open:false, goal:60000, ms:[], req:null},
    3:{open:false, goal:0, ms:[], req:null},
    4:{open:false, goal:0, ms:[], req:null}
  }};
}
function load(){ var raw=localStorage.getItem(KEY); return raw ? JSON.parse(raw) : seed(); }
function save(m){ localStorage.setItem(KEY, JSON.stringify(m)); return m; }

/* the cases to look at; donor and owner pages show the same one */
var STATES=[['part','Partly filled'],['none','No milestones'],['zero','Nothing raised'],['all','All reached'],['over','Over goal'],['long','Long text']];
var OWNER_STATES=[['part','Partly filled'],['none','No milestones'],['all','All reached'],['pending','Goal pending'],['up','Goal raised'],['down','Goal lowered']];
function preset(k){
  var m=seed(), s=m.seasons[1];
  m.state=k;
  if(k==='none') s.ms=[];
  if(k==='zero') m.raised=0;
  if(k==='all') m.raised=74000;
  if(k==='over') m.raised=83102;
  if(k==='long') s.ms[1].text='Safe shelter for 100 families until they can go back home';
  if(k==='pending') s.req={value:100000};
  if(k==='up'){ m.raised=74000; s.ms=changeGoal(s, 100000, 74000).ms; s.goal=100000; }
  if(k==='down'){ s.ms=changeGoal(s, 40000, 17417).ms; s.goal=40000; }
  return m;
}

var COPY={
  /* donors */
  toGo:function(a){ return a+' to go'; }, step:function(k, n){ return 'Milestone '+k+' of '+n; },
  count:function(done, n){ return done+' of '+n+' milestones reached'; }, reached:'Reached',
  all:function(n){ return 'All '+n+' milestones reached'; }, still:'You can still give to this project.',
  goalText:'The full goal',
  bar:function(done, n, r, g){ return done+' of '+n+' milestones reached. '+r+' raised of '+g+'.'; },
  /* the project owner */
  title:'Giving milestones',
  intro:'Split your goal into smaller steps so donors can see progress sooner. Each step fills as gifts come in.',
  none:'No milestones yet. Donors see one bar for the whole goal.',
  add:'Add milestones', edit:'Edit milestones',
  noGoal:function(n){ return 'Season '+n+' has no goal yet. You can add milestones once its goal is set.'; },
  setGoal:'Set a goal', changeGoal:'Change goal', notSet:'Not set',
  early:'This season has not opened, so you can change its goal at any time.',
  goalT:function(n){ return 'Goal for Season '+n; }, goalL:'Fundraising goal (S$)', goalSave:'Save goal',
  season:function(n){ return 'Season '+n; }, seasons:'Season', open:'Open now', closed:'Not open yet',
  dlg:function(n){ return 'Milestones for Season '+n; },
  colText:'What it pays for', colAmt:'Reached when total is',
  last:'Same as your goal', locked:'Reached. The amount is locked, but you can still change the text.',
  more:'Add milestone', max:'You can have up to 5 milestones.',
  remove:function(n){ return 'Remove milestone '+n; }, clear:'Remove all milestones',
  cancel:'Cancel', save:'Save milestones', saved:'Milestones saved.', goalSaved:'Goal saved.',
  err:{text:'Describe this milestone.', amount:'Enter an amount.', goal:'Enter an amount above 0.',
    raised:function(a){ return 'Must be more than '+a+', the amount already raised.'; },
    prev:function(n, a){ return 'Must be more than milestone '+n+' ('+a+').'; },
    goalMax:function(a){ return 'Must be less than your goal ('+a+').'; }},
  up:'Your last milestone will move to the new goal.',
  upFull:'Every milestone is reached, so a new last milestone will be added at the new goal.',
  down:function(l){ return (l.length===1 ? 'This milestone will be removed: ' : 'These milestones will be removed: ')+l.join(', ')+'.'; },
  pending:'Your goal change is being reviewed. Milestones follow the current goal until then.',
  newLast:function(a){ return 'Your goal is now '+a+'. Describe the new last milestone.'; }
};
var money=GIV.money;

/* the milestones with their amounts filled in; fewer than two is the same as none */
function full(s){
  if(!s.goal || s.ms.length<MIN) return [];
  return s.ms.map(function(x, i){ return {text:x.text, amount:i===s.ms.length-1 ? s.goal : x.amount}; });
}
/* What donors see. width: share of the goal, so the filled part of the bar is the real percentage. fill: 0 to 100. */
function progress(s, raised){
  var from=0, next=-1, list=full(s).map(function(x, i){
    var done=raised>=x.amount, r={n:i+1, text:x.text||COPY.goalText, amount:x.amount, done:done, next:false,
      width:(x.amount-from)/s.goal*100, fill:Math.max(0, Math.min(100, (raised-from)/(x.amount-from)*100))};
    if(!done && next<0){ next=i; r.next=true; }
    from=x.amount; return r;
  });
  return {list:list, n:list.length, done:list.filter(function(x){ return x.done; }).length, next:next<0 ? null : list[next], all:list.length>0 && next<0};
}
function toGo(p, raised){ return p.next ? COPY.toGo(money(Math.ceil((p.next.amount-raised)*100)/100)) : ''; }
/* The two lines under the bar. Closed: the milestone being filled. Open: how many are reached, as the list below
   now says the rest. The list takes the place of the summary, so nothing is on screen twice. */
function summary(p, raised, open){
  if(p.all) return {head:COPY.all(p.n), sub:open ? '' : COPY.still};
  return open ? {head:COPY.count(p.done, p.n), sub:''} : {head:p.next.text, sub:COPY.step(p.next.n, p.n)+' · '+toGo(p, raised)};
}

/* The milestones after the goal moves. A reached milestone never turns unreached, except with five of them already,
   when the last one has to move. */
function changeGoal(s, goal, raised){
  var ms=clone(s.ms), last=ms[ms.length-1], gone=[], added=false;
  if(ms.length<MIN) return {ms:[], removed:[], added:false};
  if(goal>s.goal && raised>=s.goal && ms.length<MAX){ last.amount=s.goal; ms.push({text:''}); added=true; }
  if(goal<s.goal) ms=ms.filter(function(x, i){ var out=i<ms.length-1 && x.amount>=goal; if(out) gone.push(x); return !out; });
  if(ms.length<MIN) ms=[];
  return {ms:ms, removed:gone, added:added};
}
/* what the change-goal dialog says before the owner sends it */
function goalNote(s, goal, raised){
  if(s.ms.length<MIN || !goal || goal===s.goal) return '';
  var c=changeGoal(s, goal, raised);
  if(goal>s.goal) return c.added ? COPY.upFull : COPY.up;
  return c.removed.length ? COPY.down(c.removed.map(function(x){ return money(x.amount); })) : COPY.up;
}

/* ---------- the editor ---------- */
/* rows: [{text, amount (as typed), locked}], the last one is the goal */
function draft(s, raised){
  var f=full(s);
  if(!f.length) return [{text:'', amount:'', locked:false}, {text:'', amount:'', locked:false}];
  return f.map(function(x){ return {text:x.text, amount:money(x.amount).slice(2), locked:raised>=x.amount}; });
}
function check(rows, s, raised){
  var prev=0, prevN=0, E=COPY.err;
  return rows.map(function(r, i){
    var e={}, a=GIV.parseAmount(r.amount);
    if(!r.text.trim()) e.text=E.text;
    if(i<rows.length-1 && !r.locked){
      if(!a) e.amount=E.amount;
      else if(a<=raised) e.amount=E.raised(money(raised));
      else if(a<=prev) e.amount=E.prev(prevN, money(prev));
      else if(a>=s.goal) e.amount=E.goalMax(money(s.goal));
    }
    if(a){ prev=Math.max(prev, a); prevN=i+1; }
    return e;
  });
}
function bad(errs){ return errs.some(function(e){ return e.text || e.amount; }); }
function commit(rows){
  return rows.map(function(r, i){ return i===rows.length-1 ? {text:r.text.trim()} : {text:r.text.trim(), amount:GIV.parseAmount(r.amount)}; });
}

/* the open request to change the goal of the open season, as {value, reason, at}; null when there is none */
function request(s){
  var r=s.req;
  return r ? {value:r.value, reason:r.reason||'More families have asked for help, so we need to raise more.', at:r.at ? new Date(r.at) : new Date(2026,10,11,9,30)} : null;
}

/* the figures of the giving box, in the picked sample state */
function totals(m, project){
  var t=GIV.totals(project);
  t.goal=m.seasons[1].goal;
  if(m.raised!==null){ t.online=m.raised-t.agathos; if(t.online<0){ t.online=m.raised; t.agathos=0; } t.raised=m.raised; if(!m.raised) t.count=0; }
  return t;
}

return {KEY:KEY, MIN:MIN, MAX:MAX, TEXT_MAX:TEXT_MAX, COPY:COPY, STATES:STATES, OWNER_STATES:OWNER_STATES, seed:seed, load:load, save:save, preset:preset,
  full:full, progress:progress, toGo:toGo, summary:summary, changeGoal:changeGoal, goalNote:goalNote, draft:draft, check:check, bad:bad, commit:commit, request:request, totals:totals};
})();
