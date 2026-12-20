# Belajar Persiapan AWS

🌐 **Web: https://supishironeko.github.io/belajar-persiapan-aws/**

Tempat belajar gratis untuk persiapan ujian sertifikasi AWS, dalam bahasa Indonesia. Istilah teknis dan kata kunci soal tetap ditulis dalam bahasa Inggris, sama seperti di ujian aslinya.

> Ini materi belajar independen, bukan situs resmi AWS.

## Ujian yang tersedia

| Ujian | Level | Status | Isi |
|---|---|---|---|
| **AWS Certified AI Practitioner (AIF-C01)** | Foundational | ✅ Tersedia | Peta 5 domain, 134 latihan soal EN/ID, mind map, kamus layanan, sumber belajar gratis |
| **AWS Certified Cloud Practitioner (CLF-C02)** | Foundational | ✅ Tersedia | Peta 4 domain, 128 latihan soal EN/ID, mind map, kamus layanan, sumber belajar gratis |
| **AWS Certified CloudOps Engineer - Associate (SOA-C03)** | Associate | ✅ Tersedia | Peta 5 domain, 124 latihan soal EN/ID, mind map, kamus layanan |
| **AWS Certified Solutions Architect - Associate (SAA-C03)** | Associate | ✅ Tersedia | Peta 4 domain, 136 latihan soal EN/ID, mind map, kamus layanan |
| **AWS Certified Data Engineer - Associate (DEA-C01)** | Associate | ✅ Tersedia | Peta 4 domain, 136 latihan soal EN/ID, mind map, kamus layanan |
| **AWS Certified Developer - Associate (DVA-C02)** | Associate | ✅ Tersedia | Peta 4 domain, 136 latihan soal EN/ID, mind map, kamus layanan |
| **AWS Certified AI Business Strategist (AIB-C01)** | Business | ✅ Tersedia | Peta 4 domain, 128 latihan soal EN/ID, mind map, kamus konsep & layanan |
| **AWS Certified Advanced Networking - Specialty (ANS-C01)** | Specialty | ✅ Tersedia | Peta 4 domain, 136 latihan soal EN/ID, mind map, kamus layanan & protokol |

Ujian lainnya dapat ditambahkan bertahap mengikuti struktur registry.

## Fitur

- **Pilih materi**: setelah login (atau masuk sebagai tamu), pilih ujian yang dikelompokkan berdasarkan level (**Foundational**, **Associate**, **Specialty**, dan **Business** — kelompok khusus profesional bisnis non-teknis tanpa coding atau hands-on AWS, mengikuti panduan resmi AIB-C01 yang tidak menetapkan level Foundational/Associate). Pilihan terakhir diingat, dan bisa diganti kapan saja lewat tombol **Ganti materi**. Data tiap ujian non-AIF dimuat secara *lazy loading* saat pertama kali dibuka agar halaman awal tetap cepat.
- **Peta domain**: diagram alur antar-domain yang saling nyambung, dengan penjelasan singkat, kata kunci soal, dan layanan AWS terkait untuk setiap topik.
- **Latihan soal**: soal acak gaya ujian (134 soal AIF-C01, 128 soal CLF-C02, 124 soal SOA-C03, 136 soal SAA-C03, 136 soal DEA-C01, 136 soal DVA-C02, 128 soal AIB-C01, 136 soal ANS-C01). Bisa difilter per domain, dan pembahasannya tersedia dalam **EN / ID**: kenapa jawabannya benar, kenapa pilihan lain salah, kata kunci, dan tips. Di akhir ada skor (tersimpan terpisah per ujian) dan opsi mengulang soal yang salah.
- **Mind map**: ringkasan semua domain dan topik. Cabangnya bisa dibuka dan ditutup.
- **Kamus layanan AWS**: fungsi tiap layanan dan kata pemicunya di soal. Bisa dicari.
- **Tema**: Sistem, Terang, atau Gelap.
- **Login (opsional)**: daftar/masuk dengan email. Data akun disimpan di Google Sheet pribadi pemilik situs, dan password hanya disimpan dalam bentuk hash.

Semua berjalan sebagai file statis (HTML, CSS, JS) di GitHub Pages maupun langsung lewat `file://`, tanpa build step, server, atau API berbayar.

## Tampilan belajar (AIF & CLF)

