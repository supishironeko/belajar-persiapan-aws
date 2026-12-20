/* Data materi AWS Certified AI Business Strategist (AIB-C01)
   Selaras dengan exam-topics-aib-c01.md (4 domain, task 1.1–4.4, dan kamus konsep & layanan). */
window.TRACK_AIB = {
  code: 'AIB-C01',
  name: 'AWS Certified AI Business Strategist',
  note: 'Peta 4 domain strategi bisnis AI untuk profesional non-teknis: literasi & konsep AI, strategi & nilai bisnis, tata kelola & Responsible AI, serta kesiapan & transformasi organisasi.',
  hero: {
    title: 'Empat domain, satu alur strategi bisnis AI',
    lead: 'Mulai dengan menyamakan bahasa dan memilih jenis solusi AI yang pas (Domain 1), lanjutkan menyusun strategi bisnis, KPI, dan ROI yang terukur (Domain 2), pasang pagar tata kelola, kepatuhan, dan mitigasi risiko sejak awal (Domain 3), lalu pimpin kesiapan data, budaya kerja, dan scaling ke seluruh perusahaan (Domain 4). Klik domain mana saja untuk lompat ke materinya.',
    loop: '<b>↺ Alurnya berputar:</b> hasil adopsi, feedback karyawan/pelanggan, dan evaluasi skala enterprise di Domain 4 memperkaya <b>literasi AI, pemilihan solusi, dan prioritas use case</b> kembali ke Domain 1 dan 2 secara berkelanjutan.'
  },
  domains: [
    {
      id: 'aib-d1',
      n: 1,
      name: 'AI Fundamentals and Literacy',
      idn: 'Literasi & Dasar AI',
      weight: '24%',
      one: 'Bahasa dasar AI/ML/GenAI, peran data, standar global (ISO), memilih jenis solusi (rule-based vs ML vs GenAI vs agents), shadow AI, prompt, dan RAG vs fine-tuning.',
      to: 'Setelah paham apa yang AI bisa dan tidak bisa lakukan, petakan ke strategi bisnis & ROI di Domain 2.',
      intro: 'Pondasi literasi untuk pimpinan dan tim bisnis. Tujuannya bukan menulis kode, melainkan paham istilah inti AI, menilai kualitas data, memilih jenis solusi yang tepat (termasuk kapan cukup otomasi biasa), memantau drift, serta mengendalikan shadow AI dan teknik GenAI.',
      from: 'Titik awal perjalanan AI Business Strategist. Semua keputusan investasi, tata kelola, dan transformasi di domain lain memakai bahasa yang sama dari sini.',
      next: '<b>Domain 2:</b> kemampuan AI yang kamu pahami di sini dipetakan menjadi use case bernilai tinggi, keputusan build–buy–partner, dan hitungan ROI.',
      nestTitle: 'Hierarki solusi AI dalam konteks bisnis',
      nest: [
        ['Artificial Intelligence (AI)', 'payung besar sistem yang meniru kecerdasan manusia untuk mengambil keputusan/aksi'],
        ['Machine Learning (ML)', 'belajar pola dari data historis tanpa diprogram aturan satu per satu'],
        ['Generative AI (GenAI)', 'menciptakan konten baru (teks, ringkasan, gambar, kode) dari Foundation Model'],
        ['AI Agents', 'GenAI otonom yang bisa merencanakan langkah, memakai tools/API, dan berkolaborasi antar-agent']
      ],
      flows: [
        {
          t: 'Siklus bisnis model AI (dari data historis sampai pemantauan drift)',
          s: [
            ['Data Historis', 'structured & unstructured; bersih, lengkap, representatif'],
            ['Training', 'algoritma belajar pola dari data historis → jadi model'],
            ['Inference', 'model memberi prediksi / konten baru di proses bisnis'],
            ['Monitoring', 'pantau akurasi, model drift & data drift → update berkala']
          ],
          lp: '<b>↺ Ingat aturan bisnisnya:</b> AI bukan proyek pasang-lalu-lupa. Begitu pola pasar atau perilaku pelanggan berubah (<i>data drift</i> / <i>model drift</i>), performa turun dan model perlu dievaluasi atau diperbarui.'
        }
      ],
      tasks: [
        {
          c: '1.1',
          t: 'Konsep inti AI, data, dan standar global',
          d: 'Menjelaskan istilah dasar AI dalam konteks bisnis, membedakan AI/ML/GenAI, jenis & kualitas data, cara kerja training historis, serta kerangka standar internasional.',
          p: [
            '<b>Istilah Inti AI di Rapat Bisnis (1.1.1)</b>: <b>Algorithm</b> = resep/metode belajarnya; <b>Model</b> = hasil yang sudah terlatih dan siap dipakai; <b>Training</b> = fase belajar dari data; <b>Inference</b> = fase model dipakai bekerja untuk menghasilkan <b>predictions</b> atau output di dunia nyata.',
            '<b>AI vs ML vs GenAI (1.1.2)</b>: <b>AI</b> adalah payung besarnya. <b>Traditional ML</b> fokus memprediksi angka (<i>regression</i>, mis. proyeksi penjualan), mengelompokkan kategori (<i>classification</i>, mis. deteksi churn/fraud), atau membuat segmen (<i>clustering</i>). <b>GenAI</b> menghasilkan konten baru seperti draf email, ringkasan kontrak, kode, atau aset marketing.',
            '<b>Structured vs Unstructured Data (1.1.3)</b>: <b>Structured data</b> tersusun rapi dalam baris &amp; kolom (CRM, transaksi ERP, spreadsheet) — sangat cocok untuk ML analitik &amp; forecasting. <b>Unstructured data</b> tidak punya skema tabel baku (email, PDF kontrak, rekaman call center, gambar) — biasanya mayoritas data perusahaan dan jadi bahan bakar utama GenAI.',
            '<b>Kenapa Kualitas Data Menentukan Hasil (1.1.4)</b>: prinsip <i>garbage in, garbage out</i> berlaku mutlak. Data yang duplikat, usang, tidak lengkap, atau bias langsung membuat keputusan AI meleset — sebaik apa pun model yang dibeli.',
            '<b>Training dari Data Historis (1.1.5)</b>: model belajar pola dari kejadian masa lalu. Artinya, jika data historis hanya mencerminkan kondisi lama atau menyimpan bias masa lalu (mis. rekrutmen atau persetujuan kredit historis), model akan ikut mengulang pola tersebut di masa depan.',
            '<b>Standar Global &amp; Kosakata Bersama (1.1.6)</b>: agar tim bisnis, legal, vendor, dan regulator berbicara dengan bahasa yang sama, kenali standar internasional utama: <b>ISO/IEC 23053</b> (kerangka kerja sistem AI yang menggunakan machine learning), <b>ISO/IEC 42001</b> (standar <i>AI Management System / AIMS</i> yang dapat disertifikasi untuk tata kelola AI perusahaan), serta <b>ISO/IEC 22989</b> (konsep dan terminologi AI sebagai referensi pendamping).'
          ],
          k: [
            ['algorithm vs model', 'resep belajar vs hasil yang sudah dilatih'],
            ['training vs inference', 'fase belajar vs fase memprediksi/dipakai'],
            ['structured vs unstructured data', 'tabel ERP/CRM vs dokumen, email, audio'],
            ['historical data bias', 'pola masa lalu terulang saat training'],
            ['ISO/IEC 23053', 'framework sistem AI berbasis ML'],
            ['ISO/IEC 42001', 'standar AI Management System (AIMS) — certifiable'],
            ['ISO/IEC 22989', 'kosakata & terminologi AI (terkait)']
          ],
          s: ['Amazon Bedrock', 'Amazon SageMaker AI', 'ISO/IEC 23053', 'ISO/IEC 42001', 'ISO/IEC 22989']
        },
        {
          c: '1.2',
          t: 'Memilih jenis solusi AI, memantau drift, dan mengelola shadow AI',
          d: 'Membedakan kapan cukup rule-based automation vs AI, memahami kemampuan AI agents, alasan monitoring berkelanjutan, dan klasifikasi alat AI untuk menekan shadow AI.',
          p: [
            '<b>Rule-Based Automation vs AI (1.2.1)</b>: kalau aturannya pasti, stabil, dan output harus 100% deterministik (mis. hitung pajak sesuai tarif resmi, kirim notifikasi saat invoice jatuh tempo), pakai <b>rule-based automation</b> (lebih murah, transparan, bebas halusinasi). Pakai AI saat aturannya terlalu rumit ditulis manual, polanya berubah-ubah, atau datanya tidak terstruktur.',
            '<b>AI Agents vs Solusi AI Lain (1.2.2)</b>: berbeda dari chatbot biasa yang hanya menjawab satu prompt, <b>AI agents</b> punya <b>autonomy</b> (memecah tujuan jadi multi-langkah), <b>tool use</b> (memanggil API, cek stok, kirim tiket, update CRM), <b>agent-to-agent communication</b> (saling delegasi antar-agent spesialis), dan <b>orchestration strategies</b> (koordinasi alur kerja kompleks — tetap dengan batasan/guardrails yang jelas).',
            '<b>Monitoring Berkelanjutan: Model Drift vs Data Drift (1.2.3)</b>: performa AI bisa turun setelah diluncurkan. <b>Data drift</b> = distribusi input dunia nyata berubah dari data latih (mis. perilaku belanja berubah pasca-tren baru). <b>Model drift</b> (<i>concept drift</i>) = hubungan antara input dan hasil yang benar berubah sehingga prediksi makin meleset. Keduanya menuntut monitoring rutin, evaluasi ulang, dan update berkala.',
            '<b>Klasifikasi Alat AI untuk Cegah Shadow AI (1.2.4)</b>: <b>Shadow AI</b> terjadi saat karyawan memakai tool AI publik/tidak resmi tanpa izin IT atau legal (risiko kebocoran data rahasia &amp; pelanggaran kepatuhan). Cara paling efektif bukan sekadar melarang total, melainkan membuat <b>klasifikasi transparan alat AI</b> — misalnya <b>Approved</b> (aman dipakai), <b>Under Evaluation</b> (sedang ditinjau keamanan/legal), dan <b>Blocked</b> (dilarang) — sambil menyediakan alternatif internal yang aman.',
            '<b>Tabel Keputusan Jenis Solusi (Rule-Based vs Traditional ML vs GenAI vs AI Agents):</b><div class="scroll"><table class="stack"><thead><tr><th>Jenis Solusi</th><th>Cara Kerja</th><th>Kelebihan Bisnis</th><th>Kapan Dipilih</th></tr></thead><tbody><tr><td data-l="Jenis Solusi">Rule-Based Automation</td><td data-l="Cara Kerja">Aturan <i>if-then</i> yang ditulis manusia secara eksplisit</td><td data-l="Kelebihan Bisnis">100% deterministik, murah, sangat mudah diaudit</td><td data-l="Kapan Dipilih">Proses baku, aturan jarang berubah, wajib hasil pasti (billing, pajak, routing tiket sederhana)</td></tr><tr><td data-l="Jenis Solusi">Traditional ML</td><td data-l="Cara Kerja">Belajar pola statistik dari data terstruktur historis</td><td data-l="Kelebihan Bisnis">Akurat untuk angka/kategori, biaya inference efisien, lebih mudah dijelaskan</td><td data-l="Kapan Dipilih">Forecasting permintaan, deteksi fraud, prediksi churn, skoring risiko kredit</td></tr><tr><td data-l="Jenis Solusi">Generative AI (GenAI)</td><td data-l="Cara Kerja">Foundation Model menghasilkan teks, ringkasan, gambar, atau kode baru</td><td data-l="Kelebihan Bisnis">Serbaguna untuk data tidak terstruktur, mempercepat kerja pengetahuan</td><td data-l="Kapan Dipilih">Ringkas dokumen, draf konten, tanya-jawab basis pengetahuan, bantuan coding</td></tr><tr><td data-l="Jenis Solusi">AI Agents</td><td data-l="Cara Kerja">GenAI + otonomi perencanaan, pemanggilan tools/API &amp; orkestrasi multi-langkah</td><td data-l="Kelebihan Bisnis">Menjalankan alur kerja end-to-end lintas sistem, bukan sekadar memberi saran</td><td data-l="Kapan Dipilih">Proses multi-sistem (cek inventaris → buat PO → update ERP → kirim konfirmasi) dengan pengawasan</td></tr></tbody></table></div>'
          ],
          k: [
            ['fixed deterministic rules', '→ Rule-based automation (bukan AI)'],
            ['autonomy / tool use / multi-step actions', '→ AI Agents'],
            ['agent-to-agent / orchestration', 'kolaborasi & koordinasi antar AI agent'],
            ['data drift vs model drift', 'input berubah vs hubungan pola/akurasi menurun'],
            ['shadow AI', 'karyawan pakai tool AI tanpa persetujuan'],
            ['approved / under evaluation / blocked', 'klasifikasi transparan alat AI']
          ],
          s: ['Amazon Bedrock', 'Amazon SageMaker AI', 'Amazon Quick']
        },
        {
          c: '1.3',
          t: 'Menerapkan konsep & teknik GenAI untuk kebutuhan bisnis',
          d: 'Prinsip dasar prompt engineering, dampak batas token & context window, serta memilih prompt engineering vs RAG vs fine-tuning.',
          p: [
            '<b>Prinsip Prompt Engineering (1.3.1)</b>: cara paling cepat dan murah mengarahkan output GenAI tanpa mengubah model. Berikan <b>peran/tujuan jelas</b>, <b>konteks bisnis</b>, <b>format output yang diinginkan</b> (mis. ringkasan eksekutif 3 poin), dan <b>contoh (few-shot)</b> bila butuh gaya konsisten. Selalu iterasi prompt sebelum langsung berinvestasi di kustomisasi mahal.',
            '<b>Token Limits &amp; Context Window (1.3.2)</b>: LLM membaca dan menghitung biaya per <b>token</b> (potongan kata). <b>Context window</b> adalah batas total token (input + dokumen lampiran + riwayat chat + output) yang bisa "diingat" model dalam satu permintaan. Kalau dokumen terlalu panjang melebihi context window atau terlalu padat, informasi penting bisa terpotong, biaya naik, dan kualitas jawaban turun — solusinya ringkas dulu, potong dokumen (<i>chunking</i>), atau pakai RAG.',
            '<b>Adaptasi Model: Prompt vs RAG vs Fine-Tuning (1.3.3)</b>: di level strategi, selalu naik bertahap dari yang paling murah dan cepat. <b>Prompt engineering</b> cukup untuk ubah format/instruksi. <b>RAG (Retrieval Augmented Generation)</b> menyambungkan model ke dokumen internal yang sering berubah agar jawaban selalu mutakhir dan berbasis fakta tanpa melatih ulang model. <b>Fine-tuning</b> melatih ulang sebagian bobot model dengan data berlabel khusus saat butuh gaya bahasa, terminologi domain, atau tugas spesifik yang konsisten — namun biaya, waktu, dan perawatannya jauh lebih tinggi.',
            '<b>Tabel Keputusan Adaptasi GenAI (Prompt Engineering vs RAG vs Fine-Tuning):</b><div class="scroll"><table class="stack"><thead><tr><th>Pendekatan</th><th>Biaya &amp; Usaha</th><th>Kesesuaian Data</th><th>Kapan Dipilih</th></tr></thead><tbody><tr><td data-l="Pendekatan">Prompt Engineering</td><td data-l="Biaya &amp; Usaha">Paling rendah &amp; cepat (hitungan jam/hari, tanpa training)</td><td data-l="Kesesuaian Data">Pengetahuan umum FM + konteks ringkas di prompt</td><td data-l="Kapan Dipilih">Langkah pertama selalu di sini: atur nada, format output, ringkasan, atau tugas umum</td></tr><tr><td data-l="Pendekatan">RAG (Retrieval Augmented Generation)</td><td data-l="Biaya &amp; Usaha">Menengah (perlu pipeline dokumen &amp; pencarian, tanpa latih ulang model)</td><td data-l="Kesesuaian Data">Dokumen internal perusahaan yang dinamis &amp; sering diperbarui</td><td data-l="Kapan Dipilih">Butuh jawaban akurat berdasar SOP/kebijakan/katalog terbaru, plus sitasi untuk tekan halusinasi</td></tr><tr><td data-l="Pendekatan">Fine-Tuning</td><td data-l="Biaya &amp; Usaha">Tinggi &amp; lebih lama (butuh dataset berlabel, training, evaluasi &amp; pemeliharaan)</td><td data-l="Kesesuaian Data">Pola bahasa, gaya merek, klasifikasi, atau jargon domain yang stabil</td><td data-l="Kapan Dipilih">Prompt &amp; RAG belum cukup untuk gaya/struktur khusus atau akurasi tugas sempit yang sangat konsisten</td></tr></tbody></table></div>'
          ],
          k: [
            ['clear instructions, context, examples', '→ Prompt engineering (langkah pertama termurah)'],
            ['token limits / context window', 'batas panjang teks & pemicu biaya per token'],
            ['frequently changing company docs / grounding', '→ RAG (tanpa latih ulang model)'],
            ['specialized tone / consistent domain behavior', '→ Fine-tuning (usaha & biaya lebih tinggi)']
          ],
          s: ['Amazon Bedrock', 'Amazon SageMaker AI']
        }
      ]
    }
  ],
  services: [],
  questions: []
};
