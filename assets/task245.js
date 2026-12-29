/* ============================================================================
   Agathos: Giving milestones on the current project page (/task245, GitLab #245).
   The seasons are those of /task240 (assets/task240-seasons.js): with no new season there is
   none on the page. An open season shows its own milestones. The owner sets them in /task245-settings.
     #/, #/phone, #/m   as in current-project.js; ?open=1 opens the list, ?state=<key> picks a sample state
   ============================================================================ */
(function(){
'use strict';
var P=RDS.PROJECT, S=CP.S, IC=CP.IC, h=CP.h, C=SEA.COPY, M=GIV.money, open=false, season=1, m, sea;
function read(){ var r=RDS.read(); m=r.ms; sea=r.sea; }

function rail(l){
  if(!l.length) return '';
  return '<div class="ss" id="ss"><h2 id="ss-t">'+C.rail+'</h2><div class="ss-rail" role="group" aria-labelledby="ss-t">'+l.map(function(d){
    return '<button type="button" class="ss-tab '+d.status+'" data-act="season" data-n="'+d.n+'" aria-pressed="'+(d.n===season)+'"><i>'+d.n+'</i><span><b>'+C.season(d.n)+'</b><small>'+d.line+'</small></span></button>';
  }).join('')+'</div></div>';
}
function give(){
  var l=RDS.shown(sea), d=l[season-1] || RDS.list(sea)[0], S1=SEA.S1;
  var chip=l.length ? '<span class="ss-chip '+d.status+'">'+C.season(d.n)+' · '+(d.status==='next' ? C.wait : d.chip)+'</span>' : '';
  if(d.status==='next') return '<div class="pp-give ss-wait">'+chip+'<h3>'+d.line+'</h3><p><b>'+h(d.name)+'.</b> '+C.lead(S1.donors)+'</p>'+
    '<a class="ss-now" href="task237.html#/donate" data-act="give">'+C.giveOne+'</a></div>';
  /* a closed season has nothing left to reach, so it shows its total and no milestones */
  if(d.status==='done') return '<div class="pp-give">'+chip+'<div class="row"><div class="raised"><b>'+M(d.raised)+'</b><span>Raised</span></div><div class="donors">'+IC.person+'<b>'+d.count+'</b></div></div>'+
    '<div class="pct">'+SEA.pct(d.raised, d.goal)+' of '+M(d.goal)+'</div><div class="track"><i style="width:'+Math.min(100, d.raised/d.goal*100)+'%"></i></div><p class="ss-past">'+C.thanks+'</p>'+
    '<button type="button" class="ss-now" data-act="season" data-n="2">'+C.giveNow+'</button></div>';
  var two=d.n===2, t=two ? {raised:d.raised, goal:d.goal, count:d.count, days:SEA.days(SEA.NOW, d.end), online:d.raised, agathos:0, offline:0} : MS.totals(m, P), p=MS.progress(m.seasons[d.n], t.raised);
  return CG.give(t, {chip:chip+(two ? '<h3 class="ss-name">'+h(d.name)+'</h3>' : ''), track:p.n ? MSV.donor(p, t.raised, t.goal, open) : '',
    note:two ? '<p class="ss-past">'+C.past(M(S1.raised), S1.donors)+'</p>' : ''});
}
/* the latest gifts on the page: those of season 2 once it is open */
function recent(){
  if(sea.state!=='open') return CG.recent(P);
  return SEA.LIVE.recent.map(function(d){ return '<div class="don"><span class="av">'+IC.guest+'</span><div><b>guest</b><span class="amt">'+d[0]+'</span></div><span class="dt">'+d[1]+'</span></div>'; }).join('');
}
function redraw(){ document.querySelector('.pp-give').outerHTML=give(); }
/* on a phone the bar is wider than the screen: bring the picked season into view */
function center(){
  var r=document.querySelector('.ss-rail'), t=r && r.querySelector('[aria-pressed="true"]');
  if(t) r.scrollLeft=t.offsetLeft-(r.clientWidth-t.offsetWidth)/2;
}
function all(){ document.getElementById('t37').innerHTML=page(); center(); }
CP.ACT.season=function(b){
  var inBox=!!b.closest('.pp-give');
  season=+b.getAttribute('data-n'); open=false;
  document.querySelectorAll('.ss-tab').forEach(function(e){ e.setAttribute('aria-pressed', +e.getAttribute('data-n')===season); });
  redraw(); center();
  if(inBox) document.querySelector('.ss-tab[aria-pressed="true"]').focus({preventScroll:true});
};
CP.ACT.msAll=function(){ open=!open; redraw(); document.querySelector('.ms-see').focus({preventScroll:true}); };
CP.ACT.msState=function(b){ RDS.sample(b.getAttribute('data-k')); read(); season=RDS.now(sea); if(S.view!=='phone') all(); bar(); };

function page(){ return CP.project({top:rail(RDS.shown(sea)), give:give(), recent:recent()}); }
/* the reviewer's switches, next to Desktop | Phone */
function bar(){
  var nav=document.querySelector('.t37-review .t37-seg:last-child'); if(!nav) return;
  document.querySelectorAll('.t37-review .ms-rv').forEach(function(e){ e.remove(); });
  nav.insertAdjacentHTML('beforebegin', '<nav class="t37-seg ms-rv" aria-label="Screens"><a class="on" aria-current="page" href="task245.html">Project page</a><a href="task245-settings.html">Giving Settings</a></nav>'+
    '<div class="t37-seg ms-rv" role="group" aria-label="Sample state"><span class="lbl">State</span>'+MS.STATES.map(function(s){
      var on=RDS.sampleOf(m, sea)===s[0]; return '<button type="button" data-act="msState" data-k="'+s[0]+'" aria-pressed="'+on+'"'+(on?' class="on"':'')+'>'+h(s[1])+'</button>'; }).join('')+'</div>');
}
CP.start({
  task:'Task #245', sub:'Giving milestones', file:'task245.html',
  phones:[['#/m','Giving box'], ['#/m?open=1','All milestones']],
  page:function(){
    var k=/(?:^|&)state=(\w+)/.exec(S.query); open=/(?:^|&)open=1/.test(S.query);
    if(k) RDS.sample(k[1]);
    read(); season=RDS.now(sea);
    return page();
  },
  after:function(){
    bar(); center();
    if(S.child) window.scrollTo(0, (document.querySelector('.ss')||document.querySelector('.pp-give')).getBoundingClientRect().top+window.scrollY-90);
  }
});
/* the bar also shows over the phone frames, where current-project.js does not call after() */
window.addEventListener('hashchange', function(){ if(S.view==='phone') bar(); });
if(S.view==='phone'){ read(); bar(); }
/* a change made on the other screen, or in the bar, reaches the phone frames */
window.addEventListener('storage', function(ev){
  if(!RDS.isMine(ev.key)) return;
  read(); if(S.view==='phone') return bar();
  if(ev.key!==SEA.KEY) return redraw();
  season=RDS.now(sea); all(); bar();
});
})();
