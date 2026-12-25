# Jago Ngonten — web jualan 3D Stick

Halaman jualan Jago Ngonten (3D Stick) untuk domain **jagongonten.my.id**.
Aset visual, skrip, dan teks web TypeMotion dipakai ulang dan di-rebrand menjadi
Jago Ngonten atas izin Rendy (partner bisnis TypeMotion), dikonfirmasi lewat
WhatsApp 25 Desember 2026 ("Gas bro boleh", hasil diminta dikabari).

## Closing: WhatsApp

Tidak ada checkout/pembayaran di situs. Semua tombol beli membuka modal pesanan
(pilih paket: Skill Aja Rp199.000, tambahan "Dapat skill baru terus" +Rp50.000,
atau Skill + Komunitas Rp299.000; harga coret Rp349.000/Rp549.000 berlaku
mulai 1 Januari 2027), lalu tombol submit membuka chat WhatsApp admin
**085748513572** (`wa.me/6285748513572`) dengan pesan terisi paket, tambahan,
total, nama, email, dan nomor WhatsApp pembeli. Cara bayar dipandu admin di
chat; link dikirim lewat chat setelah pembayaran terkonfirmasi.

## Jalankan lokal

```bash
python3 -m http.server 8080 --directory jago-ngonten-baru
```

Buka `http://127.0.0.1:8080/`.

Untuk hosting statis (mis. GitHub Pages), unggah seluruh isi folder ini
(bukan foldernya) ke root domain. Situs murni statis: tidak ada folder `api/`
dan tidak ada panggilan ke server pembayaran.

## Isi

- `index.html` — halaman lengkap, CSS dan skrip inline.
- `halaman.js`, `kasir.js`, `adegan.js`, `suara.js`, `lengan.js`, `tokoh.js` — skrip situs (`kasir.js` = modal pesanan + closing WhatsApp).
- `a/`, `a/k/` — ilustrasi bagian halaman.
- `h/` — poster, video hero, `sentuh.json`.
- `i/` — poster dan video dunia alternatif.
- `v/baru/` — 11 dunia x poster/video desktop dan HP.
- `s/`, `t/`, `l/`, `b/`, `k/` — tekstur, sprite tokoh, audio, dan klip preview.
- `huruf/` — font situs.
- `ikon-kecil.png`, `bagikan.jpg` — favicon dan gambar bagikan (og:image).

## Catatan

- Instagram: @jagongonten.my.id.
- Pixel Facebook kosong (`PIXEL_ID` di `kasir.js`); isi ID sendiri kalau mau melacak.
- Semua video, animasi WebGL, audio, dan dunia alternatif (`?dunia=dino`, `?dunia=tornado`, dst.) dimuat dari file lokal.
