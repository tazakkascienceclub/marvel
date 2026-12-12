// Gauge (animated tank) + dashboard charts, plain SVG
(function(){
var NS="http://www.w3.org/2000/svg";
function $(s,r){return (r||document).querySelector(s);}
function f1(n,L){var s=n.toFixed(1);return L==='id'?s.replace('.',','):s;}

window.gaugeHTML=function(L){
 var t=T[L];
 return '<div class="calc"><h4>'+t.dGauge+'</h4>'+
 '<svg class="tank" viewBox="0 0 150 210" aria-hidden="true"><defs><clipPath id="tk"><rect x="20" y="10" width="110" height="190" rx="10"/></clipPath>'+
 '<linearGradient id="wg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2fc4d8"/><stop offset="1" stop-color="#0f6b8e"/></linearGradient></defs>'+
 '<rect x="20" y="10" width="110" height="190" rx="10" fill="var(--soft)" stroke="var(--line)" stroke-width="2"/>'+
 '<g clip-path="url(#tk)"><rect id="gband" x="20" width="110" fill="var(--gold)" opacity=".18"/>'+
 '<g id="gwater" style="transition:transform .5s cubic-bezier(.2,.8,.2,1)"><g style="animation:wave 3.2s linear infinite"><path d="M0 6 q15 -8 30 0 t30 0 t30 0 t30 0 t30 0 t30 0 t30 0 t30 0 t30 0 t30 0 v300 h-300z" fill="url(#wg)" opacity=".92"/></g></g></g>'+
 '<g id="gticks" font-size="9" fill="var(--muted)"></g></svg>'+
 '<div><label for="lvl">'+t.gLvl+' (cm)</label><input id="lvl" type="range" min="15" max="50" step="0.5" value="30">'+
 '<div class="res"><div><small>'+t.gLvl+'</small><output id="oh"></output></div><div><small>'+t.gQ+'</small><output id="oq"></output></div></div>'+
 '<p class="warn" id="owarn"></p></div></div>';
};
window.initGauge=function(L){
 var r=$('#lvl');if(!r)return;var t=T[L];
 var Y0=200,Y1=10,MAX=55; // tank y range for 0..55 cm
 function y(h){return Y0-(Y0-Y1)*h/MAX;}
 var tk=$('#gticks');
 [10,26,36,50].forEach(function(v){var l=document.createElementNS(NS,'text');l.setAttribute('x','134');l.setAttribute('y',y(v)+3);l.textContent=v;tk.appendChild(l);
  var ln=document.createElementNS(NS,'line');ln.setAttribute('x1','124');ln.setAttribute('x2','130');ln.setAttribute('y1',y(v));ln.setAttribute('y2',y(v));ln.setAttribute('stroke','var(--muted)');tk.appendChild(ln);});
 var band=$('#gband');band.setAttribute('y',y(36));band.setAttribute('height',y(26)-y(36));
 var water=$('#gwater'),oh=$('#oh'),oq=$('#oq'),w=$('#owarn');
 function upd(){
  var h=parseFloat(r.value),q=QFIT(h);
  water.style.transform='translateY('+y(h)+'px)';
  oh.textContent=f1(h,L)+' cm';oq.textContent=f1(q,L)+' L/s';
  var ok=h>=26&&h<=36;w.className='warn'+(ok?'':' out');w.textContent=ok?t.gOk:t.gOut;
 }
 r.addEventListener('input',upd);upd();
};

// ---------- dashboard ----------
function el(n,a,p){var e=document.createElementNS(NS,n);for(var k in a)e.setAttribute(k,a[k]);if(p)p.appendChild(e);return e;}
function tip(e,txt){
 var d=$('#tip');
 e.addEventListener('mousemove',function(ev){d.textContent=txt;d.style.opacity=1;d.style.left=(ev.clientX+14)+'px';d.style.top=(ev.clientY+14)+'px';});
 e.addEventListener('mouseleave',function(){d.style.opacity=0;});
 e.addEventListener('focus',function(){var b=e.getBoundingClientRect();d.textContent=txt;d.style.opacity=1;d.style.left=b.left+'px';d.style.top=(b.top-36)+'px';});
 e.addEventListener('blur',function(){d.style.opacity=0;});
}
window.drawRating=function(host,L){
 var W=640,H=360,m={l:54,r:18,t:16,b:44},x0=25,x1=37,y0=175,y1=375;
 var sx=function(v){return m.l+(v-x0)/(x1-x0)*(W-m.l-m.r);},sy=function(v){return H-m.b-(v-y0)/(y1-y0)*(H-m.t-m.b);};
 var s=el('svg',{viewBox:'0 0 '+W+' '+H,class:'chart',role:'img','aria-label':T[L].dRate});host.appendChild(s);
 [200,250,300,350].forEach(function(v){el('line',{x1:m.l,x2:W-m.r,y1:sy(v),y2:sy(v),class:'grid'},s);var t=el('text',{x:m.l-8,y:sy(v)+4,'text-anchor':'end'},s);t.textContent=v;});
 for(var v=26;v<=36;v+=2){var t=el('text',{x:sx(v),y:H-m.b+20,'text-anchor':'middle'},s);t.textContent=v;}
 var tx=el('text',{x:(m.l+W-m.r)/2,y:H-6,'text-anchor':'middle'},s);tx.textContent='h (cm)';
 var ty=el('text',{x:14,y:H/2,'text-anchor':'middle',transform:'rotate(-90 14 '+H/2+')'},s);ty.textContent='Q (L/s)';
 var d='';for(var h=26;h<=36.001;h+=.25){d+=(d?'L':'M')+sx(h).toFixed(1)+' '+sy(QFIT(h)).toFixed(1);}
 var p=el('path',{d:d,fill:'none',stroke:'var(--brand)','stroke-width':3,'stroke-linecap':'round',class:'draw'},s);
 var len=p.getTotalLength();p.style.setProperty('--len',len);p.setAttribute('stroke-dasharray',len);
 FLOAT.forEach(function(r,i){var c=el('circle',{cx:sx(r[0]),cy:sy(r[2]),r:6,fill:'var(--brand2)',stroke:'var(--surface)','stroke-width':2,class:'dot',tabindex:0,style:'animation-delay:'+(.5+i*.1)+'s'},s);
  tip(c,'h = '+r[0]+' cm · Q = '+f1(r[2],L)+' L/s · t = '+f1(r[1],L)+' s');});
};
window.drawErr=function(host,L){
 var W=640,H=320,m={l:44,r:14,t:16,b:42},ymax=3.5;
 var sy=function(v){return H-m.b-v/ymax*(H-m.t-m.b);};
 var s=el('svg',{viewBox:'0 0 '+W+' '+H,class:'chart',role:'img','aria-label':T[L].dErr});host.appendChild(s);
 [0,1,2,3].forEach(function(v){el('line',{x1:m.l,x2:W-m.r,y1:sy(v),y2:sy(v),class:'grid'},s);var t=el('text',{x:m.l-8,y:sy(v)+4,'text-anchor':'end'},s);t.textContent=v+'%';});
 var bw=(W-m.l-m.r)/SENSOR.length;
 SENSOR.forEach(function(r,i){var x=m.l+i*bw+bw*.18,w=bw*.64,hh=r[2]/ymax*(H-m.t-m.b);
  var b=el('rect',{x:x,y:sy(r[2]),width:w,height:hh,rx:6,fill:r[2]>1.69?'var(--brand2)':'var(--brand)',class:'bar-r',tabindex:0,style:'animation-delay:'+(i*.07)+'s'},s);
  tip(b,r[0]+' cm → sensor '+f1(r[1],L)+' cm · '+r[2].toFixed(2).replace(L==='id'?'.':'x',',')+'%');
  var t=el('text',{x:x+w/2,y:H-m.b+20,'text-anchor':'middle'},s);t.textContent=r[0];});
 el('line',{x1:m.l,x2:W-m.r,y1:sy(1.69),y2:sy(1.69),stroke:'var(--gold)','stroke-width':2,'stroke-dasharray':'6 5'},s);
 var t=el('text',{x:W-m.r,y:sy(1.69)-7,'text-anchor':'end',style:'fill:var(--gold);font-weight:700'},s);t.textContent='MAPE 1.69%';
 var tx=el('text',{x:(m.l+W-m.r)/2,y:H-4,'text-anchor':'middle'},s);tx.textContent='cm';
};
window.drawDonut=function(host,L){
 var C=2*Math.PI*60,t=T[L];
 host.innerHTML='<svg class="donut" viewBox="0 0 150 150" role="img" aria-label="PDR 92%"><circle cx="75" cy="75" r="60" stroke="var(--warn)" opacity=".85"/><circle id="dg" cx="75" cy="75" r="60" stroke="var(--brand)" stroke-linecap="round" stroke-dasharray="0 '+C+'" style="transition:stroke-dasharray 1.6s .3s cubic-bezier(.2,.8,.2,1)"/></svg>'+
 '<div><div class="stat" style="box-shadow:none;padding:0;border:0;background:none"><div class="n">92<small>%</small></div></div><div class="legend"><span><i style="background:var(--brand)"></i>'+t.got+' 92</span><span><i style="background:var(--warn)"></i>'+t.lost+' 8</span></div></div>';
 requestAnimationFrame(function(){requestAnimationFrame(function(){var g=host.querySelector('#dg');if(g)g.setAttribute('stroke-dasharray',(C*.92)+' '+C);});});
};
})();
