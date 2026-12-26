// Kasir Jago Ngonten "Satu Dunia": modal pesanan -> closing lewat chat WhatsApp admin (wa.me). Tanpa server pembayaran.
{
const PIXEL_ID = ""; // Kosong di salinan ini: isi Pixel ID milikmu sendiri kalau mau melacak.
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const ls = { get: (k) => { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } }, set: (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} } };
const q = new URLSearchParams(location.search);
const tenangSekali = matchMedia("(prefers-reduced-motion: reduce)").matches;
const jariSaja = matchMedia("(pointer: coarse)").matches;

const dlg = $("#co"), form = $("#coForm"), bump = $("#coBump"), cKom = $("#coKom"), tombolBayar = $("#coPay");
const isian = ["nama", "email", "wa"].map((k) => form.elements[k]);

// ---------- Harga. Dihitung ulang tiap kali, jadi ikut berubah tepat 1 Januari walau halaman dibiarkan terbuka. ----------
const NAIK = Date.parse("2027-01-01T00:00:00+07:00");
const rupiah = (n) => "Rp" + String(Math.round(+n)).replace(/\B(?=(\d{3})+$)/g, "."); // tanpa toLocaleString: pemakaian pertamanya memuat data bahasa, ±80 ms di HP lambat
const promo = () => Date.now() < NAIK;
const HARGA = () => (promo() ? 119000 : 349000), BUMP = () => (promo() ? 50000 : 150000);
let kom = false; // paket: false = Skill Aja, true = Skill + Private Mentoring (style baru selamanya sudah termasuk, jadi tanpa centang tambahan)
const KOM = () => (promo() ? 219000 : 549000);
const total = () => (kom ? KOM() : HARGA() + (bump.checked ? BUMP() : 0));
const pilih = (k, gaya) => { kom = k; bump.checked = k || gaya; hitung(); };
const selisihKom = () => KOM() - HARGA() - BUMP();
let promoTampil = null;
function hitung() {
  const p = promo();
  if (p !== promoTampil) {
    promoTampil = p;
    $$("[data-harga]").forEach((e) => (e.textContent = rupiah(HARGA())));
    $$("[data-bump]").forEach((e) => (e.textContent = "+" + rupiah(BUMP())));
  }
  $("#coPayAmt").textContent = rupiah(total());
  $("#coBumpBox").classList.toggle("on", bump.checked);
  cKom.checked = kom; $("#coKomBox").classList.toggle("on", kom);
  $("#coKomHarga").textContent = "+" + rupiah(selisihKom()); // yang benar-benar ditambahkan ke total
  $("#coHarga").textContent = rupiah(HARGA());
  $("#coBantu").textContent = kom ? "Kami bantu pasang sampai jalan, lewat Discord." : "Panduan pasang tertulis sudah termasuk.";
  // Rincian selalu terlihat di atas tombol bayar, supaya tambahan yang tercentang tidak terlewat.
  const rb = (n) => n / 1000 + "rb";
  $("#coRinci").innerHTML = bump.checked
    ? `<span>${rb(HARGA())} + skill baru ${rb(BUMP())}${kom ? ` + private mentoring ${rb(selisihKom())}` : ""}</span><button type="button" id="coLepas" aria-label="Hapus semua tambahan">Hapus</button>`
    : "";
  const lepas = $("#coLepas");
  if (lepas) lepas.onclick = () => pilih(false, false);
}
cKom.addEventListener("change", () => { kom = cKom.checked; if (kom) bump.checked = true; hitung(); if (kom) px("AddToCart", { value: selisihKom(), currency: "IDR", content_ids: ["komunitas"] }); });
bump.addEventListener("change", () => { if (!bump.checked) kom = false; hitung(); // bimbingan sepaket dengan style baru
  if (bump.checked) px("AddToCart", { value: BUMP(), currency: "IDR", content_ids: ["update-selamanya"] }); });
hitung();

