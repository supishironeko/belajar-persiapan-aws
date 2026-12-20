# Belajar Persiapan AWS

🌐 **Web: https://supishironeko.github.io/belajar-persiapan-aws/**

Tempat belajar gratis untuk persiapan ujian sertifikasi AWS, dalam bahasa Indonesia. Istilah teknis dan kata kunci soal tetap ditulis dalam bahasa Inggris, sama seperti di ujian aslinya.

> Ini materi belajar independen, bukan situs resmi AWS.

## Ujian yang tersedia

| Ujian | Status | Isi |
|---|---|---|
| **AWS Certified AI Practitioner (AIF-C01)** | ✅ Tersedia | Peta 5 domain, latihan soal, mind map, kamus layanan |
| **AWS Certified Cloud Practitioner (CLF-C02)** | ✅ Tersedia | Peta 4 domain, latihan soal, mind map, kamus layanan |

Ujian lain akan ditambahkan bertahap.

## Fitur

- **Pilih materi**: setelah login (atau masuk sebagai tamu), pilih ujian yang mau dipelajari. Pilihan terakhir diingat, dan bisa diganti kapan saja lewat tombol **Ganti materi**.
- **Peta domain**: diagram alur antar-domain yang saling nyambung, dengan penjelasan singkat, kata kunci soal, dan layanan AWS terkait untuk setiap topik.
- **Latihan soal**: soal acak gaya ujian (114 soal untuk AIF-C01, 108 soal untuk CLF-C02). Bisa difilter per domain, dan pembahasannya tersedia dalam **EN / ID**: kenapa jawabannya benar, kenapa pilihan lain salah, kata kunci, dan tips. Di akhir ada skor (tersimpan terpisah per ujian) dan opsi mengulang soal yang salah.
- **Mind map**: ringkasan semua domain dan topik. Cabangnya bisa dibuka dan ditutup.
- **Kamus layanan AWS**: fungsi tiap layanan dan kata pemicunya di soal. Bisa dicari.
- **Tema**: Sistem, Terang, atau Gelap.
- **Login (opsional)**: daftar/masuk dengan email. Data akun disimpan di Google Sheet pribadi pemilik situs, dan password hanya disimpan dalam bentuk hash.

Semua berjalan sebagai file statis (HTML, CSS, JS) di GitHub Pages, tanpa server atau API berbayar.

## Struktur folder

```
index.html                  Halaman utama (semua track + data peta & kamus AIF-C01)
app.js                      Tema, renderer generik (peta, domain, kuis, mind map, kamus)
auth.js                     Layar pembuka, login, pemilih materi, perpindahan track
config.js                   URL backend login, mode tamu, lama sesi
questions.js                Bank soal AIF-C01 (window.QUESTIONS)
mindmap.js                  Data mind map AIF-C01 (window.MINDMAP)
tracks/clf-c02.js           Data domain & kamus layanan CLF-C02 (window.TRACK_CLF)
tracks/clf-c02-questions.js Bank soal CLF-C02 (window.CLF_QUESTIONS)
tracks/clf-c02-mindmap.js   Data mind map CLF-C02 (window.CLF_MINDMAP)
assets/                     Logo situs, logo per ujian, favicon
backend/                    Google Apps Script untuk login + panduan setup
tools/check-questions.js    Skrip pengecek bank soal AIF-C01
tools/check-clf-questions.js Skrip pengecek bank soal CLF-C02
exam-topics.md              Daftar topik resmi AIF-C01
exam-topics-clf-c02.md      Daftar topik resmi CLF-C02
```

Hanya satu track yang tampil dalam satu waktu, diatur lewat `document.body.dataset.track` (`"aif"` atau `"clf"`). Pilihan pengunjung disimpan di `localStorage` (`aws_prep_track`).

## Menambah ujian baru

1. Buat file data di `tracks/` mengikuti pola `tracks/clf-c02.js`, `tracks/clf-c02-questions.js`, dan `tracks/clf-c02-mindmap.js`.
2. Tambahkan logonya di `assets/`, kontainer `#track-<kode>` + `<div class="nav-links scroll" id="<kode>-nav">` di `index.html`, satu kartu di layar pemilih materi, lalu sambungkan ke renderer generik di `app.js`.

## Cek sebelum push

```
node tools/check-questions.js      # validasi bank soal AIF-C01
node tools/check-clf-questions.js  # validasi bank soal CLF-C02
node backend/test/mock-test.js     # tes backend login (pakai mock, tanpa internet)
```

## Login

Login memakai Google Apps Script yang terhubung ke Google Sheet pribadi. Panduan setup langkah demi langkah ada di [backend/SETUP.md](backend/SETUP.md).

- Jangan pernah menaruh password, data akun, atau ID spreadsheet di repo ini. Yang ada di `config.js` hanya URL Web App, dan URL itu bukan rahasia.
- Setelah mengubah `backend/Code.gs`, deploy ulang lewat **Deploy → Manage deployments → Edit → New version**. URL-nya tetap sama.
- Kalau `API_URL` di `config.js` dikosongkan, situs otomatis berjalan dalam mode tamu.
