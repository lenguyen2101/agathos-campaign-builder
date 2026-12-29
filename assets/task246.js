/* ============================================================================
   Agathos: Generous Givers in the current admin look (/task246, GitLab #246).
     #/            the list
     #/new         record a gift
     #/gift/<id>   details
     #/edit/<id>   edit
   Data, rules and copy: assets/task246-data.js. The project page is /task246-project.
   ============================================================================ */
(function(){
'use strict';
var G=GIV, C=G.COPY, M=G.money;
if(!AR.start({task:'Task #246', sub:'Sample data', file:'task246.html', fixed:true, links:[['Admin','task246.html',true],['Project page','task246-project.html',false]],
  states:[['sample','Reset to sample'],['empty','No gifts']], state:'', onState:function(k){ if(k==='empty') G.write([]); else G.reset(); S.q=''; S.project=''; if(location.hash==='#/' || !location.hash) viewList(); else location.hash='#/'; },
  phones:[['','Generous Givers'],['#/new','Record a gift']]})) return;

var CONTENT=mountShell('generous-givers');
/* the entry goes under Financials here only, so the menu of the other admin pages stays as it is */
[].forEach.call(document.querySelectorAll('.nav > .grp'), function(g){
  if(g.querySelector('.lbl').textContent!=='Financials') return;
  g.classList.add('open'); g.querySelector('.kids').innerHTML=navLeaf(C.title, '#/', true);
});

var S={q:'', project:'', form:null, id:null};
function esc(s){ return String(s==null?'':s).replace(/[&<>"]/g, function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]; }); }
function $(s){ return document.querySelector(s); }
function toast(t){
  var el=$('#toast'); el.innerHTML='<span class="ti">'+icon('check',16)+'</span><span>'+esc(t)+'</span>';
  el.classList.add('show'); clearTimeout(toast.t); toast.t=setTimeout(function(){ el.classList.remove('show'); }, 2600);
}
function options(sel, first){ return '<option value="">'+first+'</option>'+G.PROJECTS.map(function(p){ return '<option value="'+p.id+'"'+(p.id===sel?' selected':'')+'>'+esc(p.name)+'</option>'; }).join(''); }

/* ---------- list ---------- */
function rows(){
  var all=G.list(), l=G.search(S.q, S.project), c=C.cols;
  if(!all.length) return '<div class="tablewrap"><div class="empty"><div class="ei">'+icon('inbox',40).replace('<svg','<svg style="margin:0 auto"')+'</div><h4>'+C.empty+'</h4><p>'+C.emptyB+'</p><a class="btn primary" href="#/new">'+C.add+'</a></div></div>';
  if(!l.length) return '<div class="tablewrap"><div class="empty"><h4>'+C.none+'</h4><p></p><button type="button" class="btn" data-clear>'+C.clear+'</button></div></div>';
  return '<div class="tablewrap"><table class="gt"><thead><tr>'+c.map(function(x,i){ return '<th scope="col"'+(i===3?' class="r"':'')+'>'+x+'</th>'; }).join('')+'</tr></thead><tbody>'+l.map(function(g){
    var p=G.payout(g), who=g.donor;
    var del=p.paid ? '<button type="button" class="del" disabled title="'+C.noDel+'" aria-label="'+C.noDel+'">'+icon('trash',17)+'</button>'
      : '<button type="button" class="del" data-del="'+g.id+'" title="'+C.del+'" aria-label="'+C.del+' the gift from '+esc(who)+'">'+icon('trash',17)+'</button>';
    return '<tr><td data-l="'+c[0]+'" class="num nowrap">'+G.dmy(g.received)+'</td><td data-l="'+c[1]+'">'+esc(G.projectName(g.project))+'</td>'+
      '<td data-l="'+c[2]+'"><a class="tname" href="#/gift/'+g.id+'">'+esc(who)+'</a><div class="tsub">'+(g.shown?C.byName:C.byAnon)+'</div></td>'+
      '<td data-l="'+c[3]+'" class="num r"><b>'+M(g.amount)+'</b></td><td data-l="'+c[4]+'" class="num nowrap">'+(p.paid ? '<span class="tag green">'+C.paid(G.dmy(p.date))+'</span>' : G.dmy(p.date))+'</td>'+
      '<td data-l="'+c[5]+'">'+esc(g.by)+'</td><td data-l="'+c[6]+'"><div class="rowacts"><a href="#/gift/'+g.id+'" title="'+C.view+'" aria-label="'+C.view+' the gift from '+esc(who)+'">'+icon('eye',17)+'</a>'+
      '<a href="#/edit/'+g.id+'" title="'+C.edit+'" aria-label="'+C.edit+' the gift from '+esc(who)+'">'+icon('pencil',17)+'</a>'+del+'</div></td></tr>';
  }).join('')+'</tbody></table></div><div class="tfoot"><span>'+C.total(l.length, M(G.sum(l)))+'</span></div>';
}
function viewList(){
  CONTENT.innerHTML='<div class="pagehead"><h1>'+C.title+'</h1><span class="spacer"></span><div class="acts"><a class="btn primary" href="#/new">'+icon('plus',16)+C.add+'</a></div></div>'+
    '<p class="gv-intro">'+C.intro+'</p>'+
    '<div class="gv-filter"><input class="ctl" type="search" id="gq" value="'+esc(S.q)+'" placeholder="'+C.search+'" aria-label="'+C.search+'">'+
      '<select class="ctl" id="gp" aria-label="'+C.project+'">'+options(S.project, C.all)+'</select></div><div id="grows">'+rows()+'</div>';
}

/* ---------- the row donors will see, next to the form and the details ---------- */
function preview(f){
  var name=f.shown ? (f.pub.trim()||f.donor.trim()||C.showName) : C.anon, amt=G.parseAmount(f.amount);
  return '<div class="alabel">'+C.preview+'</div><div class="gv-pv"><i aria-hidden="true">'+esc(name.charAt(0).toUpperCase())+'</i><div><b>'+esc(name)+'</b><strong>'+(amt ? M(amt) : 'S$0')+'</strong><span class="gv-tag">'+C.tag+'</span></div>'+
    '<small>'+(f.received ? G.dmy(f.received) : '')+'</small></div>'+(f.project ? '<div class="hint">'+esc(G.projectName(f.project))+'</div>' : '');
}

/* ---------- form ---------- */
function field(k, label, req, input, hint){
  return '<div class="field" data-f="'+k+'"><label for="g-'+k+'">'+(req?'<span class="req" aria-hidden="true">*</span>':'')+label+'</label>'+input+
    (hint?'<div class="hint" id="h-'+k+'">'+hint+'</div>':'')+'<div class="gv-err" id="e-'+k+'" hidden></div></div>';
}
function input(k, type, extra){ return '<input class="ctl" id="g-'+k+'" data-k="'+k+'" type="'+type+'" value="'+esc(S.form[k])+'" aria-describedby="e-'+k+' h-'+k+'" '+(extra||'')+'>'; }
function viewForm(id){
  var old=id && G.get(id); if(id && !old){ location.replace('#/'); return; }
  S.id=id||null;
  S.form=old ? {project:old.project, amount:M(old.amount).slice(2), received:old.received, ref:old.ref, donor:old.donor, shown:old.shown, pub:old.pub, note:old.note}
    : {project:'', amount:'', received:'', ref:'', donor:'', shown:true, pub:'', note:''};
  var p=G.payout(old), lock=old && p.paid, dis=lock?'disabled':'';
  CONTENT.innerHTML='<div class="pagehead"><a class="back" href="#/" aria-label="'+C.back+'">'+icon('back',20)+'</a><h1>'+(old?C.editT:C.add)+'</h1></div>'+
    '<form class="detailcols" id="gform" novalidate><div class="formcard">'+
      '<div class="alert '+(lock?'warn':'ok')+'" style="margin:0 0 22px">'+icon(lock?'warn':'cash',16)+'<span>'+(lock ? C.locked(G.dmy(p.date)) : C.willPay(G.dmy(p.date)))+'</span></div>'+
      field('project', C.project, true, '<select class="ctl" id="g-project" data-k="project" aria-describedby="e-project" '+dis+'>'+options(S.form.project, C.projectPh)+'</select>')+
      '<div class="grid2">'+field('amount', C.amount, true, input('amount','text','inputmode="decimal" autocomplete="off" '+dis))+
        field('received', C.received, true, input('received','date','max="'+G.TODAY+'" '+dis))+'</div>'+
      field('ref', C.ref, true, input('ref','text','autocomplete="off"'), C.refHint)+
      field('donor', C.donor, true, input('donor','text','autocomplete="off"'), C.donorHint)+
      '<fieldset class="field gv-as"><legend>'+C.showAs+'</legend>'+[[1,C.showName],[0,C.showAnon]].map(function(x){
        return '<label><input type="radio" name="shown" value="'+x[0]+'"'+(!!x[0]===S.form.shown?' checked':'')+'><span>'+x[1]+'</span></label>'; }).join('')+'</fieldset>'+
      '<div id="gpub"'+(S.form.shown?'':' hidden')+'>'+field('pub', C.pub, false, input('pub','text','autocomplete="off"'), C.pubHint)+'</div>'+
      field('note', C.note, false, input('note','text','autocomplete="off"'), C.noteHint)+
      '<div class="gv-foot"><a class="btn" href="'+(old?'#/gift/'+id:'#/')+'">'+C.cancel+'</a><button type="submit" class="btn primary">'+C.save+'</button></div>'+
    '</div><div class="aside" id="gpv">'+preview(S.form)+'</div></form>';
}
function showErrors(e){
  ['project','amount','received','ref','donor'].forEach(function(k){
    var box=$('#e-'+k), ctl=$('#g-'+k);
    box.hidden=!e[k]; box.textContent=e[k]||''; ctl.classList.toggle('gv-bad', !!e[k]);
    if(e[k]) ctl.setAttribute('aria-invalid','true'); else ctl.removeAttribute('aria-invalid');
  });
}

/* ---------- details ---------- */
function viewGift(id){
  var g=G.get(id); if(!g){ location.replace('#/'); return; }
  var p=G.payout(g), r=[[C.project, esc(G.projectName(g.project))],[C.cols[3], '<b>'+M(g.amount)+'</b>'],[C.received, G.dmy(g.received)],[C.ref, esc(g.ref)],[C.donor, esc(g.donor)],
    [C.showAs, esc(G.publicName(g))],[C.payout, p.paid ? '<span class="tag green">'+C.paid(G.dmy(p.date))+'</span>' : G.dmy(p.date)],[C.recorded, C.by(esc(g.by), G.dmy(g.recorded))]];
  if(g.note) r.push([C.note.replace(' (optional)',''), esc(g.note)]);
  CONTENT.innerHTML='<div class="pagehead"><a class="back" href="#/" aria-label="'+C.back+'">'+icon('back',20)+'</a><h1>'+C.viewT+'</h1><span class="spacer"></span><div class="acts">'+
      (p.paid ? '' : '<button type="button" class="btn dangerbtn" data-del="'+g.id+'">'+icon('trash',16)+C.del+'</button>')+'<a class="btn primary" href="#/edit/'+g.id+'">'+icon('pencil',16)+C.edit+'</a></div></div>'+
    '<div class="detailcols"><div class="formcard">'+(p.paid ? '<div class="alert warn" style="margin:0 0 20px">'+icon('warn',16)+'<span>'+C.locked(G.dmy(p.date))+'</span></div>' : '')+
      '<div class="reviewbox">'+r.map(function(x){ return '<div class="rr"><div class="k">'+x[0]+'</div><div class="v">'+x[1]+'</div></div>'; }).join('')+'</div></div>'+
      '<div class="aside">'+preview({project:g.project, amount:g.amount, received:g.received, donor:g.donor, shown:g.shown, pub:g.pub})+'</div></div>';
}

/* ---------- delete ---------- */
var ov=document.createElement('div'), from=null; ov.className='overlay'; document.body.appendChild(ov);
function ask(id, btn){
  var g=G.get(id); from=btn;
  ov.innerHTML='<div class="modal" role="dialog" aria-modal="true" aria-labelledby="gdt" aria-describedby="gdb"><div class="mh"><span class="mi err">'+icon('warn',22)+'</span><div><h3 id="gdt">'+C.delT+'</h3><p class="mb" id="gdb">'+esc(C.delB(M(g.amount), g.donor, G.projectName(g.project)))+'</p></div></div>'+
    '<div class="mf"><button type="button" class="btn" data-keep>'+C.keep+'</button><button type="button" class="btn solid-danger" data-go="'+id+'">'+C.delGo+'</button></div></div>';
  ov.classList.add('show'); ov.querySelector('[data-keep]').focus();
}
function shut(){ if(!ov.classList.contains('show')) return; ov.classList.remove('show'); ov.innerHTML=''; if(from && document.contains(from)) from.focus(); from=null; }
ov.addEventListener('click', function(ev){
  if(ev.target===ov || ev.target.closest('[data-keep]')) return shut();
  var b=ev.target.closest('[data-go]'); if(!b) return;
  G.remove(b.dataset.go); shut(); toast(C.deleted);
  if(location.hash==='#/' || !location.hash) viewList(); else location.hash='#/';
  $('h1').tabIndex=-1; $('h1').focus();
});
document.addEventListener('keydown', function(ev){
  if(!ov.classList.contains('show')) return;
  if(ev.key==='Escape') shut();
  if(ev.key==='Tab'){ var b=ov.querySelectorAll('button'); ev.preventDefault(); b[document.activeElement===b[0] ? 1 : 0].focus(); }
});

/* ---------- events ---------- */
function values(){
  var f=S.form; [].forEach.call(document.querySelectorAll('#gform [data-k]'), function(e){ f[e.dataset.k]=e.value; });
  f.shown=$('#gform [name=shown]:checked').value==='1'; return f;
}
CONTENT.addEventListener('input', function(ev){
  if(ev.target.id==='gq'){ S.q=ev.target.value; $('#grows').innerHTML=rows(); return; }
  if(!ev.target.closest('#gform')) return;
  var f=values(); $('#gpub').hidden=!f.shown; $('#gpv').innerHTML=preview(f);
  /* an error goes away as soon as it is fixed */
  if(ev.target.getAttribute('aria-invalid')){ var k=ev.target.dataset.k; if(!G.check(f, S.id)[k]){ $('#e-'+k).hidden=true; ev.target.classList.remove('gv-bad'); ev.target.removeAttribute('aria-invalid'); } }
});
CONTENT.addEventListener('change', function(ev){ if(ev.target.id==='gp'){ S.project=ev.target.value; $('#grows').innerHTML=rows(); } });
CONTENT.addEventListener('click', function(ev){
  var b=ev.target.closest('[data-del]'); if(b) return ask(b.dataset.del, b);
  if(ev.target.closest('[data-clear]')){ S.q=''; S.project=''; viewList(); $('#gq').focus(); }
});
CONTENT.addEventListener('submit', function(ev){
  ev.preventDefault();
  var f=values(), e=G.check(f, S.id), first=['project','amount','received','ref','donor'].filter(function(k){ return e[k]; })[0];
  showErrors(e);
  if(first){ $('#g-'+first).focus(); return; }
  var was=S.id; G.save(f, was); toast(was?C.updated:C.added); location.hash='#/';
});

function route(){
  var p=location.hash.replace(/^#\/?/,'').split('/');
  shut();
  if(p[0]==='new') viewForm(); else if(p[0]==='edit') viewForm(p[1]); else if(p[0]==='gift') viewGift(p[1]); else viewList();
  window.scrollTo(0,0);
}
window.addEventListener('hashchange', route);
route();
})();
