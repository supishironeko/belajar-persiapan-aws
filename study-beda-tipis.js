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
    ]
  };
})();
