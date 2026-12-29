/* ============================================================================
   Agathos: the project page with a gift brought in by Agathos (/task246-project,
   GitLab #246): the Contributions tab, Recent Donations and the breakdown. The page
   is current-project.js; the gifts are the ones recorded in /task246.
     #/?tab=contributions, #/m?tab=contributions   open on that tab
   ============================================================================ */
(function(){
'use strict';
var P='kalimantan', tab='project';
function tabs(){
  /* Updates has no content in this prototype, so it stays plain text as on the other task pages */
  return '<div class="pp-tabs" role="tablist" aria-label="Sections of this project">'+[['project','Project',1],['updates','Updates',0],['contributions','Contributions',1]].map(function(t,i){
    var on=tab===t[0];
    return t[2] ? '<button type="button" role="tab" class="gv-tab'+(on?' on':'')+'" id="gv-t'+i+'" data-act="gvTab" data-t="'+t[0]+'" aria-selected="'+on+'" tabindex="'+(on?0:-1)+'">'+t[1]+'</button>' : '<span>'+t[1]+'</span>';
  }).join('')+'</div>';
}
function page(){
  var o={give:CG.give(GIV.totals(P)), recent:CG.recent(P), tabs:tabs()};
  if(tab==='contributions') o.pane=CG.list(P);
  return CP.project(o);
}
function pick(t){
  var y=window.scrollY; tab=t; document.getElementById('t37').innerHTML=page(); window.scrollTo(0,y);
  document.querySelector('.gv-tab.on').focus({preventScroll:true});
}
CP.ACT.gvTab=function(b){ pick(b.getAttribute('data-t')); };
document.addEventListener('keydown', function(ev){
  if((ev.key==='ArrowRight' || ev.key==='ArrowLeft') && ev.target.classList.contains('gv-tab')) pick(tab==='project' ? 'contributions' : 'project');
});
CP.start({
  task:'Task #246', sub:'Project page · sample data', file:'task246-project.html',
  phones:[['#/m','Recent Donations'], ['#/m?tab=contributions','Contributions']],
  page:function(){ tab=/(?:^|&)tab=contributions/.test(CP.S.query) ? 'contributions' : 'project'; return page(); },
  after:function(){
    var nav=document.querySelector('.t37-review .t37-seg');
    if(nav) nav.insertAdjacentHTML('beforebegin', '<nav class="t37-seg" aria-label="Screens"><a href="task246.html">Admin</a><a class="on" aria-current="page" href="task246-project.html">Project page</a></nav>');
    if(CP.S.child){
      var t=document.querySelector(tab==='contributions' ? '.pp-tabs' : '.pp-recent');
      window.scrollTo(0, t.getBoundingClientRect().top+window.scrollY-90);
    }
  }
});
})();
