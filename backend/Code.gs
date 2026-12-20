/**
 * Backend Autentikasi AIF-C01 (Google Apps Script, terikat ke Google Sheet)
 *
 * Cara memasang: lihat backend/SETUP.md
 * Jangan pernah menaruh password, akun pengguna, atau pepper langsung di file ini.
 */

var SHEET_USERS = 'Users';
var SHEET_SESSIONS = 'Sessions';
var SHEET_LOG = 'Log';

var HEADERS_USERS = [
  'user_id',
  'created_at',
  'name',
  'email',
  'salt',
  'pass_hash',
  'last_login_at',
  'login_count',
  'status'
];

var HEADERS_SESSIONS = [
  'token_hash',
  'user_id',
  'created_at',
  'expires_at',
  'revoked'
];

var HEADERS_LOG = [
  'time',
  'email',
  'event',
  'ok',
  'note'
];

var PROP_PEPPER = 'AUTH_PEPPER';
var PROP_SESSION_DAYS = 'SESSION_DAYS';

// 2.000 putaran SHA-256 berulang dengan salt + pepper.
// Di Google Apps Script (runtime V8), satu kali hash memakan sekitar 0,3 - 0,6 detik (<= 1 detik).
var HASH_ITERATIONS = 2000;
var DEFAULT_SESSION_DAYS = 7;
var MAX_LOGIN_ATTEMPTS = 5;
var LOCKOUT_SECONDS = 900; // 15 menit
var MAX_REGISTER_PER_HOUR = 30; // batas akun baru per jam (anti spam)
var REGISTER_COUNT_KEY = 'register_count_hour';

var NAME_MIN = 2;
var NAME_MAX = 60;
var EMAIL_MAX = 254;
var PASSWORD_MIN = 8;
var PASSWORD_MAX = 128;

/**
 * Jalankan fungsi ini SATU KALI secara manual dari editor Apps Script.
 * - Membuat sheet Users, Sessions, dan Log beserta baris header yang dibekukan.
 * - Membuat secret pepper acak di Script Properties (tidak pernah disimpan di sheet/kode).
 */
function setup() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  if (!ss) {
    throw new Error('Script harus terikat (bound) ke sebuah Google Sheet.');
  }

  ensureSheet_(ss, SHEET_USERS, HEADERS_USERS);
  ensureSheet_(ss, SHEET_SESSIONS, HEADERS_SESSIONS);
  ensureSheet_(ss, SHEET_LOG, HEADERS_LOG);

  var props = PropertiesService.getScriptProperties();
  var pepperCreated = false;
  if (!props.getProperty(PROP_PEPPER)) {
    var seed = Utilities.getUuid() + ':' + Utilities.getUuid() + ':' + new Date().getTime() + ':' + randomHex_(16);
    var pepper = sha256Base64_(seed);
    props.setProperty(PROP_PEPPER, pepper);
    pepperCreated = true;
  }

  return {
    ok: true,
    sheets: [SHEET_USERS, SHEET_SESSIONS, SHEET_LOG],
    pepperCreated: pepperCreated
  };
}

/**
 * Health check ringan untuk GET.
 */
function doGet() {
  return jsonResponse_({
    ok: true,
    service: 'aif-c01-auth'
  });
}

/**
 * Endpoint utama untuk POST JSON (dikirim sebagai text/plain untuk menghindari CORS preflight).
 * Aksi yang didukung: register, login, session, logout.
 */
function doPost(e) {
  try {
    if (!e || !e.postData || !e.postData.contents) {
      return jsonResponse_({ ok: false, error: 'Permintaan kosong.' });
    }

    var body;
    try {
      body = JSON.parse(e.postData.contents);
    } catch (parseErr) {
      return jsonResponse_({ ok: false, error: 'Format JSON tidak valid.' });
    }

    if (!body || typeof body !== 'object') {
      return jsonResponse_({ ok: false, error: 'Format permintaan tidak valid.' });
    }

    var action = String(body.action || '').trim().toLowerCase();
    var result;

    if (action === 'register') {
      result = handleRegister_(body);
    } else if (action === 'login') {
      result = handleLogin_(body);
    } else if (action === 'session') {
      result = handleSession_(body);
    } else if (action === 'logout') {
      result = handleLogout_(body);
    } else {
      result = { ok: false, error: 'Aksi tidak dikenali.' };
    }

    return jsonResponse_(result);
  } catch (err) {
    return jsonResponse_({
      ok: false,
      error: 'Terjadi kesalahan pada server. Coba lagi beberapa saat.'
    });
  }
}

