/* ============================================================================
   Agathos: Project seasons, GitLab #240, version 2 after Josias's review of 29/12/2026.
   The rules, the sample figures and every line of copy for the project page (/task240,
   redesign-project.html) and the owner's page (/task240-manage, redesign-manage-seasons.html).
   No markup here. The redesign pages show another sample project: SEA.use('nepal').
   A season is only there once the owner starts one: nobody has to plan ahead. One season
   is open at a time, and starting it tells the donors of the season before it.
   Sample data, kept in this browser under KEY.
   ============================================================================ */
var SEA=(function(){
'use strict';

var KEY='agathos.task240.v2', NAME_MAX=40, NOTE_MAX=300;
/* the owner starts the season on TODAY; Agathos approves it on OPENED; the open season is shown on NOW */
var TODAY='2026-11-12', OPENED='2026-11-14', NOW='2026-11-26';
var PROJECT='Sayang Kalimantan 2026', OWNER='Wally Tham';
/* season 1 is the live page as it is. mail: its donors who can get an email */
var S1={raised:73612, goal:80000, donors:243, mail:231, end:'2026-12-15'};
var SAMPLE={name:'Ready for dry season', goal:60000, end:'2027-04-30', opens:'', tell:true, note:''};
/* two weeks after season 2 opened. visited and again are out of the 231 donors emailed */
var LIVE={raised:8450, donors:31, visited:96, again:24, recent:[['S$100','25/11/2026'],['S$50','24/11/2026'],['S$215','22/11/2026']]};

/* The sample projects of the pages that also show milestones. There, season 1 has the figures of
   assets/task245-data.js. off: donors who chose not to get emails. first: the state before anything is saved.
   kalimantan: the season of /task240, on /task245 and /task245-settings. nepal: the redesign pages */
var PROFILES={kalimantan:{key:KEY, first:'one', project:PROJECT, owner:OWNER, off:12, end:'2027-08-01'}, nepal:{
  key:'agathos.task240.nepal.v1', first:'one', project:'Nepal Flash Flood Relief Program', owner:'National Churches Fellowship of Nepal', off:5, end:'2027-08-01',
  namePh:'e.g. Rebuilding homes before the monsoon',
  sample:{name:'Recovery and rebuilding', goal:60000, end:'2027-04-30', opens:'', tell:true, note:''},
  live:{raised:8450, donors:31, visited:27, again:9, recent:[['S$100','2026-11-25','esther.goh'],['S$50','2026-11-24','guest'],['S$215','2026-11-22','priya_nair']]}
}};
var FIRST='open';

var STATES=[['one','No new season'],['review','In review'],['open','Season 2 open'],['later','Opens later']];

/* {state, draft: what the owner typed, or null for the sample, told: emailed after opening, reminded} */
function preset(k, m){ return {state:k, draft:k==='one' || !m ? null : m.draft, told:false, reminded:false}; }
function load(){ var raw=localStorage.getItem(KEY); return raw ? JSON.parse(raw) : preset(FIRST); }
function save(m){ localStorage.setItem(KEY, JSON.stringify(m)); return m; }

function season2(m){
  if(m.state==='one') return null;
  var s=JSON.parse(JSON.stringify(m.draft||SAMPLE));
  if(m.state==='later'){ if(!s.opens) s.opens='2027-05-01'; if(s.end<=s.opens) s.end='2027-10-31'; }
  return s;
}

function money(n){ return 'S$'+Number(n).toLocaleString('en-US', {maximumFractionDigits:2}); }
function dmy(iso){ var p=iso.split('-'); return p[2]+'/'+p[1]+'/'+p[0]; }
var MON=['January','February','March','April','May','June','July','August','September','October','November','December'];
function long(iso){ var p=iso.split('-'); return +p[2]+' '+MON[p[1]-1]+' '+p[0]; }
function days(from, to){ return Math.max(0, Math.round((Date.parse(to)-Date.parse(from))/864e5)); }
function pct(r, g){ return (r/g*100).toFixed(2).replace(/\.?0+$/,'')+'%'; }
/* DD/MM/YYYY as typed, to YYYY-MM-DD; '' when it is not a real date */
function iso(v){
  var p=/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/.exec(v.trim()); if(!p) return '';
  var d=new Date(Date.UTC(+p[3], p[2]-1, +p[1]));
  return d.getUTCDate()===+p[1] && d.getUTCMonth()===p[2]-1 ? d.toISOString().slice(0,10) : '';
}
function amount(v){ var s=String(v).replace(/[,\s]/g,'').replace(/^S?\$/i,''); return /^\d+$/.test(s) ? +s : 0; }

var COPY={
  /* the owner */
  title:'Seasons', start:'Start a new season',
  intro:'Need more funding? Start a new season here instead of creating a new project. Your page, link and donors stay.',
  noPlan:'No need to plan ahead. Start one whenever you need it.',
  again:'When you need more funding again, you can start Season 3 here.',
  season:function(n){ return 'Season '+n; },
  open:'Open now', closed:'Closed', inReview:'In review', opensOn:function(d){ return 'Opens '+d; },
  raised:function(r, g){ return r+' raised of '+g; }, goal:function(g){ return 'Goal '+g; },
  donors:function(n){ return n+' donors'; }, ends:function(d){ return 'ends '+d; }, ended:function(d){ return 'ended '+d; },
  step:function(n){ return 'Step '+n+' of 2'; },
  formT:'Start a new season',
  formI:'Your current page becomes Season 1. The story, photos and link stay the same, and you can edit them at any time.',
  name:'What is this season for?', namePh:'e.g. New filters for every shelter',
  goalL:'Fundraising goal (S$)', endL:'End date', opensL:'Opening date (optional)', datePh:'DD/MM/YYYY',
  opensHint:'Leave empty to open as soon as Agathos approves it.',
  closes:'Season 1 stays open until its end date, or until Season 2 opens. Its total and donors stay on the page.',
  next:'Next', back:'Back', cancel:'Cancel', submit:'Submit for Review',
  tellT:'Tell your donors',
  tellI:function(n, all, off){ return n+' of your '+all+' Season 1 donors will get this email. The other '+off+' chose not to get emails.'; },
  tellBox:'Email my donors when Season 2 opens',
  noteL:'Your message',
  note:function(name){ return 'Thank you for giving to '+PROJECT+'. We are now raising funds for a new season: '+name+'. We would love to have you with us again.'; },
  mailL:'What your donors will see', from:'From', fromV:'Agathos, for '+OWNER, subject:'Subject', subjectV:PROJECT+' has a new season', hi:'Hi Esther,', see:'See Season 2',
  pendT:'Pending review', sent:function(d){ return 'Sent '+d; },
  pend:'Agathos is reviewing Season 2.',
  whenNow:'It opens as soon as it is approved.', whenOn:function(d){ return 'Once approved, it opens on '+d+'.'; },
  willTell:function(n){ return 'We will email '+n+' donors on that day.'; }, wontTell:'Your donors will not be emailed.',
  edit:'Edit', withdraw:'Withdraw',
  wdT:'Withdraw Season 2?', wdB:'Season 2 will not open and your donors will not be emailed. You can start it again at any time.', keep:'Keep Season 2', withdrawn:'Season 2 withdrawn.',
  knowT:'Your donors know about Season 2',
  know:function(n, all, d){ return 'We emailed '+n+' of your '+all+' Season 1 donors on '+d+'.'; },
  stats:['Emailed','Visited the page','Gave again'],
  remind:'Send a reminder', remindTo:function(n){ return 'Goes to the '+n+' donors who have not visited yet. You can send one reminder.'; },
  reminded:function(n){ return 'Reminder sent to '+n+' donors.'; }, seeMail:'See the email',
  soonT:function(d){ return 'Your donors will hear about Season 2 on '+d; }, soon:function(n, all){ return 'We will email '+n+' of your '+all+' Season 1 donors that day.'; },
  dontT:'Your donors do not know about Season 2 yet', dont:function(n, all){ return n+' of your '+all+' Season 1 donors can get an email.'; },
  tellNow:function(n){ return 'Email '+n+' donors'; }, sendNow:'Send email', told:function(n){ return 'Email sent to '+n+' donors.'; },
  err:{name:'Say what this season is for.', goal:'Enter an amount above 0.', end:'Enter a date as DD/MM/YYYY.', past:'This date must be in the future.', order:'The end date must be after the opening date.', note:'Write a short message.'},
  shut:'This season has closed, so its goal and milestones can’t change.',
  /* donors */
  rail:'Project seasons', toGo:' to go', past:function(r, n){ return 'Season 1 raised '+r+' from '+n+' donors.'; },
  thanks:'This season has closed. Thank you to everyone who gave.', giveNow:'Give to Season 2', giveOne:'Give to Season 1 now',
  wait:'Not open yet', carry:function(n){ return n+' supporters carry over'; },
  lead:function(n){ return 'Same page and same link. The '+n+' supporters of Season 1 carry over, so nobody starts from zero.'; },
  notify:'Tell me when it opens', notifyOn:'You will hear first', notifyNote:'One email on opening day. Nothing else.', notifyOnNote:'We will email you the day Season 2 opens. Tap again to undo.',
  listT:'One page, every season', listB:'The link, the story and the supporters stay. Only the season changes, so a project can run for years without starting a new page from zero.'
};

/* f: {name, goal, end, opens} as typed */
function check(f){
  var e={}, E=COPY.err, end=iso(f.end), op=iso(f.opens);
  if(!f.name.trim()) e.name=E.name;
  if(!amount(f.goal)) e.goal=E.goal;
  if(!end) e.end=E.end; else if(end<=TODAY) e.end=E.past;
  if(f.opens.trim()){ if(!op) e.opens=E.end; else if(op<=TODAY) e.opens=E.past; else if(!e.end && end<=op) e.end=E.order; }
  return e;
}

/* s1: {raised, goal, donors} of season 1 as the page has them now */
function use(id, s1){
  var p=PROFILES[id];
  api.KEY=KEY=p.key; api.PROJECT=PROJECT=p.project; OWNER=p.owner; SAMPLE=p.sample||SAMPLE; FIRST=p.first;
  Object.assign(S1, s1, {mail:Math.max(0, s1.donors-p.off), end:p.end}); Object.assign(LIVE, p.live);
  COPY.fromV='Agathos, for '+OWNER; COPY.subjectV=PROJECT+' has a new season'; COPY.namePh=p.namePh||COPY.namePh;
}

var api={KEY:KEY, NAME_MAX:NAME_MAX, NOTE_MAX:NOTE_MAX, TODAY:TODAY, OPENED:OPENED, NOW:NOW, PROJECT:PROJECT, S1:S1, LIVE:LIVE, STATES:STATES, COPY:COPY,
  preset:preset, load:load, save:save, season2:season2, money:money, dmy:dmy, long:long, days:days, pct:pct, iso:iso, amount:amount, check:check, use:use};
return api;
})();
