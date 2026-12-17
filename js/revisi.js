
(() => {
const stages = ["konsep-dasar.html","gunung-api.html","subduksi.html","tntbs.html","tas.html","au.html","quiz.html"];
const key = "lithosphare-revisi-progres-v1";
let completed = [];
try { const v = JSON.parse(localStorage.getItem(key)||"[]"); if(Array.isArray(v)) completed = v.filter(x=>stages.includes(x)); } catch(e){}
const page = location.pathname.split("/").pop() || "index.html";
function save(){ try{localStorage.setItem(key,JSON.stringify(completed));}catch(e){} }
function renderProgress(){
 const count = completed.length;
 const bar=document.getElementById("ls-progress"); if(bar)bar.value=count;
 const label=document.getElementById("ls-progress-label");if(label)label.textContent=`${count} dari ${stages.length} tahap selesai`;
 const next=document.getElementById("ls-continue");if(next){next.href=stages.find(x=>!completed.includes(x))||"quiz.html";next.textContent=count===7?"Ulangi latihan":"Lanjutkan belajar";}
 document.querySelectorAll("[data-stage]").forEach(a=>{const yes=completed.includes(a.dataset.stage);a.dataset.complete=String(yes);a.querySelector(".ls-stage-status").textContent=yes?"✓ Selesai":"Mulai →";});
}
function mark(p){if(!completed.includes(p)){completed.push(p);save();}renderProgress();}
const toggle=document.querySelector(".ls-menu-toggle");
if(toggle){toggle.addEventListener("click",()=>{const ul=document.getElementById("ls-nav-links");const yes=ul.classList.toggle("ls-open");toggle.setAttribute("aria-expanded",String(yes));});}
renderProgress();
document.getElementById("ls-reset-progress")?.addEventListener("click",()=>{completed=[];save();renderProgress();});
if(stages.includes(page)&&page!=="quiz.html"){
 const box=document.createElement("section");box.className="ls-panel ls-lesson-end";
 const label=document.createElement("p");const button=document.createElement("button");button.type="button";button.className="ls-primary";
 function update(){const done=completed.includes(page);label.textContent=done?"✓ Materi ditandai selesai":"Sudah mempelajari halaman ini?";button.textContent=done?"Tandai belum selesai":"Tandai selesai";}
 button.addEventListener("click",()=>{if(completed.includes(page)){completed=completed.filter(x=>x!==page);save();renderProgress();}else mark(page);update();});
 const next=document.createElement("a");next.className="ls-secondary";next.href=stages[stages.indexOf(page)+1]||"index.html";next.textContent="Materi berikutnya →";
 box.append(label,button,next);update();document.querySelector("footer")?.before(box);
}
document.querySelectorAll("model-viewer").forEach(m=>{
 const controls=document.createElement("section");controls.className="ls-model-controls";controls.innerHTML="<h2>Kontrol model 3D</h2><p>Gunakan tombol untuk mengubah sudut pandang atau pembesaran. Kontrol ini berlaku pada model di website, bukan pada penampil AR eksternal.</p><div class='ls-controls-grid'></div><p class='ls-control-status' aria-live='polite'>Memuat model...</p>";
 const anchor=document.getElementById("reset-view")||m;anchor.after(controls);
 const status=controls.querySelector(".ls-control-status");const grid=controls.querySelector(".ls-controls-grid");
 const clamp=(n,a,b)=>Math.max(a,Math.min(b,n));
 const initOrbit=m.getAttribute("camera-orbit")||"0deg 75deg 105%";const initFov=m.getAttribute("field-of-view")||"30deg";
 const actions=[["← Putar kiri",-15,0,0],["Putar kanan →",15,0,0],["↑ Lihat atas",0,-12,0],["↓ Lihat bawah",0,12,0],["＋ Perbesar",0,0,-5],["− Perkecil",0,0,5],["Reset",0,0,0]];
 function ready(){grid.querySelectorAll("button").forEach(b=>b.disabled=false);status.textContent="Model siap digunakan.";}
 actions.forEach(([label,dt,dp,df])=>{const b=document.createElement("button");b.type="button";b.textContent=label;b.disabled=true;b.addEventListener("click",()=>{
 try{if(label==="Reset"){m.cameraOrbit=initOrbit;m.cameraTarget="auto auto auto";m.fieldOfView=initFov;}else{const o=m.getCameraOrbit();const deg=180/Math.PI;
 m.cameraOrbit=`${o.theta*deg+dt}deg ${clamp(o.phi*deg+dp,5,175)}deg ${o.radius}m`;
 if(df)m.fieldOfView=`${clamp(m.getFieldOfView()+df,12,55)}deg`;
 }status.textContent=label+" diterapkan.";}catch(e){status.textContent="Kontrol belum tersedia. Tunggu model selesai dimuat.";}
 });grid.append(b);});
 m.addEventListener("load",ready);m.addEventListener("error",()=>{status.textContent="Model gagal dimuat. Periksa koneksi dan file GLB.";const l=document.getElementById("model-loading");if(l)l.style.display="none";});if(m.loaded)ready();
});
const form=document.getElementById("ls-quiz");
if(form){
 const questions=[
  [
    "Bagian gunung api yang menjadi tempat penampungan sementara magma sebelum erupsi disebut....",
    [
      "Conduit",
      "Summit crater",
      "Magma chamber",
      "Bedrock"
    ],
    2,
    "Magma chamber merupakan tempat penyimpanan magma sebelum bergerak menuju permukaan."
  ],
  [
    "Zona subduksi adalah....",
    [
      "Tempat bertemunya dua sungai",
      "Daerah penunjaman satu lempeng ke bawah lempeng lain",
      "Jalur keluarnya lava",
      "Tempat pembentukan batu bara"
    ],
    1,
    "Subduksi adalah penunjaman satu lempeng ke bawah lempeng lainnya."
  ],
  [
    "Material hasil erupsi eksplosif berupa abu, lapili, dan bom vulkanik membentuk....",
    [
      "Lava layer",
      "Bedrock",
      "Ash and pyroclastic layers",
      "Asthenosphere"
    ],
    2,
    "Abu, lapili, dan bom vulkanik merupakan material piroklastik yang dapat membentuk lapisan endapan."
  ],
  [
    "Gunung Bromo terletak di dalam....",
    [
      "Pegunungan Meratus",
      "Kaldera Tengger",
      "Pegunungan Bukit Barisan",
      "Dataran Dieng"
    ],
    1,
    "Gunung Bromo berada di dalam Kaldera Tengger."
  ],
  [
    "Mengapa lempeng samudra lebih mudah menunjam dibandingkan lempeng benua?",
    [
      "Lebih tipis dan massa jenis lebih besar",
      "Lebih tebal",
      "Mengandung lebih banyak magma",
      "Bergerak lebih cepat"
    ],
    0,
    "Litosfer samudra umumnya lebih rapat daripada litosfer benua sehingga cenderung menunjam."
  ],
  [
    "Asthenosphere memungkinkan lempeng tektonik bergerak karena....",
    [
      "Bersifat plastis",
      "Bersifat padat sempurna",
      "Berada di kerak bumi",
      "Memiliki suhu rendah"
    ],
    0,
    "Astenosfer umumnya padat, tetapi dapat mengalami deformasi plastis dalam skala waktu geologi."
  ],
  [
    "Mengapa busur gunung api terbentuk sejajar dengan zona subduksi?",
    [
      "Karena proses sedimentasi",
      "Karena pelapukan batuan",
      "Karena aktivitas sungai",
      "Karena magma terbentuk akibat penunjaman lempeng"
    ],
    3,
    "Fluida dari lempeng yang menunjam dapat memicu pelelehan sebagian mantel dan pembentukan magma."
  ],
  [
    "Fungsi utama conduit pada gunung api adalah....",
    [
      "Tempat penyimpanan magma",
      "Menyimpan air tanah",
      "Tempat pembentukan batuan",
      "Jalur magma menuju permukaan"
    ],
    3,
    "Conduit adalah saluran yang menghubungkan sistem magma dengan permukaan."
  ],
  [
    "Jika terjadi penunjaman lempeng samudra ke bawah lempeng benua, fenomena yang paling mungkin terjadi adalah....",
    [
      "Terbentuk busur gunung api",
      "Terbentuk gumuk pasir",
      "Terjadi abrasi",
      "Terjadi pelapukan"
    ],
    0,
    "Subduksi dapat membentuk busur gunung api melalui proses pembentukan dan kenaikan magma."
  ],
  [
    "Ketika magma keluar melalui conduit dan mencapai summit crater, proses yang sedang berlangsung adalah....",
    [
      "Sedimentasi",
      "Erosi",
      "Erupsi gunung api",
      "Pelarutan batuan"
    ],
    2,
    "Erupsi terjadi ketika magma dan/atau material vulkanik dikeluarkan ke permukaan."
  ],
  [
    "Jika lapisan abu vulkanik semakin tebal setelah beberapa kali letusan eksplosif, maka struktur gunung api yang bertambah adalah....",
    [
      "Bedrock",
      "Ash and pyroclastic layers",
      "Ocean trench",
      "Asthenosphere"
    ],
    1,
    "Letusan eksplosif dapat menambah lapisan abu dan endapan piroklastik."
  ],
  [
    "Perhatikan urutan berikut.\n(1) Penunjaman lempeng\n(2) Peleburan mantel\n(3) Magma naik\n(4) Terjadi erupsi\nUrutan proses yang benar adalah....",
    [
      "1–2–3–4",
      "2–1–4–3",
      "3–1–2–4",
      "4–3–2–1"
    ],
    0,
    "Secara sederhana, penunjaman dapat memicu pelelehan sebagian mantel, pembentukan dan kenaikan magma, lalu erupsi."
  ],
  [
    "Suatu wilayah memiliki palung laut yang dalam, aktivitas gempa tinggi, dan deretan gunung api aktif. Berdasarkan ciri tersebut, wilayah tersebut kemungkinan berada pada....",
    [
      "Zona divergen",
      "Zona subduksi",
      "Dataran aluvial",
      "Patahan transform"
    ],
    1,
    "Palung laut, aktivitas seismik, dan busur vulkanik merupakan ciri umum zona subduksi."
  ],
  [
    "Seorang siswa menyatakan bahwa semua gunung api terbentuk karena pergerakan lempeng divergen. Pernyataan tersebut....",
    [
      "Benar karena semua gunung api terbentuk oleh lempeng divergen",
      "Benar karena magma hanya muncul pada divergen",
      "Kurang tepat karena banyak gunung api terbentuk pada zona subduksi",
      "Salah karena gunung api hanya terbentuk di zona aluvial"
    ],
    2,
    "Banyak gunung api terbentuk di zona subduksi, bukan hanya pada batas divergen."
  ],
  [
    "Manakah kesimpulan yang paling tepat mengenai hubungan antara zona subduksi dan aktivitas vulkanisme?",
    [
      "Zona subduksi hanya menghasilkan gempa bumi",
      "Zona subduksi menghambat terbentuknya magma",
      "Zona subduksi hanya terjadi di wilayah daratan",
      "Zona subduksi menyebabkan penunjaman lempeng sehingga memicu pembentukan magma dan gunung api"
    ],
    3,
    "Penunjaman dapat memicu pembentukan magma dan aktivitas vulkanik."
  ]
];
 const host=document.getElementById("ls-questions"), result=document.getElementById("ls-result");
 questions.forEach(([q,opts,ans,exp],i)=>{const fs=document.createElement("fieldset");fs.className="ls-question";const leg=document.createElement("legend");leg.textContent=`${i+1}. ${q}`;leg.style.whiteSpace="pre-line";fs.append(leg);
 opts.forEach((opt,j)=>{const label=document.createElement("label");label.className="ls-answer";const input=document.createElement("input");input.type="radio";input.name=`q${i}`;input.value=j;input.required=true;const span=document.createElement("span");span.textContent=`${"ABCD"[j]}. ${opt}`;label.append(input,span);fs.append(label);});host.append(fs);});

/* Quiz collection: explicit email draft, no remote submission or identity collection. */
 const collection=document.getElementById("ls-collect");
 const collectionStatus=document.getElementById("ls-collect-status");
 let submission=null;
 function clearSubmission(){
   submission=null;
   if(collection) collection.hidden=true;
   if(collectionStatus) collectionStatus.textContent="";
 }
 function prepareSubmission(data,score,nilai){
   const answers=questions.map((q,i)=>`${i+1}. ${"ABCD"[Number(data.get(`q${i}`))]}`);
   submission=[
     "Hasil Kuis LithoSphare — Dinamika Litosfer",
     `Jawaban benar: ${score}/${questions.length}`,
     `Jawaban salah: ${questions.length-score}`,
     `Skor: ${score*10}/${questions.length*10}`,
     `Nilai: ${nilai}/100`,
     "",
     "Pilihan jawaban:",
     ...answers
   ].join("\r\n");
   if(collection) collection.hidden=false;
   if(collectionStatus) collectionStatus.textContent="";
 }
 document.getElementById("ls-email-result")?.addEventListener("click",()=>{
   if(!submission)return;
   const recipient="chae1warren3@gmail.com";
   const subject="Hasil Kuis LithoSphare";
   location.href=`mailto:${recipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(submission)}`;
   collectionStatus.textContent="Draft email diminta. Tekan Send pada aplikasi email; jika tidak terbuka, gunakan Salin hasil atau Unduh hasil.";
 });
 document.getElementById("ls-copy-result")?.addEventListener("click",async()=>{
   if(!submission)return;
   try{
     if(!navigator.clipboard)throw new Error("Clipboard unavailable");
     await navigator.clipboard.writeText(submission);
     collectionStatus.textContent="Hasil disalin. Tempel di email atau pesan yang dituju.";
   }catch(e){
     collectionStatus.textContent="Tidak dapat menyalin otomatis. Gunakan Unduh hasil.";
   }
 });
 document.getElementById("ls-download-result")?.addEventListener("click",()=>{
   if(!submission)return;
   const url=URL.createObjectURL(new Blob([submission],{type:"text/plain;charset=utf-8"}));
   const a=document.createElement("a");a.href=url;a.download="Hasil-Kuis-LithoSphare.txt";document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);
   collectionStatus.textContent="File hasil dibuat. Lampirkan pada email jika diperlukan.";
 });
 form.addEventListener("change",()=>{
   if(!submission)return;
   clearSubmission();
   host.querySelectorAll(".ls-answer").forEach(x=>x.classList.remove("ls-correct","ls-wrong"));
   host.querySelectorAll(".ls-explanation").forEach(x=>x.remove());
   result.textContent="Jawaban diubah. Periksa kembali sebelum mengumpulkan.";
 });

 form.addEventListener("submit",e=>{e.preventDefault();let score=0;const data=new FormData(form);host.querySelectorAll("fieldset").forEach((fs,i)=>{const [,opts,ans,exp]=questions[i];const raw=data.get(`q${i}`);const val=raw===null?-1:Number(raw);if(val===ans)score++;fs.querySelectorAll(".ls-answer").forEach((el,j)=>{el.classList.toggle("ls-correct",j===ans);el.classList.toggle("ls-wrong",j===val&&j!==ans);});let p=fs.querySelector(".ls-explanation");if(!p){p=document.createElement("p");p.className="ls-explanation";fs.append(p);}p.textContent=`${val===ans?"Benar.":"Salah."} Kunci jawaban: ${"ABCD"[ans]}. ${opts[ans]}. ${exp}`;});const nilai=(score/questions.length*100).toLocaleString("id-ID",{minimumFractionDigits:2,maximumFractionDigits:2});result.textContent=`Jawaban benar: ${score}/${questions.length} | Salah: ${questions.length-score} | Skor: ${score*10}/${questions.length*10} | Nilai: ${nilai}/100. Kunci jawaban dan pembahasan tersedia pada setiap soal.`;prepareSubmission(data,score,nilai);mark("quiz.html");result.focus();});
 document.getElementById("ls-retry").addEventListener("click",()=>{form.reset();clearSubmission();host.querySelectorAll(".ls-answer").forEach(x=>x.classList.remove("ls-correct","ls-wrong"));host.querySelectorAll(".ls-explanation").forEach(x=>x.remove());result.textContent="";host.scrollIntoView({block:"start"});});
}
})();


