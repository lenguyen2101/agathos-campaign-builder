/* ============================================================================
   Agathos: milestones in Manage Project › Giving Settings (/task245-settings,
   GitLab #245), on the page of /task230. Loaded between task230.js, whose pieces it
   reuses (MP_VARIANT.gs), and financial-report.js, which draws the frame.
   Every season has its own goal and milestones. The seasons are the ones the owner has started
   on /task240-manage (assets/task240-seasons.js): with none, there is no season on this page.
   The open season changes its goal through a request, as in /task230; a season that has not
   opened changes it directly; a closed one does not change.
   ============================================================================ */
(function(){
'use strict';
var P=RDS.PROJECT, V=window.MP_VARIANT, gs=V.gs, C=MS.COPY, h=MSV.h, M=GIV.money, $=function(s){ return document.querySelector(s); };
var m, sea, season, D=null;
function read(){ var r=RDS.read(); m=r.ms; sea=r.sea; season=RDS.now(sea); sync(); }
read();

var shows=AR.start({task:'Task #245', sub:'Giving milestones', file:'task245-settings.html', links:[['Project page','task245.html',false],['Giving Settings','task245-settings.html',true]],
  states:MS.OWNER_STATES, state:RDS.sampleOf(m, sea), phones:[['','Giving Settings']],
  onState:function(k){ RDS.sample(k); read(); gs.close(); V.render(); AR.state(k); }});
if(shows && !/^#\/manage\//.test(location.hash)) history.replaceState(null, '', '#/manage/erbil/giving');

/* the frame of /task230, for the project of /task245 */
FIN.PROJECTS.erbil.name=GIV.projectName(P);
V.review=function(){ return ''; };
V.menu.project=V.menu.project.map(function(x){ return x[0]==='receipt' ? ['receipt','Transactions'] : x; });
function cur(){ return m.seasons[season]; }
function info(){ return RDS.list(sea)[season-1]; }
function raised(){ return info().raised; }
function keep(){ m.state=''; MS.save(m); AR.state(''); }
/* the request on the open season lives in task230.js while the page is open */
function sync(){
  var n=RDS.now(sea), d=RDS.list(sea)[n-1];
  gs.set({goal:{live:m.seasons[n].goal, req:MS.request(m.seasons[n]), rej:null}, end:{live:SEA.dmy(d.end), req:null, rej:null}}, SEA.dmy(d.start));
}

/* a season, a gift or a milestone saved on another page */
window.addEventListener('storage', function(ev){ if(shows && RDS.isMine(ev.key) && $('.gs-ov').hidden){ read(); V.render(); AR.state(RDS.sampleOf(m, sea)); } });

/* ---------- the page ---------- */
function seasons(){
  var l=RDS.list(sea);
  if(l.length<2) return '';
  return '<div class="ms-seasons" role="group" aria-label="'+C.seasons+'">'+l.map(function(d){
    return '<button type="button" data-act="msSeason" data-n="'+d.n+'" aria-pressed="'+(d.n===season)+'"><b>'+h(d.title)+'</b><small>'+d.chip+'</small></button>'; }).join('')+'</div>';
}
function box(text, btn, act, cls){
  return '<div class="gs-box'+(cls?' '+cls:'')+'"><span class="gs-ic">'+gs.info+'</span><span class="gs-t">'+text+'</span>'+(btn?'<button type="button" class="gs-lk" data-act="'+act+'">'+btn+'</button>':'')+'</div>';
}
function milestones(){
  var s=cur(), r=raised(), p=MS.progress(s, r), st=info().status, shut=st==='done', head='<hr class="gs-hr"><div class="ms-h"><h2 class="gs-h">'+C.title+'</h2>'+(p.n && !shut?'<button type="button" class="gm-btn" data-act="msEdit">'+C.edit+'</button>':'')+'</div>'+
    '<p class="ms-intro">'+C.intro+'</p>';
  if(!p.n) return head+'<div class="ms-empty">'+C.none+(shut ? '' : '<button type="button" class="gm-btn" data-act="msEdit">'+C.add+'</button>')+'</div>';
  var note='';
  if(st==='open' && gs.get().goal.req) note='<div class="gs-box ms-warn">'+C.pending+'</div>';
  else if(!shut && !s.ms[s.ms.length-1].text) note='<div class="gs-box ms-warn"><span class="gs-t">'+C.newLast(M(s.goal))+'</span><button type="button" class="gs-lk" data-act="msEdit">'+C.edit+'</button></div>';
  return head+note+'<div class="ms ms-own">'+MSV.bar(p, r, s.goal)+MSV.list(p, r, shut)+'</div>';
}
V.pages.giving=function(){
  var s=cur(), d=info(), live=d.status==='open', dates='<div class="gs-drow">'+gs.dateField('Fundraising Start Date', SEA.dmy(d.start))+gs.dateField('Fundraising End Date', SEA.dmy(d.end))+'</div>';
  return '<div class="gs-head"><h2 class="gs-h">Giving Settings</h2><button type="button" class="gs-save" disabled>Save</button></div>'+seasons()+
    gs.moneyRow('Fundraising Goal', gs.num(s.goal))+
    (live ? gs.slotBox('goal')+dates+gs.slotBox('end') : d.status==='done' ? box(SEA.COPY.shut)+dates : box(C.early, C.changeGoal, 'msGoal'))+
    milestones()+
    '<hr class="gs-hr"><h2 class="gs-h gs-h2">Tax-Deductible Donations</h2>'+box('Set the smallest donation that qualifies for a tax deduction, based on your organisation\'s internal policy.', '', '', 'gs-tax')+
    gs.moneyRow('Minimum Tax-deductible Amount', '50', true);
};
function draw(sel){ V.render(); var e=sel && $(sel); if(e) e.focus(); }

/* ---------- the editor ---------- */
function rowHtml(r, i){
  var last=i===D.rows.length-1, n=i+1, e=D.err[i]||{}, id='ms-'+i;
  var amt=last ? '<div class="ms-fix">'+M(cur().goal)+'<small>'+C.last+'</small></div>'
    : '<div class="ms-in"><span aria-hidden="true">S$</span><input id="'+id+'a" data-i="'+i+'" data-k="amount" inputmode="decimal" autocomplete="off" value="'+h(r.amount)+'" aria-label="Milestone '+n+': '+C.colAmt+' (S$)" aria-describedby="'+id+'ae"'+(r.locked?' disabled':'')+(e.amount?' aria-invalid="true"':'')+'></div>';
  return '<li class="ms-row"><span class="ms-n">'+n+'</span>'+
    '<div class="ms-ft"><span class="ms-lb" aria-hidden="true">'+C.colText+'</span><div class="ms-in"><input id="'+id+'t" data-i="'+i+'" data-k="text" maxlength="'+MS.TEXT_MAX+'" autocomplete="off" value="'+h(r.text)+'" aria-label="Milestone '+n+': '+C.colText+'" aria-describedby="'+id+'te"'+(e.text?' aria-invalid="true"':'')+'><small id="'+id+'c">'+r.text.length+' / '+MS.TEXT_MAX+'</small></div><p class="ms-err" id="'+id+'te">'+(e.text||'')+'</p></div>'+
    '<div class="ms-fa"><span class="ms-lb" aria-hidden="true">'+C.colAmt+'</span>'+amt+'<p class="ms-err" id="'+id+'ae">'+(e.amount||'')+'</p></div>'+
    (last || r.locked ? '<span class="ms-x" aria-hidden="true">'+(r.locked && !last ? LOCK : '')+'</span>' : '<button type="button" class="ms-x" data-act="msDel" data-i="'+i+'" aria-label="'+C.remove(n)+'"'+(D.rows.length<=MS.MIN?' disabled':'')+'>'+gs.x+'</button>')+
    (r.locked ? '<p class="ms-lock">'+C.locked+'</p>' : '')+'</li>';
}
var LOCK='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"><rect x="5.5" y="10.5" width="13" height="9.5" rx="2"/><path d="M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5"/></svg>';
function editor(){
  var full=D.rows.length>=MS.MAX, had=MS.full(cur()).length, any=D.rows.some(function(r){ return r.locked; });
  return '<div class="ms-cols" aria-hidden="true"><span></span><span>'+C.colText+'</span><span>'+C.colAmt+'</span><span></span></div><ol class="ms-rows">'+D.rows.map(rowHtml).join('')+'</ol>'+
    '<div class="ms-tools"><button type="button" class="gm-btn" data-act="msAdd"'+(full?' disabled':'')+'>+ '+C.more+'</button><span>'+(full ? C.max : '')+'</span>'+
      (had && !any ? '<button type="button" class="gs-lk gs-red" data-act="msClear">'+C.clear+'</button>' : '')+'</div>'+
    '<div class="gs-df"><button type="button" class="gs-btn gs-ghost" data-act="gsClose">'+C.cancel+'</button><button type="button" class="gs-btn" data-act="msSave">'+C.save+'</button></div>';
}
function paint(focus){ $('#ms-ed').innerHTML=editor(); var e=focus && $(focus); if(e) e.focus(); }
function goalDlg(){
  var s=cur();
  return gs.dlg(C.goalT(season), '<div class="ms-goal"><label class="gs-ml" for="ms-g">'+C.goalL+'</label><div class="ms-in"><span aria-hidden="true">S$</span><input id="ms-g" inputmode="decimal" autocomplete="off" value="'+gs.num(s.goal)+'" aria-describedby="ms-ge ms-gn"></div><p class="ms-err" id="ms-ge"></p><p class="ms-note" id="ms-gn" aria-live="polite"></p></div>'+
    '<div class="gs-df"><button type="button" class="gs-btn gs-ghost" data-act="gsClose">'+C.cancel+'</button><button type="button" class="gs-btn" data-act="msGoalSave">'+C.goalSave+'</button></div>');
}

var A=V.act, ask=A.gsAsk, submit=A.gsSubmit, withdraw=A.gsWithdrawGo;
A.gsAsk=function(t){
  if(t.getAttribute('data-f')!=='goal') return ask(t);
  /* the request dialog of /task230, with one line on what happens to the milestones */
  gs.open(gs.askGoal().replace('<label class="gs-ml gs-lt gs-rl"', '<p class="ms-note" id="ms-gn" aria-live="polite"></p><label class="gs-ml gs-lt gs-rl"'), 'goal');
};
function stored(){ var r=gs.get().goal.req; m.seasons[RDS.now(sea)].req=r ? {value:r.value, reason:r.reason, at:r.at.toISOString()} : null; keep(); }
A.gsSubmit=function(){ submit(); stored(); };
A.gsWithdrawGo=function(t){ withdraw(t); stored(); };
A.msSeason=function(t){ season=+t.getAttribute('data-n'); draw('.ms-seasons [data-n="'+season+'"]'); };
A.msEdit=function(){
  D={rows:MS.draft(cur(), raised()), err:[]};
  gs.open(gs.dlg(RDS.list(sea).length>1 ? C.dlg(season) : C.title, '<div id="ms-ed">'+editor()+'</div>', 'ms-dlg'), null);
  $('#ms-0t').focus();
};
/* a new row goes in front of the last one, which is always the goal */
A.msAdd=function(){ var at=D.rows.length-1; D.rows.splice(at, 0, {text:'', amount:'', locked:false}); D.err=[]; paint('#ms-'+at+'t'); };
A.msDel=function(t){ var i=+t.getAttribute('data-i'); D.rows.splice(i, 1); D.err=[]; paint('#ms-'+Math.min(i, D.rows.length-1)+'t'); };
A.msClear=function(){ cur().ms=[]; keep(); gs.close(); draw('[data-act="msEdit"]'); V.toast(C.saved); };
A.msSave=function(){
  D.err=MS.check(D.rows, cur(), raised());
  if(MS.bad(D.err)){ paint(); $('#ms-ed [aria-invalid]').focus(); return; }
  cur().ms=MS.commit(D.rows); keep(); gs.close(); draw('[data-act="msEdit"]'); V.toast(C.saved);
};
A.msGoal=function(){ gs.open(goalDlg(), null); $('#ms-g').focus(); };
A.msGoalSave=function(){
  var v=GIV.parseAmount($('#ms-g').value), s=cur();
  if(!v){ $('#ms-ge').textContent=C.err.goal; $('#ms-g').setAttribute('aria-invalid','true'); $('#ms-g').focus(); return; }
  s.ms=MS.changeGoal(s, v, 0).ms; s.goal=v; sea.draft=Object.assign(SEA.season2(sea), {goal:v}); SEA.save(sea); keep(); gs.close(); draw('[data-act="msGoal"]'); V.toast(C.goalSaved);
};
document.addEventListener('input', function(ev){
  var t=ev.target, k=t.getAttribute('data-k');
  if(k && D && t.closest('#ms-ed')){
    var i=+t.getAttribute('data-i'); D.rows[i][k]=t.value;
    if(k==='text') $('#ms-'+i+'c').textContent=t.value.length+' / '+MS.TEXT_MAX;
    if(t.getAttribute('aria-invalid') && !(MS.check(D.rows, cur(), raised())[i]||{})[k]){ t.removeAttribute('aria-invalid'); $('#'+t.id+'e').textContent=''; }
  }
  if(t.id==='gs-new' || t.id==='ms-g'){ var n=$('#ms-gn'); if(n) n.textContent=MS.goalNote(cur(), GIV.parseAmount(t.value), raised()); }
  if(t.id==='ms-g'){ $('#ms-ge').textContent=''; t.removeAttribute('aria-invalid'); }
});
document.addEventListener('keydown', function(ev){ if(ev.key==='Enter' && ev.target.id==='ms-g'){ ev.preventDefault(); A.msGoalSave(); } });
})();
