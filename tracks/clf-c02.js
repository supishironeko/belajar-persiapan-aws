/* Data materi AWS Certified Cloud Practitioner (CLF-C02)
   Selaras dengan exam-topics-clf-c02.md (4 domain, task 1.1–4.3, dan kamus layanan). */
window.TRACK_CLF = {
  code: 'CLF-C02',
  name: 'AWS Certified Cloud Practitioner',
  audience: 'Untuk siapa saja — baik peran non-teknis maupun teknis — yang ingin memahami dasar AWS Cloud, model keamanan, layanan inti, dan pengelolaan biayanya.',
  examFacts: [
    '{total} soal ({scored} dinilai + {unscored} tidak dinilai)',
    '{minutes} menit',
    'Skor lulus {pass} (skala 100–1000)',
    'USD 100'
  ],
  story: 'Keempat bab ini berjalan berurutan: mulai dari alasan bisnis dan prinsip desain di AWS Cloud, kunci akses serta keamanannya, pilih layanan compute, database, jaringan, dan storage yang sesuai, lalu atur tagihan serta paket dukungannya. Temuan dari pemantauan biaya dan kesehatan akun di Bab 4 kembali dipakai untuk menyempurnakan arsitektur di Bab 1.',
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
          s: ['AWS Global Infrastructure', 'Amazon EC2 Auto Scaling', 'Amazon CloudFront', 'AWS Organizations'],
          traps: [
            { id: 'C01', en: 'Agility shortens the time to experiment. Elasticity adjusts capacity to demand. Availability concerns continued access during failures.', id_text: 'Agility berarti cepat mencoba eksperimen, elasticity menyesuaikan kapasitas ke beban, dan availability menjaga akses saat gangguan.', url: 'https://docs.aws.amazon.com/whitepapers/latest/aws-overview/six-advantages-of-cloud-computing.html' }
          ]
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
          s: ['AWS Well-Architected Tool', 'AWS Trusted Advisor', 'AWS CloudFormation'],
          traps: [
            { id: 'C02', en: 'Operational excellence improves how you run and change systems. Reliability focuses on correct operation and recovery after failure.', id_text: 'Bedakan antara memperbaiki proses operasi dan memastikan sistem pulih dari kegagalan.', url: 'https://docs.aws.amazon.com/wellarchitected/latest/framework/workloads.html' },
            { id: 'C03', en: 'Security protects data and access. Performance efficiency chooses suitable resource types. Cost optimization removes ineffective spend. Sustainability reduces environmental impact.', id_text: 'Cari dulu sasaran utama yang diminta soal sebelum memilih salah satu dari enam pilar.', url: 'https://docs.aws.amazon.com/wellarchitected/latest/framework/workloads.html' }
          ]
        },
        {
          c: '1.3',
          t: 'Strategi migrasi & AWS Cloud Adoption Framework (CAF)',
          d: 'Cara organisasi merencanakan transisi ke cloud dan memilih strategi migrasi tiap aplikasi.',
          p: [
            '<b>AWS CAF</b> memandu transformasi cloud lewat <b>6 perspektif</b>: 3 fokus bisnis (<b>Business, People, Governance</b>) dan 3 fokus teknis (<b>Platform, Security, Operations</b>).',
            'Manfaat bisnis utama AWS CAF: <b>reduced business risk</b>, <b>improved ESG performance</b> (environmental, social, governance), <b>increased revenue</b>, dan <b>increased operational efficiency</b>.',
            '<b>7 Rs strategi migrasi</b>: <b>Retire</b> (matikan aplikasi tak terpakai) · <b>Retain</b> (biarkan dulu di on-prem) · <b>Rehost</b> (lift-and-shift tanpa ubah kode) · <b>Relocate</b> (pindah level hypervisor, mis. VMware) · <b>Replatform</b> (optimasi ringan seperti pindah ke RDS) · <b>Repurchase</b> (pindah ke SaaS) · <b>Refactor / Re-architect</b> (desain ulang jadi cloud-native).',
            'Alat migrasi: <b>AWS Transform</b> dan <b>AWS Transform MGN</b> (nama baru dari <em>AWS Application Migration Service</em> untuk rehost otomatis ke EC2; replikasi agentless MGN dijadwalkan berakhir 15 Des 2027, MGN tetap berlanjut), <b>Migration Evaluator</b> (business case &amp; estimasi TCO), serta alat lama <b>Application Discovery Service</b> &amp; <b>Migration Hub</b> (keduanya sudah tutup untuk pelanggan baru, gunakan AWS Transform).',
            'Migrasi data &amp; DB: <b>AWS DMS</b> (replikasi database berkelanjutan dengan downtime minimal), <b>AWS SCT</b> (konversi skema antar engine DB berbeda), serta <b>AWS DataSync</b> atau <b>AWS Data Transfer Terminal</b> (bawa media fisik ke fasilitas AWS) untuk transfer data besar. <em>Catatan: Snowball Edge sudah dihentikan.</em>'
          ],
          k: [
            ['Business, People, Governance', 'perspektif bisnis AWS CAF'],
            ['Platform, Security, Operations', 'perspektif teknis AWS CAF'],
            ['reduced business risk / ESG', 'manfaat bisnis AWS CAF'],
            ['lift-and-shift', '→ Rehost (AWS Transform MGN)'],
            ['move to SaaS', '→ Repurchase'],
            ['lift, tinker, and shift', '→ Replatform'],
            ['re-architect / cloud-native', '→ Refactor'],
            ['database replication / minimal downtime', '→ AWS DMS'],
            ['large data transfer (current)', '→ DataSync / Data Transfer Terminal (Snowball Edge sudah dihentikan)']
          ],
          s: ['AWS CAF', 'AWS Transform MGN', 'AWS Migration Hub', 'AWS Application Discovery Service', 'Migration Evaluator', 'AWS DMS', 'AWS SCT', 'AWS Snow Family', 'AWS Prescriptive Guidance'],
          traps: [
            { id: 'C04', en: 'CAF Business links investments to outcomes. People develops readiness and skills. Governance prioritizes initiatives and manages risk.', id_text: 'Perspektif bisnis CAF memisahkan hasil bisnis, kesiapan orang, dan pengelolaan risiko.', url: 'https://docs.aws.amazon.com/whitepapers/latest/overview-aws-cloud-adoption-framework/foundational-capabilities.html' },
            { id: 'C05', en: 'CAF Platform builds the environment, Security protects it and Operations keeps services running. Envision, Align, Launch and Scale are phases.', id_text: 'Perspektif CAF membagi tanggung jawab tim, sedangkan Envision, Align, Launch, dan Scale adalah fase transformasi.', url: 'https://docs.aws.amazon.com/whitepapers/latest/overview-aws-cloud-adoption-framework/your-cloud-transformation-journey.html' },
            { id: 'C06', en: 'Retire an unused system, retain a constrained one, repurchase when replacing it with a new product such as SaaS.', id_text: 'Matikan sistem tak terpakai dengan retire, tunda yang terkendala dengan retain, atau ganti produk dengan repurchase.', url: 'https://docs.aws.amazon.com/prescriptive-guidance/latest/large-migration-guide/migration-strategies.html' },
            { id: 'C07', en: 'Rehost moves with minimal change. Relocate moves the underlying platform at scale. Replatform adjusts a component. Refactor redesigns the application.', id_text: 'Bedakan pindah server apa adanya, pindah platform virtualisasi sekaligus, ubah komponen, atau rombak desain aplikasi.', url: 'https://docs.aws.amazon.com/prescriptive-guidance/latest/large-migration-guide/migration-strategies.html' }
          ]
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
            ['Free Tier (paket baru)', 'paket Free hingga 6 bulan atau kredit habis (s.d. USD 200)']
          ],
          s: ['AWS Pricing Calculator', 'AWS Compute Optimizer', 'AWS License Manager', 'Migration Evaluator', 'AWS Trusted Advisor'],
          traps: [
            { id: 'C08', en: 'Compare license-included cost with eligible BYOL terms. A Dedicated Host gives hardware visibility but does not create license rights.', id_text: 'Periksa dulu hak lisensi software sebelum memilih Dedicated Host karena host fisik tidak otomatis menciptakan hak BYOL.', url: 'https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/dedicated-hosts-overview.html' }
          ]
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
            ['Amazon RDS (Managed)', 'AWS urus patch OS & engine; pelanggan rencanakan major upgrade, akses, Multi-AZ, data'],
            ['AWS Lambda / S3 (Serverless)', 'AWS urus infra & runtime terkelola; pelanggan urus kode, rebuild container image, IAM, data']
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
            '<b>Pergeseran tanggung jawab per layanan</b>: di <b>EC2</b>, pelanggan wajib patch guest OS &amp; aplikasi; di <b>Amazon RDS standar</b>, AWS mem-patch OS &amp; minor patch engine sementara pelanggan tetap merencanakan <b>major version upgrade</b>, memilih opsi ketersediaan (Multi-AZ), firewall, dan data; di <b>Lambda (managed runtime) &amp; S3</b>, AWS mengurus host &amp; runtime terkelola sementara pelanggan mengurus kode, izin IAM/bucket policy, data, dan <b>membangun ulang/redeploy container image</b> jika memakai Lambda container image.'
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
          s: ['Amazon EC2', 'Amazon RDS', 'AWS Lambda', 'Amazon S3'],
          traps: [
            { id: 'C09', en: 'AWS maintains physical infrastructure. On EC2 the customer patches the guest OS. With a standard managed RDS instance the customer still plans major version changes.', id_text: 'Semakin terkelola layanannya tanggung jawab bergeser ke AWS, tetapi pada RDS standar major upgrade tetap direncanakan pelanggan.', url: 'https://aws.amazon.com/compliance/shared-responsibility-model/' },
            { id: 'C10', en: 'For Lambda container images, customers rebuild and redeploy images to consume runtime fixes. AWS manages the underlying host.', id_text: 'Jika memakai Lambda container image, pembaruan runtime lewat build dan deploy ulang image tetap tugas pemilik aplikasi.', url: 'https://docs.aws.amazon.com/lambda/latest/dg/runtimes-update.html' }
          ]
        },
        {
          c: '2.2',
          t: 'Keamanan, tata kelola, dan kepatuhan (Compliance)',
          d: 'Bukti kepatuhan, enkripsi data, layanan proteksi ancaman, serta pencatatan log & audit.',
          p: [
            '<b>AWS Artifact</b> = portal gratis untuk mengunduh <b>Reports</b> kepatuhan AWS (SOC 2, ISO 27001, PCI DSS) dan mengelola <b>Agreements</b> (mis. BAA untuk HIPAA).',
            'Kebutuhan kepatuhan berbeda menurut wilayah &amp; industri (GDPR, HIPAA, PCI DSS) dan cakupan kepatuhannya juga berbeda antar layanan AWS (cek daftar layanan eligible).',
            '<b>Enkripsi</b>: <b>in transit</b> pakai TLS/HTTPS dan sertifikat dari <b>AWS Certificate Manager (ACM)</b>; <b>at rest</b> pakai <b>AWS KMS</b> (kunci terkelola) atau <b>AWS CloudHSM</b> (hardware HSM khusus single-tenant untuk regulasi ketat).',
            'Deteksi &amp; proteksi: <b>Amazon GuardDuty</b> (deteksi ancaman cerdas berbasis ML dari log), <b>Amazon Inspector</b> (scan kerentanan otomatis di EC2, ECR, Lambda), <b>AWS Security Hub CSPM</b> (dalam keluarga <em>AWS Security Hub</em> — pusat temuan keamanan &amp; cek standar seperti CIS), <b>Amazon Macie</b> (temukan data sensitif/PII di S3), <b>Amazon Detective</b> (investigasi akar masalah temuan keamanan).',
            'Governance, monitoring &amp; audit: <b>Amazon CloudWatch</b> (metrik, log, alarm), <b>AWS CloudTrail</b> (log audit siapa memanggil API apa), <b>AWS Config</b> (rekam &amp; evaluasi perubahan konfigurasi resource), <b>VPC Flow Logs</b> (metadata arus trafik IP accept/reject), <b>AWS Audit Manager</b> (kumpulkan bukti audit internal, <em>khusus pelanggan lama</em> — jangan gantikan dengan Artifact yang hanya berisi laporan AWS), serta <b>access reports</b> (IAM Credential Report, IAM Access Analyzer).'
          ],
          k: [
            ['SOC / ISO reports / BAA agreements', '→ AWS Artifact (bukan bukti internal)'],
            ['encryption in transit / SSL-TLS certs', '→ ACM'],
            ['manage encryption keys (at rest)', '→ AWS KMS'],
            ['dedicated single-tenant HSM', '→ AWS CloudHSM'],
            ['intelligent threat detection', '→ Amazon GuardDuty'],
            ['automated vulnerability scan', '→ Amazon Inspector'],
            ['CIS standards checks / security posture', '→ AWS Security Hub CSPM'],
            ['discover PII in S3', '→ Amazon Macie'],
            ['who called which API', '→ AWS CloudTrail'],
            ['track resource configuration compliance', '→ AWS Config']
          ],
          s: ['AWS Artifact', 'AWS KMS', 'AWS CloudHSM', 'ACM', 'Amazon GuardDuty', 'Amazon Inspector', 'AWS Security Hub', 'Amazon Macie', 'Amazon Detective', 'AWS Shield', 'Amazon CloudWatch', 'AWS CloudTrail', 'AWS Config', 'AWS Audit Manager'],
          traps: [
            { id: 'C11', en: 'Artifact provides AWS assurance reports. Confirm the specific service and program are in scope and separately assess your own configuration.', id_text: 'Laporan di AWS Artifact membuktikan kepatuhan AWS, bukan otomatis membuat konfigurasi aplikasimu patuh.', url: 'https://aws.amazon.com/compliance/services-in-scope/' },
            { id: 'C12', en: 'CloudTrail records API activity, Config records resource configurations and CloudWatch alarms signal metric thresholds. VPC Flow Logs capture traffic metadata.', id_text: 'Bedakan siapa memanggil API di CloudTrail, riwayat resource di Config, alarm metrik di CloudWatch, dan arus IP di VPC Flow Logs.', url: 'https://docs.aws.amazon.com/awscloudtrail/latest/userguide/cloudtrail-user-guide.html' }
          ]
        },
        {
          c: '2.3',
          t: 'Manajemen akses & identitas (IAM)',
          d: 'Mengatur siapa boleh melakukan apa, melindungi akun root, dan menyimpan kredensial dengan aman.',
          p: [
            '<b>AWS IAM</b>: <b>Users</b> (identitas individual), <b>Groups</b> (kumpulan user dengan izin sama), <b>Roles</b> (kredensial sementara — umum dipakai untuk EC2, Lambda, dan akses lintas akun / cross-account; kebijakan berbasis resource / <b>resource-based policies</b> pada layanan yang mendukung juga dapat memberi akses lintas akun bersama izin pemanggil), serta <b>Policies</b> (dokumen JSON: AWS managed, customer managed, inline; ditambah <b>SCP</b> di Organizations yang hanya membatasi batas atas, bukan memberi izin).',
            '<b>Principle of least privilege</b>: beri izin seminimal mungkin yang benar-benar dibutuhkan untuk menyelesaikan pekerjaan.',
            '<b>Tugas khusus Root User saja</b>: ubah email/password root, tutup akun AWS <b>mandiri (standalone)</b> (akun anggota AWS Organizations bisa ditutup terpusat dari management account), pulihkan izin IAM saat terkunci, daftar sebagai penjual di Reserved Instance Marketplace, dan aktifkan MFA Delete di bucket S3.',
            '<b>Melindungi Root User</b>: wajib aktifkan <b>MFA</b>. <b>Jangan buat access key root. Hapus kunci root yang sudah ada dan alihkan proses ke role sementara.</b> Simpan kredensial rapat-rapat, dan gunakan <b>AWS IAM Identity Center</b> atau role IAM untuk kerja harian.',
            '<b>Autentikasi &amp; federasi</b>: <b>MFA</b>, <b>AWS IAM Identity Center</b> (SSO terpusat lintas akun AWS Organizations &amp; aplikasi cloud), <b>Amazon Cognito</b> (login/signup user untuk aplikasi web &amp; mobile), <b>AWS Directory Service</b> (integrasi Active Directory), serta identitas terfederasi (SAML/OIDC).',
            '<b>Kredensial &amp; rahasia</b>: atur <b>IAM password policy</b>, hindari hardcode access keys, simpan &amp; rotasi otomatis password DB/API key dengan <b>AWS Secrets Manager</b>, atau simpan konfigurasi &amp; parameter terenkripsi di <b>AWS Systems Manager Parameter Store</b>.'
          ],
          k: [
            ['least privilege', 'izin seminimal mungkin'],
            ['temporary credentials / EC2 access S3', '→ IAM Role'],
            ['close account / change root password / S3 MFA Delete', '→ Root User only'],
            ['protect root account', 'MFA, hapus access key, pakai IAM'],
            ['centralized SSO across accounts', '→ IAM Identity Center'],
            ['web/mobile user sign-up & sign-in', '→ Amazon Cognito'],
            ['store & auto-rotate DB passwords', '→ Secrets Manager'],
            ['store config / secrets hierarchy', '→ Systems Manager Parameter Store'],
            ['federated identity / Active Directory', '→ Identity Center / Directory Service']
          ],
          s: ['AWS IAM', 'AWS IAM Identity Center', 'Amazon Cognito', 'AWS Directory Service', 'AWS Secrets Manager', 'AWS Systems Manager', 'AWS Organizations'],
          traps: [
            { id: 'C13', en: 'MFA strengthens authentication. IAM policies govern authorization. An explicit applicable deny overrides an allow.', id_text: 'Verifikasi identitas lewat MFA berbeda dari pemberian izin kebijakan, dan explicit deny selalu mengalahkan allow.', url: 'https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_evaluation-logic.html' },
            { id: 'C14', en: 'An SCP sets limits in member accounts. Attaching an SCP does not grant a developer access. Grant actions through appropriate IAM permissions.', id_text: 'SCP hanya memasang batas atas izin di akun anggota dan tidak pernah memberi akses tanpa kebijakan IAM.', url: 'https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_policies_scps.html' },
            { id: 'C15', en: 'Use federation for a workforce and temporary credentials for workloads. A credential report helps audit IAM user MFA, passwords and access keys.', id_text: 'Pakai kredensial sementara untuk beban kerja dan unduh IAM credential report untuk audit MFA serta kunci pengguna.', url: 'https://docs.aws.amazon.com/IAM/latest/UserGuide/id_credentials_getting-report.html' },
            { id: 'C16', en: 'A standalone account needs root to close. Member accounts can be closed centrally. Avoid creating root keys and remove existing ones.', id_text: 'Akun mandiri butuh root untuk ditutup sedangkan akun anggota Organizations bisa ditutup terpusat, dan jangan pernah simpan root access key.', url: 'https://docs.aws.amazon.com/IAM/latest/UserGuide/id_root-user.html' }
          ]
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
          s: ['AWS WAF', 'AWS Shield', 'AWS Firewall Manager', 'Amazon GuardDuty', 'AWS RAM', 'AWS Marketplace', 'AWS Trusted Advisor'],
          traps: [
            { id: 'C17', en: 'For compliance control results use Security Hub CSPM. For best-practice recommendations including service limits use Trusted Advisor.', id_text: 'Gunakan Security Hub CSPM untuk hasil pemeriksaan standar seperti CIS dan Trusted Advisor untuk saran best practice serta batas layanan.', url: 'https://docs.aws.amazon.com/securityhub/latest/userguide/what-is-securityhub.html' }
          ]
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
      intro: 'Domain dengan bobot terbesar (34%). Kamu belajar cara mengoperasikan AWS, peta infrastruktur globalnya, lalu memilih layanan yang tepat untuk compute, database, jaringan, storage, AI/ML, analitik, dan layanan pendukung lainnya.',
      from: '<b>Domain 2:</b> setiap layanan di bawah ini berjalan dengan kontrol IAM, enkripsi, dan keamanan jaringan yang kamu pelajari.',
      next: '<b>Domain 4:</b> jenis layanan, kelas storage, dan pola transfer data di sini langsung menentukan tagihan dan kebutuhan support.',
      nestTitle: 'Hirarki Infrastruktur Global AWS',
      nest: [
        ['AWS Global Cloud', 'jaringan cloud dan titik Edge Locations di seluruh dunia'],
        ['AWS Region', 'area geografis terisolasi dengan beberapa Availability Zone'],
        ['Availability Zone (AZ)', 'satu atau lebih data center terpisah tanpa single point of failure'],
        ['Discrete Data Centers', 'daya, pendingin, dan jaringan fisik yang independen']
      ],
      flows: [
        {
          t: 'Infrastruktur global & strategi ketersediaan',
          s: [
            ['Edge Locations', 'cache konten dekat user (CloudFront, Route 53, Global Accelerator)'],
            ['Pilih Region', 'cek compliance, latency, layanan tersedia, dan harga'],
            ['Multi-AZ', 'high availability di dalam 1 Region bila 1 AZ tumbang'],
            ['Multi-Region', 'disaster recovery, business continuity, latency global, data sovereignty']
          ],
          lp: '<b>Aturan cepat:</b> butuh <b>high availability</b> → Multi-AZ; butuh <b>DR lintas wilayah / data sovereignty</b> → Multi-Region.'
        },
        {
          t: 'Peta pilih layanan inti per kebutuhan',
          s: [
            ['Compute', 'EC2 (VM), ECS/EKS (container), Fargate/Lambda (serverless)'],
            ['Database', 'RDS/Aurora (SQL), DynamoDB (NoSQL), ElastiCache (in-memory)'],
            ['Storage', 'S3 (objek), EBS (blok), EFS/FSx (file), Storage Gateway (hybrid)'],
            ['Networking', 'VPC (SG/NACL), Route 53 (DNS), Direct Connect / VPN'],
            ['AI/ML & Analytics', 'SageMaker AI, Lex, Athena, Kinesis, Glue, Quick']
          ],
          lp: 'Pilih layanan <b>managed / serverless</b> bila soal menekankan <em>minimal operational overhead</em>.'
        }
      ],
      tasks: [
        {
          c: '3.1',
          t: 'Cara deploy & mengoperasikan AWS Cloud',
          d: 'Pilihan akses AWS, operasi sekali jalan vs berulang, dan model deployment cloud.',
          p: [
            '<b>Cara mengakses AWS</b>: <b>AWS Management Console</b> (UI web, cocok untuk belajar &amp; tugas sekali jalan), <b>AWS CLI</b> (command line &amp; skrip otomatisasi), <b>AWS SDKs &amp; APIs</b> (panggil layanan AWS langsung dari kode aplikasi).',
            '<b>Infrastructure as Code (IaC)</b>: gunakan <b>AWS CloudFormation</b> (template JSON/YAML) agar provisioning infrastruktur bisa diulang secara konsisten, bebas error manual, dan bisa disimpan di version control.',
            '<b>Sekali jalan vs berulang</b>: tugas ad-hoc / eksplorasi → Management Console; deployment berulang lintas environment (dev/staging/prod) → <b>CloudFormation</b>, <b>Elastic Beanstalk</b>, <b>AWS Service Catalog</b> (katalog template terstandardisasi), <b>AWS Control Tower</b> (multi-account landing zone), atau <b>AWS Systems Manager</b> (kelola &amp; patch fleet server).',
            '<b>Model deployment cloud</b>: <b>Cloud / All-in</b> (seluruh aplikasi berjalan penuh di AWS), <b>Hybrid</b> (gabungan on-premises + AWS lewat Direct Connect, VPN, Storage Gateway, atau <b>AWS Outposts</b>), dan <b>On-premises</b> (data center lokal / private cloud).'
          ],
          k: [
            ['repeatable infrastructure / template', '→ AWS CloudFormation (IaC)'],
            ['one-time task / visual UI', '→ AWS Management Console'],
            ['programmatic access in app code', '→ AWS SDKs / APIs'],
            ['automate via scripts / terminal', '→ AWS CLI'],
            ['hybrid cloud (on-prem + AWS)', '→ Hybrid deployment / Outposts'],
            ['patch & manage EC2 fleet', '→ AWS Systems Manager'],
            ['multi-account landing zone', '→ AWS Control Tower'],
            ['pre-approved IT catalogs', '→ AWS Service Catalog']
          ],
          s: ['AWS Management Console', 'AWS CLI', 'AWS SDKs', 'AWS CloudFormation', 'AWS Elastic Beanstalk', 'AWS Systems Manager', 'AWS Control Tower', 'AWS Service Catalog', 'AWS Outposts'],
          traps: [
            { id: 'C18', en: 'Use the console for a visual one-off, the CLI for shell automation and CloudFormation for a repeatable declaration of desired resources.', id_text: 'Pilih Console untuk tugas visual sekali jalan, CLI untuk skrip terminal, dan CloudFormation untuk templat infrastruktur berulang.', url: 'https://aws.amazon.com/cloudformation/' }
          ]
        },
        {
          c: '3.2',
          t: 'AWS Global Infrastructure',
          d: 'Hubungan Region, Availability Zone, Edge Location, dan kapan butuh Multi-AZ atau Multi-Region.',
          p: [
            '<b>AWS Region</b> = wilayah geografis terisolasi yang terdiri dari beberapa Availability Zone terpisah. Pilih Region berdasarkan 4 faktor: <b>compliance / data governance</b>, <b>latency</b> ke pengguna, <b>ketersediaan layanan</b>, dan <b>harga</b>.',
            '<b>Availability Zone (AZ)</b> = satu atau lebih data center fisik diskrit dengan pasokan listrik, pendingin, dan jaringan terpisah; antar-AZ terhubung fiber privat latensi sangat rendah dan <b>tidak berbagi single point of failure</b>.',
            '<b>Multi-AZ</b> = menempatkan aplikasi/database di minimal 2 AZ dalam satu Region untuk mencapai <b>high availability</b> dan fault tolerance.',
            '<b>Multi-Region</b> = menjalankan beban kerja di lebih dari satu Region untuk <b>disaster recovery (DR)</b>, <b>business continuity</b>, <b>low latency</b> bagi pengguna global, dan <b>data sovereignty</b> (aturan data wajib tinggal di negara tertentu).',
            '<b>Edge Locations</b> = titik kehadiran global untuk mempercepat pengiriman konten &amp; DNS dekat pengguna lewat <b>Amazon CloudFront</b> (CDN), <b>Amazon Route 53</b>, dan <b>AWS Global Accelerator</b>.'
          ],
          k: [
            ['multiple isolated AZs', '→ AWS Region'],
            ['discrete data centers, no single point of failure', '→ Availability Zone (AZ)'],
            ['high availability in one Region', '→ Multi-AZ'],
            ['DR / business continuity / data sovereignty', '→ Multi-Region'],
            ['cache content close to global users', '→ Edge Locations / CloudFront'],
            ['AWS hardware in customer data center', '→ AWS Outposts']
          ],
          s: ['Amazon CloudFront', 'Amazon Route 53', 'AWS Global Accelerator', 'AWS Outposts'],
          traps: [
            { id: 'C19', en: 'Independent AZs in one Region mitigate local failures. Multi-Region can address regional disruption. Verify residency requirements before copying data.', id_text: 'Tentukan apakah ancaman berada di tingkat satu data center atau satu Region, dan periksa aturan lokasi data sebelum menyalin ke luar Region.', url: 'https://docs.aws.amazon.com/global-infrastructure/latest/regions/aws-regions-availability-zones.html' },
            { id: 'C20', en: 'A Local Zone places selected resources nearer a metro area. An edge cache serves content near viewers. Neither implies a new Region.', id_text: 'Local Zone menempatkan komputasi dekat kota sedangkan edge location menyimpan cache konten, dan keduanya bukan Region baru.', url: 'https://docs.aws.amazon.com/global-infrastructure/latest/regions/aws-regions-availability-zones.html' }
          ]
        },
        {
          c: '3.3',
          t: 'Layanan Compute AWS',
          d: 'Server virtual EC2, container, serverless, auto scaling, dan load balancer.',
          p: [
            '<b>Amazon EC2</b> = server virtual (IaaS) dengan kontrol penuh OS. Keluarga instance: <b>General Purpose</b> (seimbang: web, app) · <b>Compute Optimized</b> (CPU tinggi: HPC, gaming, batch) · <b>Memory Optimized</b> (RAM besar: in-memory DB, big data) · <b>Storage Optimized</b> (IOPS lokal tinggi: NoSQL, data warehouse) · <b>Accelerated Computing</b> (GPU/ML).',
            '<b>Container</b>: <b>Amazon ECS</b> (orkestrasi container bawaan AWS), <b>Amazon EKS</b> (Kubernetes terkelola), dan <b>Amazon ECR</b> (registry penyimpanan image container).',
            '<b>Serverless compute</b>: <b>AWS Lambda</b> (jalankan kode event-driven tanpa kelola server, bayar per eksekusi/durasi) dan <b>AWS Fargate</b> (mesin compute serverless untuk menjalankan container ECS/EKS tanpa urus EC2).',
            'Compute lainnya: <b>AWS Elastic Beanstalk</b> (PaaS — cukup unggah kode, AWS atur kapasitas, load balancing, scaling), <b>Amazon Lightsail</b> (VPS sederhana berharga bulanan tetap), dan <b>AWS Batch</b> (proses ribuan pekerjaan batch otomatis).',
            '<b>Auto Scaling</b> (EC2 Auto Scaling / AWS Auto Scaling) memberi <b>elasticity</b> dengan menambah/mengurangi kapasitas otomatis mengikuti beban. <b>Elastic Load Balancing (ELB)</b> membagi traffic ke beberapa target sehat: <b>ALB</b> (HTTP/HTTPS Layer 7), <b>NLB</b> (TCP/UDP performa ekstrem Layer 4), dan <b>GWLB</b> (appliance keamanan pihak ketiga).'
          ],
          k: [
            ['CPU-intensive workloads', '→ Compute Optimized EC2'],
            ['high RAM / in-memory workloads', '→ Memory Optimized EC2'],
            ['high local disk IOPS', '→ Storage Optimized EC2'],
            ['managed Kubernetes', '→ Amazon EKS'],
            ['serverless containers', '→ AWS Fargate'],
            ['event-driven code, no servers', '→ AWS Lambda'],
            ['upload code, PaaS managed infra', '→ Elastic Beanstalk'],
            ['simple fixed-price VPS', '→ Amazon Lightsail'],
            ['distribute HTTP/HTTPS traffic', '→ Application Load Balancer (ALB)'],
            ['automatic elasticity', '→ AWS Auto Scaling']
          ],
          s: ['Amazon EC2', 'AWS Lambda', 'AWS Fargate', 'Amazon ECS', 'Amazon EKS', 'Amazon ECR', 'AWS Elastic Beanstalk', 'Amazon Lightsail', 'AWS Batch', 'AWS Auto Scaling', 'Elastic Load Balancing'],
          traps: [
            { id: 'C21', en: 'Storage optimized targets high local disk I/O. Memory optimized fits large working sets in RAM. Compute optimized fits CPU-heavy jobs.', id_text: 'Kenali hambatan utama beban kerja antara disk lokal, kapasitas RAM, atau kekuatan CPU sebelum memilih keluarga EC2.', url: 'https://docs.aws.amazon.com/decision-guides/latest/decision-guides/choosing-aws-compute-service.html' },
            { id: 'C22', en: 'ECR stores images, ECS and EKS orchestrate containers, and Fargate supplies serverless compute for supported tasks or pods.', id_text: 'Bedakan tempat simpan image di ECR, orkestrasi container di ECS atau EKS, dan mesin serverless di Fargate.', url: 'https://aws.amazon.com/ecr/' }
          ]
        },
        {
          c: '3.4',
          t: 'Layanan Database AWS',
          d: 'Self-managed vs managed DB, relasional, NoSQL, in-memory, dan migrasi database.',
          p: [
            '<b>EC2-hosted DB vs Managed DB</b>: jalankan DB di EC2 kalau butuh kontrol penuh OS/engine custom (tapi kamu wajib urus patch, backup, HA); pakai <b>AWS managed DB</b> supaya AWS mengurus patching OS/minor engine dan backup otomatis, sementara pada <b>RDS standar</b> pelanggan tetap merencanakan <b>major version upgrade</b> dan memilih deployment <b>Multi-AZ</b> yang sesuai untuk failover.',
            '<b>Database Relasional (SQL)</b>: <b>Amazon RDS</b> (mendukung PostgreSQL, MySQL, MariaDB, Oracle, SQL Server, Db2; Multi-AZ untuk HA, Read Replicas untuk skalakan baca) dan <b>Amazon Aurora</b> (cloud-native kompatibel MySQL/PostgreSQL, hingga 5× lebih cepat dari MySQL &amp; 3× dari PostgreSQL, storage auto-scale).',
            '<b>NoSQL &amp; Purpose-built</b>: <b>Amazon DynamoDB</b> (key-value &amp; dokumen serverless, latensi milidetik satu digit di skala apa pun), <b>Amazon DocumentDB</b> (database dokumen JSON kompatibel MongoDB), dan <b>Amazon Neptune</b> (graph database untuk relasi kompleks seperti jejaring sosial &amp; deteksi fraud).',
            '<b>In-memory</b>: <b>Amazon ElastiCache</b> (Valkey, Redis, Memcached) untuk caching berlatensi mikrodetik guna meringankan beban database utama.',
            '<b>Migrasi database</b>: <b>AWS DMS</b> (replikasi data terus-menerus dengan downtime minimal, homogen maupun heterogen) dan <b>AWS SCT</b> (konversi skema &amp; kode DB antar engine berbeda, mis. Oracle ke PostgreSQL).'
          ],
          k: [
            ['managed relational SQL DB', '→ Amazon RDS'],
            ['cloud-native MySQL/PostgreSQL, 5x faster', '→ Amazon Aurora'],
            ['serverless NoSQL key-value, ms latency', '→ Amazon DynamoDB'],
            ['in-memory cache (Redis/Memcached)', '→ Amazon ElastiCache'],
            ['MongoDB-compatible JSON documents', '→ Amazon DocumentDB'],
            ['graph relationships / social network', '→ Amazon Neptune'],
            ['migrate DB with minimal downtime', '→ AWS DMS'],
            ['convert schema across DB engines', '→ AWS SCT']
          ],
          s: ['Amazon RDS', 'Amazon Aurora', 'Amazon DynamoDB', 'Amazon ElastiCache', 'Amazon DocumentDB', 'Amazon Neptune', 'AWS DMS', 'AWS SCT'],
          traps: [
            { id: 'C23', en: 'A traditional RDS Multi-AZ DB instance standby handles failover. Use a read replica for read scaling. Multi-AZ DB clusters are a different deployment.', id_text: 'Standby pada RDS Multi-AZ DB instance hanya untuk pemulihan failover, sedangkan peningkatan kapasitas baca memakai read replica.', url: 'https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/Concepts.MultiAZSingleStandby.html' },
            { id: 'C24', en: 'AWS SCT converts schema and code where possible. DMS moves data and can replicate ongoing changes. DMS also offers schema conversion, so specify the named desktop tool if testing SCT.', id_text: 'Konversi struktur skema antar engine berbeda dari menyalin dan mereplikasi perubahan data yang berjalan.', url: 'https://docs.aws.amazon.com/dms/latest/userguide/Welcome.html' }
          ]
        },
        {
          c: '3.5',
          t: 'Layanan Jaringan AWS (Networking)',
          d: 'Komponen VPC, Security Groups vs NACLs, DNS, CDN, dan koneksi hybrid ke on-premises.',
          p: [
            '<b>Amazon VPC</b> = jaringan virtual terisolasi milikmu. Di dalamnya ada <b>Public Subnets</b> (terhubung ke internet lewat <b>Internet Gateway / IGW</b>) dan <b>Private Subnets</b> (keluar ke internet untuk update lewat <b>NAT Gateway</b> tanpa bisa diakses langsung dari luar).',
            'Koneksi antar-VPC &amp; layanan: <b>VPC Peering</b> (hubungan 1-ke-1 antar VPC), <b>AWS Transit Gateway</b> (hub pusat menghubungkan banyak VPC &amp; on-premises), <b>AWS PrivateLink</b> (akses privat ke layanan AWS/partner tanpa internet publik), dan <b>Amazon API Gateway</b> (kelola REST/HTTP/WebSocket API).',
            '<b>Keamanan VPC</b>: <b>Security Groups</b> (level instance, <b>stateful</b> — balasan otomatis diizinkan, hanya punya aturan Allow) vs <b>Network ACLs / NACLs</b> (level subnet, <b>stateless</b> — cek inbound &amp; outbound terpisah, mendukung Allow &amp; Deny berurutan). <b>Amazon Inspector</b> juga memeriksa network reachability.',
            '<b>DNS &amp; Edge</b>: <b>Amazon Route 53</b> (layanan DNS terkelola, registrasi domain, health check, routing berbasis latency/geolocation/failover), <b>Amazon CloudFront</b> (CDN), dan <b>AWS Global Accelerator</b> (IP statis anycast lewat jaringan global AWS).',
            '<b>Koneksi ke on-premises</b>: <b>AWS Site-to-Site VPN</b> (terowongan terenkripsi lewat internet publik, cepat dipasang), <b>AWS Client VPN</b> (VPN untuk perangkat karyawan remote), dan <b>AWS Direct Connect</b> (kabel fiber privat khusus — bandwidth konsisten &amp; latensi rendah, butuh waktu pemasangan lebih lama).'
          ],
          k: [
            ['stateful firewall, instance-level, allow only', '→ Security Groups'],
            ['stateless firewall, subnet-level, allow & deny', '→ Network ACLs (NACLs)'],
            ['outbound internet from private subnet', '→ NAT Gateway'],
            ['public subnet internet access', '→ Internet Gateway (IGW)'],
            ['DNS service & domain routing', '→ Amazon Route 53'],
            ['dedicated private fiber to on-prem', '→ AWS Direct Connect'],
            ['encrypted tunnel over public internet', '→ AWS Site-to-Site VPN'],
            ['hub connecting many VPCs & on-prem', '→ AWS Transit Gateway'],
            ['private service access without internet', '→ AWS PrivateLink']
          ],
          s: ['Amazon VPC', 'Amazon Route 53', 'Amazon CloudFront', 'AWS Global Accelerator', 'AWS Direct Connect', 'AWS VPN', 'AWS Site-to-Site VPN', 'AWS Client VPN', 'AWS Transit Gateway', 'AWS PrivateLink', 'Amazon API Gateway', 'Amazon Inspector'],
          traps: [
            { id: 'C25', en: 'Security groups are stateful allow lists. Subnet NACLs have ordered allow/deny rules and require a return path.', id_text: 'NACL bersifat stateless sehingga aturan masuk dan aturan arus balik keluar harus diizinkan secara terpisah.', url: 'https://docs.aws.amazon.com/vpc/latest/userguide/infrastructure-security.html' },
            { id: 'C26', en: 'Route 53 answers DNS queries. CloudFront caches content. Global Accelerator supplies static entry IPs and steers traffic over the AWS network.', id_text: 'Bedakan layanan DNS di Route 53, cache konten di CloudFront, dan alamat IP publik tetap di Global Accelerator.', url: 'https://docs.aws.amazon.com/whitepapers/latest/aws-overview/networking-services.html' },
            { id: 'C27', en: 'A site-to-site VPN provides an encrypted tunnel. Direct Connect provides dedicated connectivity. Decide on encryption separately.', id_text: 'Koneksi fiber khusus lewat Direct Connect dan terowongan terenkripsi lewat VPN menjawab kebutuhan yang berbeda.', url: 'https://docs.aws.amazon.com/directconnect/latest/UserGuide/encryption-in-transit.html' }
          ]
        },
        {
          c: '3.6',
          t: 'Layanan Storage AWS',
          d: 'Object storage S3 & kelasnya, block storage, file storage, hybrid gateway, dan backup.',
          p: [
            '<b>Amazon S3</b> (Object Storage): kapasitas tak terbatas, durabilitas 99,999999999% (11 nines), cocok untuk file statis, backup, data lake. Kelas storage: <b>S3 Standard</b> (akses sering) · <b>S3 Intelligent-Tiering</b> (pola akses tidak diketahui/berubah-ubah, pindah tier otomatis) · <b>S3 Standard-IA</b> (jarang diakses, akses cepat, multi-AZ) · <b>S3 One Zone-IA</b> (jarang diakses, 1 AZ lebih murah, data mudah dibuat ulang) · <b>S3 Glacier Instant Retrieval</b> (arsip, ambil milidetik) · <b>S3 Glacier Flexible Retrieval</b> (arsip, menit–jam) · <b>S3 Glacier Deep Archive</b> (termurah, jangka panjang, ambil ≥12 jam).',
            '<b>S3 Lifecycle policies</b> = aturan otomatis memindahkan objek ke kelas lebih murah atau menghapusnya setelah jumlah hari tertentu.',
            '<b>Block Storage</b>: <b>Amazon EBS</b> (disk virtual persisten yang menempel ke EC2 di satu AZ; backup berupa snapshot ke S3) vs <b>EC2 Instance Store</b> (disk fisik sementara / ephemeral super cepat — data hilang saat instance stop/terminate).',
            '<b>File Storage</b>: <b>Amazon EFS</b> (file system NFS serverless &amp; elastis, bisa diakses bersamaan oleh banyak EC2 Linux lintas AZ) dan <b>Amazon FSx</b> (file system terkelola untuk Windows File Server, Lustre untuk HPC, NetApp ONTAP, OpenZFS).',
            '<b>Hybrid &amp; Backup</b>: <b>AWS Storage Gateway</b> (jembatan storage on-premises ke AWS dengan cache lokal: File, Volume, Tape Gateway), <b>AWS Backup</b> (kelola backup otomatis terpusat untuk EBS, RDS, DynamoDB, EFS, S3), dan <b>AWS Elastic Disaster Recovery (DRS)</b> (pemulihan bencana cepat).'
          ],
          k: [
            ['unknown / changing access patterns', '→ S3 Intelligent-Tiering'],
            ['lowest-cost long-term archive (12h+)', '→ S3 Glacier Deep Archive'],
            ['automatically transition / expire objects', '→ S3 Lifecycle policies'],
            ['persistent block volume for EC2', '→ Amazon EBS'],
            ['temporary / ephemeral high-speed disk', '→ EC2 Instance Store'],
            ['shared Linux NFS across multiple AZs', '→ Amazon EFS'],
            ['managed Windows SMB file server', '→ Amazon FSx'],
            ['on-prem cached access to cloud storage', '→ AWS Storage Gateway'],
            ['centralized automated backup across services', '→ AWS Backup']
          ],
          s: ['Amazon S3', 'Amazon S3 Glacier', 'Amazon EBS', 'Amazon EFS', 'Amazon FSx', 'AWS Storage Gateway', 'AWS Backup', 'AWS Elastic Disaster Recovery'],
          traps: [
            { id: 'C28', en: 'Instance store survives a normal reboot but loses data on stop or termination. An EBS volume is AZ-scoped. Check deletion settings before relying on persistence.', id_text: 'Instance store bertahan saat reboot biasa tetapi hilang saat stop atau terminate, dan selalu cek setelan hapus volume EBS.', url: 'https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/instance-store-lifetime.html' },
            { id: 'C29', en: 'Use EFS for shared NFS access and FSx for Windows File Server for native Windows SMB. EBS is block storage.', id_text: 'Protokol berbagi file menentukan pilihan antara EFS untuk NFS Linux dan FSx untuk Windows SMB.', url: 'https://aws.amazon.com/fsx/windows/' },
            { id: 'C30', en: 'S3 Lifecycle transitions or expires objects. AWS Backup centralizes backup policies across supported resources. Object Lock enforces version-level retention.', id_text: 'Bedakan memindahkan kelas di S3 Lifecycle, mencadangkan terpusat di AWS Backup, dan mencegah penghapusan dengan Object Lock.', url: 'https://docs.aws.amazon.com/AmazonS3/latest/userguide/object-lock.html' },
            { id: 'C31', en: 'Match the archive class to retrieval delay, minimum duration and retrieval fees. Deep Archive is a poor fit for millisecond reads.', id_text: 'Jangan memilih kelas arsip hanya dari harga simpan termurah karena waktu ambil dan biaya retrieval bisa jauh lebih tinggi.', url: 'https://docs.aws.amazon.com/AmazonS3/latest/userguide/storage-class-intro.html' }
          ]
        },
        {
          c: '3.7',
          t: 'Layanan AI/ML & Data Analytics AWS',
          d: 'Layanan AI/ML siap pakai, platform ML custom, serta layanan analitik data di AWS.',
          p: [
            '<b>Platform ML &amp; GenAI</b>: <b>Amazon SageMaker AI</b> (bangun, latih, dan deploy model ML custom skala besar; alias lama: Amazon SageMaker) dan <b>Amazon Q</b> (keluarga asisten GenAI di exam guide — catatan: <em>Q Business</em> khusus pelanggan lama, adopsi ruang kerja bisnis baru memakai <b>AWS Quick</b>; pendaftaran baru <em>Q Developer IDE</em> ditutup 15 Mei 2026 &amp; dukungan IDE berakhir 30 Apr 2027, skenario IDE baru memakai <b>Kiro</b>).',
            '<b>Layanan AI siap pakai (API)</b>: <b>Amazon Lex</b> (chatbot percakapan suara/teks) · <b>Amazon Comprehend</b> (NLP: sentimen, entitas, bahasa) · <b>Amazon Rekognition</b> (analisis gambar &amp; video) · <b>Amazon Textract</b> (ekstrak teks, form, tabel dari dokumen pindaian) · <b>Amazon Transcribe</b> (speech-to-text) · <b>Amazon Polly</b> (text-to-speech) · <b>Amazon Translate</b> (terjemahan bahasa) · <b>Amazon Kendra</b> (pencarian dokumen enterprise berbasis ML, <em>khusus pelanggan lama</em>).',
            '<b>Analytics di AWS</b>: <b>Amazon Athena</b> (query SQL serverless langsung di file S3 tanpa muat ke DB) · <b>Amazon Kinesis</b> (tangkap &amp; olah data streaming real-time) · <b>AWS Glue</b> (ETL serverless + Data Catalog) · <b>AWS Quick</b> (dulu <em>Amazon Quick / Quick Suite</em>; mencakup <b>AWS Quick Sight</b>, dulu <em>Amazon QuickSight</em>, untuk dashboard &amp; visualisasi BI) · <b>Amazon EMR</b> (proses big data Hadoop/Spark) · <b>Amazon Redshift</b> (data warehouse SQL skala petabyte) · <b>Amazon OpenSearch Service</b> (pencarian &amp; analitik log).'
          ],
          k: [
            ['build, train, deploy custom ML', '→ Amazon SageMaker AI'],
            ['conversational chatbot', '→ Amazon Lex'],
            ['sentiment analysis / NLP', '→ Amazon Comprehend'],
            ['extract text & tables from scanned PDFs', '→ Amazon Textract'],
            ['speech-to-text / text-to-speech', '→ Transcribe / Polly'],
            ['serverless SQL queries on S3', '→ Amazon Athena'],
            ['real-time data streaming', '→ Amazon Kinesis'],
            ['serverless ETL & Data Catalog', '→ AWS Glue'],
            ['BI dashboards & visualizations', '→ AWS Quick Sight (dulu Amazon QuickSight)'],
            ['petabyte SQL data warehouse', '→ Amazon Redshift']
          ],
          s: ['Amazon SageMaker AI', 'Amazon Q', 'Amazon Lex', 'Amazon Comprehend', 'Amazon Rekognition', 'Amazon Textract', 'Amazon Transcribe', 'Amazon Polly', 'Amazon Translate', 'Amazon Kendra', 'Amazon Athena', 'Amazon Kinesis', 'AWS Glue', 'AWS Quick', 'Amazon EMR', 'Amazon Redshift', 'Amazon OpenSearch Service'],
          traps: [
            { id: 'C32', en: 'Lex handles conversation, Polly produces speech and Translate changes languages. A chatbot can use multiple services.', id_text: 'Maksud percakapan ditangani Lex, keluaran suara oleh Polly, dan alih bahasa oleh Translate.', url: 'https://aws.amazon.com/lex/' }
          ]
        },
        {
          c: '3.8',
          t: 'Integrasi Aplikasi, Bisnis, DevTools, EUC, Frontend & IoT',
          d: 'Layanan penting lain yang masuk cakupan ujian CLF-C02.',
          p: [
            '<b>Application Integration</b>: <b>Amazon SQS</b> (antrean pesan untuk decoupling microservices — model pull), <b>Amazon SNS</b> (notifikasi pub/sub ke email, SMS, HTTP, SQS fan-out — model push), <b>Amazon EventBridge</b> (event bus serverless untuk arsitektur event-driven), dan <b>AWS Step Functions</b> (orkestrasi alur kerja visual multi-langkah).',
            '<b>Business Applications</b>: <b>Amazon Connect</b> (produk contact center: <b>Amazon Connect Customer</b> dalam portofolio Amazon Connect, call center omnichannel) dan <b>Amazon SES</b> (Simple Email Service untuk kirim email transaksional &amp; marketing skala besar).',
            '<b>Developer Tools</b>: <b>AWS CodeBuild</b> (compile &amp; jalankan unit test kode), <b>AWS CodePipeline</b> (otomatisasi pipeline CI/CD dari build sampai deploy), dan <b>AWS X-Ray</b> (distributed tracing untuk melacak bottleneck &amp; debug microservices — <em>catatan: X-Ray SDK dan daemon masuk maintenance sejak 25 Feb 2026; layanan X-Ray tetap aktif, dan untuk instrumentasi baru gunakan <b>OpenTelemetry</b></em>).',
            '<b>End-User Computing (EUC)</b>: <b>Amazon WorkSpaces</b> (desktop virtual Windows/Linux terkelola), <b>Amazon WorkSpaces Applications</b> (nama baru dari <em>Amazon AppStream 2.0</em> — streaming aplikasi desktop ke browser tanpa install lokal), dan <b>Amazon WorkSpaces Secure Browser</b> (dulu WorkSpaces Web — akses browser aman terkelola, <em>khusus pelanggan lama</em>).',
            '<b>Frontend, IoT &amp; Enablement</b>: <b>AWS Amplify</b> (bangun &amp; host aplikasi web/mobile full-stack cepat), <b>AWS AppSync</b> (GraphQL API terkelola, konteks tambahan), <b>AWS IoT Core</b> (hubungkan &amp; kelola miliaran perangkat IoT secara aman), dan <b>AWS Support</b> (dukungan teknis &amp; operasional).'
          ],
          k: [
            ['decouple microservices / message queue', '→ Amazon SQS'],
            ['pub/sub alerts / SMS / email notifications', '→ Amazon SNS'],
            ['serverless event bus', '→ Amazon EventBridge'],
            ['orchestrate multi-step workflows', '→ AWS Step Functions'],
            ['cloud contact center / call center', '→ Amazon Connect (Connect Customer)'],
            ['bulk transactional email', '→ Amazon SES'],
            ['CI/CD release pipeline', '→ AWS CodePipeline'],
            ['distributed tracing / debug microservices', '→ AWS X-Ray (+ OpenTelemetry)'],
            ['virtual desktop / stream desktop apps', '→ WorkSpaces / WorkSpaces Applications (AppStream 2.0)'],
            ['connect billions of IoT devices', '→ AWS IoT Core']
          ],
          s: ['Amazon SQS', 'Amazon SNS', 'Amazon EventBridge', 'AWS Step Functions', 'Amazon Connect', 'Amazon SES', 'AWS CodeBuild', 'AWS CodePipeline', 'AWS X-Ray', 'Amazon WorkSpaces', 'Amazon WorkSpaces Applications', 'Amazon WorkSpaces Secure Browser', 'AWS Amplify', 'AWS AppSync', 'AWS IoT Core', 'AWS Support'],
          traps: [
            { id: 'C33', en: 'SQS buffers work for consumers. SNS fans out to subscribers. EventBridge routes matching events to targets.', id_text: 'Gunakan SQS untuk antrean buffer, SNS untuk menyebarkan notifikasi, dan EventBridge untuk menyaring lalu merutekan event.', url: 'https://docs.aws.amazon.com/decision-guides/latest/decision-guides/sns-or-sqs-or-eventbridge.html' },
            { id: 'C34', en: 'Connect Customer supports a contact center. SES sends application email. An email receipt alone does not require a contact center.', id_text: 'Pusat kontak pelanggan memakai Amazon Connect Customer, sedangkan kirim email aplikasi cukup memakai SES.', url: 'https://docs.aws.amazon.com/connect/latest/devguide/what-is-connect-dev.html' }
          ]
        }
      ]
    },
    {
      id: 'clf-d4',
      n: 4,
      name: 'Billing, Pricing, and Support',
      idn: 'Tagihan, Harga & Dukungan',
      weight: '12%',
      one: 'Model harga compute & storage, alat anggaran dan tagihan, paket AWS Support, serta jaringan partner.',
      to: 'Hasil evaluasi biaya & kesehatan akun kembali menyempurnakan arsitektur di Domain 1.',
      intro: 'Domain penutup (12%) tapi sering jadi sumber poin mudah. Kuasai bedanya tiap opsi pembelian compute, aturan biaya transfer data, alat pelacak tagihan, serta paket dukungan dan sumber bantuan resmi AWS.',
      from: '<b>Domain 3:</b> pilihan layanan, kelas S3, dan arsitektur lintas-AZ/Region menentukan struktur tagihanmu di sini.',
      next: '<b>Kembali ke Domain 1:</b> laporan Cost Explorer, Trusted Advisor, dan Health Dashboard memicu rightsizing dan review Well-Architected.',
      flows: [
        {
          t: 'Alur cepat memilih model harga compute (EC2 / serverless)',
          s: [
            ['Beban singkat / tak menentu', 'On-Demand (bayar per detik/jam, tanpa komitmen)'],
            ['Stabil 1–3 tahun', 'Savings Plans (fleksibel) atau Reserved Instances (hemat s.d. 72%)'],
            ['Tahan interupsi / batch', 'Spot Instances (hemat s.d. 90%, bisa dihentikan AWS)'],
            ['Lisensi BYOL fisik', 'Dedicated Hosts (terlihat socket/core fisik)'],
            ['Jamin kapasitas di AZ', 'On-Demand Capacity Reservations']
          ],
          lp: '<b>Tips ujian:</b> fleksibel lintas keluarga EC2/Fargate/Lambda → <b>Compute Savings Plans</b>; lisensi per-socket/core → <b>Dedicated Hosts</b>.'
        },
        {
          t: 'Alur pengelolaan biaya & dukungan di AWS',
          s: [
            ['Estimasi awal', 'AWS Pricing Calculator (sebelum deploy)'],
            ['Gabung akun', 'AWS Organizations (Consolidated Billing + volume discount)'],
            ['Batas & tren', 'AWS Budgets (alert) + Cost Explorer (grafik & forecast)'],
            ['Detail & tag', 'CUR + Cost Allocation Tags (user-defined & AWS-generated)'],
            ['Optimasi & Support', 'Trusted Advisor, Health Dashboard/API, paket AWS Support']
          ],
          lp: '<b>Eskalasi dukungan:</b> cari dulu di Docs / Knowledge Center / re:Post → buka kasus di <b>AWS Support Center</b> → lapor abuse ke <b>AWS Trust and Safety</b>.'
        }
      ],
      tasks: [
        {
          c: '4.1',
          t: 'Perbandingan model harga AWS',
          d: 'Opsi pembelian compute, tier storage, aturan biaya transfer data, dan jenis Free Tier.',
          p: [
            '<b>On-Demand</b>: bayar per detik/jam tanpa komitmen awal; cocok untuk beban jangka pendek, uji coba, atau traffic tak terduga.',
            '<b>Reserved Instances (RI)</b>: komitmen 1 atau 3 tahun (hemat hingga 72%). <b>Standard RI</b> (diskon terbesar, bisa dijual di RI Marketplace) vs <b>Convertible RI</b> (bisa tukar tipe/keluarga instance/OS). <b>Regional RI</b> (fleksibel ukuran di seluruh AZ dalam 1 Region dengan syarat tertentu, termasuk Linux/Unix dan default tenancy; tidak mencadangkan kapasitas) vs <b>Zonal RI</b> (diskon sekaligus cadangkan kapasitas di 1 AZ tertentu). RI dapat dibagikan antar akun dalam <b>AWS Organizations</b> consolidated billing.',
            '<b>Savings Plans</b>: komitmen belanja $/jam tanpa jaminan kapasitas — ada <b>4 jenis</b>: <b>Compute Savings Plans</b> (paling fleksibel lintas EC2, Fargate, dan Lambda), <b>EC2 Instance Savings Plans</b> (terikat keluarga instance &amp; Region tertentu), <b>Database Savings Plans</b> (komitmen 1 tahun untuk penggunaan database yang memenuhi syarat), dan <b>SageMaker AI Savings Plans</b> (untuk komputasi ML yang memenuhi syarat).',
            '<b>Spot Instances</b>: kapasitas EC2 menganggur dengan diskon hingga <b>90%</b>, tetapi dapat diinterupsi AWS (notifikasi bersifat <em>best effort</em>, biasanya 2 menit untuk stop/terminate, sedangkan hibernasi mulai segera) — cocok untuk beban stateless, fault-tolerant, batch, atau CI/CD.',
            '<b>Dedicated Hosts</b> (server fisik eksklusif dengan visibilitas socket/core untuk <b>BYOL</b> yang memenuhi syarat lisensi &amp; kepatuhan ketat), <b>Dedicated Instances</b> (hardware single-tenant tanpa visibilitas socket/core), dan <b>On-Demand Capacity Reservations</b> (amankan kapasitas di AZ tertentu tanpa komitmen 1–3 tahun).',
            '<b>Aturan biaya data transfer</b>: data <b>masuk dari internet (inbound) umumnya GRATIS</b> · data keluar ke internet (outbound), antar-Region, dan antar-AZ <b>sering berbayar, bergantung layanan dan jalurnya</b> (misalnya ada kuota gratis egress bulanan untuk layanan tertentu, dan replikasi antar-AZ di dalam RDS Multi-AZ gratis) · transfer dalam AZ yang sama via private IP umumnya gratis.',
            '<b>Storage &amp; AWS Free Tier terbaru</b>: harga S3 bergantung pada kelas storage, jumlah request, dan biaya retrieval (IA/Glacier). Paket <b>AWS Free Tier</b> untuk pelanggan baru kini memakai <b>Free plan hingga 6 bulan atau sampai kredit habis</b> (mana lebih dulu), dengan kredit hingga <b>USD 200</b> (termasuk kredit bersyarat) — tanpa reservasi kapasitas.'
          ],
          k: [
            ['short-term / unpredictable, no commitment', '→ On-Demand'],
            ['flexible across EC2, Fargate, Lambda (1-3 yr)', '→ Compute Savings Plans'],
            ['1-year hourly commitment for eligible DBs', '→ Database Savings Plans'],
            ['change instance family / OS during term', '→ Convertible Reserved Instances'],
            ['stateless / fault-tolerant, up to 90% off', '→ Spot Instances (best-effort 2-min notice)'],
            ['BYOL per-socket / per-core licensing', '→ Dedicated Hosts (cek hak lisensi)'],
            ['discount + reserved AZ capacity', '→ Zonal RI (On-Demand Capacity Reservation tanpa komitmen 1-3 th)'],
            ['data transfer in from internet', '→ umumnya GRATIS'],
            ['data transfer out / cross-AZ / inter-Region', '→ sering berbayar, bergantung layanan & jalur'],
            ['new-customer Free plan', 'hingga 6 bulan atau kredit (s.d. USD 200) habis']
          ],
          s: ['Amazon EC2', 'AWS Organizations', 'Amazon S3', 'Amazon EBS', 'Amazon EFS'],
          traps: [
            { id: 'C35', en: 'Compute Savings Plans cover eligible EC2, Fargate and Lambda use. EC2 Instance Savings Plans focus on an instance family in a Region.', id_text: 'Tentukan apakah butuh fleksibilitas lintas layanan komputasi atau komitmen pada satu keluarga instance di satu Region.', url: 'https://docs.aws.amazon.com/savingsplans/latest/userguide/plan-types.html' },
            { id: 'C36', en: 'Database Savings Plans cover eligible database use for a one-year commitment. SageMaker AI Savings Plans address eligible ML compute.', id_text: 'Komitmen Database Savings Plans berjangka satu tahun dan SageMaker AI Savings Plans punya cakupan layanan masing-masing.', url: 'https://aws.amazon.com/savingsplans/faqs/' },
            { id: 'C37', en: 'Zonal RIs reserve matching capacity in an AZ. Regional RIs can offer size flexibility under restrictions. A Savings Plan alone is a billing commitment.', id_text: 'Diskon tagihan berbeda dari jaminan kapasitas karena Savings Plans dan Regional RI tidak mencadangkan kapasitas di satu AZ.', url: 'https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/reserved-instances-scope.html' }
          ]
        },
        {
          c: '4.2',
          t: 'Alat tagihan, anggaran & manajemen biaya',
          d: 'Memperkirakan biaya sebelum jalan, mengatur batas anggaran, dan melacak pengeluaran per tim.',
          p: [
            '<b>AWS Pricing Calculator</b>: menghitung estimasi biaya bulanan arsitektur <b>sebelum</b> kamu men-deploy atau migrasi (gratis, bisa dipakai tanpa akun AWS).',
            '<b>AWS Budgets</b>: pasang batas anggaran biaya, pemakaian, atau cakupan RI/Savings Plans, lalu kirim <b>peringatan otomatis</b> (email/SNS) atau jalankan aksi saat aktual/proyeksi melewati batas.',
            '<b>AWS Cost Explorer</b>: visualisasikan tren biaya &amp; penggunaan historis (bawaan hingga <b>13 bulan</b>, riwayat bulanan opsional hingga <b>38 bulan</b>), lihat <b>forecast hingga 18 bulan</b> ke depan, dan dapatkan rekomendasi pembelian RI/Savings Plans.',
            '<b>AWS Cost and Usage Report (CUR)</b>: laporan tagihan paling rinci per baris item (format CSV/Parquet dikirim ke S3, bisa dianalisis dengan Athena atau AWS Quick Sight / dulu QuickSight).',
            '<b>AWS Organizations (Consolidated Billing)</b>: gabungkan tagihan banyak akun ke satu payer account, gabungkan pemakaian untuk mendapat <b>volume discounts</b> lebih cepat, dan bagikan diskon RI/Savings Plans lintas akun.',
            '<b>Cost Allocation Tags</b>: label key-value (mis. <code>Department=Marketing</code>) untuk memisahkan biaya per proyek/tim di laporan tagihan. Ada 2 jenis: <b>AWS-generated tags</b> (mis. <code>aws:createdBy</code>) dan <b>User-defined tags</b> — keduanya harus <b>diaktifkan secara terpisah</b> di Billing Console agar muncul di CUR/Cost Explorer.'
          ],
          k: [
            ['estimate cost before deploying', '→ AWS Pricing Calculator'],
            ['alerts when spending exceeds threshold', '→ AWS Budgets'],
            ['visualize trends (13/38 mo) & 18-month forecast', '→ AWS Cost Explorer'],
            ['most granular line-item billing report', '→ AWS Cost and Usage Report (CUR)'],
            ['single bill / volume discounts across accounts', '→ AWS Organizations Consolidated Billing'],
            ['track cost by department / project', '→ Cost Allocation Tags'],
            ['ML-based rightsizing recommendations', '→ AWS Compute Optimizer']
          ],
          s: ['AWS Pricing Calculator', 'AWS Budgets', 'AWS Cost Explorer', 'AWS Cost and Usage Reports', 'AWS Organizations', 'AWS Compute Optimizer'],
          traps: [
            { id: 'C38', en: 'Activate AWS-generated and user-defined cost allocation tags separately. Budgets can alert on forecasts. An alert alone does not cap spend.', id_text: 'Aktifkan cost allocation tag di Billing Console agar muncul di laporan, dan ingat peringatan Budgets tidak otomatis menghentikan biaya.', url: 'https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/cost-alloc-tags.html' }
          ]
        },
        {
          c: '4.3',
          t: 'Sumber teknis, paket AWS Support & Partner Network',
          d: 'Di mana mencari bantuan resmi, perbedaan paket dukungan AWS, dan peran partner AWS.',
          p: [
            '<b>Sumber dokumentasi resmi</b>: <b>AWS Whitepapers &amp; Documentation</b>, <b>AWS Blogs</b>, <b>AWS Prescriptive Guidance</b> (strategi &amp; pola migrasi teruji), <b>AWS Knowledge Center</b> (artikel FAQ &amp; solusi masalah umum), <b>AWS re:Post</b> (forum tanya-jawab komunitas &amp; pakar AWS), dan <b>AWS Support Center</b> (tempat membuka &amp; melacak tiket dukungan).',
            '<b>Paket AWS Support terbaru</b> (sesuai exam guide): <b>Basic Support</b> (gratis: dukungan tagihan/akun 24/7, cek dasar Trusted Advisor, Health Dashboard) · <b>AWS Business Support+</b> (dukungan teknis 24/7, cek penuh Trusted Advisor, AWS Health API, target respons manusia awal untuk <em>business/mission-critical system down</em> di bawah <b>30 menit</b>; bedakan dari production down) · <b>AWS Enterprise Support</b> (untuk beban kerja mission-critical, <b>designated Technical Account Manager / TAM</b>, target respons kritis di bawah <b>15 menit</b>; Countdown Premium memiliki ketentuan terpisah) · <b>AWS Unified Operations</b> (tingkat tertinggi: spesialis incident management engineer, target respons kritis di bawah <b>5 menit</b>). Mengubah paket Support tidak wajib root user; bisa lewat izin IAM. <em>Catatan transisi: paket lama Developer, Business lama, dan Enterprise On-Ramp berakhir 1 Jan 2027 di Region komersial (ada pengecualian GovCloud US).</em>',
            '<b>Pemantauan kesehatan &amp; optimasi</b>: <b>AWS Trusted Advisor</b> (rekomendasi best practice di 6 kategori: Cost Optimization, Performance, Security, Fault Tolerance, Service Limits, Operational Excellence), <b>AWS Health Dashboard</b> (status kesehatan &amp; jadwal maintenance khusus akunmu), <b>AWS Health API</b> (integrasi otomatis ke sistem monitoring), dan <b>Service Quotas</b> (cek &amp; ajukan kenaikan limit layanan).',
            '<b>Pelaporan penyalahgunaan</b>: hubungi <b>AWS Trust and Safety team</b> untuk melaporkan dugaan penyalahgunaan (abuse, phishing, spam, atau serangan dari resource AWS).',
            '<b>AWS Partner Network (APN) &amp; AWS Marketplace</b>: terdiri dari <b>Independent Software Vendors (ISVs)</b> (pembuat software) dan <b>System Integrators (SIs)</b> (konsultan migrasi/implementasi). Manfaat menjadi partner meliputi <b>partner training &amp; certification</b>, <b>partner events</b>, dan <b>partner volume discounts</b>. <b>AWS Marketplace</b> menyediakan katalog software pihak ketiga lengkap dengan <b>cost management</b> serta <b>governance &amp; entitlement</b>.',
            '<b>Bantuan teknis langsung AWS</b>: <b>AWS Professional Services</b> (tim konsultan global untuk proyek transformasi besar) dan <b>AWS Solutions Architects</b> (panduan desain arsitektur sesuai best practice).'
          ],
          k: [
            ['free billing & account support', '→ Basic Support'],
            ['24/7 technical support / <30 min critical', '→ AWS Business Support+'],
            ['designated TAM / <15 min critical', '→ AWS Enterprise Support'],
            ['incident management engineer / <5 min critical', '→ AWS Unified Operations'],
            ['report abuse / phishing from AWS IP', '→ AWS Trust and Safety team'],
            ['personalized service events & maintenance', '→ AWS Health Dashboard / Health API'],
            ['6-category best practice & limit checks', '→ AWS Trusted Advisor'],
            ['migration patterns & playbooks', '→ AWS Prescriptive Guidance'],
            ['community Q&A', '→ AWS re:Post'],
            ['third-party software + governance & entitlement', '→ AWS Marketplace'],
            ['ISVs & System Integrators', '→ AWS Partner Network (APN)'],
            ['hands-on enterprise cloud experts', '→ AWS Professional Services']
          ],
          s: ['AWS Support', 'AWS Trusted Advisor', 'AWS Health Dashboard', 'Service Quotas', 'AWS Marketplace', 'AWS Professional Services'],
          traps: [
            { id: 'C39', en: 'Basic includes account help, core checks and Health Dashboard. Business Support+ adds technical support. A designated TAM points to Enterprise or higher. An incident management engineer with a sub-five-minute critical target points to Unified Operations.', id_text: 'Selalu pilih paket AWS Support paling rendah yang sudah memenuhi kebutuhan TAM atau target respons kritis di soal.', url: 'https://aws.amazon.com/premiumsupport/plans/' },
            { id: 'C40', en: 'An ISV supplies software, an integrator helps implement solutions and Marketplace can govern procurement. Partner participation can provide training and events.', id_text: 'Bedakan pembuat software ISV, konsultan pelaksana System Integrator, dan katalog pengadaan AWS Marketplace.', url: 'https://aws.amazon.com/marketplace/features/' }
          ]
        }
      ]
    }
  ],
  services: [
    ['Analytics'],
    ['Amazon Athena', 'Query SQL serverless langsung pada data di Amazon S3 tanpa server', 'serverless SQL on S3, ad-hoc query, no ETL', '3'],
    ['Amazon EMR', 'Proses big data terkelola memakai Apache Spark, Hadoop, Presto', 'big data, Spark, Hadoop, cluster processing', '3'],
    ['AWS Glue', 'Layanan ETL serverless dan Data Catalog untuk menyiapkan data analitik', 'serverless ETL, Data Catalog, transform data', '3'],
    ['Amazon Kinesis', 'Tangkap, proses, dan analisis data streaming secara real-time', 'real-time streaming, IoT telemetry, live video/logs', '3'],
    ['Amazon OpenSearch Service', 'Mesin pencarian teks penuh, analitik log, dan visualisasi real-time', 'log analytics, full-text search, Elasticsearch', '3'],
    ['AWS Quick / AWS Quick Sight (Amazon QuickSight)', 'Ruang kerja AI bisnis AWS Quick (dulu Amazon Quick / Quick Suite) & dashboard BI serverless AWS Quick Sight (dulu Amazon QuickSight)', 'BI dashboards, visualizations, interactive reports, Amazon Quick, QuickSight, Quick Suite', '3', { status: { type: 'renamed', date: '2026-11-09', note: { en: 'Renamed from Amazon Quick / Quick Suite and Amazon QuickSight.', id: 'Nama baru dari Amazon Quick / Quick Suite dan Amazon QuickSight.' }, url: 'https://aws.amazon.com/about-aws/whats-new/2026/11/amazon-quick-aws-quick/' }, aliases: ['AWS Quick', 'Amazon Quick', 'Amazon QuickSight', 'AWS Quick Sight'] }],
    ['Amazon Redshift', 'Data warehouse SQL terkelola skala petabyte untuk analitik bisnis', 'data warehouse, OLAP, petabyte SQL analytics', '3'],

    ['Application integration'],
    ['Amazon EventBridge', 'Event bus serverless untuk menghubungkan aplikasi dengan arsitektur event-driven', 'event bus, event-driven, route SaaS/AWS events', '3'],
    ['Amazon Simple Notification Service (SNS)', 'Layanan pub/sub untuk mengirim notifikasi push (email, SMS, HTTP, fan-out SQS)', 'pub/sub, push notifications, SMS, email alerts', '3'],
    ['Amazon Simple Queue Service (SQS)', 'Antrean pesan terkelola untuk memisahkan (decouple) microservices secara asinkron', 'message queue, decouple microservices, buffer', '3'],
    ['AWS Step Functions', 'Orkestrasi alur kerja visual multi-langkah antar layanan AWS (konteks tambahan di luar daftar inti CLF)', 'workflow orchestration, state machine, multi-step', '3'],

    ['Business applications'],
    ['Amazon Connect (Connect Customer)', 'Cloud contact center omnichannel (Amazon Connect Customer dalam portofolio Amazon Connect)', 'cloud contact center, call center, customer service, Connect Customer', '3'],
    ['Amazon Simple Email Service (SES)', 'Layanan pengiriman email transaksional dan pemasaran skala besar', 'bulk email, transactional email, SMTP', '3'],

    ['Cloud financial management'],
    ['AWS Budgets', 'Atur batas anggaran biaya/pemakaian dan kirim peringatan otomatis saat terlewati', 'budget alerts, cost threshold, forecast alert', '4'],
    ['AWS Cost and Usage Reports (CUR)', 'Laporan tagihan paling rinci per baris item, dikirim ke S3 untuk analisis mendalam', 'most detailed billing report, line-item CSV/Parquet', '4'],
    ['AWS Cost Explorer', 'Visualisasikan tren biaya historis (bawaan 13 bulan, opsional 38 bulan bulanan), forecast 18 bulan, dan saran RI/SP', 'visualize spending trends, 18-month forecast, RI recommendations', '4'],
    ['AWS Marketplace', 'Katalog digital software pihak ketiga siap pakai dengan manajemen biaya & tata kelola', 'third-party software, ISV, governance and entitlement', '2, 4'],
    ['AWS Pricing Calculator', 'Hitung estimasi biaya bulanan arsitektur AWS sebelum deploy atau migrasi', 'estimate monthly cost before deploying, cost projection', '1, 4'],
    ['Cost Allocation Tags', 'Label key-value (AWS-generated & user-defined) untuk memilah tagihan per proyek/tim', 'track cost by department, user-defined tags, billing allocation', '4'],
    ['Database Savings Plans', 'Komitmen belanja per jam selama 1 tahun untuk penggunaan database AWS yang memenuhi syarat', 'one-year hourly commitment, eligible database use, Savings Plans', '4', { url: 'https://aws.amazon.com/savingsplans/faqs/' }],
    ['Zonal RI', 'Reserved Instance yang memberi diskon tagihan sekaligus reservasi kapasitas di satu Availability Zone tertentu', 'discount plus matching capacity in a particular AZ, Zonal Reserved Instance', '4', { url: 'https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/reserved-instances-scope.html' }],

    ['Compute'],
    ['AWS Batch', 'Jalankan ratusan hingga ribuan pekerjaan batch computing secara otomatis dan efisien', 'batch computing, scheduled bulk jobs, managed queues', '3'],
    ['Amazon EC2', 'Server virtual elastis dengan berbagai tipe instance dan opsi harga fleksibel', 'virtual servers, IaaS, compute/memory/storage optimized', '2, 3, 4'],
    ['AWS Elastic Beanstalk', 'PaaS untuk deploy aplikasi web cukup dengan unggah kode; AWS urus infrastrukturnya', 'PaaS, upload code, managed provisioning and scaling', '3'],
    ['Amazon Lightsail', 'VPS sederhana dengan harga bulanan tetap untuk web kecil, blog, atau uji coba', 'simple VPS, predictable monthly price, quick website', '3'],
    ['AWS Outposts', 'Rak hardware AWS fisik yang dipasang di data center on-premises untuk hybrid cloud', 'AWS hardware on-premises, hybrid, local data processing', '3'],
    ['AWS Local Zones (Local Zone)', 'Perluasan AWS Region yang menempatkan layanan pilihan lebih dekat ke pengguna akhir untuk latensi sangat rendah', 'extension of a Region, closer to users, ultra-low latency, Local Zone', '3', { url: 'https://docs.aws.amazon.com/global-infrastructure/latest/regions/aws-regions-availability-zones.html' }],
    ['Elastic Load Balancing (ELB)', 'Membagi traffic otomatis ke target sehat: ALB (HTTP/L7), NLB (TCP/UDP/L4), GWLB', 'distribute traffic, ALB HTTP/HTTPS, NLB ultra-low latency', '3'],

    ['Containers'],
    ['Amazon ECR', 'Registry terkelola untuk menyimpan, mengenkripsi, dan mengelola image container Docker', 'container image registry, store Docker images', '3'],
    ['Amazon ECS', 'Layanan orkestrasi container terkelola bawaan AWS (jalan di EC2 atau Fargate)', 'managed containers, AWS-native orchestration', '3'],
    ['Amazon EKS', 'Layanan Kubernetes terkelola penuh di AWS tanpa mengurus control plane sendiri', 'managed Kubernetes, K8s cluster, portable containers', '3'],

    ['Customer enablement'],
    ['AWS Support', 'Paket dukungan: Basic, Business Support+ (<30m), Enterprise (TAM, <15m), Unified Operations (<5m); paket lama berakhir 1 Jan 2027', 'support plans, TAM, 24/7 technical support, Support Center', '3, 4'],
    ['AWS Unified Operations', 'Tingkat dukungan AWS tertinggi dengan spesialis incident management engineer dan target respons kritis di bawah 5 menit', 'specialist incident management, sub-five-minute critical target, support tier', '4', { url: 'https://aws.amazon.com/premiumsupport/plans/' }],
    ['AWS Professional Services', 'Tim konsultan global AWS untuk membantu perusahaan merancang & migrasi skala besar', 'enterprise cloud consulting, hands-on AWS experts', '1, 4'],
    ['AWS Prescriptive Guidance', 'Strategi, pola arsitektur, dan panduan migrasi/modernisasi teruji dari pakar AWS', 'migration patterns, playbooks, modernization guidance', '1, 4'],
    ['AWS Knowledge Center', 'Kumpulan artikel resmi berisi jawaban atas pertanyaan teknis & troubleshooting umum', 'FAQs, troubleshooting articles, official guidance', '2, 4'],
    ['AWS re:Post', 'Forum tanya-jawab komunitas resmi yang didukung pengguna dan pakar AWS', 'community Q&A, knowledge sharing, peer support', '4'],
    ['AWS Trust and Safety team', 'Tim resmi AWS untuk melaporkan dugaan penyalahgunaan (abuse, phishing, spam, serangan)', 'report abuse, phishing, spam from AWS resources', '4'],

    ['Database'],
    ['Amazon Aurora', 'Database relasional cloud-native kompatibel MySQL & PostgreSQL, super cepat & auto-scale', 'cloud-native SQL, 5x MySQL / 3x PostgreSQL, high durability', '3'],
    ['Amazon DocumentDB', 'Database dokumen JSON terkelola yang kompatibel dengan MongoDB', 'JSON document database, MongoDB-compatible', '3'],
    ['Amazon DynamoDB', 'Database NoSQL key-value serverless dengan latensi milidetik satu digit di skala apa pun', 'serverless NoSQL, key-value, single-digit millisecond', '3'],
    ['Amazon ElastiCache', 'Caching in-memory terkelola (Valkey, Redis, Memcached) berlatensi mikrodetik', 'in-memory cache, Redis/Memcached, offload database', '3'],
    ['Amazon Neptune', 'Graph database terkelola untuk data dengan banyak relasi (jejaring sosial, fraud)', 'graph database, connected data, relationships', '3'],
    ['Amazon RDS', 'Database relasional terkelola (PostgreSQL, MySQL, MariaDB, Oracle, SQL Server, Db2)', 'managed relational SQL, Multi-AZ, Read Replicas, AWS patches DB', '2, 3'],
    ['Read replica', 'Salinan database untuk melayani trafik kueri baca dan menambah kapasitas baca (berbeda dari standby Multi-AZ untuk failover)', 'database copy serving read traffic, offload read queries, read scaling', '3', { url: 'https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_ReadRepl.html' }],

    ['Developer tools'],
    ['AWS CLI', 'Alat baris perintah (command line) untuk mengelola & mengotomatisasi layanan AWS via skrip', 'command line, shell scripts, automate AWS tasks', '3'],
    ['AWS CodeBuild', 'Layanan build terkelola penuh untuk mengompilasi kode dan menjalankan unit test', 'compile source code, run unit tests, managed build', '3'],
    ['AWS CodePipeline', 'Layanan CI/CD terkelola untuk mengotomatisasi alur build, test, dan deploy aplikasi', 'CI/CD pipeline, continuous delivery, release automation', '3'],
    ['AWS X-Ray', 'Lacak dan analisis permintaan lintas microservices (distributed tracing); SDK & daemon maintenance sejak 25 Feb 2026 — gunakan OpenTelemetry untuk instrumentasi baru', 'distributed tracing, troubleshoot microservices, latency map, OpenTelemetry', '3', { status: { type: 'maintenance', date: '2026-02-25', note: { en: 'X-Ray SDKs and daemon entered maintenance 25 Feb 2026; service continues, use OpenTelemetry for new instrumentation.', id: 'SDK & daemon X-Ray masuk maintenance 25 Feb 2026; layanan tetap aktif, pakai OpenTelemetry untuk instrumentasi baru.' }, url: 'https://docs.aws.amazon.com/xray/latest/devguide/xray-sdk-migration.html' }, aliases: ['AWS X-Ray'] }],
    ['AWS SDKs', 'Pustaka pemrograman resmi agar aplikasi bisa memanggil API layanan AWS dari kode', 'programmatic access in code, Python/Java/JS libraries', '3'],

    ['End-user computing'],
    ['Amazon WorkSpaces Applications (AppStream 2.0)', 'Streaming aplikasi desktop terkelola ke browser tanpa instalasi lokal (nama baru dari Amazon AppStream 2.0)', 'stream desktop applications to browser, no local install, AppStream 2.0', '3', { status: { type: 'renamed', note: { en: 'Current name of Amazon AppStream 2.0.', id: 'Nama baru dari Amazon AppStream 2.0.' }, url: 'https://aws.amazon.com/workspaces/applications/' }, aliases: ['Amazon WorkSpaces Applications', 'Amazon AppStream 2.0'] }],
    ['Amazon WorkSpaces', 'Desktop virtual (DaaS) Windows atau Linux terkelola di cloud untuk kerja jarak jauh', 'virtual desktops, DaaS, remote workforce', '3'],
    ['Amazon WorkSpaces Secure Browser', 'Akses browser terkelola ke aplikasi web internal (khusus pelanggan lama; dulu WorkSpaces Web)', 'secure managed browser, access internal web apps', '3', { status: { type: 'maintenance', note: { en: 'Closed to new customers; existing deployments continue.', id: 'Ditutup untuk pelanggan baru; deployment lama tetap berjalan.' }, url: 'https://docs.aws.amazon.com/general/latest/gr/maintenance_services.html' }, aliases: ['Amazon WorkSpaces Secure Browser'] }],

    ['Frontend web and mobile'],
    ['AWS Amplify', 'Platform lengkap untuk membangun, men-deploy, dan meng-host aplikasi web & mobile full-stack', 'host frontend web/mobile, rapid full-stack apps', '3'],
    ['AWS AppSync', 'Layanan GraphQL API terkelola dengan sinkronisasi data real-time (konteks tambahan di luar daftar inti CLF)', 'managed GraphQL API, real-time mobile/web sync', '3'],

    ['Internet of Things (IoT)'],
    ['AWS IoT Core', 'Hubungkan, kelola, dan rutekan pesan miliaran perangkat IoT secara aman ke cloud AWS', 'connect IoT devices, MQTT/HTTPS, billions of sensors', '3'],

    ['Machine learning'],
    ['Amazon Comprehend', 'Analisis bahasa alami (NLP): deteksi sentimen, entitas, bahasa, dan PII dalam teks', 'NLP, sentiment analysis, key phrases, entities', '3'],
    ['Amazon Kendra', 'Mesin pencarian dokumen perusahaan berbasis ML (khusus pelanggan lama; konteks tambahan)', 'intelligent enterprise search, natural language query', '3', { status: { type: 'maintenance', note: { en: 'Closed to new customers; existing deployments continue.', id: 'Ditutup untuk pelanggan baru; deployment lama tetap berjalan.' }, url: 'https://docs.aws.amazon.com/general/latest/gr/maintenance_services.html' }, aliases: ['Amazon Kendra'] }],
    ['Amazon Lex', 'Bangun chatbot percakapan suara dan teks untuk aplikasi dan contact center', 'conversational chatbot, voice/text bot, NLU', '3'],
    ['Amazon Polly', 'Ubah teks tertulis menjadi suara manusia yang natural dalam berbagai bahasa', 'text-to-speech, lifelike voice synthesis', '3'],
    ['Amazon Q', 'Asisten GenAI (exam guide) — catatan: Q Business khusus pelanggan lama (adopsi baru: AWS Quick); Q Developer IDE berakhir 30 Apr 2027 (IDE baru: Kiro)', 'generative AI assistant, business & developer productivity, AWS Quick, Kiro', '3'],
    ['Amazon Q Business', 'Asisten AI untuk mencari jawaban dari dokumen perusahaan sesuai hak akses pengguna (khusus pelanggan lama)', 'enterprise assistant, permissions, business documents', '3', { status: { type: 'maintenance', note: { en: 'Closed to new customers. Existing customers can continue using the service.', id: 'Pelanggan lama masih bisa memakai layanan ini. Pendaftaran baru sudah ditutup.' }, url: 'https://docs.aws.amazon.com/general/latest/gr/maintenance_services.html' }, aliases: ['Q Business'] }],
    ['Amazon Rekognition', 'Analisis gambar dan video otomatis: deteksi objek, wajah, teks, dan moderasi konten', 'image/video analysis, facial recognition, content moderation', '3'],
    ['Amazon SageMaker AI', 'Platform ML lengkap bangun, latih, deploy model custom (alias lama: Amazon SageMaker; nama Amazon SageMaker kini merujuk platform data & AI yang lebih luas)', 'build, train, deploy custom ML models, Amazon SageMaker', '3'],
    ['Amazon Textract', 'Ekstrak teks, formulir, dan tabel secara otomatis dari dokumen pindaian (PDF/gambar)', 'OCR, extract forms and tables from scanned documents', '3'],
    ['Amazon Transcribe', 'Ubah rekaman audio atau percakapan telepon menjadi teks tertulis secara otomatis', 'speech-to-text, call transcription, subtitles', '3'],
    ['Amazon Translate', 'Terjemahan teks cepat dan akurat lintas berbagai bahasa berbasis neural network', 'language translation, multilingual localization', '3'],

    ['Management and governance'],
    ['AWS Auto Scaling', 'Pantau aplikasi dan sesuaikan kapasitas beberapa layanan secara otomatis demi elasticity', 'elasticity, scale in/out automatically, demand matching', '1, 3'],
    ['AWS CloudFormation', 'Infrastructure as Code (IaC): definisikan & deploy resource AWS lewat template berulang', 'IaC, repeatable templates, JSON/YAML provisioning', '1, 3'],
    ['AWS CloudTrail', 'Catat seluruh panggilan API dan aktivitas pengguna di akun AWS untuk audit keamanan', 'API audit log, who did what, governance history', '2'],
    ['Amazon CloudWatch', 'Pantau metrik performa, simpan log aplikasi, dan picu alarm otomatis real-time', 'metrics, logs, alarms, operational monitoring', '2, 3'],
    ['AWS Compute Optimizer', 'Rekomendasi rightsizing berbasis ML untuk EC2, Auto Scaling, EBS, ECS, dan Lambda', 'ML rightsizing recommendations, optimize compute cost', '1, 4'],
    ['AWS Config', 'Rekam riwayat konfigurasi resource AWS dan evaluasi kepatuhannya terhadap aturan internal', 'configuration compliance, track config changes over time', '2'],
    ['AWS Control Tower', 'Siapkan dan kelola lingkungan multi-akun (landing zone) yang aman sesuai best practice', 'multi-account landing zone, guardrails, account factory', '3'],
    ['AWS Health Dashboard & Health API', 'Informasi real-time status layanan AWS, gangguan, dan jadwal maintenance khusus akunmu', 'personalized service health, scheduled events, Health API', '4'],
    ['AWS License Manager', 'Lacak, kelola, dan batasi penggunaan lisensi software (BYOL) di AWS dan on-premises', 'track software licenses, BYOL compliance, prevent overages', '1'],
    ['AWS Management Console', 'Antarmuka web resmi untuk mengelola layanan AWS secara visual (cocok untuk tugas ad-hoc)', 'web UI, visual management, one-time tasks', '3'],
    ['AWS Organizations', 'Kelola banyak akun AWS terpusat: Consolidated Billing, volume discount, RI sharing, SCPs', 'multi-account, consolidated billing, SCPs, volume discounts', '2, 4'],
    ['AWS Service Catalog', 'Katalog produk IT & template CloudFormation yang sudah disetujui agar tim deploy mandiri', 'pre-approved IT catalog, self-service standardized templates', '3'],
    ['Service Quotas', 'Lihat batas maksimum (limit) tiap layanan AWS dan ajukan kenaikan kuota di satu tempat', 'view service limits, request quota increase', '4'],
    ['AWS Systems Manager', 'Pusat operasi untuk patch otomatis, run command, Session Manager, dan Parameter Store', 'patch fleet, operational hub, Parameter Store, Session Manager', '2, 3'],
    ['AWS Trusted Advisor', 'Periksa akun dan beri rekomendasi best practice (biaya, performa, keamanan, fault tolerance, limit, operational excellence)', 'best practice checks, open ports, idle EC2, cost optimization', '1, 2, 4'],
    ['AWS Well-Architected Tool', 'Tinjau arsitektur beban kerja terhadap 6 pilar Well-Architected dan dapatkan rencana perbaikan', 'review architecture, 6 pillars, best practice assessment', '1'],

    ['Migration and transfer'],
    ['AWS Application Discovery Service', 'Kumpulkan data server on-premises sebelum migrasi (khusus pelanggan lama, gunakan AWS Transform untuk migrasi baru)', 'discover on-prem servers, inventory before migration', '1', { status: { type: 'maintenance', note: { en: 'Closed to new customers. Use AWS Transform for new migrations.', id: 'Ditutup untuk pelanggan baru. Gunakan AWS Transform untuk migrasi baru.' }, url: 'https://docs.aws.amazon.com/general/latest/gr/maintenance_services.html' }, aliases: ['AWS Application Discovery Service'] }],
    ['AWS Transform MGN (Application Migration Service)', 'Nama baru dari AWS Application Migration Service untuk replikasi dan pindah server lift-and-shift (Rehost) ke EC2; replikasi agentless berakhir 15 Des 2027', 'lift-and-shift, rehost servers to EC2, automated replication, MGN, AWS Application Migration Service, AWS Transform MGN', '1', { status: { type: 'renamed', date: '2026-06-01', note: { en: 'Current name of AWS Application Migration Service (MGN continues; agentless replication ends 15 Dec 2027).', id: 'Nama baru dari AWS Application Migration Service (MGN berlanjut; replikasi agentless berakhir 15 Des 2027).' }, url: 'https://aws.amazon.com/about-aws/whats-new/2026/06/aws-transform-mgn-rebrand/' }, aliases: ['AWS Transform MGN', 'AWS Application Migration Service'] }],
    ['AWS Database Migration Service (DMS)', 'Migrasi & replikasi database ke AWS dengan downtime minimal (homogen maupun heterogen)', 'database migration, continuous replication, minimal downtime', '1, 3'],
    ['Migration Evaluator', 'Buat business case migrasi cepat berbasis data dengan estimasi biaya & penghematan TCO', 'migration business case, TCO analysis, projected savings', '1'],
    ['AWS Migration Hub', 'Dasbor pelacakan progres migrasi lama (khusus pelanggan lama, gunakan AWS Transform untuk migrasi baru)', 'central migration tracking, single pane of glass', '1', { status: { type: 'maintenance', note: { en: 'Closed to new customers. Use AWS Transform for new migrations.', id: 'Ditutup untuk pelanggan baru. Gunakan AWS Transform untuk migrasi baru.' }, url: 'https://docs.aws.amazon.com/general/latest/gr/maintenance_services.html' }, aliases: ['AWS Migration Hub'] }],
    ['AWS Schema Conversion Tool (SCT)', 'Konversi skema database dan stored procedure antar engine berbeda (mis. Oracle ke PostgreSQL)', 'heterogeneous DB migration, convert database schema', '1, 3'],
    ['AWS Snow Family (Snowball Edge)', 'Perangkat transfer data offline yang sudah dihentikan. Untuk transfer besar, lihat AWS DataSync atau AWS Data Transfer Terminal.', 'offline bulk data transfer, low bandwidth, DataSync, Data Transfer Terminal', '1', { status: { type: 'shutdown', date: '2025-11-12', note: { en: 'New customers cannot order Snowball Edge. The AWS lifecycle list gives 12 Nov 2025 as the end of support, while the Snowball guide says existing customers are not affected.', id: 'Pelanggan baru tidak bisa memesan Snowball Edge. Daftar lifecycle AWS mencatat dukungannya berakhir 12 Nov 2025, tetapi panduan Snowball menyebut pelanggan lama tidak terdampak.' }, url: 'https://docs.aws.amazon.com/general/latest/gr/full_shutdown_services.html' }, aliases: ['AWS Snow Family', 'Snowball Edge'] }],

    ['Networking and content delivery'],
    ['Amazon API Gateway', 'Buat, publikasikan, amankan, dan pantau REST, HTTP, serta WebSocket API secara serverless', 'managed APIs, REST/WebSocket, throttle & secure endpoints', '3'],
    ['Amazon CloudFront', 'Jaringan pengiriman konten (CDN) global memakai Edge Locations untuk latensi super rendah', 'CDN, edge locations, cache static/dynamic content globally', '1, 3'],
    ['AWS Direct Connect', 'Koneksi fiber optik privat khusus dari data center on-premises ke AWS (tanpa internet publik)', 'dedicated private link, consistent bandwidth, low latency', '3'],
    ['AWS Global Accelerator', 'Arahkan traffic TCP/UDP lewat jaringan global AWS dengan IP anycast statis untuk performa global', 'static anycast IP, AWS global network, fast failover TCP/UDP', '3'],
    ['AWS PrivateLink', 'Hubungkan VPC ke layanan AWS atau SaaS secara privat tanpa melewati internet publik', 'private service connectivity, no public internet exposure', '3'],
    ['Amazon Route 53', 'Layanan DNS terkelola sangat andal, registrasi domain, health check, dan routing global', 'managed DNS, domain registration, latency/failover routing', '3'],
    ['AWS Transit Gateway', 'Hub jaringan terpusat yang menghubungkan ribuan VPC dan jaringan on-premises dengan rapi', 'central network hub, connect many VPCs and on-prem', '3'],
    ['Amazon VPC', 'Jaringan virtual terisolasi milikmu di AWS (Subnets, Route Tables, IGW, NAT Gateway, VPC Peering)', 'isolated virtual network, public/private subnets, IGW, NAT', '3'],
    ['VPC Flow Logs', 'Catatan metadata arus lalu lintas IP (diterima/ditolak) dari dan menuju network interface di VPC', 'network flow metadata, IP accept/reject traffic, VPC Flow Logs', '2, 3', { url: 'https://docs.aws.amazon.com/vpc/latest/userguide/flow-logs.html' }],
    ['AWS VPN', 'Koneksi terenkripsi aman ke AWS melalui jaringan internet publik (Site-to-Site & Client VPN)', 'encrypted VPN over internet, quick hybrid setup', '3'],
    ['AWS Site-to-Site VPN', 'Terowongan IPsec terenkripsi antara data center on-premises dan VPC lewat internet publik', 'IPsec tunnel on-prem to VPC, fast encrypted link', '3'],
    ['AWS Client VPN', 'Layanan VPN terkelola untuk karyawan remote agar bisa mengakses resource AWS & on-premises', 'remote user VPN, OpenVPN client access', '3'],
    ['Security Groups & Network ACLs', 'Firewall VPC: Security Group (instance, stateful, allow only) vs NACL (subnet, stateless, allow & deny)', 'stateful vs stateless firewall, block IP at subnet, port rules', '2, 3'],

    ['Security, identity, and compliance'],
    ['AWS Artifact', 'Portal gratis untuk mengunduh laporan kepatuhan AWS (SOC, ISO, PCI) & Agreements (BAA) — bukan pengumpul bukti internal otomatis', 'compliance reports, SOC/ISO/PCI, BAA agreements', '2'],
    ['AWS Audit Manager', 'Kumpulkan bukti audit internal otomatis (khusus pelanggan lama; konteks tambahan)', 'automated audit evidence, continuous compliance assessment', '2', { status: { type: 'maintenance', note: { en: 'Closed to new customers; existing deployments continue.', id: 'Ditutup untuk pelanggan baru; deployment lama tetap berjalan.' }, url: 'https://docs.aws.amazon.com/general/latest/gr/maintenance_services.html' }, aliases: ['AWS Audit Manager'] }],
    ['AWS Certificate Manager (ACM)', 'Sediakan, kelola, dan perpanjang otomatis sertifikat SSL/TLS untuk enkripsi in transit', 'SSL/TLS certificates, HTTPS, encryption in transit', '2'],
    ['AWS CloudHSM', 'Hardware Security Module fisik single-tenant khusus untuk kebutuhan regulasi enkripsi sangat ketat', 'dedicated single-tenant HSM, FIPS 140-3, customer-owned keys', '2'],
    ['Amazon Cognito', 'Tambahkan pendaftaran, login, MFA, dan kontrol akses pengguna untuk aplikasi web & mobile', 'web/mobile user authentication, sign-up/sign-in, social login', '2'],
    ['Amazon Detective', 'Analisis dan visualisasi akar masalah dari temuan keamanan atau aktivitas mencurigakan', 'investigate root cause, security incident analysis', '2'],
    ['AWS Directory Service', 'Jalankan atau hubungkan Microsoft Active Directory terkelola di cloud AWS', 'managed Active Directory, LDAP, domain join', '2'],
    ['AWS Firewall Manager', 'Konfigurasi dan terapkan aturan WAF, Shield Advanced, dan Security Groups lintas akun Organizations', 'centralized firewall rules across AWS Organizations accounts', '2'],
    ['Amazon GuardDuty', 'Deteksi ancaman cerdas berkelanjutan (malware, akses tak wajar, crypto-mining) berbasis ML', 'intelligent threat detection, anomaly detection, continuous monitoring', '2'],
    ['AWS IAM', 'Atur Users, Groups, Roles (kredensial sementara), dan Policies dengan prinsip least privilege', 'least privilege, users/groups/roles, policies, MFA', '2'],
    ['IAM credential report', 'Laporan CSV tingkat akun berisi status kredensial seluruh IAM user (umur password, rotasi access key, status MFA)', 'account-level CSV, audit MFA and key age, user credential status', '2', { url: 'https://docs.aws.amazon.com/IAM/latest/UserGuide/id_credentials_getting-report.html' }],
    ['Service control policy (SCP)', 'Pagar batas izin maksimum untuk akun anggota AWS Organizations (tidak pernah memberi izin secara langsung)', 'maximum permissions boundary, guardrail, organization member accounts, SCP', '2', { url: 'https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_policies_scps.html' }],
    ['AWS IAM Identity Center', 'Single Sign-On (SSO) terpusat untuk mengelola akses tenaga kerja ke banyak akun AWS & aplikasi', 'centralized SSO, multi-account workforce access, federation', '2'],
    ['Amazon Inspector', 'Pemindaian kerentanan software & celah jaringan otomatis berkelanjutan di EC2, ECR, dan Lambda', 'automated vulnerability scanning, CVE detection, network reachability', '2, 3'],
    ['AWS Key Management Service (KMS)', 'Buat dan kelola kunci kriptografi terkelola untuk enkripsi at rest di berbagai layanan AWS', 'encryption keys, encrypt at rest, key rotation', '2'],
    ['Amazon Macie', 'Temukan dan lindungi data sensitif (PII, data finansial) yang tersimpan di Amazon S3 memakai ML', 'discover PII in S3, sensitive data classification', '2'],
    ['AWS Resource Access Manager (RAM)', 'Bagikan resource AWS tertentu (subnet, Transit Gateway, dll.) dengan aman lintas akun AWS', 'share AWS resources across accounts, reduce duplication', '2'],
    ['AWS Secrets Manager', 'Simpan, ambil, dan rotasi otomatis password database, API key, serta rahasia aplikasi', 'store secrets, automatic credential rotation, no hardcoded passwords', '2'],
    ['AWS Security Hub (CSPM)', 'Pusat agregasi temuan keamanan & cek kepatuhan standar seperti CIS melalui AWS Security Hub CSPM', 'central security posture, aggregate findings, CIS/PCI checks, Security Hub CSPM', '2'],
    ['AWS Shield', 'Proteksi DDoS terkelola: Standard (gratis otomatis) & Advanced (24/7 SRT + proteksi biaya scaling)', 'DDoS protection, Shield Standard free, Shield Advanced SRT', '2'],
    ['AWS WAF', 'Web Application Firewall Layer 7 untuk memblokir serangan HTTP/HTTPS seperti SQLi dan XSS', 'web application firewall, SQL injection, XSS, HTTP filter', '2'],

    ['Serverless'],
    ['AWS Fargate', 'Mesin compute serverless untuk menjalankan container ECS & EKS tanpa mengelola instance EC2', 'serverless containers, no EC2 management for ECS/EKS', '3'],
    ['AWS Lambda', 'Jalankan kode fungsi event-driven tanpa server; otomatis skala dan bayar hanya saat kode berjalan', 'serverless functions, event-driven, pay per execution', '2, 3'],

    ['Storage'],
    ['AWS Backup', 'Pusat otomatisasi dan tata kelola backup lintas layanan AWS (EBS, RDS, DynamoDB, EFS, S3)', 'centralized backup, automated backup policies across services', '3'],
    ['Amazon EBS', 'Block storage persisten untuk EC2 dalam satu AZ, cocok untuk OS, DB, dan snapshot ke S3', 'persistent block storage, attached to EC2, snapshots', '3, 4'],
    ['EC2 Instance Store', 'Block storage fisik sementara (ephemeral) super cepat; data hilang saat EC2 stop/terminate', 'ephemeral temporary storage, scratch data, high IOPS', '3'],
    ['Amazon EFS', 'File storage NFS serverless & elastis yang dapat diakses bersamaan oleh banyak EC2 Linux multi-AZ', 'shared Linux NFS file system, multi-AZ, elastic', '3'],
    ['AWS Elastic Disaster Recovery (DRS)', 'Replikasi berkelanjutan dan pemulihan cepat aplikasi on-premises/cloud saat terjadi bencana', 'fast disaster recovery, minimal RPO/RTO, continuous replication', '3'],
    ['Amazon FSx', 'File system terkelola penuh untuk Windows File Server (SMB), Lustre (HPC), NetApp ONTAP, OpenZFS', 'managed Windows SMB file server, Lustre HPC, NetApp', '3'],
    ['Amazon S3', 'Object storage berskala tak terbatas (durabilitas 11 nines) dengan berbagai kelas & lifecycle policy', 'object storage, static files, data lake, storage classes, lifecycle', '2, 3, 4'],
    ['S3 Object Lock', 'Fitur retensi (governance/compliance mode) atau legal hold pada versi objek S3 untuk melindunginya dari penghapusan', 'retention or legal hold, object versions, WORM immutability, prevent deletion', '3', { url: 'https://docs.aws.amazon.com/AmazonS3/latest/userguide/object-lock.html' }],
    ['Amazon S3 Glacier', 'Keluarga kelas arsip S3 berbiaya sangat rendah (Instant, Flexible, Deep Archive) untuk retensi lama', 'low-cost archive, long-term retention, compliance archive', '3, 4'],
    ['AWS Storage Gateway', 'Layanan hybrid yang menghubungkan aplikasi on-premises ke storage cloud AWS dengan cache lokal', 'hybrid cached file system, on-prem to cloud storage, File/Volume/Tape', '3']
  ],
  resources: [
    { id: 'clf-res-01', type: 'Resmi', title: 'CLF-C02 exam guide', tasks: 'Semua bab', why: 'Cek bobot soal yang dinilai, format jawaban, dan cakupan resmi ujian.', url: 'https://docs.aws.amazon.com/aws-certification/latest/cloud-practitioner-02/cloud-practitioner-02.html' },
    { id: 'clf-res-02', type: 'Resmi', title: 'CLF in-scope services', tasks: 'Semua bab', why: 'Pakai daftar resmi per kategori untuk menyusun review pemilihan layanan.', url: 'https://docs.aws.amazon.com/aws-certification/latest/cloud-practitioner-02/clf-02-in-scope-services.html' },
    { id: 'clf-res-03', type: 'Whitepaper', title: 'Six advantages of cloud computing', tasks: 'Bab 1 (Topik 1.1, 1.4)', why: 'Terjemahkan biaya variabel dan kelincahan cloud menjadi manfaat bisnis nyata.', url: 'https://docs.aws.amazon.com/whitepapers/latest/aws-overview/six-advantages-of-cloud-computing.html' },
    { id: 'clf-res-04', type: 'Dokumentasi', title: 'Well-Architected Cloud Workloads', tasks: 'Bab 1 (Topik 1.2)', why: 'Baca perbandingan ringkas keenam pilar AWS Well-Architected Framework.', url: 'https://docs.aws.amazon.com/wellarchitected/latest/framework/workloads.html' },
    { id: 'clf-res-05', type: 'Whitepaper', title: 'CAF foundational capabilities', tasks: 'Bab 1 (Topik 1.3)', why: 'Pahami peran tiap perspektif dalam AWS Cloud Adoption Framework.', url: 'https://docs.aws.amazon.com/whitepapers/latest/overview-aws-cloud-adoption-framework/foundational-capabilities.html' },
    { id: 'clf-res-06', type: 'Dokumentasi', title: 'About the migration strategies', tasks: 'Bab 1 (Topik 1.3)', why: 'Gunakan ciri workload di soal untuk membedakan seluruh strategi 7 Rs.', url: 'https://docs.aws.amazon.com/prescriptive-guidance/latest/large-migration-guide/migration-strategies.html' },
    { id: 'clf-res-07', type: 'Dokumentasi', title: 'Shared Responsibility Model', tasks: 'Bab 2 (Topik 2.1)', why: 'Lihat bagaimana batas tanggung jawab bergeser antara EC2 dan layanan abstrak.', url: 'https://aws.amazon.com/compliance/shared-responsibility-model/' },
    { id: 'clf-res-08', type: 'Dokumentasi', title: 'IAM security best practices', tasks: 'Bab 2 (Topik 2.2–2.3)', why: 'Tinjau ulang kredensial sementara, MFA, dan prinsip least privilege.', url: 'https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html' },
    { id: 'clf-res-09', type: 'Dokumentasi', title: 'AWS account root user', tasks: 'Bab 2 (Topik 2.3)', why: 'Cek tugas khusus root user di akun mandiri dibanding akun anggota organisasi.', url: 'https://docs.aws.amazon.com/IAM/latest/UserGuide/id_root-user.html' },
    { id: 'clf-res-10', type: 'Dokumentasi', title: 'Introduction to Security Hub CSPM', tasks: 'Bab 2 (Topik 2.2, 2.4)', why: 'Bedakan pengecekan standar keamanan dari layanan deteksi ancaman.', url: 'https://docs.aws.amazon.com/securityhub/latest/userguide/what-is-securityhub.html' },
    { id: 'clf-res-11', type: 'Dokumentasi', title: 'AWS Regions and Availability Zones', tasks: 'Bab 3 (Topik 3.2)', why: 'Pahami hierarki isolasi Region, AZ, dan Local Zone tanpa menghafal jumlah lokasi.', url: 'https://docs.aws.amazon.com/global-infrastructure/latest/regions/aws-regions-availability-zones.html' },
    { id: 'clf-res-12', type: 'Dokumentasi', title: 'Choosing an AWS compute service', tasks: 'Bab 3 (Topik 3.1, 3.3)', why: 'Bandingkan mesin virtual, container, dan fungsi serverless untuk tiap skenario.', url: 'https://docs.aws.amazon.com/decision-guides/latest/decision-guides/choosing-aws-compute-service.html' },
    { id: 'clf-res-13', type: 'Dokumentasi', title: 'Choosing an AWS database service', tasks: 'Bab 3 (Topik 3.4)', why: 'Petakan pola akses data ke keluarga database AWS yang tepat.', url: 'https://docs.aws.amazon.com/decision-guides/latest/decision-guides/databases-on-aws-how-to-choose.html' },
    { id: 'clf-res-14', type: 'Dokumentasi', title: 'Infrastructure security in Amazon VPC', tasks: 'Bab 3 (Topik 3.5)', why: 'Tabel perbandingannya menjawab cepat perbedaan stateful Security Group vs stateless NACL.', url: 'https://docs.aws.amazon.com/vpc/latest/userguide/infrastructure-security.html' },
    { id: 'clf-res-15', type: 'Whitepaper', title: 'Networking and content delivery', tasks: 'Bab 3 (Topik 3.5)', why: 'Tinjau peran tiap layanan konektivitas hybrid dan perutean trafik global.', url: 'https://docs.aws.amazon.com/whitepapers/latest/aws-overview/networking-services.html' },
    { id: 'clf-res-16', type: 'Dokumentasi', title: 'Understanding S3 storage classes', tasks: 'Bab 3 (Topik 3.6)', why: 'Cocokkan kebutuhan kecepatan akses dan biaya penyimpanan ke kelas S3.', url: 'https://docs.aws.amazon.com/AmazonS3/latest/userguide/storage-class-intro.html' },
    { id: 'clf-res-17', type: 'Dokumentasi', title: 'SQS, SNS or EventBridge?', tasks: 'Bab 3 (Topik 3.8)', why: 'Bandingkan antrean pesan, fan-out notifikasi, dan perutean berbasis aturan.', url: 'https://docs.aws.amazon.com/decision-guides/latest/decision-guides/sns-or-sqs-or-eventbridge.html' },
    { id: 'clf-res-18', type: 'Dokumentasi', title: 'Savings Plans types', tasks: 'Bab 4 (Topik 4.1)', why: 'Bandingkan cakupan keempat jenis Savings Plans terbaru.', url: 'https://docs.aws.amazon.com/savingsplans/latest/userguide/plan-types.html' },
    { id: 'clf-res-19', type: 'Dokumentasi', title: 'Regional and zonal Reserved Instances', tasks: 'Bab 4 (Topik 4.1)', why: 'Pisahkan reservasi kapasitas di satu AZ dari fleksibilitas ukuran di satu Region.', url: 'https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/reserved-instances-scope.html' },
    { id: 'clf-res-20', type: 'Dokumentasi', title: 'Analyzing costs with Cost Explorer', tasks: 'Bab 4 (Topik 4.2)', why: 'Cek rentang riwayat data (13/38 bulan) dan jendela proyeksi 18 bulan.', url: 'https://docs.aws.amazon.com/cost-management/latest/userguide/ce-what-is.html' },
    { id: 'clf-res-21', type: 'Dokumentasi', title: 'Organizing costs with cost allocation tags', tasks: 'Bab 4 (Topik 4.2)', why: 'Temukan langkah aktivasi tag yang sering jadi jebakan di skenario tagihan.', url: 'https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/cost-alloc-tags.html' },
    { id: 'clf-res-22', type: 'Dokumentasi', title: 'AWS Support plan comparison', tasks: 'Bab 4 (Topik 4.3)', why: 'Baca matriks fitur resmi dan target waktu respons untuk tiap tingkat keparahan.', url: 'https://aws.amazon.com/premiumsupport/plans/' },
    { id: 'clf-res-23', type: 'Dokumentasi', title: 'AWS Support Plans and transition notices', tasks: 'Bab 4 (Topik 4.3)', why: 'Kenali nama paket dukungan lama dan jadwal transisinya di materi terdahulu.', url: 'https://docs.aws.amazon.com/awssupport/latest/user/aws-support-plans.html' },
    { id: 'clf-res-24', type: 'Latihan', title: 'AWS Skill Builder (bagian gratis)', tasks: 'Semua bab', why: 'Masuk dengan akun gratis dan pilih materi persiapan ujian yang gratis. Lewati simulasi lengkap berbayar.', url: 'https://skillbuilder.aws/category/exam-prep/cloud-practitioner-foundational-CLF-C02' },
    { id: 'clf-res-25', type: 'Dokumentasi', title: 'AWS service lifecycle', tasks: 'Semua bab', why: 'Cek layanan yang sudah tutup untuk pelanggan baru, akan berakhir, atau sudah dihentikan.', url: 'https://docs.aws.amazon.com/general/latest/gr/service-lifecycle.html' }
  ],
  questions: []
};
