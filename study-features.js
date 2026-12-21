/* Study features for AIF-C01 and CLF-C02 (layout: 'study' only).
   Plain static JS, no external dependencies, works on file://. */
(function () {
  'use strict';

  var LETTERS = ['A', 'B', 'C', 'D', 'E'];
  var SIM_QUOTAS = {
    aif: { 1: 10, 2: 12, 3: 14, 4: 7, 5: 7 },
    clf: { 1: 12, 2: 15, 3: 17, 4: 6 }
  };
  var SIM_DURATION_MS = 90 * 60 * 1000;
  var SIM_UNSCORED_COUNT = 15;
  var SIM_SCORED_NOTE = 'Skor AWS memakai skala 100\u20131000 (lulus 700) dan tidak sama dengan persentase benar. Soal tidak dinilai tidak diketahui saat ujian asli.';

  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function shuffle(arr) {
    var copy = arr.slice();
    for (var i = copy.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = copy[i];
      copy[i] = copy[j];
      copy[j] = tmp;
    }
    return copy;
  }

  function isMultiQuestion(item) {
    return Boolean(item && Array.isArray(item.answer));
  }

  function getRequiredSelectCount(item) {
    if (!isMultiQuestion(item)) return 1;
    var n = Number(item.select);
    return Number.isInteger(n) && n >= 2 ? n : item.answer.length;
  }

  function isAnswerMatch(item, chosen) {
    if (!item || chosen === null || chosen === undefined) return false;
    if (isMultiQuestion(item)) {
      if (!Array.isArray(chosen)) return false;
      var expected = item.answer;
      if (chosen.length !== expected.length) return false;
      var seen = Object.create(null);
      for (var i = 0; i < chosen.length; i++) {
        var v = chosen[i];
        if (seen[v]) return false;
        seen[v] = true;
        if (expected.indexOf(v) === -1) return false;
      }
      return true;
    }
    return chosen === item.answer;
  }

  function buildOptionOrder(item, shouldShuffle) {
    var len = item && Array.isArray(item.options) ? item.options.length : 4;
    var order = [];
    for (var i = 0; i < len; i++) order.push(i);
    return shouldShuffle ? shuffle(order) : order;
  }

  function formatAnswerLetters(origIndices, optOrder) {
    var arr = Array.isArray(origIndices)
      ? origIndices
      : (origIndices !== null && origIndices !== undefined ? [origIndices] : []);
    var positions = arr.map(function (origIdx) {
      var pos = Array.isArray(optOrder) ? optOrder.indexOf(origIdx) : origIdx;
      return pos >= 0 ? pos : origIdx;
    }).sort(function (a, b) { return a - b; });
    return positions.map(function (pos) { return LETTERS[pos] || '?'; }).join(', ');
  }

  function formatDuration(ms) {
    var sec = Math.max(0, Math.ceil(ms / 1000));
    var m = Math.floor(sec / 60);
    var s = sec % 60;
    return (m < 10 ? '0' + m : String(m)) + ':' + (s < 10 ? '0' + s : String(s));
  }

  function formatDateTime(ts) {
    var d = new Date(ts || Date.now());
    if (isNaN(d.getTime())) return '-';
    var months = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
    var hh = d.getHours() < 10 ? '0' + d.getHours() : String(d.getHours());
    var mm = d.getMinutes() < 10 ? '0' + d.getMinutes() : String(d.getMinutes());
    return d.getDate() + ' ' + months[d.getMonth()] + ' ' + d.getFullYear() + ' · ' + hh + ':' + mm;
  }

  function getQuotaForTrack(trackKey, domains) {
    if (SIM_QUOTAS[trackKey]) return SIM_QUOTAS[trackKey];
    var quota = {};
    var sum = 0;
    (domains || []).forEach(function (d, i) {
      var w = parseInt(String(d.weight || '20'), 10) || 20;
      var q = Math.round((w / 100) * 50);
      quota[d.n] = q;
      sum += q;
      if (i === domains.length - 1 && sum !== 50) {
        quota[d.n] += (50 - sum);
      }
    });
    return quota;
  }

  function drawDomainItemsRotatingTasks(domainItems, count, usedIds) {
    var byTask = Object.create(null);
    var multiPool = [];
    domainItems.forEach(function (item) {
      if (!item || !item.id || usedIds[item.id]) return;
      var t = String(item.task || '0');
      if (!byTask[t]) byTask[t] = [];
      byTask[t].push(item);
      if (isMultiQuestion(item)) multiPool.push(item);
    });

    var taskKeys = shuffle(Object.keys(byTask));
    taskKeys.forEach(function (t) {
      byTask[t] = shuffle(byTask[t]);
    });

    var picked = [];
    var pickedIds = Object.create(null);

    // Ensure at least one multi-response item in this domain if available
    if (multiPool.length > 0 && count > 0) {
      var multiPick = shuffle(multiPool)[0];
      if (multiPick) {
        picked.push(multiPick);
        pickedIds[multiPick.id] = true;
        usedIds[multiPick.id] = true;
      }
    }

    var progress = true;
    while (picked.length < count && progress) {
      progress = false;
      for (var i = 0; i < taskKeys.length && picked.length < count; i++) {
        var bucket = byTask[taskKeys[i]];
        while (bucket.length > 0) {
          var cand = bucket.pop();
          if (!pickedIds[cand.id] && !usedIds[cand.id]) {
            picked.push(cand);
            pickedIds[cand.id] = true;
            usedIds[cand.id] = true;
            progress = true;
            break;
          }
        }
      }
    }
    return picked;
  }

  function buildSimulasiDeck(trackKey, domains, questions) {
    var quota = getQuotaForTrack(trackKey, domains);
    var usedIds = Object.create(null);
    var scoredItems = [];
    var domNums = Object.keys(quota).map(Number).sort(function (a, b) { return a - b; });

    domNums.forEach(function (dom) {
      var need = quota[dom] || 0;
      var domPool = questions.filter(function (q) { return q.domain === dom; });
      var chosen = drawDomainItemsRotatingTasks(domPool, need, usedIds);
      scoredItems = scoredItems.concat(chosen);
    });

    // Draw 15 distinct unscored practice items from the remaining pool, rotating across domains/tasks
    var remaining = questions.filter(function (q) { return q && q.id && !usedIds[q.id]; });
    var unscoredItems = drawDomainItemsRotatingTasks(remaining, SIM_UNSCORED_COUNT, usedIds);

    var combined = scoredItems.map(function (item) {
      return { item: item, scored: true };
    }).concat(unscoredItems.map(function (item) {
      return { item: item, scored: false };
    }));

    var shuffled = shuffle(combined);
    return {
      itemIds: shuffled.map(function (entry) { return entry.item.id; }),
      scoredFlags: shuffled.map(function (entry) { return entry.scored; }),
      optionOrders: shuffled.map(function (entry) {
        return buildOptionOrder(entry.item, isMultiQuestion(entry.item));
      }),
      quota: quota
    };
  }

  function isAnsweredValue(item, val) {
    if (val === null || val === undefined) return false;
    if (isMultiQuestion(item)) {
      return Array.isArray(val) && val.length > 0;
    }
    return Number.isInteger(val);
  }

  /* =========================================================
     SIMULASI UJIAN (#simulasi)
     ========================================================= */
  function initSimulasiView(opts) {
    var container = opts.container;
    var track = opts.track;
    var data = opts.data;
    var questions = Array.isArray(opts.questions) ? opts.questions : [];
    var domains = Array.isArray(data && data.domains) ? data.domains : [];
    var studyKey = track.studyKey || (track.key + '_study_v1');
    var langKey = track.langKey || (track.key + '_lang');
    var onUpdate = typeof opts.onUpdate === 'function' ? opts.onUpdate : function () {};

    if (!container) return null;

    var qById = Object.create(null);
    questions.forEach(function (q) {
      if (q && q.id) qById[q.id] = q;
    });

    var quota = getQuotaForTrack(track.key, domains);
    var timerInterval = null;
    var confirmOpen = false;
    var multiWarnText = '';
    var reviewFilter = 'all'; // 'all' | 'wrong' | 'flagged' | 'unscored'
    var lastAnnouncedMin = null;
    var isVisible = false;

    function loadState() {
      return window.StudyStorage
        ? window.StudyStorage.load(studyKey, data.code)
        : { version: 1, examCode: data.code, attempts: {}, simulasi: { active: null, history: [] }, cards: {}, bedaTipis: {}, taskRetries: {} };
    }

    function saveState(st) {
      if (window.StudyStorage) {
        window.StudyStorage.save(studyKey, st);
      }
    }

    function getSavedLang() {
      var v = window.StudyStorage ? window.StudyStorage.rawGet(langKey) : null;
      return v === 'id' || v === 'en' ? v : 'en';
    }

    function stopTimer() {
      if (timerInterval) {
        window.clearInterval(timerInterval);
        timerInterval = null;
      }
    }

    function getActive() {
      var st = loadState();
      var act = st && st.simulasi && st.simulasi.active;
      if (!act || !Array.isArray(act.itemIds) || act.itemIds.length === 0) return null;
      // Verify all ids still exist in bank
      for (var i = 0; i < act.itemIds.length; i++) {
        if (!qById[act.itemIds[i]]) return null;
      }
      return act;
    }

    function persistActive(act) {
      var st = loadState();
      st.simulasi.active = act;
      saveState(st);
    }

    function startNewAttempt() {
      var deck = buildSimulasiDeck(track.key, domains, questions);
      var now = Date.now();
      var act = {
        id: 'sim-' + now,
        startedAt: now,
        deadline: now + SIM_DURATION_MS,
        itemIds: deck.itemIds,
        scoredFlags: deck.scoredFlags,
        optionOrders: deck.optionOrders,
        answers: new Array(deck.itemIds.length).fill(null),
        flags: new Array(deck.itemIds.length).fill(false),
        currentIndex: 0,
        lang: getSavedLang(),
        submitted: false,
        submittedAt: null,
        timedOut: false,
        result: null
      };
      confirmOpen = false;
      multiWarnText = '';
      reviewFilter = 'all';
      lastAnnouncedMin = 90;
      persistActive(act);
      render();
      startTimerIfNeeded();
    }

    function submitAttempt(isTimeout) {
      var st = loadState();
      var act = st && st.simulasi && st.simulasi.active;
      if (!act || act.submitted) return;

      stopTimer();
      confirmOpen = false;
      multiWarnText = '';

      var scoredCorrect = 0;
      var scoredTotal = 0;
      var allCorrect = 0;
      var allTotal = act.itemIds.length;
      var domScored = Object.create(null);
      var domAll = Object.create(null);

      domains.forEach(function (d) {
        domScored[d.n] = { ok: 0, total: 0 };
        domAll[d.n] = { ok: 0, total: 0 };
      });

      for (var i = 0; i < act.itemIds.length; i++) {
        var item = qById[act.itemIds[i]];
        if (!item) continue;
        var chosen = act.answers[i];
        var ok = isAnswerMatch(item, chosen);
        var isScored = Boolean(act.scoredFlags && act.scoredFlags[i]);

        if (!domAll[item.domain]) domAll[item.domain] = { ok: 0, total: 0 };
        domAll[item.domain].total++;
        if (ok) {
          allCorrect++;
          domAll[item.domain].ok++;
        }

        if (isScored) {
          scoredTotal++;
          if (!domScored[item.domain]) domScored[item.domain] = { ok: 0, total: 0 };
          domScored[item.domain].total++;
          if (ok) {
            scoredCorrect++;
            domScored[item.domain].ok++;
          }
        }
      }

      var rawPct = scoredTotal > 0 ? Math.round((scoredCorrect / scoredTotal) * 100) : 0;
      var allPct = allTotal > 0 ? Math.round((allCorrect / allTotal) * 100) : 0;
      var now = Date.now();
      var durationSec = Math.max(1, Math.min(90 * 60, Math.round((now - (Number(act.startedAt) || now)) / 1000)));

      var result = {
        scoredCorrect: scoredCorrect,
        scoredTotal: scoredTotal,
        rawPct: rawPct,
        allCorrect: allCorrect,
        allTotal: allTotal,
        allPct: allPct,
        domainsScored: domScored,
        domainsAll: domAll,
        durationSec: durationSec,
        timedOut: Boolean(isTimeout)
      };

      act.submitted = true;
      act.submittedAt = now;
      act.timedOut = Boolean(isTimeout);
      act.result = result;
      st.simulasi.active = act;

      var historyEntry = {
        id: act.id,
        date: now,
        scoredCorrect: scoredCorrect,
        scoredTotal: scoredTotal,
        rawPct: rawPct,
        allCorrect: allCorrect,
        allTotal: allTotal,
        domains: domScored,
        durationSec: durationSec,
        timedOut: Boolean(isTimeout)
      };
      if (!Array.isArray(st.simulasi.history)) st.simulasi.history = [];
      st.simulasi.history.unshift(historyEntry);
      if (st.simulasi.history.length > 30) {
        st.simulasi.history = st.simulasi.history.slice(0, 30);
      }

      saveState(st);

      // Record first attempts for answered items into StudyStorage
      if (window.StudyStorage) {
        for (var j = 0; j < act.itemIds.length; j++) {
          var q = qById[act.itemIds[j]];
          if (!q) continue;
          if (isAnsweredValue(q, act.answers[j])) {
            window.StudyStorage.recordAttempt(
              studyKey,
              data.code,
              q.id,
              q.task,
              isAnswerMatch(q, act.answers[j]),
              false,
              'simulasi'
            );
          }
        }
      }

      onUpdate();
      render();
    }

    function updateTimerDisplay() {
      var act = getActive();
      if (!act || act.submitted) {
        stopTimer();
        return;
      }
      var remaining = Number(act.deadline) - Date.now();
      if (remaining <= 0) {
        submitAttempt(true);
        return;
      }
      var timeEl = container.querySelector('[data-sim-clock]');
      if (timeEl) {
        timeEl.textContent = formatDuration(remaining);
        timeEl.classList.toggle('is-low', remaining <= 10 * 60 * 1000);
      }
      var minsLeft = Math.ceil(remaining / 60000);
      var liveEl = container.querySelector('[data-sim-timer-live]');
      if (liveEl && (minsLeft === 15 || minsLeft === 5 || minsLeft === 1) && lastAnnouncedMin !== minsLeft) {
        lastAnnouncedMin = minsLeft;
        liveEl.textContent = 'Sisa waktu simulasi ' + minsLeft + ' menit.';
      }
    }

    function startTimerIfNeeded() {
      stopTimer();
      var act = getActive();
      if (!act || act.submitted) return;
      if (Date.now() >= Number(act.deadline)) {
        submitAttempt(true);
        return;
      }
      if (!isVisible) return;
      updateTimerDisplay();
      timerInterval = window.setInterval(updateTimerDisplay, 1000);
    }

    function renderIntro() {
      var st = loadState();
      var history = (st && st.simulasi && Array.isArray(st.simulasi.history)) ? st.simulasi.history : [];
      var quotaList = domains.map(function (d) {
        return '<li><b>Bab ' + d.n + ' · ' + esc(d.idn) + '</b><span>' + (quota[d.n] || 0) + ' soal dinilai (' + esc(d.weight || '') + ')</span></li>';
      }).join('');

      var histHtml = '';
      if (history.length > 0) {
        var last = history[0];
        histHtml =
          '<div class="sim-intro-history">' +
            '<p class="sim-intro-hist-line">Simulasi terakhir (' + esc(formatDateTime(last.date)) + '): <b>' +
              last.scoredCorrect + '/' + last.scoredTotal + ' (' + last.rawPct + '%)</b> pada soal dinilai. ' +
              '<a href="#kemajuan">Lihat riwayat lengkap di Kemajuan</a></p>' +
          '</div>';
      }

      container.innerHTML =
        '<div class="study-content study-content-wide">' +
          '<header class="sim-head">' +
            '<p class="study-kicker">Simulasi · ' + esc(data.code) + '</p>' +
            '<h1>Simulasi ujian ' + esc(data.code) + '</h1>' +
            '<p class="study-lead">Format menyerupai ujian asli: 65 soal acak (50 dinilai sesuai bobot bab + 15 soal latihan tidak dinilai), batas waktu 90 menit, tanpa bocoran jawaban sampai kamu kumpulkan.</p>' +
          '</header>' +
          '<div class="sim-intro-card">' +
            '<dl class="sim-facts">' +
              '<div><dt>Jumlah soal</dt><dd>65 soal (50 dinilai + 15 tidak dinilai)</dd></div>' +
              '<div><dt>Waktu</dt><dd>90 menit (otomatis terkumpul saat habis)</dd></div>' +
              '<div><dt>Tipe soal</dt><dd>Pilihan ganda (1 dari 4) &amp; Pilih dua (2 dari 5)</dd></div>' +
              '<div><dt>Pembahasan</dt><dd>Muncul lengkap setelah dikumpulkan sekali</dd></div>' +
            '</dl>' +
            '<h2 class="study-section-label">Kuota 50 soal dinilai per bab</h2>' +
            '<ul class="sim-quota-list">' + quotaList + '</ul>' +
            '<p class="sim-note">' + esc(SIM_SCORED_NOTE) + '</p>' +
            '<div class="sim-intro-actions">' +
              '<button type="button" class="study-btn primary" data-sim-start>Mulai simulasi 90 menit</button>' +
            '</div>' +
            histHtml +
          '</div>' +
        '</div>';
    }

    function renderActive(act) {
      var idx = Math.max(0, Math.min(act.itemIds.length - 1, Number(act.currentIndex) || 0));
      var item = qById[act.itemIds[idx]];
      if (!item) {
        renderIntro();
        return;
      }
      var optOrder = (act.optionOrders && act.optionOrders[idx]) || buildOptionOrder(item, false);
      var lang = act.lang === 'id' ? 'id' : 'en';
      var isMulti = isMultiQuestion(item);
      var reqCount = getRequiredSelectCount(item);
      var chosen = act.answers[idx];
      var isFlagged = Boolean(act.flags && act.flags[idx]);
      var remaining = Math.max(0, Number(act.deadline) - Date.now());

      var answeredCount = 0;
      var flaggedCount = 0;
      for (var i = 0; i < act.itemIds.length; i++) {
        if (isAnsweredValue(qById[act.itemIds[i]], act.answers[i])) answeredCount++;
        if (act.flags && act.flags[i]) flaggedCount++;
      }

      var navButtons = '';
      for (var n = 0; n < act.itemIds.length; n++) {
        var qn = qById[act.itemIds[n]];
        var ans = isAnsweredValue(qn, act.answers[n]);
        var flg = Boolean(act.flags && act.flags[n]);
        var cls = 'sim-nav-num';
        if (n === idx) cls += ' is-current';
        if (ans) cls += ' is-answered';
        if (flg) cls += ' is-flagged';
        var aria = 'Soal ' + (n + 1) + (ans ? ', sudah dijawab' : ', belum dijawab') + (flg ? ', ditandai' : '');
        navButtons += '<button type="button" class="' + cls + '" data-sim-jump="' + n + '" aria-label="' + esc(aria) + '"' +
          (n === idx ? ' aria-current="step"' : '') + '>' + (n + 1) + '</button>';
      }

      var optsHtml = '';
      if (isMulti) {
        var pickedArr = Array.isArray(chosen) ? chosen : [];
        optsHtml += '<div class="q-multi-bar">';
        optsHtml += '<span class="q-multi-hint">Pilih <b>' + reqCount + ' jawaban</b></span>';
        optsHtml += '<span class="q-multi-count" data-sim-multi-count aria-live="polite">Terpilih: <b>' + pickedArr.length + '/' + reqCount + '</b></span>';
        optsHtml += '</div>';
        optsHtml += '<p class="q-multi-warn" data-sim-multi-warn role="status" aria-live="polite"' + (multiWarnText ? '' : ' hidden') + '>' + esc(multiWarnText) + '</p>';
        optsHtml += '<div class="q-opts q-opts-multi" role="group" aria-labelledby="sim-stem-' + esc(track.key) + '">';
        optOrder.forEach(function (origIdx, pos) {
          var opt = item.options[origIdx];
          var optIdAttr = item.id + '-opt-' + origIdx;
          var isPicked = pickedArr.indexOf(origIdx) !== -1;
          optsHtml += '<label class="q-opt q-opt-multi' + (isPicked ? ' is-selected' : '') + '" data-opt="' + origIdx + '" data-opt-id="' + esc(optIdAttr) + '">';
          optsHtml += '<input type="checkbox" class="q-check" data-sim-opt="' + origIdx + '" data-opt-id="' + esc(optIdAttr) + '"' + (isPicked ? ' checked' : '') + '>';
          optsHtml += '<span class="q-opt-letter">' + LETTERS[pos] + '</span>';
          optsHtml += '<span class="q-opt-body"><span class="q-opt-text">' + esc(opt[lang]) + '</span></span>';
          optsHtml += '</label>';
        });
        optsHtml += '</div>';
      } else {
        optsHtml += '<div class="q-opts" role="radiogroup" aria-labelledby="sim-stem-' + esc(track.key) + '">';
        optOrder.forEach(function (origIdx, pos) {
          var opt = item.options[origIdx];
          var optIdAttr = item.id + '-opt-' + origIdx;
          var isPicked = chosen === origIdx;
          optsHtml += '<button type="button" role="radio" aria-checked="' + String(isPicked) + '" class="q-opt' + (isPicked ? ' is-selected' : '') + '" data-sim-single="' + origIdx + '" data-opt-id="' + esc(optIdAttr) + '">';
          optsHtml += '<span class="q-opt-letter">' + LETTERS[pos] + '</span>';
          optsHtml += '<span class="q-opt-body"><span class="q-opt-text">' + esc(opt[lang]) + '</span></span>';
          optsHtml += '</button>';
        });
        optsHtml += '</div>';
      }

      var confirmHtml = '';
      if (confirmOpen) {
        var unanswered = act.itemIds.length - answeredCount;
        confirmHtml =
          '<div class="sim-confirm" role="region" aria-label="Konfirmasi pengumpulan">' +
            '<p><b>Kumpulkan simulasi sekarang?</b> Kamu sudah menjawab <b>' + answeredCount + ' dari ' + act.itemIds.length + '</b> soal' +
              (unanswered > 0 ? ' (' + unanswered + ' belum dijawab dianggap salah)' : '') +
              (flaggedCount > 0 ? ' · ' + flaggedCount + ' ditandai' : '') +
              '. Setelah dikumpulkan, jawaban tidak bisa diubah lagi.</p>' +
            '<div class="sim-confirm-actions">' +
              '<button type="button" class="study-btn primary" data-sim-confirm-submit>Ya, kumpulkan sekarang</button>' +
              '<button type="button" class="study-btn" data-sim-cancel-submit>Kembali cek soal</button>' +
            '</div>' +
          '</div>';
      }

      container.innerHTML =
        '<div class="study-content study-content-wide sim-active">' +
          '<div class="sim-topbar">' +
            '<div class="sim-topbar-left">' +
              '<span class="sim-clock' + (remaining <= 10 * 60 * 1000 ? ' is-low' : '') + '" data-sim-clock>' + formatDuration(remaining) + '</span>' +
              '<span class="sim-stat">Terjawab <b>' + answeredCount + '/' + act.itemIds.length + '</b></span>' +
              (flaggedCount > 0 ? '<span class="sim-stat">Ditandai <b>' + flaggedCount + '</b></span>' : '') +
            '</div>' +
            '<div class="sim-topbar-right">' +
              '<div class="q-lang-group sim-lang-group" role="group" aria-label="Bahasa soal simulasi">' +
                '<button type="button" class="q-lang-btn' + (lang === 'en' ? ' is-active' : '') + '" data-sim-lang="en" aria-pressed="' + String(lang === 'en') + '">EN</button>' +
                '<button type="button" class="q-lang-btn' + (lang === 'id' ? ' is-active' : '') + '" data-sim-lang="id" aria-pressed="' + String(lang === 'id') + '">ID</button>' +
              '</div>' +
              '<button type="button" class="study-btn primary sim-submit-open" data-sim-open-submit>Kumpulkan</button>' +
            '</div>' +
            '<span class="sr-only" data-sim-timer-live aria-live="polite"></span>' +
          '</div>' +
          confirmHtml +
          '<div class="sim-card" data-sim-qid="' + esc(item.id) + '" data-sim-idx="' + idx + '">' +
            '<div class="sim-card-meta">' +
              '<div class="sim-card-meta-left">' +
                '<span class="q-prog">Soal ' + (idx + 1) + ' / ' + act.itemIds.length + '</span>' +
                (isMulti ? '<span class="q-badge q-badge-multi">Pilih ' + reqCount + '</span>' : '') +
              '</div>' +
              '<button type="button" class="sim-flag-btn' + (isFlagged ? ' is-flagged' : '') + '" data-sim-flag aria-pressed="' + String(isFlagged) + '">' +
                (isFlagged ? 'Ditandai untuk ditinjau' : 'Tandai untuk ditinjau') +
              '</button>' +
            '</div>' +
            '<h2 class="q-stem" id="sim-stem-' + esc(track.key) + '" tabindex="-1">' + esc(item.q[lang]) + '</h2>' +
            optsHtml +
            '<div class="sim-step-nav">' +
              '<button type="button" class="study-btn" data-sim-prev' + (idx === 0 ? ' disabled' : '') + '>← Sebelumnya</button>' +
              '<button type="button" class="study-btn primary" data-sim-next' + (idx === act.itemIds.length - 1 ? ' disabled' : '') + '>Berikutnya →</button>' +
            '</div>' +
          '</div>' +
          '<details class="sim-grid-wrap" open>' +
            '<summary class="sim-grid-summary">Peta nomor soal (' + answeredCount + '/' + act.itemIds.length + ' terjawab' + (flaggedCount ? ', ' + flaggedCount + ' ditandai' : '') + ')</summary>' +
            '<div class="sim-grid-legend">' +
              '<span><i class="sim-dot is-answered"></i> Terjawab</span>' +
              '<span><i class="sim-dot is-flagged"></i> Ditandai</span>' +
              '<span><i class="sim-dot is-current"></i> Sedang dibuka</span>' +
            '</div>' +
            '<div class="sim-grid" role="navigation" aria-label="Peta nomor soal simulasi">' + navButtons + '</div>' +
          '</details>' +
        '</div>';
    }

    function renderResult(act) {
      var res = act.result;
      if (!res) {
        renderIntro();
        return;
      }
      var lang = act.lang === 'id' ? 'id' : 'en';

      var domRows = domains.map(function (d) {
        var ds = (res.domainsScored && res.domainsScored[d.n]) || { ok: 0, total: 0 };
        var da = (res.domainsAll && res.domainsAll[d.n]) || { ok: 0, total: 0 };
        var pctS = ds.total > 0 ? Math.round((ds.ok / ds.total) * 100) : 0;
        return '<tr>' +
          '<td><b>Bab ' + d.n + '</b> · ' + esc(d.idn) + '</td>' +
          '<td>' + ds.ok + '/' + ds.total + ' (' + pctS + '%)</td>' +
          '<td>' + da.ok + '/' + da.total + '</td>' +
        '</tr>';
      }).join('');

      var wrongCount = 0;
      var flaggedCount = 0;
      var unscoredCount = 0;
      for (var c = 0; c < act.itemIds.length; c++) {
        var qi = qById[act.itemIds[c]];
        if (!isAnswerMatch(qi, act.answers[c])) wrongCount++;
        if (act.flags && act.flags[c]) flaggedCount++;
        if (!act.scoredFlags[c]) unscoredCount++;
      }

      var reviewItemsHtml = '';
      for (var i = 0; i < act.itemIds.length; i++) {
        var item = qById[act.itemIds[i]];
        if (!item) continue;
        var chosen = act.answers[i];
        var ok = isAnswerMatch(item, chosen);
        var isScored = Boolean(act.scoredFlags[i]);
        var isFlagged = Boolean(act.flags && act.flags[i]);

        if (reviewFilter === 'wrong' && ok) continue;
        if (reviewFilter === 'flagged' && !isFlagged) continue;
        if (reviewFilter === 'unscored' && isScored) continue;

        var optOrder = (act.optionOrders && act.optionOrders[i]) || buildOptionOrder(item, false);
        var chosenArr = Array.isArray(chosen) ? chosen : (Number.isInteger(chosen) ? [chosen] : []);
        var keyArr = Array.isArray(item.answer) ? item.answer : [item.answer];
        var chosenLetters = chosenArr.length ? formatAnswerLetters(chosenArr, optOrder) : 'Belum dijawab';
        var keyLetters = formatAnswerLetters(keyArr, optOrder);

        var optBreakdown = optOrder.map(function (origIdx, pos) {
          var isKey = keyArr.indexOf(origIdx) !== -1;
          var isPicked = chosenArr.indexOf(origIdx) !== -1;
          var statusLbl = '';
          if (isKey && isPicked) statusLbl = ' <span class="ok-txt">Benar (kamu pilih)</span>';
          else if (isKey && !isPicked) statusLbl = ' <span class="missed-txt">Benar (terlewat)</span>';
          else if (!isKey && isPicked) statusLbl = ' <span class="err-txt">Salah (kamu pilih)</span>';
          var wrongExp = (!isKey && item.wrong && item.wrong[origIdx] && item.wrong[origIdx][lang])
            ? ' — ' + esc(item.wrong[origIdx][lang])
            : '';
          return '<li><b>' + LETTERS[pos] + '. ' + esc(item.options[origIdx][lang]) + '</b>' + statusLbl + wrongExp + '</li>';
        }).join('');

        reviewItemsHtml +=
          '<article class="sim-rev-item ' + (ok ? 'is-ok' : 'is-err') + '">' +
            '<div class="sim-rev-meta">' +
              '<span class="sim-rev-num">#' + (i + 1) + '</span>' +
              '<span class="q-badge">Bab ' + item.domain + ' · Topik ' + esc(item.task) + '</span>' +
              '<span class="q-badge">' + (isScored ? 'Dinilai' : 'Tidak dinilai (latihan)') + '</span>' +
              (isFlagged ? '<span class="q-badge">Ditandai</span>' : '') +
              '<span class="sim-rev-verdict ' + (ok ? 'ok-txt' : 'err-txt') + '">' + (ok ? 'Benar' : 'Salah') + '</span>' +
            '</div>' +
            '<h3 class="sim-rev-q">' + esc(item.q[lang]) + '</h3>' +
            '<p class="sim-rev-ans">Jawabanmu: <b>' + esc(chosenLetters) + '</b> · Kunci: <b>' + esc(keyLetters) + '</b></p>' +
            '<p class="sim-rev-why">' + esc(item.why[lang]) + '</p>' +
            '<ul class="sim-rev-opts">' + optBreakdown + '</ul>' +
            '<p class="sim-rev-tip"><b>Pola ingat:</b> ' + esc(item.tip[lang]) +
              (item.source ? ' <a class="study-trap-src" href="' + esc(item.source) + '" target="_blank" rel="noopener">Sumber</a>' : '') +
            '</p>' +
          '</article>';
      }

      if (!reviewItemsHtml) {
        reviewItemsHtml = '<p class="sim-rev-empty">Tidak ada soal pada filter ini.</p>';
      }

      var minsUsed = Math.floor((res.durationSec || 0) / 60);
      var secsUsed = (res.durationSec || 0) % 60;

      container.innerHTML =
        '<div class="study-content study-content-wide sim-results">' +
          '<header class="sim-head">' +
            '<p class="study-kicker">Hasil simulasi · ' + esc(data.code) + '</p>' +
            '<h1>Simulasi selesai' + (res.timedOut ? ' (waktu habis)' : '') + '</h1>' +
            '<p class="study-lead">Dikumpulkan pada ' + esc(formatDateTime(act.submittedAt)) + ' · Durasi ' + minsUsed + ' menit ' + secsUsed + ' detik.</p>' +
          '</header>' +
          '<div class="sim-score-card">' +
            '<div class="sim-score-grid">' +
              '<div class="sim-score-box">' +
                '<span class="sim-score-lbl">Skor mentah (50 soal dinilai)</span>' +
                '<strong class="sim-score-big" data-sim-raw-score>' + res.rawPct + '%</strong>' +
                '<span class="sim-score-sub">' + res.scoredCorrect + ' benar dari ' + res.scoredTotal + ' soal dinilai</span>' +
              '</div>' +
              '<div class="sim-score-box">' +
                '<span class="sim-score-lbl">Semua soal latihan (65 soal)</span>' +
                '<strong class="sim-score-big">' + res.allPct + '%</strong>' +
                '<span class="sim-score-sub">' + res.allCorrect + ' benar dari ' + res.allTotal + ' soal</span>' +
              '</div>' +
            '</div>' +
            '<p class="sim-note" data-sim-scale-note>' + esc(SIM_SCORED_NOTE) + '</p>' +
            '<div class="study-table-wrap">' +
              '<table class="sim-dom-table">' +
                '<thead><tr><th>Bab</th><th>Dinilai (50)</th><th>Total (65)</th></tr></thead>' +
                '<tbody>' + domRows + '</tbody>' +
              '</table>' +
            '</div>' +
            '<div class="sim-result-actions">' +
              '<button type="button" class="study-btn primary" data-sim-new>Mulai simulasi baru</button>' +
              '<a class="study-btn" href="#kemajuan">Lihat peta kemajuan</a>' +
              '<div class="q-lang-group sim-lang-group" role="group" aria-label="Bahasa pembahasan">' +
                '<button type="button" class="q-lang-btn' + (lang === 'en' ? ' is-active' : '') + '" data-sim-lang="en" aria-pressed="' + String(lang === 'en') + '">EN</button>' +
                '<button type="button" class="q-lang-btn' + (lang === 'id' ? ' is-active' : '') + '" data-sim-lang="id" aria-pressed="' + String(lang === 'id') + '">ID</button>' +
              '</div>' +
            '</div>' +
          '</div>' +
          '<section class="sim-review-section">' +
            '<div class="sim-review-head">' +
              '<h2>Pembahasan semua soal (' + act.itemIds.length + ')</h2>' +
              '<div class="sim-filter-tabs" role="group" aria-label="Filter pembahasan">' +
                '<button type="button" class="sim-filter-btn' + (reviewFilter === 'all' ? ' is-active' : '') + '" data-sim-filter="all">Semua (' + act.itemIds.length + ')</button>' +
                '<button type="button" class="sim-filter-btn' + (reviewFilter === 'wrong' ? ' is-active' : '') + '" data-sim-filter="wrong">Salah (' + wrongCount + ')</button>' +
                '<button type="button" class="sim-filter-btn' + (reviewFilter === 'flagged' ? ' is-active' : '') + '" data-sim-filter="flagged">Ditandai (' + flaggedCount + ')</button>' +
                '<button type="button" class="sim-filter-btn' + (reviewFilter === 'unscored' ? ' is-active' : '') + '" data-sim-filter="unscored">Tidak dinilai (' + unscoredCount + ')</button>' +
              '</div>' +
            '</div>' +
            '<div class="sim-rev-list">' + reviewItemsHtml + '</div>' +
          '</section>' +
        '</div>';
    }

    function render() {
      var act = getActive();
      if (!act) {
        stopTimer();
        renderIntro();
        return;
      }
      if (!act.submitted && Date.now() >= Number(act.deadline)) {
        submitAttempt(true);
        return;
      }
      if (act.submitted) {
        stopTimer();
        renderResult(act);
      } else {
        renderActive(act);
      }
    }

    container.addEventListener('click', function (e) {
      var startBtn = e.target.closest('[data-sim-start]');
      if (startBtn) {
        startNewAttempt();
        return;
      }

      var newBtn = e.target.closest('[data-sim-new]');
      if (newBtn) {
        persistActive(null);
        render();
        return;
      }

      var langBtn = e.target.closest('[data-sim-lang]');
      if (langBtn) {
        var nextLang = langBtn.getAttribute('data-sim-lang');
        var actL = getActive();
        if (actL && (nextLang === 'en' || nextLang === 'id')) {
          actL.lang = nextLang;
          persistActive(actL);
          render();
        }
        return;
      }

      var filterBtn = e.target.closest('[data-sim-filter]');
      if (filterBtn) {
        reviewFilter = filterBtn.getAttribute('data-sim-filter') || 'all';
        render();
        return;
      }

      var act = getActive();
      if (!act || act.submitted) return;

      var singleBtn = e.target.closest('[data-sim-single]');
      if (singleBtn) {
        var val = Number(singleBtn.getAttribute('data-sim-single'));
        act.answers[act.currentIndex] = val;
        persistActive(act);
        renderActive(act);
        return;
      }

      var flagBtn = e.target.closest('[data-sim-flag]');
      if (flagBtn) {
        act.flags[act.currentIndex] = !act.flags[act.currentIndex];
        persistActive(act);
        renderActive(act);
        return;
      }

      var prevBtn = e.target.closest('[data-sim-prev]');
      if (prevBtn && act.currentIndex > 0) {
        act.currentIndex--;
        multiWarnText = '';
        persistActive(act);
        renderActive(act);
        return;
      }

      var nextBtn = e.target.closest('[data-sim-next]');
      if (nextBtn && act.currentIndex < act.itemIds.length - 1) {
        act.currentIndex++;
        multiWarnText = '';
        persistActive(act);
        renderActive(act);
        return;
      }

      var jumpBtn = e.target.closest('[data-sim-jump]');
      if (jumpBtn) {
        var targetIdx = Number(jumpBtn.getAttribute('data-sim-jump'));
        if (Number.isInteger(targetIdx) && targetIdx >= 0 && targetIdx < act.itemIds.length) {
          act.currentIndex = targetIdx;
          multiWarnText = '';
          persistActive(act);
          renderActive(act);
        }
        return;
      }

      var openSub = e.target.closest('[data-sim-open-submit]');
      if (openSub) {
        confirmOpen = true;
        renderActive(act);
        return;
      }

      var cancelSub = e.target.closest('[data-sim-cancel-submit]');
      if (cancelSub) {
        confirmOpen = false;
        renderActive(act);
        return;
      }

      var confirmSub = e.target.closest('[data-sim-confirm-submit]');
      if (confirmSub) {
        submitAttempt(false);
        return;
      }
    });

    container.addEventListener('change', function (e) {
      var cb = e.target.closest('[data-sim-opt]');
      if (!cb) return;
      var act = getActive();
      if (!act || act.submitted) return;
      var item = qById[act.itemIds[act.currentIndex]];
      if (!isMultiQuestion(item)) return;
      var reqCount = getRequiredSelectCount(item);
      var origIdx = Number(cb.getAttribute('data-sim-opt'));
      var cur = Array.isArray(act.answers[act.currentIndex]) ? act.answers[act.currentIndex].slice() : [];

      if (cb.checked) {
        if (cur.length >= reqCount) {
          cb.checked = false;
          multiWarnText = 'Maksimal pilih ' + reqCount + ' jawaban. Hapus salah satu pilihan dulu kalau mau ganti.';
          var warnEl = container.querySelector('[data-sim-multi-warn]');
          if (warnEl) {
            warnEl.textContent = multiWarnText;
            warnEl.hidden = false;
          }
          return;
        }
        if (cur.indexOf(origIdx) === -1) cur.push(origIdx);
      } else {
        cur = cur.filter(function (x) { return x !== origIdx; });
      }
      multiWarnText = '';
      act.answers[act.currentIndex] = cur.length > 0 ? cur : null;
      persistActive(act);
      renderActive(act);
    });

    render();

    return {
      onShow: function () {
        isVisible = true;
        render();
        startTimerIfNeeded();
      },
      onHide: function () {
        isVisible = false;
        stopTimer();
      },
      refresh: render
    };
  }

  window.StudyFeatures = {
    SIM_SCORED_NOTE: SIM_SCORED_NOTE,
    initSimulasiView: initSimulasiView
  };
})();
