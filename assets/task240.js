/* ============================================================================
   Agathos: Project seasons on the Current project page (/task240, GitLab #240).
   A PO keeps one project page and adds a season to it, so the link, the story and the
   supporters stay. The live page is Season 1 as it is; the idea comes from /redesign-project.
     #/m?season=2   the page with a season picked (used by the second phone frame)
   Seasons 2 to 4 are sample text, for the team to replace.
   ============================================================================ */
(function(){
'use strict';
var IC=CP.IC, S={season:1, notify:false};

var SEASONS=[
  {n:1, st:'open', name:'Haze shelters', line:'Open now · 33 days to go', text:'40 more haze shelters to protect the vulnerable.', chip:'Open now', meta:'S$73,612 raised · 243 donors'},
  {n:2, st:'next', name:'Ready for dry season', line:'Opens May 2027', text:'Checking every shelter and replacing worn filters before the fires return.', chip:'Opens May 2027', meta:'243 supporters carry over'},
  {n:3, st:'plan', name:'Schools and clinics', line:'Planned for late 2027', text:'Haze shelters in schools and clinics.', chip:'Planned', meta:'Late 2027'},
  {n:4, st:'plan', name:'Run by the villages', line:'Planned for 2028', text:'Training local teams to run and repair their own shelters.', chip:'Planned', meta:'2028'}
];
function sel(){ return SEASONS[S.season-1]; }

function rail(){
  return '<div class="ss" id="ss"><h2 id="ss-t">Project seasons</h2><div class="ss-rail" role="group" aria-labelledby="ss-t">'+SEASONS.map(function(d){
    return '<button type="button" class="ss-tab '+d.st+'" data-act="season" data-n="'+d.n+'" aria-pressed="'+(d.n===S.season)+'"><i>'+d.n+'</i><span><b>'+d.name+'</b><small>'+d.line+'</small></span></button>';
  }).join('')+'</div></div>';
}
function give(){
  var d=sel();
  if(d.st==='open') return CP.giveBox({chip:'<span class="ss-chip open">Season '+d.n+' · Open now</span>'});
  return '<div class="pp-give ss-wait"><span class="ss-chip '+d.st+'">Season '+d.n+' · Not open yet</span>'+
    '<h3>'+d.line+'</h3>'+
    '<p>'+(d.st==='next' ? 'Same page and same link. The 243 supporters of Season 1 carry over, so nobody starts from zero.' : 'This season is planned and its dates are not fixed yet. It will open on this same page, with the supporters of earlier seasons already on board.')+'</p>'+
    '<button type="button" class="give'+(S.notify?' done':'')+'" data-act="notify" aria-pressed="'+S.notify+'">'+(S.notify ? IC.tick+'You will hear first' : 'Tell me when it opens')+'</button>'+
    '<a class="ss-now" href="task237.html#/donate" data-act="give">Give to Season 1 now</a>'+
    '<small class="note">'+(S.notify ? 'We will email you the day Season '+d.n+' opens. Tap again to undo.' : 'One email on opening day. Nothing else.')+'</small></div>';
}
function list(){
  return '<section class="pp-card ss-list" aria-labelledby="ss-lt"><h3 id="ss-lt">One page, every season</h3>'+
    '<p class="sub">The link, the story and the supporters stay. Only the season changes, so a project can run for years without starting a new page from zero.</p>'+
    SEASONS.map(function(d){
      return '<button type="button" class="ss-row '+d.st+'" data-act="seasonRow" data-n="'+d.n+'" aria-pressed="'+(d.n===S.season)+'"><i>'+d.n+'</i>'+
        '<span class="tx"><b><span class="sn">Season '+d.n+' · </span>'+d.name+'</b><small>'+d.text+'</small></span>'+
        '<span class="mt"><em class="ss-chip '+d.st+'">'+d.chip+'</em><small>'+d.meta+'</small></span></button>';
    }).join('')+'</section>';
}

/* only the giving box and the marks change, so the photo and the page do not jump */
function pick(n){
  S.season=n; S.notify=false;
  document.querySelectorAll('.ss-tab,.ss-row').forEach(function(el){ el.setAttribute('aria-pressed', +el.getAttribute('data-n')===n); });
  document.querySelector('.pp-give').outerHTML=give();
  var r=document.querySelector('.ss-rail'), t=r.querySelector('[aria-pressed="true"]');
  r.scrollLeft=t.offsetLeft-(r.clientWidth-t.offsetWidth)/2;
}
function toRail(smooth){
  var top=document.getElementById('ss').getBoundingClientRect().top+window.pageYOffset-96;
  window.scrollTo({top:top, behavior:smooth && !(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) ? 'smooth' : 'auto'});
}
CP.ACT.season=function(t){ pick(+t.getAttribute('data-n')); };
CP.ACT.seasonRow=function(t){ pick(+t.getAttribute('data-n')); toRail(true); document.querySelector('.ss-tab[aria-pressed="true"]').focus({preventScroll:true}); };
CP.ACT.notify=function(){ S.notify=!S.notify; document.querySelector('.pp-give').outerHTML=give(); document.querySelector('[data-act="notify"]').focus({preventScroll:true}); };

CP.start({
  task:'Task #240', sub:'Project seasons · Seasons 2 to 4 are sample text', file:'task240.html', concept:'redesign-project.html',
  phones:[['#/m','Season 1, open now'], ['#/m?season=2','Season 2, not open yet']],
  page:function(){
    var m=/(?:^|&)season=([1-4])(?:&|$)/.exec(CP.S.query);
    S.season=m ? +m[1] : 1; S.notify=false;
    return CP.project({top:rail(), give:give(), below:list()});
  },
  after:function(){ if(S.season>1){ pick(S.season); if(CP.S.child) toRail(false); } }
});
})();
