/* Data materi AWS Certified Solutions Architect - Associate (SAA-C03)
   Selaras dengan exam-topics-saa-c03.md (4 domain, task 1.1–4.4, dan kamus layanan). */
window.TRACK_SAA = {
  code: 'SAA-C03',
  name: 'AWS Certified Solutions Architect - Associate',
  audience: 'Untuk kamu yang sudah mengenal dasar AWS dan ingin berlatih merancang aplikasi sesuai kebutuhan pengguna, risiko gangguan, dan anggaran.',
  examFacts: [
    '{total} soal ({scored} dinilai + {unscored} tidak dinilai)',
    '{minutes} menit',
    'Skor lulus {pass} (skala 100–1000)',
    'USD 150'
  ],
  story: 'Bayangkan toko tiket yang ramai saat penjualan dibuka. Siapa yang boleh membaca pesanan? Apa yang terjadi kalau satu zona mati? Bagian mana yang perlu ditambah saat antrean panjang? Setelah sistem stabil, cek biaya saat sepi. Pakai empat pertanyaan ini untuk menilai setiap rancangan.',
  note: 'Peta 4 domain perancangan arsitektur AWS tingkat Associate: keamanan, ketahanan, performa tinggi, dan efisiensi biaya.',
  hero: {
    title: 'Empat domain, satu alur arsitektur AWS',
    lead: 'Mulai dengan mengunci akses, jaringan, dan data (Domain 1), bangun sistem yang elastis dan tahan gagal (Domain 2), pilih storage, compute, database, jaringan, dan pipeline data berkinerja tinggi (Domain 3), lalu optimalkan seluruh biayanya tanpa mengorbankan kebutuhan bisnis (Domain 4). Klik domain mana saja untuk lompat ke materinya.',
    loop: '<b>↺ Alurnya berputar:</b> audit biaya dan pemakaian di Domain 4 (Cost Explorer, CUR, VPC Endpoints, rightsizing) sering memicu penyederhanaan arsitektur — misalnya membuang komponen tak perlu, mengurangi permukaan serangan, dan merapikan jalur privat kembali ke <b>Domain 1</b>.'
  },
  domains: [
    {
      id: 'saa-d1',
      n: 1,
      name: 'Design Secure Architectures',
      idn: 'Arsitektur Aman',
      weight: '30%',
      one: 'Kunci akses multi-akun (IAM, STS, Identity Center, SCP), amankan VPC & edge (SG, NACL, WAF, Shield), lalu enkripsi data (KMS, ACM, S3).',
      to: 'Setelah akses, jaringan, dan data aman, rancang sistem yang decoupled, elastis, dan tahan gagal di Domain 2.',
      intro: 'Domain terbesar di SAA-C03 (30%). Fokusnya bukan hafalan definisi, tapi merancang lapisan keamanan dari atas ke bawah: tata kelola multi-akun, isolasi subnet dan endpoint privat, proteksi aplikasi dari ancaman luar, sampai enkripsi at rest & in transit serta perlindungan data.',
      from: 'Titik awal perancangan arsitektur. Semua keputusan compute, jaringan, dan data di domain berikutnya berdiri di atas pondasi keamanan ini.',
      next: '<b>Domain 2:</b> arsitektur multi-tier, serverless, dan multi-AZ yang tangguh tetap memerlukan IAM role least privilege, endpoint privat, dan enkripsi yang benar.',
      flows: [
        {
          t: 'Lapisan keamanan dari organisasi sampai data',
          s: [
            ['Multi-Akun', 'AWS Organizations, Control Tower, SCP (guardrail)'],
            ['Identitas', 'IAM Identity Center (tim) · Cognito (user app) · STS Role'],
            ['Edge & App', 'CloudFront OAC, WAF (L7), Shield (DDoS), Secrets Manager'],
            ['Jaringan VPC', 'Public/Private subnet, SG, NACL, VPC Endpoints, Network Firewall'],
            ['Data & Kunci', 'KMS (Key Policy, Multi-Region), ACM (TLS), CloudHSM, Macie']
          ],
          lp: '<b>Aturan evaluasi IAM:</b> <b>Explicit Deny selalu menang</b>. SCP tidak pernah memberi izin dan tidak berlaku untuk Management Account.'
        },
        {
          t: 'Memilih koneksi privat & hybrid yang aman',
          s: [
            ['Ke S3 / DynamoDB', 'Gateway VPC Endpoint (gratis, via route table)'],
            ['Ke layanan AWS / SaaS', 'Interface VPC Endpoint / AWS PrivateLink (ENI, berbayar)'],
            ['Antar VPC', 'VPC Peering (non-transitif) vs Transit Gateway (hub)'],
            ['Hybrid On-Prem', 'Site-to-Site VPN (IPsec) vs Direct Connect (+ VPN / MACsec)']
          ],
          lp: '<b>Jebakan klasik:</b> <b>AWS Direct Connect tidak terenkripsi secara default</b> — tambahkan IPsec VPN di atas DX atau gunakan <b>MACsec</b> jika didukung.'
        }
      ],
      tasks: [
        {
          c: '1.1',
          t: 'Desain akses aman ke resource AWS',
          d: 'Mengatur kontrol akses lintas akun, federasi identitas, IAM roles, SCP, dan resource policies dengan least privilege.',
          p: [
            '<b>Delegasi.</b> Untuk memberi akses ke template yang disetujui per tim, gunakan portofolio AWS Service Catalog. Untuk membatasi role yang boleh diteruskan developer ke EC2, batasi iam:PassRole ke ARN role dan cek iam:PassedToService.',
            '<b>Shared Responsibility Model &amp; Global Infrastructure</b>: AWS mengamankan <i>Security OF the Cloud</i> (data center fisik, hardware, jaringan global, Region, Availability Zone, hypervisor); pelanggan mengamankan <i>Security IN the Cloud</i> (data, enkripsi, IAM, konfigurasi jaringan/OS tamu). Gunakan Region &amp; AZ sesuai kebutuhan isolasi dan kepatuhan residensi data.',
            '<b>Root User &amp; IAM Best Practices</b>: lindungi root user dengan <b>MFA</b>, jangan buat root access keys, dan jangan pakai root untuk kerja harian. Terapkan <b>principle of least privilege</b>, gunakan <b>IAM Groups</b> untuk mengelompokkan izin user, serta utamakan <b>IAM Roles</b> (kredensial sementara) untuk EC2, Lambda, dan akses lintas akun. Dalam evaluasi kebijakan IAM, <b>Explicit Deny selalu menang</b> atas Allow mana pun.',
            '<b>Akses lintas akun &amp; Role-Based Access</b>: gunakan <b>AWS STS AssumeRole</b> (role switching / cross-account IAM role dengan trust policy) agar user atau workload di Akun A bisa mengakses resource di Akun B secara sementara tanpa berbagi access key permanen.',
            '<b>Strategi multi-akun</b>: kelompokkan akun per environment/tim memakai <b>AWS Organizations</b> dan siapkan landing zone cepat dengan <b>AWS Control Tower</b>. Pasang <b>Service Control Policies (SCPs)</b> di level OU/akun sebagai batas maksimum izin — ingat: <b>SCP tidak pernah memberikan izin</b> (tetap butuh IAM Allow) dan <b>tidak memengaruhi Management Account</b>.',
            '<b>Resource-based policies vs IAM Roles</b>: pakai <b>resource-based policy</b> (mis. S3 bucket policy, SQS/SNS policy, KMS key policy, Lambda policy) saat ingin mengatur siapa yang boleh mengakses satu resource tertentu secara langsung (termasuk lintas akun tanpa role switching), dan pakai IAM Role jika pemanggil perlu mengganti konteks akun/izin.',
            '<b>Federasi Workforce &amp; Directory Service</b>: pakai <b>AWS IAM Identity Center</b> untuk SSO terpusat tim internal lintas akun AWS &amp; aplikasi bisnis. Untuk integrasi Active Directory: <b>AD Connector</b> bertindak sebagai proxy yang meneruskan autentikasi ke AD on-premises (tidak menyimpan data user di AWS); <b>AWS Managed Microsoft AD</b> menjalankan domain AD penuh terkelola di AWS (mendukung trust dua arah dengan AD on-premises dan fitur AD native).'
          ],
          k: [
            ['approved self-service templates', '→ AWS Service Catalog'],
            ['explicit deny vs allow in IAM', '→ Explicit Deny selalu menang'],
            ['restrict actions across member accounts', '→ SCP (tidak memberi izin, skip management account)'],
            ['temporary cross-account access', '→ AWS STS AssumeRole (cross-account IAM role)'],
            ['centralized SSO for workforce across accounts', '→ AWS IAM Identity Center'],
            ['proxy auth to on-prem AD without storing users in AWS', '→ AD Connector'],
            ['managed native AD in AWS with forest trust', '→ AWS Managed Microsoft AD'],
            ['grant cross-account access directly on S3/SQS/KMS', '→ Resource-based policy']
          ],
          s: ['AWS IAM', 'AWS STS', 'AWS Organizations', 'Service Control Policies (SCPs)', 'AWS Control Tower', 'AWS IAM Identity Center', 'AWS Directory Service', 'AWS Service Catalog'],
          traps: [
            { id: 'S111', en: 'An SCP limits member accounts. It grants no permissions and excludes the management account.', id_text: 'SCP membatasi akun anggota tanpa memberi izin. Akun manajemen tidak terkena.', url: 'https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_policies_scps.html' },
            { id: 'S112', en: 'AD Connector forwards requests without caching the directory.', id_text: 'Jika data direktori wajib tetap lokal, AD Connector meneruskan permintaan tanpa cache.', url: 'https://docs.aws.amazon.com/directoryservice/latest/admin-guide/directory_ad_connector.html' }
          ]
        },
        {
          c: '1.2',
          t: 'Desain workload dan aplikasi yang aman',
          d: 'Segmentasi VPC, kontrol trafik jaringan, proteksi ancaman eksternal (DDoS, SQLi), autentikasi aplikasi, dan koneksi hybrid aman.',
          p: [
            '<b>Dari mana koneksi dimulai?</b> Untuk IPv6 keluar saja, arahkan ::/0 ke egress-only internet gateway. Jika PUT ke S3 berhasil dari terminal tapi preflight browser gagal, cocokkan origin, metode dan header di CORS. Periksa izin objek secara terpisah.',
            '<b>Segmentasi VPC &amp; kontrol trafik</b>: pisahkan workload ke <b>public subnet</b> (punya rute ke Internet Gateway — taruh ALB/NAT Gateway di sini) dan <b>private subnet</b> (taruh EC2 aplikasi &amp; database di sini, keluar internet IPv4 lewat <b>NAT Gateway</b>, atau akses admin tanpa SSH/bastion memakai <b>SSM Session Manager</b>). Bedakan <b>Security Groups</b> (level ENI, <b>stateful</b>, hanya Allow, bisa mereferensikan SG lain) vs <b>Network ACLs (NACLs)</b> (level subnet, <b>stateless</b>, mendukung Allow &amp; Deny bernomor, wajib buka <i>ephemeral ports</i> untuk return traffic).',
            '<b>AWS Service Endpoints</b>: akses layanan AWS secara privat tanpa keluar ke internet publik. <b>Gateway VPC Endpoints</b> hanya ada untuk <b>Amazon S3 dan Amazon DynamoDB</b> dan <b>gratis</b> (lewat route table). <b>Interface VPC Endpoints (AWS PrivateLink)</b> memakai ENI privat untuk layanan AWS lain maupun layanan internal/SaaS lintas VPC, dan <b>berbayar</b> per jam + per GB.',
            '<b>Autentikasi aplikasi &amp; rahasia</b>: untuk pengguna aplikasi web/mobile, gunakan <b>Amazon Cognito</b> — bedakan <b>User Pools</b> (direktori autentikasi sign-up/sign-in, OIDC/SAML, menghasilkan JWT) vs <b>Identity Pools</b> (menukar token identitas menjadi kredensial AWS sementara agar user bisa langsung mengakses S3/DynamoDB). Simpan password DB &amp; API key di <b>AWS Secrets Manager</b> (mendukung rotasi otomatis bawaan) atau konfigurasi/parameter terenkripsi di <b>SSM Parameter Store</b>.',
            '<b>Proteksi ancaman eksternal &amp; edge</b>: lindungi aplikasi dari <b>SQL injection, XSS, bot, dan flood HTTP</b> memakai <b>AWS WAF (Layer 7)</b> di CloudFront/ALB/API Gateway. Untuk proteksi <b>DDoS</b>, <b>AWS Shield Standard</b> aktif gratis otomatis (L3/L4), sedangkan <b>AWS Shield Advanced</b> menambah proteksi lanjutan, akses 24/7 SRT, dan proteksi biaya scaling akibat DDoS. Gunakan <b>AWS Firewall Manager</b> untuk mengelola aturan WAF/Shield/SG/Network Firewall lintas akun, dan <b>AWS Network Firewall</b> untuk inspeksi paket stateful &amp; IDS/IPS tingkat VPC. Kunci bucket S3 di belakang CloudFront memakai <b>Origin Access Control (OAC)</b> (pengganti OAI).',
            '<b>Deteksi ancaman &amp; keamanan koneksi eksternal</b>: aktifkan <b>Amazon GuardDuty</b> (deteksi ancaman berbasis ML dari CloudTrail, VPC Flow Logs, DNS), <b>Amazon Macie</b> (temukan PII di S3), <b>Amazon Inspector</b> (scan CVE), dan <b>AWS Security Hub</b> (agregasi temuan). Untuk koneksi hybrid terenkripsi: pakai <b>AWS Site-to-Site VPN</b> (IPsec cepat lewat internet), <b>AWS Client VPN</b> (user remote), atau <b>AWS Direct Connect</b> (jalur privat khusus — <b>tidak terenkripsi secara default</b>, jadi tambahkan <b>IPsec VPN di atas Direct Connect</b> atau <b>MACsec</b> pada port yang mendukung).'
          ],
          k: [
            ['outbound IPv6 only', '→ Egress-only internet gateway'],
            ['browser preflight', '→ S3 CORS'],
            ['stateful allow-only vs stateless deny specific IP', '→ Security Group vs Network ACL'],
            ['private access to S3/DynamoDB for free', '→ Gateway VPC Endpoint (S3 & DynamoDB)'],
            ['private access to other AWS/SaaS services', '→ Interface VPC Endpoint / PrivateLink (berbayar)'],
            ['app user sign-up/login vs temporary AWS creds', '→ Cognito User Pools vs Identity Pools'],
            ['block SQL injection / XSS / HTTP rate limit', '→ AWS WAF (Layer 7)'],
            ['DDoS protection + 24/7 SRT + cost protection', '→ AWS Shield Advanced'],
            ['restrict S3 bucket access only to CloudFront', '→ CloudFront OAC (menggantikan OAI)'],
            ['encrypt traffic over AWS Direct Connect', '→ IPsec VPN over Direct Connect / MACsec'],
            ['auto-rotate database credentials', '→ AWS Secrets Manager']
          ],
          s: ['Amazon VPC', 'Security Groups', 'Network ACLs', 'NAT Gateways', 'VPC Endpoints', 'AWS PrivateLink', 'Amazon Cognito', 'AWS Secrets Manager', 'AWS WAF', 'AWS Shield', 'AWS Network Firewall', 'AWS Firewall Manager', 'Amazon GuardDuty', 'Amazon Macie', 'AWS Site-to-Site VPN', 'AWS Direct Connect', 'Egress-only internet gateway', 'S3 CORS', 'AWS AppSync'],
          traps: [
            { id: 'S121', en: 'A subnet ACL stops at the first matching rule. Check return traffic separately.', id_text: 'NACL berhenti di aturan pertama yang cocok. Periksa juga arah balasan.', url: 'https://docs.aws.amazon.com/vpc/latest/userguide/vpc-network-acls.html' },
            { id: 'S122', en: 'A firewall endpoint cannot inspect traffic from its own subnet.', id_text: 'Pisahkan subnet endpoint Network Firewall dari aplikasi yang dilindungi.', url: 'https://docs.aws.amazon.com/network-firewall/latest/developerguide/vpc-config-subnets.html' }
          ]
        },
        {
          c: '1.3',
          t: 'Menentukan kontrol keamanan data yang tepat',
          d: 'Enkripsi at rest & in transit, kebijakan kunci KMS/CloudHSM, klasifikasi & retensi data, serta backup & replikasi.',
          p: [
            '<b>Retensi versi.</b> Object Lock compliance menjaga versi sampai tenggat, bahkan dari root. Untuk sengketa tanpa tanggal akhir, pasang legal hold juga. Versi baru tetap bisa ditulis.',
            '<b>Enkripsi at rest &amp; S3 Encryption</b>: seluruh objek baru di Amazon S3 terenkripsi otomatis dengan <b>SSE-S3</b> sebagai default (kunci dikelola S3). Pilih <b>SSE-KMS</b> bila butuh jejak audit pemakaian kunci di CloudTrail dan kontrol izin lewat KMS Key Policy; <b>DSSE-KMS</b> (Dual-Layer Server-Side Encryption) untuk dua lapis enkripsi terpisah bagi kepatuhan ketat; atau <b>SSE-C</b> bila pelanggan mengelola kunci enkripsi sendiri di luar AWS dan mengirimkannya di setiap permintaan data lewat HTTPS. Bucket baru memblokir SSE-C secara default. Enkripsi juga volume <b>EBS, RDS/Aurora, EFS, dan DynamoDB</b> dengan AWS KMS.',
            '<b>Manajemen kunci: AWS KMS vs AWS CloudHSM</b>: <b>AWS KMS</b> adalah layanan multi-tenant terkelola dengan <b>KMS Key Policies</b> (dokumen utama pengendali akses kunci) dan mendukung <b>KMS Multi-Region Keys</b> (kunci yang dapat direplikasi antar Region agar data terenkripsi di Region A bisa didekripsi di Region B tanpa re-encrypt). Pilih <b>AWS CloudHSM</b> jika regulasi mewajibkan <b>dedicated single-tenant hardware HSM</b> yang dikelola langsung oleh pelanggan (FIPS 140-2/3 Level 3).',
            '<b>Enkripsi in transit &amp; sertifikat TLS</b>: gunakan <b>AWS Certificate Manager (ACM)</b> untuk menerbitkan dan memperpanjang sertifikat SSL/TLS secara otomatis (pakai <b>DNS validation</b> agar auto-renew mulus). <b>Penting: sertifikat ACM untuk Amazon CloudFront WAJIB dibuat/diimpor di Region <code>us-east-1</code></b>. Paksa koneksi HTTPS ke S3 lewat bucket policy condition <code>aws:SecureTransport: false → Deny</code>.',
            '<b>Audit dan rotasi.</b> Unduh laporan SOC dan ISO AWS di Artifact. Lacak pemanggilan API dengan CloudTrail dan perubahan konfigurasi dengan Config. Untuk key simetris yang memenuhi syarat, aktifkan rotasi otomatis di KMS.',
            '<b>Klasifikasi, retensi, backup &amp; recovery data</b>: temukan data PII sensitif di S3 secara otomatis dengan <b>Amazon Macie</b>. Lindungi data dari penghapusan/penimpaan dengan <b>S3 Versioning</b>, <b>MFA Delete</b>, dan <b>S3 Object Lock (WORM)</b> (mode <i>Governance</i> vs <i>Compliance</i> — bahkan root tidak bisa menghapus sebelum masa retensi habis). Terapkan <b>S3 Lifecycle policies</b> untuk retensi &amp; arsip, <b>S3 Replication (CRR/SRR)</b> untuk salinan lintas/sesama Region, serta <b>AWS Backup</b> (dengan <b>Vault Lock</b>) untuk backup terpusat lintas layanan.'
          ],
          k: [
            ['hold until released', '→ Object Lock legal hold'],
            ['default S3 encryption vs audit key usage', '→ SSE-S3 (default) vs SSE-KMS'],
            ['two independent layers of S3 encryption', '→ DSSE-KMS'],
            ['customer supplies key on every request', '→ SSE-C jika diizinkan bucket'],
            ['decrypt replicated data in another Region without re-encrypting', '→ KMS Multi-Region Keys'],
            ['single-tenant dedicated customer-managed HSM', '→ AWS CloudHSM'],
            ['viewer TLS certificate for CloudFront', '→ ACM di us-east-1'],
            ['enforce HTTPS-only access to S3 bucket', '→ Bucket policy Deny aws:SecureTransport=false'],
            ['WORM compliance / prevent even root deletion', '→ S3 Object Lock (Compliance mode) / Backup Vault Lock'],
            ['discover PII / sensitive data in S3', '→ Amazon Macie']
          ],
          s: ['AWS KMS', 'AWS CloudHSM', 'AWS Certificate Manager (ACM)', 'Amazon S3', 'S3 Object Lock', 'Amazon Macie', 'AWS Backup', 'AWS Config', 'AWS CloudTrail', 'AWS Artifact', 'AWS Lake Formation'],
          traps: [
            { id: 'S131', en: 'Direct cross-account KMS use requires authorization in both accounts.', id_text: 'GetObject saja belum cukup. Periksa izin dekripsi di akun pemanggil dan policy key pemilik.', url: 'https://docs.aws.amazon.com/kms/latest/developerguide/key-policy-modifying-external-accounts.html' },
            { id: 'S132', en: 'New S3 buckets block SSE-C by default.', id_text: 'Pelanggan mengirim key sendiri hanya jika bucket mengizinkan SSE-C. Bucket baru memblokirnya secara default.', url: 'https://docs.aws.amazon.com/AmazonS3/latest/userguide/ServerSideEncryptionCustomerKeys.html' }
          ]
        }
      ]
    },
    {
      id: 'saa-d2',
      n: 2,
      name: 'Design Resilient Architectures',
      idn: 'Arsitektur Tangguh',
      weight: '26%',
      one: 'Lepas ketergantungan antar komponen (SQS, SNS, EventBridge, Step Functions, serverless/container) lalu jaga HA & DR Multi-AZ/Region.',
      to: 'Setelah sistem tangguh dan tidak punya single point of failure, optimalkan performa storage, compute, DB, jaringan, dan data di Domain 3.',
      intro: 'Domain terbesar kedua (26%). Arsitek AWS harus mendesain sistem dengan asumsi komponen suatu saat pasti gagal. Kuncinya dua: pisahkan komponen agar skala independen (loose coupling), dan pastikan ketersediaan tinggi serta pemulihan bencana sesuai target RTO/RPO.',
      from: '<b>Domain 1:</b> setiap komponen decoupled (API Gateway, Lambda, SQS, RDS) berjalan di dalam subnet aman dengan IAM role least privilege dan enkripsi KMS/TLS.',
      next: '<b>Domain 3:</b> arsitektur yang sudah tangguh dan decoupled ini lalu di-tuning performanya di lapisan storage, compute, database, jaringan, dan analytics.',
      flows: [
        {
          t: 'Pola decoupling & arsitektur event-driven',
          s: [
            ['API / Edge', 'CloudFront · API Gateway (REST/HTTP/WS) · ALB'],
            ['Buffer & Fan-out', 'SQS (antrean) · SNS → SQS (fan-out) · EventBridge (routing)'],
            ['Orkestrasi', 'Step Functions (Standard vs Express)'],
            ['Compute Stateless', 'Lambda (event) · ECS/EKS (Fargate / EC2) · ASG'],
            ['State & Cache', 'ElastiCache (session/cache) · DynamoDB · RDS/Aurora']
          ],
          lp: '<b>Pola favorit ujian:</b> <b>SNS fan-out ke beberapa SQS queue</b> dipakai saat satu event harus diproses independen oleh banyak microservice sekaligus.'
        },
        {
          t: 'Tangga Disaster Recovery (RTO/RPO turun ↔ biaya naik)',
          s: [
            ['Backup & Restore', 'RTO/RPO jam; termurah, restore dari S3/AWS Backup'],
            ['Pilot Light', 'RTO/RPO puluhan menit; data direplikasi, compute aplikasi belum aktif'],
            ['Warm Standby', 'RTO/RPO menit; versi skala kecil menyala terus, tinggal scale-up'],
            ['Active-Active', 'RTO/RPO dekat nol; multi-Region melayani traffic penuh']
          ],
          lp: '<b>Jangan lupa:</b> pastikan <b>Service Quotas</b> di Region DR sudah dinaikkan sebelum bencana terjadi agar proses scale-out tidak kena throttling!'
        }
      ],
      tasks: [
        {
          c: '2.1',
          t: 'Desain arsitektur skalabel dan loosely coupled',
          d: 'Membangun arsitektur multi-tier, microservices, serverless, container, caching, dan decoupling berbasis antrean/event.',
          p: [
            '<b>Protokol lama.</b> Untuk ActiveMQ yang perlu bertahan saat satu AZ gagal, pilih pasangan active/standby dan masukkan kedua endpoint ke konfigurasi failover klien.',
            '<b>Stateless Microservices &amp; Multi-Tier</b>: pisahkan lapisan presentasi, aplikasi, dan data agar bisa <b>horizontal scaling</b> (scale out/in lewat Auto Scaling Group, lebih tahan gagal daripada <i>vertical scaling</i>). Buat tier web/app <b>stateless</b> dengan memindahkan sesi pengguna ke <b>Amazon ElastiCache</b> atau <b>Amazon DynamoDB</b>, dan file media ke <b>Amazon S3</b> atau <b>EFS</b>.',
            '<b>Antrean dan event.</b> SQS menampung lonjakan agar worker bisa mengejar. Standard bisa mengirim ulang dan urutannya bisa berubah. FIFO menjaga urutan per grup pesan. Tetap buat worker idempoten, beri waktu proses yang cukup lewat visibility timeout, lalu kirim pesan gagal berulang ke DLQ. Gunakan SNS untuk fan-out ke beberapa antrean, EventBridge untuk aturan isi event dan mitra SaaS, serta Amazon MQ untuk aplikasi ActiveMQ atau RabbitMQ.',
            '<b>API dan workflow.</b> API Gateway REST mendukung usage plan dan cache. AppSync menyediakan GraphQL dan subscription. Pilih Step Functions Standard untuk persetujuan manusia, Express untuk alur singkat bervolume tinggi. Express asinkron bisa mengulang eksekusi, jadi buat langkahnya idempoten. Di Lambda, reserved concurrency membatasi eksekusi paralel dan provisioned concurrency menyiapkan lingkungan sebelum trafik datang.',
            '<b>Containers (ECS / EKS / Fargate)</b>: kemas aplikasi ke container (simpan di <b>Amazon ECR</b>) dan jalankan di <b>Amazon ECS</b> (native AWS, paling sederhana) atau <b>Amazon EKS</b> (Kubernetes standar). Pilih <b>AWS Fargate launch type</b> untuk beban operasional minimal tanpa urus server EC2, atau <b>EC2 launch type</b> bila butuh kontrol OS, GPU/instance khusus, atau optimasi biaya penuh.',
            '<b>Caching, Edge, Read Replicas &amp; Managed Services</b>: percepat konten &amp; API lewat <b>Amazon CloudFront</b> (CDN edge) atau <b>AWS Global Accelerator</b>, serta cache DB dengan <b>ElastiCache</b> / <b>DynamoDB DAX</b>. Gunakan <b>RDS/Aurora Read Replicas</b> untuk memecah beban baca berat. Pakai layanan terkelola khusus sesuai kebutuhan (<i>purpose-built</i>) seperti <b>AWS Transfer Family</b> (SFTP/FTPS/FTP langsung ke S3/EFS), <b>AWS Secrets Manager</b>, serta pilih tipe storage tepat (Object = S3, File = EFS/FSx, Block = EBS).'
          ],
          k: [
            ['per-account ordering', '→ SQS FIFO dengan grup per akun'],
            ['decouple microservices / absorb traffic spikes', '→ Amazon SQS (Standard vs FIFO + DLQ)'],
            ['strict order per message group', '→ SQS FIFO (cek batas throughput / high throughput mode)'],
            ['send one event to multiple independent queues', '→ SNS fan-out to SQS'],
            ['route events from AWS/SaaS by JSON rules', '→ Amazon EventBridge'],
            ['legacy app using JMS / AMQP / MQTT broker', '→ Amazon MQ'],
            ['stateful long workflow vs high-volume <5 min workflow', '→ Step Functions Standard vs Express'],
            ['pre-initialize Lambda environments', '→ Lambda Provisioned Concurrency'],
            ['run containers with least operational overhead', '→ ECS/EKS on AWS Fargate'],
            ['make web tier stateless across Auto Scaling', '→ simpan session di ElastiCache / DynamoDB'],
            ['managed SFTP directly to S3 or EFS', '→ AWS Transfer Family']
          ],
          s: ['Amazon SQS', 'Amazon SNS', 'Amazon EventBridge', 'Amazon MQ', 'AWS Step Functions', 'Amazon API Gateway', 'AWS Lambda', 'Amazon ECS', 'Amazon EKS', 'AWS Fargate', 'Amazon CloudFront', 'Amazon ElastiCache', 'AWS Transfer Family', 'AWS AppSync'],
          traps: [
            { id: 'S211', en: 'Visibility timeout hides a received message temporarily. A DLQ isolates repeated failures.', id_text: 'Visibility timeout memberi waktu untuk memproses. DLQ memisahkan pesan yang gagal berkali-kali.', url: 'https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-visibility-timeout.html' },
            { id: 'S212', en: 'REST API usage plans are best effort. API keys alone are not authentication.', id_text: 'Usage plan REST API tidak menjamin batas biaya. Pakai autentikasi terpisah dari API key.', url: 'https://docs.aws.amazon.com/apigateway/latest/developerguide/api-gateway-api-usage-plans.html' }
          ]
        },
        {
          c: '2.2',
          t: 'Desain arsitektur High Availability & Fault Tolerant',
          d: 'Menghilangkan single point of failure lintas AZ/Region, memilih strategi Disaster Recovery (RTO/RPO), dan meningkatkan reliabilitas aplikasi legacy.',
          p: [
            '<b>Pilih API sesuai hasil.</b> Transcribe mengubah audio ke teks, Polly membacakan teks dan Comprehend menilai sentimen. Untuk gambar, Rekognition mengenali objek. Textract mempertahankan struktur formulir dan tabel dari hasil pindai.',
            '<b>Eliminasi Single Point of Failure (Multi-AZ)</b>: sebarkan EC2 di beberapa Availability Zone dengan <b>Auto Scaling Group</b> di belakang <b>Elastic Load Balancer (ALB/NLB)</b> dan aktifkan <b>ELB Health Checks</b>. Pasang <b>NAT Gateway di setiap AZ</b> (bukan satu NAT bersama) agar kegagalan 1 AZ tidak memutus akses keluar AZ lain. Untuk database relasional, aktifkan <b>RDS Multi-AZ</b> (replikasi sinkron ke standby untuk failover otomatis) atau <b>Amazon Aurora</b> (6 salinan data otomatis di 3 AZ). Tambahkan <b>Amazon RDS Proxy</b> untuk connection pooling dan mempercepat waktu failover.',
            '<b>Failover lintas Region.</b> Gunakan Route 53 failover untuk situs cadangan atau latency routing untuk memilih Region sehat berdasarkan perkiraan latensi. Cache DNS bisa menunda perubahan. Global Accelerator mengalihkan koneksi baru tanpa menunggu TTL DNS. Untuk data, bedakan S3 CRR, Aurora Global Database dengan satu Region penulis, dan DynamoDB global tables yang bisa menerima tulis di beberapa Region.',
            '<b>Immutable Infrastructure, Quotas &amp; Visibility</b>: terapkan <b>immutable infrastructure</b> (Golden AMI via EC2 Image Builder + Launch Template + CloudFormation) sehingga saat ada masalah cukup ganti instance baru alih-alih patching manual. Cek dan naikkan <b>Service Quotas</b> di Region standby agar failover tidak gagal karena batas kuota/throttling. Pantau alur request lintas microservice dengan <b>AWS X-Ray</b> (distributed tracing) dan <b>CloudWatch</b>.',
            '<b>Pemulihan.</b> RTO membatasi lama gangguan dan RPO membatasi kehilangan data dalam satuan waktu. Uji keduanya. Untuk server lokal yang belum bisa diubah, AWS Elastic Disaster Recovery mereplikasi blok secara berkelanjutan dan menyalakan server pemulihan saat latihan atau bencana. Untuk satu instance EC2 yang bisa diganti, pasang Auto Scaling lintas AZ dengan kapasitas target satu dan simpan file bersama di EFS Regional.',
            '<b>Tabel Keputusan Disaster Recovery (DR):</b><div class="scroll"><table class="stack"><thead><tr><th>Strategi DR</th><th>Contoh target RTO / RPO</th><th>Biaya &amp; Cara Kerja</th><th>Kapan Dipilih</th></tr></thead><tbody><tr><td data-l="Strategi DR">Backup &amp; Restore</td><td data-l="Contoh target RTO / RPO">RTO: jam · RPO: jam</td><td data-l="Biaya &amp; Cara Kerja">Termurah; simpan backup/snapshot di S3 / AWS Backup lintas Region, lalu bangun ulang infra saat bencana</td><td data-l="Kapan Dipilih">Workload prioritas rendah / non-kritis yang toleran downtime beberapa jam</td></tr><tr><td data-l="Strategi DR">Pilot Light</td><td data-l="Contoh target RTO / RPO">RTO: puluhan menit · RPO: menit</td><td data-l="Biaya &amp; Cara Kerja">Hemat; data/DB aktif direplikasi (mis. RDS replica / Aurora Global), server compute mati dan baru dinyalakan saat DR</td><td data-l="Kapan Dipilih">Keseimbangan biaya hemat dan kehilangan data minimal</td></tr><tr><td data-l="Strategi DR">Warm Standby</td><td data-l="Contoh target RTO / RPO">RTO: menit · RPO: detik–mnt</td><td data-l="Biaya &amp; Cara Kerja">Menengah; versi skala kecil dari stack penuh selalu menyala di Region DR, tinggal scale-out cepat</td><td data-l="Kapan Dipilih">Aplikasi bisnis penting yang butuh pemulihan cepat dalam hitungan menit</td></tr><tr><td data-l="Strategi DR">Multi-Site Active-Active</td><td data-l="Contoh target RTO / RPO">RTO: ~0 · RPO: ~0</td><td data-l="Biaya &amp; Cara Kerja">Termahal; semua Region aktif melayani traffic produksi penuh (Route 53 + DynamoDB Global Tables)</td><td data-l="Kapan Dipilih">Sistem mission-critical yang tidak boleh downtime sama sekali</td></tr></tbody></table></div>'
          ],
          k: [
            ['continuous block replication', '→ AWS Elastic Disaster Recovery'],
            ['speech to text', '→ Amazon Transcribe'],
            ['scanned forms', '→ Amazon Textract'],
            ['no single point of failure across AZs', '→ Multi-AZ ASG + ELB + NAT GW zonal per AZ + RDS Multi-AZ'],
            ['connection pooling & faster RDS failover', '→ Amazon RDS Proxy'],
            ['multi-Region writes vs single writer with global reads', '→ DynamoDB Global Tables / Aurora Global Database'],
            ['standby Region failover hits capacity limit', '→ naikkan AWS Service Quotas di standby Region'],
            ['trace latency across distributed microservices', '→ AWS X-Ray'],
            ['lowest-cost DR tolerating hours of downtime', '→ Backup & Restore'],
            ['DB replicated continuously, compute off until failover', '→ Pilot Light'],
            ['scaled-down full copy always running in DR Region', '→ Warm Standby'],
            ['near-zero RTO and RPO across Regions', '→ Multi-Site Active-Active'],
            ['highly available legacy app without code changes', '→ ASG (min/max=1) multi-AZ / EC2 Auto Recovery + EFS/FSx']
          ],
          s: ['Amazon Route 53', 'Elastic Load Balancing (ELB)', 'Amazon EC2 Auto Scaling', 'Amazon RDS', 'Amazon RDS Proxy', 'Amazon Aurora', 'Amazon DynamoDB', 'AWS Backup', 'AWS X-Ray', 'AWS CloudFormation', 'Amazon Comprehend', 'Amazon Polly', 'AWS Elastic Disaster Recovery', 'Amazon Transcribe', 'Amazon Rekognition', 'Amazon Textract'],
          traps: [
            { id: 'S221', en: 'Pilot light requires starting application capacity. Warm standby already runs a smaller stack.', id_text: 'Cek apakah aplikasi sudah menyala. Pilot light perlu menyalakan compute, warm standby tinggal menambah kapasitas.', url: 'https://docs.aws.amazon.com/whitepapers/latest/disaster-recovery-workloads-on-aws/disaster-recovery-options-in-the-cloud.html' },
            { id: 'S222', en: 'Verify regional quotas against failover capacity before a drill.', id_text: 'Kuota di Region utama tidak menjamin kuota pemulihan. Uji sesuai beban puncak saat failover.', url: 'https://docs.aws.amazon.com/wellarchitected/latest/reliability-pillar/rel_manage_service_limits_aware_quotas_and_constraints.html' }
          ]
        }
      ]
    },
    {
      id: 'saa-d3',
      n: 3,
      name: 'Design High-Performing Architectures',
      idn: 'Arsitektur Berperforma Tinggi',
      weight: '24%',
      one: 'Pilih tipe storage, compute elastis, database & cache, jaringan/LB cepat, serta pipeline streaming & analitik data yang tepat.',
      to: 'Setelah performanya kencang, pangkas pemborosan storage, compute, DB, dan transfer data di Domain 4.',
      intro: 'Performa tinggi bukan berarti selalu memilih mesin termahal — tapi memilih layanan yang dirancang khusus (purpose-built) untuk pola akses workload-mu: block vs file vs object, serverless vs container vs batch, relational vs NoSQL vs cache, ALB vs NLB, hingga streaming vs ETL.',
      from: '<b>Domain 2:</b> arsitektur yang sudah terpisah (decoupled) dan multi-AZ memungkinkan setiap lapisan di-tuning dan di-scale sesuai kebutuhan performanya.',
      next: '<b>Domain 4:</b> pilihan storage, compute, database, dan jaringan di sini menjadi dasar untuk menerapkan lifecycle, Savings Plans, rightsizing, dan penghematan data transfer.',
      flows: [
        {
          t: 'Memilih lapisan performa dari Edge sampai Storage',
          s: [
            ['Edge & LB', 'CloudFront / Global Accelerator → ALB (L7) / NLB (L4)'],
            ['Compute', 'Lambda (RAM=CPU) · Fargate/ECS/EKS · EC2 (C/M/R/I/G) · Batch'],
            ['Cache', 'ElastiCache (Valkey/Redis/Memcached) · DynamoDB DAX'],
            ['Database', 'RDS/Aurora (Read Replicas) · DynamoDB · Redshift'],
            ['Storage', 'EBS (gp3/io2) · EFS (NFS) · FSx (SMB/Lustre/ONTAP/ZFS) · S3']
          ],
          lp: '<b>Prinsip performa:</b> serap beban baca di lapisan paling depan (<b>CloudFront → Cache → Read Replica</b>) sebelum membesarkan database utama.'
        },
        {
          t: 'Pipeline ingest, transformasi, dan analitik data',
          s: [
            ['Ingest', 'Kinesis Data Streams / Data Firehose / MSK / DataSync'],
            ['Data Lake', 'Amazon S3 + AWS Lake Formation (izin granular)'],
            ['Transformasi', 'AWS Glue (ETL → Parquet) · Amazon EMR (Spark/Hadoop)'],
            ['Query & BI', 'Amazon Athena (SQL serverless) · Redshift · Amazon Quick']
          ],
          lp: '<b>Tips cepat Athena:</b> konversi file mentah <code>.csv</code>/<code>.json</code> ke format kolumnar <b>Apache Parquet</b> + partisi + kompresi untuk memangkas waktu scan dan biaya.'
        }
      ],
      tasks: [
        {
          c: '3.1',
          t: 'Menentukan solusi storage berperforma tinggi & skalabel',
          d: 'Memilih antara object (S3), block (EBS/Instance Store), file (EFS/FSx), dan storage hybrid sesuai IOPS, throughput, dan skalabilitas.',
          p: [
            '<b>Amazon EBS (Block Storage)</b>: terikat pada <b>satu Availability Zone (single-AZ)</b> — untuk pindah AZ buat snapshot lalu restore di AZ lain. Pilih tipe volume tepat: <b>gp3</b> (SSD serbaguna, baseline 3.000 IOPS / 125 MiB/s independen dari ukuran), <b>io2 / io2 Block Express</b> (Provisioned IOPS tinggi untuk DB latensi rendah, mendukung Multi-Attach dalam 1 AZ), <b>st1</b> (HDD throughput-optimized untuk big data/log sekuensial, tidak bisa boot), dan <b>sc1</b> (cold HDD termurah, tidak bisa boot). Untuk scratch disk sementara super cepat (data hilang saat instance stop/terminate), gunakan <b>EC2 Instance Store</b>.',
            '<b>Amazon EFS vs Amazon FSx (File Storage)</b>: <b>Amazon EFS</b> adalah file system <b>Linux NFS multi-AZ</b> yang elastis otomatis (mendukung ribuan EC2/Lambda/ECS sekaligus, mode <i>Elastic</i> atau <i>Provisioned Throughput</i>). <b>Amazon FSx</b> punya 4 jenis khusus: <b>FSx for Windows File Server</b> (protokol SMB + Active Directory), <b>FSx for Lustre</b> (komputasi HPC/ML throughput ratusan GB/s, terintegrasi langsung ke S3), <b>FSx for NetApp ONTAP</b> (multiprotokol NFS/SMB/iSCSI + snapshot/kompresi), dan <b>FSx for OpenZFS</b> (Linux ZFS latensi sub-milidetik).',
            '<b>File lokal atau transfer?</b> S3 File Gateway menyajikan objek lewat SMB atau NFS dengan cache lokal. Volume Gateway untuk blok iSCSI, Tape Gateway untuk pustaka pita virtual. Pilih DataSync untuk penyalinan berkala dan Transfer Family untuk klien SFTP. Untuk objek besar, multipart upload memungkinkan pengulangan bagian yang gagal.',
            '<b>Tabel Keputusan Storage AWS:</b><div class="scroll"><table class="stack"><thead><tr><th>Layanan</th><th>Tipe &amp; Cakupan</th><th>Kapan Dipilih</th></tr></thead><tbody><tr><td data-l="Layanan">Amazon S3</td><td data-l="Tipe &amp; Cakupan">Object · Regional (11 9s durability)</td><td data-l="Kapan Dipilih">Aset statis, data lake, backup, media, kapasitas tak terbatas via HTTP/API</td></tr><tr><td data-l="Layanan">Amazon EBS</td><td data-l="Tipe &amp; Cakupan">Block · Single-AZ (gp3, io2, st1, sc1)</td><td data-l="Kapan Dipilih">Disk OS/database pada EC2; io2 untuk IOPS tinggi, st1 untuk log/big data sekuensial</td></tr><tr><td data-l="Layanan">Amazon EFS</td><td data-l="Tipe &amp; Cakupan">File (NFS) · Multi-AZ elastis</td><td data-l="Kapan Dipilih">Shared Linux file system serentak untuk banyak EC2, ECS/Fargate, atau Lambda</td></tr><tr><td data-l="Layanan">Amazon FSx</td><td data-l="Tipe &amp; Cakupan">File · 4 varian khusus</td><td data-l="Kapan Dipilih">Windows SMB (Windows), HPC/ML + S3 (Lustre), multiprotokol (ONTAP), ZFS cepat (OpenZFS)</td></tr><tr><td data-l="Layanan">Storage Gateway</td><td data-l="Tipe &amp; Cakupan">Hybrid · Cache lokal on-prem</td><td data-l="Kapan Dipilih">Aplikasi on-prem butuh akses latensi rendah ke data di S3/iSCSI/Tape</td></tr></tbody></table></div>'
          ],
          k: [
            ['high IOPS database block storage (single-AZ)', '→ EBS io2 / io2 Block Express'],
            ['shared Linux NFS storage across multiple AZs', '→ Amazon EFS'],
            ['shared Windows SMB file share with AD', '→ Amazon FSx for Windows File Server'],
            ['HPC / ML high-throughput POSIX file system linked to S3', '→ Amazon FSx for Lustre'],
            ['multiprotocol NFS + SMB + iSCSI migration', '→ Amazon FSx for NetApp ONTAP'],
            ['on-prem low-latency cache backed by S3', '→ AWS Storage Gateway (S3 File Gateway)'],
            ['fast long-distance uploads to S3', '→ S3 Transfer Acceleration + Multipart Upload']
          ],
          s: ['Amazon S3', 'Amazon EBS', 'EC2 Instance Store', 'Amazon EFS', 'Amazon FSx', 'AWS Storage Gateway', 'AWS DataSync', 'AWS Transfer Family'],
          traps: [
            { id: 'S311', en: 'Throughput Optimized HDD is for sequential data volumes, not boot disks.', id_text: 'st1 cocok untuk log sekuensial. Siapkan SSD terpisah untuk boot.', url: 'https://docs.aws.amazon.com/ebs/latest/userguide/hdd-vols.html' },
            { id: 'S312', en: 'A fast volume can still be limited by the attached instance.', id_text: 'Untuk target IOPS tinggi, cek batas volume sekaligus kemampuan instance EC2.', url: 'https://docs.aws.amazon.com/ebs/latest/userguide/general-purpose.html' }
          ]
        },
        {
          c: '3.2',
          t: 'Desain solusi compute berperforma tinggi & elastis',
          d: 'Memilih layanan compute, famili EC2, konfigurasi Lambda/container, strategi scaling, dan komputasi edge/terdistribusi.',
          p: [
            '<b>Pilih compute.</b> EC2 memberi kontrol OS dan pilihan CPU, memori atau GPU. Fargate menjalankan container tanpa mengelola host. Pakai Lambda untuk pemrosesan event, AWS Batch untuk antrean job dengan dependensi, dan EMR untuk cluster Spark atau Hive. Pada Batch, job berikutnya baru berjalan setelah semua job prasyarat sukses.',
            '<b>Target tracking.</b> Untuk worker SQS, bagi jumlah pesan yang menunggu dengan jumlah instance aktif. Saat jumlah worker naik, beban per worker turun. Pilih target dari waktu proses rata-rata dan batas waktu tunggu.',
            '<b>Distributed &amp; Edge Computing</b>: untuk HPC latensi jaringan mikrodetik di dalam 1 AZ, gunakan <b>Cluster Placement Group</b> + <b>Enhanced Networking (ENA)</b> / <b>Elastic Fabric Adapter (EFA)</b>. Untuk memproses logika dekat pengguna global: <b>CloudFront Functions</b> (sub-ms, ringan untuk manipulasi header/URL) vs <b>Lambda@Edge</b> (logika lebih berat di Regional Edge Cache). Untuk latensi ultra-rendah dekat kota tertentu / jaringan 5G / data center lokal: <b>AWS Local Zones</b>, <b>AWS Wavelength</b>, dan <b>AWS Outposts</b>.'
          ],
          k: [
            ['speed up CPU-bound AWS Lambda function', '→ naikkan Lambda memory (CPU ikut naik, maks 10.240 MB)'],
            ['queued jobs with dependencies', '→ AWS Batch'],
            ['scale EC2 workers based on queue depth', '→ Auto Scaling dengan metrik SQS backlog per instance'],
            ['HPC ultra-low network latency between EC2s', '→ Cluster Placement Group + ENA / EFA'],
            ['sub-millisecond URL rewrite at CloudFront edge', '→ CloudFront Functions (vs Lambda@Edge untuk logika kompleks)'],
            ['compute inside carrier network', '→ AWS Wavelength'],
            ['extend AWS compute to on-prem data center', '→ AWS Outposts']
          ],
          s: ['Amazon EC2', 'Amazon EC2 Auto Scaling', 'AWS Auto Scaling', 'AWS Lambda', 'Amazon ECS', 'Amazon EKS', 'AWS Fargate', 'AWS Batch', 'Amazon EMR', 'AWS Outposts', 'AWS Wavelength', 'Amazon CloudFront'],
          traps: [
            { id: 'S321', en: 'The standard Lambda timeout is 30 minutes. Certain Managed Instances invocations support longer execution.', id_text: 'Timeout standar Lambda 30 menit. Pemanggilan tertentu di Managed Instances bisa lebih lama. Cek mode eksekusi dulu.', url: 'https://docs.aws.amazon.com/lambda/latest/dg/gettingstarted-limits.html' },
            { id: 'S322', en: 'Queue depth alone ignores the number of available workers.', id_text: 'Untuk target tracking, bagi backlog dengan jumlah worker aktif agar metrik turun saat kapasitas naik.', url: 'https://docs.aws.amazon.com/autoscaling/ec2/userguide/as-using-sqs-queue.html' }
          ]
        },
        {
          c: '3.3',
          t: 'Menentukan solusi database berperforma tinggi',
          d: 'Memilih engine & tipe database yang tepat (SQL, NoSQL, in-memory, analytics), replikasi baca, caching, connection pooling, dan migrasi.',
          p: [
            '<b>Cek pola query.</b> Jika aplikasi MongoDB pindah ke DocumentDB, uji kompatibilitas driver dan operator. Jika pertanyaan meminta jalur hubungan beberapa langkah lewat Gremlin atau openCypher, pilih Neptune.',
            '<b>Database relasional.</b> RDS Multi-AZ dengan satu standby menyediakan failover otomatis. Untuk laporan, arahkan query ke read replica jika jeda replikasi bisa diterima. Aurora membagi volume cluster di tiga AZ dan mendukung hingga 15 Aurora Replica. Gunakan RDS Proxy untuk memakai ulang koneksi saat banyak fungsi Lambda aktif bersamaan.',
            '<b>NoSQL &amp; Purpose-Built Databases</b>: <b>Amazon DynamoDB</b> (key-value/document latensi milidetik tunggal di skala apa pun; mode <b>On-Demand</b> untuk lonjakan tak terduga vs <b>Provisioned + Auto Scaling</b> untuk beban stabil; mendukung <b>Global Tables</b> multi-Region active-active dan <b>PITR</b>). Layanan khusus lainnya: <b>Amazon DocumentDB</b> (MongoDB-compatible JSON), <b>Amazon Neptune</b> (graph/relasi kompleks), <b>Amazon Keyspaces</b> (Apache Cassandra), dan <b>Amazon Redshift</b> (data warehouse kolumnar OLAP).',
            '<b>Caching (ElastiCache vs DAX)</b>: gunakan <b>Amazon ElastiCache</b> untuk offload baca DB &amp; session store — pilih <b>Valkey / Redis OSS</b> bila butuh struktur data kompleks (sorted sets/leaderboard), persistensi, replikasi Multi-AZ, atau pub/sub; pilih <b>Memcached</b> bila hanya butuh cache key-value sederhana multithreaded tanpa persistensi. Untuk cache baca khusus DynamoDB dengan latensi <b>mikrodetik</b> tanpa ubah logika cache aplikasi, pakai <b>DynamoDB Accelerator (DAX)</b>.',
            '<b>Migrasi Database</b>: migrasi <b>homogeneous</b> (mis. MySQL → RDS MySQL) bisa langsung memakai <b>AWS DMS</b> atau alat native engine; migrasi <b>heterogeneous</b> (mis. Oracle → Aurora PostgreSQL) memakai <b>DMS Schema Conversion</b> untuk menilai dan mengonversi skema + <b>AWS DMS</b> untuk replikasi data berlanjut (CDC) dengan downtime minimal.',
            '<b>Tabel Keputusan Database AWS:</b><div class="scroll"><table class="stack"><thead><tr><th>Layanan</th><th>Model &amp; Kekuatan</th><th>Kapan Dipilih</th></tr></thead><tbody><tr><td data-l="Layanan">Amazon RDS</td><td data-l="Model &amp; Kekuatan">Relasional (MySQL, PG, Oracle, SQL Server, MariaDB)</td><td data-l="Kapan Dipilih">Workload SQL standar/komersial dengan Multi-AZ HA &amp; Read Replicas</td></tr><tr><td data-l="Layanan">Amazon Aurora</td><td data-l="Model &amp; Kekuatan">Relasional MySQL/PG cloud-native (6 salinan 3 AZ, ≤15 replica)</td><td data-l="Kapan Dipilih">Performa SQL tinggi, failover cepat, Global Database, atau Serverless v2</td></tr><tr><td data-l="Layanan">Amazon DynamoDB</td><td data-l="Model &amp; Kekuatan">NoSQL key-value serverless · Global Tables · DAX</td><td data-l="Kapan Dipilih">Skala masif, latensi ms tunggal, skema fleksibel, traffic sangat fluktuatif</td></tr><tr><td data-l="Layanan">Amazon ElastiCache</td><td data-l="Model &amp; Kekuatan">In-memory (Valkey/Redis OSS vs Memcached)</td><td data-l="Kapan Dipilih">Offload query DB berulang, session store, leaderboard (Redis/Valkey)</td></tr><tr><td data-l="Layanan">Redshift / DocDB / Neptune</td><td data-l="Model &amp; Kekuatan">OLAP Kolumnar / Dokumen JSON / Graph</td><td data-l="Kapan Dipilih">Data warehouse BI (Redshift), MongoDB workload (DocDB), jejaring sosial/fraud graph (Neptune)</td></tr></tbody></table></div>'
          ],
          k: [
            ['offload heavy read traffic from RDS primary', '→ RDS Read Replicas (async) / ElastiCache'],
            ['up to 15 low-latency read replicas & 6 copies across 3 AZs', '→ Amazon Aurora'],
            ['too many database connections from AWS Lambda', '→ Amazon RDS Proxy'],
            ['microsecond read latency for DynamoDB', '→ DynamoDB Accelerator (DAX)'],
            ['leaderboard / sorted sets / Multi-AZ cache', '→ ElastiCache (Valkey / Redis OSS)'],
            ['simple multithreaded in-memory cache', '→ ElastiCache (Memcached)'],
            ['migrate Oracle / SQL Server to Aurora PostgreSQL', '→ DMS Schema Conversion + CDC'],
            ['graph relationships / fraud rings / social network', '→ Amazon Neptune']
          ],
          s: ['Amazon RDS', 'Amazon RDS Proxy', 'Amazon Aurora', 'Amazon Aurora Serverless', 'Amazon DynamoDB', 'Amazon ElastiCache', 'Amazon DocumentDB', 'Amazon Neptune', 'Amazon Keyspaces', 'Amazon Redshift', 'AWS DMS'],
          traps: [
            { id: 'S331', en: 'A single Multi-AZ standby cannot serve reads. A Multi-AZ DB cluster has readable standbys.', id_text: 'Cek jenis deployment. Satu standby untuk failover saja, sedangkan dua standby pada Multi-AZ DB cluster bisa melayani baca.', url: 'https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/Concepts.MultiAZ.html' },
            { id: 'S332', en: 'Strongly consistent reads pass through DAX to DynamoDB.', id_text: 'Untuk baca konsisten kuat, DAX meneruskan permintaan ke DynamoDB. Jangan mengandalkan cache hit.', url: 'https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/DAX.consistency.html' }
          ]
        },
        {
          c: '3.4',
          t: 'Menentukan arsitektur jaringan berperforma tinggi & skalabel',
          d: 'Merancang topologi VPC global/hybrid/multi-tier, konektivitas privat berkecepatan tinggi, akselerasi edge, dan pemilihan load balancer.',
          p: [
            '<b>Topologi Jaringan &amp; Konektivitas</b>: rencanakan CIDR VPC agar tidak bertabrakan (non-overlapping) untuk kebutuhan peering/hybrid di masa depan. <b>VPC Peering</b> cocok untuk koneksi 1-ke-1 berlatensi rendah, tetapi <b>bersifat non-transitif</b> (VPC A↔B dan B↔C tidak membuat A↔C tersambung). Saat menghubungkan puluhan VPC, VPN, dan Direct Connect dalam pola hub-and-spoke, gunakan <b>AWS Transit Gateway</b>. Untuk akses layanan privat lintas VPC tanpa khawatir CIDR overlap, gunakan <b>AWS PrivateLink</b>.',
            '<b>Koneksi Hybrid</b>: <b>AWS Site-to-Site VPN</b> cepat dibuat lewat internet (IPsec, dapat memakai ECMP di Transit Gateway untuk agregasi bandwidth), sedangkan <b>AWS Direct Connect</b> menyediakan jalur fiber optik privat dengan bandwidth konsisten &amp; latensi rendah (gunakan <b>Direct Connect Gateway</b> untuk menjangkau banyak VPC di berbagai Region).',
            '<b>Edge Networking: CloudFront vs Global Accelerator</b>: pakai <b>Amazon CloudFront</b> untuk meng-cache konten HTTP/HTTPS (statis &amp; dinamis) di Edge Locations. Pakai <b>AWS Global Accelerator</b> untuk <b>2 IP Anycast IPv4 statis global</b> yang merutekan trafik <b>TCP/UDP</b> (non-HTTP seperti gaming, VoIP, IoT, atau app yang butuh IP allowlist) melalui jaringan backbone AWS dengan failover lintas Region untuk koneksi baru.',
            '<b>Tabel Keputusan Elastic Load Balancing (ELB):</b><div class="scroll"><table class="stack"><thead><tr><th>Load Balancer</th><th>Layer &amp; Protokol</th><th>Fitur Kunci</th><th>Kapan Dipilih</th></tr></thead><tbody><tr><td data-l="Load Balancer">ALB (Application)</td><td data-l="Layer &amp; Protokol">Layer 7 · HTTP/HTTPS, gRPC, WebSocket</td><td data-l="Fitur Kunci">Path-based &amp; host-based routing, integrasi WAF/Cognito, target Lambda/ECS/EC2</td><td data-l="Kapan Dipilih">Web app, REST API, microservices berbasis HTTP/HTTPS</td></tr><tr><td data-l="Load Balancer">NLB (Network)</td><td data-l="Layer &amp; Protokol">Layer 4 · TCP, UDP, TLS</td><td data-l="Fitur Kunci">Jutaan req/detik, latensi ultra-rendah, <b>Static IP / Elastic IP</b> per AZ, preserve client IP</td><td data-l="Kapan Dipilih">Trafik TCP/UDP non-HTTP, performa ekstrem, atau klien butuh IP statis / PrivateLink</td></tr><tr><td data-l="Load Balancer">GWLB (Gateway)</td><td data-l="Layer &amp; Protokol">Layer 3/4 · IP (GENEVE)</td><td data-l="Fitur Kunci">Merutekan trafik transparan ke armada virtual network appliance pihak ketiga</td><td data-l="Kapan Dipilih">Inspeksi firewall, IDS/IPS, dan deep packet inspection terpusat di VPC</td></tr></tbody></table></div>'
          ],
          k: [
            ['connect many VPCs + on-prem centrally (transitive hub)', '→ AWS Transit Gateway'],
            ['VPC peering between A-B and B-C', '→ non-transitive (A tidak otomatis konek ke C)'],
            ['consistent high-bandwidth private hybrid link', '→ AWS Direct Connect (+ DX Gateway untuk multi-Region)'],
            ['path-based or host-based HTTP routing', '→ Application Load Balancer (ALB, L7)'],
            ['static IP / UDP / millions of requests per second', '→ Network Load Balancer (NLB, L4)'],
            ['inline third-party firewall / IDS appliances', '→ Gateway Load Balancer (GWLB)'],
            ['static anycast IPs + global TCP/UDP acceleration', '→ AWS Global Accelerator'],
            ['global caching of static/dynamic HTTP content', '→ Amazon CloudFront']
          ],
          s: ['Amazon VPC', 'Elastic Load Balancing (ELB)', 'Amazon CloudFront', 'AWS Global Accelerator', 'AWS Transit Gateway', 'VPC Peering', 'AWS PrivateLink', 'AWS Direct Connect', 'AWS Site-to-Site VPN', 'Amazon Route 53'],
          traps: [
            { id: 'S341', en: 'CloudFront caches web objects. Global Accelerator routes connections for TCP and UDP applications.', id_text: 'Bedakan cache objek web CloudFront dari perutean koneksi TCP dan UDP lewat Global Accelerator.', url: 'https://aws.amazon.com/global-accelerator/faqs/' },
            { id: 'S342', en: 'Gateway Load Balancer targets virtual appliances for transparent inspection.', id_text: 'Untuk inspeksi transparan lewat armada firewall virtual, arahkan trafik ke GWLB.', url: 'https://docs.aws.amazon.com/elasticloadbalancing/latest/gateway/introduction.html' }
          ]
        },
        {
          c: '3.5',
          t: 'Menentukan solusi ingest & transformasi data berperforma tinggi',
          d: 'Membangun data lake aman, pipeline streaming real-time, transfer data massal, transformasi ETL ke Parquet, dan visualisasi BI.',
          p: [
            '<b>Streaming Data: Kinesis Data Streams vs Amazon Data Firehose vs MSK</b>: gunakan <b>Amazon Kinesis Data Streams</b> bila butuh pemrosesan <b>real-time sub-detik</b>, beberapa konsumer kustom paralel, retensi/replay data (1–365 hari), dan kontrol urutan per partition key. Gunakan <b>Amazon Data Firehose</b> (nama baru Kinesis Data Firehose) bila butuh pengiriman <b>near real-time sepenuhnya serverless</b> langsung ke S3, Redshift, atau OpenSearch tanpa mengelola shard, termasuk konversi format otomatis ke <b>Apache Parquet/ORC</b>. Gunakan <b>Amazon MSK</b> bila tim sudah memakai Apache Kafka.',
            '<b>Ingest.</b> Pindahkan perubahan file NFS atau SMB terjadwal dengan DataSync. Kalau sumbernya record Salesforce yang perlu dipetakan ke S3, gunakan AppFlow. Jika tim memakai Kafka, pilih MSK Serverless untuk kapasitas otomatis dan MSK Connect untuk menjalankan konektor.',
            '<b>Transformasi ETL &amp; Format Data</b>: gunakan <b>AWS Glue</b> (ETL serverless berbasis Spark, Glue Crawlers + Data Catalog) untuk membersihkan dan mengubah file <code>.csv</code>/<code>.json</code> menjadi format kolumnar terkompresi <b><code>.parquet</code></b> (mempercepat query dan mengurangi data yang dipindai). Gunakan <b>Amazon EMR</b> bila butuh kontrol penuh cluster Spark, Hadoop, Hive, atau Presto untuk beban big data sangat besar.',
            '<b>Data Lake Aman, Analitik &amp; Visualisasi</b>: bangun data lake di atas <b>Amazon S3</b> dan atur izin akses granular hingga level tabel/kolom/baris lintas akun dengan <b>AWS Lake Formation</b>. Jalankan query SQL ad-hoc serverless langsung ke S3 memakai <b>Amazon Athena</b>, pencarian teks/log cepat dengan <b>Amazon OpenSearch Service</b>, dan buat dashboard BI interaktif di <b>Amazon Quick</b> (termasuk akselerator in-memory SPICE).'
          ],
          k: [
            ['scheduled SaaS record import', '→ Amazon AppFlow'],
            ['real-time custom stream consumers + replay capability', '→ Amazon Kinesis Data Streams'],
            ['serverless near real-time delivery to S3/Redshift + convert to Parquet', '→ Amazon Data Firehose'],
            ['managed Apache Kafka streaming', '→ Amazon MSK'],
            ['serverless ETL + convert CSV to Parquet + Data Catalog', '→ AWS Glue'],
            ['custom Spark/Hadoop cluster for massive big data', '→ Amazon EMR'],
            ['centralized fine-grained column/row permissions on S3 data lake', '→ AWS Lake Formation'],
            ['serverless ad-hoc SQL queries directly on S3', '→ Amazon Athena'],
            ['serverless BI dashboards & visualizations', '→ Amazon Quick']
          ],
          s: ['Amazon Kinesis', 'Amazon Data Firehose', 'Amazon MSK', 'AWS Glue', 'Amazon EMR', 'AWS Lake Formation', 'Amazon Athena', 'Amazon Quick', 'Amazon OpenSearch Service', 'Amazon Redshift', 'AWS DataSync', 'AWS Storage Gateway', 'Amazon AppFlow'],
          traps: [
            { id: 'S351', en: 'Firehose converts JSON to Parquet using a Glue schema before S3 delivery.', id_text: 'Untuk konversi bawaan Firehose ke Parquet, siapkan skema Glue yang sesuai dengan JSON.', url: 'https://docs.aws.amazon.com/firehose/latest/dev/record-format-conversion.html' },
            { id: 'S352', en: 'A column filter can hide email but cannot restrict which countries appear.', id_text: 'Gunakan filter baris Lake Formation untuk negara dan filter kolom untuk menyembunyikan email.', url: 'https://docs.aws.amazon.com/lake-formation/latest/dg/data-filtering.html' }
          ]
        }
      ]
    },
    {
      id: 'saa-d4',
      n: 4,
      name: 'Design Cost-Optimized Architectures',
      idn: 'Arsitektur Hemat Biaya',
      weight: '20%',
      one: 'Pilih tier storage & lifecycle tepat, model harga compute (Savings Plans/RI/Spot), database efisien, dan tekan biaya NAT/transfer data.',
      to: 'Audit biaya & penyederhanaan jalur privat dari sini kembali memperkuat keamanan arsitektur di Domain 1.',
      intro: 'Di soal SAA-C03, frasa "MOST cost-effective" muncul sangat sering. Kuncinya bukan sekadar memilih yang paling murah, melainkan memilih solusi termurah yang tetap memenuhi semua syarat performa, retensi, dan ketersediaan di skenario soal.',
      from: '<b>Domain 3:</b> setelah tahu layanan apa yang paling pas untuk performa, di sini kamu menyetel tier, kapasitas, lisensi, dan jalur jaringan agar tagihan tetap ramping.',
      next: '<b>↺ Kembali ke Domain 1:</b> hasil Cost Explorer, CUR, dan penghapusan resource menganggur atau jalur NAT berlebih ikut merapikan arsitektur dan memperkecil permukaan serangan.',
      flows: [
        {
          t: 'Pilar kendali biaya di AWS (ukur → pilih → optimasi)',
          s: [
            ['Visibilitas', 'Cost Allocation Tags · Consolidated Billing · CUR'],
            ['Pantau & Batasi', 'AWS Cost Explorer · AWS Budgets (alert otomatis)'],
            ['Rightsizing', 'Compute Optimizer · Trusted Advisor · Graviton'],
            ['Komitmen', 'Savings Plans · Reserved Instances · Spot · Lifecycle'],
            ['Hemat Transfer', 'Gateway Endpoint (gratis) · CloudFront · Same-AZ']
          ],
          lp: '<b>Aturan data transfer AWS:</b> <b>data masuk (inbound) GRATIS</b>; transfer <b>lintas AZ (cross-AZ)</b> dan <b>lintas Region (inter-Region)</b> berbayar.'
        },
        {
          t: 'Urutan hemat kelas penyimpanan Amazon S3 (akses sering → arsip)',
          s: [
            ['Standard / Int-Tier', 'Akses sering / pola tak terduga (Intelligent-Tiering)'],
            ['Standard-IA / 1Z-IA', 'Jarang diakses (≥30 hari); One Zone-IA untuk data bisa dibuat ulang'],
            ['Glacier Instant', 'Arsip jarang diakses tapi butuh ambil dalam milidetik'],
            ['Glacier Flexible', 'Arsip jangka panjang, retrieval menit–jam'],
            ['Glacier Deep Archive', 'Termurah di AWS; arsip 7–10 tahun, retrieval 12–48 jam']
          ],
          lp: 'Jangan lupa tambahkan aturan Lifecycle untuk <b>abort incomplete multipart uploads</b> agar pecahan file gagal tidak menumpuk diam-diam.'
        }
      ],
      tasks: [
        {
          c: '4.1',
          t: 'Desain solusi storage yang hemat biaya',
          d: 'Memilih kelas storage & lifecycle S3/EFS, tipe EBS efisien, Requester Pays, batch upload, dan pelacakan biaya.',
          p: [
            '<b>Biaya per tim.</b> Pasang tag proyek pada resource lalu aktifkan key di Billing. Untuk SQL atas rincian tagihan, kirim CUR ke S3 dan baca Parquet lewat Athena. Untuk email saat prediksi melewati ambang, gunakan AWS Budgets.',
            '<b>Visibilitas &amp; Manajemen Biaya</b>: aktifkan <b>Cost Allocation Tags</b> dan <b>Consolidated Billing</b> (AWS Organizations, diskon volume gabungan), pantau tren dengan <b>AWS Cost Explorer</b>, pasang alarm anggaran di <b>AWS Budgets</b>, dan ekspor rincian tagihan paling detail lewat <b>AWS Cost and Usage Report (CUR)</b> ke S3 untuk dianalisis dengan Athena/Quick.',
            '<b>S3 Tiering, Lifecycle &amp; Akses Hemat</b>: gunakan <b>S3 Lifecycle policies</b> untuk otomatis memindahkan objek lama ke tier lebih murah dan menghapus objek kedaluwarsa atau multipart upload tak selesai. Pilih <b>S3 Intelligent-Tiering</b> bila pola akses tidak diketahui/berubah-ubah (tanpa biaya retrieval). Aktifkan <b>S3 Requester Pays</b> agar pihak pengunduh (bukan pemilik bucket) yang membayar biaya transfer &amp; request data. Gabungkan file kecil dalam <b>batch upload</b> (alih-alih jutaan PUT individual) untuk menekan biaya request API S3.',
            '<b>Disk dan file.</b> Pada gp3, atur IOPS terpisah dari kapasitas. Mengubah tipe volume saja tidak mengecilkan disk. Cek pemilik sebelum menghapus volume lama. Pakai EFS Lifecycle untuk file dingin dan RDS Storage Auto Scaling untuk pertumbuhan disk yang sulit diperkirakan.',
            '<b>Tabel Keputusan Kelas Penyimpanan Amazon S3:</b><div class="scroll"><table class="stack"><thead><tr><th>Kelas S3</th><th>Ketersediaan &amp; Retensi Min</th><th>Kapan Dipilih</th></tr></thead><tbody><tr><td data-l="Kelas S3">S3 Standard</td><td data-l="Ketersediaan &amp; Retensi Min">≥3 AZ · tanpa minimum</td><td data-l="Kapan Dipilih">Data aktif yang sering diakses dengan latensi milidetik</td></tr><tr><td data-l="Kelas S3">S3 Intelligent-Tiering</td><td data-l="Ketersediaan &amp; Retensi Min">≥3 AZ · fee monitoring kecil</td><td data-l="Kapan Dipilih">Pola akses tidak diketahui atau sering berubah tanpa biaya retrieval</td></tr><tr><td data-l="Kelas S3">S3 Standard-IA / One Zone-IA</td><td data-l="Ketersediaan &amp; Retensi Min">≥3 AZ / 1 AZ · min 30 hari</td><td data-l="Kapan Dipilih">Akses jarang tapi butuh instan; One Zone-IA untuk data bisa dibuat ulang</td></tr><tr><td data-l="Kelas S3">Glacier Instant Retrieval</td><td data-l="Ketersediaan &amp; Retensi Min">≥3 AZ · min 90 hari</td><td data-l="Kapan Dipilih">Data arsip diakses 1x/kuartal tapi tetap butuh retrieval milidetik</td></tr><tr><td data-l="Kelas S3">Glacier Flexible / Deep Archive</td><td data-l="Ketersediaan &amp; Retensi Min">≥3 AZ · min 90 / 180 hari</td><td data-l="Kapan Dipilih">Arsip patuh regulasi: Flexible (menit–jam) vs Deep Archive (termurah, 12–48 jam)</td></tr></tbody></table></div>'
          ],
          k: [
            ['group costs by project', '→ Aktifkan cost allocation tag'],
            ['unknown or changing S3 access patterns', '→ S3 Intelligent-Tiering'],
            ['infrequently accessed recreatable thumbnails', '→ S3 One Zone-IA'],
            ['archive accessed once a quarter with millisecond retrieval', '→ S3 Glacier Instant Retrieval'],
            ['lowest-cost 7-year compliance archive (12h retrieval OK)', '→ S3 Glacier Deep Archive'],
            ['charge data consumers for S3 downloads', '→ S3 Requester Pays'],
            ['avoid paying for unused RDS disk upfront', '→ RDS Storage Auto Scaling'],
            ['granular line-item billing export to S3', '→ AWS Cost and Usage Report (CUR)']
          ],
          s: ['Amazon S3', 'Amazon S3 Glacier', 'Amazon EBS', 'Amazon EFS', 'AWS Backup', 'AWS Cost Explorer', 'AWS Budgets', 'AWS Cost and Usage Report', 'AWS DataSync', 'Cost allocation tags'],
          traps: [
            { id: 'S411', en: 'Objects smaller than 128 KB do not auto-tier in Intelligent-Tiering.', id_text: 'Objek di bawah 128 KB tetap di tier akses sering. Perhitungkan ukuran sebelum memilih Intelligent-Tiering.', url: 'https://docs.aws.amazon.com/AmazonS3/latest/userguide/storage-class-intro.html' },
            { id: 'S412', en: 'Expiring objects does not clean up abandoned multipart uploads.', id_text: 'Untuk bagian unggahan yang tertinggal, tambahkan AbortIncompleteMultipartUpload terpisah dari expiration.', url: 'https://docs.aws.amazon.com/AmazonS3/latest/userguide/lifecycle-configuration-examples.html' }
          ]
        },
        {
          c: '4.2',
          t: 'Desain solusi compute yang hemat biaya',
          d: 'Memilih model pembelian EC2/compute, rightsizing famili & ukuran, serverless vs container, EC2 hibernation, dan konsolidasi LB.',
          p: [
            '<b>Rightsizing, Serverless &amp; Jadwal Non-Produksi</b>: pakai <b>AWS Compute Optimizer</b> untuk mendeteksi instance over-provisioned dan pertimbangkan prosesor <b>AWS Graviton (ARM)</b> untuk rasio harga-performa lebih baik. Untuk workload sporadis/event-driven, <b>AWS Lambda</b> atau <b>Fargate</b> menghilangkan biaya server menganggur. Untuk environment dev/test (non-produksi), jadwalkan stop/start otomatis di luar jam kerja dan pertimbangkan single-AZ jika boleh berhenti.',
            '<b>Jeda atau hentikan?</b> Untuk menyimpan RAM, aktifkan hibernasi saat meluncurkan instance yang didukung. Sisakan ruang di volume root EBS terenkripsi untuk RAM dan isi disk. Storage tetap ditagih saat instance berhenti. Jika banyak layanan web berbagi port, satukan di satu ALB dengan aturan host atau path dan target group terpisah.',
            '<b>Tabel Keputusan Model Pembelian Compute (Purchasing Options):</b><div class="scroll"><table class="stack"><thead><tr><th>Opsi Pembelian</th><th>Komitmen &amp; Diskon</th><th>Kapan Dipilih</th></tr></thead><tbody><tr><td data-l="Opsi Pembelian">On-Demand</td><td data-l="Komitmen &amp; Diskon">Tanpa komitmen · bayar per detik/jam</td><td data-l="Kapan Dipilih">Workload jangka pendek, spike tak terduga, tidak boleh diinterupsi</td></tr><tr><td data-l="Opsi Pembelian">Compute Savings Plans</td><td data-l="Komitmen &amp; Diskon">1/3 thn ($/jam) · fleksibel lintas famili, Region, EC2/Fargate/Lambda</td><td data-l="Kapan Dipilih">Pilihan paling fleksibel untuk baseline stabil yang arsitekturnya mungkin berevolusi</td></tr><tr><td data-l="Opsi Pembelian">EC2 Instance Savings Plans</td><td data-l="Komitmen &amp; Diskon">1/3 thn ($/jam) · terikat 1 famili &amp; 1 Region, diskon lebih besar</td><td data-l="Kapan Dipilih">Baseline stabil pada satu famili EC2 dan satu Region tertentu</td></tr><tr><td data-l="Opsi Pembelian">Reserved Instances (Std / Conv)</td><td data-l="Komitmen &amp; Diskon">1/3 thn · Standard (diskon tertinggi) vs Convertible (bisa tukar famili)</td><td data-l="Kapan Dipilih">Kapasitas EC2/RDS jangka panjang yang sangat pasti (atau butuh capacity reservation Zonal RI)</td></tr><tr><td data-l="Opsi Pembelian">Spot Instances</td><td data-l="Komitmen &amp; Diskon">Harga berubah · siapkan checkpoint untuk interupsi</td><td data-l="Kapan Dipilih">Stateless, fault-tolerant, batch, rendering, CI/CD, EMR task nodes</td></tr><tr><td data-l="Opsi Pembelian">Dedicated Hosts / Capacity Res.</td><td data-l="Komitmen &amp; Diskon">Server fisik khusus (BYOL) / pesan kapasitas di AZ tanpa diskon</td><td data-l="Kapan Dipilih">Lisensi per-socket/per-core (BYOL, compliance) / jaminan ketersediaan kapasitas AZ</td></tr></tbody></table></div>'
          ],
          k: [
            ['fault-tolerant batch / stateless job at lowest cost', '→ EC2 Spot Instances'],
            ['steady baseline shifting from EC2 to Fargate/Lambda', '→ Compute Savings Plans'],
            ['steady baseline locked to one EC2 family & Region', '→ EC2 Instance Savings Plans / Standard RI'],
            ['BYOL per-socket / per-core software license', '→ EC2 Dedicated Hosts (+ AWS License Manager)'],
            ['guarantee AZ capacity without 1-year commitment', '→ On-Demand Capacity Reservations'],
            ['preserve in-memory state for fast resume after pause', '→ EC2 Hibernation'],
            ['reduce multiple ALB hourly costs across microservices', '→ konsolidasi ke 1 ALB dengan host/path-based routing']
          ],
          s: ['Amazon EC2', 'Savings Plans', 'AWS Compute Optimizer', 'AWS Lambda', 'AWS Fargate', 'Elastic Load Balancing (ELB)', 'AWS License Manager', 'AWS Outposts', 'AWS Cost Explorer'],
          traps: [
            { id: 'S421', en: 'Hibernation must be enabled at launch on a supported instance.', id_text: 'Cek dukungan AMI dan instance. Aktifkan hibernasi saat peluncuran, bukan setelah instance berhenti.', url: 'https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/hibernating-prerequisites.html' },
            { id: 'S422', en: 'A Compute Savings Plan can follow workloads from EC2 to Fargate and Lambda.', id_text: 'Kalau beban pindah famili atau beralih ke Fargate dan Lambda, cek cakupan Compute Savings Plans.', url: 'https://docs.aws.amazon.com/savingsplans/latest/userguide/plan-types.html' }
          ]
        },
        {
          c: '4.3',
          t: 'Desain solusi database yang hemat biaya',
          d: 'Memilih layanan DB & mode kapasitas paling efisien, mengurangi biaya lisensi lewat migrasi engine, caching, dan retensi backup.',
          p: [
            '<b>Sesuaikan kapasitas.</b> Untuk pengujian SQL yang sering kosong, cek dukungan auto-pause Aurora Serverless v2, minimum nol ACU dan toleransi waktu bangun. Untuk RDS stabil, hitung manfaat reservasi. Di DynamoDB, bandingkan on-demand dengan provisioned dan auto scaling berdasarkan pola aktual. Reserved capacity DynamoDB berlaku untuk kelas Standard dengan throughput provisioned.',
            '<b>Pangkas Biaya Lisensi &amp; Pilih Tipe DB Tepat</b>: hindari biaya lisensi komersial mahal (Oracle/SQL Server) dengan <b>heterogeneous migration</b> ke engine open-source (<b>Amazon Aurora PostgreSQL/MySQL</b> atau RDS PostgreSQL/MySQL) memakai <b>DMS Schema Conversion + AWS DMS</b>. Gunakan tipe database sesuai pola: data analitik/kolumnar historis simpan sebagai <b>Parquet di S3 + Athena</b> alih-alih menyimpannya di cluster RDS/Redshift mahal; pakai <b>DynamoDB</b> untuk key-value sederhana.',
            '<b>Caching, Proxy &amp; Kebijakan Backup</b>: tambah <b>ElastiCache</b> atau <b>DynamoDB DAX</b> untuk menyerap query baca berulang sehingga kamu tidak perlu melakukan scale-up instance database utama yang mahal. Gunakan <b>RDS Proxy</b> untuk menekan kebutuhan RAM/CPU akibat koneksi serverless yang boros. Atur frekuensi snapshot dan masa retensi backup sesuai kebutuhan RPO (hapus manual snapshot yang sudah tak terpakai karena manual snapshot tidak terhapus otomatis).'
          ],
          k: [
            ['intermittent / unpredictable SQL workload cost-effectively', '→ Amazon Aurora Serverless v2'],
            ['steady predictable DynamoDB workload', '→ DynamoDB Provisioned + Auto Scaling (+ Reserved Capacity)'],
            ['eliminate commercial Oracle/SQL Server license costs', '→ migrasi ke Aurora/RDS PostgreSQL/MySQL (DMS Schema Conversion + CDC)'],
            ['avoid scaling up primary DB for repetitive reads', '→ ElastiCache / RDS Read Replica'],
            ['manual RDS snapshots driving up backup bill', '→ audit & hapus manual snapshot lama; atur retensi'],
            ['cost-effective analytics on historical columnar data', '→ Parquet di Amazon S3 + Amazon Athena']
          ],
          s: ['Amazon RDS', 'Amazon Aurora', 'Amazon Aurora Serverless', 'Amazon DynamoDB', 'Amazon ElastiCache', 'Amazon RDS Proxy', 'AWS DMS', 'Amazon Athena', 'AWS Cost Explorer', 'AWS Budgets'],
          traps: [
            { id: 'S431', en: 'A positive minimum capacity prevents Aurora Serverless v2 from pausing.', id_text: 'Minimum ACU di atas nol mencegah auto-pause. Periksa juga koneksi yang masih aktif.', url: 'https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/aurora-serverless-v2-auto-pause.html' },
            { id: 'S432', en: 'Manual snapshots can survive deletion of the DB instance.', id_text: 'Saat biaya backup masih muncul, tinjau snapshot manual yang tersisa sebelum menghapusnya.', url: 'https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_DeleteInstance.html' }
          ]
        },
        {
          c: '4.4',
          t: 'Desain arsitektur jaringan yang hemat biaya',
          d: 'Menekan biaya NAT Gateway, data transfer lintas AZ/Region, memilih VPC Endpoints, VPN vs Direct Connect, CDN, dan throttling.',
          p: [
            '<b>Hitung jalur data.</b> Transfer langsung antar-EC2 dengan IP privat di AZ yang sama umumnya gratis. Cek tarif lintas AZ, lintas Region dan keluar ke internet. Pisahkan biaya transfer dari biaya pemrosesan NAT, endpoint atau hub transit.',
            '<b>Akses keluar.</b> Untuk S3 dan DynamoDB satu Region, pasang gateway endpoint di tabel rute privat agar trafik tidak diproses NAT. Untuk internet IPv4, hitung biaya per jam dan per GB. Bila memakai gateway zonal, rute lokal per AZ mengurangi trafik lintas zona. NAT instance memberi kontrol port forwarding, tetapi patch dan failover jadi tugas tim.',
            '<b>Hybrid.</b> Untuk koneksi sementara, mulai dengan Site-to-Site VPN. Bila volume keluar besar dan stabil, bandingkan biaya Direct Connect termasuk port dan operator. Untuk dua VPC tanpa tumpang tindih, pertimbangkan peering. Untuk banyak VPC dan rute transit, hitung biaya attachment dan pemrosesan Transit Gateway.',
            '<b>Unduhan dan API.</b> CloudFront menyimpan konten yang sering diunduh di edge agar permintaan ke origin berkurang. Atur batas laju per klien dengan usage plan REST API dan tangani penyalahgunaan lewat AWS WAF. Pasang alarm anggaran karena throttling tidak menjamin batas biaya.'
          ],
          k: [
            ['custom port forwarding', '→ NAT instance'],
            ['high NAT Gateway bill accessing S3 / DynamoDB', '→ pasang Gateway VPC Endpoint (GRATIS)'],
            ['data transfer inbound vs cross-AZ vs inter-Region', '→ cek arah, lokasi dan layanan perantara'],
            ['save NAT costs in dev/test vs HA & cross-AZ in prod', '→ single NAT GW (dev) vs NAT GW zonal per AZ (prod)'],
            ['lower internet egress cost for global static files', '→ Amazon CloudFront'],
            ['prevent runaway API/Lambda costs from abusive traffic', '→ API Gateway throttling / Usage Plans + WAF rate-based rule'],
            ['cheaper per-GB egress for steady high-volume hybrid link', '→ AWS Direct Connect (vs internet egress)'],
            ['2 VPCs only with lowest networking cost', '→ VPC Peering (hindari biaya per-jam/proses Transit Gateway)']
          ],
          s: ['NAT Gateways', 'VPC Endpoints', 'AWS PrivateLink', 'VPC Peering', 'AWS Transit Gateway', 'Amazon CloudFront', 'AWS Direct Connect', 'AWS Site-to-Site VPN', 'Amazon API Gateway', 'AWS WAF', 'AWS Cost Explorer', 'AWS Cost and Usage Report', 'NAT instance'],
          traps: [
            { id: 'S441', en: 'An S3 gateway endpoint cannot directly serve on-premises clients.', id_text: 'Untuk jalur hibrida, bedakan gateway endpoint S3 di VPC dan interface endpoint untuk akses dari jaringan lokal.', url: 'https://docs.aws.amazon.com/vpc/latest/privatelink/vpc-endpoints-s3.html' },
            { id: 'S442', en: 'Sending traffic to a NAT gateway in another AZ can add transfer charges.', id_text: 'Hitung biaya transfer lintas AZ saat membandingkan NAT zonal bersama dengan NAT lokal per AZ.', url: 'https://docs.aws.amazon.com/vpc/latest/userguide/nat-gateway-pricing.html' }
          ]
        }
      ]
    }
  ],
  services: [
    ['Security, identity, and compliance'],
    ['AWS IAM', 'Users, Groups, Roles (kredensial sementara), kebijakan least privilege; dalam evaluasi IAM, Explicit Deny selalu menang', 'least privilege, IAM roles, Explicit Deny, resource policy', '1'],
    ['AWS STS (Security Token Service)', 'Menerbitkan kredensial sementara lewat AssumeRole untuk akses lintas akun (cross-account) dan federasi', 'AssumeRole, cross-account access, temporary credentials', '1'],
    ['AWS IAM Identity Center', 'Single Sign-On (SSO) terpusat untuk akses karyawan (workforce) lintas akun AWS Organizations dan aplikasi bisnis', 'workforce SSO, multi-account access, permission sets', '1'],
    ['Amazon Cognito', 'Autentikasi & otorisasi pengguna aplikasi web/mobile: User Pools (login/JWT) vs Identity Pools (kredensial AWS sementara)', 'User Pools vs Identity Pools, app sign-up/sign-in, federated mobile auth', '1'],
    ['AWS Directory Service', 'Integrasi Active Directory di AWS: AD Connector (proxy ke AD on-prem) vs AWS Managed Microsoft AD (AD penuh + trust)', 'AD Connector, AWS Managed Microsoft AD, Active Directory integration', '1'],
    ['Service Control Policies (SCPs)', 'Guardrail batas izin maksimum di AWS Organizations; tidak pernah memberi izin dan tidak memengaruhi management account', 'Organizations guardrail, never grants permissions, skips management account', '1'],
    ['AWS KMS', 'Enkripsi at rest terkelola dengan KMS Key Policies, rotasi kunci, serta KMS Multi-Region Keys untuk replikasi lintas Region', 'encryption at rest, Key Policy, KMS Multi-Region Keys, SSE-KMS', '1'],
    ['AWS CloudHSM', 'Hardware Security Module (HSM) dedicated single-tenant yang dikelola penuh oleh pelanggan untuk regulasi FIPS ketat', 'single-tenant HSM, customer-managed hardware keys, FIPS 140-2/3 Level 3', '1'],
    ['AWS Certificate Manager (ACM)', 'Penyediaan & perpanjangan otomatis sertifikat SSL/TLS (enkripsi in transit); sertifikat CloudFront wajib di us-east-1', 'TLS/HTTPS certificates, auto-renew DNS validation, us-east-1 for CloudFront', '1'],
    ['AWS Secrets Manager', 'Simpan, ambil, dan rotasi otomatis password database (RDS/Aurora/Redshift), token, serta API key lintas Region', 'auto-rotate DB credentials, secrets encryption, cross-Region secrets', '1, 2'],
    ['AWS WAF', 'Web Application Firewall Layer 7 (CloudFront, ALB, API Gateway) untuk memblokir SQLi, XSS, bot, dan rate limiting', 'Layer 7 firewall, SQL injection, XSS, rate-based rule', '1, 4'],
    ['AWS Shield', 'Proteksi DDoS terkelola: Shield Standard (gratis otomatis L3/L4) vs Shield Advanced (proteksi lanjutan, 24/7 SRT, cost protection)', 'DDoS protection, Shield Standard vs Advanced, SRT', '1'],
    ['AWS Network Firewall', 'Firewall jaringan stateful & IDS/IPS terkelola di tingkat VPC untuk inspeksi trafik mendalam dan filtering domain/paket', 'VPC stateful firewall, deep packet inspection, Suricata IDS/IPS', '1'],
    ['AWS Firewall Manager', 'Kelola dan terapkan aturan WAF, Shield Advanced, Security Groups, dan Network Firewall secara terpusat lintas akun Organizations', 'centralized WAF/Shield/SG management across Organizations', '1'],
    ['Amazon GuardDuty', 'Deteksi ancaman cerdas berbasis ML dari CloudTrail, VPC Flow Logs, DNS logs, S3, dan EKS tanpa perlu agen', 'ML threat detection, compromised EC2, crypto mining, unusual API calls', '1'],
    ['Amazon Inspector', 'Pemindaian kerentanan software (CVE) dan paparan jaringan secara otomatis berkelanjutan untuk EC2, ECR, dan Lambda', 'automated CVE vulnerability scan, container image scan, network exposure', '1'],
    ['Amazon Macie', 'Temukan dan klasifikasikan data sensitif/PII di Amazon S3 secara otomatis menggunakan machine learning', 'discover PII in S3, sensitive data classification', '1'],
    ['AWS Security Hub', 'Agregasi terpusat temuan keamanan (GuardDuty, Inspector, Macie, Config) dan evaluasi standar kepatuhan (CIS, PCI)', 'central security posture, aggregate findings, compliance standards', '1'],
    ['Amazon Detective', 'Visualisasi & investigasi akar masalah temuan keamanan dari GuardDuty/Security Hub memakai graf interaksi log', 'root cause security investigation, visualize GuardDuty findings', '1'],
    ['AWS Artifact', 'Portal gratis untuk mengunduh laporan kepatuhan AWS (SOC, ISO, PCI) dan menandatangani perjanjian (BAA HIPAA)', 'SOC/ISO/PCI compliance reports, BAA agreements', '1'],
    ['Simple AD', 'Direktori lama di AWS Directory Service. Untuk integrasi baru, bandingkan AD Connector dan AWS Managed Microsoft AD.', 'legacy directory, Active Directory', '1', { status: { type: 'maintenance', note: { en: 'Closed to new customers.', id: 'Tidak menerima pelanggan baru.' }, url: 'https://docs.aws.amazon.com/general/latest/gr/maintenance_services.html' } }],
    ['AWS Audit Manager', 'Kumpulkan bukti audit kepatuhan secara otomatis berkelanjutan sesuai kerangka regulasi (HIPAA, PCI, GDPR)', 'automated audit evidence collection, continuous compliance assessment', '1', { status: { type: 'maintenance', note: { en: 'Closed to new customers.', id: 'Tidak menerima pelanggan baru.' }, url: 'https://docs.aws.amazon.com/general/latest/gr/maintenance_services.html' } }],
    ['AWS RAM (Resource Access Manager)', 'Bagikan resource AWS (subnet VPC, Transit Gateway, Route 53 Resolver rules, License Config) lintas akun secara aman', 'share subnets/Transit Gateway across accounts, avoid duplication', '1, 3'],

    ['Networking and content delivery'],
    ['Amazon VPC', 'Jaringan virtual terisolasi milikmu di AWS dengan blok CIDR, public/private subnet, route tables, IGW, dan endpoints', 'isolated virtual network, subnet segmentation, CIDR planning', '1, 3, 4'],
    ['Security Groups & Network ACLs', 'Security Group = level ENI, stateful, allow-only; Network ACL = level subnet, stateless (cek ephemeral ports), Allow & Deny', 'stateful vs stateless firewall, deny specific IP, ephemeral ports', '1'],
    ['Egress-only internet gateway', 'Rute ::/0 untuk koneksi IPv6 dari dalam VPC dan balasannya. Host internet tidak bisa memulai koneksi lewat gateway ini.', 'outbound-only IPv6, ::/0', '1, 3'],
    ['NAT instance', 'EC2 yang dikonfigurasi untuk translasi alamat dan bisa meneruskan port. Tim mengurus patch, kapasitas dan failover.', 'custom port forwarding, self-managed NAT', '1, 4'],
    ['NAT Gateways', 'Akses keluar internet IPv4 untuk private subnet; pasang per AZ untuk HA & hindari cross-AZ cost, vs single NAT / NAT instance di non-prod', 'outbound IPv4 private subnet, NAT per AZ HA, NAT GW vs NAT instance cost', '1, 2, 4'],
    ['VPC Endpoints', 'Akses layanan AWS secara privat tanpa internet/NAT: Gateway Endpoint (hanya S3 & DynamoDB, gratis) vs Interface Endpoint (berbayar)', 'Gateway Endpoint S3/DynamoDB free, Interface Endpoint billed, avoid NAT fee', '1, 3, 4'],
    ['AWS PrivateLink', 'Koneksi privat berbasis Interface Endpoint ke layanan AWS, SaaS, atau layanan internal lintas VPC tanpa CIDR overlap', 'private service exposure, no internet, works with overlapping CIDRs', '1, 3'],
    ['VPC Peering', 'Koneksi privat 1-ke-1 antar dua VPC; bersifat non-transitif dan CIDR tidak boleh overlap, tanpa biaya per jam', '1-to-1 VPC link, non-transitive, lowest-cost two-VPC connection', '1, 3, 4'],
    ['AWS Transit Gateway', 'Hub jaringan regional terpusat dan transitif untuk menyambungkan banyak VPC, Site-to-Site VPN, dan Direct Connect', 'hub-and-spoke network, transitive routing, many VPCs + on-prem', '1, 3, 4'],
    ['Elastic Load Balancing (ELB)', 'ALB (L7 HTTP/S, path/host routing), NLB (L4 TCP/UDP, static IP, ultra-low latency), GWLB (inspeksi appliance pihak ketiga)', 'ALB path/host routing, NLB static IP TCP/UDP, GWLB appliances', '2, 3, 4'],
    ['Amazon Route 53', 'DNS terkelola dengan health checks, Alias record, Hybrid Resolver, dan routing policy (Failover, Latency, Weighted, Geolocation, dll.)', 'DNS failover, latency routing, health checks, Alias apex domain', '2, 3'],
    ['Amazon CloudFront', 'CDN global untuk caching HTTP/HTTPS di Edge; pakai OAC (menggantikan OAI) untuk akses privat S3 dan kurangi biaya egress', 'CDN edge caching, CloudFront OAC, lower egress cost, ACM us-east-1', '1, 2, 3, 4'],
    ['AWS Global Accelerator', 'Menyediakan 2 IP Anycast IPv4 statis global di jaringan backbone AWS untuk trafik TCP/UDP & failover lintas Region untuk koneksi baru', 'static anycast IPs, TCP/UDP global performance, regional failover', '1, 2, 3'],
    ['AWS Direct Connect', 'Jalur fiber optik privat khusus on-premises ke AWS (bandwidth konsisten); tidak terenkripsi default → tambah VPN over DX atau MACsec', 'dedicated private fiber, no default encryption, VPN over DX / MACsec', '1, 3, 4'],
    ['AWS Site-to-Site VPN', 'Terowongan IPsec terenkripsi antara data center on-premises dan VPC/Transit Gateway lewat internet publik (cepat & murah)', 'IPsec encrypted hybrid tunnel, quick setup, VPN backup for DX', '1, 3, 4'],
    ['AWS Client VPN', 'Layanan VPN berbasis OpenVPN terkelola agar pengguna remote dapat mengakses resource VPC dan on-premises secara aman', 'remote worker VPN, OpenVPN, AD/certificate authentication', '1'],

    ['Storage'],
    ['Amazon S3', 'Object storage (11 9s durability), enkripsi default SSE-S3 (+ SSE-KMS/DSSE-KMS, SSE-C bila diizinkan), kelas tiering/Lifecycle, Requester Pays, Transfer Acceleration, Multipart Upload', 'object storage, Lifecycle, Intelligent-Tiering, Requester Pays, multipart', '1, 2, 3, 4'],
    ['S3 CORS', 'Atur origin browser, metode dan header yang diizinkan. Akses objek tetap perlu otorisasi tersendiri.', 'cross-origin resource sharing, preflight, browser', '1'],
    ['Amazon FSx File Gateway', 'Cache lokal lama untuk FSx for Windows File Server. Bedakan dari S3 File Gateway.', 'legacy hybrid Windows cache', '3', { status: { type: 'maintenance', note: { en: 'Closed to new customers.', id: 'Tidak menerima pelanggan baru.' }, url: 'https://docs.aws.amazon.com/general/latest/gr/maintenance_services.html' } }],
    ['Amazon S3 Glacier', 'Kelas arsip S3 berbiaya rendah: Glacier Instant Retrieval (ms), Glacier Flexible Retrieval (mnt–jam), dan Glacier Deep Archive (termurah, 12–48 jam)', 'long-term archive, compliance retention, Deep Archive lowest cost', '1, 4'],
    ['S3 Object Lock & Replication', 'Object Lock menegakkan retensi WORM (Governance/Compliance); CRR/SRR mereplikasi objek lintas/sesama Region otomatis (butuh Versioning)', 'WORM compliance, CRR/SRR cross-Region replication, S3 Versioning', '1, 2'],
    ['Amazon EBS', 'Block storage EC2 yang terikat 1 AZ (single-AZ): gp3 (3.000 IOPS baseline), io2 (IOPS tinggi), st1 (throughput HDD), sc1 (cold HDD); st1/sc1 non-boot', 'single-AZ block storage, gp3 vs io2 vs st1/sc1, EBS snapshots', '2, 3, 4'],
    ['Amazon EFS', 'File storage NFS multi-AZ elastis untuk Linux (EC2, ECS/Fargate, Lambda) dengan EFS Lifecycle otomatis ke kelas IA/Archive', 'multi-AZ Linux NFS, shared file system, EFS Lifecycle to IA', '2, 3, 4'],
    ['Amazon FSx', 'File system terkelola khusus: FSx for Windows File Server (SMB/AD), Lustre (HPC/ML + S3), NetApp ONTAP (multiprotokol), dan OpenZFS', 'Windows SMB, HPC Lustre + S3, NetApp ONTAP, OpenZFS', '3, 4'],
    ['AWS Storage Gateway', 'Jembatan storage hybrid dengan cache lokal on-premises: S3 File Gateway, Volume Gateway (Cached/Stored), dan Tape Gateway', 'hybrid local cache, on-prem to S3, iSCSI Volume, Tape VTL', '2, 3, 4'],
    ['AWS Backup', 'Manajemen backup terpusat lintas layanan (EBS, RDS, Aurora, DynamoDB, EFS, FSx, S3) dengan Backup Plans, cross-Region copy, dan Vault Lock (WORM)', 'centralized backup, Backup Plans, Vault Lock WORM, cross-Region backup', '1, 2, 4'],

    ['Database'],
    ['Amazon RDS', 'Database SQL terkelola (MySQL, PostgreSQL, MariaDB, Oracle, SQL Server): Multi-AZ (sinkron, HA) vs Read Replicas (asinkron, read scale), PITR', 'Multi-AZ HA vs Read Replica, Storage Auto Scaling, PITR', '2, 3, 4'],
    ['Amazon RDS Proxy', 'Connection pool terkelola untuk RDS/Aurora; mencegah koneksi membludak dari Lambda dan mempercepat waktu failover DB', 'connection pooling, Lambda to RDS, faster database failover', '2, 3, 4'],
    ['Amazon Aurora', 'Database relasional MySQL/PostgreSQL cloud-native: 6 salinan di 3 AZ, hingga 15 read replicas, dan Aurora Global Database', '6 copies across 3 AZs, up to 15 replicas, Aurora Global Database', '2, 3, 4'],
    ['Amazon Aurora Serverless (v2)', 'Skala kapasitas Aurora (ACU) naik-turun halus otomatis sesuai beban relasional sporadis atau tak terduga', 'intermittent SQL workload, automatic scaling, dev/test cost saving', '2, 3, 4'],
    ['Amazon DynamoDB', 'NoSQL key-value/document serverless: On-Demand vs Provisioned + Auto Scaling, Global Tables (multi-Region active-active), dan PITR', 'On-Demand vs Provisioned, Global Tables, PITR, single-digit ms NoSQL', '2, 3, 4'],
    ['Amazon DynamoDB Accelerator (DAX)', 'Cache in-memory terkelola khusus DynamoDB untuk menurunkan latensi baca ke tingkat mikrodetik tanpa ubah API DynamoDB', 'DynamoDB read cache, microsecond latency, read-heavy NoSQL', '2, 3'],
    ['Amazon ElastiCache', 'Cache in-memory terkelola: Valkey / Redis OSS (persistensi, Multi-AZ, sorted sets, pub/sub) vs Memcached (sederhana, multithreaded)', 'Valkey/Redis vs Memcached, offload DB reads, session store, leaderboard', '2, 3, 4'],
    ['Amazon DocumentDB (with MongoDB compatibility)', 'Database dokumen JSON terkelola yang kompatibel dengan workload MongoDB serta skalabel dengan penyimpanan terdistribusi', 'MongoDB compatible, JSON document database, managed NoSQL', '3'],
    ['Amazon Neptune', 'Graph database terkelola penuh (Gremlin/SPARQL/openCypher) untuk query relasi kompleks seperti jejaring sosial dan deteksi fraud', 'graph database, complex relationships, recommendation/fraud graph', '3'],
    ['Amazon Keyspaces (for Apache Cassandra)', 'Database wide-column serverless yang kompatibel dengan Apache Cassandra tanpa perlu mengelola server cluster', 'managed Apache Cassandra, wide-column serverless NoSQL', '3'],
    ['Amazon QLDB', 'Ledger database kriptografis.', 'legacy ledger DB, end of support July 2025, do not use for new designs', '3', { status: { type: 'shutdown', date: '2025-07-31', note: { en: 'Support has ended.', id: 'Dukungan sudah berakhir.' }, url: 'https://docs.aws.amazon.com/general/latest/gr/full_shutdown_services.html' } }],

    ['Compute & serverless'],
    ['Amazon EC2', 'Server virtual dengan beragam famili (C/M/R/I/G/P/T), EC2 Hibernation (simpan RAM ke EBS), dan opsi beli (On-Demand/RI/SP/Spot/Dedicated Host)', 'instance families, EC2 Hibernation, Spot/RI/Savings Plans, Dedicated Host', '2, 3, 4'],
    ['Amazon EC2 Auto Scaling', 'Skala horizontal EC2 otomatis (Target Tracking, Step, Scheduled, Predictive), Warm Pools, serta ELB health check untuk self-healing', 'horizontal scaling, Target Tracking, SQS backlog scaling, self-healing', '2, 3, 4'],
    ['EC2 Placement Groups', 'Penempatan fisik EC2: Cluster (latensi jaringan super rendah HPC), Spread (rak terpisah, maks 7/AZ), dan Partition (Hadoop/Kafka)', 'Cluster HPC, Spread critical nodes, Partition distributed data', '2, 3'],
    ['AWS Lambda', 'Komputasi serverless event-driven: timeout standar 30 menit, memori hingga 10.240 MB (CPU ikut naik), /tmp hingga 10 GB, Reserved vs Provisioned Concurrency', 'standard timeout 30 min, 10240 MB RAM scales CPU, /tmp 10 GB, Provisioned Concurrency', '2, 3, 4'],
    ['AWS Fargate', 'Mesin komputasi serverless untuk container di Amazon ECS dan EKS — tanpa mengelola instance EC2, beban operasional minimal', 'serverless containers, Fargate vs EC2 launch type, least ops overhead', '2, 3, 4'],
    ['AWS Batch', 'Jalankan ratusan ribu pekerjaan komputasi batch paralel (otomatis menyediakan EC2, Spot, atau Fargate) untuk antrean dengan dependensi', 'batch processing jobs, scientific computing, Spot batch queue', '3, 4'],
    ['AWS Elastic Beanstalk', 'PaaS terkelola untuk deploy cepat web app (Java, .NET, Python, Node.js, Docker) tanpa mengurus detail provisioning EC2/ALB/ASG manual', 'managed PaaS web app deployment, minimal infrastructure config', '2, 3'],
    ['AWS Outposts', 'Rak/server hardware fisik AWS yang dipasang di data center on-premises untuk latensi ultra-rendah dan residensi data lokal', 'on-premises AWS hardware, local data residency, hybrid compute', '3, 4'],
    ['AWS Wavelength', 'Infrastruktur komputasi & storage AWS di tepi jaringan 5G operator telekomunikasi untuk mendekatkan compute ke perangkat mobile', '5G edge computing, ultra-low latency mobile/IoT/AR', '3'],
    ['AWS Local Zones', 'Menempatkan compute, storage, dan DB AWS lebih dekat ke pusat populasi/kota besar untuk aplikasi sensitif latensi', 'metro area low latency, close to end users', '3'],
    ['VMware Cloud on AWS', 'Menjalankan workload VMware vSphere on-premises secara langsung di infrastruktur AWS tanpa refactoring aplikasi (Relocate)', 'lift VMware vSphere to AWS, relocate strategy, hybrid VMware', '3'],
    ['AWS Serverless Application Repository', 'Katalog aplikasi dan komponen serverless siap pakai berbasis SAM untuk langsung di-deploy ke akun AWS', 'reusable serverless templates, deploy prebuilt Lambda apps', '2'],

    ['Containers'],
    ['Amazon ECS', 'Orkestrasi container native AWS yang mudah dikelola dengan pilihan launch type AWS Fargate atau Amazon EC2', 'AWS-native container orchestration, task definitions, Fargate/EC2', '2, 3, 4'],
    ['Amazon EKS', 'Layanan Kubernetes terkelola penuh di AWS (control plane Multi-AZ) untuk tim yang sudah memakai ekosistem Kubernetes', 'managed Kubernetes, pods, portable container orchestration', '2, 3'],
    ['Amazon ECR', 'Container image registry privat/publik terkelola penuh yang terintegrasi dengan ECS, EKS, Lambda, dan Amazon Inspector', 'Docker/OCI image registry, private container images', '2, 3'],
    ['Amazon ECS Anywhere', 'Menjalankan dan mengelola container berbasis ECS di server atau VM on-premises pelanggan memakai control plane ECS yang sama', 'run ECS containers on-premises, hybrid container management', '2, 3'],
    ['Amazon EKS Anywhere', 'Membuat dan mengoperasikan cluster Kubernetes di infrastruktur on-premises sendiri menggunakan tooling EKS standar', 'self-managed on-prem Kubernetes with EKS tooling', '3'],
    ['Amazon EKS Distro', 'Distribusi open-source Kubernetes yang sama dengan yang digunakan oleh Amazon EKS untuk konsistensi di mana saja', 'open-source Kubernetes distribution matching EKS', '3'],

    ['Application integration'],
    ['Amazon SQS', 'Message queue terkelola untuk decoupling: Standard vs FIFO (batas throughput default tanpa high throughput mode), Visibility Timeout, dan DLQ', 'decouple tiers, Standard vs FIFO, visibility timeout, DLQ', '2, 3'],
    ['Amazon SNS', 'Layanan pub/sub messaging; pola fan-out SNS ke beberapa SQS queue untuk memproses satu event secara paralel oleh banyak service', 'pub/sub notifications, SNS fan-out to SQS', '2'],
    ['Amazon EventBridge', 'Event bus serverless untuk arsitektur event-driven berbasis aturan dari layanan AWS, aplikasi kustom, dan mitra SaaS (+ jadwal)', 'event-driven rules, SaaS integration, scheduled events', '2, 3'],
    ['AWS Step Functions', 'Orkestrasi workflow serverless: Standard (hingga 1 tahun, audit penuh, exactly-once) vs Express (hingga 5 mnt, asinkron bisa berulang)', 'workflow state machine, Standard vs Express, multi-step coordination', '2'],
    ['Amazon MQ', 'Message broker terkelola untuk Apache ActiveMQ dan RabbitMQ — cocok migrasi aplikasi legacy berbasis JMS, AMQP, MQTT, STOMP', 'legacy message broker, ActiveMQ/RabbitMQ, JMS/AMQP/MQTT', '2'],
    ['AWS AppSync', 'API GraphQL & Pub/Sub serverless terkelola dengan sinkronisasi data real-time dan dukungan offline untuk aplikasi web/mobile', 'managed GraphQL API, real-time subscriptions, offline sync', '2'],
    ['Amazon AppFlow', 'Integrasi transfer data dua arah tanpa kode (no-code) secara aman antara aplikasi SaaS (Salesforce, Slack, Zendesk) dan layanan AWS', 'no-code SaaS to AWS data integration, Salesforce to S3/Redshift', '2, 3'],

    ['Analytics'],
    ['Amazon Kinesis (Data Streams)', 'Streaming data real-time sub-detik dengan banyak konsumer paralel, kontrol urutan per partition key, serta retensi/replay data', 'real-time streaming, custom consumers, data replay, shards', '3'],
    ['Amazon Data Firehose', 'Pengiriman streaming data near real-time serverless langsung ke S3, Redshift, atau OpenSearch (+ konversi Parquet otomatis)', 'near real-time serverless delivery to S3/Redshift, auto Parquet (dulu Kinesis Data Firehose)', '3'],
    ['Amazon MSK (Managed Streaming for Apache Kafka)', 'Cluster Apache Kafka terkelola penuh di AWS (provisioned & serverless) untuk migrasi atau workload streaming berbasis Kafka', 'managed Apache Kafka, Kafka streaming on AWS', '3'],
    ['AWS Glue', 'Layanan ETL serverless berbasis Spark + Glue Crawlers + Data Catalog; umum dipakai mengubah CSV/JSON ke format kolumnar Parquet', 'serverless ETL, Data Catalog, convert CSV to Parquet', '3, 4'],
    ['Amazon EMR', 'Platform big data terkelola untuk menjalankan cluster Apache Spark, Hadoop, Hive, HBase, dan Presto skala petabyte (bisa pakai Spot)', 'managed Spark/Hadoop cluster, large-scale big data processing', '3, 4'],
    ['AWS Lake Formation', 'Membangun dan mengamankan data lake di S3 dengan kontrol akses granular level tabel, kolom, dan baris lintas akun', 'secure S3 data lake, column/row-level permissions', '1, 3'],
    ['Amazon Athena', 'Query SQL interaktif serverless langsung di atas data di S3 (bayar per TB yang dipindai — jauh lebih cepat & murah dengan Parquet + partisi)', 'serverless SQL on S3, ad-hoc analytics, Parquet cost optimization', '3, 4'],
    ['Amazon Redshift', 'Data warehouse kolumnar skala petabyte untuk analitik BI/OLAP kompleks (Redshift Serverless, Redshift Spectrum query ke S3)', 'OLAP data warehouse, columnar BI analytics, Redshift Spectrum', '3, 4'],
    ['Amazon OpenSearch Service', 'Mesin pencarian teks penuh (full-text search), analitik log real-time, dan visualisasi dasbor terkelola', 'full-text search, log analytics, OpenSearch Dashboards', '3'],
    ['Amazon Quick', 'Layanan BI & visualisasi dasbor serverless (QuickSight pada materi lama) dengan akselerator in-memory SPICE', 'serverless BI dashboards, visualization, SPICE (QuickSight → Amazon Quick)', '3'],
    ['AWS Data Exchange', 'Marketplace untuk menemukan, berlangganan, dan mengintegrasikan dataset pihak ketiga langsung ke S3/Redshift', 'subscribe to third-party datasets, external data marketplace', '3', { status: { type: 'sunset', date: '2028-02-28', note: { en: 'Plan a migration before support ends.', id: 'Siapkan migrasi sebelum dukungan berakhir.' }, url: 'https://docs.aws.amazon.com/general/latest/gr/sunset_services.html' } }],
    ['AWS Data Pipeline', 'Orkestrasi transfer data lama.', 'legacy data orchestration, maintenance mode July 2024, use Glue/Step Functions', '3', { status: { type: 'maintenance', note: { en: 'Closed to new customers.', id: 'Tidak menerima pelanggan baru.' }, url: 'https://docs.aws.amazon.com/datapipeline/latest/DeveloperGuide/what-is-datapipeline.html' } }],

    ['Cost management'],
    ['Cost allocation tags', 'Pasang tag pada resource lalu aktifkan key di Billing agar laporan biaya bisa dikelompokkan per proyek.', 'chargeback, activate tag keys', '4'],
    ['AWS Cost Explorer', 'Visualisasi tren biaya & pemakaian historis, prediksi pengeluaran, filter berdasarkan tag/layanan, dan rekomendasi RI/Savings Plans', 'analyze spending trends, forecast costs, filter by tags', '4'],
    ['AWS Budgets', 'Menetapkan batas anggaran biaya/pemakaian/RI dan mengirim alert otomatis (SNS/email) atau aksi saat ambang aktual/prediksi terlewati', 'budget alerts, cost/usage threshold notifications, budget actions', '4'],
    ['AWS Cost and Usage Report (CUR)', 'Laporan tagihan AWS paling rinci per item yang dikirim ke S3 untuk analisis mendalam memakai Athena atau Quick', 'most granular billing CSV/Parquet to S3, deep cost analysis', '4'],
    ['Savings Plans', 'Komitmen pemakaian $/jam (1 atau 3 tahun): Compute Savings Plans (fleksibel EC2/Fargate/Lambda/Region) vs EC2 Instance Savings Plans', 'Compute vs EC2 Instance Savings Plans, flexible compute discount', '4'],
    ['Reserved Instances (RI)', 'Komitmen penggunaan 1/3 tahun untuk EC2, RDS, Redshift, ElastiCache: Standard RI (diskon tertinggi) vs Convertible RI (bisa tukar famili)', 'Standard vs Convertible RI, steady 24/7 EC2/RDS discount', '4'],
    ['AWS Pricing Calculator', 'Alat estimasi biaya arsitektur AWS sebelum melakukan deployment atau migrasi workload baru', 'estimate workload cost before deploying', '4'],

    ['Migration and transfer'],
    ['AWS Elastic Disaster Recovery', 'Replikasi blok server ke area staging di AWS. Jalankan instance pemulihan saat latihan atau gangguan.', 'DRS, continuous block replication, recovery drill', '2'],
    ['AWS DataSync', 'Transfer data massal online berkecepatan tinggi & terotomatisasi antara storage on-premises (NFS/SMB/HDFS) dan S3, EFS, atau FSx', 'automated online bulk data transfer, on-prem to S3/EFS/FSx', '3, 4'],
    ['AWS Transfer Family', 'Endpoint SFTP, FTPS, FTP, dan AS2 terkelola penuh yang menyimpan file langsung ke Amazon S3 atau Amazon EFS', 'managed SFTP/FTPS to S3 or EFS, legacy file transfer', '2, 3, 4'],
    ['AWS DMS (Database Migration Service)', 'Migrasi database homogeneous/heterogeneous dengan downtime minimal melalui replikasi data berlanjut (CDC)', 'minimal downtime DB migration, continuous replication (CDC)', '3, 4'],
    ['DMS Schema Conversion', 'Nilai skema sumber, cek bagian yang butuh pengerjaan manual dan konversi sebelum migrasi data.', 'migration assessment, schema conversion', '3, 4'],
    ['AWS Schema Conversion Tool (AWS SCT)', 'Mengonversi skema database, stored procedures, dan kode SQL pada migrasi heterogeneous (mis. Oracle → Aurora PostgreSQL)', 'heterogeneous DB schema conversion, Oracle/SQL Server to PostgreSQL/MySQL', '3, 4'],
    ['AWS Application Migration Service (MGN)', 'Layanan utama untuk migrasi lift-and-shift (Rehost) server fisik/virtual/cloud ke EC2 secara otomatis dengan downtime minimal', 'lift-and-shift server rehost to EC2, block-level replication', '2, 3'],
    ['AWS Application Discovery Service', 'Mengumpulkan inventaris, spesifikasi, dan pemetaan dependensi server on-premises untuk perencanaan migrasi', 'discover on-prem servers, migration planning inventory', '3', { status: { type: 'maintenance', note: { en: 'Closed to new customers.', id: 'Tidak menerima pelanggan baru.' }, url: 'https://docs.aws.amazon.com/general/latest/gr/maintenance_services.html' } }],
    ['AWS Migration Hub', 'Dasbor terpusat untuk melacak status migrasi aplikasi lintas alat (MGN, DMS, Discovery) di satu tempat', 'central migration progress tracking', '3', { status: { type: 'maintenance', note: { en: 'Closed to new customers.', id: 'Tidak menerima pelanggan baru.' }, url: 'https://docs.aws.amazon.com/general/latest/gr/maintenance_services.html' } }],
    ['AWS Snow Family', 'Snowball Edge untuk transfer fisik lama. Pelanggan baru tidak bisa memesannya. Untuk transfer online, pertimbangkan DataSync.', 'Snowball Edge, offline transfer', '3, 4', { status: { type: 'shutdown', date: '2025-11-12', note: { en: 'New customers cannot order Snowball Edge. AWS lists an end of support date, but the product guide says existing customers are unaffected.', id: 'Pelanggan baru tidak bisa memesan Snowball Edge. Daftar lifecycle AWS mencatat akhir dukungan, tetapi panduan produk menyebut pelanggan lama tidak terdampak.' }, url: 'https://docs.aws.amazon.com/general/latest/gr/full_shutdown_services.html' } }],

    ['Management and governance'],
    ['AWS Organizations', 'Kelola banyak akun AWS terpusat: Organizational Units (OU), Consolidated Billing (diskon volume), dan Service Control Policies (SCPs)', 'multi-account structure, Consolidated Billing, OUs, SCPs', '1, 4'],
    ['AWS Control Tower', 'Menyiapkan dan mengelola multi-account landing zone lengkap dengan guardrails preventif/detektif dan Account Factory', 'multi-account landing zone, automated guardrails, Account Factory', '1'],
    ['AWS CloudFormation', 'Infrastructure as Code (IaC) native AWS untuk deployment repeatable, immutable infrastructure, dan StackSets lintas akun/Region', 'IaC templates, repeatable architecture, StackSets multi-account', '2, 3'],
    ['AWS Systems Manager', 'Pusat manajemen operasional: Session Manager (akses EC2 tanpa SSH/bastion), Parameter Store, Patch Manager, Run Command, dan Automation', 'Session Manager no SSH/bastion, Parameter Store, Patch Manager', '1, 2'],
    ['Amazon CloudWatch', 'Metrik, log, alarm, dashboard, dan pemicu Auto Scaling untuk visibilitas performa & kesehatan seluruh arsitektur', 'metrics, logs, alarms, Auto Scaling triggers', '2, 3'],
    ['AWS CloudTrail', 'Log audit seluruh panggilan API & aktivitas akun AWS untuk tata kelola, forensik keamanan, dan kepatuhan', 'API audit log, who did what, governance & compliance', '1'],
    ['AWS Config', 'Rekam riwayat konfigurasi resource, evaluasi kepatuhan terhadap aturan (Config Rules), dan picu remediasi otomatis', 'configuration history, compliance rules, detect non-compliant resources', '1'],
    ['AWS Compute Optimizer', 'Rekomendasi rightsizing berbasis ML untuk EC2, Auto Scaling, EBS, ECS, dan Lambda guna menghemat biaya & mencegah bottleneck', 'ML rightsizing recommendations, over/under-provisioned EC2/EBS/Lambda', '3, 4'],
    ['AWS Trusted Advisor', 'Pemeriksaan best practice otomatis untuk biaya (idle resource), keamanan (port terbuka/public S3), performa, fault tolerance, dan service quotas', 'best practice checks, idle resources, security alerts, quota limits', '1, 2, 4'],
    ['AWS Well-Architected Tool', 'Tinjau arsitektur workload secara sistematis terhadap 6 pilar AWS Well-Architected Framework dan dapatkan rencana perbaikan', 'architecture review against 6 Well-Architected pillars', '2, 4'],
    ['AWS Auto Scaling', 'Konfigurasi rencana scaling terpadu lintas layanan (EC2, ECS, DynamoDB, Aurora) untuk menjaga performa sekaligus efisiensi biaya', 'unified scaling plans across multiple AWS services', '2, 3, 4'],
    ['AWS Service Catalog', 'Katalog produk/template CloudFormation yang sudah disetujui tim IT/keamanan untuk self-service provisioning yang patuh aturan', 'approved IaC self-service catalog, governed provisioning', '1'],
    ['AWS License Manager', 'Kelola dan batasi pemakaian lisensi software (BYOL) seperti Oracle/SQL Server/Windows di EC2 Dedicated Hosts maupun on-premises', 'track BYOL licenses, Dedicated Hosts license compliance', '4'],
    ['AWS Health Dashboard', 'Tampilan personal & publik status gangguan layanan AWS, pemeliharaan terjadwal (scheduled events), dan notifikasi berdampak ke akunmu', 'AWS service health, scheduled maintenance alerts, account-specific events', '2'],
    ['Amazon Managed Service for Prometheus (AMP)', 'Monitoring metrik kompatibel Prometheus terkelola penuh untuk container di Amazon ECS dan EKS', 'managed Prometheus metrics for containers/EKS', '2, 3'],
    ['Amazon Managed Grafana', 'Dasbor visualisasi interaktif terkelola untuk menggabungkan metrik dari CloudWatch, AMP, X-Ray, dan sumber data lainnya', 'managed Grafana dashboards, multi-source observability', '2, 3'],
    ['AWS CLI & AWS Management Console', 'Antarmuka command-line untuk skrip otomasi/API dan antarmuka web untuk pengelolaan visual resource AWS', 'CLI scripting automation, web console management', '1, 2'],
    ['AWS Proton', 'Alat pengelolaan template deployment container/serverless.', 'legacy deployment template tool, shutdown, do not use for new designs', '2', { status: { type: 'shutdown', date: '2026-10-07', note: { en: 'Support has ended.', id: 'Dukungan sudah berakhir.' }, url: 'https://docs.aws.amazon.com/general/latest/gr/full_shutdown_services.html' } }],

    ['Front-end web, mobile & developer tools'],
    ['Amazon API Gateway', 'Buat, amankan, cache, dan throttle REST, HTTP, dan WebSocket API secara serverless di depan Lambda, ECS, atau backend HTTP', 'serverless REST/HTTP/WebSocket API, throttling, usage plans, API caching', '1, 2, 3, 4'],
    ['AWS Amplify', 'Platform hosting web statis/SSR, CI/CD, dan integrasi backend cepat (Cognito, AppSync) untuk aplikasi web & mobile', 'full-stack web/mobile hosting, fast front-end CI/CD', '2'],
    ['AWS Device Farm', 'Pengujian aplikasi mobile & web secara otomatis/interaktif di perangkat fisik nyata yang di-host di cloud AWS', 'test mobile/web apps on real physical devices', '2'],
    ['AWS End User Messaging', 'Layanan terkelola untuk mengirim pesan SMS, suara (voice), dan push notification aplikasi ke pengguna akhir', 'SMS, voice, mobile push notifications (penerus messaging Pinpoint)', '2'],
    ['Amazon Pinpoint', 'Komunikasi & analitik keterlibatan pelanggan.', 'legacy customer engagement, EOS Oct 2026, use End User Messaging', '2', { status: { type: 'shutdown', date: '2026-10-30', note: { en: 'Support has ended.', id: 'Dukungan sudah berakhir.' }, url: 'https://docs.aws.amazon.com/general/latest/gr/full_shutdown_services.html' } }],
    ['AWS X-Ray', 'Distributed tracing untuk memetakan service map, melacak request lintas microservice/Lambda, dan menemukan sumber latensi', 'distributed tracing, service map, microservice latency bottlenecks', '2, 3'],

    ['Machine learning & media services'],
    ['Amazon SageMaker AI', 'Platform lengkap untuk membangun, melatih, dan men-deploy model machine learning kustom dalam skala besar (dulu Amazon SageMaker)', 'build/train/deploy custom ML models (sebelumnya Amazon SageMaker)', '3'],
    ['Amazon Comprehend', 'Layanan NLP terkelola untuk analisis sentimen, entitas, frasa kunci, bahasa, dan deteksi PII dari teks tanpa bangun model sendiri', 'NLP sentiment analysis, entities, text PII detection', '2'],
    ['Amazon Polly', 'Layanan text-to-speech (TTS) terkelola untuk mengubah teks menjadi suara alami dalam berbagai bahasa', 'text-to-speech, lifelike speech synthesis', '2'],
    ['Amazon Transcribe', 'Layanan speech-to-text (ASR) terkelola untuk mengubah rekaman audio/panggilan menjadi transkrip teks otomatis', 'speech-to-text, audio transcription, subtitles', '2'],
    ['Amazon Translate', 'Layanan terjemahan bahasa otomatis (neural machine translation) secara real-time maupun batch', 'language translation, multilingual localization', '2'],
    ['Amazon Rekognition', 'Analisis gambar dan video terkelola: deteksi objek, wajah, teks di gambar, dan moderasi konten tidak pantas', 'image/video analysis, facial detection, content moderation', '2'],
    ['Amazon Textract', 'Ekstraksi otomatis teks, formulir (key-value), dan tabel dari dokumen pindaian (PDF/gambar) melampaui OCR biasa', 'extract text/forms/tables from scanned PDFs and invoices', '2'],
    ['Amazon Lex', 'Membangun chatbot percakapan teks dan suara (NLU) terkelola untuk layanan pelanggan atau aplikasi', 'conversational chatbot, voice/text NLU interface', '2'],
    ['Amazon Kendra', 'Mesin pencarian enterprise cerdas berbasis ML untuk mencari jawaban akurat di dalam dokumen internal perusahaan', 'intelligent enterprise search, natural language document search', '2, 3', { status: { type: 'maintenance', note: { en: 'Closed to new customers.', id: 'Tidak menerima pelanggan baru.' }, url: 'https://docs.aws.amazon.com/general/latest/gr/maintenance_services.html' } }],
    ['Amazon Fraud Detector', 'Layanan ML terkelola untuk mendeteksi aktivitas penipuan online seperti akun palsu dan transaksi mencurigakan', 'online fraud detection, suspicious transactions', '2', { status: { type: 'maintenance', note: { en: 'Closed to new customers.', id: 'Tidak menerima pelanggan baru.' }, url: 'https://docs.aws.amazon.com/general/latest/gr/maintenance_services.html' } }],
    ['Amazon Forecast', 'Layanan prediksi deret waktu.', 'legacy time-series forecasting, closed July 2024, use SageMaker AI', '3', { status: { type: 'maintenance', note: { en: 'Closed to new customers.', id: 'Tidak menerima pelanggan baru.' }, url: 'https://docs.aws.amazon.com/general/latest/gr/maintenance_services.html' } }],
    ['Amazon Elastic Transcoder', 'Layanan transcoding media lama.', 'discontinued Nov 2025, use AWS Elemental MediaConvert', '3', { status: { type: 'shutdown', date: '2025-11-13', note: { en: 'Support has ended.', id: 'Dukungan sudah berakhir.' }, url: 'https://docs.aws.amazon.com/general/latest/gr/full_shutdown_services.html' } }],
    ['Amazon Kinesis Video Streams', 'Streaming video aman dari jutaan perangkat/kamera ke AWS untuk pemutaran, penyimpanan, dan analitik ML real-time', 'live video streaming from cameras/IoT for playback & ML', '3']
  ],
  resources: [
    { id: 'saa-res-01', type: 'Resmi', title: 'Panduan ujian SAA-C03', tasks: 'Semua bab', why: 'Cek format soal, bobot domain dan skor kelulusan.', url: 'https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/solutions-architect-associate-03.html' },
    { id: 'saa-res-02', type: 'Resmi', title: 'Layanan dalam cakupan SAA-C03', tasks: 'Semua bab', why: 'Tandai layanan yang belum kamu kenal, lalu cocokkan dengan statusnya di kamus.', url: 'https://docs.aws.amazon.com/aws-certification/latest/solutions-architect-associate-03/saa-03-in-scope-services.html' },
    { id: 'saa-res-03', type: 'Latihan', title: 'AWS Skill Builder · bagian gratis', tasks: 'Semua bab', why: 'Masuk dengan akun gratis dan pilih Official Practice Question Set yang gratis. Lewati ujian latihan berbayar.', url: 'https://skillbuilder.aws/category/exam-prep/solutions-architect-associate-SAA-C03' },
    { id: 'saa-res-04', type: 'Latihan', title: 'Contoh soal resmi AWS (PDF)', tasks: 'Semua bab', why: 'Latih cara menyaring syarat utama dan menghitung jumlah jawaban yang diminta.', url: 'https://d1.awsstatic.com/training-and-certification/docs-sa-assoc/AWS-Certified-Solutions-Architect-Associate_Sample-Questions.pdf' },
    { id: 'saa-res-05', type: 'Resmi', title: 'AWS Well-Architected Framework', tasks: 'Semua bab', why: 'Pakai pilar keamanan, keandalan, performa dan biaya untuk menilai satu rancangan.', url: 'https://docs.aws.amazon.com/wellarchitected/latest/framework/framework.html' },
    { id: 'saa-res-06', type: 'Dokumentasi', title: 'Evaluasi policy IAM', tasks: '1.1', why: 'Ikuti keputusan saat izin grup bertemu deny di bucket.', url: 'https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_evaluation-logic.html' },
    { id: 'saa-res-07', type: 'Whitepaper', title: 'Jaringan multi-VPC', tasks: '1.2, 3.4', why: 'Gambar rute antar-VPC dan tentukan lokasi inspeksi.', url: 'https://docs.aws.amazon.com/whitepapers/latest/building-scalable-secure-multi-vpc-network-infrastructure/welcome.html' },
    { id: 'saa-res-08', type: 'Panduan', title: 'SNS, SQS atau EventBridge', tasks: '2.1', why: 'Bedakan antrean worker, fan-out dan routing event.', url: 'https://docs.aws.amazon.com/decision-guides/latest/decision-guides/sns-or-sqs-or-eventbridge.html' },
    { id: 'saa-res-09', type: 'Panduan', title: 'Fargate atau Lambda', tasks: '2.1, 3.2', why: 'Bandingkan durasi kerja dan kebutuhan pengelolaan container.', url: 'https://docs.aws.amazon.com/decision-guides/latest/decision-guides/fargate-or-lambda.html' },
    { id: 'saa-res-10', type: 'Whitepaper', title: 'Pilihan disaster recovery', tasks: '2.2', why: 'Urutkan strategi berdasarkan komponen yang sudah aktif sebelum gangguan.', url: 'https://docs.aws.amazon.com/whitepapers/latest/disaster-recovery-workloads-on-aws/disaster-recovery-options-in-the-cloud.html' },
    { id: 'saa-res-11', type: 'Panduan', title: 'Memilih storage AWS', tasks: '3.1, 4.1', why: 'Tentukan apakah aplikasi butuh file, objek atau disk blok.', url: 'https://docs.aws.amazon.com/decision-guides/latest/decision-guides/choosing-aws-storage-service.html' },
    { id: 'saa-res-12', type: 'Panduan', title: 'Memilih database AWS', tasks: '3.3, 4.3', why: 'Cocokkan pola baca dan tulis dengan mesin database.', url: 'https://docs.aws.amazon.com/decision-guides/latest/decision-guides/databases-on-aws-how-to-choose.html' },
    { id: 'saa-res-13', type: 'Resmi', title: 'AWS Architecture Center', tasks: 'Semua bab', why: 'Ikuti aliran satu permintaan di diagram referensi dan cari titik kegagalan.', url: 'https://aws.amazon.com/architecture/' },
    { id: 'saa-res-14', type: 'Lab', title: 'AWS Well-Architected Labs · bacaan gratis', tasks: 'Semua bab', why: 'Baca diagram dan langkahnya saja. Menjalankan resource AWS bisa menimbulkan biaya.', url: 'https://wellarchitectedlabs.com/' },
    { id: 'saa-res-15', type: 'Dokumentasi', title: 'Cost allocation tags', tasks: '4.1', why: 'Periksa langkah setelah memasang tag agar biaya bisa dikelompokkan.', url: 'https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/cost-alloc-tags.html' },
    { id: 'saa-res-16', type: 'Dokumentasi', title: 'Jenis Savings Plans', tasks: '4.2', why: 'Cek jenis komitmen saat beban berganti famili atau layanan.', url: 'https://docs.aws.amazon.com/savingsplans/latest/userguide/plan-types.html' },
    { id: 'saa-res-17', type: 'Resmi', title: 'Perubahan status layanan AWS', tasks: 'Semua bab', why: 'Bedakan maintenance, sunset dan layanan yang sudah berhenti.', url: 'https://docs.aws.amazon.com/general/latest/gr/service-lifecycle.html' },
    { id: 'saa-res-18', type: 'Dokumentasi', title: 'Catatan untuk pengguna Snowball Edge', tasks: '3.5', why: 'Baca catatan pelanggan lama sebelum membandingkan dengan daftar akhir dukungan AWS.', url: 'https://docs.aws.amazon.com/snowball/latest/developer-guide/whatisedge.html' }
  ],
  questions: []
};
