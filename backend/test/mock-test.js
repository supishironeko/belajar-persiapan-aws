'use strict';

const assert = require('assert');
const crypto = require('crypto');
const fs = require('fs');
const path = require('path');
const vm = require('vm');

function createMocks() {
  const sheets = new Map();
  const scriptProps = new Map();
  const cacheMap = new Map();
  let lockCount = 0;

  class MockRange {
    constructor(sheet, row, col, numRows, numCols) {
      this.sheet = sheet;
      this.row = row;
      this.col = col;
      this.numRows = numRows;
      this.numCols = numCols;
    }
    getValues() {
      const out = [];
      for (let r = 0; r < this.numRows; r++) {
        const src = this.sheet.rows[this.row - 1 + r] || [];
        const line = [];
        for (let c = 0; c < this.numCols; c++) {
          const val = src[this.col - 1 + c];
          line.push(val === undefined ? '' : val);
        }
        out.push(line);
      }
      return out;
    }
    setValue(val) {
      while (this.sheet.rows.length < this.row) {
        this.sheet.rows.push([]);
      }
      const targetRow = this.sheet.rows[this.row - 1];
      while (targetRow.length < this.col) {
        targetRow.push('');
      }
      targetRow[this.col - 1] = val;
    }
  }

  class MockSheet {
    constructor(name) {
      this.name = name;
      this.rows = [];
      this.frozenRows = 0;
    }
    getName() {
      return this.name;
    }
    getLastRow() {
      return this.rows.length;
    }
    appendRow(arr) {
      this.rows.push(Array.from(arr));
    }
    setFrozenRows(n) {
      this.frozenRows = n;
    }
    getFrozenRows() {
      return this.frozenRows;
    }
    getRange(row, col, numRows, numCols) {
      return new MockRange(this, row, col, numRows || 1, numCols || 1);
    }
  }

  const spreadsheet = {
    getSheetByName(name) {
      return sheets.get(name) || null;
    },
    insertSheet(name) {
      if (sheets.has(name)) {
        throw new Error('Sheet already exists: ' + name);
      }
      const s = new MockSheet(name);
      sheets.set(name, s);
      return s;
    }
  };

  const SpreadsheetApp = {
    getActiveSpreadsheet() {
      return spreadsheet;
    }
  };

  const Utilities = {
    DigestAlgorithm: {
      SHA_256: 'sha256'
    },
    Charset: {
      UTF_8: 'utf8'
    },
    getUuid() {
      return crypto.randomUUID();
    },
    computeDigest(algorithm, value) {
      const hash = crypto.createHash(algorithm);
      if (Array.isArray(value)) {
        // Apps Script signed byte array (-128..127) -> unsigned Buffer
        const buf = Buffer.from(value.map((b) => (b < 0 ? b + 256 : b)));
        hash.update(buf);
      } else {
        hash.update(String(value), 'utf8');
      }
      const digestBuf = hash.digest();
      // Return signed byte array like Google Apps Script
      const signed = [];
      for (let i = 0; i < digestBuf.length; i++) {
        signed.push(digestBuf[i] > 127 ? digestBuf[i] - 256 : digestBuf[i]);
      }
      return signed;
    },
    base64Encode(bytes) {
      const buf = Array.isArray(bytes)
        ? Buffer.from(bytes.map((b) => (b < 0 ? b + 256 : b)))
        : Buffer.from(String(bytes), 'utf8');
      return buf.toString('base64');
    }
  };

  const PropertiesService = {
    getScriptProperties() {
      return {
        getProperty(k) {
          return scriptProps.has(k) ? scriptProps.get(k) : null;
        },
        setProperty(k, v) {
          scriptProps.set(k, String(v));
        }
      };
    }
  };

  const CacheService = {
    getScriptCache() {
      return {
        get(k) {
          const entry = cacheMap.get(k);
          if (!entry) return null;
          if (Date.now() > entry.expiresAt) {
            cacheMap.delete(k);
            return null;
          }
          return entry.value;
        },
        put(k, v, ttlSec) {
          const ttl = typeof ttlSec === 'number' ? ttlSec : 600;
          cacheMap.set(k, {
            value: String(v),
            expiresAt: Date.now() + ttl * 1000
          });
        },
        remove(k) {
          cacheMap.delete(k);
        }
      };
    }
  };

  const LockService = {
    getScriptLock() {
      return {
        waitLock() {
          lockCount++;
        },
        releaseLock() {
          if (lockCount > 0) lockCount--;
        }
      };
    }
  };

  const ContentService = {
    MimeType: {
      JSON: 'application/json'
    },
    createTextOutput(text) {
      return {
        _text: String(text),
        _mimeType: 'text/plain',
        setMimeType(mt) {
          this._mimeType = mt;
          return this;
        },
        getContent() {
          return this._text;
        },
        getMimeType() {
          return this._mimeType;
        }
      };
    }
  };

  return {
    sheets,
    scriptProps,
    cacheMap,
    globals: {
      SpreadsheetApp,
      Utilities,
      PropertiesService,
      CacheService,
      LockService,
      ContentService
    }
  };
}

