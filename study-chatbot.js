/* Tutor AI (RAG) untuk jalur AWS Practitioner (AIF-C01 & CLF-C02).
   - 100% client-side hybrid RAG (BM25 + alias expansion + field weights), works on GitHub Pages & file://.
   - BYOK (Bring Your Own Key): pengguna wajib memakai API key AI miliknya sendiri.
   - Tampilan & batasan dibedakan secara tegas antara Mode Tamu vs Mode Login. */
(function () {
  'use strict';

  var GUEST_DAILY_LIMIT = 5;
  var GUEST_TOP_K = 3;
  var USER_TOP_K = 5;
  var MAX_USER_HISTORY_TURNS = 8;
  var MAX_SAVED_MESSAGES = 40;
  var REQUEST_TIMEOUT_MS = 45000;

  var GUEST_QUOTA_KEY = 'aws_prep_chat_guest_quota_v1';
  var SESSION_CFG_KEY = 'aws_prep_chat_cfg_session_v1';
  var USER_CFG_PREFIX = 'aws_prep_chat_cfg_u_';
  var USER_HIST_PREFIX = 'aws_prep_chat_hist_u_';

  var STOPWORDS = Object.create(null);
  (
    'yang dan di ke dari untuk dengan pada ini itu adalah sebagai atau dalam oleh agar supaya juga ' +
    'bisa dapat akan sudah belum tidak bukan apa siapa kapan dimana mana bagaimana kenapa mengapa ' +
    'jadi jika kalau bila saat ketika karena tentang antara lebih paling sangat hanya saja pun nya ' +
    'saya aku kamu anda kita kami mereka saya dong sih kok ya kak min tolong jelaskan jelasin kasih ' +
    'tahu tau soal tentangnya maksudnya bedanya apa bedanya perbedaan ' +
    'the a an and or of to in for on with by at is are was were be been being have has had do does ' +
    'did what why how when where which who can could should would will shall this that these those ' +
    'it its from as about into than then vs versus'
  ).split(/\s+/).forEach(function (w) {
    if (w) STOPWORDS[w] = true;
  });

  var SYNONYMS = {
    rag: ['retrieval', 'knowledge', 'bases', 'vector', 'embedding', 'grounding', 'chunking'],
    kb: ['knowledge', 'bases', 'bedrock', 'rag'],
    fm: ['foundation', 'model', 'bedrock', 'nova', 'llm'],
    llm: ['foundation', 'model', 'bedrock', 'genai', 'token'],
    genai: ['generative', 'foundation', 'model', 'bedrock'],
    halusinasi: ['hallucination', 'grounding', 'guardrails', 'rag', 'veracity'],
    hallucination: ['halusinasi', 'grounding', 'guardrails', 'rag'],
    biaya: ['cost', 'pricing', 'billing', 'budgets', 'explorer', 'savings', 'reserved', 'capex', 'opex'],
    harga: ['pricing', 'cost', 'billing', 'calculator', 'savings', 'reserved'],
    tagihan: ['billing', 'cost', 'budgets', 'explorer', 'organizations', 'consolidated'],
    hemat: ['savings', 'reserved', 'spot', 'rightsizing', 'cost', 'optimization'],
    keamanan: ['security', 'iam', 'kms', 'vpc', 'guardrails', 'macie', 'shield', 'waf', 'shared', 'responsibility'],
    aman: ['security', 'iam', 'kms', 'encryption', 'guardrails', 'privatelink'],
    enkripsi: ['encryption', 'kms', 'tls', 'rest', 'transit'],
    suara: ['speech', 'audio', 'polly', 'transcribe', 'lex'],
    audio: ['speech', 'suara', 'polly', 'transcribe'],
    gambar: ['image', 'rekognition', 'textract', 'multimodal'],
    video: ['rekognition', 'multimodal', 'automation'],
    dokumen: ['document', 'textract', 'comprehend', 'knowledge', 'bases'],
    teks: ['text', 'comprehend', 'translate', 'polly', 'textract'],
    sentimen: ['sentiment', 'comprehend', 'entities'],
    terjemah: ['translate', 'translation', 'multilingual', 'bleu'],
    agent: ['agentcore', 'agents', 'lambda', 'flows', 'mcp', 'tools'],
    agen: ['agent', 'agentcore', 'agents', 'lambda', 'flows'],
    migrasi: ['migration', 'rehost', 'replatform', 'refactor', 'repurchase', 'retire', 'retain', 'relocate', 'caf'],
    pindah: ['migration', 'migrasi', 'rehost', 'caf', 'snow'],
    tanggung: ['responsibility', 'shared', 'scoping', 'matrix'],
    jawab: ['responsibility', 'shared', 'scoping', 'matrix'],
    overfit: ['overfitting', 'variance', 'regularization', 'underfitting'],
    overfitting: ['variance', 'underfitting', 'bias', 'generalization'],
    underfitting: ['bias', 'overfitting', 'variance'],
    evaluasi: ['evaluation', 'metrics', 'bleu', 'rouge', 'bertscore', 'perplexity', 'precision', 'recall', 'auc'],
    metrik: ['metrics', 'bleu', 'rouge', 'bertscore', 'perplexity', 'precision', 'recall', 'f1', 'auc'],
    jaringan: ['network', 'vpc', 'subnet', 'security', 'group', 'nacl', 'cloudfront', 'route', 'privatelink'],
    penyimpanan: ['storage', 's3', 'ebs', 'efs', 'glacier', 'object', 'block', 'file'],
    basis: ['database', 'rds', 'aurora', 'dynamodb', 'redshift'],
    dukungan: ['support', 'plan', 'basic', 'developer', 'business', 'enterprise', 'tam'],
    tutup: ['maintenance', 'sunset', 'shutdown', 'deprecated', 'pelanggan', 'lama'],
    berakhir: ['sunset', 'shutdown', 'maintenance', 'berhenti'],
    lama: ['maintenance', 'classic', 'legacy', 'sunset', 'renamed'],
    baru: ['renamed', 'agentcore', 'kiro', 'quick']
  };

  var PROVIDERS = {
    gemini: {
      id: 'gemini',
      label: 'Google Gemini',
      badge: 'tier gratis',
      defaultModel: 'gemini-2.5-flash',
      models: ['gemini-2.5-flash', 'gemini-2.5-flash-lite', 'gemini-2.5-pro'],
      keyPlaceholder: 'AIza...',
      keyHint: 'Buat API key gratis di Google AI Studio (aistudio.google.com/apikey).',
      keyUrl: 'https://aistudio.google.com/apikey',
      needsBaseUrl: false,
      allowEmptyKey: false
    },
    openai: {
      id: 'openai',
      label: 'OpenAI',
      badge: 'Pay-as-you-go',
      defaultModel: 'gpt-4o-mini',
      models: ['gpt-4o-mini', 'gpt-4.1-mini', 'gpt-4.1'],
      keyPlaceholder: 'sk-...',
      keyHint: 'Gunakan API key dari platform.openai.com/api-keys.',
      keyUrl: 'https://platform.openai.com/api-keys',
      needsBaseUrl: false,
      allowEmptyKey: false
    },
    groq: {
      id: 'groq',
      label: 'Groq',
      badge: 'Cepat · tier gratis',
      defaultModel: 'llama-3.3-70b-versatile',
      models: ['llama-3.3-70b-versatile', 'llama-3.1-8b-instant'],
      keyPlaceholder: 'gsk_...',
      keyHint: 'Buat API key di console.groq.com/keys.',
      keyUrl: 'https://console.groq.com/keys',
      needsBaseUrl: false,
      allowEmptyKey: false
    },
    openrouter: {
      id: 'openrouter',
      label: 'OpenRouter',
      badge: 'Multi-model',
      defaultModel: 'google/gemini-2.5-flash',
      models: ['google/gemini-2.5-flash', 'openai/gpt-4o-mini', 'anthropic/claude-3.5-haiku'],
      keyPlaceholder: 'sk-or-v1-...',
      keyHint: 'Gunakan API key dari openrouter.ai/keys.',
      keyUrl: 'https://openrouter.ai/keys',
      needsBaseUrl: false,
      allowEmptyKey: false
    },
    anthropic: {
      id: 'anthropic',
      label: 'Anthropic (Claude)',
      badge: 'Direct browser',
      defaultModel: 'claude-haiku-4-5',
      models: ['claude-haiku-4-5', 'claude-sonnet-4-5'],
      keyPlaceholder: 'sk-ant-...',
      keyHint: 'Gunakan API key dari console.anthropic.com/settings/keys.',
      keyUrl: 'https://console.anthropic.com/settings/keys',
      needsBaseUrl: false,
      allowEmptyKey: false
    },
    custom: {
      id: 'custom',
      label: 'Custom / Ollama',
      badge: 'OpenAI-compatible',
      defaultModel: 'llama3.2',
      models: [],
      keyPlaceholder: 'Kosongkan jika localhost tanpa key',
      keyHint: 'Cocok untuk proxy pribadi atau Ollama lokal (mis. http://localhost:11434/v1/chat/completions).',
      keyUrl: '',
      needsBaseUrl: true,
      defaultBaseUrl: 'http://localhost:11434/v1/chat/completions',
      allowEmptyKey: true
    }
  };

  var TUTOR_MODES = [
    {
      id: 'tanya',
      label: 'Tanya materi',
      desc: 'Jawaban runtut dalam bahasa Indonesia dengan kata kunci ujian bahasa Inggris.',
      prompt: 'Jawab jelas, terstruktur, dan ringkas dalam bahasa Indonesia. Sertakan istilah/kata kunci ujian bahasa Inggris yang relevan.'
    },
    {
      id: 'beda',
      label: 'Beda tipis & jebakan',
      desc: 'Fokus membandingkan layanan mirip dan jebakan yang sering muncul di soal.',
      prompt: 'Fokuskan jawaban pada perbandingan langsung antar layanan/konsep yang sering tertukar, kata kunci pemicu di soal, dan jebakan ujian yang harus diwaspadai.'
    },
    {
      id: 'kuis',
      label: 'Kuis lisan (Socratic)',
      desc: 'Tutor memberi 1 skenario singkat untuk menguji pemahamanmu terlebih dulu.',
      prompt: 'Gunakan gaya bimbingan Socratic: jawab singkat poin inti jika user bertanya, lalu akhiri dengan 1 pertanyaan skenario singkat (pilihan A/B/C atau tanya balik) berbasis materi RAG untuk mengecek pemahaman user. Jika user sedang menjawab kuis sebelumnya, beri umpan balik benar/salah dan alasannya.'
    },
    {
      id: 'ringkas',
      label: 'Ringkas cepat',
      desc: 'Poin-poin super padat siap hafal menjelang ujian.',
      prompt: 'Sajikan jawaban dalam format cheat-sheet super padat (maksimal 5–6 poin bullet singkat + 1 baris "Ingat cepat" untuk ujian).'
    }
  ];

  var STARTER_PROMPTS = {
    aif: [
      'Apa beda RAG, fine-tuning, dan continued pre-training di Bedrock?',
      'Kapan pakai Bedrock Guardrails vs AWS IAM?',
      'Apa beda metrik BLEU, ROUGE, dan BERTScore?',
      'Layanan AI AWS apa saja yang sudah tutup untuk pelanggan baru atau berhenti?'
    ],
    clf: [
      'Jelaskan Shared Responsibility Model antara AWS dan pelanggan',
      'Apa beda Savings Plans vs Reserved Instances vs Spot Instances?',
      'Sebutkan 7 Rs strategi migrasi AWS dan kapan masing-masing dipakai',
      'Apa beda Security Group dan Network ACL di VPC?'
    ]
  };

  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function stripHtml(html) {
    return String(html == null ? '' : html)
      .replace(/<[^>]+>/g, ' ')
      .replace(/&amp;/g, '&')
      .replace(/&lt;/g, '<')
      .replace(/&gt;/g, '>')
      .replace(/&quot;/g, '"')
      .replace(/&#39;/g, "'")
      .replace(/&nbsp;/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function hashKey(str) {
    var s = String(str || '').toLowerCase().trim();
    var h = 2166136261;
    for (var i = 0; i < s.length; i++) {
      h ^= s.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return (h >>> 0).toString(16);
  }

  function todayStr() {
    var d = new Date();
    var m = d.getMonth() + 1;
    var day = d.getDate();
    return d.getFullYear() + '-' + (m < 10 ? '0' + m : String(m)) + '-' + (day < 10 ? '0' + day : String(day));
  }

  function safeStorageGet(store, key) {
    try {
      return store ? store.getItem(key) : null;
    } catch (e) {
      return null;
    }
  }

  function safeStorageSet(store, key, val) {
    try {
      if (store) store.setItem(key, String(val));
      return true;
    } catch (e) {
      return false;
    }
  }

  function safeStorageRemove(store, key) {
    try {
      if (store) store.removeItem(key);
    } catch (e) {
      /* ignore */
    }
  }

  function getAuthState() {
    var auth = window.AIFAuth;
    if (auth && typeof auth.isLoggedIn === 'function' && auth.isLoggedIn()) {
      var u = typeof auth.getUser === 'function' ? auth.getUser() : null;
      if (u && u.email) {
        return {
          loggedIn: true,
          name: u.name || 'Pengguna',
          email: u.email,
          userHash: hashKey(u.email)
        };
      }
    }
    return {
      loggedIn: false,
      name: 'Tamu',
      email: '',
      userHash: ''
    };
  }

  function isPractitionerTrack(track) {
    if (!track) return false;
    if (typeof track.chatbotRag === 'boolean') return track.chatbotRag;
    return track.level === 'Foundational';
  }

  /* =========================================================
     1. CLIENT-SIDE HYBRID RAG ENGINE (BM25 + SYNONYMS + BOOST)
     ========================================================= */

  function tokenize(text, keepStopwords) {
    var clean = String(text || '')
      .toLowerCase()
      .replace(/[^\p{L}\p{N}\-/.]+/gu, ' ')
      .replace(/\s+/g, ' ')
      .trim();
    if (!clean) return [];
    var parts = clean.split(' ');
    var out = [];
    for (var i = 0; i < parts.length; i++) {
      var raw = parts[i].replace(/^[-/.]+|[-/.]+$/g, '');
      if (!raw) continue;
      if (raw.length === 1 && !/^[0-9]$/.test(raw)) continue;
      if (!keepStopwords && STOPWORDS[raw]) continue;
      out.push(raw);
      if (raw.indexOf('-') !== -1 || raw.indexOf('/') !== -1) {
        var subs = raw.split(/[-/]+/);
        for (var j = 0; j < subs.length; j++) {
          if (subs[j].length >= 2 && (!STOPWORDS[subs[j]] || keepStopwords)) {
            out.push(subs[j]);
          }
        }
      }
    }
    return out;
  }

  function expandQueryTokens(tokens) {
    var expanded = Object.create(null);
    for (var i = 0; i < tokens.length; i++) {
      var t = tokens[i];
      expanded[t] = Math.max(expanded[t] || 0, 1.0);
      if (SYNONYMS[t]) {
        var syns = SYNONYMS[t];
        for (var j = 0; j < syns.length; j++) {
          expanded[syns[j]] = Math.max(expanded[syns[j]] || 0, 0.55);
        }
      }
    }
    return expanded;
  }

  function makeExcerpt(text, maxLen) {
    var s = String(text || '').trim();
    if (s.length <= maxLen) return s;
    return s.slice(0, maxLen - 1).replace(/\s+\S*$/, '') + '…';
  }

  function buildKnowledgeBase(track, data, bedaTipisPairs) {
    var chunks = [];
    if (!track || !data) return { trackKey: '', code: '', chunks: [], df: {}, avgLen: 1 };

    var domains = Array.isArray(data.domains) ? data.domains : [];
    var services = Array.isArray(data.services) ? data.services : [];
    var resources = Array.isArray(data.resources) ? data.resources : [];
    var pairs = Array.isArray(bedaTipisPairs) ? bedaTipisPairs : [];

    // 1. Domains & tasks + traps
    for (var dIdx = 0; dIdx < domains.length; dIdx++) {
      var dom = domains[dIdx];
      var domFlows = Array.isArray(dom.flows)
        ? dom.flows.map(function (fl) {
            var steps = Array.isArray(fl.s)
              ? fl.s.map(function (st) { return stripHtml(st[0]) + ': ' + stripHtml(st[1]); }).join(' → ')
              : '';
            return stripHtml(fl.t) + ' — ' + steps + (fl.lp ? '. ' + stripHtml(fl.lp) : '');
          }).join(' | ')
        : '';
      var domNest = Array.isArray(dom.nest)
        ? dom.nest.map(function (x) { return stripHtml(x[0]) + ' (' + stripHtml(x[1]) + ')'; }).join(' > ')
        : '';

      var domText = [
        'Bab ' + dom.n + ' (' + dom.name + ' / ' + dom.idn + ', bobot ' + (dom.weight || '-') + ').',
        stripHtml(dom.one || ''),
        stripHtml(dom.intro || ''),
        domFlows ? ('Alur penting: ' + domFlows) : '',
        domNest ? ('Hierarki: ' + domNest) : ''
      ].filter(Boolean).join(' ');

      chunks.push({
        id: track.key + '-dom-' + dom.n,
        type: 'domain',
        badge: 'Bab ' + dom.n,
        title: 'Bab ' + dom.n + ' · ' + dom.idn + ' (' + dom.name + ')',
        keywords: dom.name + ' ' + dom.idn + ' bab ' + dom.n + ' domain ' + dom.n,
        bab: dom.n,
        route: '#bab-' + dom.n,
        url: '',
        text: domText
      });

      var tasks = Array.isArray(dom.tasks) ? dom.tasks : [];
      for (var tIdx = 0; tIdx < tasks.length; tIdx++) {
        var task = tasks[tIdx];
        var bullets = Array.isArray(task.p) ? task.p.map(stripHtml).join(' ') : '';
        var kwPairs = Array.isArray(task.k)
          ? task.k.map(function (pair) {
              return Array.isArray(pair) ? (stripHtml(pair[0]) + ' = ' + stripHtml(pair[1])) : stripHtml(pair);
            }).join('; ')
          : '';
        var svcs = Array.isArray(task.s) ? task.s.map(stripHtml).join(', ') : '';

        var taskText = [
          'Topik ' + task.c + ' (' + stripHtml(task.t) + '): ' + stripHtml(task.d || ''),
          bullets,
          kwPairs ? ('Kata kunci ujian: ' + kwPairs + '.') : '',
          svcs ? ('Layanan AWS terkait: ' + svcs + '.') : ''
        ].filter(Boolean).join(' ');

        chunks.push({
          id: track.key + '-task-' + task.c,
          type: 'task',
          badge: 'Topik ' + task.c,
          title: 'Bab ' + dom.n + ' · Topik ' + task.c + ' — ' + stripHtml(task.t),
          keywords: kwPairs + ' ' + svcs + ' ' + stripHtml(task.t),
          bab: dom.n,
          route: '#bab-' + dom.n + '/' + task.c,
          url: '',
          text: taskText
        });

        var traps = Array.isArray(task.traps) ? task.traps : [];
        for (var trIdx = 0; trIdx < traps.length; trIdx++) {
          var tr = traps[trIdx];
          var trapText = 'Jebakan ujian ' + (tr.id || '') + ' (Bab ' + dom.n + ', Topik ' + task.c + ' — ' + stripHtml(task.t) + '): ' +
            stripHtml(tr.id_text || '') + ' (EN: ' + stripHtml(tr.en || '') + ')';
          chunks.push({
            id: track.key + '-trap-' + (tr.id || (dom.n + '-' + trIdx)),
            type: 'trap',
            badge: 'Jebakan ' + (tr.id || task.c),
            title: 'Jebakan ujian ' + (tr.id || '') + ' · Topik ' + task.c,
            keywords: stripHtml(task.t) + ' ' + stripHtml(tr.en || '') + ' jebakan trap',
            bab: dom.n,
            route: '#bab-' + dom.n + '/' + task.c,
            url: tr.url || '',
            text: trapText
          });
        }
      }
    }

    // 2. Service dictionary
    var curCat = '';
    for (var sIdx = 0; sIdx < services.length; sIdx++) {
      var row = services[sIdx];
      if (!Array.isArray(row)) continue;
      if (row.length === 1) {
        curCat = stripHtml(row[0]);
        continue;
      }
      var sName = stripHtml(row[0]);
      var sDesc = stripHtml(row[1] || '');
      var sKw = stripHtml(row[2] || '');
      var sDoms = stripHtml(row[3] || '');
      var meta = row[4] && typeof row[4] === 'object' ? row[4] : null;
      var statusNote = '';
      var hasLifecycle = false;
      var sUrl = (meta && meta.url) ? String(meta.url) : '';
      var aliases = (meta && Array.isArray(meta.aliases)) ? meta.aliases.join(' ') : '';
      if (meta && meta.status && meta.status.type) {
        hasLifecycle = true;
        var st = meta.status;
        if (!sUrl && st.url) sUrl = String(st.url);
        statusNote = ' [STATUS SIKLUS HIDUP: ' + st.type.toUpperCase() +
          (st.date ? (' ' + st.date) : '') +
          ' — ' + stripHtml((st.note && (st.note.id || st.note.en)) || '') + ']';
      }
      var firstDom = parseInt(String(sDoms).split(',')[0], 10);
      chunks.push({
        id: track.key + '-svc-' + sIdx,
        type: 'service',
        hasLifecycle: hasLifecycle,
        badge: 'Kamus layanan',
        title: sName + (curCat ? (' · ' + curCat) : ''),
        keywords: sName + ' ' + aliases + ' ' + sKw + (hasLifecycle ? ' maintenance sunset shutdown renamed status lama baru' : ''),
        bab: Number.isInteger(firstDom) ? firstDom : null,
        route: '#layanan?q=' + encodeURIComponent(sName),
        url: sUrl,
        text: sName + ' (' + (curCat || 'Layanan AWS') + '): ' + sDesc + '. Kata kunci soal: ' + sKw + '. Domain: ' + sDoms + '.' + statusNote
      });
    }

    // 3. Beda tipis
    for (var bIdx = 0; bIdx < pairs.length; bIdx++) {
      var p = pairs[bIdx];
      var opts = Array.isArray(p.options) ? p.options : [];
      var ansA = p.caseA && opts[p.caseA.answer] ? opts[p.caseA.answer] : '';
      var ansB = p.caseB && opts[p.caseB.answer] ? opts[p.caseB.answer] : '';
      var btText = 'Perbandingan Beda Tipis (' + stripHtml(p.title) + ', Bab ' + (p.bab || '-') + ' Topik ' + (p.task || '-') + '): ' +
        'Skenario A (' + stripHtml(p.caseA && p.caseA.phrase) + ') -> ' + stripHtml(ansA) + ': ' + stripHtml(p.caseA && p.caseA.why) + ' | ' +
        'Skenario B (' + stripHtml(p.caseB && p.caseB.phrase) + ') -> ' + stripHtml(ansB) + ': ' + stripHtml(p.caseB && p.caseB.why);

      chunks.push({
        id: track.key + '-bt-' + (p.id || bIdx),
        type: 'beda-tipis',
        badge: 'Beda tipis',
        title: 'Beda tipis: ' + stripHtml(p.title),
        keywords: stripHtml(p.title) + ' ' + opts.join(' ') + ' beda perbedaan bandingkan vs',
        bab: p.bab || null,
        route: '#beda-tipis',
        url: p.source || '',
        text: btText
      });
    }

    // 4. Official resources
    for (var rIdx = 0; rIdx < resources.length; rIdx++) {
      var res = resources[rIdx];
      chunks.push({
        id: track.key + '-res-' + (res.id || rIdx),
        type: 'resource',
        badge: 'Sumber resmi',
        title: stripHtml(res.title || ''),
        keywords: stripHtml(res.title || '') + ' ' + stripHtml(res.tasks || '') + ' dokumentasi referensi resmi',
        bab: null,
        route: '#sumber',
        url: res.url || '',
        text: 'Sumber belajar ' + stripHtml(res.type || '') + ': ' + stripHtml(res.title || '') + ' (' + stripHtml(res.tasks || '') + ') — ' + stripHtml(res.why || '')
      });
    }

    // Build inverted statistics for BM25
    var df = Object.create(null);
    var totalLen = 0;
    for (var c = 0; c < chunks.length; c++) {
      var ch = chunks[c];
      var titleToks = tokenize(ch.title, false);
      var kwToks = tokenize(ch.keywords, false);
      var bodyToks = tokenize(ch.text, false);
      ch._titleTf = Object.create(null);
      ch._kwTf = Object.create(null);
      ch._bodyTf = Object.create(null);
      ch._len = bodyToks.length || 1;
      totalLen += ch._len;
      ch._lcTitle = ch.title.toLowerCase();
      ch._lcBody = ch.text.toLowerCase();

      var seen = Object.create(null);
      for (var ti = 0; ti < titleToks.length; ti++) {
        ch._titleTf[titleToks[ti]] = (ch._titleTf[titleToks[ti]] || 0) + 1;
        seen[titleToks[ti]] = true;
      }
      for (var ki = 0; ki < kwToks.length; ki++) {
        ch._kwTf[kwToks[ki]] = (ch._kwTf[kwToks[ki]] || 0) + 1;
        seen[kwToks[ki]] = true;
      }
      for (var bi = 0; bi < bodyToks.length; bi++) {
        ch._bodyTf[bodyToks[bi]] = (ch._bodyTf[bodyToks[bi]] || 0) + 1;
        seen[bodyToks[bi]] = true;
      }
      var uniq = Object.keys(seen);
      for (var u = 0; u < uniq.length; u++) {
        df[uniq[u]] = (df[uniq[u]] || 0) + 1;
      }
    }

    return {
      trackKey: track.key,
      code: data.code || track.code,
      name: data.name || track.name,
      chunks: chunks,
      df: df,
      avgLen: chunks.length ? (totalLen / chunks.length) : 1
    };
  }

  function retrieve(kb, query, opts) {
    if (!kb || !Array.isArray(kb.chunks) || !kb.chunks.length) return [];
    var topK = (opts && opts.topK) || 5;
    var scope = (opts && opts.scope) || 'all';
    var qRaw = String(query || '').trim();
    var qLower = qRaw.toLowerCase();
    var baseTokens = tokenize(qRaw, false);
    if (!baseTokens.length) baseTokens = tokenize(qRaw, true);
    if (!baseTokens.length) return [];

    var expanded = expandQueryTokens(baseTokens);
    var terms = Object.keys(expanded);
    var N = kb.chunks.length;
    var k1 = 1.4;
    var b = 0.65;

    var wantsCompare = /\b(beda|perbedaan|bedanya|vs|versus|banding|bandingkan|dibanding|compare)\b/i.test(qRaw);
    var wantsLifecycle = /\b(tutup|berakhir|berhenti|dihentikan|sunset|shutdown|deprecated|maintenance|pelanggan lama|nama baru|rename|ganti nama)\b/i.test(qRaw);
    var babScopeMatch = scope.match(/^bab-(\d+)$/);
    var babFilter = babScopeMatch ? parseInt(babScopeMatch[1], 10) : null;

    var scored = [];
    for (var i = 0; i < kb.chunks.length; i++) {
      var ch = kb.chunks[i];
      if (scope === 'layanan' && ch.type !== 'service') continue;
      if (scope === 'beda-tipis' && ch.type !== 'beda-tipis') continue;
      if (babFilter !== null && ch.bab !== babFilter) continue;

      var score = 0;
      var matchedDirect = 0;
      for (var j = 0; j < terms.length; j++) {
        var term = terms[j];
        var weight = expanded[term];
        var docFreq = kb.df[term] || 0;
        var idf = Math.log(1 + (N - docFreq + 0.5) / (docFreq + 0.5));

        var tfTitle = ch._titleTf[term] || 0;
        var tfKw = ch._kwTf[term] || 0;
        var tfBody = ch._bodyTf[term] || 0;

        if (tfTitle || tfKw || tfBody) {
          var weightedTf = tfTitle * 3.2 + tfKw * 2.3 + tfBody;
          var bm25 = idf * ((weightedTf * (k1 + 1)) / (weightedTf + k1 * (1 - b + b * (ch._len / kb.avgLen))));
          score += bm25 * weight;
          if (weight >= 0.99) matchedDirect++;
        } else if (term.length >= 4 && ch._lcBody.indexOf(term) !== -1) {
          score += idf * 0.45 * weight;
        }
      }

      if (score <= 0) continue;

      // Exact service/title phrase boost
      var cleanTitle = ch._lcTitle.split('·')[0].trim();
      if (cleanTitle.length >= 4 && qLower.indexOf(cleanTitle) !== -1) {
        score += 4.2;
      }
      if (matchedDirect >= 2) {
        score *= (1 + Math.min(0.45, matchedDirect * 0.1));
      }
      if (wantsCompare && (ch.type === 'beda-tipis' || ch.type === 'trap')) {
        score *= 1.35;
      }
      if (wantsLifecycle && ch.hasLifecycle) {
        score *= 1.8;
      }
      if (ch.type === 'resource') {
        score *= 0.65; // keep primary study content ahead of resource links
      }

      scored.push({ chunk: ch, score: score });
    }

    scored.sort(function (a, bItem) { return bItem.score - a.score; });

    var picked = [];
    var seenIds = Object.create(null);
    var maxScore = scored.length ? scored[0].score : 1;
    for (var p = 0; p < scored.length && picked.length < topK; p++) {
      var item = scored[p];
      if (seenIds[item.chunk.id]) continue;
      seenIds[item.chunk.id] = true;
      var ratio = maxScore > 0 ? item.score / maxScore : 0;
      picked.push({
        id: item.chunk.id,
        type: item.chunk.type,
        badge: item.chunk.badge,
        title: item.chunk.title,
        bab: item.chunk.bab,
        route: item.chunk.route,
        url: item.chunk.url,
        text: item.chunk.text,
        excerpt: makeExcerpt(item.chunk.text, 210),
        score: Math.round(item.score * 100) / 100,
        relLabel: ratio >= 0.72 ? 'Sangat relevan' : (ratio >= 0.42 ? 'Relevan' : 'Terkait')
      });
    }
    return picked;
  }

  /* =========================================================
     2. STORAGE (ISOLATED PER ACCOUNT VS GUEST SESSION)
     ========================================================= */

  function loadGuestQuota() {
    var today = todayStr();
    var raw = safeStorageGet(window.localStorage, GUEST_QUOTA_KEY);
    if (!raw) return { date: today, used: 0 };
    try {
      var parsed = JSON.parse(raw);
      if (parsed && parsed.date === today && Number.isFinite(Number(parsed.used))) {
        return { date: today, used: Math.max(0, Math.floor(Number(parsed.used))) };
      }
    } catch (e) {
      /* ignore */
    }
    return { date: today, used: 0 };
  }

  function incrementGuestQuota() {
    var q = loadGuestQuota();
    q.used += 1;
    safeStorageSet(window.localStorage, GUEST_QUOTA_KEY, JSON.stringify(q));
    return q;
  }

  function defaultApiConfig() {
    return {
      provider: 'gemini',
      model: PROVIDERS.gemini.defaultModel,
      apiKey: '',
      baseUrl: '',
      rememberKey: true
    };
  }

  function sanitizeApiConfig(raw) {
    var base = defaultApiConfig();
    if (!raw || typeof raw !== 'object') return base;
    if (raw.provider && PROVIDERS[raw.provider]) base.provider = raw.provider;
    var p = PROVIDERS[base.provider];
    base.model = (typeof raw.model === 'string' && raw.model.trim()) ? raw.model.trim() : p.defaultModel;
    base.apiKey = typeof raw.apiKey === 'string' ? raw.apiKey.trim() : '';
    base.baseUrl = typeof raw.baseUrl === 'string' ? raw.baseUrl.trim() : (p.defaultBaseUrl || '');
    base.rememberKey = raw.rememberKey !== false;
    return base;
  }

  function loadApiConfig(authState) {
    if (authState.loggedIn && authState.userHash) {
      var savedSession = safeStorageGet(window.sessionStorage, USER_CFG_PREFIX + authState.userHash);
      if (savedSession) {
        try { return sanitizeApiConfig(JSON.parse(savedSession)); } catch (e) { /* ignore */ }
      }
      var savedLocal = safeStorageGet(window.localStorage, USER_CFG_PREFIX + authState.userHash);
      if (savedLocal) {
        try { return sanitizeApiConfig(JSON.parse(savedLocal)); } catch (e) { /* ignore */ }
      }
      return defaultApiConfig();
    }
    // Guest: sessionStorage ONLY
    var gRaw = safeStorageGet(window.sessionStorage, SESSION_CFG_KEY);
    if (gRaw) {
      try {
        var cfg = sanitizeApiConfig(JSON.parse(gRaw));
        cfg.rememberKey = false;
        return cfg;
      } catch (e) { /* ignore */ }
    }
    var gDef = defaultApiConfig();
    gDef.rememberKey = false;
    return gDef;
  }

  function saveApiConfig(authState, cfg) {
    var clean = sanitizeApiConfig(cfg);
    if (authState.loggedIn && authState.userHash) {
      var key = USER_CFG_PREFIX + authState.userHash;
      if (clean.rememberKey) {
        safeStorageSet(window.localStorage, key, JSON.stringify(clean));
        safeStorageRemove(window.sessionStorage, key);
      } else {
        safeStorageSet(window.sessionStorage, key, JSON.stringify(clean));
        safeStorageRemove(window.localStorage, key);
      }
      return clean;
    }
    clean.rememberKey = false;
    safeStorageSet(window.sessionStorage, SESSION_CFG_KEY, JSON.stringify(clean));
    return clean;
  }

  function clearApiConfig(authState) {
    if (authState.loggedIn && authState.userHash) {
      var key = USER_CFG_PREFIX + authState.userHash;
      safeStorageRemove(window.localStorage, key);
      safeStorageRemove(window.sessionStorage, key);
    } else {
      safeStorageRemove(window.sessionStorage, SESSION_CFG_KEY);
    }
  }

  function loadUserHistory(authState, trackKey) {
    if (!authState.loggedIn || !authState.userHash) return [];
    var raw = safeStorageGet(window.localStorage, USER_HIST_PREFIX + authState.userHash + '_' + trackKey);
    if (!raw) return [];
    try {
      var arr = JSON.parse(raw);
      return Array.isArray(arr) ? arr.slice(-MAX_SAVED_MESSAGES) : [];
    } catch (e) {
      return [];
    }
  }

  function saveUserHistory(authState, trackKey, messages) {
    if (!authState.loggedIn || !authState.userHash) return;
    var trimmed = Array.isArray(messages) ? messages.slice(-MAX_SAVED_MESSAGES) : [];
    safeStorageSet(window.localStorage, USER_HIST_PREFIX + authState.userHash + '_' + trackKey, JSON.stringify(trimmed));
  }

  /* =========================================================
     3. PROMPT BUILDER & BYOK MULTI-PROVIDER LLM CLIENT
     ========================================================= */

  function getTutorModeObj(modeId) {
    for (var i = 0; i < TUTOR_MODES.length; i++) {
      if (TUTOR_MODES[i].id === modeId) return TUTOR_MODES[i];
    }
    return TUTOR_MODES[0];
  }

  function buildSystemPrompt(kb, modeId, chunks, authState) {
    var mode = getTutorModeObj(modeId);
    var contextBlock = chunks.length
      ? chunks.map(function (ch, idx) {
          return '[' + (idx + 1) + '] ' + ch.title + ' (' + ch.badge + (ch.url ? (', ' + ch.url) : '') + ')\n' + ch.text;
        }).join('\n\n')
      : '(Tidak ada potongan materi yang cocok langsung di basis pengetahuan ujian ini.)';

    return [
      'Kamu adalah Tutor AI resmi dari situs belajar independen "Belajar Persiapan" khusus ujian ' + kb.code + ' (' + kb.name + ', level AWS Practitioner).',
      'Aturan wajib:',
      '1. Utamakan fakta dari POTONGAN MATERI RAG di bawah sebagai sumber utama. Cantumkan rujukan nomor seperti [1], [2] saat mengutip fakta dari sumber tersebut.',
      '2. Jawab dalam bahasa Indonesia yang natural dan mudah dipahami, sambil tetap menuliskan istilah/kata kunci ujian AWS dalam bahasa Inggris (mis. **Shared Responsibility Model**, **Bedrock Knowledge Bases**).',
      '3. Jika suatu layanan memiliki STATUS SIKLUS HIDUP (maintenance / tutup pelanggan baru, sunset, shutdown, atau renamed), wajib jelaskan status tersebut agar pengguna tidak salah pilih di ujian.',
      '4. Jika pertanyaan di luar cakupan level Practitioner (' + kb.code + ') atau tidak ada di sumber RAG, katakan dengan jujur dan arahkan kembali ke konsep Practitioner yang relevan tanpa mengarang.',
      '5. Gaya jawaban (' + mode.label + '): ' + mode.prompt,
      authState.loggedIn ? ('Pengguna masuk sebagai: ' + authState.name + '.') : 'Pengguna dalam Mode Tamu (jawaban singkat & langsung ke inti).',
      '',
      '=== POTONGAN MATERI RAG (' + kb.code + ') ===',
      contextBlock
    ].join('\n');
  }

  function normalizeHttpError(status, rawBody, providerId) {
    var msg = '';
    try {
      var parsed = JSON.parse(rawBody);
      msg = (parsed && parsed.error && (parsed.error.message || parsed.error)) || parsed.message || '';
    } catch (e) {
      msg = String(rawBody || '').slice(0, 180);
    }
    if (status === 401 || status === 403) {
      return 'API key ditolak oleh ' + providerId + ' (HTTP ' + status + '). Periksa kembali API key kamu.' + (msg ? (' Detail: ' + msg) : '');
    }
    if (status === 404) {
      return 'Model atau endpoint tidak ditemukan (HTTP 404). Cek nama model yang dipilih.' + (msg ? (' Detail: ' + msg) : '');
    }
    if (status === 429) {
      return 'Batas kuota / rate limit API key kamu tercapai (HTTP 429). Tunggu sebentar atau cek kuota di dashboard penyedia AI.' + (msg ? (' Detail: ' + msg) : '');
    }
    return 'Gagal memanggil API ' + providerId + ' (HTTP ' + status + ').' + (msg ? (' ' + msg) : '');
  }

  function resolveCustomEndpoint(rawUrl) {
    var trimmed = String(rawUrl || '').trim();
    if (!/^https?:\/\//i.test(trimmed)) {
      return { ok: false, error: 'URL endpoint custom harus diawali http:// atau https://.' };
    }
    var parsed;
    try {
      parsed = new URL(trimmed);
    } catch (e) {
      return { ok: false, error: 'Format URL endpoint custom tidak valid.' };
    }
    var pathname = (parsed.pathname || '/').replace(/\/+$/, '');
    var kind = 'openai-chat';
    var nextPath = pathname;

    if (/\/api\/chat$/i.test(pathname)) {
      kind = 'ollama-chat';
    } else if (/\/api\/generate$/i.test(pathname)) {
      kind = 'ollama-generate';
    } else if (/\/responses$/i.test(pathname)) {
      kind = 'openai-responses';
    } else if (/\/messages$/i.test(pathname)) {
      kind = 'anthropic';
    } else if (/:generateContent$/i.test(pathname)) {
      kind = 'gemini';
    } else if (/\/(?:chat\/)?completions$/i.test(pathname)) {
      kind = 'openai-chat';
    } else if (!pathname || pathname === '') {
      nextPath = '/v1/chat/completions';
    } else if (/\/(?:v\d+(?:beta\d*)?(?:\/openai)?|openai|api\/v\d+)$/i.test(pathname)) {
      nextPath = pathname + '/chat/completions';
    } else {
      nextPath = pathname + '/chat/completions';
    }

    parsed.pathname = nextPath || '/';
    return {
      ok: true,
      url: parsed.toString(),
      kind: kind,
      isAzure: /\.openai\.azure\.com$/i.test(parsed.hostname || '')
    };
  }

  function extractContentParts(val) {
    if (typeof val === 'string') return val;
    if (Array.isArray(val)) {
      return val.map(function (item) {
        if (typeof item === 'string') return item;
        if (item && typeof item.text === 'string') return item.text;
        if (item && typeof item.content === 'string') return item.content;
        return '';
      }).join('');
    }
    return '';
  }

  function extractReplyFromJson(json) {
    if (!json || typeof json !== 'object') return { text: '', error: '' };
    if (json.error) {
      var errMsg = typeof json.error === 'string'
        ? json.error
        : (json.error.message || JSON.stringify(json.error).slice(0, 200));
      return { text: '', error: errMsg };
    }
    if (json.ok === false && typeof json.error === 'undefined' && typeof json.message === 'string') {
      return { text: '', error: json.message };
    }
    // OpenAI Chat Completions / compatible
    if (Array.isArray(json.choices) && json.choices.length) {
      var c0 = json.choices[0];
      var fromMsg = c0 && c0.message ? extractContentParts(c0.message.content) : '';
      if (fromMsg) return { text: fromMsg, error: '' };
      var fromDelta = c0 && c0.delta ? extractContentParts(c0.delta.content) : '';
      if (fromDelta) return { text: fromDelta, error: '' };
      if (c0 && typeof c0.text === 'string' && c0.text) return { text: c0.text, error: '' };
    }
    // OpenAI Responses API
    if (typeof json.output_text === 'string' && json.output_text) {
      return { text: json.output_text, error: '' };
    }
    if (Array.isArray(json.output)) {
      var outParts = [];
      for (var oi = 0; oi < json.output.length; oi++) {
        var oItem = json.output[oi];
        if (oItem && Array.isArray(oItem.content)) {
          outParts.push(extractContentParts(oItem.content));
        }
      }
      var joinedOut = outParts.join('');
      if (joinedOut) return { text: joinedOut, error: '' };
    }
    // Gemini
    if (Array.isArray(json.candidates) && json.candidates.length) {
      var cand = json.candidates[0];
      var gParts = cand && cand.content && cand.content.parts;
      var gText = extractContentParts(gParts);
      if (gText) return { text: gText, error: '' };
    }
    // Anthropic
    if (Array.isArray(json.content)) {
      var aText = json.content.map(function (b) {
        return b && (b.type === 'text' || typeof b.text === 'string') ? (b.text || '') : '';
      }).join('');
      if (aText) return { text: aText, error: '' };
    }
    // Ollama /api/chat & /api/generate
    if (json.message && typeof json.message === 'object') {
      var mText = extractContentParts(json.message.content);
      if (mText) return { text: mText, error: '' };
    }
    if (typeof json.response === 'string' && json.response) {
      return { text: json.response, error: '' };
    }
    // Generic single-field proxy fallbacks
    var fallbacks = ['reply', 'answer', 'text', 'result'];
    for (var fi = 0; fi < fallbacks.length; fi++) {
      if (typeof json[fallbacks[fi]] === 'string' && json[fallbacks[fi]]) {
        return { text: json[fallbacks[fi]], error: '' };
      }
    }
    return { text: '', error: '' };
  }

  function parseAiResponseText(rawText, providerLabel, resolvedUrl, contentType) {
    var clean = String(rawText == null ? '' : rawText).replace(/^\uFEFF/, '').trim();
    if (!clean) {
      return { ok: false, error: 'Server ' + providerLabel + ' mengembalikan respons kosong (' + resolvedUrl + ').' };
    }

    // 1. Standard single JSON payload
    try {
      var single = JSON.parse(clean);
      var ex = extractReplyFromJson(single);
      if (ex.error) return { ok: false, error: 'Error dari ' + providerLabel + ': ' + ex.error };
      if (ex.text && ex.text.trim()) return { ok: true, text: ex.text.trim() };
      return { ok: false, error: 'Model tidak mengembalikan teks jawaban. Coba ulangi atau cek nama model.' };
    } catch (e1) {
      // Fall through to SSE / NDJSON parsing
    }

    // 2. SSE ("data: {...}") stream fallback
    if (/^data:\s*/m.test(clean)) {
      var sseLines = clean.split(/\r?\n/);
      var ssePieces = [];
      var sseParsedAny = false;
      for (var si = 0; si < sseLines.length; si++) {
        var ln = sseLines[si].trim();
        if (!ln || ln.indexOf('data:') !== 0) continue;
        var payload = ln.slice(5).trim();
        if (!payload || payload === '[DONE]') continue;
        try {
          var chunkObj = JSON.parse(payload);
          sseParsedAny = true;
          var exChunk = extractReplyFromJson(chunkObj);
          if (exChunk.error) return { ok: false, error: 'Error dari ' + providerLabel + ': ' + exChunk.error };
          if (exChunk.text) ssePieces.push(exChunk.text);
        } catch (e2) { /* skip non-json SSE line */ }
      }
      if (sseParsedAny) {
        var joinedSse = ssePieces.join('').trim();
        if (joinedSse) return { ok: true, text: joinedSse };
      }
    }

    // 3. NDJSON (newline-delimited JSON, e.g. Ollama streaming)
    var ndLines = clean.split(/\r?\n/).filter(function (l) { return l.trim().length > 0; });
    if (ndLines.length > 1 && ndLines[0].trim().charAt(0) === '{') {
      var ndPieces = [];
      var ndParsedAny = false;
      for (var ni = 0; ni < ndLines.length; ni++) {
        try {
          var ndObj = JSON.parse(ndLines[ni].trim());
          ndParsedAny = true;
          var exNd = extractReplyFromJson(ndObj);
          if (exNd.error) return { ok: false, error: 'Error dari ' + providerLabel + ': ' + exNd.error };
          if (exNd.text) ndPieces.push(exNd.text);
        } catch (e3) { /* ignore line */ }
      }
      if (ndParsedAny) {
        var joinedNd = ndPieces.join('').trim();
        if (joinedNd) return { ok: true, text: joinedNd };
      }
    }

    // 4. Genuine non-JSON response (HTML / plain text) — give actionable diagnosis
    var snippet = stripHtml(clean).slice(0, 120);
    var isHtml = /<!doctype|<html|<head|<body/i.test(clean) || /text\/html/i.test(contentType || '');
    if (isHtml) {
      return {
        ok: false,
        error: 'Endpoint mengembalikan halaman HTML, bukan API JSON (URL: ' + resolvedUrl + '). Pastikan URL mengarah ke API OpenAI-compatible (mis. .../v1/chat/completions), bukan halaman web atau dashboard.'
      };
    }
    return {
      ok: false,
      error: 'Respons dari ' + providerLabel + ' bukan JSON yang valid (URL: ' + resolvedUrl + (contentType ? (', tipe: ' + contentType.split(';')[0]) : '') + ').' +
        (snippet ? (' Cuplikan: "' + snippet + '"') : '')
    };
  }

  function callProvider(cfg, systemPrompt, historyTurns, userMessage, maxTokens) {
    var provider = PROVIDERS[cfg.provider] || PROVIDERS.gemini;
    var model = (cfg.model || provider.defaultModel || '').trim();
    var apiKey = (cfg.apiKey || '').trim();
    var outTokens = maxTokens || 1100;

    if (!provider.allowEmptyKey && !apiKey) {
      return Promise.reject(new Error('API key belum diisi. Masukkan API key AI milikmu sendiri di pengaturan di atas.'));
    }
    if (!model) {
      return Promise.reject(new Error('Nama model belum diisi.'));
    }

    var controller = typeof AbortController === 'function' ? new AbortController() : null;
    var timer = controller ? window.setTimeout(function () { controller.abort(); }, REQUEST_TIMEOUT_MS) : null;

    var url = '';
    var headers = { 'Content-Type': 'application/json', 'Accept': 'application/json' };
    var bodyObj = null;

    var msgs = [];
    for (var i = 0; i < historyTurns.length; i++) {
      var turn = historyTurns[i];
      if (!turn || (turn.role !== 'user' && turn.role !== 'assistant') || !turn.text) continue;
      msgs.push({ role: turn.role, content: turn.text });
    }
    msgs.push({ role: 'user', content: userMessage });

    var requestKind = provider.id;
    var isAzure = false;

    if (provider.id === 'gemini') {
      url = 'https://generativelanguage.googleapis.com/v1beta/models/' +
        encodeURIComponent(model) + ':generateContent?key=' + encodeURIComponent(apiKey);
    } else if (provider.id === 'anthropic') {
      url = 'https://api.anthropic.com/v1/messages';
    } else if (provider.id === 'openai') {
      url = 'https://api.openai.com/v1/chat/completions';
      requestKind = 'openai-chat';
    } else if (provider.id === 'groq') {
      url = 'https://api.groq.com/openai/v1/chat/completions';
      requestKind = 'openai-chat';
    } else if (provider.id === 'openrouter') {
      url = 'https://openrouter.ai/api/v1/chat/completions';
      headers['X-Title'] = 'Belajar Persiapan AWS Practitioner';
      requestKind = 'openai-chat';
    } else {
      var resolved = resolveCustomEndpoint(cfg.baseUrl || provider.defaultBaseUrl || '');
      if (!resolved.ok) {
        if (timer) window.clearTimeout(timer);
        return Promise.reject(new Error(resolved.error));
      }
      url = resolved.url;
      requestKind = resolved.kind;
      isAzure = resolved.isAzure;
    }

    if (requestKind === 'gemini') {
      if (apiKey && url.indexOf('key=') === -1) {
        url += (url.indexOf('?') === -1 ? '?' : '&') + 'key=' + encodeURIComponent(apiKey);
      }
      bodyObj = {
        systemInstruction: { parts: [{ text: systemPrompt }] },
        contents: msgs.map(function (m) {
          return {
            role: m.role === 'assistant' ? 'model' : 'user',
            parts: [{ text: m.content }]
          };
        }),
        generationConfig: {
          temperature: 0.3,
          maxOutputTokens: outTokens
        }
      };
    } else if (requestKind === 'anthropic') {
      if (apiKey) headers['x-api-key'] = apiKey;
      headers['anthropic-version'] = '2023-06-01';
      headers['anthropic-dangerous-direct-browser-access'] = 'true';
      bodyObj = {
        model: model,
        max_tokens: outTokens,
        temperature: 0.3,
        system: systemPrompt,
        messages: msgs
      };
    } else if (requestKind === 'ollama-chat') {
      if (apiKey) headers['Authorization'] = 'Bearer ' + apiKey;
      bodyObj = {
        model: model,
        stream: false,
        messages: [{ role: 'system', content: systemPrompt }].concat(msgs)
      };
    } else if (requestKind === 'ollama-generate') {
      if (apiKey) headers['Authorization'] = 'Bearer ' + apiKey;
      var promptText = msgs.map(function (m) {
        return (m.role === 'assistant' ? 'Tutor: ' : 'User: ') + m.content;
      }).join('\n\n');
      bodyObj = {
        model: model,
        system: systemPrompt,
        prompt: promptText,
        stream: false
      };
    } else if (requestKind === 'openai-responses') {
      if (apiKey) headers['Authorization'] = 'Bearer ' + apiKey;
      bodyObj = {
        model: model,
        instructions: systemPrompt,
        input: msgs,
        max_output_tokens: outTokens,
        stream: false
      };
    } else {
      if (apiKey) {
        headers['Authorization'] = 'Bearer ' + apiKey;
        if (isAzure) headers['api-key'] = apiKey;
      }
      bodyObj = {
        model: model,
        temperature: 0.3,
        max_tokens: outTokens,
        stream: false,
        messages: [{ role: 'system', content: systemPrompt }].concat(msgs)
      };
    }

    var fetchOpts = {
      method: 'POST',
      headers: headers,
      body: JSON.stringify(bodyObj)
    };
    if (controller) fetchOpts.signal = controller.signal;

    return fetch(url, fetchOpts)
      .then(function (resp) {
        if (timer) window.clearTimeout(timer);
        var contentType = (resp.headers && typeof resp.headers.get === 'function')
          ? (resp.headers.get('content-type') || '')
          : '';
        return resp.text().then(function (txt) {
          if (!resp.ok) {
            throw new Error(normalizeHttpError(resp.status, txt, provider.label) + ' (URL: ' + url + ')');
          }
          var parsedRes = parseAiResponseText(txt, provider.label, url, contentType);
          if (!parsedRes.ok) {
            throw new Error(parsedRes.error);
          }
          return parsedRes.text;
        });
      })
      .catch(function (err) {
        if (timer) window.clearTimeout(timer);
        if (err && err.name === 'AbortError') {
          throw new Error('Permintaan ke API AI melebihi batas waktu (45 detik).');
        }
        if (err instanceof TypeError) {
          var isMixed = (typeof window !== 'undefined' && window.location && window.location.protocol === 'https:' && /^http:\/\//i.test(url));
          if (isMixed) {
            throw new Error('Browser memblokir panggilan dari situs HTTPS ke endpoint HTTP (' + url + '). Pakai endpoint HTTPS, atau buka situs secara lokal lewat Buka Belajar AWS.bat.');
          }
          throw new Error('Gagal terhubung ke endpoint API (' + url + '). Cek koneksi internet, alamat URL, atau izin CORS server (untuk Ollama lokal, set OLLAMA_ORIGINS=*).');
        }
        throw err;
      });
  }

  /* =========================================================
     4. SAFE MARKDOWN RENDERER
     ========================================================= */

  function formatInline(escapedText) {
    return escapedText
      .replace(/`([^`]+)`/g, '<code>$1</code>')
      .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
      .replace(/\*([^*\n]+)\*/g, '<em>$1</em>')
      .replace(/\[(\d{1,2})\]/g, '<span class="chat-cite-ref">[$1]</span>');
  }

  function renderMarkdown(raw) {
    var lines = String(raw || '').replace(/\r\n/g, '\n').split('\n');
    var out = [];
    var inUl = false;
    var inOl = false;

    function closeLists() {
      if (inUl) { out.push('</ul>'); inUl = false; }
      if (inOl) { out.push('</ol>'); inOl = false; }
    }

    for (var i = 0; i < lines.length; i++) {
      var line = lines[i].trim();
      if (!line) {
        closeLists();
        continue;
      }
      var hMatch = line.match(/^#{1,4}\s+(.+)$/);
      if (hMatch) {
        closeLists();
        out.push('<p class="chat-md-h">' + formatInline(esc(hMatch[1])) + '</p>');
        continue;
      }
      var ulMatch = line.match(/^[-*•]\s+(.+)$/);
      if (ulMatch) {
        if (inOl) { out.push('</ol>'); inOl = false; }
        if (!inUl) { out.push('<ul>'); inUl = true; }
        out.push('<li>' + formatInline(esc(ulMatch[1])) + '</li>');
        continue;
      }
      var olMatch = line.match(/^\d+[.)]\s+(.+)$/);
      if (olMatch) {
        if (inUl) { out.push('</ul>'); inUl = false; }
        if (!inOl) { out.push('<ol>'); inOl = true; }
        out.push('<li>' + formatInline(esc(olMatch[1])) + '</li>');
        continue;
      }
      closeLists();
      out.push('<p>' + formatInline(esc(line)) + '</p>');
    }
    closeLists();
    return out.join('');
  }

  /* =========================================================
     5. UI CONTROLLER FOR #tutor VIEW (PRACTITIONER VS LOCKED)
     ========================================================= */

  function initChatbotView(opts) {
    var container = opts && opts.container;
    var track = opts && opts.track;
    var data = opts && opts.data;
    var bedaTipisPairs = (opts && opts.bedaTipisPairs) || [];
    if (!container || !track || !data) return null;

    // Non-Practitioner tracks: render clear Practitioner-only notice
    if (!isPractitionerTrack(track)) {
      var practitionerTracks = (window.TRACK_REGISTRY && typeof window.TRACK_REGISTRY.getChatbotTracks === 'function')
        ? window.TRACK_REGISTRY.getChatbotTracks()
        : [{ key: 'aif', code: 'AIF-C01', shortName: 'AI Practitioner' }, { key: 'clf', code: 'CLF-C02', shortName: 'Cloud Practitioner' }];

      container.innerHTML =
        '<div class="study-content">' +
          '<header class="study-page-head">' +
            '<p class="study-kicker">' + esc(data.code) + ' · Tutor AI (RAG)</p>' +
            '<h1>Tutor AI baru aktif untuk level Practitioner</h1>' +
            '<p class="study-lead">Sesuai tahap awal, asisten chatbot RAG saat ini hanya tersedia untuk materi level <b>Foundational / Practitioner</b> agar fokus dan akurat.</p>' +
          '</header>' +
          '<section class="chat-locked-track">' +
            '<div class="chat-locked-track-badge">Tahap awal · Khusus Practitioner</div>' +
            '<h2>Jalur yang sudah mendukung Tutor AI (RAG)</h2>' +
            '<p>Kamu tetap bisa membaca seluruh bab, latihan soal, simulasi, dan kamus layanan di <b>' + esc(data.code) + '</b>. Untuk memakai Tutor AI berbasis RAG dengan API key sendiri, pindah ke salah satu jalur Practitioner berikut:</p>' +
            '<div class="chat-locked-track-actions">' +
              practitionerTracks.map(function (pt) {
                return '<button type="button" class="study-btn primary" data-switch-prac="' + esc(pt.key) + '">Buka ' + esc(pt.code) + ' · ' + esc(pt.shortName) + '</button>';
              }).join('') +
              '<a class="study-btn" href="#ringkasan">Kembali ke Ringkasan ' + esc(data.code) + '</a>' +
            '</div>' +
          '</section>' +
        '</div>';

      container.addEventListener('click', function (e) {
        var btn = e.target.closest('[data-switch-prac]');
        if (!btn) return;
        var targetKey = btn.getAttribute('data-switch-prac');
        if (window.AWSPrep && typeof window.AWSPrep.setTrack === 'function') {
          window.AWSPrep.setTrack(targetKey);
          try { window.location.hash = '#tutor'; } catch (err) { /* ignore */ }
        }
      });

      return {
        onShow: function () {},
        refresh: function () {},
        prefillPrompt: function () {}
      };
    }

    // Practitioner track (AIF-C01 or CLF-C02)
    var kb = buildKnowledgeBase(track, data, bedaTipisPairs);
    var domains = Array.isArray(data.domains) ? data.domains : [];
    var authState = getAuthState();
    var apiCfg = loadApiConfig(authState);
    var messages = authState.loggedIn ? loadUserHistory(authState, track.key) : [];
    var activeMode = 'tanya';
    var activeScope = 'all';
    var isSending = false;
    var settingsOpen = !apiCfg.apiKey;
    var testStatus = null; // { ok: bool, text: string } | null
    var lockToast = '';
    var pendingDraft = '';

    function syncAuthFromGlobal() {
      var next = getAuthState();
      var changed = (next.loggedIn !== authState.loggedIn) || (next.userHash !== authState.userHash);
      authState = next;
      if (changed) {
        apiCfg = loadApiConfig(authState);
        if (authState.loggedIn) {
          messages = loadUserHistory(authState, track.key);
        } else {
          // On logout, immediately hide user's saved history & reset restricted controls
          messages = [];
          activeMode = 'tanya';
          activeScope = 'all';
        }
        settingsOpen = !apiCfg.apiKey;
        testStatus = null;
        lockToast = '';
      }
    }

    function hasValidKey() {
      var p = PROVIDERS[apiCfg.provider] || PROVIDERS.gemini;
      return Boolean(p.allowEmptyKey || (apiCfg.apiKey && apiCfg.apiKey.trim().length > 0));
    }

    function renderSourcesHtml(sources) {
      if (!Array.isArray(sources) || !sources.length) return '';
      return '<details class="chat-sources">' +
        '<summary>Sumber RAG yang dipakai (' + sources.length + ' potongan materi ' + esc(kb.code) + ')</summary>' +
        '<div class="chat-source-list">' +
        sources.map(function (src, idx) {
          var extLink = src.url
            ? ' <a class="chat-src-link" href="' + esc(src.url) + '" target="_blank" rel="noopener">Docs AWS ↗</a>'
            : '';
          var intLink = src.route
            ? '<a class="chat-src-link" href="' + esc(src.route) + '">Buka di materi →</a>'
            : '';
          return '<div class="chat-src-item">' +
            '<div class="chat-src-top">' +
              '<span class="chat-src-num">[' + (idx + 1) + ']</span>' +
              '<span class="chat-src-badge">' + esc(src.badge) + '</span>' +
              '<span class="chat-src-rel">' + esc(src.relLabel) + '</span>' +
            '</div>' +
            '<div class="chat-src-title">' + esc(src.title) + '</div>' +
            '<p class="chat-src-excerpt">' + esc(src.excerpt) + '</p>' +
            '<div class="chat-src-links">' + intLink + extLink + '</div>' +
          '</div>';
        }).join('') +
        '</div>' +
      '</details>';
    }

    function renderMessagesHtml() {
      var starters = STARTER_PROMPTS[track.key] || STARTER_PROMPTS.aif;
      if (!messages.length) {
        return '<div class="chat-empty">' +
          '<p class="chat-empty-title">' +
            (authState.loggedIn
              ? ('Halo ' + esc(authState.name) + ', mau bahas materi ' + esc(kb.code) + ' apa hari ini?')
              : ('Coba tanya materi ' + esc(kb.code) + ' dengan Tutor AI (RAG)')) +
          '</p>' +
          '<p class="chat-empty-sub">' +
            'Jawaban diambil dari <b>' + kb.chunks.length + ' potongan materi terverifikasi</b> (bab, jebakan ujian, kamus layanan, dan beda tipis) lalu dirangkai memakai API key AI milikmu sendiri.' +
          '</p>' +
          '<div class="chat-starters">' +
            starters.map(function (q) {
              return '<button type="button" class="chat-starter-btn" data-chat-starter="' + esc(q) + '">' + esc(q) + '</button>';
            }).join('') +
          '</div>' +
        '</div>';
      }

      return messages.map(function (m) {
        if (m.role === 'user') {
          return '<article class="chat-msg is-user">' +
            '<div class="chat-msg-meta">' + esc(authState.loggedIn ? authState.name : 'Tamu') + '</div>' +
            '<div class="chat-msg-bubble">' + esc(m.text) + '</div>' +
          '</article>';
        }
        if (m.role === 'error') {
          return '<article class="chat-msg is-error" role="alert">' +
            '<div class="chat-msg-meta">Gagal memanggil API AI</div>' +
            '<div class="chat-msg-bubble">' + esc(m.text) + '</div>' +
            renderSourcesHtml(m.sources) +
          '</article>';
        }
        if (m.role === 'rag-only') {
          return '<article class="chat-msg is-rag">' +
            '<div class="chat-msg-meta">Hasil Pencarian RAG Lokal · Tanpa API AI</div>' +
            '<div class="chat-msg-bubble">' +
              '<p>' + (m.sources && m.sources.length
                ? ('Ditemukan <b>' + m.sources.length + '</b> potongan materi paling relevan dari <b>' + esc(kb.code) + '</b>. Masukkan API key milikmu sendiri untuk mendapatkan penjelasan interaktif dari AI.')
                : 'Belum ada potongan materi yang cocok di ' + esc(kb.code) + '. Coba kata kunci layanan AWS atau topik ujian yang lebih spesifik.') + '</p>' +
              renderSourcesHtml(m.sources) +
            '</div>' +
          '</article>';
        }
        return '<article class="chat-msg is-assistant">' +
          '<div class="chat-msg-meta">' +
            'Tutor AI · ' + esc(m.providerLabel || '') + (m.model ? (' (' + esc(m.model) + ')') : '') +
            (m.modeLabel ? (' · ' + esc(m.modeLabel)) : '') +
          '</div>' +
          '<div class="chat-msg-bubble chat-md">' + renderMarkdown(m.text) + '</div>' +
          renderSourcesHtml(m.sources) +
        '</article>';
      }).join('') + (isSending
        ? '<article class="chat-msg is-assistant is-loading"><div class="chat-msg-meta">Tutor AI sedang menyusun jawaban…</div><div class="chat-msg-bubble"><span class="chat-dots">Mencari materi RAG &amp; menghubungi API kamu…</span></div></article>'
        : '');
    }

    function renderSettingsHtml() {
      var p = PROVIDERS[apiCfg.provider] || PROVIDERS.gemini;
      var providerOpts = Object.keys(PROVIDERS).map(function (id) {
        var pr = PROVIDERS[id];
        return '<option value="' + esc(id) + '"' + (id === apiCfg.provider ? ' selected' : '') + '>' +
          esc(pr.label) + ' (' + esc(pr.badge) + ')</option>';
      }).join('');

      var presetChips = p.models.length
        ? '<div class="chat-model-presets">' + p.models.map(function (m) {
            return '<button type="button" class="chat-preset-chip' + (apiCfg.model === m ? ' is-active' : '') + '" data-chat-model-preset="' + esc(m) + '">' + esc(m) + '</button>';
          }).join('') + '</div>'
        : '';

      var keyLink = p.keyUrl
        ? ' <a href="' + esc(p.keyUrl) + '" target="_blank" rel="noopener">Ambil API key ↗</a>'
        : '';

      var persistControl = authState.loggedIn
        ? '<label class="chat-check">' +
            '<input type="checkbox" data-chat-remember' + (apiCfg.rememberKey ? ' checked' : '') + '>' +
            '<span>Simpan API key di perangkat ini khusus akun <b>' + esc(authState.email) + '</b> (tidak tampil saat keluar)</span>' +
          '</label>'
        : '<div class="chat-check is-locked">' +
            '<input type="checkbox" disabled>' +
            '<span><b>Terkunci (Mode Tamu):</b> API key hanya disimpan sementara di tab ini (<code>sessionStorage</code>) dan terhapus saat tab ditutup. <button type="button" class="chat-inline-link" data-chat-open-auth="login">Masuk untuk simpan permanen</button></span>' +
          '</div>';

      var statusBanner = testStatus
        ? '<p class="chat-test-status ' + (testStatus.ok ? 'is-ok' : 'is-err') + '" role="status">' + esc(testStatus.text) + '</p>'
        : '';

      return '<section class="chat-settings" ' + (settingsOpen ? '' : 'hidden') + '>' +
        '<div class="chat-settings-head">' +
          '<h3>Pengaturan API AI Sendiri (BYOK)</h3>' +
          '<button type="button" class="chat-mini-btn" data-chat-toggle-settings>Tutup</button>' +
        '</div>' +
        '<p class="chat-privacy-note">🔒 <b>Privasi:</b> API key kamu tidak pernah dikirim ke server Belajar Persiapan. Permintaan dikirim langsung dari browser ke penyedia AI pilihanmu.</p>' +
        '<div class="chat-settings-grid">' +
          '<div class="chat-field">' +
            '<label for="chat-provider-' + esc(track.key) + '">Penyedia AI</label>' +
            '<select id="chat-provider-' + esc(track.key) + '" class="q-select" data-chat-provider>' + providerOpts + '</select>' +
          '</div>' +
          '<div class="chat-field">' +
            '<label for="chat-model-' + esc(track.key) + '">Model</label>' +
            '<input id="chat-model-' + esc(track.key) + '" class="chat-input" type="text" data-chat-model value="' + esc(apiCfg.model) + '" placeholder="' + esc(p.defaultModel) + '">' +
            presetChips +
          '</div>' +
          (p.needsBaseUrl
            ? (function () {
                var curUrl = apiCfg.baseUrl || p.defaultBaseUrl || '';
                var preview = resolveCustomEndpoint(curUrl);
                return '<div class="chat-field chat-field-full">' +
                  '<label for="chat-baseurl-' + esc(track.key) + '">Base URL atau Endpoint Lengkap (OpenAI-compatible / Ollama)</label>' +
                  '<input id="chat-baseurl-' + esc(track.key) + '" class="chat-input" type="url" data-chat-baseurl value="' + esc(curUrl) + '" placeholder="' + esc(p.defaultBaseUrl) + '">' +
                  '<p class="chat-field-hint">' +
                    (preview.ok
                      ? ('Endpoint yang dipanggil: <code>' + esc(preview.url) + '</code> (otomatis melengkapi <code>/v1/chat/completions</code> jika hanya isi base URL).')
                      : esc(preview.error)) +
                  '</p>' +
                '</div>';
              })()
            : '') +
          '<div class="chat-field chat-field-full">' +
            '<label for="chat-apikey-' + esc(track.key) + '">API Key milikmu sendiri</label>' +
            '<div class="chat-key-row">' +
              '<input id="chat-apikey-' + esc(track.key) + '" class="chat-input" type="password" autocomplete="off" spellcheck="false" data-chat-apikey value="' + esc(apiCfg.apiKey) + '" placeholder="' + esc(p.keyPlaceholder) + '">' +
              '<button type="button" class="chat-mini-btn" data-chat-toggle-key-vis>Tampilkan</button>' +
            '</div>' +
            '<p class="chat-field-hint">' + esc(p.keyHint) + keyLink + '</p>' +
          '</div>' +
        '</div>' +
        persistControl +
        '<div class="chat-settings-actions">' +
          '<button type="button" class="study-btn primary" data-chat-save-cfg>Simpan pengaturan</button>' +
          '<button type="button" class="study-btn" data-chat-test-cfg>Tes koneksi</button>' +
          (apiCfg.apiKey ? '<button type="button" class="study-btn" data-chat-clear-cfg>Hapus key</button>' : '') +
        '</div>' +
        statusBanner +
      '</section>';
    }

    function renderAccessBandHtml(guestQuota) {
      if (authState.loggedIn) {
        return '<div class="chat-tier-banner is-user">' +
          '<div class="chat-tier-main">' +
            '<span class="chat-tier-pill is-user">● Akun: ' + esc(authState.name) + ' · Akses Penuh</span>' +
            '<span class="chat-tier-meta">Tanpa batas harian · Multi-turn aktif · RAG Top ' + USER_TOP_K + ' · Riwayat tersimpan</span>' +
          '</div>' +
          '<div class="chat-tier-actions">' +
            '<button type="button" class="chat-mini-btn" data-chat-toggle-settings>' + (hasValidKey() ? 'API: ' + esc((PROVIDERS[apiCfg.provider] || PROVIDERS.gemini).label.split(' ')[0]) : 'Atur API key') + '</button>' +
            '<button type="button" class="chat-mini-btn" data-chat-new>Chat baru</button>' +
            '<button type="button" class="chat-mini-btn" data-chat-export' + (messages.length ? '' : ' disabled') + '>Ekspor .md</button>' +
          '</div>' +
        '</div>';
      }

      var remaining = Math.max(0, GUEST_DAILY_LIMIT - guestQuota.used);
      return '<div class="chat-tier-banner is-guest">' +
        '<div class="chat-tier-top">' +
          '<div class="chat-tier-main">' +
            '<span class="chat-tier-pill is-guest">● Mode Tamu · Akses Terbatas</span>' +
            '<span class="chat-quota-pill' + (remaining === 0 ? ' is-empty' : '') + '">Sisa ' + remaining + '/' + GUEST_DAILY_LIMIT + ' tanya hari ini</span>' +
          '</div>' +
          '<div class="chat-tier-actions">' +
            '<button type="button" class="chat-mini-btn" data-chat-toggle-settings>' + (hasValidKey() ? 'API: Terpasang (sesi)' : 'Atur API key') + '</button>' +
            '<button type="button" class="study-btn primary chat-login-cta" data-chat-open-auth="login">Masuk / Daftar</button>' +
          '</div>' +
        '</div>' +
        '<ul class="chat-guest-limits">' +
          '<li><b>Kuota tamu:</b> maks. ' + GUEST_DAILY_LIMIT + ' pertanyaan AI/hari (login: tanpa batas harian)</li>' +
          '<li><b>Tanpa riwayat:</b> 1 tanya–1 jawab saja &amp; terhapus saat refresh (login: multi-turn + riwayat tersimpan)</li>' +
          '<li><b>API key sesi saja:</b> hilang saat tab ditutup · <b>RAG Top ' + GUEST_TOP_K + '</b> (login: Top ' + USER_TOP_K + ', filter bab, 4 mode tutor, ekspor .md)</li>' +
        '</ul>' +
      '</div>';
    }

    function renderControlsBarHtml() {
      var modeButtons = TUTOR_MODES.map(function (m) {
        var locked = !authState.loggedIn && m.id !== 'tanya';
        var active = activeMode === m.id;
        return '<button type="button" class="chat-mode-btn' + (active ? ' is-active' : '') + (locked ? ' is-locked' : '') + '" ' +
          'data-chat-mode="' + esc(m.id) + '" title="' + esc(locked ? 'Khusus pengguna login — klik untuk masuk' : m.desc) + '">' +
          (locked ? '🔒 ' : '') + esc(m.label) +
        '</button>';
      }).join('');

      var scopeOpts = '<option value="all"' + (activeScope === 'all' ? ' selected' : '') + '>Semua materi (' + kb.chunks.length + ' potongan)</option>' +
        domains.map(function (d) {
          var val = 'bab-' + d.n;
          return '<option value="' + val + '"' + (activeScope === val ? ' selected' : '') + '>Bab ' + d.n + ' · ' + esc(d.idn) + '</option>';
        }).join('') +
        '<option value="layanan"' + (activeScope === 'layanan' ? ' selected' : '') + '>Kamus layanan saja</option>' +
        '<option value="beda-tipis"' + (activeScope === 'beda-tipis' ? ' selected' : '') + '>Beda tipis saja</option>';

      var scopeHtml = authState.loggedIn
        ? '<div class="chat-scope-wrap">' +
            '<label for="chat-scope-' + esc(track.key) + '">Cakupan RAG</label>' +
            '<select id="chat-scope-' + esc(track.key) + '" class="chat-scope-select" data-chat-scope>' + scopeOpts + '</select>' +
          '</div>'
        : '<button type="button" class="chat-scope-locked" data-chat-locked-feature="Filter cakupan bab RAG">' +
            '🔒 Cakupan: Semua materi (Top ' + GUEST_TOP_K + ')' +
          '</button>';

      return '<div class="chat-controls-bar">' +
        '<div class="chat-mode-group" role="group" aria-label="Mode Tutor AI">' + modeButtons + '</div>' +
        scopeHtml +
      '</div>';
    }

    function render() {
      syncAuthFromGlobal();
      var guestQuota = loadGuestQuota();
      var guestExhausted = !authState.loggedIn && guestQuota.used >= GUEST_DAILY_LIMIT;
      var curInput = container.querySelector('[data-chat-input]');
      var draftVal = pendingDraft || (curInput ? curInput.value : '');
      pendingDraft = '';

      var keyWarning = !hasValidKey()
        ? '<div class="chat-key-prompt">' +
            '<div><b>Masukkan API key AI milikmu sendiri</b> untuk mulai chat dengan Tutor AI. Kamu bisa memakai Gemini AI Studio atau Groq yang punya tier gratis, atau OpenAI / OpenRouter / Anthropic / Ollama lokal.</div>' +
            '<button type="button" class="chat-mini-btn" data-chat-toggle-settings>' + (settingsOpen ? 'Sembunyikan form' : 'Buka pengaturan API') + '</button>' +
          '</div>'
        : '';

      var quotaWall = guestExhausted
        ? '<div class="chat-quota-wall" role="status">' +
            '<p><b>Kuota ' + GUEST_DAILY_LIMIT + ' pertanyaan harian Mode Tamu sudah habis.</b> Masuk atau daftar akun gratis untuk melanjutkan chat tanpa batas harian, multi-turn, dan riwayat tersimpan.</p>' +
            '<div class="chat-quota-wall-actions">' +
              '<button type="button" class="study-btn primary" data-chat-open-auth="login">Masuk sekarang</button>' +
              '<button type="button" class="study-btn" data-chat-open-auth="register">Daftar gratis</button>' +
            '</div>' +
          '</div>'
        : '';

      var toastHtml = lockToast
        ? '<div class="chat-lock-toast" role="status">' +
            '<span>' + esc(lockToast) + '</span>' +
            '<button type="button" class="chat-inline-link" data-chat-open-auth="login">Masuk sekarang →</button>' +
          '</div>'
        : '';

      container.innerHTML =
        '<div class="study-content study-content-wide chat-view-wrap ' + (authState.loggedIn ? 'is-auth-user' : 'is-auth-guest') + '">' +
          '<header class="study-page-head chat-page-head">' +
            '<p class="study-kicker">' + esc(kb.code) + ' · Level Practitioner · RAG Lokal (' + kb.chunks.length + ' potongan)</p>' +
            '<h1>Tutor AI ' + esc(kb.code) + '</h1>' +
            '<p class="study-lead">Tanya konsep ujian <b>' + esc(kb.name) + '</b> berbasis materi situs ini (RAG). Setiap jawaban merujuk langsung ke bab, kamus layanan, jebakan ujian, dan beda tipis.</p>' +
          '</header>' +
          renderAccessBandHtml(guestQuota) +
          renderSettingsHtml() +
          renderControlsBarHtml() +
          toastHtml +
          keyWarning +
          '<div class="chat-thread" data-chat-thread aria-live="polite">' +
            renderMessagesHtml() +
          '</div>' +
          quotaWall +
          '<form class="chat-composer" data-chat-form>' +
            '<label class="sr-only" for="chat-input-' + esc(track.key) + '">Tulis pertanyaan tentang ' + esc(kb.code) + '</label>' +
            '<textarea id="chat-input-' + esc(track.key) + '" class="chat-textarea" rows="2" data-chat-input placeholder="' +
              esc(guestExhausted ? 'Kuota Mode Tamu hari ini habis — masuk untuk lanjut' : ('Tanya soal materi ' + kb.code + ', mis. bedanya layanan atau konsep bab…')) +
              '"' + (isSending || guestExhausted ? ' disabled' : '') + '>' + esc(draftVal) + '</textarea>' +
            '<div class="chat-composer-actions">' +
              '<button type="button" class="study-btn" data-chat-rag-only title="Cari sumber RAG lokal tanpa memakai kuota API"' + (isSending ? ' disabled' : '') + '>Cek RAG saja</button>' +
              '<button type="submit" class="study-btn primary" data-chat-send' + (isSending || guestExhausted ? ' disabled' : '') + '>' +
                (isSending ? 'Mengirim…' : 'Kirim ke AI') +
              '</button>' +
            '</div>' +
          '</form>' +
        '</div>';

      var threadEl = container.querySelector('[data-chat-thread]');
      if (threadEl && messages.length) {
        threadEl.scrollTop = threadEl.scrollHeight;
      }
    }

    function readSettingsFromDom() {
      var provEl = container.querySelector('[data-chat-provider]');
      var modelEl = container.querySelector('[data-chat-model]');
      var keyEl = container.querySelector('[data-chat-apikey]');
      var urlEl = container.querySelector('[data-chat-baseurl]');
      var remEl = container.querySelector('[data-chat-remember]');
      return {
        provider: provEl ? provEl.value : apiCfg.provider,
        model: modelEl ? modelEl.value : apiCfg.model,
        apiKey: keyEl ? keyEl.value : apiCfg.apiKey,
        baseUrl: urlEl ? urlEl.value : apiCfg.baseUrl,
        rememberKey: authState.loggedIn ? (remEl ? remEl.checked : apiCfg.rememberKey) : false
      };
    }

    function handleRagOnlySearch(question) {
      var q = String(question || '').trim();
      if (!q) return;
      var inp = container.querySelector('[data-chat-input]');
      if (inp) inp.value = '';
      var topK = authState.loggedIn ? USER_TOP_K : GUEST_TOP_K;
      var scope = authState.loggedIn ? activeScope : 'all';
      var sources = retrieve(kb, q, { topK: topK, scope: scope });
      if (!authState.loggedIn) {
        messages = [
          { role: 'user', text: q },
          { role: 'rag-only', text: '', sources: sources }
        ];
      } else {
        messages.push({ role: 'user', text: q });
        messages.push({ role: 'rag-only', text: '', sources: sources });
        saveUserHistory(authState, track.key, messages);
      }
      render();
    }

    function handleSendQuestion(question) {
      var q = String(question || '').trim();
      if (!q || isSending) return;
      syncAuthFromGlobal();

      if (!authState.loggedIn) {
        var gq = loadGuestQuota();
        if (gq.used >= GUEST_DAILY_LIMIT) {
          render();
          return;
        }
      }

      if (!hasValidKey()) {
        settingsOpen = true;
        testStatus = { ok: false, text: 'Masukkan API key AI milikmu sendiri terlebih dahulu, lalu klik "Simpan pengaturan".' };
        pendingDraft = q;
        render();
        var keyInp = container.querySelector('[data-chat-apikey]');
        if (keyInp) keyInp.focus();
        return;
      }

      var topK = authState.loggedIn ? USER_TOP_K : GUEST_TOP_K;
      var scope = authState.loggedIn ? activeScope : 'all';
      var modeId = authState.loggedIn ? activeMode : 'tanya';
      var modeObj = getTutorModeObj(modeId);
      var sources = retrieve(kb, q, { topK: topK, scope: scope });
      var systemPrompt = buildSystemPrompt(kb, modeId, sources, authState);

      var priorTurns = [];
      if (authState.loggedIn) {
        priorTurns = messages
          .filter(function (m) { return m.role === 'user' || m.role === 'assistant'; })
          .slice(-MAX_USER_HISTORY_TURNS);
      }

      if (!authState.loggedIn) {
        // Guest: single-turn only (replaces previous turn)
        messages = [{ role: 'user', text: q }];
      } else {
        messages.push({ role: 'user', text: q });
        saveUserHistory(authState, track.key, messages);
      }

      var inp = container.querySelector('[data-chat-input]');
      if (inp) inp.value = '';
      isSending = true;
      lockToast = '';
      render();

      var prov = PROVIDERS[apiCfg.provider] || PROVIDERS.gemini;
      var maxTokens = authState.loggedIn ? 1200 : 650;

      callProvider(apiCfg, systemPrompt, priorTurns, q, maxTokens)
        .then(function (reply) {
          isSending = false;
          if (!authState.loggedIn) {
            incrementGuestQuota();
          }
          messages.push({
            role: 'assistant',
            text: reply,
            sources: sources,
            providerLabel: prov.label.split(' ')[0],
            model: apiCfg.model,
            modeLabel: modeObj.label
          });
          if (authState.loggedIn) {
            saveUserHistory(authState, track.key, messages);
          }
          render();
        })
        .catch(function (err) {
          isSending = false;
          messages.push({
            role: 'error',
            text: (err && err.message) || 'Terjadi kesalahan saat menghubungi API AI.',
            sources: sources
          });
          if (authState.loggedIn) {
            saveUserHistory(authState, track.key, messages);
          }
          render();
        });
    }

    function exportChatMarkdown() {
      if (!authState.loggedIn || !messages.length) return;
      var lines = [
        '# Catatan Tutor AI — ' + kb.code + ' (' + kb.name + ')',
        'Akun: ' + authState.name + ' (' + authState.email + ')',
        'Tanggal: ' + todayStr(),
        ''
      ];
      for (var i = 0; i < messages.length; i++) {
        var m = messages[i];
        if (m.role === 'user') {
          lines.push('## Pertanyaan\n' + m.text + '\n');
        } else if (m.role === 'assistant') {
          lines.push('### Jawaban Tutor AI\n' + m.text + '\n');
          if (Array.isArray(m.sources) && m.sources.length) {
            lines.push('**Sumber RAG:**');
            for (var s = 0; s < m.sources.length; s++) {
              var src = m.sources[s];
              lines.push('- [' + (s + 1) + '] ' + src.title + (src.url ? (' (' + src.url + ')') : ''));
            }
            lines.push('');
          }
        }
      }
      var blob = new Blob([lines.join('\n')], { type: 'text/markdown;charset=utf-8' });
      var a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = 'tutor-ai-' + track.key + '-' + todayStr() + '.md';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      window.setTimeout(function () { URL.revokeObjectURL(a.href); }, 1000);
    }

    container.addEventListener('click', function (e) {
      var openAuthBtn = e.target.closest('[data-chat-open-auth]');
      if (openAuthBtn) {
        var tab = openAuthBtn.getAttribute('data-chat-open-auth') || 'login';
        if (window.AIFAuth && typeof window.AIFAuth.openAuth === 'function') {
          window.AIFAuth.openAuth(tab);
        } else {
          var navAuth = document.getElementById('auth-nav-btn');
          if (navAuth) navAuth.click();
        }
        return;
      }

      if (e.target.closest('[data-chat-toggle-settings]')) {
        settingsOpen = !settingsOpen;
        render();
        return;
      }

      var presetBtn = e.target.closest('[data-chat-model-preset]');
      if (presetBtn) {
        var modelVal = presetBtn.getAttribute('data-chat-model-preset');
        var modelInp = container.querySelector('[data-chat-model]');
        if (modelInp) modelInp.value = modelVal;
        apiCfg.model = modelVal;
        container.querySelectorAll('[data-chat-model-preset]').forEach(function (b) {
          b.classList.toggle('is-active', b === presetBtn);
        });
        return;
      }

      var visBtn = e.target.closest('[data-chat-toggle-key-vis]');
      if (visBtn) {
        var keyInp = container.querySelector('[data-chat-apikey]');
        if (!keyInp) return;
        var shown = keyInp.type === 'text';
        keyInp.type = shown ? 'password' : 'text';
        visBtn.textContent = shown ? 'Tampilkan' : 'Sembunyikan';
        return;
      }

      if (e.target.closest('[data-chat-save-cfg]')) {
        apiCfg = saveApiConfig(authState, readSettingsFromDom());
        testStatus = {
          ok: true,
          text: authState.loggedIn
            ? (apiCfg.rememberKey ? 'Pengaturan & API key tersimpan di perangkat ini khusus akunmu.' : 'Pengaturan disimpan untuk sesi tab ini saja.')
            : 'API key disimpan sementara untuk sesi tab ini (Mode Tamu).'
        };
        if (hasValidKey()) settingsOpen = false;
        render();
        return;
      }

      if (e.target.closest('[data-chat-clear-cfg]')) {
        clearApiConfig(authState);
        apiCfg = loadApiConfig(authState);
        testStatus = { ok: true, text: 'API key dihapus dari browser.' };
        render();
        return;
      }

      if (e.target.closest('[data-chat-test-cfg]')) {
        apiCfg = saveApiConfig(authState, readSettingsFromDom());
        testStatus = { ok: true, text: 'Menguji koneksi ke ' + (PROVIDERS[apiCfg.provider] || PROVIDERS.gemini).label + '…' };
        render();
        callProvider(apiCfg, 'Balas tepat satu kata: OK', [], 'Tes koneksi', 128)
          .then(function (reply) {
            testStatus = { ok: true, text: 'Berhasil terhubung! Balasan model: "' + reply.slice(0, 40) + '"' };
            render();
          })
          .catch(function (err) {
            testStatus = { ok: false, text: (err && err.message) || 'Tes koneksi gagal.' };
            render();
          });
        return;
      }

      var modeBtn = e.target.closest('[data-chat-mode]');
      if (modeBtn) {
        var nextMode = modeBtn.getAttribute('data-chat-mode');
        if (!authState.loggedIn && nextMode !== 'tanya') {
          lockToast = 'Mode "' + getTutorModeObj(nextMode).label + '" khusus pengguna yang sudah login.';
          render();
          return;
        }
        activeMode = nextMode;
        lockToast = '';
        render();
        return;
      }

      var lockedFeat = e.target.closest('[data-chat-locked-feature]');
      if (lockedFeat) {
        lockToast = lockedFeat.getAttribute('data-chat-locked-feature') + ' hanya tersedia setelah login.';
        render();
        return;
      }

      if (e.target.closest('[data-chat-new]')) {
        messages = [];
        if (authState.loggedIn) saveUserHistory(authState, track.key, []);
        render();
        return;
      }

      if (e.target.closest('[data-chat-export]')) {
        exportChatMarkdown();
        return;
      }

      var starterBtn = e.target.closest('[data-chat-starter]');
      if (starterBtn) {
        var qText = starterBtn.getAttribute('data-chat-starter') || '';
        if (hasValidKey()) {
          handleSendQuestion(qText);
        } else {
          pendingDraft = qText;
          render();
          var inp = container.querySelector('[data-chat-input]');
          if (inp) inp.focus();
        }
        return;
      }

      if (e.target.closest('[data-chat-rag-only]')) {
        var inpEl = container.querySelector('[data-chat-input]');
        handleRagOnlySearch(inpEl ? inpEl.value : '');
        return;
      }
    });

    container.addEventListener('change', function (e) {
      var provSel = e.target.closest('[data-chat-provider]');
      if (provSel) {
        var nextProv = PROVIDERS[provSel.value] || PROVIDERS.gemini;
        var curDom = readSettingsFromDom();
        apiCfg = sanitizeApiConfig({
          provider: nextProv.id,
          model: nextProv.defaultModel,
          apiKey: curDom.apiKey,
          baseUrl: nextProv.defaultBaseUrl || '',
          rememberKey: curDom.rememberKey
        });
        testStatus = null;
        render();
        return;
      }
      var scopeSel = e.target.closest('[data-chat-scope]');
      if (scopeSel && authState.loggedIn) {
        activeScope = scopeSel.value || 'all';
        render();
      }
    });

    container.addEventListener('submit', function (e) {
      if (!e.target.matches('[data-chat-form]')) return;
      e.preventDefault();
      var inp = container.querySelector('[data-chat-input]');
      handleSendQuestion(inp ? inp.value : '');
    });

    container.addEventListener('keydown', function (e) {
      if (e.target.matches('[data-chat-input]') && e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        handleSendQuestion(e.target.value);
      }
    });

    if (window.AIFAuth && typeof window.AIFAuth.onChange === 'function') {
      window.AIFAuth.onChange(function () {
        render();
      });
    }

    render();

    return {
      onShow: function () {
        render();
      },
      refresh: function () {
        render();
      },
      prefillPrompt: function (text) {
        if (!text) return;
        pendingDraft = text;
        render();
        var inp = container.querySelector('[data-chat-input]');
        if (inp) inp.focus();
      }
    };
  }

  window.StudyChatbot = {
    GUEST_DAILY_LIMIT: GUEST_DAILY_LIMIT,
    GUEST_TOP_K: GUEST_TOP_K,
    USER_TOP_K: USER_TOP_K,
    PROVIDERS: PROVIDERS,
    TUTOR_MODES: TUTOR_MODES,
    isPractitionerTrack: isPractitionerTrack,
    buildKnowledgeBase: buildKnowledgeBase,
    retrieve: retrieve,
    buildSystemPrompt: buildSystemPrompt,
    resolveCustomEndpoint: resolveCustomEndpoint,
    parseAiResponseText: parseAiResponseText,
    renderMarkdown: renderMarkdown,
    initChatbotView: initChatbotView
  };
})();
