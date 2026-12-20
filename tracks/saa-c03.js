/* Data materi AWS Certified Solutions Architect - Associate (SAA-C03)
   Selaras dengan exam-topics-saa-c03.md (4 domain, task 1.1–4.4, dan kamus layanan). */
window.TRACK_SAA = {
  code: 'SAA-C03',
  name: 'AWS Certified Solutions Architect - Associate',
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
            '<b>Shared Responsibility Model &amp; Global Infrastructure</b>: AWS mengamankan <i>Security OF the Cloud</i> (data center fisik, hardware, jaringan global, Region, Availability Zone, hypervisor); pelanggan mengamankan <i>Security IN the Cloud</i> (data, enkripsi, IAM, konfigurasi jaringan/OS tamu). Gunakan Region &amp; AZ sesuai kebutuhan isolasi dan kepatuhan residensi data.',
            '<b>Root User &amp; IAM Best Practices</b>: lindungi root user dengan <b>MFA</b>, jangan buat root access keys, dan jangan pakai root untuk kerja harian. Terapkan <b>principle of least privilege</b>, gunakan <b>IAM Groups</b> untuk mengelompokkan izin user, serta utamakan <b>IAM Roles</b> (kredensial sementara) untuk EC2, Lambda, dan akses lintas akun. Dalam evaluasi kebijakan IAM, <b>Explicit Deny selalu menang</b> atas Allow mana pun.',
            '<b>Akses lintas akun &amp; Role-Based Access</b>: gunakan <b>AWS STS AssumeRole</b> (role switching / cross-account IAM role dengan trust policy) agar user atau workload di Akun A bisa mengakses resource di Akun B secara sementara tanpa berbagi access key permanen.',
            '<b>Strategi multi-akun</b>: kelompokkan akun per environment/tim memakai <b>AWS Organizations</b> dan siapkan landing zone cepat dengan <b>AWS Control Tower</b>. Pasang <b>Service Control Policies (SCPs)</b> di level OU/akun sebagai batas maksimum izin — ingat: <b>SCP tidak pernah memberikan izin</b> (tetap butuh IAM Allow) dan <b>tidak memengaruhi Management Account</b>.',
            '<b>Resource-based policies vs IAM Roles</b>: pakai <b>resource-based policy</b> (mis. S3 bucket policy, SQS/SNS policy, KMS key policy, Lambda policy) saat ingin mengatur siapa yang boleh mengakses satu resource tertentu secara langsung (termasuk lintas akun tanpa role switching), dan pakai IAM Role jika pemanggil perlu mengganti konteks akun/izin.',
            '<b>Federasi Workforce &amp; Directory Service</b>: pakai <b>AWS IAM Identity Center</b> untuk SSO terpusat tim internal lintas akun AWS &amp; aplikasi bisnis. Untuk integrasi Active Directory: <b>AD Connector</b> bertindak sebagai proxy yang meneruskan autentikasi ke AD on-premises (tidak menyimpan data user di AWS); <b>AWS Managed Microsoft AD</b> menjalankan domain AD penuh terkelola di AWS (mendukung trust dua arah dengan AD on-premises dan fitur AD native).'
          ],
          k: [
            ['explicit deny vs allow in IAM', '→ Explicit Deny selalu menang'],
            ['restrict actions across member accounts', '→ SCP (tidak memberi izin, skip management account)'],
            ['temporary cross-account access', '→ AWS STS AssumeRole (cross-account IAM role)'],
            ['centralized SSO for workforce across accounts', '→ AWS IAM Identity Center'],
            ['proxy auth to on-prem AD without storing users in AWS', '→ AD Connector'],
            ['managed native AD in AWS with forest trust', '→ AWS Managed Microsoft AD'],
            ['grant cross-account access directly on S3/SQS/KMS', '→ Resource-based policy']
          ],
          s: ['AWS IAM', 'AWS STS', 'AWS Organizations', 'Service Control Policies (SCPs)', 'AWS Control Tower', 'AWS IAM Identity Center', 'AWS Directory Service']
        },
        {
          c: '1.2',
          t: 'Desain workload dan aplikasi yang aman',
          d: 'Segmentasi VPC, kontrol trafik jaringan, proteksi ancaman eksternal (DDoS, SQLi), autentikasi aplikasi, dan koneksi hybrid aman.',
          p: [
            '<b>Segmentasi VPC &amp; kontrol trafik</b>: pisahkan workload ke <b>public subnet</b> (punya rute ke Internet Gateway — taruh ALB/NAT Gateway di sini) dan <b>private subnet</b> (taruh EC2 aplikasi &amp; database di sini, keluar internet IPv4 lewat <b>NAT Gateway</b>, atau akses admin tanpa SSH/bastion memakai <b>SSM Session Manager</b>). Bedakan <b>Security Groups</b> (level ENI, <b>stateful</b>, hanya Allow, bisa mereferensikan SG lain) vs <b>Network ACLs (NACLs)</b> (level subnet, <b>stateless</b>, mendukung Allow &amp; Deny bernomor, wajib buka <i>ephemeral ports</i> untuk return traffic).',
            '<b>AWS Service Endpoints</b>: akses layanan AWS secara privat tanpa keluar ke internet publik. <b>Gateway VPC Endpoints</b> hanya ada untuk <b>Amazon S3 dan Amazon DynamoDB</b> dan <b>gratis</b> (lewat route table). <b>Interface VPC Endpoints (AWS PrivateLink)</b> memakai ENI privat untuk layanan AWS lain maupun layanan internal/SaaS lintas VPC, dan <b>berbayar</b> per jam + per GB.',
            '<b>Autentikasi aplikasi &amp; rahasia</b>: untuk pengguna aplikasi web/mobile, gunakan <b>Amazon Cognito</b> — bedakan <b>User Pools</b> (direktori autentikasi sign-up/sign-in, OIDC/SAML, menghasilkan JWT) vs <b>Identity Pools</b> (menukar token identitas menjadi kredensial AWS sementara agar user bisa langsung mengakses S3/DynamoDB). Simpan password DB &amp; API key di <b>AWS Secrets Manager</b> (mendukung rotasi otomatis bawaan) atau konfigurasi/parameter terenkripsi di <b>SSM Parameter Store</b>.',
            '<b>Proteksi ancaman eksternal &amp; edge</b>: lindungi aplikasi dari <b>SQL injection, XSS, bot, dan flood HTTP</b> memakai <b>AWS WAF (Layer 7)</b> di CloudFront/ALB/API Gateway. Untuk proteksi <b>DDoS</b>, <b>AWS Shield Standard</b> aktif gratis otomatis (L3/L4), sedangkan <b>AWS Shield Advanced</b> menambah proteksi lanjutan, akses 24/7 SRT, dan proteksi biaya scaling akibat DDoS. Gunakan <b>AWS Firewall Manager</b> untuk mengelola aturan WAF/Shield/SG/Network Firewall lintas akun, dan <b>AWS Network Firewall</b> untuk inspeksi paket stateful &amp; IDS/IPS tingkat VPC. Kunci bucket S3 di belakang CloudFront memakai <b>Origin Access Control (OAC)</b> (pengganti OAI).',
            '<b>Deteksi ancaman &amp; keamanan koneksi eksternal</b>: aktifkan <b>Amazon GuardDuty</b> (deteksi ancaman berbasis ML dari CloudTrail, VPC Flow Logs, DNS), <b>Amazon Macie</b> (temukan PII di S3), <b>Amazon Inspector</b> (scan CVE), dan <b>AWS Security Hub</b> (agregasi temuan). Untuk koneksi hybrid terenkripsi: pakai <b>AWS Site-to-Site VPN</b> (IPsec cepat lewat internet), <b>AWS Client VPN</b> (user remote), atau <b>AWS Direct Connect</b> (jalur privat khusus — <b>tidak terenkripsi secara default</b>, jadi tambahkan <b>IPsec VPN di atas Direct Connect</b> atau <b>MACsec</b> pada port yang mendukung).'
          ],
          k: [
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
          s: ['Amazon VPC', 'Security Groups', 'Network ACLs', 'NAT Gateways', 'VPC Endpoints', 'AWS PrivateLink', 'Amazon Cognito', 'AWS Secrets Manager', 'AWS WAF', 'AWS Shield', 'AWS Network Firewall', 'AWS Firewall Manager', 'Amazon GuardDuty', 'Amazon Macie', 'AWS Site-to-Site VPN', 'AWS Direct Connect']
        },
        {
          c: '1.3',
          t: 'Menentukan kontrol keamanan data yang tepat',
          d: 'Enkripsi at rest & in transit, kebijakan kunci KMS/CloudHSM, klasifikasi & retensi data, serta backup & replikasi.',
          p: [
            '<b>Enkripsi at rest &amp; S3 Encryption</b>: seluruh objek baru di Amazon S3 terenkripsi otomatis dengan <b>SSE-S3</b> sebagai default (kunci dikelola S3). Pilih <b>SSE-KMS</b> bila butuh jejak audit pemakaian kunci di CloudTrail dan kontrol izin lewat KMS Key Policy; <b>DSSE-KMS</b> (Dual-Layer Server-Side Encryption) untuk dua lapis enkripsi terpisah bagi kepatuhan ketat; atau <b>SSE-C</b> bila pelanggan mengelola kunci enkripsi sendiri di luar AWS dan mengirimkannya di setiap request HTTPS. Enkripsi juga volume <b>EBS, RDS/Aurora, EFS, dan DynamoDB</b> dengan AWS KMS.',
            '<b>Manajemen kunci: AWS KMS vs AWS CloudHSM</b>: <b>AWS KMS</b> adalah layanan multi-tenant terkelola dengan <b>KMS Key Policies</b> (dokumen utama pengendali akses kunci) dan mendukung <b>KMS Multi-Region Keys</b> (kunci yang dapat direplikasi antar Region agar data terenkripsi di Region A bisa didekripsi di Region B tanpa re-encrypt). Pilih <b>AWS CloudHSM</b> jika regulasi mewajibkan <b>dedicated single-tenant hardware HSM</b> yang dikelola langsung oleh pelanggan (FIPS 140-2/3 Level 3).',
            '<b>Enkripsi in transit &amp; sertifikat TLS</b>: gunakan <b>AWS Certificate Manager (ACM)</b> untuk menerbitkan dan memperpanjang sertifikat SSL/TLS secara otomatis (pakai <b>DNS validation</b> agar auto-renew mulus). <b>Penting: sertifikat ACM untuk Amazon CloudFront WAJIB dibuat/diimpor di Region <code>us-east-1</code></b>. Paksa koneksi HTTPS ke S3 lewat bucket policy condition <code>aws:SecureTransport: false → Deny</code>.',
            '<b>Rotasi kunci &amp; kepatuhan</b>: aktifkan rotasi kunci otomatis di KMS Customer Managed Keys (bisa diatur periodenya) dan gunakan <b>AWS Artifact</b> (unduh laporan SOC/ISO/PCI, BAA) serta <b>AWS Audit Manager</b> untuk bukti audit. Gunakan <b>AWS Config</b> dan <b>AWS CloudTrail</b> untuk memantau kepatuhan dan jejak akses data.',
            '<b>Klasifikasi, retensi, backup &amp; recovery data</b>: temukan data PII sensitif di S3 secara otomatis dengan <b>Amazon Macie</b>. Lindungi data dari penghapusan/penimpaan dengan <b>S3 Versioning</b>, <b>MFA Delete</b>, dan <b>S3 Object Lock (WORM)</b> (mode <i>Governance</i> vs <i>Compliance</i> — bahkan root tidak bisa menghapus sebelum masa retensi habis). Terapkan <b>S3 Lifecycle policies</b> untuk retensi &amp; arsip, <b>S3 Replication (CRR/SRR)</b> untuk salinan lintas/sesama Region, serta <b>AWS Backup</b> (dengan <b>Vault Lock</b>) untuk backup terpusat lintas layanan.'
          ],
          k: [
            ['default S3 encryption vs audit key usage', '→ SSE-S3 (default) vs SSE-KMS'],
            ['two independent layers of S3 encryption', '→ DSSE-KMS'],
            ['customer supplies key on every request', '→ SSE-C'],
            ['decrypt replicated data in another Region without re-encrypting', '→ KMS Multi-Region Keys'],
            ['single-tenant dedicated customer-managed HSM', '→ AWS CloudHSM'],
            ['TLS certificate for CloudFront', '→ ACM di us-east-1'],
            ['enforce HTTPS-only access to S3 bucket', '→ Bucket policy Deny aws:SecureTransport=false'],
            ['WORM compliance / prevent even root deletion', '→ S3 Object Lock (Compliance mode) / Backup Vault Lock'],
            ['discover PII / sensitive data in S3', '→ Amazon Macie']
          ],
          s: ['AWS KMS', 'AWS CloudHSM', 'AWS Certificate Manager (ACM)', 'Amazon S3', 'S3 Object Lock', 'Amazon Macie', 'AWS Backup', 'AWS Config', 'AWS CloudTrail', 'AWS Artifact', 'AWS Audit Manager']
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
            ['Compute Stateless', 'Lambda (≤15 mnt) · ECS/EKS (Fargate / EC2) · ASG'],
            ['State & Cache', 'ElastiCache (session/cache) · DynamoDB · RDS/Aurora']
          ],
          lp: '<b>Pola favorit ujian:</b> <b>SNS fan-out ke beberapa SQS queue</b> dipakai saat satu event harus diproses independen oleh banyak microservice sekaligus.'
        },
        {
          t: 'Tangga Disaster Recovery (RTO/RPO turun ↔ biaya naik)',
          s: [
            ['Backup & Restore', 'RTO/RPO jam; termurah, restore dari S3/AWS Backup'],
            ['Pilot Light', 'RTO/RPO puluhan menit; data/DB replikasi aktif, compute mati'],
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
            '<b>Stateless Microservices &amp; Multi-Tier</b>: pisahkan lapisan presentasi, aplikasi, dan data agar bisa <b>horizontal scaling</b> (scale out/in lewat Auto Scaling Group, lebih tahan gagal daripada <i>vertical scaling</i>). Buat tier web/app <b>stateless</b> dengan memindahkan sesi pengguna ke <b>Amazon ElastiCache</b> atau <b>Amazon DynamoDB</b>, dan file media ke <b>Amazon S3</b> atau <b>EFS</b>.',
            '<b>Queuing &amp; Messaging (Loose Coupling)</b>: gunakan <b>Amazon SQS</b> untuk meredam lonjakan beban dan memisahkan produser dari konsumer. Bedakan <b>SQS Standard</b> (throughput hampir tak terbatas, <i>at-least-once</i>, urutan best-effort) vs <b>SQS FIFO</b> (urutan ketat <i>first-in-first-out</i> &amp; <i>exactly-once</i>, ada batas throughput default tanpa <i>high throughput mode</i>). Atur <b>Visibility Timeout</b> lebih besar dari waktu proses worker dan pasang <b>Dead-Letter Queue (DLQ)</b> untuk pesan gagal berulang. Gunakan <b>Amazon SNS fan-out ke beberapa SQS</b> untuk distribusi 1-ke-banyak, <b>Amazon EventBridge</b> untuk routing event berbasis aturan (AWS, kustom, SaaS), dan <b>Amazon MQ</b> jika aplikasi legacy wajib memakai protokol broker standar (JMS, AMQP, MQTT).',
            '<b>API, Workflow &amp; Serverless</b>: ekspos API terkelola memakai <b>Amazon API Gateway</b> (REST/HTTP/WebSocket, throttling, caching) atau <b>AWS AppSync</b> (GraphQL). Orkestrasi alur multi-langkah dengan <b>AWS Step Functions</b> — bedakan <b>Standard</b> (hingga 1 tahun, audit penuh, <i>exactly-once</i>) vs <b>Express</b> (hingga 5 menit, volume tinggi/event streaming, <i>at-least-once</i>). Untuk komputasi tanpa server, kuasai batas <b>AWS Lambda</b>: timeout maks <b>15 menit</b>, memori hingga <b>10.240 MB</b> (CPU ikut naik proporsional dengan memori), <code>/tmp</code> hingga <b>10 GB</b>, serta beda <b>Reserved Concurrency</b> (batas maksimum &amp; jaminan kapasitas) vs <b>Provisioned Concurrency</b> (menghilangkan <i>cold start</i>).',
            '<b>Containers (ECS / EKS / Fargate)</b>: kemas aplikasi ke container (simpan di <b>Amazon ECR</b>) dan jalankan di <b>Amazon ECS</b> (native AWS, paling sederhana) atau <b>Amazon EKS</b> (Kubernetes standar). Pilih <b>AWS Fargate launch type</b> untuk beban operasional minimal tanpa urus server EC2, atau <b>EC2 launch type</b> bila butuh kontrol OS, GPU/instance khusus, atau optimasi biaya penuh.',
            '<b>Caching, Edge, Read Replicas &amp; Managed Services</b>: percepat konten &amp; API lewat <b>Amazon CloudFront</b> (CDN edge) atau <b>AWS Global Accelerator</b>, serta cache DB dengan <b>ElastiCache</b> / <b>DynamoDB DAX</b>. Gunakan <b>RDS/Aurora Read Replicas</b> untuk memecah beban baca berat. Pakai layanan terkelola khusus sesuai kebutuhan (<i>purpose-built</i>) seperti <b>AWS Transfer Family</b> (SFTP/FTPS/FTP langsung ke S3/EFS), <b>AWS Secrets Manager</b>, serta pilih tipe storage tepat (Object = S3, File = EFS/FSx, Block = EBS).'
          ],
          k: [
            ['decouple microservices / absorb traffic spikes', '→ Amazon SQS (Standard vs FIFO + DLQ)'],
            ['strict message ordering & exactly-once', '→ SQS FIFO (cek batas throughput / high throughput mode)'],
            ['send one event to multiple independent queues', '→ SNS fan-out to SQS'],
            ['route events from AWS/SaaS by JSON rules', '→ Amazon EventBridge'],
            ['legacy app using JMS / AMQP / MQTT broker', '→ Amazon MQ'],
            ['stateful long workflow vs high-volume <5 min workflow', '→ Step Functions Standard vs Express'],
            ['eliminate Lambda cold starts', '→ Lambda Provisioned Concurrency'],
            ['run containers with least operational overhead', '→ ECS/EKS on AWS Fargate'],
            ['make web tier stateless across Auto Scaling', '→ simpan session di ElastiCache / DynamoDB'],
            ['managed SFTP directly to S3 or EFS', '→ AWS Transfer Family']
          ],
          s: ['Amazon SQS', 'Amazon SNS', 'Amazon EventBridge', 'Amazon MQ', 'AWS Step Functions', 'Amazon API Gateway', 'AWS Lambda', 'Amazon ECS', 'Amazon EKS', 'AWS Fargate', 'Amazon CloudFront', 'Amazon ElastiCache', 'AWS Transfer Family']
        },
        {
          c: '2.2',
          t: 'Desain arsitektur High Availability & Fault Tolerant',
          d: 'Menghilangkan single point of failure lintas AZ/Region, memilih strategi Disaster Recovery (RTO/RPO), dan meningkatkan reliabilitas aplikasi legacy.',
          p: [
            '<b>Eliminasi Single Point of Failure (Multi-AZ)</b>: sebarkan EC2 di beberapa Availability Zone dengan <b>Auto Scaling Group</b> di belakang <b>Elastic Load Balancer (ALB/NLB)</b> dan aktifkan <b>ELB Health Checks</b>. Pasang <b>NAT Gateway di setiap AZ</b> (bukan satu NAT bersama) agar kegagalan 1 AZ tidak memutus akses keluar AZ lain. Untuk database relasional, aktifkan <b>RDS Multi-AZ</b> (replikasi sinkron ke standby untuk failover otomatis) atau <b>Amazon Aurora</b> (6 salinan data otomatis di 3 AZ). Tambahkan <b>Amazon RDS Proxy</b> untuk connection pooling dan mempercepat waktu failover.',
            '<b>Multi-Region Failover &amp; DNS</b>: gunakan <b>Amazon Route 53</b> dengan <b>Health Checks</b> dan <b>Failover routing</b> (Active-Passive) atau <b>Latency / Geoproximity / Weighted routing</b> (Active-Active), serta <b>AWS Global Accelerator</b> untuk failover lintas Region instan tanpa tertahan TTL DNS. Replikasi data lintas Region memakai <b>S3 Cross-Region Replication (CRR)</b>, <b>Aurora Global Database</b> (RPO &lt; 1 detik, promote &lt; 1 menit), <b>RDS Cross-Region Read Replicas</b>, atau <b>DynamoDB Global Tables</b> (active-active multi-Region).',
            '<b>Immutable Infrastructure, Quotas &amp; Visibility</b>: terapkan <b>immutable infrastructure</b> (Golden AMI via EC2 Image Builder + Launch Template + CloudFormation) sehingga saat ada masalah cukup ganti instance baru alih-alih patching manual. Cek dan naikkan <b>Service Quotas</b> di Region standby agar failover tidak gagal karena batas kuota/throttling. Pantau alur request lintas microservice dengan <b>AWS X-Ray</b> (distributed tracing) dan <b>CloudWatch</b>.',
            '<b>Reliabilitas aplikasi legacy (tanpa ubah kode) &amp; Purpose-Built AI</b>: untuk aplikasi monolithic/legacy yang tidak bisa dimodifikasi kodenya, gunakan <b>EC2 Auto Recovery</b> atau <b>ASG dengan min=1/max=1</b> di beberapa AZ + penyimpanan bersama <b>EFS/FSx</b>, <b>RDS Multi-AZ</b>, <b>AWS Storage Gateway</b>, atau <b>Route 53 health check</b>. Manfaatkan juga layanan AI terkelola (seperti <b>Amazon Comprehend</b> untuk analisis teks dan <b>Amazon Polly</b> untuk text-to-speech) agar tim tidak perlu mengelola infrastruktur ML sendiri.',
            '<b>Tabel Keputusan Disaster Recovery (DR):</b><div class="scroll"><table class="stack"><thead><tr><th>Strategi DR</th><th>RTO / RPO Umum</th><th>Biaya &amp; Cara Kerja</th><th>Kapan Dipilih</th></tr></thead><tbody><tr><td data-l="Strategi DR">Backup &amp; Restore</td><td data-l="RTO / RPO Umum">RTO: jam · RPO: jam</td><td data-l="Biaya &amp; Cara Kerja">Termurah; simpan backup/snapshot di S3 / AWS Backup lintas Region, lalu bangun ulang infra saat bencana</td><td data-l="Kapan Dipilih">Workload prioritas rendah / non-kritis yang toleran downtime beberapa jam</td></tr><tr><td data-l="Strategi DR">Pilot Light</td><td data-l="RTO / RPO Umum">RTO: 10–30+ mnt · RPO: menit</td><td data-l="Biaya &amp; Cara Kerja">Hemat; data/DB aktif direplikasi (mis. RDS replica / Aurora Global), server compute mati dan baru dinyalakan saat DR</td><td data-l="Kapan Dipilih">Keseimbangan biaya hemat dan kehilangan data minimal</td></tr><tr><td data-l="Strategi DR">Warm Standby</td><td data-l="RTO / RPO Umum">RTO: menit · RPO: detik–mnt</td><td data-l="Biaya &amp; Cara Kerja">Menengah; versi skala kecil dari stack penuh selalu menyala di Region DR, tinggal scale-out cepat</td><td data-l="Kapan Dipilih">Aplikasi bisnis penting yang butuh pemulihan cepat dalam hitungan menit</td></tr><tr><td data-l="Strategi DR">Multi-Site Active-Active</td><td data-l="RTO / RPO Umum">RTO: ~0 · RPO: ~0</td><td data-l="Biaya &amp; Cara Kerja">Termahal; semua Region aktif melayani traffic produksi penuh (Route 53 + DynamoDB Global Tables / Aurora Global)</td><td data-l="Kapan Dipilih">Sistem mission-critical yang tidak boleh downtime sama sekali</td></tr></tbody></table></div>'
          ],
          k: [
            ['no single point of failure across AZs', '→ Multi-AZ ASG + ELB + NAT GW per AZ + RDS Multi-AZ'],
            ['connection pooling & faster RDS failover', '→ Amazon RDS Proxy'],
            ['multi-Region active-active NoSQL / SQL', '→ DynamoDB Global Tables / Aurora Global Database'],
            ['standby Region failover hits capacity limit', '→ naikkan AWS Service Quotas di standby Region'],
            ['trace latency across distributed microservices', '→ AWS X-Ray'],
            ['lowest-cost DR tolerating hours of downtime', '→ Backup & Restore'],
            ['DB replicated continuously, compute off until failover', '→ Pilot Light'],
            ['scaled-down full copy always running in DR Region', '→ Warm Standby'],
            ['near-zero RTO and RPO across Regions', '→ Multi-Site Active-Active'],
            ['highly available legacy app without code changes', '→ ASG (min/max=1) multi-AZ / EC2 Auto Recovery + EFS/FSx']
          ],
          s: ['Amazon Route 53', 'Elastic Load Balancing (ELB)', 'Amazon EC2 Auto Scaling', 'Amazon RDS', 'Amazon RDS Proxy', 'Amazon Aurora', 'Amazon DynamoDB', 'AWS Backup', 'AWS X-Ray', 'AWS CloudFormation', 'Amazon Comprehend', 'Amazon Polly']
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
            ['Query & BI', 'Amazon Athena (SQL serverless) · Redshift · Amazon Quick (QuickSight)']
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
            '<b>Amazon S3 &amp; Hybrid Storage</b>: optimalkan throughput S3 dengan <b>Multipart Upload</b> (wajib untuk objek &gt; 5 GB, disarankan &gt; 100 MB), <b>S3 Transfer Acceleration</b> (upload global lewat Edge Locations), dan penyebaran prefix. Untuk hybrid on-premises: <b>AWS Storage Gateway</b> (<b>S3 File Gateway</b> cache file lokal ke S3, <b>FSx File Gateway</b> cache FSx Windows, <b>Volume Gateway</b> iSCSI Cached/Stored, <b>Tape Gateway</b> VTL) vs <b>AWS DataSync</b> (transfer massal online cepat &amp; terjadwal ke S3/EFS/FSx) vs <b>AWS Transfer Family</b> (SFTP/FTPS/FTP terkelola).',
            '<b>Tabel Keputusan Storage AWS:</b><div class="scroll"><table class="stack"><thead><tr><th>Layanan</th><th>Tipe &amp; Cakupan</th><th>Kapan Dipilih</th></tr></thead><tbody><tr><td data-l="Layanan">Amazon S3</td><td data-l="Tipe &amp; Cakupan">Object · Regional (11 9s durability)</td><td data-l="Kapan Dipilih">Aset statis, data lake, backup, media, kapasitas tak terbatas via HTTP/API</td></tr><tr><td data-l="Layanan">Amazon EBS</td><td data-l="Tipe &amp; Cakupan">Block · Single-AZ (gp3, io2, st1, sc1)</td><td data-l="Kapan Dipilih">Disk OS/database pada EC2; io2 untuk IOPS tinggi, st1 untuk log/big data sekuensial</td></tr><tr><td data-l="Layanan">Amazon EFS</td><td data-l="Tipe &amp; Cakupan">File (NFS) · Multi-AZ elastis</td><td data-l="Kapan Dipilih">Shared Linux file system serentak untuk banyak EC2, ECS/Fargate, atau Lambda</td></tr><tr><td data-l="Layanan">Amazon FSx</td><td data-l="Tipe &amp; Cakupan">File · 4 varian khusus</td><td data-l="Kapan Dipilih">Windows SMB (Windows), HPC/ML + S3 (Lustre), multiprotokol (ONTAP), ZFS cepat (OpenZFS)</td></tr><tr><td data-l="Layanan">Storage Gateway</td><td data-l="Tipe &amp; Cakupan">Hybrid · Cache lokal on-prem</td><td data-l="Kapan Dipilih">Aplikasi on-prem butuh akses latensi rendah ke data di S3/FSx/iSCSI/Tape</td></tr></tbody></table></div>'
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
          s: ['Amazon S3', 'Amazon EBS', 'EC2 Instance Store', 'Amazon EFS', 'Amazon FSx', 'AWS Storage Gateway', 'AWS DataSync', 'AWS Transfer Family']
        },
        {
          c: '3.2',
          t: 'Desain solusi compute berperforma tinggi & elastis',
          d: 'Memilih layanan compute, famili EC2, konfigurasi Lambda/container, strategi scaling, dan komputasi edge/terdistribusi.',
          p: [
            '<b>Pemilihan layanan Compute</b>: <b>Amazon EC2</b> untuk kontrol penuh OS &amp; famili khusus (<b>C</b> = Compute Optimized, <b>M</b> = General Purpose, <b>R</b> = Memory Optimized, <b>I</b> = Storage/NVMe I/O Optimized, <b>P/G</b> = GPU/ML, <b>T</b> = Burstable). <b>AWS Lambda</b> untuk event-driven jangka pendek (maks <b>15 menit</b>, memori hingga <b>10.240 MB</b> di mana <b>CPU ikut bertambah proporsional dengan memori</b>, ruang <code>/tmp</code> hingga <b>10 GB</b>). <b>ECS/EKS on Fargate</b> untuk container serverless tanpa urus node vs <b>EC2 launch type</b> untuk kontrol penuh. <b>AWS Batch</b> untuk antrean job batch paralel skala besar (otomatis kelola EC2/Spot/Fargate) dan <b>Amazon EMR</b> untuk pemrosesan big data (Spark/Hadoop).',
            '<b>Auto Scaling &amp; Decoupling</b>: gunakan <b>EC2 Auto Scaling</b> (Target Tracking, Step, Scheduled, Predictive) dan <b>AWS Auto Scaling</b> untuk koordinasi lintas layanan. Pilih metrik scaling yang mencerminkan beban nyata — contoh klasik ujian: scale worker EC2 berdasarkan panjang antrean SQS (<code>ApproximateNumberOfMessagesVisible</code> atau <i>backlog per instance</i>), bukan CPU saja, agar komponen bisa scale independen.',
            '<b>Distributed &amp; Edge Computing</b>: untuk HPC latensi jaringan mikrodetik di dalam 1 AZ, gunakan <b>Cluster Placement Group</b> + <b>Enhanced Networking (ENA)</b> / <b>Elastic Fabric Adapter (EFA)</b>. Untuk memproses logika dekat pengguna global: <b>CloudFront Functions</b> (sub-ms, ringan untuk manipulasi header/URL) vs <b>Lambda@Edge</b> (logika lebih berat di Regional Edge Cache). Untuk latensi ultra-rendah dekat kota tertentu / jaringan 5G / data center lokal: <b>AWS Local Zones</b>, <b>AWS Wavelength</b>, dan <b>AWS Outposts</b>.'
          ],
          k: [
            ['speed up CPU-bound AWS Lambda function', '→ naikkan Lambda memory (CPU ikut naik, maks 10.240 MB)'],
            ['batch processing jobs > 15 minutes', '→ AWS Batch (bukan Lambda)'],
            ['scale EC2 workers based on queue depth', '→ Auto Scaling dengan metrik SQS backlog per instance'],
            ['HPC ultra-low network latency between EC2s', '→ Cluster Placement Group + ENA / EFA'],
            ['sub-millisecond URL rewrite at CloudFront edge', '→ CloudFront Functions (vs Lambda@Edge untuk logika kompleks)'],
            ['single-digit ms latency on 5G mobile network', '→ AWS Wavelength'],
            ['extend AWS compute to on-prem data center', '→ AWS Outposts']
          ],
          s: ['Amazon EC2', 'Amazon EC2 Auto Scaling', 'AWS Auto Scaling', 'AWS Lambda', 'Amazon ECS', 'Amazon EKS', 'AWS Fargate', 'AWS Batch', 'Amazon EMR', 'AWS Outposts', 'AWS Wavelength', 'Amazon CloudFront']
        },
        {
          c: '3.3',
          t: 'Menentukan solusi database berperforma tinggi',
          d: 'Memilih engine & tipe database yang tepat (SQL, NoSQL, in-memory, analytics), replikasi baca, caching, connection pooling, dan migrasi.',
          p: [
            '<b>Relational (RDS vs Aurora) &amp; Replikasi</b>: bedakan tegas <b>RDS Multi-AZ</b> (replikasi <b>sinkron</b> ke standby untuk High Availability &amp; failover, standby tidak menerima query baca) vs <b>RDS Read Replicas</b> (replikasi <b>asinkron</b> untuk offload beban baca berat, bisa lintas Region). <b>Amazon Aurora</b> menyimpan <b>6 salinan data di 3 AZ</b> otomatis, mendukung hingga <b>15 Aurora Replicas</b> dengan lag milidetik, <b>Aurora Global Database</b> (baca lokal cepat lintas Region &amp; DR &lt; 1 menit), dan <b>Aurora Serverless v2</b> (skala otomatis halus dalam detik). Pasang <b>Amazon RDS Proxy</b> untuk pooling koneksi dari aplikasi serverless (Lambda) agar DB tidak kehabisan koneksi.',
            '<b>NoSQL &amp; Purpose-Built Databases</b>: <b>Amazon DynamoDB</b> (key-value/document latensi milidetik tunggal di skala apa pun; mode <b>On-Demand</b> untuk lonjakan tak terduga vs <b>Provisioned + Auto Scaling</b> untuk beban stabil; mendukung <b>Global Tables</b> multi-Region active-active dan <b>PITR</b>). Layanan khusus lainnya: <b>Amazon DocumentDB</b> (MongoDB-compatible JSON), <b>Amazon Neptune</b> (graph/relasi kompleks), <b>Amazon Keyspaces</b> (Apache Cassandra), dan <b>Amazon Redshift</b> (data warehouse kolumnar OLAP).',
            '<b>Caching (ElastiCache vs DAX)</b>: gunakan <b>Amazon ElastiCache</b> untuk offload baca DB &amp; session store — pilih <b>Valkey / Redis OSS</b> bila butuh struktur data kompleks (sorted sets/leaderboard), persistensi, replikasi Multi-AZ, atau pub/sub; pilih <b>Memcached</b> bila hanya butuh cache key-value sederhana multithreaded tanpa persistensi. Untuk cache baca khusus DynamoDB dengan latensi <b>mikrodetik</b> tanpa ubah logika cache aplikasi, pakai <b>DynamoDB Accelerator (DAX)</b>.',
            '<b>Migrasi Database</b>: migrasi <b>homogeneous</b> (mis. MySQL → RDS MySQL) bisa langsung memakai <b>AWS DMS</b> atau alat native engine; migrasi <b>heterogeneous</b> (mis. Oracle → Aurora PostgreSQL) memakai <b>AWS Schema Conversion Tool (AWS SCT)</b> untuk konversi skema + <b>AWS DMS</b> untuk replikasi data berlanjut (CDC) dengan downtime minimal.',
            '<b>Tabel Keputusan Database AWS:</b><div class="scroll"><table class="stack"><thead><tr><th>Layanan</th><th>Model &amp; Kekuatan</th><th>Kapan Dipilih</th></tr></thead><tbody><tr><td data-l="Layanan">Amazon RDS</td><td data-l="Model &amp; Kekuatan">Relasional (MySQL, PG, Oracle, SQL Server, MariaDB)</td><td data-l="Kapan Dipilih">Workload SQL standar/komersial dengan Multi-AZ HA &amp; Read Replicas</td></tr><tr><td data-l="Layanan">Amazon Aurora</td><td data-l="Model &amp; Kekuatan">Relasional MySQL/PG cloud-native (6 salinan 3 AZ, ≤15 replica)</td><td data-l="Kapan Dipilih">Performa SQL tinggi, failover cepat, Global Database, atau Serverless v2</td></tr><tr><td data-l="Layanan">Amazon DynamoDB</td><td data-l="Model &amp; Kekuatan">NoSQL key-value serverless · Global Tables · DAX</td><td data-l="Kapan Dipilih">Skala masif, latensi ms tunggal, skema fleksibel, traffic sangat fluktuatif</td></tr><tr><td data-l="Layanan">Amazon ElastiCache</td><td data-l="Model &amp; Kekuatan">In-memory (Valkey/Redis OSS vs Memcached)</td><td data-l="Kapan Dipilih">Offload query DB berulang, session store, leaderboard (Redis/Valkey)</td></tr><tr><td data-l="Layanan">Redshift / DocDB / Neptune</td><td data-l="Model &amp; Kekuatan">OLAP Kolumnar / Dokumen JSON / Graph</td><td data-l="Kapan Dipilih">Data warehouse BI (Redshift), MongoDB workload (DocDB), jejaring sosial/fraud graph (Neptune)</td></tr></tbody></table></div>'
          ],
          k: [
            ['offload heavy read traffic from RDS primary', '→ RDS Read Replicas (async) / ElastiCache'],
            ['up to 15 low-latency read replicas & 6 copies across 3 AZs', '→ Amazon Aurora'],
            ['too many database connections from AWS Lambda', '→ Amazon RDS Proxy'],
            ['microsecond read latency for DynamoDB', '→ DynamoDB Accelerator (DAX)'],
            ['leaderboard / sorted sets / Multi-AZ cache', '→ ElastiCache (Valkey / Redis OSS)'],
            ['simple multithreaded in-memory cache', '→ ElastiCache (Memcached)'],
            ['migrate Oracle / SQL Server to Aurora PostgreSQL', '→ AWS SCT + AWS DMS (heterogeneous migration)'],
            ['graph relationships / fraud rings / social network', '→ Amazon Neptune']
          ],
          s: ['Amazon RDS', 'Amazon RDS Proxy', 'Amazon Aurora', 'Amazon Aurora Serverless', 'Amazon DynamoDB', 'Amazon ElastiCache', 'Amazon DocumentDB', 'Amazon Neptune', 'Amazon Keyspaces', 'Amazon Redshift', 'AWS DMS']
        },
        {
          c: '3.4',
          t: 'Menentukan arsitektur jaringan berperforma tinggi & skalabel',
          d: 'Merancang topologi VPC global/hybrid/multi-tier, konektivitas privat berkecepatan tinggi, akselerasi edge, dan pemilihan load balancer.',
          p: [
            '<b>Topologi Jaringan &amp; Konektivitas</b>: rencanakan CIDR VPC agar tidak bertabrakan (non-overlapping) untuk kebutuhan peering/hybrid di masa depan. <b>VPC Peering</b> cocok untuk koneksi 1-ke-1 berlatensi rendah, tetapi <b>bersifat non-transitif</b> (VPC A↔B dan B↔C tidak membuat A↔C tersambung). Saat menghubungkan puluhan VPC, VPN, dan Direct Connect dalam pola hub-and-spoke, gunakan <b>AWS Transit Gateway</b>. Untuk akses layanan privat lintas VPC tanpa khawatir CIDR overlap, gunakan <b>AWS PrivateLink</b>.',
            '<b>Koneksi Hybrid</b>: <b>AWS Site-to-Site VPN</b> cepat dibuat lewat internet (IPsec, dapat memakai ECMP di Transit Gateway untuk agregasi bandwidth), sedangkan <b>AWS Direct Connect</b> menyediakan jalur fiber optik privat dengan bandwidth konsisten &amp; latensi rendah (gunakan <b>Direct Connect Gateway</b> untuk menjangkau banyak VPC di berbagai Region).',
            '<b>Edge Networking: CloudFront vs Global Accelerator</b>: pakai <b>Amazon CloudFront</b> untuk meng-cache konten HTTP/HTTPS (statis &amp; dinamis) di Edge Locations. Pakai <b>AWS Global Accelerator</b> untuk <b>2 IP Anycast statis global</b> yang merutekan trafik <b>TCP/UDP</b> (non-HTTP seperti gaming, VoIP, IoT, atau app yang butuh IP allowlist) melalui jaringan backbone AWS dengan failover lintas Region instan.',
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
          s: ['Amazon VPC', 'Elastic Load Balancing (ELB)', 'Amazon CloudFront', 'AWS Global Accelerator', 'AWS Transit Gateway', 'VPC Peering', 'AWS PrivateLink', 'AWS Direct Connect', 'AWS Site-to-Site VPN', 'Amazon Route 53']
        },
        {
          c: '3.5',
          t: 'Menentukan solusi ingest & transformasi data berperforma tinggi',
          d: 'Membangun data lake aman, pipeline streaming real-time, transfer data massal, transformasi ETL ke Parquet, dan visualisasi BI.',
          p: [
            '<b>Streaming Data: Kinesis Data Streams vs Amazon Data Firehose vs MSK</b>: gunakan <b>Amazon Kinesis Data Streams</b> bila butuh pemrosesan <b>real-time sub-detik</b>, beberapa konsumer kustom paralel, retensi/replay data (1–365 hari), dan kontrol urutan per partition key. Gunakan <b>Amazon Data Firehose</b> (nama baru Kinesis Data Firehose) bila butuh pengiriman <b>near real-time sepenuhnya serverless</b> langsung ke S3, Redshift, atau OpenSearch tanpa mengelola shard, termasuk konversi format otomatis ke <b>Apache Parquet/ORC</b>. Gunakan <b>Amazon MSK</b> bila tim sudah memakai Apache Kafka.',
            '<b>Data Transfer &amp; Ingest Massal</b>: gunakan <b>AWS DataSync</b> untuk migrasi/sinkronisasi data massal online cepat antar storage on-premises (NFS/SMB/HDFS) dan S3/EFS/FSx; <b>AWS Storage Gateway</b> untuk akses file hybrid dengan cache lokal; serta <b>AWS Transfer Family</b> untuk SFTP/FTPS/FTP. Untuk perangkat fisik offline, sebagian besar perangkat <i>AWS Snow Family</i> tidak lagi ditawarkan ke pelanggan baru — secara umum pertimbangkan <b>DataSync</b> atau opsi transfer berkecepatan tinggi AWS seperti <b>Data Transfer Terminal</b> bila jaringan memadai.',
            '<b>Transformasi ETL &amp; Format Data</b>: gunakan <b>AWS Glue</b> (ETL serverless berbasis Spark, Glue Crawlers + Data Catalog) untuk membersihkan dan mengubah file <code>.csv</code>/<code>.json</code> menjadi format kolumnar terkompresi <b><code>.parquet</code></b> (mempercepat query dan mengurangi data yang dipindai). Gunakan <b>Amazon EMR</b> bila butuh kontrol penuh cluster Spark, Hadoop, Hive, atau Presto untuk beban big data sangat besar.',
            '<b>Data Lake Aman, Analitik &amp; Visualisasi</b>: bangun data lake di atas <b>Amazon S3</b> dan atur izin akses granular hingga level tabel/kolom/baris lintas akun dengan <b>AWS Lake Formation</b>. Jalankan query SQL ad-hoc serverless langsung ke S3 memakai <b>Amazon Athena</b>, pencarian teks/log cepat dengan <b>Amazon OpenSearch Service</b>, dan buat dashboard BI interaktif di <b>Amazon Quick (QuickSight)</b> (termasuk akselerator in-memory SPICE).'
          ],
          k: [
            ['real-time custom stream consumers + replay capability', '→ Amazon Kinesis Data Streams'],
            ['serverless near real-time delivery to S3/Redshift + convert to Parquet', '→ Amazon Data Firehose'],
            ['managed Apache Kafka streaming', '→ Amazon MSK'],
            ['serverless ETL + convert CSV to Parquet + Data Catalog', '→ AWS Glue'],
            ['custom Spark/Hadoop cluster for massive big data', '→ Amazon EMR'],
            ['centralized fine-grained column/row permissions on S3 data lake', '→ AWS Lake Formation'],
            ['serverless ad-hoc SQL queries directly on S3', '→ Amazon Athena'],
            ['serverless BI dashboards & visualizations', '→ Amazon Quick (QuickSight)']
          ],
          s: ['Amazon Kinesis', 'Amazon Data Firehose', 'Amazon MSK', 'AWS Glue', 'Amazon EMR', 'AWS Lake Formation', 'Amazon Athena', 'Amazon Quick (QuickSight)', 'Amazon OpenSearch Service', 'Amazon Redshift', 'AWS DataSync', 'AWS Storage Gateway']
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
            '<b>Visibilitas &amp; Manajemen Biaya</b>: aktifkan <b>Cost Allocation Tags</b> dan <b>Consolidated Billing</b> (AWS Organizations, diskon volume gabungan), pantau tren dengan <b>AWS Cost Explorer</b>, pasang alarm anggaran di <b>AWS Budgets</b>, dan ekspor rincian tagihan paling detail lewat <b>AWS Cost and Usage Report (CUR)</b> ke S3 untuk dianalisis dengan Athena/Quick (QuickSight).',
            '<b>S3 Tiering, Lifecycle &amp; Akses Hemat</b>: gunakan <b>S3 Lifecycle policies</b> untuk otomatis memindahkan objek lama ke tier lebih murah dan menghapus objek kedaluwarsa atau multipart upload tak selesai. Pilih <b>S3 Intelligent-Tiering</b> bila pola akses tidak diketahui/berubah-ubah (tanpa biaya retrieval). Aktifkan <b>S3 Requester Pays</b> agar pihak pengunduh (bukan pemilik bucket) yang membayar biaya transfer &amp; request data. Gabungkan file kecil dalam <b>batch upload</b> (alih-alih jutaan PUT individual) untuk menekan biaya request API S3.',
            '<b>EBS, EFS &amp; Storage Auto Scaling</b>: di EBS, pindah dari <code>gp2</code> ke <b>gp3</b> (umumnya ~20% lebih murah dengan performa lebih konsisten), pakai <b>st1/sc1</b> untuk data sekuensial/cold non-boot, dan hapus volume unattached/snapshot usang. Di <b>EFS</b>, aktifkan <b>EFS Lifecycle Management</b> ke kelas <i>Infrequent Access (IA)</i> atau <i>Archive</i>. Di RDS, aktifkan <b>Storage Auto Scaling</b> agar tidak perlu membayar kapasitas disk berlebih sejak awal. Ingat: transfer data masuk ke AWS gratis; gunakan <b>AWS DataSync</b> atau <b>Storage Gateway</b> sesuai pola migrasi/hybrid paling hemat.',
            '<b>Tabel Keputusan Kelas Penyimpanan Amazon S3:</b><div class="scroll"><table class="stack"><thead><tr><th>Kelas S3</th><th>Ketersediaan &amp; Retensi Min</th><th>Kapan Dipilih</th></tr></thead><tbody><tr><td data-l="Kelas S3">S3 Standard</td><td data-l="Ketersediaan &amp; Retensi Min">≥3 AZ · tanpa minimum</td><td data-l="Kapan Dipilih">Data aktif yang sering diakses dengan latensi milidetik</td></tr><tr><td data-l="Kelas S3">S3 Intelligent-Tiering</td><td data-l="Ketersediaan &amp; Retensi Min">≥3 AZ · fee monitoring kecil</td><td data-l="Kapan Dipilih">Pola akses tidak diketahui atau sering berubah tanpa biaya retrieval</td></tr><tr><td data-l="Kelas S3">S3 Standard-IA / One Zone-IA</td><td data-l="Ketersediaan &amp; Retensi Min">≥3 AZ / 1 AZ · min 30 hari</td><td data-l="Kapan Dipilih">Akses jarang tapi butuh instan; One Zone-IA (~20% lebih murah) untuk data bisa dibuat ulang</td></tr><tr><td data-l="Kelas S3">Glacier Instant Retrieval</td><td data-l="Ketersediaan &amp; Retensi Min">≥3 AZ · min 90 hari</td><td data-l="Kapan Dipilih">Data arsip diakses 1x/kuartal tapi tetap butuh retrieval milidetik</td></tr><tr><td data-l="Kelas S3">Glacier Flexible / Deep Archive</td><td data-l="Ketersediaan &amp; Retensi Min">≥3 AZ · min 90 / 180 hari</td><td data-l="Kapan Dipilih">Arsip patuh regulasi: Flexible (menit–jam) vs Deep Archive (termurah, 12–48 jam)</td></tr></tbody></table></div>'
          ],
          k: [
            ['unknown or changing S3 access patterns', '→ S3 Intelligent-Tiering'],
            ['infrequently accessed recreatable thumbnails', '→ S3 One Zone-IA'],
            ['archive accessed once a quarter with millisecond retrieval', '→ S3 Glacier Instant Retrieval'],
            ['lowest-cost 7-year compliance archive (12h retrieval OK)', '→ S3 Glacier Deep Archive'],
            ['charge data consumers for S3 downloads', '→ S3 Requester Pays'],
            ['avoid paying for unused RDS disk upfront', '→ RDS Storage Auto Scaling'],
            ['granular line-item billing export to S3', '→ AWS Cost and Usage Report (CUR)']
          ],
          s: ['Amazon S3', 'Amazon S3 Glacier', 'Amazon EBS', 'Amazon EFS', 'AWS Backup', 'AWS Cost Explorer', 'AWS Budgets', 'AWS Cost and Usage Report', 'AWS DataSync']
        },
        {
          c: '4.2',
          t: 'Desain solusi compute yang hemat biaya',
          d: 'Memilih model pembelian EC2/compute, rightsizing famili & ukuran, serverless vs container, EC2 hibernation, dan konsolidasi LB.',
          p: [
            '<b>Rightsizing, Serverless &amp; Jadwal Non-Produksi</b>: pakai <b>AWS Compute Optimizer</b> untuk mendeteksi instance over-provisioned dan pertimbangkan prosesor <b>AWS Graviton (ARM)</b> untuk rasio harga-performa lebih baik. Untuk workload sporadis/event-driven, <b>AWS Lambda</b> atau <b>Fargate</b> menghilangkan biaya server menganggur. Untuk environment dev/test (non-produksi), jadwalkan stop/start otomatis di luar jam kerja dan gunakan konfigurasi single-AZ.',
            '<b>EC2 Hibernation &amp; Konsolidasi Load Balancer</b>: aktifkan <b>EC2 Hibernation</b> untuk aplikasi yang butuh waktu pemanasan (boot/preload RAM) lama tapi tidak jalan 24/7 — isi memori RAM disimpan ke root EBS terenkripsi sehingga saat start kembali aplikasi langsung siap tanpa membayar biaya compute saat hibernate. Untuk hemat biaya <b>ELB</b>, konsolidasikan banyak layanan web/API ke <b>satu ALB</b> memakai host-based atau path-based routing alih-alih membuat banyak ALB terpisah.',
            '<b>Tabel Keputusan Model Pembelian Compute (Purchasing Options):</b><div class="scroll"><table class="stack"><thead><tr><th>Opsi Pembelian</th><th>Komitmen &amp; Diskon</th><th>Kapan Dipilih</th></tr></thead><tbody><tr><td data-l="Opsi Pembelian">On-Demand</td><td data-l="Komitmen &amp; Diskon">Tanpa komitmen · bayar per detik/jam</td><td data-l="Kapan Dipilih">Workload jangka pendek, spike tak terduga, tidak boleh diinterupsi</td></tr><tr><td data-l="Opsi Pembelian">Compute Savings Plans</td><td data-l="Komitmen &amp; Diskon">1/3 thn ($/jam) · fleksibel lintas famili, Region, EC2/Fargate/Lambda</td><td data-l="Kapan Dipilih">Pilihan paling fleksibel untuk baseline stabil yang arsitekturnya mungkin berevolusi</td></tr><tr><td data-l="Opsi Pembelian">EC2 Instance Savings Plans</td><td data-l="Komitmen &amp; Diskon">1/3 thn ($/jam) · terikat 1 famili &amp; 1 Region, diskon lebih besar</td><td data-l="Kapan Dipilih">Baseline stabil pada satu famili EC2 dan satu Region tertentu</td></tr><tr><td data-l="Opsi Pembelian">Reserved Instances (Std / Conv)</td><td data-l="Komitmen &amp; Diskon">1/3 thn · Standard (diskon tertinggi) vs Convertible (bisa tukar famili)</td><td data-l="Kapan Dipilih">Kapasitas EC2/RDS jangka panjang yang sangat pasti (atau butuh capacity reservation Zonal RI)</td></tr><tr><td data-l="Opsi Pembelian">Spot Instances</td><td data-l="Komitmen &amp; Diskon">Diskon hingga ~90% · bisa ditarik AWS (notifikasi 2 menit)</td><td data-l="Kapan Dipilih">Stateless, fault-tolerant, batch, rendering, CI/CD, EMR task nodes</td></tr><tr><td data-l="Opsi Pembelian">Dedicated Hosts / Capacity Res.</td><td data-l="Komitmen &amp; Diskon">Server fisik khusus (BYOL) / pesan kapasitas di AZ tanpa diskon</td><td data-l="Kapan Dipilih">Lisensi per-socket/per-core (BYOL, compliance) / jaminan ketersediaan kapasitas AZ</td></tr></tbody></table></div>'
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
          s: ['Amazon EC2', 'Savings Plans', 'AWS Compute Optimizer', 'AWS Lambda', 'AWS Fargate', 'Elastic Load Balancing (ELB)', 'AWS License Manager', 'AWS Outposts', 'AWS Cost Explorer']
        },
        {
          c: '4.3',
          t: 'Desain solusi database yang hemat biaya',
          d: 'Memilih layanan DB & mode kapasitas paling efisien, mengurangi biaya lisensi lewat migrasi engine, caching, dan retensi backup.',
          p: [
            '<b>Serverless &amp; Capacity Planning</b>: untuk beban relasional yang sporadis, dev/test, atau punya puncak singkat, <b>Amazon Aurora Serverless v2</b> menaik-turunkan ACU otomatis daripada membayar instance besar 24/7. Di <b>DynamoDB</b>, pakai <b>On-Demand</b> untuk traffic tak terduga/rendah dan beralih ke <b>Provisioned + Auto Scaling (+ Reserved Capacity)</b> begitu polanya stabil agar jauh lebih murah. Untuk RDS yang berjalan konstan 24/7, beli <b>RDS Reserved Instances</b>.',
            '<b>Pangkas Biaya Lisensi &amp; Pilih Tipe DB Tepat</b>: hindari biaya lisensi komersial mahal (Oracle/SQL Server) dengan <b>heterogeneous migration</b> ke engine open-source (<b>Amazon Aurora PostgreSQL/MySQL</b> atau RDS PostgreSQL/MySQL) memakai <b>AWS SCT + AWS DMS</b>. Gunakan tipe database sesuai pola: data analitik/kolumnar historis simpan sebagai <b>Parquet di S3 + Athena</b> alih-alih menyimpannya di cluster RDS/Redshift mahal; pakai <b>DynamoDB</b> untuk key-value sederhana.',
            '<b>Caching, Proxy &amp; Kebijakan Backup</b>: tambah <b>ElastiCache</b> atau <b>DynamoDB DAX</b> untuk menyerap query baca berulang sehingga kamu tidak perlu melakukan scale-up instance database utama yang mahal. Gunakan <b>RDS Proxy</b> untuk menekan kebutuhan RAM/CPU akibat koneksi serverless yang boros. Atur frekuensi snapshot dan masa retensi backup sesuai kebutuhan RPO (hapus manual snapshot yang sudah tak terpakai karena manual snapshot tidak terhapus otomatis).'
          ],
          k: [
            ['intermittent / unpredictable SQL workload cost-effectively', '→ Amazon Aurora Serverless v2'],
            ['steady predictable DynamoDB workload', '→ DynamoDB Provisioned + Auto Scaling (+ Reserved Capacity)'],
            ['eliminate commercial Oracle/SQL Server license costs', '→ migrasi ke Aurora/RDS PostgreSQL/MySQL (SCT + DMS)'],
            ['avoid scaling up primary DB for repetitive reads', '→ ElastiCache / RDS Read Replica'],
            ['manual RDS snapshots driving up backup bill', '→ audit & hapus manual snapshot lama; atur retensi'],
            ['cost-effective analytics on historical columnar data', '→ Parquet di Amazon S3 + Amazon Athena']
          ],
          s: ['Amazon RDS', 'Amazon Aurora', 'Amazon Aurora Serverless', 'Amazon DynamoDB', 'Amazon ElastiCache', 'Amazon RDS Proxy', 'AWS DMS', 'Amazon Athena', 'AWS Cost Explorer', 'AWS Budgets']
        },
        {
          c: '4.4',
          t: 'Desain arsitektur jaringan yang hemat biaya',
          d: 'Menekan biaya NAT Gateway, data transfer lintas AZ/Region, memilih VPC Endpoints, VPN vs Direct Connect, CDN, dan throttling.',
          p: [
            '<b>Aturan Emas Biaya Data Transfer AWS</b>: data masuk (<b>inbound</b>) dari internet ke AWS selalu <b>GRATIS</b>; transfer dalam AZ yang sama memakai IP privat umumnya gratis; sebaliknya transfer <b>lintas AZ (cross-AZ)</b>, <b>lintas Region (inter-Region)</b>, dan <b>keluar ke internet (outbound/egress)</b> dikenakan biaya per GB.',
            '<b>Pangkas Biaya NAT Gateway &amp; VPC Endpoints</b>: <b>NAT Gateway</b> mengenakan biaya per jam DAN biaya data processing per GB. Segera pasang <b>Gateway VPC Endpoint (GRATIS)</b> untuk traffic ke <b>Amazon S3 dan DynamoDB</b> agar tidak pernah melewati NAT Gateway! Untuk layanan AWS lain dengan volume besar, bandingkan biaya <i>Interface Endpoint</i> vs NAT Gateway. Di environment <b>non-produksi</b> dengan traffic kecil, <b>1 NAT Gateway bersama</b> (atau NAT instance yang dikelola sendiri) lebih murah dibanding 1 per AZ; namun di <b>produksi multi-AZ</b> bervolume besar, pasang <b>NAT Gateway per AZ</b> demi HA sekaligus menghindari biaya <i>cross-AZ transfer</i>.',
            '<b>Konektivitas Hybrid &amp; Routing Hemat</b>: <b>Site-to-Site VPN</b> jauh lebih murah untuk bandwidth kecil/sementara dibanding <b>AWS Direct Connect</b>, tetapi pada volume transfer keluar yang besar dan konstan, tarif egress per GB <b>Direct Connect</b> jauh lebih rendah daripada internet publik. Bandingkan <b>VPC Peering</b> (tanpa biaya per jam, hanya biaya transfer) vs <b>Transit Gateway</b> (lebih rapi untuk banyak VPC, tapi ada biaya per attachment + data processing per GB).',
            '<b>CDN, Edge Caching &amp; Throttling</b>: sajikan aset statis/media lewat <b>Amazon CloudFront</b> — selain lebih cepat, tarif transfer keluar CloudFront ke internet umumnya lebih hemat (termasuk paket data transfer gratis bulanan) dibanding keluar langsung dari S3/EC2, dan cache hit memangkas beban origin. Terapkan <b>API Gateway throttling / usage plans</b> dan <b>AWS WAF rate-based rules</b> agar lonjakan bot atau penyalahgunaan API tidak memicu tagihan compute &amp; transfer membengkak.'
          ],
          k: [
            ['high NAT Gateway bill accessing S3 / DynamoDB', '→ pasang Gateway VPC Endpoint (GRATIS)'],
            ['data transfer inbound vs cross-AZ vs inter-Region', '→ inbound gratis; cross-AZ & inter-Region berbayar'],
            ['save NAT costs in dev/test vs HA & cross-AZ in prod', '→ single NAT GW (dev) vs NAT GW per AZ (prod)'],
            ['lower internet egress cost for global static files', '→ Amazon CloudFront'],
            ['prevent runaway API/Lambda costs from abusive traffic', '→ API Gateway throttling / Usage Plans + WAF rate-based rule'],
            ['cheaper per-GB egress for steady high-volume hybrid link', '→ AWS Direct Connect (vs internet egress)'],
            ['2 VPCs only with lowest networking cost', '→ VPC Peering (hindari biaya per-jam/proses Transit Gateway)']
          ],
          s: ['NAT Gateways', 'VPC Endpoints', 'AWS PrivateLink', 'VPC Peering', 'AWS Transit Gateway', 'Amazon CloudFront', 'AWS Direct Connect', 'AWS Site-to-Site VPN', 'Amazon API Gateway', 'AWS WAF', 'AWS Cost Explorer', 'AWS Cost and Usage Report']
        }
      ]
    }
  ],
  services: [],
  questions: []
};