/* AU carousel and local personalization — no remote uploads */
(() => {
  const gallery=document.querySelector(".ls-chat-gallery");
  if(gallery){
    const slides=[{"src": "images/chat/naufal-haikal.jpg", "label": "Naufal — Haikal"}, {"src": "images/chat/jenandra-marco.jpg", "label": "Jenandra — Marco"}, {"src": "images/chat/naufal-jenandra-2.jpg", "label": "Jenandra — Naufal"}];
    const shot=document.getElementById("ls-chat-shot");
    const chatShell=gallery.closest(".ls-chat-shell") || gallery;
    const dots=chatShell.querySelector(".ls-chat-dots");
    const chatStage=gallery.querySelector(".ls-chat-gallery-stage");
    const chatRail=gallery.closest(".ls-chat-shell")?.querySelector(".ls-chat-external-scroll");
    function syncChatRail(){
      if(!chatRail)return;
      const max=Math.max(0,chatStage.scrollHeight-chatStage.clientHeight);
      chatRail.disabled=max<=1;
      chatRail.value=max>1?String(Math.round(chatStage.scrollTop/max*1000)):"0";
    }
    if(chatRail){
      chatRail.addEventListener("input",()=>{
        chatStage.scrollTop=(chatStage.scrollHeight-chatStage.clientHeight)*Number(chatRail.value)/1000;
      });
      chatStage.addEventListener("scroll",syncChatRail,{passive:true});
      shot.addEventListener("load",syncChatRail);
      window.addEventListener("resize",syncChatRail,{passive:true});
      if(typeof ResizeObserver!=="undefined"){
        const observer=new ResizeObserver(syncChatRail);
        observer.observe(chatStage);
        observer.observe(shot);
      }
    }

    let i=0, timer=null, touching=false, hovering=false, focused=false;
    const pauseButton=chatShell.querySelector(".ls-chat-pause");
    const motion=window.matchMedia("(prefers-reduced-motion: reduce)");
    let paused=motion.matches;
    function show(n){
      i=(n+slides.length)%slides.length;
      shot.src=slides[i].src; shot.alt="Tangkapan layar "+slides[i].label;
      chatStage.scrollTop=0;
      syncChatRail();
      requestAnimationFrame(syncChatRail);
      [...dots.children].forEach((b,j)=>b.setAttribute("aria-current",String(i===j)));
    }
    function syncPause(){
      pauseButton.textContent=paused?"▶":"Ⅱ";
      const label=paused?"Putar slide otomatis":"Jeda slide otomatis";
      pauseButton.setAttribute("aria-label",label);
      pauseButton.title=label;
    }
    function schedule(){
      clearTimeout(timer);
      if(!paused&&!hovering&&!focused&&!touching&&!document.hidden){
        timer=setTimeout(()=>{show(i+1);schedule();},5000);
      }
    }
    function choose(n){show(n);schedule();}
    slides.forEach((slide,j)=>{
      const b=document.createElement("button");
      b.type="button";b.setAttribute("aria-label",`Tampilkan ${j+1}: ${slide.label}`);
      b.addEventListener("click",()=>choose(j));dots.append(b);
      if(j>0){const pre=new Image();pre.src=slide.src;}
    });
    pauseButton.addEventListener("click",()=>{paused=!paused;syncPause();schedule();});
    chatShell.addEventListener("pointerenter",e=>{if(e.pointerType==="mouse"){hovering=true;schedule();}});
    chatShell.addEventListener("pointerleave",()=>{hovering=false;schedule();});
    chatShell.addEventListener("focusin",()=>{focused=true;schedule();});
    chatShell.addEventListener("focusout",e=>{if(!chatShell.contains(e.relatedTarget)){focused=false;schedule();}});
    chatShell.addEventListener("keydown",e=>{if(e.target===chatRail)return;if(e.key==="ArrowLeft"||e.key==="ArrowRight"){e.preventDefault();choose(i+(e.key==="ArrowLeft"?-1:1));}});
    document.addEventListener("visibilitychange",schedule);
    const onMotion=()=>{if(motion.matches){paused=true;syncPause();schedule();}};
    if(motion.addEventListener)motion.addEventListener("change",onMotion);
    let x=null;
    shot.addEventListener("touchstart",e=>{x=e.touches[0].clientX;touching=true;schedule();},{passive:true});
    shot.addEventListener("touchend",e=>{if(x!==null){const delta=e.changedTouches[0].clientX-x;if(Math.abs(delta)>45)show(i+(delta<0?1:-1));x=null;}touching=false;schedule();},{passive:true});
    shot.addEventListener("touchcancel",()=>{x=null;touching=false;schedule();},{passive:true});
    show(0);syncPause();schedule();
  }
  const presets={
    "midnight":"radial-gradient(ellipse at 18% 15%,#365677,transparent 57%),linear-gradient(135deg,#08111f,#13263d)",
    "dawn":"radial-gradient(ellipse at 80% 20%,#d5a480,transparent 65%),linear-gradient(160deg,#283c58,#413a53,#101a2b)",
    "forest":"radial-gradient(ellipse at 20% 15%,#4a7969,transparent 55%),linear-gradient(140deg,#102e30,#0a1722)"
  };
  const wallKey="lithosphare-wallpaper-v1";
  const panel=document.createElement("details"); panel.className="ls-personalizer";
  panel.innerHTML=`<summary>⚙ Wallpaper & Musik</summary><div class="ls-personalizer-panel">
    <h3>Personalisasi tampilan</h3>
    <label for="ls-wall-select">Wallpaper</label>
    <select id="ls-wall-select"><option value="default">Default LithoSphare</option><option value="midnight">Midnight Atlas</option><option value="dawn">Volcanic Dawn</option><option value="forest">Forest Mist</option><option value="custom">Upload Wallpaper</option></select>
    <label for="ls-wall-file">Upload Wallpaper</label><input id="ls-wall-file" type="file" accept="image/png,image/jpeg,image/webp">
    <button id="ls-wall-reset" type="button">Reset wallpaper</button><p id="ls-wall-status" class="ls-personal-status" role="status"></p>
    <hr><h3>Play Your Song!</h3>
    <div class="ls-music-sources" role="group" aria-label="Choose music source">
      <button class="ls-source-row" type="button" data-music-source="spotify" aria-pressed="false"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="11" fill="#1ed760"/><path d="M6.3 9c4.3-1.2 8.7-.7 12 1.3M7.2 12.4c3.7-1 7.2-.5 10 1.1M8 15.5c2.9-.6 5.6-.3 8 1" fill="none" stroke="#102136" stroke-width="1.7" stroke-linecap="round"/></svg><span class="ls-source-name">Spotify</span><span class="ls-source-action">Paste Playlist</span><span aria-hidden="true" class="ls-source-chevron">›</span></button>
      <button class="ls-source-row" type="button" data-music-source="apple" aria-pressed="false"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="1" y="1" width="22" height="22" rx="6" fill="#fa4164"/><path d="M10 16V7l8-2v10M10 9l8-2" fill="none" stroke="white" stroke-width="1.5" stroke-linejoin="round"/><ellipse cx="8" cy="17" rx="3" ry="2" fill="white"/><ellipse cx="16" cy="15.5" rx="3" ry="2" fill="white"/></svg><span class="ls-source-name">Apple Music</span><span class="ls-source-action">Paste Playlist</span><span aria-hidden="true" class="ls-source-chevron">›</span></button>
      <a class="ls-source-row" href="https://music.youtube.com/" target="_blank" rel="noopener noreferrer"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="11" fill="#ff4141"/><circle cx="12" cy="12" r="7.4" fill="none" stroke="#fff" stroke-width="1.1"/><path d="M10 8.2l6 3.8-6 3.8z" fill="white"/></svg><span class="ls-source-name">YouTube Music</span><span class="ls-source-action">Open in New Tab</span><span aria-hidden="true" class="ls-source-chevron">›</span></a>
      <button class="ls-source-row" type="button" data-music-source="local" aria-pressed="false"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 6h7l2 3h9v11H3z" fill="none" stroke="#b9d7ed" stroke-width="1.7" stroke-linejoin="round"/></svg><span class="ls-source-name">Local Audio</span><span class="ls-source-action">Upload Audio</span><span aria-hidden="true" class="ls-source-chevron">›</span></button>
    </div>
    <div id="ls-remote-controls" hidden>
      <label for="ls-music-url">Song or playlist URL</label>
      <input type="url" id="ls-music-url" placeholder="Paste music link..." autocomplete="off" spellcheck="false">
      <div class="ls-player-actions"><button type="button" id="ls-music-load">Load player</button><button type="button" id="ls-music-clear">Remove player</button></div>
      <a id="ls-music-service" target="_blank" rel="noopener noreferrer">Open music app ↗</a>
      <p id="ls-music-status" class="ls-personal-status" role="status"></p>
      <div id="ls-music-embed"></div>
      <a id="ls-music-open" target="_blank" rel="noopener noreferrer" hidden>Open playlist ↗</a>
    </div>
    <div id="ls-local-controls" hidden>
    <label for="ls-audio-file">Upload Audio</label><input id="ls-audio-file" type="file" accept="audio/*,.mp3,.m4a,.wav,.ogg">
    <p id="ls-audio-name" class="ls-personal-status" role="status"></p><audio id="ls-local-audio" controls loop preload="none" hidden></audio>
    <button id="ls-audio-reset" type="button">Hapus lagu</button></div>
    </div>`;
  document.body.append(panel);
  const select=panel.querySelector("#ls-wall-select"), wallStatus=panel.querySelector("#ls-wall-status");
  let wall={mode:"default"};
  try{const saved=JSON.parse(localStorage.getItem(wallKey)||"null");if(saved&&typeof saved==="object")wall=saved;}catch(e){}
  function applyWall(){
    let bg=presets[wall.mode];
    if(wall.mode==="custom"&&typeof wall.image==="string"&&/^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/.test(wall.image))bg=`url("${wall.image}")`;
    if(!bg)wall.mode="default";
    document.body.classList.toggle("ls-wall-active",!!bg);
    if(bg)document.body.style.setProperty("--ls-wallpaper",bg);else document.body.style.removeProperty("--ls-wallpaper");
    select.value=wall.mode;
  }
  function saveWall(){
    applyWall();
    try{localStorage.setItem(wallKey,JSON.stringify(wall));wallStatus.textContent="Wallpaper disimpan di browser.";}
    catch(e){wallStatus.textContent="Wallpaper diterapkan untuk halaman ini; penyimpanan browser tidak tersedia.";}
  }
  applyWall();
  select.addEventListener("change",()=>{if(select.value==="custom"&&!wall.image){select.value=wall.mode;panel.querySelector("#ls-wall-file").click();return;}wall.mode=select.value;saveWall();});
  panel.querySelector("#ls-wall-reset").addEventListener("click",()=>{wall={mode:"default"};panel.querySelector("#ls-wall-file").value="";saveWall();});
  panel.querySelector("#ls-wall-file").addEventListener("change",e=>{
    const f=e.target.files[0];if(!f)return;
    if(!["image/jpeg","image/png","image/webp"].includes(f.type)||f.size>20*1024*1024){wallStatus.textContent="Gunakan JPG, PNG, atau WebP maksimal 20 MB.";return;}
    const url=URL.createObjectURL(f), image=new Image();
    image.onload=()=>{try{const scale=Math.min(1,1600/Math.max(image.width,image.height));const canvas=document.createElement("canvas");canvas.width=Math.max(1,Math.round(image.width*scale));canvas.height=Math.max(1,Math.round(image.height*scale));const ctx=canvas.getContext("2d");ctx.fillStyle="#08111f";ctx.fillRect(0,0,canvas.width,canvas.height);ctx.drawImage(image,0,0,canvas.width,canvas.height);wall={mode:"custom",image:canvas.toDataURL("image/jpeg",.82)};saveWall();}catch(e){wallStatus.textContent="Gambar tidak dapat diproses.";}finally{URL.revokeObjectURL(url);}};
    image.onerror=()=>{URL.revokeObjectURL(url);wallStatus.textContent="Gambar tidak dapat dibuka.";};image.src=url;
  });
  const audio=panel.querySelector("#ls-local-audio"), audioName=panel.querySelector("#ls-audio-name");
  let currentUrl=null, revision=0;
  function showAudio(blob,name){
    audio.pause();if(currentUrl)URL.revokeObjectURL(currentUrl);currentUrl=null;
    if(!blob){audio.removeAttribute("src");audio.load();audio.hidden=true;audioName.textContent="Belum ada lagu dipilih.";return;}
    currentUrl=URL.createObjectURL(blob);audio.src=currentUrl;audio.hidden=false;audioName.textContent=name;
  }
  function dbOperation(mode,operation){
    return new Promise((resolve,reject)=>{
      if(!window.indexedDB){reject(new Error("Penyimpanan tidak tersedia"));return;}
      const req=indexedDB.open("lithosphare-personalization",1);
      req.onupgradeneeded=()=>{if(!req.result.objectStoreNames.contains("files"))req.result.createObjectStore("files");};
      req.onerror=()=>reject(req.error);
      req.onsuccess=()=>{const db=req.result;try{const tx=db.transaction("files",mode);const result=operation(tx.objectStore("files"));tx.oncomplete=()=>{db.close();resolve(result.result);};tx.onerror=()=>{db.close();reject(tx.error);};tx.onabort=()=>{db.close();reject(tx.error);};}catch(e){db.close();reject(e);}};
    });
  }
  dbOperation("readonly",store=>store.get("music")).then(v=>{if(revision===0&&v?.blob)showAudio(v.blob,v.name);}).catch(()=>{});
  panel.querySelector("#ls-audio-file").addEventListener("change",async e=>{
    const f=e.target.files[0];if(!f)return;
    if(!(f.type.startsWith("audio/")||/\.(mp3|m4a|wav|ogg|aac)$/i.test(f.name))||f.size>30*1024*1024){audioName.textContent="Pilih audio yang didukung, maksimal 30 MB.";return;}
    revision++;const thisRevision=revision;showAudio(f,f.name);
    try{await dbOperation("readwrite",store=>store.put({blob:f,name:f.name},"music"));}
    catch(e){if(thisRevision===revision)audioName.textContent=f.name+" — hanya tersimpan pada halaman ini.";}
  });
  panel.querySelector("#ls-audio-reset").addEventListener("click",async()=>{revision++;showAudio(null);panel.querySelector("#ls-audio-file").value="";try{await dbOperation("readwrite",store=>store.delete("music"));}catch(e){audioName.textContent="Lagu dihentikan; penyimpanan lokal tidak dapat dihapus.";}});
  audio.addEventListener("error",()=>{if(currentUrl)audioName.textContent="Format audio tidak dapat diputar oleh browser."});

  // Official embeds: validated public share links only; no credentials or tokens.
  const sourceButtons=[...panel.querySelectorAll("[data-music-source]")];
  const remoteControls=panel.querySelector("#ls-remote-controls"), localControls=panel.querySelector("#ls-local-controls");
  const musicInput=panel.querySelector("#ls-music-url"), musicStatus=panel.querySelector("#ls-music-status");
  const embedHost=panel.querySelector("#ls-music-embed"), openLink=panel.querySelector("#ls-music-open");
  const musicKey="lithosphare-music-links-v1";
  let musicSettings={source:"local",links:{}};
  try{const saved=JSON.parse(localStorage.getItem(musicKey)||"null");if(saved&&typeof saved.links==="object"&&saved.links)musicSettings=saved;}catch(e){}
  const supported=["spotify","apple","local"];
  let source=supported.includes(musicSettings.source)?musicSettings.source:"local";
  function persistMusic(){try{localStorage.setItem(musicKey,JSON.stringify(musicSettings));}catch(e){}}
  function removeEmbed(){embedHost.replaceChildren();openLink.hidden=true;openLink.removeAttribute("href");}
  function parseMusicLink(provider,raw){
    let url;try{url=new URL(raw.trim());}catch(e){throw new Error("Tempel tautan lengkap dari menu Share.");}
    if(url.protocol!=="https:"||url.username||url.password||url.port)throw new Error("Gunakan tautan HTTPS resmi.");
    const h=url.hostname.toLowerCase(), parts=url.pathname.split("/").filter(Boolean);
    if(provider==="spotify"&&h==="open.spotify.com"){
      const clean=parts.filter(x=>x!=="embed"&&!/^intl-[a-z-]+$/i.test(x));
      if(clean.length===2&&["track","album","playlist","artist"].includes(clean[0])&&/^[A-Za-z0-9]{22}$/.test(clean[1])){
        const path=clean.join("/");
        return {embed:"https://open.spotify.com/embed/"+path,open:"https://open.spotify.com/"+path,height:clean[0]==="track"?152:352};
      }
    }
    if(provider==="apple"&&["music.apple.com","embed.music.apple.com"].includes(h)){
      if(parts.length===4&&/^[a-z]{2}$/i.test(parts[0])&&["album","song","playlist"].includes(parts[1])&&/^[a-zA-Z0-9.%-]+$/.test(parts[2])&&/^(?:\d+|pl\.[A-Za-z0-9]+)$/.test(parts[3])){
        const track=url.searchParams.get("i");
        const path="/"+parts.join("/")+(track&&/^\d+$/.test(track)?"?i="+track:"");
        return {embed:"https://embed.music.apple.com"+path,open:"https://music.apple.com"+path,height:track||parts[1]==="song"?175:450};
      }
    }
    throw new Error("Tautan belum didukung. Salin link lagu, album, atau playlist publik dari platform yang dipilih.");
  }
  const serviceLink=panel.querySelector("#ls-music-service");
  function chooseSource(next,reveal=true){
    if(!supported.includes(next))return;
    if(next!=="local")audio.pause();
    removeEmbed();source=next;musicSettings.source=source;persistMusic();
    sourceButtons.forEach(b=>b.setAttribute("aria-pressed",String(reveal&&b.dataset.musicSource===source)));
    localControls.hidden=!reveal||source!=="local";remoteControls.hidden=!reveal||source==="local";
    musicInput.value=typeof musicSettings.links[source]==="string"?musicSettings.links[source]:"";
    if(source==="spotify"){serviceLink.href="https://open.spotify.com/";serviceLink.textContent="Open Spotify ↗";}
    else if(source==="apple"){serviceLink.href="https://music.apple.com/";serviceLink.textContent="Open Apple Music ↗";}
    else {serviceLink.removeAttribute("href");}
    musicStatus.textContent="";
  }
  sourceButtons.forEach(b=>b.addEventListener("click",()=>chooseSource(b.dataset.musicSource)));
  function loadPlayer(){
    if(source==="local")return;
    removeEmbed();
    try{
      const target=parseMusicLink(source,musicInput.value);
      audio.pause();
      const frame=document.createElement("iframe");frame.dataset.provider=source;
      frame.title=source==="spotify"?"Spotify player":"Apple Music player";
      frame.height=String(target.height);frame.width="100%";
      frame.allow="encrypted-media; clipboard-write; fullscreen; picture-in-picture; autoplay";
      frame.allowFullscreen=true;frame.referrerPolicy="strict-origin-when-cross-origin";
      frame.src=target.embed;embedHost.append(frame);
      openLink.href=target.open;openLink.hidden=false;
      musicSettings.links[source]=target.open;musicInput.value=target.open;persistMusic();
      musicStatus.textContent="";
    }catch(e){musicStatus.textContent=e.message;}
  }
  panel.querySelector("#ls-music-load").addEventListener("click",loadPlayer);
  musicInput.addEventListener("keydown",e=>{if(e.key==="Enter"){e.preventDefault();loadPlayer();}});
  panel.querySelector("#ls-music-clear").addEventListener("click",()=>{removeEmbed();delete musicSettings.links[source];musicInput.value="";persistMusic();musicStatus.textContent=""});
  // Never leave an online video playing in a closed/hidden panel.
  panel.addEventListener("toggle",()=>{if(!panel.open&&embedHost.children.length){removeEmbed();musicStatus.textContent="";}});
  chooseSource(source,false);

})();

