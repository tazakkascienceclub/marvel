/* Testimoni pengunjung lewat Supabase (REST, tanpa library).
   "key" adalah kunci publishable (publik, aman di browser). JANGAN pernah memakai service_role / secret key.
   Keamanan diatur oleh RLS di supabase/marvel.sql: kiriman pengunjung otomatis berstatus "disetujui"
   (trigger di Supabase), dan pengunjung hanya bisa membaca testimoni "disetujui". */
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
id:{
 tabs:["Teks","Video","Suara"],mT:"Video atau rekaman suara",rec:"Rekam",stop:"Berhenti",pick:"Pilih berkas",redo:"Hapus",recOn:"Merekam",
 vHint:"Rekam langsung (maks. 60 detik) atau pilih berkas video. Maks. 15 MB.",aHint:"Rekam suara langsung (maks. 90 detik) atau pilih berkas audio. Maks. 15 MB.",
 noCam:"Kamera atau mikrofon tidak bisa dibuka. Izinkan akses di browser, atau pilih berkas.",tooBig:"Berkas terlalu besar (maks. 15 MB).",needMedia:"Rekam atau pilih berkas dulu.",
 capPh:"Keterangan singkat (opsional)",uploading:"Mengunggah…",vLab:"Video",aLab:"Suara",
 nav:"Testimoni",kick:"Testimoni",h:"Kata pengunjung",lead:"Sudah melihat hasil penelitian kami? Tinggalkan kesan Anda lewat tulisan, video, atau rekaman suara. Testimoni Anda langsung tampil setelah dikirim.",
 fT:"Tulis testimoni Anda",name:"Nama",namePh:"Nama Anda",role:"Anda adalah",roles:["Pengunjung","Santri","Wali santri","Guru / ustadz","Alumni","Tamu / juri"],
 txPh:"Tulis kesan, saran, atau pendapat Anda tentang penelitian ini…",send:"Kirim testimoni",sending:"Mengirim…",
 thanks:"Terima kasih! Testimoni Anda sudah terkirim dan langsung tampil.",
 needName:"Nama minimal 2 huruf.",needText:"Testimoni minimal 10 huruf.",fail:"Gagal mengirim: ",
 loading:"Memuat testimoni…",slow:"Testimoni belum bisa dimuat. Periksa koneksi Anda lalu muat ulang halaman.",empty:"Belum ada testimoni yang ditampilkan. Jadilah yang pertama.",count:"testimoni",
 priv:"Nama dan isi testimoni akan tampil untuk umum. Jangan menulis data pribadi."},
en:{
 tabs:["Text","Video","Voice"],mT:"Video or voice recording",rec:"Record",stop:"Stop",pick:"Choose file",redo:"Remove",recOn:"Recording",
 vHint:"Record now (up to 60 seconds) or choose a video file. Max 15 MB.",aHint:"Record your voice now (up to 90 seconds) or choose an audio file. Max 15 MB.",
 noCam:"The camera or microphone could not be opened. Allow access in your browser, or choose a file.",tooBig:"The file is too large (max 15 MB).",needMedia:"Record or choose a file first.",
 capPh:"Short caption (optional)",uploading:"Uploading…",vLab:"Video",aLab:"Voice",
 nav:"Testimonials",kick:"Testimonials",h:"What visitors say",lead:"Seen our research results? Leave your impression in writing, on video or as a voice recording. Your testimonial appears right after you send it.",
 fT:"Write your testimonial",name:"Name",namePh:"Your name",role:"You are a",roles:["Visitor","Student","Parent","Teacher","Alumnus","Guest / judge"],
 txPh:"Share your impression, suggestion or opinion about this research…",send:"Send testimonial",sending:"Sending…",
 thanks:"Thank you! Your testimonial was sent and is shown right away.",
 needName:"Your name needs at least 2 letters.",needText:"Your testimonial needs at least 10 characters.",fail:"Could not send: ",
 loading:"Loading testimonials…",slow:"Testimonials could not be loaded. Check your connection and reload the page.",empty:"No testimonials shown yet. Be the first.",count:"testimonials",
 priv:"Your name and testimonial will be public. Do not include personal data."},