// ---------- Pixel + sumber kunjungan ----------
if (PIXEL_ID) {
  !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');
  fbq("init", PIXEL_ID); fbq("track", "PageView");
}
const px = (name, data, id) => { if (window.fbq) fbq("track", name, data, id ? { eventID: id } : undefined); };
// ---------- Jendela: tampil dulu, sisanya belakangan ----------
let pesanWa = ""; // link wa.me pesanan terakhir, buat tombol "Buka lagi chat WhatsApp"
const langkah = (s) => $(`.co-step[data-step=${s}]`, dlg);
const step = (s) => { $$(".co-step", dlg).forEach((el) => { el.hidden = el.dataset.step !== s; if (!el.hidden) $(".co-gulir", el).scrollTop = 0; }); };
const sesudahTampil = (f) => requestAnimationFrame(() => setTimeout(f, 0));

// Satu catatan riwayat selama jendela terbuka: tombol kembali HP menutup jendela, bukan meninggalkan halaman.
let jejak = false, mundur = false, videoJeda = [];
const tandai = () => { if (jejak || mundur || !dlg.open) return; history.pushState({ co: 1 }, "", location.href); jejak = true; };
if (history.state?.co) history.replaceState(null, "", location.href);

function kunci(ya) {
  const h = document.documentElement;
  if (ya === h.classList.contains("co-kunci")) return;
  if (ya) {
    const bar = innerWidth - h.clientWidth; // lebar bilah gulir di PC, supaya halaman tidak bergeser
    h.classList.add("co-kunci");
    if (bar > 0) h.style.paddingRight = bar + "px";
    // Video latar dihentikan selama jendela terbuka: HP murah jadi lega, suaranya tidak mengganggu.
    videoJeda = $$("video").filter((v) => !v.paused); videoJeda.forEach((v) => v.pause());
  } else {
    h.classList.remove("co-kunci"); h.style.paddingRight = "";
    videoJeda.forEach((v) => v.play().catch(() => {})); videoJeda = [];
  }
  document.dispatchEvent(new CustomEvent(ya ? "co:buka" : "co:tutup")); // halaman boleh menghentikan animasinya sendiri
}
// show(), bukan showModal(): showModal membuat browser menghitung ulang gaya SELURUH halaman sebelum jendela tampil (40-180 ms di CPU 6x lambat, diukur
// di uji-kasir). Hasil yang sama (latar tidak bisa disentuh/difokus, Escape menutup) dipasang lewat `inert` sesudah jendela tampil.
let diam = [];
const diamkan = (ya) => {
  if (ya) { diam = [...document.body.children].filter((e) => e !== dlg && !e.inert && !/^(SCRIPT|STYLE|LINK|IFRAME)$/.test(e.tagName)); diam.forEach((e) => (e.inert = true)); }
  else { diam.forEach((e) => (e.inert = false)); diam = []; }
};
// Papan ketik: sesudah jendela ditutup, fokus kembali ke tombol yang membukanya (bawaan peramban gagal karena halamannya masih `inert`).
// Hanya kalau ditutup dengan papan ketik; sesudah sentuhan, garis fokusnya cuma mengganggu.
let asal = null, denganKunci = false;
function tampil() {
  if (dlg.open) return;
  asal = document.activeElement; denganKunci = false;
  dlg.show();
  // HP: fokus ke judul supaya papan ketik tidak langsung menutup isian. PC: langsung ke isian kosong pertama.
  if (!langkah("form").hidden) (jariSaja ? $("#coJudul") : isian.find((i) => !i.value) || tombolBayar).focus({ preventScroll: true });
  sesudahTampil(() => { if (!dlg.open) return; tandai(); kunci(true); dlg.classList.add("ada"); setTimeout(() => dlg.open && !diam.length && diamkan(true), 350); });
}
addEventListener("keydown", (e) => { if (e.key === "Escape" && dlg.open && !e.defaultPrevented && !e.isComposing) { e.preventDefault(); denganKunci = true; dlg.close(); } });
// Gurita di atas lembar menyesuaikan ruang yang ada; menyelam kalau tidak muat (isian merah, papan ketik, layar pendek).
const bingkai = $(".co-bingkai");
const ruang = () => { if (!dlg.open) return; const r = bingkai.offsetTop - 12; dlg.classList.toggle("sembunyi", r < 72); dlg.style.setProperty("--s", Math.max(0.72, Math.min(1.3, r / 101)).toFixed(2)); };
if (window.ResizeObserver) new ResizeObserver(ruang).observe(bingkai);
dlg.addEventListener("close", () => {
  layar(); diamkan(false); step("form"); // reset + sinkron centang tambahan di bagian harga
  kunci(false);
  if (denganKunci && asal && asal !== document.body && asal.isConnected) asal.focus({ preventScroll: true });
  asal = null;
  if (jejak) { jejak = false; mundur = true; history.back(); }
});
addEventListener("popstate", (e) => {
  if (mundur) { mundur = false; tandai(); return; }
  if (dlg.open) { jejak = false; dlg.close(); }
  else if (e.state?.co) { jejak = true; tampil(); }
});
$("#coClose").addEventListener("click", (e) => { denganKunci = !e.detail; dlg.close(); });
// Ketuk di luar lembar = tutup, hanya di langkah isian (isiannya tetap tersimpan) dan hanya kalau tekanannya juga mulai di luar.
let mulaiLuar = false;
dlg.addEventListener("pointerdown", (e) => (mulaiLuar = e.target === dlg));
dlg.addEventListener("click", (e) => { if (e.target === dlg && mulaiLuar && !langkah("form").hidden && !tombolBayar.disabled) dlg.close(); });
// iOS lama: halaman di belakang tidak ikut tergulir.
let jariY = 0;
dlg.addEventListener("touchstart", (e) => (jariY = e.touches[0].clientY), { passive: true });
dlg.addEventListener("touchmove", (e) => {
  if (e.touches.length > 1 || !e.cancelable) return;
  const g = e.target.closest?.(".co-gulir"), d = jariY - e.touches[0].clientY;
  if (!g || (d < 0 && g.scrollTop <= 0) || (d > 0 && g.scrollTop + g.clientHeight >= g.scrollHeight - 1)) e.preventDefault();
}, { passive: false });