/* Home wordmark: also upgrades an unchanged hero heading on existing copies. */
(() => {
  const heading=document.querySelector(".ls-hero h1");
  if(!heading || heading.classList.contains("ls-wordmark"))return;
  if(!/^(?:Media\s+)?LithoSphare$/i.test(heading.textContent.trim()))return;
  heading.classList.add("ls-wordmark");heading.setAttribute("aria-label","LithoSphare");
  const litho=document.createElement("span"),sphare=document.createElement("span");
  litho.className="ls-wordmark-litho";litho.textContent="Litho";
  sphare.className="ls-wordmark-sphare";sphare.textContent="Sphare";
  heading.replaceChildren(litho,sphare);
})();


/* Consistent signature wordmark across all existing pages. */
(() => {
  function updateWordmark(logo){
    if(logo.classList.contains("ls-brand-wordmark"))return;
    const name=logo.textContent.trim();
    if(!/^(?:Media\s+)?LithoSphare$/i.test(name))return;
    const litho=document.createElement("span"),sphare=document.createElement("span");
    litho.className="ls-wordmark-litho";litho.textContent="Litho";
    sphare.className="ls-wordmark-sphare";sphare.textContent="Sphare";
    logo.classList.add("ls-brand-wordmark");
    logo.setAttribute("aria-label","LithoSphare");
    logo.replaceChildren(litho,sphare);
  }
  document.querySelectorAll(".ls-nav .logo").forEach(updateWordmark);
  const lead=document.querySelector(".ls-hero .ls-lead");
  if(lead && /^Kenali dinamika litosfer melalui/i.test(lead.textContent.trim())){
    const ar=document.createElement("em"),au=document.createElement("em");
    ar.lang="en";ar.textContent="Augmented Reality";
    au.lang="en";au.textContent="Alternative Universe";
    lead.replaceChildren("Kenali dinamika litosfer melalui model 3D, ",ar,", dan ",au,".");
  }
  document.querySelectorAll(".ls-nav a").forEach(el=>{
    const label=el.textContent.trim();
    if(!["Alternative Universe","Quiz"].includes(label))return;
    el.lang="en";
    if(el.querySelector("em, i"))el.textContent=label;
  });
  document.querySelectorAll(".ls-path-card h2").forEach(el=>{
    const label=el.textContent.trim();
    if(!["Alternative Universe","Quiz"].includes(label)||el.querySelector("em"))return;
    const em=document.createElement("em");em.lang="en";em.textContent=label;el.replaceChildren(em);
  });
})();

