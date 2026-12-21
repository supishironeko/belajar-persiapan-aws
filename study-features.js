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

  /* Views re-render with innerHTML. Re-focus the matching control afterwards so
     keyboard and screen-reader users keep their place. */
  function setHtmlKeepFocus(container, html) {
    var active = document.activeElement;
    var selector = '';
    if (active && active !== container && container.contains(active)) {
      for (var i = 0; i < active.attributes.length; i++) {
        var at = active.attributes[i];
        if (/^data-(?:sim|bt)-/.test(at.name)) {
          selector += '[' + at.name + '="' + String(at.value).replace(/["\\]/g, '\\$&') + '"]';
        }
      }
    }
    container.innerHTML = html;
    if (!selector) return;
    var next = container.querySelector(selector);
    if (next && !next.disabled) next.focus({ preventScroll: true });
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

      var gridEl = container.querySelector('.sim-grid-wrap');
      var gridOpen = gridEl ? gridEl.open : true;
      var shownCard = container.querySelector('[data-sim-idx]');
      var movedQuestion = Boolean(shownCard) && shownCard.getAttribute('data-sim-idx') !== String(idx);

      setHtmlKeepFocus(container,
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
          '<details class="sim-grid-wrap"' + (gridOpen ? ' open' : '') + '>' +
            '<summary class="sim-grid-summary">Peta nomor soal (' + answeredCount + '/' + act.itemIds.length + ' terjawab' + (flaggedCount ? ', ' + flaggedCount + ' ditandai' : '') + ')</summary>' +
            '<div class="sim-grid-legend">' +
              '<span><i class="sim-dot is-answered"></i> Terjawab</span>' +
              '<span><i class="sim-dot is-flagged"></i> Ditandai</span>' +
              '<span><i class="sim-dot is-current"></i> Sedang dibuka</span>' +
            '</div>' +
            '<div class="sim-grid" role="navigation" aria-label="Peta nomor soal simulasi">' + navButtons + '</div>' +
          '</details>' +
        '</div>');

      if (movedQuestion) {
        var stemEl = container.querySelector('.q-stem');
        if (stemEl) stemEl.focus({ preventScroll: true });
        var cardEl = container.querySelector('.sim-card');
        if (cardEl && cardEl.getBoundingClientRect().top < 0) cardEl.scrollIntoView({ block: 'start' });
      }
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

  /* =========================================================
     KEMAJUAN / PETA KELEMAHAN & CHECKLIST (#kemajuan)
     ========================================================= */
  function initKemajuanView(opts) {
    var container = opts.container;
    var track = opts.track;
    var data = opts.data;
    var domains = Array.isArray(data && data.domains) ? data.domains : [];
    var studyKey = track.studyKey || (track.key + '_study_v1');
    var getProgressMap = typeof opts.getProgressMap === 'function' ? opts.getProgressMap : function () { return {}; };
    var onPracticeTask = typeof opts.onPracticeTask === 'function' ? opts.onPracticeTask : function () {};
    var onDataImportedOrReset = typeof opts.onDataImportedOrReset === 'function' ? opts.onDataImportedOrReset : function () {};
    var onOpenPrint = typeof opts.onOpenPrint === 'function' ? opts.onOpenPrint : null;

    if (!container) return null;

    var statusMessage = '';
    var statusIsError = false;

    function loadState() {
      return window.StudyStorage
        ? window.StudyStorage.load(studyKey, data.code)
        : { version: 1, examCode: data.code, attempts: {}, simulasi: { active: null, history: [] }, cards: {}, bedaTipis: {}, taskRetries: {} };
    }

    function setStatus(msg, isErr) {
      statusMessage = String(msg || '');
      statusIsError = Boolean(isErr);
      var el = container.querySelector('[data-kem-status]');
      if (el) {
        el.textContent = statusMessage;
        el.classList.toggle('is-error', statusIsError);
        el.hidden = !statusMessage;
      }
    }

    function render() {
      var st = loadState();
      var progMap = getProgressMap() || {};
      var allTaskRows = [];
      var totalRead = 0;
      var totalPracticed = 0;
      var totalReviewed = 0;

      domains.forEach(function (d) {
        (Array.isArray(d.tasks) ? d.tasks : []).forEach(function (t) {
          var stats = window.StudyStorage
            ? window.StudyStorage.getTaskStats(st, t.c)
            : { uniqueCount: 0, firstCorrect: 0, pct: null, hasEnoughData: false, reviewed: false };
          var read = Boolean(progMap[t.c]);
          if (read) totalRead++;
          if (stats.uniqueCount > 0) totalPracticed++;
          if (stats.reviewed) totalReviewed++;
          allTaskRows.push({
            bab: d.n,
            babTitle: d.idn,
            code: t.c,
            title: t.t,
            read: read,
            stats: stats
          });
        });
      });

      var totalTasks = allTaskRows.length;

      // 3 weakest tasks (tasks with >= 3 unique first attempts, sorted by lowest accuracy)
      var eligibleWeak = allTaskRows.filter(function (r) { return r.stats.hasEnoughData; })
        .sort(function (a, b) {
          if (a.stats.pct !== b.stats.pct) return a.stats.pct - b.stats.pct;
          if (a.stats.firstCorrect !== b.stats.firstCorrect) return a.stats.firstCorrect - b.stats.firstCorrect;
          return a.code.localeCompare(b.code);
        });
      var weakest3 = eligibleWeak.slice(0, 3);
      var weakSet = Object.create(null);
      weakest3.forEach(function (w) { weakSet[w.code] = true; });

      var weakHtml = '';
      if (weakest3.length > 0) {
        weakHtml =
          '<ol class="kem-weak-list">' +
          weakest3.map(function (w) {
            return '<li class="kem-weak-item" data-weak-task="' + esc(w.code) + '">' +
              '<div class="kem-weak-info">' +
                '<span class="q-badge">Bab ' + w.bab + ' · Topik ' + esc(w.code) + '</span>' +
                '<strong class="kem-weak-title">' + esc(w.title) + '</strong>' +
                '<span class="kem-weak-stat">Percobaan pertama: <b>' + w.stats.pct + '%</b> (' + w.stats.firstCorrect + '/' + w.stats.uniqueCount + ' soal unik)</span>' +
              '</div>' +
              '<button type="button" class="study-btn primary kem-practice-btn" data-practice-task="' + esc(w.code) + '">Latihan topik ini</button>' +
            '</li>';
          }).join('') +
          '</ol>';
      } else {
        weakHtml =
          '<p class="kem-weak-empty">Belum cukup data untuk menentukan 3 topik terlemah. Kerjakan minimal 3 soal unik pada sebuah topik lewat <a href="#latihan">Latihan soal</a> atau <a href="#simulasi">Simulasi ujian</a>.</p>';
      }

      var babTablesHtml = domains.map(function (d) {
        var rows = allTaskRows.filter(function (r) { return r.bab === d.n; });
        var trs = rows.map(function (r) {
          var isWeak = Boolean(weakSet[r.code]);
          var readTxt = r.read ? 'Sudah paham' : 'Belum';
          var pracTxt = r.stats.hasEnoughData
            ? (r.stats.pct + '% (' + r.stats.firstCorrect + '/' + r.stats.uniqueCount + ')')
            : ('Belum cukup data' + (r.stats.uniqueCount > 0 ? ' (' + r.stats.uniqueCount + '/3)' : ''));
          var revTxt = r.stats.reviewed ? 'Sudah' : 'Belum';
          return '<tr class="' + (isWeak ? 'is-weak-row' : '') + '" data-kem-task="' + esc(r.code) + '">' +
            '<td>' +
              '<a class="kem-task-link" href="#bab-' + r.bab + '/' + esc(r.code) + '"><b>' + esc(r.code) + '</b> ' + esc(r.title) + '</a>' +
              (isWeak ? ' <span class="kem-weak-pill">Perlu dilatih</span>' : '') +
            '</td>' +
            '<td data-l="Dibaca"><span class="kem-mark ' + (r.read ? 'is-ok' : '') + '">' + esc(readTxt) + '</span></td>' +
            '<td data-l="Dilatih"><span class="kem-mark ' + (r.stats.hasEnoughData ? (r.stats.pct >= 70 ? 'is-ok' : 'is-warn') : 'is-mute') + '">' + esc(pracTxt) + '</span></td>' +
            '<td data-l="Diulang"><span class="kem-mark ' + (r.stats.reviewed ? 'is-ok' : '') + '">' + esc(revTxt) + '</span></td>' +
            '<td data-l="Aksi"><button type="button" class="kem-mini-btn" data-practice-task="' + esc(r.code) + '">Latihan topik ini</button></td>' +
          '</tr>';
        }).join('');

        return '<section class="kem-bab-group">' +
          '<h3 class="kem-bab-title">Bab ' + d.n + ' · ' + esc(d.idn) + ' <span class="kem-bab-w">' + esc(d.weight || '') + '</span></h3>' +
          '<div class="study-table-wrap">' +
            '<table class="stack kem-table">' +
              '<thead><tr><th>Topik</th><th>Dibaca</th><th>Dilatih (percobaan 1)</th><th>Diulang</th><th></th></tr></thead>' +
              '<tbody>' + trs + '</tbody>' +
            '</table>' +
          '</div>' +
        '</section>';
      }).join('');

      var history = (st && st.simulasi && Array.isArray(st.simulasi.history)) ? st.simulasi.history : [];
      var histHtml = '';
      if (history.length > 0) {
        histHtml =
          '<ul class="kem-hist-list">' +
          history.map(function (h) {
            var domChips = domains.map(function (d) {
              var ds = h.domains && h.domains[d.n];
              if (!ds || !ds.total) return '';
              return '<span class="kem-dom-chip">Bab ' + d.n + ': ' + ds.ok + '/' + ds.total + '</span>';
            }).filter(Boolean).join(' ');
            return '<li class="kem-hist-item">' +
              '<div class="kem-hist-top">' +
                '<strong>' + h.rawPct + '% (' + h.scoredCorrect + '/' + h.scoredTotal + ' soal dinilai)</strong>' +
                '<span class="kem-hist-date">' + esc(formatDateTime(h.date)) + (h.timedOut ? ' · Waktu habis' : '') + '</span>' +
              '</div>' +
              (domChips ? '<div class="kem-hist-doms">' + domChips + '</div>' : '') +
            '</li>';
          }).join('') +
          '</ul>';
      } else {
        histHtml = '<p class="kem-empty-note">Belum ada riwayat simulasi. Coba <a href="#simulasi">Simulasi ujian 90 menit</a> saat sudah siap.</p>';
      }

      var printBtnHtml = onOpenPrint
        ? '<button type="button" class="study-btn" data-kem-print>Cetak ringkasan</button>'
        : '';

      container.innerHTML =
        '<div class="study-content study-content-wide">' +
          '<header class="kem-head">' +
            '<p class="study-kicker">Kemajuan &amp; Checklist · ' + esc(data.code) + '</p>' +
            '<h1>Peta kemajuan belajar</h1>' +
            '<p class="study-lead">Lacak topik yang sudah dibaca, akurasi percobaan pertama (terpisah dari ulangan), dan status pengulangan kartu atau retry.</p>' +
          '</header>' +
          '<div class="kem-summary-grid">' +
            '<div class="kem-stat-box"><span class="kem-stat-lbl">Dibaca</span><strong>' + totalRead + '/' + totalTasks + '</strong><span class="kem-stat-sub">topik ditandai paham</span></div>' +
            '<div class="kem-stat-box"><span class="kem-stat-lbl">Dilatih</span><strong>' + totalPracticed + '/' + totalTasks + '</strong><span class="kem-stat-sub">topik pernah dicoba</span></div>' +
            '<div class="kem-stat-box"><span class="kem-stat-lbl">Diulang</span><strong>' + totalReviewed + '/' + totalTasks + '</strong><span class="kem-stat-sub">lewat kartu atau retry</span></div>' +
          '</div>' +
          '<section class="kem-section">' +
            '<h2 class="study-section-label">3 topik terlemah (prioritas latihan)</h2>' +
            weakHtml +
          '</section>' +
          '<section class="kem-section">' +
            '<div class="kem-section-head">' +
              '<h2 class="study-section-label">Checklist per topik</h2>' +
              printBtnHtml +
            '</div>' +
            babTablesHtml +
          '</section>' +
          '<section class="kem-section">' +
            '<h2 class="study-section-label">Riwayat simulasi ujian</h2>' +
            histHtml +
          '</section>' +
          '<section class="kem-section kem-data-box">' +
            '<h2 class="study-section-label">Cadangkan atau reset progres ' + esc(data.code) + '</h2>' +
            '<p class="kem-data-note">Progres tersimpan di browser perangkat ini saja (gratis, tanpa server). Ekspor ke file JSON kalau mau pindah perangkat.</p>' +
            '<div class="kem-data-actions">' +
              '<button type="button" class="study-btn" data-kem-export>Ekspor progres</button>' +
              '<label class="study-btn kem-import-label">Impor<input type="file" accept="application/json,.json" data-kem-import class="sr-only"></label>' +
              '<button type="button" class="study-btn kem-reset-btn" data-kem-reset>Reset</button>' +
            '</div>' +
            '<p class="kem-status" data-kem-status role="status" aria-live="polite" hidden></p>' +
          '</section>' +
        '</div>';

      if (statusMessage) {
        setStatus(statusMessage, statusIsError);
      }
    }

    container.addEventListener('click', function (e) {
      var pracBtn = e.target.closest('[data-practice-task]');
      if (pracBtn) {
        var code = pracBtn.getAttribute('data-practice-task');
        if (code) onPracticeTask(code);
        return;
      }

      var printBtn = e.target.closest('[data-kem-print]');
      if (printBtn && onOpenPrint) {
        onOpenPrint();
        return;
      }

      var expBtn = e.target.closest('[data-kem-export]');
      if (expBtn && window.StudyStorage) {
        try {
          var bundle = window.StudyStorage.exportBundle(track, data.code);
          var jsonStr = JSON.stringify(bundle, null, 2);
          var blob = new Blob([jsonStr], { type: 'application/json' });
          var url = URL.createObjectURL(blob);
          var a = document.createElement('a');
          a.href = url;
          a.download = 'belajar-aws-' + track.key + '-progres-' + window.StudyStorage.todayKey() + '.json';
          document.body.appendChild(a);
          a.click();
          document.body.removeChild(a);
          window.setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
          setStatus('File progres ' + data.code + ' berhasil diunduh.', false);
        } catch (err) {
          setStatus('Gagal mengekspor progres di browser ini.', true);
        }
        return;
      }

      var resetBtn = e.target.closest('[data-kem-reset]');
      if (resetBtn && window.StudyStorage) {
        var ok = window.confirm('Reset semua progres belajar, riwayat simulasi, kartu ulang, dan skor ' + data.code + ' di perangkat ini? Tindakan ini tidak bisa dibatalkan.');
        if (!ok) return;
        window.StudyStorage.resetExam(track, data.code);
        onDataImportedOrReset();
        statusMessage = 'Semua progres ' + data.code + ' sudah direset.';
        statusIsError = false;
        render();
        return;
      }
    });

    container.addEventListener('change', function (e) {
      var input = e.target.closest('[data-kem-import]');
      if (!input || !input.files || !input.files[0]) return;
      var file = input.files[0];
      input.value = '';
      if (file.size > 2 * 1024 * 1024) {
        setStatus('Ukuran file terlalu besar (maksimal 2 MB).', true);
        return;
      }
      var reader = new FileReader();
      reader.onload = function () {
        var text = typeof reader.result === 'string' ? reader.result : '';
        var parsed;
        try {
          parsed = JSON.parse(text);
        } catch (err) {
          setStatus('File bukan JSON yang valid.', true);
          return;
        }
        if (!window.StudyStorage) return;
        var res = window.StudyStorage.importBundle(track, data.code, parsed);
        if (!res || !res.ok) {
          setStatus((res && res.error) ? res.error : 'Gagal mengimpor file progres.', true);
          return;
        }
        onDataImportedOrReset();
        statusMessage = 'Progres ' + data.code + ' berhasil diimpor.';
        statusIsError = false;
        render();
      };
      reader.onerror = function () {
        setStatus('Gagal membaca file yang dipilih.', true);
      };
      reader.readAsText(file);
    });

    render();

    return {
      refresh: render
    };
  }

  /* =========================================================
     KARTU ULANG / FLASHCARDS (#kartu)
     ========================================================= */
  function slugifyCardKey(str) {
    return String(str || '')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '')
      .slice(0, 48) || 'item';
  }

  function buildFlashcards(trackKey, data) {
    var domains = Array.isArray(data && data.domains) ? data.domains : [];
    var services = Array.isArray(data && data.services) ? data.services : [];
    var hashFn = (window.StudyStorage && window.StudyStorage.hashText)
      ? window.StudyStorage.hashText
      : function (s) { return String(s.length); };

    // Map normalized service name -> task codes where it appears
    var svcToTasks = Object.create(null);
    domains.forEach(function (d) {
      (Array.isArray(d.tasks) ? d.tasks : []).forEach(function (t) {
        (Array.isArray(t.s) ? t.s : []).forEach(function (svcName) {
          var norm = String(svcName || '').trim().toLowerCase();
          if (!norm) return;
          if (!svcToTasks[norm]) svcToTasks[norm] = [];
          if (svcToTasks[norm].indexOf(t.c) === -1) svcToTasks[norm].push(t.c);
        });
      });
    });

    var cards = [];
    var seenCardIds = Object.create(null);

    // 1. Cards from per-task traps
    domains.forEach(function (d) {
      (Array.isArray(d.tasks) ? d.tasks : []).forEach(function (t) {
        (Array.isArray(t.traps) ? t.traps : []).forEach(function (tr, idx) {
          if (!tr || !tr.en || !tr.id_text) return;
          var baseId = 'trap-' + trackKey + '-' + (tr.id || (t.c + '-' + idx));
          var cid = baseId;
          var suffix = 2;
          while (seenCardIds[cid]) {
            cid = baseId + '-' + (suffix++);
          }
          seenCardIds[cid] = true;
          cards.push({
            id: cid,
            kind: 'trap',
            kindLabel: 'Jebakan ujian',
            babs: [d.n],
            tasks: [t.c],
            front: String(tr.en),
            backMain: String(tr.id_text),
            backSub: '',
            url: tr.url ? String(tr.url) : '',
            contentVersion: hashFn('trap|' + tr.en + '|' + tr.id_text + '|' + (tr.url || ''))
          });
        });
      });
    });

    // 2. Cards from dictionary rows
    var curCat = '';
    services.forEach(function (row, idx) {
      if (!Array.isArray(row)) return;
      if (row.length === 1) {
        curCat = String(row[0] || '');
        return;
      }
      var name = String(row[0] || '').trim();
      var desc = String(row[1] || '').trim();
      var triggers = String(row[2] || '').trim();
      if (!name || !desc) return;
      var babMatches = String(row[3] || '').match(/\d+/g);
      var babs = babMatches
        ? babMatches.map(Number).filter(function (n, i, arr) { return n > 0 && arr.indexOf(n) === i; })
        : [];
      var normFull = name.toLowerCase();
      var normBase = name.replace(/\s*\([^)]*\)\s*/g, ' ').replace(/\s+/g, ' ').trim().toLowerCase();
      var matchedTasks = [];
      [normFull, normBase].forEach(function (k) {
        if (k && svcToTasks[k]) {
          svcToTasks[k].forEach(function (tc) {
            if (matchedTasks.indexOf(tc) === -1) matchedTasks.push(tc);
          });
        }
      });
      var meta = row.length > 4 && row[4] ? row[4] : null;
      var url = (meta && meta.status && meta.status.url) || (meta && meta.url) || '';
      var baseId = 'dict-' + trackKey + '-' + slugifyCardKey(name);
      var cid = baseId;
      var suffix = 2;
      while (seenCardIds[cid]) {
        cid = baseId + '-' + (suffix++);
      }
      seenCardIds[cid] = true;
      cards.push({
        id: cid,
        kind: 'dict',
        kindLabel: curCat ? ('Kamus · ' + curCat) : 'Kamus layanan',
        babs: babs,
        tasks: matchedTasks,
        front: name,
        backMain: desc,
        backSub: triggers ? ('Kata kunci soal: ' + triggers) : '',
        url: url ? String(url) : '',
        contentVersion: hashFn('dict|' + name + '|' + desc + '|' + triggers + '|' + url)
      });
    });

    return cards;
  }

  function initKartuView(opts) {
    var container = opts.container;
    var track = opts.track;
    var data = opts.data;
    var domains = Array.isArray(data && data.domains) ? data.domains : [];
    var studyKey = track.studyKey || (track.key + '_study_v1');
    var onDueCountChange = typeof opts.onDueCountChange === 'function' ? opts.onDueCountChange : function () {};
    var onReview = typeof opts.onReview === 'function' ? opts.onReview : function () {};

    if (!container) return null;

    var allCards = buildFlashcards(track.key, data);
    var filterBab = 'all';
    var onlyDue = true;
    var currentIdx = 0;
    var flipped = false;
    var lastNotice = '';
    var isVisible = false;
    var reviewedSessionCount = 0;

    function loadState() {
      return window.StudyStorage
        ? window.StudyStorage.load(studyKey, data.code)
        : { version: 1, examCode: data.code, attempts: {}, simulasi: { active: null, history: [] }, cards: {}, bedaTipis: {}, taskRetries: {} };
    }

    function countTotalDue(st) {
      if (!window.StudyStorage) return allCards.length;
      var due = 0;
      for (var i = 0; i < allCards.length; i++) {
        if (window.StudyStorage.isCardDue(st, allCards[i].id, allCards[i].contentVersion)) due++;
      }
      return due;
    }

    function getFilteredCards(st) {
      return allCards.filter(function (c) {
        if (filterBab !== 'all') {
          var b = Number(filterBab);
          if (c.babs.indexOf(b) === -1) return false;
        }
        if (onlyDue && window.StudyStorage) {
          return window.StudyStorage.isCardDue(st, c.id, c.contentVersion);
        }
        return true;
      });
    }

    function syncBadge(st) {
      onDueCountChange(countTotalDue(st || loadState()));
    }

    function render() {
      var st = loadState();
      var totalDue = countTotalDue(st);
      onDueCountChange(totalDue);

      var list = getFilteredCards(st);
      if (currentIdx >= list.length) currentIdx = 0;

      var babOpts = '<option value="all">Semua bab (' + allCards.length + ' kartu)</option>' +
        domains.map(function (d) {
          var cnt = allCards.filter(function (c) { return c.babs.indexOf(d.n) !== -1; }).length;
          return '<option value="' + d.n + '"' + (String(filterBab) === String(d.n) ? ' selected' : '') + '>Bab ' + d.n + ' · ' + esc(d.idn) + ' (' + cnt + ')</option>';
        }).join('');

      var stageHtml = '';
      if (list.length === 0) {
        stageHtml =
          '<div class="kartu-empty">' +
            '<p><b>' + (onlyDue ? 'Semua kartu untuk filter ini sudah selesai hari ini.' : 'Tidak ada kartu pada filter ini.') + '</b></p>' +
            '<p class="kartu-empty-sub">' + (onlyDue
              ? 'Kartu yang sudah diingat akan muncul lagi sesuai jadwal 1, 3, 7, dan 14 hari. Hapus centang "Hanya yang jatuh tempo" kalau mau mengulang semua kartu sekarang.'
              : 'Coba pilih "Semua bab" untuk melihat seluruh kartu.') + '</p>' +
            (onlyDue ? '<button type="button" class="study-btn" data-kartu-show-all>Tampilkan semua kartu</button>' : '') +
          '</div>';
      } else {
        var card = list[currentIdx];
        var cState = window.StudyStorage
          ? window.StudyStorage.getCardState(st, card.id, card.contentVersion)
          : { box: 0, due: '', isNew: true };
        var intervals = (window.StudyStorage && window.StudyStorage.INTERVALS) || [1, 3, 7, 14];
        var nextDays = intervals[Math.min(cState.box || 0, intervals.length - 1)];
        var babLabel = card.babs.length ? ('Bab ' + card.babs.join(', ')) : 'Umum';
        var taskLabel = card.tasks.length ? (' · Topik ' + card.tasks.join(', ')) : '';

        stageHtml =
          '<div class="kartu-meta-bar">' +
            '<span class="kartu-pos">Kartu ' + (currentIdx + 1) + ' / ' + list.length + (onlyDue ? ' jatuh tempo' : '') + '</span>' +
            '<span class="kartu-due-info">Jatuh tempo: <b>' + esc(cState.due || '-') + '</b> · Tahap ' + (cState.box || 0) + '/4</span>' +
          '</div>' +
          '<div class="kartu-card' + (flipped ? ' is-flipped' : '') + '" data-kartu-id="' + esc(card.id) + '" data-kartu-due="' + esc(cState.due || '') + '" data-kartu-box="' + (cState.box || 0) + '">' +
            '<div class="kartu-card-top">' +
              '<span class="q-badge">' + esc(card.kindLabel) + '</span>' +
              '<span class="kartu-card-loc">' + esc(babLabel + taskLabel) + '</span>' +
            '</div>' +
            '<button type="button" class="kartu-face" data-kartu-flip aria-expanded="' + String(flipped) + '">' +
              '<span class="kartu-face-lbl">' + (flipped ? 'Petunjuk (EN / layanan)' : 'Ketuk kartu atau tekan Spasi untuk balik') + '</span>' +
              '<span class="kartu-front-text">' + esc(card.front) + '</span>' +
            '</button>' +
            (flipped
              ? '<div class="kartu-back" aria-live="polite">' +
                  '<p class="kartu-back-main">' + esc(card.backMain) + '</p>' +
                  (card.backSub ? '<p class="kartu-back-sub">' + esc(card.backSub) + '</p>' : '') +
                  (card.url ? '<p class="kartu-back-src"><a class="study-trap-src" href="' + esc(card.url) + '" target="_blank" rel="noopener">Sumber AWS</a></p>' : '') +
                '</div>'
              : '') +
          '</div>' +
          '<div class="kartu-actions">' +
            (!flipped
              ? '<button type="button" class="study-btn primary" data-kartu-flip>Balik kartu (Spasi)</button>'
              : '<button type="button" class="study-btn kartu-lupa-btn" data-kartu-rate="lupa">Lupa (ulang hari ini)</button>' +
                '<button type="button" class="study-btn primary kartu-ingat-btn" data-kartu-rate="ingat">Ingat (+' + nextDays + ' hari)</button>') +
            (list.length > 1
              ? '<button type="button" class="study-btn" data-kartu-skip>Lewati →</button>'
              : '') +
          '</div>';
      }

      container.innerHTML =
        '<div class="study-content study-content-wide">' +
          '<header class="kartu-head">' +
            '<p class="study-kicker">Kartu ulang · ' + esc(data.code) + '</p>' +
            '<h1>Kartu ulang harian</h1>' +
            '<p class="study-lead">Dibangun otomatis dari jebakan ujian dan kamus layanan (' + allCards.length + ' kartu · ' + totalDue + ' jatuh tempo hari ini). Ketuk kartu atau tekan Spasi untuk membalik, lalu pilih Lupa atau Ingat.</p>' +
          '</header>' +
          '<div class="kartu-controls">' +
            '<div class="q-field">' +
              '<label for="' + esc(track.key) + '-kartu-bab">Filter bab</label>' +
              '<select class="q-select" id="' + esc(track.key) + '-kartu-bab" data-kartu-bab>' + babOpts + '</select>' +
            '</div>' +
            '<label class="kartu-due-toggle">' +
              '<input type="checkbox" data-kartu-only-due' + (onlyDue ? ' checked' : '') + '>' +
              '<span>Hanya yang jatuh tempo (' + totalDue + ')</span>' +
            '</label>' +
          '</div>' +
          '<p class="kartu-notice" data-kartu-notice role="status" aria-live="polite"' + (lastNotice ? '' : ' hidden') + '>' + esc(lastNotice) + '</p>' +
          stageHtml +
          (reviewedSessionCount > 0
            ? '<p class="kartu-session-note">Sesi ini: ' + reviewedSessionCount + ' kartu sudah diulang.</p>'
            : '') +
        '</div>';
    }

    function flipCard() {
      var list = getFilteredCards(loadState());
      if (!list.length) return;
      flipped = !flipped;
      render();
    }

    function rateCard(remembered) {
      var st = loadState();
      var list = getFilteredCards(st);
      if (!list.length) return;
      var card = list[currentIdx];
      if (!card || !window.StudyStorage) return;

      var res = window.StudyStorage.reviewCard(
        studyKey,
        data.code,
        card.id,
        card.contentVersion,
        card.tasks,
        remembered
      );
      reviewedSessionCount++;
      flipped = false;
      if (remembered) {
        lastNotice = 'Ingat: "' + card.front.slice(0, 48) + (card.front.length > 48 ? '…' : '') + '" dijadwalkan lagi ' + res.card.due + ' (+' + res.interval + ' hari).';
        if (!onlyDue) currentIdx = (currentIdx + 1) % list.length;
      } else {
        lastNotice = 'Lupa: kartu ini tetap jatuh tempo hari ini (' + res.card.due + ') dan muncul lagi di akhir antrean.';
        if (list.length > 1) currentIdx = (currentIdx + 1) % list.length;
      }
      onReview();
      render();
    }

    container.addEventListener('click', function (e) {
      var flipBtn = e.target.closest('[data-kartu-flip]');
      if (flipBtn) {
        flipCard();
        return;
      }
      var rateBtn = e.target.closest('[data-kartu-rate]');
      if (rateBtn) {
        rateCard(rateBtn.getAttribute('data-kartu-rate') === 'ingat');
        return;
      }
      var skipBtn = e.target.closest('[data-kartu-skip]');
      if (skipBtn) {
        var list = getFilteredCards(loadState());
        if (list.length > 1) {
          currentIdx = (currentIdx + 1) % list.length;
          flipped = false;
          render();
        }
        return;
      }
      var showAllBtn = e.target.closest('[data-kartu-show-all]');
      if (showAllBtn) {
        onlyDue = false;
        currentIdx = 0;
        flipped = false;
        render();
        return;
      }
    });

    container.addEventListener('change', function (e) {
      var babSel = e.target.closest('[data-kartu-bab]');
      if (babSel) {
        filterBab = babSel.value || 'all';
        currentIdx = 0;
        flipped = false;
        render();
        return;
      }
      var dueCb = e.target.closest('[data-kartu-only-due]');
      if (dueCb) {
        onlyDue = Boolean(dueCb.checked);
        currentIdx = 0;
        flipped = false;
        render();
        return;
      }
    });

    document.addEventListener('keydown', function (e) {
      if (!isVisible) return;
      if (e.code !== 'Space' && e.key !== ' ') return;
      var activeEl = document.activeElement;
      if (activeEl && (activeEl.tagName === 'INPUT' || activeEl.tagName === 'SELECT' || activeEl.tagName === 'TEXTAREA' || activeEl.tagName === 'A' || (activeEl.tagName === 'BUTTON' && !activeEl.hasAttribute('data-kartu-flip')))) {
        return;
      }
      var list = getFilteredCards(loadState());
      if (!list.length) return;
      e.preventDefault();
      flipCard();
    });

    syncBadge();
    render();

    return {
      totalCards: allCards.length,
      onShow: function () {
        isVisible = true;
        render();
      },
      onHide: function () {
        isVisible = false;
      },
      refresh: render,
      syncBadge: syncBadge
    };
  }

  /* =========================================================
     BEDA TIPIS (#beda-tipis)
     ========================================================= */
  var BT_OPTION_ORDERS = [[2, 0, 1], [1, 2, 0], [0, 2, 1], [2, 1, 0], [1, 0, 2]];

  function initBedaTipisView(opts) {
    var container = opts.container;
    var track = opts.track;
    var data = opts.data;
    var pairs = Array.isArray(opts.pairs) ? opts.pairs : [];
    var studyKey = track.studyKey || (track.key + '_study_v1');

    if (!container) return null;

    var filterBab = 'all';

    function loadState() {
      return window.StudyStorage
        ? window.StudyStorage.load(studyKey, data.code)
        : { version: 1, examCode: data.code, attempts: {}, simulasi: { active: null, history: [] }, cards: {}, bedaTipis: {}, taskRetries: {} };
    }

    function saveState(st) {
      if (window.StudyStorage) window.StudyStorage.save(studyKey, st);
    }

    function renderStem(pair, whichCase, revealed) {
      var phraseHtml = revealed
        ? '<mark class="bt-deciding-phrase" data-bt-phrase="' + whichCase + '">' + esc(pair[whichCase].phrase) + '</mark>'
        : esc(pair[whichCase].phrase);
      return esc(pair.prefix) + phraseHtml + esc(pair.suffix);
    }

    function render() {
      var st = loadState();
      var btMap = (st && st.bedaTipis) || {};
      var doneCount = 0;
      pairs.forEach(function (p) {
        if (btMap[p.id] && btMap[p.id].revealed) doneCount++;
      });

      var babs = [];
      pairs.forEach(function (p) {
        if (babs.indexOf(p.bab) === -1) babs.push(p.bab);
      });
      babs.sort(function (a, b) { return a - b; });

      var filtered = filterBab === 'all'
        ? pairs
        : pairs.filter(function (p) { return String(p.bab) === String(filterBab); });

      var babButtons = '<button type="button" class="sim-filter-btn' + (filterBab === 'all' ? ' is-active' : '') + '" data-bt-bab="all">Semua (' + pairs.length + ')</button>' +
        babs.map(function (b) {
          var cnt = pairs.filter(function (p) { return p.bab === b; }).length;
          return '<button type="button" class="sim-filter-btn' + (String(filterBab) === String(b) ? ' is-active' : '') + '" data-bt-bab="' + b + '">Bab ' + b + ' (' + cnt + ')</button>';
        }).join('');

      var cardsHtml = filtered.map(function (pair, idx) {
        var saved = btMap[pair.id] || { a: null, b: null, revealed: false };
        var revealed = Boolean(saved.revealed);
        var aCorrect = saved.a === pair.caseA.answer;
        var bCorrect = saved.b === pair.caseB.answer;
        // Vary option and case order per pair (stable across renders) so position never gives the answer away
        var seed = parseInt(String(pair.id).replace(/\D/g, ''), 10) || 0;
        var optOrder = BT_OPTION_ORDERS[seed % BT_OPTION_ORDERS.length];
        var swapCases = seed % 4 < 2;

        function renderCaseBox(label, caseKey, chosenVal, isCorrect) {
          var optsHtml = optOrder.map(function (oi) {
            var optText = pair.options[oi];
            var isPicked = chosenVal === oi;
            var isKey = pair[caseKey].answer === oi;
            var cls = 'bt-opt-btn';
            if (revealed) {
              if (isKey) cls += ' is-correct';
              else if (isPicked) cls += ' is-wrong';
            } else if (isPicked) {
              cls += ' is-selected';
            }
            return '<button type="button" class="' + cls + '" data-bt-pick="' + esc(pair.id) + '" data-bt-case="' + caseKey + '" data-bt-opt="' + oi + '" aria-pressed="' + String(isPicked) + '"' + (revealed ? ' disabled' : '') + '>' +
              esc(optText) +
            '</button>';
          }).join('');

          return '<div class="bt-case">' +
            '<p class="bt-case-lbl">' + esc(label) + (revealed ? (' · <span class="' + (isCorrect ? 'ok-txt' : 'err-txt') + '">' + (isCorrect ? 'Benar' : 'Kurang tepat') + '</span>') : '') + '</p>' +
            '<p class="bt-case-stem">' + renderStem(pair, caseKey, revealed) + '</p>' +
            '<div class="bt-opts" role="group" aria-label="Pilihan ' + esc(label) + '">' + optsHtml + '</div>' +
            (revealed
              ? '<p class="bt-case-why"><b>Kunci: ' + esc(pair.options[pair[caseKey].answer]) + '.</b> ' + esc(pair[caseKey].why) + '</p>'
              : '') +
          '</div>';
        }

        return '<article class="bt-card' + (revealed ? ' is-revealed' : '') + '" data-bt-pair="' + esc(pair.id) + '">' +
          '<header class="bt-card-head">' +
            '<div>' +
              '<span class="q-badge">Bab ' + pair.bab + ' · Topik ' + esc(pair.task) + '</span>' +
              '<h2 class="bt-card-title">' + (idx + 1) + '. ' + esc(pair.title) + '</h2>' +
            '</div>' +
            (revealed ? '<button type="button" class="kem-mini-btn" data-bt-reset="' + esc(pair.id) + '">Coba lagi</button>' : '') +
          '</header>' +
          '<div class="bt-grid">' +
            (swapCases
              ? renderCaseBox('Kasus A', 'caseB', saved.b, bCorrect) + renderCaseBox('Kasus B', 'caseA', saved.a, aCorrect)
              : renderCaseBox('Kasus A', 'caseA', saved.a, aCorrect) + renderCaseBox('Kasus B', 'caseB', saved.b, bCorrect)) +
          '</div>' +
          (revealed
            ? '<div class="bt-reveal-foot" aria-live="polite">' +
                '<p class="bt-reveal-note"><b>Frasa pembeda disorot di atas:</b> "' + esc(pair.caseA.phrase) + '" vs "' + esc(pair.caseB.phrase) + '". ' +
                  (pair.source ? '<a class="study-trap-src" href="' + esc(pair.source) + '" target="_blank" rel="noopener">Sumber AWS</a>' : '') +
                '</p>' +
              '</div>'
            : '<p class="bt-hint">Jawab Kasus A dan Kasus B untuk membuka frasa pembeda dan penjelasannya.</p>') +
        '</article>';
      }).join('');

      setHtmlKeepFocus(container,
        '<div class="study-content study-content-wide">' +
          '<header class="bt-head">' +
            '<p class="study-kicker">Beda tipis · ' + esc(data.code) + '</p>' +
            '<h1>Latihan beda tipis</h1>' +
            '<p class="study-lead">Dua skenario nyaris sama di mana SATU frasa mengubah jawabannya (' + doneCount + '/' + pairs.length + ' pasangan selesai). Jawab kedua kasus dulu untuk melihat frasa penentunya.</p>' +
          '</header>' +
          '<div class="sim-filter-tabs bt-filters" role="group" aria-label="Filter bab beda tipis">' + babButtons + '</div>' +
          '<div class="bt-list">' + cardsHtml + '</div>' +
        '</div>');
    }

    container.addEventListener('click', function (e) {
      var babBtn = e.target.closest('[data-bt-bab]');
      if (babBtn) {
        filterBab = babBtn.getAttribute('data-bt-bab') || 'all';
        render();
        return;
      }

      var resetBtn = e.target.closest('[data-bt-reset]');
      if (resetBtn) {
        var rid = resetBtn.getAttribute('data-bt-reset');
        var stR = loadState();
        if (stR.bedaTipis && stR.bedaTipis[rid]) {
          delete stR.bedaTipis[rid];
          saveState(stR);
          render();
        }
        return;
      }

      var pickBtn = e.target.closest('[data-bt-pick]');
      if (pickBtn) {
        var pid = pickBtn.getAttribute('data-bt-pick');
        var which = pickBtn.getAttribute('data-bt-case');
        var optIdx = Number(pickBtn.getAttribute('data-bt-opt'));
        if (!pid || (which !== 'caseA' && which !== 'caseB')) return;
        var stP = loadState();
        if (!stP.bedaTipis) stP.bedaTipis = {};
        var entry = stP.bedaTipis[pid] || { a: null, b: null, revealed: false, at: 0 };
        if (entry.revealed) return;
        if (which === 'caseA') entry.a = optIdx;
        else entry.b = optIdx;
        if (Number.isInteger(entry.a) && Number.isInteger(entry.b)) {
          entry.revealed = true;
          entry.at = Date.now();
        }
        stP.bedaTipis[pid] = entry;
        saveState(stP);
        render();
      }
    });

    render();

    return {
      totalPairs: pairs.length,
      refresh: render
    };
  }

  /* =========================================================
     CETAK RINGKASAN / PRINT VIEW (#cetak)
     ========================================================= */
  var PRINT_MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];

  function formatIsoDateId(iso) {
    var m = String(iso || '').match(/^(\d{4})-(\d{2})-(\d{2})$/);
    if (!m) return String(iso || '');
    return parseInt(m[3], 10) + ' ' + (PRINT_MONTHS[parseInt(m[2], 10) - 1] || m[2]) + ' ' + m[1];
  }

  function extractLifecycleEntries(services) {
    var list = [];
    if (!Array.isArray(services)) return list;
    services.forEach(function (r) {
      if (!Array.isArray(r) || r.length < 5 || !r[4] || !r[4].status) return;
      var st = r[4].status;
      var typeLabel = '';
      if (st.type === 'maintenance') typeLabel = 'Tidak menerima pelanggan baru';
      else if (st.type === 'sunset') typeLabel = st.date ? ('Akan berakhir ' + formatIsoDateId(st.date)) : 'Akan berakhir';
      else if (st.type === 'shutdown') typeLabel = st.date ? ('Sudah dihentikan ' + formatIsoDateId(st.date)) : 'Sudah dihentikan';
      else if (st.type === 'renamed') typeLabel = st.date ? ('Nama baru sejak ' + formatIsoDateId(st.date)) : 'Nama baru';
      else return;
      list.push({
        name: String(r[0] || ''),
        babs: String(r[3] || ''),
        type: st.type,
        label: typeLabel,
        date: st.date ? formatIsoDateId(st.date) : '',
        note: (st.note && (st.note.id || st.note.en)) ? String(st.note.id || st.note.en) : '',
        url: st.url ? String(st.url) : '',
        aliases: Array.isArray(r[4].aliases) ? r[4].aliases : []
      });
    });
    return list;
  }

  function initCetakView(opts) {
    var container = opts.container;
    var track = opts.track;
    var data = opts.data;
    var domains = Array.isArray(data && data.domains) ? data.domains : [];
    var services = Array.isArray(data && data.services) ? data.services : [];
    var studyKey = track.studyKey || (track.key + '_study_v1');
    var getProgressMap = typeof opts.getProgressMap === 'function' ? opts.getProgressMap : function () { return {}; };

    if (!container) return null;

    var lifecycleAll = extractLifecycleEntries(services);
    var lifecycleByName = Object.create(null);
    lifecycleAll.forEach(function (entry) {
      var keys = [entry.name, entry.name.replace(/\s*\([^)]*\)\s*/g, ' ').replace(/\s+/g, ' ').trim()].concat(entry.aliases);
      keys.forEach(function (k) {
        var norm = String(k || '').trim().toLowerCase();
        if (norm && !lifecycleByName[norm]) lifecycleByName[norm] = entry;
      });
    });

    function loadState() {
      return window.StudyStorage
        ? window.StudyStorage.load(studyKey, data.code)
        : { version: 1, examCode: data.code, attempts: {}, simulasi: { active: null, history: [] }, cards: {}, bedaTipis: {}, taskRetries: {} };
    }

    function render() {
      var st = loadState();
      var progMap = getProgressMap() || {};
      var totalTasks = 0;
      var readCount = 0;
      var practicedCount = 0;
      var reviewedCount = 0;

      var babsHtml = domains.map(function (d) {
        var tasksHtml = (Array.isArray(d.tasks) ? d.tasks : []).map(function (t) {
          totalTasks++;
          var read = Boolean(progMap[t.c]);
          var stats = window.StudyStorage
            ? window.StudyStorage.getTaskStats(st, t.c)
            : { uniqueCount: 0, firstCorrect: 0, pct: null, hasEnoughData: false, reviewed: false };
          if (read) readCount++;
          if (stats.uniqueCount > 0) practicedCount++;
          if (stats.reviewed) reviewedCount++;

          var pracLabel = stats.hasEnoughData
            ? ('Dilatih: ' + stats.pct + '% (' + stats.firstCorrect + '/' + stats.uniqueCount + ')')
            : ('Dilatih: Belum cukup data' + (stats.uniqueCount > 0 ? ' (' + stats.uniqueCount + '/3)' : ''));

          var bulletsHtml = Array.isArray(t.p) && t.p.length
            ? '<ul class="print-bullets">' + t.p.map(function (b) { return '<li>' + b + '</li>'; }).join('') + '</ul>'
            : '';

          var kwHtml = Array.isArray(t.k) && t.k.length
            ? '<div class="print-block"><h4>Kata kunci soal</h4><ul class="print-kw-list">' +
                t.k.map(function (pair) {
                  var phrase = Array.isArray(pair) ? pair[0] : String(pair);
                  var meaning = Array.isArray(pair) ? String(pair[1] || '').replace(/^→\s*/, '') : '';
                  return '<li><b>' + phrase + '</b> — ' + meaning + '</li>';
                }).join('') +
              '</ul></div>'
            : '';

          var trapsHtml = Array.isArray(t.traps) && t.traps.length
            ? '<div class="print-block"><h4>Jebakan ujian</h4><ul class="print-traps">' +
                t.traps.map(function (tr) {
                  var link = tr.url ? ' <a href="' + esc(tr.url) + '" target="_blank" rel="noopener">Sumber</a>' : '';
                  return '<li><b>' + esc(tr.id_text || '') + '</b> — ' + esc(tr.en || '') + link + '</li>';
                }).join('') +
              '</ul></div>'
            : '';

          var taskLifecycle = [];
          var seenLc = Object.create(null);
          (Array.isArray(t.s) ? t.s : []).forEach(function (svcName) {
            var lc = lifecycleByName[String(svcName || '').trim().toLowerCase()];
            if (lc && !seenLc[lc.name]) {
              seenLc[lc.name] = true;
              taskLifecycle.push(lc);
            }
          });
          var lcHtml = taskLifecycle.length
            ? '<div class="print-block"><h4>Catatan siklus hidup layanan</h4><ul class="print-lc-list">' +
                taskLifecycle.map(function (lc) {
                  var link = lc.url ? ' <a href="' + esc(lc.url) + '" target="_blank" rel="noopener">Sumber</a>' : '';
                  return '<li><b>' + esc(lc.name) + '</b> [' + esc(lc.label) + ']: ' + esc(lc.note) + link + '</li>';
                }).join('') +
              '</ul></div>'
            : '';

          return '<article class="print-task">' +
            '<header class="print-task-head">' +
              '<h3><span>' + esc(t.c) + '</span> ' + esc(t.t) + '</h3>' +
              '<div class="print-marks">' +
                '<span>' + (read ? '[x]' : '[ ]') + ' Dibaca</span>' +
                '<span>' + esc(pracLabel) + '</span>' +
                '<span>' + (stats.reviewed ? '[x]' : '[ ]') + ' Diulang</span>' +
              '</div>' +
            '</header>' +
            bulletsHtml +
            trapsHtml +
            kwHtml +
            lcHtml +
          '</article>';
        }).join('');

        return '<section class="print-bab">' +
          '<h2 class="print-bab-head">Bab ' + d.n + ' · ' + esc(d.idn) + ' <span>(' + esc(d.weight || '') + ')</span></h2>' +
          tasksHtml +
        '</section>';
      }).join('');

      var lcSummaryHtml = lifecycleAll.length
        ? '<section class="print-bab print-lc-summary">' +
            '<h2 class="print-bab-head">Ringkasan status siklus hidup layanan (' + esc(data.code) + ')</h2>' +
            '<table class="print-lc-table">' +
              '<thead><tr><th>Layanan</th><th>Status &amp; Tanggal</th><th>Catatan</th></tr></thead>' +
              '<tbody>' +
              lifecycleAll.map(function (lc) {
                var link = lc.url ? ' <a href="' + esc(lc.url) + '" target="_blank" rel="noopener">Sumber</a>' : '';
                return '<tr class="print-lifecycle-row">' +
                  '<td><b>' + esc(lc.name) + '</b></td>' +
                  '<td>' + esc(lc.label) + '</td>' +
                  '<td>' + esc(lc.note) + link + '</td>' +
                '</tr>';
              }).join('') +
              '</tbody>' +
            '</table>' +
          '</section>'
        : '';

      container.innerHTML =
        '<div class="study-content study-content-wide print-sheet">' +
          '<div class="print-toolbar">' +
            '<a class="study-btn" href="#kemajuan">← Kembali ke Kemajuan</a>' +
            '<button type="button" class="study-btn primary" data-print-now>Cetak / Simpan PDF</button>' +
          '</div>' +
          '<header class="print-header">' +
            '<p class="print-kicker">Belajar Persiapan AWS · Ringkasan cetak ' + esc(data.code) + '</p>' +
            '<h1>' + esc(data.name || track.name) + ' (' + esc(data.code) + ')</h1>' +
            '<p class="print-meta">Dicetak: ' + esc(formatDateTime(Date.now())) + ' · Dibaca ' + readCount + '/' + totalTasks + ' · Dilatih ' + practicedCount + '/' + totalTasks + ' · Diulang ' + reviewedCount + '/' + totalTasks + '</p>' +
          '</header>' +
          babsHtml +
          lcSummaryHtml +
        '</div>';
    }

    container.addEventListener('click', function (e) {
      var btn = e.target.closest('[data-print-now]');
      if (btn && typeof window.print === 'function') {
        window.print();
      }
    });

    render();

    return {
      refresh: render
    };
  }

  window.StudyFeatures = {
    SIM_SCORED_NOTE: SIM_SCORED_NOTE,
    buildFlashcards: buildFlashcards,
    initSimulasiView: initSimulasiView,
    initKemajuanView: initKemajuanView,
    initKartuView: initKartuView,
    initBedaTipisView: initBedaTipisView,
    initCetakView: initCetakView
  };
})();