// ---------- Papan ketik: jendela mengikuti bagian layar yang benar-benar terlihat ----------
const vv = window.visualViewport;
let penuh = 0, lebarPenuh = 0;
function layar() {
  const t = Math.round(vv ? vv.height : innerHeight), a = Math.round(vv ? vv.offsetTop : 0);
  if (innerWidth !== lebarPenuh) { lebarPenuh = innerWidth; penuh = 0; }
  penuh = Math.max(penuh, t, innerHeight);
  if (vv && vv.scale > 1.05) return; // sedang dicubit-perbesar: jangan diganggu
  const ketik = dlg.open && jariSaja && penuh - t > 120 && isian.includes(document.activeElement);
  dlg.classList.toggle("ketik", ketik);
  const geser = dlg.open && (a > 0 || innerHeight - t > 60);
  dlg.classList.toggle("geser", geser);
  dlg.style.setProperty("--tinggi", geser ? t + "px" : "100%");
  dlg.style.setProperty("--atas", geser ? a + "px" : "0px");
  if (ketik) perlihatkan(document.activeElement);
}
function perlihatkan(el) {
  const g = el.closest(".co-gulir"), f = el.closest(".co-f"); if (!g || !f) return;
  const r = f.getBoundingClientRect(), b = g.getBoundingClientRect(), galat = f.nextElementSibling, bawah = galat && !galat.hidden ? galat.getBoundingClientRect().bottom : r.bottom;
  // Kalau muat, isian berikutnya ikut kelihatan, jadi tinggal diketuk.
  const lanjut = isian[isian.indexOf(el) + 1]?.closest(".co-f").getBoundingClientRect().bottom || 0, ujung = lanjut - r.top < b.height - 16 ? Math.max(bawah, lanjut) : bawah;
  if (r.top < b.top + 8) g.scrollTop -= b.top + 8 - r.top;
  else if (ujung > b.bottom - 8) g.scrollTop += ujung - b.bottom + 8;
}
if (vv) { vv.addEventListener("resize", layar); vv.addEventListener("scroll", layar); }
addEventListener("resize", layar);
form.addEventListener("focusin", () => sesudahTampil(layar));
form.addEventListener("focusout", () => setTimeout(layar, 80));

