/* Testimoni pengunjung lewat Supabase (REST, tanpa library).
   "key" adalah kunci publishable (publik, aman di browser). JANGAN pernah memakai service_role / secret key.
   Keamanan diatur oleh RLS di supabase/marvel.sql: pengunjung hanya bisa mengirim (status "menunggu")
   dan hanya bisa membaca testimoni yang sudah "disetujui". */
(function(){
var SB={url:"https://rxfmwgubbmwlyxeefbdk.supabase.co",key:"sb_publishable_NY_Xxj-ag2977RnU194btQ_b7dik8Q_",table:"marvel_testimoni"};
function sbReq(q,opt){
 opt=opt||{};var h={apikey:SB.key,"Content-Type":"application/json"};for(var k in opt.headers||{})h[k]=opt.headers[k];
 return fetch(SB.url+"/rest/v1/"+q,{method:opt.method||"GET",headers:h,body:opt.body}).then(function(r){
  if(!r.ok)return r.json().catch(function(){return {};}).then(function(j){throw new Error(j.message||("HTTP "+r.status));});
  return r.text().then(function(t){return t?JSON.parse(t):null;});
 });
}
var S={
id:{nav:"Testimoni",kick:"Testimoni",h:"Kata pengunjung",lead:"Sudah melihat hasil penelitian kami? Tinggalkan kesan Anda. Testimoni tampil setelah diperiksa tim kami.",
 fT:"Tulis testimoni Anda",name:"Nama",namePh:"Nama Anda",role:"Anda adalah",roles:["Pengunjung","Santri","Wali santri","Guru / ustadz","Alumni","Tamu / juri"],
 txPh:"Tulis kesan, saran, atau pendapat Anda tentang penelitian ini…",send:"Kirim testimoni",sending:"Mengirim…",
 thanks:"Terima kasih! Testimoni Anda sudah diterima dan akan tampil setelah disetujui.",
 needName:"Nama minimal 2 huruf.",needText:"Testimoni minimal 10 huruf.",fail:"Gagal mengirim: ",
 loading:"Memuat testimoni…",slow:"Testimoni belum bisa dimuat. Periksa koneksi Anda lalu muat ulang halaman.",empty:"Belum ada testimoni yang ditampilkan. Jadilah yang pertama.",count:"testimoni",
 priv:"Nama dan isi testimoni akan tampil untuk umum. Jangan menulis data pribadi."},
en:{nav:"Testimonials",kick:"Testimonials",h:"What visitors say",lead:"Seen our research results? Leave your impression. Testimonials appear after our team reviews them.",
 fT:"Write your testimonial",name:"Name",namePh:"Your name",role:"You are a",roles:["Visitor","Student","Parent","Teacher","Alumnus","Guest / judge"],
 txPh:"Share your impression, suggestion or opinion about this research…",send:"Send testimonial",sending:"Sending…",
 thanks:"Thank you! Your testimonial was received and will appear once approved.",
 needName:"Your name needs at least 2 letters.",needText:"Your testimonial needs at least 10 characters.",fail:"Could not send: ",
 loading:"Loading testimonials…",slow:"Testimonials could not be loaded. Check your connection and reload the page.",empty:"No testimonials shown yet. Be the first.",count:"testimonials",
 priv:"Your name and testimonial will be public. Do not include personal data."},
ar:{nav:"الآراء",kick:"الآراء",h:"ماذا يقول الزوار",lead:"هل اطلعتم على نتائج بحثنا؟ اتركوا انطباعكم. تظهر الآراء بعد مراجعة فريقنا لها.",
 fT:"اكتب رأيك",name:"الاسم",namePh:"اسمك",role:"أنت",roles:["زائر","طالب","وليّ أمر","معلّم","خرّيج","ضيف / محكّم"],
 txPh:"شارك انطباعك أو اقتراحك أو رأيك في هذا البحث…",send:"إرسال الرأي",sending:"جارٍ الإرسال…",
 thanks:"شكرًا لك! وصل رأيك وسيظهر بعد الموافقة عليه.",
 needName:"يجب أن يتكون الاسم من حرفين على الأقل.",needText:"يجب أن يتكون الرأي من 10 أحرف على الأقل.",fail:"تعذّر الإرسال: ",
 loading:"جارٍ تحميل الآراء…",slow:"تعذّر تحميل الآراء. تحقق من اتصالك ثم أعد تحميل الصفحة.",empty:"لا توجد آراء معروضة بعد. كن الأول.",count:"رأي",
 priv:"سيظهر اسمك ورأيك للجميع. لا تكتب بيانات شخصية."}
};
["id","en","ar"].forEach(function(l){window.T[l].tm=S[l];window.T[l].nav.testi=S[l].nav;});

window.TESTI_PAGE=function(L){
 var s=T[L].tm;
 var roles=s.roles.map(function(r,i){return '<option value="'+i+'">'+r+'</option>';}).join('');
 return '<div class="wrap"><div class="pagehead"><p class="kick">'+s.kick+'</p><h1>'+s.h+'</h1><p class="lead">'+s.lead+'</p></div>'+
 '<div class="tgrid"><form class="panel tform" id="tform" novalidate><h3>'+s.fT+'</h3>'+
 '<label class="tl" for="tname">'+s.name+'</label><input id="tname" class="ti" maxlength="60" autocomplete="name" placeholder="'+s.namePh+'">'+
 '<label class="tl" for="trole">'+s.role+'</label><select id="trole" class="ti">'+roles+'</select>'+
 '<textarea id="ttext" class="ti" rows="6" maxlength="600" placeholder="'+s.txPh+'" style="margin-top:14px"></textarea><div class="tcnt"><span id="tcnt">0</span>/600</div>'+
 '<button type="submit" class="btn sm s tsend" id="tsend">'+s.send+'</button><p class="tmsg" id="tmsg" role="status" aria-live="polite"></p><p class="sub" style="margin:8px 0 0">'+s.priv+'</p></form>'+
 '<section><div class="tcount" id="tcount"></div><div class="tlist" id="tlist"><p class="sub">'+s.loading+'</p></div></section></div></div>';
};

window.TESTI_BEHAVE=function(L,cleanup){
 var s=T[L].tm,$=function(x){return document.querySelector(x);};
 var form=$("#tform"),msg=$("#tmsg"),list=$("#tlist"),send=$("#tsend"),dead=false,busy=false;
 cleanup.push(function(){dead=true;});
 function el(tag,cls,txt){var e=document.createElement(tag);if(cls)e.className=cls;if(txt!=null)e.textContent=txt;return e;}
 function setMsg(t,bad){msg.textContent=t||"";msg.className="tmsg"+(bad?" bad":(t?" ok":""));}
 $("#ttext").addEventListener("input",function(e){$("#tcnt").textContent=e.target.value.length;});
 function dateStr(ts){try{return new Date(ts).toLocaleDateString(L==="id"?"id-ID":L==="ar"?"ar":"en-GB",{day:"numeric",month:"short",year:"numeric"});}catch(e){return "";}}
 function card(d){
  var c=el("article","tc"),h=el("div","th"),av=el("span","av",(d.nama||"?").trim().charAt(0).toUpperCase());
  var w=el("div","tw");w.appendChild(el("b","",d.nama||"—"));
  w.appendChild(el("small","",(s.roles[Number(d.peran)]||s.roles[0])+" · "+dateStr(d.created_at)));
  h.appendChild(av);h.appendChild(w);c.appendChild(h);
  var p=el("p","tt",d.pesan);p.dir="auto";c.appendChild(p);
  return c;
 }
 function load(){
  sbReq(SB.table+"?select=id,nama,peran,pesan,bahasa,created_at&order=created_at.desc&limit=100").then(function(rows){
   if(dead)return;rows=rows||[];list.textContent="";
   $("#tcount").textContent=rows.length?rows.length+" "+s.count:"";
   if(!rows.length){list.appendChild(el("p","sub",s.empty));return;}
   rows.forEach(function(d){list.appendChild(card(d));});
  }).catch(function(){if(dead)return;list.textContent="";list.appendChild(el("p","sub",s.slow));});
 }
 form.addEventListener("submit",function(e){
  e.preventDefault();if(busy)return;
  var name=$("#tname").value.trim(),text=$("#ttext").value.trim();
  if(name.length<2){setMsg(s.needName,true);$("#tname").focus();return;}
  if(text.length<10){setMsg(s.needText,true);$("#ttext").focus();return;}
  busy=true;send.disabled=true;send.textContent=s.sending;setMsg("");
  sbReq(SB.table,{method:"POST",headers:{Prefer:"return=minimal"},body:JSON.stringify({nama:name,peran:parseInt($("#trole").value,10)||0,pesan:text.slice(0,600),bahasa:L})}).then(function(){
   if(dead)return;setMsg(s.thanks);$("#ttext").value="";$("#tcnt").textContent="0";
  }).catch(function(err){if(!dead)setMsg(s.fail+(err.message||err),true);}).then(function(){busy=false;if(!dead){send.disabled=false;send.textContent=s.send;}});
 });
 load();
};
})();
