// Shared data + UI strings (ID / EN / AR)
window.CONFIG = {
  // Isi data kontak di sini. Kosong = tampil "belum diisi".
  email: "", phone: "", address: "", instagram: ""
};
window.TEAM = ["Faris 'Audah Az Zardi","Faiz Al Fatah Ramadhan","Aydin Bariq Mushowir","M. Rienandha Aufulhaq Kaffabillah","Kenzie Ahmad Hanavie","Waiz Dhiya Al-Haq Dalimunthe"];
window.FLOAT = [[26,10.6,187.6],[27,10.3,200.5],[28,9.9,216.4],[29,9.6,231.1],[30,9.2,249.5],[31,8.9,266.5],[32,8.6,284.7],[33,8.4,300.5],[34,8.1,321.1],[36,7.6,362.4]];
window.SENSOR = [[10,10.3,3.00],[15,14.8,1.33],[20,20.5,2.50],[25,24.7,1.20],[30,30.6,2.00],[35,34.6,1.14],[40,40.7,1.75],[45,44.5,1.11],[50,50.9,1.80],[55,54.4,1.09]];
window.QFIT = function(hcm){ return 2898.7*Math.pow(hcm/100,2.0386); };

window.T = {
id:{
 dir:"ltr",
 brandSub:"KMI Pondok Modern Tazakka",
 nav:{home:"Beranda",article:"Artikel",team:"Tim Peneliti",inst:"Institusi",gallery:"Galeri",contact:"Kontak",dash:"Dashboard"},
 live:"Prototipe lapangan · 2026",
 h1a:"Memantau mata air,", h1b:"secara real-time.",
 sub:"Sensor ultrasonik, ESP32-C3, LoRa 1,5 km, dan panel surya, dirangkai untuk mengawasi tinggi muka air dan memperkirakan debit mata air Pondok Modern Tazakka.",
 cta1:"Baca artikel", cta2:"Lihat dashboard",
 readLabel:"Contoh data lapangan (Tabel 1)", rh:"Tinggi air", rq:"Debit (estimasi)",
 stats:[["Debit rata-rata","L/s","Estimasi, 187,6–362,4"],["Galat sensor","% MAPE","Dibanding ukuran manual"],["Pengiriman LoRa","% PDR","92 dari 100 paket, 1,5 km"],["Anggaran energi","Wh/hari","±5,3 hari tanpa matahari"]],
 howK:"Cara kerja", howT:"Dari mata air ke layar dashboard",
 howL:"Empat bagian yang saling terhubung, semuanya bisa bekerja jauh dari Wi-Fi dan listrik jaringan.",
 steps:[["Mengukur","Sensor JSN-SR04T membaca jarak ke permukaan air, lalu ESP32-C3 menghitung tinggi muka air."],["Mengirim","Modul LoRa E220-400T22D mengirim paket data sejauh 1,5 km ke gateway di kampus."],["Menyala sendiri","Panel surya 6 Wp mengisi dua baterai 18650 sehingga node bisa bekerja tanpa listrik jaringan."],["Menampilkan","Dashboard lokal menunjukkan tinggi air, estimasi debit, RSSI, baterai, grafik, dan indikator peringatan."]],
 ctaT:"Lihat semua hasil penelitian dalam satu dashboard.", ctaB:"Buka dashboard",
 caveat:"Nilai debit adalah estimasi awal, bukan pengukuran absolut.",
 artH:"Artikel penelitian", artSub:"Naskah lengkap dalam tiga bahasa.", toc:"Isi", noteLang:"",
 tTeam:"Tim peneliti", teamSub:"Enam penyusun artikel dari KMI Pondok Modern Tazakka.", researcher:"Penyusun",
 infoT:"Informasi penelitian",
 info:[["Judul","Sistem Pemantauan Real-Time Debit dan Tinggi Muka Air Sumber Air"],["Institusi","KMI Pondok Modern Tazakka"],["Tahun","2026"],["Lokasi studi","Mata air di lingkungan pondok, ±1,5 km dari kampus utama"],["Kata kunci","IoT, LoRa, pemantauan tinggi muka air, estimasi debit, pondok pesantren, tenaga surya"]],
 tInst:"Institusi", instName:"KMI Pondok Modern Tazakka",
 instP:"Pondok pesantren tempat penelitian ini dilakukan. Air bersih para santri dan seluruh penghuni pondok sangat bergantung pada satu mata air yang mengalir seperti sungai kecil.",
 facts:[["Sumber air utama","Mata air menjadi sumber air bersih utama pondok."],["Pengecekan manual","Unit air pondok memeriksa tinggi dan debit secara manual, sehingga hanya kondisi sesaat yang tercatat."],["Lokasi terpencil","Titik pantau berjarak sekitar 1,5 km dari kampus dan tanpa Wi-Fi maupun listrik jaringan."],["Survei bersama","Survei awal September 2026 dilakukan tim peneliti bersama unit air pondok."]],
 tGal:"Galeri", galSub:"Perangkat, pemasangan di lokasi, rangkaian, dan hasil.",
 filt:{all:"Semua",site:"Lokasi",parts:"Komponen",diagram:"Rangkaian",results:"Hasil"},
 cap:{node:"Node terpasang di lokasi: panel surya, antena LoRa, kotak panel, dan sensor ultrasonik",sensor:"Sensor ultrasonik JSN-SR04T",esp:"Mikrokontroler ESP32-C3",lora:"Modul LoRa E220-400T22D",cell:"Baterai 18650",tp:"Modul pengisi TP4056",solar:"Panel surya 6 Wp",schem:"Skema rangkaian sistem",rating:"Kurva debit empiris",dash:"Dashboard ringkasan hasil uji prototipe"},
 tContact:"Kontak", contactSub:"Hubungi tim peneliti.",
 cl:{inst:"Institusi",email:"Email",phone:"Telepon / WhatsApp",address:"Alamat",ig:"Instagram"}, empty:"Belum diisi", copy:"Salin", copied:"Tersalin",
 tDash:"Dashboard hasil penelitian", dashSub:"Pemantauan tinggi muka air, estimasi debit, baterai, sinyal LoRa, dan riwayat data. Tampilan awal memakai data simulasi; data sensor asli tampil setelah dashboard dihubungkan ke database.", dOpen:"Buka dashboard layar penuh",
 dTiles:[["Tinggi air","cm","Rata-rata, rentang 26–36"],["Debit estimasi","L/s","Rata-rata, v = 0,85 vₛ"],["Galat sensor","% MAPE","10–55 cm"],["Pengiriman LoRa","% PDR","Satu uji NLOS 1,5 km"],["Energi node","Wh/hari","Angka rancangan"]],
 dRate:"Kurva debit empiris", dRateS:"Titik lapangan dan kurva pangkat. Berlaku hanya pada 26–36 cm.",
 dErr:"Galat sensor per titik uji", dErrS:"|sensor − manual| / manual × 100%. Garis putus-putus adalah MAPE.",
 dLora:"Kinerja LoRa", dLoraS:"Satu uji tanpa garis pandang (NLOS), melewati pohon dan bangunan.",
 got:"Diterima", lost:"Hilang", lk:[["Paket terkirim","100"],["Rasio pengiriman","92%"],["RSSI rata-rata","−118 dBm"],["Modul","E220-400T22D"]],
 dEn:"Anggaran energi harian", dEnS:"Dihitung pada 5 V.", act:"Fase aktif", slp:"Fase tidur", ek:[["Pemakaian terhitung","1,73 Wh/hari"],["Angka rancangan","3,5 Wh/hari"],["Kapasitas baterai","18,5 Wh"],["Otonomi tanpa matahari","±5,3 hari"]],
 dGauge:"Coba kurva debit", gLvl:"Tinggi air h", gQ:"Debit estimasi Q", gOk:"Di dalam rentang data 26–36 cm.", gOut:"Di luar rentang data 26–36 cm. Kurva tidak boleh diekstrapolasi, anggap nilai ini tidak andal.",
 dTbl:"Pengukuran float (L = 5 m, W = 1,80 m)", th1:["h (cm)","t (s)","Q (L/s)"],
 foot:"KMI Pondok Modern Tazakka · 2026", footR:"Debit adalah estimasi, bukan pengukuran absolut.",
 vs:"vₛ"
},
en:{
 dir:"ltr",
 brandSub:"KMI Pondok Modern Tazakka",
 nav:{home:"Home",article:"Article",team:"Team",inst:"Institution",gallery:"Gallery",contact:"Contact",dash:"Dashboard"},
 live:"Field prototype · 2026",
 h1a:"Watching a spring,", h1b:"in real time.",
 sub:"An ultrasonic sensor, an ESP32-C3, a 1.5 km LoRa link and a solar panel, put together to track water level and estimate the discharge of the Pondok Modern Tazakka spring.",
 cta1:"Read the article", cta2:"View dashboard",
 readLabel:"Sample field data (Table 1)", rh:"Water level", rq:"Discharge (est.)",
 stats:[["Mean discharge","L/s","Estimate, 187.6–362.4"],["Sensor error","% MAPE","Against manual readings"],["LoRa delivery","% PDR","92 of 100 packets, 1.5 km"],["Energy budget","Wh/day","≈5.3 days without sun"]],
 howK:"How it works", howT:"From the spring to the dashboard",
 howL:"Four connected parts, all able to run far from Wi-Fi and grid power.",
 steps:[["Measure","The JSN-SR04T reads the distance to the water surface and the ESP32-C3 turns it into a water level."],["Transmit","The E220-400T22D LoRa module sends data packets 1.5 km to the gateway on campus."],["Self-powered","A 6 Wp solar panel charges two 18650 cells, so the node runs without grid power."],["Display","A local dashboard shows water level, estimated discharge, RSSI, battery, charts and a warning indicator."]],
 ctaT:"See every research result on one dashboard.", ctaB:"Open dashboard",
 caveat:"Discharge values are preliminary estimates, not absolute measurements.",
 artH:"Research article", artSub:"The full text in three languages.", toc:"Contents", noteLang:"",
 tTeam:"Research team", teamSub:"Six authors from KMI Pondok Modern Tazakka.", researcher:"Author",
 infoT:"Research information",
 info:[["Title","Real-Time Monitoring System for Water Source Discharge and Water Level"],["Institution","KMI Pondok Modern Tazakka"],["Year","2026"],["Study site","A spring within the school grounds, about 1.5 km from the main campus"],["Keywords","IoT, LoRa, water-level monitoring, discharge estimation, Islamic boarding school, solar power"]],
 tInst:"Institution", instName:"KMI Pondok Modern Tazakka",
 instP:"The Islamic boarding school where this research took place. Clean water for the students and everyone living there depends heavily on one spring that flows like a small stream.",
 facts:[["Main water source","The spring is the school's main source of clean water."],["Manual checks","The school's water unit checks level and discharge by hand, so only momentary conditions are recorded."],["Remote site","The monitoring point is about 1.5 km from campus, with neither Wi-Fi nor grid power."],["Joint survey","A preliminary survey in September 2026 was carried out by the research team with the school's water unit."]],
 tGal:"Gallery", galSub:"Devices, on-site installation, circuit and results.",
 filt:{all:"All",site:"Site",parts:"Components",diagram:"Circuit",results:"Results"},
 cap:{node:"Node installed on site: solar panel, LoRa antenna, panel box and ultrasonic sensor",sensor:"JSN-SR04T ultrasonic sensor",esp:"ESP32-C3 microcontroller",lora:"E220-400T22D LoRa module",cell:"18650 cell",tp:"TP4056 charging module",solar:"6 Wp solar panel",schem:"System circuit schematic",rating:"Empirical rating curve",dash:"Dashboard summarising the prototype test results"},
 tContact:"Contact", contactSub:"Get in touch with the research team.",
 cl:{inst:"Institution",email:"Email",phone:"Phone / WhatsApp",address:"Address",ig:"Instagram"}, empty:"Not provided yet", copy:"Copy", copied:"Copied",
 tDash:"Research results dashboard", dashSub:"Monitoring of water level, estimated discharge, battery, LoRa signal and data history. It starts with simulated data; real sensor data appears once the dashboard is connected to the database.", dOpen:"Open full-screen dashboard",
 dTiles:[["Water level","cm","Mean, range 26–36"],["Est. discharge","L/s","Mean, v = 0.85 vₛ"],["Sensor error","% MAPE","10–55 cm"],["LoRa delivery","% PDR","One 1.5 km NLOS test"],["Node energy","Wh/day","Design figure"]],
 dRate:"Empirical rating curve", dRateS:"Field points and the power-law fit. Valid only over 26–36 cm.",
 dErr:"Sensor error per test point", dErrS:"|sensor − manual| / manual × 100%. The dashed line is the MAPE.",
 dLora:"LoRa link performance", dLoraS:"A single non-line-of-sight (NLOS) test through trees and past buildings.",
 got:"Received", lost:"Lost", lk:[["Packets sent","100"],["Delivery ratio","92%"],["Mean RSSI","−118 dBm"],["Module","E220-400T22D"]],
 dEn:"Daily energy budget", dEnS:"Calculated at 5 V.", act:"Active phase", slp:"Sleep phase", ek:[["Calculated use","1.73 Wh/day"],["Design figure","3.5 Wh/day"],["Battery capacity","18.5 Wh"],["Autonomy without sun","≈5.3 days"]],
 dGauge:"Try the rating curve", gLvl:"Water level h", gQ:"Estimated discharge Q", gOk:"Inside the fitted range of 26–36 cm.", gOut:"Outside the fitted range of 26–36 cm. The curve must not be extrapolated, so treat this value as unreliable.",
 dTbl:"Float measurements (L = 5 m, W = 1.80 m)", th1:["h (cm)","t (s)","Q (L/s)"],
 foot:"KMI Pondok Modern Tazakka · 2026", footR:"Discharge is an estimate, not an absolute measurement.",
 vs:"vₛ"
},
ar:{
 dir:"rtl",
 brandSub:"KMI معهد تزكا الحديث",
 nav:{home:"الرئيسية",article:"المقال",team:"الفريق",inst:"المؤسسة",gallery:"المعرض",contact:"اتصل بنا",dash:"لوحة النتائج"},
 live:"نموذج ميداني · 2026",
 h1a:"نراقب العين", h1b:"لحظة بلحظة.",
 sub:"حساس فوق صوتي، وESP32-C3، ووصلة لورا بطول 1.5 كم، ولوح شمسي، جُمعت معًا لمتابعة منسوب المياه وتقدير تصريف عين معهد تزكا الحديث.",
 cta1:"اقرأ المقال", cta2:"افتح لوحة النتائج",
 readLabel:"عيّنة من بيانات الميدان (الجدول 1)", rh:"منسوب المياه", rq:"التصريف (تقديري)",
 stats:[["متوسط التصريف","لتر/ث","تقدير، 187.6–362.4"],["خطأ الحساس","% MAPE","مقارنة بالقياس اليدوي"],["إرسال لورا","% PDR","92 من 100 حزمة، 1.5 كم"],["ميزانية الطاقة","واط‑ساعة/يوم","≈5.3 أيام دون شمس"]],
 howK:"طريقة العمل", howT:"من العين إلى لوحة النتائج",
 howL:"أربعة أجزاء مترابطة، يعمل كلها بعيدًا عن الواي فاي وشبكة الكهرباء.",
 steps:[["القياس","يقيس JSN-SR04T المسافة إلى سطح الماء ثم يحوّلها ESP32-C3 إلى منسوب."],["الإرسال","ترسل وحدة لورا E220-400T22D حزم البيانات مسافة 1.5 كم إلى البوابة في الحرم."],["طاقة ذاتية","يشحن لوح شمسي بقدرة 6 واط بطاريتين 18650 فتعمل العقدة دون شبكة كهرباء."],["العرض","تعرض لوحة محلية المنسوب والتصريف التقديري وRSSI والبطارية والمخططات ومؤشر التنبيه."]],
 ctaT:"شاهد كل نتائج البحث في لوحة واحدة.", ctaB:"افتح لوحة النتائج",
 caveat:"قيم التصريف تقديرات أولية وليست قياسات مطلقة.",
 artH:"المقال البحثي", artSub:"النص الكامل بثلاث لغات.", toc:"المحتويات", noteLang:"",
 tTeam:"فريق البحث", teamSub:"ستة مؤلفين من KMI معهد تزكا الحديث.", researcher:"مؤلف",
 infoT:"معلومات البحث",
 info:[["العنوان","نظام مراقبة آنية لتصريف مصدر المياه ومنسوبها"],["المؤسسة","KMI معهد تزكا الحديث"],["السنة","2026"],["موقع الدراسة","عين داخل أرض المعهد، على بعد نحو 1.5 كم من الحرم الرئيسي"],["الكلمات المفتاحية","إنترنت الأشياء، لورا، مراقبة منسوب المياه، تقدير التصريف، المعهد الإسلامي الداخلي، الطاقة الشمسية"]],
 tInst:"المؤسسة", instName:"KMI معهد تزكا الحديث",
 instP:"المعهد الإسلامي الداخلي الذي أُجري فيه هذا البحث. يعتمد توفير المياه النظيفة للطلاب ولكل من يسكن فيه اعتمادًا كبيرًا على عين واحدة تجري كجدول صغير.",
 facts:[["مصدر المياه الرئيسي","العين هي المصدر الرئيسي للمياه النظيفة في المعهد."],["الفحص اليدوي","تفحص وحدة المياه في المعهد المنسوب والتصريف يدويًا، فلا تُسجَّل إلا الحالة اللحظية."],["موقع نائٍ","نقطة المراقبة تبعد نحو 1.5 كم عن الحرم، وليس فيها واي فاي ولا كهرباء."],["مسح مشترك","أُجري مسح أولي في سبتمبر 2026 بين فريق البحث ووحدة المياه في المعهد."]],
 tGal:"المعرض", galSub:"الأجهزة والتركيب في الموقع والدارة والنتائج.",
 filt:{all:"الكل",site:"الموقع",parts:"المكوّنات",diagram:"الدارة",results:"النتائج"},
 cap:{node:"العقدة مركّبة في الموقع: لوح شمسي وهوائي لورا وصندوق اللوحة وحساس فوق صوتي",sensor:"الحساس فوق الصوتي JSN-SR04T",esp:"المتحكم الدقيق ESP32-C3",lora:"وحدة لورا E220-400T22D",cell:"بطارية 18650",tp:"وحدة الشحن TP4056",solar:"لوح شمسي 6 واط",schem:"مخطط دارة النظام",rating:"منحنى المعايرة التجريبي",dash:"لوحة تلخّص نتائج اختبار النموذج"},
 tContact:"اتصل بنا", contactSub:"تواصل مع فريق البحث.",
 cl:{inst:"المؤسسة",email:"البريد الإلكتروني",phone:"الهاتف / واتساب",address:"العنوان",ig:"إنستغرام"}, empty:"لم يُدخل بعد", copy:"نسخ", copied:"تم النسخ",
 tDash:"لوحة نتائج البحث", dashSub:"مراقبة منسوب المياه والتصريف المقدّر والبطارية وإشارة لورا وسجل البيانات. تبدأ اللوحة ببيانات محاكاة، وتظهر بيانات الحساس الحقيقية بعد ربطها بقاعدة البيانات.", dOpen:"افتح اللوحة بملء الشاشة",
 dTiles:[["منسوب المياه","سم","المتوسط، المدى 26–36"],["التصريف التقديري","لتر/ث","المتوسط، v = 0.85 vₛ"],["خطأ الحساس","% MAPE","10–55 سم"],["إرسال لورا","% PDR","اختبار NLOS واحد 1.5 كم"],["طاقة العقدة","واط‑ساعة/يوم","قيمة التصميم"]],
 dRate:"منحنى المعايرة التجريبي", dRateS:"نقاط ميدانية ومطابقة قانون القوة. صالح فقط بين 26 و36 سم.",
 dErr:"خطأ الحساس في كل نقطة", dErrS:"|الحساس − اليدوي| / اليدوي × 100%. الخط المتقطع هو MAPE.",
 dLora:"أداء وصلة لورا", dLoraS:"اختبار واحد بدون خط رؤية مباشر (NLOS) عبر الأشجار والمباني.",
 got:"مستلمة", lost:"مفقودة", lk:[["حزم مرسلة","100"],["نسبة التسليم","92%"],["متوسط RSSI","−118 dBm"],["الوحدة","E220-400T22D"]],
 dEn:"ميزانية الطاقة اليومية", dEnS:"محسوبة عند 5 فولت.", act:"طور النشاط", slp:"طور السكون", ek:[["الاستهلاك المحسوب","1.73 واط‑ساعة/يوم"],["قيمة التصميم","3.5 واط‑ساعة/يوم"],["سعة البطارية","18.5 واط‑ساعة"],["الاستقلال دون شمس","≈5.3 أيام"]],
 dGauge:"جرّب منحنى المعايرة", gLvl:"منسوب المياه h", gQ:"التصريف التقديري Q", gOk:"ضمن مدى المطابقة 26–36 سم.", gOut:"خارج مدى المطابقة 26–36 سم. لا يجوز استقراء المنحنى، فاعتبر هذه القيمة غير موثوقة.",
 dTbl:"قياسات العوامة (L = 5 م، W = 1.80 م)", th1:["h (سم)","t (ث)","Q (لتر/ث)"],
 foot:"KMI معهد تزكا الحديث · 2026", footR:"التصريف تقدير وليس قياسًا مطلقًا.",
 vs:"vₛ"
}};

