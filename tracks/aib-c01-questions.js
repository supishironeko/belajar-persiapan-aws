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
  }
];