/* =========================================================
   HANDLERS
   ========================================================= */

function handleRegister_(body) {
  var name = typeof body.name === 'string' ? body.name.trim() : '';
  var email = normalizeEmail_(body.email);
  var password = typeof body.password === 'string' ? body.password : '';

  if (name.length < NAME_MIN || name.length > NAME_MAX) {
    return { ok: false, error: 'Nama harus antara 2 sampai 60 karakter.' };
  }
  if (!isValidEmail_(email)) {
    return { ok: false, error: 'Format email tidak valid.' };
  }
  if (!isValidNewPassword_(password)) {
    return { ok: false, error: 'Password harus 8-128 karakter dan mengandung minimal 1 huruf dan 1 angka.' };
  }

  // Batasi pendaftaran massal (spam akun): maksimal MAX_REGISTER_PER_HOUR akun baru per jam.
  var regCache = CacheService.getScriptCache();
  var regCount = parseInt(regCache.get(REGISTER_COUNT_KEY) || '0', 10) || 0;
  if (regCount >= MAX_REGISTER_PER_HOUR) {
    return { ok: false, error: 'Pendaftaran sedang dibatasi. Coba lagi nanti.' };
  }

  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var pepper = getPepper_();
  var lock = LockService.getScriptLock();

  try {
    lock.waitLock(15000);
  } catch (lockErr) {
    return { ok: false, error: 'Server sedang sibuk. Silakan coba lagi.' };
  }

  try {
    var usersSheet = getRequiredSheet_(ss, SHEET_USERS);
    var existing = findUserByEmail_(usersSheet, email);
    if (existing) {
      appendLog_(ss, email, 'register', false, 'duplicate_email');
      return { ok: false, error: 'Email sudah terdaftar' };
    }

    var nowIso = new Date().toISOString();
    var userId = Utilities.getUuid();
    var salt = generateSalt_();
    var passHash = hashPassword_(password, salt, pepper, HASH_ITERATIONS);

    usersSheet.appendRow([
      userId,
      nowIso,
      sanitizeForSheet_(name),
      sanitizeForSheet_(email),
      salt,
      passHash,
      nowIso,
      1,
      'active'
    ]);

    regCache.put(REGISTER_COUNT_KEY, String(regCount + 1), 3600);

    var sessionDays = resolveSessionDays_(body.sessionDays);
    var session = createSession_(ss, userId, sessionDays);
    appendLog_(ss, email, 'register', true, '');

    return {
      ok: true,
      token: session.token,
      expiresAt: session.expiresAt,
      user: {
        name: name,
        email: email
      }
    };
  } finally {
    lock.releaseLock();
  }
}

