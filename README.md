# Belajar Persiapan AWS

🌐 **Web: https://supishironeko.github.io/belajar-persiapan-aws/**

Tempat belajar gratis untuk persiapan ujian sertifikasi AWS, dalam bahasa Indonesia. Istilah teknis dan kata kunci soal tetap ditulis dalam bahasa Inggris, sama seperti di ujian aslinya.

> Ini materi belajar independen, bukan situs resmi AWS.

## Ujian yang tersedia

| Ujian | Status | Isi |
|---|---|---|
| **AWS Certified AI Practitioner (AIF-C01)** | ✅ Tersedia | Peta 5 domain, latihan soal, mind map, kamus layanan |
| **AWS Certified Cloud Practitioner (CLF-C02)** | 🚧 Segera hadir | Kerangka 4 domain resmi beserta bobotnya |

Ujian lain akan ditambahkan bertahap.

## Fitur

- **Pilih materi**: setelah login (atau masuk sebagai tamu), pilih ujian yang mau dipelajari. Pilihan terakhir diingat, dan bisa diganti kapan saja lewat tombol **Ganti materi**.
- **Peta domain**: diagram alur antar-domain yang saling nyambung, dengan penjelasan singkat, kata kunci soal, dan layanan AWS terkait untuk setiap topik.
- **Latihan soal**: soal acak gaya ujian (86 soal untuk AIF-C01). Bisa difilter per domain, dan pembahasannya tersedia dalam **EN / ID**: kenapa jawabannya benar, kenapa pilihan lain salah, kata kunci, dan tips. Di akhir ada skor dan opsi mengulang soal yang salah.
- **Mind map**: ringkasan semua domain dan topik. Cabangnya bisa dibuka dan ditutup.
- **Kamus layanan AWS**: fungsi tiap layanan dan kata pemicunya di soal. Bisa dicari.
- **Tema**: Sistem, Terang, atau Gelap.
- **Login (opsional)**: daftar/masuk dengan email. Data akun disimpan di Google Sheet pribadi pemilik situs, dan password hanya disimpan dalam bentuk hash.

Semua berjalan sebagai file statis (HTML, CSS, JS) di GitHub Pages, tanpa server atau API berbayar.

## Struktur folder

```
index.html            Halaman utama (semua track + data peta & kamus AIF-C01)
app.js                Tema, latihan soal, mind map, renderer track CLF-C02
auth.js               Layar pembuka, login, pemilih materi, perpindahan track
config.js             URL backend login, mode tamu, lama sesi
questions.js          Bank soal AIF-C01 (window.QUESTIONS)
mindmap.js            Data mind map AIF-C01 (window.MINDMAP)
tracks/clf-c02.js     Data track CLF-C02 (window.TRACK_CLF)
assets/               Logo situs, logo per ujian, favicon
backend/              Google Apps Script untuk login + panduan setup
tools/                Skrip pengecek bank soal
exam-topics.md        Daftar topik resmi AIF-C01
```

Hanya satu track yang tampil dalam satu waktu, diatur lewat `document.body.dataset.track` (`"aif"` atau `"clf"`). Pilihan pengunjung disimpan di `localStorage` (`aws_prep_track`).

## Menambah konten

**CLF-C02**
1. Isi array `tasks` di setiap domain pada `tracks/clf-c02.js`. `index.html` tidak perlu diubah.
2. Untuk latihan soal, isi `window.TRACK_CLF.questions` dengan format yang sama seperti `questions.js`, lalu sambungkan ke UI kuis (lihat komentar `TODO(CLF-C02 quiz)` di `app.js`).

**Ujian baru**
1. Buat file data baru di `tracks/` dengan pola yang sama seperti `tracks/clf-c02.js`.
2. Tambahkan logonya di `assets/`, satu kontainer `#track-<kode>` di `index.html`, dan satu kartu di layar pemilih materi.

## Cek sebelum push

```
node tools/check-questions.js     # validasi bank soal AIF-C01
node backend/test/mock-test.js    # tes backend login (pakai mock, tanpa internet)
```

## Login

Login memakai Google Apps Script yang terhubung ke Google Sheet pribadi. Panduan setup langkah demi langkah ada di [backend/SETUP.md](backend/SETUP.md).

- Jangan pernah menaruh password, data akun, atau ID spreadsheet di repo ini. Yang ada di `config.js` hanya URL Web App, dan URL itu bukan rahasia.
- Setelah mengubah `backend/Code.gs`, deploy ulang lewat **Deploy → Manage deployments → Edit → New version**. URL-nya tetap sama.
- Kalau `API_URL` di `config.js` dikosongkan, situs otomatis berjalan dalam mode tamu.
