/* Beda tipis ("Subtle difference") mini-scenario pairs for AIF-C01 and CLF-C02.
   Every fact and official AWS URL comes from the verified research report. */
(function () {
  'use strict';

  window.STUDY_BEDA_TIPIS = {
    aif: [
      {
        id: 'aif-bt-01',
        bab: 1,
        task: '1.1',
        title: 'Asynchronous vs Serverless inference',
        prefix: 'Tim ML menjalankan model Amazon SageMaker AI dengan beban yang ',
        suffix: '. Mode inference mana yang paling tepat?',
        options: ['Asynchronous inference', 'Serverless inference', 'Real-time inference'],
        caseA: {
          phrase: 'memproses payload besar berdurasi lama lewat antrean',
          answer: 0,
          why: 'Asynchronous inference mengantrekan permintaan berdurasi lama atau berukuran besar untuk diproses di latar belakang.'
        },
        caseB: {
          phrase: 'muncul secara sporadis tanpa ingin mengelola kapasitas server',
          answer: 1,
          why: 'Serverless inference otomatis menaikkan dan menurunkan kapasitas (termasuk ke nol) untuk trafik tak menentu.'
        },
        source: 'https://docs.aws.amazon.com/sagemaker/latest/dg/deploy-model.html'
      },
      {
        id: 'aif-bt-02',
        bab: 1,
        task: '1.2',
        title: 'Amazon Lex vs Amazon Polly',
        prefix: 'Pada asisten suara pelanggan, layanan AWS yang tepat untuk ',
        suffix: ' adalah...',
        options: ['Amazon Lex', 'Amazon Polly', 'Amazon Translate'],
        caseA: {
          phrase: 'memahami maksud (intent) pertanyaan pelanggan dalam percakapan',
          answer: 0,
          why: 'Amazon Lex menangani antarmuka percakapan dan mengenali maksud pengguna (conversational intent).'
        },
        caseB: {
          phrase: 'mengubah teks balasan menjadi audio suara yang natural',
          answer: 1,
          why: 'Amazon Polly adalah layanan text-to-speech yang membacakan teks menjadi suara natural.'
        },
        source: 'https://aws.amazon.com/lex/'
      },
      {
        id: 'aif-bt-03',
        bab: 1,
        task: '1.3',
        title: 'Precision vs Recall',
        prefix: 'Tim mengevaluasi model deteksi penipuan dengan prioritas utama ',
        suffix: '. Metrik mana yang paling relevan?',
        options: ['Precision', 'Recall', 'ROC AUC'],
        caseA: {
          phrase: 'memastikan alarm yang muncul benar-benar penipuan (menekan alarm palsu)',
          answer: 0,
          why: 'Precision mengukur proporsi prediksi positif yang benar-benar positif — penting saat alarm palsu mahal diselidiki.'
        },
        caseB: {
          phrase: 'menangkap sebanyak mungkin kasus penipuan asli agar tidak lolos',
          answer: 1,
          why: 'Recall mengukur proporsi kasus positif nyata yang berhasil tertangkap — penting saat kasus yang lolos sangat merugikan.'
        },
        source: 'https://docs.aws.amazon.com/sagemaker/latest/dg/autopilot-metrics-validation.html'
      },
      {
        id: 'aif-bt-04',
        bab: 2,
        task: '2.1',
        title: 'AgentCore short-term vs long-term memory',
        prefix: 'Asisten perjalanan berbasis Amazon Bedrock AgentCore perlu ',
        suffix: '. Fitur memori mana yang dibutuhkan?',
        options: ['AgentCore short-term memory', 'AgentCore long-term memory', 'Bedrock prompt caching'],
        caseA: {
          phrase: 'mencatat giliran percakapan di dalam satu sesi chat yang sedang berlangsung',
          answer: 0,
          why: 'Short-term memory menyimpan riwayat giliran percakapan (session turns) pada sesi aktif.'
        },
        caseB: {
          phrase: 'menyimpan preferensi pelanggan agar bisa dipakai ulang lintas sesi bulan depan',
          answer: 1,
          why: 'Long-term memory mengekstrak wawasan dan preferensi pilihan yang bertahan di berbagai sesi terpisah.'
        },
        source: 'https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/memory.html'
      },
      {
        id: 'aif-bt-05',
        bab: 2,
        task: '2.1',
        title: 'AgentCore Gateway vs Policy in AgentCore',
        prefix: 'Dalam arsitektur agent berbasis MCP di Amazon Bedrock AgentCore, komponen yang bertugas ',
        suffix: ' adalah...',
        options: ['AgentCore Gateway', 'Policy in AgentCore', 'AgentCore Memory'],
        caseA: {
          phrase: 'mengekspos API atau fungsi Lambda sebagai tool yang bisa dipanggil agent',
          answer: 0,
          why: 'AgentCore Gateway menghubungkan dan mengekspos API serta fungsi Lambda sebagai tool kompatibel MCP.'
        },
        caseB: {
          phrase: 'memeriksa dan mengizinkan aksi agent secara deterministik di luar prompt',
          answer: 1,
          why: 'Policy in AgentCore menegakkan aturan izin tindakan di gateway secara terpisah dari instruksi percakapan.'
        },
        source: 'https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/policy.html'
      },
      {
        id: 'aif-bt-06',
        bab: 3,
        task: '3.1',
        title: 'Top-k vs Top-p sampling',
        prefix: 'Saat menyetel parameter inference di Amazon Bedrock, tim membatasi pilihan token berikutnya berdasarkan ',
        suffix: '. Parameter mana yang diatur?',
        options: ['Top-k', 'Top-p', 'Max tokens'],
        caseA: {
          phrase: 'jumlah tetap kandidat token paling mungkin',
          answer: 0,
          why: 'Top-k membatasi sampling ke sejumlah tepat k kandidat token teratas.'
        },
        caseB: {
          phrase: 'massa peluang kumulatif dengan jumlah kandidat yang berubah-ubah',
          answer: 1,
          why: 'Top-p (nucleus sampling) mengambil himpunan token terkecil yang jumlah peluangnya mencapai ambang p.'
        },
        source: 'https://docs.aws.amazon.com/bedrock/latest/userguide/inference-parameters.html'
      },
      {
        id: 'aif-bt-07',
        bab: 3,
        task: '3.3',
        title: 'RAG vs Supervised fine-tuning',
        prefix: 'Tim perlu menyesuaikan foundation model agar ',
        suffix: '. Pendekatan mana yang paling cocok?',
        options: ['Retrieval Augmented Generation (RAG)', 'Supervised fine-tuning', 'Continued pre-training'],
        caseA: {
          phrase: 'selalu menjawab memakai data katalog dan kebijakan yang berubah setiap hari',
          answer: 0,
          why: 'RAG mengambil fakta terbaru dari sumber eksternal saat kueri tanpa perlu melatih ulang bobot model.'
        },
        caseB: {
          phrase: 'konsisten mengikuti gaya format khusus lewat pembaruan bobot dari contoh berlabel',
          answer: 1,
          why: 'Supervised fine-tuning memakai pasangan contoh input-output berlabel untuk melatih perilaku dan format konsisten.'
        },
        source: 'https://docs.aws.amazon.com/decision-guides/latest/decision-guides/genai-guide.html'
      },
      {
        id: 'aif-bt-08',
        bab: 3,
        task: '3.4',
        title: 'BLEU vs BERTScore',
        prefix: 'Tim mengevaluasi kualitas ringkasan teks hasil LLM untuk mengukur ',
        suffix: '. Metrik evaluasi mana yang sesuai?',
        options: ['BLEU', 'BERTScore', 'Output token count'],
        caseA: {
          phrase: 'presisi kecocokan n-gram kata yang persis terhadap referensi',
          answer: 0,
          why: 'BLEU menekankan presisi kecocokan n-gram literal (dengan penalti panjang), sehingga sering merendahkan parafrase.'
        },
        caseB: {
          phrase: 'kemiripan makna kontekstual meskipun teks memakai parafrase kata berbeda',
          answer: 1,
          why: 'BERTScore membandingkan representasi embedding kontekstual sehingga adil menilai parafrase yang tepat maknanya.'
        },
        source: 'https://docs.aws.amazon.com/prescriptive-guidance/latest/gen-ai-lifecycle-operational-excellence/dev-experimenting-quality.html'
      },
      {
        id: 'aif-bt-09',
        bab: 4,
        task: '4.1',
        title: 'Grounding vs Relevance',
        prefix: 'Pada Contextual Grounding Check di Amazon Bedrock Guardrails, skor yang menguji apakah jawaban ',
        suffix: ' disebut...',
        options: ['Grounding', 'Relevance', 'Toxicity filter'],
        caseA: {
          phrase: 'benar-benar didukung bukti di dalam dokumen sumber yang diberikan',
          answer: 0,
          why: 'Grounding memeriksa apakah klaim pada jawaban punya dasar fakta dalam sumber yang dipasok.'
        },
        caseB: {
          phrase: 'nyambung dan langsung menjawab pertanyaan pengguna (tidak melenceng topik)',
          answer: 1,
          why: 'Relevance memeriksa kesesuaian jawaban terhadap pertanyaan — kutipan yang benar dari sumber tetap bisa tidak relevan.'
        },
        source: 'https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails-contextual-grounding-check.html'
      },
      {
        id: 'aif-bt-10',
        bab: 5,
        task: '5.1',
        title: 'AWS CloudTrail vs Bedrock model invocation logging',
        prefix: 'Tim kepatuhan mengaudit aplikasi Amazon Bedrock dan memerlukan catatan ',
        suffix: '. Layanan/fitur mana yang digunakan?',
        options: ['AWS CloudTrail', 'Bedrock model invocation logging', 'AWS Artifact'],
        caseA: {
          phrase: 'siapa yang memanggil API Bedrock, aksi API-nya, dan waktunya',
          answer: 0,
          why: 'AWS CloudTrail merekam jejak aktivitas panggilan API (identitas pemanggil, operasi, timestamp).'
        },
        caseB: {
          phrase: 'isi teks prompt permintaan dan jawaban model yang didukung (dengan akses dibatasi)',
          answer: 1,
          why: 'Bedrock model invocation logging secara terpisah menangkap isi input dan output model saat diaktifkan.'
        },
        source: 'https://docs.aws.amazon.com/bedrock/latest/userguide/model-invocation-logging.html'
      }
    ],
    clf: []
  };
})();