/* Native collapsible reference lists; retain all existing bibliography entries. */
(() => {
  const selectors=".volcano-reference-card, .subduction-reference-card, .reference-card, .ls-references";
  document.querySelectorAll(selectors).forEach(section=>{
    if(section.querySelector(":scope > .ls-ref-details"))return;
    const title=Array.from(section.children).find(el=>/^H[1-6]$/.test(el.tagName));
    if(!title)return;
    const heading=title.textContent.trim().replace(/^📚\s*/u,"");
    if(!/daftar\s+pustaka|referensi/i.test(heading))return;
    const details=document.createElement("details");
    details.className="ls-ref-details";
    const summary=document.createElement("summary");
    summary.className="ls-ref-summary";
    const label=document.createElement("span");label.textContent=heading;
    const arrow=document.createElement("span");
    arrow.className="ls-ref-chevron";arrow.setAttribute("aria-hidden","true");
    summary.append(label,arrow);
    const body=document.createElement("div");
    body.className="ls-ref-body";
    for(const node of Array.from(section.childNodes)){
      if(node!==title)body.append(node);
    }
    title.remove();
    details.append(summary,body);section.append(details);
    section.classList.add("ls-ref-accordion");
  });
})();


/* QR AR: thematic images, conventional polarity fallback and direct AR link. */
(() => {
  const arUrls = {"gunung.png": "https://asblr.com/qCG7YCp", "kit-geologi.png": "https://asblr.com/vOZ6kUG", "subduksi.png": "https://asblr.com/tcCV47U", "tntbs.png": "https://asblr.com/cRBFemP"};
  document.querySelectorAll('img[src]').forEach(img => {
    const src=img.getAttribute('src');
    const match=src.match(/^(?:\.\/)?qr\/([^/?#]+\.png)(?:[?#].*)?$/i);
    if(!match || !Object.prototype.hasOwnProperty.call(arUrls,match[1])) return;
    const file=match[1], url=arUrls[file];
    if(img.dataset.lsArQrReady) return;
    img.dataset.lsArQrReady='true';
    img.classList.add('ls-ar-qr-theme');
    const controls=document.createElement('div');
    controls.className='ls-ar-qr-controls';
    const toggle=document.createElement('button');
    toggle.type='button';
    toggle.textContent='QR standar';
    toggle.setAttribute('aria-pressed','false');
    toggle.addEventListener('click',()=>{
      const standard=toggle.getAttribute('aria-pressed')!=='true';
      toggle.setAttribute('aria-pressed',String(standard));
      img.src='qr/'+(standard?'standar/':'')+file;
      toggle.textContent=standard?'QR tema':'QR standar';
    });
    const link=document.createElement('a');
    link.href=url;
    link.target='_blank';
    link.rel='noopener noreferrer';
    link.textContent='Buka AR ↗';
    controls.append(toggle,link);
    img.insertAdjacentElement('afterend',controls);
  });
})();
