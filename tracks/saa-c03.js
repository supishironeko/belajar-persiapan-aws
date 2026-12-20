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
    }
  ],
  services: [],
  questions: []
};
