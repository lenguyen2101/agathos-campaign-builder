/* ============================================================================
   Agathos: Generous Givers, GitLab #246. Gifts that reached Agathos by bank
   transfer, the rules for recording and paying them out, and every line of copy.
   No markup here: /task246, /task246-project, /task245, the redesign admin page
   and redesign-project.html all read this file.
   Sample data. The donors are made up. Gifts are kept in this browser under KEY.
   ============================================================================ */
var GIV=(function(){
'use strict';

var TODAY='2026-11-12';
var KEY='agathos.givers.v1';
var ADMIN='admin';

var PROJECTS=[
  {id:'nepal', name:'Nepal Flash Flood Relief Program'},
  {id:'kalimantan', name:'Sayang Kalimantan 2026'},
  {id:'erbil', name:'Special Needs Centre in Erbil'},
  {id:'care', name:'Care packages for migrant workers'}
];
/* shown: true = the donor's name, false = Anonymous. pub: the name donors see; empty means the donor name.
   recorded: the day the admin saved it, which decides the payout */
var SEED=[
  {id:'g4', project:'nepal',      amount:5000,  received:'2026-11-02', recorded:'2026-11-03', ref:'DBS-20261102-7731', donor:'Bright Harbour Foundation', shown:true,  pub:'', note:'Introduced at the October donor dinner.', by:ADMIN},
  {id:'g3', project:'kalimantan', amount:5000,  received:'2026-11-02', recorded:'2026-11-03', ref:'DBS-20261102-7745', donor:'Bright Harbour Foundation', shown:true,  pub:'', note:'', by:ADMIN},
  {id:'g2', project:'care',       amount:8000,  received:'2026-10-28', recorded:'2026-10-29', ref:'OCBC-20261028-1180', donor:'Kestrel Marine Pte Ltd', shown:true, pub:'Kestrel Marine', note:'', by:ADMIN},
  {id:'g1', project:'erbil',      amount:20000, received:'2026-09-14', recorded:'2026-09-15', ref:'DBS-20260914-0042', donor:'Private donor A', shown:false, pub:'', note:'Asked not to be named.', by:ADMIN}
];
/* the other gifts of the sample project: S$12,417 from 64 donors online, of which these are the latest */
var ONLINE={sum:12417, count:64}, GOAL=74000, DAYS=262;
var PEOPLE=[
  {name:'esther.goh', date:'2026-11-10', amount:30},
  {name:'marcuslee',  date:'2026-10-21', amount:30},
  {name:'priya_nair', date:'2026-10-14', amount:100}
];

var COPY={
  title:'Generous Givers',
  intro:'Money that came straight to Agathos for a project. Each gift shows on the project page and goes into the project’s next payout.',
  add:'Record a gift', editT:'Edit gift', viewT:'Gift details', save:'Save gift', cancel:'Cancel', edit:'Edit', view:'View', del:'Delete', back:'Back to Generous Givers',
  search:'Search donor, project or bank reference', all:'All projects',
  cols:['Received','Project','Donor','Amount','Payout','Recorded by','Action'],
  byName:'Shown by name', byAnon:'Shown as Anonymous',
  paid:function(d){ return 'Paid '+d; },
  total:function(n, m){ return n+(n===1?' gift':' gifts')+' · '+m+' in total'; },
  project:'Project', projectPh:'Choose a project', amount:'Amount (S$)', received:'Date received',
  ref:'Bank reference', refHint:'From the Agathos bank statement.',
  donor:'Donor name', donorHint:'For our records. Only admins see this.',
  showAs:'Show on the project page as', showName:'Donor’s name', showAnon:'Anonymous',
  pub:'Name to show (optional)', pubHint:'Leave empty to use the donor name above.',
  note:'Note (optional)', noteHint:'Only admins see this.',
  preview:'On the project page', payout:'Payout',
  willPay:function(d){ return 'This gift will be in the payout on '+d+'.'; },
  recorded:'Recorded', by:function(w, d){ return d+' by '+w; },
  err:{project:'Choose a project.', amount:'Enter an amount above 0.', received:'Enter the date the money arrived.', future:'This date is in the future.', ref:'Enter the bank reference.', dup:'This bank reference is already recorded.', donor:'Enter the donor’s name.'},
  delT:'Delete this gift?',
  delB:function(a, d, p){ return a+' from '+d+' will be removed from '+p+' and from its next payout.'; },
  keep:'Keep gift', delGo:'Delete gift',
  locked:function(d){ return 'Paid out on '+d+'. The project, amount and date can’t change now. You can still change how the donor is shown.'; },
  noDel:'This gift has been paid out, so it can’t be deleted.',
  empty:'No gifts recorded yet', emptyB:'Record money that reached Agathos by bank transfer.',
  none:'No gifts match your search.', clear:'Clear search',
  added:'Gift recorded.', updated:'Gift updated.', deleted:'Gift deleted.',
  /* what donors see */
  tag:'Brought in by Agathos', anon:'Anonymous',
  tagNote:'“Brought in by Agathos” marks a gift from a person or organisation that Agathos introduced to this project.',
  online:'Online', offline:'Offline',
  line:function(n, r, g){ return n+' contributions so far, '+r+' raised of '+g+'.'; }
};

function clone(x){ return JSON.parse(JSON.stringify(x)); }
function money(n){ return 'S$'+Number(n).toLocaleString('en-US', {minimumFractionDigits:n%1 ? 2 : 0, maximumFractionDigits:2}); }
function dmy(iso){ var p=iso.split('-'); return p[2]+'/'+p[1]+'/'+p[0]; }
var MON=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
function long(iso){ var p=iso.split('-'); return +p[2]+' '+MON[p[1]-1]+' '+p[0]; }
function projectName(id){ var p=PROJECTS.filter(function(x){ return x.id===id; })[0]; return p ? p.name : ''; }

function list(){ var raw=localStorage.getItem(KEY); return raw ? JSON.parse(raw) : clone(SEED); }
function write(l){ localStorage.setItem(KEY, JSON.stringify(l)); }
function get(id){ return list().filter(function(g){ return g.id===id; })[0] || null; }
function reset(){ localStorage.removeItem(KEY); }

/* Paid on the 20th of the month after it is recorded; a weekend moves to Monday. This is the rule of
   finance-data.js, counted from the day it is recorded so a late entry never lands in a payout already sent. */
function payoutDate(recorded){
  var p=recorded.split('-'), d=new Date(Date.UTC(+p[0], +p[1], 20)), w=d.getUTCDay();
  if(w===6) d.setUTCDate(22); if(w===0) d.setUTCDate(21);
  return d.toISOString().slice(0,10);
}
function payout(g){ var d=payoutDate(g ? g.recorded : TODAY); return {date:d, paid:d<=TODAY}; }

function parseAmount(v){ var s=String(v).replace(/[,\s]/g,'').replace(/^S?\$/i,''); return /^\d+(\.\d{1,2})?$/.test(s) ? +s : 0; }
function normRef(r){ return String(r).replace(/\s/g,'').toUpperCase(); }
/* f: {project, amount, received, ref, donor} as typed. id: the gift being edited, if any. */
function check(f, id){
  var e={}, E=COPY.err;
  if(!projectName(f.project)) e.project=E.project;
  if(!(parseAmount(f.amount)>0)) e.amount=E.amount;
  if(!/^\d{4}-\d{2}-\d{2}$/.test(f.received)) e.received=E.received; else if(f.received>TODAY) e.received=E.future;
  if(!normRef(f.ref)) e.ref=E.ref;
  else if(list().some(function(g){ return g.id!==id && normRef(g.ref)===normRef(f.ref); })) e.ref=E.dup;
  if(!f.donor.trim()) e.donor=E.donor;
  return e;
}
function save(f, id){
  var l=list(), old=id && l.filter(function(g){ return g.id===id; })[0];
  var g={id:id||'g'+Date.now().toString(36), project:f.project, amount:parseAmount(f.amount), received:f.received, ref:f.ref.trim(), donor:f.donor.trim(),
    shown:!!f.shown, pub:(f.pub||'').trim(), note:(f.note||'').trim(), recorded:old ? old.recorded : TODAY, by:old ? old.by : ADMIN};
  /* once paid out, what was paid stays as it was */
  if(old && payout(old).paid){ g.project=old.project; g.amount=old.amount; g.received=old.received; }
  write(old ? l.map(function(x){ return x.id===id ? g : x; }) : [g].concat(l));
  return g;
}
function remove(id){
  var g=get(id);
  if(!g || payout(g).paid) return false;
  write(list().filter(function(x){ return x.id!==id; }));
  return true;
}
function search(q, project){
  q=q.trim().toLowerCase();
  return list().filter(function(g){
    return (!project || g.project===project) && (!q || (g.donor+' '+g.pub+' '+projectName(g.project)+' '+g.ref).toLowerCase().indexOf(q)>=0);
  }).sort(function(a,b){ return a.received<b.received ? 1 : a.received>b.received ? -1 : 0; });
}
function sum(l){ return l.reduce(function(t,g){ return t+g.amount; }, 0); }

/* ---------- what the project page shows ---------- */
function publicName(g){ return g.shown ? (g.pub||g.donor) : COPY.anon; }
function contributions(project){
  return PEOPLE.map(function(p){ return {name:p.name, date:p.date, amount:p.amount, agathos:false, anon:false}; })
    .concat(list().filter(function(g){ return g.project===project; }).map(function(g){ return {name:publicName(g), date:g.received, amount:g.amount, agathos:true, anon:!g.shown}; }))
    .sort(function(a,b){ return a.date<b.date ? 1 : a.date>b.date ? -1 : 0; });
}
/* the total raised already holds the gifts above, so the parts always add up to it */
function totals(project){
  var mine=list().filter(function(g){ return g.project===project; }), a=sum(mine);
  return {online:ONLINE.sum, agathos:a, offline:0, raised:ONLINE.sum+a, count:ONLINE.count+mine.length, goal:GOAL, days:DAYS};
}

return {TODAY:TODAY, KEY:KEY, PROJECTS:PROJECTS, COPY:COPY, money:money, dmy:dmy, long:long, projectName:projectName,
  list:list, get:get, reset:reset, write:write, payout:payout, payoutDate:payoutDate, check:check, save:save, remove:remove, search:search, sum:sum,
  parseAmount:parseAmount, publicName:publicName, contributions:contributions, totals:totals};
})();