function handleLogin_(body) {
  var email = normalizeEmail_(body.email);
  var password = typeof body.password === 'string' ? body.password : '';

  if (!isValidEmail_(email) || password.length === 0 || password.length > PASSWORD_MAX) {
    return { ok: false, error: 'Email atau password salah' };
  }

  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var cache = CacheService.getScriptCache();
  var keyId = emailCacheKey_(email);
  var lockKey = 'lock_' + keyId;
  var failKey = 'fail_' + keyId;

  if (cache.get(lockKey)) {
    appendLog_(ss, email, 'locked', false, 'login_blocked');
    return { ok: false, error: 'Terlalu banyak percobaan. Coba lagi 15 menit lagi.' };
  }

  var usersSheet = getRequiredSheet_(ss, SHEET_USERS);
  var found = findUserByEmail_(usersSheet, email);
  var pepper = getPepper_();

  var valid = false;
  var failReason = 'invalid_credentials';

  if (found) {
    var status = String(found.row[8] || '').trim().toLowerCase();
    if (status !== 'active') {
      failReason = 'account_disabled';
    } else if (password.length >= PASSWORD_MIN) {
      var storedSalt = String(found.row[4] || '');
      var storedHash = String(found.row[5] || '');
      valid = verifyPassword_(password, storedSalt, pepper, storedHash);
      if (!valid) {
        failReason = 'bad_password';
      }
    } else {
      failReason = 'bad_password';
    }
  } else {
    failReason = 'not_found';
  }

  if (!valid) {
    var prevFails = parseInt(cache.get(failKey) || '0', 10);
    if (isNaN(prevFails) || prevFails < 0) prevFails = 0;
    var nextFails = prevFails + 1;
    cache.put(failKey, String(nextFails), LOCKOUT_SECONDS);

    if (nextFails >= MAX_LOGIN_ATTEMPTS) {
      cache.put(lockKey, '1', LOCKOUT_SECONDS);
      appendLog_(ss, email, 'locked', false, 'max_attempts');
      return { ok: false, error: 'Terlalu banyak percobaan. Coba lagi 15 menit lagi.' };
    }

    appendLog_(ss, email, 'login', false, failReason);
    return { ok: false, error: 'Email atau password salah' };
  }

  // Login berhasil: bersihkan counter kegagalan
  cache.remove(failKey);
  cache.remove(lockKey);

  var nowIso = new Date().toISOString();
  var prevCount = Number(found.row[7]) || 0;
  usersSheet.getRange(found.rowNumber, 7).setValue(nowIso);
  usersSheet.getRange(found.rowNumber, 8).setValue(prevCount + 1);

  var sessionDays = resolveSessionDays_(body.sessionDays);
  var session = createSession_(ss, String(found.row[0]), sessionDays);
  var displayName = unsanitizeFromSheet_(found.row[2]);

  appendLog_(ss, email, 'login', true, '');

  return {
    ok: true,
    token: session.token,
    expiresAt: session.expiresAt,
    user: {
      name: displayName,
      email: email
    }
  };
}

function handleSession_(body) {
  var token = typeof body.token === 'string' ? body.token.trim() : '';
  if (!token || token.length > 256) {
    return { ok: false, error: 'Sesi tidak valid atau sudah berakhir.' };
  }

  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sessionsSheet = getRequiredSheet_(ss, SHEET_SESSIONS);
  var tokenHash = sha256Base64_(token);
  var foundSess = findSessionByHash_(sessionsSheet, tokenHash);

  if (!foundSess) {
    return { ok: false, error: 'Sesi tidak valid atau sudah berakhir.' };
  }

  var revoked = foundSess.row[4] === true || String(foundSess.row[4]).toLowerCase() === 'true';
  if (revoked) {
    return { ok: false, error: 'Sesi tidak valid atau sudah berakhir.' };
  }

  var expiresAtStr = String(foundSess.row[3] || '');
  var expiresMs = new Date(expiresAtStr).getTime();
  if (isNaN(expiresMs) || expiresMs <= new Date().getTime()) {
    return { ok: false, error: 'Sesi tidak valid atau sudah berakhir.' };
  }

  var usersSheet = getRequiredSheet_(ss, SHEET_USERS);
  var foundUser = findUserById_(usersSheet, String(foundSess.row[1]));
  if (!foundUser) {
    return { ok: false, error: 'Sesi tidak valid atau sudah berakhir.' };
  }

  var status = String(foundUser.row[8] || '').trim().toLowerCase();
  if (status !== 'active') {
    return { ok: false, error: 'Akun tidak aktif.' };
  }

  return {
    ok: true,
    expiresAt: expiresAtStr,
    user: {
      name: unsanitizeFromSheet_(foundUser.row[2]),
      email: unsanitizeFromSheet_(foundUser.row[3])
    }
  };
}

