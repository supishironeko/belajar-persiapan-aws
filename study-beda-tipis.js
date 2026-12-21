/* Beda tipis ("Subtle difference") mini-scenario pairs for AIF-C01, CLF-C02, SOA-C03, SAA-C03, DEA-C01 and DVA-C03.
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
    clf: [
      {
        id: 'clf-bt-01',
        bab: 1,
        task: '1.1',
        title: 'Agility vs Elasticity',
        prefix: 'Manfaat utama AWS Cloud yang paling tepat saat perusahaan ingin ',
        suffix: ' adalah...',
        options: ['Agility', 'Elasticity', 'High availability'],
        caseA: {
          phrase: 'membuat dan membuang lingkungan uji dalam hitungan menit untuk cepat bereksperimen',
          answer: 0,
          why: 'Agility mempercepat waktu eksperimen dan inovasi karena resource tersedia dalam hitungan menit.'
        },
        caseB: {
          phrase: 'menambah dan mengurangi kapasitas komputasi otomatis mengikuti lonjakan beban',
          answer: 1,
          why: 'Elasticity menyesuaikan jumlah kapasitas naik dan turun secara otomatis agar pas dengan permintaan.'
        },
        source: 'https://docs.aws.amazon.com/whitepapers/latest/aws-overview/six-advantages-of-cloud-computing.html'
      },
      {
        id: 'clf-bt-02',
        bab: 2,
        task: '2.2',
        title: 'AWS CloudTrail vs AWS Config',
        prefix: 'Tim audit keamanan perlu melacak aktivitas di akun AWS dengan fokus pada ',
        suffix: '. Layanan mana yang tepat?',
        options: ['AWS CloudTrail', 'AWS Config', 'Amazon CloudWatch'],
        caseA: {
          phrase: 'siapa yang memanggil API AWS dan kapan tindakan tersebut terjadi',
          answer: 0,
          why: 'AWS CloudTrail mencatat jejak panggilan API (identitas pemanggil, aksi, dan waktu).'
        },
        caseB: {
          phrase: 'riwayat perubahan konfigurasi resource dan kepatuhannya terhadap aturan',
          answer: 1,
          why: 'AWS Config merekam snapshot riwayat konfigurasi resource dan mengevaluasinya terhadap aturan kepatuhan.'
        },
        source: 'https://docs.aws.amazon.com/awscloudtrail/latest/userguide/cloudtrail-user-guide.html'
      },
      {
        id: 'clf-bt-03',
        bab: 2,
        task: '2.4',
        title: 'AWS Security Hub CSPM vs AWS Trusted Advisor',
        prefix: 'Tim cloud mengevaluasi akun AWS untuk memperoleh ',
        suffix: '. Layanan mana yang sesuai?',
        options: ['AWS Security Hub CSPM', 'AWS Trusted Advisor', 'Amazon GuardDuty'],
        caseA: {
          phrase: 'hasil pemeriksaan kontrol standar keamanan seperti CIS',
          answer: 0,
          why: 'AWS Security Hub CSPM mengagregasi temuan keamanan dan menjalankan pemeriksaan standar seperti CIS.'
        },
        caseB: {
          phrase: 'rekomendasi best practice untuk optimasi biaya, performa, dan batas layanan',
          answer: 1,
          why: 'AWS Trusted Advisor memberi saran best practice di kategori biaya, keamanan, performa, ketahanan, dan batas layanan.'
        },
        source: 'https://docs.aws.amazon.com/securityhub/latest/userguide/what-is-securityhub.html'
      },
      {
        id: 'clf-bt-04',
        bab: 3,
        task: '3.4',
        title: 'RDS Multi-AZ standby vs Read replica',
        prefix: 'Tim mengoperasikan database Amazon RDS dan menambahkan salinan database untuk ',
        suffix: '. Opsi mana yang dipilih?',
        options: ['Multi-AZ standby', 'Read replica', 'Automated backups'],
        caseA: {
          phrase: 'failover otomatis berketahanan tinggi saat AZ utama mengalami gangguan',
          answer: 0,
          why: 'Multi-AZ DB instance standby menjaga ketersediaan tinggi lewat failover otomatis (tidak dipakai melayani kueri baca).'
        },
        caseB: {
          phrase: 'membagi beban kueri baca (read scaling) dari dashboard dan laporan analitik',
          answer: 1,
          why: 'Read replica melayani trafik baca secara terpisah agar beban baca pada database utama berkurang.'
        },
        source: 'https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/Concepts.MultiAZSingleStandby.html'
      },
      {
        id: 'clf-bt-05',
        bab: 3,
        task: '3.5',
        title: 'AWS Global Accelerator vs Amazon CloudFront',
        prefix: 'Aplikasi global melayani pengguna lintas benua dan membutuhkan layanan jaringan untuk ',
        suffix: '. Layanan mana yang cocok?',
        options: ['AWS Global Accelerator', 'Amazon CloudFront', 'Amazon Route 53'],
        caseA: {
          phrase: 'menyediakan IP anycast statis dan merutekan trafik TCP/UDP lewat jaringan global AWS',
          answer: 0,
          why: 'AWS Global Accelerator memberi alamat masuk IP statis dan mengarahkan trafik TCP/UDP lewat jaringan global AWS.'
        },
        caseB: {
          phrase: 'menyimpan cache konten statis dan video di Edge Locations dekat penonton',
          answer: 1,
          why: 'Amazon CloudFront adalah CDN yang meng-cache konten di Edge Locations untuk mempercepat pengiriman ke pengguna.'
        },
        source: 'https://aws.amazon.com/global-accelerator/faqs/'
      },
      {
        id: 'clf-bt-06',
        bab: 3,
        task: '3.5',
        title: 'Security Group vs Network ACL (NACL)',
        prefix: 'Dalam pengaturan firewall Amazon VPC, fitur yang tepat saat tim membutuhkan ',
        suffix: ' adalah...',
        options: ['Security Group', 'Network ACL (NACL)', 'AWS WAF'],
        caseA: {
          phrase: 'aturan allow stateful di level instance yang otomatis mengizinkan trafik balik',
          answer: 0,
          why: 'Security Group bersifat stateful dan hanya berisi aturan allow pada tingkat instance/network interface.'
        },
        caseB: {
          phrase: 'aturan allow dan deny eksplisit yang stateless di level subnet (wajib atur arus balik)',
          answer: 1,
          why: 'Network ACL beroperasi di tingkat subnet, mendukung aturan deny eksplisit berurutan, dan bersifat stateless sehingga arus balik harus diizinkan terpisah.'
        },
        source: 'https://docs.aws.amazon.com/vpc/latest/userguide/infrastructure-security.html'
      },
      {
        id: 'clf-bt-07',
        bab: 3,
        task: '3.6',
        title: 'S3 Object Lock vs S3 Lifecycle transition',
        prefix: 'Tim kepatuhan menyimpan data arsip di Amazon S3 dan membutuhkan fitur untuk ',
        suffix: '. Fitur S3 mana yang tepat?',
        options: ['S3 Object Lock (Compliance mode)', 'S3 Lifecycle transition', 'S3 Intelligent-Tiering'],
        caseA: {
          phrase: 'mencegah versi objek dihapus atau diubah oleh siapa pun selama masa retensi (immutability)',
          answer: 0,
          why: 'S3 Object Lock compliance mode menegakkan retensi WORM pada versi objek sehingga tidak bisa dihapus sebelum waktunya.'
        },
        caseB: {
          phrase: 'memindahkan objek yang jarang diakses ke kelas penyimpanan lebih murah secara otomatis',
          answer: 1,
          why: 'S3 Lifecycle transition memindahkan objek antar kelas penyimpanan berdasarkan umur untuk menghemat biaya — tidak menegakkan immutability.'
        },
        source: 'https://docs.aws.amazon.com/AmazonS3/latest/userguide/object-lock.html'
      },
      {
        id: 'clf-bt-08',
        bab: 3,
        task: '3.6',
        title: 'Amazon EFS vs Amazon FSx for Windows File Server',
        prefix: 'Beberapa server aplikasi membutuhkan penyimpanan file bersama di AWS memakai protokol ',
        suffix: '. Layanan mana yang sesuai?',
        options: ['Amazon EFS', 'Amazon FSx for Windows File Server', 'Amazon EBS'],
        caseA: {
          phrase: 'NFS bersama yang elastis lintas Availability Zone untuk instance Linux',
          answer: 0,
          why: 'Amazon EFS menyediakan sistem file NFS bersama serverless untuk banyak instance Linux lintas AZ.'
        },
        caseB: {
          phrase: 'SMB bawaan dengan dukungan Active Directory untuk server Windows',
          answer: 1,
          why: 'Amazon FSx for Windows File Server menyediakan file share Windows SMB bawaan yang terkelola penuh.'
        },
        source: 'https://docs.aws.amazon.com/whitepapers/latest/aws-overview/storage-services.html'
      },
      {
        id: 'clf-bt-09',
        bab: 3,
        task: '3.8',
        title: 'Amazon SQS vs Amazon EventBridge',
        prefix: 'Dalam arsitektur aplikasi terpisah (decoupled), layanan yang cocok saat sistem perlu ',
        suffix: ' adalah...',
        options: ['Amazon SQS', 'Amazon EventBridge', 'Amazon SNS'],
        caseA: {
          phrase: 'menampung pesan dalam antrean (buffer) agar worker menarik dan memprosesnya bertahap',
          answer: 0,
          why: 'Amazon SQS adalah layanan antrean pesan (queue) yang memisahkan pengirim dan pemroses.'
        },
        caseB: {
          phrase: 'merutekan event ke target tertentu berdasarkan pencocokan aturan pola isi JSON',
          answer: 1,
          why: 'Amazon EventBridge memakai event bus dan aturan pencocokan pola konten untuk mengarahkan event ke target.'
        },
        source: 'https://docs.aws.amazon.com/decision-guides/latest/decision-guides/sns-or-sqs-or-eventbridge.html'
      },
      {
        id: 'clf-bt-10',
        bab: 4,
        task: '4.1',
        title: 'Regional RI vs Zonal RI',
        prefix: 'Perusahaan membeli EC2 Reserved Instance 1 tahun dengan kebutuhan utama ',
        suffix: '. Cakupan RI mana yang tepat?',
        options: ['Regional RI', 'Zonal RI', 'Compute Savings Plans'],
        caseA: {
          phrase: 'fleksibilitas ukuran instance (Linux/Unix default tenancy) di seluruh AZ dalam satu Region',
          answer: 0,
          why: 'Regional RI memberi diskon dan fleksibilitas ukuran instance di satu Region (dengan syarat Linux/Unix & default tenancy), tanpa reservasi kapasitas AZ.'
        },
        caseB: {
          phrase: 'jaminan reservasi kapasitas instance di satu Availability Zone spesifik',
          answer: 1,
          why: 'Zonal RI memberi diskon tagihan sekaligus mereservasi kapasitas yang sesuai di satu Availability Zone tertentu.'
        },
        source: 'https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/reserved-instances-scope.html'
      }
    ],
    saa: [
      {
        id: 'saa-bt-01',
        bab: 1,
        task: '1.1',
        title: 'Permissions boundary vs SCP',
        prefix: 'Tim platform ingin membatasi izin maksimum ',
        suffix: '. Kontrol mana yang tepat?',
        options: ['Trust policy', 'Service control policy', 'Permissions boundary'],
        caseA: {
          phrase: 'dari identity policy pada tiap role yang dibuat developer di satu akun',
          answer: 2,
          why: 'Boundary ditempel ke role. Wajibkan boundary itu saat developer membuat role.'
        },
        caseB: {
          phrase: 'untuk semua role IAM biasa di akun anggota dalam satu OU',
          answer: 1,
          why: 'SCP di OU membatasi akun anggota di bawahnya. Setiap role masih perlu izin IAM.'
        },
        source: 'https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies.html'
      },
      {
        id: 'saa-bt-02',
        bab: 1,
        task: '1.2',
        title: 'Security group vs network ACL',
        prefix: 'Di VPC, tim ingin ',
        suffix: '. Aturan mana yang dipakai?',
        options: ['Security group', 'Route table', 'Network ACL'],
        caseA: {
          phrase: 'mengizinkan koneksi database dari grup aplikasi dan otomatis membolehkan balasannya',
          answer: 0,
          why: 'Security group bisa merujuk grup lain dan melacak koneksi sehingga trafik balasan otomatis diizinkan.'
        },
        caseB: {
          phrase: 'menolak satu blok IP di batas subnet sebelum aturan izin yang lebih luas',
          answer: 2,
          why: 'Network ACL mendukung deny bernomor. Taruh deny sebelum allow yang lebih luas dan periksa arah balik.'
        },
        source: 'https://docs.aws.amazon.com/vpc/latest/userguide/infrastructure-security.html'
      },
      {
        id: 'saa-bt-03',
        bab: 2,
        task: '2.1',
        title: 'SQS vs SNS',
        prefix: 'Setelah pesanan masuk, sistem perlu ',
        suffix: '. Layanan mana yang menjalankan fungsi ini?',
        options: ['Amazon SNS', 'Amazon SQS', 'Amazon EventBridge'],
        caseA: {
          phrase: 'menyimpan tugas sampai salah satu worker siap mengambilnya dari antrean bersama',
          answer: 1,
          why: 'Worker menarik tugas dari SQS. Worker yang sukses menghapus pesan setelah selesai memprosesnya.'
        },
        caseB: {
          phrase: 'mengirim salinan setiap pesanan melalui satu topik ke semua antrean pelanggan topik itu',
          answer: 0,
          why: 'Topik SNS melakukan fan-out. Tiap pelanggan bisa punya antrean SQS sendiri.'
        },
        source: 'https://docs.aws.amazon.com/decision-guides/latest/decision-guides/sns-or-sqs-or-eventbridge.html'
      },
      {
        id: 'saa-bt-04',
        bab: 2,
        task: '2.2',
        title: 'Pilot light vs warm standby',
        prefix: 'Data terus direplikasi ke Region cadangan. Saat failover tim harus ',
        suffix: '. Pola DR apa ini?',
        options: ['Backup and restore', 'Warm standby', 'Pilot light'],
        caseA: {
          phrase: 'menyalakan lapisan aplikasi yang belum berjalan sebelum bisa menerima permintaan',
          answer: 2,
          why: 'Pilot light menjaga komponen inti tetap aktif. Lapisan aplikasi masih perlu dinyalakan.'
        },
        caseB: {
          phrase: 'menambah kapasitas aplikasi kecil yang sudah bisa melayani permintaan',
          answer: 1,
          why: 'Warm standby sudah menjalankan sistem lengkap dalam ukuran kecil.'
        },
        source: 'https://docs.aws.amazon.com/whitepapers/latest/disaster-recovery-workloads-on-aws/disaster-recovery-options-in-the-cloud.html'
      },
      {
        id: 'saa-bt-05',
        bab: 3,
        task: '3.1',
        title: 'DataSync vs S3 File Gateway',
        prefix: 'Tim memakai file NFS lokal dan S3. Aplikasi perlu ',
        suffix: '. Pilih layanan yang sesuai.',
        options: ['AWS DataSync', 'AWS Transfer Family', 'Amazon S3 File Gateway'],
        caseA: {
          phrase: 'menyalin perubahan dari server lama ke S3 setiap malam sambil memverifikasi hasil',
          answer: 0,
          why: 'DataSync menjalankan tugas transfer terjadwal. Server lama tetap menjadi sumber.'
        },
        caseB: {
          phrase: 'membuka isi bucket sebagai file lewat share NFS dengan cache lokal',
          answer: 2,
          why: 'S3 File Gateway menyajikan objek sebagai file dan menyimpan data aktif di cache setempat.'
        },
        source: 'https://aws.amazon.com/datasync/faqs/'
      },
      {
        id: 'saa-bt-06',
        bab: 3,
        task: '3.2',
        title: 'Reserved vs provisioned concurrency',
        prefix: 'Untuk satu fungsi Lambda, tim harus ',
        suffix: '. Apa yang perlu diatur?',
        options: ['Provisioned concurrency', 'Reserved concurrency', 'Ephemeral storage'],
        caseA: {
          phrase: 'membatasi jumlah eksekusi paralel agar database tidak kewalahan',
          answer: 1,
          why: 'Reserved concurrency menetapkan batas atas sekaligus menyisihkan bagian kuota akun untuk fungsi itu.'
        },
        caseB: {
          phrase: 'menyiapkan lingkungan eksekusi yang sudah diinisialisasi sebelum jam sibuk',
          answer: 0,
          why: 'Provisioned concurrency menyiapkan lingkungan lebih awal. Trafik di luar kapasitas itu masih bisa mengalami cold start.'
        },
        source: 'https://docs.aws.amazon.com/lambda/latest/dg/lambda-concurrency.html'
      },
      {
        id: 'saa-bt-07',
        bab: 3,
        task: '3.3',
        title: 'RDS Multi-AZ vs read replica',
        prefix: 'Tim mempertahankan RDS for MySQL dan perlu ',
        suffix: '. Pilih perubahan yang tepat.',
        options: ['RDS Proxy', 'Read replica', 'Multi-AZ DB instance dengan satu standby'],
        caseA: {
          phrase: 'menjaga salinan sinkron di AZ lain untuk failover otomatis',
          answer: 2,
          why: 'Standby tunggal mengambil alih jika primary gagal. Standby ini tidak melayani laporan.'
        },
        caseB: {
          phrase: 'memisahkan query laporan lewat endpoint baca yang boleh sedikit tertinggal',
          answer: 1,
          why: 'Read replica punya endpoint sendiri dan menerima perubahan secara asinkron.'
        },
        source: 'https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_ReadRepl.html'
      },
      {
        id: 'saa-bt-08',
        bab: 3,
        task: '3.4',
        title: 'CloudFront vs Global Accelerator',
        prefix: 'Pemain di banyak negara perlu ',
        suffix: '. Layanan edge mana yang sesuai?',
        options: ['Amazon CloudFront', 'AWS Global Accelerator', 'Amazon Route 53'],
        caseA: {
          phrase: 'mengunduh paket aset HTTPS yang sama dari cache terdekat',
          answer: 0,
          why: 'CloudFront menyimpan salinan konten di edge sehingga unduhan berikutnya bisa menghindari origin.'
        },
        caseB: {
          phrase: 'mengirim paket UDP permainan melalui alamat IP anycast statis ke server sehat',
          answer: 1,
          why: 'Global Accelerator mengarahkan koneksi TCP atau UDP melalui jaringan AWS tanpa menyimpan konten.'
        },
        source: 'https://aws.amazon.com/global-accelerator/faqs/'
      },
      {
        id: 'saa-bt-09',
        bab: 4,
        task: '4.2',
        title: 'Compute vs EC2 Instance Savings Plans',
        prefix: 'Tim ingin komitmen pemakaian per jam yang ',
        suffix: '. Pilih jenis paketnya.',
        options: ['EC2 Instance Savings Plans', 'Database Savings Plans', 'Compute Savings Plans'],
        caseA: {
          phrase: 'tetap berlaku saat aplikasi pindah dari EC2 ke Fargate dan Lambda',
          answer: 2,
          why: 'Compute Savings Plans mencakup pemakaian yang memenuhi syarat di ketiga layanan dan lintas Region.'
        },
        caseB: {
          phrase: 'terikat pada satu famili EC2 dalam satu Region tapi ukuran instance bisa berubah',
          answer: 0,
          why: 'EC2 Instance Savings Plans mempertahankan fleksibilitas ukuran dalam famili dan Region pilihan.'
        },
        source: 'https://docs.aws.amazon.com/savingsplans/latest/userguide/plan-types.html'
      },
      {
        id: 'saa-bt-10',
        bab: 4,
        task: '4.4',
        title: 'NAT gateway vs gateway endpoint',
        prefix: 'Instance tanpa IP publik di subnet privat IPv4 perlu ',
        suffix: '. Ke mana trafik diarahkan?',
        options: ['Internet gateway langsung', 'Gateway VPC endpoint', 'Public NAT gateway'],
        caseA: {
          phrase: 'membaca objek S3 di Region yang sama tanpa biaya pemrosesan NAT',
          answer: 1,
          why: 'Gateway endpoint memasang rute ke S3 tanpa biaya endpoint tambahan. Kaitkan ke tabel rute subnet.'
        },
        caseB: {
          phrase: 'mengambil pembaruan dari situs publik pihak ketiga lewat translasi alamat terkelola',
          answer: 2,
          why: 'Public NAT gateway menyediakan translasi untuk koneksi keluar. Gateway endpoint hanya menjangkau layanan tertentu.'
        },
        source: 'https://docs.aws.amazon.com/vpc/latest/privatelink/gateway-endpoints.html'
      }
    ],
    dva: [
      {
        id: 'dva-bt-01',
        bab: 1,
        task: '1.1',
        title: 'API Gateway REST API vs HTTP API',
        prefix: 'Tim membangun API serverless di depan Lambda dan ',
        suffix: '. Tipe Amazon API Gateway mana yang tepat?',
        options: ['WebSocket API', 'HTTP API', 'REST API'],
        caseA: {
          phrase: 'butuh validasi JSON Schema, transformasi body VTL, dan response caching bawaan',
          answer: 2,
          why: 'REST API mendukung request validation, mapping template VTL, caching stage, dan usage plans.'
        },
        caseB: {
          phrase: 'hanya butuh validasi JWT OIDC ringan dengan latensi rendah dan biaya paling hemat',
          answer: 1,
          why: 'HTTP API lebih hemat dan berlatensi lebih rendah saat fitur khusus REST seperti VTL dan cache tidak diperlukan.'
        },
        source: 'https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-vs-rest.html'
      },
      {
        id: 'dva-bt-02',
        bab: 1,
        task: '1.2',
        title: 'Lambda Destinations vs ReportBatchItemFailures',
        prefix: 'Fungsi Lambda menangani error pemrosesan event dan tim ingin ',
        suffix: '. Fitur mana yang dikonfigurasi?',
        options: ['Lambda Destinations', 'ReportBatchItemFailures', 'Lambda DLQ'],
        caseA: {
          phrase: 'mengirim catatan hasil sukses maupun gagal dari invokasi asinkron lengkap dengan metadata error',
          answer: 0,
          why: 'Lambda Destinations meneruskan catatan invokasi asinkron (on-success dan on-failure) lengkap dengan konteks ke target.'
        },
        caseB: {
          phrase: 'mengulang hanya 1 pesan yang gagal dari batch SQS berisi 10 pesan tanpa memproses ulang 9 pesan sukses',
          answer: 1,
          why: 'ReportBatchItemFailures pada Event Source Mapping mengembalikan daftar ID pesan gagal agar pesan sukses langsung dihapus.'
        },
        source: 'https://docs.aws.amazon.com/lambda/latest/dg/services-sqs-errorhandling.html'
      },
      {
        id: 'dva-bt-03',
        bab: 1,
        task: '1.3',
        title: 'DynamoDB GSI vs LSI',
        prefix: 'Aplikasi DynamoDB butuh pola query tambahan yang ',
        suffix: '. Indeks mana yang sesuai?',
        options: ['Global Secondary Index (GSI)', 'DynamoDB Accelerator (DAX)', 'Local Secondary Index (LSI)'],
        caseA: {
          phrase: 'ditambahkan ke tabel produksi yang sudah berjalan dengan partition key baru dan baca eventual',
          answer: 0,
          why: 'GSI bisa ditambahkan kapan saja dengan partition key berbeda dan kapasitas sendiri (baca bersifat eventual).'
        },
        caseB: {
          phrase: 'didefinisikan saat pembuatan tabel memakai partition key sama dan wajib strongly consistent reads',
          answer: 2,
          why: 'LSI dibuat bersama tabel, berbagi partition key utama, dan mendukung strongly consistent reads.'
        },
        source: 'https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/GSI.html'
      },
      {
        id: 'dva-bt-04',
        bab: 2,
        task: '2.1',
        title: 'Cognito User Pools vs Identity Pools',
        prefix: 'Pada aplikasi mobile, developer memakai Amazon Cognito untuk ',
        suffix: '. Komponen mana yang dipilih?',
        options: ['Cognito Identity Pool', 'Cognito User Pool', 'API Gateway Lambda Authorizer'],
        caseA: {
          phrase: 'mengelola pendaftaran, login, reset password, MFA, dan menerbitkan token JWT pengguna',
          answer: 1,
          why: 'User Pool adalah direktori autentikasi yang menerbitkan ID, access, dan refresh token JWT.'
        },
        caseB: {
          phrase: 'menukar token login menjadi kredensial AWS sementara agar perangkat mengunggah langsung ke S3',
          answer: 0,
          why: 'Identity Pool menukar token identitas menjadi kredensial IAM sementara lewat STS untuk akses langsung ke layanan AWS.'
        },
        source: 'https://docs.aws.amazon.com/cognito/latest/developerguide/cognito-identity.html'
      },
      {
        id: 'dva-bt-05',
        bab: 2,
        task: '2.2',
        title: 'Secrets Manager vs Parameter Store',
        prefix: 'Tim perlu menyimpan kredensial dan konfigurasi terenkripsi KMS dengan syarat ',
        suffix: '. Layanan mana yang tepat?',
        options: ['Lambda Environment Variables', 'AWS Secrets Manager', 'SSM Parameter Store SecureString'],
        caseA: {
          phrase: 'password master Amazon Aurora harus berotasi otomatis sesuai jadwal tanpa fungsi Lambda kustom',
          answer: 1,
          why: 'Secrets Manager menyediakan rotasi kredensial otomatis terkelola yang terintegrasi native dengan Aurora dan RDS.'
        },
        caseB: {
          phrase: 'token kecil disimpan di jalur hierarkis bersama konfigurasi aplikasi secara hemat tanpa rotasi otomatis',
          answer: 2,
          why: 'Parameter Store tipe SecureString mengenkripsi nilai dengan KMS di jalur hierarkis tanpa biaya tambahan seperti Secrets Manager.'
        },
        source: 'https://docs.aws.amazon.com/secretsmanager/latest/userguide/rotate-secrets_managed.html'
      },
      {
        id: 'dva-bt-06',
        bab: 2,
        task: '2.3',
        title: 'Guardrails Denied Topics vs Sensitive Information Filters',
        prefix: 'Asisten chat Amazon Bedrock memakai Guardrails untuk ',
        suffix: '. Kebijakan Guardrails mana yang diatur?',
        options: ['Sensitive information filters (Mask)', 'Content filters', 'Denied topics'],
        caseA: {
          phrase: 'memblokir seluruh percakapan tentang saran investasi pribadi dengan pesan penolakan standar',
          answer: 2,
          why: 'Denied topics mendeteksi dan memblokir subjek bisnis yang dilarang secara konsisten lintas model.'
        },
        caseB: {
          phrase: 'mengganti nomor kartu kredit dengan placeholder anonim sambil tetap meloloskan sisa pesan pengguna',
          answer: 0,
          why: 'Sensitive information filters dalam mode Mask menyamarkan entitas PII/PHI tanpa memblokir keseluruhan percakapan.'
        },
        source: 'https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails.html'
      },
      {
        id: 'dva-bt-07',
        bab: 2,
        task: '2.3',
        title: 'CloudWatch Service Metrics vs Model Invocation Logging',
        prefix: 'Tim memantau pemakaian Amazon Bedrock Runtime dan ingin ',
        suffix: '. Pengaturan mana yang sesuai?',
        options: ['Model invocation logging', 'CloudWatch service metrics Bedrock', 'AWS CloudTrail'],
        caseA: {
          phrase: 'melihat latensi agregat dan jumlah invokasi tanpa menyalin isi teks prompt ke penyimpanan log',
          answer: 1,
          why: 'Bedrock menerbitkan metrik layanan CloudWatch secara terpisah sehingga invocation logging bisa tetap dimatikan.'
        },
        caseB: {
          phrase: 'menyimpan rekaman prompt dan respons ke S3/CloudWatch terenkripsi KMS untuk kebutuhan audit',
          answer: 0,
          why: 'Model invocation logging menangkap isi permintaan dan respons model saat diaktifkan (lindungi dengan KMS dan izin ketat).'
        },
        source: 'https://docs.aws.amazon.com/bedrock/latest/userguide/model-invocation-logging.html'
      },
      {
        id: 'dva-bt-08',
        bab: 3,
        task: '3.3',
        title: 'CloudFormation Change Sets vs Drift Detection',
        prefix: 'Sebelum mengubah stack produksi yang memiliki database RDS, developer memakai CloudFormation untuk ',
        suffix: '. Fitur mana yang dijalankan?',
        options: ['CloudFormation Change Sets', 'CloudFormation Drift Detection', 'Stack Policies'],
        caseA: {
          phrase: 'mempratinjau apakah template baru akan mengganti atau menghapus database sebelum update dieksekusi',
          answer: 0,
          why: 'Change Sets menampilkan pratinjau penambahan, modifikasi, dan penggantian resource sebelum perubahan diterapkan.'
        },
        caseB: {
          phrase: 'mengecek apakah konfigurasi resource aktif sudah diubah manual di konsol di luar template saat ini',
          answer: 1,
          why: 'Drift Detection membandingkan kondisi live stack dengan template terakhir untuk mendeteksi perubahan di luar jalur IaC.'
        },
        source: 'https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-updating-stacks-changesets.html'
      },
      {
        id: 'dva-bt-09',
        bab: 4,
        task: '4.2',
        title: 'X-Ray Annotations vs Metadata',
        prefix: 'Engineer menambahkan data kontekstual ke segmen AWS X-Ray untuk ',
        suffix: '. Fitur X-Ray mana yang dipakai?',
        options: ['X-Ray Metadata', 'X-Ray Sampling Rules', 'X-Ray Annotations'],
        caseA: {
          phrase: 'menyimpan ID pesanan skalar yang diindeks agar trace bisa difilter langsung di konsol',
          answer: 2,
          why: 'Annotations diindeks oleh X-Ray untuk pencarian dan ekspresi filter trace.'
        },
        caseB: {
          phrase: 'melampirkan objek JSON bersarang untuk debugging detail yang tidak perlu diindeks',
          answer: 0,
          why: 'Metadata menampung objek JSON bersarang sebagai informasi tambahan di trace tanpa pengindeksan.'
        },
        source: 'https://docs.aws.amazon.com/xray/latest/devguide/xray-concepts.html'
      },
      {
        id: 'dva-bt-10',
        bab: 4,
        task: '4.2',
        title: 'EKS Readiness Probe vs Liveness Probe',
        prefix: 'Pada pod microservice di Amazon EKS, developer perlu ',
        suffix: '. Probe Kubernetes mana yang dikonfigurasi?',
        options: ['Startup probe', 'Readiness probe', 'Liveness probe'],
        caseA: {
          phrase: 'menahan trafik masuk sampai cache terisi atau koneksi DB pulih tanpa me-restart kontainer',
          answer: 1,
          why: 'Kegagalan readiness probe mengeluarkan pod dari endpoint Service sementara hingga kembali siap tanpa restart.'
        },
        caseB: {
          phrase: 'me-restart otomatis kontainer yang masih berjalan tetapi mengalami deadlock tak terpulihkan',
          answer: 2,
          why: 'Kegagalan liveness probe berulang memicu kubelet menghentikan dan me-restart kontainer yang macet.'
        },
        source: 'https://docs.aws.amazon.com/prescriptive-guidance/latest/ha-resiliency-amazon-eks-apps/probes-checks.html'
      }
    ],
    soa: [
      {
        id: 'soa-bt-01',
        bab: 1,
        task: '1.1',
        title: 'CloudWatch Metric Filter vs Logs Insights',
        prefix: 'Log JSON aplikasi tersimpan di CloudWatch Logs. Tim CloudOps ingin ',
        suffix: '. Fitur mana yang dipilih?',
        options: ['CloudWatch Logs Insights', 'CloudWatch Logs Metric Filter', 'CloudWatch Contributor Insights'],
        caseA: {
          phrase: 'menghitung jumlah error HTTP 500 setiap 5 menit agar bisa memicu alarm SNS otomatis',
          answer: 1,
          why: 'Metric Filter mengubah pola teks/JSON log menjadi metrik angka yang langsung bisa dipasangi CloudWatch Alarm.'
        },
        caseB: {
          phrase: 'menjalankan kueri ad-hoc interaktif untuk mengurutkan 10 path API paling sering error saat insiden',
          answer: 0,
          why: 'CloudWatch Logs Insights menjalankan kueri interaktif (filter, stats, sort, limit) langsung di atas log group.'
        },
        source: 'https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/MonitoringLogData.html'
      },
      {
        id: 'soa-bt-02',
        bab: 1,
        task: '1.2',
        title: 'AWS-owned vs Custom SSM Automation Runbook',
        prefix: 'Tim ingin mengotomatisasi respons insiden EC2 lewat Systems Manager Automation untuk ',
        suffix: '. Jenis runbook mana yang dipakai?',
        options: ['Custom SSM Automation runbook', 'SSM Patch Manager baseline', 'AWS-owned SSM Automation runbook'],
        caseA: {
          phrase: 'menghentikan instance non-produksi yang menganggur tanpa menulis atau merawat kode kustom',
          answer: 2,
          why: 'Runbook bawaan AWS seperti AWS-StopEC2Instance sudah siap pakai dan dirawat langsung oleh AWS.'
        },
        caseB: {
          phrase: 'mengunggah heap dump ke S3, membuka tiket API ITSM dengan Python, lalu me-restart daemon',
          answer: 0,
          why: 'Custom Automation runbook menggabungkan langkah aws:runCommand dan aws:executeScript sesuai alur khusus.'
        },
        source: 'https://docs.aws.amazon.com/systems-manager/latest/userguide/automation-documents.html'
      },
      {
        id: 'soa-bt-03',
        bab: 1,
        task: '1.3',
        title: 'Amazon EFS vs Amazon S3 Files',
        prefix: 'Instance Linux dan Lambda butuh shared storage POSIX. Persyaratan utama adalah ',
        suffix: '. Layanan mana yang paling pas?',
        options: ['Amazon EFS', 'Amazon S3 Files', 'Amazon FSx for Lustre'],
        caseA: {
          phrase: 'file system NFS multi-AZ dengan mode throughput Elastic dan lifecycle otomatis ke kelas IA',
          answer: 0,
          why: 'Amazon EFS menyediakan penyimpanan POSIX NFS multi-AZ dengan Elastic throughput dan lifecycle ke EFS Infrequent Access.'
        },
        caseB: {
          phrase: 'mengakses langsung 50 TB objek di bucket S3 sebagai file dan direktori POSIX tanpa menyalin data',
          answer: 1,
          why: 'Amazon S3 Files menyajikan bucket atau prefix S3 langsung sebagai shared POSIX file system tanpa pipeline salin terpisah.'
        },
        source: 'https://docs.aws.amazon.com/AmazonS3/latest/userguide/s3-files.html'
      },
      {
        id: 'soa-bt-04',
        bab: 2,
        task: '2.1',
        title: 'Auto Scaling Warm Pool vs Lifecycle Hook',
        prefix: 'Tim mengelola EC2 Auto Scaling group produksi dan ingin ',
        suffix: '. Fitur Auto Scaling mana yang dikonfigurasi?',
        options: ['Auto Scaling Warm Pool', 'Auto Scaling Lifecycle Hook', 'Scheduled Scaling'],
        caseA: {
          phrase: 'menyiapkan instance pra-inisialisasi agar aplikasi ber-boot 6 menit masuk layanan jauh lebih cepat saat scale-out',
          answer: 0,
          why: 'Warm Pool menyimpan instance yang sudah diinisialisasi sebelumnya sehingga kapasitas siap dipakai dengan cepat saat lonjakan.'
        },
        caseB: {
          phrase: 'menahan instance yang akan di-terminate sementara sampai skrip selesai mengunggah log lokal ke S3',
          answer: 1,
          why: 'Termination lifecycle hook menahan instance pada status Terminating:Wait hingga aksi pembersihan selesai lalu dilanjutkan.'
        },
        source: 'https://docs.aws.amazon.com/autoscaling/ec2/userguide/lifecycle-hooks.html'
      },
      {
        id: 'soa-bt-05',
        bab: 2,
        task: '2.2',
        title: 'Route 53 Endpoint Check vs CloudWatch Alarm Check',
        prefix: 'Tim mengatur failover DNS Amazon Route 53 dan perlu ',
        suffix: '. Jenis health check mana yang dipilih?',
        options: ['Calculated Health Check', 'Endpoint Health Check', 'CloudWatch Alarm Health Check'],
        caseA: {
          phrase: 'memantau langsung ketersediaan endpoint HTTPS publik pada Application Load Balancer dari jaringan luar',
          answer: 1,
          why: 'Endpoint health check secara langsung memeriksa endpoint publik lewat HTTP, HTTPS, atau TCP dari pemeriksa AWS.'
        },
        caseB: {
          phrase: 'mendeteksi gangguan layanan internal di private subnet VPC tanpa IP publik dan tanpa ekspos internet',
          answer: 2,
          why: 'Pemeriksa publik Route 53 tidak bisa menjangkau IP privat; memantau status alarm CloudWatch memungkinkan failover privat aman.'
        },
        source: 'https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/health-checks-types.html'
      },
      {
        id: 'soa-bt-06',
        bab: 2,
        task: '2.3',
        title: 'Backup Vault Lock Governance vs Compliance',
        prefix: 'Tim mengaktifkan AWS Backup Vault Lock pada backup vault penting dengan syarat ',
        suffix: '. Mode atau kontrol mana yang tepat?',
        options: ['Vault Lock Compliance mode', 'Vault Lock Governance mode', 'Vault Access Policy'],
        caseA: {
          phrase: 'mencegah user biasa menghapus backup sambil tetap memberi celah bagi admin IAM berhak khusus melepas kunci',
          answer: 1,
          why: 'Governance mode membatasi penghapusan bagi mayoritas user tetapi tetap mengizinkan principal berhak tinggi mengubah atau melepas lock.'
        },
        caseB: {
          phrase: 'menjamin secara WORM bahwa tidak seorang pun termasuk root user bisa menghapus atau memperpendek retensi 7 tahun',
          answer: 0,
          why: 'Compliance mode mengunci vault secara permanen setelah masa tunggu sehingga bahkan root user tidak bisa menghapus recovery point.'
        },
        source: 'https://docs.aws.amazon.com/aws-backup/latest/devguide/vault-lock.html'
      },
      {
        id: 'soa-bt-07',
        bab: 3,
        task: '3.1',
        title: 'CloudFormation StackSets vs AWS RAM',
        prefix: 'Organisasi dengan 45 akun AWS di Organizations perlu ',
        suffix: '. Layanan mana yang sesuai?',
        options: ['AWS RAM', 'CloudFormation Nested Stacks', 'CloudFormation StackSets'],
        caseA: {
          phrase: 'men-deploy template baseline AWS Config dan IAM audit role yang sama ke 45 akun di 4 Region serta otomatis ke akun baru',
          answer: 2,
          why: 'CloudFormation StackSets dengan service-managed permissions men-deploy stack seragam lintas akun/Region dan otomatis ke akun baru di OU.'
        },
        caseB: {
          phrase: 'berbagi satu Transit Gateway pusat dan subnet VPC dari akun Network ke 20 akun aplikasi tanpa menduplikasi resource',
          answer: 0,
          why: 'AWS Resource Access Manager (AWS RAM) membagikan resource jaringan pusat lintas akun Organizations tanpa membuat duplikat.'
        },
        source: 'https://docs.aws.amazon.com/ram/latest/userguide/what-is.html'
      },
      {
        id: 'soa-bt-08',
        bab: 3,
        task: '3.2',
        title: 'SSM Run Command vs SSM State Manager',
        prefix: 'Tim CloudOps mengelola 200 instance EC2 bertag lewat AWS Systems Manager untuk ',
        suffix: '. Fitur SSM mana yang tepat?',
        options: ['SSM Session Manager', 'SSM State Manager', 'SSM Run Command'],
        caseA: {
          phrase: 'menjalankan satu skrip diagnostik ad-hoc sekarang juga secara paralel ke 120 server dan menyimpan output di S3',
          answer: 2,
          why: 'SSM Run Command mengeksekusi perintah satu kali secara paralel ke armada berbasis tag lengkap dengan log output ke S3.'
        },
        caseB: {
          phrase: 'memastikan CloudWatch agent selalu terpasang dan tetap menyala setiap hari walau ada yang menghentikannya manual',
          answer: 1,
          why: 'SSM State Manager memakai asosiasi berkala untuk terus menegakkan konfigurasi OS dan status agen yang diinginkan.'
        },
        source: 'https://docs.aws.amazon.com/systems-manager/latest/userguide/systems-manager-state.html'
      },
      {
        id: 'soa-bt-09',
        bab: 4,
        task: '4.1',
        title: 'IAM Access Analyzer vs IAM Policy Simulator',
        prefix: 'Tim keamanan ingin memperkuat audit izin IAM di akun produksi untuk ',
        suffix: '. Alat IAM mana yang digunakan?',
        options: ['IAM Policy Simulator', 'AWS CloudTrail', 'IAM Access Analyzer'],
        caseA: {
          phrase: 'memindai resource policy secara terus-menerus guna menemukan bucket S3 terbuka ke eksternal dan izin IAM tak terpakai',
          answer: 2,
          why: 'IAM Access Analyzer menganalisis resource policy untuk akses eksternal/publik tak disengaja serta menemukan izin tak terpakai.'
        },
        caseB: {
          phrase: 'menguji rancangan IAM policy baru terhadap s3:PutObject dan rds:DeleteDBInstance tanpa memanggil API produksi nyata',
          answer: 0,
          why: 'IAM Policy Simulator menyimulasikan evaluasi Allow/Deny dan menunjukkan baris pernyataan penyebab secara aman sebelum deploy.'
        },
        source: 'https://docs.aws.amazon.com/IAM/latest/UserGuide/what-is-access-analyzer.html'
      },
      {
        id: 'soa-bt-10',
        bab: 5,
        task: '5.3',
        title: 'CloudWatch Network Monitor vs Internet Monitor',
        prefix: 'Tim jaringan menyelidiki keluhan latensi dan memakai layanan monitoring jaringan CloudWatch untuk ',
        suffix: '. Layanan mana yang dipilih?',
        options: ['CloudWatch Network Flow Monitor', 'CloudWatch Internet Monitor', 'CloudWatch Network Monitor'],
        caseA: {
          phrase: 'memantau packet loss dan round-trip time koneksi hybrid Site-to-Site VPN serta Direct Connect tanpa agen OS',
          answer: 2,
          why: 'CloudWatch Network Monitor (kini Network Synthetic Monitor) memantau kesehatan jalur hybrid VPN/Direct Connect tanpa memasang agen.'
        },
        caseB: {
          phrase: 'memastikan apakah gangguan ISP lokal di satu negara memperlambat akses pengguna internet publik ke CloudFront',
          answer: 1,
          why: 'CloudWatch Internet Monitor memantau ketersediaan dan performa internet publik/ISP per kota beserta saran optimasi Region.'
        },
        source: 'https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch-InternetMonitor.html'
      }
    ],
    dea: [
      {
        id: 'dea-bt-01',
        bab: 1,
        task: '1.1',
        title: 'Kinesis Data Streams vs Amazon Data Firehose',
        prefix: 'Tim data membangun ingest streaming dari aplikasi produksi dan ingin ',
        suffix: '. Layanan streaming mana yang paling sesuai?',
        options: ['Amazon Data Firehose', 'Amazon Kinesis Data Streams', 'Amazon MSK'],
        caseA: {
          phrase: 'menyimpan event hingga 7 hari untuk replay dengan banyak konsumer sub-detik dan ukuran record sampai 10 MiB',
          answer: 1,
          why: 'Kinesis Data Streams mendukung replay 24 jam sampai 365 hari, banyak konsumer paralel (termasuk Enhanced Fan-Out), dan record hingga 10 MiB.'
        },
        caseB: {
          phrase: 'mengirim langsung event di bawah 1.000 KiB ke Amazon S3 dalam format Parquet secara serverless tanpa mengelola shard atau replay',
          answer: 0,
          why: 'Amazon Data Firehose bersifat serverless penuh dengan buffering otomatis, konversi Parquet/ORC bawaan, dan pengiriman langsung ke S3.'
        },
        source: 'https://docs.aws.amazon.com/streams/latest/dev/service-sizes-and-limits.html'
      },
      {
        id: 'dea-bt-02',
        bab: 1,
        task: '1.1',
        title: 'Redshift Zero-ETL vs AWS DMS CDC',
        prefix: 'Tim analitik perlu menyinkronkan data transaksi hampir real-time ke Amazon Redshift dengan kondisi ',
        suffix: '. Pendekatan mana yang tepat?',
        options: ['Amazon AppFlow', 'AWS DMS (CDC)', 'Redshift Zero-ETL integration'],
        caseA: {
          phrase: 'sumbernya Amazon Aurora PostgreSQL dan tim ingin replikasi otomatis ke Redshift tanpa membuat atau merawat pipeline ETL',
          answer: 2,
          why: 'Integrasi Zero-ETL Redshift mereplikasi perubahan dari Aurora/RDS/DynamoDB secara otomatis dalam hitungan detik tanpa tugas ETL terpisah.'
        },
        caseB: {
          phrase: 'sumbernya database Oracle on-premises yang perlu filter tabel dan transformasi kolom ringan saat replikasi berkelanjutan',
          answer: 1,
          why: 'AWS DMS dengan mode Change Data Capture (CDC) mendukung sumber heterogen on-premises seperti Oracle beserta aturan seleksi dan transformasi.'
        },
        source: 'https://docs.aws.amazon.com/redshift/latest/mgmt/zero-etl-using.html'
      },
      {
        id: 'dea-bt-03',
        bab: 1,
        task: '1.3',
        title: 'Step Functions Standard vs Express Workflows',
        prefix: 'Data engineer mengorkestrasi alur ETL dengan AWS Step Functions untuk beban yang ',
        suffix: '. Tipe workflow mana yang dipilih?',
        options: ['Step Functions Standard Workflow', 'AWS Glue Workflows', 'Step Functions Express Workflow'],
        caseA: {
          phrase: 'berjalan 3 jam untuk mengoordinasikan Glue, EMR, dan Redshift dengan eksekusi tepat sekali dan riwayat visual 90 hari',
          answer: 0,
          why: 'Standard Workflows mendukung durasi hingga 1 tahun, jaminan eksekusi exactly-once, dan riwayat eksekusi visual di konsol.'
        },
        caseB: {
          phrase: 'menerima puluhan ribu event mikro per detik dengan durasi tiap eksekusi di bawah 10 detik dan biaya serendah mungkin',
          answer: 2,
          why: 'Express Workflows dirancang untuk volume event tinggi berdurasi maksimal 5 menit (async at-least-once, sync at-most-once) dengan biaya lebih hemat.'
        },
        source: 'https://docs.aws.amazon.com/step-functions/latest/dg/choosing-workflow-type.html'
      },
      {
        id: 'dea-bt-04',
        bab: 2,
        task: '2.1',
        title: 'Redshift Spectrum vs Redshift Federated Queries',
        prefix: 'Analis di Amazon Redshift ingin menggabungkan tabel dimensi warehouse dengan data eksternal tanpa menyalinnya lebih dulu, saat data eksternal tersebut ',
        suffix: '. Fitur Redshift mana yang dipakai?',
        options: ['Redshift Federated Queries', 'Redshift Data Sharing', 'Redshift Spectrum'],
        caseA: {
          phrase: 'berupa ratusan TB arsip Parquet di Amazon S3 yang terdaftar sebagai external table di AWS Glue Data Catalog',
          answer: 2,
          why: 'Redshift Spectrum menjalankan kueri paralel langsung ke file terbuka (Parquet/ORC/JSON/CSV) di Amazon S3 lewat Glue Data Catalog.'
        },
        caseB: {
          phrase: 'berupa tabel transaksi live di database Amazon RDS PostgreSQL dan Amazon Aurora MySQL',
          answer: 0,
          why: 'Redshift Federated Queries men-query tabel operasional live di RDS/Aurora PostgreSQL dan MySQL secara langsung dari SQL Redshift.'
        },
        source: 'https://docs.aws.amazon.com/redshift/latest/dg/federated-overview.html'
      },
      {
        id: 'dea-bt-05',
        bab: 2,
        task: '2.1',
        title: 'Indeks HNSW vs IVFFlat (Aurora pgvector)',
        prefix: 'Tim menyimpan embedding vektor di Amazon Aurora PostgreSQL (pgvector) dan perlu memilih indeks saat prioritas utamanya adalah ',
        suffix: '. Tipe indeks mana yang sesuai?',
        options: ['Amazon S3 Vectors', 'Indeks HNSW (pgvector)', 'Indeks IVFFlat (pgvector)'],
        caseA: {
          phrase: 'kecepatan kueri dan recall setinggi mungkin tanpa tahap training awal meski butuh memori lebih besar dan waktu build lebih lama',
          answer: 1,
          why: 'HNSW membangun graf berlapis yang memberi kecepatan kueri dan recall tinggi tanpa training awal, dengan trade-off pemakaian memori dan waktu build lebih besar.'
        },
        caseB: {
          phrase: 'waktu pembuatan indeks cepat dan pemakaian memori rendah lewat pembagian klaster centroid setelah data awal tersedia',
          answer: 2,
          why: 'IVFFlat mengelompokkan vektor ke daftar klaster (lists) sehingga build cepat dan hemat RAM, tetapi butuh data awal untuk training dan recall lebih rendah dari HNSW.'
        },
        source: 'https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/AuroraPostgreSQL.VectorDB.html'
      },
      {
        id: 'dea-bt-06',
        bab: 2,
        task: '2.2',
        title: 'AWS Glue Data Catalog vs Amazon SageMaker Catalog',
        prefix: 'Perusahaan membangun tata kelola katalog data di AWS dan butuh komponen untuk ',
        suffix: '. Katalog mana yang paling tepat?',
        options: ['AWS Glue Data Catalog', 'Amazon SageMaker Catalog', 'AWS Glue Schema Registry'],
        caseA: {
          phrase: 'menyimpan metadata teknis tabel, skema kolom, dan partisi S3 agar dibaca oleh Athena, Redshift Spectrum, Glue, dan EMR',
          answer: 0,
          why: 'AWS Glue Data Catalog adalah katalog metadata teknis (kompatibel Hive Metastore) yang menjadi sumber kebenaran lokasi, skema, dan partisi mesin analitik.'
        },
        caseB: {
          phrase: 'menyediakan glosarium bisnis, pencarian aset data lintas tim, pelacakan lineage, dan alur persetujuan langganan data antar-proyek',
          answer: 1,
          why: 'Amazon SageMaker Catalog (berbasis Amazon DataZone di SageMaker Unified Studio) adalah katalog data bisnis untuk penemuan aset, glosarium, dan tata kelola langganan.'
        },
        source: 'https://docs.aws.amazon.com/sagemaker-unified-studio/latest/userguide/what-is-sagemaker-unified-studio.html'
      },
      {
        id: 'dea-bt-07',
        bab: 3,
        task: '3.3',
        title: 'CloudWatch Logs Insights vs Amazon Athena',
        prefix: 'Engineer operasional perlu menyelidiki log pipeline data dengan cepat saat log tersebut ',
        suffix: '. Layanan analitik mana yang dipilih?',
        options: ['Amazon Athena', 'CloudWatch Logs Insights', 'Amazon OpenSearch Service'],
        caseA: {
          phrase: 'berada langsung di CloudWatch Logs (log worker MWAA, Lambda, dan Glue) dan butuh kueri ad-hoc seketika tanpa ekspor ke S3',
          answer: 1,
          why: 'CloudWatch Logs Insights langsung men-query log group CloudWatch secara interaktif (filter, stats, sort) tanpa memindahkan log dulu.'
        },
        caseB: {
          phrase: 'berupa arsip berbulan-bulan file CloudTrail dan ALB log berformat terkompresi di bucket Amazon S3 yang perlu di-query memakai SQL standar',
          answer: 0,
          why: 'Amazon Athena menjalankan kueri SQL serverless langsung atas log historis berukuran terabyte di Amazon S3 tanpa klaster yang menyala terus.'
        },
        source: 'https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/AnalyzingLogData.html'
      },
      {
        id: 'dea-bt-08',
        bab: 3,
        task: '3.4',
        title: 'AWS Glue Data Quality vs AWS Glue DataBrew',
        prefix: 'Tim ingin menjaga kualitas dataset di Amazon S3 dan butuh layanan yang ',
        suffix: '. Layanan mana yang paling sesuai?',
        options: ['Amazon Macie', 'AWS Glue DataBrew', 'AWS Glue Data Quality'],
        caseA: {
          phrase: 'menjalankan aturan deklaratif DQDL inline di dalam job ETL Glue Spark untuk mengkarantina baris gagal otomatis sebelum dimuat',
          answer: 2,
          why: 'AWS Glue Data Quality mengevaluasi aturan DQDL (seperti IsComplete, IsUnique, ColumnValues) langsung di pipeline Glue ETL maupun tabel Glue Catalog.'
        },
        caseB: {
          phrase: 'memungkinkan analis non-teknis memprofilkan distribusi data secara visual dan membersihkan dataset memakai 250+ recipe tanpa menulis kode',
          answer: 1,
          why: 'AWS Glue DataBrew menyediakan antarmuka visual tanpa kode untuk Data Profile jobs, deteksi anomali/PII, dan pembersihan berbasis recipe.'
        },
        source: 'https://docs.aws.amazon.com/glue/latest/dg/glue-data-quality.html'
      },
      {
        id: 'dea-bt-09',
        bab: 4,
        task: '4.2',
        title: 'AWS Secrets Manager vs SSM Parameter Store',
        prefix: 'Pipeline ETL menyimpan kredensial dan konfigurasi terenkripsi AWS KMS dengan kebutuhan ',
        suffix: '. Layanan mana yang dipilih?',
        options: ['AWS KMS', 'AWS Secrets Manager', 'SSM Parameter Store (SecureString)'],
        caseA: {
          phrase: 'password Amazon Redshift dan Aurora harus berotasi otomatis sesuai jadwal menggunakan managed rotation bawaan',
          answer: 1,
          why: 'AWS Secrets Manager menyediakan rotasi kredensial otomatis bawaan (termasuk managed rotation tanpa Lambda) dan integrasi native ke RDS, Aurora, dan Redshift.'
        },
        caseB: {
          phrase: 'menyimpan parameter konfigurasi dan kunci API kecil secara hierarkis dengan enkripsi KMS tanpa biaya penyimpanan dan tanpa rotasi otomatis',
          answer: 2,
          why: 'SSM Parameter Store tier Standard (tipe SecureString dengan KMS) tidak mengenakan biaya penyimpanan untuk parameter konfigurasi sederhana tanpa rotasi bawaan.'
        },
        source: 'https://docs.aws.amazon.com/secretsmanager/latest/userguide/rotate-secrets_managed.html'
      },
      {
        id: 'dea-bt-10',
        bab: 4,
        task: '4.3',
        title: 'Amazon Macie vs AWS Glue Detect PII',
        prefix: 'Tim keamanan data menangani kolom PII di data lake Amazon S3 dengan sasaran ',
        suffix: '. Layanan mana yang tepat?',
        options: ['Amazon Macie', 'AWS Lake Formation', 'AWS Glue Detect PII'],
        caseA: {
          phrase: 'memindai dan menemukan bucket S3 mana saja yang diam-diam berisi data kartu kredit atau KTP lalu menerbitkan temuan ke EventBridge',
          answer: 0,
          why: 'Amazon Macie memakai ML untuk menemukan dan mengklasifikasikan PII di Amazon S3 serta menghasilkan temuan audit, tetapi tidak memodifikasi isi file.'
        },
        caseB: {
          phrase: 'menyamarkan atau mengganti nilai email dan nomor kartu kredit di dalam baris dataset secara otomatis saat proses ETL menuju zona kurasi',
          answer: 2,
          why: 'Transformasi Detect PII di AWS Glue secara aktif mendeteksi dan menyensor (redact/hash/mask) entitas sensitif di dalam aliran data selama ETL berlangsung.'
        },
        source: 'https://docs.aws.amazon.com/glue/latest/dg/detect-PII.html'
      }
    ]
  };
})();
