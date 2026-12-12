// Article skeleton: shared structure, text comes from TX[lang]
(function(){
var ROM=["I","II","III","IV","V","VI","VII"];
var REFS=[
["Kabi, J. N., Maina, C. W., Mharakurwa, E. T., and Mathenge, S. W., Low cost, LoRa based river water level data acquisition system, <i>HardwareX</i>, 14 (2023) e00414.","10.1016/j.ohx.2023.e00414"],
["Ramdansyah, N., Utami, S., and Ariwibowo, M. R., Design of LoRa-Based River and Reservoir Water Level Monitoring System Using Firebase at PDAM Bangodua Indramayu Branch, <i>Asian Journal of Engineering, Social and Health</i>, 4(9) (2025) 1575–1585.","10.46799/ajesh.v4i9.656"],
["Yapa, Y. M. R. N. T., Sooriyaarachchi, S. J., and De Silva, C. R., IoT-based river water level monitoring system using LoRa technology, <i>Proceedings of the ERU Symposium 2025</i> (2025) 20–21.","10.31705/ERU.2025.8"],
["Lazuardi, F. and Zulhelman, Implementasi Sistem IoT Berbasis LoRa dan ARIMA untuk Optimasi Distribusi Air Bersih [in Indonesian], <i>Elektrika</i>, 17(2) (2025).","10.26623/elektrika.v17i2.12654"],
["Rezkika, S. I., et al., Multi-LoRa-Based Automatic Drinking Water Transmission System, <i>Journal of Applied Informatics and Computing</i>, 10(3) (2026) 2520–2533.","10.30871/jaic.v10i3.12862"],
["Bullecer, B. A. S., Jabao, C. J. S., and Yahya, A., Remote Water Quality Monitoring System using Solar-Powered and Long-Range Communication, <i>Mindanao Journal of Science and Technology</i>, 23(2) (2025) 286–310.","10.61310/mjst.v23i2.2501"],
["Hauet, A., Morlot, T., and Daubagnan, L., Velocity profile and depth-averaged to surface velocity in natural streams: A review over a large sample of rivers, <i>E3S Web of Conferences</i>, 40 (2018) 06015.","10.1051/e3sconf/20184006015"],
["Welber, M., Le Coz, J., Laronne, J. B., Zolezzi, G., Zamler, D., Dramais, G., Hauet, A., and Salvaro, M., Field assessment of noncontact stream gauging using portable surface velocity radars (SVR), <i>Water Resources Research</i>, 52(2) (2016) 1108–1126.","10.1002/2015WR017906"],
["Susila, M. T. A., Firdaus, I. N., Chuzairi, M. F., and Rahmawati, D., Flood Early Warning System Prototype Based on Ultrasonic Sensor and Internet of Things, <i>Jurnal Rekayasa Elektrika</i>, 19(3) (2023).","10.17529/jre.v19i3.33147"],
["Imansyah, F., Kaji Terap Sistem Informasi Real Time Parameter Air Baku AMDK (Air Minum Dalam Kemasan) Berbasis Teknologi LoRa Gateway [in Indonesian], <i>Jurnal Abdi Insani</i>, 11(1) (2024) 204–217.","10.29303/abdiinsani.v11i1.1343"],
["Demir, F. and Sonmez, O., A Real-Time Water Level and Discharge Monitoring Station: A Case Study of the Sakarya River, <i>Applied Sciences</i>, 15(4) (2025) 1910.","10.3390/app15041910"],
["Kiang, J. E., Gazoorian, C., McMillan, H., Coxon, G., et al., A comparison of methods for streamflow uncertainty estimation, <i>Water Resources Research</i>, 54(10) (2018) 7149–7176.","10.1029/2018WR022708"],
["Stepenuck, K. F., Diebel, M., Smith, H., Anderson, I., and Wiseman, D., Surface velocity coefficients for discharge monitoring with a surface float method in shallow streams, <i>Journal of Hydrology</i>, 632 (2024) 130852.","10.1016/j.jhydrol.2024.130852"]];

var EQ1='h = H<sub>ref</sub> − d';
var EQ3='Q = a h<sup>b</sup> <small>@or</small> Q = a (h − h<sub>0</sub>)<sup>b</sup>';
var EQ4='v<sub>s</sub> = L / t';
var EQ5='Q = A × v = 1.80 × h × 0.85 v<sub>s</sub> <small>@u</small>';
var EQ6='Q = 2.8987 h<sup>2.0386</sup> <small>R² = 0.99963</small>';

var SK=[
 {id:"introduction",t:"tIntro",b:[["p","i1"],["p","i2"],["p","i3"],["p","i4"]]},
 {id:"literature",t:"tLit",b:[["h","l1h"],["p","l1a"],["eq",EQ1],["p","l1b"],["h","l2h"],["p","l2"],["h","l3h"],["p","l3a"],["eq",EQ3],["p","l3b"],["h","l4h"],["p","l4"]]},
 {id:"method",t:"tMeth",b:[["h","m1h"],["p","m1"],["h","m2h"],["p","m2"],["parts","f1"],["fig","node-site","f2","narrow",2],["fig","schematic","f3","",3],["h","m3h"],["p","m3a"],["eq",EQ4],["p","m3b"],["h","m4h"],["p","m4a"],["eq",EQ5],["p","m4b"],["h","m5h"],["p","m5"],["h","m6h"],["p","m6"]]},
 {id:"results",t:"tRes",b:[["h","r1h"],["p","r1"],["tab1"],["h","r2h"],["p","r2a"],["eq",EQ6],["p","r2b"],["fig","rating-curve","f4","mid",4],["p","r2c"],["calc"],["h","r3h"],["p","r3"],["tab2"],["h","r4h"],["p","r4"],["h","r5h"],["p","r5a"],["p","r5b"],["h","r6h"],["p","r6"],["fig","dashboard","f5","mid",5],["h","r7h"],["p","r7"]]},
 {id:"conclusion",t:"tConc",b:[["p","c1"],["p","c2"]]}
];
var PARTS=[["c-sensor","(a) JSN-SR04T"],["c-esp32","(b) ESP32-C3"],["c-lora","(c) E220-400T22D"],["c-cell","(d) 18650"],["c-tp4056","(e) TP4056"],["c-solar","(f) 6 Wp"]];

function tab1(x){
 var rows=window.FLOAT.slice();
 // original order of the paper
 var order=[[30,9.2],[34,8.1],[27,10.3],[31,8.9],[36,7.6],[29,9.6],[33,8.4],[26,10.6],[32,8.6],[28,9.9]];
 var map={};rows.forEach(function(r){map[r[0]]=r;});
 var vs=[.5435,.6173,.4854,.5618,.6579,.5208,.5952,.4717,.5814,.5051],
     v=[.4620,.5247,.4126,.4775,.5592,.4427,.5060,.4009,.4942,.4293],
     qm=[.2495,.3211,.2005,.2665,.3624,.2311,.3005,.1876,.2847,.2164];
 var h='<div class="tblwrap"><table><thead><tr>'+x.th1.map(function(c){return'<th>'+c+'</th>';}).join('')+'</tr></thead><tbody>';
 order.forEach(function(o,i){h+='<tr><td>'+(i+1)+'</td><td>'+o[0]+'</td><td>'+o[1]+'</td><td>'+vs[i].toFixed(4)+'</td><td>'+v[i].toFixed(4)+'</td><td>'+qm[i].toFixed(4)+'</td><td>'+map[o[0]][2].toFixed(1)+'</td></tr>';});
 return h+'</tbody><tfoot><tr><td>'+x.mean+'</td><td>30.6</td><td>–</td><td>0.5540</td><td>0.4709</td><td>0.2620</td><td>262.0</td></tr></tfoot></table></div>';
}
function tab2(x){
 var h='<div class="tblwrap"><table><thead><tr>'+x.th2.map(function(c){return'<th>'+c+'</th>';}).join('')+'</tr></thead><tbody>';
 window.SENSOR.forEach(function(r,i){var d=Math.abs(r[1]-r[0]);h+='<tr><td>'+(i+1)+'</td><td>'+r[0].toFixed(1)+'</td><td>'+r[1].toFixed(1)+'</td><td>'+d.toFixed(1)+'</td><td>'+r[2].toFixed(2)+'</td></tr>';});
 return h+'</tbody><tfoot><tr><td>'+x.mean+'</td><td></td><td></td><td></td><td>1.69</td></tr></tfoot></table></div>';
}

window.articleTOC=function(L){var x=TX[L];return [["abstract",x.abstractT]].concat(SK.map(function(s){return[s.id,x[s.t]];})).concat([["references",x.tRef]]);};

window.renderArticle=function(L){
 var x=TX[L],H='';
 H+='<section id="abstract"><div class="abs"><p class="chap">'+x.abstractT+'</p><p>'+x.abs+'</p><ul class="chips" aria-label="'+x.kw+'">'+x.kws.map(function(k){return'<li>'+k+'</li>';}).join('')+'</ul></div></section>';
 SK.forEach(function(s,si){
  H+='<section id="'+s.id+'"><p class="chap">'+x.chapW+' '+(si+1)+'</p><h2>'+x[s.t]+'</h2>';
  var hn=0;
  s.b.forEach(function(b){
   var k=b[0];
   if(k==='p')H+='<p>'+x[b[1]]+'</p>';
   else if(k==='h')H+='<h3><span class="num">'+ROM[hn++]+'</span>'+x[b[1]]+'</h3>';
   else if(k==='eq')H+='<div class="eq" dir="ltr">'+b[1].replace('@or',x.l3or).replace('@u',x.m4u)+'</div>';
   else if(k==='parts')H+='<figure><div class="parts">'+PARTS.map(function(p){return'<figure class="part"><img src="img/'+p[0]+'.jpg" alt="'+p[1]+'" loading="lazy"><figcaption>'+p[1]+'</figcaption></figure>';}).join('')+'</div><figcaption><b>'+x.fig+' 1.</b> '+x[b[1]]+'</figcaption></figure>';
   else if(k==='fig')H+='<figure class="fig '+b[3]+'"><img src="img/'+b[1]+'.jpg" alt="'+x[b[2]].replace(/"/g,'')+'" loading="lazy"><figcaption><b>'+x.fig+' '+b[4]+'.</b> '+x[b[2]]+'</figcaption></figure>';
   else if(k==='tab1')H+='<figure><p class="cap-t"><b>'+x.tab1+'</b> '+x.t1+'</p>'+tab1(x)+'</figure>';
   else if(k==='tab2')H+='<figure><p class="cap-t"><b>'+x.tab2+'</b> '+x.t2+'</p>'+tab2(x)+'</figure>';
   else if(k==='calc')H+=window.gaugeHTML(L);
  });
  H+='</section>';
 });
 H+='<section id="references"><p class="chap">'+x.tRef+'</p><h2>'+x.tRef+'</h2><ol class="refs">'+REFS.map(function(r){return'<li><span>'+r[0]+' <a href="https://doi.org/'+r[1]+'" target="_blank" rel="noopener">https://doi.org/'+r[1]+'</a></span></li>';}).join('')+'</ol></section>';
 return H;
};
})();
