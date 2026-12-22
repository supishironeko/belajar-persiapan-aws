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

  const fallbackStore = Object.create(null);

  function storageGet(key) {
    if (window.StudyStorage) return window.StudyStorage.rawGet(key);
    try {
      const val = window.localStorage.getItem(key);
      return val !== null ? val : (Object.prototype.hasOwnProperty.call(fallbackStore, key) ? fallbackStore[key] : null);
    } catch (e) {
      return Object.prototype.hasOwnProperty.call(fallbackStore, key) ? fallbackStore[key] : null;
    }
  }

  function storageSet(key, value) {
    if (window.StudyStorage) {
      window.StudyStorage.rawSet(key, value);
      return;
    }
    fallbackStore[key] = String(value);
    try {
      window.localStorage.setItem(key, String(value));
    } catch (e) {
      /* fallback in memory */
    }
  }

  function storageRemove(key) {
    if (window.StudyStorage) {
      window.StudyStorage.rawRemove(key);
      return;
    }
    delete fallbackStore[key];
    try {
      window.localStorage.removeItem(key);
    } catch (e) {
      /* fallback in memory */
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
  const THEME_SHORT_LABELS = {
    system: 'Tema',
    light: 'Terang',
    dark: 'Gelap'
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
      btn.innerHTML =
        '<span class="theme-lbl-full">' + esc(THEME_LABELS[mode]) + '</span>' +
        '<span class="theme-lbl-short" aria-hidden="true">' + esc(THEME_SHORT_LABELS[mode]) + '</span>';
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

  const ID_MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];

  function formatStatusDate(isoDate) {
    const m = String(isoDate || '').match(/^(\d{4})-(\d{2})-(\d{2})$/);
    if (!m) return String(isoDate || '');
    const monthIdx = parseInt(m[2], 10) - 1;
    const day = parseInt(m[3], 10);
    return day + ' ' + (ID_MONTHS[monthIdx] || m[2]) + ' ' + m[1];
  }

  function getStatusMeta(entry) {
    if (!entry) return null;
    const st = entry.status || (entry.type ? entry : null);
    if (!st || !st.type) return null;
    const type = st.type;
    let label = '';
    if (type === 'maintenance') {
      label = 'Tidak menerima pelanggan baru';
    } else if (type === 'sunset') {
      label = st.date ? ('Akan berakhir ' + formatStatusDate(st.date)) : 'Akan berakhir';
    } else if (type === 'shutdown') {
      label = st.date ? ('Sudah dihentikan ' + formatStatusDate(st.date)) : 'Sudah dihentikan';
    } else if (type === 'renamed') {
      label = 'Nama baru';
    } else {
      return null;
    }
    const noteId = (st.note && (st.note.id || st.note.en)) ? String(st.note.id || st.note.en) : '';
    return {
      type: type,
      label: label,
      note: noteId,
      url: st.url ? String(st.url) : ''
    };
  }

  function buildServiceStatusLookup(services) {
    const lookup = Object.create(null);
    if (!Array.isArray(services)) return lookup;
    services.forEach(function (r) {
      if (!Array.isArray(r) || r.length < 5 || !r[4]) return;
      const meta = getStatusMeta(r[4]);
      if (!meta) return;
      const keys = [String(r[0] || '')];
      const base = String(r[0] || '').replace(/\s*\([^)]*\)\s*/g, ' ').replace(/\s+/g, ' ').trim();
      if (base) keys.push(base);
      if (Array.isArray(r[4].aliases)) {
        r[4].aliases.forEach(function (al) { keys.push(String(al)); });
      }
      keys.forEach(function (k) {
        const norm = k.trim().toLowerCase();
        if (norm && !lookup[norm]) lookup[norm] = meta;
      });
    });
    return lookup;
  }

  function initDictionary(opts) {
    const tbodyEl = opts && opts.tbodyEl;
    const searchEl = opts && opts.searchEl;
    const noneEl = opts && opts.noneEl;
    const services = opts && opts.services;
    const isStudy = Boolean(opts && opts.isStudy);
    if (!tbodyEl || !Array.isArray(services) || !services.length) return;

    tbodyEl.innerHTML = services.map(function (r) {
      if (r.length === 1) {
        return '<tr class="cat"><td class="c" colspan="4">' + r[0] + '</td></tr>';
      }
      const domText = isStudy
        ? (r[3] ? 'Bab ' + String(r[3]).trim() : '')
        : r[3];
      const domCell = isStudy
        ? '<td class="study-dict-bab">' + domText + '</td>'
        : '<td>' + domText + '</td>';
      let statusHtml = '';
      if (isStudy && r.length > 4 && r[4]) {
        const meta = getStatusMeta(r[4]);
        if (meta) {
          const titleAttr = meta.note ? ' title="' + esc(meta.note) + '"' : '';
          const linkHtml = meta.url
            ? ' · <a class="study-status-src" href="' + esc(meta.url) + '" target="_blank" rel="noopener">Sumber</a>'
            : '';
          statusHtml = '<div class="study-status-row"><span class="study-status is-' + esc(meta.type) + '"' + titleAttr + '>' + esc(meta.label) + '</span>' + linkHtml + '</div>';
        }
      }
      return '<tr><td>' + r[0] + statusHtml + '</td><td>' + r[1] + '</td><td>' + r[2] + '</td>' + domCell + '</tr>';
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

    return {
      filter: filterRows,
      setQuery: function (val) {
        searchEl.value = val || '';
        filterRows();
      }
    };
  }

  /* =========================================================
     3. GENERIC PRACTICE QUESTION GENERATOR (Reusable per track)
     ========================================================= */
  const LETTERS = ['A', 'B', 'C', 'D', 'E'];

  function isMultiQuestion(item) {
    return Boolean(item && Array.isArray(item.answer));
  }

  function getRequiredSelectCount(item) {
    if (!isMultiQuestion(item)) return 1;
    const n = Number(item.select);
    return Number.isInteger(n) && n >= 2 ? n : item.answer.length;
  }

  function isAnswerMatch(item, chosen) {
    if (!item || chosen === null || chosen === undefined) return false;
    if (isMultiQuestion(item)) {
      if (!Array.isArray(chosen)) return false;
      const expected = item.answer;
      if (chosen.length !== expected.length) return false;
      const seen = Object.create(null);
      for (let i = 0; i < chosen.length; i++) {
        const v = chosen[i];
        if (seen[v]) return false;
        seen[v] = true;
        if (expected.indexOf(v) === -1) return false;
      }
      return true;
    }
    return chosen === item.answer;
  }

  function formatAnswerLetters(origIndices, optOrder) {
    const arr = Array.isArray(origIndices) ? origIndices : (origIndices !== null && origIndices !== undefined ? [origIndices] : []);
    const positions = arr.map(function (origIdx) {
      const pos = Array.isArray(optOrder) ? optOrder.indexOf(origIdx) : origIdx;
      return pos >= 0 ? pos : origIdx;
    }).sort(function (a, b) { return a - b; });
    return positions.map(function (pos) { return LETTERS[pos] || '?'; }).join(', ');
  }

  function buildOptionOrder(item, shouldShuffle) {
    const len = item && Array.isArray(item.options) ? item.options.length : 4;
    const order = [];
    for (let i = 0; i < len; i++) order.push(i);
    return shouldShuffle ? shuffle(order) : order;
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

  function initQuiz(opts) {
    const bank = Array.isArray(opts.bank) ? opts.bank : [];
    const domainNums = Array.isArray(opts.domainNums) && opts.domainNums.length
      ? opts.domainNums
      : [1, 2, 3, 4, 5];
    const idPrefix = opts.idPrefix || '';
    const isStudy = Boolean(opts.isStudy);
    const scoresKey = opts.scoresKey || 'aif_c01_scores';
    const langKey = opts.langKey || 'aif_c01_lang';
    const domainSel = opts.domainSel;
    const taskSel = opts.taskSel || null;
    const domainsMeta = Array.isArray(opts.domainsMeta) ? opts.domainsMeta : [];
    const countSel = opts.countSel;
    const genBtn = opts.genBtn;
    const langEnBtn = opts.langEnBtn;
    const langIdBtn = opts.langIdBtn;
    const stage = opts.stage;
    const scoresEl = opts.scoresEl;
    const bankNote = opts.bankNote;

    if (!domainSel || !countSel || !genBtn || !stage) return null;

    const domainShort = { all: 'Semua' };
    const scoreKeysOrder = ['all'];
    const byDom = {};
    const byTask = Object.create(null);
    domainNums.forEach(function (n) {
      domainShort[n] = isStudy ? ('Bab ' + n) : ('D' + n);
      scoreKeysOrder.push(String(n));
      byDom[n] = 0;
    });
    bank.forEach(function (q) {
      if (q && q.task) {
        byTask[q.task] = (byTask[q.task] || 0) + 1;
      }
    });

    function buildTaskOptions(domVal, selectedTask) {
      if (!taskSel) return;
      const allTasks = [];
      domainsMeta.forEach(function (d) {
        if (domVal !== 'all' && String(d.n) !== String(domVal)) return;
        (Array.isArray(d.tasks) ? d.tasks : []).forEach(function (t) {
          allTasks.push({ code: t.c, title: t.t, dom: d.n });
        });
      });
      let html = '<option value="all">' + (domVal === 'all' ? 'Semua topik' : ('Semua topik Bab ' + esc(domVal))) + '</option>';
      allTasks.forEach(function (t) {
        const cnt = byTask[t.code] || 0;
        html += '<option value="' + esc(t.code) + '">' + esc(t.code) + ' · ' + esc(t.title) + ' (' + cnt + ')</option>';
      });
      taskSel.innerHTML = html;
      if (selectedTask && allTasks.some(function (t) { return t.code === selectedTask; })) {
        taskSel.value = selectedTask;
      } else {
        taskSel.value = 'all';
      }
    }

    if (taskSel) {
      buildTaskOptions(domainSel.value, 'all');
      domainSel.addEventListener('change', function () {
        buildTaskOptions(domainSel.value, 'all');
      });
    }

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
      taskFilter: 'all',
      isRetryMissed: false,
      items: [],
      optionOrders: [],      // per-item option index order (stable across EN/ID switch)
      index: 0,
      answers: [],           // chosen option index (number) or array of indices per item (or null)
      pendingMulti: [],      // in-progress selections for current multi-response item
      multiWarn: '',         // polite warning when user tries to pick > required
      phase: 'idle'          // 'idle' | 'active' | 'summary'
    };

    const stemId = idPrefix + 'quiz-stem';
    const peekId = idPrefix + 'quiz-peek-id';
    const fbId = idPrefix + 'quiz-feedback';
    const nextId = idPrefix + 'quiz-next';
    const checkId = idPrefix + 'quiz-check-multi';
    const countId = idPrefix + 'quiz-multi-count';
    const warnId = idPrefix + 'quiz-multi-warn';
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

    function orderUnseenFirst(pool) {
      if (typeof opts.getAttemptedIds !== 'function') return shuffle(pool);
      const seenSet = opts.getAttemptedIds() || {};
      const unseen = [];
      const seen = [];
      pool.forEach(function (q) {
        if (q && q.id && seenSet[q.id]) seen.push(q);
        else unseen.push(q);
      });
      return shuffle(unseen).concat(shuffle(seen));
    }

    function startQuiz(customItems, isRetry, focusStem) {
      const domVal = domainSel.value;
      const taskVal = taskSel ? taskSel.value : 'all';
      const countVal = countSel.value;
      let pool;

      if (Array.isArray(customItems) && customItems.length) {
        pool = shuffle(customItems);
      } else {
        pool = bank.slice();
        if (domVal !== 'all') {
          pool = pool.filter(function (q) { return String(q.domain) === domVal; });
        }
        if (taskVal && taskVal !== 'all') {
          pool = pool.filter(function (q) { return q.task === taskVal; });
        }
        pool = isStudy ? orderUnseenFirst(pool) : shuffle(pool);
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
      state.taskFilter = taskVal || 'all';
      state.isRetryMissed = Boolean(isRetry);
      state.items = pool;
      state.optionOrders = pool.map(function (it) {
        return buildOptionOrder(it, isStudy && isMultiQuestion(it));
      });
      state.index = 0;
      state.answers = new Array(pool.length).fill(null);
      state.pendingMulti = [];
      state.multiWarn = '';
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
          if (isAnswerMatch(state.items[i], state.answers[i])) correct++;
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
      const optOrder = state.optionOrders[state.index] || buildOptionOrder(item, false);
      const isMulti = isMultiQuestion(item);
      const reqCount = getRequiredSelectCount(item);
      const chosen = state.answers[state.index];
      const isAnswered = chosen !== null;
      const score = getScoreSoFar();
      const lang = state.lang;
      const total = state.items.length;
      const pctBar = Math.round(((state.index + (isAnswered ? 1 : 0)) / total) * 100);

      let html = '<div class="q-card" data-qid="' + esc(item.id || '') + '" data-qtype="' + (isMulti ? 'multi' : 'single') + '">';

      html += '<div class="q-meta">';
      html += '<div class="q-meta-left">';
      html += '<span class="q-prog">Soal ' + (state.index + 1) + ' / ' + total + '</span>';
      html += '<span class="q-badge">' + (isStudy ? ('Bab ' + item.domain + ' · Topik ' + esc(item.task)) : ('D' + item.domain + ' · Task ' + esc(item.task))) + '</span>';
      if (isMulti) {
        html += '<span class="q-badge q-badge-multi">Pilih ' + reqCount + '</span>';
      }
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

      if (isMulti) {
        const selectedArr = isAnswered ? (Array.isArray(chosen) ? chosen : []) : state.pendingMulti;
        html += '<div class="q-multi-bar">';
        html += '<span class="q-multi-hint">Pilih <b>' + reqCount + ' jawaban</b></span>';
        html += '<span class="q-multi-count" id="' + countId + '" aria-live="polite">Terpilih: <b>' + selectedArr.length + '/' + reqCount + '</b></span>';
        html += '</div>';
        html += '<p class="q-multi-warn" id="' + warnId + '" role="status" aria-live="polite"' + (state.multiWarn ? '' : ' hidden') + '>' + esc(state.multiWarn) + '</p>';

        html += '<div class="q-opts q-opts-multi" role="group" aria-labelledby="' + stemId + '">';
        optOrder.forEach(function (origIdx, pos) {
          const opt = item.options[origIdx];
          const optIdAttr = (item.id || ('q' + state.index)) + '-opt-' + origIdx;
          const isPicked = selectedArr.indexOf(origIdx) !== -1;
          const isKey = item.answer.indexOf(origIdx) !== -1;
          let cls = 'q-opt q-opt-multi';
          let statusTag = '';
          if (isAnswered) {
            if (isKey && isPicked) {
              cls += ' is-correct';
              statusTag = '<span class="q-opt-tag ok">Benar</span>';
            } else if (isKey && !isPicked) {
              cls += ' is-missed';
              statusTag = '<span class="q-opt-tag missed">Terlewat</span>';
            } else if (!isKey && isPicked) {
              cls += ' is-wrong';
              statusTag = '<span class="q-opt-tag err">' + (isStudy ? 'Jawabanmu' : 'Pilihanmu') + '</span>';
            }
          } else if (isPicked) {
            cls += ' is-selected';
          }
          html += '<label class="' + cls + '" data-opt="' + origIdx + '" data-opt-id="' + esc(optIdAttr) + '">';
          html += '<input type="checkbox" class="q-check" data-opt="' + origIdx + '" data-opt-id="' + esc(optIdAttr) + '"' +
            (isPicked ? ' checked' : '') + (isAnswered ? ' disabled' : '') + '>';
          html += '<span class="q-opt-letter">' + LETTERS[pos] + '</span>';
          html += '<span class="q-opt-body">';
          html += '<span class="q-opt-text">' + esc(opt[lang]) + '</span>';
          if (lang === 'en' && state.peekId) {
            html += '<span class="q-opt-sub">' + esc(opt.id) + '</span>';
          }
          html += '</span>';
          html += statusTag;
          html += '</label>';
        });
        html += '</div>';

        if (!isAnswered) {
          html += '<div class="q-multi-actions">';
          html += '<button type="button" class="q-btn primary q-check-btn" id="' + checkId + '"' +
            (selectedArr.length === reqCount ? '' : ' disabled') + '>Periksa jawaban</button>';
          html += '</div>';
        }
      } else {
        html += '<div class="q-opts" role="radiogroup" aria-labelledby="' + stemId + '">';
        optOrder.forEach(function (origIdx, pos) {
          const opt = item.options[origIdx];
          const optIdAttr = (item.id || ('q' + state.index)) + '-opt-' + origIdx;
          let cls = 'q-opt';
          let statusTag = '';
          if (isAnswered) {
            if (origIdx === item.answer) {
              cls += ' is-correct';
              statusTag = '<span class="q-opt-tag ok">Benar</span>';
            } else if (origIdx === chosen) {
              cls += ' is-wrong';
              statusTag = '<span class="q-opt-tag err">' + (isStudy ? 'Jawabanmu' : 'Pilihanmu') + '</span>';
            }
          }
          const checked = chosen === origIdx ? 'true' : 'false';
          html += '<button type="button" role="radio" aria-checked="' + checked + '" class="' + cls + '" data-opt="' + origIdx + '" data-opt-id="' + esc(optIdAttr) + '"' +
            (isAnswered ? ' disabled' : '') + '>';
          html += '<span class="q-opt-letter">' + LETTERS[pos] + '</span>';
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
      }

      if (isAnswered) {
        const isCorrect = isAnswerMatch(item, chosen);
        const correctLetters = formatAnswerLetters(item.answer, optOrder);
        html += '<div class="q-fb" id="' + fbId + '" aria-live="polite">';

        html += '<div class="q-verdict ' + (isCorrect ? 'ok' : 'err') + '">';
        if (isMulti) {
          html += isCorrect
            ? '<b>Benar!</b> Pilihan <b>' + esc(correctLetters) + '</b> tepat.'
            : '<b>Kurang tepat.</b> Jawaban yang benar adalah <b>' + esc(correctLetters) + '</b>. Semua ' + reqCount + ' pilihan benar harus terpilih.';
        } else {
          html += isCorrect
            ? '<b>Benar!</b> Pilihan ' + esc(correctLetters) + ' tepat.'
            : '<b>Kurang tepat.</b> Jawaban yang benar adalah <b>' + esc(correctLetters) + '</b>.';
        }
        html += '</div>';

        html += '<div class="q-exp-box">';
        html += '<h4>' + (isStudy
          ? (lang === 'en' ? 'Why the correct answer works' : 'Kenapa jawaban ini benar')
          : (lang === 'en' ? 'Why the correct answer works (EN)' : 'Kenapa jawaban ini benar (ID)')) + '</h4>';
        html += '<p>' + esc(item.why[lang]) + '</p>';
        html += '</div>';

        html += '<div class="q-exp-box">';
        if (isMulti) {
          html += '<h4>' + (lang === 'en' ? 'Breakdown of each option' : 'Rincian tiap pilihan') + '</h4>';
          html += '<ul class="q-wrong-list">';
          const pickedSet = Array.isArray(chosen) ? chosen : [];
          optOrder.forEach(function (origIdx, pos) {
            const opt = item.options[origIdx];
            const isKey = item.answer.indexOf(origIdx) !== -1;
            const isPicked = pickedSet.indexOf(origIdx) !== -1;
            if (isKey && isPicked) {
              html += '<li><b>' + LETTERS[pos] + '. ' + esc(opt[lang]) + '</b> — <span class="ok-txt">Benar (kamu pilih).</span></li>';
            } else if (isKey && !isPicked) {
              html += '<li><b>' + LETTERS[pos] + '. ' + esc(opt[lang]) + '</b> — <span class="missed-txt">Benar (terlewat, belum dipilih).</span></li>';
            } else if (!isKey && isPicked) {
              html += '<li><b>' + LETTERS[pos] + '. ' + esc(opt[lang]) + '</b> — <span class="err-txt">Salah (kamu pilih):</span> ' + esc(item.wrong[origIdx][lang]) + '</li>';
            } else {
              html += '<li><b>' + LETTERS[pos] + '. ' + esc(opt[lang]) + '</b> — ' + esc(item.wrong[origIdx][lang]) + '</li>';
            }
          });
          html += '</ul>';
        } else {
          html += '<h4>' + (isStudy
            ? (lang === 'en' ? 'Why the other options are wrong' : 'Kenapa opsi lain salah')
            : (lang === 'en' ? 'Why the other options are wrong (EN)' : 'Kenapa opsi lain salah (ID)')) + '</h4>';
          html += '<ul class="q-wrong-list">';
          optOrder.forEach(function (origIdx, pos) {
            if (origIdx === item.answer) return;
            const opt = item.options[origIdx];
            html += '<li><b>' + LETTERS[pos] + '. ' + esc(opt[lang]) + '</b> — ' + esc(item.wrong[origIdx][lang]) + '</li>';
          });
          html += '</ul>';
        }
        html += '</div>';

        html += '<div class="q-exp-box">';
        html += '<h4>' + (isStudy ? 'Kata kunci soal' : 'Kata kunci soal → arti → hubungannya') + '</h4>';
        html += '<div class="q-kw-list">';
        item.keywords.forEach(function (kw) {
          html += '<div class="q-kw-item">' +
            '<span class="q-kw-en">“' + esc(kw[0]) + '”</span>' +
            '<span class="q-kw-id">' + esc(kw[1]) + '</span>' +
            '<span class="q-kw-link">' + (isStudy ? esc(kw[2]) : ('→ ' + esc(kw[2]))) + '</span>' +
            '</div>';
        });
        html += '</div>';
        html += '</div>';

        html += '<div class="q-tip">';
        html += isStudy
          ? '<span class="q-tip-lbl">Jebakan ujian</span> ' + esc(item.tip[lang])
          : '<b>Pola ingat:</b> ' + esc(item.tip[lang]);
        if (isStudy && item.source) {
          html += ' <a class="study-trap-src" href="' + esc(item.source) + '" target="_blank" rel="noopener">Sumber</a>';
        }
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

      if (isMulti) {
        const checkboxes = Array.from(stage.querySelectorAll('.q-check'));
        const countEl = document.getElementById(countId);
        const warnEl = document.getElementById(warnId);
        const checkBtn = document.getElementById(checkId);

        checkboxes.forEach(function (cb) {
          cb.addEventListener('change', function () {
            if (state.answers[state.index] !== null) return;
            const origIdx = Number(cb.dataset.opt);
            const labelEl = cb.closest('.q-opt-multi');
            if (cb.checked) {
              if (state.pendingMulti.length >= reqCount) {
                cb.checked = false;
                state.multiWarn = 'Maksimal pilih ' + reqCount + ' jawaban. Hapus salah satu pilihan dulu kalau mau ganti.';
                if (warnEl) {
                  warnEl.textContent = state.multiWarn;
                  warnEl.hidden = false;
                }
                return;
              }
              if (state.pendingMulti.indexOf(origIdx) === -1) {
                state.pendingMulti.push(origIdx);
              }
              if (labelEl) labelEl.classList.add('is-selected');
            } else {
              state.pendingMulti = state.pendingMulti.filter(function (v) { return v !== origIdx; });
              if (labelEl) labelEl.classList.remove('is-selected');
            }
            state.multiWarn = '';
            if (warnEl) {
              warnEl.textContent = '';
              warnEl.hidden = true;
            }
            if (countEl) {
              countEl.innerHTML = 'Terpilih: <b>' + state.pendingMulti.length + '/' + reqCount + '</b>';
            }
            if (checkBtn) {
              checkBtn.disabled = state.pendingMulti.length !== reqCount;
            }
          });
        });

        if (checkBtn) {
          checkBtn.addEventListener('click', function () {
            if (state.answers[state.index] !== null) return;
            if (state.pendingMulti.length !== reqCount) return;
            const submitted = state.pendingMulti.slice();
            state.answers[state.index] = submitted;
            state.pendingMulti = [];
            state.multiWarn = '';
            if (typeof opts.onAnswer === 'function') {
              opts.onAnswer(item, isAnswerMatch(item, submitted), state.isRetryMissed);
            }
            renderStage();
            const nextBtn = document.getElementById(nextId);
            if (nextBtn) nextBtn.focus({ preventScroll: true });
          });
        }
      } else {
        const optBtns = Array.from(stage.querySelectorAll('.q-opt'));
        optBtns.forEach(function (btn, idx) {
          btn.addEventListener('click', function () {
            if (state.answers[state.index] !== null) return;
            const origIdx = Number(btn.dataset.opt);
            state.answers[state.index] = origIdx;
            if (typeof opts.onAnswer === 'function') {
              opts.onAnswer(item, isAnswerMatch(item, origIdx), state.isRetryMissed);
            }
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
      }

      const nextBtn = document.getElementById(nextId);
      if (nextBtn) {
        nextBtn.addEventListener('click', function () {
          if (state.index < state.items.length - 1) {
            state.index++;
            state.pendingMulti = [];
            state.multiWarn = '';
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
      if (!state.isRetryMissed && (!state.taskFilter || state.taskFilter === 'all')) {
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
        if (isAnswerMatch(item, state.answers[idx])) {
          domBreakdown[item.domain].ok++;
        } else {
          missed.push({ item: item, chosen: state.answers[idx], optOrder: state.optionOrders[idx] });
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
          html += '<span class="chip"><b>' + (isStudy ? ('Bab ' + d) : ('D' + d)) + '</b> <i>' + b.ok + '/' + b.total + ' benar</i></span>';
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
          const ord = m.optOrder || buildOptionOrder(it, false);
          const chosenArr = Array.isArray(m.chosen) ? m.chosen : (m.chosen !== null && m.chosen !== undefined ? [m.chosen] : []);
          const keyArr = Array.isArray(it.answer) ? it.answer : [it.answer];
          const chosenTxt = chosenArr.map(function (origIdx) {
            const pos = ord.indexOf(origIdx);
            return (LETTERS[pos >= 0 ? pos : origIdx] || '?') + '. ' + esc(it.options[origIdx][lang]);
          }).join('; ');
          const keyTxt = keyArr.map(function (origIdx) {
            const pos = ord.indexOf(origIdx);
            return (LETTERS[pos >= 0 ? pos : origIdx] || '?') + '. ' + esc(it.options[origIdx][lang]);
          }).join('; ');
          html += '<li>';
          html += '<div class="q-missed-head"><span class="q-badge">' + (isStudy ? ('Bab ' + it.domain + ' · Topik ' + esc(it.task)) : ('D' + it.domain + ' · Task ' + esc(it.task))) + '</span></div>';
          html += '<p class="q-missed-q">' + esc(it.q[lang]) + '</p>';
          html += '<p class="q-missed-ans"><span class="err-txt">Jawabanmu: ' + (chosenTxt || 'Belum dijawab') + '</span> · <span class="ok-txt">Benar: ' + keyTxt + '</span></p>';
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

    return {
      practiceTask: function (taskCode, focusStem) {
        const code = String(taskCode || '').trim();
        if (!code) return;
        const domPart = code.split('.')[0];
        if (domPart && Array.from(domainSel.options).some(function (o) { return o.value === domPart; })) {
          domainSel.value = domPart;
        } else {
          domainSel.value = 'all';
        }
        if (taskSel) {
          buildTaskOptions(domainSel.value, code);
        }
        if (Array.from(countSel.options).some(function (o) { return o.value === 'all'; })) {
          countSel.value = 'all';
        }
        startQuiz(null, false, Boolean(focusStem));
      },
      refreshScores: renderScores,
      resetView: function () {
        state.phase = 'idle';
        state.items = [];
        state.answers = [];
        renderScores();
        renderIdle();
      }
    };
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
      hasMap: function (trackId) { return Boolean(getMapData(trackId)); },
      registerMap: function (trackId, mapData) {
        if (!trackId) return;
        mapsByTrack[trackId] = mapData || null;
        if (renderedTrack === trackId) renderedTrack = null;
        syncNavButton();
      },
      syncNavButton: syncNavButton
    };
  }

  /* =========================================================
     5. REGISTRY-DRIVEN TRACK MANAGER & LAZY LOADER
     ========================================================= */
  const registry = window.TRACK_REGISTRY || null;
  const tracksRoot = document.getElementById('tracks-root');
  const navLinksEl = document.getElementById('nav');
  const navFallbackEl = document.getElementById('nav-track-fallback');

  const mindMapMgr = createMindMapManager({
    aif: window.MINDMAP || null
  });

  const trackState = Object.create(null); // key -> 'idle' | 'loading' | 'ready' | 'error'
  const trackMeta = Object.create(null);  // key -> { domains, hasQuestions, hasServices, prefix, isStudy }
  const studyControllers = Object.create(null); // key -> study controller
  const loadedScripts = Object.create(null);
  let aifInitialized = false;
  let lastActiveTrackKey = null;

  function renderStudyTopNav(el, domains, hasQuestions, hasServices, hasResources, hasPairs, hasChatbot) {
    if (!el || !Array.isArray(domains)) return;
    let html = '<a href="#ringkasan" data-study-nav="ringkasan">Ringkasan</a>';
    domains.forEach(function (d) {
      html += '<a href="#bab-' + d.n + '" data-study-nav="bab-' + d.n + '" title="Bab ' + d.n + ': ' + esc(d.idn) + '">Bab ' + d.n + '</a>';
    });
    if (hasQuestions) {
      html += '<a href="#latihan" data-study-nav="latihan">Latihan soal</a>';
      html += '<a href="#simulasi" data-study-nav="simulasi">Simulasi ujian</a>';
    }
    html += '<a href="#kartu" data-study-nav="kartu">Kartu ulang</a>';
    if (hasPairs) html += '<a href="#beda-tipis" data-study-nav="beda-tipis">Beda tipis</a>';
    if (hasChatbot) html += '<a href="#tutor" data-study-nav="tutor">Tutor AI</a>';
    html += '<a href="#kemajuan" data-study-nav="kemajuan">Kemajuan</a>';
    if (hasServices) html += '<a href="#layanan" data-study-nav="layanan">Kamus layanan</a>';
    if (hasResources) html += '<a href="#sumber" data-study-nav="sumber">Sumber belajar</a>';
    el.innerHTML = html;
  }

  function syncTopNavActiveRoute(routeView) {
    if (!navLinksEl) return;
    const links = navLinksEl.querySelectorAll('a[data-study-nav]');
    for (let i = 0; i < links.length; i++) {
      const isMatch = links[i].getAttribute('data-study-nav') === routeView;
      if (isMatch) links[i].setAttribute('aria-current', 'page');
      else links[i].removeAttribute('aria-current');
    }
  }

  function safeSetHash(nextHash, replace) {
    try {
      if (replace && window.history && typeof window.history.replaceState === 'function') {
        window.history.replaceState(null, '', nextHash || '#');
      } else {
        window.location.hash = nextHash;
      }
    } catch (e) {
      if (nextHash) window.location.hash = nextHash;
    }
  }

  function parseStudyHash(rawHash, maxBab) {
    const clean = String(rawHash || '').replace(/^#/, '');
    const qIdx = clean.indexOf('?');
    const base = (qIdx === -1 ? clean : clean.slice(0, qIdx)).trim();
    const qs = qIdx === -1 ? '' : clean.slice(qIdx + 1);
    let query = '';
    let taskParam = '';
    if (qs) {
      try {
        const params = new URLSearchParams(qs);
        query = params.get('q') || '';
        taskParam = params.get('task') || '';
      } catch (e) {
        const m = qs.match(/(?:^|&)q=([^&]*)/);
        if (m) query = decodeURIComponent(m[1].replace(/\+/g, ' '));
        const mt = qs.match(/(?:^|&)task=([^&]*)/);
        if (mt) taskParam = decodeURIComponent(mt[1].replace(/\+/g, ' '));
      }
    }

    if (!base || base === 'ringkasan') {
      return { view: 'ringkasan', babNum: null, taskCode: null, query: '' };
    }
    const babMatch = base.match(/^bab-(\d+)(?:\/([0-9.]+))?$/i);
    if (babMatch) {
      const n = parseInt(babMatch[1], 10);
      if (n >= 1 && n <= maxBab) {
        return { view: 'bab-' + n, babNum: n, taskCode: babMatch[2] || null, query: '' };
      }
    }
    const legacyDom = base.match(/^(?:[a-z]+-)?d(\d+)$/i);
    if (legacyDom) {
      const n = parseInt(legacyDom[1], 10);
      if (n >= 1 && n <= maxBab) {
        return { view: 'bab-' + n, babNum: n, taskCode: null, query: '' };
      }
    }
    if (/^(?:[a-z]+-)?latihan$/i.test(base)) {
      return { view: 'latihan', babNum: null, taskCode: taskParam || null, query: '' };
    }
    if (/^(?:[a-z]+-)?simulasi$/i.test(base)) {
      return { view: 'simulasi', babNum: null, taskCode: null, query: '' };
    }
    if (/^(?:[a-z]+-)?kartu$/i.test(base)) {
      return { view: 'kartu', babNum: null, taskCode: null, query: '' };
    }
    if (/^(?:[a-z]+-)?beda-tipis$/i.test(base)) {
      return { view: 'beda-tipis', babNum: null, taskCode: null, query: '' };
    }
    if (/^(?:[a-z]+-)?kemajuan$/i.test(base)) {
      return { view: 'kemajuan', babNum: null, taskCode: null, query: '' };
    }
    if (/^(?:[a-z]+-)?cetak$/i.test(base)) {
      return { view: 'cetak', babNum: null, taskCode: null, query: '' };
    }
    if (/^(?:[a-z]+-)?layanan$/i.test(base)) {
      return { view: 'layanan', babNum: null, taskCode: null, query: query };
    }
    if (/^(?:[a-z]+-)?sumber$/i.test(base)) {
      return { view: 'sumber', babNum: null, taskCode: null, query: '' };
    }
    if (/^(?:[a-z]+-)?(?:tutor|chatbot)$/i.test(base)) {
      return { view: 'tutor', babNum: null, taskCode: null, query: '' };
    }
    return { view: 'ringkasan', babNum: null, taskCode: null, query: '' };
  }

  function countAllTasks(domains) {
    let total = 0;
    if (!Array.isArray(domains)) return 0;
    domains.forEach(function (d) {
      if (Array.isArray(d.tasks)) total += d.tasks.length;
    });
    return total;
  }

  function renderStudyRingkasan(track, data, hasPairs) {
    const domains = Array.isArray(data.domains) ? data.domains : [];
    const totalTasks = countAllTasks(domains);
    const sim = track.sim;
    const facts = Array.isArray(data.examFacts) && data.examFacts.length
      ? data.examFacts.join(' · ').replace(/\{(total|scored|unscored|minutes|pass)\}/g, (_, key) => sim[key])
      : '';

    const weightSegs = domains.map(function (d, idx) {
      const num = parseInt(String(d.weight || '20'), 10) || 20;
      return '<a class="study-weight-seg" href="#bab-' + d.n + '" style="flex:' + num + ' 1 0%" data-seg-idx="' + (idx % 5) + '" aria-label="Bab ' + d.n + ': ' + esc(d.idn) + ', bobot ' + esc(d.weight || '') + '">' +
        '<span class="study-w-bab">Bab ' + d.n + '</span>' +
        '<span class="study-w-pct">' + esc(d.weight || '') + '</span>' +
      '</a>';
    }).join('');

    const babIndexRows = domains.map(function (d) {
      const tCount = Array.isArray(d.tasks) ? d.tasks.length : 0;
      return '<li>' +
        '<a class="study-index-link" href="#bab-' + d.n + '">' +
          '<span class="study-index-num">Bab ' + d.n + '</span>' +
          '<span class="study-index-title">' + esc(d.idn) + '</span>' +
          '<span class="study-index-meta">' +
            '<span class="study-index-weight">' + esc(d.weight || '') + '</span>' +
            '<span class="study-index-prog" data-index-count="' + d.n + '">0/' + tCount + '</span>' +
          '</span>' +
        '</a>' +
      '</li>';
    }).join('');

    const firstTaskHref = (domains[0] && Array.isArray(domains[0].tasks) && domains[0].tasks[0])
      ? '#bab-' + domains[0].n + '/' + esc(domains[0].tasks[0].c)
      : '#bab-1';

    return '<div class="study-content">' +
      '<p class="study-crumb">' + esc(track.level || 'Ujian') + ' / <span>' + esc(data.code || track.code) + '</span></p>' +
      '<h1>' + esc(data.name || track.name) + '</h1>' +
      (track.notice ? '<p class="study-facts"><strong>' + esc(track.notice.text) + '</strong></p>' : '') +
      (data.audience ? '<p class="study-lead">' + esc(data.audience) + '</p>' : '') +
      (facts ? '<p class="study-facts">' + esc(facts) + '</p>' : '') +
      '<section class="study-weight-section" aria-labelledby="study-weight-heading-' + esc(track.key) + '">' +
        '<h2 class="study-section-label" id="study-weight-heading-' + esc(track.key) + '">Porsi bab dalam ujian</h2>' +
        '<div class="study-weight-bar" role="group" aria-label="Proporsi bobot tiap bab">' + weightSegs + '</div>' +
        '<ol class="study-bab-index">' + babIndexRows + '</ol>' +
        (data.story ? '<p class="study-story">' + esc(data.story) + '</p>' : '') +
      '</section>' +
      '<section class="study-progress-section" aria-label="Progres belajar">' +
        '<p class="study-progress-text" data-study-progress-text>0 dari ' + totalTasks + ' topik sudah ditandai paham</p>' +
        '<div class="study-progress-track" aria-hidden="true"><div class="study-progress-fill" data-study-progress-fill style="width:0%"></div></div>' +
        '<div class="study-actions">' +
          '<a class="study-btn primary" data-study-continue href="' + firstTaskHref + '">Lanjutkan belajar</a>' +
          '<a class="study-btn" href="#latihan">Latihan soal</a>' +
          '<a class="study-btn" href="#simulasi">Simulasi ujian</a>' +
          (track && track.chatbotRag ? '<a class="study-btn" href="#tutor">Tutor AI (RAG)</a>' : '') +
        '</div>' +
      '</section>' +
      '<section class="study-guide-section" aria-labelledby="study-guide-heading-' + esc(track.key) + '">' +
        '<h2 class="study-section-label" id="study-guide-heading-' + esc(track.key) + '">Cara belajar yang disarankan</h2>' +
        '<ol class="study-guide-list">' +
          '<li><b>Baca bab &amp; tandai paham</b> — baca materi per bab, lalu klik <i>Tandai sudah paham</i> di setiap topik.</li>' +
          '<li><b>Latihan soal per topik</b> — uji pemahaman lewat <a href="#latihan">Latihan soal</a> dan fokus ke topik yang masih keliru.</li>' +
          (hasPairs
            ? '<li><b>Kartu ulang harian &amp; beda tipis</b> — ulang <a href="#kartu">Kartu ulang</a> tiap hari dan latih pasangan <a href="#beda-tipis">Beda tipis</a> biar konsep mirip tidak tertukar.</li>'
            : '<li><b>Kartu ulang harian</b> — buka <a href="#kartu">Kartu ulang</a> tiap hari untuk mengingat fungsi layanan.</li>') +
          '<li><b>Simulasi ujian saat siap</b> — coba ' + sim.total + ' soal dalam ' + sim.minutes + ' menit di <a href="#simulasi">Simulasi ujian</a>, lalu cek peta kelemahan di <a href="#kemajuan">Kemajuan</a>.</li>' +
          (track && track.chatbotRag
            ? '<li><b>Tanya Tutor AI (RAG)</b> — pakai API key AI milikmu sendiri di <a href="#tutor">Tutor AI</a> untuk menanyakan konsep ' + esc(data.code || track.code) + ' langsung berdasarkan materi bab, kamus, dan beda tipis.</li>'
            : '') +
        '</ol>' +
      '</section>' +
    '</div>';
  }

  function cleanStudyNoteHtml(str) {
    return String(str || '')
      .replace(/[↺←→↓]\s*/g, '')
      .replace(/<b>\s*<\/b>/g, '')
      .trim();
  }

  function buildStudyConnSentence(d) {
    const clean = function (s) {
      return String(s || '')
        .replace(/<\/?b>/gi, '')
        .replace(/[↺←→↓]\s*/g, '')
        .replace(/\bDomain\s+(\d+)/g, 'Bab $1')
        .trim()
        .replace(/\.$/, '');
    };
    const fromTxt = clean(d.from);
    const nextTxt = clean(d.next);
    if (!fromTxt && !nextTxt) return '';
    if (!nextTxt) return fromTxt + '.';
    if (!fromTxt || /^titik awal/i.test(fromTxt)) {
      const nextClause = /^kembali ke/i.test(nextTxt)
        ? nextTxt.charAt(0).toLowerCase() + nextTxt.slice(1)
        : 'lanjut ke ' + nextTxt;
      return 'Ini titik awal tanpa prasyarat; setelah bab ini kamu ' + nextClause + '.';
    }
    const nextClause = /^kembali ke/i.test(nextTxt)
      ? nextTxt.charAt(0).toLowerCase() + nextTxt.slice(1)
      : 'lalu berlanjut ke ' + nextTxt;
    return 'Melanjutkan ' + fromTxt + '; ' + nextClause + '.';
  }

  function renderStudyNest(nest, title) {
    if (!Array.isArray(nest) || !nest.length) return '';
    let inner = '';
    for (let i = nest.length - 1; i >= 0; i--) {
      const isLast = i === nest.length - 1;
      inner = '<div class="study-outline-level' + (isLast ? ' is-leaf' : '') + '">' +
        '<div class="study-outline-row">' +
          '<span class="study-outline-term">' + nest[i][0] + '</span>' +
          '<span class="study-outline-desc">' + nest[i][1] + '</span>' +
        '</div>' +
        inner +
      '</div>';
    }
    return '<figure class="study-diagram study-outline">' +
      '<figcaption class="study-diagram-title">' + esc(title || 'Hubungan AI, ML, Deep Learning, GenAI, dan Agentic AI') + '</figcaption>' +
      '<div class="study-outline-tree">' + inner + '</div>' +
    '</figure>';
  }

  function renderStudyFlow(f) {
    const steps = Array.isArray(f.s) ? f.s : [];
    const cols = steps.length <= 5 ? steps.length : Math.ceil(steps.length / 2);
    const items = steps.map(function (s, idx) {
      return '<li class="study-step">' +
        '<span class="study-step-num" aria-hidden="true">' + (idx + 1) + '</span>' +
        '<div class="study-step-body">' +
          '<span class="study-step-title">' + s[0] + '</span>' +
          '<span class="study-step-desc">' + s[1] + '</span>' +
        '</div>' +
      '</li>';
    }).join('');
    const noteHtml = f.lp ? '<p class="study-diagram-note">' + cleanStudyNoteHtml(f.lp) + '</p>' : '';
    return '<figure class="study-diagram study-flow">' +
      '<figcaption class="study-diagram-title">' + cleanStudyNoteHtml(f.t) + '</figcaption>' +
      '<ol class="study-steps" style="--step-cols:' + cols + '">' + items + '</ol>' +
      noteHtml +
    '</figure>';
  }

  function renderStudyPager(domains, idx) {
    const prev = idx > 0 ? domains[idx - 1] : null;
    const next = idx < domains.length - 1 ? domains[idx + 1] : null;
    const prevHtml = prev
      ? '<a class="study-pager-link prev" href="#bab-' + prev.n + '">' +
          '<span class="study-pager-dir">← Bab sebelumnya</span>' +
          '<span class="study-pager-name">Bab ' + prev.n + ' · ' + esc(prev.idn) + '</span>' +
        '</a>'
      : '<a class="study-pager-link prev" href="#ringkasan">' +
          '<span class="study-pager-dir">← Bab sebelumnya</span>' +
          '<span class="study-pager-name">Ringkasan ujian</span>' +
        '</a>';
    const nextHtml = next
      ? '<a class="study-pager-link next" href="#bab-' + next.n + '">' +
          '<span class="study-pager-dir">Bab berikutnya →</span>' +
          '<span class="study-pager-name">Bab ' + next.n + ' · ' + esc(next.idn) + '</span>' +
        '</a>'
      : '<a class="study-pager-link next" href="#latihan">' +
          '<span class="study-pager-dir">Bab berikutnya →</span>' +
          '<span class="study-pager-name">Latihan soal</span>' +
        '</a>';
    return '<nav class="study-pager" aria-label="Navigasi antar bab">' + prevHtml + nextHtml + '</nav>';
  }

  function highlightFirstTerm(html) {
    let done = false;
    return String(html || '').replace(/<b>([^<]{2,28})<\/b>/, function (m, inner) {
      if (done) return m;
      done = true;
      return '<mark class="study-hl">' + inner + '</mark>';
    });
  }

  function renderStudyLessons(track, d, statusLookup) {
    const tasks = Array.isArray(d.tasks) ? d.tasks : [];
    const hasRich = tasks.length > 0 && typeof tasks[0] === 'object' && Array.isArray(tasks[0].p);
    if (!hasRich) {
      return '<div class="study-content"><p class="study-lead">Materi Bab ' + d.n + ' sedang disiapkan.</p></div>';
    }

    return '<div class="study-lessons">' + tasks.map(function (t) {
      const taskId = 'study-' + esc(track.key) + '-task-' + esc(String(t.c).replace(/[^a-z0-9]+/gi, '-'));
      const bulletsHtml = t.p.map(function (line, i) {
        return '<li>' + (i === 0 ? highlightFirstTerm(line) : line) + '</li>';
      }).join('');

      const kwItems = Array.isArray(t.k) && t.k.length
        ? '<div class="study-lesson-block">' +
            '<h3 class="study-subhead">Kata kunci soal</h3>' +
            '<dl class="study-kw-list">' +
              t.k.map(function (pair) {
                const phrase = Array.isArray(pair) ? pair[0] : String(pair);
                const meaning = Array.isArray(pair)
                  ? String(pair[1] || '').replace(/^→\s*/, '')
                  : '';
                return '<div class="study-kw-row"><dt>' + phrase + '</dt><dd>' + meaning + '</dd></div>';
              }).join('') +
            '</dl>' +
          '</div>'
        : '';

      const trapsItems = Array.isArray(t.traps) && t.traps.length
        ? '<div class="study-lesson-block study-traps-block">' +
            '<h3 class="study-subhead">Jebakan ujian</h3>' +
            '<ul class="study-traps-list">' +
              t.traps.slice(0, 5).map(function (tr) {
                const srcHtml = tr.url
                  ? ' <a class="study-trap-src" href="' + esc(tr.url) + '" target="_blank" rel="noopener">Sumber</a>'
                  : '';
                return '<li class="study-trap-item" data-trap-id="' + esc(tr.id || '') + '">' +
                  '<p class="study-trap-id">' + esc(tr.id_text || '') + '</p>' +
                  '<p class="study-trap-en">' + esc(tr.en || '') + srcHtml + '</p>' +
                '</li>';
              }).join('') +
            '</ul>' +
          '</div>'
        : '';

      const svcItems = Array.isArray(t.s) && t.s.length
        ? '<div class="study-lesson-block">' +
            '<h3 class="study-subhead">Layanan terkait</h3>' +
            '<p class="study-svc-line">' +
              t.s.map(function (svc) {
                const name = String(svc);
                const st = statusLookup ? statusLookup[name.trim().toLowerCase()] : null;
                const badgeHtml = st
                  ? ' <span class="study-status-inline is-' + esc(st.type) + '"' + (st.note ? ' title="' + esc(st.note) + '"' : '') + '>(' + esc(st.label) + ')</span>'
                  : '';
                return '<a class="study-svc-link" href="#layanan?q=' + encodeURIComponent(name) + '" data-svc="' + esc(name) + '">' + esc(name) + '</a>' + badgeHtml;
              }).join(', ') +
            '</p>' +
          '</div>'
        : '';

      return '<article class="study-lesson" id="' + taskId + '" data-task-article="' + esc(t.c) + '">' +
        '<header class="study-lesson-head">' +
          '<h2><span class="study-lesson-num">' + esc(t.c) + '</span> ' + esc(t.t) + '</h2>' +
          (t.d ? '<p class="study-lesson-sub">' + esc(t.d) + '</p>' : '') +
        '</header>' +
        '<ul class="study-lesson-bullets">' + bulletsHtml + '</ul>' +
        kwItems +
        trapsItems +
        svcItems +
        '<div class="study-lesson-foot">' +
          '<button type="button" class="study-done-btn" data-done-task="' + esc(t.c) + '" aria-pressed="false">Tandai sudah paham</button>' +
        '</div>' +
      '</article>';
    }).join('') + '</div>';
  }

  function renderStudyBab(track, data, d, idx, statusLookup) {
    const domains = Array.isArray(data.domains) ? data.domains : [];
    const connSentence = buildStudyConnSentence(d);
    const diagramsHtml =
      (d.nest ? renderStudyNest(d.nest, d.nestTitle) : '') +
      (Array.isArray(d.flows) ? d.flows.map(renderStudyFlow).join('') : '');
    const lessonsHtml = renderStudyLessons(track, d, statusLookup);

    return '<div class="study-bab">' +
      '<header class="study-content study-bab-head">' +
        '<p class="study-kicker">Bab ' + d.n + (d.weight ? ' · ' + esc(d.weight) + ' bobot ujian' : '') + '</p>' +
        '<h1>' + esc(d.idn) + '</h1>' +
        (d.name ? '<p class="study-bab-en">' + esc(d.name) + '</p>' : '') +
        (d.intro ? '<p class="study-lead">' + esc(d.intro) + '</p>' : '') +
        (connSentence ? '<p class="study-conn">' + esc(connSentence) + '</p>' : '') +
      '</header>' +
      (diagramsHtml ? '<div class="study-diagrams">' + diagramsHtml + '</div>' : '') +
      lessonsHtml +
      renderStudyPager(domains, idx) +
    '</div>';
  }

  const STUDY_RESOURCE_GROUPS = [
    'Resmi',
    'Kursus gratis',
    'Dokumentasi',
    'Whitepaper',
    'Video',
    'Latihan soal resmi'
  ];

  function renderStudyResourcesView(data, resources) {
    if (!Array.isArray(resources) || !resources.length) return '';
    const grouped = Object.create(null);
    resources.forEach(function (item) {
      if (!item || !item.title || !item.url) return;
      const g = item.type || 'Dokumentasi';
      if (!grouped[g]) grouped[g] = [];
      grouped[g].push(item);
    });
    const order = STUDY_RESOURCE_GROUPS.slice();
    Object.keys(grouped).forEach(function (k) {
      if (order.indexOf(k) === -1) order.push(k);
    });
    const groupsHtml = order.map(function (groupName) {
      const list = grouped[groupName];
      if (!list || !list.length) return '';
      const itemsHtml = list.map(function (item) {
        return '<li class="study-res-item" data-res-id="' + esc(item.id || '') + '">' +
          '<div class="study-res-top">' +
            '<a class="study-res-link" href="' + esc(item.url) + '" target="_blank" rel="noopener">' + esc(item.title) + '</a>' +
            (item.tasks ? '<span class="study-res-tasks">' + esc(item.tasks) + '</span>' : '') +
          '</div>' +
          (item.why ? '<p class="study-res-why">' + esc(item.why) + '</p>' : '') +
        '</li>';
      }).join('');
      return '<section class="study-res-group">' +
        '<h2 class="study-res-group-title">' + esc(groupName) + ' <span class="study-res-count">(' + list.length + ')</span></h2>' +
        '<ul class="study-res-list">' + itemsHtml + '</ul>' +
      '</section>';
    }).join('');

    return '<section class="study-view study-resources-view" data-view="sumber" hidden>' +
      '<div class="study-content">' +
        '<header class="study-res-head">' +
          '<p class="study-kicker">Sumber · ' + esc(data.code) + '</p>' +
          '<h1>Sumber belajar gratis</h1>' +
          '<p class="study-res-note">Gunakan bagian gratis dari setiap sumber. AWS Skill Builder memerlukan akun gratis.</p>' +
        '</header>' +
        groupsHtml +
      '</div>' +
    '</section>';
  }

  function renderStudyTrack(track, container, data, questions, services, mindmapData) {
    if (!container || !data || !Array.isArray(data.domains)) return false;
    const prefix = track.key + '-';
    const domains = data.domains;
    const resources = Array.isArray(data.resources) ? data.resources : [];
    if (mindMapMgr && mindmapData) {
      mindMapMgr.registerMap(track.key, mindmapData);
    }
    const hasMindMap = Boolean(mindMapMgr && mindMapMgr.hasMap(track.key));
    const sidebarId = 'study-sidebar-' + track.key;

    container.classList.add('is-study');
    container.classList.remove('even-doms');

    const tocBabsHtml = domains.map(function (d) {
      const tasks = Array.isArray(d.tasks) ? d.tasks : [];
      const tasksListId = 'study-toc-tasks-' + track.key + '-' + d.n;
      const taskItems = tasks.map(function (t) {
        return '<li>' +
          '<a class="study-toc-task" href="#bab-' + d.n + '/' + esc(t.c) + '" data-route="bab-' + d.n + '" data-task="' + esc(t.c) + '">' +
            '<span class="study-toc-check" aria-hidden="true"></span>' +
            '<span class="study-toc-code">' + esc(t.c) + '</span>' +
            '<span class="study-toc-title">' + esc(t.t) + '</span>' +
          '</a>' +
        '</li>';
      }).join('');

      return '<div class="study-toc-bab" data-bab="' + d.n + '">' +
        '<div class="study-toc-bab-row">' +
          '<a class="study-toc-link study-toc-bab-link" href="#bab-' + d.n + '" data-route="bab-' + d.n + '">' +
            '<span class="study-toc-bab-label">Bab ' + d.n + ' · ' + esc(d.idn) + '</span>' +
            '<span class="study-toc-count" data-bab-count="' + d.n + '">0/' + tasks.length + '</span>' +
          '</a>' +
          '<button type="button" class="study-toc-exp" aria-expanded="false" aria-controls="' + tasksListId + '" aria-label="Buka atau tutup daftar topik Bab ' + d.n + '">' +
            '<span class="study-toc-exp-icon" aria-hidden="true">+</span>' +
          '</button>' +
        '</div>' +
        '<ul class="study-toc-tasks" id="' + tasksListId + '" hidden>' + taskItems + '</ul>' +
      '</div>';
    }).join('');

    const statusLookup = buildServiceStatusLookup(services);

    const babViewsHtml = domains.map(function (d, idx) {
      return '<section class="study-view" data-view="bab-' + d.n + '" hidden>' +
        renderStudyBab(track, data, d, idx, statusLookup) +
      '</section>';
    }).join('');

    let quizViewHtml = '';
    if (questions.length > 0) {
      const domOpts = domains.map(function (d) {
        return '<option value="' + d.n + '">Bab ' + d.n + ' · ' + esc(d.idn) + '</option>';
      }).join('');
      quizViewHtml =
        '<section class="study-view study-quiz-view" data-view="latihan" hidden>' +
          '<div class="study-content study-content-wide">' +
            '<div class="q-head">' +
              '<div>' +
                '<p class="study-kicker">Latihan · ' + esc(data.code) + '</p>' +
                '<h1>Latihan soal</h1>' +
                '<p class="q-lead">Uji pemahaman ala ujian ' + esc(data.code) + ' tanpa API berbayar. Setiap soal dilengkapi alasan jawaban benar, kenapa opsi lain salah, kata kunci pemicu, dan catatan ujian dalam bahasa Inggris maupun Indonesia.</p>' +
              '</div>' +
              '<span class="q-bank-note" id="' + prefix + 'quiz-bank-count"></span>' +
            '</div>' +
            '<div class="q-scores" id="' + prefix + 'quiz-scores" hidden></div>' +
            '<div class="q-controls">' +
              '<div class="q-field">' +
                '<label for="' + prefix + 'quiz-domain">Bab</label>' +
                '<select class="q-select" id="' + prefix + 'quiz-domain">' +
                  '<option value="all">Semua bab</option>' +
                  domOpts +
                '</select>' +
              '</div>' +
              '<div class="q-field">' +
                '<label for="' + prefix + 'quiz-task">Topik</label>' +
                '<select class="q-select" id="' + prefix + 'quiz-task">' +
                  '<option value="all">Semua topik</option>' +
                '</select>' +
              '</div>' +
              '<div class="q-field small">' +
                '<label for="' + prefix + 'quiz-count">Jumlah soal</label>' +
                '<select class="q-select" id="' + prefix + 'quiz-count">' +
                  '<option value="5">5 soal</option>' +
                  '<option value="10" selected>10 soal</option>' +
                  '<option value="20">20 soal</option>' +
                  '<option value="all">Semua</option>' +
                '</select>' +
              '</div>' +
              '<div class="q-field small">' +
                '<span class="q-flbl" id="' + prefix + 'quiz-lang-lbl">Bahasa soal</span>' +
                '<div class="q-lang-group" id="' + prefix + 'quiz-lang" role="group" aria-labelledby="' + prefix + 'quiz-lang-lbl">' +
                  '<button type="button" class="q-lang-btn is-active" id="' + prefix + 'quiz-lang-en" aria-pressed="true">EN</button>' +
                  '<button type="button" class="q-lang-btn" id="' + prefix + 'quiz-lang-id" aria-pressed="false">ID</button>' +
                '</div>' +
              '</div>' +
              '<div>' +
                '<button type="button" class="q-btn primary" id="' + prefix + 'quiz-generate">Generate soal</button>' +
              '</div>' +
            '</div>' +
            '<div id="' + prefix + 'quiz-stage"></div>' +
          '</div>' +
        '</section>';
    }

    const simulasiViewHtml = questions.length > 0
      ? '<section class="study-view study-sim-view" data-view="simulasi" id="' + prefix + 'simulasi-view" hidden></section>'
      : '';
    const kartuViewHtml = '<section class="study-view study-kartu-view" data-view="kartu" id="' + prefix + 'kartu-view" hidden></section>';
    const bedaTipisPairs = (window.STUDY_BEDA_TIPIS && Array.isArray(window.STUDY_BEDA_TIPIS[track.key]))
      ? window.STUDY_BEDA_TIPIS[track.key]
      : [];
    const bedaTipisViewHtml = bedaTipisPairs.length
      ? '<section class="study-view study-bt-view" data-view="beda-tipis" id="' + prefix + 'beda-tipis-view" hidden></section>'
      : '';
    const kemajuanViewHtml = '<section class="study-view study-kem-view" data-view="kemajuan" id="' + prefix + 'kemajuan-view" hidden></section>';
    const cetakViewHtml = '<section class="study-view study-print-view" data-view="cetak" id="' + prefix + 'cetak-view" hidden></section>';
    const hasChatbot = Boolean(track && track.chatbotRag === true);
    const tutorViewHtml = '<section class="study-view study-chat-view" data-view="tutor" id="' + prefix + 'tutor-view" hidden></section>';

    let dictViewHtml = '';
    if (services.length > 0) {
      const placeholder = track.searchPlaceholder || 'contoh: S3, IAM, VPC';
      dictViewHtml =
        '<section class="study-view study-dict-view" data-view="layanan" hidden>' +
          '<div class="study-content study-content-wide">' +
            '<div class="study-dict-head">' +
              '<p class="study-kicker">Kamus · ' + esc(data.code) + '</p>' +
              '<h1>Kamus layanan AWS</h1>' +
              '<p class="study-lead">Cari nama layanan, fungsi singkat, atau kata kunci yang sering muncul di soal.</p>' +
            '</div>' +
            '<div class="study-dict-search-wrap">' +
              '<label class="sr-only" for="' + prefix + 'q">Cari layanan, fungsi, atau kata kunci</label>' +
              '<div class="study-dict-search-row">' +
                '<input id="' + prefix + 'q" class="dict-search" type="search" placeholder="' + esc(placeholder) + '">' +
                '<button type="button" class="study-dict-clear" id="' + prefix + 'q-clear" hidden>Hapus filter</button>' +
              '</div>' +
            '</div>' +
            '<div class="study-table-wrap">' +
              '<table class="stack study-dict-table" id="' + prefix + 'svc">' +
                '<thead><tr><th>Layanan</th><th>Fungsinya</th><th>Kata kunci di soal</th><th>Bab</th></tr></thead>' +
                '<tbody></tbody>' +
              '</table>' +
            '</div>' +
            '<p id="' + prefix + 'none" class="dict-none" hidden>Tidak ada layanan yang cocok. Coba kata kunci lain atau hapus filter.</p>' +
          '</div>' +
        '</section>';
    }

    const resourcesViewHtml = renderStudyResourcesView(data, resources);

    container.innerHTML =
      '<div class="study-shell">' +
        '<div class="study-mobile-bar">' +
          '<button type="button" class="study-toc-open" aria-expanded="false" aria-controls="' + sidebarId + '">Daftar isi</button>' +
          '<span class="study-mobile-loc" data-study-loc>Ringkasan ujian</span>' +
        '</div>' +
        '<div class="study-backdrop" hidden></div>' +
        '<aside class="study-sidebar" id="' + sidebarId + '" aria-label="Daftar isi">' +
          '<div class="study-sidebar-head">' +
            '<h2 class="study-sidebar-title">Daftar isi</h2>' +
            '<button type="button" class="study-sidebar-close" aria-label="Tutup daftar isi">Tutup</button>' +
          '</div>' +
          '<nav class="study-toc" aria-label="Navigasi materi">' +
            '<a class="study-toc-link" href="#ringkasan" data-route="ringkasan">Ringkasan ujian</a>' +
            '<div class="study-toc-babs">' + tocBabsHtml + '</div>' +
            '<hr class="study-toc-sep">' +
            (questions.length > 0 ? '<a class="study-toc-link" href="#latihan" data-route="latihan">Latihan soal</a>' : '') +
            (questions.length > 0 ? '<a class="study-toc-link" href="#simulasi" data-route="simulasi">Simulasi ujian</a>' : '') +
            '<a class="study-toc-link study-toc-kartu" href="#kartu" data-route="kartu"><span>Kartu ulang</span> <span class="study-toc-due" data-kartu-due-badge>(0)</span></a>' +
            (bedaTipisPairs.length ? '<a class="study-toc-link" href="#beda-tipis" data-route="beda-tipis">Beda tipis</a>' : '') +
            '<a class="study-toc-link study-toc-tutor' + (hasChatbot ? '' : ' is-locked-track') + '" href="#tutor" data-route="tutor"><span>Tutor AI</span> <span class="study-toc-pill' + (hasChatbot ? '' : ' is-muted') + '">' + (hasChatbot ? 'RAG' : 'Practitioner') + '</span></a>' +
            '<a class="study-toc-link" href="#kemajuan" data-route="kemajuan">Kemajuan</a>' +
            (services.length > 0 ? '<a class="study-toc-link" href="#layanan" data-route="layanan">Kamus layanan</a>' : '') +
            (resources.length > 0 ? '<a class="study-toc-link" href="#sumber" data-route="sumber">Sumber belajar gratis</a>' : '') +
            (hasMindMap ? '<button type="button" class="study-toc-action" data-open-mindmap>Mind map</button>' : '') +
          '</nav>' +
        '</aside>' +
        '<main class="study-main">' +
          '<div class="study-guest-strip" role="note">' +
            '<span class="study-guest-strip-badge">Mode Tamu</span>' +
            '<span class="study-guest-strip-text">' +
              (hasChatbot
                ? 'Materi Practitioner bebas dibaca, tapi Tutor AI (RAG) dibatasi 5 tanya/hari tanpa riwayat &amp; API key sesi saja.'
                : 'Kamu sedang memakai mode tamu. Masuk untuk membuka akses penuh Tutor AI (RAG) di jalur Practitioner.') +
            '</span>' +
            '<button type="button" class="study-guest-strip-btn" data-open-auth="login">Masuk / Daftar</button>' +
          '</div>' +
          '<section class="study-view" data-view="ringkasan">' +
            renderStudyRingkasan(track, data, bedaTipisPairs.length > 0) +
          '</section>' +
          babViewsHtml +
          quizViewHtml +
          simulasiViewHtml +
          kartuViewHtml +
          bedaTipisViewHtml +
          tutorViewHtml +
          kemajuanViewHtml +
          cetakViewHtml +
          dictViewHtml +
          resourcesViewHtml +
          '<div class="study-track-footer">' +
            '<p>Materi ' + esc(data.code) + ' disusun dari daftar topik resmi ujian ' + esc(data.name) + ' (exam guide). Cek dokumentasi AWS untuk detail terbaru.</p>' +
          '</div>' +
        '</main>' +
        (hasChatbot ? '<a class="study-chat-fab" href="#tutor" data-study-chat-fab aria-label="Buka Tutor AI RAG ' + esc(data.code) + '"><span class="study-chat-fab-dot" aria-hidden="true"></span>Tutor AI · RAG</a>' : '') +
      '</div>';

    const studyKey = track.studyKey || (track.key + '_study_v1');

    let kemCtrl = null;
    let kartuCtrl = null;
    let btCtrl = null;
    let cetakCtrl = null;
    let chatCtrl = null;

    // Wire Quiz
    let quizCtrl = null;
    if (questions.length > 0) {
      quizCtrl = initQuiz({
        bank: questions,
        domainNums: domains.map(function (d) { return d.n; }),
        domainsMeta: domains,
        idPrefix: prefix,
        isStudy: true,
        scoresKey: track.scoresKey || (track.key + '_scores'),
        langKey: track.langKey || (track.key + '_lang'),
        domainSel: document.getElementById(prefix + 'quiz-domain'),
        taskSel: document.getElementById(prefix + 'quiz-task'),
        countSel: document.getElementById(prefix + 'quiz-count'),
        genBtn: document.getElementById(prefix + 'quiz-generate'),
        langEnBtn: document.getElementById(prefix + 'quiz-lang-en'),
        langIdBtn: document.getElementById(prefix + 'quiz-lang-id'),
        stage: document.getElementById(prefix + 'quiz-stage'),
        scoresEl: document.getElementById(prefix + 'quiz-scores'),
        bankNote: document.getElementById(prefix + 'quiz-bank-count'),
        getAttemptedIds: function () {
          if (!window.StudyStorage) return {};
          const st = window.StudyStorage.load(studyKey, data.code);
          return (st && st.attempts) || {};
        },
        onAnswer: function (item, isCorrect, isRetry) {
          if (window.StudyStorage && item && item.id) {
            window.StudyStorage.recordAttempt(studyKey, data.code, item.id, item.task, isCorrect, isRetry, 'quiz');
          }
          if (kemCtrl) kemCtrl.refresh();
        }
      });
    }

    // Wire Simulasi
    let simCtrl = null;
    if (questions.length > 0 && window.StudyFeatures && typeof window.StudyFeatures.initSimulasiView === 'function') {
      simCtrl = window.StudyFeatures.initSimulasiView({
        container: document.getElementById(prefix + 'simulasi-view'),
        track: track,
        data: data,
        questions: questions,
        onUpdate: function () {
          if (kemCtrl) kemCtrl.refresh();
        }
      });
    }

    // Wire Dictionary
    let dictCtrl = null;
    if (services.length > 0) {
      const searchEl = document.getElementById(prefix + 'q');
      const clearEl = document.getElementById(prefix + 'q-clear');
      dictCtrl = initDictionary({
        tbodyEl: document.querySelector('#' + prefix + 'svc tbody'),
        searchEl: searchEl,
        noneEl: document.getElementById(prefix + 'none'),
        services: services,
        isStudy: true
      });
      if (searchEl && clearEl) {
        function syncClear() {
          clearEl.hidden = !searchEl.value.trim();
        }
        searchEl.addEventListener('input', syncClear);
        clearEl.addEventListener('click', function () {
          if (dictCtrl) dictCtrl.setQuery('');
          syncClear();
          searchEl.focus();
        });
        syncClear();
      }
    }

    // Wire Drawer & Collapsible TOC
    const sidebarEl = container.querySelector('.study-sidebar');
    const backdropEl = container.querySelector('.study-backdrop');
    const openBtn = container.querySelector('.study-toc-open');
    const closeBtn = container.querySelector('.study-sidebar-close');
    const mobileLocEl = container.querySelector('[data-study-loc]');
    const mmBtn = container.querySelector('[data-open-mindmap]');
    let drawerOpen = false;

    function setDrawer(open) {
      drawerOpen = Boolean(open);
      if (sidebarEl) sidebarEl.classList.toggle('is-open', drawerOpen);
      if (backdropEl) backdropEl.hidden = !drawerOpen;
      if (openBtn) openBtn.setAttribute('aria-expanded', String(drawerOpen));
      if (drawerOpen && closeBtn && window.innerWidth < 1024) {
        closeBtn.focus();
      }
    }

    if (openBtn) {
      openBtn.addEventListener('click', function () {
        setDrawer(!drawerOpen);
      });
    }
    if (closeBtn) {
      closeBtn.addEventListener('click', function () {
        setDrawer(false);
        if (openBtn) openBtn.focus();
      });
    }
    if (backdropEl) {
      backdropEl.addEventListener('click', function () {
        setDrawer(false);
      });
    }
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && drawerOpen && getActiveTrack() === track.key) {
        setDrawer(false);
        if (openBtn) openBtn.focus();
      }
    });

    if (mmBtn && mindMapMgr) {
      mmBtn.addEventListener('click', function () {
        setDrawer(false);
        mindMapMgr.open(track.key, mmBtn);
      });
    }

    function setBabExpanded(babNum, expanded) {
      const group = container.querySelector('.study-toc-bab[data-bab="' + babNum + '"]');
      if (!group) return;
      const btn = group.querySelector('.study-toc-exp');
      const ul = group.querySelector('.study-toc-tasks');
      if (btn) {
        btn.setAttribute('aria-expanded', String(expanded));
        const icon = btn.querySelector('.study-toc-exp-icon');
        if (icon) icon.textContent = expanded ? '−' : '+';
      }
      if (ul) ul.hidden = !expanded;
    }

    container.querySelectorAll('.study-toc-exp').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const group = btn.closest('.study-toc-bab');
        if (!group) return;
        const n = Number(group.dataset.bab);
        const cur = btn.getAttribute('aria-expanded') === 'true';
        setBabExpanded(n, !cur);
      });
    });

    function getRouteLabel(parsed) {
      if (parsed.view === 'ringkasan') return 'Ringkasan ujian';
      if (parsed.view === 'latihan') return 'Latihan soal';
      if (parsed.view === 'simulasi') return 'Simulasi ujian';
      if (parsed.view === 'kartu') return 'Kartu ulang';
      if (parsed.view === 'beda-tipis') return 'Beda tipis';
      if (parsed.view === 'tutor') return 'Tutor AI (RAG)';
      if (parsed.view === 'kemajuan') return 'Kemajuan';
      if (parsed.view === 'cetak') return 'Cetak ringkasan';
      if (parsed.view === 'layanan') return 'Kamus layanan';
      if (parsed.view === 'sumber') return 'Sumber belajar gratis';
      if (parsed.babNum) {
        const dom = domains.find(function (d) { return d.n === parsed.babNum; });
        return 'Bab ' + parsed.babNum + (dom ? ' · ' + dom.idn : '');
      }
      return 'Ringkasan ujian';
    }

    function applyRoute(parsed, opts) {
      const scroll = !opts || opts.scroll !== false;
      const views = container.querySelectorAll('.study-view');
      let targetView = parsed.view;
      let matched = false;
      for (let i = 0; i < views.length; i++) {
        const isMatch = views[i].getAttribute('data-view') === targetView;
        views[i].hidden = !isMatch;
        if (isMatch) matched = true;
      }
      if (!matched) {
        targetView = 'ringkasan';
        parsed = parseStudyHash('#ringkasan', domains.length);
        safeSetHash('#ringkasan', true);
        for (let i = 0; i < views.length; i++) {
          views[i].hidden = views[i].getAttribute('data-view') !== 'ringkasan';
        }
      }

      // Sync TOC active state
      container.querySelectorAll('.study-toc-link').forEach(function (a) {
        const active = a.getAttribute('data-route') === targetView;
        a.classList.toggle('is-active', active);
        if (active) a.setAttribute('aria-current', 'page');
        else a.removeAttribute('aria-current');
      });
      container.querySelectorAll('.study-toc-task').forEach(function (a) {
        const active = parsed.taskCode && a.getAttribute('data-task') === parsed.taskCode;
        a.classList.toggle('is-active', Boolean(active));
        if (active) a.setAttribute('aria-current', 'location');
        else a.removeAttribute('aria-current');
      });
      container.querySelectorAll('[data-task-article]').forEach(function (art) {
        const isCurrent = Boolean(parsed.taskCode && art.getAttribute('data-task-article') === parsed.taskCode);
        art.classList.toggle('is-current-lesson', isCurrent);
      });

      // Expand active bab automatically and collapse others so current bab stays focused
      domains.forEach(function (d) {
        setBabExpanded(d.n, Boolean(parsed.babNum && d.n === parsed.babNum));
      });

      if (mobileLocEl) {
        mobileLocEl.textContent = getRouteLabel(parsed);
      }

      syncTopNavActiveRoute(targetView);
      setDrawer(false);

      // Handle dictionary pre-filled query (or reset when opening #layanan directly)
      if (targetView === 'layanan' && dictCtrl) {
        dictCtrl.setQuery(parsed.query || '');
        const clearEl = document.getElementById(prefix + 'q-clear');
        if (clearEl) clearEl.hidden = !(parsed.query && parsed.query.trim());
      }

      // Handle quiz task deep link (#latihan?task=2.3)
      if (targetView === 'latihan' && parsed.taskCode && quizCtrl) {
        quizCtrl.practiceTask(parsed.taskCode, false);
      }

      if (simCtrl) {
        if (targetView === 'simulasi') simCtrl.onShow();
        else simCtrl.onHide();
      }
      if (kartuCtrl) {
        if (targetView === 'kartu') kartuCtrl.onShow();
        else kartuCtrl.onHide();
      }
      if (btCtrl && targetView === 'beda-tipis') {
        btCtrl.refresh();
      }
      if (kemCtrl && targetView === 'kemajuan') {
        kemCtrl.refresh();
      }
      const shellEl = container.querySelector('.study-shell');
      if (shellEl) {
        shellEl.classList.toggle('is-tutor-view', targetView === 'tutor');
      }

      if (cetakCtrl && targetView === 'cetak') {
        cetakCtrl.refresh();
      }
      if (chatCtrl && targetView === 'tutor') {
        chatCtrl.onShow();
      }

      if (scroll) {
        if (parsed.taskCode) {
          const taskEl = container.querySelector('[data-task-article="' + parsed.taskCode + '"]');
          if (taskEl) {
            const prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
            taskEl.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth', block: 'start' });
            return;
          }
        }
        window.scrollTo(0, 0);
      }
    }

    function applyRouteFromHash(opts) {
      const parsed = parseStudyHash(window.location.hash, domains.length);
      applyRoute(parsed, opts);
    }

    // Close drawer when clicking any TOC link (even if hash stays same)
    container.querySelectorAll('.study-toc a').forEach(function (a) {
      a.addEventListener('click', function () {
        setDrawer(false);
      });
    });

    // Progress tracking (persisted in localStorage under track.progressKey)
    const progressKey = track.progressKey || (track.key + '_progress');

    function loadProgress() {
      const raw = storageGet(progressKey);
      if (!raw) return {};
      try {
        const parsed = JSON.parse(raw);
        return parsed && typeof parsed === 'object' && !Array.isArray(parsed) ? parsed : {};
      } catch (e) {
        return {};
      }
    }

    function saveProgress(map) {
      storageSet(progressKey, JSON.stringify(map));
    }

    let progressMap = loadProgress();

    function syncProgressUI() {
      let totalTasks = 0;
      let totalDone = 0;
      let firstUnfinishedHref = null;

      domains.forEach(function (d) {
        const tasks = Array.isArray(d.tasks) ? d.tasks : [];
        let babDone = 0;
        tasks.forEach(function (t) {
          totalTasks++;
          const done = Boolean(progressMap[t.c]);
          if (done) {
            totalDone++;
            babDone++;
          } else if (!firstUnfinishedHref) {
            firstUnfinishedHref = '#bab-' + d.n + '/' + t.c;
          }
        });

        const babCountEl = container.querySelector('[data-bab-count="' + d.n + '"]');
        if (babCountEl) babCountEl.textContent = babDone + '/' + tasks.length;
        const idxCountEl = container.querySelector('[data-index-count="' + d.n + '"]');
        if (idxCountEl) idxCountEl.textContent = babDone + '/' + tasks.length;
      });

      container.querySelectorAll('[data-done-task]').forEach(function (btn) {
        const code = btn.getAttribute('data-done-task');
        const done = Boolean(progressMap[code]);
        btn.classList.toggle('is-done', done);
        btn.setAttribute('aria-pressed', String(done));
        btn.textContent = done ? '✓ Sudah paham' : 'Tandai sudah paham';
      });

      container.querySelectorAll('.study-toc-task[data-task]').forEach(function (a) {
        const code = a.getAttribute('data-task');
        const done = Boolean(progressMap[code]);
        a.classList.toggle('is-done', done);
        const chk = a.querySelector('.study-toc-check');
        if (chk) chk.textContent = done ? '✓' : '';
      });

      const progText = container.querySelector('[data-study-progress-text]');
      if (progText) {
        progText.textContent = totalDone + ' dari ' + totalTasks + ' topik sudah ditandai paham';
      }
      const progFill = container.querySelector('[data-study-progress-fill]');
      if (progFill) {
        const pct = totalTasks ? Math.round((totalDone / totalTasks) * 100) : 0;
        progFill.style.width = pct + '%';
      }
      const contBtn = container.querySelector('[data-study-continue]');
      if (contBtn) {
        contBtn.setAttribute('href', firstUnfinishedHref || '#bab-1');
      }
    }

    container.addEventListener('click', function (e) {
      const doneBtn = e.target.closest('[data-done-task]');
      if (!doneBtn) return;
      const code = doneBtn.getAttribute('data-done-task');
      if (!code) return;
      if (progressMap[code]) delete progressMap[code];
      else progressMap[code] = true;
      saveProgress(progressMap);
      syncProgressUI();
      if (kemCtrl) kemCtrl.refresh();
    });

    syncProgressUI();

    if (window.StudyFeatures && typeof window.StudyFeatures.initKartuView === 'function') {
      kartuCtrl = window.StudyFeatures.initKartuView({
        container: document.getElementById(prefix + 'kartu-view'),
        track: track,
        data: data,
        onDueCountChange: function (count) {
          const badge = container.querySelector('[data-kartu-due-badge]');
          if (badge) badge.textContent = '(' + count + ')';
        },
        onReview: function () {
          if (kemCtrl) kemCtrl.refresh();
        }
      });
    }

    if (bedaTipisPairs.length && window.StudyFeatures && typeof window.StudyFeatures.initBedaTipisView === 'function') {
      btCtrl = window.StudyFeatures.initBedaTipisView({
        container: document.getElementById(prefix + 'beda-tipis-view'),
        track: track,
        data: data,
        pairs: bedaTipisPairs
      });
    }

    if (window.StudyFeatures && typeof window.StudyFeatures.initCetakView === 'function') {
      cetakCtrl = window.StudyFeatures.initCetakView({
        container: document.getElementById(prefix + 'cetak-view'),
        track: track,
        data: data,
        getProgressMap: function () { return progressMap; }
      });
    }

    if (window.StudyFeatures && typeof window.StudyFeatures.initKemajuanView === 'function') {
      kemCtrl = window.StudyFeatures.initKemajuanView({
        container: document.getElementById(prefix + 'kemajuan-view'),
        track: track,
        data: data,
        getProgressMap: function () { return progressMap; },
        onPracticeTask: function (taskCode) {
          const nextHash = '#latihan?task=' + encodeURIComponent(taskCode);
          if (window.location.hash === nextHash) {
            applyRouteFromHash({ scroll: true });
          } else {
            window.location.hash = nextHash;
          }
        },
        onOpenPrint: function () {
          if (window.location.hash === '#cetak') {
            applyRouteFromHash({ scroll: true });
          } else {
            window.location.hash = '#cetak';
          }
        },
        onDataImportedOrReset: function () {
          progressMap = loadProgress();
          syncProgressUI();
          if (quizCtrl) quizCtrl.refreshScores();
          if (simCtrl) simCtrl.refresh();
          if (kartuCtrl) kartuCtrl.refresh();
          if (btCtrl) btCtrl.refresh();
          if (cetakCtrl) cetakCtrl.refresh();
        }
      });
    }

    if (window.StudyChatbot && typeof window.StudyChatbot.initChatbotView === 'function') {
      chatCtrl = window.StudyChatbot.initChatbotView({
        container: document.getElementById(prefix + 'tutor-view'),
        track: track,
        data: data,
        bedaTipisPairs: bedaTipisPairs
      });
    }

    // Service links inside lessons open #layanan with pre-filled search
    container.addEventListener('click', function (e) {
      const authBtn = e.target.closest('[data-open-auth]');
      if (authBtn) {
        const tab = authBtn.getAttribute('data-open-auth') || 'login';
        if (window.AIFAuth && typeof window.AIFAuth.openAuth === 'function') {
          window.AIFAuth.openAuth(tab);
        }
        return;
      }
      const svcLink = e.target.closest('a[data-svc]');
      if (!svcLink) return;
      e.preventDefault();
      controller.openService(svcLink.getAttribute('data-svc') || '');
    });

    const controller = {
      activate: function (opts) {
        const reset = Boolean(opts && opts.resetRoute);
        if (reset) {
          safeSetHash('#ringkasan', true);
        }
        applyRouteFromHash({ scroll: reset });
      },
      handleHashChange: function () {
        applyRouteFromHash({ scroll: true });
      },
      openService: function (serviceName) {
        const q = String(serviceName || '').trim();
        const nextHash = q ? '#layanan?q=' + encodeURIComponent(q) : '#layanan';
        if (window.location.hash === nextHash) {
          applyRouteFromHash({ scroll: true });
        } else {
          window.location.hash = nextHash;
        }
      }
    };

    studyControllers[track.key] = controller;
    trackMeta[track.key] = {
      domains: domains,
      hasRichContent: true,
      hasQuestions: questions.length > 0,
      hasServices: services.length > 0,
      hasResources: resources.length > 0,
      hasPairs: bedaTipisPairs.length > 0,
      hasChatbot: hasChatbot,
      prefix: prefix,
      isStudy: true
    };
    return true;
  }

  function getTrackConfig(trackKey) {
    if (registry && typeof registry.get === 'function') {
      return registry.get(trackKey) || registry.get(registry.defaultKey);
    }
    return {
      key: 'aif',
      code: 'AIF-C01',
      name: 'AWS Certified AI Practitioner',
      shortName: 'AI Practitioner',
      scoresKey: 'aif_c01_scores',
      langKey: 'aif_c01_lang',
      inline: true,
      scripts: [],
      globals: { data: 'TRACK_AIF', questions: 'QUESTIONS', mindmap: 'MINDMAP' }
    };
  }

  function ensureTrackPanel(track) {
    const id = 'track-' + track.key;
    let panel = document.getElementById(id);
    if (!panel && tracksRoot) {
      panel = document.createElement('div');
      panel.id = id;
      panel.className = 'track-panel';
      tracksRoot.appendChild(panel);
    }
    return panel;
  }

  function setActivePanel(trackKey) {
    const targetId = 'track-' + trackKey;
    const panels = document.querySelectorAll('.track-panel');
    for (let i = 0; i < panels.length; i++) {
      panels[i].classList.toggle('is-active', panels[i].id === targetId);
    }
  }

  function updateNavForTrack(trackKey) {
    const track = getTrackConfig(trackKey);
    const meta = trackMeta[track.key];
    if (isStudyTrack(track) && meta && meta.isStudy && Array.isArray(meta.domains) && meta.domains.length > 0) {
      if (navLinksEl) {
        renderStudyTopNav(navLinksEl, meta.domains, meta.hasQuestions, meta.hasServices, meta.hasResources, meta.hasPairs, meta.hasChatbot);
        navLinksEl.hidden = false;
      }
      if (navFallbackEl) {
        navFallbackEl.innerHTML = '<a class="study-brand-link" href="#ringkasan"><b>' + esc(track.code) + '</b> ' + esc(track.shortName || track.name) + '</a>';
        navFallbackEl.hidden = false;
      }
      const parsed = parseStudyHash(window.location.hash, meta.domains.length);
      syncTopNavActiveRoute(parsed.view);
    } else if (navLinksEl && meta && Array.isArray(meta.domains) && meta.domains.length > 0 && meta.hasRichContent) {
      const extraLinks = [];
      if (meta.hasQuestions) extraLinks.push({ href: '#' + meta.prefix + 'latihan', label: 'Latihan soal' });
      if (meta.hasServices) extraLinks.push({ href: '#' + meta.prefix + 'layanan', label: 'Kamus layanan' });
      renderTrackNav(navLinksEl, meta.domains, extraLinks);
      navLinksEl.hidden = false;
      if (navFallbackEl) navFallbackEl.hidden = true;
    } else {
      if (navLinksEl) {
        navLinksEl.innerHTML = '';
        navLinksEl.hidden = true;
      }
      if (navFallbackEl) {
        navFallbackEl.innerHTML = '<b>' + esc(track.code) + '</b> ' + esc(track.shortName || track.name);
        navFallbackEl.hidden = false;
      }
    }
    if (mindMapMgr) mindMapMgr.syncNavButton();
  }

  function initAifTrack() {
    if (aifInitialized) return;
    aifInitialized = true;
    const track = getTrackConfig('aif');
    const data = window.TRACK_AIF;
    const domains = data && Array.isArray(data.domains) ? data.domains : [];
    const services = data && Array.isArray(data.services) ? data.services : [];
    const questions = Array.isArray(window.QUESTIONS) ? window.QUESTIONS : [];

    if (isStudyTrack(track)) {
      const panel = document.getElementById('track-aif');
      renderStudyTrack(track, panel, data, questions, services, window.MINDMAP || null);
      trackState.aif = 'ready';
      return;
    }

    if (domains.length) {
      renderHeroMap(document.getElementById('map'), domains);
      renderDomainSections(document.getElementById('doms'), domains);
    }
    if (services.length) {
      initDictionary({
        tbodyEl: document.querySelector('#svc tbody'),
        searchEl: document.getElementById('q'),
        noneEl: document.getElementById('none'),
        services: services
      });
    }

    const heroMm = document.getElementById('hero-mindmap');
    if (heroMm && mindMapMgr) {
      heroMm.addEventListener('click', function () {
        mindMapMgr.open('aif', heroMm);
      });
    }

    initQuiz({
      bank: questions,
      domainNums: domains.length ? domains.map(function (d) { return d.n; }) : [1, 2, 3, 4, 5],
      idPrefix: '',
      scoresKey: track.scoresKey || 'aif_c01_scores',
      langKey: track.langKey || 'aif_c01_lang',
      domainSel: document.getElementById('quiz-domain'),
      countSel: document.getElementById('quiz-count'),
      genBtn: document.getElementById('quiz-generate'),
      langEnBtn: document.getElementById('quiz-lang-en'),
      langIdBtn: document.getElementById('quiz-lang-id'),
      stage: document.getElementById('quiz-stage'),
      scoresEl: document.getElementById('quiz-scores'),
      bankNote: document.getElementById('quiz-bank-count')
    });

    trackMeta.aif = {
      domains: domains,
      hasRichContent: true,
      hasQuestions: questions.length > 0,
      hasServices: services.length > 0,
      prefix: ''
    };
    trackState.aif = 'ready';
  }

  function renderLoadingState(container, track) {
    container.innerHTML =
      '<section class="band track-state-wrap" role="status" aria-live="polite">' +
        '<div class="track-state-card">' +
          '<div class="track-spinner" aria-hidden="true"></div>' +
          '<h2>Memuat materi ' + esc(track.code) + '…</h2>' +
          '<p>Sebentar ya, sedang menyiapkan peta domain, latihan soal, dan kamus layanan.</p>' +
        '</div>' +
      '</section>';
  }

  function renderErrorState(container, track, onRetry) {
    const retryBtnId = track.key + '-retry-load';
    const switchBtnId = track.key + '-error-switch';
    container.innerHTML =
      '<section class="band track-state-wrap" role="alert">' +
        '<div class="track-state-card">' +
          '<h2>Gagal memuat materi ' + esc(track.code) + '</h2>' +
          '<p>File materi tidak dapat dimuat. Periksa koneksi internetmu lalu coba lagi.</p>' +
          '<div class="track-state-actions">' +
            '<button type="button" class="q-btn primary" id="' + esc(retryBtnId) + '">Coba lagi</button>' +
            '<button type="button" class="q-btn" id="' + esc(switchBtnId) + '">Ganti materi</button>' +
          '</div>' +
        '</div>' +
      '</section>';

    const retryBtn = document.getElementById(retryBtnId);
    if (retryBtn) {
      retryBtn.addEventListener('click', onRetry);
    }
    const switchBtn = document.getElementById(switchBtnId);
    if (switchBtn) {
      switchBtn.addEventListener('click', function () {
        if (window.AWSPrep && typeof window.AWSPrep.openChooser === 'function') {
          window.AWSPrep.openChooser();
        }
      });
    }
  }

  function loadScript(src) {
    if (loadedScripts[src]) return Promise.resolve();
    return new Promise(function (resolve, reject) {
      const script = document.createElement('script');
      script.src = src;
      script.async = false;
      script.onload = function () {
        loadedScripts[src] = true;
        resolve();
      };
      script.onerror = function () {
        if (script.parentNode) script.parentNode.removeChild(script);
        reject(new Error('Failed to load ' + src));
      };
      document.head.appendChild(script);
    });
  }

  function loadTrackScripts(track) {
    const scripts = Array.isArray(track.scripts) ? track.scripts : [];
    return scripts.reduce(function (chain, src) {
      return chain.then(function () {
        return loadScript(src);
      });
    }, Promise.resolve());
  }

  function renderGenericTrack(track, container) {
    const globals = track.globals || {};
    const data = globals.data ? window[globals.data] : null;
    if (!container || !data || !Array.isArray(data.domains)) {
      return false;
    }

    const prefix = track.key + '-';
    const rawQuestions = globals.questions ? window[globals.questions] : null;
    const questions = Array.isArray(rawQuestions) && rawQuestions.length
      ? rawQuestions
      : (Array.isArray(data.questions) ? data.questions : []);
    const services = Array.isArray(data.services) ? data.services : [];
    const mindmapData = (globals.mindmap ? window[globals.mindmap] : null) || data.mindmap || null;

    if (mindMapMgr) {
      mindMapMgr.registerMap(track.key, mindmapData);
    }

    const hasMindMap = Boolean(mindMapMgr && mindMapMgr.hasMap(track.key));
    const hasRichContent = Boolean(data.hero) || data.domains.some(function (d) {
      return Array.isArray(d.tasks) && d.tasks.length > 0 && typeof d.tasks[0] === 'object' && Array.isArray(d.tasks[0].p);
    });

    if (isStudyTrack(track) && hasRichContent) {
      return renderStudyTrack(track, container, data, questions, services, mindmapData);
    }

    container.classList.toggle('even-doms', data.domains.length % 2 === 0);

    trackMeta[track.key] = {
      domains: data.domains,
      hasRichContent: hasRichContent,
      hasQuestions: questions.length > 0,
      hasServices: services.length > 0,
      prefix: prefix
    };

    if (!hasRichContent) {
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
              '<button type="button" class="hero-btn ghost" id="' + prefix + 'switch-track">Ganti materi</button>' +
            '</div>' +
          '</div>' +
        '</header>' +
        '<main class="band clf-main">' +
          '<div class="wrap">' +
            '<div class="clf-head">' +
              '<p class="tag">Cakupan ujian · ' + esc(data.code) + '</p>' +
              '<h2>Domain resmi ujian</h2>' +
              '<p class="clf-sub">Ringkasan bobot tiap domain berdasarkan exam guide resmi ' + esc(data.name) + '.</p>' +
            '</div>' +
            '<div class="clf-grid">' + cardsHtml + '</div>' +
          '</div>' +
        '</main>' +
        '<div class="band track-footer">' +
          '<div class="wrap">' +
            '<p>Cakupan domain ' + esc(data.code) + ' mengacu pada exam guide resmi ' + esc(data.name) + '. Cek dokumentasi AWS untuk detail terbaru.</p>' +
          '</div>' +
        '</div>';

      const switchBtn = document.getElementById(prefix + 'switch-track');
      if (switchBtn) {
        switchBtn.addEventListener('click', function () {
          if (window.AWSPrep && typeof window.AWSPrep.openChooser === 'function') {
            window.AWSPrep.openChooser();
          }
        });
      }
      return true;
    }

    const hero = data.hero || {};
    const heroActions = [];
    if (hasMindMap) {
      heroActions.push('<button type="button" class="hero-btn" id="' + prefix + 'hero-mindmap">Mind map</button>');
    }
    if (questions.length > 0) {
      heroActions.push('<a class="hero-btn' + (hasMindMap ? ' ghost' : '') + '" href="#' + prefix + 'latihan">Latihan soal</a>');
    }
    if (services.length > 0 && !questions.length) {
      heroActions.push('<a class="hero-btn ghost" href="#' + prefix + 'layanan">Kamus layanan</a>');
    }

    let html =
      '<header class="band hero">' +
        '<div class="wrap">' +
          '<p class="pre">' + esc(data.name) + ' · ' + esc(data.code) + '</p>' +
          '<h1>' + (hero.title || esc(data.name)) + '</h1>' +
          '<p class="lead">' + (hero.lead || esc(data.note || '')) + '</p>' +
          (heroActions.length ? '<div class="hero-actions">' + heroActions.join('') + '</div>' : '') +
          '<ol class="map" id="' + prefix + 'map" style="--map-cols:' + data.domains.length + '"></ol>' +
          (hero.loop ? '<p class="loop">' + hero.loop + '</p>' : '') +
        '</div>' +
      '</header>' +
      '<main id="' + prefix + 'doms"></main>';

    if (questions.length > 0) {
      const domOpts = data.domains.map(function (d) {
        return '<option value="' + d.n + '">D' + d.n + ' · ' + esc(d.idn) + '</option>';
      }).join('');
      html +=
        '<section class="band quiz" id="' + prefix + 'latihan">' +
          '<div class="wrap">' +
            '<div class="q-head">' +
              '<div>' +
                '<p class="tag">Latihan</p>' +
                '<h2>Latihan soal</h2>' +
                '<p class="q-lead">Uji pemahaman ala ujian ' + esc(data.code) + ' tanpa API berbayar. Setiap soal dilengkapi alasan jawaban benar, kenapa opsi lain salah, kata kunci pemicu, dan pola ingat dalam bahasa Inggris maupun Indonesia.</p>' +
              '</div>' +
              '<span class="q-bank-note" id="' + prefix + 'quiz-bank-count"></span>' +
            '</div>' +
            '<div class="q-scores" id="' + prefix + 'quiz-scores" hidden></div>' +
            '<div class="q-controls">' +
              '<div class="q-field">' +
                '<label for="' + prefix + 'quiz-domain">Domain</label>' +
                '<select class="q-select" id="' + prefix + 'quiz-domain">' +
                  '<option value="all">Semua domain</option>' +
                  domOpts +
                '</select>' +
              '</div>' +
              '<div class="q-field small">' +
                '<label for="' + prefix + 'quiz-count">Jumlah soal</label>' +
                '<select class="q-select" id="' + prefix + 'quiz-count">' +
                  '<option value="5">5 soal</option>' +
                  '<option value="10" selected>10 soal</option>' +
                  '<option value="20">20 soal</option>' +
                  '<option value="all">Semua</option>' +
                '</select>' +
              '</div>' +
              '<div class="q-field small">' +
                '<span class="q-flbl" id="' + prefix + 'quiz-lang-lbl">Bahasa soal</span>' +
                '<div class="q-lang-group" id="' + prefix + 'quiz-lang" role="group" aria-labelledby="' + prefix + 'quiz-lang-lbl">' +
                  '<button type="button" class="q-lang-btn is-active" id="' + prefix + 'quiz-lang-en" aria-pressed="true">EN</button>' +
                  '<button type="button" class="q-lang-btn" id="' + prefix + 'quiz-lang-id" aria-pressed="false">ID</button>' +
                '</div>' +
              '</div>' +
              '<div>' +
                '<button type="button" class="q-btn primary" id="' + prefix + 'quiz-generate">Generate soal</button>' +
              '</div>' +
            '</div>' +
            '<div id="' + prefix + 'quiz-stage"></div>' +
          '</div>' +
        '</section>';
    }

    if (services.length > 0) {
      const placeholder = track.searchPlaceholder || 'contoh: S3, IAM, VPC';
      html +=
        '<section class="band dict" id="' + prefix + 'layanan">' +
          '<div class="wrap">' +
            '<div class="top">' +
              '<div>' +
                '<p class="tag">Kamus</p>' +
                '<h2>Layanan AWS dan kata pemicunya</h2>' +
              '</div>' +
              '<div>' +
                '<label for="' + prefix + 'q">Cari layanan, fungsi, atau kata kunci</label>' +
                '<input id="' + prefix + 'q" class="dict-search" type="search" placeholder="' + esc(placeholder) + '">' +
              '</div>' +
            '</div>' +
            '<div class="scroll">' +
              '<table class="stack" id="' + prefix + 'svc">' +
                '<thead><tr><th>Layanan</th><th>Fungsinya</th><th>Kata kunci di soal</th><th>Domain</th></tr></thead>' +
                '<tbody></tbody>' +
              '</table>' +
            '</div>' +
            '<p id="' + prefix + 'none" class="dict-none" hidden>Tidak ada yang cocok. Coba kata lain.</p>' +
          '</div>' +
        '</section>';
    }

    html +=
      '<div class="band track-footer">' +
        '<div class="wrap">' +
          '<p>Materi ' + esc(data.code) + ' disusun dari daftar topik resmi ujian ' + esc(data.name) + ' (exam guide). Penjelasan dan soal latihan ditulis ringkas untuk belajar, jadi cek dokumentasi AWS untuk detail terbaru.</p>' +
        '</div>' +
      '</div>';

    container.innerHTML = html;

    renderHeroMap(document.getElementById(prefix + 'map'), data.domains);
    renderDomainSections(document.getElementById(prefix + 'doms'), data.domains);

    const heroMm = document.getElementById(prefix + 'hero-mindmap');
    if (heroMm && mindMapMgr) {
      heroMm.addEventListener('click', function () {
        mindMapMgr.open(track.key, heroMm);
      });
    }

    if (questions.length > 0) {
      initQuiz({
        bank: questions,
        domainNums: data.domains.map(function (d) { return d.n; }),
        idPrefix: prefix,
        scoresKey: track.scoresKey || (track.key + '_scores'),
        langKey: track.langKey || (track.key + '_lang'),
        domainSel: document.getElementById(prefix + 'quiz-domain'),
        countSel: document.getElementById(prefix + 'quiz-count'),
        genBtn: document.getElementById(prefix + 'quiz-generate'),
        langEnBtn: document.getElementById(prefix + 'quiz-lang-en'),
        langIdBtn: document.getElementById(prefix + 'quiz-lang-id'),
        stage: document.getElementById(prefix + 'quiz-stage'),
        scoresEl: document.getElementById(prefix + 'quiz-scores'),
        bankNote: document.getElementById(prefix + 'quiz-bank-count')
      });
    }

    if (services.length > 0) {
      initDictionary({
        tbodyEl: document.querySelector('#' + prefix + 'svc tbody'),
        searchEl: document.getElementById(prefix + 'q'),
        noneEl: document.getElementById(prefix + 'none'),
        services: services
      });
    }

    return true;
  }

  function loadAndInitTrack(track) {
    const container = ensureTrackPanel(track);
    if (!container) return;
    if (trackState[track.key] === 'loading' || trackState[track.key] === 'ready') return;

    trackState[track.key] = 'loading';
    renderLoadingState(container, track);
    if (getActiveTrack() === track.key) {
      updateNavForTrack(track.key);
    }

    loadTrackScripts(track)
      .then(function () {
        const ok = renderGenericTrack(track, container);
        if (!ok) {
          throw new Error('Track data missing for ' + track.key);
        }
        trackState[track.key] = 'ready';
        if (getActiveTrack() === track.key) {
          updateNavForTrack(track.key);
          if (studyControllers[track.key]) {
            studyControllers[track.key].activate({ resetRoute: false });
          }
        }
      })
      .catch(function () {
        trackState[track.key] = 'error';
        renderErrorState(container, track, function () {
          trackState[track.key] = 'idle';
          loadAndInitTrack(track);
        });
        if (getActiveTrack() === track.key) {
          updateNavForTrack(track.key);
        }
      });
  }

  function isStudyTrack(track) {
    return Boolean(track && track.layout === 'study');
  }

  function syncBodyLayout(track) {
    if (isStudyTrack(track)) {
      document.body.dataset.layout = 'study';
    } else {
      delete document.body.dataset.layout;
    }
  }

  function activateTrack(trackKey, isUserSwitch) {
    const track = getTrackConfig(trackKey);
    const prevKey = lastActiveTrackKey;
    const changed = Boolean(isUserSwitch && prevKey && prevKey !== track.key);
    lastActiveTrackKey = track.key;

    syncBodyLayout(track);
    ensureTrackPanel(track);
    setActivePanel(track.key);

    if (changed && !isStudyTrack(track)) {
      if (/^#(?:ringkasan|bab-|latihan|simulasi|kemajuan|kartu|beda-tipis|cetak|layanan|sumber)/i.test(window.location.hash)) {
        safeSetHash('', true);
      }
    }

    if (track.inline) {
      initAifTrack();
      updateNavForTrack(track.key);
      if (studyControllers[track.key]) {
        studyControllers[track.key].activate({ resetRoute: changed });
      }
      return;
    }

    if (trackState[track.key] === 'ready') {
      updateNavForTrack(track.key);
      if (studyControllers[track.key]) {
        studyControllers[track.key].activate({ resetRoute: changed });
      }
      return;
    }

    if (trackState[track.key] === 'loading') {
      updateNavForTrack(track.key);
      return;
    }

    if (changed && isStudyTrack(track)) {
      safeSetHash('#ringkasan', true);
    }
    loadAndInitTrack(track);
  }

  window.addEventListener('hashchange', function () {
    const active = getActiveTrack();
    if (studyControllers[active]) {
      studyControllers[active].handleHashChange();
    }
  });

  window.addEventListener('awsprep:trackchange', function (e) {
    const next = (e && e.detail && e.detail.track) ? e.detail.track : getActiveTrack();
    activateTrack(next, true);
  });

  activateTrack(getActiveTrack(), false);
})();
