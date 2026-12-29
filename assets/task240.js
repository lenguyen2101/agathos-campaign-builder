/* ============================================================================
   Agathos: Project seasons on the Current project page (/task240, GitLab #240).
   A PO keeps one project page and adds a season when more funding is needed, so the link,
   the story and the supporters stay. With no new season the page is the live one, with no
   season on it. Rules, figures and copy: assets/task240-data.js. The owner's side is
   /task240-manage; both read the same saved state.
     #/?state=<key>   a sample state: one, review, open, later
     #/m?season=1     the page with a season picked
   ============================================================================ */
(function(){
'use strict';
var IC=CP.IC, h=CP.h, C=SEA.COPY, M=SEA.money, S1=SEA.S1, L=SEA.LIVE, m, season=0, notify=false;

/* what donors can see: nothing changes for them until Agathos has approved the season */
function seasons(){
  var s=SEA.season2(m);
  if(m.state!=='open' && m.state!=='later') return [];
  var open=m.state==='open';
  return [
    {n:1, st:open?'done':'open', line:open ? C.closed+' · '+M(S1.raised)+' raised' : C.open+' · 33 days to go', chip:open?C.closed:C.open,
      text:C.goal(M(S1.goal))+' · '+(open ? C.ended(SEA.dmy(SEA.OPENED)) : C.ends(SEA.dmy(S1.end))), meta:M(S1.raised)+' raised · '+C.donors(S1.donors)},
    {n:2, st:open?'open':'next', name:s.name, line:open ? C.open+' · '+SEA.days(SEA.NOW, s.end)+' days to go' : C.opensOn(SEA.long(s.opens)), chip:open?C.open:C.opensOn(SEA.dmy(s.opens)),
      text:C.goal(M(s.goal))+' · '+C.ends(SEA.dmy(s.end)), meta:open ? M(L.raised)+' raised · '+C.donors(L.donors) : S1.donors+' supporters carry over', s:s}
  ];
}
function now(){ return m.state==='open' ? 2 : 1; }

function rail(l){
  return '<div class="ss" id="ss"><h2 id="ss-t">'+C.rail+'</h2><div class="ss-rail" role="group" aria-labelledby="ss-t">'+l.map(function(d){
    return '<button type="button" class="ss-tab '+d.st+'" data-act="season" data-n="'+d.n+'" aria-pressed="'+(d.n===season)+'"><i>'+d.n+'</i><span><b>'+C.season(d.n)+'</b><small>'+d.line+'</small></span></button>';
  }).join('')+'</div></div>';
}
function money(r, g, n){
  return '<div class="row"><div class="raised"><b>'+M(r)+'</b><span>Raised</span></div><div class="donors">'+IC.person+'<b>'+n+'</b></div></div>'+
    '<div class="pct">'+SEA.pct(r, g)+' of '+M(g)+'</div><div class="track"><i style="width:'+Math.min(100, r/g*100)+'%"></i></div>';
}
function give(l){
  var d=l[season-1];
  if(!d) return CP.giveBox({});
  var chip='<span class="ss-chip '+d.st+'">'+C.season(d.n)+' · '+(d.st==='next' ? 'Not open yet' : d.chip)+'</span>';
  if(d.n===1 && d.st==='open') return CP.giveBox({chip:chip});
  if(d.st==='done') return '<div class="pp-give">'+chip+money(S1.raised, S1.goal, S1.donors)+'<p class="ss-past">'+C.thanks+'</p>'+
    '<button type="button" class="ss-now" data-act="season" data-n="2">'+C.giveNow+'</button></div>';
  if(d.st==='open') return '<div class="pp-give">'+chip+'<h3 class="ss-name">'+h(d.s.name)+'</h3>'+
    '<div class="days">'+IC.clock+'<span><b>'+SEA.days(SEA.NOW, d.s.end)+' days</b>'+C.toGo+'</span><span class="t37-tax">'+IC.tick+'Tax-deductible</span></div>'+
    money(L.raised, d.s.goal, L.donors)+'<a class="give" href="task237.html#/donate" data-act="give">Give</a>'+
    '<p class="ss-past">'+C.past(M(S1.raised), S1.donors)+'</p></div>';
  return '<div class="pp-give ss-wait">'+chip+'<h3>'+d.line+'</h3><p><b>'+h(d.s.name)+'.</b> Same page and same link. The '+S1.donors+' supporters of Season 1 carry over, so nobody starts from zero.</p>'+
    '<button type="button" class="give'+(notify?' done':'')+'" data-act="notify" aria-pressed="'+notify+'">'+(notify ? IC.tick+'You will hear first' : 'Tell me when it opens')+'</button>'+
    '<a class="ss-now" href="task237.html#/donate" data-act="give">Give to Season 1 now</a>'+
    '<small class="note">'+(notify ? 'We will email you the day Season 2 opens. Tap again to undo.' : 'One email on opening day. Nothing else.')+'</small></div>';
}
function list(l){
  return '<section class="pp-card ss-list" aria-labelledby="ss-lt"><h3 id="ss-lt">'+C.listT+'</h3><p class="sub">'+C.listB+'</p>'+
    l.map(function(d){
      return '<button type="button" class="ss-row '+d.st+'" data-act="seasonRow" data-n="'+d.n+'" aria-pressed="'+(d.n===season)+'"><i>'+d.n+'</i>'+
        '<span class="tx"><b>'+C.season(d.n)+(d.name?' · '+h(d.name):'')+'</b><small>'+d.text+'</small></span>'+
        '<span class="mt"><em class="ss-chip '+d.st+'">'+d.chip+'</em><small>'+d.meta+'</small></span></button>';
    }).join('')+'</section>';
}
function recent(){
  return L.recent.map(function(d){ return '<div class="don"><span class="av">'+IC.guest+'</span><div><b>guest</b><span class="amt">'+d[0]+'</span></div><span class="dt">'+d[1]+'</span></div>'; }).join('');
}

/* only the giving box and the marks change, so the photo and the page do not jump */
function redraw(){ document.querySelector('.pp-give').outerHTML=give(seasons()); }
function pick(n){
  season=n; notify=false;
  document.querySelectorAll('.ss-tab,.ss-row').forEach(function(el){ el.setAttribute('aria-pressed', +el.getAttribute('data-n')===n); });
  redraw(); center();
}
/* on a phone the bar is wider than the screen: bring the picked season into view */
function center(){
  var r=document.querySelector('.ss-rail'), t=r && r.querySelector('[aria-pressed="true"]');
  if(t) r.scrollLeft=t.offsetLeft-(r.clientWidth-t.offsetWidth)/2;
}
function toRail(smooth){
  var top=document.getElementById('ss').getBoundingClientRect().top+window.pageYOffset-96;
  window.scrollTo({top:top, behavior:smooth && !(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) ? 'smooth' : 'auto'});
}
function focusTab(){ document.querySelector('.ss-tab[aria-pressed="true"]').focus({preventScroll:true}); }
CP.ACT.season=function(t){ var inBox=!!t.closest('.pp-give'); pick(+t.getAttribute('data-n')); if(inBox) focusTab(); };
CP.ACT.seasonRow=function(t){ pick(+t.getAttribute('data-n')); toRail(true); focusTab(); };
CP.ACT.notify=function(){ notify=!notify; redraw(); document.querySelector('[data-act="notify"]').focus({preventScroll:true}); };
CP.ACT.seaState=function(b){ m=SEA.save(SEA.preset(b.getAttribute('data-k'), m)); season=now(); if(CP.S.view!=='phone') { document.getElementById('t37').innerHTML=page(); center(); } bar(); };

function page(){
  var l=seasons(); if(!l.length) return CP.project();
  return CP.project({top:rail(l), give:give(l), below:list(l), recent:m.state==='open' ? recent() : ''});
}
/* the reviewer's switches, next to Desktop | Phone */
function bar(){
  var nav=document.querySelector('.t37-review .t37-seg:last-child'); if(!nav) return;
  document.querySelectorAll('.t37-review .ss-rv').forEach(function(e){ e.remove(); });
  nav.insertAdjacentHTML('beforebegin', '<nav class="t37-seg ss-rv" aria-label="Screens"><a class="on" aria-current="page" href="task240.html">Project page</a><a href="task240-manage.html">Manage Project</a></nav>'+
    '<div class="t37-seg ss-rv" role="group" aria-label="Sample state"><span class="lbl">State</span>'+SEA.STATES.map(function(s){
      var on=m.state===s[0]; return '<button type="button" data-act="seaState" data-k="'+s[0]+'" aria-pressed="'+on+'"'+(on?' class="on"':'')+'>'+s[1]+'</button>'; }).join('')+'</div>');
}
CP.start({
  task:'Task #240', sub:'Sample data', file:'task240.html',
  phones:[['#/m','Project page'], ['#/m?season=1','Season 1 picked']],
  page:function(){
    var k=/(?:^|&)state=(one|review|open|later)(?:&|$)/.exec(CP.S.query), n=/(?:^|&)season=([12])(?:&|$)/.exec(CP.S.query);
    m=k ? SEA.save(SEA.preset(k[1])) : SEA.load();
    season=n ? +n[1] : now(); notify=false;
    return page();
  },
  after:function(){ bar(); center(); if(CP.S.child && document.getElementById('ss')) toRail(false); }
});
/* the bar also shows over the phone frames, where current-project.js does not call after() */
window.addEventListener('hashchange', function(){ if(CP.S.view==='phone') bar(); });
if(CP.S.view==='phone'){ m=SEA.load(); bar(); }
/* a season started on the owner's page, or a state picked in the bar, reaches the other pages and the phone frames */
window.addEventListener('storage', function(ev){
  if(ev.key!==SEA.KEY) return;
  m=SEA.load(); if(CP.S.view==='phone') return bar();
  season=CP.S.child && /season=1/.test(CP.S.query) ? 1 : now(); document.getElementById('t37').innerHTML=page(); center(); bar();
  if(CP.S.child && document.getElementById('ss')) toRail(false);
});
})();