ar:{
 tabs:["نص","فيديو","صوت"],mT:"فيديو أو تسجيل صوتي",rec:"تسجيل",stop:"إيقاف",pick:"اختيار ملف",redo:"حذف",recOn:"جارٍ التسجيل",
 vHint:"سجّل الآن (حتى 60 ثانية) أو اختر ملف فيديو. الحد الأقصى 15 ميغابايت.",aHint:"سجّل صوتك الآن (حتى 90 ثانية) أو اختر ملفًا صوتيًا. الحد الأقصى 15 ميغابايت.",
 noCam:"تعذّر فتح الكاميرا أو الميكروفون. اسمح بالوصول في المتصفح أو اختر ملفًا.",tooBig:"الملف كبير جدًا (الحد الأقصى 15 ميغابايت).",needMedia:"سجّل أو اختر ملفًا أولًا.",
 capPh:"تعليق قصير (اختياري)",uploading:"جارٍ الرفع…",vLab:"فيديو",aLab:"صوت",
 nav:"الآراء",kick:"الآراء",h:"ماذا يقول الزوار",lead:"هل اطلعتم على نتائج بحثنا؟ اتركوا انطباعكم كتابةً أو بالفيديو أو بتسجيل صوتي. يظهر رأيك مباشرة بعد إرساله.",
 fT:"اكتب رأيك",name:"الاسم",namePh:"اسمك",role:"أنت",roles:["زائر","طالب","وليّ أمر","معلّم","خرّيج","ضيف / محكّم"],
 txPh:"شارك انطباعك أو اقتراحك أو رأيك في هذا البحث…",send:"إرسال الرأي",sending:"جارٍ الإرسال…",
 thanks:"شكرًا لك! وصل رأيك وهو يظهر الآن مباشرة.",
 needName:"يجب أن يتكون الاسم من حرفين على الأقل.",needText:"يجب أن يتكون الرأي من 10 أحرف على الأقل.",fail:"تعذّر الإرسال: ",
 loading:"جارٍ تحميل الآراء…",slow:"تعذّر تحميل الآراء. تحقق من اتصالك ثم أعد تحميل الصفحة.",empty:"لا توجد آراء معروضة بعد. كن الأول.",count:"رأي",
 priv:"سيظهر اسمك ورأيك للجميع. لا تكتب بيانات شخصية."}
};
["id","en","ar"].forEach(function(l){window.T[l].tm=S[l];window.T[l].nav.testi=S[l].nav;});

