/* Interactive features: Theme Switch, Generic Track Renderers, Bilingual Quiz Generator, and Mind Map Overlay */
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

  function getActiveTrack() {
    if (window.AWSPrep && typeof window.AWSPrep.getTrack === 'function') {
      return window.AWSPrep.getTrack();
    }
    return document.body.dataset.track || 'aif';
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
     2. GENERIC TRACK RENDERERS (Nav, Hero Map, Domains, Dict)
     ========================================================= */
  function renderChips(arr, cls) {
    if (!Array.isArray(arr) || !arr.length) return '';
    return arr.map(function (x) {
      return Array.isArray(x)
        ? '<span class="chip"><b>' + x[0] + '</b> <i>' + x[1] + '</i></span>'
        : '<span class="chip' + (cls ? ' ' + cls : '') + '">' + x + '</span>';
    }).join('');
  }

  function renderFlow(f) {
    return '<div class="flow">' +
      '<p class="ft">' + f.t + '</p>' +
      '<ol>' + f.s.map(function (s) {
        return '<li><b>' + s[0] + '</b><span>' + s[1] + '</span></li>';
      }).join('') + '</ol>' +
      (f.lp ? '<p class="lp">' + f.lp + '</p>' : '') +
      '</div>';
  }

  function renderNest(a, title) {
    let h = '';
    for (let i = a.length - 1; i >= 0; i--) {
      h = '<div class="nest' + (i === a.length - 1 ? ' last' : '') + '">' +
        '<b>' + a[i][0] + '</b><span>' + a[i][1] + '</span>' + h + '</div>';
    }
    return '<div class="flow"><p class="ft">' +
      (title || 'Hubungan AI, ML, Deep Learning, GenAI, Agentic AI') +
      '</p>' + h + '</div>';
  }

  function renderHeroMap(el, domains) {
    if (!el || !Array.isArray(domains)) return;
    el.innerHTML = domains.map(function (d) {
      const domId = d.id || ('d' + d.n);
      const badge = 'Domain ' + d.n + (d.weight ? ' · ' + d.weight : '');
      const one = d.one || d.name || '';
      const to = d.to ? '<div class="to">→ ' + d.to + '</div>' : '';
      return '<li><a href="#' + domId + '">' +
        '<div class="n">' + badge + '</div>' +
        '<h3>' + d.idn + '</h3>' +
        '<p>' + one + '</p>' +
        to +
        '</a></li>';
    }).join('');
  }

  function renderTrackNav(el, domains, extraLinks) {
    if (!el || !Array.isArray(domains)) return;
    let html = domains.map(function (d) {
      const domId = d.id || ('d' + d.n);
      return '<a href="#' + domId + '" title="Domain ' + d.n + ': ' + esc(d.idn) + '">' +
        'D' + d.n + '<span class="nl">&nbsp;' + d.idn + '</span></a>';
    }).join('');
    if (Array.isArray(extraLinks)) {
      extraLinks.forEach(function (link) {
        if (link && link.href && link.label) {
          html += '<a href="' + link.href + '">' + link.label + '</a>';
        }
      });
    }
    el.innerHTML = html;
  }

  function renderDomainSections(el, domains) {
    if (!el || !Array.isArray(domains)) return;
    el.innerHTML = domains.map(function (d) {
      const domId = d.id || ('d' + d.n);
      const tag = 'Domain ' + d.n + ' · ' + d.name + (d.weight ? ' · ' + d.weight : '');
      const connHtml = (d.from || d.next)
        ? '<ul class="conn">' +
          (d.from ? '<li><b>← Dari:</b> ' + d.from + '</li>' : '') +
          (d.next ? '<li><b>→ Lanjut:</b> ' + d.next + '</li>' : '') +
          '</ul>'
        : '';
      const visualHtml = (d.nest ? renderNest(d.nest, d.nestTitle) : '') +
        (Array.isArray(d.flows) ? d.flows.map(renderFlow).join('') : '');
      const hasRichTasks = Array.isArray(d.tasks) && d.tasks.length > 0 && typeof d.tasks[0] === 'object' && Array.isArray(d.tasks[0].p);
      const tasksHtml = hasRichTasks
        ? '<div class="tasks">' + d.tasks.map(function (t) {
            return '<article class="task">' +
              '<h3><span>' + t.c + '</span>' + t.t + '</h3>' +
              '<p class="desc">' + t.d + '</p>' +
              '<ul>' + t.p.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul>' +
              '<h4>Kata kunci soal → artinya</h4><div class="chips">' + renderChips(t.k) + '</div>' +
              '<h4>Layanan AWS terkait</h4><div class="chips">' + renderChips(t.s, 's') + '</div>' +
              '</article>';
          }).join('') + '</div>'
        : '<div class="q-empty"><p><b>Materi Domain ' + d.n + ' sedang disiapkan.</b></p></div>';

      return '<section class="band dom" id="' + domId + '"><div class="wrap">' +
        '<div class="head">' +
          '<div>' +
            '<p class="tag">' + tag + '</p>' +
            '<h2>' + d.idn + '</h2>' +
            (d.intro ? '<p class="intro">' + d.intro + '</p>' : '') +
            connHtml +
          '</div>' +
          '<div>' + visualHtml + '</div>' +
        '</div>' +
        tasksHtml +
        '</div></section>';
    }).join('');
  }

  function initDictionary(opts) {
    const tbodyEl = opts && opts.tbodyEl;
    const searchEl = opts && opts.searchEl;
    const noneEl = opts && opts.noneEl;
    const services = opts && opts.services;
    if (!tbodyEl || !Array.isArray(services) || !services.length) return;

    tbodyEl.innerHTML = services.map(function (r) {
      return r.length === 1
        ? '<tr class="cat"><td class="c" colspan="4">' + r[0] + '</td></tr>'
        : '<tr><td>' + r[0] + '</td><td>' + r[1] + '</td><td>' + r[2] + '</td><td>' + r[3] + '</td></tr>';
    }).join('');

    if (!searchEl) return;

    function filterRows() {
      const v = searchEl.value.trim().toLowerCase();
      let shown = 0;
      let cat = null;
      let catHas = false;
      const rows = Array.prototype.slice.call(tbodyEl.rows);
      rows.forEach(function (r) {
        if (r.classList.contains('cat')) {
          if (cat) cat.hidden = !catHas && Boolean(v);
          cat = r;
          catHas = false;
          return;
        }
        const ok = !v || r.textContent.toLowerCase().includes(v);
        r.hidden = !ok;
        if (ok) {
          shown++;
          catHas = true;
        }
      });
      if (cat) cat.hidden = !catHas && Boolean(v);
      if (noneEl) noneEl.hidden = shown > 0;
    }

    searchEl.addEventListener('input', filterRows);
    filterRows();
  }

  /* =========================================================
     3. GENERIC PRACTICE QUESTION GENERATOR (Reusable per track)
     ========================================================= */
  const LETTERS = ['A', 'B', 'C', 'D'];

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

  function initQuiz(opts) {
    const bank = Array.isArray(opts.bank) ? opts.bank : [];
    const domainNums = Array.isArray(opts.domainNums) && opts.domainNums.length
      ? opts.domainNums
      : [1, 2, 3, 4, 5];
    const idPrefix = opts.idPrefix || '';
    const scoresKey = opts.scoresKey || 'aif_c01_scores';
    const langKey = opts.langKey || 'aif_c01_lang';
    const domainSel = opts.domainSel;
    const countSel = opts.countSel;
    const genBtn = opts.genBtn;
    const langEnBtn = opts.langEnBtn;
    const langIdBtn = opts.langIdBtn;
    const stage = opts.stage;
    const scoresEl = opts.scoresEl;
    const bankNote = opts.bankNote;

    if (!domainSel || !countSel || !genBtn || !stage) return;

    const domainShort = { all: 'Semua' };
    const scoreKeysOrder = ['all'];
    const byDom = {};
    domainNums.forEach(function (n) {
      domainShort[n] = 'D' + n;
      scoreKeysOrder.push(String(n));
      byDom[n] = 0;
    });

    function loadScores() {
      const raw = storageGet(scoresKey);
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
      storageSet(scoresKey, JSON.stringify(scores));
    }

    function loadSavedLang() {
      const saved = storageGet(langKey);
      return saved === 'id' || saved === 'en' ? saved : 'en';
    }

    if (bankNote) {
      bankNote.textContent = bank.length + ' soal orisinal tersedia';
    }

    // Update domain option counts dynamically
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
      lang: loadSavedLang(), // 'en' | 'id'
      peekId: false,         // show Indonesian translation below English question
      domainFilter: 'all',
      isRetryMissed: false,
      items: [],
      index: 0,
      answers: [],           // chosen option index per item (or null)
      phase: 'idle'          // 'idle' | 'active' | 'summary'
    };

    const stemId = idPrefix + 'quiz-stem';
    const peekId = idPrefix + 'quiz-peek-id';
    const fbId = idPrefix + 'quiz-feedback';
    const nextId = idPrefix + 'quiz-next';
    const retryId = idPrefix + 'quiz-retry-missed';
    const againId = idPrefix + 'quiz-again';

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
      storageSet(langKey, nextLang);
      syncLangButtons();
      renderStage();
    }

    if (langEnBtn) langEnBtn.addEventListener('click', function () { setLang('en'); });
    if (langIdBtn) langIdBtn.addEventListener('click', function () { setLang('id'); });
    syncLangButtons();

    function renderScores() {
      if (!scoresEl) return;
      const scores = loadScores();
      const keys = scoreKeysOrder.filter(function (k) {
        const s = scores[k];
        return s && Number.isFinite(s.total) && s.total > 0 && Number.isFinite(s.correct) && s.correct >= 0 && s.correct <= s.total;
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
          const pct = Math.round((s.correct / s.total) * 100);
          return '<span class="chip"><b>' + esc(domainShort[k]) + '</b> <i>' + s.correct + '/' + s.total + ' (' + pct + '%)</i></span>';
        }).join('');
    }

    function startQuiz(customItems, isRetry, focusStem) {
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

      if (focusStem) {
        const stem = document.getElementById(stemId);
        if (stem) stem.focus({ preventScroll: true });
      }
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
        html += '<button type="button" class="q-mini-btn" id="' + peekId + '" aria-pressed="' + String(state.peekId) + '">' +
          (state.peekId ? 'Sembunyikan terjemahan' : 'Lihat terjemahan') + '</button>';
      }
      html += '</div>';
      html += '</div>';

      html += '<div class="q-bar-track" aria-hidden="true"><div class="q-bar-fill" style="width:' + pctBar + '%"></div></div>';

      html += '<h3 class="q-stem" id="' + stemId + '" tabindex="-1">' + esc(item.q[lang]) + '</h3>';

      if (lang === 'en' && state.peekId) {
        html += '<div class="q-trans"><span class="q-trans-tag">Terjemahan ID</span><p>' + esc(item.q.id) + '</p></div>';
      }

      html += '<div class="q-opts" role="radiogroup" aria-labelledby="' + stemId + '">';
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

      if (isAnswered) {
        const isCorrect = chosen === item.answer;
        html += '<div class="q-fb" id="' + fbId + '" aria-live="polite">';

        html += '<div class="q-verdict ' + (isCorrect ? 'ok' : 'err') + '">';
        html += isCorrect
          ? '<b>Benar!</b> Pilihan ' + LETTERS[item.answer] + ' tepat.'
          : '<b>Kurang tepat.</b> Jawaban yang benar adalah <b>' + LETTERS[item.answer] + '</b>.';
        html += '</div>';

        html += '<div class="q-exp-box">';
        html += '<h4>' + (lang === 'en' ? 'Why the correct answer works (EN)' : 'Kenapa jawaban ini benar (ID)') + '</h4>';
        html += '<p>' + esc(item.why[lang]) + '</p>';
        html += '</div>';

        html += '<div class="q-exp-box">';
        html += '<h4>' + (lang === 'en' ? 'Why the other options are wrong (EN)' : 'Kenapa opsi lain salah (ID)') + '</h4>';
        html += '<ul class="q-wrong-list">';
        item.options.forEach(function (opt, oi) {
          if (oi === item.answer) return;
          html += '<li><b>' + LETTERS[oi] + '. ' + esc(opt[lang]) + '</b> — ' + esc(item.wrong[oi][lang]) + '</li>';
        });
        html += '</ul>';
        html += '</div>';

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

        html += '<div class="q-tip">';
        html += '<b>Pola ingat:</b> ' + esc(item.tip[lang]);
        html += '</div>';

        const isLast = state.index === total - 1;
        html += '<div class="q-actions">';
        html += '<button type="button" class="q-btn primary" id="' + nextId + '">' +
          (isLast ? 'Lihat hasil akhir' : 'Soal berikutnya →') + '</button>';
        html += '</div>';

        html += '</div>';
      }

      html += '</div>';
      stage.innerHTML = html;

      const peekBtn = document.getElementById(peekId);
      if (peekBtn) {
        peekBtn.addEventListener('click', function () {
          state.peekId = !state.peekId;
          renderStage();
          const refreshedPeek = document.getElementById(peekId);
          if (refreshedPeek) refreshedPeek.focus({ preventScroll: true });
        });
      }

      const optBtns = Array.from(stage.querySelectorAll('.q-opt'));
      optBtns.forEach(function (btn, idx) {
        btn.addEventListener('click', function () {
          if (state.answers[state.index] !== null) return;
          state.answers[state.index] = idx;
          renderStage();
          const nextBtn = document.getElementById(nextId);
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

      const nextBtn = document.getElementById(nextId);
      if (nextBtn) {
        nextBtn.addEventListener('click', function () {
          if (state.index < state.items.length - 1) {
            state.index++;
            state.peekId = false;
            renderStage();
            const stem = document.getElementById(stemId);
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
        html += '<button type="button" class="q-btn primary" id="' + retryId + '">Ulangi soal yang salah (' + missed.length + ')</button>';
      }
      html += '<button type="button" class="q-btn" id="' + againId + '">Generate lagi</button>';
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

      const retryBtn = document.getElementById(retryId);
      if (retryBtn) {
        retryBtn.addEventListener('click', function () {
          startQuiz(missed.map(function (m) { return m.item; }), true, true);
        });
      }
      const againBtn = document.getElementById(againId);
      if (againBtn) {
        againBtn.addEventListener('click', function () {
          startQuiz(null, false, true);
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
  }

  /* =========================================================
     4. GENERIC MIND MAP OVERLAY (<dialog id="mindmap-dialog">)
     ========================================================= */
  function createMindMapManager(mapsByTrack) {
    const dialog = document.getElementById('mindmap-dialog');
    const titleEl = document.getElementById('mm-title');
    const flowEl = document.getElementById('mm-flow');
    const canvasEl = document.getElementById('mm-canvas');
    const treeEl = document.getElementById('mm-tree');
    const closeBtn = document.getElementById('mm-close');
    const expandAllBtn = document.getElementById('mm-expand-all');
    const collapseAllBtn = document.getElementById('mm-collapse-all');
    const navMindmapBtn = document.getElementById('nav-mindmap');

    if (!dialog || !treeEl) return null;

    let lastTrigger = null;
    let renderedTrack = null;

    function getMapData(trackId) {
      return (mapsByTrack && mapsByTrack[trackId]) || null;
    }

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

    function renderTrackMap(trackId) {
      const data = getMapData(trackId);
      if (!data) return false;

      if (titleEl) {
        titleEl.textContent = 'Mind map ' + data.root.code;
      }

      if (flowEl) {
        flowEl.innerHTML =
          '<div class="mm-flow-items">' +
          data.flow.map(function (f) {
            return '<button type="button" class="mm-flow-chip" data-focus-dom="' + esc(f.id) + '"><b>' + esc(f.code) + '</b> ' + esc(f.label) + '</button>';
          }).join('<span class="mm-flow-arr" aria-hidden="true">→</span>') +
          '</div>' +
          '<div class="mm-flow-loop">' + esc(data.loopNote) + '</div>';
      }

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
      if (canvasEl) {
        canvasEl.scrollTop = 0;
        canvasEl.scrollLeft = 0;
      }
      renderedTrack = trackId;
      return true;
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

    function openMindMap(trackId, trigger) {
      const targetTrack = trackId || getActiveTrack();
      if (!getMapData(targetTrack)) return;
      if (renderedTrack !== targetTrack) {
        renderTrackMap(targetTrack);
      }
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
      if (
        !document.documentElement.classList.contains('splash-open') &&
        lastTrigger &&
        lastTrigger.isConnected &&
        lastTrigger.offsetParent !== null &&
        typeof lastTrigger.focus === 'function'
      ) {
        lastTrigger.focus();
      }
    }

    function syncNavButton() {
      if (!navMindmapBtn) return;
      navMindmapBtn.hidden = !Boolean(getMapData(getActiveTrack()));
    }

    if (navMindmapBtn) {
      navMindmapBtn.addEventListener('click', function () {
        openMindMap(getActiveTrack(), navMindmapBtn);
      });
    }

    if (closeBtn) {
      closeBtn.addEventListener('click', closeMindMap);
    }

    dialog.addEventListener('close', handleCloseCleanup);
    dialog.addEventListener('click', function (e) {
      if (e.target === dialog) closeMindMap();
    });

    window.addEventListener('awsprep:trackchange', function () {
      if (dialog.open) closeMindMap();
      syncNavButton();
    });

    syncNavButton();
    // Pre-render active track if available
    if (getMapData(getActiveTrack())) {
      renderTrackMap(getActiveTrack());
    } else if (getMapData('aif')) {
      renderTrackMap('aif');
    }

    return {
      open: openMindMap,
      close: closeMindMap,
      hasMap: function (trackId) { return Boolean(getMapData(trackId)); }
    };
  }

  /* =========================================================
     5. INITIALIZE MIND MAP MANAGER & TRACKS (AIF-C01 & CLF-C02)
     ========================================================= */
  const clfMindMap = window.CLF_MINDMAP || (window.TRACK_CLF && window.TRACK_CLF.mindmap) || null;
  const mindMapMgr = createMindMapManager({
    aif: window.MINDMAP || null,
    clf: clfMindMap
  });

  // --- Track 1: AIF-C01 ---
  (function initAifTrack() {
    const data = window.TRACK_AIF;
    if (data && Array.isArray(data.domains)) {
      renderHeroMap(document.getElementById('map'), data.domains);
      renderTrackNav(document.getElementById('nav'), data.domains, [
        { href: '#latihan', label: 'Latihan soal' },
        { href: '#layanan', label: 'Kamus layanan' }
      ]);
      renderDomainSections(document.getElementById('doms'), data.domains);
    }
    if (data && Array.isArray(data.services)) {
      initDictionary({
        tbodyEl: document.querySelector('#svc tbody'),
        searchEl: document.getElementById('q'),
        noneEl: document.getElementById('none'),
        services: data.services
      });
    }

    const heroMm = document.getElementById('hero-mindmap');
    if (heroMm && mindMapMgr) {
      heroMm.addEventListener('click', function () {
        mindMapMgr.open('aif', heroMm);
      });
    }

    initQuiz({
      bank: window.QUESTIONS,
      domainNums: [1, 2, 3, 4, 5],
      idPrefix: '',
      scoresKey: 'aif_c01_scores',
      langKey: 'aif_c01_lang',
      domainSel: document.getElementById('quiz-domain'),
      countSel: document.getElementById('quiz-count'),
      genBtn: document.getElementById('quiz-generate'),
      langEnBtn: document.getElementById('quiz-lang-en'),
      langIdBtn: document.getElementById('quiz-lang-id'),
      stage: document.getElementById('quiz-stage'),
      scoresEl: document.getElementById('quiz-scores'),
      bankNote: document.getElementById('quiz-bank-count')
    });
  })();

  // --- Track 2: CLF-C02 ---
  (function initClfTrack() {
    const container = document.getElementById('track-clf');
    const data = window.TRACK_CLF;
    if (!container || !data || !Array.isArray(data.domains)) return;

    const clfQuestions = Array.isArray(window.CLF_QUESTIONS) && window.CLF_QUESTIONS.length
      ? window.CLF_QUESTIONS
      : (Array.isArray(data.questions) ? data.questions : []);
    const clfServices = Array.isArray(data.services) ? data.services : [];
    const hasMindMap = Boolean(mindMapMgr && mindMapMgr.hasMap('clf'));
    const hasRichContent = Boolean(data.hero) || data.domains.some(function (d) {
      return Array.isArray(d.tasks) && d.tasks.length > 0 && typeof d.tasks[0] === 'object' && Array.isArray(d.tasks[0].p);
    });

    if (!hasRichContent) {
      // Fallback placeholder shell when full CLF content is not yet loaded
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
      return;
    }

    // Full rich CLF-C02 track layout (mirrors AIF-C01 using the same generic renderers)
    const hero = data.hero || {};
    const heroActions = [];
    if (hasMindMap) {
      heroActions.push('<button type="button" class="hero-btn" id="clf-hero-mindmap">Mind map</button>');
    }
    if (clfQuestions.length > 0) {
      heroActions.push('<a class="hero-btn' + (hasMindMap ? ' ghost' : '') + '" href="#clf-latihan">Latihan soal</a>');
    }
    if (clfServices.length > 0 && !clfQuestions.length) {
      heroActions.push('<a class="hero-btn ghost" href="#clf-layanan">Kamus layanan</a>');
    }

    let html =
      '<header class="band hero">' +
        '<div class="wrap">' +
          '<p class="pre">' + esc(data.name) + ' · ' + esc(data.code) + '</p>' +
          '<h1>' + (hero.title || esc(data.name)) + '</h1>' +
          '<p class="lead">' + (hero.lead || esc(data.note || '')) + '</p>' +
          (heroActions.length ? '<div class="hero-actions">' + heroActions.join('') + '</div>' : '') +
          '<ol class="map" id="clf-map" style="--map-cols:' + data.domains.length + '"></ol>' +
          (hero.loop ? '<p class="loop">' + hero.loop + '</p>' : '') +
        '</div>' +
      '</header>' +
      '<main id="clf-doms"></main>';

    if (clfQuestions.length > 0) {
      const domOpts = data.domains.map(function (d) {
        return '<option value="' + d.n + '">D' + d.n + ' · ' + esc(d.idn) + '</option>';
      }).join('');
      html +=
        '<section class="band quiz" id="clf-latihan">' +
          '<div class="wrap">' +
            '<div class="q-head">' +
              '<div>' +
                '<p class="tag">Latihan</p>' +
                '<h2>Latihan soal</h2>' +
                '<p class="q-lead">Uji pemahaman ala ujian CLF-C02 tanpa API berbayar. Setiap soal dilengkapi alasan jawaban benar, kenapa opsi lain salah, kata kunci pemicu, dan pola ingat dalam bahasa Inggris maupun Indonesia.</p>' +
              '</div>' +
              '<span class="q-bank-note" id="clf-quiz-bank-count"></span>' +
            '</div>' +
            '<div class="q-scores" id="clf-quiz-scores" hidden></div>' +
            '<div class="q-controls">' +
              '<div class="q-field">' +
                '<label for="clf-quiz-domain">Domain</label>' +
                '<select class="q-select" id="clf-quiz-domain">' +
                  '<option value="all">Semua domain</option>' +
                  domOpts +
                '</select>' +
              '</div>' +
              '<div class="q-field small">' +
                '<label for="clf-quiz-count">Jumlah soal</label>' +
                '<select class="q-select" id="clf-quiz-count">' +
                  '<option value="5">5 soal</option>' +
                  '<option value="10" selected>10 soal</option>' +
                  '<option value="20">20 soal</option>' +
                  '<option value="all">Semua</option>' +
                '</select>' +
              '</div>' +
              '<div class="q-field small">' +
                '<span class="q-flbl" id="clf-quiz-lang-lbl">Bahasa soal</span>' +
                '<div class="q-lang-group" id="clf-quiz-lang" role="group" aria-labelledby="clf-quiz-lang-lbl">' +
                  '<button type="button" class="q-lang-btn is-active" id="clf-quiz-lang-en" aria-pressed="true">EN</button>' +
                  '<button type="button" class="q-lang-btn" id="clf-quiz-lang-id" aria-pressed="false">ID</button>' +
                '</div>' +
              '</div>' +
              '<div>' +
                '<button type="button" class="q-btn primary" id="clf-quiz-generate">Generate soal</button>' +
              '</div>' +
            '</div>' +
            '<div id="clf-quiz-stage"></div>' +
          '</div>' +
        '</section>';
    }

    if (clfServices.length > 0) {
      html +=
        '<section class="band dict" id="clf-layanan">' +
          '<div class="wrap">' +
            '<div class="top">' +
              '<div>' +
                '<p class="tag">Kamus</p>' +
                '<h2>Layanan AWS dan kata pemicunya</h2>' +
              '</div>' +
              '<div>' +
                '<label for="clf-q">Cari layanan, fungsi, atau kata kunci</label>' +
                '<input id="clf-q" class="dict-search" type="search" placeholder="contoh: S3, DDoS, billing">' +
              '</div>' +
            '</div>' +
            '<div class="scroll">' +
              '<table class="stack" id="clf-svc">' +
                '<thead><tr><th>Layanan</th><th>Fungsinya</th><th>Kata kunci di soal</th><th>Domain</th></tr></thead>' +
                '<tbody></tbody>' +
              '</table>' +
            '</div>' +
            '<p id="clf-none" class="dict-none" hidden>Tidak ada yang cocok. Coba kata lain.</p>' +
          '</div>' +
        '</section>';
    }

    html +=
      '<div class="band track-footer">' +
        '<div class="wrap">' +
          '<p>Materi CLF-C02 disusun dari daftar topik resmi ujian AWS Certified Cloud Practitioner (exam guide). Penjelasan dan soal latihan ditulis ringkas untuk belajar, jadi cek dokumentasi AWS untuk detail terbaru.</p>' +
        '</div>' +
      '</div>';

    container.innerHTML = html;

    // Populate CLF nav links and hide fallback label
    const clfNav = document.getElementById('clf-nav');
    const clfNavFallback = document.getElementById('clf-nav-fallback');
    if (clfNav) {
      const extraNavLinks = [];
      if (clfQuestions.length > 0) extraNavLinks.push({ href: '#clf-latihan', label: 'Latihan soal' });
      if (clfServices.length > 0) extraNavLinks.push({ href: '#clf-layanan', label: 'Kamus layanan' });
      renderTrackNav(clfNav, data.domains, extraNavLinks);
      clfNav.hidden = false;
      if (clfNavFallback) clfNavFallback.hidden = true;
    }

    renderHeroMap(document.getElementById('clf-map'), data.domains);
    renderDomainSections(document.getElementById('clf-doms'), data.domains);

    const clfHeroMm = document.getElementById('clf-hero-mindmap');
    if (clfHeroMm && mindMapMgr) {
      clfHeroMm.addEventListener('click', function () {
        mindMapMgr.open('clf', clfHeroMm);
      });
    }

    if (clfQuestions.length > 0) {
      initQuiz({
        bank: clfQuestions,
        domainNums: data.domains.map(function (d) { return d.n; }),
        idPrefix: 'clf-',
        scoresKey: 'clf_c02_scores',
        langKey: 'clf_c02_lang',
        domainSel: document.getElementById('clf-quiz-domain'),
        countSel: document.getElementById('clf-quiz-count'),
        genBtn: document.getElementById('clf-quiz-generate'),
        langEnBtn: document.getElementById('clf-quiz-lang-en'),
        langIdBtn: document.getElementById('clf-quiz-lang-id'),
        stage: document.getElementById('clf-quiz-stage'),
        scoresEl: document.getElementById('clf-quiz-scores'),
        bankNote: document.getElementById('clf-quiz-bank-count')
      });
    }

    if (clfServices.length > 0) {
      initDictionary({
        tbodyEl: document.querySelector('#clf-svc tbody'),
        searchEl: document.getElementById('clf-q'),
        noneEl: document.getElementById('clf-none'),
        services: clfServices
      });
    }
  })();
})();