function loadCodeGs() {
  const mocks = createMocks();
  const codePath = path.join(__dirname, '..', 'Code.gs');
  const source = fs.readFileSync(codePath, 'utf8');
  const context = vm.createContext(Object.assign({}, mocks.globals, {
    Date,
    Math,
    JSON,
    String,
    Number,
    Boolean,
    Array,
    Object,
    RegExp,
    Error,
    parseInt,
    isNaN
  }));
  vm.runInContext(source, context, { filename: 'Code.gs' });
  return { ctx: context, mocks };
}

function post(ctx, payload) {
  const out = ctx.doPost({
    postData: { contents: JSON.stringify(payload) }
  });
  assert.strictEqual(out.getMimeType(), 'application/json', 'MIME type must be JSON');
  return JSON.parse(out.getContent());
}

function run() {
  const { ctx, mocks } = loadCodeGs();
  const results = [];

  function test(name, fn) {
    fn();
    results.push('PASS: ' + name);
  }

  // Generate ephemeral synthetic test inputs at runtime (no hardcoded credentials)
  const randId = crypto.randomBytes(4).toString('hex');
  const email1 = 'u1_' + randId + '@example.invalid';
  const pass1 = 'Aif' + crypto.randomBytes(5).toString('hex') + '9';
  const wrongPass = 'Bad' + crypto.randomBytes(5).toString('hex') + '0';
  const email2 = 'u2_' + randId + '@example.invalid';
  const pass2 = 'Inj' + crypto.randomBytes(5).toString('hex') + '7';
  const emailLock = 'lock_' + randId + '@example.invalid';
  const passLock = 'Lck' + crypto.randomBytes(5).toString('hex') + '5';

  let loginToken = '';
  let regToken = '';

  test('doGet health check returns ok and service name', () => {
    const out = ctx.doGet();
    assert.strictEqual(out.getMimeType(), 'application/json');
    const json = JSON.parse(out.getContent());
    assert.strictEqual(json.ok, true);
    assert.strictEqual(json.service, 'aif-c01-auth');
  });

  test('setup() creates Users, Sessions, Log sheets with headers, frozen rows, and pepper', () => {
    const res = ctx.setup();
    assert.strictEqual(res.ok, true);
    assert.strictEqual(res.pepperCreated, true);
    assert.ok(mocks.scriptProps.get('AUTH_PEPPER'), 'AUTH_PEPPER should be stored in Script Properties');

    const users = mocks.sheets.get('Users');
    const sessions = mocks.sheets.get('Sessions');
    const log = mocks.sheets.get('Log');
    assert.ok(users && sessions && log, 'All 3 sheets must exist');
    assert.strictEqual(users.getFrozenRows(), 1);
    assert.strictEqual(sessions.getFrozenRows(), 1);
    assert.strictEqual(log.getFrozenRows(), 1);
    assert.deepStrictEqual(users.rows[0], [
      'user_id', 'created_at', 'name', 'email', 'salt', 'pass_hash', 'last_login_at', 'login_count', 'status'
    ]);
    assert.deepStrictEqual(sessions.rows[0], [
      'token_hash', 'user_id', 'created_at', 'expires_at', 'revoked'
    ]);
    assert.deepStrictEqual(log.rows[0], [
      'time', 'email', 'event', 'ok', 'note'
    ]);

    // Re-running setup() must keep existing pepper
    const prevPepper = mocks.scriptProps.get('AUTH_PEPPER');
    const res2 = ctx.setup();
    assert.strictEqual(res2.pepperCreated, false);
    assert.strictEqual(mocks.scriptProps.get('AUTH_PEPPER'), prevPepper);
  });

  test('register succeeds and returns token, user, expiresAt', () => {
    const res = post(ctx, {
      action: 'register',
      name: 'Budi Santoso',
      email: '  ' + email1.toUpperCase() + '  ',
      password: pass1
    });
    assert.strictEqual(res.ok, true);
    assert.ok(res.token && res.token.length > 30);
    assert.strictEqual(res.user.name, 'Budi Santoso');
    assert.strictEqual(res.user.email, email1);
    assert.ok(new Date(res.expiresAt).getTime() > Date.now());
    regToken = res.token;
  });

  test('duplicate email is rejected (case-insensitive & trimmed)', () => {
    const res = post(ctx, {
      action: 'register',
      name: 'Orang Lain',
      email: email1.toUpperCase(),
      password: pass1
    });
    assert.strictEqual(res.ok, false);
    assert.strictEqual(res.error, 'Email sudah terdaftar');
  });

  test('login succeeds and returns token', () => {
    const res = post(ctx, {
      action: 'login',
      email: email1,
      password: pass1
    });
    assert.strictEqual(res.ok, true);
    assert.ok(res.token && res.token !== regToken);
    assert.strictEqual(res.user.name, 'Budi Santoso');
    assert.strictEqual(res.user.email, email1);
    loginToken = res.token;
  });

  test('wrong password returns generic error (same as unknown email)', () => {
    const resWrong = post(ctx, {
      action: 'login',
      email: email1,
      password: wrongPass
    });
    assert.strictEqual(resWrong.ok, false);
    assert.strictEqual(resWrong.error, 'Email atau password salah');

    const resUnknown = post(ctx, {
      action: 'login',
      email: 'unknown_' + randId + '@example.invalid',
      password: wrongPass
    });
    assert.strictEqual(resUnknown.ok, false);
    assert.strictEqual(resUnknown.error, 'Email atau password salah');
  });

  test('5 failed logins lock account for 15 minutes even with valid password afterward', () => {
    const reg = post(ctx, {
      action: 'register',
      name: 'Akun Uji Kunci',
      email: emailLock,
      password: passLock
    });
    assert.strictEqual(reg.ok, true);

    for (let i = 1; i <= 4; i++) {
      const r = post(ctx, { action: 'login', email: emailLock, password: wrongPass });
      assert.strictEqual(r.ok, false);
      assert.strictEqual(r.error, 'Email atau password salah');
    }

    // 5th wrong attempt triggers lockout
    const r5 = post(ctx, { action: 'login', email: emailLock, password: wrongPass });
    assert.strictEqual(r5.ok, false);
    assert.strictEqual(r5.error, 'Terlalu banyak percobaan. Coba lagi 15 menit lagi.');

    // Even with the right password immediately after, still locked
    const r6 = post(ctx, { action: 'login', email: emailLock, password: passLock });
    assert.strictEqual(r6.ok, false);
    assert.strictEqual(r6.error, 'Terlalu banyak percobaan. Coba lagi 15 menit lagi.');
  });

  test('session validates active token and returns user', () => {
    const res = post(ctx, { action: 'session', token: loginToken });
    assert.strictEqual(res.ok, true);
    assert.strictEqual(res.user.name, 'Budi Santoso');
    assert.strictEqual(res.user.email, email1);
  });

  test('logout revokes token and subsequent session check fails', () => {
    const out = post(ctx, { action: 'logout', token: loginToken });
    assert.strictEqual(out.ok, true);

    const check = post(ctx, { action: 'session', token: loginToken });
    assert.strictEqual(check.ok, false);
  });

  test('formula-injection name is stored with leading apostrophe in sheet', () => {
    const evilName = '=HYPERLINK("http://example.invalid","klik")';
    const res = post(ctx, {
      action: 'register',
      name: evilName,
      email: email2,
      password: pass2
    });
    assert.strictEqual(res.ok, true);
    const users = mocks.sheets.get('Users');
    const row = users.rows.find((r) => r[3] === email2);
    assert.ok(row, 'User row must exist');
    assert.strictEqual(row[2], "'" + evilName, 'Stored cell must start with leading apostrophe');
  });

  test('stored pass_hash != password and no password/token substring appears in any sheet or log', () => {
    const secrets = [pass1, pass2, passLock, wrongPass, loginToken, regToken];
    const users = mocks.sheets.get('Users');
    for (let i = 1; i < users.rows.length; i++) {
      const passHash = String(users.rows[i][5]);
      assert.ok(passHash.startsWith('sha256$'), 'pass_hash should include algorithm prefix');
      for (const s of secrets) {
        assert.notStrictEqual(passHash, s);
      }
    }

    for (const [sheetName, sheet] of mocks.sheets.entries()) {
      const serialized = JSON.stringify(sheet.rows);
      for (const secret of secrets) {
        assert.strictEqual(
          serialized.includes(secret),
          false,
          'Secret must never appear in sheet ' + sheetName
        );
      }
    }
  });

  test('disabled user cannot validate session or log in', () => {
    const users = mocks.sheets.get('Users');
    const rowIdx = users.rows.findIndex((r) => r[3] === email1);
    assert.ok(rowIdx > 0);
    users.rows[rowIdx][8] = 'disabled';

    const sessCheck = post(ctx, { action: 'session', token: regToken });
    assert.strictEqual(sessCheck.ok, false);

    const loginCheck = post(ctx, { action: 'login', email: email1, password: pass1 });
    assert.strictEqual(loginCheck.ok, false);
    assert.strictEqual(loginCheck.error, 'Email atau password salah');
  });

  console.log(results.join('\n'));
  console.log('\nAll ' + results.length + ' backend mock tests passed.');
}

run();
