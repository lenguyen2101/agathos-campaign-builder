/* ============================================================================
   Agathos: Homepage Hero in the current admin look (/task244, GitLab #244).
   hero.html is kept as it was, to compare. The slides, the rule and the copy are in
   assets/task244-data.js; this file only draws them.
   ============================================================================ */
(function(){
'use strict';
var H=HERO244, C=H.COPY;
if(!AR.start({task:'Task #244', sub:'Homepage Hero · sample day 12/11/2026', file:'task244.html', fixed:true, links:[['Before','hero.html',false],['After','task244.html',true]], phones:[['','Homepage Hero']]})) return;

var CONTENT=mountShell('homepage-hero');
var M=H.load(), U={dirty:false, at:0, ended:false}, blob={}, picking=null;

function esc(s){ return String(s==null?'':s).replace(/[&<>"]/g, function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]; }); }
function pad(n){ return (n<10?'0':'')+n; }
function $(s){ return document.querySelector(s); }
function say(t){ $('#say').textContent=t; }
function toast(t){
  var el=$('#toast'); el.innerHTML='<span class="ti">'+icon('check',16)+'</span><span>'+esc(t)+'</span>';
  el.classList.add('show'); clearTimeout(toast.t); toast.t=setTimeout(function(){ el.classList.remove('show'); }, 2600);
}
function svg(d, z){ return '<svg width="'+z+'" height="'+z+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+d+'</svg>'; }
/* one icon for each kind of reason */
var WHY={
  off:'<path d="M4 4l16 16"/><path d="M9.9 6.3A9.6 9.6 0 0 1 12 6c6 0 9.5 6 9.5 6a17 17 0 0 1-2.9 3.5M6.2 7.8A16.5 16.5 0 0 0 2.5 12S6 18 12 18a9.3 9.3 0 0 0 4-.9"/>',
  wait:'<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
  ended:'<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 9.5h16M8 3v4M16 3v4M9.5 13l5 4M14.5 13l-5 4"/>',
  fix:'<path d="M12 3l9.5 17H2.5z"/><path d="M12 9v5M12 17h.01"/>'
};
var ARROW={up:'<path d="M6 14.5l6-6 6 6"/>', down:'<path d="M6 9.5l6 6 6-6"/>'};
var TAG={'default':'gold', other:'green', campaign:'blue'};

function row(r, i, n){
  var s=r.s, o=r.o, img=(s.kind==='default' && (blob.bannerMobile||blob.bannerDesktop)) || s.mobile || s.desktop, t=s.title||'Untitled';
  var ctl=o.ended ? '' : '<span class="grip" role="button" tabindex="0" data-grip aria-label="'+esc(C.grip(t))+'">'+icon('grip',18)+'</span>'+
    '<span class="hs-ud"><button type="button" data-mv="-1" aria-label="'+esc(C.up(t))+'"'+(i===0?' disabled':'')+'>'+svg(ARROW.up,18)+'</button>'+
      '<button type="button" data-mv="1" aria-label="'+esc(C.down(t))+'"'+(i===n-1?' disabled':'')+'>'+svg(ARROW.down,18)+'</button></span>'+
    '<div class="pos">'+(o.live ? pad(r.pos) : '–')+'</div>';
  return '<li class="slidrow hs-row'+(o.live?'':' held')+'" data-id="'+esc(s.id)+'"'+(o.ended?'':' draggable="true"')+'>'+ctl+
    '<div class="thumb">'+(img?'<img src="'+esc(img)+'" alt="" draggable="false">':'')+'</div>'+
    '<div class="info"><div class="eb">'+(esc(s.eyebrow)||'<span class="dash">no eyebrow</span>')+'</div>'+
      '<div class="nm">'+esc(t)+'</div>'+
      '<div class="hs-out '+o.icon+'">'+(o.live?'<i class="hs-dot"></i>':svg(WHY[o.icon],15))+'<span>'+esc(o.text)+'</span></div></div>'+
    '<div class="side"><span class="tag '+TAG[s.kind]+'">'+C.tag[s.kind]+'</span>'+
      (s.kind==='default' ? '' : '<button type="button" class="sw'+(r.on?' on':'')+'" role="switch" aria-checked="'+r.on+'" data-sw aria-label="'+esc(C.sw(t))+'"><i></i></button>'+
        '<a class="linkbtn" href="'+esc(s.edit)+'" aria-label="'+C.edit+' '+esc(t)+'">'+C.edit+'</a>')+
    '</div></li>';
}
function list(){
  var v=H.view(M);
  return '<p class="hs-count" id="hs-count">'+(U.dirty ? C.countDirty(v.live, v.total) : C.count(v.live, v.total))+'</p>'+
    '<ul class="slidelist hs-list">'+v.rows.map(function(r,i){ return row(r, i, v.rows.length); }).join('')+'</ul>'+
    (v.ended.length ? '<button type="button" class="hs-more" data-ended aria-expanded="'+U.ended+'" aria-controls="hs-ended">'+icon('chev',14)+C.ended(v.ended.length)+'</button>'+
      '<div id="hs-ended"'+(U.ended?'':' hidden')+'><p class="hint hs-eh">'+C.endedHint+'</p><ul class="slidelist hs-list">'+v.ended.map(function(r){ return row(r); }).join('')+'</ul></div>' : '');
}
function block(n, title, sub, inner){
  return '<div class="block"><div class="blockhead"><span class="n">'+n+'</span><h3>'+title+'</h3></div><div class="hint" style="margin:-10px 0 16px">'+sub+'</div>'+inner+'</div>';
}
function text(k, label, area){
  var v=M.def[k], max=H.MAX[k], at='class="ctl" id="d-'+k+'" data-def="'+k+'" maxlength="'+max+'"';
  return '<div class="field"><label for="d-'+k+'">'+label+'</label><div class="counted">'+
    (area ? '<textarea '+at+' style="min-height:78px;padding-right:74px">'+esc(v)+'</textarea><span class="count" style="top:18px;transform:none">' : '<input type="text" '+at+' value="'+esc(v)+'"><span class="count">')+
    v.length+' / '+max+'</span></div></div>';
}
function upload(k, ratio, dims){
  var v=M.def[k];
  return '<div class="upload'+(ratio==='9:16'?' mob':'')+'">'+(v ? '<img src="'+esc(blob[k]||v)+'" alt=""><button type="button" class="rm" data-clear="'+k+'" aria-label="Remove the image">✕</button>'
    : '<button type="button" class="add" data-pick="'+k+'" aria-label="Choose an image">'+icon('plus',20)+'</button>')+'</div><div class="hint">'+dims+' · ratio '+ratio+'</div>';
}
function drawList(){ $('#hs').innerHTML=list(); }
function drawBody(){
  $('#body').innerHTML=block(1, C.order, '<span class="hs-dk">'+C.lead+'</span><span class="hs-tc">'+C.leadTouch+'</span>'+C.hint, '<div id="hs">'+list()+'</div>')+
    block(2, C.def, C.defHint, text('eyebrow','Eyebrow')+text('title','Title')+text('subtitle','Subtitle',true)+
      '<div class="field" style="max-width:340px"><label for="d-cta">CTA label</label><input class="ctl" id="d-cta" type="text" data-def="ctaLabel" value="'+esc(M.def.ctaLabel)+'"><div class="hint">The slide links to the homepage causes list automatically.</div></div>'+
      '<div class="grid2"><div class="field"><label>Desktop banner · 1920×1080 (16:9)</label>'+upload('bannerDesktop','16:9','1920 × 1080px')+'</div>'+
      '<div class="field"><label>Mobile banner · 375×667 (9:16)</label>'+upload('bannerMobile','9:16','375 × 667px')+'</div></div>');
}
function drawAside(){
  var live=H.view(M).rows.filter(function(r){ return r.o.live; }), n=live.length;
  if(U.at>=n) U.at=0;
  var s=live[U.at].s, img=(s.kind==='default' && (blob.bannerMobile||blob.bannerDesktop)) || s.mobile || s.desktop;
  $('#aside').innerHTML='<div class="alabel">'+C.preview+'</div><div class="hcar">'+(img?'<img src="'+esc(img)+'" alt="">':'')+'<div class="scrim"></div><div class="none">No banner</div>'+
    '<div class="copy"><div class="eb"><i></i>'+esc(s.eyebrow)+'</div><h4>'+esc(s.title)+'</h4><p>'+esc(s.subtitle)+'</p><span class="cta">'+esc(s.cta||'View Campaign')+'</span></div>'+
    '<div class="foot"><span class="n">'+pad(U.at+1)+' <span>/ '+pad(n)+'</span></span><span class="track"><i style="width:'+Math.round((U.at+1)/n*100)+'%"></i></span>'+
      '<button type="button" data-step="-1" aria-label="Previous slide">‹</button><button type="button" data-step="1" aria-label="Next slide">›</button></div></div>';
}
function mark(d){ U.dirty=d; $('#savestate').textContent=d ? 'Unsaved changes' : 'Saved'; }
function changed(){ mark(true); drawList(); drawAside(); }
function focusRow(id, sel){ var e=$('.hs-row[data-id="'+id+'"] '+sel); if(e) e.focus(); }

CONTENT.innerHTML='<div class="pagehead"><h1>'+C.title+'</h1><span class="meta" id="savestate"></span><span class="spacer"></span><div class="acts">'+
  '<button type="button" class="btn" data-reset>'+icon('refresh',16)+'Reset</button><button type="button" class="btn primary" data-save>'+icon('save',16)+'Save</button></div></div>'+
  '<div class="detailcols"><div class="formcard" id="body"></div><div class="aside" id="aside"></div></div>';
drawBody(); drawAside(); mark(false);

/* ---------- order: drag, arrow keys on the grip, or the two buttons on a phone ---------- */
function shift(id, d, back){
  var r=H.view(M).rows, at=H.move(M, id, d);
  if(!at) return;
  changed();
  focusRow(id, back);
  if(document.activeElement===document.body || (document.activeElement && document.activeElement.disabled)) focusRow(id, '[data-mv]:not([disabled])');
  say(C.moved(r.filter(function(x){ return x.s.id===id; })[0].s.title, at, r.length));
}
var dragId=null;
CONTENT.addEventListener('dragstart', function(ev){
  var r=ev.target.closest('.hs-row[draggable]'); if(!r) return;
  dragId=r.dataset.id; ev.dataTransfer.effectAllowed='move'; ev.dataTransfer.setData('text/plain', dragId);
  setTimeout(function(){ r.classList.add('dragging'); }, 0);
});
CONTENT.addEventListener('dragover', function(ev){
  var r=ev.target.closest('.hs-row[draggable]'), m=$('.hs-row.dragging');
  if(!dragId) return;
  ev.preventDefault();
  if(!r || !m || r===m || r.parentNode!==m.parentNode) return;
  var b=r.getBoundingClientRect();
  r.parentNode.insertBefore(m, ev.clientY-b.top>b.height/2 ? r.nextSibling : r);
});
CONTENT.addEventListener('dragend', function(){
  if(!dragId) return;
  var before=JSON.stringify(M.order);
  H.reorder(M, [].map.call(document.querySelectorAll('.hs-row[draggable]'), function(r){ return r.dataset.id; }));
  dragId=null;
  if(JSON.stringify(M.order)!==before) changed(); else drawList();
});
CONTENT.addEventListener('keydown', function(ev){
  if(!ev.target.hasAttribute('data-grip') || (ev.key!=='ArrowUp' && ev.key!=='ArrowDown')) return;
  ev.preventDefault();
  shift(ev.target.closest('.hs-row').dataset.id, ev.key==='ArrowUp' ? -1 : 1, '[data-grip]');
});

CONTENT.addEventListener('click', function(ev){
  var t=ev.target, b, r=t.closest('.hs-row'), id=r && r.dataset.id;
  if((b=t.closest('[data-sw]'))){ M.on[id]=!M.on[id]; changed(); focusRow(id, '[data-sw]'); say(H.outcome(M, H.slides(M).filter(function(s){ return s.id===id; })[0]).text); }
  else if((b=t.closest('[data-mv]'))) shift(id, +b.dataset.mv, '[data-mv="'+b.dataset.mv+'"]');
  else if(t.closest('[data-ended]')){ U.ended=!U.ended; drawList(); $('[data-ended]').focus(); }
  else if((b=t.closest('[data-step]'))){ var n=H.view(M).live, d=b.dataset.step; U.at=(U.at+ +d+n)%n; drawAside(); $('[data-step="'+d+'"]').focus(); }
  else if(t.closest('[data-save]')){ H.save(M); mark(false); drawList(); toast(C.saved); }
  else if(t.closest('[data-reset]')){ M=H.reset(); blob={}; U.at=0; mark(false); drawBody(); drawAside(); toast(C.reset); }
  else if((b=t.closest('[data-pick]'))){ picking=b.dataset.pick; $('#coverpick').click(); }
  else if((b=t.closest('[data-clear]'))){ delete blob[b.dataset.clear]; M.def[b.dataset.clear]=''; mark(true); drawBody(); drawAside(); }
});
/* typing never redraws the form, so the caret stays */
CONTENT.addEventListener('input', function(ev){
  var k=ev.target.dataset.def; if(!k) return;
  M.def[k]=ev.target.value; mark(true); drawList(); drawAside();
  var c=ev.target.parentNode.querySelector('.count'); if(c) c.textContent=ev.target.value.length+' / '+H.MAX[k];
});
$('#coverpick').addEventListener('change', function(){
  var f=this.files[0]; if(f && picking){ blob[picking]=URL.createObjectURL(f); M.def[picking]='assets/img/banners/'+f.name; mark(true); drawBody(); drawAside(); }
  picking=null; this.value='';
});
window.addEventListener('beforeunload', function(ev){ if(U.dirty){ ev.preventDefault(); ev.returnValue=''; } });
})();
