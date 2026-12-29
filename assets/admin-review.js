/* ============================================================================
   Agathos: the review bar (Desktop | Phone) and the phone frame for console pages
   that do not run on current-project.js: /task244, /task246 (admin) and
   /task245-settings (project owner). Not part of the design.
     page.html              the page under the bar
     page.html?view=phone   the page in a phone frame
     page.html?m=1          the page inside that frame, without the bar
   AR.start(o) draws the bar and returns false when the page itself must not mount.
     o.task, o.sub, o.file   as in current-project.js
     o.fixed                 the bar stays on top (admin shell: its side menu is fixed)
     o.links                 [[label, href, on]] the screens of the task
     o.states, o.state, o.onState   sample states, for the reviewer only
     o.phones                [[query and hash, caption]]
   ============================================================================ */
var AR=(function(){
'use strict';
function h(s){ return String(s==null?'':s).replace(/[&<>"]/g, function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]; }); }
function q(k){ var m=new RegExp('[?&]'+k+'=([^&#]*)').exec(location.search); return m ? decodeURIComponent(m[1]) : ''; }
var mode=q('m') ? 'frame' : q('view')==='phone' ? 'phone' : 'desktop';

var CHROME='<div class="rv-sbar" aria-hidden="true"><span>9:41</span><i></i></div><div class="rv-abar" aria-hidden="true"><span>agathos.be</span></div>';
function seg(label, items){
  return '<nav class="rv-seg" aria-label="'+label+'">'+items.map(function(x){
    return '<a href="'+x[1]+'"'+(x[2]?' class="on" aria-current="page"':'')+'>'+h(x[0])+'</a>';
  }).join('')+'</nav>';
}
function bar(o){
  var html='<span class="t">'+h(o.task)+'</span>'+(o.sub?'<span class="s">'+h(o.sub)+'</span>':'');
  if(o.links) html+=seg('Screens', o.links);
  if(o.states && mode==='desktop') html+='<div class="rv-seg" role="group" aria-label="Sample state"><span class="lbl">State</span>'+o.states.map(function(s){
    return '<button type="button" data-rv="'+s[0]+'" aria-pressed="'+(o.state===s[0])+'"'+(o.state===s[0]?' class="on"':'')+'>'+h(s[1])+'</button>';
  }).join('')+'</div>';
  return html+seg('View', [['Desktop', o.file, mode==='desktop'], ['Phone', o.file+'?view=phone', mode==='phone']]);
}
var O=null, el=null;
function draw(){ el.innerHTML=bar(O); }
function start(o){
  O=o;
  if(mode==='frame'){ document.documentElement.classList.add('rv-in'); return true; }
  el=document.createElement('div'); el.className='rv'+(o.fixed?' fixed':'');
  document.body.insertBefore(el, document.body.firstChild);
  if(o.fixed) document.documentElement.classList.add('rv-on');
  draw();
  el.addEventListener('click', function(ev){ var b=ev.target.closest('[data-rv]'); if(b) o.onState(b.getAttribute('data-rv')); });
  if(mode!=='phone') return true;
  document.documentElement.classList.add('rv-frames');
  var box=document.createElement('div'); box.className='rv-phones';
  box.innerHTML=o.phones.map(function(p){
    return '<figure><div class="rv-dev">'+CHROME+'<iframe src="'+o.file+'?m=1'+p[0]+'" title="'+h(p[1])+' on a phone"></iframe></div><figcaption>'+h(p[1])+'</figcaption></figure>';
  }).join('');
  el.parentNode.insertBefore(box, el.nextSibling);
  return false;
}
/* the admin shell has no phone layout: below 900px its side menu opens over the page */
document.addEventListener('click', function(ev){
  var lay=document.getElementById('layout');
  if(!lay || !window.matchMedia('(max-width:899px)').matches) return;
  if(ev.target.closest('.topbar .iconbtn[title="Collapse menu"]')){ ev.preventDefault(); ev.stopPropagation(); lay.classList.toggle('nav-open'); }
  else if(lay.classList.contains('nav-open') && !ev.target.closest('.sidebar')) lay.classList.remove('nav-open');
}, true);
document.addEventListener('keydown', function(ev){
  var lay=document.getElementById('layout');
  if(ev.key==='Escape' && lay) lay.classList.remove('nav-open');
});
return {mode:mode, q:q, start:start, state:function(s){ O.state=s; if(el) draw(); }};
})();
