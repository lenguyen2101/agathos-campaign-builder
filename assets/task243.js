/* ============================================================================
   Agathos: a friendlier Private Project pop-up on the Current project page (/task243, GitLab #243).
   "Sayang Kalimantan 2026" stands in for a private project. As on the live site, the pop-up opens on
   every visit and from "Learn more"; the words are the ones in /redesign-project-private.
   The box is the live one, measured from a screenshot: 580px, centred on phones too.
     #/m?seen=1   the page after the pop-up is closed (used by the second phone frame)
   ============================================================================ */
(function(){
'use strict';

/* one object on a cream circle, in the colours of the live tax deduction picture (assets/img/task237/tax-claim.png) */
var ART='<svg viewBox="0 0 224 224" aria-hidden="true"><circle cx="112" cy="112" r="100" fill="#FFF7D9"/><path d="M78 170V66a14 14 0 0 1 14-14h50a14 14 0 0 1 14 14v104z" fill="#212121"/><path d="M90 170V70a6 6 0 0 1 6-6h42a6 6 0 0 1 6 6v100z" fill="#FFC838"/><path d="M90 66L56 54.5a5 5 0 0 0-6.6 4.7V178a5 5 0 0 0 6.3 4.8L90 172z" fill="#37B9FF"/><path d="M81 77.5L60.5 71v34L81 108z" fill="#B2E8F5"/><circle cx="80" cy="125" r="5" fill="#fff"/><circle cx="152" cy="152" r="32" fill="#fff"/><g transform="translate(152 153) scale(1.18)"><path d="M0 11.5C-9 5-14.5 0-14.5-6.2c0-4.6 3.4-7.8 7.5-7.8 2.9 0 5.5 1.5 7 4.2 1.5-2.7 4.1-4.2 7-4.2 4.1 0 7.5 3.2 7.5 7.8C14.5 0 9 5 0 11.5z" fill="#FFC838"/></g></svg>';
/* the shield the live site puts on this line and in the pop-up, here in blue instead of red */
var SHIELD='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.618 5.984A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016zM12 9v2m0 4h.01"/></svg>';

function row(){
  return '<div class="pv-row">'+SHIELD+'<b>Private Project</b><button type="button" data-act="pvOpen" aria-haspopup="dialog">Learn more</button></div>';
}
function popup(){
  return '<div class="gg-win-wrap pv-wrap" data-act="popShade"><div class="pv" role="dialog" aria-modal="true" aria-labelledby="pv-t" aria-describedby="pv-d" tabindex="-1">'+
    '<div class="pv-art">'+ART+'</div>'+
    '<div class="pv-tag">Private Project</div>'+
    '<h2 id="pv-t">Welcome, glad you\u2019re here</h2>'+
    '<div id="pv-d"><p>This project is shared privately with people who know the cause.</p>'+
      '<p>New to it? Have a look around first, and give when you\u2019re comfortable.</p></div>'+
    '<button type="button" class="pv-go" data-act="popClose">View Project</button>'+
  '</div></div>';
}
function open(from){
  CP.openPop('private', popup(), from);
  /* inside a phone frame, taking the focus would scroll the review page to that frame */
  if(from || window.parent===window) document.querySelector('.pv').focus({preventScroll:true});
}
CP.ACT.pvOpen=open;

CP.start({
  task:'Task #243', sub:'Private Project pop-up', file:'task243.html', concept:'redesign-project-private.html',
  phones:[['#/m','Pop-up on arrival'], ['#/m?seen=1','Project page, pop-up closed']],
  page:function(){ return CP.project({crumb:false, beforeGive:row()}); },
  after:function(){ if(!/(?:^|&)seen=1(?:&|$)/.test(CP.S.query)) open(null); }
});
})();
