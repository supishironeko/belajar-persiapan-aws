/* Versioned per-exam study storage helper with try/catch and in-memory fallback.
   Plain static JS, works on file://. */
(function () {
  'use strict';

  var INTERVALS = [1, 3, 7, 14];
  var memoryStore = Object.create(null);
  var storageBlocked = false;

  function rawGet(key) {
    if (!key) return null;
    try {
      var val = window.localStorage.getItem(key);
      if (val !== null) return val;
      return Object.prototype.hasOwnProperty.call(memoryStore, key) ? memoryStore[key] : null;
    } catch (e) {
      storageBlocked = true;
      return Object.prototype.hasOwnProperty.call(memoryStore, key) ? memoryStore[key] : null;
    }
  }

  function rawSet(key, value) {
    if (!key) return false;
    var str = String(value);
    memoryStore[key] = str;
    try {
      window.localStorage.setItem(key, str);
      return true;
    } catch (e) {
      storageBlocked = true;
      return false;
    }
  }

  function rawRemove(key) {
    if (!key) return;
    delete memoryStore[key];
    try {
      window.localStorage.removeItem(key);
    } catch (e) {
      storageBlocked = true;
    }
  }

  function pad2(n) {
    return n < 10 ? '0' + n : String(n);
  }

  function formatDateLocal(d) {
    return d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate());
  }

  function todayKey() {
    return formatDateLocal(new Date());
  }

  function addDays(dateStr, days) {
    var m = String(dateStr || '').match(/^(\d{4})-(\d{2})-(\d{2})$/);
    var d = m
      ? new Date(parseInt(m[1], 10), parseInt(m[2], 10) - 1, parseInt(m[3], 10))
      : new Date();
    d.setDate(d.getDate() + (Number(days) || 0));
    return formatDateLocal(d);
  }

  function hashText(str) {
    var s = String(str || '');
    var h = 2166136261;
    for (var i = 0; i < s.length; i++) {
      h ^= s.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return (h >>> 0).toString(16);
  }

  function createEmptyState(examCode) {
    return {
      version: 1,
      examCode: examCode || '',
      attempts: {},
      simulasi: {
        active: null,
        history: []
      },
      cards: {},
      bedaTipis: {},
      taskRetries: {}
    };
  }

  function isPlainObject(v) {
    return Boolean(v && typeof v === 'object' && !Array.isArray(v));
  }

  function isSafeKey(k) {
    return typeof k === 'string' &&
      k.length > 0 &&
      k.length <= 80 &&
      k !== '__proto__' &&
      k !== 'constructor' &&
      k !== 'prototype';
  }

  function sanitizeDateStr(v, fallback) {
    return (typeof v === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(v)) ? v : fallback;
  }

  function sanitizeTaskCode(v) {
    return (typeof v === 'string' && /^[0-9]+\.[0-9]+$/.test(v.trim())) ? v.trim() : '';
  }

  function sanitizeDomainStatsMap(raw) {
    var out = {};
    if (!isPlainObject(raw)) return out;
    var keys = Object.keys(raw);
    for (var i = 0; i < keys.length; i++) {
      var k = keys[i];
      if (!/^\d{1,2}$/.test(k)) continue;
      var entry = raw[k];
      if (!isPlainObject(entry)) continue;
      var total = Math.max(0, Math.min(200, Math.floor(Number(entry.total) || 0)));
      var ok = Math.max(0, Math.min(total, Math.floor(Number(entry.ok) || 0)));
      out[k] = { ok: ok, total: total };
    }
    return out;
  }

  function sanitizeSimResult(raw) {
    if (!isPlainObject(raw)) return null;
    var scoredTotal = Math.max(0, Math.min(200, Math.floor(Number(raw.scoredTotal) || 0)));
    var scoredCorrect = Math.max(0, Math.min(scoredTotal, Math.floor(Number(raw.scoredCorrect) || 0)));
    var allTotal = Math.max(0, Math.min(200, Math.floor(Number(raw.allTotal) || 0)));
    var allCorrect = Math.max(0, Math.min(allTotal, Math.floor(Number(raw.allCorrect) || 0)));
    return {
      scoredCorrect: scoredCorrect,
      scoredTotal: scoredTotal,
      rawPct: scoredTotal > 0 ? Math.round((scoredCorrect / scoredTotal) * 100) : 0,
      allCorrect: allCorrect,
      allTotal: allTotal,
      allPct: allTotal > 0 ? Math.round((allCorrect / allTotal) * 100) : 0,
      domainsScored: sanitizeDomainStatsMap(raw.domainsScored),
      domainsAll: sanitizeDomainStatsMap(raw.domainsAll),
      durationSec: Math.max(0, Math.min(86400, Math.floor(Number(raw.durationSec) || 0))),
      timedOut: Boolean(raw.timedOut)
    };
  }

  function sanitizeSimActive(raw, examCode) {
    if (!isPlainObject(raw) || !Array.isArray(raw.itemIds) || raw.itemIds.length === 0 || raw.itemIds.length > 200) {
      return null;
    }
    var len = raw.itemIds.length;
    var itemIds = [];
    for (var i = 0; i < len; i++) {
      if (typeof raw.itemIds[i] !== 'string' || !raw.itemIds[i] || raw.itemIds[i].length > 64) return null;
      itemIds.push(raw.itemIds[i]);
    }
    var scoredFlags = [];
    for (var s = 0; s < len; s++) {
      scoredFlags.push(Boolean(Array.isArray(raw.scoredFlags) && raw.scoredFlags[s]));
    }
    var optionOrders = [];
    for (var o = 0; o < len; o++) {
      var ord = Array.isArray(raw.optionOrders) && Array.isArray(raw.optionOrders[o])
        ? raw.optionOrders[o].filter(function (x) { return Number.isInteger(x) && x >= 0 && x < 8; }).slice(0, 8)
        : null;
      optionOrders.push(ord);
    }
    var answers = [];
    for (var a = 0; a < len; a++) {
      var ans = Array.isArray(raw.answers) ? raw.answers[a] : null;
      if (Number.isInteger(ans) && ans >= 0 && ans < 8) {
        answers.push(ans);
      } else if (Array.isArray(ans)) {
        var cleanArr = ans.filter(function (x) { return Number.isInteger(x) && x >= 0 && x < 8; }).slice(0, 8);
        answers.push(cleanArr.length ? cleanArr : null);
      } else {
        answers.push(null);
      }
    }
    var flags = [];
    for (var f = 0; f < len; f++) {
      flags.push(Boolean(Array.isArray(raw.flags) && raw.flags[f]));
    }
    var startedAt = Number.isFinite(Number(raw.startedAt)) ? Number(raw.startedAt) : Date.now();
    var deadline = Number(raw.deadline);
    if (!Number.isFinite(deadline) || deadline <= 0) {
      var registry = window.TRACK_REGISTRY;
      var track = registry.getAll().find(function (t) { return t.code === examCode; }) || registry.get(registry.defaultKey);
      deadline = startedAt + track.sim.minutes * 60 * 1000;
    }
    var curIdx = Math.max(0, Math.min(len - 1, Math.floor(Number(raw.currentIndex) || 0)));
    return {
      id: (typeof raw.id === 'string' && raw.id.length <= 64) ? raw.id : ('sim-' + startedAt),
      startedAt: startedAt,
      deadline: deadline,
      itemIds: itemIds,
      scoredFlags: scoredFlags,
      optionOrders: optionOrders,
      answers: answers,
      flags: flags,
      currentIndex: curIdx,
      lang: raw.lang === 'id' ? 'id' : 'en',
      submitted: Boolean(raw.submitted),
      submittedAt: Number.isFinite(Number(raw.submittedAt)) ? Number(raw.submittedAt) : null,
      timedOut: Boolean(raw.timedOut),
      result: sanitizeSimResult(raw.result)
    };
  }

  function sanitizeSimHistory(raw) {
    if (!Array.isArray(raw)) return [];
    var out = [];
    for (var i = 0; i < raw.length && out.length < 30; i++) {
      var h = raw[i];
      if (!isPlainObject(h)) continue;
      var scoredTotal = Math.max(0, Math.min(200, Math.floor(Number(h.scoredTotal) || 0)));
      var scoredCorrect = Math.max(0, Math.min(scoredTotal, Math.floor(Number(h.scoredCorrect) || 0)));
      var allTotal = Math.max(0, Math.min(200, Math.floor(Number(h.allTotal) || 0)));
      var allCorrect = Math.max(0, Math.min(allTotal, Math.floor(Number(h.allCorrect) || 0)));
      var dt = Number.isFinite(Number(h.date)) ? Number(h.date) : Date.now();
      out.push({
        id: (typeof h.id === 'string' && h.id.length <= 64) ? h.id : ('sim-' + dt),
        date: dt,
        scoredCorrect: scoredCorrect,
        scoredTotal: scoredTotal,
        rawPct: scoredTotal > 0 ? Math.round((scoredCorrect / scoredTotal) * 100) : 0,
        allCorrect: allCorrect,
        allTotal: allTotal,
        domains: sanitizeDomainStatsMap(h.domains),
        durationSec: Math.max(0, Math.min(86400, Math.floor(Number(h.durationSec) || 0))),
        timedOut: Boolean(h.timedOut)
      });
    }
    return out;
  }

  function normalizeState(parsed, examCode) {
    var base = createEmptyState(examCode);
    if (!isPlainObject(parsed)) return base;
    if (typeof parsed.examCode === 'string' && parsed.examCode.length <= 32) {
      base.examCode = parsed.examCode;
    }
    if (isPlainObject(parsed.attempts)) {
      var aKeys = Object.keys(parsed.attempts);
      for (var i = 0; i < aKeys.length && i < 2000; i++) {
        var qId = aKeys[i];
        if (!isSafeKey(qId)) continue;
        var a = parsed.attempts[qId];
        if (!isPlainObject(a)) continue;
        base.attempts[qId] = {
          task: sanitizeTaskCode(a.task),
          firstCorrect: Boolean(a.firstCorrect),
          firstAt: Number.isFinite(Number(a.firstAt)) ? Number(a.firstAt) : 0,
          lastCorrect: Boolean(a.lastCorrect),
          lastAt: Number.isFinite(Number(a.lastAt)) ? Number(a.lastAt) : 0,
          count: Math.max(1, Math.min(10000, Math.floor(Number(a.count) || 1))),
          retryCount: Math.max(0, Math.min(10000, Math.floor(Number(a.retryCount) || 0))),
          source: a.source === 'simulasi' ? 'simulasi' : 'quiz'
        };
      }
    }
    if (isPlainObject(parsed.simulasi)) {
      base.simulasi.active = sanitizeSimActive(parsed.simulasi.active, examCode || base.examCode);
      base.simulasi.history = sanitizeSimHistory(parsed.simulasi.history);
    }
    if (isPlainObject(parsed.cards)) {
      var cKeys = Object.keys(parsed.cards);
      var today = todayKey();
      for (var j = 0; j < cKeys.length && j < 2000; j++) {
        var cid = cKeys[j];
        if (!isSafeKey(cid)) continue;
        var c = parsed.cards[cid];
        if (!isPlainObject(c)) continue;
        var tasks = [];
        if (Array.isArray(c.tasks)) {
          for (var t = 0; t < c.tasks.length && t < 16; t++) {
            var tc = sanitizeTaskCode(c.tasks[t]);
            if (tc && tasks.indexOf(tc) === -1) tasks.push(tc);
          }
        } else if (typeof c.task === 'string') {
          var singleTc = sanitizeTaskCode(c.task);
          if (singleTc) tasks.push(singleTc);
        }
        base.cards[cid] = {
          box: Math.max(0, Math.min(INTERVALS.length, Math.floor(Number(c.box) || 0))),
          due: sanitizeDateStr(c.due, today),
          contentVersion: (typeof c.contentVersion === 'string' && c.contentVersion.length <= 32) ? c.contentVersion : '',
          lastReviewed: sanitizeDateStr(c.lastReviewed, null),
          tasks: tasks
        };
      }
    }
    if (isPlainObject(parsed.bedaTipis)) {
      var bKeys = Object.keys(parsed.bedaTipis);
      for (var b = 0; b < bKeys.length && b < 200; b++) {
        var bid = bKeys[b];
        if (!isSafeKey(bid)) continue;
        var bv = parsed.bedaTipis[bid];
        if (!isPlainObject(bv)) continue;
        base.bedaTipis[bid] = {
          a: Number.isInteger(bv.a) && bv.a >= 0 && bv.a < 8 ? bv.a : null,
          b: Number.isInteger(bv.b) && bv.b >= 0 && bv.b < 8 ? bv.b : null,
          revealed: Boolean(bv.revealed),
          at: Number.isFinite(Number(bv.at)) ? Number(bv.at) : 0
        };
      }
    }
    if (isPlainObject(parsed.taskRetries)) {
      var rKeys = Object.keys(parsed.taskRetries);
      for (var r = 0; r < rKeys.length && r < 200; r++) {
        var rTask = sanitizeTaskCode(rKeys[r]);
        if (!rTask) continue;
        var rVal = Math.max(0, Math.min(10000, Math.floor(Number(parsed.taskRetries[rKeys[r]]) || 0)));
        if (rVal > 0) base.taskRetries[rTask] = rVal;
      }
    }
    return base;
  }

  function load(studyKey, examCode) {
    var raw = rawGet(studyKey);
    if (!raw) return createEmptyState(examCode);
    try {
      return normalizeState(JSON.parse(raw), examCode);
    } catch (e) {
      return createEmptyState(examCode);
    }
  }

  function save(studyKey, state) {
    var normalized = normalizeState(state, state && state.examCode);
    return rawSet(studyKey, JSON.stringify(normalized));
  }

  function recordAttempt(studyKey, examCode, qId, task, isCorrect, isRetry, source) {
    if (!studyKey || !qId) return null;
    var state = load(studyKey, examCode);
    var now = Date.now();
    var existing = state.attempts[qId];
    if (!existing || typeof existing !== 'object') {
      state.attempts[qId] = {
        task: String(task || ''),
        firstCorrect: Boolean(isCorrect),
        firstAt: now,
        lastCorrect: Boolean(isCorrect),
        lastAt: now,
        count: 1,
        retryCount: isRetry ? 1 : 0,
        source: source || 'quiz'
      };
    } else {
      existing.task = String(task || existing.task || '');
      existing.lastCorrect = Boolean(isCorrect);
      existing.lastAt = now;
      existing.count = (Number(existing.count) || 1) + 1;
      existing.retryCount = (Number(existing.retryCount) || 0) + 1;
    }
    if ((isRetry || existing) && task) {
      state.taskRetries[task] = (Number(state.taskRetries[task]) || 0) + 1;
    }
    save(studyKey, state);
    return state;
  }

  function recordTaskRetry(studyKey, examCode, task) {
    if (!studyKey || !task) return null;
    var state = load(studyKey, examCode);
    state.taskRetries[task] = (Number(state.taskRetries[task]) || 0) + 1;
    save(studyKey, state);
    return state;
  }

  function getCardState(state, cardId, contentVersion) {
    var today = todayKey();
    var stored = state && state.cards && state.cards[cardId];
    if (!stored || typeof stored !== 'object' || stored.contentVersion !== contentVersion) {
      return {
        box: 0,
        due: today,
        contentVersion: contentVersion,
        lastReviewed: null,
        isNew: true,
        wasReset: Boolean(stored && stored.contentVersion !== contentVersion)
      };
    }
    return {
      box: Number(stored.box) || 0,
      due: stored.due || today,
      contentVersion: stored.contentVersion,
      lastReviewed: stored.lastReviewed || null,
      tasks: Array.isArray(stored.tasks) ? stored.tasks : (stored.task ? [stored.task] : []),
      isNew: false,
      wasReset: false
    };
  }

  function reviewCard(studyKey, examCode, cardId, contentVersion, tasks, remembered) {
    var state = load(studyKey, examCode);
    var cur = getCardState(state, cardId, contentVersion);
    var today = todayKey();
    var nextBox = 0;
    var nextDue = today;
    var interval = 0;
    if (remembered) {
      interval = INTERVALS[Math.min(cur.box, INTERVALS.length - 1)];
      nextBox = Math.min(cur.box + 1, INTERVALS.length);
      nextDue = addDays(today, interval);
    }
    var taskList = Array.isArray(tasks) ? tasks.filter(Boolean) : (tasks ? [String(tasks)] : []);
    state.cards[cardId] = {
      box: nextBox,
      due: nextDue,
      contentVersion: contentVersion,
      lastReviewed: today,
      tasks: taskList
    };
    save(studyKey, state);
    return {
      state: state,
      card: state.cards[cardId],
      interval: interval
    };
  }

  function isCardDue(state, cardId, contentVersion) {
    var info = getCardState(state, cardId, contentVersion);
    return info.due <= todayKey();
  }

  function getTaskStats(state, taskCode) {
    var attempts = (state && state.attempts) || {};
    var uniqueCount = 0;
    var firstCorrect = 0;
    var keys = Object.keys(attempts);
    for (var i = 0; i < keys.length; i++) {
      var a = attempts[keys[i]];
      if (a && a.task === taskCode) {
        uniqueCount++;
        if (a.firstCorrect) firstCorrect++;
      }
    }
    var hasRetry = Boolean(state && state.taskRetries && Number(state.taskRetries[taskCode]) > 0);
    var hasCardReview = false;
    var cards = (state && state.cards) || {};
    var cKeys = Object.keys(cards);
    for (var j = 0; j < cKeys.length; j++) {
      var c = cards[cKeys[j]];
      if (c && c.lastReviewed) {
        if (c.task === taskCode || (Array.isArray(c.tasks) && c.tasks.indexOf(taskCode) !== -1)) {
          hasCardReview = true;
          break;
        }
      }
    }
    return {
      uniqueCount: uniqueCount,
      firstCorrect: firstCorrect,
      pct: uniqueCount > 0 ? Math.round((firstCorrect / uniqueCount) * 100) : null,
      hasEnoughData: uniqueCount >= 3,
      reviewed: hasRetry || hasCardReview
    };
  }

  function readJsonKey(key, fallback) {
    var raw = rawGet(key);
    if (!raw) return fallback;
    try {
      var parsed = JSON.parse(raw);
      return parsed && typeof parsed === 'object' && !Array.isArray(parsed) ? parsed : fallback;
    } catch (e) {
      return fallback;
    }
  }

  function exportBundle(track, examCode) {
    var studyKey = track.studyKey || (track.key + '_study_v1');
    var progressKey = track.progressKey || (track.key + '_progress');
    var scoresKey = track.scoresKey || (track.key + '_scores');
    var langKey = track.langKey || (track.key + '_lang');
    return {
      format: 'aws_prep_study_export_v1',
      exportedAt: new Date().toISOString(),
      trackKey: track.key,
      examCode: examCode || track.code || '',
      study: load(studyKey, examCode || track.code),
      progress: readJsonKey(progressKey, {}),
      scores: readJsonKey(scoresKey, {}),
      lang: rawGet(langKey) || 'en'
    };
  }

  function importBundle(track, examCode, data) {
    if (!data || typeof data !== 'object' || Array.isArray(data)) {
      return { ok: false, error: 'File JSON tidak valid.' };
    }
    if (data.format !== 'aws_prep_study_export_v1') {
      return { ok: false, error: 'Format file bukan ekspor progres Belajar Persiapan AWS.' };
    }
    if (data.trackKey && data.trackKey !== track.key) {
      return {
        ok: false,
        error: 'File ini untuk ujian ' + String(data.examCode || data.trackKey) + ', bukan ' + String(examCode || track.code) + '.'
      };
    }
    if (!isPlainObject(data.study)) {
      return { ok: false, error: 'Data progres belajar tidak ditemukan atau rusak.' };
    }
    var studyKey = track.studyKey || (track.key + '_study_v1');
    var progressKey = track.progressKey || (track.key + '_progress');
    var scoresKey = track.scoresKey || (track.key + '_scores');
    var langKey = track.langKey || (track.key + '_lang');

    var nextStudy = normalizeState(data.study, examCode || track.code);
    save(studyKey, nextStudy);

    if (isPlainObject(data.progress)) {
      var cleanProgress = {};
      var pKeys = Object.keys(data.progress);
      for (var p = 0; p < pKeys.length && p < 200; p++) {
        var pk = sanitizeTaskCode(pKeys[p]);
        if (pk && data.progress[pKeys[p]]) cleanProgress[pk] = true;
      }
      rawSet(progressKey, JSON.stringify(cleanProgress));
    }
    if (isPlainObject(data.scores)) {
      var cleanScores = {};
      var sKeys = Object.keys(data.scores);
      for (var s = 0; s < sKeys.length && s < 40; s++) {
        var sk = sKeys[s];
        if (sk !== 'all' && !/^\d{1,2}$/.test(sk)) continue;
        var sc = data.scores[sk];
        if (!isPlainObject(sc)) continue;
        var total = Math.max(0, Math.min(1000, Math.floor(Number(sc.total) || 0)));
        var correct = Math.max(0, Math.min(total, Math.floor(Number(sc.correct) || 0)));
        if (total > 0) {
          cleanScores[sk] = {
            correct: correct,
            total: total,
            pct: Math.round((correct / total) * 100)
          };
        }
      }
      rawSet(scoresKey, JSON.stringify(cleanScores));
    }
    if (data.lang === 'en' || data.lang === 'id') {
      rawSet(langKey, data.lang);
    }
    return { ok: true, study: nextStudy };
  }

  function resetExam(track, examCode) {
    var studyKey = track.studyKey || (track.key + '_study_v1');
    var progressKey = track.progressKey || (track.key + '_progress');
    var scoresKey = track.scoresKey || (track.key + '_scores');
    rawRemove(studyKey);
    rawRemove(progressKey);
    rawRemove(scoresKey);
    return createEmptyState(examCode || track.code);
  }

  window.StudyStorage = {
    INTERVALS: INTERVALS,
    rawGet: rawGet,
    rawSet: rawSet,
    rawRemove: rawRemove,
    isMemoryFallback: function () { return storageBlocked; },
    todayKey: todayKey,
    addDays: addDays,
    hashText: hashText,
    createEmptyState: createEmptyState,
    load: load,
    save: save,
    recordAttempt: recordAttempt,
    recordTaskRetry: recordTaskRetry,
    getCardState: getCardState,
    reviewCard: reviewCard,
    isCardDue: isCardDue,
    getTaskStats: getTaskStats,
    exportBundle: exportBundle,
    importBundle: importBundle,
    resetExam: resetExam
  };
})();
