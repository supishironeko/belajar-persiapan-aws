/* Interactive features: Theme Switch, Bilingual Quiz Generator, and Mind Map Overlay */
(function () {
  'use strict';

  function esc(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function storageGet(key) {
    try {
      return window.localStorage.getItem(key);
    } catch (e) {
      return null;
    }
  }

  function storageSet(key, value) {
    try {
      window.localStorage.setItem(key, value);
    } catch (e) {
      /* ignore storage errors */
    }
  }

  function storageRemove(key) {
    try {
      window.localStorage.removeItem(key);
    } catch (e) {
      /* ignore storage errors */
    }
  }

  /* =========================================================
     1. THEME SWITCH (Sistem -> Terang -> Gelap)
     ========================================================= */
  const THEME_KEY = 'aif_c01_theme';
  const THEME_ORDER = ['system', 'light', 'dark'];
  const THEME_LABELS = {
    system: 'Tema: Sistem',
    light: 'Tema: Terang',
    dark: 'Tema: Gelap'
  };
  const THEME_NEXT_ARIA = {
    system: 'Mode tema saat ini Sistem. Klik untuk ganti ke Terang.',
    light: 'Mode tema saat ini Terang. Klik untuk ganti ke Gelap.',
    dark: 'Mode tema saat ini Gelap. Klik untuk ganti ke Sistem.'
  };

  function getSavedTheme() {
    const t = storageGet(THEME_KEY);
    return t === 'light' || t === 'dark' ? t : 'system';
  }

  function applyTheme(mode, persist) {
    if (mode === 'light' || mode === 'dark') {
      document.documentElement.dataset.theme = mode;
      if (persist) storageSet(THEME_KEY, mode);
    } else {
      delete document.documentElement.dataset.theme;
      if (persist) storageRemove(THEME_KEY);
    }
    const btn = document.getElementById('theme-toggle');
    if (btn) {
      btn.textContent = THEME_LABELS[mode];
      btn.setAttribute('aria-label', THEME_NEXT_ARIA[mode]);
      btn.dataset.mode = mode;
    }
  }

  (function initTheme() {
    let current = getSavedTheme();
    applyTheme(current, false);
    const btn = document.getElementById('theme-toggle');
    if (!btn) return;
    btn.addEventListener('click', function () {
      const idx = THEME_ORDER.indexOf(current);
      current = THEME_ORDER[(idx + 1) % THEME_ORDER.length];
      applyTheme(current, true);
    });
  })();

  /* =========================================================
     2. PRACTICE QUESTION GENERATOR (#latihan)
     ========================================================= */
  const SCORES_KEY = 'aif_c01_scores';
  const LETTERS = ['A', 'B', 'C', 'D'];
  const DOMAIN_SHORT = {
    all: 'Semua',
    1: 'D1',
    2: 'D2',
    3: 'D3',
    4: 'D4',
    5: 'D5'
  };

  function loadScores() {
    const raw = storageGet(SCORES_KEY);
    if (!raw) return {};
    try {
      const parsed = JSON.parse(raw);
      return parsed && typeof parsed === 'object' && !Array.isArray(parsed) ? parsed : {};
    } catch (e) {
      return {};
    }
  }

  function saveScore(domainKey, correct, total) {
    if (!total) return;
    const scores = loadScores();
    scores[domainKey] = {
      correct: correct,
      total: total,
      pct: Math.round((correct / total) * 100)
    };
    storageSet(SCORES_KEY, JSON.stringify(scores));
  }

  function shuffle(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = copy[i];
      copy[i] = copy[j];
      copy[j] = tmp;
    }
    return copy;
  }

  (function initQuiz() {
    const bank = Array.isArray(window.QUESTIONS) ? window.QUESTIONS : [];
    const domainSel = document.getElementById('quiz-domain');
    const countSel = document.getElementById('quiz-count');
    const genBtn = document.getElementById('quiz-generate');
    const langEnBtn = document.getElementById('quiz-lang-en');
    const langIdBtn = document.getElementById('quiz-lang-id');
    const stage = document.getElementById('quiz-stage');
    const scoresEl = document.getElementById('quiz-scores');
    const bankNote = document.getElementById('quiz-bank-count');

    if (!domainSel || !countSel || !genBtn || !stage) return;

    if (bankNote) {
      bankNote.textContent = bank.length + ' soal orisinal tersedia';
    }

    // Update domain option counts dynamically
    const byDom = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
    bank.forEach(function (q) {
      if (byDom[q.domain] !== undefined) byDom[q.domain]++;
    });
    Array.from(domainSel.options).forEach(function (opt) {
      const val = opt.value;
      const base = opt.dataset.base || opt.textContent;
      opt.dataset.base = base;
      const cnt = val === 'all' ? bank.length : (byDom[Number(val)] || 0);
      opt.textContent = base + ' (' + cnt + ')';
    });

    const state = {
      lang: 'en',          // 'en' | 'id'
      peekId: false,       // show Indonesian translation below English question
      domainFilter: 'all', // 'all' | '1'..'5'
      isRetryMissed: false,
      items: [],
      index: 0,
      answers: [],         // chosen option index per item (or null)
      phase: 'idle'        // 'idle' | 'active' | 'summary'
    };

    function syncLangButtons() {
      if (langEnBtn) {
        const isEn = state.lang === 'en';
        langEnBtn.setAttribute('aria-pressed', String(isEn));
        langEnBtn.classList.toggle('is-active', isEn);
      }
      if (langIdBtn) {
        const isId = state.lang === 'id';
        langIdBtn.setAttribute('aria-pressed', String(isId));
        langIdBtn.classList.toggle('is-active', isId);
      }
    }

    function setLang(nextLang) {
      if (nextLang !== 'en' && nextLang !== 'id') return;
      state.lang = nextLang;
      if (nextLang === 'id') state.peekId = false;
      syncLangButtons();
      renderStage();
    }

    if (langEnBtn) langEnBtn.addEventListener('click', function () { setLang('en'); });
    if (langIdBtn) langIdBtn.addEventListener('click', function () { setLang('id'); });
    syncLangButtons();

    function renderScores() {
      if (!scoresEl) return;
      const scores = loadScores();
      const keys = ['all', '1', '2', '3', '4', '5'].filter(function (k) {
        return scores[k] && typeof scores[k].total === 'number';
      });
      if (!keys.length) {
        scoresEl.hidden = true;
        scoresEl.innerHTML = '';
        return;
      }
      scoresEl.hidden = false;
      scoresEl.innerHTML =
        '<span class="q-scores-lbl">Skor terakhir:</span>' +
        keys.map(function (k) {
          const s = scores[k];
          return '<span class="chip"><b>' + esc(DOMAIN_SHORT[k]) + '</b> <i>' + s.correct + '/' + s.total + ' (' + s.pct + '%)</i></span>';
        }).join('');
    }

    function startQuiz(customItems, isRetry) {
      const domVal = domainSel.value;
      const countVal = countSel.value;
      let pool;

      if (Array.isArray(customItems) && customItems.length) {
        pool = shuffle(customItems);
      } else {
        pool = domVal === 'all'
          ? bank.slice()
          : bank.filter(function (q) { return String(q.domain) === domVal; });
        pool = shuffle(pool);
        if (countVal !== 'all') {
          const n = parseInt(countVal, 10);
          if (n > 0 && n < pool.length) pool = pool.slice(0, n);
        }
      }

      if (!pool.length) {
        stage.innerHTML = '<div class="q-empty">Tidak ada soal ditemukan untuk filter ini.</div>';
        return;
      }

      state.domainFilter = domVal;
      state.isRetryMissed = Boolean(isRetry);
      state.items = pool;
      state.index = 0;
      state.answers = new Array(pool.length).fill(null);
      state.peekId = false;
      state.phase = 'active';
      renderStage();
    }

    function getScoreSoFar() {
      let correct = 0;
      let answered = 0;
      for (let i = 0; i < state.items.length; i++) {
        if (state.answers[i] !== null) {
          answered++;
          if (state.answers[i] === state.items[i].answer) correct++;
        }
      }
      return { correct: correct, answered: answered };
    }

    function renderIdle() {
      stage.innerHTML =
        '<div class="q-empty">' +
          '<p><b>Siap latihan?</b> Pilih domain dan jumlah soal di atas, lalu klik <b>Generate soal</b> untuk menarik paket soal acak tanpa duplikat.</p>' +
          '<p class="q-empty-sub">Default soal tampil dalam bahasa Inggris seperti ujian asli, dengan tombol <b>Lihat terjemahan</b> dan saklar <b>EN / ID</b> yang langsung mengganti soal, opsi, serta pembahasan.</p>' +
        '</div>';
    }

    function renderActive() {
      const item = state.items[state.index];
      const chosen = state.answers[state.index];
      const isAnswered = chosen !== null;
      const score = getScoreSoFar();
      const lang = state.lang;
      const total = state.items.length;
      const pctBar = Math.round(((state.index + (isAnswered ? 1 : 0)) / total) * 100);

      let html = '<div class="q-card">';

      // Meta row
      html += '<div class="q-meta">';
      html += '<div class="q-meta-left">';
      html += '<span class="q-prog">Soal ' + (state.index + 1) + ' / ' + total + '</span>';
      html += '<span class="q-badge">D' + item.domain + ' · Task ' + esc(item.task) + '</span>';
      if (state.isRetryMissed) {
        html += '<span class="q-badge retry">Ulangi yang salah</span>';
      }
      html += '</div>';
      html += '<div class="q-meta-right">';
      html += '<span class="q-score">Skor: <b>' + score.correct + '</b>/' + score.answered + '</span>';
      if (lang === 'en') {
        html += '<button type="button" class="q-mini-btn" id="quiz-peek-id" aria-pressed="' + String(state.peekId) + '">' +
          (state.peekId ? 'Sembunyikan terjemahan' : 'Lihat terjemahan') + '</button>';
      }
      html += '</div>';
      html += '</div>';

      // Progress bar
      html += '<div class="q-bar-track" aria-hidden="true"><div class="q-bar-fill" style="width:' + pctBar + '%"></div></div>';

      // Question stem
      html += '<h3 class="q-stem" id="quiz-stem" tabindex="-1">' + esc(item.q[lang]) + '</h3>';

      if (lang === 'en' && state.peekId) {
        html += '<div class="q-trans"><span class="q-trans-tag">Terjemahan ID</span><p>' + esc(item.q.id) + '</p></div>';
      }

      // Options
      html += '<div class="q-opts" role="radiogroup" aria-labelledby="quiz-stem">';
      item.options.forEach(function (opt, oi) {
        let cls = 'q-opt';
        let statusTag = '';
        if (isAnswered) {
          if (oi === item.answer) {
            cls += ' is-correct';
            statusTag = '<span class="q-opt-tag ok">Benar</span>';
          } else if (oi === chosen) {
            cls += ' is-wrong';
            statusTag = '<span class="q-opt-tag err">Pilihanmu</span>';
          }
        }
        const checked = chosen === oi ? 'true' : 'false';
        html += '<button type="button" role="radio" aria-checked="' + checked + '" class="' + cls + '" data-opt="' + oi + '"' +
          (isAnswered ? ' disabled' : '') + '>';
        html += '<span class="q-opt-letter">' + LETTERS[oi] + '</span>';
        html += '<span class="q-opt-body">';
        html += '<span class="q-opt-text">' + esc(opt[lang]) + '</span>';
        if (lang === 'en' && state.peekId) {
          html += '<span class="q-opt-sub">' + esc(opt.id) + '</span>';
        }
        html += '</span>';
        html += statusTag;
        html += '</button>';
      });
      html += '</div>';

      // Feedback after answering
      if (isAnswered) {
        const isCorrect = chosen === item.answer;
        html += '<div class="q-fb" id="quiz-feedback" aria-live="polite">';

        html += '<div class="q-verdict ' + (isCorrect ? 'ok' : 'err') + '">';
        html += isCorrect
          ? '<b>Benar!</b> Pilihan ' + LETTERS[item.answer] + ' tepat.'
          : '<b>Kurang tepat.</b> Jawaban yang benar adalah <b>' + LETTERS[item.answer] + '</b>.';
        html += '</div>';

        // Why correct
        html += '<div class="q-exp-box">';
        html += '<h4>' + (lang === 'en' ? 'Why the correct answer works (EN)' : 'Kenapa jawaban ini benar (ID)') + '</h4>';
        html += '<p>' + esc(item.why[lang]) + '</p>';
        html += '</div>';

        // Why others are wrong
        html += '<div class="q-exp-box">';
        html += '<h4>' + (lang === 'en' ? 'Why the other options are wrong (EN)' : 'Kenapa opsi lain salah (ID)') + '</h4>';
        html += '<ul class="q-wrong-list">';
        item.options.forEach(function (opt, oi) {
          if (oi === item.answer) return;
          html += '<li><b>' + LETTERS[oi] + '. ' + esc(opt[lang]) + '</b> — ' + esc(item.wrong[oi][lang]) + '</li>';
        });
        html += '</ul>';
        html += '</div>';

        // Keywords table/chips
        html += '<div class="q-exp-box">';
        html += '<h4>Kata kunci soal → arti → hubungannya</h4>';
        html += '<div class="q-kw-list">';
        item.keywords.forEach(function (kw) {
          html += '<div class="q-kw-item">' +
            '<span class="q-kw-en">“' + esc(kw[0]) + '”</span>' +
            '<span class="q-kw-id">' + esc(kw[1]) + '</span>' +
            '<span class="q-kw-link">→ ' + esc(kw[2]) + '</span>' +
            '</div>';
        });
        html += '</div>';
        html += '</div>';

        // Tip
        html += '<div class="q-tip">';
        html += '<b>Pola ingat:</b> ' + esc(item.tip[lang]);
        html += '</div>';

        // Actions
        const isLast = state.index === total - 1;
        html += '<div class="q-actions">';
        html += '<button type="button" class="q-btn primary" id="quiz-next">' +
          (isLast ? 'Lihat hasil akhir' : 'Soal berikutnya →') + '</button>';
        html += '</div>';

        html += '</div>';
      }

      html += '</div>';
      stage.innerHTML = html;

      // Wire events inside stage
      const peekBtn = document.getElementById('quiz-peek-id');
      if (peekBtn) {
        peekBtn.addEventListener('click', function () {
          state.peekId = !state.peekId;
          renderStage();
          const refreshedPeek = document.getElementById('quiz-peek-id');
          if (refreshedPeek) refreshedPeek.focus({ preventScroll: true });
        });
      }

      const optBtns = Array.from(stage.querySelectorAll('.q-opt'));
      optBtns.forEach(function (btn, idx) {
        btn.addEventListener('click', function () {
          if (state.answers[state.index] !== null) return;
          state.answers[state.index] = idx;
          renderStage();
          const nextBtn = document.getElementById('quiz-next');
          if (nextBtn) nextBtn.focus({ preventScroll: true });
        });
        btn.addEventListener('keydown', function (e) {
          if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
            e.preventDefault();
            optBtns[(idx + 1) % optBtns.length].focus();
          } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
            e.preventDefault();
            optBtns[(idx - 1 + optBtns.length) % optBtns.length].focus();
          }
        });
      });

      const nextBtn = document.getElementById('quiz-next');
      if (nextBtn) {
        nextBtn.addEventListener('click', function () {
          if (state.index < state.items.length - 1) {
            state.index++;
            state.peekId = false;
            renderStage();
            const stem = document.getElementById('quiz-stem');
            if (stem) {
              const prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
              stem.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth', block: 'nearest' });
              stem.focus({ preventScroll: true });
            }
          } else {
            finishQuiz();
          }
        });
      }
    }

    function finishQuiz() {
      const score = getScoreSoFar();
      if (!state.isRetryMissed) {
        saveScore(state.domainFilter, score.correct, state.items.length);
        renderScores();
      }
      state.phase = 'summary';
      renderStage();
      const summaryCard = stage.querySelector('.q-summary');
      if (summaryCard) summaryCard.focus({ preventScroll: true });
    }

    function renderSummary() {
      const total = state.items.length;
      const score = getScoreSoFar();
      const pct = Math.round((score.correct / total) * 100);
      const lang = state.lang;

      const missed = [];
      const domBreakdown = {};
      state.items.forEach(function (item, idx) {
        if (!domBreakdown[item.domain]) domBreakdown[item.domain] = { ok: 0, total: 0 };
        domBreakdown[item.domain].total++;
        if (state.answers[idx] === item.answer) {
          domBreakdown[item.domain].ok++;
        } else {
          missed.push({ item: item, chosen: state.answers[idx] });
        }
      });

      let msg = 'Terus latihan! Cek ulang bagian kata kunci dan pola ingat pada soal yang terlewat.';
      if (pct >= 85) msg = 'Mantap! Penguasaan materimu sudah sangat kuat untuk paket ini.';
      else if (pct >= 70) msg = 'Bagus! Sudah dekat target lulus, tinggal rapikan beberapa konsep yang terlewat.';

      let html = '<div class="q-card q-summary" tabindex="-1">';
      html += '<p class="tag">Ringkasan latihan</p>';
      html += '<div class="q-sum-top">';
      html += '<div class="q-sum-score">' + score.correct + ' / ' + total + ' <span>(' + pct + '%)</span></div>';
      html += '<p class="q-sum-msg">' + esc(msg) + '</p>';
      html += '</div>';

      const domKeys = Object.keys(domBreakdown).sort();
      if (domKeys.length > 1) {
        html += '<div class="chips q-sum-doms">';
        domKeys.forEach(function (d) {
          const b = domBreakdown[d];
          html += '<span class="chip"><b>D' + d + '</b> <i>' + b.ok + '/' + b.total + ' benar</i></span>';
        });
        html += '</div>';
      }

      html += '<div class="q-actions">';
      if (missed.length > 0) {
        html += '<button type="button" class="q-btn primary" id="quiz-retry-missed">Ulangi soal yang salah (' + missed.length + ')</button>';
      }
      html += '<button type="button" class="q-btn" id="quiz-again">Generate lagi</button>';
      html += '</div>';

      if (missed.length > 0) {
        html += '<div class="q-missed">';
        html += '<h4>Soal yang masih keliru (' + missed.length + ')</h4>';
        html += '<ul class="q-missed-list">';
        missed.forEach(function (m) {
          const it = m.item;
          html += '<li>';
          html += '<div class="q-missed-head"><span class="q-badge">D' + it.domain + ' · Task ' + esc(it.task) + '</span></div>';
          html += '<p class="q-missed-q">' + esc(it.q[lang]) + '</p>';
          html += '<p class="q-missed-ans"><span class="err-txt">Jawabanmu: ' + LETTERS[m.chosen] + '. ' + esc(it.options[m.chosen][lang]) + '</span> · <span class="ok-txt">Benar: ' + LETTERS[it.answer] + '. ' + esc(it.options[it.answer][lang]) + '</span></p>';
          html += '<p class="q-missed-tip"><b>Pola ingat:</b> ' + esc(it.tip[lang]) + '</p>';
          html += '</li>';
        });
        html += '</ul>';
        html += '</div>';
      }

      html += '</div>';
      stage.innerHTML = html;

      const retryBtn = document.getElementById('quiz-retry-missed');
      if (retryBtn) {
        retryBtn.addEventListener('click', function () {
          startQuiz(missed.map(function (m) { return m.item; }), true);
        });
      }
      const againBtn = document.getElementById('quiz-again');
      if (againBtn) {
        againBtn.addEventListener('click', function () {
          startQuiz(null, false);
        });
      }
    }

    function renderStage() {
      if (state.phase === 'active') renderActive();
      else if (state.phase === 'summary') renderSummary();
      else renderIdle();
    }

    genBtn.addEventListener('click', function () {
      startQuiz(null, false);
    });

    renderScores();
    renderIdle();
  })();

  /* =========================================================
     3. MIND MAP OVERLAY (<dialog id="mindmap-dialog">)
     ========================================================= */
  (function initMindMap() {
    const data = window.MINDMAP;
    const dialog = document.getElementById('mindmap-dialog');
    const flowEl = document.getElementById('mm-flow');
    const treeEl = document.getElementById('mm-tree');
    const closeBtn = document.getElementById('mm-close');
    const expandAllBtn = document.getElementById('mm-expand-all');
    const collapseAllBtn = document.getElementById('mm-collapse-all');
    const triggers = [
      document.getElementById('hero-mindmap'),
      document.getElementById('nav-mindmap')
    ].filter(Boolean);

    if (!data || !dialog || !treeEl) return;

    let lastTrigger = null;

    // Build cross-domain flow strip
    if (flowEl) {
      flowEl.innerHTML =
        '<div class="mm-flow-items">' +
        data.flow.map(function (f) {
          return '<button type="button" class="mm-flow-chip" data-focus-dom="' + esc(f.id) + '"><b>' + esc(f.code) + '</b> ' + esc(f.label) + '</button>';
        }).join('<span class="mm-flow-arr" aria-hidden="true">→</span>') +
        '</div>' +
        '<div class="mm-flow-loop">' + esc(data.loopNote) + '</div>';
    }

    // Build interactive tree
    // Default: root expanded, 5 domains expanded (so all 14 tasks are visible), task leaves collapsed
    function buildTree() {
      let html = '<ul class="mm-ul mm-root-ul">';
      html += '<li class="mm-li mm-root-li">';
      html += '<button type="button" class="mm-node mm-root" aria-expanded="true">' +
        '<span class="mm-code">' + esc(data.root.code) + '</span>' +
        '<span class="mm-lbl">' + esc(data.root.label) + '</span>' +
        '</button>';

      html += '<ul class="mm-ul mm-dom-ul">';
      data.domains.forEach(function (dom) {
        html += '<li class="mm-li mm-dom-li" data-dom="' + esc(dom.id) + '">';
        html += '<button type="button" class="mm-node mm-dom" aria-expanded="true">' +
          '<span class="mm-code">' + esc(dom.code) + '</span>' +
          '<span class="mm-lbl">' + esc(dom.label) + '</span>' +
          '<span class="mm-cnt" aria-hidden="true">' + dom.tasks.length + '</span>' +
          '</button>';

        html += '<ul class="mm-ul mm-task-ul">';
        dom.tasks.forEach(function (task) {
          html += '<li class="mm-li mm-task-li">';
          html += '<button type="button" class="mm-node mm-task" aria-expanded="false">' +
            '<span class="mm-code">' + esc(task.code) + '</span>' +
            '<span class="mm-lbl">' + esc(task.label) + '</span>' +
            '<span class="mm-cnt" aria-hidden="true">+' + task.leaves.length + '</span>' +
            '</button>';

          html += '<ul class="mm-ul mm-leaf-ul" hidden>';
          task.leaves.forEach(function (leaf) {
            html += '<li class="mm-li mm-leaf-li"><span class="mm-leaf">' + esc(leaf) + '</span></li>';
          });
          html += '</ul>';
          html += '</li>';
        });
        html += '</ul>';
        html += '</li>';
      });
      html += '</ul>';
      html += '</li>';
      html += '</ul>';
      treeEl.innerHTML = html;
    }

    buildTree();

    function setNodeExpanded(btn, expanded) {
      btn.setAttribute('aria-expanded', String(expanded));
      const childUl = btn.nextElementSibling;
      if (childUl && childUl.tagName === 'UL') {
        childUl.hidden = !expanded;
      }
      const cnt = btn.querySelector('.mm-cnt');
      if (cnt && btn.classList.contains('mm-task')) {
        const count = childUl ? childUl.children.length : 0;
        cnt.textContent = expanded ? '−' : '+' + count;
      }
    }

    treeEl.addEventListener('click', function (e) {
      const btn = e.target.closest('button.mm-node');
      if (!btn) return;
      const isExpanded = btn.getAttribute('aria-expanded') === 'true';
      setNodeExpanded(btn, !isExpanded);
    });

    if (expandAllBtn) {
      expandAllBtn.addEventListener('click', function () {
        treeEl.querySelectorAll('button.mm-node').forEach(function (btn) {
          setNodeExpanded(btn, true);
        });
      });
    }

    if (collapseAllBtn) {
      collapseAllBtn.addEventListener('click', function () {
        treeEl.querySelectorAll('button.mm-node').forEach(function (btn) {
          // Keep root expanded so the 5 domains stay visible, collapse domains & tasks
          if (btn.classList.contains('mm-root')) {
            setNodeExpanded(btn, true);
          } else {
            setNodeExpanded(btn, false);
          }
        });
      });
    }

    if (flowEl) {
      flowEl.addEventListener('click', function (e) {
        const chip = e.target.closest('[data-focus-dom]');
        if (!chip) return;
        const domId = chip.dataset.focusDom;
        const rootBtn = treeEl.querySelector('button.mm-root');
        if (rootBtn) setNodeExpanded(rootBtn, true);
        const domLi = treeEl.querySelector('li[data-dom="' + domId + '"]');
        if (!domLi) return;
        const domBtn = domLi.querySelector('button.mm-dom');
        if (domBtn) setNodeExpanded(domBtn, true);
        domLi.querySelectorAll('button.mm-task').forEach(function (tb) {
          setNodeExpanded(tb, true);
        });
        if (domBtn) {
          const prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
          domBtn.focus();
          domBtn.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth', block: 'center', inline: 'center' });
        }
      });
    }

    function openMindMap(trigger) {
      lastTrigger = trigger || document.activeElement;
      document.documentElement.classList.add('mm-open');
      if (typeof dialog.showModal === 'function') {
        if (!dialog.open) dialog.showModal();
      } else {
        dialog.setAttribute('open', '');
      }
      if (closeBtn) closeBtn.focus();
    }

    function closeMindMap() {
      if (typeof dialog.close === 'function' && dialog.open) {
        dialog.close();
      } else {
        dialog.removeAttribute('open');
        handleCloseCleanup();
      }
    }

    function handleCloseCleanup() {
      document.documentElement.classList.remove('mm-open');
      if (!document.documentElement.classList.contains('splash-open') && lastTrigger && typeof lastTrigger.focus === 'function') {
        lastTrigger.focus();
      }
    }

    triggers.forEach(function (btn) {
      btn.addEventListener('click', function () {
        openMindMap(btn);
      });
    });

    if (closeBtn) {
      closeBtn.addEventListener('click', closeMindMap);
    }

    dialog.addEventListener('close', handleCloseCleanup);

    // Close when clicking backdrop outside .mm-shell
    dialog.addEventListener('click', function (e) {
      if (e.target === dialog) closeMindMap();
    });
  })();

  /* =========================================================
     4. CLF-C02 TRACK SHELL (#track-clf, rendered from tracks/clf-c02.js)
     ========================================================= */
  (function initClfTrack() {
    const container = document.getElementById('track-clf');
    const data = window.TRACK_CLF;
    if (!container || !data || !Array.isArray(data.domains)) return;

    const noteText = data.note || 'Materi sedang disiapkan, nanti kita update bareng.';
    const cardsHtml = data.domains.map(function (dom) {
      const hasTasks = Array.isArray(dom.tasks) && dom.tasks.length > 0;
      let bodyHtml = '';
      if (hasTasks) {
        bodyHtml = '<ul class="clf-tasks">' + dom.tasks.map(function (t) {
          const label = typeof t === 'string' ? t : ((t.c ? t.c + ' — ' : '') + (t.t || t.title || ''));
          return '<li>' + esc(label) + '</li>';
        }).join('') + '</ul>';
      } else {
        bodyHtml = '<div class="clf-status-row"><span class="clf-soon">Segera hadir</span></div>';
      }
      return (
        '<article class="clf-card">' +
          '<div class="clf-card-top">' +
            '<span class="clf-dom-num">Domain ' + esc(dom.n) + '</span>' +
            '<span class="clf-weight">' + esc(dom.weight) + '</span>' +
          '</div>' +
          '<h3>' + esc(dom.name) + '</h3>' +
          '<p class="clf-idn">' + esc(dom.idn) + '</p>' +
          bodyHtml +
        '</article>'
      );
    }).join('');

    // TODO(CLF-C02 quiz): Saat window.TRACK_CLF.questions sudah terisi,
    // ekstrak initQuiz(opts) menjadi factory reusable dengan parameter
    // { bank, domainLabels, storageKey, rootEl } lalu render section latihan
    // di dalam #track-clf menggunakan TRACK_CLF.questions & key 'clf_c02_scores'.
    container.innerHTML =
      '<header class="band hero clf-hero">' +
        '<div class="wrap">' +
          '<p class="pre">' + esc(data.name) + ' · ' + esc(data.code) + '</p>' +
          '<h1>' + esc(data.name) + ' (' + esc(data.code) + ')</h1>' +
          '<p class="lead">' + esc(noteText) + '</p>' +
          '<div class="hero-actions">' +
            '<button type="button" class="hero-btn ghost" id="clf-switch-track">Ganti materi</button>' +
          '</div>' +
        '</div>' +
      '</header>' +
      '<main class="band clf-main">' +
        '<div class="wrap">' +
          '<div class="clf-head">' +
            '<p class="tag">Cakupan ujian · ' + esc(data.code) + '</p>' +
            '<h2>Empat domain resmi ujian</h2>' +
            '<p class="clf-sub">Ringkasan bobot tiap domain berdasarkan exam guide AWS Certified Cloud Practitioner terbaru.</p>' +
          '</div>' +
          '<div class="clf-grid">' + cardsHtml + '</div>' +
        '</div>' +
      '</main>' +
      '<div class="band track-footer">' +
        '<div class="wrap">' +
          '<p>Cakupan domain ' + esc(data.code) + ' mengacu pada exam guide resmi ' + esc(data.name) + '. Cek dokumentasi AWS untuk detail terbaru.</p>' +
        '</div>' +
      '</div>';

    const switchBtn = document.getElementById('clf-switch-track');
    if (switchBtn) {
      switchBtn.addEventListener('click', function () {
        if (window.AWSPrep && typeof window.AWSPrep.openChooser === 'function') {
          window.AWSPrep.openChooser();
        }
      });
    }
  })();
})();
