/* Autentikasi & Splash Screen AIF-C01 (plain static JS, tanpa build step) */
(function () {
  'use strict';

  var STORAGE_KEY = 'aif_c01_auth';
  var TRACK_STORAGE_KEY = 'aws_prep_track';
  var registry = window.TRACK_REGISTRY || null;
  var DEFAULT_TRACK = (registry && registry.defaultKey) || 'aif';
  var VALID_TRACKS = {};
  if (registry && typeof registry.getAll === 'function') {
    var regTracks = registry.getAll();
    for (var r = 0; r < regTracks.length; r++) {
      VALID_TRACKS[regTracks[r].key] = true;
    }
  } else {
    VALID_TRACKS[DEFAULT_TRACK] = true;
  }
  var REQUEST_TIMEOUT_MS = 15000;
  var GREET_DELAY_MS = 1000;
  var FADE_DURATION_MS = 320;
  var SILENT_RETRY_MS = 30000;

  var cfg = window.AIF_CONFIG && typeof window.AIF_CONFIG === 'object' ? window.AIF_CONFIG : {};
  var API_URL = typeof cfg.API_URL === 'string' ? cfg.API_URL.trim() : '';
  var ALLOW_GUEST = cfg.ALLOW_GUEST !== false;
  var SESSION_DAYS = (typeof cfg.SESSION_DAYS === 'number' && cfg.SESSION_DAYS >= 1 && cfg.SESSION_DAYS <= 30)
    ? Math.floor(cfg.SESSION_DAYS)
    : 7;

  var isApiEnabled = API_URL.length > 0;
  var canUseGuest = !isApiEnabled || ALLOW_GUEST;

  var currentSession = null; // { token, name, email, expiresAt } | null
  var listeners = [];
  var splashOpen = false;
  var splashMode = 'closed'; // 'closed' | 'checking' | 'auth' | 'greeting' | 'chooser'
  var isSubmitting = false;
  var isGreeting = false;
  var chooserCanCancel = false;
  var loginInitiatedFromNav = false;
  var lastFocusedBeforeSplash = null;
  var dismissTimer = null;
  var greetTimer = null;
  var silentRetryTimer = null;
  var silentRetryOnlineHandler = null;
  var pendingSilentRetry = false;

  /* =========================================================
     STORAGE HELPERS (try/catch safe)
     ========================================================= */

  function loadStoredSession() {
    try {
      var raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return null;
      var data = JSON.parse(raw);
      if (!data || typeof data !== 'object') return null;
      if (typeof data.token !== 'string' || !data.token) return null;
      if (typeof data.name !== 'string' || typeof data.email !== 'string') return null;
      if (typeof data.expiresAt !== 'string' || !data.expiresAt) return null;
      return {
        token: data.token,
        name: data.name,
        email: data.email,
        expiresAt: data.expiresAt
      };
    } catch (e) {
      return null;
    }
  }

  function saveStoredSession(sess) {
    if (!sess) {
      clearStoredSession();
      return;
    }
    var minimal = {
      token: String(sess.token),
      name: String(sess.name),
      email: String(sess.email),
      expiresAt: String(sess.expiresAt)
    };
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(minimal));
    } catch (e) {
      /* abaikan error kuota/privasi localStorage */
    }
  }

  function clearStoredSession() {
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch (e) {
      /* abaikan error localStorage */
    }
  }

  function loadSavedTrack() {
    try {
      var val = window.localStorage.getItem(TRACK_STORAGE_KEY);
      return val && VALID_TRACKS[val] ? val : null;
    } catch (e) {
      return null;
    }
  }

  function saveTrack(trackId) {
    if (!VALID_TRACKS[trackId]) return;
    try {
      window.localStorage.setItem(TRACK_STORAGE_KEY, trackId);
    } catch (e) {
      /* abaikan error localStorage */
    }
  }

  function isSessionExpiredLocally(sess) {
    if (!sess || !sess.expiresAt) return true;
    var ms = new Date(sess.expiresAt).getTime();
    return isNaN(ms) || ms <= Date.now();
  }

  function getPublicUser() {
    if (!currentSession) return null;
    return {
      name: currentSession.name,
      email: currentSession.email,
      expiresAt: currentSession.expiresAt
    };
  }

  function notifyChange() {
    var user = getPublicUser();
    for (var i = 0; i < listeners.length; i++) {
      try {
        listeners[i](user);
      } catch (e) {
        /* abaikan error dari listener luar */
      }
    }
  }

  function setSession(sess) {
    currentSession = sess ? {
      token: String(sess.token),
      name: String(sess.name),
      email: String(sess.email),
      expiresAt: String(sess.expiresAt)
    } : null;

    if (currentSession) {
      saveStoredSession(currentSession);
    } else {
      clearStoredSession();
    }
    updateNavUI();
    notifyChange();
  }

  /* =========================================================
     API CLIENT (text/plain POST + 15s AbortController)
     ========================================================= */

  function apiRequest(action, payload, explicitToken) {
    if (!isApiEnabled) {
      return Promise.resolve({
        ok: false,
        error: 'Login belum diaktifkan.'
      });
    }

    var body = {};
    if (payload && typeof payload === 'object') {
      var keys = Object.keys(payload);
      for (var i = 0; i < keys.length; i++) {
        body[keys[i]] = payload[keys[i]];
      }
    }
    body.action = action;

    var tok = explicitToken !== undefined
      ? explicitToken
      : (currentSession && currentSession.token ? currentSession.token : undefined);
    if (tok && body.token === undefined) {
      body.token = tok;
    }

    var controller = typeof AbortController === 'function' ? new AbortController() : null;
    var timerId = null;
    if (controller) {
      timerId = window.setTimeout(function () {
        controller.abort();
      }, REQUEST_TIMEOUT_MS);
    }

    var fetchOpts = {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify(body)
    };
    if (controller) {
      fetchOpts.signal = controller.signal;
    }

    return fetch(API_URL, fetchOpts)
      .then(function (resp) {
        if (timerId) window.clearTimeout(timerId);
        if (!resp.ok) {
          return {
            ok: false,
            networkError: true,
            error: 'Server tidak merespons dengan baik (kode ' + resp.status + ').'
          };
        }
        return resp.text().then(function (txt) {
          try {
            var json = JSON.parse(txt);
            if (!json || typeof json !== 'object') {
              return { ok: false, networkError: true, error: 'Respons server tidak valid.' };
            }
            return json;
          } catch (e) {
            return { ok: false, networkError: true, error: 'Respons server bukan JSON yang valid.' };
          }
        });
      })
      .catch(function (err) {
        if (timerId) window.clearTimeout(timerId);
        var isAbort = err && err.name === 'AbortError';
        return {
          ok: false,
          networkError: true,
          error: isAbort
            ? 'Permintaan melebihi batas waktu (15 detik). Periksa koneksi internetmu.'
            : 'Gagal terhubung ke server. Periksa koneksi internetmu.'
        };
      });
  }

  /* =========================================================
     PUBLIC API: window.AIFAuth
     ========================================================= */

  window.AIFAuth = {
    getUser: function () {
      return getPublicUser();
    },
    isLoggedIn: function () {
      return Boolean(currentSession && currentSession.token);
    },
    onChange: function (fn) {
      if (typeof fn !== 'function') return function () {};
      listeners.push(fn);
      return function unsubscribe() {
        var idx = listeners.indexOf(fn);
        if (idx !== -1) listeners.splice(idx, 1);
      };
    },
    call: function (action, payload) {
      return apiRequest(String(action || ''), payload || {});
    },
    openAuth: function (tab) {
      loginInitiatedFromNav = true;
      selectTab(tab === 'register' ? 'register' : 'login');
      openSplash('auth');
    }
  };

  /* =========================================================
     DOM REFERENCES
     ========================================================= */

  var splashEl = document.getElementById('aif-splash');
  var splashInnerEl = splashEl ? splashEl.querySelector('.splash-inner') : null;
  var statusEl = document.getElementById('auth-splash-status');
  var greetEl = document.getElementById('auth-greeting');
  var greetNameEl = document.getElementById('auth-greeting-name');
  var greetSubEl = document.getElementById('auth-greeting-sub');
  var cardEl = document.getElementById('auth-card');
  var chooserEl = document.getElementById('track-chooser');
  var chooserGroupsEl = document.getElementById('chooser-groups');
  var chooserActionsEl = document.getElementById('chooser-actions');
  var chooserCloseBtn = document.getElementById('chooser-close-btn');
  var trackCards = [];
  var disabledNoticeEl = document.getElementById('auth-disabled-notice');
  var serverErrEl = document.getElementById('auth-server-err');

  var tabLogin = document.getElementById('auth-tab-login');
  var tabReg = document.getElementById('auth-tab-register');
  var panelLogin = document.getElementById('auth-panel-login');
  var panelReg = document.getElementById('auth-panel-register');

  var loginForm = document.getElementById('auth-login-form');
  var loginEmail = document.getElementById('auth-login-email');
  var loginPw = document.getElementById('auth-login-password');
  var loginSubmit = document.getElementById('auth-login-submit');

  var regForm = document.getElementById('auth-reg-form');
  var regName = document.getElementById('auth-reg-name');
  var regEmail = document.getElementById('auth-reg-email');
  var regPw = document.getElementById('auth-reg-password');
  var regPw2 = document.getElementById('auth-reg-password2');
  var regSubmit = document.getElementById('auth-reg-submit');

  var guestWrap = document.getElementById('auth-guest-wrap');
  var guestBtn = document.getElementById('auth-guest-btn');

  var navSwitchTrackBtn = document.getElementById('nav-switch-track');
  var navAcct = document.getElementById('nav-acct');
  var navBtn = document.getElementById('auth-nav-btn');
  var navMenu = document.getElementById('auth-nav-menu');
  var navMenuEmail = document.getElementById('auth-nav-email');
  var logoutBtn = document.getElementById('auth-logout-btn');

  if (!splashEl) return;

  /* =========================================================
     BACKGROUND INERT + FOCUS TRAP
     ========================================================= */

  function getPageRegions() {
    var nodes = [];
    var children = document.body.children;
    for (var i = 0; i < children.length; i++) {
      var el = children[i];
      if (el === splashEl || el.tagName === 'SCRIPT' || el.tagName === 'DIALOG') continue;
      nodes.push(el);
    }
    return nodes;
  }

  function setBackgroundInert(inertState) {
    var regions = getPageRegions();
    for (var i = 0; i < regions.length; i++) {
      if (inertState) {
        regions[i].setAttribute('inert', '');
        regions[i].setAttribute('aria-hidden', 'true');
      } else {
        regions[i].removeAttribute('inert');
        regions[i].removeAttribute('aria-hidden');
      }
    }
  }

  function getFocusableInSplash() {
    var selector = 'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';
    var all = splashEl.querySelectorAll(selector);
    var visible = [];
    for (var i = 0; i < all.length; i++) {
      var el = all[i];
      if (el.hidden) continue;
      if (el.closest('[hidden]')) continue;
      var style = window.getComputedStyle(el);
      if (style.display === 'none' || style.visibility === 'hidden') continue;
      visible.push(el);
    }
    return visible;
  }

  function focusFirstInSplash() {
    var items = getFocusableInSplash();
    if (items.length > 0) {
      items[0].focus();
    } else {
      splashEl.focus();
    }
  }

  document.addEventListener('keydown', function (e) {
    if (!splashOpen) return;

    if (e.key === 'Escape') {
      e.preventDefault();
      if (splashMode === 'chooser') {
        if (chooserCanCancel) {
          dismissSplash();
        } else {
          selectTrackAndEnter(loadSavedTrack() || document.body.dataset.track || DEFAULT_TRACK);
        }
      } else if (splashMode === 'auth' && canUseGuest && !isSubmitting && !isGreeting) {
        if (loginInitiatedFromNav) {
          dismissSplash();
        } else {
          showChooserOnSplash(false);
        }
      }
      return;
    }

    if (e.key === 'Tab') {
      var focusable = getFocusableInSplash();
      if (!focusable.length) {
        e.preventDefault();
        return;
      }
      var first = focusable[0];
      var last = focusable[focusable.length - 1];
      var active = document.activeElement;

      if (e.shiftKey) {
        if (active === first || !splashEl.contains(active)) {
          e.preventDefault();
          last.focus();
        }
      } else {
        if (active === last || !splashEl.contains(active)) {
          e.preventDefault();
          first.focus();
        }
      }
    }
  });

  /* =========================================================
     TRACK SELECTION & PERSISTENCE
     ========================================================= */

  function renderChooserCards() {
    if (!chooserGroupsEl || !registry || typeof registry.getGroupedByLevel !== 'function') {
      trackCards = chooserEl ? Array.prototype.slice.call(chooserEl.querySelectorAll('[data-track-choice]')) : [];
      return;
    }

    var groups = registry.getGroupedByLevel();
    chooserGroupsEl.textContent = '';

    for (var g = 0; g < groups.length; g++) {
      var group = groups[g];
      var section = document.createElement('section');
      section.className = 'chooser-group';
      var headingId = 'chooser-level-' + group.level.toLowerCase().replace(/[^a-z0-9]+/g, '-');
      section.setAttribute('aria-labelledby', headingId);

      var head = document.createElement('div');
      head.className = 'chooser-group-head';
      var title = document.createElement('h3');
      title.className = 'chooser-group-title';
      title.id = headingId;
      title.textContent = group.level;
      head.appendChild(title);
      if (group.desc) {
        var desc = document.createElement('span');
        desc.className = 'chooser-group-desc';
        desc.textContent = group.desc;
        head.appendChild(desc);
      }
      section.appendChild(head);

      var grid = document.createElement('div');
      grid.className = 'chooser-grid';
      grid.setAttribute('role', 'group');
      grid.setAttribute('aria-labelledby', headingId);

      for (var t = 0; t < group.tracks.length; t++) {
        var tr = group.tracks[t];
        var btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'track-card';
        btn.id = 'choose-track-' + tr.key;
        btn.setAttribute('data-track-choice', tr.key);

        var badges = document.createElement('div');
        badges.className = 'track-card-badges';
        if (tr.chatbotRag) {
          var ragPill = document.createElement('span');
          ragPill.className = 'track-card-pill rag';
          ragPill.textContent = 'Tutor AI (RAG)';
          badges.appendChild(ragPill);
        }
        var lastPill = document.createElement('span');
        lastPill.className = 'track-card-pill last';
        lastPill.setAttribute('data-last-badge', tr.key);
        lastPill.hidden = true;
        lastPill.textContent = 'Terakhir dipilih';
        badges.appendChild(lastPill);
        btn.appendChild(badges);

        if (tr.logo) {
          var img = document.createElement('img');
          img.className = 'track-card-logo';
          img.src = tr.logo;
          img.alt = '';
          img.width = 280;
          img.height = 68;
          btn.appendChild(img);
        }

        var cardTitle = document.createElement('span');
        cardTitle.className = 'track-card-title';
        cardTitle.textContent = tr.name + ' (' + tr.code + ')';
        btn.appendChild(cardTitle);

        if (tr.desc) {
          var cardDesc = document.createElement('span');
          cardDesc.className = 'track-card-desc';
          cardDesc.textContent = tr.desc;
          btn.appendChild(cardDesc);
        }

        if (tr.notice) {
          var notice = document.createElement('strong');
          notice.className = 'track-card-desc';
          notice.textContent = tr.notice.text;
          btn.appendChild(notice);
        }

        var cta = document.createElement('span');
        cta.className = 'track-card-cta';
        cta.textContent = 'Mulai belajar →';
        btn.appendChild(cta);

        grid.appendChild(btn);
      }

      section.appendChild(grid);
      chooserGroupsEl.appendChild(section);
    }

    trackCards = Array.prototype.slice.call(chooserGroupsEl.querySelectorAll('[data-track-choice]'));
  }

  renderChooserCards();

  function updateChooserSelection() {
    if (!chooserEl) return;
    var saved = loadSavedTrack();
    var active = document.body.dataset.track;
    var highlighted = (VALID_TRACKS[active] ? active : null) || saved || DEFAULT_TRACK;

    for (var i = 0; i < trackCards.length; i++) {
      var card = trackCards[i];
      var code = card.getAttribute('data-track-choice');
      var isSelected = code === highlighted;
      card.classList.toggle('is-selected', isSelected);
      if (isSelected) {
        card.setAttribute('aria-current', 'true');
      } else {
        card.removeAttribute('aria-current');
      }
      var lastBadge = card.querySelector('[data-last-badge]');
      if (lastBadge) {
        lastBadge.hidden = saved !== code;
      }
    }
  }

  function applyTrack(trackId, persist) {
    var next = VALID_TRACKS[trackId] ? trackId : DEFAULT_TRACK;
    document.body.dataset.track = next;
    if (persist) {
      saveTrack(next);
    }
    updateChooserSelection();
    try {
      window.dispatchEvent(new CustomEvent('awsprep:trackchange', { detail: { track: next } }));
    } catch (e) {
      /* abaikan bila CustomEvent tidak tersedia */
    }
    return next;
  }

  function selectTrackAndEnter(trackId) {
    var next = VALID_TRACKS[trackId] ? trackId : DEFAULT_TRACK;
    var changed = document.body.dataset.track !== next;
    applyTrack(next, true);
    dismissSplash({ scrollToTop: changed, focusTrack: changed });
  }

  function openChooser(canCancel) {
    chooserCanCancel = Boolean(canCancel);
    openSplash('chooser');
  }

  window.AWSPrep = {
    getTrack: function () {
      return VALID_TRACKS[document.body.dataset.track] ? document.body.dataset.track : DEFAULT_TRACK;
    },
    getSavedTrack: loadSavedTrack,
    setTrack: function (trackId) {
      return applyTrack(trackId, true);
    },
    openChooser: function () {
      openChooser(true);
    }
  };

  /* =========================================================
     SPLASH STATE TRANSITIONS
     ========================================================= */

  function clearSplashTimers() {
    if (dismissTimer) {
      window.clearTimeout(dismissTimer);
      dismissTimer = null;
    }
    if (greetTimer) {
      window.clearTimeout(greetTimer);
      greetTimer = null;
    }
  }

  function openSplash(mode) {
    clearSplashTimers();
    closeNavMenu();
    var mmDialog = document.getElementById('mindmap-dialog');
    if (mmDialog && mmDialog.open && typeof mmDialog.close === 'function') {
      mmDialog.close();
    }

    if (!splashOpen) {
      lastFocusedBeforeSplash = document.activeElement;
    }
    splashOpen = true;
    splashMode = mode;
    isGreeting = false;
    splashEl.classList.remove('is-leaving');
    splashEl.hidden = false;
    document.documentElement.classList.add('splash-open');
    setBackgroundInert(true);

    if (mode === 'checking') {
      if (splashInnerEl) splashInnerEl.classList.remove('is-chooser');
      splashEl.setAttribute('aria-labelledby', 'splash-title');
      if (statusEl) {
        statusEl.textContent = 'Memeriksa sesi…';
        statusEl.hidden = false;
      }
      if (greetEl) greetEl.hidden = true;
      if (cardEl) cardEl.hidden = true;
      if (chooserEl) chooserEl.hidden = true;
    } else if (mode === 'auth') {
      showAuthCardOnSplash();
    } else if (mode === 'chooser') {
      showChooserOnSplash(chooserCanCancel);
    }
  }

  function showAuthCardOnSplash() {
    splashMode = 'auth';
    isGreeting = false;
    if (splashInnerEl) splashInnerEl.classList.remove('is-chooser');
    splashEl.setAttribute('aria-labelledby', 'splash-title');
    if (statusEl) statusEl.hidden = true;
    if (greetEl) greetEl.hidden = true;
    if (chooserEl) chooserEl.hidden = true;
    if (cardEl) cardEl.hidden = false;
    clearServerError();
    clearAllFieldErrors();

    if (!isApiEnabled) {
      if (disabledNoticeEl) disabledNoticeEl.hidden = false;
      setFormDisabledState(true);
      if (guestWrap) guestWrap.hidden = false;
      if (guestBtn) guestBtn.classList.add('primary');
    } else {
      if (disabledNoticeEl) disabledNoticeEl.hidden = true;
      setFormDisabledState(false);
      if (guestWrap) guestWrap.hidden = !ALLOW_GUEST;
      if (guestBtn) guestBtn.classList.remove('primary');
    }

    window.setTimeout(function () {
      if (!splashOpen || splashMode !== 'auth') return;
      if (!isApiEnabled && guestBtn) {
        guestBtn.focus();
      } else if (tabLogin && tabLogin.getAttribute('aria-selected') === 'true' && loginEmail && !loginEmail.disabled) {
        loginEmail.focus();
      } else {
        focusFirstInSplash();
      }
    }, 30);
  }

  function showChooserOnSplash(canCancel) {
    clearSplashTimers();
    splashMode = 'chooser';
    isGreeting = false;
    chooserCanCancel = Boolean(canCancel);
    if (splashInnerEl) splashInnerEl.classList.add('is-chooser');
    splashEl.setAttribute('aria-labelledby', 'chooser-title');
    if (statusEl) statusEl.hidden = true;
    if (greetEl) greetEl.hidden = true;
    if (cardEl) cardEl.hidden = true;
    if (chooserEl) chooserEl.hidden = false;
    if (chooserActionsEl) chooserActionsEl.hidden = !chooserCanCancel;
    updateChooserSelection();

    window.setTimeout(function () {
      if (!splashOpen || splashMode !== 'chooser') return;
      var selected = chooserEl ? chooserEl.querySelector('.track-card.is-selected') : null;
      if (selected) {
        selected.focus();
      } else {
        focusFirstInSplash();
      }
    }, 30);
  }

  function greetAndEnter(name, options) {
    clearSplashTimers();
    var skipChooserIfSaved = Boolean(options && options.skipChooserIfSaved);
    var saved = loadSavedTrack();
    var goStraight = skipChooserIfSaved && Boolean(saved);

    if (goStraight) {
      applyTrack(saved, false);
    }

    splashMode = 'greeting';
    isGreeting = true;
    if (splashInnerEl) splashInnerEl.classList.remove('is-chooser');
    splashEl.setAttribute('aria-labelledby', 'splash-title');
    if (statusEl) statusEl.hidden = true;
    if (cardEl) cardEl.hidden = true;
    if (chooserEl) chooserEl.hidden = true;
    if (greetNameEl) greetNameEl.textContent = 'Halo, ' + name;
    if (greetSubEl) {
      greetSubEl.textContent = goStraight ? 'Membuka materi belajar…' : 'Menyiapkan pilihan materi…';
    }
    if (greetEl) greetEl.hidden = false;

    greetTimer = window.setTimeout(function () {
      greetTimer = null;
      if (!splashOpen) return;
      if (goStraight) {
        dismissSplash();
      } else {
        showChooserOnSplash(false);
      }
    }, GREET_DELAY_MS);
  }

  function dismissSplash(options) {
    if (!splashOpen) return;
    clearSplashTimers();
    splashOpen = false;
    splashMode = 'closed';
    isGreeting = false;
    loginInitiatedFromNav = false;
    chooserCanCancel = false;
    splashEl.classList.add('is-leaving');

    var prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var delay = prefersReduced ? 10 : FADE_DURATION_MS;

    dismissTimer = window.setTimeout(function () {
      dismissTimer = null;
      splashEl.hidden = true;
      splashEl.classList.remove('is-leaving');
      if (splashInnerEl) splashInnerEl.classList.remove('is-chooser');
      document.documentElement.classList.remove('splash-open');
      setBackgroundInert(false);

      if (options && options.scrollToTop) {
        window.scrollTo(0, 0);
      }

      if (options && options.focusTrack) {
        var activePanel = document.getElementById('track-' + (document.body.dataset.track || DEFAULT_TRACK));
        var heading = activePanel ? activePanel.querySelector('h1') : null;
        if (heading) {
          if (!heading.hasAttribute('tabindex')) heading.setAttribute('tabindex', '-1');
          try {
            heading.focus({ preventScroll: true });
          } catch (e) {
            /* abaikan */
          }
          lastFocusedBeforeSplash = null;
          return;
        }
      }

      if (lastFocusedBeforeSplash && document.body.contains(lastFocusedBeforeSplash) && lastFocusedBeforeSplash !== document.body && !splashEl.contains(lastFocusedBeforeSplash)) {
        try {
          lastFocusedBeforeSplash.focus();
        } catch (e) {
          /* abaikan */
        }
      }
      lastFocusedBeforeSplash = null;
    }, delay);
  }

  function setFormDisabledState(disabled) {
    var controls = cardEl ? cardEl.querySelectorAll('form input, form button') : [];
    for (var i = 0; i < controls.length; i++) {
      controls[i].disabled = disabled;
    }
  }

  /* =========================================================
     TABS ("Masuk" / "Daftar")
     ========================================================= */

  function selectTab(which) {
    var isLogin = which === 'login';
    if (tabLogin) {
      tabLogin.setAttribute('aria-selected', String(isLogin));
      tabLogin.tabIndex = isLogin ? 0 : -1;
      tabLogin.classList.toggle('is-active', isLogin);
    }
    if (tabReg) {
      tabReg.setAttribute('aria-selected', String(!isLogin));
      tabReg.tabIndex = isLogin ? -1 : 0;
      tabReg.classList.toggle('is-active', !isLogin);
    }
    if (panelLogin) panelLogin.hidden = !isLogin;
    if (panelReg) panelReg.hidden = isLogin;

    clearServerError();
    clearAllFieldErrors();
  }

  if (tabLogin) {
    tabLogin.addEventListener('click', function () {
      if (isSubmitting) return;
      selectTab('login');
      if (loginEmail && !loginEmail.disabled) loginEmail.focus();
    });
    tabLogin.addEventListener('keydown', function (e) {
      if (isSubmitting) return;
      if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
        e.preventDefault();
        selectTab('register');
        if (tabReg) tabReg.focus();
      }
    });
  }

  if (tabReg) {
    tabReg.addEventListener('click', function () {
      if (isSubmitting) return;
      selectTab('register');
      if (regName && !regName.disabled) regName.focus();
    });
    tabReg.addEventListener('keydown', function (e) {
      if (isSubmitting) return;
      if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
        e.preventDefault();
        selectTab('login');
        if (tabLogin) tabLogin.focus();
      }
    });
  }

  /* =========================================================
     PASSWORD VISIBILITY TOGGLES
     ========================================================= */

  var pwToggles = splashEl.querySelectorAll('[data-pw-toggle]');
  for (var t = 0; t < pwToggles.length; t++) {
    (function (btn) {
      btn.addEventListener('click', function () {
        var targetId = btn.getAttribute('data-pw-toggle');
        var input = targetId ? document.getElementById(targetId) : null;
        if (!input) return;
        var isShown = input.type === 'text';
        input.type = isShown ? 'password' : 'text';
        btn.setAttribute('aria-pressed', String(!isShown));
        btn.textContent = isShown ? 'Tampilkan' : 'Sembunyikan';
        btn.setAttribute('aria-label', (isShown ? 'Tampilkan' : 'Sembunyikan') + ' password');
      });
    })(pwToggles[t]);
  }

  /* =========================================================
     VALIDATION & ERROR HELPERS
     ========================================================= */

  function isValidEmail(val) {
    if (!val || val.length > 254) return false;
    return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(val);
  }

  function isStrongPassword(val) {
    if (typeof val !== 'string' || val.length < 8 || val.length > 128) return false;
    return /[A-Za-z]/.test(val) && /[0-9]/.test(val);
  }

  function setFieldError(inputEl, message) {
    if (!inputEl) return;
    var errEl = document.getElementById(inputEl.id + '-err');
    if (message) {
      inputEl.setAttribute('aria-invalid', 'true');
      if (errEl) {
        errEl.textContent = message;
        errEl.hidden = false;
      }
    } else {
      inputEl.removeAttribute('aria-invalid');
      if (errEl) {
        errEl.textContent = '';
        errEl.hidden = true;
      }
    }
  }

  function clearAllFieldErrors() {
    var fields = [loginEmail, loginPw, regName, regEmail, regPw, regPw2];
    for (var i = 0; i < fields.length; i++) {
      setFieldError(fields[i], '');
    }
  }

  function showServerError(msg) {
    if (!serverErrEl) return;
    serverErrEl.textContent = msg || 'Terjadi kesalahan. Silakan coba lagi.';
    serverErrEl.hidden = false;
  }

  function clearServerError() {
    if (!serverErrEl) return;
    serverErrEl.textContent = '';
    serverErrEl.hidden = true;
  }

  function setButtonLoading(btn, loading, idleText) {
    if (!btn) return;
    btn.disabled = loading;
    btn.setAttribute('aria-busy', String(loading));
    btn.textContent = loading ? 'Memproses…' : idleText;
    if (tabLogin) tabLogin.disabled = loading;
    if (tabReg) tabReg.disabled = loading;
    if (guestBtn) guestBtn.disabled = loading;
  }

  // Hapus pesan error saat pengguna mengetik ulang
  [loginEmail, loginPw, regName, regEmail, regPw, regPw2].forEach(function (inp) {
    if (!inp) return;
    inp.addEventListener('input', function () {
      setFieldError(inp, '');
      clearServerError();
    });
  });

  /* =========================================================
     FORM SUBMISSIONS
     ========================================================= */

  if (loginForm) {
    loginForm.addEventListener('submit', function (e) {
      e.preventDefault();
      if (isSubmitting || !isApiEnabled) return;

      clearServerError();
      clearAllFieldErrors();

      var emailVal = loginEmail ? loginEmail.value.trim().toLowerCase() : '';
      var pwVal = loginPw ? loginPw.value : '';
      var firstInvalid = null;

      if (!isValidEmail(emailVal)) {
        setFieldError(loginEmail, 'Masukkan alamat email yang valid.');
        firstInvalid = firstInvalid || loginEmail;
      }
      if (!pwVal || pwVal.length < 8 || pwVal.length > 128) {
        setFieldError(loginPw, 'Password minimal 8 karakter.');
        firstInvalid = firstInvalid || loginPw;
      }

      if (firstInvalid) {
        firstInvalid.focus();
        return;
      }

      isSubmitting = true;
      setButtonLoading(loginSubmit, true, 'Masuk');

      apiRequest('login', {
        email: emailVal,
        password: pwVal,
        sessionDays: SESSION_DAYS
      }, '').then(function (res) {
        isSubmitting = false;
        setButtonLoading(loginSubmit, false, 'Masuk');

        if (res && res.ok && res.token && res.user) {
          if (loginPw) loginPw.value = '';
          setSession({
            token: res.token,
            name: res.user.name,
            email: res.user.email,
            expiresAt: res.expiresAt
          });
          greetAndEnter(res.user.name);
        } else {
          showServerError((res && res.error) || 'Email atau password salah');
        }
      });
    });
  }

  if (regForm) {
    regForm.addEventListener('submit', function (e) {
      e.preventDefault();
      if (isSubmitting || !isApiEnabled) return;

      clearServerError();
      clearAllFieldErrors();

      var nameVal = regName ? regName.value.trim() : '';
      var emailVal = regEmail ? regEmail.value.trim().toLowerCase() : '';
      var pwVal = regPw ? regPw.value : '';
      var pw2Val = regPw2 ? regPw2.value : '';
      var firstInvalid = null;

      if (nameVal.length < 2 || nameVal.length > 60) {
        setFieldError(regName, 'Nama harus antara 2 sampai 60 karakter.');
        firstInvalid = firstInvalid || regName;
      }
      if (!isValidEmail(emailVal)) {
        setFieldError(regEmail, 'Masukkan alamat email yang valid.');
        firstInvalid = firstInvalid || regEmail;
      }
      if (!isStrongPassword(pwVal)) {
        setFieldError(regPw, 'Password minimal 8 karakter, berisi minimal 1 huruf dan 1 angka.');
        firstInvalid = firstInvalid || regPw;
      }
      if (pw2Val !== pwVal) {
        setFieldError(regPw2, 'Ulangi password harus sama persis dengan password.');
        firstInvalid = firstInvalid || regPw2;
      }

      if (firstInvalid) {
        firstInvalid.focus();
        return;
      }

      isSubmitting = true;
      setButtonLoading(regSubmit, true, 'Daftar');

      apiRequest('register', {
        name: nameVal,
        email: emailVal,
        password: pwVal,
        sessionDays: SESSION_DAYS
      }, '').then(function (res) {
        isSubmitting = false;
        setButtonLoading(regSubmit, false, 'Daftar');

        if (res && res.ok && res.token && res.user) {
          if (regPw) regPw.value = '';
          if (regPw2) regPw2.value = '';
          setSession({
            token: res.token,
            name: res.user.name,
            email: res.user.email,
            expiresAt: res.expiresAt
          });
          greetAndEnter(res.user.name);
        } else {
          showServerError((res && res.error) || 'Pendaftaran gagal. Silakan coba lagi.');
        }
      });
    });
  }

  if (guestBtn) {
    guestBtn.addEventListener('click', function () {
      if (!canUseGuest || isSubmitting) return;
      if (loginInitiatedFromNav) {
        dismissSplash();
      } else {
        showChooserOnSplash(false);
      }
    });
  }

  /* Track chooser card interactions */
  for (var c = 0; c < trackCards.length; c++) {
    (function (card, idx) {
      card.addEventListener('click', function () {
        var choice = card.getAttribute('data-track-choice');
        selectTrackAndEnter(choice);
      });
      card.addEventListener('keydown', function (e) {
        if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
          e.preventDefault();
          trackCards[(idx + 1) % trackCards.length].focus();
        } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
          e.preventDefault();
          trackCards[(idx - 1 + trackCards.length) % trackCards.length].focus();
        }
      });
    })(trackCards[c], c);
  }

  if (chooserCloseBtn) {
    chooserCloseBtn.addEventListener('click', function () {
      if (chooserCanCancel) {
        dismissSplash();
      }
    });
  }

  if (navSwitchTrackBtn) {
    navSwitchTrackBtn.addEventListener('click', function () {
      openChooser(true);
    });
  }

  /* =========================================================
     STICKY NAV ACCOUNT BUTTON & MENU
     ========================================================= */

  function closeNavMenu() {
    if (!navMenu || !navBtn) return;
    navMenu.hidden = true;
    navBtn.setAttribute('aria-expanded', 'false');
  }

  function positionNavMenu() {
    if (!navMenu || !navAcct) return;
    navMenu.classList.remove('align-left');
    var menuWidth = navMenu.offsetWidth || 200;
    var acctRect = navAcct.getBoundingClientRect();
    var vw = document.documentElement.clientWidth || window.innerWidth;
    var wouldClipLeft = acctRect.right - menuWidth < 12;
    var fitsLeftAligned = acctRect.left + menuWidth <= vw - 12;
    if (wouldClipLeft && fitsLeftAligned) {
      navMenu.classList.add('align-left');
    }
  }

  function openNavMenu() {
    if (!navMenu || !navBtn) return;
    navMenu.hidden = false;
    positionNavMenu();
    navBtn.setAttribute('aria-expanded', 'true');
  }

  function updateNavUI() {
    var loggedIn = Boolean(currentSession && currentSession.token && currentSession.name);
    document.body.dataset.authState = loggedIn ? 'user' : 'guest';
    if (!navBtn) return;
    closeNavMenu();
    navBtn.classList.toggle('is-auth-user', loggedIn);
    navBtn.classList.toggle('is-auth-guest', !loggedIn);
    if (loggedIn) {
      navBtn.textContent = '';
      var dot = document.createElement('span');
      dot.className = 'nav-auth-dot';
      dot.setAttribute('aria-hidden', 'true');
      navBtn.appendChild(dot);
      navBtn.appendChild(document.createTextNode(currentSession.name + ' ▾'));
      navBtn.setAttribute('aria-haspopup', 'menu');
      navBtn.setAttribute('aria-expanded', 'false');
      navBtn.setAttribute('aria-label', 'Menu akun ' + currentSession.name + ' (akses penuh)');
      if (navMenuEmail) navMenuEmail.textContent = currentSession.email;
    } else {
      navBtn.textContent = '';
      var gDot = document.createElement('span');
      gDot.className = 'nav-auth-dot';
      gDot.setAttribute('aria-hidden', 'true');
      navBtn.appendChild(gDot);
      navBtn.appendChild(document.createTextNode('Tamu · Masuk'));
      navBtn.removeAttribute('aria-haspopup');
      navBtn.removeAttribute('aria-expanded');
      navBtn.setAttribute('aria-label', 'Mode tamu (akses terbatas). Klik untuk masuk atau daftar');
      if (navMenuEmail) navMenuEmail.textContent = '';
    }
  }

  if (navBtn) {
    navBtn.addEventListener('click', function () {
      if (currentSession) {
        if (navMenu && navMenu.hidden) {
          openNavMenu();
        } else {
          closeNavMenu();
        }
      } else {
        loginInitiatedFromNav = true;
        selectTab('login');
        openSplash('auth');
      }
    });
  }

  if (logoutBtn) {
    logoutBtn.addEventListener('click', function () {
      var tokenToRevoke = currentSession ? currentSession.token : '';
      cancelSilentRetry();
      closeNavMenu();
      setSession(null);

      if (tokenToRevoke && isApiEnabled) {
        apiRequest('logout', { token: tokenToRevoke }, tokenToRevoke);
      }

      if (isApiEnabled && !ALLOW_GUEST) {
        selectTab('login');
        openSplash('auth');
      }
    });
  }

  document.addEventListener('click', function (e) {
    if (!navMenu || navMenu.hidden || !navAcct) return;
    if (!navAcct.contains(e.target)) {
      closeNavMenu();
    }
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && navMenu && !navMenu.hidden) {
      closeNavMenu();
      if (navBtn) navBtn.focus();
    }
  });

  /* =========================================================
     SILENT SESSION RETRY (when offline at initial load)
     ========================================================= */

  function cancelSilentRetry() {
    pendingSilentRetry = false;
    if (silentRetryTimer) {
      window.clearTimeout(silentRetryTimer);
      silentRetryTimer = null;
    }
    if (silentRetryOnlineHandler) {
      window.removeEventListener('online', silentRetryOnlineHandler);
      silentRetryOnlineHandler = null;
    }
  }

  function scheduleSilentRetry() {
    if (pendingSilentRetry || !currentSession || !isApiEnabled) return;
    pendingSilentRetry = true;

    function runRetry() {
      if (!pendingSilentRetry || !currentSession || !isApiEnabled) return;
      if (silentRetryTimer) {
        window.clearTimeout(silentRetryTimer);
        silentRetryTimer = null;
      }
      var checkedToken = currentSession.token;
      apiRequest('session', {}, checkedToken).then(function (res) {
        if (!currentSession || currentSession.token !== checkedToken) {
          cancelSilentRetry();
          return;
        }
        if (res && res.ok && res.user) {
          cancelSilentRetry();
          setSession({
            token: checkedToken,
            name: res.user.name,
            email: res.user.email,
            expiresAt: res.expiresAt || currentSession.expiresAt
          });
        } else if (res && !res.networkError) {
          // Server secara tegas menyatakan sesi tidak valid/kedaluwarsa
          cancelSilentRetry();
          setSession(null);
          if (isApiEnabled && !ALLOW_GUEST && splashMode !== 'auth') {
            selectTab('login');
            openSplash('auth');
            showServerError('Sesi login kamu telah berakhir. Silakan masuk kembali.');
          }
        } else {
          // Masih gagal jaringan: coba lagi nanti tanpa memblokir pengguna
          silentRetryTimer = window.setTimeout(runRetry, SILENT_RETRY_MS * 2);
        }
      });
    }

    silentRetryTimer = window.setTimeout(runRetry, SILENT_RETRY_MS);
    silentRetryOnlineHandler = function onOnline() {
      if (silentRetryOnlineHandler) {
        window.removeEventListener('online', silentRetryOnlineHandler);
        silentRetryOnlineHandler = null;
      }
      runRetry();
    };
    window.addEventListener('online', silentRetryOnlineHandler);
  }

  /* =========================================================
     INITIAL BOOT SEQUENCE
     ========================================================= */

  (function boot() {
    applyTrack(loadSavedTrack() || DEFAULT_TRACK, false);
    selectTab('login');
    var stored = loadStoredSession();

    if (!isApiEnabled) {
      // API belum dikonfigurasi: tampilkan splash dengan pemberitahuan dan mode tamu
      currentSession = null;
      updateNavUI();
      openSplash('auth');
      return;
    }

    if (stored && !isSessionExpiredLocally(stored)) {
      // Ada token tersimpan: validasi ke backend
      currentSession = stored;
      updateNavUI();
      openSplash('checking');

      apiRequest('session', {}, stored.token).then(function (res) {
        if (res && res.ok && res.user) {
          setSession({
            token: stored.token,
            name: res.user.name,
            email: res.user.email,
            expiresAt: res.expiresAt || stored.expiresAt
          });
          greetAndEnter(res.user.name, { skipChooserIfSaved: true });
        } else if (res && res.networkError) {
          // Gagal jaringan: tetap izinkan masuk dengan nama cache dan cek ulang diam-diam nanti
          notifyChange();
          greetAndEnter(stored.name, { skipChooserIfSaved: true });
          scheduleSilentRetry();
        } else {
          // Server menolak token (tidak valid / kedaluwarsa / dicabut)
          setSession(null);
          showAuthCardOnSplash();
          showServerError('Sesi login kamu telah berakhir. Silakan masuk kembali.');
        }
      });
    } else {
      var hadExpiredSession = Boolean(stored);
      if (stored) clearStoredSession();
      currentSession = null;
      updateNavUI();
      openSplash('auth');
      if (hadExpiredSession) {
        showServerError('Sesi login kamu telah berakhir. Silakan masuk kembali.');
      }
    }
  })();
})();
