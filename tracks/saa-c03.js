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
    }
  ],
  services: [],
  questions: []
};
