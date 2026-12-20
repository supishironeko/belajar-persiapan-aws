/* Complete AIB-C01 Exam Mind Map Data */
window.AIB_MINDMAP = {
  root: {
    code: 'AIB-C01',
    label: 'AWS Certified AI Business Strategist'
  },
  flow: [
    { id: 'aib-d1', code: 'D1', label: 'Literasi AI (24%)' },
    { id: 'aib-d2', code: 'D2', label: 'Strategi & Nilai Bisnis (28%)' },
    { id: 'aib-d3', code: 'D3', label: 'Tata Kelola & Responsible AI (24%)' },
    { id: 'aib-d4', code: 'D4', label: 'Kesiapan & Transformasi (24%)' }
  ],
  loopNote: '↺ Hasil adopsi, feedback karyawan/pelanggan, dan evaluasi skala enterprise di D4 kembali memperkaya literasi AI, pemilihan solusi, dan prioritas use case di D1–D2',
  domains: [
    {
      id: 'aib-d1',
      code: 'D1',
      label: 'Literasi & Dasar AI (24%)',
      en: 'AI Fundamentals and Literacy',
      tasks: [
        {
          code: '1.1',
          label: 'Konsep Inti AI, Data & Standar',
          leaves: [
            'Istilah inti: Algorithm (resep) vs Model (hasil terlatih) · Training (belajar dari data) vs Inference (dipakai di operasi & memicu biaya jalan)',
            'AI (payung besar) ⊃ Traditional ML (prediksi angka/kategori/segmen) ⊃ GenAI (buat konten baru: teks, ringkasan, gambar, kode)',
            'Structured data (tabel ERP/CRM → ML) vs Unstructured data (PDF, kontrak, email, audio → bahan bakar utama GenAI)',
            'Kualitas data menentukan hasil (garbage in, garbage out) · training dari data historis bisa mengulang bias masa lalu',
            'Standar global: ISO/IEC 23053 (framework sistem AI berbasis ML) · ISO/IEC 42001 (AIMS certifiable) · ISO/IEC 22989 (terminologi AI)'
          ]
        },
        {
          code: '1.2',
          label: 'Jenis Solusi, Drift & Shadow AI',
          leaves: [
            'Rule-based automation: aturan if-then pasti, 100% deterministik, murah & mudah diaudit (pajak, validasi baku) — bukan AI',
            'AI Agents: otonomi perencanaan multi-langkah, tool/API use, agent-to-agent communication, orkestrasi (wajib guardrails & batas wewenang)',
            'Data drift (profil input dunia nyata bergeser) vs Model drift (hubungan pola/akurasi menurun) → wajib monitoring & update berkala',
            'Shadow AI = karyawan memakai alat AI tanpa persetujuan → mitigasi dengan klasifikasi transparan (Approved / Under Evaluation / Blocked) + alat internal aman'
          ]
        },
        {
          code: '1.3',
          label: 'Konsep & Teknik GenAI',
          leaves: [
            'Prompt engineering: peran/audiens jelas, konteks bisnis, format output & contoh (few-shot) — selalu langkah pertama paling murah & cepat',
            'Tokens & Context window: batas panjang input+output dalam satu permintaan · prompt gemuk menaikkan biaya token & menurunkan fokus',
            'RAG (Retrieval Augmented Generation): sambungkan model ke dokumen internal yang sering berubah untuk fakta mutakhir & sitasi tanpa latih ulang',
            'Fine-tuning: latih lanjut data berlabel untuk gaya/tugas domain konsisten bila prompt & RAG belum cukup (biaya & perawatan tertinggi)'
          ]
        }
      ]
    },
    {
      id: 'aib-d2',
      code: 'D2',
      label: 'Strategi & Nilai Bisnis AI (28%)',
      en: 'AI Strategy and Business Value Creation',
      tasks: [
        {
          code: '2.1',
          label: 'Strategi AI Selaras Tujuan Bisnis',
          leaves: [
            'Mulai dari masalah bisnis (bukan teknologi dulu): Customer Ops, Sales & Marketing, R&D, Software Development (Amazon Q Developer)',
            'Build (diferensiasi inti & IP) vs Buy (cepat tayang, AWS Marketplace / Amazon Quick) vs Partner (kustomisasi + knowledge transfer)',
            'Prioritas portofolio (value, feasibility, sustainability, strategic alignment): Scale yang terbukti untung · Pause yang tertahan · Terminate yang gagal',
            'Kapan AI BUKAN solusi: aturan eksak 100% deterministik, data buruk, atau TCO > manfaat · right-size model untuk hemat biaya & sustainability',
            'Transisi proses / migrasi platform AI: cek business continuity (fallback), biaya paralel, kesiapan data & dampak performa'
          ]
        },
        {
          code: '2.2',
          label: 'Ukur Nilai, ROI & Kontrol Biaya',
          leaves: [
            'KPI Tangible (cost savings, revenue growth) + KPI Intangible (CSAT, produktivitas & kepuasan karyawan) · wajib ukur baseline SEBELUM launch',
            'ROI = (Benefit − Cost) / Cost · hitung TCO penuh (data prep, integrasi, change management, monitoring & ongoing inference)',
            'Leading indicators (adopsi, pengguna aktif, partisipasi pilot) vs Lagging indicators (ROI, revenue, penghematan biaya)',
            'Harga AI AWS: Bedrock (on-demand per token, batch inference diskon offline, Provisioned Throughput terdedikasi) · SageMaker AI (compute) · Amazon Quick (per-user)',
            'Kontrol biaya: AWS Pricing Calculator (estimasi awal) → AWS Cost Explorer (analisis tren aktual) → AWS Budgets (peringatan batas)'
          ]
        },
        {
          code: '2.3',
          label: 'Keunggulan Kompetitif dengan AI',
          leaves: [
            'Analisis lanskap kompetitif: temukan friksi pelanggan & celah kecepatan layanan dibanding pesaing',
            'Dua jalur keunggulan: Operational improvements (efisiensi biaya/kecepatan) & Business model transformation (produk/pendapatan baru)',
            'Sustainable moat: bukan sekadar model komoditas, tapi data proprietari bersih + integrasi proses + kepercayaan Responsible AI + kelincahan organisasi',
            'Sesuaikan level & tempo investasi AI dengan kematangan industri, beban regulasi & dinamika persaingan'
          ]
        }
      ]
    },
    {
      id: 'aib-d3',
      code: 'D3',
      label: 'Tata Kelola & Responsible AI (24%)',
      en: 'AI Governance and Responsible AI Leadership',
      tasks: [
        {
          code: '3.1',
          label: 'Prinsip Responsible AI',
          leaves: [
            '6 dimensi inti: Fairness · Explainability · Privacy · Safety · Transparency (termasuk AWS AI Service Cards) · Robustness',
            'Navigasi tradeoff (akurasi vs explainability, kecepatan vs privasi/safety): pada risiko tinggi, utamakan kepercayaan, keselamatan & kepatuhan',
            'Governance by design: tanamkan kontrol Responsible AI sejak tahap perencanaan proyek, bukan ditempel setelah launch',
            'Human-in-the-loop (HITL) & escalation criteria jelas untuk keputusan berisiko tinggi (medis, hukum, kredit, HR) + Amazon Bedrock Guardrails'
          ]
        },
        {
          code: '3.2',
          label: 'Struktur Tata Kelola & Kepatuhan',
          leaves: [
            'Komite tata kelola lintas fungsi (bisnis, teknis, legal, compliance, keamanan, risiko) dengan pemilik risiko & akuntabilitas jelas',
            'AWS Shared Responsibility Model for AI: AWS = infra & managed services · Pelanggan = data, prompt, kontrol akses, pilihan/pakai model, review output & responsible use',
            'Keamanan data AI: least-privilege access control (permission-aware RAG), enkripsi, redaksi PII & audit logging',
            'Kerangka risiko: NIST AI RMF (Govern, Map, Measure, Manage) · ISO/IEC 42001 (certifiable AIMS) · contoh tier risiko EU AI Act (unacceptable, high, limited, minimal)'
          ]
        },
        {
          code: '3.3',
          label: 'Risiko AI Perusahaan & Mitigasi',
          leaves: [
            'Monitoring produksi berkelanjutan: sistem AI bisa 100% online namun diam-diam meleset (akurasi, drift, bias, data rusak)',
            'Bias muncul di seluruh siklus hidup (framing, data, labeling, training) & bergeser pasca-rilis (bias drift) → uji fairness rutin',
            'Konten berbahaya & IP: Bedrock Guardrails (safety/denied topics/PII), kebijakan rahasia dagang, klausul IP vendor & tinjauan legal',
            'Keandalan: mitigasi halusinasi dengan RAG/grounding + Bedrock Guardrails + human review · pantau data quality degradation & model drift'
          ]
        }
      ]
    },
    {
      id: 'aib-d4',
      code: 'D4',
      label: 'Kesiapan & Transformasi AI (24%)',
      en: 'Business Readiness, Leadership, and AI Transformation',
      tasks: [
        {
          code: '4.1',
          label: 'Kesiapan Bisnis & Kematangan AI',
          leaves: [
            '5 dimensi kesiapan: leadership alignment, data quality, cultural preparedness, technical infrastructure & governance frameworks',
            'Model kematangan AI (Exploratory → Experimenting/Pilot → Operationalizing → Enterprise-Scale) + panduan AWS CAF for AI',
            'Diagnosis capability gaps pada 4 pilar: People, Process, Technology & Governance (teknologi modern saja tidak cukup)',
            'Susun progression pathway bertahap — mulai dari unit berkesiapan tinggi sebagai proyek percontohan sambil menyiapkan unit lain'
          ]
        },
        {
          code: '4.2',
          label: 'Fondasi Data & Infrastruktur AI',
          leaves: [
            'Kesiapan data = Data quality + governed accessibility (tanpa antrean birokrasi berpekan-pekan) + memecah Data silos',
            'Data strategy selaras tujuan bisnis + Data ownership/stewardship tegas + Data sharing frameworks yang aman & patuh privasi',
            'Fondasi teknologi level bisnis: skalabilitas elastis, keamanan/kepatuhan, integrasi ERP/CRM & layanan AI terkelola (Bedrock, SageMaker AI, Quick)'
          ]
        },
        {
          code: '4.3',
          label: 'Kepemimpinan Perubahan & SDM',
          leaves: [
            'Executive sponsorship & leadership alignment + AI Champions di tiap unit bisnis sebagai penggerak adopsi harian',
            'Tim lintas fungsi (bisnis, teknis, legal, compliance) sejak hari pertama dengan akuntabilitas jelas',
            'Komunikasi transparan ke karyawan (timeline, ekspektasi hasil, dampak peran kerja & reskilling) untuk meredam rumor',
            'Atasi hambatan budaya (risk aversion, resistance to change, fear of failure) dengan sandbox pilot aman & menghargai pembelajaran',
            'Percepat AI literacy (POC programs, hackathons, role-based & Responsible AI training) · transisi peran ke human oversight + critical thinking, empathy & creativity'
          ]
        },
        {
          code: '4.4',
          label: 'Scaling dari Pilot ke Enterprise',
          leaves: [
            'Fase iteratif exam guide: Envision → Experiment → Launch → Scale (memetakan ke AWS CAF for AI: Envision → Align → Launch → Scale)',
            'Mulai dari short-term wins (quick wins terukur dengan baseline) untuk membangun momentum & pola reusable',
            'AI Center of Excellence (COE) model hub-and-spoke: standar tata kelola, best practices & komponen reusable lintas unit',
            'Transisi pilot ke production-grade: lengkapi governance (risiko, akses, guardrails) & operasi (SLA, monitoring, kontrol biaya, support)',
            'Continuous feedback loop + KPI jangka panjang + evaluasi business continuity & performa beban puncak saat scaling'
          ]
        }
      ]
    }
  ]
};
