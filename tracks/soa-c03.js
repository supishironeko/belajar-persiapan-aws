/* Data materi AWS Certified CloudOps Engineer - Associate (SOA-C03)
   Selaras dengan exam-topics-soa-c03.md (5 domain, task 1.1–5.3, dan kamus layanan). */
window.TRACK_SOA = {
  code: 'SOA-C03',
  name: 'AWS Certified CloudOps Engineer - Associate',
  note: 'Peta 5 domain operasional AWS tingkat Associate: monitoring & optimasi, reliabilitas, otomasi deployment, keamanan, dan jaringan.',
  hero: {
    title: 'Lima domain, satu siklus CloudOps',
    lead: 'Mulai dari memantau metrik dan mengoptimalkan performa, pastikan sistem elastis dan tahan bencana, otomatisasi deployment dan operasional, kunci keamanan serta kepatuhan, lalu rapikan dan troubleshoot jaringan hingga ke edge. Klik domain mana saja untuk lompat ke materinya.',
    loop: '<b>↺ Alurnya berputar:</b> log jaringan, CloudFront, dan Reachability Analyzer di Domain 5 memberi sinyal balik ke <b>CloudWatch, EventBridge, dan remediasi otomatis</b> di Domain 1 agar operasional makin cepat pulih dan efisien.'
  },
  domains: [
    {
      id: 'soa-d1',
      n: 1,
      name: 'Monitoring, Logging, Analysis, Remediation, and Performance Optimization',
      idn: 'Monitoring, Remediasi & Optimasi',
      weight: '22%',
      one: 'Kumpulkan metrik & log (CloudWatch agent), picu alarm & remediasi otomatis, lalu tuning performa compute, storage, dan DB.',
      to: 'Setelah sistem terpantau dan cepat, bangun skala elastis & ketahanan bencana di Domain 2.',
      intro: 'Pondasi kerja harian CloudOps Engineer. Kamu tidak cuma melihat grafik — kamu memasang agen untuk metrik OS, merangkai alarm ke remediasi otomatis via EventBridge & Systems Manager, lalu menyetel bottleneck di EC2, EBS, S3, EFS/FSx, dan RDS.',
      from: 'Titik awal siklus CloudOps. Metrik dan log dari sini menjadi dasar semua keputusan operasional.',
      next: '<b>Domain 2:</b> metrik performa & alarm yang kamu bangun di sini langsung memicu Auto Scaling, health check, dan failover.',
      flows: [
        {
          t: 'Alur observability → deteksi → remediasi otomatis',
          s: [
            ['Kumpulkan', 'CloudWatch Agent (memori/disk/log), CloudTrail, AMP'],
            ['Analisis', 'Metric Filters, Logs Insights, Anomaly Detection, OAM'],
            ['Peringatan', 'CloudWatch Alarms / Composite Alarms → SNS / OpsItem'],
            ['Rutekan', 'EventBridge Rules (Input Transformer, retry & DLQ)'],
            ['Pulihkan', 'SSM Automation Runbooks / Lambda remediasi otomatis']
          ],
          lp: '<b>Catatan ujian:</b> Composite alarm hanya bisa memicu <b>SNS</b> dan <b>Systems Manager OpsItems/incidents</b> — bukan aksi EC2/Auto Scaling secara langsung.'
        },
        {
          t: 'Peta cepat optimasi bottleneck (Compute · Storage · DB)',
          s: [
            ['Compute', 'Compute Optimizer, Placement Groups, ENA'],
            ['Block (EBS)', 'gp3 (3.000 IOPS / 125 MiB/s), io2 Block Express'],
            ['Object & File', 'S3 multipart (>100 MB), Transfer Accel, EFS/FSx'],
            ['Database', 'RDS Performance Insights, RDS Proxy, tuning query']
          ],
          lp: 'Selalu cek <b>metrik akar masalah</b> dulu (CPU credit, EBS queue/burst, DB wait events) sebelum langsung memperbesar ukuran instance.'
        }
      ],
      tasks: [
        {
          c: '1.1',
          t: 'Metrik, alarm, filter, dan dashboard lintas akun',
          d: 'Mengumpulkan metrik & log workload (EC2, container, serverless, AI), mengatur alarm, dan mengirim notifikasi.',
          p: [
            '<b>Amazon CloudWatch</b> mengumpulkan metrik & log bawaan (CPU, network, EBS), <b>AWS CloudTrail</b> mencatat audit panggilan API, dan <b>Amazon Managed Service for Prometheus (AMP)</b> + <b>Amazon Managed Grafana</b> memantau metrik container/Kubernetes (ECS/EKS) dengan standar Prometheus.',
            '<b>CloudWatch Agent</b> wajib dipasang di EC2 (atau sebagai daemon/sidecar di ECS/EKS) untuk mengumpulkan metrik level OS yang tidak terlihat hypervisor seperti <b>memory utilization</b>, <b>disk space</b>, dan file log aplikasi. Simpan konfigurasi agen secara terpusat di <b>SSM Parameter Store</b> agar mudah dipakai ulang ke banyak server.',
            '<b>Metric Filters</b> mengubah pola teks di CloudWatch Logs (mis. <code>ERROR</code> atau <code>403</code>) menjadi metrik angka yang bisa dipasangi alarm. <b>CloudWatch Logs Insights</b> dipakai untuk query interaktif cepat pada log. <b>Anomaly Detection</b> memakai ML untuk mendeteksi nilai di luar pola musiman.',
            '<b>CloudWatch Alarms</b> (standard) bisa menjalankan aksi SNS, Auto Scaling, EC2 (reboot/stop/terminate/recover), atau SSM OpsItem. <b>Composite Alarms</b> menggabungkan beberapa alarm dengan logika AND/OR untuk mengurangi <i>alarm noise</i> — tetapi aksinya <b>hanya SNS dan Systems Manager OpsItems/incidents</b> (tidak menjalankan aksi EC2 atau Auto Scaling).',
            '<b>Cross-account, cross-Region observability</b>: pakai <b>CloudWatch Observability Access Manager (OAM)</b> dan shared/cross-account dashboards agar tim ops bisa melihat metrik, log, dan trace dari banyak akun dan Region di satu akun monitoring. Gunakan <b>Amazon SNS</b> (atau <b>AWS User Notifications</b> sebagai pusat notifikasi terkelola) untuk meneruskan alert ke email, SMS, chat, atau endpoint HTTPS.'
          ],
          k: [
            ['memory / disk utilization on EC2', '→ CloudWatch Agent (config di SSM Parameter Store)'],
            ['alert on log text pattern', '→ CloudWatch Logs Metric Filter'],
            ['ad-hoc query over logs', '→ CloudWatch Logs Insights'],
            ['reduce alarm noise (AND/OR)', '→ Composite Alarm (hanya SNS / OpsItems)'],
            ['central monitoring across accounts/Regions', '→ Cross-account dashboards / CloudWatch OAM'],
            ['Prometheus metrics on EKS/ECS', '→ AMP + Amazon Managed Grafana']
          ],
          s: ['Amazon CloudWatch', 'CloudWatch Agent', 'CloudWatch Alarms', 'CloudWatch Dashboards', 'AWS CloudTrail', 'Amazon Managed Service for Prometheus', 'Amazon Managed Grafana', 'Amazon SNS', 'AWS User Notifications']
        },
        {
          c: '1.2',
          t: 'Analisis masalah & remediasi otomatis',
          d: 'Menemukan akar masalah dari metrik/event lalu memperbaikinya otomatis lewat EventBridge, Lambda, dan Systems Manager.',
          p: [
            '<b>Remediasi otomatis</b> memangkas waktu pemulihan (MTTR) tanpa campur tangan manual: metrik CloudWatch atau event CloudTrail memicu <b>EventBridge</b> → menjalankan <b>AWS Lambda</b> atau <b>Systems Manager Automation runbook</b> (mis. restart layanan, hapus rule SG berbahaya, atau perbesar volume).',
            '<b>Amazon EventBridge</b> merutekan event dari layanan AWS, SaaS, dan aplikasi kustom menggunakan <b>event patterns</b> atau <b>schedule</b>. Gunakan <b>Input Transformer</b> untuk merapikan/memperkaya isi JSON event sebelum dikirim ke target. Atur <b>retry policy</b> dan <b>Dead-Letter Queue (SQS DLQ)</b> agar event yang gagal diproses tidak hilang.',
            '<b>Troubleshooting EventBridge rules</b>: cek kecocokan <i>event pattern</i> (case-sensitive & tipe data), pastikan <b>resource-based policy</b> target (Lambda/SNS/SQS) atau <b>execution IAM role</b> rule mengizinkan EventBridge memanggil target, dan pantau metrik <code>FailedInvocations</code>.',
            '<b>Systems Manager Automation runbooks</b>: pilih <b>AWS-owned (predefined) runbooks</b> dulu untuk tugas umum (seperti restart EC2, buat AMI, patch) karena paling efisien; buat <b>custom runbooks</b> (YAML/JSON dengan langkah AWS API, <code>aws:executeScript</code>, atau AWS SDK) bila ada alur khusus perusahaan.',
            'Untuk membantu analisis operasional modern di ekosistem AWS, ada juga tool baru tingkat tinggi seperti <b>AWS DevOps Agent</b> (asisten operasional berbasis AI untuk membantu investigasi insiden) dan <b>Kiro</b> (AI IDE untuk pengembangan terstruktur) — pahami perannya secara umum di alur otomasi.'
          ],
          k: [
            ['remediate automatically without manual intervention', '→ EventBridge + SSM Automation / Lambda'],
            ['reformat / enrich event payload', '→ EventBridge Input Transformer'],
            ['failed EventBridge invocations / lost events', '→ cek IAM target policy + pasang SQS DLQ'],
            ['predefined operational workflow', '→ AWS-owned SSM Automation runbook'],
            ['custom script / SDK remediation steps', '→ Custom SSM Automation runbook']
          ],
          s: ['Amazon CloudWatch', 'Amazon EventBridge', 'AWS Lambda', 'AWS Systems Manager', 'SSM Automation Runbooks', 'AWS CloudTrail', 'Amazon SQS', 'AWS DevOps Agent', 'Kiro']
        },
        {
          c: '1.3',
          t: 'Optimasi performa compute, storage, dan database',
          d: 'Mendiagnosis bottleneck dan memilih konfigurasi paling pas untuk EC2, EBS, S3, EFS/FSx, dan RDS.',
          p: [
            '<b>Compute & EC2</b>: manfaatkan <b>resource tags</b> + <b>AWS Compute Optimizer</b> untuk mendeteksi instance over-provisioned atau under-provisioned (termasuk EBS, Lambda, ECS). Pilih <b>EC2 Placement Groups</b> sesuai kebutuhan: <b>Cluster</b> (latensi super rendah, jaringan 10 Gbps+ dalam 1 AZ, HPC), <b>Spread</b> (tiap instance di rack fisik terpisah, <b>maks 7 instance aktif per AZ per group</b> untuk aplikasi kritis), dan <b>Partition</b> (grup rack logis untuk Hadoop/Cassandra/Kafka skala besar).',
            '<b>Amazon EBS</b>: pantau <code>VolumeQueueLength</code>, <code>VolumeReadOps/WriteOps</code>, dan <code>BurstBalance</code>. <b>gp3</b> memberi baseline <b>3.000 IOPS dan 125 MiB/s</b> terlepas dari ukuran volume, serta IOPS/throughput bisa dinaikkan terpisah (sering lebih murah & stabil daripada gp2 yang bergantung pada <i>burst credits</i> dan ukuran volume). Pakai <b>io2 Block Express</b> untuk IOPS & latensi sangat ketat. <b>st1</b> (throughput) dan <b>sc1</b> (cold HDD) <b>tidak bisa dipakai sebagai boot volume</b>.',
            '<b>Amazon S3 performance</b>: secara bawaan mendukung sekitar <b>3.500 PUT/COPY/POST/DELETE</b> dan <b>5.500 GET/HEAD request per detik per prefix</b> — sebar nama key/prefix jika butuh throughput lebih tinggi. Gunakan <b>Multipart Upload</b> (direkomendasikan untuk file <b>&gt; 100 MB</b>) untuk upload paralel dan resume saat gagal, <b>S3 Transfer Acceleration</b> untuk upload jarak jauh lewat Edge Location, <b>AWS DataSync</b> untuk migrasi data massal online, serta <b>S3 Lifecycle policies</b> untuk pindah kelas otomatis.',
            '<b>Shared storage</b>: <b>Amazon EFS</b> untuk Linux NFS multi-AZ (punya kelas Standard/IA/Archive, lifecycle policy otomatis, dan mode throughput Elastic/Provisioned/Bursting). <b>Amazon FSx</b> punya 4 varian: <b>Windows File Server</b> (SMB/AD), <b>Lustre</b> (HPC & ML super cepat terintegrasi S3), <b>NetApp ONTAP</b> (multiprotokol NFS/SMB/iSCSI), dan <b>OpenZFS</b> (Linux ZFS berlatensi rendah). <b>Amazon S3 Files</b> juga hadir sebagai opsi akses file berbasis S3 tingkat tinggi.',
            '<b>Amazon RDS</b>: aktifkan <b>RDS Performance Insights</b> untuk melihat beban database (DB Load), <i>wait events</i>, query SQL paling berat, serta <i>proactive recommendations</i>. Pasang <b>Amazon RDS Proxy</b> untuk aplikasi serverless/banyak koneksi (mis. Lambda) agar koneksi database di-pool secara efisien dan waktu failover jadi jauh lebih cepat.'
          ],
          k: [
            ['rightsizing EC2/EBS/Lambda', '→ AWS Compute Optimizer'],
            ['low latency HPC / max 7 critical instances / Kafka racks', '→ Cluster / Spread / Partition Placement Group'],
            ['gp2 BurstBalance drops to 0', '→ migrasi ke gp3 (baseline 3.000 IOPS independen)'],
            ['st1 / sc1 as root volume', '→ tidak didukung (HDD tidak bisa boot)'],
            ['upload > 100 MB reliably / long-distance S3 upload', '→ Multipart Upload / S3 Transfer Acceleration'],
            ['shared Linux NFS + lifecycle', '→ Amazon EFS'],
            ['Windows SMB / HPC Lustre / NetApp / ZFS', '→ Amazon FSx variants'],
            ['identify slow SQL / DB wait events', '→ RDS Performance Insights'],
            ['too many Lambda DB connections / faster failover', '→ Amazon RDS Proxy']
          ],
          s: ['Amazon EC2', 'EC2 Placement Groups', 'AWS Compute Optimizer', 'Amazon EBS', 'Amazon S3', 'AWS DataSync', 'Amazon EFS', 'Amazon FSx', 'Amazon S3 Files', 'Amazon RDS', 'RDS Performance Insights', 'RDS Proxy']
        }
      ]
    },
    {
      id: 'soa-d2',
      n: 2,
      name: 'Reliability and Business Continuity',
      idn: 'Reliabilitas & Kontinuitas Bisnis',
      weight: '22%',
      one: 'Skala elastis compute/cache/DB, arsitektur high availability (ELB, Route 53, Multi-AZ), serta backup & Disaster Recovery.',
      to: 'Setelah desainnya tangguh, otomatisasi cara membangun dan mengelola infrastrukturnya di Domain 3.',
      intro: 'Sistem produksi pasti menghadapi lonjakan traffic dan kegagalan komponen. Di domain ini kamu mengatur scaling yang tepat di setiap lapisan, memastikan health check dan Multi-AZ bekerja benar, lalu merancang backup dan strategi DR sesuai target RTO/RPO.',
      from: '<b>Domain 1:</b> metrik dan alarm CloudWatch menjadi pemicu langsung untuk Auto Scaling, Route 53 failover, dan deteksi gangguan.',
      next: '<b>Domain 3:</b> arsitektur Multi-AZ, Auto Scaling, dan backup plan ini nantinya di-deploy secara konsisten lewat CloudFormation dan Systems Manager.',
      flows: [
        {
          t: 'Tangga strategi Disaster Recovery (biaya naik ↔ RTO & RPO makin kecil)',
          s: [
            ['Backup & Restore', 'RTO/RPO jam; termurah, restore dari AWS Backup/S3'],
            ['Pilot Light', 'RTO/RPO puluhan menit; data direplikasi, compute mati'],
            ['Warm Standby', 'RTO/RPO menit; versi skala kecil selalu aktif'],
            ['Active / Active', 'RTO/RPO mendekati nol; multi-Region aktif penuh']
          ],
          lp: '<b>Aturan ujian:</b> selalu cocokan strategi DR dengan <b>RTO</b> (maksimal downtime), <b>RPO</b> (maksimal kehilangan data), dan anggaran biaya.'
        },
        {
          t: 'Alur elastisitas & high availability dari user ke database',
          s: [
            ['Route 53', 'Health checks + failover / routing policy'],
            ['CloudFront', 'Cache konten statis/dinamis di Edge'],
            ['ELB + ASG', 'Multi-AZ load balancing & target tracking scaling'],
            ['Cache Layer', 'ElastiCache (Valkey/Redis) / DynamoDB DAX'],
            ['Managed DB', 'RDS Multi-AZ, Read Replicas, Aurora Serverless v2']
          ],
          lp: '<b>Bedakan:</b> <b>Multi-AZ</b> = High Availability (failover otomatis); <b>Read Replica</b> = scale beban baca (read scaling).'
        }
      ],
      tasks: [
        {
          c: '2.1',
          t: 'Skalabilitas dan elastisitas (Compute, Cache, DB)',
          d: 'Mengatur mekanisme scaling otomatis di lapisan compute, caching, dan managed database.',
          p: [
            '<b>EC2 Auto Scaling</b>: gunakan <b>Target Tracking</b> (paling mudah & direkomendasikan, mis. jaga CPU 60% atau ALBRequestCountPerTarget), <b>Step Scaling</b> (aksi bertingkat berdasarkan alarm), <b>Scheduled Scaling</b> (pola jam/hari pasti), dan <b>Predictive Scaling</b> (prediksi beban berbasis ML sebelum lonjakan terjadi). Gunakan <b>Warm Pools</b> jika waktu booting aplikasi lama, dan sesuaikan <b>Health Check Grace Period</b> agar instance baru tidak langsung di-terminate saat masih start.',
            '<b>AWS Auto Scaling</b> memungkinkan scaling terkoordinasi untuk beberapa layanan (EC2, ECS, DynamoDB, Aurora). Untuk container, atur <b>ECS Service Auto Scaling</b> atau <b>EKS Horizontal Pod Autoscaler / Cluster Autoscaler / Karpenter</b>.',
            '<b>Caching</b> mengurangi beban backend secara drastis: <b>Amazon CloudFront</b> meng-cache konten di Edge dekat pengguna; <b>Amazon ElastiCache</b> (Valkey, Redis, Memcached) menyimpan hasil query/session di memori dengan latensi sub-milidetik; <b>DynamoDB Accelerator (DAX)</b> adalah cache in-memory khusus DynamoDB (read-heavy, kompatibel API DynamoDB, latensi mikrodetik).',
            '<b>Scaling Managed Databases</b>: di <b>Amazon RDS</b>, gunakan <b>Read Replicas</b> untuk memecah beban baca berat (asinkron) dan <b>Storage Auto Scaling</b> untuk kapasitas disk. Di <b>Amazon Aurora</b>, gunakan <b>Aurora Auto Scaling</b> (menambah/mengurangi Aurora Replicas otomatis) atau <b>Aurora Serverless v2</b> untuk beban yang sangat fluktuatif/tak terduga dengan scaling kapasitas halus dalam hitungan detik.',
            '<b>Amazon DynamoDB</b>: pilih <b>On-Demand mode</b> untuk traffic tidak terduga atau melonjak tajam tanpa capacity planning; pilih <b>Provisioned mode + Auto Scaling</b> untuk traffic stabil/terprediksi agar lebih hemat biaya. Pantau <code>ThrottledRequests</code> dan perhatikan <i>hot partition</i>.'
          ],
          k: [
            ['keep average CPU at 60%', '→ Target Tracking Scaling'],
            ['predictable daily traffic spike before rush hour', '→ Scheduled / Predictive Scaling'],
            ['slow app boot during scale-out', '→ ASG Warm Pools + Health Check Grace Period'],
            ['offload DB reads / session store', '→ ElastiCache / RDS Read Replicas'],
            ['microsecond DynamoDB read cache', '→ DynamoDB Accelerator (DAX)'],
            ['intermittent / unpredictable relational DB load', '→ Aurora Serverless v2'],
            ['unpredictable NoSQL spikes vs steady predictable load', '→ DynamoDB On-Demand vs Provisioned + Auto Scaling']
          ],
          s: ['Amazon EC2 Auto Scaling', 'AWS Auto Scaling', 'Amazon ECS', 'Amazon EKS', 'Amazon CloudFront', 'Amazon ElastiCache', 'Amazon RDS', 'Amazon Aurora', 'Amazon Aurora Serverless v2', 'Amazon DynamoDB', 'Amazon DynamoDB Accelerator (DAX)']
        },
        {
          c: '2.2',
          t: 'Lingkungan High Availability & Fault Tolerant',
          d: 'Mengonfigurasi dan men-troubleshoot health check ELB/Route 53 serta desain Multi-AZ dan pemulihan zona.',
          p: [
            '<b>Elastic Load Balancing (ELB)</b>: pilih <b>ALB</b> (HTTP/HTTPS Layer 7, path/host routing), <b>NLB</b> (TCP/UDP Layer 4, IP statis, latensi ultra-rendah), atau <b>GWLB</b> (inspeksi appliance jaringan pihak ketiga). Di Auto Scaling Group, ubah tipe health check dari EC2 ke <b>ELB</b> agar instance yang aplikasinya hang (meski VM-nya hidup) segera diganti.',
            '<b>Troubleshooting ELB Health Checks</b>: jika target berstatus <i>Unhealthy</i>, periksa: (1) Security Group target apakah mengizinkan traffic dari SG ELB pada port health check, (2) NACL subnet apakah tidak memblokir return traffic / ephemeral ports, (3) endpoint path & kode HTTP yang diharapkan (mis. 200 vs 301 redirect), dan (4) timeout/interval yang terlalu singkat.',
            '<b>Amazon Route 53 Health Checks</b>: ada 3 jenis — memantau <b>endpoint</b> (HTTP/HTTPS/TCP), <b>calculated health check</b> (menggabungkan beberapa health check lain), dan memantau <b>CloudWatch Alarm</b> (cocok untuk resource privat di dalam VPC yang tidak bisa diakses dari internet).',
            '<b>Fault-tolerant Multi-AZ</b>: sebarkan EC2 ASG minimal di 2–3 AZ, aktifkan <b>RDS Multi-AZ</b> (replikasi sinkron ke standby di AZ lain untuk failover otomatis — <b>standby tidak bisa melayani read</b>; berbeda dengan <b>Multi-AZ DB Cluster</b> yang punya 2 readable standby), dan manfaatkan <b>Aurora</b> (6 salinan data di 3 AZ otomatis).',
            '<b>Amazon Application Recovery Controller (ARC)</b>: membantu menilai kesiapan failover (<b>Readiness Checks</b>), mengalihkan traffic antar AZ atau Region secara cepat dan andal saat terjadi gangguan parsial (<b>Routing Control</b>, <b>Zonal Shift</b>, dan <b>Zonal Autoshift</b>).'
          ],
          k: [
            ['replace EC2 when web app hangs (OS still up)', '→ aktifkan ELB Health Check di ASG'],
            ['ALB target unhealthy after deploy', '→ cek SG, NACL, health check path & status code'],
            ['Route 53 health check for private VPC resource', '→ CloudWatch Alarm-based health check'],
            ['RDS automatic failover vs offload reads', '→ Multi-AZ (HA) vs Read Replica (read scale)'],
            ['rapidly shift traffic away from impaired AZ/Region', '→ Amazon Application Recovery Controller (ARC)']
          ],
          s: ['Elastic Load Balancing (ELB)', 'Amazon Route 53', 'Amazon EC2 Auto Scaling', 'Amazon RDS', 'Amazon Aurora', 'Amazon Application Recovery Controller']
        },
        {
          c: '2.3',
          t: 'Strategi backup, versioning, restore, dan Disaster Recovery',
          d: 'Otomatisasi backup terpusat, point-in-time restore database, proteksi versioning, dan eksekusi DR.',
          p: [
            '<b>AWS Backup</b> menyatukan kebijakan backup lintas layanan (EC2, EBS, RDS, Aurora, DynamoDB, EFS, FSx, S3) lewat <b>Backup Plans</b> (jadwal, retensi, lifecycle ke cold storage) dan penetapan resource berbasis <b>tags</b>. Backup disimpan di <b>Backup Vault</b>; aktifkan <b>Vault Lock</b> (model WORM) untuk mencegah backup dihapus/diubah bahkan oleh admin/root, dan konfigurasikan <b>cross-Region &amp; cross-account copy</b> untuk ketahanan terhadap bencana regional atau kompromi akun.',
            '<b>Database Restore &amp; PITR</b>: <b>Point-in-Time Restore (PITR)</b> di RDS/Aurora (otomatis menyimpan transaction log ke S3) dan DynamoDB memungkinkan pemulihan ke detik tertentu dalam jendela retensi (mis. setelah tabel tak sengaja terhapus). Ingat: restore RDS/Aurora selalu membuat <b>DB instance/cluster baru</b> dengan endpoint baru, sehingga kamu perlu memperbarui koneksi/Route 53 atau mengganti nama instance.',
            '<b>Storage Versioning</b>: aktifkan <b>S3 Versioning</b> (ditambah <b>MFA Delete</b> atau <b>S3 Object Lock</b> mode Governance/Compliance) agar objek yang tertimpa atau terhapus masih bisa dipulihkan. Di <b>Amazon FSx</b>, gunakan <b>Volume Shadow Copies</b> (Windows) atau snapshot/backup otomatis untuk memulihkan versi file sebelumnya.',
            '<b>4 Strategi Disaster Recovery (DR)</b> dari termurah ke tercepat: <b>Backup &amp; Restore</b> (RTO/RPO jam, hanya backup di Region DR), <b>Pilot Light</b> (database/data direplikasi real-time, server aplikasi dimatikan sampai bencana), <b>Warm Standby</b> (versi kecil dari sistem penuh selalu menyala di Region DR, tinggal scale-up), dan <b>Active/Active (Multi-site)</b> (kedua Region melayani traffic produksi penuh, RTO/RPO mendekati nol).'
          ],
          k: [
            ['centralized tag-based backup across services', '→ AWS Backup + Backup Plans'],
            ['immutable backup / prevent deletion (WORM)', '→ AWS Backup Vault Lock'],
            ['protect against account compromise / Region outage', '→ Cross-account & Cross-Region backup copy'],
            ['recover DB to 5 minutes before accidental DROP', '→ Point-in-Time Restore (PITR)'],
            ['recover overwritten/deleted S3 objects', '→ S3 Versioning (+ Object Lock / MFA Delete)'],
            ['minimize RTO/RPO vs minimize DR cost', '→ DR ladder (Backup → Pilot Light → Warm Standby → Active/Active)']
          ],
          s: ['AWS Backup', 'Amazon EBS', 'Amazon RDS', 'Amazon Aurora', 'Amazon DynamoDB', 'Amazon S3', 'Amazon FSx', 'AWS Storage Gateway']
        }
      ]
    },
    {
      id: 'soa-d3',
      n: 3,
      name: 'Deployment, Provisioning, and Automation',
      idn: 'Deployment, Provisioning & Otomasi',
      weight: '22%',
      one: 'Bangun image & IaC (CloudFormation, CDK, Terraform), deploy lintas akun/Region, lalu otomasi manajemen armada.',
      to: 'Setelah semua serba otomatis, pastikan akses, enkripsi, dan compliance terkunci di Domain 4.',
      intro: 'CloudOps modern tidak mengklik konsol satu per satu. Di domain ini kamu membangun golden AMI/container image, mengelola infrastruktur sebagai kode (IaC), memperbaiki error deployment CloudFormation, mendistribusikan stack lintas akun, dan mengotomatisasi patching hingga tugas berbasis event.',
      from: '<b>Domain 2:</b> pola HA, Multi-AZ, Auto Scaling, dan Backup Plan diwujudkan sebagai template IaC yang konsisten dan bisa diulang.',
      next: '<b>Domain 4:</b> setiap template IaC, IAM role deployment, dan runbook otomasi harus mengikuti batas izin least privilege dan standar kepatuhan.',
      flows: [
        {
          t: 'Siklus Infrastructure as Code & distribusi multi-akun',
          s: [
            ['Golden Image', 'EC2 Image Builder (AMI / Container ke ECR)'],
            ['IaC & Git', 'CloudFormation / AWS CDK / Terraform di Git'],
            ['Validasi', 'Change Sets + Drift Detection + Stack Policy'],
            ['Multi-Akun', 'CloudFormation StackSets + AWS RAM'],
            ['Operasional', 'Systems Manager (Patch, State, Run, Session)']
          ],
          lp: '<b>Tips error CloudFormation:</b> jika <code>UPDATE_ROLLBACK_FAILED</code> terjadi, perbaiki sumber masalahnya lalu jalankan <i>Continue Update Rollback</i> (bisa skip resource tertentu bila perlu).'
        },
        {
          t: 'Perbandingan strategi deployment aplikasi',
          s: [
            ['Rolling', 'Update bertahap per batch; hemat biaya, kapasitas turun sementara'],
            ['Rolling + Batch', 'Tambah instance baru dulu; kapasitas penuh, rollback lambat'],
            ['Blue / Green', 'Environment baru paralel, alihkan traffic; rollback instan'],
            ['Canary', 'Alihkan sebagian kecil traffic (mis. 10%) dulu, pantau, lalu 100%']
          ],
          lp: 'Pilih <b>Canary</b> atau <b>Blue/Green</b> untuk risiko minimal & rollback tercepat; pilih <b>Rolling</b> bila efisiensi biaya lebih utama.'
        }
      ],
      tasks: [
        {
          c: '3.1',
          t: 'Provisioning & pemeliharaan resource (IaC, Image, Multi-akun)',
          d: 'Membuat AMI/container image, mengelola CloudFormation/CDK/Terraform, troubleshooting deploy, dan strategi rilis.',
          p: [
            '<b>AMIs &amp; Container Images</b>: gunakan <b>Amazon EC2 Image Builder</b> untuk mengotomatisasi pipeline pembuatan, hardening, pengujian, dan distribusi Golden AMI maupun container image (disimpan di <b>Amazon ECR</b>) lintas akun/Region secara terjadwal.',
            '<b>AWS CloudFormation &amp; AWS CDK</b>: <b>Change Sets</b> mempratinjau dampak perubahan sebelum eksekusi. <b>Drift Detection</b> mendeteksi perubahan manual di luar template. <b>DeletionPolicy</b> (<code>Retain</code>, <code>Snapshot</code>, <code>Delete</code>) melindungi resource kritis (mis. RDS/S3) saat stack dihapus. <b>Stack Policies</b> melindungi resource tertentu dari modifikasi tak sengaja saat update. Helper scripts (<code>cfn-init</code>, <code>cfn-signal</code>, <code>cfn-hup</code>) mengonfigurasi EC2 saat bootstrap dan mengirim sinyal siap ke <code>CreationPolicy</code>. <b>AWS CDK</b> mendefinisikan infrastruktur pakai bahasa pemrograman lalu di-synthesize menjadi CloudFormation.',
            '<b>Troubleshooting deployment</b>: <code>InsufficientCapabilitiesException</code> (butuh <code>CAPABILITY_IAM</code> / <code>CAPABILITY_NAMED_IAM</code>), error izin IAM user/service role, <b>subnet IP exhaustion</b> (CIDR subnet terlalu kecil untuk scale-out/ENI), <i>circular dependency</i>, kuota layanan tercapai, dan <code>UPDATE_ROLLBACK_FAILED</code> (selesaikan dengan perbaiki resource lalu <i>Continue Update Rollback</i>).',
            '<b>Multi-Region &amp; Multi-Account</b>: gunakan <b>CloudFormation StackSets</b> (dengan service-managed permissions terintegrasi AWS Organizations) untuk men-deploy stack yang sama ke banyak akun dan Region sekaligus. Gunakan <b>AWS Resource Access Manager (AWS RAM)</b> untuk berbagi resource lintas akun tanpa duplikasi (subnet VPC, Transit Gateway, Route 53 Resolver rules, License Config).',
            '<b>Strategi deployment &amp; pihak ketiga</b>: kuasai <b>Rolling</b>, <b>Blue/Green</b> (zero downtime &amp; rollback instan lewat ELB/Route 53/CodeDeploy/ECS), dan <b>Canary</b> (geser porsi traffic kecil dulu untuk uji produksi, mis. Lambda alias atau CodeDeploy). Untuk tim multi-cloud/open source, kelola konfigurasi dengan <b>Terraform</b> (state backend di S3 + locking) dan <b>Git</b>.'
          ],
          k: [
            ['automate hardened golden AMI / container images', '→ EC2 Image Builder (+ ECR)'],
            ['preview CloudFormation changes before applying', '→ Change Sets'],
            ['detect manual console changes outside template', '→ Drift Detection'],
            ['prevent RDS/EBS deletion when stack deleted', '→ DeletionPolicy: Retain / Snapshot'],
            ['prevent accidental update to production DB in stack', '→ Stack Policy'],
            ['deploy same stack across all Org accounts & Regions', '→ CloudFormation StackSets'],
            ['share VPC subnets or Transit Gateway across accounts', '→ AWS RAM'],
            ['shift 10% traffic first then 100%', '→ Canary deployment'],
            ['instant rollback with separate environment', '→ Blue/Green deployment']
          ],
          s: ['Amazon EC2 Image Builder', 'Amazon ECR', 'AWS CloudFormation', 'CloudFormation StackSets', 'AWS CDK', 'AWS RAM', 'Terraform', 'Git', 'Amazon ECS', 'AWS Lambda']
        },
        {
          c: '3.2',
          t: 'Otomatisasi manajemen resource & event-driven ops',
          d: 'Mengelola armada server dengan Systems Manager dan mengotomatisasi alur operasional berbasis event.',
          p: [
            '<b>AWS Systems Manager (SSM)</b> adalah pusat operasi tanpa perlu SSH/RDP atau bastion host (cukup pasang SSM Agent + IAM instance profile):',
            '• <b>Session Manager</b>: akses shell/port forwarding aman ke EC2 di private subnet tanpa membuka port 22/3389 atau IP publik, dengan log sesi ke CloudWatch/S3.',
            '• <b>Run Command</b>: jalankan skrip/perintah ke ratusan instance berbasis tag secara paralel tanpa login satu per satu.',
            '• <b>Patch Manager</b>: otomatisasi patching OS &amp; aplikasi memakai <b>Patch Baselines</b>, <b>Patch Groups</b> (tag), dan <b>Maintenance Windows</b> agar patching aman terjadwal.',
            '• <b>State Manager</b>: menjaga konfigurasi armada tetap konsisten (mis. memastikan CloudWatch Agent selalu aktif atau konfigurasi OS tidak berubah).',
            '• <b>Parameter Store vs Secrets Manager</b>: gunakan <b>SSM Parameter Store</b> untuk konfigurasi/hierarki parameter (dan secret sederhana SecureString tanpa rotasi otomatis bawaan, murah/gratis standar); gunakan <b>Secrets Manager</b> jika butuh <b>rotasi otomatis bawaan</b> (mis. kredensial RDS/Redshift) atau replikasi lintas Region.',
            '<b>Event-driven automation</b>: sambungkan <b>S3 Event Notifications</b> (ke Lambda/SQS/SNS/EventBridge) untuk memproses objek baru otomatis, pakai <b>EventBridge</b> + <b>Lambda</b> atau <b>Step Functions</b> untuk orkestrasi multi-langkah, gunakan <b>Amazon Data Firehose</b> untuk mengalirkan log/event ke S3/OpenSearch lalu analisis dengan <b>Amazon Athena</b>, serta manfaatkan <b>AWS DevOps Agent</b> (tingkat tinggi) untuk membantu otomasi operasional.'
          ],
          k: [
            ['shell access to private EC2 without SSH/bastion/port 22', '→ SSM Session Manager'],
            ['run script across tagged EC2 fleet', '→ SSM Run Command'],
            ['automated OS patching during schedule', '→ SSM Patch Manager + Maintenance Windows'],
            ['keep agent/config continuously enforced', '→ SSM State Manager'],
            ['store config vs auto-rotate DB credentials', '→ SSM Parameter Store vs Secrets Manager'],
            ['trigger processing when object uploaded to S3', '→ S3 Event Notifications → Lambda / SQS / EventBridge'],
            ['stream logs to S3 and query with SQL', '→ Amazon Data Firehose + Amazon Athena']
          ],
          s: ['AWS Systems Manager', 'AWS Lambda', 'Amazon S3 Event Notifications', 'Amazon EventBridge', 'AWS Step Functions', 'Amazon SQS', 'Amazon Data Firehose', 'Amazon Athena', 'Amazon SES', 'AWS DevOps Agent']
        }
      ]
    },
    {
      id: 'soa-d4',
      n: 4,
      name: 'Security and Compliance',
      idn: 'Keamanan & Kepatuhan',
      weight: '16%',
      one: 'Kunci akses IAM & multi-akun (SCP, Identity Center), audit kebijakan, enkripsi KMS/ACM, dan remediasi temuan keamanan.',
      to: 'Setelah identitas, data, dan compliance aman, amankan dan optimalkan jalur jaringan di Domain 5.',
      intro: 'Walau bobotnya 16%, soal keamanan dan kepatuhan di SOA-C03 sangat praktis: kamu harus bisa membaca mengapa akses ditolak, menerapkan guardrail lintas akun dengan SCP, mengelola kunci KMS dan sertifikat ACM tanpa salah Region, serta mengotomatisasi remediasi temuan Config/Security Hub.',
      from: '<b>Domain 3:</b> pipeline deployment, StackSets, dan Systems Manager membutuhkan IAM role, SCP, dan manajemen rahasia yang ketat.',
      next: '<b>Domain 5:</b> kontrol akses dan enkripsi in transit dilanjutkan di lapisan jaringan lewat VPC, WAF, Shield, Network Firewall, dan DNS Firewall.',
      flows: [
        {
          t: 'Alur evaluasi akses & tata kelola multi-akun',
          s: [
            ['Organizations & SCP', 'Batas maksimum izin (tidak pernah memberi izin)'],
            ['Identity Center', 'SSO terpusat & permission sets lintas akun'],
            ['IAM & Resource Policy', 'Explicit Deny menang → Allow dengan condition'],
            ['Audit & Simulasi', 'CloudTrail, IAM Access Analyzer, Policy Simulator'],
            ['Compliance', 'AWS Config Rules + Conformance Packs + Auto-remediation']
          ],
          lp: '<b>Hafalan wajib:</b> <b>SCP tidak pernah memberi izin</b> dan <b>tidak berlaku untuk Management Account</b>.'
        },
        {
          t: 'Perlindungan data & pipeline remediasi temuan',
          s: [
            ['Klasifikasi', 'Tag data + Amazon Macie (PII di S3)'],
            ['Enkripsi At Rest', 'AWS KMS (CMK, rotasi opsional & periodenya bisa diatur)'],
            ['Enkripsi In Transit', 'TLS + ACM (CloudFront wajib di us-east-1)'],
            ['Deteksi', 'GuardDuty, Inspector, Config, Macie, Trusted Advisor'],
            ['Agregasi & Aksi', 'AWS Security Hub → EventBridge → SSM / Lambda']
          ],
          lp: 'Untuk manajemen rahasia aplikasi, simpan di <b>Secrets Manager</b> atau <b>SSM Parameter Store SecureString</b> — jangan pernah hardcode di kode atau User Data.'
        }
      ],
      tasks: [
        {
          c: '4.1',
          t: 'Kontrol akses, audit, multi-akun, dan kepatuhan',
          d: 'Menerapkan fitur IAM, troubleshooting izin, mengamankan AWS Organizations, dan menegakkan compliance otomatis.',
          p: [
            '<b>Fitur IAM</b>: terapkan <b>password policy</b>, <b>MFA</b>, <b>IAM Roles</b> (kredensial sementara, bukan access key permanen), <b>federated identity</b> (SAML 2.0 / OIDC), <b>resource-based policies</b> (S3 bucket policy, KMS key policy, SQS/SNS policy), dan <b>policy conditions</b> (mis. <code>aws:SourceIp</code>, <code>aws:PrincipalOrgID</code>, <code>aws:SecureTransport</code>, <code>aws:RequestedRegion</code>). Ingat urutan evaluasi: <b>Explicit Deny selalu menang</b>.',
            '<b>Troubleshooting &amp; audit akses</b>: gunakan <b>AWS CloudTrail</b> (cek error <code>AccessDenied</code> dan siapa memanggil API apa), <b>IAM Access Analyzer</b> (menemukan resource yang tak sengaja dibagikan ke eksternal/publik, memeriksa akses tak terpakai, serta generate policy dari CloudTrail), dan <b>IAM Policy Simulator</b> (menguji apakah policy mengizinkan/menolak aksi tertentu tanpa menjalankan panggilan produksi).',
            '<b>Multi-akun aman</b>: kelola akun dengan <b>AWS Organizations</b> + <b>AWS Control Tower</b> (landing zone &amp; guardrails) + <b>AWS IAM Identity Center</b> (SSO terpusat). <b>Service Control Policies (SCPs)</b> menetapkan batas maksimum izin untuk member accounts/OU: <b>SCP tidak pernah memberikan izin</b> (user tetap butuh IAM Allow) dan <b>SCP tidak memengaruhi Management Account</b>.',
            '<b>AWS Trusted Advisor</b>: jalankan pemeriksaan kategori Security (port SG terbuka ke <code>0.0.0.0/0</code>, S3 bucket publik, MFA root belum aktif, IAM access key terekspos) dan otomatisasi remediasinya lewat EventBridge + Lambda/SSM.',
            '<b>Kepatuhan berkelanjutan</b>: batasi Region/layanan memakai SCP (condition <code>aws:RequestedRegion</code>) dan gunakan <b>AWS Config</b> + <b>Conformance Packs</b> (paket kumpulan Config rules &amp; aksi remediasi siap pakai untuk standar seperti CIS/PCI/operational best practices) untuk memantau dan memperbaiki penyimpangan otomatis.'
          ],
          k: [
            ['enforce HTTPS only on S3 / restrict Region', '→ Policy condition (aws:SecureTransport / aws:RequestedRegion)'],
            ['find unintended external/public access', '→ IAM Access Analyzer'],
            ['test IAM policy without affecting production', '→ IAM Policy Simulator'],
            ['guardrails across Org accounts', '→ SCP (tidak memberi izin, tidak kena management account)'],
            ['centralized SSO workforce access', '→ AWS IAM Identity Center'],
            ['bundle of AWS Config compliance rules + remediation', '→ AWS Config Conformance Packs'],
            ['open SG ports / public S3 / root MFA check', '→ AWS Trusted Advisor']
          ],
          s: ['AWS IAM', 'MFA', 'IAM Access Analyzer', 'IAM Policy Simulator', 'AWS CloudTrail', 'AWS Organizations', 'Service Control Policies (SCPs)', 'AWS Control Tower', 'AWS IAM Identity Center', 'AWS Trusted Advisor', 'AWS Config']
        },
        {
          c: '4.2',
          t: 'Proteksi data, enkripsi, secrets, dan remediasi temuan',
          d: 'Klasifikasi data, enkripsi at rest (KMS) & in transit (ACM), penyimpanan rahasia, dan tindak lanjut temuan keamanan.',
          p: [
            '<b>Data classification scheme</b>: kelompokkan data (mis. Public, Internal, Confidential, Restricted) memakai standar tagging, enkripsi wajib, kebijakan akses S3 (Block Public Access), dan <b>Amazon Macie</b> untuk otomatis memindai serta menemukan PII atau data sensitif di bucket S3.',
            '<b>Encryption at rest (AWS KMS)</b>: akses kunci KMS memerlukan izin di <b>KMS Key Policy</b> (dan/atau IAM policy jika key policy mengizinkan delegasi ke akun). Untuk <b>Customer Managed Keys (CMK)</b>, <b>rotasi kunci otomatis bersifat opsional dan periodenya dapat dikonfigurasi</b> (tidak lagi terpaku 1 tahun saja). Jika gagal membaca objek S3/EBS terenkripsi KMS, periksa apakah IAM role punya izin <code>kms:Decrypt</code> (dan <code>kms:GenerateDataKey</code> untuk menulis).',
            '<b>Encryption in transit (ACM)</b>: gunakan <b>AWS Certificate Manager (ACM)</b> untuk menyediakan dan memperpanjang otomatis sertifikat SSL/TLS bagi ALB, CloudFront, dan API Gateway. <b>Wajib ingat: sertifikat ACM yang dipakai oleh Amazon CloudFront HARUS dibuat/diimpor di Region <code>us-east-1</code> (N. Virginia)</b>. Gunakan validasi DNS (CNAME di Route 53) agar perpanjangan berjalan otomatis tanpa klik email.',
            '<b>Menyimpan secrets</b>: gunakan <b>AWS Secrets Manager</b> untuk password database/API key yang membutuhkan <b>rotasi otomatis terjadwal</b>, atau <b>SSM Parameter Store (SecureString)</b> untuk parameter terenkripsi sederhana. Jangan simpan rahasia di environment variable polos, Git, atau EC2 User Data.',
            '<b>Laporan &amp; remediasi temuan</b>: <b>AWS Security Hub</b> mengagregasi temuan dalam format ASFF dari <b>Amazon GuardDuty</b> (deteksi ancaman berbasis ML dari CloudTrail/DNS/VPC Flow Logs), <b>Amazon Inspector</b> (scan CVE &amp; eksposur jaringan EC2/ECR/Lambda), <b>AWS Config</b>, dan <b>Amazon Macie</b>. Sambungkan temuan Security Hub ke <b>EventBridge</b> → <b>Lambda / SSM Automation</b> untuk remediasi otomatis. <b>AWS Security Agent</b> juga hadir di tingkat tinggi sebagai dukungan operasi keamanan modern.'
          ],
          k: [
            ['discover PII / sensitive data in S3', '→ Amazon Macie'],
            ['AccessDenied reading KMS-encrypted S3/EBS', '→ cek KMS Key Policy + kms:Decrypt'],
            ['CMK automatic key rotation', '→ opsional & periodenya bisa dikonfigurasi'],
            ['ACM certificate not selectable in CloudFront', '→ sertifikat harus di us-east-1'],
            ['auto-rotate RDS/Aurora credentials', '→ AWS Secrets Manager'],
            ['aggregate security findings centrally', '→ AWS Security Hub'],
            ['threat detection (crypto mining, compromised EC2)', '→ Amazon GuardDuty'],
            ['automated OS/container CVE vulnerability scan', '→ Amazon Inspector']
          ],
          s: ['Amazon Macie', 'AWS KMS', 'AWS Certificate Manager (ACM)', 'AWS Secrets Manager', 'AWS Systems Manager', 'AWS Security Hub', 'Amazon GuardDuty', 'AWS Config', 'Amazon Inspector', 'AWS Security Agent']
        }
      ]
    },
    {
      id: 'soa-d5',
      n: 5,
      name: 'Networking and Content Delivery',
      idn: 'Jaringan & Pengiriman Konten',
      weight: '18%',
      one: 'Konfigurasi & efisiensi biaya VPC, Route 53 & CloudFront/Global Accelerator, serta troubleshooting jaringan & log.',
      to: 'Log & sinyal jaringan dari sini kembali memperkuat monitoring & remediasi otomatis di Domain 1.',
      intro: 'Domain favorit di ujian Associate karena penuh skenario troubleshooting nyata: kenapa instance tidak bisa konek, kenapa tagihan NAT Gateway membengkak, kenapa CloudFront menyajikan konten basi, sampai bagaimana mendiagnosis jalur hybrid dengan Flow Logs dan Reachability Analyzer.',
      from: '<b>Domain 4:</b> enkripsi TLS/ACM, proteksi WAF/Shield, dan audit kebijakan menjadi bagian tak terpisahkan dari desain jaringan aman ini.',
      next: '<b>↺ Kembali ke Domain 1:</b> VPC Flow Logs, ELB/CloudFront logs, dan CloudWatch Network/Internet Monitor masuk kembali ke dashboard, alarm, dan otomasi CloudWatch.',
      flows: [
        {
          t: 'Checklist cepat troubleshooting konektivitas VPC',
          s: [
            ['Route Table', 'Cek rute ke IGW / NAT GW / TGW / Peering / Endpoint'],
            ['NACL (Subnet)', 'Stateless! Cek inbound DAN outbound (ephemeral ports)'],
            ['Security Group', 'Stateful (allow only), cek source SG/CIDR & port'],
            ['Verifikasi', 'VPC Reachability Analyzer (analisis jalur tanpa paket)'],
            ['Bukti Log', 'VPC Flow Logs (ACCEPT/REJECT metadata, bukan isi paket)']
          ],
          lp: '<b>Pembeda penting:</b> <b>VPC Flow Logs</b> hanya mencatat <b>metadata</b> (IP, port, protokol, ACCEPT/REJECT), <b>bukan isi payload paket</b>.'
        },
        {
          t: 'Pengiriman global & DNS hybrid',
          s: [
            ['Hybrid DNS', 'Route 53 Resolver Inbound (on-prem→AWS) & Outbound (AWS→on-prem)'],
            ['DNS Proteksi', 'Route 53 Resolver DNS Firewall (blokir domain berbahaya)'],
            ['Routing', '8 kebijakan Route 53 (Simple, Weighted, Latency, Failover, dll.)'],
            ['Edge Delivery', 'CloudFront (HTTP/S caching) vs Global Accelerator (TCP/UDP static IP)']
          ],
          lp: '<b>Hemat biaya NAT:</b> pasang <b>Gateway VPC Endpoint</b> (gratis) untuk S3/DynamoDB dan taruh <b>NAT Gateway per AZ</b> untuk hindari biaya transfer lintas AZ.'
        }
      ],
      tasks: [
        {
          c: '5.1',
          t: 'Konfigurasi VPC, konektivitas privat, proteksi & optimasi biaya',
          d: 'Membangun VPC yang tepat, menyambungkan layanan secara privat, mengaudit firewall jaringan, dan menekan biaya transfer.',
          p: [
            '<b>Komponen VPC</b>: public subnet punya rute <code>0.0.0.0/0</code> ke <b>Internet Gateway (IGW)</b>; private subnet keluar internet IPv4 lewat <b>NAT Gateway</b> (yang diletakkan di public subnet dengan Elastic IP). Untuk keluar internet khusus <b>IPv6</b> tanpa mengizinkan koneksi masuk dari internet, gunakan <b>Egress-Only Internet Gateway (hanya IPv6)</b>. Gunakan <b>Amazon VPC IPAM</b> untuk merencanakan dan melacak alokasi CIDR lintas akun/Region.',
            '<b>Security Groups vs NACLs</b>: <b>Security Group</b> bekerja di level ENI/instance, bersifat <b>stateful</b> (return traffic otomatis diizinkan), dan hanya punya aturan Allow. <b>Network ACL (NACL)</b> bekerja di level subnet, bersifat <b>stateless</b> (harus izinkan inbound DAN outbound secara terpisah, termasuk <b>ephemeral ports 1024–65535</b>), serta mendukung aturan Allow dan Deny bernomor.',
            '<b>Konektivitas privat</b>: <b>Gateway VPC Endpoints</b> (gratis, via route table) untuk <b>S3 dan DynamoDB</b>; <b>Interface VPC Endpoints / AWS PrivateLink</b> (berbasis ENI) untuk layanan AWS lainnya dan layanan SaaS/internal lintas VPC tanpa internet publik; <b>VPC Peering</b> untuk koneksi 1-ke-1 (<b>tidak transitif</b>, CIDR tidak boleh overlap); <b>AWS Transit Gateway</b> sebagai hub terpusat untuk banyak VPC + on-premises.',
            '<b>Audit proteksi jaringan (single account)</b>: <b>Route 53 Resolver DNS Firewall</b> memfilter query DNS keluar VPC (blokir domain malware/exfiltration); <b>AWS WAF</b> memfilter HTTP/S Layer 7 (SQLi, XSS, rate limiting); <b>AWS Shield</b> (Standard gratis otomatis vs Advanced untuk DDoS lanjutan); <b>AWS Network Firewall</b> (firewall stateful/IDS/IPS terkelola di tingkat VPC untuk inspeksi paket mendalam).',
            '<b>Optimasi biaya jaringan</b>: (1) tambahkan <b>Gateway VPC Endpoint</b> agar traffic S3/DynamoDB dari private subnet tidak melewati NAT Gateway (hemat biaya data processing NAT), (2) pasang <b>NAT Gateway per AZ</b> untuk workload besar multi-AZ demi HA sekaligus menghindari biaya <b>cross-AZ data transfer</b> dibanding 1 NAT Gateway bersama (bandingkan biaya per-jam NAT vs volume cross-AZ), dan (3) kirim aset statis lewat <b>CloudFront</b> yang biaya egress-nya umumnya lebih murah daripada keluar langsung dari S3/EC2.'
          ],
          k: [
            ['IPv6 outbound-only internet from private subnet', '→ Egress-Only Internet Gateway (IPv6 only)'],
            ['block specific malicious IP at subnet level', '→ Network ACL (stateless, cek ephemeral ports)'],
            ['private S3/DynamoDB access with no NAT cost', '→ Gateway VPC Endpoint'],
            ['expose internal service privately to another VPC', '→ AWS PrivateLink / Interface VPC Endpoint'],
            ['connect dozens of VPCs + VPN centrally', '→ AWS Transit Gateway'],
            ['filter malicious outbound DNS queries', '→ Route 53 Resolver DNS Firewall'],
            ['reduce high NAT Gateway + cross-AZ transfer bill', '→ Gateway Endpoint + NAT GW per AZ']
          ],
          s: ['Amazon VPC', 'NAT Gateways', 'Internet Gateway', 'Egress-Only Internet Gateway', 'Security Groups', 'Network ACLs', 'Amazon VPC IPAM', 'Elastic IP Addresses', 'VPC Endpoints', 'AWS PrivateLink', 'VPC Peering', 'AWS Transit Gateway', 'Route 53 Resolver DNS Firewall', 'AWS WAF', 'AWS Shield', 'AWS Network Firewall']
        },
        {
          c: '5.2',
          t: 'DNS (Route 53) dan pengiriman konten global',
          d: 'Mengatur hybrid DNS dengan Route 53 Resolver, memilih 8 kebijakan routing, serta men-deploy CloudFront dan Global Accelerator.',
          p: [
            '<b>Route 53 Resolver (Hybrid DNS)</b>: gunakan <b>Inbound Endpoint</b> agar server on-premises bisa me-resolve nama domain Private Hosted Zone di AWS; gunakan <b>Outbound Endpoint + Forwarding Rules</b> agar EC2 di VPC bisa me-resolve domain internal on-premises. Aktifkan <b>Route 53 Resolver Query Logging</b> untuk mencatat semua query DNS dari VPC ke CloudWatch Logs, S3, atau Data Firehose.',
            '<b>8 Kebijakan Routing Route 53</b>: <b>Simple</b> (1 resource/nilai acak), <b>Weighted</b> (bagi persentase traffic, mis. 90/10 canary/A-B), <b>Latency</b> (arahkan ke Region dengan latensi terendah), <b>Failover</b> (active-passive dengan health check), <b>Geolocation</b> (berdasarkan negara/benua pengguna untuk lokalisasi/kepatuhan), <b>Geoproximity</b> (berdasarkan jarak geografis + nilai <i>bias</i>), <b>Multivalue Answer</b> (kembalikan hingga 8 IP sehat sekaligus), dan <b>IP-based</b> (arahkan berdasarkan blok CIDR/ISP pengguna). Gunakan <b>Alias record</b> untuk apex domain (zone apex) yang menunjuk ke ALB/CloudFront/S3.',
            '<b>Amazon CloudFront</b>: CDN global untuk konten HTTP/HTTPS (statis &amp; dinamis) lewat Edge Locations. Gunakan <b>Origin Access Control (OAC)</b> agar bucket S3 tetap privat dan hanya bisa diakses lewat CloudFront. Mendukung signed URLs/cookies, geo-restriction, dan integrasi AWS WAF.',
            '<b>AWS Global Accelerator</b>: memberikan <b>2 IP Anycast statis global</b> dan mengarahkan traffic <b>TCP/UDP</b> (juga HTTP) lewat jaringan backbone privat AWS ke endpoint sehat terdekat (ALB/NLB/EC2/EIP) dengan failover instan tanpa menunggu TTL DNS kedaluwarsa — cocok untuk gaming, IoT, VoIP, atau aplikasi yang butuh IP allowlisting.'
          ],
          k: [
            ['on-prem resolve AWS Private Hosted Zone', '→ Route 53 Resolver Inbound Endpoint'],
            ['AWS VPC resolve on-prem internal DNS', '→ Route 53 Resolver Outbound Endpoint + Rule'],
            ['split 10% traffic to new version', '→ Weighted routing'],
            ['lowest latency Region / active-passive DR', '→ Latency / Failover routing'],
            ['restrict content by country / user ISP CIDR', '→ Geolocation / IP-based routing'],
            ['shift geographic traffic with bias', '→ Geoproximity routing'],
            ['private S3 only via CloudFront', '→ CloudFront Origin Access Control (OAC)'],
            ['static anycast IPs + non-HTTP TCP/UDP + instant failover', '→ AWS Global Accelerator']
          ],
          s: ['Amazon Route 53', 'Amazon CloudFront', 'AWS Global Accelerator', 'Amazon S3', 'Elastic Load Balancing (ELB)']
        },
        {
          c: '5.3',
          t: 'Troubleshooting jaringan, log, CloudFront caching & monitor',
          d: 'Mendiagnosis masalah VPC/hybrid, membaca log jaringan, memperbaiki cache CloudFront, dan memakai CloudWatch Network/Internet Monitor.',
          p: [
            '<b>Troubleshooting VPC &amp; Hybrid</b>: cek route table (apakah ada rute kembali / asymmetric routing), NACL (apakah ephemeral ports outbound/inbound dibuka), Security Group, status attachment/route table Transit Gateway, dan apakah NAT Gateway benar-benar berada di <b>public subnet</b>. Untuk <b>Site-to-Site VPN</b> dan <b>Client VPN</b>, cek status tunnel, BGP/static route, overlapping CIDR, dan kebijakan otorisasi. Gunakan <b>VPC Reachability Analyzer</b> untuk menganalisis jalur konfigurasi antar dua titik tanpa mengirim paket nyata dan langsung melihat komponen mana yang memblokir.',
            '<b>Log jaringan</b>: <b>VPC Flow Logs</b> (catat metadata IP/port/ACCEPT/REJECT di level VPC/subnet/ENI — <b>tidak mencatat isi paket</b>), <b>ELB Access Logs</b> (detail request HTTP, status code backend vs ELB seperti 502/503/504, latensi), <b>AWS WAF Web ACL Logs</b> (request yang diblokir/diizinkan aturan WAF), <b>CloudFront Standard/Real-Time Logs</b> (Hit/Miss/RefreshHit), dan <b>Container logs</b> (CloudWatch Container Insights / FireLens). Query log di S3 dengan <b>Amazon Athena</b> atau di CloudWatch dengan <b>Logs Insights</b>.',
            '<b>Troubleshooting CloudFront Caching</b>: rasio <i>Cache Hit</i> rendah biasanya disebabkan <b>Cache Key</b> yang meneruskan terlalu banyak header, cookie, atau query string yang tidak perlu — rapikan lewat <b>Cache Policy</b> &amp; <b>Origin Request Policy</b>. Jika user melihat konten lama (stale), sesuaikan <b>TTL</b> / header <code>Cache-Control</code> dari origin, gunakan <b>object versioning</b> (nama file unik), atau jalankan <b>CloudFront Invalidation</b> untuk hapus cache darurat.',
            '<b>CloudWatch Network Monitoring</b>: gunakan <b>CloudWatch Network Monitor</b> untuk memantau kesehatan (packet loss, round-trip time) koneksi hybrid (VPN / Direct Connect) antara on-premises dan VPC; gunakan <b>CloudWatch Internet Monitor</b> untuk memantau ketersediaan dan performa trafik internet publik antara pengguna global dan workload AWS (VPC, CloudFront, WorkSpaces) guna membedakan masalah jaringan internet/ISP vs masalah aplikasi.'
          ],
          k: [
            ['diagnose blocked VPC path without sending traffic', '→ VPC Reachability Analyzer'],
            ['check ACCEPT/REJECT traffic metadata (no payload)', '→ VPC Flow Logs'],
            ['troubleshoot ALB 502/504 & backend latency', '→ ELB Access Logs'],
            ['low CloudFront cache hit ratio', '→ kurangi header/cookie/query di Cache Key (Cache Policy)'],
            ['users see stale content on CloudFront', '→ atur TTL / Cache-Control / Invalidation / versioned filenames'],
            ['monitor VPN/Direct Connect packet loss & RTT', '→ CloudWatch Network Monitor'],
            ['detect ISP / internet latency affecting users', '→ CloudWatch Internet Monitor']
          ],
          s: ['VPC Reachability Analyzer', 'VPC Flow Logs', 'ELB Access Logs', 'AWS WAF', 'CloudFront Logs', 'Container Logs', 'AWS Site-to-Site VPN', 'AWS Client VPN', 'Amazon Athena', 'Amazon CloudWatch']
        }
      ]
    }
  ],
  services: [
    ['Monitoring & logging'],
    ['Amazon CloudWatch', 'Pusat metrik, log, alarm, anomaly detection, Logs Insights, Network Monitor & Internet Monitor', 'metrics, logs, alarms, Logs Insights, Network/Internet Monitor', '1, 5'],
    ['CloudWatch Agent', 'Agen di EC2/ECS/EKS untuk mengumpulkan metrik OS (memori, disk) dan file log; config di SSM Parameter Store', 'memory utilization, disk space, OS logs, EC2/ECS/EKS agent', '1'],
    ['CloudWatch Alarms', 'Pemicu otomatis saat metrik melewati ambang; Composite Alarm menggabung alarm (aksi hanya SNS & OpsItem)', 'threshold alerts, composite alarm, SNS, OpsItem, anomaly detection', '1, 2'],
    ['CloudWatch Dashboards', 'Dasbor metrik & alarm yang bisa dibagikan serta lintas akun dan lintas Region (bersama CloudWatch OAM)', 'cross-account dashboards, cross-Region observability, shareable', '1'],
    ['AWS CloudTrail', 'Log audit semua panggilan API & aktivitas manajemen di akun AWS untuk investigasi keamanan dan perubahan', 'who did what, API audit log, AccessDenied investigation', '1, 4'],
    ['Amazon Managed Service for Prometheus (AMP)', 'Layanan monitoring metrik kompatibel Prometheus yang terkelola penuh untuk container (ECS/EKS)', 'Prometheus metrics, PromQL, EKS/ECS container monitoring', '1'],
    ['Amazon Managed Grafana', 'Visualisasi & dasbor interaktif terkelola untuk data dari CloudWatch, AMP, X-Ray, dan sumber lain', 'Grafana dashboards, visualize Prometheus & CloudWatch', '1'],
    ['AWS X-Ray', 'Distributed tracing untuk melacak permintaan lintas microservices dan menemukan sumber latensi', 'distributed tracing, service map, microservice latency', '1'],
    ['VPC Flow Logs', 'Catat metadata traffic IP (ACCEPT/REJECT, IP, port) di VPC/subnet/ENI — tidak merekam isi paket', 'traffic metadata, ACCEPT/REJECT, troubleshoot SG/NACL, no packet payload', '5'],
    ['ELB Access Logs', 'Catat detail request yang masuk ke load balancer (IP klien, latensi, kode status 5xx, target)', 'load balancer logs, 502/503/504 errors, backend latency', '5'],
    ['CloudFront Logs', 'Standard logs (S3) dan Real-Time logs untuk menganalisis cache hit/miss, status, dan latensi edge', 'CDN access logs, Cache Hit/Miss, edge troubleshooting', '5'],
    ['Container Logs', 'Pengumpulan log container ECS/EKS lewat driver awslogs, FireLens, atau CloudWatch Container Insights', 'ECS/EKS logs, FireLens, Container Insights', '1, 5'],
    ['CloudWatch Network Monitor', 'Pantau kesehatan koneksi hybrid (packet loss & round-trip time) antara jaringan on-premises (VPN/DX) dan VPC', 'hybrid network monitoring, packet loss, RTT, VPN/Direct Connect health', '5'],
    ['CloudWatch Internet Monitor', 'Pantau ketersediaan & latensi internet publik antara pengguna global dan workload AWS (VPC, CloudFront)', 'internet availability, ISP latency, edge-to-user monitoring', '5'],

    ['Notifications & events'],
    ['Amazon SNS', 'Pub/sub messaging untuk mengirim notifikasi alert alarm & fan-out event ke email, SMS, SQS, Lambda, HTTPS', 'alarm notifications, pub/sub, fan-out alerts', '1, 3'],
    ['AWS User Notifications', 'Layanan terpusat tingkat tinggi untuk mengatur dan menerima notifikasi event AWS di berbagai saluran', 'centralized AWS notifications, notification hub', '1'],
    ['Amazon EventBridge', 'Event bus serverless untuk merutekan event dengan rules, Input Transformer, retry policy, dan DLQ', 'event-driven rules, Input Transformer, schedule, DLQ, remediation', '1, 3, 4'],
    ['Amazon S3 Event Notifications', 'Memicu Lambda, SQS, SNS, atau EventBridge otomatis saat objek dibuat, dihapus, atau direstorasi di S3', 'trigger on S3 upload/delete, object event automation', '3'],
    ['Amazon SQS', 'Message queue terkelola untuk decoupling workload asinkron dan berfungsi sebagai Dead-Letter Queue (DLQ)', 'message queue, decouple, Dead-Letter Queue, buffer spikes', '1, 3'],
    ['Amazon SES', 'Layanan pengiriman & penerimaan email transaksional/notifikasi berskala besar secara terkelola', 'transactional email, bulk email notifications', '3'],
    ['AWS Step Functions', 'Orkestrasi workflow serverless multi-langkah berbasis state machine dengan retry dan error handling', 'workflow orchestration, state machine, multi-step automation', '3'],
    ['Amazon Data Firehose', 'Streaming ETL terkelola untuk mengirim data/log real-time langsung ke S3, Redshift, atau OpenSearch', 'stream logs to S3, near real-time delivery, Firehose', '1, 3, 5'],
    ['Amazon Athena', 'Query SQL serverless langsung di atas file log (CloudTrail, VPC Flow, ELB, CUR) yang tersimpan di S3', 'SQL query logs in S3, serverless analytics, ad-hoc log search', '1, 3, 4, 5'],

    ['Automation & deployment'],
    ['AWS Lambda', 'Fungsi serverless event-driven untuk remediasi otomatis, pemrosesan event, dan otomasi operasional', 'serverless automation, auto-remediation, event handler', '1, 3, 4'],
    ['AWS Systems Manager', 'Pusat operasi armada: Run Command, Patch Manager, State Manager, Session Manager, Parameter Store, Fleet Manager', 'Session Manager, Patch Manager, Run Command, State Manager, Parameter Store', '1, 3, 4'],
    ['Systems Manager Automation Runbooks', 'Workflow operasional otomatis (AWS-owned vs custom) untuk perbaikan insiden, AMI, dan tugas berulang', 'AWS-owned runbooks, custom runbooks, automated remediation', '1, 3'],
    ['SSM Parameter Store', 'Penyimpanan terhierarki untuk konfigurasi & secret SecureString (tanpa rotasi otomatis bawaan; standar gratis)', 'config hierarchy, SecureString, CloudWatch agent config', '1, 3, 4'],
    ['AWS CodeDeploy', 'Otomatisasi deployment aplikasi (in-place rolling, blue/green, canary) ke EC2, ECS, Lambda, dan on-premises', 'rolling, blue/green, canary deployment, AppSpec, auto-rollback', '3'],
    ['Amazon EC2 Image Builder', 'Pipeline otomatis untuk membangun, menguji, hardening, dan mendistribusikan Golden AMI & container image', 'golden AMI pipeline, hardened images, automated image build', '3'],
    ['AWS CloudFormation', 'IaC native AWS: Change Sets, Drift Detection, DeletionPolicy, Stack Policies, dan helper scripts (cfn-init/signal)', 'IaC templates, Change Sets, Drift Detection, DeletionPolicy, Stack Policy', '3'],
    ['CloudFormation StackSets', 'Deploy, update, dan kelola template CloudFormation ke banyak akun dan Region sekaligus dari satu pusat', 'multi-account multi-Region CloudFormation deployment', '3'],
    ['AWS Cloud Development Kit (AWS CDK)', 'Definisikan infrastruktur AWS memakai bahasa pemrograman (TypeScript, Python, dll.) yang dikompilasi ke CloudFormation', 'IaC in programming language, synthesizes to CloudFormation', '3'],
    ['Terraform', 'Alat IaC open-source pihak ketiga dengan bahasa HCL dan state management untuk provisioning otomatis', 'third-party IaC, HCL, multi-cloud provisioning, state file', '3'],
    ['Git', 'Sistem kontrol versi untuk menyimpan template IaC, skrip otomasi, dan pemicu alur deployment GitOps/CI-CD', 'version control, IaC repository, GitOps', '3'],
    ['AWS Resource Access Manager (AWS RAM)', 'Bagikan resource AWS (subnet VPC, Transit Gateway, Resolver rules) lintas akun secara aman tanpa duplikasi', 'share subnets/TGW across accounts, avoid duplication', '3, 5'],
    ['AWS DevOps Agent', 'Agen operasional berbasis AI (layanan baru) yang membantu investigasi dan otomasi tugas DevOps secara umum', 'AI DevOps operations assistant, automated ops support', '1, 3'],
    ['Kiro', 'IDE berbasis AI (layanan baru) untuk pengembangan terstruktur yang mendukung alur kerja teknis modern', 'AI IDE, spec-driven development', '1'],

    ['Compute & containers'],
    ['Amazon EC2', 'Server virtual elastis dengan berbagai famili instance, enhanced networking (ENA), dan EBS optimization', 'virtual servers, instance sizing, ENA, compute troubleshooting', '1, 2, 3'],
    ['EC2 Placement Groups', 'Atur penempatan fisik EC2: Cluster (low latency), Spread (maks 7 per AZ), Partition (rack besar Hadoop/Kafka)', 'Cluster, Spread max 7 per AZ, Partition placement group', '1'],
    ['Elastic IP Addresses', 'Alamat IPv4 publik statis yang dapat dipindahkan antar instance atau dipasang pada NAT Gateway', 'static public IPv4, NAT Gateway IP, remap IP', '5'],
    ['Auto Scaling (EC2 Auto Scaling)', 'Skala kapasitas EC2 otomatis (Target Tracking, Step, Scheduled, Predictive), Warm Pools, dan ELB health check', 'Target Tracking, Warm Pools, ELB health check, scale in/out', '2'],
    ['AWS Auto Scaling', 'Pengaturan rencana scaling terpusat lintas layanan (EC2, ECS, DynamoDB, Aurora) untuk performa & biaya', 'unified scaling plans across services', '2'],
    ['AWS Compute Optimizer', 'Rekomendasi rightsizing berbasis ML untuk EC2, Auto Scaling, EBS, ECS, dan Lambda dari metrik CloudWatch', 'ML rightsizing, over-provisioned/under-provisioned compute & EBS', '1'],
    ['Amazon ECR', 'Container image registry terkelola penuh yang terintegrasi dengan ECS, EKS, Image Builder, dan Inspector', 'container registry, Docker images, image scanning', '3, 4'],
    ['Amazon ECS', 'Orkestrasi container terkelola AWS (EC2 atau Fargate) dengan integrasi ALB, Auto Scaling, dan CloudWatch', 'managed containers, task definitions, Fargate, blue/green', '1, 2, 3'],
    ['Amazon EKS', 'Kubernetes terkelola penuh di AWS; terintegrasi dengan CloudWatch Agent, AMP, dan IAM Roles for Service Accounts', 'managed Kubernetes, pods, IRSA, Prometheus monitoring', '1, 2, 3'],

    ['Storage'],
    ['Amazon EBS', 'Block storage EC2: gp3 (3.000 IOPS/125 MiB/s baseline independen), gp2 (burst), io2 Block Express, st1/sc1 (non-boot)', 'gp3 vs gp2 BurstBalance, io2 Block Express, st1/sc1 non-boot, snapshots', '1, 2'],
    ['Amazon S3', 'Object storage (~3.500 PUT & 5.500 GET/dtk per prefix), Versioning, Object Lock, Event Notifications, dan Lifecycle', 'object storage, prefix throughput, versioning, OAC, lifecycle', '1, 2, 3, 4'],
    ['AWS DataSync', 'Transfer data online cepat & terotomatisasi antara storage on-premises dan S3, EFS, atau FSx', 'automated online data migration, sync on-prem to S3/EFS/FSx', '1'],
    ['S3 Transfer Acceleration', 'Percepat upload/download jarak jauh ke S3 memakai jaringan CloudFront Edge Locations', 'fast long-distance S3 upload via edge locations', '1'],
    ['Multipart Uploads', 'Pecah file besar (disarankan > 100 MB) untuk upload paralel ke S3 agar lebih cepat dan tahan putus koneksi', 'upload > 100 MB, parallel parts, resume failed upload', '1'],
    ['S3 Lifecycle Policies', 'Aturan otomatis memindahkan objek S3 ke kelas lebih murah (IA/Glacier) atau menghapus objek & multipart tak selesai', 'auto-tier storage class, expire old objects, abort incomplete multipart', '1'],
    ['Amazon EFS', 'File storage NFS multi-AZ elastis untuk Linux; mendukung lifecycle ke IA/Archive dan mode Elastic/Provisioned throughput', 'shared Linux NFS, multi-AZ, EFS lifecycle, Elastic throughput', '1, 2'],
    ['Amazon FSx', 'File system terkelola: Windows File Server (SMB), Lustre (HPC), NetApp ONTAP, dan OpenZFS', 'Windows SMB, Lustre HPC, NetApp ONTAP, OpenZFS', '1, 2'],
    ['Amazon S3 Files', 'Kemampuan akses bergaya file di atas Amazon S3 (layanan baru, pahami secara tingkat tinggi)', 'file interface over S3, shared file access', '1'],
    ['AWS Storage Gateway', 'Jembatan storage hybrid (S3 File, FSx File, Volume, Tape Gateway) menghubungkan on-premises ke AWS dengan cache lokal', 'hybrid storage cache, on-prem to S3/FSx, Tape/Volume Gateway', '1, 2'],
    ['AWS Backup', 'Manajemen backup terpusat berbasis tag: Backup Plans, Vaults, Vault Lock (WORM), serta copy lintas Region/akun', 'centralized backup, Vault Lock WORM, cross-Region/cross-account copy', '2'],

    ['Database'],
    ['Amazon RDS', 'Database relasional terkelola (Multi-AZ untuk HA, Read Replicas untuk beban baca, automated backups & PITR)', 'managed SQL, Multi-AZ vs Read Replica, PITR, Storage Auto Scaling', '1, 2'],
    ['Amazon RDS Performance Insights', 'Dashboard analisis beban DB (DB Load), wait events, top SQL, dan proactive recommendations untuk tuning performa', 'DB wait events, slow SQL analysis, proactive recommendations', '1'],
    ['RDS Proxy', 'Connection pool terkelola untuk RDS/Aurora; cegah koneksi membludak dari Lambda dan percepat failover', 'connection pooling, serverless Lambda DB connections, faster failover', '1, 2'],
    ['Amazon Aurora', 'Database relasional cloud-native kompatibel MySQL/PostgreSQL (6 salinan di 3 AZ, Aurora Auto Scaling, Global DB)', 'high-throughput SQL, 6 copies 3 AZs, Aurora Replicas, Global Database', '2'],
    ['Amazon Aurora Serverless v2', 'Kapasitas Aurora yang naik-turun halus secara otomatis dalam hitungan detik untuk beban tak terduga/fluktuatif', 'instant granular DB scaling, variable/intermittent SQL workload', '2'],
    ['Amazon DynamoDB', 'NoSQL serverless: mode On-Demand (lonjakan tak terduga) vs Provisioned + Auto Scaling, serta PITR & Global Tables', 'On-Demand vs Provisioned, Auto Scaling, PITR, NoSQL throttling', '2'],
    ['Amazon DynamoDB Accelerator (DAX)', 'Cache in-memory terkelola khusus DynamoDB untuk menurunkan latensi baca ke tingkat mikrodetik', 'DynamoDB read cache, microsecond latency, API-compatible', '2'],
    ['Amazon ElastiCache', 'Cache in-memory terkelola (Valkey, Redis, Memcached) untuk offload database & simpan sesi aplikasi', 'in-memory cache, Valkey/Redis/Memcached, offload DB reads', '2'],
    ['Point-in-Time Restore (PITR)', 'Pemulihan database RDS, Aurora, atau DynamoDB ke titik detik tertentu dalam masa retensi backup', 'restore to exact second, recover accidental table drop, RPO', '2'],
    ['Multi-AZ Deployments', 'Replikasi sinkron ke standby di Availability Zone berbeda untuk High Availability dan failover otomatis', 'synchronous replication, automatic failover, High Availability', '2'],

    ['Reliability'],
    ['Elastic Load Balancing (ELB)', 'ALB (L7 HTTP/S), NLB (L4 TCP/UDP), GWLB; mendistribusikan traffic Multi-AZ dengan health check otomatis', 'ALB/NLB/GWLB, target group health checks, deregistration delay', '2, 5'],
    ['Amazon Route 53', 'DNS terkelola, health checks (endpoint/calculated/CloudWatch), 8 kebijakan routing, Resolver & Query Logging', 'DNS routing policies, health checks, Resolver inbound/outbound, Alias', '2, 5'],
    ['Amazon Application Recovery Controller (ARC)', 'Readiness checks, routing control, dan zonal shift/autoshift untuk pengalihan cepat saat gangguan AZ/Region', 'readiness checks, routing control, zonal shift, rapid failover', '2'],

    ['Security & governance'],
    ['AWS IAM', 'Users, Groups, Roles (sementara), password policies, resource policies, dan policy conditions (least privilege)', 'least privilege, IAM Roles, policy conditions, Explicit Deny', '4'],
    ['Multi-Factor Authentication (MFA)', 'Lapisan verifikasi kedua untuk akun root, user IAM, dan perlindungan seperti S3 MFA Delete', 'MFA enforcement, root protection, MFA Delete', '4'],
    ['Federated Identity', 'Login ke AWS memakai identitas korporat (SAML 2.0 / OIDC) tanpa membuat IAM user permanen', 'SAML 2.0, OIDC, temporary federated credentials', '4'],
    ['IAM Access Analyzer', 'Deteksi resource yang dibagikan ke eksternal/publik, identifikasi izin tak terpakai, dan validasi policy', 'external access findings, unused permissions, policy generation', '4'],
    ['IAM Policy Simulator', 'Uji dan debug apakah kombinasi IAM/resource policy mengizinkan atau menolak aksi tanpa menyentuh produksi', 'test IAM permissions safely, troubleshoot AccessDenied', '4'],
    ['AWS IAM Identity Center', 'Single Sign-On (SSO) terpusat untuk mengelola akses tim ke banyak akun AWS Organizations dan aplikasi bisnis', 'centralized SSO, multi-account permission sets', '4'],
    ['AWS Organizations', 'Kelola banyak akun AWS secara terpusat: OU, Consolidated Billing, integrasi StackSets, dan SCP', 'multi-account governance, OUs, centralized management', '3, 4'],
    ['Service Control Policies (SCPs)', 'Guardrail batas maksimum izin di Organizations; tidak pernah memberi izin dan tidak memengaruhi management account', 'permission guardrails, never grants permissions, skips management account', '4'],
    ['AWS Control Tower', 'Menyiapkan dan mengelola multi-account landing zone dengan guardrails preventif/detektif otomatis', 'landing zone, Account Factory, preventative & detective guardrails', '4'],
    ['AWS Trusted Advisor', 'Pemeriksaan otomatis best practice (keamanan, biaya, performa, fault tolerance, kuota, operational excellence)', 'security checks, open ports, idle resources, service quotas', '1, 4'],
    ['AWS Config', 'Catat riwayat konfigurasi resource, evaluasi aturan kepatuhan, jalankan Conformance Packs & auto-remediation', 'configuration compliance, conformance packs, drift, auto-remediation', '4'],
    ['Data Classification Scheme', 'Kerangka pelabelan dan perlindungan tingkat sensitivitas data (tagging, enkripsi, akses, penemuan PII)', 'classify sensitive data, tagging policy, data protection tiers', '4'],
    ['AWS KMS', 'Kelola kunci enkripsi at rest; rotasi otomatis CMK bersifat opsional dan periodenya dapat dikonfigurasi', 'encryption at rest, Key Policy, configurable CMK rotation', '4'],
    ['AWS Certificate Manager (ACM)', 'Sertifikat SSL/TLS terkelola untuk enkripsi in transit; sertifikat untuk CloudFront wajib di Region us-east-1', 'TLS/HTTPS certificates, auto-renewal, us-east-1 for CloudFront', '4, 5'],
    ['AWS Secrets Manager', 'Simpan, ambil, dan rotasi otomatis password database, token, serta kredensial aplikasi', 'auto-rotate DB secrets, encrypted credentials, cross-Region replication', '3, 4'],
    ['AWS Security Hub', 'Agregasi terpusat temuan dari GuardDuty, Inspector, Macie, dan Config serta standar kepatuhan otomatis', 'centralized security findings, ASFF, automated remediation', '4'],
    ['Amazon GuardDuty', 'Deteksi ancaman cerdas berbasis ML dari CloudTrail, VPC Flow Logs, DNS logs, S3, dan EKS', 'threat detection, crypto mining, compromised credentials/EC2', '4'],
    ['Amazon Inspector', 'Pemindaian kerentanan software (CVE) dan paparan jaringan otomatis berkelanjutan di EC2, ECR, dan Lambda', 'CVE vulnerability scan, network reachability, ECR/Lambda scan', '4'],
    ['Amazon Macie', 'Temukan dan klasifikasikan data sensitif/PII di Amazon S3 secara otomatis menggunakan ML', 'discover PII in S3, sensitive data classification', '4'],
    ['AWS Security Agent', 'Agen berbasis AI (layanan baru) yang mendukung aktivitas keamanan secara tingkat tinggi', 'AI security operations support', '4'],

    ['Networking'],
    ['Amazon VPC', 'Jaringan virtual terisolasi milikmu di AWS dengan CIDR, subnet, route table, dan gateway', 'isolated virtual network, CIDR planning, VPC architecture', '5'],
    ['Subnets', 'Segmen IP di dalam satu AZ (public subnet punya rute IGW; private subnet tanpa akses masuk langsung internet)', 'public vs private subnet, IP exhaustion, AZ placement', '3, 5'],
    ['Route Tables', 'Aturan arah paket jaringan dari subnet menuju IGW, NAT Gateway, VPC Peering, Transit Gateway, atau Endpoint', 'routing rules, asymmetric routing, missing route troubleshooting', '5'],
    ['Network ACLs (NACLs)', 'Firewall level subnet yang stateless (butuh rule inbound & outbound + ephemeral ports 1024–65535), dukung Allow & Deny', 'stateless subnet firewall, explicit Deny IP, ephemeral ports', '5'],
    ['Security Groups', 'Firewall level ENI/instance yang stateful (return traffic otomatis lolos) dan hanya mendukung aturan Allow', 'stateful instance firewall, allow-only, SG referencing SG', '5'],
    ['NAT Gateways', 'Memungkinkan instance di private subnet mengakses internet IPv4 keluar; pasang per AZ untuk HA & hemat cross-AZ', 'outbound IPv4 from private subnet, NAT per AZ, cross-AZ cost', '5'],
    ['Internet Gateway (IGW)', 'Gerbang horizontal terkelola yang menghubungkan public subnet VPC ke internet publik (IPv4 & IPv6)', 'public internet connectivity, 0.0.0.0/0 route for public subnet', '5'],
    ['Egress-Only Internet Gateway', 'Gerbang khusus IPv6 agar instance di private subnet bisa keluar ke internet tanpa bisa dihubungi dari luar', 'IPv6 outbound-only, IPv6 only, private subnet IPv6 egress', '5'],
    ['Amazon VPC IP Address Manager (IPAM)', 'Merencanakan, melacak, dan memantau alokasi alamat IP/CIDR di seluruh VPC, akun, dan Region', 'IP address planning, prevent overlapping CIDRs, IPAM pools', '5'],
    ['VPC Endpoints', 'Koneksi privat ke layanan AWS tanpa internet: Gateway (S3/DynamoDB, gratis) & Interface (PrivateLink)', 'Gateway Endpoint S3/DynamoDB, Interface Endpoint, avoid NAT cost', '5'],
    ['AWS PrivateLink', 'Akses layanan AWS, SaaS, atau layanan internal di VPC lain secara privat lewat Interface Endpoint tanpa ekspos internet', 'private service exposure, no overlapping CIDR issue, Interface Endpoint', '5'],
    ['VPC Peering', 'Koneksi jaringan privat langsung 1-ke-1 antar dua VPC (non-transitif, CIDR tidak boleh bertabrakan)', '1-to-1 VPC connection, non-transitive, no overlapping CIDR', '5'],
    ['AWS Transit Gateway', 'Hub jaringan regional terpusat untuk menghubungkan banyak VPC, VPN, dan Direct Connect dengan rute transitif', 'central hub-and-spoke, connect many VPCs & on-prem', '5'],
    ['AWS Site-to-Site VPN', 'Terowongan IPsec terenkripsi antara jaringan on-premises dan VPC/Transit Gateway lewat internet publik', 'IPsec hybrid tunnel, BGP/static routing, quick hybrid link', '5'],
    ['AWS Client VPN', 'Layanan VPN berbasis OpenVPN terkelola agar pengguna remote dapat mengakses resource AWS dan on-premises', 'remote workforce VPN, OpenVPN, mutual/AD auth', '5'],
    ['AWS Direct Connect', 'Koneksi fiber optik privat khusus dari on-premises ke AWS dengan bandwidth konsisten dan latensi rendah', 'dedicated private link, BGP, consistent bandwidth, hybrid', '5'],
    ['Hybrid & Private Connectivity', 'Integrasi jaringan on-premises dengan AWS (Direct Connect, Site-to-Site VPN, Transit Gateway, PrivateLink)', 'Direct Connect, VPN failover, private hybrid architecture', '5'],
    ['VPC Reachability Analyzer', 'Alat diagnostik statis untuk melacak apakah jalur antar dua endpoint VPC tersambung dan menemukan komponen pemblokir', 'path analysis without packets, find blocking SG/NACL/route', '5'],
    ['Route 53 Resolver DNS Firewall', 'Memfilter dan memblokir query DNS keluar dari VPC ke domain berbahaya atau tidak diizinkan', 'block malicious outbound DNS, DNS exfiltration protection', '5'],
    ['AWS WAF', 'Web Application Firewall Layer 7 (CloudFront, ALB, API Gateway) untuk blokir SQLi, XSS, bot, dan rate limiting', 'Layer 7 HTTP firewall, SQLi/XSS, rate-based rules, WAF logs', '4, 5'],
    ['AWS Shield', 'Proteksi DDoS terkelola: Standard (gratis otomatis) dan Advanced (proteksi lanjutan, 24/7 SRT, cost protection)', 'DDoS mitigation, Shield Standard vs Advanced', '4, 5'],
    ['AWS Network Firewall', 'Firewall jaringan stateful & IDS/IPS terkelola di tingkat VPC untuk inspeksi trafik mendalam', 'VPC-level stateful firewall, Suricata rules, deep packet inspection', '5'],
    ['Amazon CloudFront', 'CDN global dengan caching di Edge, Cache Keys/Policies, TTL, Invalidation, OAC ke S3, dan sertifikat ACM us-east-1', 'CDN, cache key, TTL, invalidation, OAC, edge caching', '2, 4, 5'],
    ['AWS Global Accelerator', 'IP anycast statis global lewat backbone AWS untuk trafik TCP/UDP & failover cepat tanpa ketergantungan TTL DNS', 'static anycast IPs, TCP/UDP performance, instant regional failover', '5'],

    ['Cost'],
    ['AWS Cost and Usage Reports (CUR)', 'Laporan tagihan dan pemakaian paling rinci yang dikirim ke S3 untuk dianalisis mendalam dengan Athena/QuickSight', 'most granular billing data, S3 export, Athena cost analysis', '1, 5'],
    ['AWS Cost Explorer', 'Visualisasi tren biaya & pemakaian, analisis biaya transfer/NAT/storage, serta rekomendasi Savings Plans/RI', 'cost trends, filter by tag/service, identify data transfer spikes', '1, 5'],
    ['Savings Plans', 'Komitmen pemakaian fleksibel ($/jam 1 atau 3 tahun) untuk diskon besar pada EC2, Fargate, dan Lambda', 'flexible compute discount, Compute vs EC2 Instance Savings Plans', '1']
  ],
  questions: []
};