// Tim Peneliti: urutan tampil sesuai permintaan pemilik situs (Faris, Faiz, Rienandha, Waiz, Aydin, Kenzie).
// Video: video/<key>.mp4 (720x2560, separuh atas warna, separuh bawah masker), poster & thumb webp.
window.TEAMDATA = [
 {key:"faris", name:TEAM[0], ig:"fariszardi",
  profile:{id:"Santri kelas 10 Pondok Modern Tazakka. Lahir di Jakarta, 20 April 2011.",en:"A 10th-grade student of Pondok Modern Tazakka. Born in Jakarta on 20 April 2011.",ar:"طالب في الصف العاشر بمعهد تزكا الحديث. وُلد في جاكرتا في 20 أبريل 2011."}},
 {key:"faiz", name:TEAM[1],
  profile:{id:"Santri Pondok Modern Tazakka. Lahir di Jayapura, 10 Agustus 2010.",en:"A student of Pondok Modern Tazakka. Born in Jayapura on 10 August 2010.",ar:"طالب في معهد تزكا الحديث. وُلد في جايابورا في 10 أغسطس 2010."}},
 {key:"rienandha", name:TEAM[3], ig:"Kaffabilll_",
  profile:{id:"Santri Pondok Modern Tazakka. Lahir di Batang, 17 Desember 2010.",en:"A student of Pondok Modern Tazakka. Born in Batang on 17 December 2010.",ar:"طالب في معهد تزكا الحديث. وُلد في باتانغ في 17 ديسمبر 2010."}},
 {key:"waiz", name:TEAM[5],
  profile:{id:"Santri kelas 10 Pondok Modern Tazakka. Tinggal di Bandung, Jawa Barat.",en:"A 10th-grade student of Pondok Modern Tazakka. Lives in Bandung, West Java.",ar:"طالب في الصف العاشر بمعهد تزكا الحديث. يسكن في باندونغ، جاوة الغربية."}},
 {key:"aydin", name:TEAM[2],
  profile:{id:"Santri kelas 10 Pondok Modern Tazakka. Tinggal di Batam.",en:"A 10th-grade student of Pondok Modern Tazakka. Lives in Batam.",ar:"طالب في الصف العاشر بمعهد تزكا الحديث. يسكن في باتام."}},
 {key:"kenzie", name:TEAM[4],
  profile:{id:"Santri Pondok Modern Tazakka. Lahir di Batang, 5 Oktober 2011.",en:"A student of Pondok Modern Tazakka. Born in Batang on 5 October 2011.",ar:"طالب في معهد تزكا الحديث. وُلد في باتانغ في 5 أكتوبر 2011."}}
];
TEAMDATA.forEach(function(m){m.video="video/"+m.key+".mp4";m.photo="video/"+m.key+"-poster.webp";m.thumb="video/"+m.key+"-thumb.webp";});
Object.assign(T.id,{
 tabText:"Baca di web", tabPdf:"Lihat PDF", dl:"Unduh PDF", openTab:"Buka di tab baru", pg:"Halaman", zoomIn:"Perbesar", zoomOut:"Perkecil",
 dlFail:"Unduhan tidak bisa dimulai dari sini. File PDF dibuka di tab baru, simpan dari sana.",
 prev:"Sebelumnya", next:"Berikutnya", pause:"Jeda", profPh:"Profil singkat anggota akan ditampilkan di sini.", slideT:"Sorotan anggota"
});
Object.assign(T.en,{
 tabText:"Read on web", tabPdf:"View PDF", dl:"Download PDF", openTab:"Open in new tab", pg:"Page", zoomIn:"Zoom in", zoomOut:"Zoom out",
 dlFail:"The download could not start from here. The PDF opens in a new tab, save it from there.",
 prev:"Previous", next:"Next", pause:"Pause", profPh:"A short profile of this member will appear here.", slideT:"Member spotlight"
});
Object.assign(T.ar,{
 tabText:"القراءة على الموقع", tabPdf:"عرض PDF", dl:"تنزيل PDF", openTab:"فتح في تبويب جديد", pg:"صفحة", zoomIn:"تكبير", zoomOut:"تصغير",
 dlFail:"تعذّر بدء التنزيل من هنا. يُفتح ملف PDF في تبويب جديد، احفظه من هناك.",
 prev:"السابق", next:"التالي", pause:"إيقاف مؤقت", profPh:"سيظهر هنا ملف تعريفي مختصر لهذا العضو.", slideT:"أضواء على الفريق"
});

