/* ============================================================================
   Agathos: Giving milestones on the current project page (/task245, GitLab #245).
   The seasons are those of /task240. Only an open season has a giving box, so only
   it shows milestones. The owner sets them in /task245-settings.
     #/, #/phone, #/m   as in current-project.js; ?open=1 opens the list, ?state=<key> picks a sample state
   ============================================================================ */
(function(){
'use strict';
var P='kalimantan', S=CP.S, h=CP.h, open=false, season=1, m;
var SEASONS=[
  {n:1, st:'open', name:'Haze shelters', line:'Open now · '+GIV.totals(P).days+' days to go'},
  {n:2, st:'next', name:'Ready for dry season', line:'Opens May 2027'},
  {n:3, st:'plan', name:'Schools and clinics', line:'Planned for late 2027'},
  {n:4, st:'plan', name:'Run by the villages', line:'Planned for 2028'}
];
function rail(){
  return '<div class="ss" id="ss"><h2 id="ss-t">Project seasons</h2><div class="ss-rail" role="group" aria-labelledby="ss-t">'+SEASONS.map(function(d){
    return '<button type="button" class="ss-tab '+d.st+'" data-act="season" data-n="'+d.n+'" aria-pressed="'+(d.n===season)+'"><i>'+d.n+'</i><span><b>'+d.name+'</b><small>'+d.line+'</small></span></button>';
  }).join('')+'</div></div>';
}
function give(){
  var d=SEASONS[season-1];
  if(d.st!=='open') return '<div class="pp-give ss-wait"><span class="ss-chip '+d.st+'">Season '+d.n+' · Not open yet</span><h3>'+d.line+'</h3>'+
    '<p>'+(d.st==='next' ? 'Same page and same link. The supporters of Season 1 carry over, so nobody starts from zero.' : 'This season is planned and its dates are not fixed yet. It will open on this same page.')+'</p>'+
    '<a class="ss-now" href="task237.html#/donate" data-act="give">Give to Season 1 now</a></div>';
  var t=MS.totals(m, P), p=MS.progress(m.seasons[1], t.raised);
  return CG.give(t, {chip:'<span class="ss-chip open">Season 1 · Open now</span>', track:p.n ? MSV.donor(p, t.raised, t.goal, open) : ''});
}
function redraw(){ document.querySelector('.pp-give').outerHTML=give(); }
CP.ACT.season=function(b){
  season=+b.getAttribute('data-n');
  document.querySelectorAll('.ss-tab').forEach(function(e){ e.setAttribute('aria-pressed', +e.getAttribute('data-n')===season); });
  redraw();
};
CP.ACT.msAll=function(){ open=!open; redraw(); document.querySelector('.ms-see').focus({preventScroll:true}); };
CP.ACT.msState=function(b){ m=MS.save(MS.preset(b.getAttribute('data-k'))); season=1; document.getElementById('t37').innerHTML=page(); bar(); };

function page(){ return CP.project({top:rail(), give:give(), recent:CG.recent(P)}); }
/* the reviewer's switches, next to Desktop | Phone */
function bar(){
  var nav=document.querySelector('.t37-review .t37-seg:last-child'); if(!nav) return;
  document.querySelectorAll('.t37-review .ms-rv').forEach(function(e){ e.remove(); });
  nav.insertAdjacentHTML('beforebegin', '<nav class="t37-seg ms-rv" aria-label="Screens"><a class="on" aria-current="page" href="task245.html">Project page</a><a href="task245-settings.html">Giving Settings</a></nav>'+
    '<div class="t37-seg ms-rv" role="group" aria-label="Sample state"><span class="lbl">State</span>'+MS.STATES.map(function(s){
      var on=m.state===s[0]; return '<button type="button" data-act="msState" data-k="'+s[0]+'" aria-pressed="'+on+'"'+(on?' class="on"':'')+'>'+h(s[1])+'</button>'; }).join('')+'</div>');
}
CP.start({
  task:'Task #245', sub:'Giving milestones', file:'task245.html',
  phones:[['#/m','Giving box'], ['#/m?open=1','All milestones']],
  page:function(){
    var k=/(?:^|&)state=(\w+)/.exec(S.query); open=/(?:^|&)open=1/.test(S.query);
    m=k ? MS.save(MS.preset(k[1])) : MS.load();
    return page();
  },
  after:function(){
    bar();
    if(S.child) window.scrollTo(0, document.querySelector('.pp-give').getBoundingClientRect().top+window.scrollY-90);
  }
});
/* the bar also shows over the phone frames, where current-project.js does not call after() */
window.addEventListener('hashchange', function(){ if(S.view==='phone') bar(); });
if(S.view==='phone'){ m=MS.load(); bar(); }
/* a change made on the other screen, or in the bar, reaches the phone frames */
window.addEventListener('storage', function(ev){ if(ev.key===MS.KEY && S.view!=='phone'){ m=MS.load(); redraw(); } });
})();
