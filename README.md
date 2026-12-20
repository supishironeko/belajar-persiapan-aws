# Belajar Persiapan AWS

Web: **https://supishironeko.github.io/belajar-persiapan-aws/**

Persiapan sertifikasi AWS dalam bahasa Indonesia: **AI Practitioner (AIF-C01)** & **Cloud Practitioner (CLF-C02)**.

- **AIF-C01 (AI Practitioner)**: diagram alur 5 domain ujian yang saling nyambung, dengan penjelasan singkat, kata kunci soal (English), layanan AWS terkait, latihan soal acak per domain (pembahasan EN / ID), mind map lengkap, dan kamus layanan AWS yang bisa dicari.
- **CLF-C02 (Cloud Practitioner)**: persiapan materi 4 domain resmi ujian (segera hadir).
- Tema terang / gelap otomatis mengikuti sistem atau manual.

Semua berjalan sebagai file statis (HTML, CSS, JS), tanpa server atau API berbayar.

Belajar Persiapan AWS adalah materi belajar independen, bukan situs resmi AWS.

## Struktur

Situs ini mendukung beberapa jalur sertifikasi (*track*) dalam satu halaman statis. Hanya satu track yang tampil pada satu waktu, dikendalikan oleh atribut `document.body.dataset.track` (`"aif"` atau `"clf"`). Pilihan terakhir pengunjung disimpan di `localStorage` (`aws_prep_track`) dan selalu bisa diubah kapan saja lewat tombol **Ganti materi** di navigasi atas.

- **AIF-C01 (`#track-aif`)**
  - Peta 5 domain (`D`) dan kamus layanan AWS (`S`): berada di script inline `index.html`.
  - Bank latihan soal dwibahasa (EN/ID): `questions.js` (`window.QUESTIONS`).
  - Data mind map interaktif: `mindmap.js` (`window.MINDMAP`).
  - Logo track: `assets/logo-aif.svg`.
- **CLF-C02 (`#track-clf`)**
  - Data track & 4 domain resmi: `tracks/clf-c02.js` (`window.TRACK_CLF`), dirender otomatis ke `#track-clf` oleh `app.js`.
  - Logo track: `assets/logo-clf.svg`.
- **Komponen bersama**
  - `assets/logo-site.svg` & `assets/favicon.svg`: logo situs dan favicon.
  - `auth.js` & `config.js`: splash screen, autentikasi opsional, pemilih materi (*track chooser*), dan perpindahan track (`window.AWSPrep`).
  - `app.js`: tema (Sistem/Terang/Gelap), generator latihan soal, dialog mind map, dan renderer shell CLF-C02.

### Cara menambah konten CLF-C02 nanti

1. Buka `tracks/clf-c02.js` dan isi array `tasks` pada tiap objek di `window.TRACK_CLF.domains` (tanpa perlu mengubah `index.html`).
2. Untuk mengaktifkan latihan soal CLF-C02, isi array `window.TRACK_CLF.questions` mengikuti format soal di `questions.js`, lalu gunakan ulang UI kuis di `app.js` (lihat komentar `TODO(CLF-C02 quiz)` di `app.js`).

## Cek bank soal

```
node tools/check-questions.js
```

## Login (opsional)

Situs ini memiliki splash screen dan sistem login email/password opsional yang ditenagai oleh Google Apps Script + Google Sheet pribadi (gratis, tanpa server berbayar). Secara default `API_URL` di `config.js` dibiarkan kosong sehingga pengunjung langsung bisa masuk dalam mode tamu.

Untuk mengaktifkan login dan pendaftaran akun, ikuti panduan langkah demi langkah di [backend/SETUP.md](backend/SETUP.md).