function handleLogout_(body) {
  var token = typeof body.token === 'string' ? body.token.trim() : '';
  if (!token || token.length > 256) {
    return { ok: true };
  }

  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sessionsSheet = getRequiredSheet_(ss, SHEET_SESSIONS);
  var tokenHash = sha256Base64_(token);
  var foundSess = findSessionByHash_(sessionsSheet, tokenHash);

  if (foundSess) {
    sessionsSheet.getRange(foundSess.rowNumber, 5).setValue(true);
    var usersSheet = getRequiredSheet_(ss, SHEET_USERS);
    var foundUser = findUserById_(usersSheet, String(foundSess.row[1]));
    var email = foundUser ? unsanitizeFromSheet_(foundUser.row[3]) : '';
    appendLog_(ss, email, 'logout', true, '');
  }

  return { ok: true };
}

/* =========================================================
   SHEET HELPERS
   ========================================================= */

function ensureSheet_(ss, name, headers) {
  var sheet = ss.getSheetByName(name);
  if (!sheet) {
    sheet = ss.insertSheet(name);
  }
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(headers);
  }
  sheet.setFrozenRows(1);
  return sheet;
}

function getRequiredSheet_(ss, name) {
  var sheet = ss.getSheetByName(name);
  if (!sheet) {
    throw new Error('Sheet "' + name + '" belum dibuat. Jalankan fungsi setup() terlebih dahulu.');
  }
  return sheet;
}

function findUserByEmail_(usersSheet, normalizedEmail) {
  var lastRow = usersSheet.getLastRow();
  if (lastRow < 2) return null;
  var values = usersSheet.getRange(2, 1, lastRow - 1, HEADERS_USERS.length).getValues();
  for (var i = 0; i < values.length; i++) {
    var rowEmail = normalizeEmail_(unsanitizeFromSheet_(values[i][3]));
    if (rowEmail === normalizedEmail) {
      return { rowNumber: i + 2, row: values[i] };
    }
  }
  return null;
}

function findUserById_(usersSheet, userId) {
  var lastRow = usersSheet.getLastRow();
  if (lastRow < 2) return null;
  var values = usersSheet.getRange(2, 1, lastRow - 1, HEADERS_USERS.length).getValues();
  for (var i = 0; i < values.length; i++) {
    if (String(values[i][0]) === userId) {
      return { rowNumber: i + 2, row: values[i] };
    }
  }
  return null;
}

function findSessionByHash_(sessionsSheet, tokenHash) {
  var lastRow = sessionsSheet.getLastRow();
  if (lastRow < 2) return null;
  var values = sessionsSheet.getRange(2, 1, lastRow - 1, HEADERS_SESSIONS.length).getValues();
  for (var i = values.length - 1; i >= 0; i--) {
    if (constantTimeEqual_(String(values[i][0]), tokenHash)) {
      return { rowNumber: i + 2, row: values[i] };
    }
  }
  return null;
}

function createSession_(ss, userId, sessionDays) {
  var sessionsSheet = getRequiredSheet_(ss, SHEET_SESSIONS);
  var now = new Date();
  var expires = new Date(now.getTime() + sessionDays * 24 * 60 * 60 * 1000);
  var token = generateToken_();
  var tokenHash = sha256Base64_(token);

  sessionsSheet.appendRow([
    tokenHash,
    userId,
    now.toISOString(),
    expires.toISOString(),
    false
  ]);

  return {
    token: token,
    expiresAt: expires.toISOString()
  };
}

function appendLog_(ss, email, event, ok, note) {
  var logSheet = ss.getSheetByName(SHEET_LOG);
  if (!logSheet) return;
  logSheet.appendRow([
    new Date().toISOString(),
    sanitizeForSheet_(email || ''),
    String(event || ''),
    Boolean(ok),
    sanitizeForSheet_(note || '')
  ]);
}

/* =========================================================
   SECURITY & VALIDATION HELPERS
   ========================================================= */

function getPepper_() {
  var pepper = PropertiesService.getScriptProperties().getProperty(PROP_PEPPER);
  if (!pepper) {
    throw new Error('AUTH_PEPPER belum dibuat. Jalankan fungsi setup() terlebih dahulu.');
  }
  return pepper;
}

function resolveSessionDays_(requested) {
  var props = PropertiesService.getScriptProperties();
  var propVal = parseInt(props.getProperty(PROP_SESSION_DAYS) || '', 10);
  var base = (!isNaN(propVal) && propVal >= 1 && propVal <= 30) ? propVal : DEFAULT_SESSION_DAYS;
  if (requested !== undefined && requested !== null) {
    var req = parseInt(requested, 10);
    if (!isNaN(req) && req >= 1 && req <= 30) {
      return req;
    }
  }
  return base;
}