Jalur **AIF-C01** dan **CLF-C02** memakai tampilan buku catatan belajar (`layout: 'study'` di `tracks/registry.js`, seluruh aturan CSS di `study.css` terisolasi di bawah `body[data-layout="study"]`):

- **Navigasi satu tampilan per halaman** lewat hash routing (`#ringkasan`, `#bab-1`…`#bab-N`, `#bab-2/2.3`, `#latihan`, `#layanan`, `#sumber`), dengan daftar isi (*sidebar*) menempel di kiri pada desktop dan laci *Daftar isi* di bawah 1024px.
- **Ringkasan ujian** menampilkan fakta ujian (`examFacts`), batang proporsi bobot tiap bab yang bisa diklik, ringkasan alur antar-bab, dan progres belajar.
- **Jebakan ujian** di setiap topik menyajikan poin jebakan umum ujian (kalimat singkat bahasa Indonesia, petunjuk bahasa Inggris, dan tautan sumber resmi AWS) agar konsep beda tipis lebih mudah diingat.
- **Status siklus hidup layanan** (*lifecycle badges*) tampil ringkas di kamus layanan dan daftar layanan terkait pada pelajaran untuk menandai layanan yang tidak menerima pelanggan baru, akan berakhir, sudah dihentikan, atau berganti nama beserta tautan resminya.
- **Sumber belajar gratis (`#sumber`)** menghimpun bacaan gratis resmi AWS (exam guide, dokumentasi, whitepaper) yang dikelompokkan berdasarkan jenis, lengkap dengan alasan kegunaan dan bab/topik terkait.
- **Tandai sudah paham** pada tiap topik disimpan di `localStorage` (`aif_c01_progress` / `clf_c02_progress`), otomatis memperbarui centang dan hitungan `x/y` di daftar isi serta target tombol **Lanjutkan belajar**.
- **Tautan layanan terkait** di tiap topik langsung membuka `#layanan` dengan kotak pencarian sudah terisi nama layanan tersebut.
- Track lain (SOA, SAA, DEA, DVA, AIB, ANS) tetap memakai tampilan lama tanpa perubahan; mengaktifkan tampilan baru untuk track lain cukup menambahkan `layout: 'study'` dan `progressKey` di `tracks/registry.js`.

## Struktur folder

```
index.html                      Halaman utama (shell, tema, data peta & kamus AIF-C01)
study.css                       Gaya tampilan belajar (scoped di bawah body[data-layout="study"])
app.js                          Tema, renderer generik & tampilan belajar, lazy loader & retry UI per track
auth.js                         Layar pembuka, login, pemilih materi berbasis registry, pindah track
config.js                       URL backend login, mode tamu, lama sesi
questions.js                    Bank soal AIF-C01 (window.QUESTIONS)
mindmap.js                      Data mind map AIF-C01 (window.MINDMAP)
tracks/registry.js              Registry terpusat seluruh ujian (metadata, level, file, localStorage keys)
tracks/clf-c02.js               Data domain & kamus layanan CLF-C02 (window.TRACK_CLF)
tracks/clf-c02-questions.js     Bank soal CLF-C02 (window.CLF_QUESTIONS)
tracks/clf-c02-mindmap.js       Data mind map CLF-C02 (window.CLF_MINDMAP)
tracks/soa-c03.js               Data domain & kamus layanan SOA-C03 (window.TRACK_SOA)
tracks/soa-c03-questions.js     Bank soal SOA-C03 (window.SOA_QUESTIONS)
tracks/soa-c03-mindmap.js       Data mind map SOA-C03 (window.SOA_MINDMAP)
tracks/saa-c03.js               Data domain & kamus layanan SAA-C03 (window.TRACK_SAA)
tracks/saa-c03-questions.js     Bank soal SAA-C03 (window.SAA_QUESTIONS)
tracks/saa-c03-mindmap.js       Data mind map SAA-C03 (window.SAA_MINDMAP)
tracks/dea-c01.js               Data domain & kamus layanan DEA-C01 (window.TRACK_DEA)
tracks/dea-c01-questions.js     Bank soal DEA-C01 (window.DEA_QUESTIONS)
tracks/dea-c01-mindmap.js       Data mind map DEA-C01 (window.DEA_MINDMAP)
tracks/dva-c02.js               Data domain & kamus layanan DVA-C02 (window.TRACK_DVA)
tracks/dva-c02-questions.js     Bank soal DVA-C02 (window.DVA_QUESTIONS)
tracks/dva-c02-mindmap.js       Data mind map DVA-C02 (window.DVA_MINDMAP)
tracks/aib-c01.js               Data domain & kamus konsep/layanan AIB-C01 (window.TRACK_AIB)
tracks/aib-c01-questions.js     Bank soal AIB-C01 (window.AIB_QUESTIONS)
tracks/aib-c01-mindmap.js       Data mind map AIB-C01 (window.AIB_MINDMAP)
tracks/ans-c01.js               Data domain & kamus layanan/protokol ANS-C01 (window.TRACK_ANS)
tracks/ans-c01-questions.js     Bank soal ANS-C01 (window.ANS_QUESTIONS)
tracks/ans-c01-mindmap.js       Data mind map ANS-C01 (window.ANS_MINDMAP)
assets/                         Logo situs, logo per ujian (logo-aif/clf/soa/saa/dea/dva/aib/ans.svg), favicon
backend/                        Google Apps Script untuk login + panduan setup
tools/check-track-questions.js  Skrip pengecek bank soal generik untuk semua track
tools/check-questions.js        Skrip pengecek bank soal AIF-C01
tools/check-clf-questions.js    Skrip pengecek bank soal CLF-C02
exam-topics*.md                 Daftar topik resmi tiap ujian (AIF, CLF, SOA, SAA, DEA, DVA, AIB, ANS)
```

