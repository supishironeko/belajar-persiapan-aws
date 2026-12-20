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
    },
    {
      id: 'aib-d2',
      n: 2,
      name: 'AI Strategy and Business Value Creation',
      idn: 'Strategi & Nilai Bisnis AI',
      weight: '28%',
      one: 'Pilih use case berdampak tinggi, keputusan build–buy–partner, prioritas portofolio, KPI & baseline, hitungan ROI, kontrol biaya/TCO, dan keunggulan kompetitif.',
      to: 'Setelah kasus bisnis dan ROI jelas, pastikan inisiatifnya aman, patuh, dan bertanggung jawab di Domain 3.',
      intro: 'Domain terbesar di AIB-C01 (28%). Fokusnya menjadikan AI penggerak nilai bisnis nyata, bukan sekadar ikut tren: memilih masalah yang tepat (dan tahu kapan AI bukan jawabannya), memutuskan build–buy–partner, mengukur dampak dengan baseline & ROI, mengendalikan biaya cloud AI, serta membangun keunggulan bersaing.',
      from: '<b>Domain 1:</b> pemahaman jenis solusi AI (rule-based, ML, GenAI, agents, RAG) menjadi dasar untuk memilih pendekatan bisnis yang paling pas.',
      next: '<b>Domain 3:</b> setiap use case bernilai tinggi tetap wajib melewati saringan Responsible AI, kepatuhan regulasi, dan manajemen risiko sebelum diluncurkan.',
      flows: [
        {
          t: 'Alur penciptaan nilai bisnis AI (dari strategi sampai pembuktian ROI)',
          s: [
            ['Pilih Use Case', 'petakan ke tujuan bisnis · cek apakah AI memang dibutuhkan'],
            ['Build / Buy / Partner', 'bandingkan biaya, waktu, talenta & kepatuhan'],
            ['Baseline & KPI', 'ukur kondisi awal sebelum launch · tentukan leading & lagging'],
            ['Ukur ROI & Biaya', 'pantau TCO, Pricing Calculator, Cost Explorer & Budgets'],
            ['Putuskan', 'scale yang menang · pause / terminate yang tidak memberi nilai']
          ],
          lp: '<b>Aturan emas strategi:</b> ukur <b>baseline</b> sebelum launch, hitung <b>TCO</b> menyeluruh (bukan cuma harga API/token), dan pakai <code>ROI = (Benefit − Cost) / Cost</code>.'
        }
      ],
      tasks: [
        {
          c: '2.1',
          t: 'Menyusun strategi AI yang selaras dengan tujuan bisnis',
          d: 'Use case lintas fungsi, keputusan build–buy–partner, prioritas portofolio (scale/pause/terminate), kapan AI bukan solusi tepat, dan kesiapan transisi proses.',
          p: [
            '<b>Use Case Berdampak Tinggi Lintas Fungsi (2.1.1)</b>: mulai dari masalah bisnis, bukan dari teknologinya. Contoh nyata: <b>Customer Operations</b> (ringkas tiket, asisten agen, self-service), <b>Sales &amp; Marketing</b> (personalisasi kampanye, analisis prospek), <b>R&amp;D</b> (sintesis literatur, akselerasi riset produk), dan <b>Software Development</b> (bantuan coding &amp; review lewat <b>Amazon Q Developer</b>). Selalu petakan kemampuan AI ke hasil bisnis konkret.',
            '<b>Evaluasi Build vs Buy vs Partner (2.1.2)</b>: pertimbangkan <b>anggaran (budget)</b>, <b>timeline / speed to market</b>, <b>kapabilitas tim internal</b>, <b>proposal vendor</b> (lock-in, SLA, kepemilikan data), dan <b>kepatuhan regulasi</b>. Untuk opsi <i>Buy</i>, perusahaan bisa mencari solusi AI pihak ketiga siap pakai melalui <b>AWS Marketplace</b> (tagihan terpadu dengan AWS &amp; pengadaan lebih cepat).',
            '<b>Prioritas Portofolio AI: Scale, Pause, atau Terminate (2.1.3)</b>: evaluasi inisiatif memakai 4 saringan — <b>business value</b>, <b>feasibility</b> (kesiapan data &amp; teknis), <b>sustainability</b> (biaya operasional &amp; dampak jangka panjang), serta <b>strategic alignment</b>. Jangan terjebak <i>sunk cost</i>: berani <b>scale</b> proyek yang terbukti untung, <b>pause</b> bila data/regulasi belum siap, dan <b>terminate</b> pilot yang tidak mencapai target.',
            '<b>Kapan AI BUKAN Solusi yang Tepat (2.1.4)</b>: hindari AI kalau proses bisa selesai lebih murah dengan aturan sederhana/spreadsheet, wajib 100% deterministik tanpa toleransi error, data historisnya buruk/tidak ada, biaya TCO melebihi manfaat, atau risiko kepatuhan/etika terlalu tinggi dibanding nilainya.',
            '<b>Transisi Proses Bisnis &amp; Antar-Platform AI (2.1.5)</b>: saat memindahkan alur kerja manual ke AI atau berpindah antar-platform/model, evaluasi <b>business continuity</b> (rencana fallback saat gangguan), <b>implikasi biaya</b> (migrasi, pelatihan ulang, masa jalan paralel), <b>kesiapan data</b>, dan <b>dampak performa/latensi</b> terhadap pengguna.',
            '<b>Tabel Keputusan Build vs Buy vs Partner:</b><div class="scroll"><table class="stack"><thead><tr><th>Opsi</th><th>Keunggulan Utama</th><th>Risiko / Tantangan</th><th>Kapan Dipilih</th></tr></thead><tbody><tr><td data-l="Opsi">Build (Bangun Sendiri)</td><td data-l="Keunggulan Utama">Diferensiasi kompetitif penuh, kontrol IP &amp; arsitektur (mis. pakai Amazon Bedrock / SageMaker AI)</td><td data-l="Risiko / Tantangan">Biaya awal &amp; perawatan tinggi, butuh tim spesialis, waktu rilis lebih lama</td><td data-l="Kapan Dipilih">Use case inti bisnis yang jadi pembeda utama di pasar &amp; tim internal memadai</td></tr><tr><td data-l="Opsi">Buy (Beli Siap Pakai)</td><td data-l="Keunggulan Utama">Cepat tayang (<i>time-to-value</i> singkat), biaya lebih terprediksi (mis. Amazon Quick, SaaS di AWS Marketplace)</td><td data-l="Risiko / Tantangan">Kustomisasi terbatas, risiko vendor lock-in, perlu cek klausul data &amp; kepatuhan</td><td data-l="Kapan Dipilih">Fungsi umum/komoditas (asisten kerja, analitik BI, HR/support standar) &amp; ingin cepat jalan</td></tr><tr><td data-l="Opsi">Partner (Kolaborasi Mitra)</td><td data-l="Keunggulan Utama">Akses keahlian khusus &amp; akselerator industri tanpa rekrut penuh dari nol</td><td data-l="Risiko / Tantangan">Ketergantungan mitra jika tidak ada transfer pengetahuan &amp; tata kelola kontrak</td><td data-l="Kapan Dipilih">Butuh kustomisasi sedang–tinggi dengan target waktu ketat sementara kapabilitas internal sedang dibangun</td></tr></tbody></table></div>'
          ],
          k: [
            ['map AI capabilities to business outcomes', 'mulai dari tujuan bisnis, bukan teknologi'],
            ['third-party AI solutions / consolidated billing', '→ AWS Marketplace (Buy)'],
            ['core differentiator + strong internal team', '→ Build'],
            ['scale, pause, or terminate', 'keputusan portofolio berdasar value, feasibility & alignment'],
            ['100% deterministic / simple rules', 'AI bukan solusi tepat'],
            ['transition / platform migration', 'cek business continuity, cost, data readiness, performance']
          ],
          s: ['AWS Marketplace', 'Amazon Bedrock', 'Amazon SageMaker AI', 'Amazon Quick', 'Amazon Q Developer']
        },
        {
          c: '2.2',
          t: 'Mengukur dan membuktikan nilai bisnis AI',
          d: 'Menentukan KPI tangible & intangible, baseline sebelum launch, rumus ROI, leading vs lagging indicators, serta perencanaan & kontrol biaya AI.',
          p: [
            '<b>KPI Tangible vs Intangible (2.2.1)</b>: nilai AI tidak selalu langsung terlihat di laporan laba rugi. <b>Tangible benefits</b> terukur langsung dalam angka finansial (penghematan biaya, pertumbuhan pendapatan, penurunan waktu proses terhitung). <b>Intangible benefits</b> sama pentingnya namun tidak langsung berupa rupiah/dolar (kepuasan pelanggan/CSAT, kepuasan &amp; produktivitas karyawan, kualitas keputusan, reputasi merek).',
            '<b>Wajib Ukur Baseline Sebelum Launch (2.2.2)</b>: sebelum pilot atau sistem AI berjalan, catat dulu metrik kondisi awal (<b>baseline</b>) — misalnya rata-rata waktu penanganan tiket, biaya per transaksi, atau tingkat konversi saat ini. Tanpa baseline, kamu tidak bisa membuktikan secara objektif seberapa besar dampak nyata AI.',
            '<b>Menghitung ROI &amp; TCO AI (2.2.3)</b>: rumus dasar <b>ROI = (Benefit − Cost) / Cost</b> (dinyatakan dalam persen). Gabungkan berbagai sumber benefit: penghematan waktu, penurunan biaya operasional, tambahan revenue, dan kenaikan produktivitas. Pada sisi biaya, hitung <b>Total Cost of Ownership (TCO)</b> secara utuh — mencakup persiapan data, integrasi sistem, <i>change management</i> &amp; pelatihan, monitoring/tata kelola, serta biaya <b>inference berkelanjutan</b> (bukan hanya biaya pembuatan awal).',
            '<b>Leading vs Lagging Indicators (2.2.4)</b>: jangan tunggu setahun untuk tahu proyek gagal. Pantau <b>leading indicators</b> sejak dini (tingkat adopsi, pengguna aktif mingguan, keterlibatan pilot, tingkat penerimaan saran AI) sebagai sinyal awal menuju <b>lagging indicators</b> (ROI, penghematan biaya tahunan, pertumbuhan revenue).',
            '<b>Kontrol Biaya &amp; Model Harga Layanan AI AWS (2.2.5)</b>: pahami cara tagihan layanan agar anggaran tidak jebol: <b>Amazon Bedrock</b> (<i>on-demand</i> bayar per input/output token; <i>batch inference</i> lebih hemat dibanding on-demand untuk tugas massal tidak mendesak; <i>Provisioned Throughput</i> untuk kapasitas terdedikasi beban tinggi &amp; stabil), <b>Amazon SageMaker AI</b> (bayar sesuai compute/instance yang dipakai), dan <b>Amazon Quick</b> (harga per pengguna / <i>per-user pricing</i>). Kelola anggaran dengan <b>AWS Pricing Calculator</b> (estimasi sebelum jalan), <b>AWS Cost Explorer</b> (analisis tren &amp; pemakaian aktual), dan <b>AWS Budgets</b> (peringatan saat mendekati batas anggaran).',
            '<b>Tabel Keputusan Metrik AI (Tangible vs Intangible &amp; Leading vs Lagging):</b><div class="scroll"><table class="stack"><thead><tr><th>Kategori Metrik</th><th>Definisi Singkat</th><th>Contoh Nyata</th><th>Fungsi untuk Pemimpin Bisnis</th></tr></thead><tbody><tr><td data-l="Kategori Metrik">Tangible KPIs</td><td data-l="Definisi Singkat">Manfaat langsung berbentuk angka finansial/kuantitatif keras</td><td data-l="Contoh Nyata">Cost savings, pertumbuhan revenue, pengurangan jam lembur</td><td data-l="Fungsi untuk Pemimpin Bisnis">Membenarkan anggaran ke CFO &amp; menghitung ROI resmi</td></tr><tr><td data-l="Kategori Metrik">Intangible KPIs</td><td data-l="Definisi Singkat">Manfaat bernilai tinggi yang tidak langsung jadi angka uang</td><td data-l="Contoh Nyata">CSAT/NPS pelanggan, retensi karyawan, kecepatan keputusan</td><td data-l="Fungsi untuk Pemimpin Bisnis">Menangkap nilai jangka panjang &amp; kualitas pengalaman</td></tr><tr><td data-l="Kategori Metrik">Leading Indicators</td><td data-l="Definisi Singkat">Sinyal awal yang memprediksi keberhasilan sebelum hasil finansial muncul</td><td data-l="Contoh Nyata">Tingkat adopsi, jumlah pengguna aktif, partisipasi pilot, acceptance rate</td><td data-l="Fungsi untuk Pemimpin Bisnis">Deteksi dini hambatan adopsi agar bisa segera dikoreksi</td></tr><tr><td data-l="Kategori Metrik">Lagging Indicators</td><td data-l="Definisi Singkat">Hasil akhir yang baru terlihat setelah sistem berjalan cukup lama</td><td data-l="Contoh Nyata">ROI kuartalan, total penghematan tahunan, kenaikan pangsa pasar</td><td data-l="Fungsi untuk Pemimpin Bisnis">Membuktikan dampak bisnis final &amp; keputusan ekspansi</td></tr></tbody></table></div>'
          ],
          k: [
            ['baseline metrics before launch', 'ukur kondisi awal sebelum implementasi AI'],
            ['ROI = (benefit - cost) / cost', 'rumus rasio pengembalian investasi AI'],
            ['TCO (Total Cost of Ownership)', 'data prep, integrasi, change management, monitoring, ongoing inference'],
            ['leading indicators', 'adopsi, penggunaan aktif, keterlibatan pilot'],
            ['lagging indicators', 'ROI, revenue growth, cost savings'],
            ['estimate AI costs upfront', '→ AWS Pricing Calculator'],
            ['track actual spending & set alerts', '→ AWS Cost Explorer & AWS Budgets'],
            ['Bedrock pricing modes', 'on-demand (token), batch inference (diskon), Provisioned Throughput']
          ],
          s: ['AWS Pricing Calculator', 'AWS Cost Explorer', 'AWS Budgets', 'Amazon Bedrock', 'Amazon SageMaker AI', 'Amazon Quick']
        },
        {
          c: '2.3',
          t: 'Memposisikan AI untuk keunggulan kompetitif',
          d: 'Analisis lanskap pesaing, transformasi model bisnis dengan AI, membangun keunggulan berkelanjutan, dan menyesuaikan level investasi dengan kematangan industri.',
          p: [
            '<b>Menilai Lanskap Kompetitif (2.3.1)</b>: petakan posisi pesaing — siapa yang baru efisiensi internal dan siapa yang sudah mengubah pengalaman pelanggan. Identifikasi di mana AI memberi <i>speed advantage</i>, kualitas layanan lebih personal, atau biaya layanan lebih rendah dibanding kompetitor.',
            '<b>Transformasi Model Bisnis (2.3.2)</b>: AI bukan cuma alat pangkas biaya; ia bisa membuka sumber pendapatan baru — seperti produk berbasis langganan analitik prediktif, layanan hiper-personalisasi, atau produk digital baru dari aset data perusahaan sendiri.',
            '<b>Keunggulan Kompetitif Berkelanjutan (2.3.3)</b>: model AI umum bisa dibeli siapa saja, jadi keunggulan jangka panjang (<i>moat</i>) datang dari <b>data proprietari yang bersih &amp; unik</b>, <b>integrasi mendalam ke alur kerja bisnis</b>, <b>kepercayaan pelanggan lewat Responsible AI</b>, dan <b>kecepatan organisasi beradaptasi</b>.',
            '<b>Menentukan Level Investasi Sesuai Dinamika Industri (2.3.4)</b>: sesuaikan keberanian investasi dengan kematangan industri dan tekanan kompetitif. Di industri yang cepat terdisrupsi, pilih investasi lebih agresif pada pembeda utama; di industri dengan regulasi ketat atau adopsi awal, mulai dari investasi terukur berbasis pilot dengan tata kelola kuat.'
          ],
          k: [
            ['sustainable competitive advantage', 'data proprietari + integrasi proses + kepercayaan + kecepatan adaptasi'],
            ['business model transformation', 'sumber pendapatan & penawaran baru berbasis AI'],
            ['industry maturity & competitive dynamics', 'penentu besaran & tempo investasi AI'],
            ['operational improvements vs differentiation', 'efisiensi internal vs pembeda pasar']
          ],
          s: ['Amazon Bedrock', 'Amazon SageMaker AI', 'AWS Marketplace', 'AWS CAF for AI']
        }
      ]
    },
    {
      id: 'aib-d3',
      n: 3,
      name: 'AI Governance and Responsible AI Leadership',
      idn: 'Tata Kelola & Responsible AI',
      weight: '24%',
      one: 'Prinsip Responsible AI, governance by design, human-in-the-loop, komite lintas fungsi, klasifikasi risiko (NIST/EU AI Act/ISO), shared responsibility, dan mitigasi risiko.',
      to: 'Setelah pagar tata kelola dan risiko kokoh, pimpin kesiapan budaya, data, dan scaling di Domain 4.',
      intro: 'Domain ketiga (24%) memastikan AI berjalan aman, etis, patuh aturan, dan terpercaya. Di ujian, kamu diuji mengambil keputusan bisnis saat kecepatan inovasi berbenturan dengan privasi, keadilan, regulasi, hak kekayaan intelektual (IP), atau keandalan model.',
      from: '<b>Domain 2:</b> inisiatif AI ber-ROI tinggi baru boleh melaju ke produksi jika memenuhi standar Responsible AI, kepatuhan, dan batas risiko organisasi.',
      next: '<b>Domain 4:</b> struktur tata kelola dan kontrol risiko dari sini menjadi landasan saat menyusun AI COE, melatih karyawan, dan membawa pilot ke skala perusahaan.',
      flows: [
        {
          t: 'Governance by design sepanjang siklus hidup AI (selaras NIST AI RMF)',
          s: [
            ['Govern', 'kebijakan AI, komite lintas fungsi, akuntabilitas & standar ISO 42001'],
            ['Map', 'klasifikasi tingkat risiko use case, cek regulasi & dampak pemangku kepentingan'],
            ['Measure', 'uji bias, halusinasi, privasi & keandalan sebelum dan sesudah rilis'],
            ['Manage', 'pasang guardrails, human-in-the-loop, kontrol akses & eskalasi insiden']
          ],
          lp: '<b>Prinsip inti:</b> <b>Governance by design</b> berarti tata kelola dimasukkan sejak tahap perencanaan, bukan ditempel belakangan setelah proyek hampir tayang.'
        },
        {
          t: 'AWS Shared Responsibility Model untuk beban kerja AI',
          s: [
            ['Tanggung Jawab AWS', 'keamanan infrastruktur cloud, hardware, jaringan & layanan AI terkelola'],
            ['Tanggung Jawab Pelanggan', 'data & prompt, kontrol akses, pemilihan/pemakaian model, tinjauan output & keputusan responsible use']
          ],
          lp: '<b>Aturan ujian:</b> memakai layanan AI terkelola seperti Amazon Bedrock <b>tidak</b> memindahkan tanggung jawab privasi data, kepatuhan, atau akurasi output ke AWS.'
        }
      ],
      tasks: [
        {
          c: '3.1',
          t: 'Menerapkan prinsip Responsible AI dalam keputusan bisnis',
          d: 'Enam dimensi Responsible AI, navigasi tradeoff bisnis vs etika, governance by design, serta human oversight & kriteria eskalasi.',
          p: [
            '<b>Dimensi Responsible AI (3.1.1)</b>: terapkan 6 pilar utama pada setiap keputusan bisnis — <b>Fairness</b> (tidak diskriminatif antar kelompok), <b>Explainability</b> (alasan keputusan bisa dijelaskan ke pelanggan/auditor), <b>Privacy</b> (melindungi data pribadi &amp; rahasia), <b>Safety</b> (mencegah output berbahaya/beracun), <b>Transparency</b> (terbuka soal kapan AI dipakai &amp; keterbatasannya, didukung dokumentasi seperti <b>AWS AI Service Cards</b>), dan <b>Robustness</b> (stabil menghadapi input aneh atau kondisi tak terduga).',
            '<b>Navigasi Tradeoff Bisnis vs Responsible AI (3.1.2)</b>: sering muncul benturan nyata — misalnya model paling akurat ternyata sulit dijelaskan (<i>black box</i>) pada keputusan kredit/medis, atau peluncuran cepat ingin melewati audit bias. Di soal ujian, bila keputusan berdampak tinggi pada manusia/regulasi, <b>prioritaskan keselamatan, kepatuhan, dan kepercayaan jangka panjang</b> dibanding sekadar kecepatan rilis jangka pendek.',
            '<b>Governance by Design (3.1.3)</b>: masukkan pemeriksaan etika, legal, dan keamanan <b>sejak tahap perencanaan dan pemilihan use case</b> (bukan baru diperiksa menjelang go-live). Mendeteksi masalah di awal jauh lebih murah daripada menarik kembali sistem yang sudah merusak reputasi.',
            '<b>Human Oversight &amp; Safeguards (3.1.4)</b>: keputusan berisiko tinggi (medis, hukum, keuangan, HR) wajib memakai <b>human-in-the-loop (HITL)</b>. Pasang pagar berlapis: <b>RAG / grounding</b> untuk fakta terverifikasi, <b>Amazon Bedrock Guardrails</b> (memblokir konten berbahaya, topik terlarang, PII, dan memeriksa grounding halusinasi), serta <b>escalation criteria</b> yang jelas kapan kasus harus otomatis dialihkan ke petugas manusia (mis. tingkat keyakinan rendah atau topik sensitif).'
          ],
          k: [
            ['fairness, explainability, privacy, safety, transparency, robustness', '6 dimensi inti Responsible AI'],
            ['transparency documentation for AWS AI services', '→ AWS AI Service Cards'],
            ['integrate responsible AI at project planning', '→ Governance by design'],
            ['accuracy vs explainability / speed vs safety', 'navigasi tradeoff — utamakan kepercayaan & kepatuhan pada risiko tinggi'],
            ['human-in-the-loop / escalation criteria', 'wajib untuk keputusan berisiko tinggi atau confidence rendah'],
            ['block harmful content / PII / hallucination grounding', '→ Amazon Bedrock Guardrails']
          ],
          s: ['Amazon Bedrock Guardrails', 'AWS AI Service Cards', 'ISO/IEC 42001', 'NIST AI RMF']
        },
        {
          c: '3.2',
          t: 'Membangun struktur tata kelola AI dan kepatuhan regulasi',
          d: 'Struktur tata kelola lintas fungsi, risiko kepatuhan regulasi, kontrol akses & keamanan data (Shared Responsibility), serta kerangka klasifikasi risiko.',
          p: [
            '<b>Struktur Tata Kelola Lintas Fungsi (3.2.1)</b>: tata kelola AI tidak boleh hanya dipegang tim IT. Bentuk komite/dewan tata kelola lintas fungsi yang mencakup <b>pemimpin bisnis, teknis/data, legal, compliance, keamanan, dan HR/risiko</b> dengan pembagian <b>akuntabilitas</b> yang jelas (siapa menyetujui use case, siapa pemilik risiko, siapa meninjau insiden).',
            '<b>Risiko Kepatuhan Regulasi (3.2.2)</b>: proses bisnis ber-AI tetap tunduk pada aturan privasi data, hak konsumen, regulasi sektoral (keuangan, kesehatan, ketenagakerjaan), serta aturan AI regional. Libatkan tim legal/compliance sejak awal agar jejak audit, persetujuan data, dan kewajiban transparansi terpenuhi.',
            '<b>Kontrol Akses, Keamanan Data &amp; Shared Responsibility (3.2.3)</b>: terapkan <b>least-privilege access control</b> (hanya orang/sistem berwenang yang bisa mengakses data sensitif &amp; model), enkripsi data, dan pemisahan data rahasia agar tidak bocor lewat prompt. Ingat <b>AWS Shared Responsibility Model untuk AI</b>: AWS mengamankan infrastruktur &amp; layanan terkelola, sedangkan pelanggan bertanggung jawab penuh atas data, prompt, kontrol akses, pilihan/penggunaan model, peninjauan output, dan keputusan penggunaan bertanggung jawab.',
            '<b>Kerangka Klasifikasi Risiko AI (3.2.4)</b>: tidak semua proyek AI perlu birokrasi seberat yang sama — pakai <b>klasifikasi berbasis risiko</b> untuk memprioritaskan pengawasan. Contoh populer: <b>EU AI Act</b> membagi risiko menjadi 4 tingkat (<i>unacceptable</i>/dilarang, <i>high</i>/pengawasan ketat, <i>limited/transparency</i>/wajib keterbukaan, <i>minimal</i>/risiko rendah), <b>NIST AI RMF</b> memakai 4 fungsi inti (<b>Govern, Map, Measure, Manage</b>), dan <b>ISO/IEC 42001</b> menyediakan standar sistem manajemen AI (AIMS) yang dapat disertifikasi.'
          ],
          k: [
            ['cross-functional governance & clear accountability', 'libatkan bisnis, IT, legal, compliance, keamanan'],
            ['AWS shared responsibility for AI', 'AWS: infra & managed service · Customer: data, prompts, access, output review'],
            ['risk-based tiers (unacceptable, high, limited, minimal)', 'contoh klasifikasi risiko seperti EU AI Act'],
            ['Govern, Map, Measure, Manage', '→ 4 fungsi inti NIST AI RMF'],
            ['certifiable AI Management System (AIMS)', '→ ISO/IEC 42001'],
            ['restrict sensitive data in AI systems', 'least-privilege access control & enkripsi']
          ],
          s: ['AWS Shared Responsibility Model', 'ISO/IEC 42001', 'NIST AI RMF', 'Amazon Bedrock Guardrails', 'AWS AI Service Cards']
        },
        {
          c: '3.3',
          t: 'Mengidentifikasi risiko AI perusahaan dan strategi mitigasinya',
          d: 'Kontrol & monitoring produksi, bias di seluruh siklus hidup & bias drift, konten berbahaya & hak kekayaan intelektual (IP), serta risiko keandalan sistem AI.',
          p: [
            '<b>Kontrol Risiko &amp; Monitoring Produksi (3.3.1)</b>: risiko AI tidak selesai saat peluncuran. Organisasi butuh monitoring berkelanjutan di produksi (akurasi, pola output, insiden keamanan, perubahan perilaku pengguna) serta mekanisme eskalasi dan rollback cepat bila sistem menyimpang.',
            '<b>Bias Lintas Siklus Hidup &amp; Bias Drift (3.3.2)</b>: <b>bias</b> bisa menyusup di <i>setiap</i> tahap — dari pemilihan data historis yang timpang, pelabelan subjektif, desain fitur, hingga perubahan populasi pengguna di produksi (<b>bias drift</b>). Karena itu, pengujian fairness harus dilakukan berkala setelah rilis, bukan hanya sekali sebelum peluncuran.',
            '<b>Risiko Konten Berbahaya &amp; Hak Kekayaan Intelektual / IP (3.3.3)</b>: GenAI berisiko menghasilkan konten kasar/berbahaya, membocorkan rahasia dagang lewat prompt, atau memicu sengketa <b>Intellectual Property (IP) / hak cipta</b> dari data latih maupun output. Mitigasinya: terapkan filter guardrails, kebijakan penggunaan IP &amp; lisensi vendor yang jelas, tinjauan legal untuk konten publik, dan larang memasukkan data rahasia ke alat AI publik yang tidak disetujui.',
            '<b>Risiko Keandalan Sistem AI (3.3.4)</b>: tiga ancaman utama keandalan di produksi adalah <b>hallucinations</b> (jawaban meyakinkan tapi keliru), <b>data quality degradation</b> (sumber data rusak/usang), dan <b>model drift</b> (performa meleset seiring waktu). Mitigasi halusinasi secara berlapis memakai <b>RAG / grounding</b> pada sumber tepercaya, <b>Amazon Bedrock Guardrails</b>, dan <b>human review</b> untuk output berdampak tinggi.',
            '<b>Tabel Kategori Risiko AI Perusahaan &amp; Strategi Mitigasinya:</b><div class="scroll"><table class="stack"><thead><tr><th>Kategori Risiko</th><th>Contoh Dampak Bisnis</th><th>Mitigasi Utama</th></tr></thead><tbody><tr><td data-l="Kategori Risiko">Hallucination &amp; Ketidakandalan</td><td data-l="Contoh Dampak Bisnis">Chatbot memberi informasi kebijakan/harga palsu ke pelanggan</td><td data-l="Mitigasi Utama">RAG + grounding ke dokumen resmi, Bedrock Guardrails, human-in-the-loop untuk kasus kritis</td></tr><tr><td data-l="Kategori Risiko">Bias &amp; Bias Drift</td><td data-l="Contoh Dampak Bisnis">Keputusan kredit/rekrutmen tidak adil bagi kelompok tertentu</td><td data-l="Mitigasi Utama">Audit data representatif, uji fairness berkala pasca-rilis, pengawasan manusia</td></tr><tr><td data-l="Kategori Risiko">Privasi &amp; Kebocoran Data (Shadow AI)</td><td data-l="Contoh Dampak Bisnis">Data pelanggan/rahasia perusahaan ditempel ke tool AI publik</td><td data-l="Mitigasi Utama">Klasifikasi tool (Approved/Blocked), akses least-privilege, filter PII, sediakan tool internal aman</td></tr><tr><td data-l="Kategori Risiko">Konten Berbahaya &amp; Risiko IP</td><td data-l="Contoh Dampak Bisnis">Output kasar merusak merek atau materi marketing melanggar hak cipta</td><td data-l="Mitigasi Utama">Bedrock Guardrails (safety/denied topics), klausul IP vendor, review legal &amp; kebijakan konten</td></tr><tr><td data-l="Kategori Risiko">Data Degradation &amp; Model Drift</td><td data-l="Contoh Dampak Bisnis">Akurasi forecasting/rekomendasi pelan-pelan turun tanpa disadari</td><td data-l="Mitigasi Utama">Monitoring performa &amp; kualitas data produksi berkelanjutan, alert otomatis, jadwal refresh/retrain</td></tr></tbody></table></div>'
          ],
          k: [
            ['bias can occur at multiple stages / bias drift', 'audit fairness berkala di seluruh siklus hidup, bukan sekali'],
            ['hallucination mitigation', '→ RAG / grounding + Bedrock Guardrails + human review'],
            ['intellectual property (IP) concerns', 'cek lisensi/ketentuan vendor, kebijakan konten & tinjauan legal'],
            ['data quality degradation & model drift', 'monitoring produksi rutin + batas alert + pembaruan model'],
            ['harmful / toxic content risk', '→ Guardrails + kebijakan penggunaan aman']
          ],
          s: ['Amazon Bedrock Guardrails', 'Amazon SageMaker AI', 'AWS AI Service Cards', 'NIST AI RMF']
        }
      ]
    },
    {
      id: 'aib-d4',
      n: 4,
      name: 'Business Readiness, Leadership, and AI Transformation',
      idn: 'Kesiapan & Transformasi AI',
      weight: '24%',
      one: 'Ukur kesiapan & kematangan AI, bereskan data silos & kepemilikan data, pimpin perubahan budaya & literasi SDM, lalu skalakan pilot ke enterprise lewat AI COE.',
      to: 'Hasil scaling, metrik jangka panjang, dan feedback karyawan kembali mengasah literasi & strategi AI di Domain 1–2.',
      intro: 'Domain keempat (24%) menjawab pertanyaan terbesar para eksekutif: "Bagaimana membawa AI dari proyek coba-coba menjadi kemampuan perusahaan yang dipakai sehari-hari?" Kuncinya ada pada kesiapan organisasi, fondasi data, kepemimpinan perubahan (change management), dan eksekusi bertahap.',
      from: '<b>Domain 3:</b> aturan tata kelola, kepatuhan, dan Responsible AI yang sudah ditetapkan menjadi fondasi aman agar transformasi skala besar tidak macet di tengah jalan.',
      next: '<b>↺ Kembali ke Domain 1 &amp; 2:</b> pelajaran dari produksi dan feedback pengguna terus memicu literasi baru, perbaikan model, dan pemilihan gelombang use case berikutnya.',
      flows: [
        {
          t: 'Fase transformasi iteratif (Exam Guide: Envision → Experiment → Launch → Scale)',
          s: [
            ['Envision', 'tetapkan visi, sponsor eksekutif, selaraskan use case dengan target bisnis'],
            ['Experiment', 'uji pilot/POC terkontrol, ukur baseline & bangun kesiapan tim/tata kelola'],
            ['Launch', 'siapkan jalur produksi: kontrol risiko, SOP operasional & pelatihan pengguna'],
            ['Scale', 'perluas ke seluruh perusahaan via AI COE, praktik standar & feedback rutin']
          ],
          lp: '<b>Pemetaan ke AWS CAF for AI:</b> fase resmi <b>AWS Cloud Adoption Framework for AI</b> adalah <b>Envision → Align → Launch → Scale</b>; fase <i>Experiment</i> di panduan ujian memetakan langsung ke tahap penyelarasan &amp; pembuktian awal sebelum produksi.'
        }
      ],
      tasks: [
        {
          c: '4.1',
          t: 'Menilai kesiapan bisnis dan tingkat kematangan AI',
          d: 'Dimensi kesiapan organisasi, model kematangan (maturity stages), memetakan gap people/process/technology/governance, dan prioritas jalur investasi.',
          p: [
            '<b>Dimensi Kesiapan Bisnis (4.1.1)</b>: sebelum belanja besar, ukur kesiapan di 5 dimensi kunci — <b>leadership alignment</b> (dukungan &amp; satu suara eksekutif), <b>data quality</b>, <b>cultural preparedness</b> (kesiapan karyawan menerima cara kerja baru), <b>technical infrastructure</b> (cloud &amp; integrasi), dan <b>governance frameworks</b>.',
            '<b>Model Kematangan AI (4.1.2)</b>: gunakan <i>AI maturity model</i> untuk memetakan posisi perusahaan saat ini — mulai dari tahap eksplorasi/ad-hoc, eksperimen pilot terisolasi, adopsi lintas fungsi, hingga skala enterprise terintegrasi — agar targetnya realistis.',
            '<b>Identifikasi Capability Gaps (4.1.3)</b>: petakan kesenjangan secara sistematis pada 4 pilar: <b>People</b> (literasi AI &amp; talenta), <b>Process</b> (alur kerja &amp; SOP belum siap AI), <b>Technology</b> (infrastruktur/integrasi usang), dan <b>Governance</b> (belum ada kebijakan/pemilik risiko).',
            '<b>Prioritaskan Investasi &amp; Jalur Progresi (4.1.4)</b>: jangan langsung meloncat membangun sistem otonom canggih jika data masih berantakan dan tim belum terlatih. Susun <i>progression pathway</i> bertahap sesuai tujuan strategis dan level kematangan saat ini.',
            '<b>Tabel Tahapan Kematangan AI (AI Maturity Stages):</b><div class="scroll"><table class="stack"><thead><tr><th>Tahap Kematangan</th><th>Ciri Utama Organisasi</th><th>Fokus Prioritas Pemimpin</th></tr></thead><tbody><tr><td data-l="Tahap Kematangan">1. Exploratory / Initial</td><td data-l="Ciri Utama Organisasi">Penggunaan ad-hoc atau shadow AI; belum ada strategi/tata kelola resmi</td><td data-l="Fokus Prioritas Pemimpin">Samakan literasi eksekutif, buat kebijakan dasar &amp; klasifikasi alat AI</td></tr><tr><td data-l="Tahap Kematangan">2. Experimenting / Pilot</td><td data-l="Ciri Utama Organisasi">Beberapa POC terpisah antar departemen; data masih sebagian silo</td><td data-l="Fokus Prioritas Pemimpin">Ukur baseline &amp; ROI pilot, rapikan data inti, pilih <i>quick wins</i> bernilai jelas</td></tr><tr><td data-l="Tahap Kematangan">3. Operationalizing / Repeatable</td><td data-l="Ciri Utama Organisasi">Beberapa sistem sudah masuk produksi dengan tata kelola &amp; monitoring baku</td><td data-l="Fokus Prioritas Pemimpin">Bangun AI COE, standarkan governance by design, percepat pelatihan SDM</td></tr><tr><td data-l="Tahap Kematangan">4. Enterprise-Scale / Transformative</td><td data-l="Ciri Utama Organisasi">AI tertanam di proses inti &amp; produk, diukur rutin, budaya inovasi matang</td><td data-l="Fokus Prioritas Pemimpin">Optimasi portofolio berkelanjutan, inovasi model bisnis &amp; keunggulan kompetitif</td></tr></tbody></table></div>'
          ],
          k: [
            ['readiness dimensions', 'leadership alignment, data quality, culture, infrastructure, governance'],
            ['AI maturity model', 'petakan posisi: eksplorasi → pilot → produksi → enterprise-scale'],
            ['capability gaps', 'cek 4 pilar: people, process, technology, governance'],
            ['progression pathways', 'prioritaskan investasi sesuai kematangan saat ini']
          ],
          s: ['AWS CAF for AI', 'ISO/IEC 42001']
        },
        {
          c: '4.2',
          t: 'Membangun fondasi data dan infrastruktur untuk AI',
          d: 'Kesiapan & aksesibilitas data, dampak data silos, strategi/kepemilikan/berbagi data, serta kebutuhan infrastruktur teknologi dasar.',
          p: [
            '<b>Kesiapan Data &amp; Dampak Data Silos (4.2.1)</b>: AI yang andal butuh data berkualitas, mudah diakses pihak berwenang, dan terhubung. <b>Data silos</b> (data terkunci di tiap departemen dalam format berbeda tanpa integrasi) membuat model hanya melihat potongan cerita, memicu prediksi timpang, dan menghambat scaling.',
            '<b>Strategi Data, Kepemilikan &amp; Kerangka Berbagi (4.2.2)</b>: tetapkan <b>data strategy</b> yang selaras tujuan bisnis, tunjuk <b>data ownership / stewardship</b> yang tegas (siapa bertanggung jawab atas akurasi, privasi, dan pembaruan tiap dataset), dan bangun <b>data sharing frameworks</b> agar lintas unit bisa berbagi data secara aman dan patuh regulasi.',
            '<b>Fondasi Teknologi &amp; Infrastruktur (4.2.3)</b>: di level bisnis, pastikan infrastruktur cloud mampu diskalakan elastis saat beban naik, mendukung keamanan &amp; kepatuhan, mudah terintegrasi dengan sistem lama (ERP/CRM), serta menyediakan akses layanan AI terkelola (seperti <b>Amazon Bedrock</b>, <b>Amazon SageMaker AI</b>, dan <b>Amazon Quick</b>) tanpa harus membangun server dari nol.'
          ],
          k: [
            ['data silos', 'data terisolasi per departemen → rusak akurasi & hambat scaling'],
            ['data ownership / stewardship', 'penanggung jawab jelas atas kualitas & akses dataset'],
            ['data sharing frameworks', 'aturan aman berbagi data lintas unit bisnis'],
            ['foundational infrastructure', 'skalabilitas, keamanan, integrasi sistem & layanan terkelola']
          ],
          s: ['AWS CAF for AI', 'Amazon Bedrock', 'Amazon SageMaker AI', 'Amazon Quick']
        },
        {
          c: '4.3',
          t: 'Memimpin perubahan organisasi dan membangun kapabilitas SDM',
          d: 'Sponsor eksekutif & AI champions, tim lintas fungsi, komunikasi transparan, atasi hambatan budaya, program literasi SDM, dan kolaborasi manusia–AI.',
          p: [
            '<b>Executive Sponsorship &amp; AI Champions (4.3.1)</b>: transformasi AI sering gagal jika hanya didorong satu divisi tanpa dukungan pimpinan puncak. <b>Executive sponsorship</b> menyatukan prioritas dan anggaran, sementara <b>AI champions</b> di tiap unit bisnis menjadi penggerak sehari-hari yang membantu rekan kerja mengadopsi AI.',
            '<b>Tim Lintas Fungsi &amp; Akuntabilitas (4.3.2)</b>: gabungkan <b>business leads, technical experts, legal, dan compliance</b> dalam satu tim sejak awal proyek dengan standar akuntabilitas jelas agar solusi relevan dengan kebutuhan bisnis sekaligus aman secara hukum.',
            '<b>Komunikasi Transparan ke Karyawan (4.3.3)</b>: ketidakjelasan memicu rumor dan penolakan. Komunikasikan secara jujur soal <b>timeline implementasi</b>, <b>ekspektasi hasil yang realistis</b>, dan <b>dampaknya pada peran kerja</b> (termasuk rencana pelatihan ulang / <i>reskilling</i>).',
            '<b>Mengatasi Hambatan Budaya (4.3.4)</b>: kenali 3 hambatan budaya paling umum — <b>risk aversion</b> (takut mengambil risiko), <b>resistance to change</b> (nyaman dengan cara lama), dan <b>fear of failure</b> (takut disalahkan jika eksperimen gagal). Pimpinan mengatasinya dengan memberi ruang aman bereksperimen (sandbox terkontrol), merayakan pembelajaran dari pilot, dan menunjukkan contoh adopsi langsung.',
            '<b>Program Pengembangan Literasi AI SDM (4.3.5)</b>: percepat literasi AI di seluruh level organisasi melalui kombinasi <b>program POC terarah</b>, <b>hackathons</b>, <b>pelatihan sesuai peran (role-based training)</b>, dan <b>pelatihan Responsible AI</b> (agar karyawan tahu batas keamanan data &amp; risiko halusinasi).',
            '<b>Transisi Peran: Kolaborasi Manusia + AI (4.3.6)</b>: geser peran karyawan dari pekerjaan manual berulang menuju <b>human oversight</b> (pengawasan &amp; validasi output AI) serta kolaborasi bernilai tinggi. Padukan kecepatan/skala AI dengan keunggulan unik manusia: <b>critical thinking</b>, <b>empathy</b>, dan <b>creativity</b>.'
          ],
          k: [
            ['executive sponsorship & AI champions', 'dukungan puncak + penggerak adopsi di tiap unit'],
            ['cross-functional teams', 'bisnis + teknis + legal + compliance dengan akuntabilitas jelas'],
            ['workforce concerns / transparent communication', 'jelaskan timeline, ekspektasi & dampak peran kerja'],
            ['risk aversion / resistance / fear of failure', 'hambatan budaya → atasi dengan ruang aman eksperimen & kepemimpinan'],
            ['accelerate AI literacy', 'POC programs, hackathons, role-based & responsible AI training'],
            ['critical thinking, empathy, creativity', 'keunggulan manusia saat beralih ke human oversight & kolaborasi AI']
          ],
          s: ['AWS CAF for AI', 'Amazon Quick', 'Amazon Q Developer']
        },
        {
          c: '4.4',
          t: 'Menskalakan AI dari pilot ke seluruh perusahaan',
          d: 'Transformasi iteratif (envision–experiment–launch–scale), strategi quick wins, AI Center of Excellence (COE), feedback berkelanjutan, dan transisi pilot ke produksi.',
          p: [
            '<b>Pendekatan Transformasi Iteratif (4.4.1)</b>: hindari pendekatan <i>big bang</i> sekaligus. Jalankan fase berulang <b>Envision → Experiment → Launch → Scale</b> (selaras dengan <b>AWS CAF for AI</b>: <i>Envision → Align → Launch → Scale</i>) agar organisasi belajar cepat, menekan risiko, dan memperluas hanya solusi yang terbukti bernilai.',
            '<b>Mulai dari Short-Term Wins Menuju Enterprise Scale (4.4.2)</b>: pilih beberapa <b>short-term wins (quick wins)</b> bernilai tinggi dengan kompleksitas terkendali untuk membangun kepercayaan manajemen dan karyawan, lalu gunakan pola &amp; komponen yang sudah teruji sebagai cetak biru ekspansi ke departemen lain.',
            '<b>AI Center of Excellence (COE) (4.4.3)</b>: bentuk <b>AI COE</b> lintas fungsi sebagai pusat praktik terbaik, standar tata kelola, komponen/template siap pakai ulang, dan pendampingan bagi unit bisnis — sehingga tiap departemen tidak mengulang kesalahan yang sama dari nol.',
            '<b>Mekanisme Feedback &amp; Metrik Jangka Panjang (4.4.4)</b>: pasang saluran masukan rutin dari pengguna akhir bersama dashboard KPI (leading &amp; lagging) agar tim tahu apakah nilai bisnis tetap terjaga setelah euforia peluncuran mereda.',
            '<b>Transisi Pilot/Eksperimental ke Production-Grade (4.4.5)</b>: pilot yang sukses di laptop belum tentu siap dipakai ribuan karyawan. Sebelum naik ke produksi, wajib lengkapi <b>persyaratan tata kelola</b> (audit risiko, persetujuan legal, guardrails) dan <b>persyaratan operasional</b> (SLA, monitoring drift, kontrol biaya/anggaran, dukungan pengguna, dan rencana eskalasi).',
            '<b>Evaluasi Faktor Scaling: Business Continuity &amp; Performance (4.4.6)</b>: saat memperluas ke seluruh perusahaan, pantau bersama faktor kinerja/latensi pada beban besar, keamanan akses lintas unit, eskalasi biaya inference, kesiapan dukungan operasional, dan <b>business continuity</b> (proses tetap jalan aman jika layanan AI mengalami gangguan).',
            '<b>Tabel Fase Transformasi AI (Envision → Experiment → Launch → Scale):</b><div class="scroll"><table class="stack"><thead><tr><th>Fase (Exam Guide)</th><th>Pemetaan AWS CAF for AI</th><th>Aktivitas Kunci</th><th>Target Output / Gerbang Lanjut</th></tr></thead><tbody><tr><td data-l="Fase (Exam Guide)">1. Envision</td><td data-l="Pemetaan AWS CAF for AI">Envision</td><td data-l="Aktivitas Kunci">Tetapkan visi bisnis, sponsor eksekutif, inventarisasi &amp; prioritas use case berdampak tinggi</td><td data-l="Target Output / Gerbang Lanjut">Roadmap prioritas use case &amp; dukungan pimpinan</td></tr><tr><td data-l="Fase (Exam Guide)">2. Experiment</td><td data-l="Pemetaan AWS CAF for AI">Align (penyelarasan &amp; uji awal)</td><td data-l="Aktivitas Kunci">Jalankan POC/pilot terkontrol, ukur baseline, identifikasi gap data/SDM/tata kelola</td><td data-l="Target Output / Gerbang Lanjut">Bukti kelayakan bisnis &amp; rencana kesiapan produksi</td></tr><tr><td data-l="Fase (Exam Guide)">3. Launch</td><td data-l="Pemetaan AWS CAF for AI">Launch</td><td data-l="Aktivitas Kunci">Rilis ke produksi dengan guardrails, SLA, monitoring, kontrol biaya &amp; pelatihan pengguna</td><td data-l="Target Output / Gerbang Lanjut">Sistem production-grade stabil &amp; quick wins terukur</td></tr><tr><td data-l="Fase (Exam Guide)">4. Scale</td><td data-l="Pemetaan AWS CAF for AI">Scale</td><td data-l="Aktivitas Kunci">Perluas lintas unit lewat AI COE, standarisasi komponen, feedback rutin &amp; optimasi portofolio</td><td data-l="Target Output / Gerbang Lanjut">Nilai bisnis berkelanjutan &amp; kapabilitas AI tingkat enterprise</td></tr></tbody></table></div>'
          ],
          k: [
            ['envision, experiment, launch, scale', 'fase iteratif exam guide (memetakan ke AWS CAF: envision, align, launch, scale)'],
            ['short-term wins / quick wins', 'bangun momentum & bukti nilai sebelum scaling besar'],
            ['AI Center of Excellence (COE)', 'pusat praktik terbaik, standar tata kelola & komponen reusable'],
            ['experimental to production-grade', 'lengkapi governance, monitoring, SLA, kontrol biaya & support'],
            ['continuous feedback & long-term value', 'loop masukan pengguna + KPI jangka panjang'],
            ['business continuity during scaling', 'rencana fallback, performa beban besar & kontrol biaya']
          ],
          s: ['AWS CAF for AI', 'Amazon Bedrock', 'Amazon SageMaker AI', 'AWS Cost Explorer', 'AWS Budgets']
        }
      ]
    }
  ],
  services: [
    ['AWS products, pricing & frameworks'],
    ['Amazon Bedrock', 'Layanan serverless AWS untuk memakai berbagai Foundation Model lewat satu API tanpa mengelola server — mendukung prompt, RAG, adaptasi model, dan Amazon Bedrock Guardrails', 'managed foundation models, serverless GenAI API, multi-model choice', '1, 2, 3, 4'],
    ['Amazon Bedrock Guardrails', 'Lapisan pengaman di Amazon Bedrock untuk memblokir konten berbahaya/toxic, topik terlarang (denied topics), menyaring PII, dan memeriksa contextual grounding guna menekan halusinasi', 'guardrails, block harmful content, PII filtering, hallucination grounding', '3'],
    ['Amazon SageMaker AI', 'Platform AWS terkelola untuk membangun, melatih, dan menjalankan model ML/AI kustom dengan kontrol penuh; biaya berdasarkan compute/instance yang dipakai', 'custom ML training, full model control, pay for compute/instances', '1, 2, 3, 4'],
    ['Amazon Quick', 'Ruang kerja & analitik bisnis berbasis AI dari AWS untuk tim non-teknis dengan skema harga per pengguna (per-user pricing)', 'business analytics & AI workspace, per-user pricing, non-technical users', '1, 2, 4'],
    ['Amazon Q Developer', 'Asisten AI AWS untuk tim pengembangan perangkat lunak — membantu menulis, menjelaskan, menguji, dan meninjau keamanan kode', 'software development AI use case, developer productivity, code assistance', '2, 4'],
    ['Enterprise AI Assistant (Konsep Umum)', 'Asisten AI internal perusahaan yang terhubung aman ke dokumen bisnis dengan kontrol akses — menjadi alternatif resmi untuk menekan shadow AI', 'approved internal AI tool, curb shadow AI, workplace Q&A', '1, 2'],
    ['AWS Cloud Adoption Framework for AI (AWS CAF for AI)', 'Kerangka kerja AWS untuk memandu kesiapan dan transformasi AI organisasi melalui fase Envision, Align, Launch, dan Scale (selaras dengan Envision–Experiment–Launch–Scale di exam guide)', 'AWS CAF for AI, organizational readiness, envision align launch scale', '2, 4'],
    ['AWS Shared Responsibility Model for AI', 'Pembagian tanggung jawab beban kerja AI: AWS mengamankan infrastruktur dan layanan terkelola; pelanggan memiliki kendali atas data, prompt, akses, pilihan/pemakaian model, tinjauan output, dan responsible use', 'shared responsibility for AI, customer owns data & prompts, output review', '3'],
    ['AWS AI Service Cards', 'Dokumentasi transparansi resmi AWS yang menjelaskan tujuan penggunaan, keterbatasan, dan praktik terbaik penggunaan bertanggung jawab tiap layanan AI AWS', 'transparency documentation, intended use cases, service limitations', '3'],
    ['AWS AI Service Pricing Structures', 'Pola harga layanan AI AWS: Amazon Bedrock (on-demand per input/output token, batch inference lebih hemat vs on-demand, Provisioned Throughput untuk kapasitas terdedikasi), SageMaker AI (compute/instance), Amazon Quick (per-user)', 'token-based pricing, batch inference discount, Provisioned Throughput, per-user', '2'],
    ['AWS Pricing Calculator', 'Alat estimasi biaya AWS sebelum implementasi untuk menyusun proyeksi anggaran dan business case inisiatif AI', 'estimate AI costs upfront, budget planning, pre-launch cost projection', '2'],
    ['AWS Cost Explorer', 'Alat visualisasi dan analisis pengeluaran aktual AWS untuk melacak tren biaya inference/compute AI serta menemukan peluang penghematan', 'analyze actual AI spend, cost trends, identify optimization', '2, 4'],
    ['AWS Budgets', 'Layanan untuk menetapkan batas anggaran dan mengirim peringatan otomatis ketika biaya proyek AI mendekati atau melewati ambang batas', 'budget alerts, spending threshold, cost guardrails', '2, 4'],
    ['AWS Marketplace', 'Katalog digital berisi solusi AI dan perangkat lunak pihak ketiga siap pakai dengan pengadaan lebih cepat dan penagihan terpadu bersama akun AWS (opsi Buy)', 'third-party AI solutions, buy option, consolidated AWS billing', '2'],

    ['Standards & governance frameworks'],
    ['ISO/IEC 23053', 'Standar internasional yang menyediakan kerangka kerja (framework) untuk sistem AI yang menggunakan machine learning', 'framework for AI systems using ML, global AI vocabulary', '1'],
    ['ISO/IEC 42001', 'Standar internasional untuk AI Management System (AIMS) yang dapat disertifikasi (certifiable) guna membangun tata kelola AI perusahaan secara sistematis', 'AI management system (AIMS), certifiable AI governance standard', '1, 3, 4'],
    ['ISO/IEC 22989', 'Standar internasional terkait konsep dan terminologi AI untuk menyamakan bahasa antar pemangku kepentingan bisnis, teknis, dan regulator', 'AI concepts and terminology, unified AI vocabulary', '1'],
    ['NIST AI RMF', 'Kerangka manajemen risiko AI dari NIST dengan 4 fungsi inti: Govern, Map, Measure, dan Manage sepanjang siklus hidup sistem AI', 'Govern Map Measure Manage, AI risk management framework', '3'],
    ['EU AI Act (Risk-Based Tiers)', 'Contoh regulasi AI berbasis tingkat risiko: unacceptable (dilarang), high (pengawasan ketat), limited/transparency (wajib keterbukaan), dan minimal (risiko rendah)', 'risk-based tiers, unacceptable high limited minimal, regulatory compliance', '3'],

    ['Core AI concepts'],
    ['Artificial Intelligence (AI)', 'Payung besar sistem komputer yang meniru kecerdasan manusia untuk menganalisis, memprediksi, merekomendasikan, atau mengambil tindakan dalam proses bisnis', 'umbrella AI term, intelligent automation, decision support', '1'],
    ['Machine Learning (ML)', 'Cabang AI di mana sistem belajar pola dari data historis untuk memprediksi angka, mengelompokkan kategori, atau menemukan segmen tanpa aturan manual satu per satu', 'learn patterns from historical data, forecasting, churn/fraud prediction', '1'],
    ['Generative AI (GenAI)', 'Cabang AI berbasis Foundation Model yang mampu menciptakan konten baru seperti teks, ringkasan, email, gambar, atau kode dari data tidak terstruktur', 'create new content, summarization, drafting, unstructured data', '1'],
    ['AI Models (Training, Inference & Predictions)', 'Algorithm = metode belajar; Training = melatih model memakai data historis; Inference = menjalankan model di bisnis untuk menghasilkan prediksi atau output', 'algorithm vs model, training vs inference, predictions from historical data', '1'],
    ['Structured Data', 'Data terorganisasi rapi dalam baris dan kolom (tabel ERP, CRM, transaksi keuangan) yang ideal untuk analitik dan Traditional ML', 'tabular data, rows and columns, ERP/CRM records', '1'],
    ['Unstructured Data', 'Data tanpa skema tabel tetap seperti PDF kontrak, email, rekaman call center, gambar, dan video — porsi terbesar data perusahaan yang diolah GenAI', 'documents, emails, audio, images, free-form text', '1'],
    ['Data Quality', 'Tingkat akurasi, kelengkapan, konsistensi, dan kemutakhiran data; penentu utama keberhasilan AI (garbage in, garbage out)', 'accurate complete representative data, garbage in garbage out', '1, 4'],
    ['Prompt Engineering', 'Menyusun instruksi, konteks, contoh, dan format output yang jelas untuk mengarahkan GenAI — langkah adaptasi paling murah dan cepat tanpa melatih ulang model', 'clear instructions, few-shot examples, lowest-cost first step', '1'],
    ['Tokens', 'Potongan kata/karakter yang menjadi satuan kerja dan penagihan LLM (input + output token menentukan biaya dan latensi)', 'token-based pricing, input/output tokens, prompt cost', '1, 2'],
    ['Context Windows', 'Batas total token (prompt, lampiran dokumen, riwayat percakapan, output) yang bisa diproses model dalam satu interaksi; jika penuh, detail penting bisa terpotong', 'context window limit, truncated documents, chunking or RAG', '1'],
    ['Retrieval Augmented Generation (RAG)', 'Menghubungkan model GenAI ke sumber dokumen internal terbaru saat menjawab sehingga output tetap mutakhir, akurat, dan grounded tanpa melatih ulang model', 'up-to-date internal docs, grounding, reduce hallucinations without retraining', '1, 3'],
    ['Fine-Tuning', 'Melatih ulang sebagian bobot Foundation Model dengan data berlabel khusus agar gaya bahasa atau tugas domain sangat konsisten — biaya dan usaha lebih tinggi dari RAG', 'labeled domain data, specialized tone/task, higher cost and effort', '1'],
    ['AI Agents', 'Sistem AI otonom yang dapat merencanakan multi-langkah, memakai tools/API eksternal, berkomunikasi antar-agent (agent-to-agent), dan menjalankan orkestrasi alur kerja', 'autonomy, tool use, agent-to-agent communication, orchestration', '1'],
    ['Rule-Based Automation', 'Otomasi berbasis aturan if-then eksplisit yang 100% deterministik, murah, dan transparan — dipilih saat aturan stabil dan AI tidak diperlukan', 'deterministic rules, if-then logic, when AI is not needed', '1, 2'],
    ['Model Drift & Data Drift', 'Data drift = distribusi input nyata bergeser dari data latih; Model drift = hubungan input–output berubah sehingga akurasi menurun di produksi', 'model drift, data drift, ongoing monitoring and updates', '1, 3'],
    ['Performance Changes & Monitoring', 'Pemantauan berkelanjutan atas akurasi, latensi, kualitas output, dan umpan balik bisnis pasca-rilis untuk mendeteksi penurunan performa sejak dini', 'ongoing monitoring, performance degradation, post-launch alerts', '1, 3, 4'],
    ['Shadow AI & Tool Classification', 'Shadow AI = karyawan memakai tool AI tanpa persetujuan IT/legal; dimitigasi dengan klasifikasi transparan (Approved, Under Evaluation, Blocked) plus alternatif internal aman', 'unapproved AI tools, shadow AI, approved/blocked/under evaluation', '1, 3'],

    ['Business value & strategy'],
    ['Key Performance Indicators (KPIs)', 'Ukuran keberhasilan inisiatif AI yang mencakup manfaat tangible (penghematan biaya, revenue) dan intangible (kepuasan pelanggan/CSAT, produktivitas karyawan)', 'tangible vs intangible benefits, measure AI business impact', '2, 4'],
    ['Baseline Metrics', 'Pengukuran kondisi awal proses bisnis sebelum implementasi AI agar peningkatan performa dan ROI setelah peluncuran dapat dibuktikan secara objektif', 'measure before launch, pre-AI benchmark, prove impact', '2, 4'],
    ['Leading vs Lagging Indicators', 'Leading indicators memprediksi sukses lebih awal (adopsi, pengguna aktif, partisipasi pilot); Lagging indicators mengukur hasil akhir (ROI, revenue, penghematan biaya)', 'adoption & pilot engagement vs ROI & cost savings', '2, 4'],
    ['Return on Investment (ROI)', 'Rasio pengembalian investasi bisnis: ROI = (Benefit − Cost) / Cost, menggabungkan penghematan waktu, efisiensi biaya, pertumbuhan revenue, dan produktivitas', 'ROI formula, (benefit - cost) / cost, business case', '2'],
    ['Total Cost of Ownership (TCO)', 'Biaya menyeluruh inisiatif AI: persiapan data, integrasi sistem, change management & pelatihan, monitoring/tata kelola, serta biaya inference berkelanjutan', 'hidden AI costs, ongoing inference, data prep, change management', '2'],
    ['Cost Savings', 'Penurunan biaya operasional langsung melalui otomatisasi tugas berulang, pengurangan pengerjaan ulang, atau efisiensi pemakaian layanan cloud AI', 'tangible benefit, operational cost reduction, efficiency', '2'],
    ['Productivity Gains', 'Peningkatan output dan kecepatan kerja karyawan per jam dengan bantuan AI (mis. pembuatan draf, ringkasan, pencarian informasi, atau bantuan coding)', 'time savings, employee output, faster cycle time', '2'],
    ['Build–Buy–Partner Decisions', 'Pilihan pengadaan solusi AI: Build (diferensiasi inti & kontrol penuh), Buy (cepat tayang via SaaS/Marketplace), atau Partner (kolaborasi mitra spesialis)', 'build vs buy vs partner, budget timeline capabilities compliance', '2'],
    ['Portfolio Prioritization (Scale, Pause, Terminate)', 'Keputusan disiplin atas inisiatif AI berdasarkan business value, feasibility, sustainability, dan strategic alignment — berani hentikan pilot yang tidak berdampak', 'scale pause terminate, strategic alignment, avoid sunk cost', '2'],

    ['Governance, ethics & risk'],
    ['Responsible AI Principles', 'Enam dimensi utama pengembangan dan pemakaian AI: fairness, explainability, privacy, safety, transparency, dan robustness', 'fairness explainability privacy safety transparency robustness', '3'],
    ['Governance by Design', 'Memasukkan prinsip Responsible AI, kepatuhan, dan penilaian risiko sejak tahap perencanaan proyek, bukan baru ditambahkan menjelang peluncuran', 'embed governance early, project planning stage, proactive controls', '3'],
    ['AI Governance Structures', 'Komite dan kebijakan lintas fungsi (bisnis, teknis, legal, compliance, keamanan) dengan pembagian akuntabilitas jelas untuk menyetujui dan mengawasi sistem AI', 'cross-functional representation, clear accountability, AI committee', '3'],
    ['Risk Classification for AI Systems', 'Mengelompokkan use case AI berdasarkan tingkat dampak dan risikonya agar pengawasan, audit, dan kontrol diprioritaskan pada sistem berisiko tinggi', 'prioritize governance, risk tiers, lifecycle risk controls', '3'],
    ['Regulatory & Compliance Considerations', 'Kewajiban mematuhi aturan privasi data, regulasi industri (keuangan, kesehatan, HR), auditabilitas, dan peraturan AI di wilayah operasional bisnis', 'regulatory compliance, audit trail, privacy laws, legal review', '2, 3'],
    ['Human Oversight (Human-in-the-Loop)', 'Keterlibatan manusia untuk meninjau, menyetujui, atau mengambil alih keputusan AI berisiko tinggi melalui kriteria eskalasi (escalation criteria) yang jelas', 'human-in-the-loop, escalation criteria, high-stakes decisions', '3, 4'],
    ['Guardrails', 'Aturan otomatis untuk menyaring input dan output GenAI agar tidak melanggar kebijakan keselamatan, topik terlarang, privasi PII, atau akurasi fakta', 'input/output filters, safety controls, Bedrock Guardrails', '3'],
    ['Hallucinations', 'Kondisi ketika GenAI mengarang informasi yang terdengar meyakinkan namun salah; dimitigasi dengan RAG/grounding, guardrails, dan human review', 'fabricated confident answers, RAG grounding guardrails human review', '1, 3'],
    ['Bias & Bias Drift', 'Ketidakadilan hasil AI terhadap kelompok tertentu yang bisa muncul di tahap data, training, atau berubah di produksi (bias drift) sehingga perlu monitoring berkala', 'unfair outcomes, lifecycle bias, ongoing bias drift monitoring', '1, 3'],
    ['Data Quality Degradation', 'Penurunan mutu sumber data produksi seiring waktu (data hilang, skema berubah, duplikat) yang merusak keandalan sistem AI', 'reliability risk, stale or corrupted inputs, data monitoring', '3, 4'],
    ['Intellectual Property (IP)', 'Risiko hak cipta, paten, dan rahasia dagang terkait data latih model, kerahasiaan prompt, serta kepemilikan dan kelayakan komersial output GenAI', 'copyright, trade secrets, vendor IP terms, legal review', '3'],

    ['Readiness, leadership & transformation'],
    ['Organizational AI Readiness & Maturity', 'Penilaian kesiapan lintas dimensi (leadership, data, budaya, infrastruktur, tata kelola) dan pemetaan tahapan kematangan dari eksplorasi menuju skala enterprise', 'readiness assessment, AI maturity model, capability gaps', '4'],
    ['Transformation Phases (Envision–Experiment–Launch–Scale)', 'Pendekatan transformasi AI bertahap dari visi dan prioritas (Envision), uji pilot/penyelarasan (Experiment / AWS CAF Align), produksi (Launch), hingga perluasan enterprise (Scale)', 'iterative phases, short-term wins, pilot to production, AWS CAF', '4'],
    ['Data Strategy', 'Rencana tingkat perusahaan yang menyelaraskan pengumpulan, kualitas, tata kelola, dan pemanfaatan aset data dengan sasaran bisnis dan AI', 'enterprise data foundation, align data with AI goals', '4'],
    ['Data Ownership', 'Penunjukan pemilik/steward yang bertanggung jawab penuh atas kualitas, aksesibilitas, keamanan, dan kepatuhan masing-masing domain data', 'data stewardship, clear data accountability, governance', '4'],
    ['Data Silos', 'Data yang terpecah dan terkunci di departemen terpisah tanpa integrasi/kerangka berbagi, menyebabkan pandangan bisnis tidak utuh dan menghambat scaling AI', 'isolated departmental data, data sharing frameworks, integration', '4'],
    ['Change Management', 'Pendekatan terstruktur memimpin transisi organisasi melalui sponsor eksekutif, komunikasi transparan, dan penanganan hambatan budaya (risk aversion, resistance, fear of failure)', 'cultural barriers, transparent communication, executive sponsorship', '4'],
    ['Workforce Transformation', 'Menggeser peran karyawan dari pekerjaan manual berulang ke human oversight dan kolaborasi AI sambil memaksimalkan critical thinking, empathy, dan creativity manusia', 'role transition, human-AI collaboration, reskilling', '4'],
    ['AI Literacy', 'Pemahaman praktis seluruh organisasi tentang kemampuan, batas, dan penggunaan AI secara bertanggung jawab — dibangun lewat POC, hackathon, dan pelatihan', 'POC programs, hackathons, role-based & responsible AI training', '1, 4'],
    ['AI Centers of Excellence (COEs)', 'Tim pusat lintas fungsi yang menyediakan praktik terbaik, standar tata kelola, komponen reusable, dan pendampingan agar AI bisa diskalakan konsisten lintas unit', 'AI COE, reusable patterns, cross-functional scaling support', '4']
  ],
  questions: []
};
