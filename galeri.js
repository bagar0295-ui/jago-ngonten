/* Galeri lama: 75 video contoh ditambahkan ke deretan kartu gantung etalase. */
(()=>{const DATA=[{"t": "Dokumenter Hiu Indianapolis", "d": "1:38", "f": "galeri/dokumenter-hiu-indianapolis.mp4", "p": "galeri/dokumenter-hiu-indianapolis.webp"}, {"t": "Rockefeller — Silver Noir 3D", "d": "0:59", "f": "galeri/rockefeller-silver-noir-3d.mp4", "p": "galeri/rockefeller-silver-noir-3d.webp"}, {"t": "The Panic of 1907 — Silver Noir 3D", "d": "0:57", "f": "galeri/the-panic-of-1907-silver-noir-3d.mp4", "p": "galeri/the-panic-of-1907-silver-noir-3d.webp"}, {"t": "Faceless 5 Gaya (termasuk Stickman)", "d": "0:57", "f": "galeri/faceless-5-gaya-termasuk-stickman.mp4", "p": "galeri/faceless-5-gaya-termasuk-stickman.webp"}, {"t": "Faceless 3 Gaya", "d": "1:23", "f": "galeri/faceless-3-gaya.mp4", "p": "galeri/faceless-3-gaya.webp"}, {"t": "Roblox + Arcade + Motion V3", "d": "0:30", "f": "galeri/roblox-arcade-motion-v3.mp4", "p": "galeri/roblox-arcade-motion-v3.webp"}, {"t": "First Flight — Dokumenter Kit", "d": "0:17", "f": "galeri/first-flight-dokumenter-kit.mp4", "p": "galeri/first-flight-dokumenter-kit.webp"}, {"t": "ORCA — Film Hewan Faceless", "d": "", "f": "galeri/orca-film-hewan-faceless.mp4", "p": "galeri/orca-film-hewan-faceless.webp"}, {"t": "ASTEROID — versi Opus", "d": "", "f": "galeri/asteroid-versi-opus.mp4", "p": "galeri/asteroid-versi-opus.webp"}, {"t": "ASTEROID — versi Gratis (GLM)", "d": "1:56", "f": "galeri/asteroid-versi-gratis-glm.mp4", "p": "galeri/asteroid-versi-gratis-glm.webp"}, {"t": "Animasi Cerita 2D", "d": "1:31", "f": "galeri/animasi-cerita-2d.mp4", "p": "galeri/animasi-cerita-2d.webp"}, {"t": "Simulasi 3D", "d": "0:22", "f": "galeri/simulasi-3d.mp4", "p": "galeri/simulasi-3d.webp"}, {"t": "Stick Story 3D", "d": "1:00", "f": "galeri/stick-story-3d.mp4", "p": "galeri/stick-story-3d.webp"}, {"t": "Paper Atlas", "d": "0:29", "f": "galeri/paper-atlas.mp4", "p": "galeri/paper-atlas.webp"}, {"t": "Roblox 3D", "d": "0:51", "f": "galeri/roblox-3d.mp4", "p": "galeri/roblox-3d.webp"}, {"t": "Pixel Art", "d": "0:28", "f": "galeri/pixel-art.mp4", "p": "galeri/pixel-art.webp"}, {"t": "Narasi Angkasa", "d": "1:48", "f": "galeri/narasi-angkasa.mp4", "p": "galeri/narasi-angkasa.webp"}, {"t": "Cerita Horor", "d": "3:49", "f": "galeri/cerita-horor.mp4", "p": "galeri/cerita-horor.webp"}, {"t": "Animasi Iklan", "d": "0:56", "f": "galeri/animasi-iklan.mp4", "p": "galeri/animasi-iklan.webp"}, {"t": "Animasi Lagu", "d": "0:33", "f": "galeri/animasi-lagu.mp4", "p": "galeri/animasi-lagu.webp"}, {"t": "Gaya Animasi Explainer", "d": "4:12", "f": "galeri/gaya-animasi-explainer.mp4", "p": "galeri/gaya-animasi-explainer.webp"}, {"t": "Gaya Animasi Dhot", "d": "1:16", "f": "galeri/gaya-animasi-dhot.mp4", "p": "galeri/gaya-animasi-dhot.webp"}, {"t": "Animasi Drama Jelantah", "d": "2:33", "f": "galeri/animasi-drama-jelantah.mp4", "p": "galeri/animasi-drama-jelantah.webp"}, {"t": "Animasi Drama Spion", "d": "2:30", "f": "galeri/animasi-drama-spion.mp4", "p": "galeri/animasi-drama-spion.webp"}, {"t": "Animasi Rizky Riplay", "d": "1:14", "f": "galeri/animasi-rizky-riplay.mp4", "p": "galeri/animasi-rizky-riplay.webp"}, {"t": "Technical 3D Render", "d": "0:06", "f": "galeri/technical-render.mp4", "p": "galeri/technical-render.webp"}, {"t": "Block Avatar 3D", "d": "0:06", "f": "galeri/block-avatar.mp4", "p": "galeri/block-avatar.webp"}, {"t": "Sitcom Toon", "d": "0:06", "f": "galeri/sitcom-toon.mp4", "p": "galeri/sitcom-toon.webp"}, {"t": "Pensil Warna", "d": "0:06", "f": "galeri/colored-pencil.mp4", "p": "galeri/colored-pencil.webp"}, {"t": "Pop-Up Book 3D", "d": "0:06", "f": "galeri/popup-book.mp4", "p": "galeri/popup-book.webp"}, {"t": "Cinematic Pixel", "d": "0:06", "f": "galeri/cinematic-pixel.mp4", "p": "galeri/cinematic-pixel.webp"}, {"t": "Kartun 1930", "d": "0:06", "f": "galeri/vintage-toon.mp4", "p": "galeri/vintage-toon.webp"}, {"t": "Cat Air", "d": "0:06", "f": "galeri/watercolor-journey.mp4", "p": "galeri/watercolor-journey.webp"}, {"t": "Ukiran Museum", "d": "0:06", "f": "galeri/museum-engraving.mp4", "p": "galeri/museum-engraving.webp"}, {"t": "Mid-Century Toon", "d": "0:06", "f": "galeri/midcentury-toon.mp4", "p": "galeri/midcentury-toon.webp"}, {"t": "Siluet Senja", "d": "0:06", "f": "galeri/sunset-silhouette.mp4", "p": "galeri/sunset-silhouette.webp"}, {"t": "Naskah Emas", "d": "0:06", "f": "galeri/golden-manuscript.mp4", "p": "galeri/golden-manuscript.webp"}, {"t": "Buku Krayon", "d": "0:06", "f": "galeri/crayon-storybook.mp4", "p": "galeri/crayon-storybook.webp"}, {"t": "Poster Retro", "d": "0:06", "f": "galeri/flat-retro-poster.mp4", "p": "galeri/flat-retro-poster.webp"}, {"t": "Halftone", "d": "0:06", "f": "galeri/halftone-print.mp4", "p": "galeri/halftone-print.webp"}, {"t": "Wayang Bayangan", "d": "0:06", "f": "galeri/shadow-theatre.mp4", "p": "galeri/shadow-theatre.webp"}, {"t": "Film Bisu", "d": "0:06", "f": "galeri/silent-film.mp4", "p": "galeri/silent-film.webp"}, {"t": "Sketsa Digital", "d": "0:06", "f": "galeri/digital-sketch.mp4", "p": "galeri/digital-sketch.webp"}, {"t": "Kosmik", "d": "0:06", "f": "galeri/cosmic-vector.mp4", "p": "galeri/cosmic-vector.webp"}, {"t": "Pop Art", "d": "0:06", "f": "galeri/retro-pop-art.mp4", "p": "galeri/retro-pop-art.webp"}, {"t": "Cat Minyak", "d": "0:06", "f": "galeri/impasto-oil.mp4", "p": "galeri/impasto-oil.webp"}, {"t": "Cukil Kayu", "d": "0:06", "f": "galeri/woodcut-print.mp4", "p": "galeri/woodcut-print.webp"}, {"t": "Handycam 90-an", "d": "0:06", "f": "galeri/camcorder-90s.mp4", "p": "galeri/camcorder-90s.webp"}, {"t": "Bauhaus", "d": "0:06", "f": "galeri/bauhaus-geometry.mp4", "p": "galeri/bauhaus-geometry.webp"}, {"t": "Whiteboard", "d": "0:06", "f": "galeri/whiteboard-live.mp4", "p": "galeri/whiteboard-live.webp"}, {"t": "Catatan Bergambar", "d": "0:06", "f": "galeri/illustrated-notes.mp4", "p": "galeri/illustrated-notes.webp"}, {"t": "Papan Kapur", "d": "0:06", "f": "galeri/classic-chalkboard.mp4", "p": "galeri/classic-chalkboard.webp"}, {"t": "Dokumenter", "d": "0:06", "f": "galeri/cinematic-documentary.mp4", "p": "galeri/cinematic-documentary.webp"}, {"t": "Terminal CRT", "d": "0:06", "f": "galeri/crt-terminal.mp4", "p": "galeri/crt-terminal.webp"}, {"t": "1-Bit", "d": "0:06", "f": "galeri/onebit-mono.mp4", "p": "galeri/onebit-mono.webp"}, {"t": "Kenapa Bulan ngikutin kita?", "d": "1:29", "f": "galeri/wh1EkBVTyek.mp4", "p": "galeri/wh1EkBVTyek.webp"}, {"t": "Everest bukan nomor 1?", "d": "1:47", "f": "galeri/yK2z-yTxuP8.mp4", "p": "galeri/yK2z-yTxuP8.webp"}, {"t": "Seberapa jauh Matahari?", "d": "1:24", "f": "galeri/xDmN4rktkpc.mp4", "p": "galeri/xDmN4rktkpc.webp"}, {"t": "Ayam itu dinosaurus?", "d": "1:04", "f": "galeri/CJZCxaP6HZg.mp4", "p": "galeri/CJZCxaP6HZg.webp"}, {"t": "Penjara rasa vila?", "d": "1:44", "f": "galeri/llhhwPZRb7U.mp4", "p": "galeri/llhhwPZRb7U.webp"}, {"t": "Sriwijaya, kerajaan yang sempat hilang", "d": "0:45", "f": "galeri/R06dXbwjzA0.mp4", "p": "galeri/R06dXbwjzA0.webp"}, {"t": "Jalan 1.000 km dalam setahun", "d": "0:43", "f": "galeri/9e3i08uS0uU.mp4", "p": "galeri/9e3i08uS0uU.webp"}, {"t": "Pompeii, kota yang waktunya berhenti", "d": "0:46", "f": "galeri/Iv6EqIl3KwM.mp4", "p": "galeri/Iv6EqIl3KwM.webp"}, {"t": "Danau Toba dulunya gunung", "d": "0:38", "f": "galeri/wqy43rLTpkw.mp4", "p": "galeri/wqy43rLTpkw.webp"}, {"t": "Mary Celeste, kapal tanpa awak", "d": "0:41", "f": "galeri/D8zCNyo2JnQ.mp4", "p": "galeri/D8zCNyo2JnQ.webp"}, {"t": "Logam roket jatuh di Sampit", "d": "0:40", "f": "galeri/S0J19WxvtgU.mp4", "p": "galeri/S0J19WxvtgU.webp"}, {"t": "Kenapa seminggu 7 hari?", "d": "0:45", "f": "galeri/a9kC2yRz3Jk.mp4", "p": "galeri/a9kC2yRz3Jk.webp"}, {"t": "Kalau umur Bumi cuma 24 jam", "d": "0:40", "f": "galeri/VbTMEibUJec.mp4", "p": "galeri/VbTMEibUJec.webp"}, {"t": "Bunglon ganti warna bukan buat menyamar", "d": "0:35", "f": "galeri/jM0-q4rHrIQ.mp4", "p": "galeri/jM0-q4rHrIQ.webp"}, {"t": "Lompat ke lubang tembus Bumi", "d": "0:39", "f": "galeri/uNS6SJLjcK8.mp4", "p": "galeri/uNS6SJLjcK8.webp"}, {"t": "Kotoran wombat berbentuk kubus", "d": "0:42", "f": "galeri/RKwT62QPmrk.mp4", "p": "galeri/RKwT62QPmrk.webp"}, {"t": "Hiu lebih tua dari pohon", "d": "0:32", "f": "galeri/trpXtq3A0f0.mp4", "p": "galeri/trpXtq3A0f0.webp"}, {"t": "Hari tanpa bayangan", "d": "0:34", "f": "galeri/d-57hMWGkI8.mp4", "p": "galeri/d-57hMWGkI8.webp"}, {"t": "Jamur terbesar yang tak terlihat", "d": "0:36", "f": "galeri/m6osyNZKY80.mp4", "p": "galeri/m6osyNZKY80.webp"}, {"t": "Tambora menghapus musim panas", "d": "0:40", "f": "galeri/UOt7A8BT6dM.mp4", "p": "galeri/UOt7A8BT6dM.webp"}];
const jalur=document.getElementById("etJalur");if(!jalur)return;
const panggung=document.getElementById("etLayar");
const css=document.createElement("style");css.textContent=`
.et-jalur .gl-label{position:absolute;left:0;right:0;bottom:0;padding:22px 8px 8px;border-radius:0 0 11px 11px;background:linear-gradient(transparent,rgba(3,14,40,.88));color:#fff;font:800 12.5px/1.25 var(--bd,sans-serif);text-align:left;pointer-events:none}
.et-jalur .gl-label small{display:block;font-weight:700;opacity:.85}
#etLayar .gl-video{position:absolute;inset:0;width:100%;height:100%;object-fit:contain;object-position:50% 50%;background:#0a3f8f;opacity:0;pointer-events:none;z-index:3}
#etLayar .gl-video.gl-aktif{opacity:1}
#etLayar .gl-judul{position:absolute;left:12px;bottom:12px;z-index:5;max-width:calc(100% - 24px);padding:6px 12px;border-radius:999px;background:rgba(3,14,40,.78);color:#fff;font:800 13px/1.3 var(--bd,sans-serif);pointer-events:none;opacity:0;transition:opacity .2s}
#etLayar .gl-judul.gl-aktif{opacity:1}
`;document.head.append(css);

/* Pemutar galeri: video sendiri di dalam panggung tengah #etLayar,
   menggantikan adegan asli saat kartu galeri diklik. Tanpa overlay. */
const vid=document.createElement("video");
vid.className="gl-video";vid.loop=true;vid.playsInline=true;vid.setAttribute("playsinline","");
vid.preload="none";vid.disablePictureInPicture=true;vid.tabIndex=-1;
vid.muted=!(window.Suara&&Suara.hidup);
const judul=document.createElement("span");judul.className="gl-judul";judul.setAttribute("aria-hidden","true");
if(panggung)panggung.append(vid,judul);
document.addEventListener("suara",e=>{vid.muted=!e.detail});

let galeriAktif=false,galeriJalan=false;
const kartuGaleri=[];
function tandaiAktif(aktif){
 for(const b of kartuGaleri)b.setAttribute("aria-pressed",b===aktif);
 if(aktif)for(const b of jalur.querySelectorAll("button[data-id]"))b.setAttribute("aria-pressed","false");
}
function berhentiGaleri(){
 if(!galeriAktif)return;
 galeriAktif=false;galeriJalan=false;
 vid.pause();vid.removeAttribute("src");vid.removeAttribute("poster");vid.load();
 vid.classList.remove("gl-aktif");judul.classList.remove("gl-aktif");
 tandaiAktif(null);
}
/* Selama galeri aktif, video adegan asli jangan ikut muter di belakangnya
   (mis. saat tombol suara menyalakan ulang adegan lewat halaman.js). */
if(panggung)panggung.addEventListener("play",e=>{
 if(galeriAktif&&e.target!==vid&&e.target.tagName==="VIDEO")e.target.pause();
},true);
/* Kembali ke adegan asli: klik kartu scene, ketik kata, atau tekan kata. */
jalur.addEventListener("click",e=>{
 if(e.target.closest("button[data-id]"))berhentiGaleri();
},true);
document.addEventListener("input",e=>{
 if(e.target.classList&&e.target.classList.contains("kk-i"))berhentiGaleri();
},true);
document.addEventListener("click",e=>{
 if(e.target.closest&&e.target.closest(".kk-t,.kk-s,.et-putar"))berhentiGaleri();
},true);
if(panggung){
 let geserX=null;
 panggung.addEventListener("pointerdown",e=>{geserX=e.clientX},{passive:true});
 panggung.addEventListener("pointerup",e=>{
  if(geserX!==null&&Math.abs(e.clientX-geserX)>60)berhentiGaleri();
  geserX=null;
 },{passive:true});
 if("IntersectionObserver" in window){
  new IntersectionObserver(es=>{
   const terlihat=es[es.length-1].isIntersecting;
   if(!galeriAktif)return;
   if(terlihat&&galeriJalan)vid.play().catch(()=>{});
   else if(!terlihat)vid.pause();
  },{threshold:.3}).observe(panggung);
 }
 document.addEventListener("visibilitychange",()=>{
  if(!galeriAktif)return;
  if(document.hidden)vid.pause();
  else if(galeriJalan)vid.play().catch(()=>{});
 });
}
function putarGaleri(v,b){
 if(!panggung)return;
 galeriAktif=true;galeriJalan=true;
 for(const el of panggung.querySelectorAll("video:not(.gl-video)"))el.pause();
 vid.muted=!(window.Suara&&Suara.hidup);
 vid.poster=v.p;vid.src=v.f;vid.setAttribute("aria-label",v.t);
 vid.classList.add("gl-aktif");
 judul.textContent=v.t+(v.d?" \u00b7 "+v.d:"");judul.classList.add("gl-aktif");
 tandaiAktif(b);
 vid.play().catch(()=>{});
 const r=panggung.getBoundingClientRect();
 const terlihat=Math.min(r.bottom,innerHeight)-Math.max(r.top,0);
 if(terlihat<Math.min(r.height,innerHeight)*.7){
  const halus=!matchMedia("(prefers-reduced-motion: reduce)").matches;
  scrollBy({top:r.top-8,behavior:halus?"smooth":"auto"});
 }
}
const kosong=jalur.querySelector(".et-kosong");
for(const v of DATA){
 const li=document.createElement("li");
 const b=document.createElement("button");b.type="button";b.dataset.galeri=v.f;b.setAttribute("aria-pressed","false");b.setAttribute("aria-label","Putar video "+v.t);
 const img=document.createElement("img");img.src=v.p;img.alt=v.t;img.width=300;img.height=534;img.loading="lazy";img.decoding="async";
 const lab=document.createElement("span");lab.className="gl-label";lab.textContent=v.t;
 if(v.d){const s=document.createElement("small");s.textContent=v.d;lab.append(s)}
 b.append(img,lab);li.append(b);
 kartuGaleri.push(b);
 b.addEventListener("click",()=>{b.classList.remove("arus");b.classList.remove("ayun");void b.offsetWidth;b.classList.add("ayun");putarGaleri(v,b)});
 if(kosong)jalur.insertBefore(li,kosong);else jalur.append(li);
}

/* Ayun kartu galeri: fisika sama persis kartu adegan asli */
const tali=jalur.closest(".et-tali")||jalur.parentElement;
const kartu=[...jalur.querySelectorAll("button[data-galeri]")].map((b,i)=>({b,a:0,v:0,k:.85+((i*37)%10)/30}));
let arusAktif=false,raf=0,scrollTerakhir=tali?tali.scrollLeft:0,scrollPrev=scrollTerakhir,waktuPrev=0;
const jepit=(x,m)=>Math.max(-m,Math.min(m,x));
function langkah(now){
 const dt=Math.min((now-waktuPrev)/1000,.033)||.008;
 const target=jepit((scrollPrev-scrollTerakhir)/dt*.013,16);
 waktuPrev=now;scrollPrev=scrollTerakhir;
 let jalan=Math.abs(target)>.1;
 const lebarTali=tali?tali.clientWidth:innerWidth;
 for(const c of kartu){
  const r=c.b.getBoundingClientRect();
  const terlihat=r.right>-80&&r.left<innerWidth+80;
  if(!terlihat&&!c.a)continue;
  c.v+=((target-c.a)*150*c.k-c.v*4.2)*dt;
  c.a+=c.v*dt;
  if(!terlihat||(Math.abs(c.a)<.12&&Math.abs(c.v)<1.6&&!target)){c.a=c.v=0}
  else jalan=true;
  c.b.style.rotate=c.a?c.a.toFixed(2)+"deg":"";
 }
 raf=jalan?requestAnimationFrame(langkah):0;
}
function mulaiAyun(){
 if(arusAktif){arusAktif=false;for(const c of kartu)if(c.b.classList.contains("arus")){c.a=parseFloat(getComputedStyle(c.b).rotate)||0;c.b.classList.remove("arus")}}
 if(!raf){waktuPrev=performance.now();scrollPrev=scrollTerakhir;raf=requestAnimationFrame(langkah)}
}
if(tali)tali.addEventListener("scroll",()=>{scrollTerakhir=tali.scrollLeft;mulaiAyun()},{passive:true});
for(const c of kartu){
 let awal=null;
 c.b.addEventListener("pointerenter",e=>awal=[e.clientX,e.clientY]);
 c.b.addEventListener("pointermove",e=>{
  if(!awal||(e.clientX===awal[0]&&e.clientY===awal[1]))return;
  const dorong=jepit((e.clientX-awal[0])*11,100);awal=null;
  c.v-=Math.abs(dorong)<50?(dorong<0?-50:50):dorong;mulaiAyun();
 },{passive:true});
 c.b.addEventListener("animationend",()=>c.b.classList.remove("ayun"));
}
if("IntersectionObserver" in window&&tali){
 const io=new IntersectionObserver(es=>{
  let n=0;
  for(const e of es){if(e.isIntersecting){const b=e.target;b.style.setProperty("--j",(.06+(n++)*.095)+"s");arusAktif=true;b.classList.add("arus");io.unobserve(b);setTimeout(()=>{b.classList.remove("arus");arusAktif=false},2600)}}
 },{root:tali,threshold:.35});
 kartu.forEach(c=>io.observe(c.b));
}
})();
