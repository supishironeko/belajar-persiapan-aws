# Peta belajar AWS AI Practitioner (AIF-C01)

Web: **https://supishironeko.github.io/aif-c01-study-map/**

Situs belajar gratis untuk ujian AWS Certified AI Practitioner (AIF-C01), dalam bahasa Indonesia.

- Diagram alur 5 domain ujian yang saling nyambung, dengan penjelasan singkat, kata kunci soal (English), dan layanan AWS terkait.
- Latihan soal: generate soal acak per domain dari bank soal bawaan, dengan pembahasan EN / ID.
- Mind map lengkap semua domain dan topik.
- Tema terang / gelap, dan kamus layanan AWS yang bisa dicari.

Semua berjalan sebagai file statis (HTML, CSS, JS), tanpa server atau API berbayar.

Materi belajar independen, bukan situs resmi AWS.

## Cek bank soal

```
node tools/check-questions.js
```

## Login (opsional)

Situs ini memiliki splash screen dan sistem login email/password opsional yang ditenagai oleh Google Apps Script + Google Sheet pribadi (gratis, tanpa server berbayar). Secara default `API_URL` di `config.js` dibiarkan kosong sehingga pengunjung langsung bisa masuk dalam mode tamu.

Untuk mengaktifkan login dan pendaftaran akun, ikuti panduan langkah demi langkah di [backend/SETUP.md](backend/SETUP.md).