window.TESTI_PAGE=function(L){
 var s=T[L].tm;
 var roles=s.roles.map(function(r,i){return '<option value="'+i+'">'+r+'</option>';}).join('');
 var ico=['<path d="M4 6h16M4 12h16M4 18h10"/>','<rect x="3" y="6" width="13" height="12" rx="2"/><path d="m16 10 5-3v10l-5-3z"/>','<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>'];
 var tabs=s.tabs.map(function(t,i){return '<button type="button" data-m="'+i+'" class="'+(i?'':'on')+'"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">'+ico[i]+'</svg> '+t+'</button>';}).join('');
 return '<div class="wrap"><div class="pagehead"><p class="kick">'+s.kick+'</p><h1>'+s.h+'</h1><p class="lead">'+s.lead+'</p></div>'+
 '<div class="tgrid"><form class="panel tform" id="tform" novalidate><h3>'+s.fT+'</h3>'+
 '<label class="tl" for="tname">'+s.name+'</label><input id="tname" class="ti" maxlength="60" autocomplete="name" placeholder="'+s.namePh+'">'+
 '<label class="tl" for="trole">'+s.role+'</label><select id="trole" class="ti">'+roles+'</select>'+
 '<div class="ttabs" role="tablist" id="ttabs">'+tabs+'</div>'+
 '<div id="tmedia" hidden><p class="sub" id="thint" style="margin:0 0 10px"></p>'+
 '<div class="vbox" id="tbox" hidden><video id="tlive" playsinline muted></video><audio id="taud" controls hidden></audio><span class="rec" id="trec" hidden><i></i><span>'+s.recOn+'</span> <b id="tsec">0</b>s</span></div>'+
 '<div class="vbtn"><button type="button" class="btn sm p" id="trecb">'+s.rec+'</button><button type="button" class="btn sm o" id="tpick">'+s.pick+'</button><button type="button" class="btn sm o" id="tdel" hidden>'+s.redo+'</button></div>'+
 '<input type="file" id="tfile" hidden></div>'+
 '<textarea id="ttext" class="ti" rows="6" maxlength="600" placeholder="'+s.txPh+'" style="margin-top:14px"></textarea><div class="tcnt"><span id="tcnt">0</span>/600</div>'+
 '<button type="submit" class="btn sm s tsend" id="tsend">'+s.send+'</button><p class="tmsg" id="tmsg" role="status" aria-live="polite"></p><p class="sub" style="margin:8px 0 0">'+s.priv+'</p></form>'+
 '<section><div class="tcount" id="tcount"></div><div class="tlist" id="tlist"><p class="sub">'+s.loading+'</p></div></section></div></div>';
};

var MAXB=15*1024*1024,BUCKET="marvel-media";
function uuid(){if(window.crypto&&crypto.randomUUID)return crypto.randomUUID();return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g,function(c){var r=Math.random()*16|0;return (c==="x"?r:(r&3|8)).toString(16);});}
function extOf(type,name){
 var m=(name||"").toLowerCase().match(/\.(mp4|webm|mov|ogg|m4a|mp3|wav|aac)$/);if(m)return m[1];
 type=(type||"").toLowerCase();
 if(type.indexOf("quicktime")>=0)return "mov";if(type.indexOf("webm")>=0)return "webm";if(type.indexOf("ogg")>=0)return "ogg";
 if(type.indexOf("mpeg")>=0)return "mp3";if(type.indexOf("wav")>=0)return "wav";if(type.indexOf("aac")>=0)return "aac";
 if(type.indexOf("audio/mp4")>=0||type.indexOf("m4a")>=0)return "m4a";return "mp4";
}
var MIME={mp4:"video/mp4",webm:"video/webm",mov:"video/quicktime",ogg:"audio/ogg",m4a:"audio/mp4",mp3:"audio/mpeg",wav:"audio/wav",aac:"audio/aac"};
function upload(blob,kind){
 var ext=extOf(blob.type,blob.name),name=uuid()+"."+ext,type=blob.type||MIME[ext];
 if(kind==="suara"&&ext==="webm")type="audio/webm";if(kind==="suara"&&ext==="mp4"){ext="m4a";name=name.replace(/mp4$/,"m4a");type="audio/mp4";}
 if(kind==="video"&&type.indexOf("audio/")===0)type=MIME[ext]||"video/mp4";
 return fetch(SB.url+"/storage/v1/object/"+BUCKET+"/"+name,{method:"POST",headers:{apikey:SB.key,"Content-Type":type,"x-upsert":"false","cache-control":"3600"},body:blob}).then(function(r){
  if(!r.ok)return r.json().catch(function(){return {};}).then(function(j){throw new Error(j.message||j.error||("HTTP "+r.status));});
  return name;
 });
}
function signUrl(name){
 return fetch(SB.url+"/storage/v1/object/sign/"+BUCKET+"/"+name,{method:"POST",headers:{apikey:SB.key,"Content-Type":"application/json"},body:JSON.stringify({expiresIn:21600})}).then(function(r){return r.ok?r.json():null;}).then(function(j){return j&&j.signedURL?SB.url+"/storage/v1"+j.signedURL:null;});
}

