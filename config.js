/* Konfigurasi autentikasi AIF-C01 */
window.AIF_CONFIG = {
  // URL Web App Google Apps Script yang berakhiran "/exec" (lihat backend/SETUP.md).
  // Kosongkan ("") jika login belum diaktifkan — situs tetap bisa dipakai sebagai tamu.
  API_URL: "https://script.google.com/macros/s/AKfycbwlzCE-4nWWu_rQjzMHA9N5Icapt6kaVqtgGqBNoi4Nz1vftQUTNW2XSvHuMWEpUbD5/exec",

  // Jika true, pengunjung dapat menekan tombol "Lanjut tanpa login" untuk masuk sebagai tamu.
  // Jika false, pengunjung wajib masuk/daftar terlebih dahulu (kecuali jika API_URL kosong).
  ALLOW_GUEST: true,

  // Lama masa berlaku sesi login dalam hari (1 sampai 30 hari, default 7 hari).
  SESSION_DAYS: 7
};
