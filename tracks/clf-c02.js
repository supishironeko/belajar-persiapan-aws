/* Data materi AWS Certified Cloud Practitioner (CLF-C02)
   Selaras dengan exam-topics-clf-c02.md (4 domain, task 1.1–4.3, dan kamus layanan). */
window.TRACK_CLF = {
  code: 'CLF-C02',
  name: 'AWS Certified Cloud Practitioner',
  note: 'Peta 4 domain fondasi AWS Cloud: konsep cloud, keamanan, layanan inti, serta tagihan dan dukungan.',
  hero: {
    title: 'Empat domain, satu alur cloud',
    lead: 'Pahami dulu kenapa bisnis pindah ke AWS Cloud, kuasai cara mengamankannya, kenali layanan inti untuk membangun sistem, lalu kelola biaya dan dukungannya. Klik domain mana saja untuk lompat ke penjelasannya.',
    loop: '<b>↺ Alurnya berputar:</b> rekomendasi biaya, audit, dan pemantauan di Domain 4 (Trusted Advisor, Cost Explorer, Health Dashboard) kembali memperbaiki arsitektur <b>Well-Architected &amp; rightsizing</b> di Domain 1.'
  },
  domains: [
    {
      id: 'clf-d1',
      n: 1,
      name: 'Cloud Concepts',
      idn: 'Konsep Cloud',
      weight: '24%',
      one: 'Kenapa pakai AWS Cloud: nilai bisnis, 6 pilar Well-Architected, migrasi (CAF & 7 Rs), dan ekonomi cloud.',
      to: 'Setelah tahu arah dan arsitekturnya, pastikan cloud-nya aman di Domain 2.',
      intro: 'Ini pondasi cara berpikir di AWS. Kamu belajar manfaat pindah dari data center fisik ke cloud, prinsip desain arsitektur yang sehat, rencana migrasi organisasi, dan hitung-hitungan biaya cloud.',
      from: 'Titik awal. Tidak butuh domain lain.',
      next: '<b>Domain 2:</b> setiap sistem yang dipindahkan ke cloud harus mengikuti model tanggung jawab bersama dan kontrol keamanan.',
      flows: [
        {
          t: 'Alur perjalanan bisnis menuju AWS Cloud',
          s: [
            ['Manfaat Cloud', 'agility, elasticity, jangkauan global'],
            ['Well-Architected', 'desain sehat berdasar 6 pilar'],
            ['AWS CAF', 'siapkan bisnis, orang, tata kelola, teknis'],
            ['Migrasi (7 Rs)', 'pilih strategi tiap aplikasi & DB'],
            ['Cloud Economics', 'ubah CapEx jadi OpEx & rightsizing']
          ],
          lp: '<b>↺ Optimasi berkelanjutan:</b> setelah migrasi, ukur penggunaan nyata lalu lakukan rightsizing dan otomatisasi.'
        },
        {
          t: 'Strategi migrasi 7 Rs (dari paling ringan sampai modernisasi penuh)',
          s: [
            ['Retire / Retain', 'matikan yang tak perlu / tahan dulu di on-prem'],
            ['Relocate / Rehost', 'pindah cepat (lift-and-shift / VMware)'],
            ['Replatform', 'optimasi ringan (mis. DB ke RDS)'],
            ['Repurchase', 'ganti ke produk SaaS'],
            ['Refactor', 'bangun ulang cloud-native (serverless)']
          ],
          lp: 'Makin ke kanan, usaha awal makin besar tetapi manfaat <b>cloud-native</b> (skala & efisiensi jangka panjang) makin tinggi.'
        }
      ],
      tasks: [
        {
          c: '1.1',
          t: 'Manfaat AWS Cloud',
          d: 'Kenapa perusahaan memilih AWS dibandingkan membangun data center sendiri.',
          p: [
            '<b>6 keuntungan utama cloud</b>: ubah biaya tetap jadi variabel (pay-as-you-go), <b>economies of scale</b> (harga lebih murah karena skala raksasa AWS), berhenti menebak kapasitas, tingkatkan <b>speed &amp; agility</b>, berhenti mengurus data center fisik, dan <b>go global in minutes</b>.',
            '<b>Infrastruktur global</b> memungkinkan deploy aplikasi dekat dengan pengguna di berbagai negara dalam hitungan menit tanpa bangun gedung server sendiri.',
            '<b>High availability</b> = sistem tetap jalan meski sebagian komponen gagal (mis. multi-AZ). <b>Fault tolerance</b> = tahan kegagalan tanpa downtime berarti.',
            '<b>Elasticity</b> = kapasitas otomatis membesar saat traffic naik dan mengecil lagi saat sepi (hemat biaya). <b>Scalability</b> = kemampuan sistem menangani pertumbuhan beban.',
            '<b>Agility</b> = tim bisa bereksperimen cepat, nyalakan resource dalam menit (bukan berminggu-minggu beli server), dan matikan lagi kalau tidak jadi dipakai.'
          ],
          k: [
            ['go global in minutes', 'deploy cepat lintas negara'],
            ['elasticity', 'skala naik-turun otomatis'],
            ['high availability', 'tetap aktif walau ada gangguan'],
            ['agility', 'cepat inovasi & eksperimen'],
            ['stop guessing capacity', 'tidak perlu tebak kapasitas awal'],
            ['pay-as-you-go', 'bayar sesuai pemakaian'],
            ['undifferentiated heavy lifting', 'urus server fisik diserahkan ke AWS']
          ],
          s: ['AWS Global Infrastructure', 'Amazon EC2 Auto Scaling', 'Amazon CloudFront', 'AWS Organizations']
        },
        {
          c: '1.2',
          t: 'Prinsip desain & AWS Well-Architected Framework',
          d: 'Enam pilar resmi AWS untuk merancang sistem cloud yang rapi, aman, dan efisien.',
          p: [
            '<b>1. Operational Excellence</b>: jalankan & pantau sistem, otomatisasi operasi sebagai kode, perubahan kecil & reversible, belajar dari kegagalan.',
            '<b>2. Security</b>: lindungi data & sistem dengan identitas kuat (least privilege), enkripsi at rest & in transit, deteksi ancaman, dan traceability.',
            '<b>3. Reliability</b>: sistem pulih otomatis dari gangguan, uji pemulihan (recovery), skala horizontal, hilangkan single point of failure.',
            '<b>4. Performance Efficiency</b>: pilih tipe compute/storage/DB yang tepat, pakai teknologi serverless/managed, dan deploy dekat pengguna.',
            '<b>5. Cost Optimization</b>: bayar sesuai kebutuhan, ukur efisiensi biaya, hentikan resource menganggur, manfaatkan managed services & model harga tepat.',
            '<b>6. Sustainability</b>: kurangi dampak lingkungan & konsumsi energi dengan memilih arsitektur efisien, rightsizing, dan managed services.',
            '<b>AWS Well-Architected Tool</b> membantu meninjau beban kerja secara gratis terhadap 6 pilar dan memberi daftar perbaikan.'
          ],
          k: [
            ['automate operations / small changes', '→ Operational Excellence'],
            ['protect data / least privilege', '→ Security'],
            ['recover from failure / multi-AZ', '→ Reliability'],
            ['right compute type / serverless', '→ Performance Efficiency'],
            ['avoid unneeded costs / pay for use', '→ Cost Optimization'],
            ['reduce energy / carbon footprint', '→ Sustainability'],
            ['review workloads against best practices', '→ Well-Architected Tool']
          ],
          s: ['AWS Well-Architected Tool', 'AWS Trusted Advisor', 'AWS CloudFormation']
        },
        {
          c: '1.3',
          t: 'Strategi migrasi & AWS Cloud Adoption Framework (CAF)',
          d: 'Cara organisasi merencanakan transisi ke cloud dan memilih strategi migrasi tiap aplikasi.',
          p: [
            '<b>AWS CAF</b> memandu transformasi cloud lewat <b>6 perspektif</b>: 3 fokus bisnis (<b>Business, People, Governance</b>) dan 3 fokus teknis (<b>Platform, Security, Operations</b>).',
            'Manfaat bisnis utama AWS CAF: <b>reduced business risk</b>, <b>improved ESG performance</b> (environmental, social, governance), <b>increased revenue</b>, dan <b>increased operational efficiency</b>.',
            '<b>7 Rs strategi migrasi</b>: <b>Retire</b> (matikan aplikasi tak terpakai) · <b>Retain</b> (biarkan dulu di on-prem) · <b>Rehost</b> (lift-and-shift tanpa ubah kode) · <b>Relocate</b> (pindah level hypervisor, mis. VMware) · <b>Replatform</b> (optimasi ringan seperti pindah ke RDS) · <b>Repurchase</b> (pindah ke SaaS) · <b>Refactor / Re-architect</b> (desain ulang jadi cloud-native).',
            'Alat migrasi: <b>Application Discovery Service</b> (inventaris server on-prem), <b>Migration Evaluator</b> (buat business case & estimasi TCO), <b>Migration Hub</b> (pantau progres migrasi di satu tempat), <b>Application Migration Service (MGN)</b> (rehost otomatis).',
            'Migrasi data & DB: <b>AWS DMS</b> (replikasi database dengan downtime minimal), <b>AWS SCT</b> (konversi skema antar engine DB berbeda), dan <b>AWS Snow Family</b> (perangkat fisik untuk transfer data besar secara offline).'
          ],
          k: [
            ['Business, People, Governance', 'perspektif bisnis AWS CAF'],
            ['Platform, Security, Operations', 'perspektif teknis AWS CAF'],
            ['reduced business risk / ESG', 'manfaat bisnis AWS CAF'],
            ['lift-and-shift', '→ Rehost'],
            ['move to SaaS', '→ Repurchase'],
            ['lift, tinker, and shift', '→ Replatform'],
            ['re-architect / cloud-native', '→ Refactor'],
            ['database replication / minimal downtime', '→ AWS DMS'],
            ['offline petabyte data transfer', '→ AWS Snow Family']
          ],
          s: ['AWS CAF', 'AWS Migration Hub', 'AWS Application Discovery Service', 'AWS Application Migration Service', 'Migration Evaluator', 'AWS DMS', 'AWS SCT', 'AWS Snow Family', 'AWS Prescriptive Guidance']
        },
        {
          c: '1.4',
          t: 'Konsep Cloud Economics',
          d: 'Memahami struktur biaya cloud dibanding on-premises dan cara menjaga pengeluaran tetap hemat.',
          p: [
            '<b>Fixed costs (CapEx) vs Variable costs (OpEx)</b>: di on-premises kamu keluar modal besar di depan beli server; di AWS biaya berubah sesuai pemakaian aktual.',
            '<b>Biaya tersembunyi on-premises</b>: bukan cuma harga server, tapi juga listrik, pendingin (cooling), sewa ruang data center, keamanan fisik, maintenance hardware, dan kapasitas cadangan yang menganggur.',
            '<b>Strategi lisensi</b>: <b>BYOL (Bring Your Own License)</b> memakai lisensi software yang sudah kamu miliki (mis. di EC2 Dedicated Hosts, dipantau dengan <b>AWS License Manager</b>) vs <b>License Included</b> (lisensi sudah masuk tarif per jam AWS).',
            '<b>Rightsizing</b> = mencocokkan ukuran & tipe instance dengan pemakaian nyata supaya tidak bayar kapasitas berlebih (dibantu <b>AWS Compute Optimizer</b> & <b>Trusted Advisor</b>).',
            '<b>Otomatisasi</b> (CloudFormation, Auto Scaling, Systems Manager) mengurangi kerja manual, menekan human error, dan mempercepat deployment.',
            '<b>Economies of scale</b>: karena jutaan pelanggan berbagi infrastruktur AWS, biaya per unit makin rendah dan AWS sering meneruskan penghematan itu dalam bentuk penurunan harga.'
          ],
          k: [
            ['CapEx to OpEx', 'biaya tetap → biaya variabel'],
            ['economies of scale', 'skala besar menekan harga'],
            ['rightsizing', 'sesuaikan ukuran dengan beban nyata'],
            ['BYOL', 'pakai lisensi sendiri → Dedicated Hosts / License Manager'],
            ['license included', 'lisensi sudah termasuk tarif AWS'],
            ['on-premises hidden costs', 'listrik, pendingin, ruang, maintenance'],
            ['automation benefits', 'kurangi error & kerja manual'],
            ['Free Tier', 'Always Free, 12 Months Free, Short-Term Trials']
          ],
          s: ['AWS Pricing Calculator', 'AWS Compute Optimizer', 'AWS License Manager', 'Migration Evaluator', 'AWS Trusted Advisor']
        }
      ]
    },
    {
      id: 'clf-d2',
      n: 2,
      name: 'Security and Compliance',
      idn: 'Keamanan & Kepatuhan',
      weight: '30%',
      one: 'Model tanggung jawab bersama, kontrol akses IAM, enkripsi, proteksi jaringan, dan audit kepatuhan.',
      to: 'Dengan pondasi keamanan siap, pilih layanan teknologi yang tepat di Domain 3.',
      intro: 'Domain terbesar kedua (30%). Intinya ada dua: pahami batas tanggung jawab antara AWS dan pelanggan, lalu kenali layanan untuk mengatur akses, enkripsi, deteksi ancaman, dan bukti kepatuhan.',
      from: '<b>Domain 1:</b> pilar Security di Well-Architected dan perspektif Security di AWS CAF diwujudkan secara teknis di sini.',
      next: '<b>Domain 3:</b> layanan compute, database, jaringan, dan storage yang kamu pilih nanti semuanya berdiri di atas aturan IAM, enkripsi, dan keamanan ini.',
      flows: [
        {
          t: 'Shared Responsibility Model (pergeseran tanggung jawab per layanan)',
          s: [
            ['AWS: Security OF the Cloud', 'data center fisik, hardware, jaringan global, Region/AZ, hypervisor'],
            ['Amazon EC2 (IaaS)', 'pelanggan urus patch guest OS, aplikasi, firewall, IAM, data'],
            ['Amazon RDS (Managed)', 'AWS urus patch OS & DB engine; pelanggan urus skema, akses, enkripsi, data'],
            ['AWS Lambda / S3 (Serverless)', 'AWS urus infra & runtime; pelanggan urus kode, izin IAM, kebijakan bucket, data']
          ],
          lp: '<b>Aturan emas:</b> data pelanggan, izin akses (IAM), dan keputusan enkripsi <b>selalu</b> menjadi tanggung jawab pelanggan.'
        },
        {
          t: 'Alur akses & lapisan keamanan di AWS',
          s: [
            ['Root User', 'aktifkan MFA, jangan buat access key, pakai hanya untuk tugas khusus'],
            ['Identitas (IAM)', 'Users, Groups, Roles (sementara), Identity Center (SSO)'],
            ['Policies', 'prinsip least privilege (identity, resource, SCP)'],
            ['Proteksi & Enkripsi', 'WAF, Shield, Firewall Manager, KMS, ACM, Secrets Manager'],
            ['Deteksi & Audit', 'GuardDuty, Inspector, Security Hub, CloudTrail, Config, Artifact']
          ],
          lp: '<b>Best practice:</b> hindari kredensial statis; gunakan <b>IAM Roles</b> dan <b>IAM Identity Center</b> untuk akses harian.'
        }
      ],
      tasks: [
        {
          c: '2.1',
          t: 'AWS Shared Responsibility Model',
          d: 'Siapa bertanggung jawab atas apa antara AWS dan pelanggan, serta bagaimana batasnya bergeser.',
          p: [
            '<b>AWS = Security OF the Cloud</b>: keamanan fisik data center, hardware server, jaringan global, Region/AZ/edge, serta lapisan virtualisasi (hypervisor).',
            '<b>Customer = Security IN the Cloud</b>: data pelanggan, konfigurasi enkripsi, pengaturan IAM, konfigurasi jaringan/firewall (Security Groups, NACLs), aplikasi, dan sistem operasi tamu (guest OS).',
            '<b>Inherited controls</b> = kontrol yang 100% diwarisi pelanggan dari AWS (mis. keamanan fisik & lingkungan data center).',
            '<b>Shared controls</b> = ditangani keduanya di lapisan masing-masing: <b>patch management</b> (AWS patch infrastruktur, pelanggan patch guest OS), <b>configuration management</b>, dan <b>awareness &amp; training</b>.',
            '<b>Pergeseran tanggung jawab per layanan</b>: di <b>EC2</b>, pelanggan wajib patch guest OS &amp; aplikasi; di <b>RDS</b>, AWS mem-patch OS &amp; database engine sementara pelanggan atur firewall/akses/data; di <b>Lambda &amp; S3</b>, AWS mengurus runtime &amp; infrastruktur sementara pelanggan mengurus kode, izin IAM/bucket policy, dan data.'
          ],
          k: [
            ['Security OF the cloud', 'tanggung jawab AWS (fisik, hardware, hypervisor)'],
            ['Security IN the cloud', 'tanggung jawab pelanggan (data, IAM, OS tamu)'],
            ['patch guest OS on EC2', '→ tanggung jawab pelanggan'],
            ['patch database engine on RDS', '→ tanggung jawab AWS'],
            ['physical security / HVAC', '→ inherited control (AWS)'],
            ['shared controls', 'patching, config management, training'],
            ['customer data / encryption config', '→ selalu pelanggan']
          ],
          s: ['Amazon EC2', 'Amazon RDS', 'AWS Lambda', 'Amazon S3']
        },
        {
          c: '2.2',
          t: 'Keamanan, tata kelola, dan kepatuhan (Compliance)',
          d: 'Bukti kepatuhan, enkripsi data, layanan proteksi ancaman, serta pencatatan log & audit.',
          p: [
            '<b>AWS Artifact</b> = portal gratis untuk mengunduh <b>Reports</b> kepatuhan AWS (SOC 2, ISO 27001, PCI DSS) dan mengelola <b>Agreements</b> (mis. BAA untuk HIPAA).',
            'Kebutuhan kepatuhan berbeda menurut wilayah &amp; industri (GDPR, HIPAA, PCI DSS) dan cakupan kepatuhannya juga berbeda antar layanan AWS (cek daftar layanan eligible).',
            '<b>Enkripsi</b>: <b>in transit</b> pakai TLS/HTTPS dan sertifikat dari <b>AWS Certificate Manager (ACM)</b>; <b>at rest</b> pakai <b>AWS KMS</b> (kunci terkelola) atau <b>AWS CloudHSM</b> (hardware HSM khusus single-tenant untuk regulasi ketat).',
            'Deteksi &amp; proteksi: <b>Amazon GuardDuty</b> (deteksi ancaman cerdas berbasis ML dari log), <b>Amazon Inspector</b> (scan kerentanan otomatis di EC2, ECR, Lambda), <b>AWS Security Hub</b> (pusat temuan keamanan &amp; cek standar), <b>Amazon Macie</b> (temukan data sensitif/PII di S3), <b>Amazon Detective</b> (investigasi akar masalah temuan keamanan).',
            'Governance, monitoring &amp; audit: <b>Amazon CloudWatch</b> (metrik, log, alarm), <b>AWS CloudTrail</b> (log audit siapa memanggil API apa), <b>AWS Config</b> (rekam &amp; evaluasi perubahan konfigurasi resource), <b>AWS Audit Manager</b> (kumpulkan bukti audit otomatis), serta <b>access reports</b> (IAM Credential Report, IAM Access Analyzer).'
          ],
          k: [
            ['SOC / ISO reports / BAA agreements', '→ AWS Artifact'],
            ['encryption in transit / SSL-TLS certs', '→ ACM'],
            ['manage encryption keys (at rest)', '→ AWS KMS'],
            ['dedicated single-tenant HSM', '→ AWS CloudHSM'],
            ['intelligent threat detection', '→ Amazon GuardDuty'],
            ['automated vulnerability scan', '→ Amazon Inspector'],
            ['central security findings / posture', '→ AWS Security Hub'],
            ['discover PII in S3', '→ Amazon Macie'],
            ['who called which API', '→ AWS CloudTrail'],
            ['track resource configuration compliance', '→ AWS Config']
          ],
          s: ['AWS Artifact', 'AWS KMS', 'AWS CloudHSM', 'ACM', 'Amazon GuardDuty', 'Amazon Inspector', 'AWS Security Hub', 'Amazon Macie', 'Amazon Detective', 'AWS Shield', 'Amazon CloudWatch', 'AWS CloudTrail', 'AWS Config', 'AWS Audit Manager']
        },
        {
          c: '2.3',
          t: 'Manajemen akses & identitas (IAM)',
          d: 'Mengatur siapa boleh melakukan apa, melindungi akun root, dan menyimpan kredensial dengan aman.',
          p: [
            '<b>AWS IAM</b>: <b>Users</b> (identitas individual), <b>Groups</b> (kumpulan user dengan izin sama), <b>Roles</b> (kredensial sementara — wajib dipakai untuk EC2, Lambda, dan akses lintas akun / cross-account), serta <b>Policies</b> (dokumen JSON: AWS managed, customer managed, inline; identity-based vs resource-based; ditambah SCP di Organizations).',
            '<b>Principle of least privilege</b>: beri izin seminimal mungkin yang benar-benar dibutuhkan untuk menyelesaikan pekerjaan.',
            '<b>Tugas khusus Root User saja</b>: ubah email/password/nama akun root, tutup akun AWS, ubah/batalkan paket AWS Support, pulihkan izin IAM saat terkunci, daftar sebagai penjual di Reserved Instance Marketplace, dan aktifkan MFA Delete di bucket S3.',
            '<b>Melindungi Root User</b>: wajib aktifkan <b>MFA</b>, jangan buat (atau hapus) root access keys, simpan kredensial rapat-rapat, dan gunakan user IAM atau <b>AWS IAM Identity Center</b> untuk kerja harian.',
            '<b>Autentikasi &amp; federasi</b>: <b>MFA</b>, <b>AWS IAM Identity Center</b> (SSO terpusat lintas akun AWS Organizations &amp; aplikasi cloud), <b>Amazon Cognito</b> (login/signup user untuk aplikasi web &amp; mobile), <b>AWS Directory Service</b> (integrasi Active Directory), serta identitas terfederasi (SAML/OIDC).',
            '<b>Kredensial &amp; rahasia</b>: atur <b>IAM password policy</b>, hindari hardcode access keys, simpan &amp; rotasi otomatis password DB/API key dengan <b>AWS Secrets Manager</b>, atau simpan konfigurasi &amp; parameter terenkripsi di <b>AWS Systems Manager Parameter Store</b>.'
          ],
          k: [
            ['least privilege', 'izin seminimal mungkin'],
            ['temporary credentials / EC2 access S3', '→ IAM Role'],
            ['close account / change support plan', '→ Root User only'],
            ['protect root account', 'MFA, hapus access key, pakai IAM'],
            ['centralized SSO across accounts', '→ IAM Identity Center'],
            ['web/mobile user sign-up & sign-in', '→ Amazon Cognito'],
            ['store & auto-rotate DB passwords', '→ Secrets Manager'],
            ['store config / secrets hierarchy', '→ Systems Manager Parameter Store'],
            ['federated identity / Active Directory', '→ Identity Center / Directory Service']
          ],
          s: ['AWS IAM', 'AWS IAM Identity Center', 'Amazon Cognito', 'AWS Directory Service', 'AWS Secrets Manager', 'AWS Systems Manager', 'AWS Organizations']
        },
        {
          c: '2.4',
          t: 'Komponen proteksi & sumber info keamanan AWS',
          d: 'Layanan pelindung aplikasi/jaringan, produk pihak ketiga, dan dokumentasi resmi keamanan AWS.',
          p: [
            '<b>AWS WAF</b> (Web Application Firewall): lindungi aplikasi web (CloudFront, ALB, API Gateway) dari serangan HTTP/HTTPS Layer 7 seperti <b>SQL injection</b> dan <b>cross-site scripting (XSS)</b>.',
            '<b>AWS Shield</b>: perlindungan dari serangan <b>DDoS</b>. <b>Shield Standard</b> aktif otomatis &amp; gratis untuk semua pelanggan; <b>Shield Advanced</b> berbayar dengan proteksi lebih dalam, akses 24/7 ke AWS Shield Response Team (SRT), dan proteksi biaya lonjakan scaling akibat DDoS.',
            '<b>AWS Firewall Manager</b>: kelola aturan WAF, Shield Advanced, VPC Security Groups, dan Network Firewall secara terpusat di banyak akun dalam AWS Organizations.',
            '<b>AWS Resource Access Manager (AWS RAM)</b>: bagikan resource AWS tertentu (seperti subnet atau Transit Gateway) secara aman antar akun tanpa duplikasi.',
            '<b>AWS Marketplace</b>: katalog untuk membeli dan men-deploy produk keamanan pihak ketiga (seperti next-gen firewall, SIEM, endpoint protection) langsung ke akun AWS.',
            '<b>Sumber informasi keamanan resmi</b>: <b>AWS Security Center</b> (info fitur &amp; program keamanan), <b>AWS Security Blog</b> (artikel mendalam &amp; update), dan <b>AWS Knowledge Center</b> (tanya-jawab &amp; troubleshooting).',
            '<b>AWS Trusted Advisor</b>: memeriksa potensi celah keamanan akun secara otomatis (mis. port Security Group terbuka ke 0.0.0.0/0, bucket S3 publik, MFA root belum aktif, access key terekspos).'
          ],
          k: [
            ['SQL injection / XSS / HTTP filter', '→ AWS WAF'],
            ['DDoS protection (free automatic)', '→ AWS Shield Standard'],
            ['DDoS cost protection / 24/7 SRT', '→ AWS Shield Advanced'],
            ['manage WAF & Shield across accounts', '→ AWS Firewall Manager'],
            ['third-party firewall / SIEM', '→ AWS Marketplace'],
            ['share subnets / resources across accounts', '→ AWS RAM'],
            ['check open ports / root MFA / public S3', '→ AWS Trusted Advisor'],
            ['official security articles & guidance', '→ AWS Security Blog / Security Center']
          ],
          s: ['AWS WAF', 'AWS Shield', 'AWS Firewall Manager', 'Amazon GuardDuty', 'AWS RAM', 'AWS Marketplace', 'AWS Trusted Advisor']
        }
      ]
    },
    {
      id: 'clf-d3',
      n: 3,
      name: 'Cloud Technology and Services',
      idn: 'Teknologi & Layanan Cloud',
      weight: '34%',
      one: 'Infrastruktur global dan layanan inti AWS: compute, database, jaringan, storage, AI/ML, analitik, dan integrasi.',
      to: 'Setelah tahu layanan mana yang dipakai, hitung biaya dan pilih paket dukungan di Domain 4.',
      intro: 'Materi Domain 3 sedang ditambahkan.',
      from: '<b>Domain 2:</b> setiap layanan dikonfigurasi dengan IAM, enkripsi, dan kontrol jaringan.',
      next: '<b>Domain 4:</b> pemilihan layanan menentukan model harga, biaya transfer data, dan kebutuhan support.',
      flows: [],
      tasks: []
    },
    {
      id: 'clf-d4',
      n: 4,
      name: 'Billing, Pricing, and Support',
      idn: 'Tagihan, Harga & Dukungan',
      weight: '12%',
      one: 'Model harga compute & storage, alat anggaran dan tagihan, paket AWS Support, serta jaringan partner.',
      to: 'Hasil evaluasi biaya & kesehatan akun kembali menyempurnakan arsitektur di Domain 1.',
      intro: 'Materi Domain 4 sedang ditambahkan.',
      from: '<b>Domain 3:</b> arsitektur layanan yang dipilih memengaruhi biaya dan kebutuhan bantuan teknis.',
      next: '<b>Kembali ke Domain 1:</b> temuan biaya dan optimasi memicu rightsizing dan review Well-Architected.',
      flows: [],
      tasks: []
    }
  ],
  services: [],
  questions: []
};