window.TESTI_BEHAVE=function(L,cleanup){
 var s=T[L].tm,$=function(x){return document.querySelector(x);};
 var form=$("#tform"),msg=$("#tmsg"),list=$("#tlist"),send=$("#tsend"),dead=false,busy=false;
 var mode=0,blob=null,stream=null,rec=null,tick=0,objUrl=null;
 var live=$("#tlive"),aud=$("#taud"),box=$("#tbox"),recb=$("#trecb"),del=$("#tdel"),file=$("#tfile");
 function stopStream(){if(stream){stream.getTracks().forEach(function(t){t.stop();});stream=null;}live.srcObject=null;}
 function stopRec(){if(rec&&rec.state!=="inactive")rec.stop();clearInterval(tick);$("#trec").hidden=true;recb.textContent=s.rec;}
 function clearMedia(){stopRec();stopStream();blob=null;if(objUrl){URL.revokeObjectURL(objUrl);objUrl=null;}live.removeAttribute("src");live.load();aud.removeAttribute("src");aud.hidden=true;live.hidden=false;box.hidden=true;del.hidden=true;}
 cleanup.push(function(){dead=true;clearMedia();});
 function el(tag,cls,txt){var e=document.createElement(tag);if(cls)e.className=cls;if(txt!=null)e.textContent=txt;return e;}
 function setMsg(t,bad){msg.textContent=t||"";msg.className="tmsg"+(bad?" bad":(t?" ok":""));}
 function showBlob(b){
  blob=b;if(objUrl)URL.revokeObjectURL(objUrl);objUrl=URL.createObjectURL(b);box.hidden=false;del.hidden=false;
  if(mode===1){live.hidden=false;aud.hidden=true;live.srcObject=null;live.muted=false;live.controls=true;live.src=objUrl;}
  else{live.hidden=true;aud.hidden=false;aud.src=objUrl;}
 }
 $$("#ttabs button").forEach(function(b){b.addEventListener("click",function(){
  mode=parseInt(b.dataset.m,10);clearMedia();setMsg("");
  $$("#ttabs button").forEach(function(x){x.classList.toggle("on",x===b);});
  $("#tmedia").hidden=!mode;$("#thint").textContent=mode===1?s.vHint:s.aHint;
  file.accept=mode===1?"video/*":"audio/*";$("#ttext").placeholder=mode?s.capPh:s.txPh;
 });});
 function $$(x){return [].slice.call(document.querySelectorAll(x));}
 $("#tpick").addEventListener("click",function(){file.value="";file.click();});
 file.addEventListener("change",function(){var f=file.files[0];if(!f)return;clearMedia();if(f.size>MAXB){setMsg(s.tooBig,true);return;}setMsg("");showBlob(f);});
 del.addEventListener("click",function(){clearMedia();});
 recb.addEventListener("click",function(){
  if(rec&&rec.state==="recording"){stopRec();return;}
  if(!navigator.mediaDevices||!window.MediaRecorder){setMsg(s.noCam,true);return;}
  clearMedia();setMsg("");
  var vid=mode===1,lim=vid?60:90;
  navigator.mediaDevices.getUserMedia(vid?{video:{facingMode:"user",width:{ideal:640},height:{ideal:480}},audio:true}:{audio:true}).then(function(st){
   if(dead){st.getTracks().forEach(function(t){t.stop();});return;}
   stream=st;box.hidden=false;
   if(vid){live.hidden=false;aud.hidden=true;live.controls=false;live.muted=true;live.srcObject=st;live.play().catch(function(){});}else{live.hidden=true;}
   var types=vid?["video/mp4","video/webm;codecs=vp8,opus","video/webm"]:["audio/mp4","audio/webm;codecs=opus","audio/webm","audio/ogg"];
   var t=types.filter(function(x){return MediaRecorder.isTypeSupported&&MediaRecorder.isTypeSupported(x);})[0];
   var opt=t?{mimeType:t}:{};if(vid)opt.videoBitsPerSecond=1000000;opt.audioBitsPerSecond=96000;
   var parts=[];rec=new MediaRecorder(st,opt);
   rec.ondataavailable=function(e){if(e.data&&e.data.size)parts.push(e.data);};
   rec.onstop=function(){stopStream();if(dead)return;var b=new Blob(parts,{type:(rec.mimeType||t||(vid?"video/webm":"audio/webm")).split(";")[0]});if(b.size>MAXB){setMsg(s.tooBig,true);return;}if(b.size)showBlob(b);};
   rec.start(1000);var sec=0;$("#tsec").textContent="0";$("#trec").hidden=false;recb.textContent=s.stop;
   tick=setInterval(function(){sec++;$("#tsec").textContent=sec;if(sec>=lim)stopRec();},1000);
  }).catch(function(){setMsg(s.noCam,true);});
 });
 $("#ttext").addEventListener("input",function(e){$("#tcnt").textContent=e.target.value.length;});
 function dateStr(ts){try{return new Date(ts).toLocaleDateString(L==="id"?"id-ID":L==="ar"?"ar":"en-GB",{day:"numeric",month:"short",year:"numeric"});}catch(e){return "";}}
 function card(d){
  var c=el("article","tc"),h=el("div","th"),av=el("span","av",(d.nama||"?").trim().charAt(0).toUpperCase());
  var w=el("div","tw");w.appendChild(el("b","",d.nama||"—"));
  w.appendChild(el("small","",(s.roles[Number(d.peran)]||s.roles[0])+" · "+dateStr(d.created_at)));
  h.appendChild(av);h.appendChild(w);
  if(d.media_jenis)h.appendChild(el("span","me",d.media_jenis==="video"?s.vLab:s.aLab));
  c.appendChild(h);
  if(d.media_path){
   var m=el(d.media_jenis==="video"?"video":"audio");m.controls=true;m.preload="metadata";if(m.tagName==="VIDEO")m.playsInline=true;else m.style.width="100%";
   c.appendChild(m);signUrl(d.media_path).then(function(u){if(u&&!dead)m.src=u;});
  }
  if(d.pesan){var p=el("p","tt",d.pesan);p.dir="auto";c.appendChild(p);}
  return c;
 }
 function load(){
  sbReq(SB.table+"?select=id,nama,peran,pesan,bahasa,media_path,media_jenis,created_at&order=created_at.desc&limit=100").then(function(rows){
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
  if(mode&&rec&&rec.state==="recording"){stopRec();}
  if(mode&&!blob){setMsg(s.needMedia,true);return;}
  if(!mode&&text.length<10){setMsg(s.needText,true);$("#ttext").focus();return;}
  busy=true;send.disabled=true;send.textContent=mode?s.uploading:s.sending;setMsg("");
  var kind=mode===1?"video":"suara";
  (mode?upload(blob,kind):Promise.resolve(null)).then(function(path){
   var row={nama:name,peran:parseInt($("#trole").value,10)||0,pesan:text.slice(0,600),bahasa:L};
   if(path){row.media_path=path;row.media_jenis=kind;}
   send.textContent=s.sending;
   return sbReq(SB.table,{method:"POST",headers:{Prefer:"return=minimal"},body:JSON.stringify(row)});
  }).then(function(){
   if(dead)return;setMsg(s.thanks);$("#ttext").value="";$("#tcnt").textContent="0";clearMedia();load();
  }).catch(function(err){if(!dead)setMsg(s.fail+(err.message||err),true);}).then(function(){busy=false;if(!dead){send.disabled=false;send.textContent=s.send;}});
 });
 load();
};
})();