const saved = ls.get("jn-pembeli") || {};
isian.forEach((i) => saved[i.name] && (i.value = saved[i.name]));
// Pemanasan saat senggang: huruf dan tata letak jendela dihitung sekali tanpa terlihat, supaya ketukan pertama secepat ketukan kedua.
// Menunggu orangnya berhenti menggulir, dan dihitung di dalam gambar biasa (tidak dipaksa), jadi tidak pernah menjadi sentakan di tengah gulir.
let gulirAkhir = -1e9; addEventListener("scroll", () => (gulirAkhir = performance.now()), { passive: true });
const panaskan = () => {
  if (dlg.open) return;
  if (performance.now() - gulirAkhir < 700) return nantiPanas(900);
  dlg.classList.add("panas"); requestAnimationFrame(() => requestAnimationFrame(() => dlg.classList.remove("panas")));
};
const nantiPanas = (ms = 400) => setTimeout(() => (window.requestIdleCallback ? requestIdleCallback(panaskan, { timeout: 5000 }) : panaskan()), ms);
document.readyState === "complete" ? nantiPanas() : addEventListener("load", () => nantiPanas());

function bukaKasir(tb) {
  pilih(tb.dataset.beli === "komunitas", tb.dataset.beli === "bundle");
  bersih(); step("form"); tampil();
  sesudahTampil(() => px("InitiateCheckout", { value: total(), currency: "IDR", content_ids: kom ? ["all-access", "komunitas"] : ["all-access"] }));
}
// Didengar di dokumen: tombol yang muncul belakangan (pemutar video, bilah bawah) ikut jalan.
document.addEventListener("click", (ev) => { const tb = ev.target.closest?.("[data-beli]"); if (!tb || dlg.contains(tb)) return; ev.preventDefault(); bukaKasir(tb); });

// ---------- Isian ----------
const periksa = {
  nama: (v) => (v.length < 2 ? "Namanya belum diisi." : ""),
  email: (v) => (!v ? "Emailnya belum diisi. Admin perlu buat kirim linknya." : !/^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i.test(v) ? "Emailnya ada yang kurang. Contoh: nama@gmail.com" : ""),
  wa: (v) => (!v ? "Nomor WA-nya belum diisi." : v.replace(/\D/g, "").length < 9 ? "Nomornya kurang panjang. Cek lagi, ya." : ""),
};
const tandaiSalah = (k, msg) => {
  const i = form.elements[k], g = $("#coG-" + k);
  i.closest(".co-f").classList.toggle("salah", !!msg);
  msg ? i.setAttribute("aria-invalid", "true") : i.removeAttribute("aria-invalid");
  g.textContent = msg; g.hidden = !msg;
};
const bersih = () => { $("#coErr").hidden = true; isian.forEach((i) => tandaiSalah(i.name, "")); };
const salah = (msg, field) => {
  if (field && form.elements[field]) { tandaiSalah(field, msg); form.elements[field].focus(); sesudahTampil(() => perlihatkan(form.elements[field])); return; }
  const e = $("#coErr"); e.textContent = msg; e.hidden = false;
};
// Salah ketik nama domain email paling sering bikin link unduhan nyasar.
const DOMAIN = { "gmial.com": "gmail.com", "gmai.com": "gmail.com", "gmal.com": "gmail.com", "gamil.com": "gmail.com", "gmali.com": "gmail.com", "gnail.com": "gmail.com", "gmaill.com": "gmail.com", "gmail.co": "gmail.com", "gmail.cm": "gmail.com", "gmail.om": "gmail.com", "gmail.id": "gmail.com", "yaho.com": "yahoo.com", "yahooo.com": "yahoo.com", "yhoo.com": "yahoo.com", "hotmial.com": "hotmail.com", "hotmai.com": "hotmail.com", "outlok.com": "outlook.com", "iclod.com": "icloud.com" };
let dilewati = "";
function sarankan() {
  const v = form.elements.email.value.trim(), [a, d = ""] = v.split("@"), dk = d.toLowerCase().replace(/\.(con|cok|vom|xom|comm)$/, ".com"), usul = DOMAIN[dk] || (dk !== d.toLowerCase() ? dk : ""), s = $("#coSaran");
  s.hidden = !(a && usul);
  if (!s.hidden) { const b = document.createElement("b"); b.textContent = a + "@" + usul; s.replaceChildren("Maksudnya ", b, "? Ketuk untuk pakai"); s.dataset.jadi = a + "@" + usul; }
  return !s.hidden;
}
$("#coSaran").addEventListener("click", () => { form.elements.email.value = $("#coSaran").dataset.jadi; $("#coSaran").hidden = true; $("#coErr").hidden = true; tandaiSalah("email", ""); });
isian.forEach((i, n) => {
  i.addEventListener("input", () => { if (i.hasAttribute("aria-invalid")) tandaiSalah(i.name, periksa[i.name](i.value.trim())); if (i.name === "email" && !$("#coSaran").hidden) sarankan(); });
  // Ditunda sedikit: baris galat yang muncul tepat saat jari turun bisa menggeser benda yang sedang diketuk.
  i.addEventListener("blur", () => setTimeout(() => { const v = i.value.trim(); if (v && document.activeElement !== i) tandaiSalah(i.name, periksa[i.name](v)); if (i.name === "email") sarankan(); }, 180));
  // Tombol "berikutnya" di papan ketik pindah isian, tidak langsung mengirim.
  if (n < 2) i.addEventListener("keydown", (e) => { if (e.key === "Enter" && !e.isComposing) { e.preventDefault(); isian[n + 1].focus(); } });
});

