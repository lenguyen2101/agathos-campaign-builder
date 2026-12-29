/* ============================================================================
   Agathos — Task #230 (/task230): the Manage Project and Manage Event menu, and
   Manage Project › Giving Settings with its change-request flow, from
   "Suggested Improvements to Manage Project_Event Page", written suggestions only
   (docs/task230-plan.md). The page is /financial-report with these additions: this
   file sets window.MP_VARIANT, which assets/financial-report.js reads on load.
   Giving Settings: sizes from the production screenshots; the states production
   does not have yet (yellow, red, View Request, Withdraw) take their layout, copy
   and colours from the Figma flow, with production's boxes, fields and buttons.
   ============================================================================ */
(function(){
'use strict';

/* drawn in the stroke of the existing set (24 × 24, stroke 1.6, round ends); replace with production SVGs when they arrive (D5) */
var icons={
  box:'<path d="M12 3.2l7.8 4.3v9L12 20.8l-7.8-4.3v-9z"/><path d="M4.2 7.5L12 11.8l7.8-4.3M12 11.8v9M8.1 5.35l7.8 4.3"/>',
  receipt:'<path d="M6 3.5h12v17l-2-1.3-2 1.3-2-1.3-2 1.3-2-1.3-2 1.3z"/><path d="M9 8h6M9 11.5h6M9 15h3.5"/>',
  volunteer:'<path d="M14 11.5s-4-2.4-4-5a2.2 2.2 0 0 1 4-1.3 2.2 2.2 0 0 1 4 1.3c0 2.6-4 5-4 5z"/><path d="M3 13.5h2.5v7H3"/><path d="M5.5 14.5h3c.6 0 1.1.2 1.5.5l1.2.9h2.6a1.3 1.3 0 0 1 0 2.6H10.5"/><path d="M5.5 19.5h7.6c.7 0 1.3-.2 1.9-.6l4.8-3.3a1.3 1.3 0 0 0-1.5-2.1l-4 2.5"/>',
  /* System Messages: an envelope, as on production */
  mail:'<rect x="3.5" y="5.5" width="17" height="13" rx="1.5"/><path d="M4.2 6.8L12 12.5l7.8-5.7"/>'
};

/* the fourth item is the tab the entry opens on this page */
var menu={
  project:[
    ['-','Set Up'], ['info','Project Information'], ['giving','Giving Settings',0,'giving'], ['box','Item Donations'], ['volunteer','Volunteers'],
    ['-','While Live'], ['updates','Updates'], ['receipt','Transactions',1,'transactions'],
    ['-','Wrap Up'], ['impact','Impact Report']
  ],
  event:[
    ['-','Set Up'], ['info','Event Information'], ['tag','Tickets & Forms'], ['mail','System Messages'],
    ['-','Event Day'], ['people','Attendees'], ['scan','Scan Ticket'], ['card','Orders',1]
  ]
};

/* ============ Giving Settings ============ */
var SVG_INFO='<svg viewBox="2 2 16 16" aria-hidden="true"><path fill="#2254AC" fill-rule="evenodd" d="M18 10a8 8 0 1 1-16 0 8 8 0 0 1 16 0Zm-7-4a1 1 0 1 1-2 0 1 1 0 0 1 2 0ZM9 9a.75.75 0 0 0 0 1.5h.253a.25.25 0 0 1 .244.304l-.459 2.066A1.75 1.75 0 0 0 10.747 15H11a.75.75 0 0 0 0-1.5h-.253a.25.25 0 0 1-.244-.304l.459-2.066A1.75 1.75 0 0 0 9.253 9H9Z"/></svg>';
var SVG_CLOCK='<svg viewBox="0 0 16 16" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="8" cy="8" r="6.25"/><path d="M8 4.75V8l2.25 1.5"/></svg>';
var SVG_CAL='<svg class="gs-cal" viewBox="0 0 12 12" aria-hidden="true" fill="none" stroke="currentColor"><rect x=".5" y="1.5" width="11" height="10" rx="1"/><path d="M.5 4.5h11M3.5 0v3M8.5 0v3"/></svg>';
var SVG_CHEV='<svg class="gs-chev" viewBox="0 0 8 5" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M.75.75L4 4 7.25.75"/></svg>';
var SVG_X='<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M19 6.41 17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"/></svg>';

function esc(s){ return String(s).replace(/[&<>"]/g, function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]; }); }
function pad(n){ return (n<10?'0':'')+n; }
var MON=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
/* P2: "Sent 12 Nov 2026, 10:58" */
function sentAt(d){ return d.getDate()+' '+MON[d.getMonth()]+' '+d.getFullYear()+', '+pad(d.getHours())+':'+pad(d.getMinutes()); }
function num(n){ return n.toLocaleString('en-US'); }
function dmy(s){ var m=/^(\d{2})\/(\d{2})\/(\d{4})$/.exec(s); if(!m) return null; var d=new Date(+m[3], +m[2]-1, +m[1]); return d.getDate()===+m[1] && d.getMonth()===+m[2]-1 ? d : null; }

var FIELD={
  goal:{name:'goal', show:function(v){ return 'S$'+num(v); }},
  end:{name:'end date', show:function(v){ return v; }}
};

/* sample values: the Figma flow (D12) */
var START='01/04/2026', TAX=50;
var REASON='A second wave of flooding hit three more districts last week, so we need to extend the relief to cover them.';
var NOTE='Closing in September would cut off the donors who pledged for the March cycle. Keep 31/03/2027 — if the relief wraps up sooner, raise a new request and we will close it early.';
function slot(live, req, rej){ return {live:live, req:req||null, rej:rej||null}; }
var PRESETS={
  idle:function(){ return {goal:slot(1000000), end:slot('31/03/2027')}; },
  pending:function(){ return {
    goal:slot(1000000, {value:1500000, reason:REASON, at:new Date(2026,6,27,21,48)}),
    end:slot('31/03/2027', {value:'30/09/2026', reason:REASON, at:new Date(2026,6,31,10,31)})}; },
  approved:function(){ return {goal:slot(1500000), end:slot('30/09/2026')}; },
  rejected:function(){ return {goal:slot(1000000), end:slot('31/03/2027', null, {value:'30/09/2026', note:NOTE})}; }
};
var STATES=[['idle','No request'],['pending','Pending'],['approved','Approved'],['rejected','Not approved']];
var G=PRESETS.idle(), preset='idle';

function lbl(t, req){ return '<span class="gs-l">'+t+(req?' <i>*</i>':'')+'</span>'; }
function moneyRow(label, value, req){
  return '<div class="gs-mrow"><div class="gs-ccy">'+lbl('Currency')+'<span class="gs-v">S$ SGD'+SVG_CHEV+'</span></div>'+
    '<div class="gs-amt">'+lbl(label, req)+'<span class="gs-v">'+value+'</span></div></div>';
}
function dateField(label, v){ return '<div>'+lbl(label)+'<div class="gs-in is-off"><span>'+v+'</span>'+SVG_CAL+'</div></div>'; }
/* the slot under a field: blue (idle), yellow (pending), red (not approved) — PRD 5.1, 5.3, 5.5 */
function slotBox(f){
  var s=G[f], F=FIELD[f];
  if(s.req) return '<div class="gs-box gs-pend"><div class="gs-r1"><span class="gs-ic">'+SVG_CLOCK+'</span><b>Pending review</b>'+
      '<span class="gs-sent">Sent '+sentAt(s.req.at)+' — change '+(f==='end'?'end date ':'')+'to <b>'+F.show(s.req.value)+'</b></span></div>'+
    '<div class="gs-r2"><button type="button" class="gs-lk" data-act="gsView" data-f="'+f+'">View Request</button>'+
      '<button type="button" class="gs-lk gs-red" data-act="gsWithdraw" data-f="'+f+'">Withdraw</button></div></div>';
  if(s.rej) return '<div class="gs-box gs-rej"><div class="gs-r1"><span class="gs-ic"><i class="gs-dot"></i></span><b>Not approved: new '+F.name+' '+F.show(s.rej.value)+'</b>'+
      '<button type="button" class="gs-lk gs-dk" data-act="gsDismiss" data-f="'+f+'">Dismiss</button></div>'+
    '<p class="gs-why">Reason from Agathos: “'+esc(s.rej.note)+'”</p></div>';
  return '<div class="gs-box"><span class="gs-ic">'+SVG_INFO+'</span><span class="gs-t">This project is live, so changes here need to be reviewed by Agathos.</span>'+
    '<button type="button" class="gs-lk" data-act="gsAsk" data-f="'+f+'">Request a change</button></div>';
}
function giving(){
  return '<div class="gs-head"><h2 class="gs-h">Giving Settings</h2><button type="button" class="gs-save" disabled>Save</button></div>'+
    moneyRow('Fundraising Goal', num(G.goal.live))+slotBox('goal')+
    '<div class="gs-drow">'+dateField('Fundraising Start Date', START)+dateField('Fundraising End Date', G.end.live)+'</div>'+slotBox('end')+
    '<hr class="gs-hr"><h2 class="gs-h gs-h2">Tax-Deductible Donations</h2>'+
    /* T1, T2; T3: the line sits under the heading, before the fields */
    '<div class="gs-box gs-tax"><span class="gs-ic">'+SVG_INFO+'</span><span class="gs-t">Set the smallest donation that qualifies for a tax deduction, based on your organisation\'s internal policy.</span></div>'+
    moneyRow('Minimum Tax-deductible Amount', String(TAX), true);
}

/* ---------- dialogs ---------- */
var ov=document.createElement('div');
ov.className='gs-ov'; ov.id='gs-ov'; ov.hidden=true;
/* inside .fr-page, so the dialogs read the page's colour tokens */
document.querySelector('.fr-page').appendChild(ov);
var M=null;

function dlg(title, inner, cls){
  return '<div class="gs-dlg'+(cls?' '+cls:'')+'" role="dialog" aria-modal="true" aria-labelledby="gs-dt">'+
    '<div class="gs-dh"><h2 id="gs-dt">'+title+'</h2><button type="button" class="gs-x" data-act="gsClose" aria-label="Close">'+SVG_X+'</button></div>'+inner+'</div>';
}
function reasonBox(ph){
  return '<label class="gs-ml gs-lt gs-rl" for="gs-why">Reason for Change <i>*</i></label>'+
    '<textarea id="gs-why" class="gs-ta" maxlength="500" placeholder="'+ph+'"></textarea><div class="gs-cnt"><span id="gs-n">0</span> / 500</div>'+
    '<div class="gs-df"><button type="button" class="gs-btn gs-ghost" data-act="gsClose">Cancel</button>'+
      '<button type="button" class="gs-btn" id="gs-send" data-act="gsSubmit" disabled>Submit for Review</button></div>';
}
/* M1–M3, M5–M9 (PRD 5.2) */
function askGoal(){
  var s=G.goal;
  return dlg('Change Fundraising Goal',
    '<p class="gs-intro">This project has received donations, so changes to the goal need Agathos\'s approval.<br>Tell us the new amount and why, and we\'ll review it.</p>'+
    '<div class="gs-mf"><span class="gs-ml">Current Fundraising Goal</span><div class="gs-ro">'+FIELD.goal.show(s.live)+'</div></div>'+
    '<div class="gs-mrow gs-m2"><div class="gs-ccy"><span class="gs-ml">Currency</span><span class="gs-v">S$ SGD'+SVG_CHEV+'</span></div>'+
      '<div class="gs-amt"><label class="gs-ml" for="gs-new">New Fundraising Goal <i>*</i></label><input id="gs-new" class="gs-vin" inputmode="numeric" autocomplete="off" value="'+num(s.live)+'"></div></div>'+
    reasonBox('e.g. Material costs rose, so we need to raise more'));
}
function askEnd(){
  var s=G.end;
  return dlg('Change End Date',
    '<p class="gs-intro">The start date can\'t change once donations have come in.<br>You can request a new end date, and we\'ll review it.</p>'+
    '<div class="gs-mf"><span class="gs-ml">Current Fundraising Period</span><div class="gs-ro">'+START+' - '+s.live+'</div></div>'+
    '<div class="gs-mdrow"><div><span class="gs-ml gs-lt">Fundraising Start Date</span><div class="gs-in is-off"><span>'+START+'</span>'+SVG_CAL+'</div></div>'+
      '<div><label class="gs-ml gs-lt" for="gs-new">New Fundraising End Date <i>*</i></label><div class="gs-in"><input id="gs-new" autocomplete="off" maxlength="10" placeholder="DD/MM/YYYY" value="'+s.live+'">'+SVG_CAL+'</div></div></div>'+
    reasonBox('e.g. We need more time to reach our goal'));
}
/* View Request (Figma layout; the reason label follows M6, D10) */
function view(f){
  var s=G[f], F=FIELD[f];
  return dlg('Change Request',
    '<p class="gs-intro">Agathos is reviewing this. You\'ll be notified once there\'s a decision.</p>'+
    '<div class="gs-mdrow gs-vrow"><div><span class="gs-ml">'+(f==='goal'?'Current Fundraising Goal':'Current End Date')+'</span><div class="gs-ro">'+F.show(s.live)+'</div></div>'+
      '<div><span class="gs-ml">Requested</span><div class="gs-ro">'+F.show(s.req.value)+'</div></div></div>'+
    '<span class="gs-ml gs-lt gs-rl">Reason for Change <i>*</i></span><div class="gs-ro gs-rtxt"><p>'+esc(s.req.reason)+'</p><span class="gs-rn">'+s.req.reason.length+'/500</span></div>'+
    '<div class="gs-df gs-split"><button type="button" class="gs-tbtn" data-act="gsWithdraw" data-f="'+f+'">Withdraw Request</button>'+
      '<button type="button" class="gs-btn" data-act="gsClose">Close</button></div>');
}
/* W1; W3: the body text one shade darker than the intro grey (AA) */
function withdraw(f){
  var s=G[f], F=FIELD[f];
  return dlg('Withdraw Request',
    '<p class="gs-intro gs-body">Your request to change the '+F.name+' to '+F.show(s.req.value)+' will be cancelled. The '+F.name+' stays at '+F.show(s.live)+', and you can send a new request later.</p>'+
    '<div class="gs-df gs-wd"><button type="button" class="gs-btn gs-ghost" data-act="gsClose">Keep Request</button>'+
      '<button type="button" class="gs-btn gs-danger" data-act="gsWithdrawGo" data-f="'+f+'">Withdraw</button></div>');
}

function openDlg(html, f){
  var back=M ? M.back : document.activeElement;
  M={f:f, back:back};
  ov.innerHTML=html; ov.hidden=false;
  document.documentElement.classList.add('gs-lock');
  var first=ov.querySelector('#gs-new') || ov.querySelector('.gs-df .gs-btn') || ov.querySelector('.gs-x');
  if(first) first.focus();
}
function closeDlg(focusSel){
  var back=M && M.back; M=null;
  ov.hidden=true; ov.innerHTML='';
  document.documentElement.classList.remove('gs-lock');
  var t=focusSel && document.querySelector(focusSel);
  if(t) t.focus(); else if(back && document.contains(back)) back.focus();
}
function redraw(f){
  preset=null; closeDlg(); V.render();
  var t=document.querySelector('.mp-giving [data-f="'+f+'"]'); if(t) t.focus();
}
function parsed(){
  var f=M.f, v=document.getElementById('gs-new').value.trim();
  if(f==='goal'){ var n=v.replace(/,/g,''); return /^\d+$/.test(n) && +n>0 && +n!==G.goal.live ? +n : null; }
  var d=dmy(v); return d && d>dmy(START) && v!==G.end.live ? v : null;
}
function check(){
  var why=document.getElementById('gs-why'), send=document.getElementById('gs-send');
  if(!why || !send) return;
  document.getElementById('gs-n').textContent=why.value.length;
  send.disabled=!(why.value.trim() && parsed()!==null);
}
document.addEventListener('input', function(ev){ if(ev.target.closest && ev.target.closest('#gs-ov')) check(); });
ov.addEventListener('click', function(ev){ if(ev.target===ov) closeDlg(); });
document.addEventListener('keydown', function(ev){
  if(ov.hidden) return;
  if(ev.key==='Escape'){ ev.stopPropagation(); closeDlg(); return; }
  if(ev.key==='Tab'){
    var all=[].slice.call(ov.querySelectorAll('button:not([disabled]),input:not([disabled]),textarea,a[href]'));
    if(!all.length) return;
    var i=all.indexOf(document.activeElement);
    if(ev.shiftKey && i<=0){ all[all.length-1].focus(); ev.preventDefault(); }
    else if(!ev.shiftKey && i===all.length-1){ all[0].focus(); ev.preventDefault(); }
  }
}, true);

/* ============ Checklist (review bar, not part of the design) ============ */
/* for the team: what each suggestion changes, as Before → After, and where it stands.
   A row is [group] or [id, before, after, status, note]. Kept in step with the checklist in docs/task230-plan.md */
var CHECK=[
  ['Change request modals'],
  ['M1','Title: "Request a Change"','"Change Fundraising Goal" / "Change End Date"','✅',''],
  ['M2','"This project has received donations, so the goal is locked. Send your change to Agathos and we\'ll review it."','"This project has received donations, so changes to the goal need Agathos\'s approval. Tell us the new amount and why, and we\'ll review it."','✅',''],
  ['M3','"This project has received donations, so the fundraising dates are locked. Send your change to Agathos and we\'ll review it."','"The start date can\'t change once donations have come in. You can request a new end date, and we\'ll review it."','✅',''],
  ['M4','No reply time','"We usually respond within 2 working days"','❓','Waiting on the real reply time'],
  ['M5','"Current Dates"','"Current Fundraising Period"','✅',''],
  ['M6','"Why does this need to change?"','"Reason for Change"','✅',''],
  ['M7','Placeholder: "A short explanation helps us to review this faster"','Goal: "e.g. Material costs rose, so we need to raise more". End date: "e.g. We need more time to reach our goal"','✅',''],
  ['M8','"Send Request"','"Submit for Review"','✅',''],
  ['M9','Only the ✕ closes the modal','"Cancel" button beside "Submit for Review"','✅',''],
  ['Pending box (yellow)'],
  ['P1','"Change requested"','"Pending review"','✅',''],
  ['P2','"Sent on 21:48, 27/07/2026"','"Sent 27 Jul 2026, 21:48"','✅',''],
  ['Withdraw modal'],
  ['W1','"Agathos will stop reviewing it. This setting stays as it is, and you can send a new request whenever you need to."','"Your request to change the goal to S$1,500,000 will be cancelled. The goal stays at S$1,000,000, and you can send a new request later."','✅',''],
  ['W2','Title: "Withdraw This Request?"','"Withdraw Request"','✅',''],
  ['W3','Body text light grey (contrast 3.32:1)','Darker grey (6.05:1, passes WCAG AA)','✅',''],
  ['Not approved box (red)'],
  ['R1','"Change not approved"','"Not approved: new end date 30/09/2026" (for the goal: "Not approved: new goal S$…")','✅',''],
  ['R2','"Reason:"','"Reason from Agathos:"','✅',''],
  ['Tax-Deductible Donations'],
  ['T1','"Tax deductibility"','"Tax-Deductible Donations"','✅',''],
  ['T2','"Set the minimum donation amount required for donors to qualify for a tax deduction. This amount is based on your organisation\'s receipting policy. Leave it at 0 if every donation qualifies."','"Set the smallest donation that qualifies for a tax deduction, based on your organisation\'s internal policy."','✅',''],
  ['T3','Description below the amount','Description under the heading, before the amount','✅',''],
  ['Manage Project menu'],
  ['S1','One list','Groups: Set Up · While Live · Wrap Up','✅','Set Up: Project Information, Giving Settings, Item Donations, Volunteers. While Live: Updates, Transactions. Wrap Up: Impact Report'],
  ['S2','"Human Resource"','"Volunteers"','✅',''],
  ['S3','"Items"','"Item Donations"','✅',''],
  ['S4','"Transaction"','"Transactions"','—','Already "Transactions"'],
  ['S5','Old icons','New icons for Volunteers, Item Donations, Transactions','✅','To be swapped for the production icons, if any'],
  ['S6','Open item: light blue background, blue bar','Highlighted background and accent colour','—','Already in place'],
  ['S7','"Back to Project page"','"Back to Project Page"','✅',''],
  ['S8','Blue outlined Back button','Grey outlined Back button','✖','Kept as is. Only shown in the picture; the written suggestion does not ask for it.'],
  ['S9','Arrow at the end of each item','No arrow','✅',''],
  ['Manage Event menu'],
  ['E1','One list','Groups: Set Up · Event Day','✅','Set Up: Event Information, Tickets & Forms, System Messages. Event Day: Attendees, Scan Ticket, Orders'],
  ['E2','"Attendees Information"','"Attendees"','✅',''],
  ['E3','"Back to Event"','"Back to Event Page"','✅',''],
  ['E4','"System Messages" after Attendees Information','"System Messages" in Set Up, after Tickets & Forms','✅',''],
  ['E5','"Orders"','Kept, last in Event Day','✅','Not in the suggested menu'],
  ['E6','"Scan Ticket"','Kept','✅','The suggestion calls it "Check-In"']
];
function checklist(){
  var rows=CHECK.filter(function(r){ return r.length>1; });
  var cnt=function(fn){ return rows.filter(fn).length; };
  var sum=[
    ['Done', cnt(function(r){ return r[3].indexOf('✅')===0; })],
    ['Waiting on a decision', cnt(function(r){ return /❓/.test(r[3]) || /Open question/.test(r[4]); })],
    ['Kept as is', cnt(function(r){ return r[3]==='✖'; })],
    ['Already in place', cnt(function(r){ return r[3]==='—'; })]
  ];
  return '<div class="gs-dlg t230-dlg" role="dialog" aria-modal="true" aria-labelledby="gs-dt">'+
    '<div class="gs-dh"><h2 id="gs-dt">Task #230 checklist</h2><button type="button" class="gs-x" data-act="gsClose" aria-label="Close">'+SVG_X+'</button></div>'+
    '<p class="t230-key">✅ Done · ❓ Waiting on a decision · ✖ Kept as is: only shown in the picture, the written suggestion does not ask for it · — Already in place</p>'+
    '<div class="t230-tw"><table class="t230-t"><thead><tr><th>#</th><th>Before</th><th>After</th><th>Status</th><th>Note</th></tr></thead><tbody>'+
    CHECK.map(function(r){
      if(r.length===1) return '<tr class="grp"><td colspan="5">'+esc(r[0])+'</td></tr>';
      return '<tr><td>'+r[0]+'</td><td>'+esc(r[1])+'</td><td>'+esc(r[2])+'</td><td class="c">'+r[3]+'</td><td>'+esc(r[4])+'</td></tr>';
    }).join('')+
    '</tbody></table></div>'+
    '<p class="t230-sum">'+sum.map(function(x){ return x[0]+': <b>'+x[1]+'</b>'; }).join(' · ')+'. An item can count in more than one line.</p></div>';
}

/* ============ review bar ============ */
var TABS=[['Manage Project','#/manage/erbil/transactions','p'],['Giving Settings','#/manage/erbil/giving','g'],['Manage Event','#/manage/concert/orders','e']];
function review(v, isEvent, tab){
  var here=v!=='manage' ? '' : isEvent ? 'e' : tab==='giving' ? 'g' : 'p';
  return '<span class="t">Task #230</span>'+
    '<nav class="fr-rtabs" aria-label="Screens">'+TABS.map(function(x){
      return '<a href="'+x[1]+'"'+(x[2]===here?' class="on"':'')+'>'+x[0]+'</a>';
    }).join('')+'</nav>'+
    (here==='g' ? '<div class="fr-rtabs fr-rcase" role="group" aria-label="Request state"><span class="lbl">State</span>'+STATES.map(function(s){
      var on=preset===s[0];
      return '<button type="button" data-act="gsPreset" data-v="'+s[0]+'" aria-pressed="'+on+'"'+(on?' class="on"':'')+'>'+s[1]+'</button>';
    }).join('')+'</div>' : '')+
    '<button type="button" class="t230-cl" data-act="t230List" aria-haspopup="dialog">Checklist</button>';
}

var V=window.MP_VARIANT={
  menu:menu,
  icons:icons,
  back:{project:'Back to Project Page', event:'Back to Event Page'},
  review:review,
  tabs:function(p){ return p.kind==='event' ? [] : [['giving','Giving Settings']]; },
  pages:{giving:giving},
  act:{
    go:function(t){ location.hash=t.getAttribute('data-go'); },
    gsAsk:function(t){ var f=t.getAttribute('data-f'); openDlg(f==='goal' ? askGoal() : askEnd(), f); },
    gsView:function(t){ var f=t.getAttribute('data-f'); openDlg(view(f), f); },
    gsWithdraw:function(t){ var f=t.getAttribute('data-f'); openDlg(withdraw(f), f); },
    gsWithdrawGo:function(t){ var f=t.getAttribute('data-f'); G[f].req=null; redraw(f); },
    gsDismiss:function(t){ var f=t.getAttribute('data-f'); G[f].rej=null; redraw(f); },
    gsSubmit:function(){
      var f=M.f, v=parsed(), why=document.getElementById('gs-why').value.trim();
      if(v===null || !why) return;
      G[f].req={value:v, reason:why, at:new Date()}; G[f].rej=null;
      redraw(f);
    },
    gsClose:function(){ closeDlg(); },
    gsPreset:function(t){ var k=t.getAttribute('data-v'); G=PRESETS[k](); preset=k; closeDlg(); V.render(); },
    t230List:function(){ openDlg(checklist(), null); }
  }
};
/* for /task245-settings, which adds milestones to this page: the pieces it draws with, and set() to show its own
   project's values. /task230 never calls these. */
V.gs={esc:esc, num:num, moneyRow:moneyRow, dateField:dateField, slotBox:slotBox, dlg:dlg, open:openDlg, close:closeDlg, askGoal:askGoal, info:SVG_INFO, x:SVG_X,
  get:function(){ return G; }, set:function(g, start){ G=g; preset=null; if(start) START=start; }};
})();
