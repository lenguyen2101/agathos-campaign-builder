/* ============================================================================
   Agathos: the giving box with a working Breakdown, and the contribution rows, for
   the current project page. Shared by /task246-project and /task245, on top of
   current-project.js. Figures come from assets/task246-data.js.
   ============================================================================ */
var CG=(function(){
'use strict';
var IC=CP.IC, h=CP.h, M=GIV.money, C=GIV.COPY, open=false;

function pct(r, g){ return (r/g*100).toFixed(2).replace(/\.?0+$/,'')+'%'; }
function brk(t){
  var rows=[[C.online, t.online]].concat(t.agathos ? [[C.tag, t.agathos]] : [], [[C.offline, t.offline]]);
  return '<button type="button" class="brk gv-brk" data-act="brk" aria-expanded="'+open+'" aria-controls="gv-brk"><span>Breakdown of total raised</span>'+IC.down+'</button>'+
    '<dl class="gv-bd" id="gv-brk"'+(open?'':' hidden')+'>'+rows.map(function(r){ return '<div><dt>'+r[0]+'</dt><dd>'+M(r[1])+'</dd></div>'; }).join('')+'</dl>';
}
CP.ACT.brk=function(b){
  open=!open; b.setAttribute('aria-expanded', open);
  document.getElementById('gv-brk').hidden=!open;
};
/* o.chip  goes on top. o.track  replaces the bar (milestones). o.note  goes under the Give button. */
function give(t, o){
  o=o||{};
  return '<div class="pp-give">'+(o.chip||'')+
    '<div class="days">'+IC.clock+'<span><b>'+t.days+' days</b> to go</span><span class="t37-tax">'+IC.tick+'Tax-deductible</span></div>'+
    '<div class="row"><div class="raised"><b>'+M(t.raised)+'</b><span>Raised</span></div><div class="donors">'+IC.person+'<b>'+t.count+'</b></div></div>'+
    '<div class="pct">'+pct(t.raised, t.goal)+' of '+M(t.goal)+'</div>'+(o.track||'<div class="track"><i style="width:'+Math.min(100, t.raised/t.goal*100)+'%"></i></div>')+
    '<a class="give" href="task237.html#/donate" data-act="give">Give</a>'+(o.note||'')+brk(t)+'</div>';
}
function avatar(c){ return c.anon ? IC.guest : '<i class="gv-av" aria-hidden="true">'+h(c.name.charAt(0).toUpperCase())+'</i>'; }
function tag(c){ return c.agathos ? '<span class="gv-tag">'+C.tag+'</span>' : ''; }
function recent(project){
  return GIV.contributions(project).slice(0,3).map(function(c){
    return '<div class="don"><span class="av">'+avatar(c)+'</span><div><b>'+h(c.name)+'</b><span class="amt">'+M(c.amount)+'</span>'+tag(c)+'</div><span class="dt">'+GIV.dmy(c.date)+'</span></div>';
  }).join('');
}
function list(project){
  var t=GIV.totals(project), l=GIV.contributions(project);
  return '<div class="pp-sec gv-sec" id="gv-pane" role="tabpanel" aria-labelledby="gv-t2"><p class="gv-sum">'+C.line(t.count, M(t.raised), M(t.goal))+'</p>'+
    '<ul class="gv-list">'+l.map(function(c){
      return '<li><span class="av">'+avatar(c)+'</span><div><b>'+h(c.name)+'</b><small>'+GIV.dmy(c.date)+'</small>'+tag(c)+'</div><span class="amt">'+M(c.amount)+'</span></li>';
    }).join('')+'</ul><a class="gv-more" href="#">Show More</a>'+
    (l.some(function(c){ return c.agathos; }) ? '<p class="gv-note">'+C.tagNote+'</p>' : '')+'</div>';
}
return {give:give, recent:recent, list:list};
})();
