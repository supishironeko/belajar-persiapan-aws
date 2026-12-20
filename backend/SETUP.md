# Panduan Setup Login (Google Apps Script + Google Sheet)

Panduan ini menjelaskan langkah demi langkah cara mengaktifkan sistem login gratis menggunakan **Google Sheet** pribadi dan **Google Apps Script** sebagai backend. Tidak perlu server, database, atau layanan berbayar.

> **Peringatan keamanan penting:**
> - **JANGAN PERNAH membagikan (Share) Google Sheet ini ke publik** atau "Anyone with the link". Biarkan spreadsheet tetap **Privat (Only me)** di Google Drive milikmu.
> - Jangan pernah menempelkan Spreadsheet ID, email akun Google, atau isi `AUTH_PEPPER` ke repositori GitHub publik.
> - Yang perlu dimasukkan ke file `config.js` hanyalah **URL Web App (`/exec`)** yang memang bersifat publik.

---

## Langkah 1 — Buat Google Sheet baru

1. Buka [Google Drive](https://drive.google.com/) menggunakan akun Google milikmu.
2. Klik **+ New** (Baru) → **Google Sheets** → **Blank spreadsheet**.
3. Ganti judul spreadsheet di pojok kiri atas menjadi: **`AIF-C01 Login`**.
4. Pastikan tombol **Share** tetap berstatus privat (*Private to only me*).

---

## Langkah 2 — Buka Apps Script dan tempel kode

1. Di menu atas Google Sheet, klik **Extensions** (Ekstensi) → **Apps Script**.
2. Tab editor Apps Script akan terbuka dengan file bawaan `Code.gs`.
3. Hapus seluruh isi bawaan di `Code.gs`, lalu salin dan tempel seluruh isi file [`backend/Code.gs`](Code.gs) dari repositori ini.
4. Klik ikon **Simpan** (Ctrl+S / Cmd+S) dan beri nama proyek (misalnya `AIF-C01 Auth`).

---

## Langkah 3 — Atur file manifest (`appsscript.json`)

1. Di panel kiri editor Apps Script, klik **Project Settings** (ikon gerigi / Pengaturan Proyek).
2. Centang opsi **Show "appsscript.json" manifest file in editor**.
3. Kembali ke tab **Editor** (`</>`), lalu klik file **`appsscript.json`** yang kini muncul di daftar file.
4. Ganti seluruh isinya dengan isi file [`backend/appsscript.json`](appsscript.json) dari repositori ini, lalu simpan (Ctrl+S).

---

## Langkah 4 — Jalankan `setup()` satu kali

1. Buka kembali file `Code.gs` di editor Apps Script.
2. Di toolbar atas, pilih fungsi **`setup`** pada menu dropdown di sebelah tombol *Debug*.
3. Klik tombol **Run** (Jalankan).
4. Karena ini pertama kalinya script berjalan, Google akan meminta izin akses ke spreadsheet ini:
   - Klik **Review permissions**.
   - Pilih akun Google milikmu.
   - Jika muncul peringatan *"Google hasn't verified this app"*, klik **Advanced** (Lanjutan) → **Go to AIF-C01 Auth (unsafe)** → **Allow** (Izinkan).
5. Tunggu hingga muncul *Execution completed* di panel Execution log.
6. Cek kembali Google Sheet **`AIF-C01 Login`**: sekarang sudah otomatis terbentuk 3 tab dengan baris header yang dibekukan:
   - **`Users`** — daftar akun pengguna (password disimpan sebagai hash SHA-256 + salt + pepper, bukan teks biasa).
   - **`Sessions`** — daftar sesi aktif (hanya menyimpan hash token, bukan token asli).
   - **`Log`** — catatan aktivitas (`register`, `login`, `logout`, `locked`) tanpa password atau token.
7. Secret acak **`AUTH_PEPPER`** juga otomatis dibuat dan disimpan di **Project Settings → Script Properties** (tidak pernah ditulis ke sheet atau kode).

> Catatan: Anda boleh menghapus tab kosong bawaan `Sheet1` jika tidak dipakai. Jangan mengubah urutan kolom pada `Users`, `Sessions`, atau `Log`.

---

## Langkah 5 — Deploy sebagai Web App

1. Di pojok kanan atas editor Apps Script, klik **Deploy** → **New deployment**.
2. Klik ikon gerigi di samping *Select type* → pilih **Web app**.
3. Isi pengaturannya:
   - **Description**: misalnya `v1 - Initial auth`
   - **Execute as**: **Me** (email akunmu)
   - **Who has access**: **Anyone** (Siapa saja)
4. Klik **Deploy**.
5. Salin **Web app URL** yang muncul (bentuknya `https://script.google.com/macros/s/AKfycb.../exec`).

---

## Langkah 6 — Hubungkan ke situs (`config.js`)

1. Buka file `config.js` di folder utama repositori.
2. Tempel URL `/exec` tadi ke kolom `API_URL`:
   ```js
   window.AIF_CONFIG = {
     API_URL: "https://script.google.com/macros/s/.../exec",
     ALLOW_GUEST: true,
     SESSION_DAYS: 7
   };
   ```
   - Ubah `ALLOW_GUEST` menjadi `false` jika ingin mewajibkan pengunjung login terlebih dahulu sebelum membuka materi.
   - Ubah `SESSION_DAYS` jika ingin masa aktif sesi lebih singkat atau lebih panjang (1–30 hari).
3. Simpan perubahan, lalu **commit & push** ke GitHub agar GitHub Pages otomatis memperbarui situs.

---

## Memperbarui deployment setelah mengubah kode

Jika suatu saat kamu mengedit `Code.gs`, perubahan tidak otomatis aktif di Web App sebelum kamu membuat versi baru:

1. Di editor Apps Script, simpan perubahan pada `Code.gs`.
2. Klik **Deploy** → **Manage deployments**.
3. Klik ikon **pensil (Edit)** di kanan atas deployment yang aktif.
4. Pada dropdown **Version**, pilih **New version** (boleh tambah catatan singkat di *Description*).
5. Klik **Deploy**.

URL `/exec` akan **tetap sama**, jadi kamu tidak perlu mengubah `config.js`.

---

## Mengelola pengguna di Google Sheet

- **Melihat daftar pengguna**: buka tab **`Users`**. Kamu bisa melihat `name`, `email`, `created_at`, `last_login_at`, `login_count`, dan `status`. Password tidak pernah terlihat karena hanya tersimpan dalam bentuk hash acak.
- **Melihat riwayat login**: buka tab **`Log`** untuk memantau pendaftaran, login berhasil/gagal, logout, dan percobaan login yang terkunci sementara (5 kali gagal berturut-turut dikunci 15 menit).
- **Menonaktifkan akun pengguna**:
  1. Buka tab **`Users`** dan cari baris email pengguna yang ingin dinonaktifkan.
  2. Ubah nilai pada kolom **`status`** dari `active` menjadi **`disabled`**.
  3. Pengguna tersebut langsung tidak bisa login lagi, dan sesi yang masih tersimpan di browser akan otomatis ditolak saat dicek.
  4. Untuk mengaktifkan kembali, ubah kembali kolom **`status`** menjadi `active`.