function generateSalt_() {
  return Utilities.getUuid() + ':' + Utilities.getUuid() + ':' + randomHex_(16);
}

function generateToken_() {
  return Utilities.getUuid() + '-' + Utilities.getUuid() + '-' + randomHex_(16);
}

function randomHex_(len) {
  var chars = '0123456789abcdef';
  var out = '';
  for (var i = 0; i < len; i++) {
    out += chars.charAt(Math.floor(Math.random() * 16));
  }
  return out;
}

function sha256Base64_(text) {
  var digest = Utilities.computeDigest(
    Utilities.DigestAlgorithm.SHA_256,
    String(text),
    Utilities.Charset.UTF_8
  );
  return Utilities.base64Encode(digest);
}

function emailCacheKey_(normalizedEmail) {
  return sha256Base64_(normalizedEmail).replace(/[^A-Za-z0-9]/g, '').slice(0, 48);
}

function hashPassword_(password, salt, pepper, iterations) {
  var rounds = iterations || HASH_ITERATIONS;
  var digest = Utilities.computeDigest(
    Utilities.DigestAlgorithm.SHA_256,
    pepper + ':' + salt + ':' + password,
    Utilities.Charset.UTF_8
  );
  var saltDigest = Utilities.computeDigest(
    Utilities.DigestAlgorithm.SHA_256,
    pepper + ':' + salt,
    Utilities.Charset.UTF_8
  );

  for (var i = 1; i < rounds; i++) {
    digest = Utilities.computeDigest(
      Utilities.DigestAlgorithm.SHA_256,
      digest.concat(saltDigest)
    );
  }

  return 'sha256$' + rounds + '$' + Utilities.base64Encode(digest);
}

function verifyPassword_(password, salt, pepper, storedHash) {
  if (!storedHash || !salt) return false;
  var parts = String(storedHash).split('$');
  var rounds = HASH_ITERATIONS;
  if (parts.length === 3 && parts[0] === 'sha256') {
    var parsed = parseInt(parts[1], 10);
    if (!isNaN(parsed) && parsed >= 1 && parsed <= 20000) {
      rounds = parsed;
    }
  }
  var candidate = hashPassword_(password, salt, pepper, rounds);
  return constantTimeEqual_(candidate, storedHash);
}

function constantTimeEqual_(a, b) {
  var sa = String(a);
  var sb = String(b);
  var diff = sa.length ^ sb.length;
  var maxLen = Math.max(sa.length, sb.length);
  for (var i = 0; i < maxLen; i++) {
    var ca = i < sa.length ? sa.charCodeAt(i) : 0;
    var cb = i < sb.length ? sb.charCodeAt(i) : 0;
    diff |= ca ^ cb;
  }
  return diff === 0;
}

function normalizeEmail_(email) {
  if (typeof email !== 'string') return '';
  return email.trim().toLowerCase();
}

function isValidEmail_(email) {
  if (!email || email.length > EMAIL_MAX) return false;
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);
}

function isValidNewPassword_(password) {
  if (typeof password !== 'string') return false;
  if (password.length < PASSWORD_MIN || password.length > PASSWORD_MAX) return false;
  return /[A-Za-z]/.test(password) && /[0-9]/.test(password);
}

/**
 * Mencegah formula injection di Google Sheets.
 * Nilai teks dari pengguna yang diawali =, +, -, @ (atau tab/CR) diberi prefiks tanda petik tunggal (').
 */
function sanitizeForSheet_(value) {
  var s = String(value === null || value === undefined ? '' : value);
  s = s.replace(/\0/g, '');
  if (/^[=+\-@\t\r]/.test(s)) {
    return "'" + s;
  }
  return s;
}

function unsanitizeFromSheet_(value) {
  var s = String(value === null || value === undefined ? '' : value);
  if (/^'[=+\-@\t\r]/.test(s)) {
    return s.slice(1);
  }
  return s;
}

function jsonResponse_(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}
