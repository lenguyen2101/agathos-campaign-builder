/* ============================================================================
   Agathos: Manage Project › Seasons (/task240-manage, GitLab #240): the owner starts a
   new season in two short steps and tells the donors of the last one. On the page of
   /task230: loaded between task230.js, whose dialogs it reuses (MP_VARIANT.gs), and
   financial-report.js, which draws the frame. Rules and copy: assets/task240-data.js.
     ?state=<key>   a sample state: one, review, open, later
   ============================================================================ */
(function(){
'use strict';
var V=window.MP_VARIANT, gs=V.gs, h=gs.esc, C=SEA.COPY, M=SEA.money, S1=SEA.S1, L=SEA.LIVE, OFF=S1.donors-S1.mail, REST=S1.mail-L.visited;
var $=function(s){ return document.querySelector(s); }, q=AR.q('state');
var m=SEA.STATES.some(function(s){ return s[0]===q; }) ? SEA.save(SEA.preset(q)) : SEA.load(), F=null;

var shows=AR.start({task:'Task #240', sub:'Sample data', file:'task240-manage.html', links:[['Project page','task240.html',false],['Manage Project','task240-manage.html',true]],
  states:SEA.STATES, state:m.state, phones:[['','Seasons']],
  onState:function(k){ m=SEA.save(SEA.preset(k, m)); gs.close(); V.render(); AR.state(k); }});
if(shows && !/^#\/manage\//.test(location.hash)) history.replaceState(null, '', '#/manage/erbil/seasons');

/* the frame of /task230, for the project of /task240, with one more menu item */
FIN.PROJECTS.erbil.name=SEA.PROJECT;
V.review=function(){ return ''; };
V.menu.project=V.menu.project.reduce(function(l, x){
  if(x[1]==='Updates') l.push(['cal', C.title, 0, 'seasons']);
  return l.concat([x[3] ? x.slice(0, 2) : x]);
}, []);
V.tabs=function(){ return [['seasons', C.title]]; };

function to(state){ m.state=state; SEA.save(m); AR.state(state); }
function draw(sel, msg){ V.render(); var e=sel && $(sel); if(e) e.focus(); if(msg) V.toast(msg); }

/* ---------- the page ---------- */
function row(n, name, chip, cls, line){
  return '<li class="sm-row"><i class="'+cls+'" aria-hidden="true">'+n+'</i><div><b>'+C.season(n)+(name?': '+h(name):'')+'</b><small>'+line+'</small></div><span class="sm-chip '+cls+'">'+chip+'</span></li>';
}
function seasons(s){
  var st=m.state, ended=st==='open', dot=' · ';
  var one=C.raised(M(S1.raised), M(S1.goal))+dot+C.donors(S1.donors)+dot+(ended ? C.ended(SEA.dmy(SEA.OPENED)) : C.ends(SEA.dmy(S1.end)));
  if(!s) return '<ul class="sm-list"><li class="sm-row"><img src="assets/img/task237/slide-kalimantan.png" alt=""><div><b>'+SEA.PROJECT+'</b><small>'+one+'</small></div><span class="sm-chip open">'+C.open+'</span></li></ul>';
  var two=(ended ? C.raised(M(L.raised), M(s.goal))+dot+C.donors(L.donors) : C.goal(M(s.goal)))+dot+C.ends(SEA.dmy(s.end));
  return '<ul class="sm-list">'+row(2, s.name, st==='review' ? C.inReview : ended ? C.open : C.opensOn(SEA.dmy(s.opens)), ended ? 'open' : 'next', two)+
    row(1, '', ended ? C.closed : C.open, ended ? 'done' : 'open', one)+'</ul>';
}
function pending(s){
  return '<div class="gs-box gs-pend sm-pend"><div class="gs-r1"><b>'+C.pendT+'</b><span class="gs-sent">'+C.sent(SEA.dmy(SEA.TODAY))+'</span></div>'+
    '<p>'+C.pend+' '+(s.opens ? C.whenOn(SEA.dmy(s.opens)) : C.whenNow)+' '+(s.tell ? C.willTell(S1.mail) : C.wontTell)+'</p>'+
    '<div class="gs-r2"><button type="button" class="gs-lk" data-act="smEdit">'+C.edit+'</button><button type="button" class="gs-lk gs-red" data-act="smWithdraw">'+C.withdraw+'</button></div></div>';
}
var MAIL='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3.8 6.5L12 13l8.2-6.5"/></svg>';
/* the answer to "do my donors know?", in words first and numbers second */
function donors(s){
  var open=m.state==='open', told=s.tell || m.told, see='<button type="button" class="gs-lk" data-act="smSee">'+C.seeMail+'</button>';
  var head=function(t, p){ return '<div class="sm-dh"><span class="sm-ic">'+MAIL+'</span><div><h3>'+t+'</h3><p>'+p+'</p></div></div>'; }, in2='';
  if(!open) in2=told ? head(C.soonT(SEA.dmy(s.opens)), C.soon(S1.mail, S1.donors))+'<div class="sm-df">'+see+'</div>'
    : head(C.dontT, C.wontTell)+'<div class="sm-df"><button type="button" class="sm-btn" data-act="smEdit">'+C.edit+'</button></div>';
  else if(!told) in2=head(C.dontT, C.dont(S1.mail, S1.donors))+'<div class="sm-df"><button type="button" class="sm-btn" data-act="smTell">'+C.tellNow(S1.mail)+'</button></div>';
  else {
    var v=m.told ? [S1.mail, 0, 0] : [S1.mail, L.visited, L.again];
    in2=head(C.knowT, C.know(S1.mail, S1.donors, SEA.dmy(m.told ? SEA.NOW : SEA.OPENED)))+
      '<dl class="sm-st">'+C.stats.map(function(t, i){ return '<div><dt>'+t+'</dt><dd>'+v[i]+'</dd></div>'; }).join('')+'</dl>'+
      '<div class="sm-df">'+(m.told ? '' : m.reminded ? '<span class="sm-ok" tabindex="-1">'+C.reminded(REST)+'</span>'
        : '<button type="button" class="sm-btn" data-act="smRemind">'+C.remind+'</button><span>'+C.remindTo(REST)+'</span>')+see+'</div>';
  }
  return '<section class="sm-dn">'+in2+'</section>';
}
V.pages.seasons=function(){
  var s=SEA.season2(m);
  return '<h2 class="gs-h">'+C.title+'</h2><p class="sm-intro">'+C.intro+'</p>'+
    (s ? '' : '<div class="sm-go"><button type="button" class="sm-btn main" data-act="smStart">'+C.start+'</button><span>'+C.noPlan+'</span></div>')+
    seasons(s)+(m.state==='review' ? pending(s) : s ? donors(s) : '')+(m.state==='open' ? '<p class="sm-more">'+C.again+'</p>' : '');
};

/* ---------- starting a season: what it is, then who hears about it ---------- */
function field(k, label, ph, hint, date){
  var e=F.err[k]||'';
  return '<div class="sm-f"><label class="gs-ml" for="sm-'+k+'">'+label+'</label><div class="gs-in"><input id="sm-'+k+'" data-k="'+k+'" autocomplete="off"'+(k==='name'?' maxlength="'+SEA.NAME_MAX+'"':'')+(k==='goal'?' inputmode="numeric"':'')+(date?' maxlength="10"':'')+
    ' placeholder="'+ph+'" value="'+h(F[k])+'" aria-describedby="sm-'+k+'e'+(hint?' sm-'+k+'h':'')+'"'+(e?' aria-invalid="true"':'')+'></div>'+
    '<p class="sm-err" id="sm-'+k+'e">'+e+'</p>'+(hint?'<p class="sm-hint" id="sm-'+k+'h">'+hint+'</p>':'')+'</div>';
}
function step1(){
  return gs.dlg(C.formT, '<p class="sm-step">'+C.step(1)+'</p><p class="gs-intro gs-body">'+C.formI+'</p>'+
    field('name', C.name, C.namePh)+'<div class="sm-2">'+field('goal', C.goalL, 'e.g. 60,000')+field('end', C.endL, C.datePh, '', true)+'</div>'+field('opens', C.opensL, C.datePh, C.opensHint, true)+
    '<div class="gs-box sm-info"><span class="gs-ic">'+gs.info+'</span><span class="gs-t">'+C.closes+'</span></div>'+
    '<div class="gs-df sm-foot"><button type="button" class="gs-btn gs-ghost" data-act="gsClose">'+C.cancel+'</button><button type="button" class="gs-btn" data-act="smNext">'+C.next+'</button></div>', 'sm-dlg');
}
function mail(s){
  return '<div class="sm-mail" role="group" aria-label="'+C.mailL+'"><p class="sm-mh"><span>'+C.from+'</span>'+C.fromV+'</p><p class="sm-mh"><span>'+C.subject+'</span><b>'+C.subjectV+'</b></p>'+
    '<img src="assets/img/task237/slide-kalimantan.png" alt=""><div class="sm-mb"><p>'+C.hi+'</p><p id="sm-mn">'+h(s.note||C.note(s.name))+'</p>'+
    '<div class="sm-ms"><b>'+C.season(2)+': '+h(s.name)+'</b><small>'+C.goal(M(s.goal))+' · '+C.ends(SEA.dmy(s.end))+'</small></div><span class="sm-mgo">'+C.see+'</span></div></div>';
}
function draft(){ return {name:F.name.trim(), goal:SEA.amount(F.goal), end:SEA.iso(F.end), opens:SEA.iso(F.opens), tell:F.tell, note:F.note.trim()}; }
function step2(s, later){
  return gs.dlg(C.tellT, (later ? '' : '<p class="sm-step">'+C.step(2)+'</p>')+'<p class="gs-intro gs-body">'+C.tellI(S1.mail, S1.donors, OFF)+'</p>'+
    (later ? '' : '<label class="sm-ck"><input type="checkbox" id="sm-tell"'+(F.tell?' checked':'')+'><span>'+C.tellBox+'</span></label>')+
    '<div class="sm-tell"'+(later || F.tell ? '' : ' hidden')+'><div><label class="gs-ml" for="sm-note">'+C.noteL+'</label><textarea id="sm-note" class="gs-ta" maxlength="'+SEA.NOTE_MAX+'" aria-describedby="sm-notee">'+h(F.note)+'</textarea>'+
      '<div class="gs-cnt"><span id="sm-c">'+F.note.length+'</span> / '+SEA.NOTE_MAX+'</div><p class="sm-err" id="sm-notee"></p></div><div><span class="gs-ml">'+C.mailL+'</span>'+mail(s)+'</div></div>'+
    '<div class="gs-df sm-foot">'+(later ? '<button type="button" class="gs-btn gs-ghost" data-act="gsClose">'+C.cancel+'</button><button type="button" class="gs-btn" data-act="smSend">'+C.sendNow+'</button>'
      : '<button type="button" class="gs-btn gs-ghost" data-act="smBack">'+C.back+'</button><button type="button" class="gs-btn" data-act="smSubmit">'+C.submit+'</button>')+'</div>', 'sm-dlg');
}
function openForm(){ gs.open(step1(), null); $('#sm-name').focus(); }
function noteOk(){
  if(F.note.trim()) return true;
  var t=$('#sm-note'); $('#sm-notee').textContent=C.err.note; t.setAttribute('aria-invalid','true'); t.focus(); return false;
}

var A=V.act;
A.smStart=function(){ F={name:'', goal:'', end:'', opens:'', tell:true, note:'', auto:'', err:{}}; openForm(); };
A.smEdit=function(){
  var s=SEA.season2(m);
  F={name:s.name, goal:gs.num(s.goal), end:SEA.dmy(s.end), opens:s.opens ? SEA.dmy(s.opens) : '', tell:s.tell, note:s.note||C.note(s.name), auto:C.note(s.name), err:{}}; openForm();
};
A.smNext=function(){
  F.err=SEA.check(F);
  if(Object.keys(F.err).length){ gs.open(step1(), null); $('.sm-dlg [aria-invalid]').focus(); return; }
  /* the message follows the name until the owner rewrites it */
  if(!F.note || F.note===F.auto) F.note=F.auto=C.note(F.name.trim());
  gs.open(step2(draft()), null); $('#sm-tell').focus();
};
A.smBack=openForm;
A.smSubmit=function(){ if(F.tell && !noteOk()) return; m=SEA.preset('review', {draft:draft()}); to('review'); gs.close(); draw('[data-act="smEdit"]'); };
A.smWithdraw=function(){
  gs.open(gs.dlg(C.wdT, '<p class="gs-intro gs-body">'+C.wdB+'</p><div class="gs-df gs-wd"><button type="button" class="gs-btn gs-ghost" data-act="gsClose">'+C.keep+'</button><button type="button" class="gs-btn gs-danger" data-act="smWithdrawGo">'+C.withdraw+'</button></div>'), null);
};
A.smWithdrawGo=function(){ m=SEA.preset('one'); to('one'); gs.close(); draw('[data-act="smStart"]', C.withdrawn); };
A.smSee=function(){ gs.open(gs.dlg(C.mailL, mail(SEA.season2(m)), 'sm-dlg sm-see'), null); };
A.smRemind=function(){ m.reminded=true; SEA.save(m); draw('.sm-ok'); };
A.smTell=function(){ var s=SEA.season2(m); F={note:s.note||C.note(s.name)}; gs.open(step2(s, true), null); $('#sm-note').focus(); };
A.smSend=function(){ if(!noteOk()) return; m.draft=SEA.season2(m); m.draft.note=F.note.trim(); m.told=true; SEA.save(m); gs.close(); draw('[data-act="smSee"]', C.told(S1.mail)); };

document.addEventListener('input', function(ev){
  var t=ev.target, k=t.getAttribute('data-k');
  if(!F || !t.closest('.sm-dlg')) return;
  if(k){ F[k]=t.value; if(t.getAttribute('aria-invalid') && !SEA.check(F)[k]){ t.removeAttribute('aria-invalid'); $('#sm-'+k+'e').textContent=''; } }
  if(t.id==='sm-tell'){ F.tell=t.checked; $('.sm-tell').hidden=!t.checked; }
  if(t.id==='sm-note'){ F.note=t.value; $('#sm-mn').textContent=t.value; $('#sm-c').textContent=t.value.length; $('#sm-notee').textContent=''; t.removeAttribute('aria-invalid'); }
});
document.addEventListener('keydown', function(ev){ if(ev.key==='Enter' && ev.target.matches('.sm-dlg input[data-k]')){ ev.preventDefault(); A.smNext(); } });
window.addEventListener('storage', function(ev){ if(ev.key===SEA.KEY){ m=SEA.load(); AR.state(m.state); if(shows){ gs.close(); V.render(); } } });
})();
