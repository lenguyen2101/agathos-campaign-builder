/* ============================================================================
   Agathos: Homepage Hero, GitLab #244. The sample slides, the rule that decides
   what is on the homepage, and every line of copy. No markup here: /task244 and
   redesign-admin-hero.html both read this file, so they cannot drift apart.
   Slides come from assets/mock-data.js. The switches, the order and the default
   slide are kept in this browser under KEY; hero.html keeps its own keys.
   ============================================================================ */
var HERO244=(function(){
'use strict';

/* The sample day. In production this is today in Singapore: slideLive() in store.js
   uses the UTC date, so there a new day starts at 08:00. */
var TODAY='2026-11-12';
var KEY='agathos.task244.v1';

var COPY={
  title:'Homepage Hero',
  order:'Carousel order',
  /* Josias's sentence with one clause changed, because Other Slides now have a switch instead of a
     status: "if their status is not set to ONGOING or if it" became "if they are switched off, if
     their campaign is not set to ONGOING, or if today" */
  /* a phone has no dragging, so the lead changes there */
  lead:'Drag the rows', leadTouch:'Use the arrows',
  hint:' to change the order of the slides. Some slides may be hidden if they are switched off, if their campaign is not set to ONGOING, or if today falls outside the scheduled date range.',
  count:function(n, m){ return n+' of '+m+' slides '+(n===1?'is':'are')+' on the homepage today.'; },
  countDirty:function(n, m){ return 'After you save, '+n+' of '+m+' slides will be on the homepage today.'; },
  ended:function(n){ return 'Ended slides ('+n+')'; },
  endedHint:'Change the end date to bring a slide back.',
  live:'On homepage', always:'On homepage, always',
  until:function(d){ return 'On homepage until '+d; },
  hidden:'Hidden: ',
  off:'switched off',
  campaign:function(st){ return 'campaign is in '+st; },
  starts:function(d){ return 'starts '+d; },
  endedOn:function(d){ return 'ended '+d; },
  noDates:'no dates set',
  missing:function(f){ return f+' missing'; },
  sw:function(t){ return 'Show "'+t+'" on the homepage'; },
  grip:function(t){ return 'Move "'+t+'". Use the up and down arrow keys.'; },
  up:function(t){ return 'Move "'+t+'" up'; }, down:function(t){ return 'Move "'+t+'" down'; },
  moved:function(t, n, m){ return t+' moved to position '+n+' of '+m+'.'; },
  edit:'Edit', saved:'Homepage hero saved', reset:'Back to the sample slides',
  tag:{'default':'DEFAULT', other:'OTHER', campaign:'CAMPAIGN'},
  def:'Default agathos slide',
  defHint:'Always in the carousel and cannot be removed, so the homepage never runs empty. It belongs to no campaign, so its copy is edited here.',
  preview:'Homepage carousel · mobile'
};
var MAX={eyebrow:40, title:60, subtitle:160};

function clone(x){ return JSON.parse(JSON.stringify(x)); }
function dmy(iso){ var p=iso.split('-'); return p[2]+'/'+p[1]+'/'+p[0]; }

/* every slide the page knows, by id */
function records(){
  var out={};
  SEED_CAMPAIGNS.forEach(function(c){
    if(!c.promoHero) return;
    out[c.id]={id:c.id, kind:'campaign', eyebrow:c.heroEyebrow, title:c.heroTitle, subtitle:c.heroSubtitle, cta:c.ctaLabel,
      desktop:c.heroBannerDesktop, mobile:c.heroBannerMobile, status:c.status, start:c.start, end:c.end, edit:'create.html?id='+encodeURIComponent(c.id)+'&step=4'};
  });
  SEED_OTHER_SLIDES.forEach(function(s){
    out[s.id]={id:s.id, kind:'other', eyebrow:s.eyebrow, title:s.title, subtitle:s.subtitle, cta:s.ctaLabel, url:s.ctaUrl,
      desktop:s.bannerDesktop, mobile:s.bannerMobile, start:s.start, end:s.end, edit:'slide.html?id='+encodeURIComponent(s.id)};
  });
  return out;
}
/* moving off the five statuses: an other slide that was ONGOING is on, any other status is off */
function seed(){
  var on={}, recs=records();
  SEED_OTHER_SLIDES.forEach(function(s){ on[s.id]=s.status==='ONGOING'; });
  Object.keys(recs).forEach(function(id){ if(!(id in on)) on[id]=true; });
  return {order:SEED_HERO.order.slice(), on:on, def:clone(SEED_HERO.defaultSlide)};
}
function load(){
  var raw=localStorage.getItem(KEY);
  return raw ? JSON.parse(raw) : seed();
}
function save(m){ localStorage.setItem(KEY, JSON.stringify(m)); }
function reset(){ localStorage.removeItem(KEY); return seed(); }

/* All the slides in carousel order; anything new goes to the back. */
function slides(m){
  var recs=records(), seen={}, out=[];
  m.order.concat(Object.keys(recs)).forEach(function(id){
    if(seen[id]) return; seen[id]=1;
    if(id==='default') out.push({id:'default', kind:'default', eyebrow:m.def.eyebrow, title:m.def.title, subtitle:m.def.subtitle, cta:m.def.ctaLabel, desktop:m.def.bannerDesktop, mobile:m.def.bannerMobile});
    else if(recs[id]) out.push(recs[id]);
  });
  return out;
}

/* Why a slide is not on the homepage: every reason, not only the first one. A status is only ever
   a reason when it is not ONGOING. kind drives the icon: fix, off, wait or ended. */
function why(m, s, today){
  var out=[];
  if(s.kind==='default') return out;
  if(!s.title) out.push(['fix', COPY.missing('title')]);
  if(!s.desktop) out.push(['fix', COPY.missing('desktop banner')]);
  if(s.kind==='other' && s.cta && !s.url) out.push(['fix', COPY.missing('link')]);
  if(!m.on[s.id]) out.push(['off', COPY.off]);
  if(s.kind==='campaign' && s.status!=='ONGOING') out.push(['fix', COPY.campaign(s.status)]);
  if(s.kind==='campaign' && (!s.start || !s.end)) out.push(['fix', COPY.noDates]);
  if(s.start && today<s.start) out.push(['wait', COPY.starts(dmy(s.start))]);
  if(s.end && today>s.end) out.push(['ended', COPY.endedOn(dmy(s.end))]);
  return out;
}
function outcome(m, s, today){
  today=today||TODAY;
  var r=why(m, s, today), ended=!!(s.end && today>s.end);
  return {
    live:!r.length, ended:ended, icon:r.length ? (ended ? 'ended' : r[0][0]) : 'live',
    text:r.length ? COPY.hidden+r.map(function(x){ return x[1]; }).join(' · ')
      : s.kind==='default' ? COPY.always : s.end ? COPY.until(dmy(s.end)) : COPY.live
  };
}

/* What the page draws: rows (live ones numbered), the ended slides, and the counts. */
function view(m, today){
  var n=0, rows=[], ended=[];
  slides(m).forEach(function(s){
    var o=outcome(m, s, today), r={s:s, o:o, on:!!m.on[s.id], pos:o.live ? ++n : 0};
    (o.ended ? ended : rows).push(r);
  });
  return {rows:rows, ended:ended, live:n, total:rows.length+ended.length};
}
/* A new order for the listed rows. Ended slides keep their own place, so one that gets a new end
   date comes back where it was. */
function reorder(m, ids){
  var next=ids.slice();
  m.order=slides(m).map(function(s){ return ids.indexOf(s.id)<0 ? s.id : next.shift(); });
}
function move(m, id, d){
  var ids=view(m).rows.map(function(r){ return r.s.id; }), i=ids.indexOf(id), j=i+d;
  if(i<0 || j<0 || j>=ids.length) return 0;
  ids.splice(j, 0, ids.splice(i, 1)[0]);
  reorder(m, ids);
  return j+1;
}

return {TODAY:TODAY, KEY:KEY, COPY:COPY, MAX:MAX, load:load, save:save, reset:reset, seed:seed, slides:slides, outcome:outcome, view:view, reorder:reorder, move:move};
})();
