/* ============================================================================
   Agathos — love gift tiers in the Donate flow (/task237, GitLab #237).
     #/              review: the project page from /task219; "Give" opens the new Donate panel
     #/donate        the same, with the panel open
     #/phone         review: two phone frames (the page, and the panel with S$100 entered)
     #/m, #/m/donate the pages inside those frames
     ?tiers=10       the 10/15/20 tiers (default 5/10/15, as on the HCSA project in the screenshots)
     ?user=in        signed in (default: a guest, not logged in)
     ?tax=off        a project without tax deduction (default: tax-deductible)
   Words come from production: the Donate modal and its (i) pop-up, and for a guest and tax
   deduction: Donate, Claim Tax Deduction, Donate As Guest, Tax Deduction Details (plan, Part 2).
   The line under each tier is a draft for the team (plan D2).
   ============================================================================ */
(function(){
'use strict';

function h(s){ return String(s==null?'':s).replace(/[&<>"']/g, function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]; }); }

var TIERS={'5':[5,10,15], '10':[10,15,20]};
var WHY=['Keeps Agathos free of platform fees for every cause.',
         'Helps our team check and support each project on Agathos.',
         'Helps us bring more partners and causes onto Agathos.'];
/* stand-in for the paragraph on what Agathos stands for (Josias, 18/12: "Copy pending"): the homepage's line from the team */
var ABOUT='Agathos doesn\u2019t charge platform fees. We depend on love gifts from donors like you so that we can continue supporting our partners.';
var PROJECT={name:'Sayang Kalimantan 2026', by:'wallytham', art:'assets/img/task237/slide-kalimantan.png', avatar:'assets/img/task219/avatar-wally.png'};
var GG={title:'Our Giving Guarantee', text:'Give with confidence. Every donation is protected for 12 months.'};

var IC={
  home:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3.5 10.5L12 3.5l8.5 7"/><path d="M5.5 9v11h4.5v-6h4v6h4.5V9"/></svg>',
  crumb:'<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 5l5 5-5 5"/></svg>',
  clock:'<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true"><circle cx="10" cy="10" r="7.5"/><path d="M10 6v4.2l2.6 1.6"/></svg>',
  person:'<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true"><circle cx="10" cy="6.5" r="3.5"/><path d="M3.5 17.5c.6-3.6 3.2-5.5 6.5-5.5s5.9 1.9 6.5 5.5"/></svg>',
  bookmark:'<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" aria-hidden="true"><path d="M5.5 3h9v14l-4.5-3.2L5.5 17z"/></svg>',
  share:'<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><circle cx="14.5" cy="4.5" r="2.5"/><circle cx="5.5" cy="10" r="2.5"/><circle cx="14.5" cy="15.5" r="2.5"/><path d="M7.7 8.8l4.6-2.9M7.7 11.2l4.6 2.9"/></svg>',
  down:'<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 7.5l5 5 5-5"/></svg>',
  right:'<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7.5 5l5 5-5 5"/></svg>',
  guest:'<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="24" fill="#E4E4E7"/><circle cx="24" cy="24" r="22.5" fill="none" stroke="#F4F4F5" stroke-width="3"/><circle cx="24" cy="19" r="7" fill="#A1A1AA"/><path d="M11 37c2.2-6 7-9 13-9s10.8 3 13 9a20 20 0 0 1-26 0z" fill="#A1A1AA"/></svg>',
  close:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>',
  card:'<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2.5" y="5" width="19" height="14" rx="2.5" fill="#1F1F1F"/><rect x="2.5" y="8.4" width="19" height="2.6" fill="#fff"/><rect x="5" y="14" width="5" height="2" rx="1" fill="#fff"/></svg>',
  /* QR: three rounded finder corners with a dot each, and data dots in the fourth, drawn like the card icon */
  qr:'<svg viewBox="0 0 24 24" aria-hidden="true"><g fill="none" stroke="#1F1F1F" stroke-width="1.8"><rect x="3.4" y="3.4" width="6.7" height="6.7" rx="1.8"/><rect x="13.9" y="3.4" width="6.7" height="6.7" rx="1.8"/><rect x="3.4" y="13.9" width="6.7" height="6.7" rx="1.8"/></g>'+
    '<g fill="#1F1F1F"><rect x="5.6" y="5.6" width="2.3" height="2.3" rx=".6"/><rect x="16.1" y="5.6" width="2.3" height="2.3" rx=".6"/><rect x="5.6" y="16.1" width="2.3" height="2.3" rx=".6"/>'+
    '<rect x="13" y="13" width="2.5" height="2.5" rx=".7"/><rect x="19" y="13" width="2.5" height="2.5" rx=".7"/><rect x="16" y="16" width="2.5" height="2.5" rx=".7"/><rect x="13" y="19" width="2.5" height="2.5" rx=".7"/><rect x="19" y="19" width="2.5" height="2.5" rx=".7"/></g></svg>',
  back:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>',
  info:'<svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="10" r="9" fill="#2556B2"/><rect x="9" y="8.6" width="2" height="6" rx="1" fill="#fff"/><circle cx="10" cy="6" r="1.2" fill="#fff"/></svg>',
  cal:'<svg viewBox="0 0 20 20" fill="none" stroke="#1F1F1F" stroke-width="1.5" stroke-linecap="round" aria-hidden="true"><rect x="3" y="4" width="14" height="13" rx="2"/><path d="M3 8h14M7 2.5v3M13 2.5v3"/></svg>',
  ok:'<svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="7.5" fill="#18794E"/><path d="M4.8 8.2l2.1 2.1 4.3-4.4" fill="none" stroke="#fff" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  tick:'<svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="10" r="9" fill="#F2B21B"/><path d="M6 10.2l2.7 2.7L14 7.5" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>'
};
function shieldFlat(){
  return '<svg viewBox="0 0 32 34" fill="none" aria-hidden="true"><path d="M16 2l12 4.5v9c0 8.6-5.4 14-12 17.1C9.4 29.5 4 24.1 4 15.5v-9z" fill="#FFC838"/><path d="M16 2l12 4.5v9c0 8.6-5.4 14-12 17.1z" fill="#F2B21B"/><path d="M10.5 16.5l3.8 3.8 7.4-7.8" stroke="#12275E" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
}

/* ---------- the Giving Guarantee info window, copied from /task219 (copy, illustrations, markup);
   its styles come from task219.css. The project page badge opens it. ---------- */
var COPY={
  title:'Our Giving Guarantee',
  intro:'Your generosity matters. Whilst every effort is made to ensure integrity, if fraud is proven, we will return your donation, no questions asked.',
  short:'If fraud is proven, we will return your donation, no questions asked.',
  months:['Protected for 12 months','If a donation is found to be misused, you can request a refund within 12 months of the date you made the donation.'],
  where:['Wherever You Give','The donation is covered by our guarantee regardless of where the donation is made around the world and where your donation is directed.'],
  mail:'support@agathos.be'
};
var uid=0;
function gold(id){ return '<linearGradient id="'+id+'a" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFE59A"/><stop offset="1" stop-color="#FFC838"/></linearGradient><linearGradient id="'+id+'b" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#E9A90F"/><stop offset="1" stop-color="#C48A04"/></linearGradient>'; }
function shield(){
  var id='gs'+(++uid), body='M70 14l46 17v35c0 33-21 54-46 66-25-12-46-33-46-66V31z';
  return '<svg class="gg-shield" viewBox="0 0 140 150" fill="none" aria-hidden="true"><defs>'+gold(id)+'</defs>'+
    '<path d="'+body+'" fill="url(#'+id+'b)" transform="translate(0 8)"/>'+
    '<path d="'+body+'" fill="url(#'+id+'a)"/>'+
    '<path d="M70 27l34 12.5v26.5c0 25-15.5 41-34 50.5-18.5-9.5-34-25.5-34-50.5V39.5z" stroke="#fff" stroke-opacity=".55" stroke-width="2.5"/>'+
    '<path d="M51 70l13 13 26-28" stroke="#12275E" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>'+
    '<ellipse cx="48" cy="40" rx="9" ry="5" fill="#fff" opacity=".55" transform="rotate(-30 48 40)"/>'+
    '<path d="M124 18l2.5 6.5 6.5 2.5-6.5 2.5-2.5 6.5-2.5-6.5-6.5-2.5 6.5-2.5z" fill="#37B9FF"/><path d="M14 96l2 5 5 2-5 2-2 5-2-5-5-2 5-2z" fill="#FFC838"/><circle cx="20" cy="30" r="3" fill="#FFC838" opacity=".8"/>'+
  '</svg>';
}
function icCalendar(){
  var id='gc'+(++uid);
  return '<svg class="gg-shield" viewBox="0 0 90 90" fill="none" aria-hidden="true"><defs><linearGradient id="'+id+'" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFFFFF"/><stop offset="1" stop-color="#F3F6FB"/></linearGradient></defs>'+
    '<rect x="18" y="22" width="62" height="60" rx="12" fill="#BFD1F0"/>'+
    '<rect x="12" y="16" width="62" height="60" rx="12" fill="url(#'+id+')" stroke="#E6ECF7"/>'+
    '<path d="M12 28a12 12 0 0 1 12-12h38a12 12 0 0 1 12 12v6H12z" fill="#12275E"/>'+
    '<rect x="25" y="9" width="7" height="16" rx="3.5" fill="#37B9FF"/><rect x="54" y="9" width="7" height="16" rx="3.5" fill="#37B9FF"/>'+
    '<text x="43" y="66" text-anchor="middle" font-family="Be Vietnam Pro, system-ui, sans-serif" font-weight="900" font-size="26" fill="#12275E">12</text>'+
    '<path d="M82 40l2 5 5 2-5 2-2 5-2-5-5-2 5-2z" fill="#FFC838"/></svg>';
}
function icGlobe(){
  var id='gl'+(++uid);
  return '<svg class="gg-shield" viewBox="0 0 90 90" fill="none" aria-hidden="true"><defs><linearGradient id="'+id+'" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#7FD3FF"/><stop offset="1" stop-color="#37B9FF"/></linearGradient></defs>'+
    '<circle cx="42" cy="50" r="31" fill="#1FA9F5"/><circle cx="42" cy="45" r="31" fill="url(#'+id+')"/>'+
    '<g stroke="#fff" stroke-width="2.5" opacity=".85"><ellipse cx="42" cy="45" rx="13" ry="31"/><path d="M11 45h62M16 30h52M16 60h52"/></g>'+
    '<ellipse cx="27" cy="25" rx="7" ry="4" fill="#fff" opacity=".5" transform="rotate(-30 27 25)"/>'+
    '<path d="M70 12c-6 0-10.5 4.5-10.5 10.2C59.5 29.5 70 38 70 38s10.5-8.5 10.5-15.8C80.5 16.5 76 12 70 12z" fill="#E9A90F" transform="translate(0 3)"/>'+
    '<path d="M70 12c-6 0-10.5 4.5-10.5 10.2C59.5 29.5 70 38 70 38s10.5-8.5 10.5-15.8C80.5 16.5 76 12 70 12z" fill="#FFC838"/>'+
    '<circle cx="70" cy="22" r="4" fill="#12275E"/></svg>';
}
var CLOSE='<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M5 5l10 10M15 5L5 15"/></svg>';
var MAIL='<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2.5" y="4.5" width="15" height="11" rx="2"/><path d="M3 5.5l7 5.5 7-5.5"/></svg>';

/* ---------- info window: the version 2 home page banner, opened from the project page badge ---------- */
function infoWindow(open){
  return '<div class="gg-win'+(open?'':' is-inline')+'"'+(open?' role="dialog" aria-modal="true" aria-labelledby="gg-win-t"':'')+'>'+
    (open?'<button class="gg-win-x" type="button" data-act="winClose" aria-label="Close">'+CLOSE+'</button>':'<span class="gg-win-x" aria-hidden="true">'+CLOSE+'</span>')+
    '<div class="gg-win-main">'+
      '<div class="top"><div class="fig gg-float">'+shield()+'</div><h2'+(open?' id="gg-win-t"':'')+'>'+COPY.title+'</h2></div>'+
      '<p>'+COPY.intro+'</p>'+
      '<div class="big"><b>100%</b><span>of your donation is refunded if a project is found to be fraudulent.</span></div>'+
    '</div>'+
    '<div class="gg-win-side">'+
      '<div class="gg-point"><div class="ic">'+icCalendar()+'</div><div><h3>'+COPY.months[0]+'</h3><p>'+COPY.months[1]+'</p></div></div>'+
      '<div class="gg-point"><div class="ic">'+icGlobe()+'</div><div><h3>'+COPY.where[0]+'</h3><p>'+COPY.where[1]+'</p></div></div>'+
    '</div>'+
    '<div class="gg-win-foot">'+MAIL+'<span>Have a question or need a refund? Contact us at <a href="mailto:'+COPY.mail+'">'+COPY.mail+'</a>.</span></div>'+
  '</div>';
}

/* ---------- state ---------- */
var S={tiers:'5', view:'desktop', child:false, open:false, booted:false, amt:'', tier:0, other:'', pay:'', sheet:false, lg:false, lgSnap:null, otherAuto:false,
  guest:true, tax:true, sig:'', step:'form', email:'', name:'', nric:'', consent:false, news:false};

/* ---------- money: whole cents, so the parts always add up ---------- */
function num(s){ var x=parseFloat(s); return isFinite(x) && x>0 ? x : 0; }
function amtCents(){ return Math.round(num(S.amt)*100); }
function pctOf(i){ return TIERS[S.tiers][i]; }
/* a tier's gift is rounded off to whole dollars, as production does today (Josias, 18/12): S$111 at 15% is S$17, not S$16.65 */
function tierCents(i){ return Math.round(num(S.amt)*pctOf(i)/100)*100; }
function lgCents(){
  if(S.tier==='other') return Math.round(num(S.other)*100);
  return tierCents(S.tier);
}
/* Other Amount opens filled with the default tier's gift (5% or 10%), as a plain number the donor can backspace */
function otherDefault(){ var c=tierCents(0); return c ? String(c/100) : ''; }
function totalCents(){ return amtCents()+lgCents(); }
/* S$105, S$1.85, S$1,250: whole dollars without decimals, as production writes them */
function money(c){
  var x=c/100;
  return 'S$'+(c%100===0 ? x.toLocaleString('en-SG') : x.toLocaleString('en-SG',{minimumFractionDigits:2, maximumFractionDigits:2}));
}
function ready(){ return amtCents()>0 && !!S.pay; }
function emailOk(v){ return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(v).trim()); }
/* when the button of the step can be pressed (plan D11) */
function canGo(){
  if(S.step==='email') return emailOk(S.email);
  if(S.step==='details') return !!S.name.trim() && !!S.nric.trim() && (!S.guest || emailOk(S.email)) && S.consent;
  if(S.step==='claim') return true;
  return ready();
}
/* typing: digits and one point, two decimals at most */
function clean(v){
  v=String(v).replace(/[^\d.]/g,'');
  var i=v.indexOf('.');
  if(i>=0) v=v.slice(0,i+1)+v.slice(i+1).replace(/\./g,'').slice(0,2);
  return v.replace(/^0+(?=\d)/,'');
}

/* ---------- project page: the one in /task219, copied as it is (its script keeps it private).
   Give opens the Donate panel; the badge opens the info window, as in /task219. ---------- */
function ggMini(){
  return '<a class="pp-ggm" href="#" data-act="winOpen" aria-haspopup="dialog"><span class="ic">'+shieldFlat()+'</span>'+
    '<div><b>'+GG.title+'</b><p>'+GG.text+'</p><span class="more">Learn more'+IC.right+'</span></div></a>';
}
function project(){
  var donations=[['S$100','29/10/2026'],['S$215','28/10/2026'],['S$200','28/10/2026']];
  return '<div class="pp"><div class="pp-inner">'+
    '<nav class="pp-crumb" aria-label="Breadcrumb"><a href="home.html" aria-label="Home">'+IC.home+'</a>'+IC.crumb+'<a href="home.html#causes">Support a Cause</a>'+IC.crumb+'<span>Sayang Kalimantan 2026</span></nav>'+
    '<div class="pp-cols"><div class="pp-left">'+
      '<div class="pp-media"><img src="assets/img/task237/slide-kalimantan.png" alt="Help Kalimantan Breathe and Fight the Fires"></div>'+
      '<div class="pp-head"><h1>Sayang Kalimantan 2026</h1>'+
        '<div class="pp-by">by <img src="assets/img/task219/avatar-wally.png" alt=""><span>wallytham</span></div>'+
        '<div class="pp-acts"><a href="#">'+IC.bookmark+'Bookmark</a><a href="#">'+IC.share+'Share</a></div>'+
        '<div class="pp-chips"><span class="pp-chip hum"><img src="assets/img/task219/icon-humanitarian.png" alt="">Humanitarian</span><span class="pp-chip trust"><img src="assets/img/task219/icon-trustmark.png" alt="">agathos Trustmark</span></div></div>'+
      '<div class="pp-tabs"><span class="on">Project</span><span>Updates</span><span>Contributions</span></div>'+
      '<div class="pp-sec intro"><div class="lbl">Introduction</div>'+
        '<h3>We’re suffering from the haze in Singapore, but there are those in greater danger.</h3>'+
        '<p>The conditions in Kalimantan are deadly.</p>'+
        '<p><b>PM 2.5</b> levels have been over <b>1000</b> regularly for weeks due to the fires.</p>'+
        '<p><b>RISKS</b>: Children and the elderly are most vulnerable to toxic exposure that can lead to strokes, trigger respiratory issues and increase risks of cancer and heart disease.</p>'+
        '<h3>Let’s be a good neighbour and help them.</h3>'+
        '<p><b>Please adopt a Place of Safety for $700. We aim to build 40 more haze shelters to protect the vulnerable.</b></p></div>'+
      '<div class="pp-sec bg"><div class="lbl">Background &amp; Context</div>'+
        '<p>Wally &amp; his team at Big Red Button have been pioneering the work of Haze Shelters in Indonesia since 2015. With our partner, Ranu Welum Foundation, we have 23 shelters in operation. In total we are taking care of up to 600 individuals at any given time.</p></div>'+
    '</div><div class="pp-right">'+
      '<div class="pp-give">'+
        '<div class="days">'+IC.clock+'<span><b>33 days</b> to go</span>'+(S.tax ? '<span class="t37-tax">'+IC.tick+'Tax-deductible</span>' : '')+'</div>'+
        '<div class="row"><div class="raised"><b>S$73,612</b><span>Raised</span></div><div class="donors">'+IC.person+'<b>243</b></div></div>'+
        '<div class="pct">92.02% of S$80,000</div><div class="track"><i style="width:92.02%"></i></div>'+
        '<a class="give" href="#/donate" data-act="give">Give</a>'+
        '<div class="brk"><span>Breakdown of total raised</span>'+IC.down+'</div>'+
      '</div>'+ggMini()+
      '<div class="pp-card pp-recent"><h3>Recent Donations</h3>'+donations.map(function(d){
        return '<div class="don"><span class="av">'+IC.guest+'</span><div><b>guest</b><span class="amt">'+d[0]+'</span></div><span class="dt">'+d[1]+'</span></div>';
      }).join('')+'<a class="more" href="#">Show More</a></div>'+
      '<div class="pp-card pp-who"><h3>Who We Are</h3><div class="pro"><img src="assets/img/task219/avatar-wally.png" alt=""><div><b>Wally Tham</b><span>@wallytham</span></div></div>'+
        '<p>Wally Tham is an intervention designer, filmmaker and organisational development practitioner whose work focuses on communities, humanitarian issues and social change.</p></div>'+
    '</div></div>'+
  '</div></div>';
}

/* ---------- the Donate panel ----------
   Desktop: two columns. Left, what the donor gives to and the totals with Continue; right, the amount,
   the love gift and the payment method. Phone: one column, the total and Continue stay at the bottom. */
function tierCard(i){
  var on=S.tier===i;
  return '<button type="button" class="dn-tier'+(on?' on':'')+'" role="radio" aria-checked="'+on+'" data-act="tier" data-i="'+i+'">'+
    '<span class="dot" aria-hidden="true"></span>'+
    '<span class="tt"><span class="big" data-big="'+i+'"></span><span class="pct" data-pct="'+i+'"></span></span>'+
    '<span class="why">'+WHY[i]+'</span></button>';
}
/* payment method. Desktop: a short list, one line each, so another method only adds a line (option A).
   Phone: one line that opens "Select Payment Method" from the bottom, with production's words (option B). */
var PAY=[
  {v:'card', name:'Credit card', ic:'card', note:'', logos:[['mastercard','Mastercard'],['visa','Visa'],['amex','American Express'],['unionpay','UnionPay'],['jcb','JCB']]},
  {v:'paynow', name:'PayNow', ic:'qr', note:'For Singapore Only', logos:[['paynow','PayNow']]}
];
function payRow(m){
  var on=S.pay===m.v;
  return '<button type="button" class="dn-pm'+(on?' on':'')+'" role="radio" aria-checked="'+on+'" data-act="pay" data-v="'+m.v+'">'+
    '<span class="dot" aria-hidden="true"></span><span class="pm-ic">'+IC[m.ic]+'</span>'+
    '<span class="pm-n"><span class="nm">'+m.name+'</span><small>'+(m.note ? m.note+' · ' : '')+'Powered By <b>AXS</b></small></span>'+
    '<span class="logos">'+m.logos.map(function(l){ return '<img'+(l[0]==='paynow'?' class="pn"':'')+' src="assets/img/task237/pay-'+l[0]+'.png" alt="'+l[1]+'">'; }).join('')+'</span></button>';
}
function payList(){ return PAY.map(payRow).join(''); }
function paySum(){
  var m=PAY.filter(function(x){ return x.v===S.pay; })[0];
  if(!m) return '<span class="ph">Click here to select payment method</span>';
  return '<span class="pm-ic">'+IC[m.ic]+'</span><span class="pm-n"><span class="nm">'+m.name+'</span><small>Powered By <b>AXS</b></small></span><span class="chg">Change'+IC.right+'</span>';
}
/* ---------- the steps after the first screen (plan Part 2): same panel, the left column changes,
   the totals stay on the right with the button of the step under them (D8) ---------- */
var STEP_T={form:'Donate', claim:'Claim Tax Deduction', details:'Tax Deduction Details', email:'Donate As Guest'};
var NOTE='By signing up, you help Project Owners manage donations responsibly and meet local fundraising requirements.';
var TAG='<span class="tag">'+IC.ok+'TAX-DEDUCTIBLE</span>';
function payName(){ var m=PAY.filter(function(x){ return x.v===S.pay; })[0]; return m ? m.name : ''; }
/* phone only: the totals at the top of a step, as production (the bar at the bottom shows the total alone) */
function recap(rows){
  return '<dl class="dn-recap">'+rows.map(function(r){ return '<div'+(r[2]?' class="'+r[2]+'"':'')+'><dt>'+r[0]+'</dt><dd>'+r[1]+'</dd>'+(r[3]?'<dd class="tx">'+r[3]+'</dd>':'')+'</div>'; }).join('')+'</dl>';
}
function field(id, label, ph, v, type, ac, help){
  return '<div class="dn-field"><label class="dn-lbl" for="'+id+'">'+label+'</label>'+
    '<input class="dn-in" id="'+id+'" type="'+type+'" autocomplete="'+ac+'" placeholder="'+ph+'" value="'+h(v)+'"'+(help?' aria-describedby="'+id+'-h"':'')+'>'+
    (help?'<p class="dn-help" id="'+id+'-h">'+help+'</p>':'')+'</div>';
}
function check(id, text, on){
  return '<label class="dn-check'+(on?' on':'')+'"><input type="checkbox" id="'+id+'"'+(on?' checked':'')+'><span>'+text+'</span></label>';
}
function claimMain(){
  return '<div class="dn-claim">'+
    '<img class="dn-claim-art" src="assets/img/task237/tax-claim.png" alt="">'+
    '<div class="dn-claim-box"><h3>Your donation is eligible for tax deduction</h3><p>Enter your full name and tax reference number exactly as they appear on your NRIC/FIN</p></div>'+
    '<p class="dn-info">'+IC.info+'<span>Tax deductions apply to <b>Singapore taxpayers</b> only (NRIC/FIN holders).</span></p>'+
    /* the choice sits right under what it is about, as production (anh, 11/12/2026) */
    '<div class="dn-claim-acts"><button class="dn-go" type="button" data-act="apply" id="dn-apply">Apply for Tax Deduction</button>'+
      '<button class="dn-out" type="button" data-act="skip" id="dn-skip">No Thanks, Continue</button></div>'+
  '</div>';
}
function emailMain(){
  return recap([['Total Donation', money(totalCents()), 'hl'], ['Payment Method', payName(), 'hl']])+
    '<p class="dn-lead">We require your email address to notify you when your donation has been confirmed. We value your privacy and will not share your information with any third parties.</p>'+
    field('dn-email', 'Email', 'Enter your email', S.email, 'email', 'email', '')+
    check('dn-news', 'I want to stay updated about the project and its developments.', S.news);
}
function detailsMain(){
  return recap([['Donation Amount', money(amtCents())], ['Love Gift to Agathos', money(lgCents())], ['Total Donation', money(totalCents()), 't', TAG], ['Payment Method', payName()]])+
    '<div class="dn-notes"><p class="dn-info">'+IC.info+'<span>Fill in your details below for your donation to be recorded for tax deduction.</span></p>'+
      '<p class="dn-cal">'+IC.cal+'<span>Each payment’s tax year depends on its charge date. Payments near the Dec/Jan cutoff may fall under different Years of Assessment.</span></p></div>'+
    field('dn-name', 'Full name (as per NRIC/FIN)', 'Enter full name (as per NRIC/FIN)', S.name, 'text', 'name', 'Must match your NRIC/FIN exactly.')+
    field('dn-nric', 'NRIC/FIN', 'Enter NRIC/FIN', S.nric, 'text', 'off', 'Used only for your donation’s tax deduction records and will never be shown publicly.')+
    /* a signed-in donor's email comes from the account (plan Q2) */
    (S.guest ? field('dn-email', 'Email', 'Enter email address', S.email, 'email', 'email', '') : '')+
    check('dn-consent', 'I confirm this information is accurate and consent to its use for my tax deduction', S.consent)+
    check('dn-news', 'I want to stay updated about the project and its developments.', S.news);
}
function mainHtml(){
  if(S.step==='claim') return claimMain();
  if(S.step==='email') return emailMain();
  if(S.step==='details') return detailsMain();
  return formMain();
}
/* the buttons under the totals */
function actsHtml(){
  if(S.step==='claim') return '';
  if(S.step!=='form') return '<button class="dn-go" type="button" data-act="go" id="dn-go">Continue to Payment</button>';
  if(S.guest) return '<p class="dn-note">'+NOTE+'</p>'+
    '<button class="dn-go" type="button" data-act="login" id="dn-login">Login/Sign Up to Donate</button>'+
    '<button class="dn-alt" type="button" data-act="go" id="dn-go">Donate As Guest</button>';
  return '<button class="dn-go" type="button" data-act="go" id="dn-go">Continue</button>';
}
function dnClass(){ return 'dn st-'+S.step+(S.guest?' guest':'')+(S.sheet?' sheet':'')+(S.lg?' lg':''); }
function panel(){
  return '<div class="dn-wrap" data-act="scrim"><div class="'+dnClass()+'" role="dialog" aria-modal="true" aria-labelledby="dn-t">'+
    '<div class="dn-hd"><button class="dn-back" id="dn-back" type="button" data-act="back" aria-label="Back"'+(S.step==='form'?' hidden':'')+'>'+IC.back+'</button>'+
      '<h2 id="dn-t" tabindex="-1">'+STEP_T[S.step]+'</h2><button class="dn-x" type="button" data-act="close" aria-label="Close">'+IC.close+'</button></div>'+
    '<div class="dn-body">'+
      '<aside class="dn-side">'+
        '<div class="dn-art"><img src="'+PROJECT.art+'" alt=""></div>'+
        '<div class="dn-proj"><b>'+PROJECT.name+'</b><span class="by">by <img src="'+PROJECT.avatar+'" alt="">'+PROJECT.by+'</span></div>'+
      '</aside>'+
      '<div class="dn-main" id="dn-main">'+mainHtml()+'</div>'+
      '<div class="dn-foot">'+
        '<dl class="dn-sum"><div class="r"><dt>Donation Amount</dt><dd id="dn-s-amt"></dd></div>'+
          '<div class="r"><dt>Love Gift to Agathos</dt><dd id="dn-s-lg"></dd></div>'+
          '<div class="r" id="dn-s-payr"'+(S.step==='form'?' hidden':'')+'><dt>Payment Method</dt><dd id="dn-s-pay"></dd></div>'+
          /* the tag gets its own line under the amount, so no word has to wrap */
          '<div class="t"><dt>Total Donation</dt><dd id="dn-s-tot"></dd><dd class="tx" id="dn-s-tag"'+(S.step==='details'?'':' hidden')+'>'+TAG+'</dd></div></dl>'+
        '<div class="dn-acts" id="dn-acts">'+actsHtml()+'</div>'+
      '</div>'+
      lgDrawer()+
    '</div>'+
    '<div class="dn-sheet">'+
      '<div class="dn-sheet-bd" data-act="sheetClose"></div>'+
      '<div class="dn-sheet-in" role="dialog" aria-modal="true" aria-labelledby="dn-sheet-t">'+
        '<div class="dn-sheet-hd"><h3 id="dn-sheet-t">Select Payment Method</h3><button class="dn-x" type="button" data-act="sheetClose" aria-label="Close">'+IC.close+'</button></div>'+
        '<div class="dn-pay sh" role="radiogroup" aria-labelledby="dn-sheet-t">'+payList()+'</div>'+
      '</div>'+
    '</div>'+
  '</div></div>';
}
/* the love gift tiers, opened from the line in the form. Desktop: it slides over the right column of the panel,
   so no second modal opens on top of the first; phone: a sheet from the bottom, like Select Payment Method */
function lgDrawer(){
  var other=S.tier==='other';
  return '<div class="dn-lgd">'+
    '<div class="dn-lgd-bd" data-act="lgClose"></div>'+
    '<div class="dn-lgd-in" role="dialog" aria-modal="true" aria-labelledby="dn-lgd-t">'+
      '<div class="dn-lgd-hd"><h3 id="dn-lgd-t">Love Gift to Agathos</h3><button class="dn-x" type="button" data-act="lgClose" aria-label="Close">'+IC.close+'</button></div>'+
      '<div class="dn-lgd-bdy">'+
        /* what Agathos stands for, above the team photo (Josias, 18/12). The team's copy is pending: this is a stand-in */
        '<div class="dn-lgd-about"><span class="ph">Placeholder copy · the team\u2019s text is pending</span>'+
          '<p>'+ABOUT+'</p></div>'+
        '<img class="dn-lgd-art" src="assets/img/home/team.jpg" alt="The Agathos team">'+
        '<div class="dn-tiers" role="radiogroup" aria-labelledby="dn-lgd-t">'+[0,1,2].map(tierCard).join('')+
          '<div class="dn-tier other'+(other?' on':'')+'" role="radio" aria-checked="'+other+'" tabindex="0" data-act="tierOther">'+
            '<span class="dot" aria-hidden="true"></span><span class="tt"><span class="lbl">Other Amount</span></span>'+
            /* desktop: the field sits in the card, shown only once Other Amount is picked; phone: the field drops in below the cards */
            '<span class="oin"><span class="cur">S$</span><input id="dn-other-d" type="text" inputmode="decimal" autocomplete="off" aria-label="Other Amount" placeholder="Enter amount" value="'+h(S.other)+'"></span></div>'+
        '</div>'+
        '<div class="dn-oin" id="dn-oin"'+(other?'':' hidden')+'><span class="cur">S$</span><input id="dn-other" type="text" inputmode="decimal" autocomplete="off" aria-label="Other Amount" placeholder="Enter amount" value="'+h(S.other)+'"></div>'+
        '<p class="dn-why" id="dn-why" aria-live="polite"></p></div>'+
      /* phone: Save keeps the pick; ×, the shade or Esc put back what was there */
      '<div class="dn-lgd-ft"><button type="button" class="dn-go" data-act="lgSave">Save</button></div>'+
    '</div></div>';
}
/* the line in the form: the gift in dollars once there is an amount, with its % beside it */
function lgRow(){
  var a=amtCents(), other=S.tier==='other';
  var big=other || a ? money(lgCents()) : pctOf(S.tier)+'%';
  /* after a pick, production's menu reads "Other" */
  var tag=other ? 'Other' : (a ? pctOf(S.tier)+'%' : '');
  return '<span class="v"><b>'+big+'</b>'+(tag ? '<span class="pct">'+tag+'</span>' : '')+'</span><span class="chg">Change'+IC.right+'</span>';
}
/* the first screen: amount, love gift, payment method */
function formMain(){
  return '<section class="dn-sec"><label class="dn-lbl" for="dn-amt">Donation Amount</label>'+
          '<div class="dn-amt"><span class="cur">S$</span><input id="dn-amt" type="text" inputmode="decimal" autocomplete="off" placeholder="Enter amount" value="'+h(S.amt)+'"></div></section>'+
        /* the love gift is one line, as Give.asia and production keep it; Change opens the tiers (plan Part 3, option A) */
        '<section class="dn-sec"><div class="dn-lbl" id="dn-lg-l">Love Gift to Agathos</div>'+
          /* the team's line sits under the label, above the gift (Josias, 18/12) */
          '<p class="dn-lgnote" id="dn-lg-n">Join us in supporting more partners, with no platform fees.</p>'+
          '<button type="button" class="dn-lgrow" id="dn-lgrow" data-act="lgOpen" aria-haspopup="dialog" aria-labelledby="dn-lg-l dn-lgrow" aria-describedby="dn-lg-n"></button></section>'+
        '<section class="dn-sec"><div class="dn-lbl" id="dn-pay-l">Payment Method</div>'+
          '<div class="dn-pay inl" role="radiogroup" aria-labelledby="dn-pay-l">'+payList()+'</div>'+
          '<button type="button" class="dn-paysum" id="dn-paysum" data-act="sheetOpen" aria-haspopup="dialog"></button>'+
        '</section>'+
        /* phone: a guest reads this at the end of the form; on desktop it sits under the total (D7) */
        (S.guest ? '<p class="dn-note in-main">'+NOTE+'</p>' : '');
}
/* the parts that follow the amount, the tier and the payment method; the inputs keep focus while typing */
function update(){
  var root=document.getElementById('t37-dn'); if(!root || !S.open) return;
  var a=amtCents();
  document.getElementById('dn-s-amt').textContent=money(a);
  document.getElementById('dn-s-lg').textContent=money(lgCents());
  var tot=document.getElementById('dn-s-tot'); tot.textContent=money(totalCents());
  /* from S$1,000 the total is set a little smaller, so "Total Donation" and the amount stay on one line */
  tot.classList.toggle('long', totalCents()>=100000);
  document.getElementById('dn-s-pay').textContent=payName();
  document.getElementById('dn-s-payr').hidden=S.step==='form';
  document.getElementById('dn-s-tag').hidden=S.step!=='details';
  var g=document.getElementById('dn-go'); if(g) g.disabled=!canGo();
  var dnEl=root.querySelector('.dn');
  dnEl.classList.toggle('sheet', !!S.sheet); if(S.sheet) dnEl.classList.remove('sheet-out');
  dnEl.classList.toggle('lg', !!S.lg); if(S.lg) dnEl.classList.remove('lg-out');
  root.querySelectorAll('.dn-check').forEach(function(el){ var c=el.querySelector('input'); el.classList.toggle('on', !!(c && c.checked)); });
  if(S.step!=='form') return;
  [0,1,2].forEach(function(i){
    var big=root.querySelector('[data-big="'+i+'"]'), pct=root.querySelector('[data-pct="'+i+'"]');
    big.textContent=a ? money(tierCents(i)) : pctOf(i)+'%';
    pct.textContent=a ? pctOf(i)+'%' : '';
    pct.hidden=!a;
  });
  root.querySelectorAll('.dn-tier').forEach(function(el){
    var on=el.getAttribute('data-act')==='tierOther' ? S.tier==='other' : S.tier===+el.getAttribute('data-i');
    el.classList.toggle('on', on); el.setAttribute('aria-checked', on);
  });
  root.querySelectorAll('.dn-pm').forEach(function(el){
    var on=S.pay===el.getAttribute('data-v'); el.classList.toggle('on', on); el.setAttribute('aria-checked', on);
  });
  /* phone: the cards show the amount only; the line of the chosen tier sits once under them */
  document.getElementById('dn-oin').hidden=S.tier!=='other';
  var w=document.getElementById('dn-why'); w.textContent=S.tier==='other' ? '' : WHY[S.tier]; w.hidden=S.tier==='other';
  var ps=document.getElementById('dn-paysum'); ps.innerHTML=paySum(); ps.classList.toggle('empty', !S.pay);
  document.getElementById('dn-lgrow').innerHTML=lgRow();
}
/* a new step: only the title, the left column and the buttons change, so the panel does not replay its opening.
   The new content slides in from the side it comes from: forward from the right, Back from the left */
function step(name, dir){
  S.step=name; S.sheet=false; S.lg=false; S.lgSnap=null;
  var root=document.getElementById('t37-dn'), dn=root.querySelector('.dn');
  dn.classList.toggle('go-fwd', dir!=='back'); dn.classList.toggle('go-back', dir==='back');
  ['form','claim','details','email'].forEach(function(k){ dn.classList.toggle('st-'+k, k===name); });
  document.getElementById('dn-t').textContent=STEP_T[name];
  document.getElementById('dn-back').hidden=name==='form';
  var main=document.getElementById('dn-main'); main.innerHTML=mainHtml(); main.scrollTop=0;
  root.querySelector('.dn-body').scrollTop=0;
  document.getElementById('dn-acts').innerHTML=actsHtml();
  update();
  document.getElementById('dn-t').focus({preventScroll:true});
}
function back(){ step(S.step==='claim' || !S.tax ? 'form' : 'claim', 'back'); }

/* ---------- review bar ---------- */
function review(){
  var t=function(k, label){ return '<button type="button" data-act="tiers" data-v="'+k+'" aria-pressed="'+(S.tiers===k)+'"'+(S.tiers===k?' class="on"':'')+'>'+label+'</button>'; };
  var o=function(k, v, on, label){ return '<button type="button" data-act="opt" data-k="'+k+'" data-v="'+v+'" aria-pressed="'+on+'"'+(on?' class="on"':'')+'>'+label+'</button>'; };
  var v=function(k, label){ return '<a href="#/'+(k==='phone'?'phone':'')+q()+'"'+(S.view===k?' class="on"':'')+'>'+label+'</a>'; };
  return '<span class="t">Task #237</span><span class="s">Love gift tiers in Donate</span>'+
    '<div class="t37-seg" role="group" aria-label="Love gift tiers"><span class="lbl">Tiers</span>'+t('5','5 · 10 · 15%')+t('10','10 · 15 · 20%')+'</div>'+
    '<div class="t37-seg" role="group" aria-label="Account"><span class="lbl">Account</span>'+o('guest','1',S.guest,'Guest')+o('guest','0',!S.guest,'Signed in')+'</div>'+
    '<div class="t37-seg" role="group" aria-label="Tax-deductible project"><span class="lbl">Tax-deductible</span>'+o('tax','1',S.tax,'On')+o('tax','0',!S.tax,'Off')+'</div>'+
    '<nav class="t37-seg" aria-label="View"><span class="lbl">View</span>'+v('desktop','Desktop')+v('phone','Phone')+'</nav>';
}
/* a phone browser around each frame: Agathos is a responsive website, not an app, so the page sits under the status bar
   and the address bar, and the Donate panel opens inside the page, below them */
var BROWSER='<div class="t37-sbar" aria-hidden="true"><span class="tm">9:41</span><span class="ic">'+
    '<svg viewBox="0 0 18 12"><rect x="0" y="8" width="3" height="4" rx="1"/><rect x="5" y="5.5" width="3" height="6.5" rx="1"/><rect x="10" y="3" width="3" height="9" rx="1"/><rect x="15" y="0" width="3" height="12" rx="1"/></svg>'+
    '<svg viewBox="0 0 16 12"><path d="M8 12l2.3-2.7a3.4 3.4 0 0 0-4.6 0zM3.2 6.6a7 7 0 0 1 9.6 0l-1.7 2a4.4 4.4 0 0 0-6.2 0zM.4 3.4a11 11 0 0 1 15.2 0l-1.7 2a8.4 8.4 0 0 0-11.8 0z"/></svg>'+
    '<svg viewBox="0 0 27 13"><rect x=".5" y=".5" width="23" height="12" rx="3.5" fill="none" stroke="currentColor" opacity=".45"/><rect x="2" y="2" width="20" height="9" rx="2"/><path d="M25 4.5v4a2 2 0 0 0 0-4z" opacity=".45"/></svg>'+
  '</span></div>'+
  '<div class="t37-abar" aria-hidden="true"><span class="url"><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><rect x="3.5" y="7" width="9" height="7" rx="1.5"/><path d="M5.5 7V5a2.5 2.5 0 0 1 5 0v2"/></svg>agathos.be</span>'+
    '<span class="tabs">1</span><svg class="more" viewBox="0 0 4 16"><circle cx="2" cy="2.5" r="1.6"/><circle cx="2" cy="8" r="1.6"/><circle cx="2" cy="13.5" r="1.6"/></svg></div>';
function phones(){
  return '<div class="t37-phones">'+
    '<figure class="t37-phone"><div class="t37-dev">'+BROWSER+'<iframe src="task237.html#/m'+q()+'" title="Project page on a phone"></iframe></div><figcaption>Project page</figcaption></figure>'+
    '<figure class="t37-phone"><div class="t37-dev">'+BROWSER+'<iframe src="task237.html#/m/donate'+q()+'" title="Donate on a phone, S$100 entered"></iframe></div><figcaption>Donate, S$100 entered</figcaption></figure>'+
  '</div>';
}
function q(){
  var p=[]; if(S.tiers==='10') p.push('tiers=10'); if(!S.guest) p.push('user=in'); if(!S.tax) p.push('tax=off');
  return p.length ? '?'+p.join('&') : '';
}

/* ---------- routing and render ---------- */
function route(){
  var parts=location.hash.replace(/^#\/?/,'').split('?'), path=parts[0], query=parts[1]||'';
  S.tiers=/(?:^|&)tiers=10(?:&|$)/.test(query) ? '10' : '5';
  S.guest=!/(?:^|&)user=in(?:&|$)/.test(query);
  S.tax=!/(?:^|&)tax=off(?:&|$)/.test(query);
  /* switching guest or tax on the review bar starts the panel again from its first screen */
  var sig=S.guest+'|'+S.tax; if(S.sig && sig!==S.sig) S.step='form'; S.sig=sig;
  S.child=/^m(\/|$)/.test(path);
  S.view=path==='phone' ? 'phone' : 'desktop';
  var open=/(^|\/)donate$/.test(path);
  /* the second phone frame loads with S$100 entered; opening the panel from Give starts empty, as production */
  if(open && !S.open){ S.amt=S.child && !S.booted ? '100' : ''; S.tier=0; S.other=''; S.otherAuto=false; S.pay=''; S.sheet=false; S.lg=false; S.lgSnap=null;
    S.step='form'; S.email=''; S.name=''; S.nric=''; S.consent=false; S.news=false; }
  S.booted=true;
  S.open=open && S.view!=='phone';
}
var lastFocus=null;
function render(){
  route();
  document.documentElement.classList.toggle('t37-child', S.child);
  document.documentElement.classList.toggle('t37-out', S.guest);
  var rv=document.getElementById('t37-review');
  rv.innerHTML=S.child ? '' : review();
  document.getElementById('t37').innerHTML=S.view==='phone' ? phones() : project();
  var dn=document.getElementById('t37-dn'), was=!!dn.firstChild;
  dn.innerHTML=S.open ? panel() : '';
  document.documentElement.classList.toggle('t37-lock', S.open);
  if(S.open){
    update();
    if(!was){ lastFocus=document.activeElement; var f=document.getElementById('dn-amt'); if(f && !S.child) f.focus(); }
  } else if(was && lastFocus && lastFocus.focus){ lastFocus.focus(); }
}
function go(path){ location.hash='#/'+path+q(); }

var winOpen=false, opener=null, winHost=document.createElement('div');
document.body.appendChild(winHost);
function renderWin(){
  winHost.innerHTML = winOpen ? '<div class="gg-win-wrap" data-act="winBackdrop">'+infoWindow(true)+'</div>' : '';
  document.documentElement.classList.toggle('gg-lock', winOpen);
}
function openWin(from){ opener=from||null; winOpen=true; renderWin(); var x=document.querySelector('.gg-win-x'); if(x) x.focus(); }
function closeWin(){ winOpen=false; renderWin(); if(opener && opener.focus) opener.focus(); opener=null; }

function narrow(){ return !!(window.matchMedia && window.matchMedia('(max-width:760px)').matches); }

var toastT;
function toast(msg){ var t=document.getElementById('t37-toast'); t.textContent=msg; t.classList.add('show'); clearTimeout(toastT); toastT=setTimeout(function(){ t.classList.remove('show'); }, 2400); }

/* closing a layer: it stays on screen while it slides away (the reverse of its opening), then goes */
var outT={};
function shut(cls){
  var root=document.getElementById('t37-dn'), dnEl=root && root.querySelector('.dn'); if(!dnEl) return;
  if(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  dnEl.classList.add(cls+'-out'); clearTimeout(outT[cls]);
  outT[cls]=setTimeout(function(){ dnEl.classList.remove(cls+'-out'); }, 220);
}
var ACT={
  give:function(){ go(S.child ? 'm/donate' : 'donate'); },
  close:function(){ go(S.child ? 'm' : ''); },
  scrim:function(t, ev){ if(ev.target===t) ACT.close(); },
  /* a tier closes the drawer at once, as a pick in Select Payment Method does; Other Amount keeps it open to type */
  /* desktop: a tier closes the drawer at once, as a pick in Select Payment Method does; Other Amount keeps it open to type.
     Phone: the sheet stays open to change the pick, and Save closes it */
  tier:function(t){ S.tier=+t.getAttribute('data-i'); if(S.lg && !S.lgSnap) ACT.lgClose(); else update(); },
  /* Other Amount: the field appears filled with the default tier's gift; the donor backspaces to change it (Josias, 18/12).
     A number the donor typed is kept; a filled-in default follows the amount when Other is picked again */
  tierOther:function(){
    var first=S.tier!=='other';
    if(first && (S.other==='' || S.otherAuto)){ S.other=otherDefault(); S.otherAuto=S.other!==''; }
    S.tier='other';
    ['dn-other','dn-other-d'].forEach(function(id){ var f=document.getElementById(id); if(f) f.value=S.other; });
    update();
    var f=document.getElementById(narrow() ? 'dn-other' : 'dn-other-d'); f.focus();
    if(first){ var n=f.value.length; try{ f.setSelectionRange(n, n); }catch(e){} }
  },
  pay:function(t){ var was=S.sheet; S.pay=t.getAttribute('data-v'); S.sheet=false; update(); if(was){ shut('sheet'); document.getElementById('dn-paysum').focus(); } },
  /* the sheet is still sliding in from below: a plain focus() would scroll the panel behind it (overflow:hidden still scrolls) */
  sheetOpen:function(){ S.sheet=true; update(); var x=document.querySelector('.dn-sheet .dn-x'); if(x) x.focus({preventScroll:true}); },
  sheetClose:function(){ S.sheet=false; update(); shut('sheet'); document.getElementById('dn-paysum').focus(); },
  /* the tiers: picking a tier closes it; ×, Esc or the shade close it too */
  /* focus goes to the chosen option (the desktop drawer has no ×); no scroll while it slides in */
  lgOpen:function(){ S.lg=true; S.lgSnap=narrow() ? {tier:S.tier, other:S.other, otherAuto:S.otherAuto} : null; update(); var o=document.querySelector('.dn-lgd .dn-tier.on'); if(o) o.focus({preventScroll:true}); },
  lgClose:function(){
    if(S.lgSnap){ S.tier=S.lgSnap.tier; S.other=S.lgSnap.other; S.otherAuto=S.lgSnap.otherAuto;
      ['dn-other','dn-other-d'].forEach(function(id){ var f=document.getElementById(id); if(f) f.value=S.other; }); }
    S.lgSnap=null; S.lg=false; update(); shut('lg'); document.getElementById('dn-lgrow').focus(); },
  lgSave:function(){ S.lgSnap=null; ACT.lgClose(); },
  /* Continue (signed in), Donate As Guest, Continue to Payment: the flow in plan Part 2 */
  go:function(){
    if(!canGo()) return;
    if(S.step==='form' && S.tax) return step('claim');
    if(S.step==='form' && S.guest) return step('email');
    toast('Opens the AXS payment page, as today');
  },
  login:function(){ toast('Opens Log In / Sign Up, as today'); },
  apply:function(){ step('details'); },
  skip:function(){ if(S.guest) step('email'); else toast('Opens the AXS payment page, as today'); },
  back:back,
  opt:function(t){
    S[t.getAttribute('data-k')]=t.getAttribute('data-v')==='1';
    location.hash=location.hash.split('?')[0]+q();
  },
  winOpen:openWin,
  winClose:closeWin,
  winBackdrop:function(t, ev){ if(ev.target===t) closeWin(); },
  tiers:function(t){
    S.tiers=t.getAttribute('data-v');
    location.hash=location.hash.split('?')[0]+q();
  }
};
document.addEventListener('click', function(ev){
  var t=ev.target.closest('[data-act]');
  if(t && ACT[t.getAttribute('data-act')]){
    if(t.tagName==='A') ev.preventDefault();
    ACT[t.getAttribute('data-act')](t, ev); return;
  }
  /* placeholder links in the nav, page and footer would clear the route */
  var a=ev.target.closest('a'); if(a && a.getAttribute('href')==='#') ev.preventDefault();
});
document.addEventListener('input', function(ev){
  if(ev.target.id==='dn-amt'){ var v=clean(ev.target.value); if(v!==ev.target.value) ev.target.value=v; S.amt=v; update(); }
  if(ev.target.id==='dn-other' || ev.target.id==='dn-other-d'){
    var o=clean(ev.target.value); if(o!==ev.target.value) ev.target.value=o; S.other=o; S.otherAuto=false; S.tier='other';
    var twin=document.getElementById(ev.target.id==='dn-other' ? 'dn-other-d' : 'dn-other'); if(twin) twin.value=o;
    update();
  }
  var F={'dn-email':'email', 'dn-name':'name', 'dn-nric':'nric'};
  if(F[ev.target.id]){ S[F[ev.target.id]]=ev.target.value; update(); }
});
document.addEventListener('change', function(ev){
  var C={'dn-consent':'consent', 'dn-news':'news'};
  if(C[ev.target.id]){ S[C[ev.target.id]]=!!ev.target.checked; update(); }
});
document.addEventListener('focusin', function(ev){ if((ev.target.id==='dn-other' || ev.target.id==='dn-other-d') && S.tier!=='other'){ S.tier='other'; update(); } });
document.addEventListener('keydown', function(ev){
  /* the Other Amount card holds a field on desktop, so it is a div: give it the keys a button has */
  if((ev.key==='Enter' || ev.key===' ') && ev.target && ev.target.getAttribute && ev.target.getAttribute('data-act')==='tierOther'){ ev.preventDefault(); ACT.tierOther(); return; }
  if(ev.key!=='Escape') return;
  if(winOpen) closeWin(); else if(S.open && S.sheet) ACT.sheetClose(); else if(S.open && S.lg) ACT.lgClose(); else if(S.open) ACT.close();
});
window.addEventListener('hashchange', render);

/* nav (same behaviour as the homepage) */
(function(){
  var nav=document.getElementById('nav');
  nav.addEventListener('click', function(ev){
    var b=ev.target.closest('.burger'); if(!b) return;
    var open=nav.classList.toggle('open'); b.setAttribute('aria-expanded', open?'true':'false');
  });
})();

/* for the node check */
window.T37={S:S, TIERS:TIERS, WHY:WHY, money:money, lgCents:lgCents, tierCents:tierCents, otherDefault:otherDefault, ACT:ACT, totalCents:totalCents, amtCents:amtCents, ready:ready, clean:clean, panel:panel, project:project, update:update, render:render,
  canGo:canGo, emailOk:emailOk, mainHtml:mainHtml, actsHtml:actsHtml};
render();
})();