Hanya satu track yang tampil dalam satu waktu, diatur lewat `document.body.dataset.track` (`"aif"`, `"clf"`, `"soa"`, dst.). Pilihan pengunjung disimpan di `localStorage` (`aws_prep_track`), dan skor serta bahasa kuis tersimpan terpisah per track (`scoresKey` dan `langKey` di registry).

## Menambah ujian baru

Berkat registry terpusat di `tracks/registry.js`, menambah ujian baru tidak perlu mengedit `index.html`, `auth.js`, atau `app.js`:

1. Buat tiga file data di `tracks/` mengikuti pola `tracks/soa-c03.js`, `tracks/soa-c03-questions.js`, dan `tracks/soa-c03-mindmap.js`.
2. Tambahkan logo SVG ujian di `assets/logo-<key>.svg` (mengikuti gaya `logo-aif.svg` / `logo-soa.svg`).
3. Tambahkan satu entri objek ke array `TRACKS` di `tracks/registry.js` (isi `key`, `code`, `name`, `shortName`, `level`, `logo`, `desc`, `scoresKey`, `langKey`, `scripts`, dan `globals`).
4. Validasi bank soal memakai `tools/check-track-questions.js` (tambahkan preset atau jalankan dengan argumen `--file`, `--global`, `--min-total`, `--min-domain`, `--tasks`).

## Cek sebelum push

```
node tools/check-questions.js                 # validasi bank soal AIF-C01
node tools/check-clf-questions.js             # validasi bank soal CLF-C02
node tools/check-track-questions.js --track soa  # validasi bank soal SOA-C03 (bisa juga aif / clf / saa / dea / dva / aib / ans / custom)
node tools/check-track-questions.js --track saa  # validasi bank soal SAA-C03
node tools/check-track-questions.js --track dea  # validasi bank soal DEA-C01
node tools/check-track-questions.js --track dva  # validasi bank soal DVA-C02
node tools/check-track-questions.js --track aib  # validasi bank soal AIB-C01
node tools/check-track-questions.js --track ans  # validasi bank soal ANS-C01
node backend/test/mock-test.js                # tes backend login (pakai mock, tanpa internet)
```

## Login

Login memakai Google Apps Script yang terhubung ke Google Sheet pribadi. Panduan setup langkah demi langkah ada di [backend/SETUP.md](backend/SETUP.md).

- Jangan pernah menaruh password, data akun, atau ID spreadsheet di repo ini. Yang ada di `config.js` hanya URL Web App, dan URL itu bukan rahasia.
- Setelah mengubah `backend/Code.gs`, deploy ulang lewat **Deploy → Manage deployments → Edit → New version**. URL-nya tetap sama.
- Kalau `API_URL` di `config.js` dikosongkan, situs otomatis berjalan dalam mode tamu.
