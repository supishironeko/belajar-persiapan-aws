/* AWS Certified AI Business Strategist (AIB-C01) - Original Bilingual Practice Question Bank */
window.AIB_QUESTIONS = [
  // ===================== DOMAIN 1: AI Fundamentals and Literacy (31 questions) =====================
  {
    id: 'aib-d1-01',
    domain: 1,
    task: '1.1',
    q: {
      en: 'During an executive budget review, a vendor promises their system has finished training and is ready for production inference. A business director asks what the difference between training and inference means for ongoing operating budgets. Which explanation is most accurate?',
      id: 'Saat rapat tinjauan anggaran eksekutif, sebuah vendor menyatakan sistem mereka sudah selesai tahap training dan siap masuk tahap inference produksi. Seorang direktur bisnis menanyakan arti perbedaan training dan inference bagi anggaran operasional berjalan. Penjelasan mana yang paling tepat?'
    },
    options: [
      { en: 'Training is when the model learns patterns from historical data, while inference is when the trained model runs in daily operations to generate predictions or outputs, creating ongoing usage costs.', id: 'Training adalah fase saat model belajar pola dari data historis, sedangkan inference adalah fase saat model terlatih dipakai operasional harian untuk menghasilkan prediksi atau output yang memicu biaya pemakaian berkelanjutan.' },
      { en: 'Training is the one-time onboarding of employees to use AI tools, while inference is the annual compliance audit of those tools.', id: 'Training adalah pelatihan satu kali bagi karyawan untuk memakai alat AI, sedangkan inference adalah audit kepatuhan tahunan atas alat tersebut.' },
      { en: 'Training runs continuously on every customer click, while inference only happens once per quarter during financial reporting.', id: 'Training berjalan terus-menerus pada setiap klik pelanggan, sedangkan inference hanya terjadi sekali per kuartal saat pelaporan keuangan.' },
      { en: 'Training and inference are interchangeable terms that both refer to storing raw enterprise files in cloud storage.', id: 'Training dan inference adalah istilah yang sama yang keduanya merujuk pada penyimpanan file mentah perusahaan di cloud storage.' }
    ],
    answer: 0,
    why: {
      en: 'In AI systems, training is the learning phase using historical data to build the model, whereas inference is running that model on new business inputs to produce predictions or generated content. Inference drives recurring operational spend as usage scales.',
      id: 'Dalam sistem AI, training adalah fase belajar dari data historis untuk membentuk model, sedangkan inference adalah menjalankan model tersebut pada input bisnis baru untuk menghasilkan prediksi atau konten. Inference memicu biaya operasional berulang seiring meningkatnya pemakaian.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'Employee enablement and audits are governance and change-management activities, not model training and inference.', id: 'Pelatihan karyawan dan audit adalah aktivitas change management serta tata kelola, bukan training dan inference model.' },
      { en: 'Production interactions trigger inference, not full model retraining on every customer click.', id: 'Interaksi produksi memicu inference, bukan melatih ulang model setiap kali pelanggan mengklik.' },
      { en: 'Storing raw files is data storage, whereas training and inference are distinct lifecycle phases of an AI model.', id: 'Menyimpan file mentah adalah penyimpanan data, sedangkan training dan inference adalah dua fase berbeda dalam siklus hidup model AI.' }
    ],
    keywords: [
      ['training and inference', 'fase belajar vs fase pemakaian model', 'Inference memicu biaya operasional harian'],
      ['ongoing operating budgets', 'anggaran operasional berkelanjutan', 'Biaya berulang terutama datang dari inference']
    ],
    tip: {
      en: 'Training = learning from historical data; Inference = using the model in production (ongoing cost).',
      id: 'Training = belajar dari data historis; Inference = memakai model di produksi (biaya berjalan).'
    }
  },
  {
    id: 'aib-d1-02',
    domain: 1,
    task: '1.1',
    q: {
      en: 'A retail VP wants two capabilities: first, forecasting next quarter store revenue from past sales tables; second, drafting tailored marketing copy for seasonal campaigns. How should an AI strategist classify these two needs between traditional ML and GenAI?',
      id: 'Seorang VP ritel menginginkan dua kapabilitas: pertama, memproyeksikan pendapatan toko kuartal depan dari tabel penjualan historis; kedua, menyusun draf teks marketing untuk kampanye musiman. Bagaimana AI strategist harus mengklasifikasikan kedua kebutuhan ini antara traditional ML dan GenAI?'
    },
    options: [
      { en: 'Both needs require Generative AI because traditional ML cannot process historical sales numbers.', id: 'Kedua kebutuhan memerlukan Generative AI karena traditional ML tidak dapat memproses angka penjualan historis.' },
      { en: 'Use traditional ML for numerical revenue forecasting from tabular sales data, and use GenAI for drafting new marketing copy.', id: 'Gunakan traditional ML untuk proyeksi angka pendapatan dari data penjualan tabular, dan gunakan GenAI untuk menyusun draf teks marketing baru.' },
      { en: 'Use traditional ML for drafting creative campaign copy, and use GenAI solely for storing spreadsheet rows.', id: 'Gunakan traditional ML untuk menulis draf kampanye kreatif, dan gunakan GenAI khusus untuk menyimpan baris spreadsheet.' },
      { en: 'Both needs should be solved with rule-based scripts because marketing copy and revenue trends never change.', id: 'Kedua kebutuhan cukup diselesaikan dengan skrip rule-based karena teks marketing dan tren pendapatan tidak pernah berubah.' }
    ],
    answer: 1,
    why: {
      en: 'Traditional ML excels at structured numerical prediction such as revenue forecasting, while Generative AI is designed to create new unstructured content like marketing copy.',
      id: 'Traditional ML unggul dalam prediksi angka berbasis data terstruktur seperti proyeksi pendapatan, sedangkan Generative AI dirancang untuk menciptakan konten baru tidak terstruktur seperti teks marketing.'
    },
    wrong: [
      { en: 'Traditional ML is specifically built to learn patterns from historical numerical tables, making it a stronger fit than GenAI for revenue forecasting.', id: 'Traditional ML memang dibuat untuk belajar pola dari tabel angka historis, sehingga lebih cocok daripada GenAI untuk proyeksi pendapatan.' },
      { en: '', id: '' },
      { en: 'This reverses the strengths of the two technologies: GenAI creates copy, while databases store spreadsheets and ML forecasts numbers.', id: 'Ini membalikkan keunggulan keduanya: GenAI membuat teks, sedangkan database menyimpan tabel dan ML memprediksi angka.' },
      { en: 'Demand patterns fluctuate and creative messaging varies by campaign, so static rules are poorly suited for both tasks.', id: 'Pola permintaan berubah-ubah dan pesan kreatif bervariasi tiap kampanye, sehingga aturan statis kurang cocok untuk keduanya.' }
    ],
    keywords: [
      ['forecasting next quarter store revenue', 'prediksi angka dari tabel historis', 'Cocok untuk Traditional ML'],
      ['drafting tailored marketing copy', 'membuat konten teks baru', 'Cocok untuk Generative AI (GenAI)']
    ],
    tip: {
      en: 'Predict numbers/categories from tables → Traditional ML; create new text/images/code → GenAI.',
      id: 'Prediksi angka/kategori dari tabel → Traditional ML; buat teks/gambar/kode baru → GenAI.'
    }
  },
  {
    id: 'aib-d1-03',
    domain: 1,
    task: '1.1',
    q: {
      en: 'A hospital network holds patient billing records in relational tables alongside thousands of scanned PDF discharge notes and recorded doctor voice memos. Which statement accurately describes these data types for AI planning?',
      id: 'Sebuah jaringan rumah sakit menyimpan catatan tagihan pasien di tabel relasional bersama ribuan PDF ringkasan pemulangan pasien dan rekaman suara dokter. Pernyataan mana yang akurat menggambarkan jenis data ini untuk perencanaan AI?'
    },
    options: [
      { en: 'All three sources are structured data because they are stored digitally on enterprise servers.', id: 'Ketiga sumber adalah structured data karena semuanya tersimpan secara digital di server perusahaan.' },
      { en: 'Billing tables are unstructured data, while PDF notes and voice recordings are structured data.', id: 'Tabel tagihan adalah unstructured data, sedangkan catatan PDF dan rekaman suara adalah structured data.' },
      { en: 'Billing tables are structured data suitable for analytics and traditional ML, while PDF notes and voice memos are unstructured data where GenAI and specialized AI shine.', id: 'Tabel tagihan adalah structured data yang cocok untuk analitik dan traditional ML, sedangkan catatan PDF dan rekaman suara adalah unstructured data di mana GenAI dan AI khusus sangat unggul.' },
      { en: 'Unstructured data cannot be used by modern AI systems and must be discarded before starting any AI initiative.', id: 'Unstructured data tidak bisa dimanfaatkan sistem AI modern dan harus dibuang sebelum memulai inisiatif AI.' }
    ],
    answer: 2,
    why: {
      en: 'Relational tables with fixed rows and columns are structured data, whereas free-form PDF documents and audio memos are unstructured data that GenAI and language/speech AI can extract insights from.',
      id: 'Tabel relasional dengan baris dan kolom baku adalah structured data, sedangkan dokumen PDF bebas dan rekaman audio adalah unstructured data yang dapat diolah GenAI maupun AI bahasa/suara.'
    },
    wrong: [
      { en: 'Being digital does not make data structured; structure depends on having a defined tabular schema.', id: 'Format digital tidak otomatis menjadikannya terstruktur; struktur ditentukan oleh adanya skema tabel baku.' },
      { en: 'This swaps the definitions: tables are structured, while PDFs and voice recordings are unstructured.', id: 'Ini menukar definisinya: tabel itu terstruktur, sedangkan PDF dan rekaman suara itu tidak terstruktur.' },
      { en: '', id: '' },
      { en: 'Unlocking unstructured data such as documents and audio is one of the highest-value business uses of GenAI.', id: 'Mengolah unstructured data seperti dokumen dan audio justru salah satu sumber nilai bisnis terbesar dari GenAI.' }
    ],
    keywords: [
      ['relational tables', 'baris dan kolom baku', 'Structured data'],
      ['scanned PDF discharge notes and recorded doctor voice memos', 'dokumen dan audio tanpa skema tabel', 'Unstructured data']
    ],
    tip: {
      en: 'Tables/ERP/CRM = structured data; PDFs, emails, audio, images = unstructured data.',
      id: 'Tabel/ERP/CRM = structured data; PDF, email, audio, gambar = unstructured data.'
    }
  },
  {
    id: 'aib-d1-04',
    domain: 1,
    task: '1.1',
    q: {
      en: 'A telecommunications company wants to launch an AI churn-prediction initiative immediately, even though customer records across regional branches contain duplicate accounts, outdated cancellation dates, and missing plan details. What is the biggest business risk of proceeding without addressing data quality first?',
      id: 'Sebuah perusahaan telekomunikasi ingin segera meluncurkan inisiatif AI prediksi churn, padahal data pelanggan lintas cabang berisi akun duplikat, tanggal pembatalan usang, dan detail paket yang kosong. Apa risiko bisnis terbesar jika tetap jalan tanpa membenahi kualitas data lebih dulu?'
    },
    options: [
      { en: 'The cloud provider will refuse to bill the company for compute usage until all spreadsheets are cleaned.', id: 'Penyedia cloud akan menolak menagih biaya komputasi sampai seluruh spreadsheet dibersihkan.' },
      { en: 'The AI model will automatically invent accurate customer contracts to fill every missing field without affecting reliability.', id: 'Model AI akan otomatis mengarang kontrak pelanggan yang akurat untuk mengisi kolom kosong tanpa memengaruhi keandalan.' },
      { en: 'Data quality only affects rule-based software, whereas ML models naturally ignore duplicate and outdated records.', id: 'Kualitas data hanya memengaruhi software rule-based, sedangkan model ML secara alami mengabaikan data duplikat dan usang.' },
      { en: 'Poor data quality will produce inaccurate churn predictions, causing wasted retention spend and eroding leadership trust in AI.', id: 'Kualitas data yang buruk akan menghasilkan prediksi churn tidak akurat, memboroskan anggaran retensi, dan menggerus kepercayaan pimpinan pada AI.' }
    ],
    answer: 3,
    why: {
      en: 'AI models learn directly from the data they receive ("garbage in, garbage out"). Duplicate, missing, and outdated records distort predictions, waste retention discounts on the wrong customers, and undermine executive confidence.',
      id: 'Model AI belajar langsung dari data yang diterimanya ("garbage in, garbage out"). Data duplikat, kosong, dan usang merusak akurasi prediksi, memboroskan promo retensi ke pelanggan yang salah, dan menurunkan kepercayaan pimpinan.'
    },
    wrong: [
      { en: 'Cloud billing occurs regardless of data cleanliness; poor data simply means paying to produce unreliable outputs.', id: 'Tagihan cloud tetap berjalan meski data kotor; data buruk justru membuat perusahaan membayar untuk hasil yang tidak andal.' },
      { en: 'Models cannot magically verify real customer contracts; guessing missing facts causes misleading outputs.', id: 'Model tidak bisa memverifikasi kontrak pelanggan secara ajaib; menebak data kosong justru menghasilkan output menyesatkan.' },
      { en: 'ML models are highly sensitive to noisy, duplicate, and stale inputs because those patterns skew what the model learns.', id: 'Model ML sangat sensitif terhadap data duplikat dan usang karena pola yang keliru akan membelokkan hasil belajarnya.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['duplicate accounts, outdated cancellation dates, and missing plan details', 'masalah kualitas data', 'Garbage in, garbage out'],
      ['data quality', 'akurasi & kelengkapan data', 'Fondasi utama keandalan output AI']
    ],
    tip: {
      en: 'Dirty data = unreliable AI outputs and wasted budget. Fix data quality before scaling AI.',
      id: 'Data kotor = output AI meleset & anggaran terbuang. Bereskan kualitas data sebelum scaling AI.'
    }
  },
  {
    id: 'aib-d1-05',
    domain: 1,
    task: '1.1',
    q: {
      en: 'A financial services firm plans to train a loan-screening AI model using 15 years of historical approval records. A compliance leader warns that older records reflect outdated manual lending practices that disadvantaged certain neighborhoods. What core AI training concept explains this risk?',
      id: 'Sebuah perusahaan jasa keuangan berencana melatih model AI penyaringan pinjaman memakai data persetujuan historis 15 tahun terakhir. Pemimpin compliance memperingatkan bahwa catatan lama mencerminkan praktik manual usang yang merugikan wilayah tertentu. Konsep inti training AI mana yang menjelaskan risiko ini?'
    },
    options: [
      { en: 'Models trained on historical data learn and perpetuate patterns embedded in that past data, including historical bias.', id: 'Model yang dilatih dengan data historis akan mempelajari dan meneruskan pola yang tertanam di data masa lalu tersebut, termasuk bias historis.' },
      { en: 'Longer historical spans automatically erase past bias because older records cancel out newer ones.', id: 'Rentang data historis yang lebih panjang otomatis menghapus bias masa lalu karena catatan lama saling meniadakan dengan catatan baru.' },
      { en: 'Historical data is only used during inference, so past lending patterns cannot affect the trained model.', id: 'Data historis hanya dipakai saat inference, sehingga pola pinjaman masa lalu tidak dapat memengaruhi model terlatih.' },
      { en: 'Using an AI algorithm removes human judgment completely, guaranteeing neutral lending decisions regardless of training data.', id: 'Memakai algoritma AI menghapus penilaian manusia sepenuhnya, sehingga menjamin keputusan pinjaman selalu netral apa pun data latihnya.' }
    ],
    answer: 0,
    why: {
      en: 'Training teaches a model to replicate statistical relationships present in historical data. If past decisions were biased or outdated, the trained model will inherit and scale those same disparities unless the data is audited and mitigated.',
      id: 'Proses training mengajarkan model meniru hubungan statistik yang ada di data historis. Jika keputusan masa lalu bias atau usang, model akan mewarisi dan memperbesar ketimpangan itu kecuali datanya diaudit dan dimitigasi.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'Adding more biased historical years reinforces systematic patterns rather than canceling them out.', id: 'Menambah lebih banyak tahun data yang bias justru memperkuat pola sistematis tersebut, bukan menghapusnya.' },
      { en: 'Historical records are used during training to shape the model parameters, directly affecting future predictions.', id: 'Data historis digunakan saat training untuk membentuk model, sehingga langsung memengaruhi prediksi ke depan.' },
      { en: 'Algorithms are not inherently neutral; they reflect the patterns and skew present in their training data.', id: 'Algoritma tidak otomatis netral; hasilnya mencerminkan pola dan ketimpangan yang ada pada data latihnya.' }
    ],
    keywords: [
      ['15 years of historical approval records', 'training dari data historis', 'Model mempelajari pola masa lalu'],
      ['outdated manual lending practices', 'bias historis dalam data', 'Risiko bias terulang di skala besar']
    ],
    tip: {
      en: 'Training on historical data reproduces historical patterns—including past bias.',
      id: 'Training dari data historis akan mengulang pola masa lalu—termasuk bias historis.'
    }
  },
  {
    id: 'aib-d1-06',
    domain: 1,
    task: '1.1',
    q: {
      en: 'A multinational enterprise wants an internationally recognized, certifiable management system standard to establish, implement, and continually improve its organizational AI governance processes. Which standard directly fits this goal?',
      id: 'Sebuah perusahaan multinasional menginginkan standar sistem manajemen internasional yang dapat disertifikasi untuk membangun, menerapkan, dan meningkatkan tata kelola AI organisasinya secara berkelanjutan. Standar mana yang paling tepat?'
    },
    options: [
      { en: 'ISO/IEC 23053', id: 'ISO/IEC 23053' },
      { en: 'ISO/IEC 42001', id: 'ISO/IEC 42001' },
      { en: 'ISO/IEC 22989', id: 'ISO/IEC 22989' },
      { en: 'AWS Pricing Calculator', id: 'AWS Pricing Calculator' }
    ],
    answer: 1,
    why: {
      en: 'ISO/IEC 42001 is the international certifiable standard for an AI Management System (AIMS), giving enterprises a structured governance system for managing AI responsibly.',
      id: 'ISO/IEC 42001 adalah standar internasional untuk AI Management System (AIMS) yang dapat disertifikasi, memberi perusahaan sistem tata kelola terstruktur untuk mengelola AI secara bertanggung jawab.'
    },
    wrong: [
      { en: 'ISO/IEC 23053 provides a framework for AI systems using machine learning rather than a certifiable organizational management system standard.', id: 'ISO/IEC 23053 menyediakan kerangka kerja sistem AI berbasis machine learning, bukan standar sistem manajemen organisasi yang disertifikasi.' },
      { en: '', id: '' },
      { en: 'ISO/IEC 22989 covers AI concepts and terminology rather than a certifiable AI management system.', id: 'ISO/IEC 22989 berfokus pada konsep dan terminologi AI, bukan sistem manajemen AI yang dapat disertifikasi.' },
      { en: 'AWS Pricing Calculator is a cloud cost estimation tool, not an international AI governance standard.', id: 'AWS Pricing Calculator adalah alat estimasi biaya cloud, bukan standar tata kelola AI internasional.' }
    ],
    keywords: [
      ['certifiable management system standard', 'standar AIMS yang bisa disertifikasi', 'ISO/IEC 42001'],
      ['organizational AI governance', 'sistem manajemen tata kelola AI', 'AI Management System (AIMS)']
    ],
    tip: {
      en: 'ISO/IEC 42001 = certifiable AI Management System (AIMS); ISO/IEC 23053 = framework for ML-based AI systems; ISO/IEC 22989 = AI terminology.',
      id: 'ISO/IEC 42001 = AIMS certifiable; ISO/IEC 23053 = framework sistem AI berbasis ML; ISO/IEC 22989 = terminologi AI.'
    }
  },
  {
    id: 'aib-d1-07',
    domain: 1,
    task: '1.1',
    q: {
      en: 'A business strategist is reviewing international AI standards with an operations team that specifically deploys machine learning systems. The team needs a global framework explaining the generic components and lifecycle of AI systems using machine learning. Which standard is specifically designed for this?',
      id: 'Seorang business strategist meninjau standar AI internasional bersama tim operasional yang khusus menerapkan sistem machine learning. Tim membutuhkan kerangka kerja global yang menjelaskan komponen umum dan siklus hidup sistem AI berbasis machine learning. Standar mana yang dirancang khusus untuk ini?'
    },
    options: [
      { en: 'AWS Cost Explorer', id: 'AWS Cost Explorer' },
      { en: 'ISO/IEC 42001 exclusively for billing reconciliation', id: 'ISO/IEC 42001 khusus untuk rekonsiliasi tagihan' },
      { en: 'ISO/IEC 23053', id: 'ISO/IEC 23053' },
      { en: 'A company-specific informal glossary with no external alignment', id: 'Glosarium informal internal perusahaan tanpa keselarasan eksternal' }
    ],
    answer: 2,
    why: {
      en: 'ISO/IEC 23053 establishes an international framework for AI systems using machine learning, helping teams share a common understanding of ML components and processes.',
      id: 'ISO/IEC 23053 menetapkan kerangka kerja internasional untuk sistem AI yang menggunakan machine learning, membantu tim menyamakan pemahaman atas komponen dan proses ML.'
    },
    wrong: [
      { en: 'AWS Cost Explorer tracks cloud spending and is not an international ML framework.', id: 'AWS Cost Explorer melacak pengeluaran cloud dan bukan kerangka kerja ML internasional.' },
      { en: 'ISO/IEC 42001 is an AI Management System (AIMS) standard, not a billing reconciliation standard or ML system architecture framework.', id: 'ISO/IEC 42001 adalah standar AI Management System (AIMS), bukan standar rekonsiliasi tagihan atau framework khusus komponen sistem ML.' },
      { en: '', id: '' },
      { en: 'An isolated informal glossary fails to align business teams with global vendors, partners, and regulators.', id: 'Glosarium informal internal tidak menyelaraskan bahasa tim dengan vendor global, mitra, dan regulator.' }
    ],
    keywords: [
      ['framework', 'kerangka kerja standar global', 'ISO/IEC 23053'],
      ['AI systems using machine learning', 'sistem AI berbasis ML', 'Fokus spesifik ISO/IEC 23053']
    ],
    tip: {
      en: 'Framework for AI systems using ML → ISO/IEC 23053.',
      id: 'Framework sistem AI yang memakai ML → ISO/IEC 23053.'
    }
  },
  {
    id: 'aib-d1-08',
    domain: 1,
    task: '1.1',
    q: {
      en: 'Executives, legal counsel, and technical vendors keep miscommunicating because each group defines terms like "model", "autonomy", and "AI system" differently. What is the main business benefit of adopting unified global AI vocabulary such as ISO/IEC 22989 alongside ISO/IEC 23053 and 42001?',
      id: 'Para eksekutif, tim legal, dan vendor teknis sering salah paham karena tiap pihak mendefinisikan istilah seperti "model", "autonomy", dan "AI system" secara berbeda. Apa manfaat bisnis utama mengadopsi kosakata AI global terpadu seperti ISO/IEC 22989 bersama ISO/IEC 23053 dan 42001?'
    },
    options: [
      { en: 'It eliminates the need to test AI models before launching them to customers.', id: 'Menghilangkan kebutuhan menguji model AI sebelum diluncurkan ke pelanggan.' },
      { en: 'It guarantees zero token charges when calling managed GenAI services.', id: 'Menjamin biaya token nol saat memanggil layanan GenAI terkelola.' },
      { en: 'It converts all unstructured company emails into structured SQL databases automatically.', id: 'Mengubah semua email perusahaan tidak terstruktur menjadi database SQL terstruktur secara otomatis.' },
      { en: 'It aligns business, legal, vendor, and regulatory stakeholders around shared definitions, reducing contract ambiguity and governance friction.', id: 'Menyelaraskan pemangku kepentingan bisnis, legal, vendor, dan regulator pada definisi bersama, sehingga mengurangi ambiguitas kontrak dan hambatan tata kelola.' }
    ],
    answer: 3,
    why: {
      en: 'Unified global standards like ISO/IEC 22989 (terminology), ISO/IEC 23053 (ML framework), and ISO/IEC 42001 (AIMS) create shared language across internal teams, vendors, and auditors, preventing costly misunderstandings in procurement and compliance.',
      id: 'Standar global terpadu seperti ISO/IEC 22989 (terminologi), ISO/IEC 23053 (framework ML), dan ISO/IEC 42001 (AIMS) menciptakan bahasa bersama lintas tim internal, vendor, dan auditor sehingga mencegah salah paham mahal dalam pengadaan dan kepatuhan.'
    },
    wrong: [
      { en: 'Shared terminology improves communication and governance clarity, but never replaces testing and validation.', id: 'Terminologi bersama memperbaiki komunikasi dan kejelasan tata kelola, tetapi tidak menggantikan pengujian dan validasi.' },
      { en: 'Standards do not change cloud service pricing.', id: 'Standar internasional tidak mengubah tarif layanan cloud.' },
      { en: 'Vocabulary standards guide human and governance alignment; they are not data conversion software.', id: 'Standar kosakata memandu keselarasan manusia dan tata kelola, bukan perangkat lunak konversi data.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['unified global AI vocabulary', 'kosakata AI global bersama', 'Menyamakan bahasa lintas fungsi & vendor'],
      ['ISO/IEC 22989', 'standar konsep & terminologi AI', 'Mendukung kejelasan kontrak & tata kelola']
    ],
    tip: {
      en: 'Unified ISO vocabulary removes ambiguity between business, legal, vendors, and regulators.',
      id: 'Kosakata ISO terpadu menghilangkan ambiguitas antara bisnis, legal, vendor, dan regulator.'
    }
  },
  {
    id: 'aib-d1-09',
    domain: 1,
    task: '1.1',
    q: {
      en: 'A marketing manager keeps referring to a purchased forecasting tool as "the algorithm", while the analytics lead calls the deployed artifact "the model". How should a strategist explain the distinction in plain business language?',
      id: 'Seorang manajer marketing terus menyebut alat proyeksi yang dibeli sebagai "algoritma", sementara ketua analitik menyebut artefak yang dijalankan sebagai "model". Bagaimana strategist menjelaskan perbedaannya dalam bahasa bisnis sederhana?'
    },
    options: [
      { en: 'An algorithm is the general learning method or recipe, whereas a model is the specific trained output created after running that algorithm on data.', id: 'Algoritma adalah metode atau resep belajarnya, sedangkan model adalah hasil terlatih spesifik yang tercipta setelah algoritma tersebut dijalankan pada data.' },
      { en: 'An algorithm only applies to Generative AI, whereas a model only applies to spreadsheet macros.', id: 'Algoritma hanya berlaku untuk Generative AI, sedangkan model hanya berlaku untuk makro spreadsheet.' },
      { en: 'An algorithm is the final customer prediction, whereas a model is the raw uncleaned dataset.', id: 'Algoritma adalah prediksi akhir pelanggan, sedangkan model adalah dataset mentah yang belum dibersihkan.' },
      { en: 'An algorithm is always owned by a cloud vendor, whereas a model is always built without historical data.', id: 'Algoritma selalu dimiliki vendor cloud, sedangkan model selalu dibuat tanpa data historis.' }
    ],
    answer: 0,
    why: {
      en: 'An algorithm defines the mathematical procedure for learning, while a model is the resulting trained artifact that captures patterns from data and generates predictions.',
      id: 'Algoritma mendefinisikan prosedur belajarnya, sedangkan model adalah artefak terlatih yang menangkap pola dari data dan menghasilkan prediksi.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'Both algorithms and models exist across traditional ML and Generative AI, not spreadsheets alone.', id: 'Algoritma dan model ada di traditional ML maupun Generative AI, bukan hanya makro spreadsheet.' },
      { en: 'Predictions are outputs produced by a model during inference, and raw datasets are inputs to training.', id: 'Prediksi adalah output model saat inference, sedangkan dataset mentah adalah input training.' },
      { en: 'Models require training data, and algorithms are mathematical techniques rather than exclusively vendor-owned assets.', id: 'Model membutuhkan data latih, dan algoritma adalah teknik matematis bukan aset eksklusif vendor cloud.' }
    ],
    keywords: [
      ['algorithm', 'resep / metode belajar', 'Aturan matematis untuk melatih'],
      ['model', 'hasil yang sudah dilatih', 'Artefak siap dipakai untuk prediksi']
    ],
    tip: {
      en: 'Algorithm = recipe; Model = baked cake trained on your data.',
      id: 'Algorithm = resep; Model = hasil jadi setelah dilatih dengan data.'
    }
  },
  {
    id: 'aib-d1-10',
    domain: 1,
    task: '1.1',
    q: {
      en: 'A logistics company wants to group 200,000 corporate shipping accounts into natural behavioral segments without having predefined labels for those segments, so sales reps can tailor service tiers. Which AI capability matches this business objective?',
      id: 'Sebuah perusahaan logistik ingin mengelompokkan 200.000 akun pengiriman korporat menjadi segmen perilaku alami tanpa label kategori yang ditentukan sebelumnya, agar tim sales bisa menyesuaikan paket layanan. Kapabilitas AI mana yang cocok dengan tujuan bisnis ini?'
    },
    options: [
      { en: 'Rule-based invoice validation', id: 'Validasi faktur berbasis aturan (rule-based)' },
      { en: 'Machine learning clustering to discover patterns in unlabeled customer data', id: 'Machine learning clustering untuk menemukan pola pada data pelanggan tanpa label' },
      { en: 'Generative AI image creation', id: 'Pembuatan gambar dengan Generative AI' },
      { en: 'Manual prompt engineering over one customer email at a time', id: 'Prompt engineering manual pada satu email pelanggan setiap kalinya' }
    ],
    answer: 1,
    why: {
      en: 'Clustering (an unsupervised ML technique) groups accounts with similar behaviors automatically when no predefined segment labels exist.',
      id: 'Clustering (teknik ML tanpa label) mengelompokkan akun dengan perilaku serupa secara otomatis ketika belum ada label segmen yang ditentukan sebelumnya.'
    },
    wrong: [
      { en: 'Rule-based validation enforces known fixed rules rather than discovering unknown customer segments.', id: 'Validasi rule-based menerapkan aturan tetap yang sudah diketahui, bukan menemukan segmen pelanggan baru.' },
      { en: '', id: '' },
      { en: 'Image generation creates visual assets and does not segment tabular shipping accounts.', id: 'Pembuatan gambar menghasilkan aset visual dan tidak mengelompokkan akun pengiriman tabular.' },
      { en: 'Prompting individual emails does not scale across 200,000 structured shipping accounts.', id: 'Prompting per email tidak berskala untuk 200.000 akun pengiriman terstruktur.' }
    ],
    keywords: [
      ['natural behavioral segments', 'pengelompokan alami', 'Clustering (Machine Learning)'],
      ['without having predefined labels', 'data tanpa label', 'Unsupervised ML']
    ],
    tip: {
      en: 'Group customers without predefined labels → ML clustering.',
      id: 'Kelompokkan pelanggan tanpa label awal → ML clustering.'
    }
  },
  {
    id: 'aib-d1-11',
    domain: 1,
    task: '1.1',
    q: {
      en: 'A board member asks why an enterprise should care about unstructured data when planning its AI roadmap. Which business rationale is strongest?',
      id: 'Seorang anggota dewan menanyakan mengapa perusahaan perlu peduli pada unstructured data saat menyusun peta jalan AI. Alasan bisnis mana yang paling kuat?'
    },
    options: [
      { en: 'Unstructured data is always cleaner and more standardized than ERP database tables.', id: 'Unstructured data selalu lebih bersih dan lebih terstandar dibanding tabel database ERP.' },
      { en: 'Unstructured data requires zero governance or privacy controls when fed into GenAI.', id: 'Unstructured data tidak memerlukan tata kelola atau kontrol privasi saat dimasukkan ke GenAI.' },
      { en: 'Most enterprise knowledge lives in unstructured formats like contracts, tickets, emails, and manuals, and GenAI enables teams to search, summarize, and extract value from it at scale.', id: 'Sebagian besar pengetahuan perusahaan tersimpan dalam format tidak terstruktur seperti kontrak, tiket, email, dan manual, dan GenAI memungkinkan tim mencari, meringkas, serta menggali nilainya dalam skala besar.' },
      { en: 'Unstructured data is the only data type supported by Amazon SageMaker AI.', id: 'Unstructured data adalah satu-satunya jenis data yang didukung Amazon SageMaker AI.' }
    ],
    answer: 2,
    why: {
      en: 'A huge share of organizational knowledge is locked inside documents, emails, and support transcripts. GenAI unlocks business value from unstructured data that traditional tabular tools struggled to analyze.',
      id: 'Porsi besar pengetahuan organisasi tersimpan di dokumen, email, dan transkrip layanan. GenAI membuka nilai bisnis dari unstructured data yang sebelumnya sulit dianalisis alat tabel tradisional.'
    },
    wrong: [
      { en: 'Unstructured data is typically noisier and less standardized than structured ERP tables.', id: 'Unstructured data biasanya lebih berantakan dan kurang terstandar dibanding tabel ERP terstruktur.' },
      { en: 'Unstructured documents often contain sensitive PII and confidential clauses, requiring strong governance and access controls.', id: 'Dokumen tidak terstruktur sering berisi PII sensitif dan klausul rahasia, sehingga tetap butuh tata kelola dan kontrol akses ketat.' },
      { en: '', id: '' },
      { en: 'Amazon SageMaker AI supports structured tabular data as well as unstructured text, image, and audio workloads.', id: 'Amazon SageMaker AI mendukung data tabular terstruktur maupun workload teks, gambar, dan audio tidak terstruktur.' }
    ],
    keywords: [
      ['unstructured data', 'dokumen, kontrak, email, tiket', 'Mayoritas pengetahuan perusahaan'],
      ['AI roadmap', 'peta jalan nilai bisnis AI', 'GenAI membuka nilai dari dokumen & teks bebas']
    ],
    tip: {
      en: 'Unstructured data holds most company knowledge (contracts, tickets, manuals) → prime territory for GenAI.',
      id: 'Unstructured data menyimpan mayoritas pengetahuan perusahaan → ladang utama nilai GenAI.'
    }
  },
  {
    id: 'aib-d1-12',
    domain: 1,
    task: '1.2',
    q: {
      en: 'A finance department processes vendor invoices where every purchase order above $10,000 must route to the VP of Finance and tax withholding follows fixed statutory percentages with zero tolerance for error. Which approach should the strategist recommend?',
      id: 'Departemen keuangan memproses faktur vendor di mana setiap purchase order di atas $10.000 wajib diteruskan ke VP Finance dan potongan pajak mengikuti tarif undang-undang tetap tanpa toleransi kesalahan. Pendekatan mana yang harus direkomendasikan strategist?'
    },
    options: [
      { en: 'Deploy a Generative AI chatbot to estimate tax withholding dynamically for each invoice.', id: 'Terapkan chatbot Generative AI untuk memperkirakan potongan pajak secara dinamis bagi tiap faktur.' },
      { en: 'Train a custom deep learning model from scratch to decide which invoices go to the VP.', id: 'Latih model deep learning kustom dari nol untuk memutuskan faktur mana yang dikirim ke VP.' },
      { en: 'Deploy autonomous AI agents with unrestricted payment authority to negotiate tax rates.', id: 'Terapkan AI agents otonom dengan wewenang pembayaran penuh untuk menegosiasikan tarif pajak.' },
      { en: 'Use rule-based automation because the business logic is explicit, stable, and requires 100% deterministic accuracy.', id: 'Gunakan rule-based automation karena logika bisnisnya eksplisit, stabil, dan menuntut akurasi deterministik 100%.' }
    ],
    answer: 3,
    why: {
      en: 'When thresholds and tax rules are well-defined, stable, and require exact deterministic results, rule-based automation is cheaper, faster, fully auditable, and avoids probabilistic AI errors.',
      id: 'Saat ambang batas dan aturan pajak sudah jelas, stabil, serta wajib 100% deterministik, rule-based automation jauh lebih murah, cepat, mudah diaudit, dan bebas risiko kesalahan probabilistik AI.'
    },
    wrong: [
      { en: 'GenAI is probabilistic and can miscalculate or hallucinate, making it inappropriate for exact statutory tax math.', id: 'GenAI bersifat probabilistik dan bisa salah hitung atau berhalusinasi, sehingga tidak tepat untuk hitungan pajak baku.' },
      { en: 'Training a custom model adds unnecessary cost and complexity for a simple threshold rule.', id: 'Melatih model kustom menambah biaya dan kerumitan yang tidak perlu untuk aturan ambang batas sederhana.' },
      { en: 'Tax rates are statutory and non-negotiable, and giving autonomous agents unrestricted payment power creates severe governance risk.', id: 'Tarif pajak bersifat baku sesuai hukum, dan memberi agent otonom wewenang bayar tanpa batas memicu risiko tata kelola berat.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['fixed statutory percentages', 'aturan baku & stabil', 'Cukup pakai rule-based automation'],
      ['zero tolerance for error', 'wajib 100% deterministik', 'AI tidak cocok untuk kalkulasi eksak']
    ],
    tip: {
      en: 'Clear if-then rules + zero error tolerance → Rule-based automation, not AI.',
      id: 'Aturan if-then jelas + toleransi error nol → Rule-based automation, bukan AI.'
    }
  },
  {
    id: 'aib-d1-13',
    domain: 1,
    task: '1.2',
    q: {
      en: 'A supply chain director wants an AI solution that does more than answer questions: when a port delay alert arrives, it should check inventory levels in the ERP, query alternative suppliers via API, draft a revised purchase order, and coordinate with a logistics scheduling bot for manager approval. Which AI solution type fits this description?',
      id: 'Seorang direktur rantai pasok menginginkan solusi AI yang lebih dari sekadar menjawab pertanyaan: saat alert keterlambatan pelabuhan masuk, sistem harus mengecek stok di ERP, menghubungi API pemasok alternatif, menyusun draf PO revisi, dan berkoordinasi dengan bot penjadwalan logistik untuk persetujuan manajer. Jenis solusi AI mana yang sesuai?'
    },
    options: [
      { en: 'AI agents with autonomy, tool use, and agent-to-agent orchestration', id: 'AI agents dengan otonomi, penggunaan tools/API, dan orkestrasi antar-agent' },
      { en: 'A static FAQ document search engine', id: 'Mesin pencari dokumen FAQ statis' },
      { en: 'A basic linear regression forecasting spreadsheet', id: 'Spreadsheet proyeksi regresi linear dasar' },
      { en: 'A standalone single-turn text summarizer with no external integrations', id: 'Peringkas teks satu langkah tanpa integrasi sistem eksternal' }
    ],
    answer: 0,
    why: {
      en: 'AI agents go beyond single-turn Q&A by planning multi-step workflows autonomously, invoking external tools/APIs (ERP, supplier APIs), and coordinating across specialized agents under governance guardrails.',
      id: 'AI agents melampaui tanya-jawab satu putaran dengan merencanakan alur multi-langkah secara otonom, memanggil tools/API eksternal (ERP, API pemasok), dan berkoordinasi antar-agent spesialis di bawah pengawasan tata kelola.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'A static FAQ search engine only retrieves text and cannot execute multi-step actions across ERP and supplier APIs.', id: 'Mesin pencari FAQ statis hanya menampilkan teks dan tidak dapat mengeksekusi aksi multi-langkah lintas ERP dan API pemasok.' },
      { en: 'Regression forecasts a number and cannot draft purchase orders or orchestrate system actions.', id: 'Regresi hanya memprediksi angka dan tidak bisa menyusun PO atau mengorkestrasi aksi sistem.' },
      { en: 'A standalone summarizer lacks tool use, autonomy, and multi-agent coordination.', id: 'Peringkas teks berdiri sendiri tidak memiliki kemampuan tool use, otonomi, maupun koordinasi multi-agent.' }
    ],
    keywords: [
      ['query alternative suppliers via API', 'memanggil tools & sistem eksternal', 'Ciri khas AI agents (tool use)'],
      ['coordinate with a logistics scheduling bot', 'kolaborasi antar-agent', 'Agent-to-agent & orchestration']
    ],
    tip: {
      en: 'Autonomy + multi-step planning + tool/API calls + agent-to-agent coordination → AI Agents.',
      id: 'Otonomi + rencana multi-langkah + panggil tools/API + koordinasi antar-agent → AI Agents.'
    }
  },
  {
    id: 'aib-d1-14',
    domain: 1,
    task: '1.2',
    q: {
      en: 'Six months after launching an e-commerce demand forecasting model, store managers notice prediction errors steadily rising after a sudden shift in consumer buying habits and new product categories. What phenomenon explains this degradation, and what should leadership prioritize?',
      id: 'Enam bulan setelah meluncurkan model proyeksi permintaan e-commerce, manajer toko melihat kesalahan prediksi terus meningkat setelah perubahan mendadak kebiasaan belanja konsumen dan masuknya kategori produk baru. Fenomena apa yang menjelaskan penurunan ini, dan apa prioritas pimpinan?'
    },
    options: [
      { en: 'Context window overflow; leadership should simply shorten product names.', id: 'Context window overflow; pimpinan cukup memendekkan nama produk.' },
      { en: 'Data drift and model drift; leadership should maintain ongoing monitoring and scheduled model updates or retraining.', id: 'Data drift dan model drift; pimpinan harus menjaga monitoring berkelanjutan serta pembaruan atau pelatihan ulang model secara berkala.' },
      { en: 'Shadow AI; leadership should cancel all cloud billing alerts immediately.', id: 'Shadow AI; pimpinan harus segera membatalkan semua peringatan tagihan cloud.' },
      { en: 'Fixed rule corruption; once an AI model passes initial testing, its accuracy cannot change over time.', id: 'Kerusakan aturan tetap; begitu model AI lolos uji awal, akurasinya tidak mungkin berubah seiring waktu.' }
    ],
    answer: 1,
    why: {
      en: 'When real-world inputs and customer behavior diverge from training data (data drift / model drift), accuracy degrades. Ongoing production monitoring and periodic updates are essential to sustain value.',
      id: 'Ketika input dunia nyata dan perilaku pelanggan bergeser dari data latih (data drift / model drift), akurasi menurun. Monitoring produksi berkelanjutan dan pembaruan berkala wajib dilakukan agar nilai bisnis terjaga.'
    },
    wrong: [
      { en: 'Context windows apply to LLM prompt length, not six-month shifts in demand forecasting patterns.', id: 'Context window berlaku pada panjang prompt LLM, bukan pergeseran pola permintaan selama enam bulan.' },
      { en: '', id: '' },
      { en: 'Shadow AI refers to unapproved employee tool usage, not declining forecasting accuracy from market shifts.', id: 'Shadow AI adalah pemakaian alat AI tanpa izin oleh karyawan, bukan penurunan akurasi proyeksi akibat pergeseran pasar.' },
      { en: 'AI models are not static; their performance naturally drifts as real-world conditions evolve.', id: 'Model AI tidak statis; performanya secara alami mengalami drift saat kondisi dunia nyata berubah.' }
    ],
    keywords: [
      ['sudden shift in consumer buying habits', 'pergeseran input & pola nyata', 'Data drift & model drift'],
      ['prediction errors steadily rising', 'penurunan performa pasca-rilis', 'Butuh ongoing monitoring & update berkala']
    ],
    tip: {
      en: 'Real-world inputs/patterns change after launch → data/model drift → ongoing monitoring & updates.',
      id: 'Input/pola dunia nyata berubah pasca-launch → data/model drift → monitoring & update berkelanjutan.'
    }
  },
  {
    id: 'aib-d1-15',
    domain: 1,
    task: '1.2',
    q: {
      en: 'An internal survey reveals that 40% of sales and legal staff paste confidential client drafts into free public GenAI websites because they want to work faster. What risk is the company facing, and what is the most effective leadership response?',
      id: 'Survei internal mengungkap 40% staf sales dan legal menempelkan draf klien rahasia ke situs GenAI publik gratis agar kerja lebih cepat. Risiko apa yang dihadapi perusahaan, dan respons kepemimpinan mana yang paling efektif?'
    },
    options: [
      { en: 'Model drift; double the marketing team budget for external social media ads.', id: 'Model drift; gandakan anggaran tim marketing untuk iklan media sosial.' },
      { en: 'Fine-tuning failure; force all staff to write their own Python scripts instead of using web tools.', id: 'Kegagalan fine-tuning; paksa seluruh staf menulis skrip Python sendiri alih-alih memakai alat web.' },
      { en: 'Shadow AI; establish a transparent tool classification policy (approved, under evaluation, blocked), communicate clear guidelines, and provide a secure approved enterprise AI assistant.', id: 'Shadow AI; tetapkan kebijakan klasifikasi alat AI yang transparan (approved, under evaluation, blocked), sosialisasikan panduan jelas, dan sediakan enterprise AI assistant internal yang aman dan disetujui.' },
      { en: 'Data silos; publish all confidential client contracts publicly so public AI websites can index them consistently.', id: 'Data silos; publikasikan semua kontrak klien rahasia ke publik agar situs AI publik dapat mengindeksnya secara konsisten.' }
    ],
    answer: 2,
    why: {
      en: 'Employees using unapproved AI tools is Shadow AI, creating severe confidentiality and compliance risks. Clear classification (approved, under evaluation, blocked) paired with a safe approved internal alternative solves both security and productivity needs.',
      id: 'Karyawan memakai alat AI tanpa persetujuan adalah Shadow AI yang memicu risiko kebocoran rahasia dan kepatuhan. Klasifikasi transparan (approved, under evaluation, blocked) disertai alternatif internal yang aman menjawab kebutuhan keamanan sekaligus produktivitas.'
    },
    wrong: [
      { en: 'Model drift describes declining model accuracy over time, not unauthorized employee use of public AI sites.', id: 'Model drift adalah penurunan akurasi model seiring waktu, bukan pemakaian situs AI publik tanpa izin.' },
      { en: 'Expecting non-technical sales and legal teams to write Python scripts is unrealistic and drives even more shadow AI.', id: 'Mengharapkan tim sales dan legal non-teknis menulis skrip Python tidak realistis dan justru memicu lebih banyak shadow AI.' },
      { en: '', id: '' },
      { en: 'Publishing confidential contracts would cause a catastrophic privacy and legal breach.', id: 'Mempublikasikan kontrak rahasia akan menimbulkan pelanggaran privasi dan hukum yang fatal.' }
    ],
    keywords: [
      ['free public GenAI websites', 'alat AI tanpa persetujuan IT/legal', 'Shadow AI'],
      ['confidential client drafts', 'data rahasia klien ditempel ke alat publik', 'Risiko kebocoran → buat klasifikasi alat & alternatif aman']
    ],
    tip: {
      en: 'Employees using unapproved AI tools = Shadow AI → classify tools (Approved/Under Evaluation/Blocked) + offer a safe approved option.',
      id: 'Karyawan pakai AI tak resmi = Shadow AI → klasifikasi alat (Approved/Under Evaluation/Blocked) + sediakan alternatif aman.'
    }
  },
  {
    id: 'aib-d1-16',
    domain: 1,
    task: '1.2',
    q: {
      en: 'A healthcare insurer wants to compare data drift versus model drift so operational leaders know what their monitoring dashboards are flagging. Which distinction is correct?',
      id: 'Sebuah perusahaan asuransi kesehatan ingin membedakan data drift dan model drift agar pimpinan operasional paham apa yang ditandai dashboard monitoring mereka. Perbedaan mana yang benar?'
    },
    options: [
      { en: 'Data drift only happens in Generative AI, while model drift only happens in rule-based automation.', id: 'Data drift hanya terjadi di Generative AI, sedangkan model drift hanya terjadi di rule-based automation.' },
      { en: 'Data drift means cloud storage ran out of disk space, while model drift means an employee forgot their login password.', id: 'Data drift berarti penyimpanan cloud kehabisan ruang disk, sedangkan model drift berarti karyawan lupa kata sandi login.' },
      { en: 'Data drift and model drift are one-time setup errors that cannot recur once the system launches.', id: 'Data drift dan model drift adalah kesalahan konfigurasi satu kali yang tidak bisa terulang setelah sistem diluncurkan.' },
      { en: 'Data drift occurs when the statistical profile of incoming input data shifts from training data, while model drift occurs when the relationship between inputs and correct outcomes changes, reducing predictive performance.', id: 'Data drift terjadi saat profil statistik data input yang masuk bergeser dari data latih, sedangkan model drift terjadi saat hubungan antara input dan hasil yang benar berubah sehingga performa prediksi menurun.' }
    ],
    answer: 3,
    why: {
      en: 'Data drift tracks changes in incoming input distributions (e.g., new demographics or claim formats), whereas model drift (concept drift) tracks shifts in the underlying pattern linking inputs to real outcomes, both requiring monitoring.',
      id: 'Data drift memantau pergeseran distribusi data input masuk (mis. demografi atau format klaim baru), sedangkan model drift (concept drift) memantau perubahan hubungan antara input dan hasil sebenarnya; keduanya membutuhkan monitoring rutin.'
    },
    wrong: [
      { en: 'Rule-based automation does not experience ML model drift, and data drift affects traditional ML as well as GenAI pipelines.', id: 'Rule-based automation tidak mengalami ML model drift, dan data drift memengaruhi traditional ML maupun pipeline GenAI.' },
      { en: 'Storage limits and login issues are basic IT operational incidents, not statistical drift.', id: 'Kapasitas disk dan masalah login adalah insiden IT dasar, bukan drift statistik.' },
      { en: 'Drift emerges over time after launch as markets, customers, and environments evolve.', id: 'Drift muncul seiring waktu pasca-launch ketika pasar, pelanggan, dan lingkungan berubah.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['data drift', 'distribusi input masuk bergeser', 'Perubahan profil data dunia nyata'],
      ['model drift', 'hubungan input–output berubah', 'Akurasi prediksi menurun di produksi']
    ],
    tip: {
      en: 'Data drift = incoming input profile shifts; Model drift = input-to-outcome relationship shifts and accuracy drops.',
      id: 'Data drift = profil input bergeser; Model drift = pola hubungan input–hasil berubah & akurasi turun.'
    }
  },
  {
    id: 'aib-d1-17',
    domain: 1,
    task: '1.2',
    q: {
      en: 'An operations leader evaluates two vendors proposing AI agents to handle refund approvals. Why should the leader examine orchestration strategies and guardrails before approving autonomous agents?',
      id: 'Seorang pemimpin operasional mengevaluasi dua vendor yang menawarkan AI agents untuk menangani persetujuan pengembalian dana (refund). Mengapa pimpinan harus meninjau strategi orkestrasi dan guardrails sebelum menyetujui agent otonom?'
    },
    options: [
      { en: 'Because autonomous agents can take real actions across business systems, clear orchestration limits and human escalation guardrails prevent costly unauthorized refunds or cascading errors.', id: 'Karena agent otonom dapat mengambil tindakan nyata di sistem bisnis, batas orkestrasi yang jelas dan guardrails eskalasi manusia mencegah refund tak sah yang mahal atau kesalahan berantai.' },
      { en: 'Because AI agents can only operate when disconnected from all internal tools and APIs.', id: 'Karena AI agents hanya dapat beroperasi jika diputus dari semua tools dan API internal.' },
      { en: 'Because orchestration strategies eliminate the need for any corporate refund policy.', id: 'Karena strategi orkestrasi menghilangkan kebutuhan akan kebijakan refund perusahaan.' },
      { en: 'Because AI agents never make mistakes once granted access to payment systems.', id: 'Karena AI agents tidak pernah berbuat salah begitu diberi akses ke sistem pembayaran.' }
    ],
    answer: 0,
    why: {
      en: 'Because AI agents act autonomously and call real business tools, defining orchestration boundaries, approval thresholds, and guardrails is essential to prevent financial loss and compliance failures.',
      id: 'Karena AI agents bertindak otonom dan memanggil sistem bisnis nyata, penetapan batas orkestrasi, ambang persetujuan, dan guardrails sangat penting untuk mencegah kerugian finansial dan pelanggaran kepatuhan.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'Tool use is a core capability of AI agents; the goal is controlled, least-privilege access rather than zero integration.', id: 'Penggunaan tools adalah kapabilitas inti AI agents; tujuannya adalah akses terkontrol least-privilege, bukan tanpa integrasi.' },
      { en: 'Agents must enforce corporate refund policies rather than replace them.', id: 'Agent justru harus menegakkan kebijakan refund perusahaan, bukan menggantikannya.' },
      { en: 'Agents remain probabilistic systems that can misinterpret edge cases, so safeguards and oversight are critical.', id: 'Agent tetap sistem probabilistik yang dapat salah menafsirkan kasus khusus, sehingga pagar pengaman dan pengawasan sangat penting.' }
    ],
    keywords: [
      ['AI agents', 'sistem otonom pemanggil tools', 'Dampak langsung pada sistem bisnis'],
      ['orchestration strategies and guardrails', 'batas koordinasi & pagar pengaman', 'Cegah aksi tak sah & kesalahan berantai']
    ],
    tip: {
      en: 'Greater agent autonomy requires stronger orchestration boundaries, guardrails, and escalation limits.',
      id: 'Makin tinggi otonomi agent, makin wajib batas orkestrasi, guardrails, dan ambang eskalasi manusia.'
    }
  },
  {
    id: 'aib-d1-18',
    domain: 1,
    task: '1.2',
    q: {
      en: 'A customer service team wants to classify 50,000 incoming support tickets daily into 12 billing and technical categories with high speed and predictable cost, using years of accurately labeled ticket history. Which solution type is the most practical starting point?',
      id: 'Tim layanan pelanggan ingin mengklasifikasikan 50.000 tiket masuk per hari ke dalam 12 kategori tagihan dan teknis secara cepat dan berbiaya terprediksi, dengan memanfaatkan data riwayat tiket berlabel akurat bertahun-tahun. Jenis solusi mana yang paling praktis sebagai titik awal?'
    },
    options: [
      { en: 'Multi-agent autonomous orchestration with full billing database write access', id: 'Orkestrasi multi-agent otonom dengan akses tulis penuh ke database tagihan' },
      { en: 'Traditional machine learning classification trained on the labeled historical tickets', id: 'Klasifikasi traditional machine learning yang dilatih dengan tiket historis berlabel' },
      { en: 'Manual human sorting without any automation', id: 'Penyortiran manual oleh manusia tanpa otomasi apa pun' },
      { en: 'Image-generation GenAI models', id: 'Model GenAI pembuat gambar' }
    ],
    answer: 1,
    why: {
      en: 'High-volume classification into fixed categories with abundant labeled historical data is a classic strength of traditional ML: fast, accurate, cost-efficient, and predictable.',
      id: 'Klasifikasi volume besar ke kategori tetap dengan data historis berlabel melimpah adalah keunggulan klasik traditional ML: cepat, akurat, hemat biaya, dan terprediksi.'
    },
    wrong: [
      { en: 'Autonomous multi-agent orchestration with write access is overkill and introduces unnecessary risk for simple ticket routing.', id: 'Orkestrasi multi-agent otonom dengan akses tulis berlebihan dan menambah risiko tak perlu untuk sekadar routing tiket.' },
      { en: '', id: '' },
      { en: 'Manual sorting of 50,000 tickets daily is slow, expensive, and fails to leverage existing labeled data.', id: 'Menyortir manual 50.000 tiket per hari lambat, mahal, dan menyia-nyiakan data berlabel yang sudah ada.' },
      { en: 'Image-generation models create visuals and do not classify support tickets.', id: 'Model pembuat gambar menghasilkan visual dan tidak mengklasifikasikan tiket dukungan.' }
    ],
    keywords: [
      ['50,000 incoming support tickets daily into 12', 'klasifikasi volume besar ke kategori tetap', 'Traditional ML classification'],
      ['accurately labeled ticket history', 'data historis berlabel kuat', 'Cepat & hemat biaya dengan ML']
    ],
    tip: {
      en: 'High-volume fixed-category classification + strong labeled history → Traditional ML.',
      id: 'Klasifikasi volume besar kategori tetap + data berlabel kuat → Traditional ML.'
    }
  },
  {
    id: 'aib-d1-19',
    domain: 1,
    task: '1.2',
    q: {
      en: 'A company completely bans all AI tools with a one-sentence memo, without offering approved alternatives or a review path for new tools. Six months later, an audit discovers widespread undisclosed AI use across departments. Why did the blanket ban backfire?',
      id: 'Sebuah perusahaan melarang total semua alat AI lewat memo satu kalimat tanpa menyediakan alternatif resmi maupun jalur tinjauan alat baru. Enam bulan kemudian, audit menemukan pemakaian AI diam-diam meluas di berbagai departemen. Mengapa larangan total itu menjadi bumerang?'
    },
    options: [
      { en: 'Because banning AI tools causes traditional databases to suffer from token limits.', id: 'Karena melarang alat AI menyebabkan database tradisional mengalami batas token.' },
      { en: 'Because employees only adopt AI when software engineers force them to.', id: 'Karena karyawan hanya mengadopsi AI bila dipaksa oleh software engineer.' },
      { en: 'Because blanket bans without approved tools or a transparent evaluation process push productivity demand underground, fueling shadow AI instead of governing it.', id: 'Karena larangan total tanpa alat resmi maupun proses evaluasi transparan mendorong kebutuhan produktivitas ke jalur tersembunyi, sehingga justru memicu shadow AI alih-alih mengendalikannya.' },
      { en: 'Because shadow AI is strictly a hardware failure unrelated to organizational policies.', id: 'Karena shadow AI murni kegagalan perangkat keras yang tidak terkait kebijakan organisasi.' }
    ],
    answer: 2,
    why: {
      en: 'When employees see clear productivity gains from AI but have no approved options or review process, blanket bans push usage underground (Shadow AI). Transparent tool classification (approved, under evaluation, blocked) plus safe alternatives brings usage into governed channels.',
      id: 'Saat karyawan merasakan manfaat produktivitas AI tetapi tidak diberi opsi resmi atau jalur evaluasi, larangan total mendorong pemakaian diam-diam (Shadow AI). Klasifikasi transparan (approved, under evaluation, blocked) ditambah alternatif aman mengarahkan pemakaian ke jalur terkelola.'
    },
    wrong: [
      { en: 'Traditional databases do not have LLM token limits.', id: 'Database tradisional tidak memiliki batas token LLM.' },
      { en: 'Business users frequently adopt public AI tools on their own when seeking faster ways to work.', id: 'Pengguna bisnis justru sering mengadopsi alat AI publik secara mandiri demi bekerja lebih cepat.' },
      { en: '', id: '' },
      { en: 'Shadow AI is a governance and people/policy challenge, not a hardware failure.', id: 'Shadow AI adalah tantangan tata kelola dan kebijakan/SDM, bukan kegagalan perangkat keras.' }
    ],
    keywords: [
      ['blanket ban', 'larangan total tanpa alternatif', 'Mendorong pemakaian diam-diam'],
      ['undisclosed AI use', 'pemakaian AI tanpa izin', 'Shadow AI butuh klasifikasi & alternatif aman']
    ],
    tip: {
      en: 'Blanket bans fuel Shadow AI → replace with transparent Approved / Under Evaluation / Blocked lists + safe internal tools.',
      id: 'Larangan total memicu Shadow AI → ganti dengan daftar Approved / Under Evaluation / Blocked + alat internal aman.'
    }
  },
  {
    id: 'aib-d1-20',
    domain: 1,
    task: '1.2',
    q: {
      en: 'A bank builds a simple workflow that checks whether a wire transfer request is missing a mandatory account number or exceeds the daily limit, and rejects incomplete forms immediately. A consultant pitches replacing this check with a large generative AI model. What should the AI Business Strategist advise?',
      id: 'Sebuah bank memiliki alur sederhana yang mengecek apakah formulir transfer dana kehilangan nomor rekening wajib atau melebihi limit harian, lalu langsung menolak formulir tidak lengkap. Seorang konsultan menawarkan menggantinya dengan model GenAI besar. Apa saran AI Business Strategist?'
    },
    options: [
      { en: 'Adopt the GenAI model immediately because larger models always deliver higher business ROI.', id: 'Adopsi model GenAI segera karena model lebih besar selalu memberi ROI bisnis lebih tinggi.' },
      { en: 'Fine-tune a foundation model so it can eventually learn the bank daily transfer limit.', id: 'Fine-tune sebuah foundation model agar perlahan belajar batas transfer harian bank.' },
      { en: 'Deploy multiple collaborating AI agents to debate whether an account number is blank.', id: 'Terapkan beberapa AI agents yang berkolaborasi untuk mendiskusikan apakah nomor rekening kosong.' },
      { en: 'Keep rule-based automation because validating mandatory fields and numeric limits is deterministic, low-cost, and does not benefit from GenAI.', id: 'Pertahankan rule-based automation karena validasi kolom wajib dan batas angka bersifat deterministik, murah, dan tidak mendapat nilai tambah dari GenAI.' }
    ],
    answer: 3,
    why: {
      en: 'Checking mandatory fields and numeric caps is deterministic validation. Rule-based automation handles it reliably at minimal cost, whereas GenAI adds latency, token spend, and unnecessary nondeterminism.',
      id: 'Memeriksa kolom wajib dan batas angka adalah validasi deterministik. Rule-based automation menanganinya secara andal dengan biaya minimal, sedangkan GenAI menambah latensi, biaya token, dan ketidakpastian yang tidak perlu.'
    },
    wrong: [
      { en: 'Larger models add cost and complexity without improving simple deterministic validation.', id: 'Model lebih besar menambah biaya dan kerumitan tanpa meningkatkan validasi deterministik sederhana.' },
      { en: 'Fine-tuning is expensive and unsuitable for enforcing exact numeric thresholds that can change in a configuration table.', id: 'Fine-tuning mahal dan tidak cocok untuk menegakkan ambang angka eksak yang cukup disimpan di tabel konfigurasi.' },
      { en: 'Multi-agent systems are for complex multi-step workflows, not checking blank fields.', id: 'Sistem multi-agent untuk alur kerja kompleks multi-langkah, bukan sekadar mengecek kolom kosong.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['missing a mandatory account number or exceeds the daily limit', 'validasi deterministik sederhana', 'Rule-based automation'],
      ['replacing this check with a large generative AI model', 'over-engineering dengan AI', 'Tolak — pertahankan otomasi aturan']
    ],
    tip: {
      en: 'Never replace cheap deterministic validation with expensive GenAI.',
      id: 'Jangan ganti validasi deterministik murah dengan GenAI yang mahal dan tidak perlu.'
    }
  },
  {
    id: 'aib-d1-21',
    domain: 1,
    task: '1.2',
    q: {
      en: 'An enterprise IT governance committee publishes an internal portal listing every AI tool as "Approved", "Under Evaluation", or "Blocked", along with allowed data sensitivity levels for each. What is the primary strategic purpose of this classification?',
      id: 'Komite tata kelola IT perusahaan menerbitkan portal internal yang mencantumkan status tiap alat AI sebagai "Approved", "Under Evaluation", atau "Blocked", lengkap dengan tingkat sensitivitas data yang diizinkan. Apa tujuan strategis utama klasifikasi ini?'
    },
    options: [
      { en: 'Mitigate shadow AI risks while giving employees clear, transparent guidance on which tools they can safely use.', id: 'Memitigasi risiko shadow AI sekaligus memberi karyawan panduan jelas dan transparan mengenai alat mana yang aman digunakan.' },
      { en: 'Eliminate the need for model drift monitoring in production.', id: 'Menghilangkan kebutuhan pemantauan model drift di produksi.' },
      { en: 'Replace all vendor contracts and legal compliance reviews.', id: 'Menggantikan seluruh kontrak vendor dan tinjauan kepatuhan hukum.' },
      { en: 'Increase token consumption across all departments.', id: 'Meningkatkan konsumsi token di seluruh departemen.' }
    ],
    answer: 0,
    why: {
      en: 'Transparent classification (approved, under evaluation, blocked) directly curbs Shadow AI by removing ambiguity, directing staff toward vetted tools, and clarifying what data sensitivity is permissible.',
      id: 'Klasifikasi transparan (approved, under evaluation, blocked) langsung menekan Shadow AI dengan menghilangkan keraguan, mengarahkan staf ke alat terverifikasi, serta memperjelas batas sensitivitas data.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'Tool approval lists govern access and compliance, not statistical model performance monitoring.', id: 'Daftar persetujuan alat mengatur akses dan kepatuhan, bukan pemantauan performa statistik model.' },
      { en: 'Legal and vendor reviews feed into deciding whether a tool becomes Approved or Blocked; the list does not replace those reviews.', id: 'Tinjauan legal dan vendor justru menjadi dasar status Approved/Blocked, bukan digantikan oleh daftar itu.' },
      { en: 'The goal is safe, governed productivity rather than maximizing token spend.', id: 'Tujuannya adalah produktivitas yang aman dan terkelola, bukan memaksimalkan konsumsi token.' }
    ],
    keywords: [
      ['"Approved", "Under Evaluation", or "Blocked"', 'klasifikasi alat AI transparan', 'Kendali utama terhadap Shadow AI'],
      ['allowed data sensitivity levels', 'batas sensitivitas data', 'Mencegah kebocoran data rahasia']
    ],
    tip: {
      en: 'Approved / Under Evaluation / Blocked portal = transparent governance to mitigate Shadow AI.',
      id: 'Portal Approved / Under Evaluation / Blocked = tata kelola transparan untuk menekan Shadow AI.'
    }
  },
  {
    id: 'aib-d1-22',
    domain: 1,
    task: '1.3',
    q: {
      en: 'A sales team uses an approved GenAI assistant to summarize client meeting notes, but the outputs are overly long, miss action items, and vary wildly in structure. Before spending budget on custom model development, what should the business lead try first?',
      id: 'Tim sales memakai asisten GenAI resmi untuk meringkas catatan rapat klien, tetapi hasilnya terlalu panjang, melewatkan tindak lanjut, dan strukturnya berubah-ubah. Sebelum mengeluarkan anggaran untuk pengembangan model kustom, apa yang harus dicoba pemimpin bisnis terlebih dahulu?'
    },
    options: [
      { en: 'Train a new foundation model from scratch on past meeting transcripts.', id: 'Melatih foundation model baru dari nol memakai transkrip rapat lama.' },
      { en: 'Apply basic prompt engineering principles—specifying role, clear instructions, target structure, and a few sample outputs.', id: 'Menerapkan prinsip dasar prompt engineering—menentukan peran, instruksi jelas, format struktur target, dan beberapa contoh output.' },
      { en: 'Purchase dedicated Provisioned Throughput capacity immediately.', id: 'Langsung membeli kapasitas Provisioned Throughput terdedikasi.' },
      { en: 'Abandon GenAI completely and prohibit meeting summaries.', id: 'Meninggalkan GenAI sepenuhnya dan melarang ringkasan rapat.' }
    ],
    answer: 1,
    why: {
      en: 'Prompt engineering is the fastest, lowest-cost first step to control output length, tone, and format—by giving clear instructions, context, output schema, and examples before investing in heavier customization.',
      id: 'Prompt engineering adalah langkah pertama tercepat dan termurah untuk mengatur panjang, nada, dan format output—melalui instruksi jelas, konteks, format hasil, dan contoh sebelum berinvestasi di kustomisasi lebih berat.'
    },
    wrong: [
      { en: 'Training a foundation model from scratch is enormously expensive and completely unnecessary for formatting summaries.', id: 'Melatih foundation model dari nol sangat mahal dan sama sekali tidak perlu hanya untuk merapikan format ringkasan.' },
      { en: '', id: '' },
      { en: 'Provisioned Throughput buys dedicated compute capacity; it does not fix vague instructions or inconsistent summary structure.', id: 'Provisioned Throughput membeli kapasitas komputasi terdedikasi; tidak memperbaiki instruksi yang kabur atau format yang tidak konsisten.' },
      { en: 'Meeting summarization is a strong GenAI fit once prompts are structured properly.', id: 'Ringkasan rapat justru use case kuat GenAI begitu prompt-nya disusun dengan rapi.' }
    ],
    keywords: [
      ['overly long, miss action items, and vary wildly in structure', 'masalah instruksi & format output', 'Selesaikan dulu dengan Prompt Engineering'],
      ['before spending budget on custom model development', 'langkah pertama termurah & tercepat', 'Prompt engineering sebelum RAG/fine-tuning']
    ],
    tip: {
      en: 'Always start with Prompt Engineering (clear instructions + format + examples) before RAG or fine-tuning.',
      id: 'Selalu mulai dari Prompt Engineering (instruksi jelas + format + contoh) sebelum RAG atau fine-tuning.'
    }
  },
  {
    id: 'aib-d1-23',
    domain: 1,
    task: '1.3',
    q: {
      en: 'A legal operations manager pastes an entire 400-page merger binder into a single GenAI prompt and asks for every penalty clause. The assistant ignores the final 150 pages and gives an incomplete list. Which GenAI constraint caused this issue?',
      id: 'Seorang manajer operasional legal menempelkan seluruh berkas merger 400 halaman ke dalam satu prompt GenAI dan meminta daftar semua klausul penalti. Asisten mengabaikan 150 halaman terakhir dan memberi daftar tidak lengkap. Batasan GenAI mana yang menyebabkan masalah ini?'
    },
    options: [
      { en: 'Bias drift in historical training records', id: 'Bias drift pada catatan training historis' },
      { en: 'Insufficient rule-based automation thresholds', id: 'Ambang batas rule-based automation tidak cukup' },
      { en: 'Token limits and context window constraints', id: 'Batas token (token limits) dan keterbatasan context window' },
      { en: 'Lack of ISO/IEC 42001 certification', id: 'Tidak adanya sertifikasi ISO/IEC 42001' }
    ],
    answer: 2,
    why: {
      en: 'Every foundation model has a context window measured in tokens. Pasting 400 pages exceeds or crowds the context window, causing truncation or missed details—requiring chunking or RAG.',
      id: 'Setiap foundation model memiliki context window yang dihitung dalam token. Menempelkan 400 halaman melebihi atau memadati context window sehingga bagian akhir terpotong atau terlewat—solusinya chunking atau RAG.'
    },
    wrong: [
      { en: 'Bias drift relates to unfairness over time, not truncating long documents in a single prompt.', id: 'Bias drift terkait ketidakadilan seiring waktu, bukan terpotongnya dokumen panjang dalam satu prompt.' },
      { en: 'Rule-based automation is not what limits how much text a GenAI prompt can process at once.', id: 'Rule-based automation bukan faktor yang membatasi panjang teks yang bisa diproses prompt GenAI sekaligus.' },
      { en: '', id: '' },
      { en: 'Governance standards do not expand a model technical context window.', id: 'Standar tata kelola tidak memperbesar context window teknis sebuah model.' }
    ],
    keywords: [
      ['entire 400-page merger binder into a single GenAI prompt', 'input sangat panjang dalam satu prompt', 'Melebihi token limits / context window'],
      ['ignores the final 150 pages', 'bagian akhir terpotong/terlewat', 'Ciri khas kendala context window']
    ],
    tip: {
      en: 'Huge document pasted in one prompt + missing sections → Token limits / context window constraint (use chunking/RAG).',
      id: 'Dokumen raksasa ditempel di satu prompt + bagian hilang → batas token / context window (pakai chunking/RAG).'
    }
  },
  {
    id: 'aib-d1-24',
    domain: 1,
    task: '1.3',
    q: {
      en: 'An HR department wants an internal assistant to answer employee questions about benefits and leave policies that change every quarter, with answers grounded in the latest policy PDFs and minimal ongoing maintenance cost. Which model adaptation technique best fits this business need?',
      id: 'Departemen HR menginginkan asisten internal yang menjawab pertanyaan karyawan soal tunjangan dan kebijakan cuti yang berubah tiap kuartal, dengan jawaban berdasar PDF kebijakan terbaru dan biaya perawatan minimal. Teknik adaptasi model mana yang paling sesuai?'
    },
    options: [
      { en: 'Pre-training a proprietary LLM from scratch every quarter', id: 'Melatih LLM proprietari dari nol setiap kuartal' },
      { en: 'Fine-tuning the model weights every time a single policy paragraph changes', id: 'Melakukan fine-tuning bobot model setiap kali satu paragraf kebijakan berubah' },
      { en: 'Relying solely on the base model pre-training knowledge without connecting HR documents', id: 'Hanya mengandalkan pengetahuan pre-training model dasar tanpa menghubungkan dokumen HR' },
      { en: 'Retrieval Augmented Generation (RAG) connected to the updated HR policy repository', id: 'Retrieval Augmented Generation (RAG) yang terhubung ke repositori kebijakan HR terbaru' }
    ],
    answer: 3,
    why: {
      en: 'RAG retrieves relevant snippets from current internal documents at query time, keeping answers accurate and grounded when policies change frequently—without the high cost and delay of retraining or fine-tuning.',
      id: 'RAG mengambil potongan relevan dari dokumen internal terbaru saat pertanyaan diajukan, sehingga jawaban selalu mutakhir dan berbasis fakta walau kebijakan sering berubah—tanpa biaya dan waktu mahal untuk fine-tuning.'
    },
    wrong: [
      { en: 'Pre-training from scratch is prohibitively costly and slow for quarterly HR updates.', id: 'Pre-training dari nol sangat mahal dan lambat untuk pembaruan HR kuartalan.' },
      { en: 'Fine-tuning is costly to repeat frequently and is not ideal for fast-changing factual documents.', id: 'Fine-tuning mahal jika diulang terus dan kurang cocok untuk dokumen fakta yang cepat berubah.' },
      { en: 'A base foundation model does not know private company HR policies and will guess or hallucinate.', id: 'Model dasar tidak tahu kebijakan HR internal perusahaan dan berisiko menebak atau berhalusinasi.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['policies that change every quarter', 'dokumen internal yang sering berubah', 'RAG (tanpa latih ulang model)'],
      ['grounded in the latest policy PDFs', 'jawaban berbasis dokumen resmi terbaru', 'Retrieval Augmented Generation (RAG)']
    ],
    tip: {
      en: 'Frequently updated internal documents + factual grounding + no retraining → RAG.',
      id: 'Dokumen internal sering berubah + berbasis fakta + tanpa latih ulang → RAG.'
    }
  },
  {
    id: 'aib-d1-25',
    domain: 1,
    task: '1.3',
    q: {
      en: 'A specialty insurance firm has already tried prompt engineering and RAG, yet its GenAI assistant still struggles to consistently match the firm strict actuarial writing style and specialized domain terminology across thousands of complex underwriting memos. When does fine-tuning become justified from a business perspective?',
      id: 'Sebuah perusahaan asuransi khusus sudah mencoba prompt engineering dan RAG, namun asisten GenAI-nya masih kesulitan konsisten mengikuti gaya penulisan aktuaria yang ketat dan jargon domain khusus pada ribuan memo underwriting. Kapan fine-tuning layak dipertimbangkan dari sisi bisnis?'
    },
    options: [
      { en: 'When prompt engineering and RAG are insufficient to achieve consistent specialized tone, structure, or narrow domain task performance, and the business value justifies the higher data-labeling, training, and maintenance cost.', id: 'Ketika prompt engineering dan RAG belum cukup mencapai konsistensi gaya bahasa, struktur, atau performa tugas domain khusus, dan nilai bisnisnya sepadan dengan biaya pelabelan data, training, serta perawatan yang lebih tinggi.' },
      { en: 'As the very first step on day one before testing any prompts or connecting company documents.', id: 'Sebagai langkah pertama di hari pertama sebelum menguji prompt atau menghubungkan dokumen perusahaan.' },
      { en: 'Whenever daily prices or inventory counts change every five minutes and need real-time lookup.', id: 'Setiap kali harga harian atau stok berubah tiap lima menit dan butuh pencarian real-time.' },
      { en: 'When the company has no labeled examples and zero budget for model evaluation.', id: 'Ketika perusahaan tidak punya data contoh berlabel dan nol anggaran evaluasi model.' }
    ],
    answer: 0,
    why: {
      en: 'Fine-tuning adapts model behavior for specialized style, domain jargon, or narrow consistent tasks when cheaper steps (prompt engineering, RAG) fall short—provided the ROI justifies labeling, training, and lifecycle upkeep.',
      id: 'Fine-tuning menyesuaikan perilaku model untuk gaya khusus, jargon domain, atau tugas konsisten yang sempit ketika langkah lebih murah (prompt engineering, RAG) belum memadai—asalkan ROI-nya sepadan dengan biaya pelabelan, training, dan perawatan.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'Jumping straight to fine-tuning wastes budget when simpler prompting or RAG might already meet business needs.', id: 'Langsung melakukan fine-tuning memboroskan anggaran saat prompt atau RAG yang lebih sederhana mungkin sudah cukup.' },
      { en: 'Real-time changing facts like prices and inventory belong in RAG or API tool lookups, not fine-tuned weights.', id: 'Fakta yang berubah cepat seperti harga dan stok seharusnya lewat RAG atau API lookup, bukan bobot fine-tuning.' },
      { en: 'Fine-tuning requires curated labeled examples and careful evaluation to succeed.', id: 'Fine-tuning membutuhkan contoh data berlabel yang terkurasi serta evaluasi matang agar berhasil.' }
    ],
    keywords: [
      ['already tried prompt engineering and RAG', 'opsi lebih murah sudah dicoba', 'Barulah pertimbangkan Fine-tuning'],
      ['strict actuarial writing style and specialized domain terminology', 'gaya & perilaku domain khusus yang konsisten', 'Kelebihan utama Fine-tuning']
    ],
    tip: {
      en: 'Prompt → RAG → Fine-tuning (only when specialized style/task consistency needs it and value justifies cost).',
      id: 'Prompt → RAG → Fine-tuning (hanya bila konsistensi gaya/tugas khusus butuh & nilainya sepadan biaya).'
    }
  },
  {
    id: 'aib-d1-26',
    domain: 1,
    task: '1.3',
    q: {
      en: 'A finance leader notices that the monthly bill for an on-demand Amazon Bedrock writing assistant doubled even though the number of employee prompts stayed flat. Upon review, employees started attaching long redundant background histories to every prompt and asking for 5-page essays instead of concise briefs. What explains this cost jump?',
      id: 'Seorang pemimpin keuangan melihat tagihan bulanan asisten penulisan berbasis Amazon Bedrock on-demand naik dua kali lipat padahal jumlah prompt karyawan tetap. Setelah ditinjau, karyawan mulai melampirkan latar belakang panjang berulang di setiap prompt dan meminta esai 5 halaman alih-alih ringkasan singkat. Apa penyebab lonjakan biaya ini?'
    },
    options: [
      { en: 'Amazon Bedrock charges a fixed flat fee per employee seat regardless of prompt length.', id: 'Amazon Bedrock mengenakan biaya tetap per kursi karyawan tanpa memedulikan panjang prompt.' },
      { en: 'On-demand GenAI pricing scales with input and output tokens, so bloated prompts and unnecessarily long responses directly increase token consumption and cost.', id: 'Harga GenAI on-demand dihitung berdasarkan jumlah input dan output token, sehingga prompt membengkak dan jawaban terlalu panjang langsung menaikkan konsumsi token dan biaya.' },
      { en: 'Attaching background text triggers automatic fine-tuning on every request.', id: 'Melampirkan teks latar belakang memicu fine-tuning otomatis pada setiap permintaan.' },
      { en: 'Shorter prompts always consume more tokens than longer prompts.', id: 'Prompt lebih pendek selalu mengonsumsi lebih banyak token dibanding prompt panjang.' }
    ],
    answer: 1,
    why: {
      en: 'Amazon Bedrock on-demand pricing is based on input and output tokens processed. Longer prompts, redundant context, and verbose outputs directly increase token count and monthly cost.',
      id: 'Harga on-demand Amazon Bedrock didasarkan pada jumlah input dan output token yang diproses. Prompt yang panjang, konteks berulang, dan output bertele-tele langsung menaikkan jumlah token dan biaya bulanan.'
    },
    wrong: [
      { en: 'Per-user pricing applies to tools like Amazon Quick, whereas Bedrock on-demand bills per input/output token.', id: 'Harga per pengguna berlaku pada alat seperti Amazon Quick, sedangkan Bedrock on-demand ditagih per input/output token.' },
      { en: '', id: '' },
      { en: 'Including context in a prompt is inference input, not fine-tuning.', id: 'Menyertakan konteks di prompt adalah input inference, bukan fine-tuning.' },
      { en: 'More text equals more tokens, so bloated prompts and outputs cost more, not less.', id: 'Makin banyak teks berarti makin banyak token, sehingga prompt dan output panjang justru lebih mahal.' }
    ],
    keywords: [
      ['on-demand Amazon Bedrock', 'penagihan berbasis token', 'Bayar per input + output token'],
      ['long redundant background histories', 'pembengkakan jumlah token', 'Prompt ringkas & batas panjang hemat biaya']
    ],
    tip: {
      en: 'Bedrock on-demand bills per input + output token → concise prompts & targeted context control costs.',
      id: 'Bedrock on-demand ditagih per input + output token → prompt ringkas & konteks tepat sasaran menghemat biaya.'
    }
  },
  {
    id: 'aib-d1-27',
    domain: 1,
    task: '1.3',
    q: {
      en: 'A customer support leader wants agents to use a GenAI tool to draft polite, accurate replies. Providing 3 examples of ideal past responses directly inside the prompt dramatically improves reply quality without any engineering project. What prompt engineering technique is the team using?',
      id: 'Seorang pemimpin customer support ingin agen memakai alat GenAI untuk menyusun balasan sopan dan akurat. Memberikan 3 contoh balasan ideal langsung di dalam prompt meningkatkan kualitas balasan secara drastis tanpa proyek rekayasa apa pun. Teknik prompt engineering apa yang dipakai tim?'
    },
    options: [
      { en: 'Model pre-training', id: 'Pre-training model' },
      { en: 'Data silos integration', id: 'Integrasi data silos' },
      { en: 'Few-shot prompting (in-context examples)', id: 'Few-shot prompting (memberi beberapa contoh di dalam prompt)' },
      { en: 'Autonomous multi-agent orchestration', id: 'Orkestrasi multi-agent otonom' }
    ],
    answer: 2,
    why: {
      en: 'Including a small set of input-output examples inside the prompt (few-shot prompting) guides the model tone, format, and expectations quickly at low cost.',
      id: 'Menyertakan beberapa contoh input-output di dalam prompt (few-shot prompting) mengarahkan nada, format, dan ekspektasi model secara cepat dengan biaya rendah.'
    },
    wrong: [
      { en: 'Pre-training builds a model from massive datasets and does not happen by pasting 3 examples in a prompt.', id: 'Pre-training melatih model dari dataset raksasa, bukan dengan menempelkan 3 contoh di prompt.' },
      { en: 'Data silos integration connects isolated enterprise data repositories rather than providing prompt examples.', id: 'Integrasi data silos menghubungkan repositori data terpisah, bukan memberi contoh di prompt.' },
      { en: '', id: '' },
      { en: 'Multi-agent orchestration coordinates autonomous agents across tools, not single-prompt formatting.', id: 'Orkestrasi multi-agent mengoordinasikan agent otonom lintas tools, bukan sekadar contoh dalam satu prompt.' }
    ],
    keywords: [
      ['3 examples of ideal past responses directly inside the prompt', 'beberapa contoh langsung di prompt', 'Few-shot prompting'],
      ['without any engineering project', 'tanpa ubah bobot model', 'Prinsip dasar prompt engineering']
    ],
    tip: {
      en: 'A few sample outputs inside the prompt = few-shot prompting (fast, low-cost consistency boost).',
      id: 'Beberapa contoh output di dalam prompt = few-shot prompting (cepat & murah meningkatkan konsistensi).'
    }
  },
  {
    id: 'aib-d1-28',
    domain: 1,
    task: '1.3',
    q: {
      en: 'A product director is deciding between RAG and fine-tuning for a global customer-facing warranty assistant. Products and warranty terms change monthly, and legal requires citations back to the exact policy document for every answer. Why is RAG the stronger business choice?',
      id: 'Seorang direktur produk memilih antara RAG dan fine-tuning untuk asisten garansi pelanggan global. Produk dan syarat garansi berubah setiap bulan, dan tim legal mewajibkan sitasi ke dokumen kebijakan persis untuk setiap jawaban. Mengapa RAG pilihan bisnis yang lebih kuat?'
    },
    options: [
      { en: 'RAG permanently bakes monthly policy edits into model weights so source documents can be deleted.', id: 'RAG menanamkan revisi kebijakan bulanan secara permanen ke bobot model sehingga dokumen sumber bisa dihapus.' },
      { en: 'RAG guarantees zero infrastructure or data preparation effort of any kind.', id: 'RAG menjamin nol usaha infrastruktur maupun persiapan data apa pun.' },
      { en: 'RAG eliminates the need for any human oversight or guardrails.', id: 'RAG menghilangkan kebutuhan pengawasan manusia maupun guardrails.' },
      { en: 'RAG dynamically retrieves the latest warranty documents at answer time, enabling verifiable citations and easy monthly updates without retraining the model.', id: 'RAG secara dinamis mengambil dokumen garansi terbaru saat menjawab, memungkinkan sitasi yang dapat diverifikasi dan pembaruan bulanan mudah tanpa melatih ulang model.' }
    ],
    answer: 3,
    why: {
      en: 'RAG excels when source facts change often and auditability/citations matter: updating the knowledge repository immediately updates answers while preserving traceability to source documents.',
      id: 'RAG unggul ketika fakta sumber sering berubah dan sitasi/auditabilitas penting: memperbarui repositori dokumen langsung memperbarui jawaban sambil menjaga keterlacakan ke dokumen sumber.'
    },
    wrong: [
      { en: 'RAG keeps knowledge in an external searchable store rather than baking it into weights, which is precisely why updates are fast.', id: 'RAG menyimpan pengetahuan di sumber eksternal yang dapat dicari alih-alih menanamkannya di bobot model, itulah mengapa pembaruan cepat.' },
      { en: 'RAG still requires curating, chunking, and maintaining clean source documents.', id: 'RAG tetap membutuhkan kurasi, chunking, dan pemeliharaan dokumen sumber yang bersih.' },
      { en: 'RAG reduces hallucinations significantly, but guardrails and human oversight remain important for high-risk scenarios.', id: 'RAG sangat menekan halusinasi, namun guardrails dan pengawasan manusia tetap penting untuk skenario berisiko.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['warranty terms change monthly', 'fakta cepat berubah', 'RAG lebih unggul daripada fine-tuning'],
      ['citations back to the exact policy document', 'sitasi & grounding ke sumber resmi', 'Keunggulan transparansi RAG']
    ],
    tip: {
      en: 'Changing policies + need source citations → RAG.',
      id: 'Kebijakan berubah-ubah + wajib sitasi sumber → RAG.'
    }
  },
  {
    id: 'aib-d1-29',
    domain: 1,
    task: '1.3',
    q: {
      en: 'A consulting firm builds an internal RAG assistant over 10,000 engagement reports. Even with a large context window model, users complain that stuffing 30 full reports into a single prompt causes slow responses, high bills, and muddled answers. What strategic takeaway should leadership understand about context windows?',
      id: 'Sebuah firma konsultan membangun asisten RAG internal di atas 10.000 laporan proyek. Meski memakai model dengan context window besar, pengguna mengeluh memasukkan 30 laporan penuh ke satu prompt membuat respons lambat, tagihan mahal, dan jawaban kabur. Pelajaran strategis apa yang harus dipahami pimpinan tentang context window?'
    },
    options: [
      { en: 'Larger context windows do not eliminate latency, token cost, or relevance degradation—retrieving only the most relevant document chunks via RAG keeps answers sharper and more cost-effective.', id: 'Context window yang lebih besar tidak menghilangkan latensi, biaya token, atau penurunan relevansi—mengambil hanya potongan dokumen paling relevan lewat RAG menjaga jawaban lebih tajam dan hemat biaya.' },
      { en: 'Context windows should always be filled to 100% capacity on every query to maximize model accuracy.', id: 'Context window harus selalu diisi penuh 100% di setiap permintaan agar akurasi model maksimal.' },
      { en: 'Token costs drop to zero once a prompt exceeds 50% of the context window.', id: 'Biaya token turun menjadi nol begitu prompt melewati 50% kapasitas context window.' },
      { en: 'Slow responses prove the firm must build its own data center instead of using cloud AI.', id: 'Respons lambat membuktikan firma harus membangun data center sendiri alih-alih memakai cloud AI.' }
    ],
    answer: 0,
    why: {
      en: 'Even when a model technically supports a huge context window, sending excessive irrelevant text inflates token cost, slows latency, and dilutes focus. Targeted retrieval (RAG) delivers better quality and economics.',
      id: 'Meskipun model secara teknis mendukung context window besar, mengirim terlalu banyak teks tidak relevan menaikkan biaya token, memperlambat latensi, dan mengaburkan fokus. Pengambilan terarah (RAG) memberi kualitas dan ekonomi lebih baik.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'Stuffing irrelevant text into the context window degrades answer focus and increases cost.', id: 'Memenuhi context window dengan teks tidak relevan menurunkan ketajaman jawaban dan menaikkan biaya.' },
      { en: 'Token charges increase linearly with prompt size rather than dropping to zero.', id: 'Biaya token naik sebanding panjang prompt, bukan turun ke nol.' },
      { en: 'The root cause is oversized prompt inputs, not cloud infrastructure.', id: 'Akar masalahnya adalah ukuran input prompt berlebihan, bukan infrastruktur cloud.' }
    ],
    keywords: [
      ['stuffing 30 full reports into a single prompt', 'konteks terlalu gemuk', 'Biaya token naik, lambat & jawaban kabur'],
      ['context windows', 'batas & efisiensi konteks', 'Ambil potongan relevan saja via RAG']
    ],
    tip: {
      en: 'Big context window ≠ paste everything; targeted retrieval saves tokens, cuts latency, and improves accuracy.',
      id: 'Context window besar bukan berarti tempel semua; retrieval terarah hemat token, lebih cepat, dan lebih akurat.'
    }
  },
  {
    id: 'aib-d1-30',
    domain: 1,
    task: '1.3',
    q: {
      en: 'A non-technical department head asks an AI Business Strategist to rank three GenAI customization approaches from lowest to highest typical cost, effort, and maintenance complexity. Which order is accurate?',
      id: 'Seorang kepala departemen non-teknis meminta AI Business Strategist mengurutkan tiga pendekatan kustomisasi GenAI dari biaya, usaha, dan kerumitan perawatan terendah hingga tertinggi. Urutan mana yang akurat?'
    },
    options: [
      { en: 'Fine-tuning → RAG → Prompt engineering', id: 'Fine-tuning → RAG → Prompt engineering' },
      { en: 'Prompt engineering → RAG → Fine-tuning', id: 'Prompt engineering → RAG → Fine-tuning' },
      { en: 'RAG → Fine-tuning → Prompt engineering', id: 'RAG → Fine-tuning → Prompt engineering' },
      { en: 'Fine-tuning → Prompt engineering → RAG', id: 'Fine-tuning → Prompt engineering → RAG' }
    ],
    answer: 1,
    why: {
      en: 'Prompt engineering requires the least time and cost (text instructions only), RAG adds moderate effort for document indexing and retrieval without retraining weights, and fine-tuning demands the highest investment in labeled datasets, training, evaluation, and lifecycle maintenance.',
      id: 'Prompt engineering membutuhkan waktu dan biaya paling rendah (cukup instruksi teks), RAG menambah usaha menengah untuk indeks dan pencarian dokumen tanpa melatih ulang bobot, sedangkan fine-tuning menuntut investasi tertinggi untuk data berlabel, training, evaluasi, dan perawatan.'
    },
    wrong: [
      { en: 'This reverses the progression: fine-tuning is the most resource-intensive of the three, not the cheapest.', id: 'Ini membalikkan urutannya: fine-tuning paling padat sumber daya, bukan yang termurah.' },
      { en: '', id: '' },
      { en: 'Prompt engineering is always simpler and cheaper than building a RAG pipeline or fine-tuning a model.', id: 'Prompt engineering selalu lebih sederhana dan murah dibanding membangun pipeline RAG atau melakukan fine-tuning.' },
      { en: 'Fine-tuning is more complex and costly than both prompt engineering and standard RAG.', id: 'Fine-tuning lebih rumit dan mahal dibanding prompt engineering maupun RAG standar.' }
    ],
    keywords: [
      ['lowest to highest typical cost, effort, and maintenance', 'tangga biaya & usaha adaptasi GenAI', 'Prompt engineering → RAG → Fine-tuning'],
      ['GenAI customization approaches', 'pendekatan adaptasi model', 'Naik bertahap hanya jika langkah sebelumnya kurang']
    ],
    tip: {
      en: 'Cost & effort ladder: Prompt engineering (lowest) → RAG (medium) → Fine-tuning (highest).',
      id: 'Tangga biaya & usaha: Prompt engineering (terendah) → RAG (menengah) → Fine-tuning (tertinggi).'
    }
  },
  {
    id: 'aib-d1-31',
    domain: 1,
    task: '1.3',
    q: {
      en: 'A regional bank team writes a prompt: "Write something about our Q3 performance." The GenAI output is generic and unhelpful. Which prompt revision best demonstrates sound business prompt engineering principles?',
      id: 'Tim bank regional menulis prompt: "Tulis sesuatu tentang kinerja Q3 kami." Output GenAI-nya generik dan tidak berguna. Revisi prompt mana yang paling baik menerapkan prinsip prompt engineering bisnis?'
    },
    options: [
      { en: 'Repeat the exact same sentence five times in all capital letters.', id: 'Mengulang kalimat yang sama persis lima kali dengan huruf kapital semua.' },
      { en: 'Remove all business context so the model can guess the bank Q3 numbers freely.', id: 'Menghapus seluruh konteks bisnis agar model bebas menebak angka Q3 bank.' },
      { en: 'Define the target audience, supply the approved Q3 summary data, specify a concise 3-bullet executive format, and state what tone and exclusions to follow.', id: 'Menentukan audiens target, menyertakan data ringkasan Q3 yang disetujui, menetapkan format eksekutif ringkas 3 poin, serta menyatakan nada dan batasan yang harus diikuti.' },
      { en: 'Paste raw unredacted customer SSNs alongside the vague question.', id: 'Menempelkan nomor identitas sensitif pelanggan tanpa penyamaran bersama pertanyaan kabur tersebut.' }
    ],
    answer: 2,
    why: {
      en: 'Effective business prompting provides clear intent, audience, approved context/facts, desired output structure, and explicit constraints—producing accurate, decision-ready drafts without leaking sensitive data.',
      id: 'Prompt bisnis yang efektif menyediakan tujuan jelas, audiens, konteks/fakta yang disetujui, struktur output yang diinginkan, dan batasan eksplisit—menghasilkan draf siap keputusan tanpa membocorkan data sensitif.'
    },
    wrong: [
      { en: 'Repeating a vague instruction in capital letters adds no context, data, or formatting guidance.', id: 'Mengulang instruksi kabur dengan huruf kapital tidak menambah konteks, data, maupun panduan format.' },
      { en: 'Letting the model guess private Q3 figures invites hallucinations and fabricated financials.', id: 'Membiarkan model menebak angka Q3 pribadi mengundang halusinasi dan data keuangan palsu.' },
      { en: '', id: '' },
      { en: 'Including unredacted customer PII violates privacy and governance controls while failing to clarify the prompt.', id: 'Memasukkan PII pelanggan tanpa penyamaran melanggar privasi dan tata kelola sekaligus tidak memperjelas prompt.' }
    ],
    keywords: [
      ['sound business prompt engineering principles', 'instruksi jelas + konteks + format + batasan', 'Audiens, data resmi & struktur output'],
      ['generic and unhelpful', 'output terlalu umum', 'Perjelas peran, konteks & format']
    ],
    tip: {
      en: 'Good business prompt = clear role/audience + approved context + explicit output format + constraints.',
      id: 'Prompt bisnis bagus = audiens/peran jelas + konteks resmi + format output + batasan.'
    }
  },
  // ===================== DOMAIN 2: AI Strategy and Business Value Creation (36 questions) =====================
  {
    id: 'aib-d2-01',
    domain: 2,
    task: '2.1',
    q: {
      en: 'A CEO tells the AI Business Strategist, "Competitors are talking about GenAI, so let us pick the most popular LLM first and figure out a department to use it later." What is the strongest strategic correction to this approach?',
      id: 'Seorang CEO berkata kepada AI Business Strategist, "Pesaing sedang membicarakan GenAI, jadi mari kita pilih LLM paling populer dulu lalu nanti baru cari departemen yang bisa memakainya." Koreksi strategis mana yang paling tepat untuk pendekatan ini?'
    },
    options: [
      { en: 'Start by identifying high-impact business problems and measurable business outcomes across functions, then map the right AI capability to those outcomes.', id: 'Mulai dengan mengidentifikasi masalah bisnis berdampak tinggi dan hasil bisnis terukur lintas fungsi, baru memetakan kapabilitas AI yang tepat ke hasil tersebut.' },
      { en: 'Purchase the largest model available immediately so every department feels pressured to invent a use case.', id: 'Beli model terbesar yang tersedia segera agar tiap departemen terdorong mengarang use case.' },
      { en: 'Focus exclusively on software development because other business functions cannot benefit from AI.', id: 'Fokus hanya pada pengembangan perangkat lunak karena fungsi bisnis lain tidak bisa mendapat manfaat dari AI.' },
      { en: 'Delay any AI planning until every competitor publishes their exact internal architecture.', id: 'Tunda seluruh perencanaan AI sampai semua pesaing mempublikasikan arsitektur internal mereka.' }
    ],
    answer: 0,
    why: {
      en: 'Effective AI strategy is outcome-driven, not technology-first. Starting with high-impact business problems across functions (customer operations, sales & marketing, R&D, software development) ensures investments deliver measurable value.',
      id: 'Strategi AI yang efektif berawal dari hasil bisnis, bukan dari teknologi dulu. Memulai dari masalah bisnis berdampak tinggi lintas fungsi (customer operations, sales & marketing, R&D, software development) memastikan investasi menghasilkan nilai nyata.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'Buying expensive technology before defining a business problem typically leads to unused pilots and wasted budget.', id: 'Membeli teknologi mahal sebelum merumuskan masalah bisnis biasanya berujung pada pilot tak terpakai dan pemborosan anggaran.' },
      { en: 'High-impact AI opportunities span customer operations, sales, marketing, R&D, finance, and software development alike.', id: 'Peluang AI berdampak tinggi mencakup customer operations, sales, marketing, R&D, keuangan, hingga software development.' },
      { en: 'Waiting for competitors to disclose proprietary strategies causes missed opportunities and cedes market leadership.', id: 'Menunggu pesaing membocorkan strategi proprietari membuat perusahaan kehilangan momentum dan tertinggal.' }
    ],
    keywords: [
      ['pick the most popular LLM first', 'jebakan teknologi dulu (technology-first)', 'Harus mulai dari masalah & tujuan bisnis'],
      ['figure out a department to use it later', 'tanpa pemetaan outcome bisnis', 'Petakan kapabilitas AI ke business outcomes']
    ],
    tip: {
      en: 'Always start with business objectives and high-impact problems—never buy a model looking for a problem.',
      id: 'Selalu mulai dari tujuan & masalah bisnis—jangan beli model dulu baru cari masalah.'
    }
  },
  {
    id: 'aib-d2-02',
    domain: 2,
    task: '2.1',
    q: {
      en: 'A mid-sized manufacturer wants a standard workplace AI productivity tool for 800 employees within 30 days. It has a lean IT team, no custom ML engineers, and wants simplified procurement with consolidated AWS billing. Which build-buy-partner option best fits?',
      id: 'Sebuah perusahaan manufaktur menengah menginginkan alat produktivitas AI standar untuk 800 karyawan dalam 30 hari. Tim IT-nya ramping tanpa engineer ML kustom, dan menginginkan pengadaan sederhana dengan tagihan AWS terpadu. Opsi build-buy-partner mana yang paling cocok?'
    },
    options: [
      { en: 'Build a custom foundation model from scratch using in-house staff.', id: 'Build (membangun) foundation model kustom dari nol memakai staf internal.' },
      { en: 'Buy a ready-to-use solution—such as a managed service or vetted third-party AI solution through AWS Marketplace—for fast time-to-value and consolidated billing.', id: 'Buy (membeli) solusi siap pakai—seperti layanan terkelola atau solusi AI pihak ketiga terverifikasi lewat AWS Marketplace—untuk waktu tayang cepat dan tagihan terpadu.' },
      { en: 'Spend two years hiring a research lab before testing any employee productivity tool.', id: 'Menghabiskan dua tahun merekrut laboratorium riset sebelum menguji alat produktivitas karyawan.' },
      { en: 'Ask employees to subscribe individually to unvetted consumer apps on personal credit cards.', id: 'Meminta karyawan berlangganan sendiri aplikasi konsumen yang belum ditinjau dengan kartu kredit pribadi.' }
    ],
    answer: 1,
    why: {
      en: 'When the capability is a standard business function (not a unique market differentiator), timelines are tight (30 days), and internal engineering is lean, buying a ready-made solution (including via AWS Marketplace for consolidated billing) delivers the fastest time-to-value.',
      id: 'Saat kapabilitasnya berupa fungsi bisnis standar (bukan pembeda unik pasar), jadwal sangat ketat (30 hari), dan tim teknis ramping, opsi Buy (termasuk lewat AWS Marketplace dengan tagihan terpadu) memberi time-to-value tercepat.'
    },
    wrong: [
      { en: 'Building from scratch takes far longer than 30 days and requires specialized ML engineering the company lacks.', id: 'Membangun dari nol memakan waktu jauh lebih lama dari 30 hari dan butuh engineer ML yang tidak dimiliki perusahaan.' },
      { en: '', id: '' },
      { en: 'A two-year research build misses the 30-day deadline and over-invests in a non-differentiating commodity capability.', id: 'Riset dua tahun meleset dari target 30 hari dan boros untuk kapabilitas umum yang bukan pembeda pasar.' },
      { en: 'Personal subscriptions to unvetted apps create severe Shadow AI, data leakage, and compliance risks.', id: 'Langganan pribadi ke aplikasi tak terverifikasi memicu Shadow AI, kebocoran data, dan risiko kepatuhan.' }
    ],
    keywords: [
      ['standard workplace AI productivity tool', 'fungsi umum/komoditas, bukan pembeda unik', 'Cocok untuk opsi Buy'],
      ['within 30 days', 'timeline sangat ketat', 'Solusi siap pakai / AWS Marketplace'],
      ['consolidated AWS billing', 'tagihan terpadu AWS', 'Keunggulan pengadaan lewat AWS Marketplace']
    ],
    tip: {
      en: 'Commodity capability + tight timeline + lean IT + consolidated billing → Buy (e.g., AWS Marketplace / managed tool).',
      id: 'Fungsi standar + jadwal mepet + tim IT ramping + tagihan terpadu → Buy (mis. AWS Marketplace).'
    }
  },
  {
    id: 'aib-d2-03',
    domain: 2,
    task: '2.1',
    q: {
      en: 'A proprietary quantitative trading firm wants to create an AI signal engine built on its exclusive market research that forms the core source of its competitive differentiation. It already employs experienced data scientists and ML engineers. Which build-buy-partner path is most appropriate?',
      id: 'Sebuah perusahaan trading kuantitatif proprietari ingin menciptakan mesin sinyal AI berbasis riset pasar eksklusif yang menjadi sumber utama keunggulan kompetitifnya. Perusahaan sudah memiliki data scientist dan ML engineer berpengalaman. Jalur build-buy-partner mana yang paling tepat?'
    },
    options: [
      { en: 'Buy the exact same off-the-shelf retail SaaS app that every competitor uses.', id: 'Buy aplikasi SaaS ritel siap pakai yang persis sama dengan yang dipakai semua pesaing.' },
      { en: 'Outsource full intellectual property ownership of the trading signals to a public vendor.', id: 'Menyerahkan kepemilikan penuh hak kekayaan intelektual sinyal trading ke vendor publik.' },
      { en: 'Build in-house using cloud AI platforms such as Amazon SageMaker AI or Amazon Bedrock to protect proprietary IP and tailor differentiation.', id: 'Build secara internal memakai platform AI cloud seperti Amazon SageMaker AI atau Amazon Bedrock untuk melindungi IP proprietari dan memaksimalkan diferensiasi.' },
      { en: 'Replace the trading signal engine with a static rule-based FAQ page.', id: 'Mengganti mesin sinyal trading dengan halaman FAQ rule-based statis.' }
    ],
    answer: 2,
    why: {
      en: 'When an AI capability directly powers core competitive differentiation, relies on proprietary IP, and the organization has strong internal talent, building in-house on managed cloud platforms is strategically justified.',
      id: 'Saat kapabilitas AI langsung menopang diferensiasi inti bisnis, bertumpu pada IP proprietari, dan perusahaan punya talenta internal kuat, opsi Build di atas platform cloud terkelola sangat tepat secara strategis.'
    },
    wrong: [
      { en: 'An identical off-the-shelf app gives no proprietary trading edge over competitors.', id: 'Aplikasi siap pakai yang sama persis dengan pesaing tidak memberi keunggulan kompetitif proprietari.' },
      { en: 'Surrendering core IP undermines the firm primary competitive moat.', id: 'Melepaskan IP inti menghancurkan benteng keunggulan kompetitif utama perusahaan.' },
      { en: '', id: '' },
      { en: 'A static FAQ page cannot generate quantitative trading signals.', id: 'Halaman FAQ statis tidak dapat menghasilkan sinyal trading kuantitatif.' }
    ],
    keywords: [
      ['core source of its competitive differentiation', 'pembeda inti bisnis & IP proprietari', 'Opsi Build'],
      ['experienced data scientists and ML engineers', 'kapabilitas internal kuat', 'Mendukung pembangunan internal']
    ],
    tip: {
      en: 'Core differentiator + proprietary IP + skilled internal team → Build.',
      id: 'Pembeda inti pasar + IP proprietari + tim internal siap → Build.'
    }
  },
  {
    id: 'aib-d2-04',
    domain: 2,
    task: '2.1',
    q: {
      en: 'A regional utility needs a customized predictive maintenance AI system tailored to specialized grid sensors within six months. Off-the-shelf apps do not fit its equipment, and its internal IT staff lacks specialized ML deployment experience, though they want to learn to operate it afterward. Which build-buy-partner strategy fits best?',
      id: 'Sebuah perusahaan utilitas regional membutuhkan sistem AI pemeliharaan prediktif khusus untuk sensor jaringan listrik dalam enam bulan. Aplikasi siap pakai tidak cocok dengan peralatannya, dan staf IT internal belum punya pengalaman deployment ML meski ingin belajar mengoperasikannya setelah selesai. Strategi build-buy-partner mana yang paling pas?'
    },
    options: [
      { en: 'Build entirely alone without external help and accept multi-year delays.', id: 'Build sendiri sepenuhnya tanpa bantuan eksternal dan menerima keterlambatan bertahun-tahun.' },
      { en: 'Buy an unrelated marketing SaaS tool and force engineers to repurpose it.', id: 'Buy alat SaaS marketing yang tidak terkait dan memaksa engineer memodifikasinya.' },
      { en: 'Abandon predictive maintenance forever because internal staff lacks prior ML experience.', id: 'Meninggalkan pemeliharaan prediktif selamanya karena staf internal belum punya pengalaman ML.' },
      { en: 'Partner with a specialized AI implementation firm under a clear governance and knowledge-transfer agreement so the utility hits its six-month target while upskilling internal staff.', id: 'Partner dengan mitra implementasi AI spesialis di bawah perjanjian tata kelola dan transfer pengetahuan yang jelas agar target enam bulan tercapai sekaligus meningkatkan kemampuan staf internal.' }
    ],
    answer: 3,
    why: {
      en: 'Partnering bridges the gap when off-the-shelf Buy options do not fit specialized domain requirements and internal teams lack experience—combining faster delivery with structured knowledge transfer.',
      id: 'Opsi Partner menjembatani kesenjangan saat produk Buy siap pakai tidak sesuai kebutuhan domain khusus dan tim internal belum berpengalaman—memadukan rilis lebih cepat dengan transfer pengetahuan terstruktur.'
    },
    wrong: [
      { en: 'Building alone without required expertise risks missing the six-month deadline and costly rework.', id: 'Membangun sendiri tanpa keahlian yang dibutuhkan berisiko gagal memenuhi target enam bulan dan memicu pengerjaan ulang mahal.' },
      { en: 'An unrelated marketing tool cannot solve specialized grid sensor maintenance.', id: 'Alat marketing yang tidak terkait tidak dapat menangani pemeliharaan sensor jaringan listrik.' },
      { en: 'Lack of current in-house ML skill is precisely why strategic partnering exists.', id: 'Keterbatasan keahlian ML internal saat ini justru alasan utama memilih strategi Partner.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['Off-the-shelf apps do not fit', 'opsi Buy tidak cocok', 'Perlu kustomisasi'],
      ['internal IT staff lacks specialized ML deployment experience', 'gap kapabilitas internal + target waktu ketat', 'Opsi Partner + knowledge transfer']
    ],
    tip: {
      en: 'Need customization + tight timeline + internal skill gap → Partner (with knowledge transfer).',
      id: 'Butuh kustomisasi + target waktu ketat + gap keahlian internal → Partner (dengan transfer pengetahuan).'
    }
  },
  {
    id: 'aib-d2-05',
    domain: 2,
    task: '2.1',
    q: {
      en: 'An enterprise AI steering committee reviews three active pilots: Pilot X shows strong revenue lift and clean data; Pilot Y has high strategic value but awaits regulatory clarification; Pilot Z has missed adoption and ROI targets for three consecutive quarters with no viable fix. What portfolio actions should the committee take?',
      id: 'Komite pengarah AI perusahaan meninjau tiga pilot aktif: Pilot X menunjukkan kenaikan pendapatan kuat dan data bersih; Pilot Y bernilai strategis tinggi namun menunggu kejelasan regulasi; Pilot Z gagal mencapai target adopsi dan ROI tiga kuartal berturut-turut tanpa perbaikan yang layak. Keputusan portofolio apa yang harus diambil komite?'
    },
    options: [
      { en: 'Scale Pilot X, pause Pilot Y until regulatory clarity is achieved, and terminate Pilot Z to reallocate budget.', id: 'Scale Pilot X, pause Pilot Y sampai kejelasan regulasi diperoleh, dan terminate Pilot Z untuk mengalihkan anggaran.' },
      { en: 'Scale all three pilots equally so no department feels disappointed.', id: 'Scale ketiga pilot secara merata agar tidak ada departemen yang kecewa.' },
      { en: 'Terminate all three pilots to keep cloud costs at zero.', id: 'Terminate ketiga pilot agar biaya cloud tetap nol.' },
      { en: 'Double funding for Pilot Z because the company already spent significant money on it.', id: 'Gandakan pendanaan Pilot Z karena perusahaan sudah telanjur mengeluarkan dana besar.' }
    ],
    answer: 0,
    why: {
      en: 'Disciplined AI portfolio management evaluates business value, feasibility, sustainability, and strategic alignment—scaling winners (X), pausing blocked high-value initiatives (Y), and terminating underperformers (Z) instead of succumbing to sunk-cost fallacy.',
      id: 'Manajemen portofolio AI yang disiplin menilai nilai bisnis, kelayakan, keberlanjutan, dan keselarasan strategis—menskalakan yang terbukti berhasil (X), menjeda yang tertahan regulasi (Y), dan menghentikan yang gagal (Z) tanpa terjebak sunk cost.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'Scaling unready or failing pilots wastes resources and exposes the business to compliance risk.', id: 'Menskalakan pilot yang belum siap atau gagal memboroskan anggaran dan memicu risiko kepatuhan.' },
      { en: 'Terminating Pilot X abandons proven positive business value.', id: 'Menghentikan Pilot X menyia-nyiakan nilai bisnis positif yang sudah terbukti.' },
      { en: 'Continuing to fund Pilot Z purely due to prior spend is the sunk-cost fallacy.', id: 'Terus mendanai Pilot Z hanya karena uang sudah telanjur keluar adalah jebakan sunk-cost fallacy.' }
    ],
    keywords: [
      ['strong revenue lift and clean data', 'nilai & kelayakan terbukti', 'Scale'],
      ['awaits regulatory clarification', 'bernilai tinggi tapi tertahan faktor eksternal', 'Pause'],
      ['missed adoption and ROI targets for three consecutive quarters', 'gagal berulang tanpa perbaikan layak', 'Terminate']
    ],
    tip: {
      en: 'Portfolio discipline: Scale proven value, Pause blocked potential, Terminate persistent underperformers.',
      id: 'Disiplin portofolio: Scale yang terbukti untung, Pause yang tertahan syarat, Terminate yang terus gagal.'
    }
  },
  {
    id: 'aib-d2-06',
    domain: 2,
    task: '2.1',
    q: {
      en: 'A small accounting firm considers building a custom AI system to calculate employee monthly payroll deductions from a static 10-row statutory tax table. Why should an AI strategist advise that AI is NOT the appropriate solution here?',
      id: 'Sebuah kantor akuntan kecil mempertimbangkan membangun sistem AI kustom untuk menghitung potongan gaji bulanan karyawan dari tabel pajak statis berisi 10 baris. Mengapa AI strategist harus menyarankan bahwa AI BUKAN solusi yang tepat di sini?'
    },
    options: [
      { en: 'Because cloud providers prohibit accounting firms from using AI.', id: 'Karena penyedia cloud melarang kantor akuntan menggunakan AI.' },
      { en: 'Because the task relies on fixed deterministic formulas where errors carry legal penalties, making standard rule-based software far cheaper, simpler, and 100% accurate.', id: 'Karena tugas tersebut bertumpu pada rumus deterministik tetap di mana kesalahan membawa sanksi hukum, sehingga software rule-based standar jauh lebih murah, sederhana, dan 100% akurat.' },
      { en: 'Because AI models are legally barred from reading numbers.', id: 'Karena model AI dilarang secara hukum untuk membaca angka.' },
      { en: 'Because payroll only involves unstructured video data.', id: 'Karena penggajian hanya melibatkan data video tidak terstruktur.' }
    ],
    answer: 1,
    why: {
      en: 'AI is unsuitable when a problem has exact, unchanging rules, demands 100% deterministic accuracy, and can be solved cheaply with simple deterministic software—using AI adds cost and error risk for zero benefit.',
      id: 'AI tidak tepat saat masalah punya aturan eksak yang tidak berubah, menuntut akurasi deterministik 100%, dan bisa diselesaikan murah dengan software biasa—memakai AI hanya menambah biaya dan risiko error tanpa manfaat.'
    },
    wrong: [
      { en: 'Accounting firms use AI effectively for document extraction or anomaly review, just not for fixed tax table math.', id: 'Kantor akuntan tetap bisa memakai AI untuk ekstraksi dokumen atau deteksi anomali, hanya saja bukan untuk rumus tabel pajak baku.' },
      { en: '', id: '' },
      { en: 'ML models handle numerical data routinely; the issue is that deterministic payroll rules do not need probabilistic prediction.', id: 'Model ML rutin mengolah angka; masalahnya aturan gaji deterministik tidak membutuhkan prediksi probabilistik.' },
      { en: 'Payroll tables are structured numerical data, not unstructured video.', id: 'Tabel penggajian adalah data angka terstruktur, bukan video tidak terstruktur.' }
    ],
    keywords: [
      ['static 10-row statutory tax table', 'aturan tetap & sederhana', 'AI bukan solusi tepat'],
      ['NOT the appropriate solution', 'kapan tidak memakai AI', 'Pilih software deterministik / rule-based']
    ],
    tip: {
      en: 'If exact rules + zero tolerance for error + cheap deterministic code solves it → AI is NOT the right solution.',
      id: 'Jika aturan eksak + tanpa toleransi error + software sederhana cukup → AI BUKAN solusinya.'
    }
  },
  {
    id: 'aib-d2-07',
    domain: 2,
    task: '2.1',
    q: {
      en: 'An engineering VP wants to accelerate software delivery and improve code review quality across 300 developers without building a custom coding model in-house. Which functional use case and AWS service align directly with this goal?',
      id: 'Seorang VP engineering ingin mempercepat pengiriman perangkat lunak dan meningkatkan kualitas review kode di 300 developer tanpa membangun model coding kustom sendiri. Use case fungsional dan layanan AWS mana yang langsung selaras dengan tujuan ini?'
    },
    options: [
      { en: 'Customer operations using Amazon Quick solely for HR surveys', id: 'Customer operations memakai Amazon Quick khusus untuk survei HR' },
      { en: 'Supply chain robotics using AWS Pricing Calculator', id: 'Robotika rantai pasok memakai AWS Pricing Calculator' },
      { en: 'Software development productivity using Amazon Q Developer for coding assistance, explanations, and security scanning', id: 'Produktivitas pengembangan perangkat lunak memakai Amazon Q Developer untuk bantuan coding, penjelasan kode, dan pemindaian keamanan' },
      { en: 'Legal archiving using AWS Budgets', id: 'Pengarsipan legal memakai AWS Budgets' }
    ],
    answer: 2,
    why: {
      en: 'Software development is a flagship high-impact AI business function, and Amazon Q Developer provides managed AI assistance for code generation, refactoring, testing, and security checks without building a model in-house.',
      id: 'Pengembangan perangkat lunak adalah fungsi bisnis AI berdampak tinggi, dan Amazon Q Developer menyediakan bantuan AI terkelola untuk penulisan kode, refactoring, pengujian, dan pemindaian keamanan tanpa membangun model sendiri.'
    },
    wrong: [
      { en: 'Amazon Quick focuses on business analytics and workspaces, not IDE software coding workflows.', id: 'Amazon Quick berfokus pada analitik dan ruang kerja bisnis, bukan alur coding developer di IDE.' },
      { en: 'AWS Pricing Calculator estimates cloud service spend, not robotics or coding productivity.', id: 'AWS Pricing Calculator memperkirakan biaya cloud, bukan produktivitas coding.' },
      { en: '', id: '' },
      { en: 'AWS Budgets monitors financial spending thresholds, not legal archiving or software delivery.', id: 'AWS Budgets memantau ambang anggaran keuangan, bukan pengarsipan legal atau pengiriman kode.' }
    ],
    keywords: [
      ['accelerate software delivery and improve code review quality', 'use case software development', 'Amazon Q Developer'],
      ['without building a custom coding model', 'opsi siap pakai terkelola', 'Layanan AI developer AWS']
    ],
    tip: {
      en: 'Software development AI productivity on AWS → Amazon Q Developer.',
      id: 'Produktivitas AI pengembangan software di AWS → Amazon Q Developer.'
    }
  },
  {
    id: 'aib-d2-08',
    domain: 2,
    task: '2.1',
    q: {
      en: 'A nationwide insurance carrier plans to transition its manual claims triage process onto an AI-assisted platform and simultaneously migrate off a legacy third-party AI vendor. Which set of factors is most critical to evaluate before cutting over?',
      id: 'Sebuah perusahaan asuransi nasional berencana memindahkan proses triase klaim manual ke platform berbantuan AI sekaligus bermigrasi dari vendor AI pihak ketiga lama. Kumpulan faktor mana yang paling kritis dievaluasi sebelum berpindah penuh?'
    },
    options: [
      { en: 'Only the vendor logo design and marketing brochure color palette', id: 'Hanya desain logo vendor dan palet warna brosur marketing' },
      { en: 'Shutting off the legacy workflow immediately without a fallback to force rapid adoption', id: 'Mematikan alur kerja lama seketika tanpa rencana cadangan agar adopsi cepat' },
      { en: 'Ignoring data compatibility until after customer claims begin failing', id: 'Mengabaikan kompatibilitas data sampai klaim pelanggan mulai gagal' },
      { en: 'Business continuity and fallback plans, transition and parallel-run cost implications, data readiness, and performance impact on claims turnaround', id: 'Business continuity dan rencana fallback, implikasi biaya transisi & jalan paralel, kesiapan data, serta dampak performa pada waktu penyelesaian klaim' }
    ],
    answer: 3,
    why: {
      en: 'Transitioning business processes or switching AI platforms requires careful evaluation of business continuity (fallback procedures), transition/parallel costs, data readiness/migration, and operational performance impact.',
      id: 'Memindahkan proses bisnis atau berganti platform AI memerlukan evaluasi matang atas business continuity (rencana fallback), implikasi biaya transisi/paralel, kesiapan data, dan dampak performa operasional.'
    },
    wrong: [
      { en: 'Visual branding has no bearing on operational transition risk or claims continuity.', id: 'Tampilan merek tidak berkaitan dengan risiko transisi operasional atau keberlangsungan klaim.' },
      { en: 'Cutting over abruptly without a fallback risks service outages and regulatory breaches if issues emerge.', id: 'Berpindah mendadak tanpa rencana cadangan berisiko memicu gangguan layanan dan pelanggaran regulasi.' },
      { en: 'Data incompatibilities must be resolved before cutover to prevent broken claims routing.', id: 'Ketidakcocokan data wajib dibereskan sebelum cutover agar routing klaim tidak rusak.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['transition its manual claims triage process', 'transisi proses bisnis ke AI', 'Cek business continuity, cost, data readiness, performance'],
      ['migrate off a legacy third-party AI vendor', 'pindah antar-platform AI', 'Wajib rencana fallback & hitung biaya paralel']
    ],
    tip: {
      en: 'Transitioning processes or AI platforms → evaluate business continuity, cost implications, data readiness, and performance impact.',
      id: 'Transisi proses atau pindah platform AI → cek business continuity, biaya, kesiapan data, dan dampak performa.'
    }
  },
  {
    id: 'aib-d2-09',
    domain: 2,
    task: '2.1',
    q: {
      en: 'A healthcare business leader is evaluating two vendor proposals for a patient-intake GenAI tool during a build-buy-partner review. Vendor 1 is slightly cheaper but reserves the right to reuse patient prompts to train its public models; Vendor 2 is compliant with healthcare privacy requirements and isolates customer data. What factor should drive the decision?',
      id: 'Seorang pemimpin bisnis kesehatan mengevaluasi dua proposal vendor untuk alat GenAI pendaftaran pasien saat tinjauan build-buy-partner. Vendor 1 sedikit lebih murah tetapi berhak memakai ulang prompt pasien untuk melatih model publiknya; Vendor 2 patuh aturan privasi kesehatan dan mengisolasi data pelanggan. Faktor apa yang harus menentukan keputusan?'
    },
    options: [
      { en: 'Regulatory compliance and data privacy requirements—disqualifying any vendor whose terms expose sensitive patient data, even at a lower sticker price.', id: 'Kepatuhan regulasi dan privasi data—mendiskualifikasi vendor yang ketentuannya mengekspos data sensitif pasien, meskipun harga awalnya lebih murah.' },
      { en: 'Selecting Vendor 1 strictly on lowest upfront license fee and ignoring contract clauses.', id: 'Memilih Vendor 1 semata-mata karena biaya lisensi awal termurah dan mengabaikan klausul kontrak.' },
      { en: 'Letting reception staff choose whichever vendor website loads faster on personal phones.', id: 'Membiarkan staf resepsionis memilih situs vendor mana pun yang terbuka lebih cepat di ponsel pribadi.' },
      { en: 'Signing both contracts without legal review to save procurement time.', id: 'Menandatangani kedua kontrak tanpa tinjauan legal demi menghemat waktu pengadaan.' }
    ],
    answer: 0,
    why: {
      en: 'Evaluating vendor proposals in build-buy-partner decisions must weigh regulatory compliance, data ownership, and privacy terms alongside budget. Reusing patient data to train public models creates unacceptable legal and reputational exposure.',
      id: 'Evaluasi proposal vendor dalam build-buy-partner wajib menimbang kepatuhan regulasi, kepemilikan data, dan privasi di samping anggaran. Pemakaian ulang data pasien untuk melatih model publik menimbulkan risiko hukum dan reputasi yang tidak dapat diterima.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'A slightly lower sticker price is dwarfed by the legal, financial, and trust damage of a healthcare data breach.', id: 'Selisih harga awal yang kecil tidak sebanding dengan kerugian hukum, finansial, dan kepercayaan akibat kebocoran data kesehatan.' },
      { en: 'Informal personal adoption bypasses procurement and compliance governance.', id: 'Adopsi pribadi informal melewati tata kelola pengadaan dan kepatuhan.' },
      { en: 'Skipping legal review in regulated healthcare exposes the enterprise to severe liability.', id: 'Melewati tinjauan legal di sektor kesehatan teregulasi membuat perusahaan rentan sanksi berat.' }
    ],
    keywords: [
      ['two vendor proposals', 'evaluasi proposal vendor (build-buy-partner)', 'Cek regulasi, privasi & klausul data'],
      ['reuse patient prompts to train its public models', 'risiko kebocoran data & regulasi kesehatan', 'Kepatuhan regulasi mengalahkan harga lebih murah']
    ],
    tip: {
      en: 'In vendor evaluation, regulatory compliance and data-use terms always outweigh a minor license discount.',
      id: 'Saat menilai proposal vendor, kepatuhan regulasi & klausul penggunaan data selalu lebih utama daripada diskon kecil.'
    }
  },
  {
    id: 'aib-d2-10',
    domain: 2,
    task: '2.1',
    q: {
      en: 'A consumer goods company wants to shortlist four candidate AI ideas for next fiscal year. One idea is an exciting research moonshot with unclear customer demand and messy data; another streamlines customer service ticket summarization with clean records, fast delivery, and clear cost reduction. How should leadership prioritize?',
      id: 'Sebuah perusahaan barang konsumsi ingin menyaring empat kandidat ide AI untuk tahun fiskal depan. Satu ide berupa proyek riset ambisius dengan permintaan pelanggan belum jelas dan data berantakan; ide lain merampingkan ringkasan tiket layanan pelanggan dengan data bersih, rilis cepat, dan penghematan biaya jelas. Bagaimana pimpinan harus memprioritaskan?'
    },
    options: [
      { en: 'Fund only the moonshot because harder technical projects automatically yield higher business value.', id: 'Danai hanya proyek ambisius karena proyek teknis lebih sulit otomatis menghasilkan nilai bisnis lebih besar.' },
      { en: 'Prioritize the customer service summarization initiative first using a balanced scoring lens of business value, feasibility, sustainability, and strategic alignment.', id: 'Prioritaskan inisiatif ringkasan layanan pelanggan lebih dulu memakai kacamata penilaian seimbang: business value, feasibility, sustainability, dan strategic alignment.' },
      { en: 'Pick whichever department submitted the longest slide deck.', id: 'Pilih departemen mana pun yang mengumpulkan presentasi paling panjang.' },
      { en: 'Split the budget evenly into tiny amounts across all ideas so none have enough funding to finish.', id: 'Bagi anggaran rata menjadi porsi sangat kecil ke semua ide agar tidak ada yang cukup dana untuk selesai.' }
    ],
    answer: 1,
    why: {
      en: 'Prioritizing AI initiatives requires balancing business value, feasibility (including data readiness), sustainability, and strategic alignment—favoring achievable high-impact wins before speculative moonshots.',
      id: 'Prioritas inisiatif AI menyeimbangkan business value, feasibility (termasuk kesiapan data), sustainability, dan strategic alignment—mendahulukan peluang berdampak tinggi yang layak dieksekusi sebelum proyek spekulatif.'
    },
    wrong: [
      { en: 'Technical complexity does not guarantee business value; messy data and unclear demand raise failure risk.', id: 'Kerumitan teknis tidak menjamin nilai bisnis; data berantakan dan permintaan kabur memperbesar risiko gagal.' },
      { en: '', id: '' },
      { en: 'Slide deck length is not an objective prioritization criterion.', id: 'Panjang slide presentasi bukan kriteria prioritas yang objektif.' },
      { en: 'Spreading funds too thinly starves every initiative of the resources needed to reach production.', id: 'Membagi anggaran terlalu tipis membuat semua inisiatif kekurangan sumber daya untuk mencapai produksi.' }
    ],
    keywords: [
      ['clean records, fast delivery, and clear cost reduction', 'feasibility & business value tinggi', 'Prioritaskan lebih dulu'],
      ['prioritize', 'saringan portofolio AI', 'Value + feasibility + sustainability + strategic alignment']
    ],
    tip: {
      en: 'Prioritize AI projects on 4 pillars: business value, feasibility, sustainability, and strategic alignment.',
      id: 'Prioritaskan proyek AI pada 4 pilar: business value, feasibility, sustainability, dan strategic alignment.'
    }
  },
  {
    id: 'aib-d2-11',
    domain: 2,
    task: '2.1',
    q: {
      en: 'A pharmaceutical R&D director wants to help scientists synthesize thousands of clinical literature papers and internal trial summaries faster so they can design stronger hypotheses. How does this map to business value creation?',
      id: 'Seorang direktur R&D farmasi ingin membantu ilmuwan menyintesis ribuan makalah literatur klinis dan ringkasan uji internal lebih cepat agar dapat menyusun hipotesis lebih kuat. Bagaimana ini memetakan ke penciptaan nilai bisnis?'
    },
    options: [
      { en: 'It replaces regulatory clinical trials entirely so drugs can launch without human testing.', id: 'Menggantikan uji klinis regulasi sepenuhnya sehingga obat bisa diluncurkan tanpa pengujian manusia.' },
      { en: 'It is strictly a rule-based billing task with no connection to GenAI.', id: 'Murni tugas penagihan rule-based tanpa kaitan dengan GenAI.' },
      { en: 'It is a high-impact R&D use case where GenAI summarizes unstructured scientific text to accelerate research cycle times while scientists retain expert decision authority.', id: 'Merupakan use case R&D berdampak tinggi di mana GenAI meringkas teks ilmiah tidak terstruktur untuk mempercepat siklus riset sementara ilmuwan tetap memegang otoritas keputusan ahli.' },
      { en: 'It eliminates the need for data quality or source citations in scientific work.', id: 'Menghilangkan kebutuhan kualitas data atau sitasi sumber dalam pekerjaan ilmiah.' }
    ],
    answer: 2,
    why: {
      en: 'R&D literature synthesis is a high-impact GenAI use case: it processes massive unstructured corpora quickly to shorten research cycles while keeping domain scientists in control of validation and decisions.',
      id: 'Sintesis literatur R&D adalah use case GenAI berdampak tinggi: mengolah korpus teks tidak terstruktur raksasa dengan cepat untuk memangkas waktu riset sambil menjaga ilmuwan tetap memegang kendali validasi dan keputusan.'
    },
    wrong: [
      { en: 'AI assists literature synthesis and hypothesis generation; it never replaces legally required clinical trials.', id: 'AI membantu sintesis literatur dan hipotesis; tidak pernah menggantikan uji klinis wajib sesuai regulasi.' },
      { en: 'Synthesizing scientific papers is unstructured language work suited for GenAI/RAG, not rule-based billing.', id: 'Menyintesis makalah ilmiah adalah pekerjaan teks tidak terstruktur yang cocok untuk GenAI/RAG, bukan penagihan rule-based.' },
      { en: '', id: '' },
      { en: 'Scientific R&D makes source grounding, citations, and data quality even more critical.', id: 'R&D ilmiah justru menjadikan grounding sumber, sitasi, dan kualitas data makin krusial.' }
    ],
    keywords: [
      ['R&D director', 'fungsi bisnis Research & Development', 'Use case AI berdampak tinggi'],
      ['synthesize thousands of clinical literature papers', 'ringkasan teks ilmiah tidak terstruktur', 'Mempercepat siklus riset dengan pengawasan ahli']
    ],
    tip: {
      en: 'R&D literature synthesis = strong GenAI/RAG use case to accelerate research while experts keep decision authority.',
      id: 'Sintesis literatur R&D = use case kuat GenAI/RAG untuk percepat riset dengan ahli tetap memegang kendali.'
    }
  },
  {
    id: 'aib-d2-12',
    domain: 2,
    task: '2.1',
    q: {
      en: 'A sustainability-focused logistics company evaluates two candidate AI designs that achieve similar customer satisfaction: Design 1 runs an oversized flagship model for every simple lookup; Design 2 routes routine lookups to a smaller, efficient model and reserves larger models for complex reasoning. Which prioritization criterion favors Design 2?',
      id: 'Sebuah perusahaan logistik yang fokus pada keberlanjutan mengevaluasi dua rancangan AI dengan kepuasan pelanggan setara: Desain 1 menjalankan model flagship raksasa untuk setiap pencarian sederhana; Desain 2 mengarahkan pencarian rutin ke model lebih kecil dan efisien serta mencadangkan model besar untuk penalaran kompleks. Kriteria prioritas mana yang mengunggulkan Desain 2?'
    },
    options: [
      { en: 'Maximizing token expenditure per transaction', id: 'Memaksimalkan pengeluaran token per transaksi' },
      { en: 'Ignoring feasibility in favor of maximum model size', id: 'Mengabaikan kelayakan demi ukuran model maksimal' },
      { en: 'Eliminating human oversight completely', id: 'Menghilangkan pengawasan manusia sepenuhnya' },
      { en: 'Sustainability and cost efficiency—achieving target business outcomes with the smallest, most energy- and cost-efficient model fit for the task', id: 'Sustainability (keberlanjutan) dan efisiensi biaya—mencapai hasil bisnis target dengan model terkecil yang paling hemat energi dan biaya sesuai tugasnya' }
    ],
    answer: 3,
    why: {
      en: 'Sustainability and cost optimization are core AI prioritization criteria. Right-sizing models to the task lowers both ongoing inference costs and environmental/energy footprint without sacrificing business outcomes.',
      id: 'Keberlanjutan (sustainability) dan optimasi biaya adalah kriteria inti prioritas AI. Memilih ukuran model yang pas dengan tugas menekan biaya inference sekaligus jejak energi/lingkungan tanpa mengorbankan hasil bisnis.'
    },
    wrong: [
      { en: 'Businesses aim to optimize spend, not inflate token charges.', id: 'Bisnis bertujuan mengoptimalkan biaya, bukan membesarkan tagihan token.' },
      { en: 'Oversized models hurt both cost sustainability and latency.', id: 'Model kebesaran justru merugikan keberlanjutan biaya dan memperlambat latensi.' },
      { en: 'Model right-sizing is about efficiency and sustainability, not removing governance oversight.', id: 'Pemilihan ukuran model tepat soal efisiensi dan keberlanjutan, bukan menghapus pengawasan.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['smaller, efficient model', 'right-sizing model sesuai tugas', 'Hemat biaya & energi'],
      ['sustainability-focused', 'keberlanjutan operasional & lingkungan', 'Salah satu dari 4 kriteria prioritas portofolio']
    ],
    tip: {
      en: 'Right-size AI models: use the smallest model that meets business quality to optimize both cost and sustainability.',
      id: 'Pilih model sekecil mungkin yang memenuhi target kualitas → hemat biaya sekaligus ramah lingkungan (sustainability).'
    }
  },
  {
    id: 'aib-d2-13',
    domain: 2,
    task: '2.1',
    q: {
      en: 'A B2B software company wants to allow non-technical business analysts and executives to explore sales dashboards, ask natural-language questions over business metrics, and collaborate on insights with predictable per-user pricing. Which AWS product aligns best with this requirement?',
      id: 'Sebuah perusahaan software B2B ingin memungkinkan analis bisnis non-teknis dan eksekutif menjelajahi dashboard penjualan, mengajukan pertanyaan bahasa alami atas metrik bisnis, serta berkolaborasi pada insight dengan harga per pengguna yang terprediksi. Produk AWS mana yang paling selaras?'
    },
    options: [
      { en: 'Amazon Quick', id: 'Amazon Quick' },
      { en: 'Amazon Q Developer', id: 'Amazon Q Developer' },
      { en: 'AWS Budgets', id: 'AWS Budgets' },
      { en: 'ISO/IEC 23053', id: 'ISO/IEC 23053' }
    ],
    answer: 0,
    why: {
      en: 'Amazon Quick provides an AI-powered business workspace and analytics experience designed for business users with per-user pricing.',
      id: 'Amazon Quick menyediakan ruang kerja dan analitik bisnis berbasis AI untuk pengguna bisnis non-teknis dengan skema harga per pengguna (per-user pricing).'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'Amazon Q Developer is aimed at software developers writing and reviewing code in IDEs, not business analysts exploring BI metrics.', id: 'Amazon Q Developer ditujukan untuk software developer yang menulis dan meninjau kode di IDE, bukan analis bisnis.' },
      { en: 'AWS Budgets tracks AWS cloud spending alerts, not interactive sales analytics.', id: 'AWS Budgets memantau batas anggaran belanja cloud AWS, bukan analitik penjualan interaktif.' },
      { en: 'ISO/IEC 23053 is an international ML AI framework standard, not a software product.', id: 'ISO/IEC 23053 adalah standar framework AI berbasis ML, bukan produk perangkat lunak.' }
    ],
    keywords: [
      ['non-technical business analysts and executives', 'pengguna bisnis non-teknis', 'Amazon Quick'],
      ['per-user pricing', 'skema harga per pengguna', 'Model harga Amazon Quick']
    ],
    tip: {
      en: 'AI business analytics/workspace for non-technical teams with per-user pricing → Amazon Quick.',
      id: 'Ruang kerja & analitik AI untuk tim bisnis non-teknis dengan harga per-user → Amazon Quick.'
    }
  },
  {
    id: 'aib-d2-14',
    domain: 2,
    task: '2.2',
    q: {
      en: 'A customer operations VP launches a GenAI ticket-drafting assistant and immediately tells the board it reduced handle time by 35%. However, nobody measured average handle time before launch. What critical value-measurement practice was missed?',
      id: 'Seorang VP customer operations meluncurkan asisten GenAI pembuat draf tiket dan langsung melapor ke dewan bahwa waktu penanganan turun 35%. Namun, tidak ada yang pernah mengukur rata-rata waktu penanganan sebelum peluncuran. Praktik pengukuran nilai kritis apa yang terlewat?'
    },
    options: [
      { en: 'Buying Provisioned Throughput before the pilot started', id: 'Membeli Provisioned Throughput sebelum pilot dimulai' },
      { en: 'Establishing baseline metrics before implementing the AI solution so post-launch impact can be measured accurately', id: 'Menetapkan baseline metrics sebelum mengimplementasikan solusi AI agar dampak pasca-peluncuran bisa diukur secara akurat' },
      { en: 'Replacing customer satisfaction surveys with fine-tuning jobs', id: 'Mengganti survei kepuasan pelanggan dengan pekerjaan fine-tuning' },
      { en: 'Removing all intangible KPIs from board reports', id: 'Menghapus semua KPI intangible dari laporan dewan' }
    ],
    answer: 1,
    why: {
      en: 'You cannot credibly quantify improvement without a pre-launch baseline. Recording baseline metrics (such as current handle time, cost per ticket, and CSAT) before launch is essential to prove actual AI value.',
      id: 'Kamu tidak dapat membuktikan peningkatan secara kredibel tanpa baseline sebelum peluncuran. Mencatat baseline metrics (seperti waktu penanganan awal, biaya per tiket, dan CSAT) sebelum launch wajib untuk membuktikan dampak nyata AI.'
    },
    wrong: [
      { en: 'Pricing capacity commitments do not fix missing performance measurements.', id: 'Komitmen kapasitas harga tidak memperbaiki pengukuran performa yang hilang.' },
      { en: '', id: '' },
      { en: 'Fine-tuning is a model adaptation method, not a customer feedback metric.', id: 'Fine-tuning adalah metode adaptasi model, bukan metrik umpan balik pelanggan.' },
      { en: 'Intangible KPIs like CSAT complement tangible metrics; the missing step here is pre-launch baseline measurement.', id: 'KPI intangible seperti CSAT justru melengkapi metrik tangible; langkah yang terlewat di sini adalah pengukuran baseline awal.' }
    ],
    keywords: [
      ['nobody measured average handle time before launch', 'tidak ada data kondisi awal', 'Wajib establish baseline metrics before launch'],
      ['reduced handle time by 35%', 'klaim dampak tanpa pembanding', 'Baseline membuktikan efek adopsi AI secara objektif']
    ],
    tip: {
      en: 'Always measure baseline metrics BEFORE launching AI—otherwise you cannot prove real improvement.',
      id: 'Selalu ukur baseline metrics SEBELUM launch AI—kalau tidak, dampak nyata tak bisa dibuktikan.'
    }
  },
  {
    id: 'aib-d2-15',
    domain: 2,
    task: '2.2',
    q: {
      en: 'An enterprise AI scorecard lists four KPIs: (1) annual operating cost reduction, (2) incremental revenue growth, (3) customer satisfaction score (CSAT), and (4) employee job satisfaction and perceived productivity. How should a strategist classify these KPIs?',
      id: 'Sebuah kartu skor AI perusahaan mencantumkan empat KPI: (1) penurunan biaya operasional tahunan, (2) pertumbuhan pendapatan tambahan, (3) skor kepuasan pelanggan (CSAT), dan (4) kepuasan kerja serta persepsi produktivitas karyawan. Bagaimana strategist harus mengklasifikasikan KPI ini?'
    },
    options: [
      { en: 'All four are intangible benefits because none can be tracked on a dashboard.', id: 'Keempatnya adalah manfaat intangible karena tidak ada yang bisa dilacak di dashboard.' },
      { en: 'CSAT and employee satisfaction are tangible financial KPIs, while cost reduction and revenue are intangible.', id: 'CSAT dan kepuasan karyawan adalah KPI finansial tangible, sedangkan penghematan biaya dan pendapatan bersifat intangible.' },
      { en: 'Cost reduction and revenue growth are tangible benefits, while CSAT and employee satisfaction/productivity perception are intangible benefits—both belong in a balanced AI business case.', id: 'Penurunan biaya dan pertumbuhan pendapatan adalah manfaat tangible, sedangkan CSAT dan kepuasan/persepsi produktivitas karyawan adalah manfaat intangible—keduanya penting dalam business case AI yang seimbang.' },
      { en: 'Only cost reduction should ever be reported because intangible benefits have zero business value.', id: 'Hanya penurunan biaya yang boleh dilaporkan karena manfaat intangible tidak punya nilai bisnis.' }
    ],
    answer: 2,
    why: {
      en: 'Tangible KPIs map directly to hard financial outcomes (cost reduction, revenue growth), while intangible KPIs capture vital qualitative/experience gains (customer satisfaction, employee productivity and morale). Strong AI value reporting tracks both.',
      id: 'KPI tangible langsung mengacu pada hasil finansial keras (penghematan biaya, pertumbuhan pendapatan), sedangkan KPI intangible menangkap nilai pengalaman penting (CSAT, produktivitas dan semangat kerja karyawan). Laporan nilai AI yang kuat melacak keduanya.'
    },
    wrong: [
      { en: 'Cost reduction and revenue growth are directly measurable tangible financial metrics, and all four can be tracked on dashboards.', id: 'Penghematan biaya dan pertumbuhan pendapatan adalah metrik finansial tangible yang terukur langsung, dan keempatnya bisa dipantau di dashboard.' },
      { en: 'This swaps the two categories: cost and revenue are tangible, while satisfaction scores are intangible.', id: 'Ini menukar dua kategorinya: biaya dan pendapatan itu tangible, sedangkan skor kepuasan itu intangible.' },
      { en: '', id: '' },
      { en: 'Intangible benefits like CSAT and employee retention often drive long-term financial growth and adoption success.', id: 'Manfaat intangible seperti CSAT dan retensi karyawan sering mendorong pertumbuhan finansial dan adopsi jangka panjang.' }
    ],
    keywords: [
      ['annual operating cost reduction', 'manfaat finansial langsung', 'Tangible KPI'],
      ['customer satisfaction score (CSAT)', 'manfaat pengalaman non-uang langsung', 'Intangible KPI']
    ],
    tip: {
      en: 'Tangible = hard money (cost savings, revenue); Intangible = experience/capability (CSAT, employee productivity). Track both.',
      id: 'Tangible = uang nyata (hemat biaya, revenue); Intangible = pengalaman/kapabilitas (CSAT, produktivitas). Pantau keduanya.'
    }
  },
  {
    id: 'aib-d2-16',
    domain: 2,
    task: '2.2',
    q: {
      en: 'A retail company invests a total Year-1 cost of $200,000 (including data prep, integration, training, and ongoing inference) in an AI customer support assistant. During Year 1, the assistant generates $300,000 in verified operational cost savings and time-saving benefits. Using the standard ROI formula, what is the Year-1 ROI?',
      id: 'Sebuah perusahaan ritel mengeluarkan total biaya Tahun ke-1 sebesar $200.000 (termasuk persiapan data, integrasi, pelatihan, dan inference berjalan) untuk asisten layanan pelanggan AI. Selama Tahun ke-1, asisten tersebut menghasilkan manfaat terverifikasi sebesar $300.000 dari penghematan biaya operasional dan waktu. Dengan rumus ROI standar, berapa ROI Tahun ke-1?'
    },
    options: [
      { en: '33%', id: '33%' },
      { en: '150%', id: '150%' },
      { en: '67%', id: '67%' },
      { en: '50%', id: '50%' }
    ],
    answer: 3,
    why: {
      en: 'ROI = (Benefit − Cost) / Cost = ($300,000 − $200,000) / $200,000 = $100,000 / $200,000 = 0.50, or 50%.',
      id: 'ROI = (Benefit − Cost) / Cost = ($300.000 − $200.000) / $200.000 = $100.000 / $200.000 = 0,50 atau 50%.'
    },
    wrong: [
      { en: '33% divides net benefit ($100,000) by total benefit ($300,000) instead of dividing by total cost ($200,000).', id: '33% membagi manfaat bersih ($100.000) dengan total manfaat ($300.000), padahal rumus ROI membagi dengan total biaya ($200.000).' },
      { en: '150% divides gross benefit ($300,000) by cost ($200,000) without subtracting the $200,000 cost first.', id: '150% membagi manfaat kotor ($300.000) dengan biaya ($200.000) tanpa mengurangkan biaya $200.000 terlebih dahulu.' },
      { en: '67% divides cost ($200,000) by benefit ($300,000), which is a cost-to-benefit ratio rather than ROI.', id: '67% membagi biaya ($200.000) dengan manfaat ($300.000), yang merupakan rasio biaya-terhadap-manfaat bukan ROI.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['Year-1 cost of $200,000', 'total biaya (Cost = $200.000)', 'Penyebut & pengurang rumus ROI'],
      ['$300,000 in verified operational cost savings', 'total manfaat (Benefit = $300.000)', 'ROI = (300k − 200k) / 200k = 50%']
    ],
    tip: {
      en: 'ROI = (Benefit − Cost) / Cost. Here ($300k − $200k) / $200k = 50%.',
      id: 'ROI = (Benefit − Cost) / Cost. Di sini ($300k − $200k) / $200k = 50%.'
    }
  },
  {
    id: 'aib-d2-17',
    domain: 2,
    task: '2.2',
    q: {
      en: 'One month into a 12-month enterprise AI rollout, annual revenue lift and cost savings have not yet appeared on financial statements. Which metrics should the AI Business Strategist monitor right now to predict whether the project is on track for success?',
      id: 'Baru satu bulan dari peluncuran AI perusahaan berjangka 12 bulan, kenaikan pendapatan tahunan dan penghematan biaya belum terlihat di laporan keuangan. Metrik mana yang harus dipantau AI Business Strategist sekarang untuk memprediksi apakah proyek berada di jalur sukses?'
    },
    options: [
      { en: 'Leading indicators such as weekly active users, adoption rate across target teams, pilot engagement, and output acceptance rate', id: 'Leading indicators seperti pengguna aktif mingguan, tingkat adopsi di tim target, keterlibatan pilot, dan tingkat penerimaan output AI' },
      { en: 'Only lagging indicators like multi-year stock price appreciation', id: 'Hanya lagging indicators seperti kenaikan harga saham multi-tahun' },
      { en: 'Wait 11 months without tracking anything until annual accounting closes', id: 'Menunggu 11 bulan tanpa melacak apa pun sampai tutup buku tahunan' },
      { en: 'Count only the number of slides presented during the kickoff meeting', id: 'Hanya menghitung jumlah slide yang dipresentasikan saat rapat kickoff' }
    ],
    answer: 0,
    why: {
      en: 'Leading indicators (adoption, active usage, pilot engagement, acceptance of AI suggestions) give early predictive signals of project trajectory long before lagging financial results like annual ROI materialize.',
      id: 'Leading indicators (adopsi, pemakaian aktif, partisipasi pilot, tingkat penerimaan saran AI) memberi sinyal prediksi dini atas arah proyek jauh sebelum hasil finansial lagging seperti ROI tahunan muncul.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'Lagging indicators confirm outcomes only after considerable time has passed and are too slow for early course correction.', id: 'Lagging indicators baru mengonfirmasi hasil setelah waktu lama berlalu sehingga terlambat untuk koreksi dini.' },
      { en: 'Waiting 11 months blinds leadership to adoption friction until it is too late to intervene.', id: 'Menunggu 11 bulan membuat pimpinan buta terhadap hambatan adopsi sampai terlambat bertindak.' },
      { en: 'Kickoff slide counts measure presentation volume, not employee adoption or value trajectory.', id: 'Jumlah slide kickoff hanya mengukur banyaknya presentasi, bukan adopsi karyawan atau arah nilai proyek.' }
    ],
    keywords: [
      ['One month into a 12-month enterprise AI rollout', 'tahap awal sebelum hasil finansial muncul', 'Pantau leading indicators'],
      ['predict whether the project is on track', 'sinyal prediktif dini', 'Adopsi, penggunaan aktif, partisipasi pilot']
    ],
    tip: {
      en: 'Leading indicators = early adoption/usage/pilot engagement; Lagging indicators = final ROI/revenue/cost savings.',
      id: 'Leading indicators = adopsi/penggunaan/pilot awal; Lagging indicators = hasil akhir ROI/revenue/penghematan.'
    }
  },
  {
    id: 'aib-d2-18',
    domain: 2,
    task: '2.2',
    q: {
      en: 'A project manager pitches an AI initiative claiming a 212.5% ROI by counting only the $80,000 initial build cost against $250,000 in Year-1 benefits. The CFO adds $40,000 for data preparation and integration plus $80,000 for change management, monitoring, and ongoing Year-1 inference. What is the true Year-1 ROI using full Total Cost of Ownership (TCO)?',
      id: 'Seorang manajer proyek mengajukan inisiatif AI dengan klaim ROI 212,5% karena hanya menghitung biaya bangun awal $80.000 dibanding manfaat Tahun ke-1 sebesar $250.000. CFO menambahkan $40.000 untuk persiapan data & integrasi serta $80.000 untuk change management, monitoring, dan inference Tahun ke-1. Berapa ROI Tahun ke-1 sebenarnya memakai Total Cost of Ownership (TCO) penuh?'
    },
    options: [
      { en: '212.5%', id: '212,5%' },
      { en: '25%', id: '25%' },
      { en: '125%', id: '125%' },
      { en: '20%', id: '20%' }
    ],
    answer: 1,
    why: {
      en: 'Full Year-1 TCO = $80,000 (build) + $40,000 (data prep & integration) + $80,000 (change management, monitoring & ongoing inference) = $200,000. ROI = ($250,000 − $200,000) / $200,000 = $50,000 / $200,000 = 25%.',
      id: 'TCO penuh Tahun ke-1 = $80.000 (bangun) + $40.000 (persiapan data & integrasi) + $80.000 (change management, monitoring & inference berjalan) = $200.000. ROI = ($250.000 − $200.000) / $200.000 = $50.000 / $200.000 = 25%.'
    },
    wrong: [
      { en: '212.5% omits data preparation, integration, change management, monitoring, and ongoing inference costs, severely overstating ROI.', id: '212,5% mengabaikan biaya persiapan data, integrasi, change management, monitoring, dan inference berjalan sehingga melebih-lebihkan ROI.' },
      { en: '', id: '' },
      { en: '125% divides gross benefit ($250,000) by TCO ($200,000) without subtracting TCO first.', id: '125% membagi manfaat kotor ($250.000) dengan TCO ($200.000) tanpa mengurangkan TCO terlebih dahulu.' },
      { en: '20% divides net benefit ($50,000) by gross benefit ($250,000) instead of dividing by TCO ($200,000).', id: '20% membagi manfaat bersih ($50.000) dengan manfaat kotor ($250.000), bukan membagi dengan TCO ($200.000).' }
    ],
    keywords: [
      ['Total Cost of Ownership (TCO)', 'seluruh biaya termasuk data prep, integrasi, change management, monitoring & inference', 'Total TCO = $200.000'],
      ['$250,000 in Year-1 benefits', 'manfaat Tahun ke-1', 'ROI = (250k − 200k) / 200k = 25%']
    ],
    tip: {
      en: 'Always calculate ROI with full TCO (data prep + integration + change management + monitoring + ongoing inference).',
      id: 'Selalu hitung ROI pakai TCO penuh (data prep + integrasi + change management + monitoring + ongoing inference).'
    }
  },
  {
    id: 'aib-d2-19',
    domain: 2,
    task: '2.2',
    q: {
      en: 'A media company needs to summarize 500,000 archived video transcripts overnight once a week on Amazon Bedrock. Real-time instant replies are unnecessary, and minimizing cost is the top priority. Which Amazon Bedrock pricing option fits best?',
      id: 'Sebuah perusahaan media perlu meringkas 500.000 transkrip video arsip semalaman sekali seminggu di Amazon Bedrock. Balasan instan real-time tidak dibutuhkan, dan menekan biaya adalah prioritas utama. Opsi harga Amazon Bedrock mana yang paling tepat?'
    },
    options: [
      { en: 'On-demand single interactive calls during peak business hours', id: 'Panggilan interaktif tunggal on-demand pada jam sibuk' },
      { en: 'Per-user seat licensing for every archived transcript', id: 'Lisensi per kursi pengguna untuk setiap transkrip arsip' },
      { en: 'Batch inference, which processes large offline volumes asynchronously at a discount compared to on-demand pricing', id: 'Batch inference, yang memproses volume massal offline secara asinkron dengan diskon dibanding harga on-demand' },
      { en: 'Provisioned Throughput reserved 24/7 even though the job only runs once a week', id: 'Provisioned Throughput yang dipesan 24/7 padahal pekerjaan hanya jalan sekali seminggu' }
    ],
    answer: 2,
    why: {
      en: 'Amazon Bedrock batch inference is specifically built for large-scale asynchronous jobs that do not need real-time responses, offering a discount compared to standard on-demand token pricing.',
      id: 'Batch inference di Amazon Bedrock memang dirancang untuk pekerjaan massal asinkron yang tidak butuh respons real-time, dengan diskon biaya dibanding tarif on-demand biasa.'
    },
    wrong: [
      { en: 'Standard on-demand single calls miss out on batch inference discounts for non-urgent bulk jobs.', id: 'Panggilan tunggal on-demand melewatkan diskon batch inference untuk pekerjaan massal tidak mendesak.' },
      { en: 'Amazon Bedrock does not bill archived transcript jobs per user seat.', id: 'Amazon Bedrock tidak menagih pekerjaan transkrip arsip dengan skema per kursi pengguna.' },
      { en: '', id: '' },
      { en: '24/7 Provisioned Throughput pays for idle dedicated capacity six days a week when the workload is periodic.', id: 'Provisioned Throughput 24/7 membayar kapasitas terdedikasi menganggur enam hari seminggu untuk beban berkala.' }
    ],
    keywords: [
      ['500,000 archived video transcripts overnight once a week', 'volume massal offline & tidak mendesak', 'Amazon Bedrock Batch inference'],
      ['minimizing cost', 'diskon dibanding on-demand', 'Batch inference lebih hemat dari on-demand']
    ],
    tip: {
      en: 'Bedrock pricing: On-demand (flexible per token), Batch inference (discount for bulk offline jobs), Provisioned Throughput (dedicated steady high traffic).',
      id: 'Harga Bedrock: On-demand (per token fleksibel), Batch inference (diskon massal offline), Provisioned Throughput (kapasitas tetap beban tinggi stabil).'
    }
  },
  {
    id: 'aib-d2-20',
    domain: 2,
    task: '2.2',
    q: {
      en: 'An AI drafting assistant helps a team of 20 contract specialists save 5 hours per week each across 50 working weeks per year. Their blended labor rate is $40 per hour, and the full annual TCO of the AI solution is $160,000. Assuming saved time is productively redeployed, what is the annual ROI?',
      id: 'Sebuah asisten AI membantu tim berisi 20 spesialis kontrak menghemat masing-masing 5 jam per minggu selama 50 minggu kerja per tahun. Tarif tenaga kerja rata-ratanya $40 per jam, dan TCO tahunan penuh solusi AI adalah $160.000. Dengan asumsi waktu yang dihemat dialihkan ke kerja produktif, berapa ROI tahunannya?'
    },
    options: [
      { en: '125%', id: '125%' },
      { en: '20%', id: '20%' },
      { en: '50%', id: '50%' },
      { en: '25%', id: '25%' }
    ],
    answer: 3,
    why: {
      en: 'Annual time-saving benefit = 20 specialists × 5 hours/week × 50 weeks × $40/hour = 5,000 hours × $40 = $200,000. Annual ROI = ($200,000 − $160,000) / $160,000 = $40,000 / $160,000 = 25%.',
      id: 'Manfaat penghematan waktu tahunan = 20 spesialis × 5 jam/minggu × 50 minggu × $40/jam = 5.000 jam × $40 = $200.000. ROI tahunan = ($200.000 − $160.000) / $160.000 = $40.000 / $160.000 = 25%.'
    },
    wrong: [
      { en: '125% divides total benefit ($200,000) by TCO ($160,000) without subtracting the $160,000 cost.', id: '125% membagi manfaat total ($200.000) dengan TCO ($160.000) tanpa mengurangkan biaya $160.000.' },
      { en: '20% divides net benefit ($40,000) by gross benefit ($200,000) instead of by cost ($160,000).', id: '20% membagi manfaat bersih ($40.000) dengan manfaat kotor ($200.000), bukan dengan biaya ($160.000).' },
      { en: '50% overstates the $40,000 net gain relative to the $160,000 TCO.', id: '50% melebih-lebihkan manfaat bersih $40.000 terhadap TCO $160.000.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['20 contract specialists save 5 hours per week each across 50 working weeks', '5.000 jam × $40 = $200.000 benefit', 'Hitung total manfaat waktu'],
      ['full annual TCO of the AI solution is $160,000', 'Cost = $160.000', 'ROI = (200k − 160k) / 160k = 25%']
    ],
    tip: {
      en: 'Time-savings ROI: first convert hours saved × hourly rate into Benefit, then compute (Benefit − Cost) / Cost.',
      id: 'ROI penghematan waktu: ubah dulu jam hemat × tarif per jam jadi Benefit, lalu hitung (Benefit − Cost) / Cost.'
    }
  },
  {
    id: 'aib-d2-21',
    domain: 2,
    task: '2.2',
    q: {
      en: 'Before presenting a new AI business case to the finance committee, a strategist wants to estimate projected AWS AI service expenses upfront, then after launch track actual spending trends and trigger automatic alerts if monthly usage nears the approved cap. Which three AWS cost tools match these steps in order?',
      id: 'Sebelum mempresentasikan business case AI baru ke komite keuangan, seorang strategist ingin memperkirakan proyeksi biaya layanan AI AWS di awal, lalu setelah peluncuran melacak tren pengeluaran aktual dan memicu peringatan otomatis jika pemakaian bulanan mendekati batas anggaran. Tiga alat biaya AWS mana yang cocok secara berurutan?'
    },
    options: [
      { en: 'AWS Pricing Calculator (estimate upfront) → AWS Cost Explorer (track actual trends) → AWS Budgets (spending threshold alerts)', id: 'AWS Pricing Calculator (estimasi di awal) → AWS Cost Explorer (lacak tren aktual) → AWS Budgets (peringatan batas anggaran)' },
      { en: 'AWS Budgets (estimate upfront) → AWS Marketplace (track trends) → AWS AI Service Cards (billing alerts)', id: 'AWS Budgets (estimasi di awal) → AWS Marketplace (lacak tren) → AWS AI Service Cards (peringatan tagihan)' },
      { en: 'AWS Cost Explorer (estimate before launch) → AWS Pricing Calculator (billing alerts) → Amazon Quick (shutdown accounts)', id: 'AWS Cost Explorer (estimasi sebelum launch) → AWS Pricing Calculator (peringatan tagihan) → Amazon Quick (tutup akun)' },
      { en: 'Amazon Bedrock Guardrails (estimate upfront) → ISO/IEC 42001 (track trends) → NIST AI RMF (spending alerts)', id: 'Amazon Bedrock Guardrails (estimasi di awal) → ISO/IEC 42001 (lacak tren) → NIST AI RMF (peringatan pengeluaran)' }
    ],
    answer: 0,
    why: {
      en: 'AWS Pricing Calculator models expected costs before launch, AWS Cost Explorer visualizes and analyzes actual spend trends over time, and AWS Budgets sends proactive alerts when spend or forecasted spend approaches a threshold.',
      id: 'AWS Pricing Calculator memodelkan perkiraan biaya sebelum launch, AWS Cost Explorer memvisualisasikan dan menganalisis tren pengeluaran aktual, dan AWS Budgets mengirim peringatan proaktif saat biaya mendekati ambang batas.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'AWS Marketplace is for third-party procurement and AWS AI Service Cards are transparency docs, not cost-tracking or alert tools.', id: 'AWS Marketplace untuk pengadaan pihak ketiga dan AWS AI Service Cards adalah dokumentasi transparansi, bukan alat pelacak atau peringatan biaya.' },
      { en: 'Cost Explorer reviews historical/actual spend rather than upfront pre-launch modeling, and Pricing Calculator does not send budget alerts.', id: 'Cost Explorer meninjau belanja aktual bukan estimasi awal, dan Pricing Calculator tidak mengirim peringatan anggaran.' },
      { en: 'Guardrails, ISO/IEC 42001, and NIST AI RMF address AI safety and governance, not AWS billing estimation or alerts.', id: 'Guardrails, ISO/IEC 42001, dan NIST AI RMF berfokus pada keselamatan dan tata kelola AI, bukan estimasi atau peringatan tagihan AWS.' }
    ],
    keywords: [
      ['estimate projected AWS AI service expenses upfront', 'estimasi biaya sebelum jalan', 'AWS Pricing Calculator'],
      ['track actual spending trends', 'analisis tren pengeluaran aktual', 'AWS Cost Explorer'],
      ['trigger automatic alerts if monthly usage nears the approved cap', 'peringatan batas anggaran', 'AWS Budgets']
    ],
    tip: {
      en: 'Plan before launch → Pricing Calculator; Analyze actual spend → Cost Explorer; Threshold alerts → AWS Budgets.',
      id: 'Estimasi awal → Pricing Calculator; Cek tren aktual → Cost Explorer; Peringatan batas → AWS Budgets.'
    }
  },
  {
    id: 'aib-d2-22',
    domain: 2,
    task: '2.2',
    q: {
      en: 'A global contact center runs a mission-critical customer-facing GenAI assistant on Amazon Bedrock with high, steady, predictable traffic around the clock and requires guaranteed dedicated capacity. Which Amazon Bedrock pricing model is designed for this usage pattern?',
      id: 'Sebuah contact center global menjalankan asisten GenAI pelanggan yang kritis di Amazon Bedrock dengan trafik tinggi, stabil, dan terprediksi sepanjang waktu serta membutuhkan kapasitas terdedikasi yang terjamin. Model harga Amazon Bedrock mana yang dirancang untuk pola ini?'
    },
    options: [
      { en: 'Per-user seat pricing', id: 'Harga per kursi pengguna (per-user pricing)' },
      { en: 'Provisioned Throughput for dedicated capacity', id: 'Provisioned Throughput untuk kapasitas terdedikasi' },
      { en: 'Offline batch inference only', id: 'Batch inference offline saja' },
      { en: 'AWS Marketplace one-time software license', id: 'Lisensi perangkat lunak sekali bayar AWS Marketplace' }
    ],
    answer: 1,
    why: {
      en: 'Amazon Bedrock Provisioned Throughput reserves dedicated inference capacity for high, consistent, predictable workloads requiring guaranteed throughput.',
      id: 'Provisioned Throughput di Amazon Bedrock menyediakan kapasitas inference terdedikasi untuk beban kerja tinggi yang stabil dan terprediksi serta butuh throughput terjamin.'
    },
    wrong: [
      { en: 'Per-user pricing applies to products like Amazon Quick, not Bedrock model inference capacity.', id: 'Harga per pengguna berlaku untuk produk seperti Amazon Quick, bukan kapasitas inference model Bedrock.' },
      { en: '', id: '' },
      { en: 'Batch inference is asynchronous offline processing and does not serve live customer contact center conversations.', id: 'Batch inference adalah pemrosesan asinkron offline dan tidak melayani percakapan live contact center.' },
      { en: 'Bedrock model inference is billed via on-demand, batch, or Provisioned Throughput—not a one-time Marketplace license.', id: 'Inference model Bedrock ditagih lewat on-demand, batch, atau Provisioned Throughput—bukan lisensi sekali bayar Marketplace.' }
    ],
    keywords: [
      ['high, steady, predictable traffic', 'beban tinggi & konsisten', 'Provisioned Throughput'],
      ['guaranteed dedicated capacity', 'kapasitas terdedikasi di Amazon Bedrock', 'Amazon Bedrock Provisioned Throughput']
    ],
    tip: {
      en: 'Steady high Bedrock traffic needing dedicated capacity → Provisioned Throughput.',
      id: 'Trafik Bedrock tinggi & stabil yang butuh kapasitas terdedikasi → Provisioned Throughput.'
    }
  },
  {
    id: 'aib-d2-23',
    domain: 2,
    task: '2.2',
    q: {
      en: 'A finance leader asks how pricing differs conceptually between Amazon SageMaker AI, Amazon Bedrock (on-demand), and Amazon Quick so budgets can be modeled properly. Which comparison is accurate?',
      id: 'Seorang pemimpin keuangan menanyakan perbedaan konsep harga antara Amazon SageMaker AI, Amazon Bedrock (on-demand), dan Amazon Quick agar anggaran bisa dimodelkan dengan benar. Perbandingan mana yang akurat?'
    },
    options: [
      { en: 'All three services use identical flat per-user monthly pricing.', id: 'Ketiga layanan memakai harga bulanan tetap per pengguna yang persis sama.' },
      { en: 'Amazon SageMaker AI charges per output token, Amazon Bedrock charges per employee seat, and Amazon Quick charges per GPU instance.', id: 'Amazon SageMaker AI menagih per output token, Amazon Bedrock per kursi karyawan, dan Amazon Quick per instance GPU.' },
      { en: 'Amazon SageMaker AI charges for compute/instances used, Amazon Bedrock on-demand charges per input/output token, and Amazon Quick uses per-user pricing.', id: 'Amazon SageMaker AI menagih sesuai compute/instance yang dipakai, Amazon Bedrock on-demand menagih per input/output token, dan Amazon Quick memakai harga per pengguna.' },
      { en: 'All three services are completely free once an organization creates an AWS account.', id: 'Ketiga layanan sepenuhnya gratis begitu organisasi membuat akun AWS.' }
    ],
    answer: 2,
    why: {
      en: 'Each service matches its operational model: SageMaker AI bills for compute/instances used, Bedrock on-demand bills per input/output token (with batch and Provisioned Throughput options), and Amazon Quick uses per-user pricing.',
      id: 'Masing-masing layanan sesuai model operasinya: SageMaker AI ditagih berdasar compute/instance yang dipakai, Bedrock on-demand per input/output token (plus opsi batch & Provisioned Throughput), dan Amazon Quick per pengguna.'
    },
    wrong: [
      { en: 'Only Amazon Quick uses per-user pricing; Bedrock and SageMaker AI bill on usage/tokens or compute instances.', id: 'Hanya Amazon Quick yang memakai harga per pengguna; Bedrock dan SageMaker AI menagih berdasarkan token/kapasitas atau compute instance.' },
      { en: 'This scrambles all three pricing models across the wrong services.', id: 'Ini menukar ketiga model harga ke layanan yang keliru.' },
      { en: '', id: '' },
      { en: 'Production enterprise AI workloads incur ongoing usage, compute, or user-based charges that must be budgeted.', id: 'Beban kerja AI produksi perusahaan menimbulkan biaya pemakaian, compute, atau pengguna yang wajib dianggarkan.' }
    ],
    keywords: [
      ['Amazon SageMaker AI', 'bayar sesuai compute/instance', 'Compute-based pricing'],
      ['Amazon Bedrock (on-demand)', 'bayar per input/output token', 'Token-based pricing'],
      ['Amazon Quick', 'harga per pengguna', 'Per-user pricing']
    ],
    tip: {
      en: 'SageMaker AI = compute/instances; Bedrock on-demand = input/output tokens; Amazon Quick = per-user.',
      id: 'SageMaker AI = compute/instance; Bedrock on-demand = input/output token; Amazon Quick = per pengguna.'
    }
  },
  {
    id: 'aib-d2-24',
    domain: 2,
    task: '2.2',
    q: {
      en: 'An enterprise completes Year 1 of a document-routing AI pilot with $150,000 in full TCO and $120,000 in measured Year-1 financial benefit. What is the Year-1 ROI, and how should leadership interpret it?',
      id: 'Sebuah perusahaan menyelesaikan Tahun ke-1 pilot AI routing dokumen dengan TCO penuh $150.000 dan manfaat finansial Tahun ke-1 terukur sebesar $120.000. Berapa ROI Tahun ke-1, dan bagaimana pimpinan harus menafsirkannya?'
    },
    options: [
      { en: '+25% ROI, proving immediate profitability in Year 1.', id: 'ROI +25%, membuktikan profitabilitas langsung di Tahun ke-1.' },
      { en: '+20% ROI, because $120,000 exceeds half of the investment.', id: 'ROI +20%, karena $120.000 melebihi setengah dari investasi.' },
      { en: '-25% ROI, calculated by dividing $30,000 by $120,000.', id: 'ROI -25%, dihitung dengan membagi $30.000 dengan $120.000.' },
      { en: '-20% ROI, indicating the pilot has not yet broken even in Year 1—leadership should inspect leading indicators, intangible value, and Year-2 run-rate costs before deciding to scale, optimize, or terminate.', id: 'ROI -20%, menandakan pilot belum impas di Tahun ke-1—pimpinan harus memeriksa leading indicators, nilai intangible, dan biaya operasional Tahun ke-2 sebelum memutuskan scale, optimasi, atau terminate.' }
    ],
    answer: 3,
    why: {
      en: 'ROI = ($120,000 − $150,000) / $150,000 = −$30,000 / $150,000 = −20%. A negative Year-1 ROI does not automatically mean failure if upfront setup costs drop in Year 2, but it requires rigorous review of run-rate economics, adoption, and intangible gains before scaling.',
      id: 'ROI = ($120.000 − $150.000) / $150.000 = −$30.000 / $150.000 = −20%. ROI Tahun ke-1 negatif tidak otomatis berarti gagal bila biaya awal turun di Tahun ke-2, namun wajib evaluasi ketat atas biaya operasional berjalan, adopsi, dan manfaat intangible sebelum scaling.'
    },
    wrong: [
      { en: 'When benefit ($120,000) is lower than cost ($150,000), ROI is negative, not positive.', id: 'Saat manfaat ($120.000) lebih kecil dari biaya ($150.000), ROI bernilai negatif bukan positif.' },
      { en: 'Recovering part of the cost still represents a net loss in Year 1, yielding a negative ROI.', id: 'Menutup sebagian biaya tetap merupakan rugi bersih di Tahun ke-1 sehingga ROI negatif.' },
      { en: 'Dividing −$30,000 by benefit ($120,000) uses the wrong denominator; ROI divides by cost ($150,000).', id: 'Membagi −$30.000 dengan manfaat ($120.000) salah penyebut; ROI membagi dengan biaya ($150.000).' },
      { en: '', id: '' }
    ],
    keywords: [
      ['$150,000 in full TCO', 'Cost = $150.000', 'Penyebut rumus ROI'],
      ['$120,000 in measured Year-1 financial benefit', 'Benefit = $120.000', 'ROI = (120k − 150k) / 150k = −20%']
    ],
    tip: {
      en: 'Negative ROI = (120k − 150k) / 150k = −20% → review Year-2 run-rate TCO, adoption, and intangible value before scaling.',
      id: 'ROI negatif = (120k − 150k) / 150k = −20% → tinjau TCO Tahun ke-2, adopsi, dan nilai intangible sebelum scaling.'
    }
  },
  {
    id: 'aib-d2-25',
    domain: 2,
    task: '2.2',
    q: {
      en: 'During a quarterly review, an AI initiative shows strong monthly cost spikes even though employee usage is steady. Which cost-control action should the business sponsor work with IT to implement first?',
      id: 'Saat tinjauan kuartalan, sebuah inisiatif AI menunjukkan lonjakan biaya bulanan tajam padahal pemakaian karyawan stabil. Langkah kontrol biaya mana yang harus segera dijalankan sponsor bisnis bersama IT terlebih dahulu?'
    },
    options: [
      { en: 'Use AWS Cost Explorer to pinpoint the cost driver (such as oversized models, verbose prompts, or idle SageMaker AI compute), set AWS Budgets alerts, and apply right-sizing or batching.', id: 'Gunakan AWS Cost Explorer untuk melacak pemicu biaya (seperti model terlalu besar, prompt bertele-tele, atau compute SageMaker AI menganggur), pasang peringatan AWS Budgets, dan lakukan right-sizing atau batching.' },
      { en: 'Delete all historical billing records so next quarter looks cleaner.', id: 'Menghapus semua catatan tagihan historis agar kuartal berikutnya tampak lebih bersih.' },
      { en: 'Switch all routine lookups to the largest, most expensive model available.', id: 'Memindahkan semua pencarian rutin ke model terbesar dan termahal yang tersedia.' },
      { en: 'Disable all monitoring dashboards to avoid seeing budget overruns.', id: 'Menonaktifkan seluruh dashboard monitoring agar tidak melihat pembengkakan anggaran.' }
    ],
    answer: 0,
    why: {
      en: 'Basic AI cost controls rely on visibility (AWS Cost Explorer), automated spending guardrails (AWS Budgets), and practical optimizations like model right-sizing, concise prompting, shutting down idle compute, and using batch inference where suitable.',
      id: 'Kontrol biaya AI bertumpu pada visibilitas (AWS Cost Explorer), pagar peringatan anggaran (AWS Budgets), serta optimasi praktis seperti right-sizing model, prompt ringkas, mematikan compute menganggur, dan batch inference bila sesuai.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'Hiding billing data destroys cost transparency and prevents fixing the root cause.', id: 'Menyembunyikan data tagihan merusak transparansi biaya dan gagal membereskan akar masalah.' },
      { en: 'Moving routine tasks to larger models increases token costs rather than controlling them.', id: 'Memindahkan tugas rutin ke model lebih besar justru menaikkan biaya token.' },
      { en: 'Turning off visibility guarantees worse budget surprises later.', id: 'Mematikan visibilitas hanya membuat kejutan pembengkakan anggaran makin parah.' }
    ],
    keywords: [
      ['strong monthly cost spikes', 'lonjakan biaya AI tidak terduga', 'Analisis dengan AWS Cost Explorer'],
      ['cost-control action', 'kendali & optimasi biaya', 'Cost Explorer + AWS Budgets + right-sizing']
    ],
    tip: {
      en: 'AI cost spikes → inspect with Cost Explorer, alert with AWS Budgets, optimize via right-sizing/prompting/idle shutdown.',
      id: 'Lonjakan biaya AI → cek di Cost Explorer, pasang alert AWS Budgets, optimasi lewat right-sizing/prompt/matikan idle.'
    }
  },
  {
    id: 'aib-d2-26',
    domain: 2,
    task: '2.2',
    q: {
      en: 'Which pair correctly matches a leading indicator with a lagging indicator for an enterprise AI sales-assistant rollout?',
      id: 'Pasangan mana yang paling tepat mencocokkan leading indicator dengan lagging indicator untuk peluncuran asisten penjualan AI perusahaan?'
    },
    options: [
      { en: 'Leading: annual net profit margin; Lagging: number of sales reps completing onboarding training', id: 'Leading: margin laba bersih tahunan; Lagging: jumlah sales rep yang menyelesaikan pelatihan onboarding' },
      { en: 'Leading: percentage of sales reps actively using the AI assistant weekly; Lagging: quarterly revenue growth and verified ROI', id: 'Leading: persentase sales rep yang aktif memakai asisten AI tiap minggu; Lagging: pertumbuhan pendapatan kuartalan dan ROI terverifikasi' },
      { en: 'Leading: three-year cumulative cost savings; Lagging: daily pilot login count', id: 'Leading: akumulasi penghematan biaya tiga tahun; Lagging: jumlah login pilot harian' },
      { en: 'Leading: historical baseline before AI existed; Lagging: employee attendance at the initial announcement', id: 'Leading: baseline historis sebelum AI ada; Lagging: kehadiran karyawan di pengumuman awal' }
    ],
    answer: 1,
    why: {
      en: 'Weekly active usage by sales reps is a leading indicator that predicts future business impact early, while quarterly revenue growth and verified ROI are lagging indicators confirming final financial results.',
      id: 'Pemakaian aktif mingguan oleh sales rep adalah leading indicator yang memprediksi dampak bisnis lebih awal, sedangkan pertumbuhan pendapatan kuartalan dan ROI terverifikasi adalah lagging indicator yang mengonfirmasi hasil finansial akhir.'
    },
    wrong: [
      { en: 'This reverses the concepts: net profit margin is lagging, while training completion is leading.', id: 'Ini membalikkan konsepnya: margin laba bersih adalah lagging, sedangkan penyelesaian pelatihan adalah leading.' },
      { en: '', id: '' },
      { en: 'Three-year cost savings is a lagging outcome, whereas daily pilot logins are a leading signal.', id: 'Penghematan biaya tiga tahun adalah hasil lagging, sedangkan login pilot harian adalah sinyal leading.' },
      { en: 'Pre-launch baselines are comparison benchmarks, not predictive leading indicators of active adoption.', id: 'Baseline pra-peluncuran adalah patokan pembanding, bukan indikator prediktif adopsi aktif.' }
    ],
    keywords: [
      ['leading indicator', 'sinyal prediktif awal (adopsi, pemakaian aktif)', 'Persentase sales rep aktif mingguan'],
      ['lagging indicator', 'hasil finansial akhir', 'Pertumbuhan revenue & ROI']
    ],
    tip: {
      en: 'Leading = early behavior/adoption; Lagging = downstream financial results (revenue, cost savings, ROI).',
      id: 'Leading = perilaku/adopsi awal; Lagging = hasil finansial akhir (revenue, hemat biaya, ROI).'
    }
  },
  {
    id: 'aib-d2-27',
    domain: 2,
    task: '2.3',
    q: {
      en: 'A retail executive worries that because any competitor can access the same commercial foundation models via cloud APIs, AI can never create a lasting edge. What creates a sustainable competitive advantage with AI?',
      id: 'Seorang eksekutif ritel khawatir bahwa karena semua pesaing bisa mengakses foundation model komersial yang sama lewat API cloud, AI tidak akan pernah menciptakan keunggulan jangka panjang. Apa yang menciptakan keunggulan kompetitif berkelanjutan dengan AI?'
    },
    options: [
      { en: 'Keeping all company data locked in disconnected spreadsheets so models cannot read it', id: 'Mengunci semua data perusahaan di spreadsheet terpisah agar model tidak bisa membacanya' },
      { en: 'Hiding all AI usage from customers even when transparency is legally required', id: 'Menyembunyikan semua pemakaian AI dari pelanggan meski transparansi diwajibkan hukum' },
      { en: 'Combining clean proprietary enterprise data, deep workflow integration, customer trust through Responsible AI, and fast organizational learning loops', id: 'Memadukan data proprietari perusahaan yang bersih, integrasi mendalam ke alur kerja, kepercayaan pelanggan lewat Responsible AI, dan siklus belajar organisasi yang cepat' },
      { en: 'Buying the highest number of unused software licenses in the industry', id: 'Membeli jumlah lisensi perangkat lunak tak terpakai terbanyak di industri' }
    ],
    answer: 2,
    why: {
      en: 'Foundation models are widely accessible; durable competitive moat comes from unique proprietary data, seamless embedding into core business workflows, trusted Responsible AI practices, and organizational agility.',
      id: 'Foundation model mudah diakses siapa saja; keunggulan kompetitif yang tahan lama lahir dari data proprietari yang unik, integrasi erat ke alur kerja inti, kepercayaan pelanggan via Responsible AI, dan kelincahan organisasi.'
    },
    wrong: [
      { en: 'Disconnected spreadsheets create data silos that block AI value rather than creating advantage.', id: 'Spreadsheet terpisah justru menciptakan data silos yang menghambat nilai AI.' },
      { en: 'Withholding required transparency erodes customer trust and creates regulatory risk.', id: 'Menyembunyikan transparansi yang diwajibkan menggerus kepercayaan pelanggan dan memicu risiko regulasi.' },
      { en: '', id: '' },
      { en: 'Unused licenses inflate TCO with zero strategic benefit.', id: 'Lisensi yang tidak dipakai hanya membengkakkan TCO tanpa manfaat strategis.' }
    ],
    keywords: [
      ['access the same commercial foundation models', 'model umum bisa dibeli siapa saja', 'Keunggulan bukan semata dari modelnya'],
      ['sustainable competitive advantage', 'keunggulan kompetitif berkelanjutan', 'Data proprietari + integrasi proses + kepercayaan + kelincahan']
    ],
    tip: {
      en: 'Models are commodities; sustainable AI moat = proprietary data + deep workflow integration + trust + speed of adaptation.',
      id: 'Model itu komoditas; moat AI berkelanjutan = data proprietari + integrasi proses + kepercayaan + kecepatan adaptasi.'
    }
  },
  {
    id: 'aib-d2-28',
    domain: 2,
    task: '2.3',
    q: {
      en: 'An industrial equipment maker historically earned revenue only by selling machines once and charging for emergency repairs. Using sensor analytics and AI failure prediction, it launches a subscription tier guaranteeing machine uptime. What strategic impact does this represent?',
      id: 'Sebuah produsen mesin industri dulunya hanya memperoleh pendapatan dari menjual mesin sekali dan menagih perbaikan darurat. Memanfaatkan analitik sensor dan prediksi kerusakan berbasis AI, perusahaan meluncurkan paket langganan yang menjamin uptime mesin. Dampak strategis apa yang diwakili langkah ini?'
    },
    options: [
      { en: 'Purely internal IT cost cutting with no customer-facing change', id: 'Murni pemangkasan biaya IT internal tanpa perubahan bagi pelanggan' },
      { en: 'Shadow AI adoption by factory floor staff', id: 'Adopsi shadow AI oleh staf lantai pabrik' },
      { en: 'Rule-based payroll processing', id: 'Pemrosesan gaji berbasis aturan' },
      { en: 'Business model transformation—creating a new recurring revenue stream powered by AI capabilities', id: 'Transformasi model bisnis—menciptakan sumber pendapatan berulang baru yang digerakkan kapabilitas AI' }
    ],
    answer: 3,
    why: {
      en: 'Moving from one-time hardware sales and reactive repairs to an AI-powered uptime subscription transforms the company business model and unlocks recurring revenue.',
      id: 'Beralih dari penjualan mesin sekali bayar dan perbaikan reaktif menuju langganan jaminan uptime berbasis AI mentransformasi model bisnis perusahaan dan membuka pendapatan berulang.'
    },
    wrong: [
      { en: 'Launching an uptime subscription directly reshapes the customer offering and revenue model, far beyond internal IT cost cutting.', id: 'Meluncurkan langganan uptime langsung mengubah penawaran ke pelanggan dan model pendapatan, jauh melampaui efisiensi IT internal.' },
      { en: 'This is an intentional executive-led product strategy, not unauthorized Shadow AI.', id: 'Ini adalah strategi produk resmi yang dipimpin eksekutif, bukan Shadow AI tanpa izin.' },
      { en: 'Predictive uptime subscriptions have nothing to do with payroll processing.', id: 'Langganan prediksi uptime tidak berkaitan dengan pemrosesan gaji.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['launches a subscription tier guaranteeing machine uptime', 'penawaran & aliran pendapatan baru berbasis AI', 'Transformasi model bisnis'],
      ['historically earned revenue only by selling machines once', 'pergeseran dari transaksi tunggal ke recurring', 'Business model transformation']
    ],
    tip: {
      en: 'AI creating new products, tiers, or recurring revenue streams = business model transformation (beyond mere cost cutting).',
      id: 'AI membuka produk, paket, atau sumber pendapatan baru = transformasi model bisnis (bukan sekadar potong biaya).'
    }
  },
  {
    id: 'aib-d2-29',
    domain: 2,
    task: '2.3',
    q: {
      en: 'Two companies operate in very different markets: Company Alpha is in a fast-moving digital media industry where rivals already ship AI-personalized experiences daily; Company Beta is in a highly regulated municipal water utility with slow adoption cycles. How should their AI investment strategies differ?',
      id: 'Dua perusahaan beroperasi di pasar sangat berbeda: Perusahaan Alpha di industri media digital yang bergerak cepat di mana rival sudah merilis personalisasi AI setiap hari; Perusahaan Beta di utilitas air daerah yang sangat teregulasi dengan siklus adopsi lambat. Bagaimana strategi investasi AI keduanya harus berbeda?'
    },
    options: [
      { en: 'Match AI investment level and pace to industry maturity and competitive dynamics—Alpha invests more aggressively in customer-facing differentiation, while Beta focuses on measured, high-governance operational pilots first.', id: 'Sesuaikan besaran dan tempo investasi AI dengan kematangan industri dan dinamika persaingan—Alpha berinvestasi lebih agresif pada diferensiasi pelanggan, sementara Beta fokus pada pilot operasional terukur bertata kelola ketat terlebih dulu.' },
      { en: 'Both companies must spend the exact same percentage of revenue on identical AI use cases regardless of market dynamics.', id: 'Kedua perusahaan wajib membelanjakan persentase pendapatan yang sama persis untuk use case AI yang identik tanpa melihat dinamika pasar.' },
      { en: 'Beta should deploy ungoverned experimental customer bots immediately while Alpha avoids AI altogether.', id: 'Beta harus segera meluncurkan bot eksperimental tanpa tata kelola sementara Alpha menghindari AI sama sekali.' },
      { en: 'Neither company should assess its competitive landscape before committing multi-year budgets.', id: 'Kedua perusahaan tidak perlu menilai lanskap kompetitif sebelum mengunci anggaran multi-tahun.' }
    ],
    answer: 0,
    why: {
      en: 'Appropriate AI investment levels depend on industry maturity, regulatory intensity, and competitive speed. Fast-disrupted markets demand bolder differentiation investment, whereas heavily regulated utilities benefit from disciplined, governance-first operational rollouts.',
      id: 'Level investasi AI yang tepat bergantung pada kematangan industri, ketatnya regulasi, dan kecepatan persaingan. Pasar cepat terdisrupsi butuh investasi diferensiasi lebih berani, sedangkan utilitas teregulasi cocok dengan peluncuran operasional disiplin yang mengutamakan tata kelola.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'A one-size-fits-all budget ignores vastly different competitive urgency and regulatory constraints.', id: 'Anggaran seragam mengabaikan perbedaan besar dalam urgensi persaingan dan batasan regulasi.' },
      { en: 'This reverses sensible risk and competitive priorities for both companies.', id: 'Ini membalikkan prioritas risiko dan daya saing yang masuk akal bagi kedua perusahaan.' },
      { en: 'Competitive landscape assessment is essential to calibrate AI investment size and timing.', id: 'Penilaian lanskap kompetitif wajib dilakukan untuk menakar ukuran dan waktu investasi AI.' }
    ],
    keywords: [
      ['fast-moving digital media industry', 'dinamika persaingan cepat', 'Investasi diferensiasi lebih agresif'],
      ['highly regulated municipal water utility', 'regulasi ketat & adopsi bertahap', 'Investasi terukur & governance-first']
    ],
    tip: {
      en: 'Calibrate AI investment level to industry maturity, regulatory burden, and competitive speed.',
      id: 'Sesuaikan besaran investasi AI dengan kematangan industri, beban regulasi, dan kecepatan pesaing.'
    }
  },
  {
    id: 'aib-d2-30',
    domain: 2,
    task: '2.3',
    q: {
      en: 'A mid-market bank conducts a competitive landscape assessment and discovers that larger rivals win younger customers through instant 24/7 digital onboarding and personalized financial insights, while its own onboarding takes 5 days manually. What is the strongest strategic takeaway?',
      id: 'Sebuah bank menengah melakukan penilaian lanskap kompetitif dan menemukan bahwa rival besar memenangkan nasabah muda lewat onboarding digital instan 24/7 dan insight keuangan personal, sementara onboarding miliknya masih manual 5 hari. Kesimpulan strategis mana yang paling kuat?'
    },
    options: [
      { en: 'Ignore onboarding speed because manual 5-day reviews guarantee higher customer loyalty.', id: 'Abaikan kecepatan onboarding karena tinjauan manual 5 hari menjamin loyalitas nasabah lebih tinggi.' },
      { en: 'Prioritize AI-assisted document verification and personalized onboarding workflows—with strong compliance guardrails—to close the competitive gap and protect market share.', id: 'Prioritaskan verifikasi dokumen berbantuan AI dan alur onboarding personal—dengan guardrails kepatuhan kuat—untuk menutup celah kompetitif dan menjaga pangsa pasar.' },
      { en: 'Remove all identity verification checks completely to become faster than rivals.', id: 'Hapus seluruh pemeriksaan verifikasi identitas agar lebih cepat dari pesaing.' },
      { en: 'Focus exclusively on internal cafeteria menu optimization instead of customer onboarding.', id: 'Fokus hanya pada optimasi menu kantin internal alih-alih onboarding nasabah.' }
    ],
    answer: 1,
    why: {
      en: 'Competitive landscape analysis identifies where AI closes strategic gaps. Streamlining onboarding with governed AI directly addresses customer attrition while keeping banking compliance intact.',
      id: 'Analisis lanskap kompetitif menunjukkan di mana AI menutup celah strategis. Mempercepat onboarding dengan AI yang patuh aturan langsung menjawab kehilangan nasabah sambil menjaga kepatuhan perbankan.'
    },
    wrong: [
      { en: 'Five-day friction directly drives younger digital-first customers to faster competitors.', id: 'Hambatan 5 hari langsung mendorong nasabah digital pindah ke pesaing yang lebih cepat.' },
      { en: '', id: '' },
      { en: 'Dropping identity checks violates banking regulations and exposes the bank to fraud.', id: 'Menghapus verifikasi identitas melanggar regulasi perbankan dan membuka celah penipuan.' },
      { en: 'Low-impact peripheral projects fail to address the core competitive threat identified in the assessment.', id: 'Proyek pinggiran berdampak kecil tidak mengatasi ancaman kompetitif inti hasil analisis.' }
    ],
    keywords: [
      ['competitive landscape assessment', 'analisis celah pesaing', 'Identifikasi area keunggulan adopsi AI'],
      ['onboarding takes 5 days manually', 'hambatan pengalaman pelanggan', 'Prioritaskan AI di proses bernilai kompetitif tinggi']
    ],
    tip: {
      en: 'Use competitive assessment to target AI where customer friction threatens market share—always paired with compliance.',
      id: 'Pakai analisis pesaing untuk mengarahkan AI ke titik friksi yang mengancam pangsa pasar—tetap dengan kepatuhan.'
    }
  },
  {
    id: 'aib-d2-31',
    domain: 2,
    task: '2.3',
    q: {
      en: 'A logistics provider uses AI route optimization to cut fuel expenses and delivery delays across 4,000 trucks, improving profit margins and on-time reliability compared with regional rivals. Which type of competitive benefit does this primarily illustrate?',
      id: 'Sebuah penyedia logistik memakai optimasi rute AI untuk memangkas biaya bahan bakar dan keterlambatan pengiriman pada 4.000 truk, meningkatkan margin laba dan ketepatan waktu dibanding rival regional. Jenis manfaat kompetitif apa yang paling tergambar di sini?'
    },
    options: [
      { en: 'Regulatory non-compliance arbitrage', id: 'Arbitrase ketidakpatuhan regulasi' },
      { en: 'Intangible branding with zero operational effect', id: 'Branding intangible tanpa dampak operasional' },
      { en: 'Operational improvement creating measurable cost efficiency and service reliability advantages', id: 'Perbaikan operasional yang menciptakan efisiensi biaya terukur dan keunggulan keandalan layanan' },
      { en: 'Complete abandonment of core logistics operations', id: 'Meninggalkan operasional logistik inti sepenuhnya' }
    ],
    answer: 2,
    why: {
      en: 'AI creates competitive advantage both through new business models and through operational improvements—here lowering unit delivery costs and improving on-time service levels at scale.',
      id: 'AI menciptakan keunggulan bersaing baik lewat model bisnis baru maupun perbaikan operasional—di sini menurunkan biaya pengiriman per unit dan meningkatkan ketepatan waktu dalam skala besar.'
    },
    wrong: [
      { en: 'Route optimization is legitimate operational efficiency, not regulatory arbitrage.', id: 'Optimasi rute adalah efisiensi operasional sah, bukan menghindari regulasi.' },
      { en: 'Fuel savings and faster deliveries are concrete operational and tangible financial gains.', id: 'Hemat bahan bakar dan pengiriman tepat waktu adalah hasil operasional dan finansial tangible yang nyata.' },
      { en: '', id: '' },
      { en: 'The company strengthens rather than abandons its core logistics business.', id: 'Perusahaan justru memperkuat bisnis logistik intinya, bukan meninggalkannya.' }
    ],
    keywords: [
      ['cut fuel expenses and delivery delays', 'efisiensi biaya & keandalan layanan', 'Operational improvements'],
      ['compared with regional rivals', 'keunggulan atas pesaing', 'Competitive advantage']
    ],
    tip: {
      en: 'AI drives competitive advantage in two main ways: operational improvements (cost/speed/quality) and business model transformation.',
      id: 'AI menciptakan keunggulan lewat 2 jalur utama: perbaikan operasional (biaya/kecepatan/kualitas) dan transformasi model bisnis.'
    }
  },
  {
    id: 'aib-d2-32',
    domain: 2,
    task: '2.3',
    q: {
      en: 'A healthcare diagnostics company considers turning its anonymized, legally consented imaging analytics workflow into a licensed AI advisory service sold to smaller rural clinics. Before investing heavily, what strategic question should the AI Business Strategist examine first?',
      id: 'Sebuah perusahaan diagnostik kesehatan mempertimbangkan mengubah alur analitik pencitraan miliknya yang sudah dianonimkan dan berizin hukum menjadi layanan konsultasi AI berlisensi yang dijual ke klinik pedesaan. Sebelum berinvestasi besar, pertanyaan strategis apa yang harus diperiksa AI Business Strategist terlebih dahulu?'
    },
    options: [
      { en: 'Whether the company can skip healthcare compliance rules when selling to smaller clinics', id: 'Apakah perusahaan bisa melewati aturan kepatuhan kesehatan saat menjual ke klinik kecil' },
      { en: 'Whether clinic doctors can be replaced completely with no human oversight', id: 'Apakah dokter klinik bisa digantikan sepenuhnya tanpa pengawasan manusia' },
      { en: 'Whether the company should stop monitoring accuracy after initial launch', id: 'Apakah perusahaan harus berhenti memantau akurasi setelah peluncuran awal' },
      { en: 'Market demand, willingness to pay, clinical compliance/liability requirements, and whether the new offering delivers sustainable competitive differentiation', id: 'Permintaan pasar, kesediaan membayar, persyaratan kepatuhan/tanggung jawab klinis, serta apakah penawaran baru memberi diferensiasi kompetitif berkelanjutan' }
    ],
    answer: 3,
    why: {
      en: 'Validating a new AI-enabled business model requires confirming real customer demand, unit economics, regulatory/liability readiness, and durable differentiation before heavy capital commitment.',
      id: 'Memvalidasi model bisnis baru berbasis AI menuntut kepastian permintaan pasar, ekonomi unit, kesiapan regulasi/tanggung jawab hukum, serta diferensiasi berkelanjutan sebelum menanam modal besar.'
    },
    wrong: [
      { en: 'Healthcare compliance applies strictly regardless of clinic size.', id: 'Kepatuhan kesehatan tetap berlaku ketat berapa pun ukuran kliniknya.' },
      { en: 'High-stakes medical diagnostics require human-in-the-loop clinical oversight.', id: 'Diagnostik medis berisiko tinggi mewajibkan pengawasan klinis human-in-the-loop.' },
      { en: 'Continuous accuracy and bias monitoring are mandatory for clinical AI systems.', id: 'Monitoring akurasi dan bias berkelanjutan wajib bagi sistem AI klinis.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['licensed AI advisory service sold to smaller rural clinics', 'transformasi model bisnis / produk baru', 'Validasi demand, regulasi & diferensiasi'],
      ['Before investing heavily', 'uji kelayakan strategis awal', 'Cek pasar, kepatuhan & keberlanjutan']
    ],
    tip: {
      en: 'New AI business models need market demand + compliance feasibility + sustainable differentiation before heavy spend.',
      id: 'Model bisnis AI baru wajib validasi permintaan pasar + kepatuhan + diferensiasi berkelanjutan sebelum investasi besar.'
    }
  },
  {
    id: 'aib-d2-33',
    domain: 2,
    task: '2.3',
    q: {
      en: 'A consumer bank earns widespread customer praise because its AI loan advisor clearly explains eligibility factors, lets customers appeal decisions to a human specialist, and protects personal data—even while a faster competitor suffers a public backlash over opaque, biased rejections. How does this illustrate Responsible AI as a competitive advantage?',
      id: 'Sebuah bank konsumen menuai pujian luas karena penasihat pinjaman AI-nya menjelaskan faktor kelayakan dengan jelas, memberi opsi banding ke spesialis manusia, dan melindungi data pribadi—sementara pesaing yang lebih cepat mengalami kecaman publik akibat penolakan yang tidak transparan dan bias. Bagaimana hal ini menggambarkan Responsible AI sebagai keunggulan kompetitif?'
    },
    options: [
      { en: 'Customer trust built through explainability, fairness, and human oversight strengthens brand loyalty and retention, turning Responsible AI into a durable market differentiator.', id: 'Kepercayaan pelanggan yang dibangun lewat explainability, fairness, dan human oversight memperkuat loyalitas serta retensi merek, menjadikan Responsible AI pembeda pasar yang tahan lama.' },
      { en: 'Responsible AI only adds bureaucracy and never affects customer acquisition or retention.', id: 'Responsible AI hanya menambah birokrasi dan tidak pernah memengaruhi akuisisi atau retensi pelanggan.' },
      { en: 'Being fastest to market always wins even if customers lose trust over unfair outcomes.', id: 'Menjadi yang tercepat ke pasar selalu menang meski pelanggan kehilangan kepercayaan akibat hasil yang tidak adil.' },
      { en: 'Banks should hide how loan decisions work to keep competitors from copying their UX.', id: 'Bank sebaiknya menyembunyikan cara kerja keputusan pinjaman agar pesaing tidak meniru UX-nya.' }
    ],
    answer: 0,
    why: {
      en: 'In regulated and trust-sensitive industries, transparency, fairness, and human recourse win lasting customer confidence—creating a sustainable competitive advantage over reckless rivals.',
      id: 'Di industri yang peka kepercayaan dan teregulasi, transparansi, keadilan, dan jalur banding manusia memenangkan kepercayaan jangka panjang—menciptakan keunggulan kompetitif berkelanjutan dibanding pesaing yang ceroboh.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'Trust directly drives customer adoption, retention, and brand reputation.', id: 'Kepercayaan langsung mendorong adopsi, retensi, dan reputasi merek.' },
      { en: 'Public backlash and regulatory scrutiny from biased AI quickly wipe out short-term speed gains.', id: 'Kecaman publik dan sanksi regulasi akibat AI bias cepat menghapus keuntungan kecepatan jangka pendek.' },
      { en: 'Lending decisions often require explainability to both customers and regulators.', id: 'Keputusan pinjaman justru menuntut explainability bagi nasabah maupun regulator.' }
    ],
    keywords: [
      ['clearly explains eligibility factors', 'explainability & transparansi', 'Membangun kepercayaan pelanggan'],
      ['public backlash over opaque, biased rejections', 'risiko reputasi pesaing', 'Responsible AI jadi pembeda kompetitif']
    ],
    tip: {
      en: 'Responsible AI is not just compliance—trustworthy AI wins customer loyalty and becomes a competitive moat.',
      id: 'Responsible AI bukan sekadar kepatuhan—AI tepercaya memenangkan loyalitas pelanggan & jadi keunggulan bersaing.'
    }
  },
  {
    id: 'aib-d2-34',
    domain: 2,
    task: '2.3',
    q: {
      en: 'An established retail chain notices e-commerce startups using AI hyper-personalization to boost repeat purchases. The retail chain has 20 years of loyalty card history across 10 million shoppers, but it is currently unused in silos. What is the chain strongest latent asset for competing with AI?',
      id: 'Sebuah jaringan ritel mapan melihat startup e-commerce memakai hiper-personalisasi AI untuk mendongkrak pembelian ulang. Jaringan ritel tersebut memiliki 20 tahun riwayat kartu loyalitas dari 10 juta pembeli, tetapi masih menganggur dalam silo. Apa aset terpendam terkuat jaringan ritel ini untuk bersaing dengan AI?'
    },
    options: [
      { en: 'Copying the startup website colors without using customer history', id: 'Meniru warna situs startup tanpa memanfaatkan riwayat pelanggan' },
      { en: 'Its large proprietary first-party loyalty dataset—once cleaned, unified, and governed—which startups cannot easily replicate', id: 'Dataset loyalitas pihak pertama (proprietary) berukuran besar—begitu dibersihkan, disatukan, dan ditata kelola—yang tidak mudah ditiru startup' },
      { en: 'Deleting all 20 years of history so the chain starts with the same blank slate as startups', id: 'Menghapus seluruh riwayat 20 tahun agar jaringan ritel memulai dari nol sama seperti startup' },
      { en: 'Purchasing generic public datasets already used by every retailer', id: 'Membeli dataset publik generik yang sudah dipakai semua peritel' }
    ],
    answer: 1,
    why: {
      en: 'Proprietary first-party data accumulated over years is one of the hardest competitive assets to copy. Cleaning, unifying, and responsibly activating it unlocks superior personalization and forecasting.',
      id: 'Data proprietari pihak pertama yang terkumpul bertahun-tahun adalah aset kompetitif paling sulit ditiru. Membersihkan, menyatukan, dan memanfaatkannya secara bertanggung jawab membuka personalisasi dan proyeksi yang jauh lebih unggul.'
    },
    wrong: [
      { en: 'Cosmetic design changes do not match AI personalization driven by rich customer history.', id: 'Perubahan tampilan visual tidak menandingi personalisasi AI berbasis riwayat pelanggan yang kaya.' },
      { en: '', id: '' },
      { en: 'Discarding proprietary history destroys the chain biggest strategic differentiator.', id: 'Membuang riwayat proprietari menghancurkan pembeda strategis terbesar perusahaan.' },
      { en: 'Public datasets available to everyone offer no unique competitive advantage.', id: 'Dataset publik yang bisa dibeli siapa saja tidak memberi keunggulan kompetitif unik.' }
    ],
    keywords: [
      ['20 years of loyalty card history across 10 million shoppers', 'aset data proprietari pihak pertama', 'Benteng keunggulan kompetitif'],
      ['unused in silos', 'perlu dibersihkan & disatukan', 'Aktifkan data untuk personalisasi AI']
    ],
    tip: {
      en: 'Clean, governed proprietary first-party data is an incumbent enterprise greatest AI competitive asset.',
      id: 'Data proprietari pihak pertama yang bersih & terkelola adalah aset kompetitif AI terbesar perusahaan mapan.'
    }
  },
  {
    id: 'aib-d2-35',
    domain: 2,
    task: '2.3',
    q: {
      en: 'A CFO asks why the company should treat AI investment as an ongoing strategic capability rather than a single one-time IT purchase. Which explanation best reflects competitive dynamics?',
      id: 'Seorang CFO menanyakan mengapa perusahaan harus memperlakukan investasi AI sebagai kapabilitas strategis berkelanjutan alih-alih pembelian IT satu kali. Penjelasan mana yang paling tepat mencerminkan dinamika persaingan?'
    },
    options: [
      { en: 'Because cloud providers prohibit one-time project budgets.', id: 'Karena penyedia cloud melarang anggaran proyek satu kali.' },
      { en: 'Because AI models are legally required to be replaced every Monday morning.', id: 'Karena model AI wajib diganti secara hukum setiap Senin pagi.' },
      { en: 'Because models drift, foundation model capabilities evolve rapidly, and competitors keep adapting—so continuous monitoring, workforce upskilling, and iterative investment are required to sustain advantage.', id: 'Karena model mengalami drift, kemampuan foundation model berkembang cepat, dan pesaing terus beradaptasi—sehingga monitoring berkelanjutan, peningkatan keterampilan SDM, dan investasi iteratif diperlukan untuk menjaga keunggulan.' },
      { en: 'Because one-time IT purchases never incur any software maintenance.', id: 'Karena pembelian IT satu kali tidak pernah membutuhkan pemeliharaan perangkat lunak.' }
    ],
    answer: 2,
    why: {
      en: 'Sustaining AI competitive advantage demands ongoing investment in data freshness, drift monitoring, model updates, governance, and workforce capabilities as both markets and AI technologies evolve quickly.',
      id: 'Menjaga keunggulan kompetitif AI menuntut investasi berkelanjutan pada kesegaran data, pemantauan drift, pembaruan model, tata kelola, dan kapabilitas SDM seiring pasar dan teknologi AI berkembang cepat.'
    },
    wrong: [
      { en: 'Cloud providers do not ban project budgets; the need for ongoing investment is driven by business and AI lifecycle realities.', id: 'Penyedia cloud tidak melarang anggaran proyek; kebutuhan investasi berkelanjutan lahir dari realitas bisnis dan siklus hidup AI.' },
      { en: 'There is no legal mandate to replace models weekly; updates are driven by performance monitoring and strategic opportunity.', id: 'Tidak ada kewajiban hukum mengganti model tiap minggu; pembaruan dipicu monitoring performa dan peluang strategis.' },
      { en: '', id: '' },
      { en: 'All enterprise software requires maintenance, and AI adds continuous data, inference, and model lifecycle upkeep.', id: 'Semua perangkat lunak enterprise butuh perawatan, dan AI menambahkan pemeliharaan data, inference, serta siklus hidup model.' }
    ],
    keywords: [
      ['ongoing strategic capability', 'kapabilitas berkelanjutan, bukan proyek sekali beli', 'Monitoring, upskilling & iterasi rutin'],
      ['competitive dynamics', 'pasar & teknologi cepat berubah', 'Keunggulan harus terus dirawat']
    ],
    tip: {
      en: 'AI is an ongoing capability (monitoring, TCO, upskilling, iteration), not a set-and-forget one-time purchase.',
      id: 'AI adalah kapabilitas berkelanjutan (monitoring, TCO, upskilling, iterasi), bukan pembelian sekali pasang-lalu-lupa.'
    }
  },
  {
    id: 'aib-d2-36',
    domain: 2,
    task: '2.3',
    q: {
      en: 'A B2B distributor operates in an early-stage industry where most rivals have not yet adopted AI, and internal data readiness is still developing. How should the distributor calibrate its initial AI investment level?',
      id: 'Sebuah distributor B2B beroperasi di industri tahap awal di mana sebagian besar rival belum mengadopsi AI, dan kesiapan data internalnya masih berkembang. Bagaimana distributor harus menakar level investasi AI awalnya?'
    },
    options: [
      { en: 'Commit 80% of annual capital expenditure immediately to speculative autonomous robotics before cleaning core ERP data.', id: 'Mengunci 80% belanja modal tahunan segera ke robotika otonom spekulatif sebelum membersihkan data ERP inti.' },
      { en: 'Avoid investing anything in data quality or AI literacy until every competitor overtakes them.', id: 'Menghindari investasi apa pun di kualitas data atau literasi AI sampai semua pesaing menyalip.' },
      { en: 'Acquire three unrelated AI startups without a clear integration plan.', id: 'Mengakuisisi tiga startup AI yang tidak terkait tanpa rencana integrasi jelas.' },
      { en: 'Make targeted, staged investments—strengthening data foundations, building workforce AI literacy, and running focused quick-win pilots that establish early mover advantage without overextending capital.', id: 'Melakukan investasi terarah dan bertahap—memperkuat fondasi data, membangun literasi AI SDM, dan menjalankan pilot quick-win terfokus untuk membangun keunggulan penggerak awal tanpa membebani modal berlebihan.' }
    ],
    answer: 3,
    why: {
      en: 'In an early-maturity industry with developing data readiness, staged investment builds foundational data/literacy and captures quick-win early-mover benefits while protecting capital from premature over-investment.',
      id: 'Di industri yang masih tahap awal dengan kesiapan data berkembang, investasi bertahap membangun fondasi data/literasi dan meraih keunggulan awal lewat quick wins sambil melindungi modal dari over-investasi dini.'
    },
    wrong: [
      { en: 'Committing 80% of capital before fixing ERP data creates massive execution risk.', id: 'Mengalokasikan 80% modal sebelum merapikan data ERP menimbulkan risiko eksekusi sangat besar.' },
      { en: 'Doing nothing surrenders the early-mover opportunity and leaves the firm unprepared when the market shifts.', id: 'Tidak berbuat apa-apa menyia-nyiakan peluang penggerak awal dan membuat perusahaan gagap saat pasar berubah.' },
      { en: 'Unrelated acquisitions without integration strategy destroy value and inflate complexity.', id: 'Akuisisi tak terkait tanpa strategi integrasi merusak nilai dan menambah kerumitan.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['early-stage industry', 'kematangan industri tahap awal', 'Investasi bertahap & terarah'],
      ['internal data readiness is still developing', 'fondasi data belum penuh', 'Perkuat data + quick-win pilots sebelum belanja raksasa']
    ],
    tip: {
      en: 'Early industry maturity + developing data readiness → staged investment (data foundations + literacy + quick-win pilots).',
      id: 'Industri tahap awal + data berkembang → investasi bertahap (fondasi data + literasi + pilot quick-win).'
    }
  }
];
