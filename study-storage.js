/* Versioned per-exam study storage helper with try/catch and in-memory fallback.
   Used by AIF-C01 and CLF-C02 study layout only. Plain static JS, works on file://. */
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

  function normalizeState(parsed, examCode) {
    var base = createEmptyState(examCode);
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return base;
    if (parsed.examCode && typeof parsed.examCode === 'string') base.examCode = parsed.examCode;
    if (parsed.attempts && typeof parsed.attempts === 'object' && !Array.isArray(parsed.attempts)) {
      base.attempts = parsed.attempts;
    }
    if (parsed.simulasi && typeof parsed.simulasi === 'object' && !Array.isArray(parsed.simulasi)) {
      base.simulasi.active = (parsed.simulasi.active && typeof parsed.simulasi.active === 'object')
        ? parsed.simulasi.active
        : null;
      base.simulasi.history = Array.isArray(parsed.simulasi.history)
        ? parsed.simulasi.history
        : [];
    }
    if (parsed.cards && typeof parsed.cards === 'object' && !Array.isArray(parsed.cards)) {
      base.cards = parsed.cards;
    }
    if (parsed.bedaTipis && typeof parsed.bedaTipis === 'object' && !Array.isArray(parsed.bedaTipis)) {
      base.bedaTipis = parsed.bedaTipis;
    }
    if (parsed.taskRetries && typeof parsed.taskRetries === 'object' && !Array.isArray(parsed.taskRetries)) {
      base.taskRetries = parsed.taskRetries;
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
    var studyKey = track.studyKey || (track.key + '_study_v1');
    var progressKey = track.progressKey || (track.key + '_progress');
    var scoresKey = track.scoresKey || (track.key + '_scores');
    var langKey = track.langKey || (track.key + '_lang');

    var nextStudy = normalizeState(data.study, examCode || track.code);
    save(studyKey, nextStudy);

    if (data.progress && typeof data.progress === 'object' && !Array.isArray(data.progress)) {
      rawSet(progressKey, JSON.stringify(data.progress));
    }
    if (data.scores && typeof data.scores === 'object' && !Array.isArray(data.scores)) {
      rawSet(scoresKey, JSON.stringify(data.scores));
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