Object.assign(T.id,{luTitle:"Susunan Tim Peneliti",luSub:"Enam penyusun, satu tim",profLabel:"Profil",instLabel:"Institusi",roleLabel:"Peran",noLabel:"No.",igLabel:"Instagram"});
Object.assign(T.en,{luTitle:"Research Team Line-up",luSub:"Six authors, one team",profLabel:"Profile",instLabel:"Institution",roleLabel:"Role",noLabel:"No.",igLabel:"Instagram"});
Object.assign(T.ar,{luTitle:"تشكيلة فريق البحث",luSub:"ستة مؤلفين، فريق واحد",profLabel:"نبذة",instLabel:"المؤسسة",roleLabel:"الدور",noLabel:"رقم",igLabel:"إنستغرام"});

// Profil Pondok Modern Tazakka (sumber: tazakka.or.id/sejarah-tazakka dan gontornews.com, diakses Des 2026)
Object.assign(T.id,{
 pmtK:"Profil pondok", pmtT:"Mengenal Pondok Modern Tazakka",
 pmtP:"Pondok Modern Tazakka berada di Desa Sidayu, Kecamatan Bandar, Kabupaten Batang, Jawa Tengah. Gagasannya berawal dari pesan orang tua para pendiri pada 1988, lalu diwujudkan oleh tiga bersaudara, KH. Anang Rikza Masyhadi, KH. Anizar Masyhadi, dan Anisia Kumala Masyhadi, sepulang menuntut ilmu di Universitas Al-Azhar Kairo. Pondok ini berdiri secara mandiri, tidak berafiliasi dengan politik praktis maupun organisasi tertentu, dan bercita-cita melahirkan generasi yang berilmu, berakhlak, dan bermanfaat bagi umat.",
 pmtNums:[["±14","ha","Luas kampus"],["2009","","Ikrar wakaf tanah"],["178","","Santri perdana (2013)"],["±800","","Santri (2022)"]],
 pmtTlT:"Perjalanan pondok",
 pmtTl:[["2009","Tanah wakaf diikrarkan dan pembangunan pondok dimulai (6 September)."],["2010","Peletakan batu pertama oleh Syaikh Dr. Rajab Deeb."],["2011","Peletakan batu pertama Masjid Az-Zaky (15 Januari)."],["2012","Masjid Az-Zaky diresmikan (13 Juli) dan yayasan pondok resmi berdiri."],["2013","Kegiatan belajar KMI dimulai dengan 178 santri perdana dan 35 guru."],["2016","Mendapat pengakuan muadalah dari Kementerian Agama RI (2 September)."],["2019","Mendapat pengakuan kesetaraan dari Universitas Al-Azhar Kairo (19 Januari)."]],
 pmtPrT:"Pendidikan dan program",
 pmtPr:[["Sistem KMI","Kulliyatul Mu'allimin Al-Islamiyah, kurikulum pesantren modern yang mengikuti pola Pondok Modern Darussalam Gontor."],["Al-Qur'an","Program tahsin dan tahfidz Al-Qur'an untuk para santri."],["Santri menulis","Kurikulum jurnalistik dan Gerakan Santri Menulis."],["Pondok digital","Sistem pembayaran nontunai yang dikembangkan sendiri oleh tim IT pondok."],["Dakwah dan sosial","Tiga bidang garapan: pendidikan, dakwah, dan sosial, termasuk LAZIS dan wakaf produktif."],["Jejaring alumni","Alumni melanjutkan studi di dalam negeri dan ke luar negeri, antara lain Mesir, Turki, Tunisia, Pakistan, dan Tiongkok."]],
 pmtWaterT:"Pondok dan penelitian ini", pmtSrc:"Sumber: situs resmi tazakka.or.id dan Gontornews.", pmtWeb:"Kunjungi tazakka.or.id"
});
Object.assign(T.en,{
 pmtK:"About the school", pmtT:"Getting to know Pondok Modern Tazakka",
 pmtP:"Pondok Modern Tazakka is in Sidayu village, Bandar district, Batang regency, Central Java. The idea began with a wish of the founders' parents in 1988 and was realised by three siblings, KH. Anang Rikza Masyhadi, KH. Anizar Masyhadi and Anisia Kumala Masyhadi, after they returned from studying at Al-Azhar University in Cairo. The school is independent, not tied to party politics or any particular organisation, and aims to raise a generation that is knowledgeable, of good character and useful to society.",
 pmtNums:[["≈14","ha","Campus area"],["2009","","Land endowed (waqf)"],["178","","First students (2013)"],["≈800","","Students (2022)"]],
 pmtTlT:"Milestones",
 pmtTl:[["2009","The land was endowed as waqf and construction began (6 September)."],["2010","Foundation stone laid by Sheikh Dr. Rajab Deeb."],["2011","Foundation stone of the Az-Zaky Mosque laid (15 January)."],["2012","The Az-Zaky Mosque opened (13 July) and the school's foundation was formally established."],["2013","KMI classes began with 178 first students and 35 teachers."],["2016","Muadalah (equivalence) recognition from Indonesia's Ministry of Religious Affairs (2 September)."],["2019","Equivalence recognition from Al-Azhar University, Cairo (19 January)."]],
 pmtPrT:"Education and programmes",
 pmtPr:[["KMI system","Kulliyatul Mu'allimin Al-Islamiyah, the modern pesantren curriculum modelled on Pondok Modern Darussalam Gontor."],["The Qur'an","Tahsin (recitation) and tahfidz (memorisation) programmes for students."],["Students who write","A journalism curriculum and the Gerakan Santri Menulis writing movement."],["A digital campus","A cashless payment system built by the school's own IT team."],["Outreach and social work","Three fields of work: education, dakwah and social work, including LAZIS and productive waqf."],["Alumni network","Alumni continue their studies in Indonesia and abroad, including Egypt, Turkey, Tunisia, Pakistan and China."]],
 pmtWaterT:"The school and this research", pmtSrc:"Sources: the official site tazakka.or.id and Gontornews.", pmtWeb:"Visit tazakka.or.id"
});
Object.assign(T.ar,{
 pmtK:"نبذة عن المعهد", pmtT:"تعرّف على معهد تزكا الحديث",
 pmtP:"يقع معهد تزكا الحديث في قرية سيدايو، ناحية باندار، محافظة باتانغ، جاوة الوسطى. بدأت فكرته بوصية من والدي المؤسسين سنة 1988، ثم حققها ثلاثة إخوة هم الشيخ أنانغ رزقا مشهدي والشيخ أنيزار مشهدي وأنيسيا كومالا مشهدي بعد عودتهم من الدراسة في جامعة الأزهر بالقاهرة. المعهد مستقل، لا ينتمي إلى السياسة الحزبية ولا إلى منظمة بعينها، ويطمح إلى إعداد جيل عالم ذي خلق نافع للأمة.",
 pmtNums:[["≈14","هكتار","مساحة الحرم"],["2009","","وقف الأرض"],["178","","الطلاب الأوائل (2013)"],["≈800","","الطلاب (2022)"]],
 pmtTlT:"مسيرة المعهد",
 pmtTl:[["2009","وُقفت الأرض وبدأ بناء المعهد (6 سبتمبر)."],["2010","وضع حجر الأساس على يد الشيخ الدكتور رجب ديب."],["2011","وضع حجر الأساس لمسجد الزكي (15 يناير)."],["2012","افتتاح مسجد الزكي (13 يوليو) وتأسيس مؤسسة المعهد رسميًا."],["2013","بدء الدراسة في KMI بـ178 طالبًا أول و35 معلمًا."],["2016","الحصول على اعتراف المعادلة من وزارة الشؤون الدينية الإندونيسية (2 سبتمبر)."],["2019","الحصول على اعتراف المعادلة من جامعة الأزهر بالقاهرة (19 يناير)."]],
 pmtPrT:"التعليم والبرامج",
 pmtPr:[["نظام KMI","كلية المعلمين الإسلامية، منهج المعهد الحديث على نمط معهد دار السلام كونتور الحديث."],["القرآن الكريم","برامج التحسين والتحفيظ للطلاب."],["طلاب يكتبون","منهج للصحافة وحركة «الطلاب يكتبون»."],["معهد رقمي","نظام دفع غير نقدي طوّره فريق تقنية المعلومات في المعهد."],["الدعوة والعمل الاجتماعي","ثلاثة مجالات: التعليم والدعوة والعمل الاجتماعي، ومنها مؤسسة الزكاة والوقف المنتج."],["شبكة الخريجين","يواصل الخريجون دراستهم داخل إندونيسيا وخارجها، ومنها مصر وتركيا وتونس وباكستان والصين."]],
 pmtWaterT:"المعهد وهذا البحث", pmtSrc:"المصادر: الموقع الرسمي tazakka.or.id وموقع غونتور نيوز.", pmtWeb:"زيارة tazakka.or.id"
});
// Maskot MARVEL: sapaan singkat per halaman
Object.assign(T.id,{mascotName:"Marvi", mascot:{home:"Halo! Aku Marvi, penjaga mata air Tazakka.",article:"Baca naskah lengkapnya, atau lihat versi PDF.",team:"Kenalan dengan enam peneliti MARVEL!",inst:"Ini pondok tempat kami belajar dan meneliti.",gallery:"Lihat perangkat dan lokasi pemasangan.",testi:"Tinggalkan kesan lewat tulisan, video, atau suara.",dash:"Semua hasil uji ada di sini."}, partnerT:"Institusi dan kompetisi"});
Object.assign(T.en,{mascotName:"Marvi", mascot:{home:"Hi! I'm Marvi, keeper of the Tazakka spring.",article:"Read the full paper, or open the PDF.",team:"Meet the six MARVEL researchers!",inst:"This is the school where we study and research.",gallery:"See the devices and the installation site.",testi:"Leave a note in writing, on video or by voice.",dash:"Every test result is here."}, partnerT:"Institution and competition"});
Object.assign(T.ar,{mascotName:"مارفي", mascot:{home:"مرحبًا! أنا مارفي، حارس عين تزكا.",article:"اقرأ البحث كاملًا أو افتح ملف PDF.",team:"تعرّف على باحثي MARVEL الستة!",inst:"هذا هو المعهد الذي ندرس ونبحث فيه.",gallery:"شاهد الأجهزة وموقع التركيب.",testi:"اترك رأيك كتابةً أو بالفيديو أو بالصوت.",dash:"كل نتائج الاختبار هنا."}, partnerT:"المؤسسة والمسابقة"});