const WA_ADMIN = "6285748513572"; // 085748513572
function linkWa(d) {
  const paket = kom ? "Skill + Private Mentoring" : "Skill Aja";
  const baris = [
    "Halo kak, aku mau pesan Jago Ngonten.",
    "",
    "Paket: " + paket + " (3D Stick + 36 style bonus + 90 skill Animasi viral + course video materi pelajaran)",
  ];
  if (kom) baris.push("Termasuk: Dapat skill baru terus + Private mentoring (dibimbing sampai video pertama jadi)");
  else if (bump.checked) baris.push("Tambahan: Dapat skill baru terus (+" + rupiah(BUMP()) + ")");
  baris.push("Total: " + rupiah(total()), "", "Nama: " + d.nama, "Email: " + d.email, "No. WhatsApp: " + d.wa, "",
    "Mohon dipandu cara bayarnya ya kak. Terima kasih!");
  const teks = encodeURIComponent(baris.join("\n"));
  // Android: tembak langsung ke aplikasi WhatsApp, link web perantara mental di Chrome tablet.
  return /Android/i.test(navigator.userAgent)
    ? "whatsapp://send?phone=" + WA_ADMIN + "&text=" + teks
    : "https://api.whatsapp.com/send?phone=" + WA_ADMIN + "&text=" + teks;
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  if (tombolBayar.disabled) return;
  const d = { nama: form.elements.nama.value.trim(), email: form.elements.email.value.trim(), wa: form.elements.wa.value.trim() };
  $("#coErr").hidden = true;
  const galat = ["nama", "email", "wa"].filter((key) => { const m = periksa[key](d[key]); tandaiSalah(key, m); return m; });
  if (galat.length) { const el = form.elements[galat[0]]; el.focus({ preventScroll: true }); perlihatkan(el); return; }
  if (sarankan() && dilewati !== d.email) { dilewati = d.email; salah("Emailnya sudah benar? Kalau ya, tekan tombol Chat WhatsApp lagi."); $("#coSaran").focus({ preventScroll: true }); $("#coSaran").scrollIntoView({ block: "nearest" }); return; }
  ls.set("jn-pembeli", d);
  px("AddPaymentInfo", { value: total(), currency: "IDR" });
  pesanWa = linkWa(d);
  $("#coWaLagi").href = pesanWa;
  $$(".co-nama", dlg).forEach((el) => (el.textContent = d.nama.split(" ")[0]));
  $$(".co-total", dlg).forEach((el) => (el.textContent = rupiah(total())));
  step("wa");
  // Pindah di tab yang sama: window.open tab baru mental/diblokir di Chrome tablet & browser dalam aplikasi.
  location.href = pesanWa;
});

// Langkah konfirmasi: buka lagi chat, atau balik ganti paket/data.
dlg.addEventListener("click", (e) => {
  const a = e.target.closest("[data-co]");
  if (a && a.dataset.co === "ulang") { bersih(); step("form"); }
});
// Pesanan lama dari alur pembayaran sebelumnya tidak dipakai lagi; bersihkan supaya bilah bawah tidak mengingatkan "Lanjut bayar".
try { localStorage.removeItem("jn-pesanan"); localStorage.removeItem("jn-purchase"); } catch {}

// Tombol beli yang sempat ditekan sebelum kode ini selesai dimuat (dicatat skrip kecil di kepala halaman).
window.CO_SIAP = 1;
if (window.TEKAN) { const tb = window.TEKAN; window.TEKAN = null; if (!dlg.open) bukaKasir(tb); }
}
