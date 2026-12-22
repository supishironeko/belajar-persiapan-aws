/* Track Registry — single source of truth for all AWS certification tracks.
   To add a new exam track later:
   1. Add its data files in tracks/ (guide+dict, questions, mindmap) and logo in assets/.
   2. Append one entry to TRACKS below.
   No edits to index.html, auth.js, or app.js are required. */
(function () {
  'use strict';

  var LEVEL_ORDER = ['Foundational', 'Associate', 'Professional', 'Specialty', 'Business'];
  var LEVEL_DESC = {
    Business: 'Non-teknis · profesional bisnis (tanpa coding)'
  };

  var TRACKS = [
    {
      key: 'aif',
      code: 'AIF-C01',
      name: 'AWS Certified AI Practitioner',
      shortName: 'AI Practitioner',
      level: 'Foundational',
      chatbotRag: true,
      logo: 'assets/logo-aif.svg',
      desc: 'Peta 5 domain AI/ML & GenAI, mind map interaktif, latihan soal EN/ID, dan kamus layanan AWS.',
      layout: 'study',
      studyKey: 'aif_c01_study_v1',
      progressKey: 'aif_c01_progress',
      sim: { total: 65, scored: 50, unscored: 15, minutes: 90, pass: 700, quotas: { 1: 10, 2: 12, 3: 14, 4: 7, 5: 7 } },
      scoresKey: 'aif_c01_scores',
      langKey: 'aif_c01_lang',
      searchPlaceholder: 'contoh: speech, bias, vector',
      inline: true,
      scripts: [],
      globals: {
        data: 'TRACK_AIF',
        questions: 'QUESTIONS',
        mindmap: 'MINDMAP'
      }
    },
    {
      key: 'clf',
      code: 'CLF-C02',
      name: 'AWS Certified Cloud Practitioner',
      shortName: 'Cloud Practitioner',
      level: 'Foundational',
      chatbotRag: true,
      logo: 'assets/logo-clf.svg',
      desc: 'Peta 4 domain fondasi AWS Cloud, mind map interaktif, latihan soal EN/ID, dan kamus layanan AWS.',
      layout: 'study',
      studyKey: 'clf_c02_study_v1',
      progressKey: 'clf_c02_progress',
      sim: { total: 65, scored: 50, unscored: 15, minutes: 90, pass: 700, quotas: { 1: 12, 2: 15, 3: 17, 4: 6 } },
      scoresKey: 'clf_c02_scores',
      langKey: 'clf_c02_lang',
      searchPlaceholder: 'contoh: S3, DDoS, billing',
      inline: false,
      scripts: [
        'tracks/clf-c02.js',
        'tracks/clf-c02-questions.js',
        'tracks/clf-c02-mindmap.js'
      ],
      globals: {
        data: 'TRACK_CLF',
        questions: 'CLF_QUESTIONS',
        mindmap: 'CLF_MINDMAP'
      }
    },
    {
      key: 'soa',
      code: 'SOA-C03',
      name: 'AWS Certified CloudOps Engineer - Associate',
      shortName: 'CloudOps Engineer',
      level: 'Associate',
      logo: 'assets/logo-soa.svg',
      desc: 'Peta 5 domain operasional AWS (monitoring, reliabilitas, otomasi, keamanan, jaringan), mind map, latihan soal EN/ID, dan kamus layanan.',
      layout: 'study',
      studyKey: 'soa_c03_study_v1',
      progressKey: 'soa_c03_progress',
      sim: { total: 65, scored: 50, unscored: 15, minutes: 130, pass: 720, quotas: { 1: 11, 2: 11, 3: 11, 4: 8, 5: 9 } },
      scoresKey: 'soa_c03_scores',
      langKey: 'soa_c03_lang',
      searchPlaceholder: 'contoh: CloudWatch, SSM, gp3, Route 53',
      inline: false,
      scripts: [
        'tracks/soa-c03.js',
        'tracks/soa-c03-questions.js',
        'tracks/soa-c03-mindmap.js'
      ],
      globals: {
        data: 'TRACK_SOA',
        questions: 'SOA_QUESTIONS',
        mindmap: 'SOA_MINDMAP'
      }
    },
    {
      key: 'saa',
      code: 'SAA-C03',
      name: 'AWS Certified Solutions Architect - Associate',
      shortName: 'Solutions Architect',
      level: 'Associate',
      logo: 'assets/logo-saa.svg',
      desc: 'Peta 4 domain arsitektur AWS (keamanan, ketahanan, performa tinggi, efisiensi biaya), mind map, latihan soal EN/ID, dan kamus layanan.',
      layout: 'study',
      studyKey: 'saa_c03_study_v1',
      progressKey: 'saa_c03_progress',
      sim: { total: 65, scored: 50, unscored: 15, minutes: 130, pass: 720, quotas: { 1: 15, 2: 13, 3: 12, 4: 10 } },
      scoresKey: 'saa_c03_scores',
      langKey: 'saa_c03_lang',
      searchPlaceholder: 'contoh: VPC, Aurora, SQS, Savings Plans',
      inline: false,
      scripts: [
        'tracks/saa-c03.js',
        'tracks/saa-c03-questions.js',
        'tracks/saa-c03-mindmap.js'
      ],
      globals: {
        data: 'TRACK_SAA',
        questions: 'SAA_QUESTIONS',
        mindmap: 'SAA_MINDMAP'
      }
    },
    {
      key: 'dea',
      code: 'DEA-C01',
      name: 'AWS Certified Data Engineer - Associate',
      shortName: 'Data Engineer',
      level: 'Associate',
      logo: 'assets/logo-dea.svg',
      desc: 'Peta 4 domain data engineering AWS (ingest & ETL, data store, operasi & kualitas data, keamanan & tata kelola), mind map, latihan soal EN/ID, dan kamus layanan.',
      layout: 'study',
      studyKey: 'dea_c01_study_v1',
      progressKey: 'dea_c01_progress',
      sim: { total: 65, scored: 50, unscored: 15, minutes: 130, pass: 720, quotas: { 1: 17, 2: 13, 3: 11, 4: 9 } },
      scoresKey: 'dea_c01_scores',
      langKey: 'dea_c01_lang',
      searchPlaceholder: 'contoh: Kinesis, Glue, Parquet, Lake Formation',
      inline: false,
      scripts: [
        'tracks/dea-c01.js',
        'tracks/dea-c01-questions.js',
        'tracks/dea-c01-mindmap.js'
      ],
      globals: {
        data: 'TRACK_DEA',
        questions: 'DEA_QUESTIONS',
        mindmap: 'DEA_MINDMAP'
      }
    },
    {
      key: 'dva',
      code: 'DVA-C03',
      name: 'AWS Certified Developer - Associate',
      shortName: 'Developer',
      level: 'Associate',
      logo: 'assets/logo-dva.svg',
      desc: 'Peta 4 domain pengembangan aplikasi AWS (pengembangan & AI, keamanan & AI, pengujian & deployment CI/CD, troubleshooting & optimasi), mind map, latihan soal EN/ID, dan kamus layanan.',
      layout: 'study',
      studyKey: 'dva_c03_study_v1',
      progressKey: 'dva_c03_progress',
      sim: { total: 65, scored: 50, unscored: 15, minutes: 130, pass: 720, quotas: { 1: 15, 2: 13, 3: 11, 4: 11 } },
      notice: { type: 'update', text: 'DVA-C03 menggantikan DVA-C02 mulai 1 Desember 2026.' },
      scoresKey: 'dva_c02_scores',
      langKey: 'dva_c02_lang',
      searchPlaceholder: 'contoh: Lambda, DynamoDB, Bedrock, Guardrails, X-Ray',
      inline: false,
      scripts: [
        'tracks/dva-c03.js',
        'tracks/dva-c03-questions.js',
        'tracks/dva-c03-mindmap.js'
      ],
      globals: {
        data: 'TRACK_DVA',
        questions: 'DVA_QUESTIONS',
        mindmap: 'DVA_MINDMAP'
      }
    },
    {
      key: 'aib',
      code: 'AIB-C01',
      name: 'AWS Certified AI Business Strategist',
      shortName: 'AI Business Strategist',
      level: 'Business',
      logo: 'assets/logo-aib.svg',
      desc: 'Peta 4 domain strategi bisnis AI non-teknis (literasi AI, nilai bisnis & ROI, tata kelola & Responsible AI, transformasi organisasi), mind map, latihan soal EN/ID, dan kamus konsep & layanan.',
      layout: 'study',
      studyKey: 'aib_c01_study_v1',
      progressKey: 'aib_c01_progress',
      sim: { total: 65, scored: 50, unscored: 15, minutes: 130, pass: 700, quotas: { 1: 12, 2: 14, 3: 12, 4: 12 } },
      notice: { type: 'beta', text: 'Ujian masih dalam tahap beta. Simulasi kami mengikuti format standar di panduan ujian.' },
      scoresKey: 'aib_c01_scores',
      langKey: 'aib_c01_lang',
      searchPlaceholder: 'contoh: ROI, RAG, shadow AI, ISO 42001',
      inline: false,
      scripts: [
        'tracks/aib-c01.js',
        'tracks/aib-c01-questions.js',
        'tracks/aib-c01-mindmap.js'
      ],
      globals: {
        data: 'TRACK_AIB',
        questions: 'AIB_QUESTIONS',
        mindmap: 'AIB_MINDMAP'
      }
    },
    {
      key: 'ans',
      code: 'ANS-C01',
      name: 'AWS Certified Advanced Networking - Specialty',
      shortName: 'Advanced Networking',
      level: 'Specialty',
      logo: 'assets/logo-ans.svg',
      desc: 'Peta 4 domain jaringan lanjutan AWS (desain, implementasi, operasi & troubleshooting, keamanan & kepatuhan), mind map, latihan soal EN/ID, dan kamus layanan & protokol.',
      layout: 'study',
      studyKey: 'ans_c01_study_v1',
      progressKey: 'ans_c01_progress',
      sim: { total: 65, scored: 50, unscored: 15, minutes: 170, pass: 750, quotas: { 1: 15, 2: 13, 3: 10, 4: 12 } },
      notice: { type: 'retirement', text: 'Hari terakhir ujian adalah 31 Desember 2026. Sertifikasi yang sudah diraih tetap berlaku selama 3 tahun sejak diterbitkan.' },
      scoresKey: 'ans_c01_scores',
      langKey: 'ans_c01_lang',
      searchPlaceholder: 'contoh: BGP, Direct Connect, TGW, DNSSEC',
      inline: false,
      scripts: [
        'tracks/ans-c01.js',
        'tracks/ans-c01-questions.js',
        'tracks/ans-c01-mindmap.js'
      ],
      globals: {
        data: 'TRACK_ANS',
        questions: 'ANS_QUESTIONS',
        mindmap: 'ANS_MINDMAP'
      }
    }
  ];

  var byKey = Object.create(null);
  for (var i = 0; i < TRACKS.length; i++) {
    byKey[TRACKS[i].key] = TRACKS[i];
  }

  window.TRACK_REGISTRY = {
    defaultKey: 'aif',
    levels: LEVEL_ORDER,
    levelDescriptions: LEVEL_DESC,
    tracks: TRACKS,
    byKey: byKey,
    has: function (key) {
      return Boolean(key && Object.prototype.hasOwnProperty.call(byKey, key));
    },
    get: function (key) {
      return this.has(key) ? byKey[key] : null;
    },
    getAll: function () {
      return TRACKS.slice();
    },
    isChatbotEnabled: function (key) {
      var tr = this.get(key);
      return Boolean(tr && tr.chatbotRag === true);
    },
    getChatbotTracks: function () {
      return TRACKS.filter(function (t) { return t.chatbotRag === true; });
    },
    getGroupedByLevel: function () {
      var groupsMap = Object.create(null);
      var order = LEVEL_ORDER.slice();

      for (var j = 0; j < TRACKS.length; j++) {
        var t = TRACKS[j];
        var lvl = t.level || 'Lainnya';
        if (!groupsMap[lvl]) {
          groupsMap[lvl] = [];
          if (order.indexOf(lvl) === -1) order.push(lvl);
        }
        groupsMap[lvl].push(t);
      }

      var result = [];
      for (var k = 0; k < order.length; k++) {
        var name = order[k];
        if (groupsMap[name] && groupsMap[name].length) {
          result.push({ level: name, desc: LEVEL_DESC[name] || '', tracks: groupsMap[name] });
        }
      }
      return result;
    }
  };
})();
