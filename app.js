(function(){
var ROUTES=["home","article","team","inst","gallery","testi","dash"];
var L="id",R="home",app=document.getElementById("app"),root=document.documentElement;
try{var sl=localStorage.getItem("lang");if(sl&&T[sl])L=sl;}catch(e){}
var cleanup=[];
function $(s,r){return (r||document).querySelector(s);}
function $$(s,r){return [].slice.call((r||document).querySelectorAll(s));}
function num(n,dec){var s=Number(n).toFixed(dec||0);return L==="id"?s.replace(".",","):s;}

var ICON={
 ruler:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 17 17 3l4 4L7 21z"/><path d="m7 13 2 2M10 10l2 2M13 7l2 2"/></svg>',
 signal:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="2"/><path d="M7.8 7.8a6 6 0 0 0 0 8.4M16.2 7.8a6 6 0 0 1 0 8.4M4.9 4.9a10 10 0 0 0 0 14.2M19.1 4.9a10 10 0 0 1 0 14.2"/></svg>',
 sun:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>',
 chart:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 3v18h18"/><path d="m7 15 4-5 3 3 5-7"/></svg>',
 water:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3s6 6.4 6 11a6 6 0 0 1-12 0c0-4.600 6-11 6-11z"/></svg>',
 clock:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
 pin:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s7-6.200 7-12a7 7 0 0 0-14 0c0 5.800 7 12 7 12z"/><circle cx="12" cy="10" r="2.500"/></svg>',
 team:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="9" cy="8" r="3.500"/><path d="M2.500 20a6.500 6.500 0 0 1 13 0M16 4.500a3.500 3.500 0 0 1 0 7M18 14a6.500 6.500 0 0 1 3.500 6"/></svg>',
 mail:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>',
 phone:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5 4h4l2 5-2.500 1.500a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/></svg>',
 ig:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.500" cy="6.500" r="1" fill="currentColor"/></svg>',
 building:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 21V9l8-6 8 6v12M9 21v-6h6v6M2 21h20"/></svg>'
};
var arrow='<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.200" stroke-linecap="round" stroke-linejoin="round" style="'+(function(){return "";})()+'" class="arr"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';

function rv(html,i){return '<div class="rv will" style="--d:'+((i||0)*.08)+'s">'+html+'</div>';}

/* ---------- pages ---------- */
function hero(){
 var t=T[L],x=FLOAT[4];
 var svg='<svg viewBox="0 0 520 300" aria-hidden="true">'+
 '<defs><linearGradient id="wt" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#37c8dc" stop-opacity=".9"/><stop offset="1" stop-color="#0c5f7a" stop-opacity=".9"/></linearGradient></defs>'+
 '<rect x="0" y="206" width="520" height="94" rx="14" fill="url(#wt)"/>'+
 '<g style="animation:wave 6s linear infinite"><path d="M0 206 q20 -12 40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 v6 h-800z" fill="#7fe0ee" opacity=".55"/></g>'+
 // pole + node
 '<rect x="86" y="70" width="8" height="150" fill="#a9c3d8"/>'+
 '<g style="animation:bob 4s ease-in-out infinite"><rect x="58" y="88" width="64" height="50" rx="8" fill="#f4faff"/><rect x="66" y="96" width="48" height="8" rx="2" fill="#0a84cc"/><circle cx="76" cy="120" r="4" fill="#ffd54a"/><rect x="86" y="116" width="22" height="8" rx="2" fill="#c5dcec"/>'+
 '<path d="M52 66 80 50 124 54 112 70z" fill="#16457a"/><path d="M62 64 80 54M80 66 94 56M96 68 108 58" stroke="#5aa0e0" stroke-width="1.500"/></g>'+
 '<line x1="120" y1="98" x2="120" y2="46" stroke="#f4faff" stroke-width="3" stroke-linecap="round"/><circle cx="120" cy="44" r="4" fill="#f0c25c"/>'+
 '<g transform="translate(120 44)" fill="none" stroke="#f0c25c" stroke-width="2"><circle r="18" style="transform-box:fill-box;transform-origin:center;animation:ripple 2.4s ease-out infinite"/><circle r="18" style="transform-box:fill-box;transform-origin:center;animation:ripple 2.4s .8s ease-out infinite"/><circle r="18" style="transform-box:fill-box;transform-origin:center;animation:ripple 2.4s 1.6s ease-out infinite"/></g>'+
 // sensor beam
 '<rect x="74" y="140" width="12" height="10" rx="3" fill="#cfd8d2"/><path d="M80 152v50" stroke="#7fe0ee" stroke-width="2" stroke-dasharray="4 5" style="animation:dash .8s linear infinite"/>'+
 // link
 '<path d="M132 44 Q300 -10 410 56" fill="none" stroke="#f0c25c" stroke-width="2.500" stroke-dasharray="7 7" style="animation:dash 1s linear infinite"/>'+
 '<text x="262" y="22" fill="#f0c25c" font-size="13" font-family="IBM Plex Mono,monospace" text-anchor="middle">LoRa · 1.5 km</text>'+
 // gateway building
 '<g><rect x="396" y="62" width="86" height="110" rx="8" fill="#f4faff"/><rect x="408" y="76" width="62" height="38" rx="4" fill="#062b4a"/><path d="M414 104l12-10 10 6 14-14 12 8" fill="none" stroke="#ffd54a" stroke-width="2.200" stroke-linecap="round"/><rect x="408" y="124" width="26" height="6" rx="2" fill="#c5dcec"/><rect x="408" y="136" width="40" height="6" rx="2" fill="#c5dcec"/><rect x="430" y="150" width="22" height="22" rx="3" fill="#0a84cc"/></g>'+
 '<rect x="396" y="172" width="86" height="34" fill="#a9c3d8" opacity=".0"/>'+
 '</svg>';
 return '<section class="hero"><div class="blob b1"></div><div class="blob b2"></div><div class="blob b3"></div><div class="grid-bg"></div>'+
 '<div class="wrap hero-in"><div><span class="pill"><i></i>'+t.live+'</span><h1>'+t.h1a+' <span>'+t.h1b+'</span></h1><p class="sub">'+t.sub+'</p>'+
 '<div class="cta"><a class="btn p" href="#article">'+t.cta1+' '+arrow+'</a><a class="btn g" href="#dash">'+t.cta2+'</a></div></div>'+
 '<div class="scene">'+svg+'<div class="readout"><div><small>'+t.readLabel+'</small><span>'+t.rh+'</span><b id="rh">'+x[0]+' cm</b></div><div style="text-align:end"><small>&nbsp;</small><span>'+t.rq+'</span><b id="rq">'+num(x[2],1)+' L/s</b></div></div></div></div>'+
 '<div class="waves"><svg viewBox="0 0 1440 90" preserveAspectRatio="none"><path d="M0 40 C180 90 360 0 540 40 S900 90 1080 40 S1260 10 1440 40 V90 H0z"/></svg><svg viewBox="0 0 1440 90" preserveAspectRatio="none"><path d="M0 50 C200 10 380 90 600 50 S920 10 1100 55 S1300 80 1440 50 V90 H0z"/></svg></div></section>';
}
function pageHome(){
 var t=T[L],icons=[ICON.ruler,ICON.signal,ICON.sun,ICON.chart];
 var stats=[262.0,1.69,92,3.5],decs=[1,2,0,1];
 return hero()+'<div class="wrap"><div class="stats">'+t.stats.map(function(s,i){return '<div class="stat rv will" style="--d:'+i*.08+'s"><div class="n"><span data-count="'+stats[i]+'" data-dec="'+decs[i]+'">0</span><small>'+s[1]+'</small></div><div class="l"><b>'+s[0]+'</b><br>'+s[2]+'</div></div>';}).join('')+'</div>'+
 '<section class="sec"><p class="kick">'+t.howK+'</p><h2 class="h2">'+t.howT+'</h2><p class="lead">'+t.howL+'</p><div class="cards steps">'+t.steps.map(function(s,i){return rv('<div class="card"><div class="ico">'+icons[i]+'</div><h3>'+s[0]+'</h3><p>'+s[1]+'</p></div>',i);}).join('')+'</div></section>'+
 '<div class="band rv will"><div><h2>'+t.ctaT+'</h2><p style="margin:10px 0 0;opacity:.75;font-size:14.5px">'+t.caveat+'</p></div><a class="btn p" href="#dash" style="position:relative">'+t.ctaB+' '+arrow+'</a></div></div>';
}
function pageArticle(){
 var t=T[L],x=TX[L],pages="";
 for(var i=1;i<=16;i++)pages+='<img src="pdfpages/p-'+(i<10?"0":"")+i+'.jpg" alt="'+t.pg+' '+i+'" loading="lazy" data-p="'+i+'">';
 var opts="";for(var j=1;j<=16;j++)opts+='<option value="'+j+'">'+t.pg+' '+j+' / 16</option>';
 return '<div class="wrap"><div class="pagehead"><p class="kick">'+t.artH+'</p><h1 style="font-size:clamp(26px,3.6vw,42px)">'+x.title+'</h1><p class="lead" style="margin:16px 0 0;max-width:80ch"><b>'+x.by+':</b> '+TEAM.join(', ')+' · KMI Pondok Modern Tazakka · 2026</p></div>'+
 '<div class="atools"><div class="seg" role="tablist"><button type="button" id="tabT" class="on">'+t.tabText+'</button><button type="button" id="tabP">'+t.tabPdf+'</button></div><div class="acts"><a class="btn o sm" href="article.pdf" target="_blank" rel="noopener">'+t.openTab+'</a><a class="btn s sm" href="article.pdf" download="Real-Time-Monitoring-Water-Discharge-LoRa-Solar-ESP32.pdf">'+t.dl+'</a></div></div>'+
 '<div class="art" id="artT" style="margin-top:20px"><nav class="toc" aria-label="'+t.toc+'"><h4>'+t.toc+'</h4><ol>'+articleTOC(L).map(function(a){return '<li><a href="#" data-s="'+a[0]+'">'+a[1]+'</a></li>';}).join('')+'</ol></nav><div class="prose">'+renderArticle(L)+'</div></div>'+
 '<div class="pdfv" id="artP"><div class="pdfbar"><button type="button" id="zo" aria-label="'+t.zoomOut+'">−</button><button type="button" id="zi" aria-label="'+t.zoomIn+'">+</button><select id="pgsel" aria-label="'+t.pg+'">'+opts+'</select></div><div class="pdfpages" id="pdfpages">'+pages+'</div></div></div>';
}
function initials(n){var w=n.replace(/['’.]/g,"").split(/\s+/);return (w[0][0]+(w[1]?w[1][0]:"")).toUpperCase();}
function pageTeam(){
 var t=T[L],n=TEAMDATA.length;
 var row=TEAMDATA.map(function(m,i){var w=m.name.split(" ");return '<button type="button" class="lu-c" data-t="'+i+'"><span class="no">'+(i+1)+'</span><div class="th"><img src="'+m.thumb+'" alt="" loading="lazy" onerror="this.style.display=\'none\'"></div><span>'+w[w.length-1]+'</span></button>';}).join('');
 var ch='<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" class="arr2">';
 return '<div class="wrap"><div class="pagehead"><p class="kick">'+t.nav.team+'</p><h1>'+t.tTeam+'</h1><p class="lead">'+t.teamSub+'</p></div>'+
 '<div class="lu" id="lu" role="region" aria-label="'+t.luTitle+'"><div class="lu-bg"><div class="mosque"></div><div class="beams"><i></i><i></i><i></i></div><div class="floor"></div><div class="dust"></div></div>'+
 '<div class="lu-top"><div class="lu-badge"><img src="img/logo.jpg" alt="" width="42" height="42"><div><b>'+t.luTitle+'</b><small>'+t.luSub+'</small></div></div>'+
 '<div class="lu-ctl"><button type="button" id="lp" aria-label="'+t.prev+'">'+ch+'<path d="m15 5-7 7 7 7"/></svg></button><span id="lcnt">01 / 0'+n+'</span><button type="button" id="ln" aria-label="'+t.next+'">'+ch+'<path d="m9 5 7 7-7 7"/></svg></button><button type="button" id="lpause" aria-label="'+t.pause+'"><svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path id="lpi" d="M7 5h4v14H7zM13 5h4v14h-4z"/></svg></button></div></div>'+
 '<div class="lu-main"><div class="lu-num" id="lnum">01</div>'+
 '<div class="lu-plate" id="lplate"><span class="pos">'+t.researcher+'</span><span class="first" id="lfirst"></span><h2 id="llast"></h2><div class="bars"><i></i><i></i><i></i></div></div>'+
 '<div class="lu-player" id="lplayer"><div class="mover" id="lmover"><img class="pic" id="lph" alt=""><canvas class="pic cv" id="lcv" width="540" height="960" aria-hidden="true"></canvas></div></div>'+
 '<aside class="lu-card" id="lcard"><h4>'+t.profLabel+'</h4><p id="lprof"></p><dl id="ldl"></dl></aside></div>'+
 '<div class="lu-prog"><i id="lprog"></i></div><div class="lu-row">'+row+'</div><div class="lu-vids" id="lvids" aria-hidden="true"></div></div>'+
 '<section class="sec"><h2 class="h2" style="font-size:28px">'+t.infoT+'</h2><div class="info">'+t.info.map(function(r){return '<div><small>'+r[0]+'</small>'+r[1]+'</div>';}).join('')+'</div></section></div>';
}
function pageInst(){
 var t=T[L],ic=[ICON.water,ICON.clock,ICON.pin,ICON.team];
 var nums=t.pmtNums.map(function(x,i){return '<div class="stat rv will" style="--d:'+i*.06+'s"><div class="n">'+x[0]+(x[1]?'<small>'+x[1]+'</small>':'')+'</div><div class="l"><b>'+x[2]+'</b></div></div>';}).join('');
 var tl=t.pmtTl.map(function(x,i){return '<li class="rv will" style="--d:'+i*.05+'s"><b>'+x[0]+'</b><p>'+x[1]+'</p></li>';}).join('');
 var pr=t.pmtPr.map(function(x,i){return rv('<div class="card"><div class="ico">'+[ICON.building,ICON.water,ICON.mail,ICON.signal,ICON.team,ICON.pin][i]+'</div><h3>'+x[0]+'</h3><p>'+x[1]+'</p></div>',i);}).join('');
 return '<div class="wrap"><div class="pagehead"><p class="kick">'+t.nav.inst+'</p></div><div class="inst"><div class="logo"><img src="img/logo.jpg" alt="" width="240" height="240"></div><div><h1 style="font-size:clamp(32px,4.4vw,52px);margin-bottom:16px" dir="ltr">'+t.instName+'</h1><p class="lead" style="margin:0">'+t.instP+'</p></div></div>'+
 '<section class="sec"><p class="kick">'+t.pmtK+'</p><h2 class="h2">'+t.pmtT+'</h2><p class="lead" style="max-width:80ch">'+t.pmtP+'</p><div class="stats" style="margin-top:26px">'+nums+'</div></section>'+
 '<section class="sec"><h2 class="h2">'+t.pmtTlT+'</h2><ol class="tline">'+tl+'</ol></section>'+
 '<section class="sec"><h2 class="h2">'+t.pmtPrT+'</h2><div class="cards">'+pr+'</div></section>'+
 '<section class="sec"><h2 class="h2">'+t.pmtWaterT+'</h2><div class="cards">'+t.facts.map(function(f,i){return rv('<div class="card"><div class="ico">'+ic[i]+'</div><h3>'+f[0]+'</h3><p>'+f[1]+'</p></div>',i);}).join('')+'</div>'+
 '<p class="sub" style="margin-top:22px">'+t.pmtSrc+' <a href="https://tazakka.or.id/" target="_blank" rel="noopener">'+t.pmtWeb+'</a></p></section></div>';
}
var GAL=[["node-site","site","node"],["c-sensor","parts","sensor"],["c-esp32","parts","esp"],["c-lora","parts","lora"],["schematic","diagram","schem"],["c-cell","parts","cell"],["rating-curve","results","rating"],["c-tp4056","parts","tp"],["c-solar","parts","solar"],["dashboard","results","dash"]];
function pageGallery(){
 var t=T[L];
 return '<div class="wrap"><div class="pagehead"><p class="kick">'+t.nav.gallery+'</p><h1>'+t.tGal+'</h1><p class="lead">'+t.galSub+'</p></div>'+
 '<div class="chips" role="group">'+Object.keys(t.filt).map(function(k,i){return '<button type="button" data-f="'+k+'" class="'+(i?'':'on')+'">'+t.filt[k]+'</button>';}).join('')+'</div>'+
 '<div class="gal">'+GAL.map(function(g){return '<button type="button" class="gi" data-c="'+g[1]+'" data-i="'+g[0]+'"><img src="img/'+g[0]+'.jpg" alt="'+t.cap[g[2]]+'" loading="lazy"><span>'+t.cap[g[2]]+'</span></button>';}).join('')+'</div></div>';
}
function pageDash(){
 var t=T[L],vals=[["30.6",1],["262.0",1],["1.69",2],["92",0],["3.5",1]];
 var tiles=t.dTiles.map(function(d,i){return '<div class="stat rv will" style="--d:'+i*.06+'s"><div class="n" style="font-size:34px"><span data-count="'+vals[i][0]+'" data-dec="'+vals[i][1]+'">0</span><small>'+d[1]+'</small></div><div class="l"><b>'+d[0]+'</b><br>'+d[2]+'</div></div>';}).join('');
 var rows=FLOAT.map(function(r){return '<tr><td>'+r[0]+'</td><td>'+num(r[1],1)+'</td><td>'+num(r[2],1)+'</td></tr>';}).join('');
 return '<div class="wrap"><div class="pagehead"><p class="kick">'+t.nav.dash+'</p><h1>'+t.tDash+'</h1><p class="lead">'+t.dashSub+'</p></div>'+
 '<div class="stats" style="margin-top:8px;grid-template-columns:repeat(auto-fit,minmax(170px,1fr))">'+tiles+'</div>'+
 '<div class="dgrid" style="margin-top:16px">'+
 '<div class="panel c7 rv will"><h3>'+t.dRate+'</h3><p class="sub">'+t.dRateS+'</p><div id="ch1"></div><span class="formula">Q = 2.8987 h<sup>2.0386</sup> · R² = 0.99963 · RMSE 1.01 L/s</span></div>'+
 '<div class="panel c5 rv will" style="--d:.1s"><h3>'+t.dErr+'</h3><p class="sub">'+t.dErrS+'</p><div id="ch2"></div></div>'+
 '<div class="panel c4 rv will"><h3>'+t.dLora+'</h3><p class="sub">'+t.dLoraS+'</p><div class="donutwrap" id="ch3"></div><dl class="kv">'+t.lk.map(function(k){return '<dt>'+k[0]+'</dt><dd>'+k[1]+'</dd>';}).join('')+'</dl></div>'+
 '<div class="panel c4 rv will" style="--d:.1s"><h3>'+t.dEn+'</h3><p class="sub">'+t.dEnS+'</p><div style="font-size:13.5px;display:flex;justify-content:space-between"><span>'+t.act+'</span><b class="mono">10.6 mAh</b></div><div class="meter"><i style="width:3.06%;background:var(--gold)"></i></div><div style="font-size:13.5px;display:flex;justify-content:space-between"><span>'+t.slp+'</span><b class="mono">335.3 mAh</b></div><div class="meter"><i style="width:96.9%;background:var(--brand2)"></i></div><dl class="kv">'+t.ek.map(function(k){return '<dt>'+k[0]+'</dt><dd>'+k[1]+'</dd>';}).join('')+'</dl></div>'+
 '<div class="panel c4 rv will" style="--d:.2s"><h3>'+t.dTbl+'</h3><p class="sub">&nbsp;</p><div class="tblwrap" style="max-height:320px"><table><thead><tr>'+t.th1.map(function(h){return '<th>'+h+'</th>';}).join('')+'</tr></thead><tbody>'+rows+'</tbody></table></div></div>'+
 '<div class="c12 rv will">'+gaugeHTML(L).replace('class="calc"','class="calc" style="max-width:none;margin:0"')+'</div></div>'+
 '<div class="note">'+t.caveat+'</div></div>';
}
var PAGES={testi:function(){return TESTI_PAGE(L);},home:pageHome,article:pageArticle,team:pageTeam,inst:pageInst,gallery:pageGallery,dash:pageDash};

/* ---------- behaviours ---------- */
function counters(){
 $$("[data-count]").forEach(function(e){
  var to=parseFloat(e.dataset.count),dec=parseInt(e.dataset.dec||0,10),t0=null,dur=1400;
  function step(ts){if(!t0)t0=ts;var p=Math.min(1,(ts-t0)/dur),v=to*(1-Math.pow(1-p,3));e.textContent=num(v,dec);if(p<1)requestAnimationFrame(step);}
  requestAnimationFrame(step);
 });
}
function reveal(){
 var els=$$(".will");if(!("IntersectionObserver" in window)){els.forEach(function(e){e.classList.remove("will");});return;}
 var io=new IntersectionObserver(function(en){en.forEach(function(x){if(x.isIntersecting){x.target.classList.remove("will");io.unobserve(x.target);}});},{rootMargin:"0px 0px -6% 0px"});
 els.forEach(function(e){var b=e.getBoundingClientRect();if(b.top<innerHeight*.92)e.classList.remove("will");else io.observe(e);});
 cleanup.push(function(){io.disconnect();});
}
function heroTicker(){
 var rh=$("#rh");if(!rh)return;var i=4;
 var id=setInterval(function(){i=(i+1)%FLOAT.length;var x=FLOAT[i];rh.textContent=x[0]+" cm";$("#rq").textContent=num(x[2],1)+" L/s";},2200);
 cleanup.push(function(){clearInterval(id);});
}
function articleBehaviour(){
 var links=$$(".toc a"),secs=links.map(function(a){return document.getElementById(a.dataset.s);});
 links.forEach(function(a,i){a.addEventListener("click",function(ev){ev.preventDefault();secs[i].scrollIntoView({behavior:"smooth"});});});
 function on(){var y=scrollY+150,cur=0;secs.forEach(function(s,i){if(s&&s.getBoundingClientRect().top+scrollY<=y)cur=i;});links.forEach(function(a,i){a.classList.toggle("on",i===cur);});}
 addEventListener("scroll",on,{passive:true});on();cleanup.push(function(){removeEventListener("scroll",on);});

 var tT=$("#tabT"),tP=$("#tabP"),aT=$("#artT"),aP=$("#artP");
 function tab(p){tT.classList.toggle("on",!p);tP.classList.toggle("on",p);aT.classList.toggle("hide",p);aP.classList.toggle("show",p);}
 tT.addEventListener("click",function(){tab(false);});tP.addEventListener("click",function(){tab(true);});
 var zoom=820;function setZ(){$("#pdfpages").style.setProperty("--pw",zoom+"px");}
 $("#zi").addEventListener("click",function(){zoom=Math.min(1400,zoom+160);setZ();});
 $("#zo").addEventListener("click",function(){zoom=Math.max(360,zoom-160);setZ();});
 $("#pgsel").addEventListener("change",function(e){var im=$('#pdfpages img[data-p="'+e.target.value+'"]');if(im)im.scrollIntoView({behavior:"smooth",block:"start"});});
 initGauge(L);
}
/* Compositor WebGL: video 720x2560, separuh atas warna, separuh bawah masker -> kanvas transparan */
function teamGL(canvas){
 var gl=canvas.getContext("webgl",{premultipliedAlpha:true,alpha:true,antialias:false})||canvas.getContext("experimental-webgl");
 if(!gl)return null;
 function sh(type,src){var x=gl.createShader(type);gl.shaderSource(x,src);gl.compileShader(x);return gl.getShaderParameter(x,gl.COMPILE_STATUS)?x:null;}
 var vs=sh(gl.VERTEX_SHADER,"attribute vec2 p;varying vec2 v;void main(){v=vec2(p.x*.5+.5,.5-p.y*.5);gl_Position=vec4(p,0.,1.);}");
 var fs=sh(gl.FRAGMENT_SHADER,"precision mediump float;varying vec2 v;uniform sampler2D t;void main(){vec3 c=texture2D(t,vec2(v.x,v.y*.5)).rgb;float a=texture2D(t,vec2(v.x,.5+v.y*.5)).r;float f=smoothstep(1.,.9,v.y);a*=f;gl_FragColor=vec4(c*a,a);}");
 if(!vs||!fs)return null;
 var pr=gl.createProgram();gl.attachShader(pr,vs);gl.attachShader(pr,fs);gl.linkProgram(pr);if(!gl.getProgramParameter(pr,gl.LINK_STATUS))return null;gl.useProgram(pr);
 var b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW);
 var loc=gl.getAttribLocation(pr,"p");gl.enableVertexAttribArray(loc);gl.vertexAttribPointer(loc,2,gl.FLOAT,false,0,0);
 var tex=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,tex);
 [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T].forEach(function(k){gl.texParameteri(gl.TEXTURE_2D,k,gl.CLAMP_TO_EDGE);});
 gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);gl.clearColor(0,0,0,0);
 return {draw:function(v){try{gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,v);gl.viewport(0,0,canvas.width,canvas.height);gl.clear(gl.COLOR_BUFFER_BIT);gl.drawArrays(gl.TRIANGLE_STRIP,0,4);return true;}catch(e){return false;}},
  clear:function(){gl.clear(gl.COLOR_BUFFER_BIT);}};
}
function teamBehaviour(){
 var lu=$("#lu"),cur=-1,paused=false,n=TEAMDATA.length,t=T[L],FALLBACK=9000;
 var mv=$("#lmover"),ph=$("#lph"),cv=$("#lcv"),gl=teamGL(cv),vids=[],elapsed=0,last=0,raf=0,drawn=false;
 var reduce=matchMedia("(prefers-reduced-motion: reduce)").matches;
 if(!gl)cv.style.display="none";
 TEAMDATA.forEach(function(m,i){
  var v=document.createElement("video");v.muted=true;v.defaultMuted=true;v.playsInline=true;v.setAttribute("playsinline","");v.setAttribute("muted","");
  v.preload=i===0?"auto":"metadata";v.src=m.video;$("#lvids").appendChild(v);vids.push(v);
  v.addEventListener("ended",function(){if(i===cur&&!paused)go(cur+1);});
 });
 function esc(x){return String(x).replace(/[&<>"]/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c];});}
 function retrig(el,cls){el.classList.remove(cls);void el.offsetWidth;el.classList.add(cls);}
 function play(v){var p=v.play();if(p&&p.catch)p.catch(function(){});}
 function go(i){
  if(cur>=0)vids[cur].pause();
  cur=(i+n)%n;elapsed=0;last=0;drawn=false;
  var m=TEAMDATA[cur],w=m.name.split(" "),prof=(m.profile&&m.profile[L])||"";
  $("#lnum").textContent=(cur+1<10?"0":"")+(cur+1);$("#lcnt").textContent=(cur+1<10?"0":"")+(cur+1)+" / 0"+n;
  $("#lfirst").textContent=w.slice(0,-1).join(" ");$("#llast").textContent=w[w.length-1];
  var pp=$("#lprof");pp.textContent=prof||t.profPh;pp.className=prof?"":"ph-t";
  $("#ldl").innerHTML='<dt>'+t.roleLabel+'</dt><dd>'+t.researcher+'</dd><dt>'+t.instLabel+'</dt><dd>KMI Pondok Modern Tazakka</dd>'+
   (m.ig?'<dt>'+t.igLabel+'</dt><dd><a dir="ltr" href="https://www.instagram.com/'+encodeURIComponent(m.ig)+'/" target="_blank" rel="noopener">@'+esc(m.ig)+'</a></dd>':'');
  $$(".lu-c").forEach(function(b,k){b.classList.toggle("on",k===cur);b.setAttribute("aria-current",k===cur?"true":"false");});
  ph.src=m.photo;ph.alt=m.name;ph.style.opacity=1;if(gl)gl.clear();
  mv.className="mover";void mv.offsetWidth;mv.classList.add("mo"+(cur+1));
  lu.setAttribute("data-m",cur+1);
  ["lnum","lplate","lcard"].forEach(function(id){retrig($("#"+id),"in");});
  var v=vids[cur];try{v.currentTime=0;}catch(e){}
  if(!paused&&!reduce)play(v);
  var nx=vids[(cur+1)%n];if(nx.preload!=="auto")nx.preload="auto";
 }
 function dur(){var d=vids[cur]&&vids[cur].duration;return isFinite(d)&&d>0?d*1000:FALLBACK;}
 function loop(now){
  raf=requestAnimationFrame(loop);
  if(!last)last=now;var dt=Math.min(now-last,200);last=now;
  var v=vids[cur],D=dur();
  if(!paused&&!document.hidden){
   elapsed=(v.readyState>=2&&!v.error&&!reduce)?v.currentTime*1000:elapsed+dt;
   if(elapsed>=D+400){go(cur+1);return;}
  }
  $("#lprog").style.transform="scaleX("+Math.min(1,elapsed/D)+")";
  if(gl&&v.readyState>=2&&(!drawn||!v.paused)){if(gl.draw(v)&&!drawn){drawn=true;ph.style.opacity=0;}}
 }
 $("#lp").addEventListener("click",function(){go(cur+(L==="ar"?1:-1));});
 $("#ln").addEventListener("click",function(){go(cur+(L==="ar"?-1:1));});
 $$(".lu-c").forEach(function(b){b.addEventListener("click",function(){go(parseInt(b.dataset.t,10));});});
 function setPause(v){paused=v;lu.classList.toggle("paused",v);$("#lpi").setAttribute("d",v?"M8 5v14l11-7z":"M7 5h4v14H7zM13 5h4v14h-4z");if(v)vids[cur].pause();else if(!reduce)play(vids[cur]);}
 $("#lpause").addEventListener("click",function(){setPause(!paused);});
 function key(e){if(e.target&&/input|select|textarea/i.test(e.target.tagName))return;if(e.key==="ArrowRight")go(cur+(L==="ar"?-1:1));if(e.key==="ArrowLeft")go(cur+(L==="ar"?1:-1));}
 addEventListener("keydown",key);
 function vis(){if(document.hidden){lu.classList.add("paused");vids[cur].pause();}else if(!paused){lu.classList.remove("paused");if(!reduce)play(vids[cur]);}}
 document.addEventListener("visibilitychange",vis);
 cleanup.push(function(){cancelAnimationFrame(raf);removeEventListener("keydown",key);document.removeEventListener("visibilitychange",vis);vids.forEach(function(v){v.pause();v.removeAttribute("src");v.load();});});
 go(0);raf=requestAnimationFrame(loop);
}
function galleryBehaviour(){
 var items=$$(".gi"),lb=$("#lb"),idx=0,vis=[];
 $$(".chips button").forEach(function(b){b.addEventListener("click",function(){$$(".chips button").forEach(function(x){x.classList.toggle("on",x===b);});items.forEach(function(g){g.classList.toggle("hide",b.dataset.f!=="all"&&g.dataset.c!==b.dataset.f);});});});
 function show(i){vis=items.filter(function(g){return !g.classList.contains("hide");});idx=(i+vis.length)%vis.length;var g=vis[idx];$("#lbi").src=g.querySelector("img").src;$("#lbi").alt=g.querySelector("img").alt;$("#lbc").textContent=g.querySelector("img").alt;lb.classList.add("open");}
 items.forEach(function(g){g.addEventListener("click",function(){vis=items.filter(function(x){return !x.classList.contains("hide");});show(vis.indexOf(g));});});
 function key(e){if(!lb.classList.contains("open"))return;if(e.key==="Escape")lb.classList.remove("open");if(e.key==="ArrowRight")show(idx+(L==="ar"?-1:1));if(e.key==="ArrowLeft")show(idx+(L==="ar"?1:-1));}
 addEventListener("keydown",key);cleanup.push(function(){removeEventListener("keydown",key);lb.classList.remove("open");});
}
function dashBehaviour(){
 drawRating($("#ch1"),L);drawErr($("#ch2"),L);drawDonut($("#ch3"),L);initGauge(L);
}
var AFTER={home:function(){counters();heroTicker();},article:articleBehaviour,gallery:galleryBehaviour,team:teamBehaviour,testi:function(){TESTI_BEHAVE(L,cleanup);},dash:function(){counters();dashBehaviour();}};

/* ---------- shell ---------- */
function chrome(){
 var t=T[L];
 root.lang=L;root.dir=t.dir;
 $("#brandSub").textContent=t.brandSub;
 $("#nav").innerHTML=ROUTES.map(function(r){return '<a href="#'+r+'" data-r="'+r+'">'+t.nav[r]+'</a>';}).join("");
 $$(".lang button").forEach(function(b){b.classList.toggle("on",b.dataset.l===L);});
 $("#footL").textContent=t.foot;$("#footR").textContent=t.footR;$("#partnerT").textContent=t.partnerT;
 var mk=$("#maskot");mk.querySelector("img").alt=t.mascotName;$("#mkb").textContent=(t.mascot&&t.mascot[R])||"";
 mk.classList.remove("say");void mk.offsetWidth;mk.classList.add("say");
 $$("#nav a").forEach(function(a){a.classList.toggle("on",a.dataset.r===R);a.addEventListener("click",function(){$("#nav").classList.remove("open");});});
}
function render(keepScroll){
 cleanup.forEach(function(f){f();});cleanup=[];
 chrome();
 app.innerHTML='<div class="page">'+PAGES[R]()+'</div>';
 if(!keepScroll)scrollTo(0,0);
 reveal();if(AFTER[R])AFTER[R]();
}
function route(){var h=(location.hash||"#home").slice(1);R=ROUTES.indexOf(h)>=0?h:"home";render();}
addEventListener("hashchange",route);
$$(".lang button").forEach(function(b){b.addEventListener("click",function(){L=b.dataset.l;try{localStorage.setItem("lang",L);}catch(e){}render(true);});});
$("#burger").addEventListener("click",function(){$("#nav").classList.toggle("open");});
$("#themeBtn").addEventListener("click",function(){var d=root.getAttribute("data-theme")?root.getAttribute("data-theme")==="dark":matchMedia("(prefers-color-scheme: dark)").matches;root.setAttribute("data-theme",d?"light":"dark");});
$("#maskot").addEventListener("click",function(){var m=$("#maskot");m.classList.toggle("say");});
$("#lbx").addEventListener("click",function(){$("#lb").classList.remove("open");});
$("#lb").addEventListener("click",function(e){if(e.target.id==="lb")$("#lb").classList.remove("open");});
addEventListener("scroll",function(){var h=document.documentElement;$("#progress").style.transform="scaleX("+(h.scrollTop/Math.max(1,h.scrollHeight-h.clientHeight))+")";},{passive:true});
route();
})();
