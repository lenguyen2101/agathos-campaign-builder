/* ============================================================================
   Agathos: the milestone bar in the current look, drawn the same way for donors
   (/task245) and for the project owner (/task245-settings). Rules and copy:
   assets/task245-data.js. Styles: assets/task245.css.
   ============================================================================ */
var MSV=(function(){
'use strict';
var C=MS.COPY, M=GIV.money;
function h(s){ return String(s==null?'':s).replace(/[&<>"]/g, function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]; }); }
/* a tick for a reached milestone, a dot for the one being filled, an empty dot for the rest */
var TICK='<svg viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M4 10.5l4 4L16 6" stroke="#1C4BA6" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  NOW='<svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="10" r="4.5" fill="#1C4BA6"/></svg>',
  TODO='<svg viewBox="0 0 20 20" fill="none" aria-hidden="true"><circle cx="10" cy="10" r="3.75" stroke="#B4C0D4" stroke-width="1.5"/></svg>';
function bar(p, raised, goal){
  return '<div class="ms-bar" role="img" aria-label="'+C.bar(p.done, p.n, M(raised), M(goal))+'">'+p.list.map(function(x){
    return '<span style="flex-grow:'+x.width.toFixed(3)+'"><i style="width:'+x.fill.toFixed(2)+'%"></i></span>'; }).join('')+'</div>';
}
/* closed: the season is over, so nothing is left to go */
function list(p, raised, closed){
  return '<ol class="ms-list">'+p.list.map(function(x){
    return '<li class="'+(x.done?'done':x.next?'now':'')+'">'+(x.done ? TICK : x.next ? NOW : TODO)+'<span>'+h(x.text)+(x.done?'<em class="ms-sr"> '+C.reached+'</em>':'')+
      (x.next && !closed?'<small>'+MS.toGo(p, raised)+'</small>':'')+'</span><b>'+M(x.amount)+'</b></li>'; }).join('')+'</ol>';
}
/* donors: the bar and one row, which opens the list in its own place */
function donor(p, raised, goal, open){
  var s=MS.summary(p, raised, open);
  return '<div class="ms">'+bar(p, raised, goal)+
    '<button type="button" class="ms-see" data-act="msAll" aria-expanded="'+!!open+'" aria-controls="ms-all"><span><b>'+h(s.head)+'</b>'+(s.sub?'<small>'+s.sub+'</small>':'')+'</span>'+CP.IC.down+'</button>'+
    '<div id="ms-all"'+(open?'':' hidden')+'>'+list(p, raised)+'</div></div>';
}
return {h:h, bar:bar, list:list, donor:donor};
})();
