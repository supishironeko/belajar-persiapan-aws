/* Data materi AWS Certified CloudOps Engineer - Associate (SOA-C03)
   Selaras dengan exam-topics-soa-c03.md (5 domain, task 1.1–5.3, dan kamus layanan). */
window.TRACK_SOA = {
  code: 'SOA-C03',
  name: 'AWS Certified CloudOps Engineer - Associate',
  audience: 'Untuk kamu yang sudah familiar dengan operasi harian AWS sekitar satu tahun dan ingin menguasai monitoring, remediasi otomatis, ketahanan sistem, deployment IaC, keamanan, dan troubleshooting jaringan.',
  examFacts: [
    '{total} soal ({scored} dinilai + {unscored} tidak dinilai)',
    '{minutes} menit',
    'Skor lulus {pass} (skala 100–1000)',
    'USD 150'
  ],
  story: 'Bayangkan sebuah aplikasi e-commerce yang harus tetap cepat saat flash sale, aman dari salah konfigurasi, dan pulih cepat saat gangguan. Bagaimana melihat memori OS dan log ribuan server? Bagaimana sistem pulih otomatis saat satu AZ bermasalah? Bagaimana patching 250 instance tanpa SSH? Lima bab di bawah menjawab alur kerja CloudOps tersebut.',
  note: 'Peta 5 domain operasional AWS tingkat Associate: monitoring & optimasi, reliabilitas, otomasi deployment, keamanan, dan jaringan.',
  hero: {
    title: 'Lima domain, satu siklus CloudOps',
    lead: 'Mulai dari memantau metrik dan mengoptimalkan performa, pastikan sistem elastis dan tahan bencana, otomatisasi deployment dan operasional, kunci keamanan serta kepatuhan, lalu rapikan dan troubleshoot jaringan hingga ke edge. Klik domain mana saja untuk lompat ke materinya.',
    loop: '<b>↺ Alurnya berputar:</b> log jaringan, CloudFront, Reachability Analyzer, dan CloudWatch Network/Flow/Internet Monitor di Domain 5 memberi sinyal balik ke <b>CloudWatch, EventBridge, dan remediasi otomatis</b> di Domain 1 agar operasional makin cepat pulih dan efisien.'
  },
  domains: [
    {
      id: 'soa-d1',
      n: 1,
      name: 'Monitoring, Logging, Analysis, Remediation, and Performance Optimization',
      idn: 'Monitoring, Remediasi & Optimasi',
      weight: '22%',
      one: 'Kumpulkan metrik & log (CloudWatch agent, Bedrock, AMP), picu alarm & remediasi otomatis, lalu tuning performa compute, storage, dan DB.',
      to: 'Setelah sistem terpantau dan cepat, bangun skala elastis & ketahanan bencana di Domain 2.',
      intro: 'Pondasi kerja harian CloudOps Engineer. Kamu tidak cuma melihat grafik: kamu memasang agen untuk metrik OS, memantau workload AI, merangkai alarm dan AWS Health ke remediasi otomatis via EventBridge & Systems Manager, lalu menyetel bottleneck di EC2, EBS, S3, EFS/FSx/S3 Files, dan RDS.',
      from: 'Titik awal siklus CloudOps. Metrik dan log dari sini menjadi dasar semua keputusan operasional.',
      next: '<b>Domain 2:</b> metrik performa & alarm yang kamu bangun di sini langsung memicu Auto Scaling, health check, dan failover.',
      flows: [
        {
          t: 'Alur observability -> deteksi -> remediasi otomatis',
          s: [
            ['Kumpulkan', 'CloudWatch Agent (memori/disk/log), CloudTrail, AMP, Bedrock'],
            ['Analisis', 'Metric Filters, Logs Insights, Anomaly Detection, OAM'],
            ['Peringatan', 'CloudWatch Alarms / Composite Alarms -> SNS / Lambda / OpsItem'],
            ['Rutekan', 'EventBridge Rules (Input Transformer, retry & SQS DLQ) + AWS Health'],
            ['Pulihkan', 'SSM Automation Runbooks / Lambda / AWS DevOps Agent']
          ],
          lp: '<b>Catatan ujian:</b> Composite alarm mendukung aksi <b>SNS, AWS Lambda, dan Systems Manager OpsItems</b>, tetapi tidak mendukung aksi EC2 atau Auto Scaling secara langsung.'
        },
        {
          t: 'Peta cepat optimasi bottleneck (Compute · Storage · DB)',
          s: [
            ['Compute', 'Compute Optimizer, Placement Groups (Spread maks 7/AZ), ENA'],
            ['Block (EBS)', 'gp3 (baseline 3.000 IOPS; maks 80.000 IOPS / 2.000 MiB/s), io2 BE'],
            ['Object & File', 'S3 multipart (>100 MB), Transfer Accel, EFS, FSx, S3 Files'],
            ['Database', 'RDS Performance Insights (kini CloudWatch Database Insights), RDS Proxy']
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
            '<b>Amazon CloudWatch</b> mengumpulkan metrik & log bawaan (CPU, network, EBS), <b>AWS CloudTrail</b> mencatat audit panggilan API lintas Region, dan <b>Amazon Managed Service for Prometheus (AMP)</b> + <b>Amazon Managed Grafana</b> memantau metrik container/Kubernetes (ECS/EKS) tanpa perlu merawat server Prometheus atau Grafana sendiri.',
            '<b>CloudWatch Agent</b> wajib dipasang di EC2 (atau dengan <b>Container Insights</b> di ECS/EKS) untuk mengumpulkan metrik level OS yang tidak terlihat hypervisor seperti <b>memory utilization</b>, <b>disk space</b>, dan file log aplikasi. Simpan konfigurasi agen secara terpusat di <b>SSM Parameter Store</b> dan tempelkan IAM role dengan <code>CloudWatchAgentServerPolicy</code> agar seragam di Auto Scaling.',
            '<b>Monitoring workload AI (Amazon Bedrock)</b>: pantau metrik runtime bawaan di CloudWatch seperti <code>InvocationLatency</code>, <code>InvocationThrottles</code>, <code>InputTokenCount</code>, dan <code>OutputTokenCount</code> untuk alarm performa, serta aktifkan <b>Bedrock Model Invocation Logging</b> ke Amazon S3 atau CloudWatch Logs bila perlu arsip prompt dan respons untuk audit.',
            '<b>Metric Filters</b> mengubah pola teks di CloudWatch Logs (mis. status <code>500</code>) menjadi metrik angka yang bisa dipasangi alarm. <b>CloudWatch Logs Insights</b> dipakai untuk kueri ad-hoc cepat pada log. <b>Anomaly Detection</b> memakai ML untuk mendeteksi anomali pada trafik musiman tanpa menyetel ambang statis berulang.',
            '<b>CloudWatch Alarms</b> standar mendukung aksi SNS, Auto Scaling, EC2 (reboot/stop/terminate/recover), atau SSM OpsItem. <b>Composite Alarms</b> menggabungkan alarm anak dengan logika AND/OR untuk menekan <i>alarm noise</i>, dengan aksi bawaan <b>SNS, AWS Lambda, dan SSM OpsItems</b> (bukan aksi EC2 atau Auto Scaling langsung).',
            '<b>Cross-account, cross-Region observability</b>: pakai <b>CloudWatch Observability Access Manager (OAM)</b> dan dasbor lintas akun/Region agar tim ops melihat metrik, log, trace, dan status alarm secara live di satu akun monitoring tanpa mengekspor log ke S3. Gunakan <b>Amazon SNS</b> dan <b>AWS User Notifications</b> untuk mengirim alert ke email, chat, dan mobile push.'
          ],
          k: [
            ['memory / disk utilization on EC2', '-> CloudWatch Agent (config di SSM Parameter Store)'],
            ['monitor Amazon Bedrock latency & prompts', '-> CloudWatch Bedrock runtime metrics + Model Invocation Logging'],
            ['alert on log text pattern', '-> CloudWatch Logs Metric Filter'],
            ['ad-hoc query over logs', '-> CloudWatch Logs Insights'],
            ['reduce alarm noise (AND/OR)', '-> Composite Alarm (SNS, Lambda, OpsItems; bukan aksi EC2 langsung)'],
            ['central monitoring across accounts/Regions', '-> CloudWatch cross-account observability (OAM) + dashboards'],
            ['managed PromQL & Grafana on EKS/ECS', '-> AMP + Amazon Managed Grafana']
          ],
          s: ['Amazon CloudWatch', 'CloudWatch Agent', 'CloudWatch Alarms', 'CloudWatch Dashboards', 'Amazon Bedrock', 'AWS CloudTrail', 'Amazon Managed Service for Prometheus', 'Amazon Managed Grafana', 'Amazon SNS', 'AWS User Notifications'],
          traps: [
            { id: 'O111', en: 'EC2 detailed monitoring only shortens hypervisor intervals to 1 minute; it never reports OS memory or disk space.', id_text: 'Detailed monitoring hanya mempercepat interval metrik hypervisor ke 1 menit, tetap butuh CloudWatch Agent untuk memori dan disk OS.', url: 'https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/Install-CloudWatch-Agent.html' },
            { id: 'O112', en: 'Composite alarms support SNS, Lambda, and SSM OpsItem actions, not direct EC2 reboot/stop actions.', id_text: 'Composite alarm mendukung SNS, Lambda, dan SSM OpsItem, tetapi tidak punya aksi reboot/stop EC2 langsung.', url: 'https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/Create_Composite_Alarm.html' },
            { id: 'O113', en: 'CloudWatch agent in an isolated private subnet needs interface VPC endpoints for monitoring and logs.', id_text: 'CloudWatch agent di private subnet tanpa internet butuh interface VPC endpoint untuk monitoring dan logs.', url: 'https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/cloudwatch-and-interface-VPC.html' }
          ]
        },
        {
          c: '1.2',
          t: 'Analisis masalah & remediasi otomatis',
          d: 'Menemukan akar masalah dari metrik/event lalu memperbaikinya otomatis lewat EventBridge, AWS Health, Lambda, dan Systems Manager.',
          p: [
            '<b>Remediasi otomatis</b> memangkas MTTR tanpa intervensi manual: metrik CloudWatch atau management event CloudTrail (mis. <code>AuthorizeSecurityGroupIngress</code>) memicu <b>EventBridge</b> -> menjalankan <b>AWS Lambda</b> atau <b>Systems Manager Automation runbook</b>.',
            '<b>AWS Health Dashboard</b> menampilkan status layanan dan jadwal pemeliharaan spesifik akun (seperti EC2 scheduled hardware retirement). Aktifkan <b>organizational view</b> di AWS Organizations dan rutekan event AWS Health lewat <b>EventBridge</b> ke SNS atau SSM Automation agar tidak ada jadwal retirement yang terlewat.',
            '<b>Amazon EventBridge</b> merutekan event memakai <b>event patterns</b> atau jadwal. Gunakan <b>Input Transformer</b> untuk merapikan isi JSON menjadi teks ringkas tanpa kode Lambda kustom. Atur <b>retry policy</b> dan <b>Amazon SQS Dead-Letter Queue (DLQ)</b> di target rule agar event gagal saat gangguan downstream tetap tersimpan.',
            '<b>Troubleshooting EventBridge rules</b>: jika <code>MatchedEvents</code> naik tetapi <code>FailedInvocations</code> ikut naik dan Lambda tidak berjalan, pola event sudah cocok; periksa <b>resource-based policy</b> Lambda apakah mengizinkan <code>events.amazonaws.com</code> memanggil <code>lambda:InvokeFunction</code>.',
            '<b>Systems Manager Automation runbooks</b>: pilih <b>AWS-owned (predefined) runbooks</b> seperti <code>AWS-StopEC2Instance</code> dulu bila tidak ingin merawat kode kustom; bangun <b>custom runbooks</b> (menggabungkan <code>aws:runCommand</code> dan <code>aws:executeScript</code>) untuk alur multi-langkah khusus.',
            '<b>Dukungan operasional berbasis AI</b>: <b>AWS DevOps Agent</b> (kini disebut <b>AWS Ops Agent</b> di dokumentasi AWS terbaru) mengorelasikan telemetri observabilitas, perubahan kode, dan deployment untuk investigasi akar masalah serta rencana mitigasi; <b>Kiro</b> adalah IDE AI agentic berbasis spesifikasi dari AWS untuk membantu menyusun skrip remediasi, IaC, tes otomatis, dan review kode.'
          ],
          k: [
            ['EC2 scheduled hardware retirement across accounts', '-> AWS Health Dashboard organizational view + EventBridge'],
            ['remediate automatically without custom code', '-> EventBridge + AWS-owned SSM Automation runbook'],
            ['reformat EventBridge JSON without Lambda', '-> EventBridge Input Transformer'],
            ['MatchedEvents > 0 & FailedInvocations > 0 on Lambda', '-> cek resource-based policy Lambda untuk events.amazonaws.com'],
            ['preserve failed EventBridge API destination deliveries', '-> target retry policy + Amazon SQS DLQ'],
            ['AI incident correlation across telemetry & deploys', '-> AWS DevOps Agent (kini AWS Ops Agent)'],
            ['spec-driven AI IDE for ops scripts & IaC', '-> Kiro']
          ],
          s: ['Amazon CloudWatch', 'AWS Health Dashboard', 'Amazon EventBridge', 'AWS Lambda', 'AWS Systems Manager', 'SSM Automation Runbooks', 'AWS CloudTrail', 'Amazon SQS', 'AWS DevOps Agent', 'Kiro'],
          traps: [
            { id: 'O121', en: 'Rising MatchedEvents with FailedInvocations on Lambda points to missing Lambda resource-based policy, not a broken event pattern.', id_text: 'MatchedEvents naik bersama FailedInvocations pada target Lambda menandakan izin resource-based policy Lambda belum ada, bukan salah event pattern.', url: 'https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-troubleshooting.html' },
            { id: 'O122', en: 'AWS Health events should be routed via EventBridge with organizational view instead of relying on manual console checks.', id_text: 'Pakai organizational view AWS Health Dashboard + EventBridge agar jadwal EC2 retirement lintas akun langsung memicu alert.', url: 'https://docs.aws.amazon.com/health/latest/ug/cloudwatch-events-health.html' }
          ]
        },
        {
          c: '1.3',
          t: 'Optimasi performa compute, storage, dan database',
          d: 'Mendiagnosis bottleneck dan memilih konfigurasi paling pas untuk EC2, EBS, S3, EFS/FSx/S3 Files, dan RDS.',
          p: [
            '<b>Compute &amp; EC2</b>: manfaatkan resource tags + <b>AWS Compute Optimizer</b> (berbasis ML dari metrik CloudWatch termasuk memori dari CloudWatch agent) untuk rightsizing EC2, Auto Scaling, EBS, ECS, dan Lambda. Pilih <b>EC2 Placement Groups</b>: <b>Cluster</b> (latensi super rendah dalam 1 AZ untuk HPC), <b>Spread</b> (tiap instance di rack fisik terpisah, <b>maks 7 instance aktif per AZ per group</b>), dan <b>Partition</b> (grup rack logis untuk Hadoop/Cassandra/Kafka besar).',
            '<b>Amazon EBS</b>: pantau <code>VolumeQueueLength</code> dan <code>BurstBalance</code>. <b>gp3</b> memberi baseline stabil <b>3.000 IOPS dan 125 MiB/s</b> terlepas dari ukuran volume, serta dapat dinaikkan hingga <b>80.000 IOPS dan 2.000 MiB/s</b> secara independen (ubah online dari gp2 lewat Elastic Volumes tanpa downtime). Untuk kebutuhan di atas 80.000 IOPS dengan latensi sub-milidetik, pilih <b>io2 Block Express</b> (hingga 256.000 IOPS). <b>st1</b> dan <b>sc1</b> adalah HDD yang <b>tidak bisa dipakai sebagai boot volume</b>.',
            '<b>Amazon S3 performance</b>: mendukung minimal <b>3.500 PUT/COPY/POST/DELETE</b> dan <b>5.500 GET/HEAD request per detik per prefix</b>; sebar unggahan ke beberapa prefix jika terkena <code>503 Slow Down</code>. Gunakan <b>Multipart Upload</b> (disarankan untuk file <b>&gt; 100 MB</b>), <b>S3 Transfer Acceleration</b> untuk unggahan jarak jauh lewat edge CloudFront, <b>AWS DataSync</b> untuk migrasi file online terjadwal dengan batas bandwidth dan cek integritas, serta <b>S3 Lifecycle policies</b> untuk tiering otomatis.',
            '<b>Shared storage</b>: <b>Amazon EFS</b> untuk Linux POSIX NFS multi-AZ (mode Elastic throughput untuk beban acak + lifecycle policy otomatis ke EFS IA). <b>Amazon FSx</b> mencakup <b>Windows File Server</b> (SMB/AD + Shadow Copies), <b>Lustre</b> (HPC &amp; ML ratusan GB/s terintegrasi dua arah dengan S3), dan <b>NetApp ONTAP</b> (multiprotokol). <b>Amazon S3 Files</b> (dibangun di atas EFS) menyajikan bucket atau prefix S3 langsung sebagai shared POSIX file system berlatensi rendah untuk EC2, ECS, EKS, dan Lambda tanpa menyalin data.',
            '<b>Amazon RDS</b>: di panduan ujian, fitur analisis <i>wait events</i> dan query SQL terberat disebut <b>Amazon RDS Performance Insights</b> (catatan: AWS mengakhiri Performance Insights mandiri pada 31 Juli 2026 dan memigrasikan penggunanya ke <b>Amazon CloudWatch Database Insights</b>). Pasang <b>Amazon RDS Proxy</b> di depan RDS/Aurora untuk pooling koneksi dari lonjakan Lambda sekaligus mempercepat failover Multi-AZ.'
          ],
          k: [
            ['ML rightsizing for EC2, EBS, ECS, Lambda', '-> AWS Compute Optimizer'],
            ['separate physical racks (<=7 instances/AZ)', '-> EC2 Spread placement group'],
            ['gp2 BurstBalance drops to 0%', '-> ubah online ke gp3 (baseline 3.000 IOPS, maks 80.000 IOPS)'],
            ['100,000 IOPS sub-millisecond EBS', '-> io2 Block Express (melebihi batas gp3 80.000 IOPS)'],
            ['st1 / sc1 as EC2 root volume', '-> tidak didukung (HDD tidak bisa jadi boot volume)'],
            ['S3 503 Slow Down on one prefix', '-> sebar ke banyak prefix (~3.500 PUT / 5.500 GET/dtk/prefix)'],
            ['direct POSIX file access over S3 without copying', '-> Amazon S3 Files'],
            ['top SQL & DB wait events', '-> RDS Performance Insights (kini CloudWatch Database Insights)'],
            ['Lambda max_connections exhaustion + faster failover', '-> Amazon RDS Proxy']
          ],
          s: ['Amazon EC2', 'EC2 Placement Groups', 'AWS Compute Optimizer', 'Amazon EBS', 'Amazon S3', 'AWS DataSync', 'Amazon EFS', 'Amazon FSx', 'Amazon S3 Files', 'Amazon RDS', 'RDS Performance Insights', 'RDS Proxy'],
          traps: [
            { id: 'O131', en: 'gp3 scales up to 80,000 IOPS and 2,000 MiB/s; anything above that with sub-millisecond latency requires io2 Block Express.', id_text: 'Batas gp3 kini 80.000 IOPS dan 2.000 MiB/s. Kebutuhan 100.000 IOPS sub-milidetik wajib pakai io2 Block Express.', url: 'https://docs.aws.amazon.com/ebs/latest/userguide/general-purpose.html' },
            { id: 'O132', en: 'RDS Enhanced Monitoring reports OS-level metrics; SQL queries and wait events come from Performance Insights / CloudWatch Database Insights.', id_text: 'Enhanced Monitoring hanya metrik level OS; query SQL dan wait events dianalisis lewat Performance Insights / CloudWatch Database Insights.', url: 'https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/Database-Insights.html' },
            { id: 'O133', en: 'Amazon S3 Files exposes S3 objects directly as a shared POSIX file system without copying data or running DataSync pipelines.', id_text: 'Amazon S3 Files membuka akses POSIX langsung ke data S3 tanpa menyalin ke penyimpanan terpisah atau merawat pipeline sync.', url: 'https://docs.aws.amazon.com/AmazonS3/latest/userguide/s3-files.html' }
          ]
        }
      ]
    },
    {
      id: 'soa-d2',
      n: 2,
      name: 'Reliability and Business Continuity',
      idn: 'Reliabilitas & Kontinuitas Bisnis',
      weight: '22%',
      one: 'Skala elastis compute/cache/DB (termasuk Warm Pools & Lifecycle Hooks), HA (ELB, Route 53, ARC), serta backup WORM & Disaster Recovery.',
      to: 'Setelah desainnya tangguh, otomatisasi cara membangun dan mengelola infrastrukturnya di Domain 3.',
      intro: 'Sistem produksi pasti menghadapi lonjakan traffic dan kegagalan komponen. Di domain ini kamu mengatur scaling yang tepat di setiap lapisan, memastikan health check, ARC Zonal Shift, dan Multi-AZ bekerja benar, lalu merancang backup WORM dan strategi DR sesuai target RTO/RPO.',
      from: '<b>Domain 1:</b> metrik dan alarm CloudWatch menjadi pemicu langsung untuk Auto Scaling, Route 53 failover, dan deteksi gangguan.',
      next: '<b>Domain 3:</b> arsitektur Multi-AZ, Auto Scaling, dan backup plan ini nantinya di-deploy secara konsisten lewat CloudFormation dan Systems Manager.',
      flows: [
        {
          t: 'Tangga strategi Disaster Recovery (biaya naik <-> RTO & RPO makin kecil)',
          s: [
            ['Backup & Restore', 'RTO/RPO jam; termurah, restore dari AWS Backup/S3'],
            ['Pilot Light', 'RTO puluhan menit, RPO menit; DB direplikasi, compute app mati'],
            ['Warm Standby', 'RTO/RPO menit; versi skala kecil selalu aktif, tinggal scale-up'],
            ['Active / Active', 'RTO/RPO mendekati nol; multi-Region aktif penuh']
          ],
          lp: '<b>Aturan ujian:</b> selalu cocokkan strategi DR dengan <b>RTO</b> (maksimal downtime), <b>RPO</b> (maksimal kehilangan data), dan syarat biaya compute standby.'
        },
        {
          t: 'Alur elastisitas & high availability dari user ke database',
          s: [
            ['Route 53', 'Health checks (endpoint / calculated / CloudWatch alarm) + failover'],
            ['CloudFront', 'Cache konten statis/dinamis di Edge'],
            ['ELB + ASG', 'Multi-AZ load balancing, ELB health checks, Warm Pools, Lifecycle Hooks'],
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
            '<b>EC2 Auto Scaling</b>: gunakan <b>Target Tracking</b> (mis. CPU atau <code>ALBRequestCountPerTarget</code>), <b>Step Scaling</b>, <b>Scheduled Scaling</b> (jam pasti), dan <b>Predictive Scaling</b> (prediksi pola harian/mingguan berbasis ML sebelum lonjakan datang). Gunakan <b>Warm Pools</b> bila waktu boot aplikasi lama, naikkan <b>Health Check Grace Period</b> melewati waktu startup, dan pakai <b>Auto Scaling Lifecycle Hooks</b> (<code>Pending:Wait</code> / <code>Terminating:Wait</code> + EventBridge) jika perlu mengunggah log akhir ke S3 atau memasang konfigurasi sebelum instance selesai launch/terminate.',
            '<b>AWS Auto Scaling &amp; Containers</b>: atur <b>ECS Service Auto Scaling</b> dengan Target Tracking (mis. <code>ALBRequestCountPerTarget</code> untuk Fargate) atau EKS autoscaler.',
            '<b>Caching</b>: <b>Amazon CloudFront</b> meng-cache HTTP/HTTPS di Edge; <b>Amazon ElastiCache</b> (Valkey, Redis OSS, Memcached) melayani cache query RDS dan sesi web stateless berlatensi sub-milidetik; <b>DynamoDB Accelerator (DAX)</b> adalah cache in-memory kompatibel API khusus baca DynamoDB berlatensi mikrodetik (bukan untuk mencegah throttling penulisan).',
            '<b>Scaling Managed Databases</b>: di <b>Amazon RDS</b>, gunakan <b>Read Replicas</b> untuk memisahkan beban kueri SELECT pelaporan dan <b>Storage Auto Scaling</b> untuk kapasitas disk. Di <b>Amazon Aurora</b>, gunakan <b>Aurora Auto Scaling</b> atau <b>Aurora Serverless v2</b> (skala ACU halus dalam detik untuk beban fluktuatif tak terduga).',
            '<b>Amazon DynamoDB</b>: pilih <b>On-Demand mode</b> untuk lonjakan tak menentu tanpa capacity planning atau throttling; pilih <b>Provisioned mode + Auto Scaling</b> untuk beban stabil dan terprediksi agar lebih hemat biaya.'
          ],
          k: [
            ['recurring surges + unexpected spikes', '-> Predictive Scaling + Target Tracking Scaling'],
            ['slow app boot terminated early during scale-out', '-> naikkan Health Check Grace Period + ASG Warm Pools'],
            ['flush logs to S3 before ASG terminates EC2', '-> Auto Scaling Lifecycle Hook (Terminating:Wait)'],
            ['scale ECS Fargate tasks on HTTP request volume', '-> ECS Service Auto Scaling (ALBRequestCountPerTarget)'],
            ['offload RDS reads + stateless web sessions', '-> Amazon ElastiCache (Valkey/Redis)'],
            ['microsecond DynamoDB read cache without SDK rewrite', '-> DynamoDB Accelerator (DAX)'],
            ['unpredictable SQL bursts vs NoSQL bursts', '-> Aurora Serverless v2 vs DynamoDB On-Demand']
          ],
          s: ['Amazon EC2 Auto Scaling', 'AWS Auto Scaling', 'Amazon ECS', 'Amazon EKS', 'Amazon CloudFront', 'Amazon ElastiCache', 'Amazon RDS', 'Amazon Aurora', 'Amazon Aurora Serverless v2', 'Amazon DynamoDB', 'Amazon DynamoDB Accelerator (DAX)'],
          traps: [
            { id: 'O211', en: 'Scale-in protection blocks scaling in; use a termination lifecycle hook when instances should finish uploading logs and then terminate.', id_text: 'Scale-in protection menahan penghapusan; pakai termination lifecycle hook agar instance mengunggah log dulu lalu lanjut terminate.', url: 'https://docs.aws.amazon.com/autoscaling/ec2/userguide/lifecycle-hooks.html' },
            { id: 'O212', en: 'DAX caches DynamoDB reads only; write bursts still hit DynamoDB and require On-Demand or sufficient WCU capacity.', id_text: 'DAX hanya meng-cache operasi baca DynamoDB; lonjakan tulis tetap menuju tabel dan butuh mode On-Demand atau WCU cukup.', url: 'https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/DAX.html' }
          ]
        },
        {
          c: '2.2',
          t: 'Lingkungan High Availability & Fault Tolerant',
          d: 'Mengonfigurasi dan men-troubleshoot health check ELB/Route 53, cross-zone load balancing, serta desain Multi-AZ dan pemulihan zona.',
          p: [
            '<b>Elastic Load Balancing (ELB)</b>: pilih <b>ALB</b> (HTTP/HTTPS Layer 7), <b>NLB</b> (TCP/UDP Layer 4 dengan 1 Elastic IP statis per AZ), atau <b>GWLB</b> (inspeksi appliance pihak ketiga via GENEVE). Ingat: pada <b>NLB, cross-zone load balancing mati secara default</b> sehingga jumlah target tak seimbang antar AZ memicu beban timpang sampai fitur itu diaktifkan. Di Auto Scaling Group, ubah tipe health check ke <b>ELB</b> agar aplikasi web yang crash (meski OS Linux tetap hidup) otomatis diganti.',
            '<b>Troubleshooting ELB Health Checks</b>: jika semua target sehat ditandai <i>Unhealthy</i>, cek apakah path default <code>/</code> mengembalikan redirect HTTP <code>301/302</code> sementara ALB mengharapkan <code>200</code> secara default; perbaiki path health check (mis. <code>/health</code>) atau tambahkan kode sukses di Matcher.',
            '<b>Amazon Route 53 Health Checks</b>: ada 3 jenis: <b>endpoint</b> (HTTP/HTTPS/TCP publik), <b>calculated health check</b> (menggabungkan child checks dengan ambang N sehat dari M), dan <b>CloudWatch Alarm</b> (wajib untuk resource di private subnet VPC tanpa IP publik).',
            '<b>Fault-tolerant Multi-AZ</b>: sebarkan EC2 ASG lintas AZ dan aktifkan <b>RDS Multi-AZ</b> (replikasi sinkron untuk zero data loss dan failover DNS otomatis; standby pada Multi-AZ DB instance standar tidak menerima kueri baca).',
            '<b>Amazon Application Recovery Controller (ARC)</b>: gunakan <b>Zonal Shift</b> (manual cepat) dan <b>Zonal Autoshift</b> (otomatis oleh AWS) untuk memindahkan trafik keluar dari satu AZ yang mengalami <i>gray failure</i>, serta <b>Routing Control</b> untuk failover lintas Region. (Catatan: fitur lama <i>ARC Readiness Check</i> sudah masuk tahap maintenance dan ditutup bagi pelanggan baru.)'
          ],
          k: [
            ['app crashes while Linux OS stays responsive', '-> ubah ASG health check type ke ELB'],
            ['ALB marks healthy app returning 301 on / unhealthy', '-> ubah health check path (/health) atau Matcher codes'],
            ['uneven CPU load across AZs behind NLB', '-> aktifkan cross-zone load balancing di NLB'],
            ['Route 53 health check for private VPC IP', '-> Route 53 health check berbasis CloudWatch Alarm'],
            ['fail over only if >=2 of 3 microservices fail', '-> Route 53 calculated health check (threshold 2)'],
            ['move traffic away from one gray-failure AZ fast', '-> ARC Zonal Shift / Zonal Autoshift']
          ],
          s: ['Elastic Load Balancing (ELB)', 'Amazon Route 53', 'Amazon EC2 Auto Scaling', 'Amazon RDS', 'Amazon Aurora', 'Amazon Application Recovery Controller'],
          traps: [
            { id: 'O221', en: 'Cross-zone load balancing is enabled by default on ALB, but disabled by default on NLB target groups.', id_text: 'Cross-zone load balancing aktif default di ALB, tetapi mati default di NLB sehingga beban antar AZ bisa timpang.', url: 'https://docs.aws.amazon.com/elasticloadbalancing/latest/userguide/how-elastic-load-balancing-works.html' },
            { id: 'O222', en: 'Public Route 53 health checkers cannot probe private VPC IPs; use a CloudWatch alarm-based health check instead.', id_text: 'Pemeriksa Route 53 publik tidak bisa menjangkau IP privat VPC; pantau status CloudWatch alarm untuk failover privat.', url: 'https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/health-checks-types.html' }
          ]
        },
        {
          c: '2.3',
          t: 'Strategi backup, versioning, restore, dan Disaster Recovery',
          d: 'Otomatisasi backup terpusat, point-in-time restore database, proteksi versioning, dan eksekusi DR.',
          p: [
            '<b>AWS Backup</b> menyatukan backup berbasis tag lintas EBS, RDS, Aurora, DynamoDB, EFS, FSx, dan S3 lewat Backup Plans dan kebijakan AWS Organizations. Aktifkan <b>AWS Backup Vault Lock (Compliance mode)</b> untuk kunci WORM sehingga tidak seorang pun termasuk root user bisa menghapus atau memperpendek retensi (berbeda dari Governance mode yang masih bisa dilepas admin), lalu pasang <b>cross-account &amp; cross-Region backup copy</b> agar backup selamat jika akun utama diretas.',
            '<b>Database Restore &amp; PITR</b>: <b>Point-in-Time Restore (PITR)</b> di RDS/Aurora (membutuhkan automated backups aktif) dan DynamoDB memulihkan data ke detik tertentu. Ingat: baik RDS PITR maupun DynamoDB PITR <b>tidak pernah menimpa in-place</b>; keduanya selalu membuat <b>DB instance atau tabel baru</b>.',
            '<b>Storage Versioning &amp; Hybrid</b>: aktifkan <b>S3 Versioning</b> ditambah <b>S3 Object Lock</b> atau <b>MFA Delete</b> agar versi objek terlindungi meski kredensial IAM diretas. Di <b>Amazon FSx for Windows File Server</b>, aktifkan <b>Volume Shadow Copies</b> agar pengguna memulihkan file sendiri di Windows File Explorer tanpa tiket IT. Untuk akses SMB/NFS lokal ber-cache panas dengan backend S3, gunakan <b>Amazon S3 File Gateway</b> (bagian AWS Storage Gateway).',
            '<b>4 Strategi Disaster Recovery (DR)</b>: <b>Backup &amp; Restore</b> (RTO/RPO jam, termurah, tanpa compute aktif), <b>Pilot Light</b> (RPO menit, RTO puluhan menit; data direplikasi kontinu, compute aplikasi dimatikan sampai failover), <b>Warm Standby</b> (RTO/RPO menit; stack kecil aktif terus, tinggal scale-up), dan <b>Multi-site Active/Active</b> (RTO/RPO mendekati nol; kedua Region melayani trafik penuh).'
          ],
          k: [
            ['centralized tag-based backup across AWS services', '-> AWS Backup Plans + Organizations policy'],
            ['immutable backup even against root + account compromise', '-> AWS Backup Vault Lock (Compliance) + cross-account copy'],
            ['recover RDS or DynamoDB to exact minute before error', '-> Point-in-Time Restore (selalu buat DB/tabel baru)'],
            ['FSx Windows self-service file rollback in Explorer', '-> Volume Shadow Copies'],
            ['on-prem local SMB hot cache backed by S3', '-> Amazon S3 File Gateway'],
            ['DR choice by RTO, RPO, and standby cost', '-> Backup & Restore / Pilot Light / Warm Standby / Active-Active']
          ],
          s: ['AWS Backup', 'Amazon EBS', 'Amazon RDS', 'Amazon Aurora', 'Amazon DynamoDB', 'Amazon S3', 'Amazon FSx', 'AWS Storage Gateway'],
          traps: [
            { id: 'O231', en: 'Vault Lock Governance mode lets privileged admins remove the lock; Compliance mode blocks even the root user.', id_text: 'Vault Lock Governance mode masih bisa dilepas admin berhak tinggi; Compliance mode memblokir penghapusan bahkan oleh root user.', url: 'https://docs.aws.amazon.com/aws-backup/latest/devguide/vault-lock.html' },
            { id: 'O232', en: 'Both RDS PITR and DynamoDB PITR always restore into a brand-new database or table, never in place.', id_text: 'RDS PITR maupun DynamoDB PITR selalu membuat database atau tabel baru dan tidak pernah rollback di tempat.', url: 'https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_PIT.html' }
          ]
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
      intro: 'CloudOps modern tidak mengklik konsol satu per satu. Di domain ini kamu membangun golden AMI dan container image teruji, mengelola infrastruktur sebagai kode (IaC), memperbaiki error deployment CloudFormation, mendistribusikan stack lintas akun, dan mengotomatisasi patching hingga tugas berbasis event.',
      from: '<b>Domain 2:</b> pola HA, Multi-AZ, Auto Scaling, dan Backup Plan diwujudkan sebagai template IaC yang konsisten dan bisa diulang.',
      next: '<b>Domain 4:</b> setiap template IaC, IAM role deployment, dan runbook otomasi harus mengikuti batas izin least privilege dan standar kepatuhan.',
      flows: [
        {
          t: 'Siklus Infrastructure as Code & distribusi multi-akun',
          s: [
            ['Golden Image', 'EC2 Image Builder (AMI / Container ke ECR + tes otomatis)'],
            ['IaC & Git', 'CloudFormation / AWS CDK / Terraform (S3 backend + locking)'],
            ['Validasi', 'Change Sets + Drift Detection + DeletionPolicy + Stack Policy'],
            ['Multi-Akun', 'CloudFormation StackSets (service-managed) + AWS RAM'],
            ['Operasional', 'Systems Manager (Session, Run, Patch, State, Maintenance Windows)']
          ],
          lp: '<b>Tips error CloudFormation:</b> jika <code>UPDATE_ROLLBACK_FAILED</code> terjadi, perbaiki atau lewati resource bentrok lalu jalankan <i>Continue Update Rollback</i>.'
        },
        {
          t: 'Perbandingan strategi deployment aplikasi',
          s: [
            ['Rolling', 'Update bertahap per batch; biaya tambahan minimal, layanan tetap hidup'],
            ['Blue / Green', 'Armada baru paralel, alihkan trafik; zero downtime & rollback dalam detik'],
            ['Canary', 'Alihkan sebagian kecil trafik (mis. 10% selama 15 mnt) + alarm, lalu 90%'],
            ['Linear', 'Alihkan porsi sama bertahap (mis. 10% tiap menit) sampai 100%']
          ],
          lp: 'Pilih <b>Canary</b> untuk uji porsi kecil di produksi dengan auto-rollback alarm, <b>Blue/Green</b> untuk rollback dalam detik, dan <b>Rolling</b> bila efisiensi biaya compute lebih utama.'
        }
      ],
      tasks: [
        {
          c: '3.1',
          t: 'Provisioning & pemeliharaan resource (IaC, Image, Multi-akun)',
          d: 'Membuat AMI/container image, mengelola CloudFormation/CDK/Terraform, troubleshooting deploy, dan strategi rilis.',
          p: [
            '<b>AMIs &amp; Container Images</b>: gunakan <b>Amazon EC2 Image Builder</b> untuk pipeline terjadwal yang membangun, hardening, menjalankan uji validasi otomatis, lalu mendistribusikan Golden AMI maupun container image ke <b>Amazon ECR</b> lintas akun dan Region.',
            '<b>AWS CloudFormation &amp; AWS CDK</b>: <b>Change Sets</b> mempratinjau apakah resource akan diubah atau diganti sebelum eksekusi (<code>validate-template</code> hanya mengecek sintaks). <b>Drift Detection</b> mendeteksi perubahan manual di konsol. <b>DeletionPolicy</b> (<code>Retain</code>/<code>Snapshot</code>) melindungi data saat hapus stack, sedangkan <b>Stack Policy</b> mencegah penggantian/penghapusan saat update. Gunakan <code>AWS::CloudFormation::Init</code> + <code>CreationPolicy</code> + <code>cfn-init</code>/<code>cfn-signal</code> agar stack menunggu instalasi EC2 selesai. <b>AWS CDK</b> mendefinisikan construct di Python/TypeScript lalu menyintesis ke CloudFormation.',
            '<b>Troubleshooting deployment</b>: nama IAM role kustom butuh <code>CAPABILITY_NAMED_IAM</code> plus izin <code>iam:CreateRole</code>; <code>InsufficientFreeAddressesInSubnet</code> pada subnet <code>/28</code> terjadi karena AWS mencadangkan 5 IP (sisa 11 IP) dan CIDR subnet tidak bisa diperbesar in-place (buat subnet lebih besar + secondary VPC CIDR jika perlu); gunakan parameter publik <b>SSM Parameter Store</b> untuk AMI terbaru lintas Region; atasi <code>UPDATE_ROLLBACK_FAILED</code> dengan <i>Continue Update Rollback</i>.',
            '<b>Multi-Region &amp; Multi-Account</b>: pakai <b>CloudFormation StackSets</b> (dengan service-managed permissions dan automatic deployment di AWS Organizations) untuk deploy template ke banyak akun dan OU baru otomatis. Pakai <b>AWS RAM</b> untuk berbagi subnet VPC, Transit Gateway, dan Resolver rules lintas akun tanpa duplikasi.',
            '<b>Terraform &amp; Git</b>: simpan file state <code>.tfstate</code> di remote backend <b>Amazon S3 terenkripsi dan berversi dengan state locking</b> (jangan di lokal laptop atau di-commit ke Git) serta jalankan <code>terraform plan</code> di PR Git dan <code>terraform apply</code> lewat pipeline CI/CD.'
          ],
          k: [
            ['hardened AMI & ECR container pipeline with tests', '-> EC2 Image Builder'],
            ['preview resource replacement before CFN update', '-> CloudFormation Change Sets (bukan validate-template)'],
            ['detect manual console changes outside template', '-> CloudFormation Drift Detection'],
            ['protect RDS/S3 on delete vs on update', '-> DeletionPolicy (Snapshot/Retain) vs Stack Policy'],
            ['custom-named IAM role fails CFN', '-> CAPABILITY_NAMED_IAM + iam:CreateRole'],
            ['/28 subnet out of IPs (5 reserved = 11 usable)', '-> buat subnet baru lebih besar (CIDR tidak bisa resize in-place)'],
            ['latest Amazon Linux AMI across Regions in CFN', '-> AWS public SSM Parameter Store parameter'],
            ['deploy stacks across Org OUs & new accounts', '-> CloudFormation StackSets (service-managed + auto-deploy)'],
            ['share subnets & Transit Gateway without duplicating', '-> AWS RAM'],
            ['team Terraform concurrent apply corruption', '-> S3 remote backend terenkripsi/berversi + locking + Git CI/CD']
          ],
          s: ['Amazon EC2 Image Builder', 'Amazon ECR', 'AWS CloudFormation', 'CloudFormation StackSets', 'AWS CDK', 'AWS RAM', 'Terraform', 'Git', 'Amazon ECS', 'AWS Lambda'],
          traps: [
            { id: 'O311', en: 'Termination protection blocks stack deletion only; it never prevents update-stack from replacing an RDS instance (use a Stack Policy).', id_text: 'Termination protection hanya memblokir hapus stack, bukan penggantian RDS saat update; gunakan Stack Policy untuk melindungi saat update.', url: 'https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/protect-stack-resources.html' },
            { id: 'O312', en: 'VPC subnet CIDRs cannot be expanded in place, and AWS reserves 5 IP addresses in every subnet (a /28 has only 11 usable IPs).', id_text: 'CIDR subnet VPC tidak bisa diperbesar in-place dan AWS mencadangkan 5 IP per subnet (/28 hanya punya 11 IP aktif).', url: 'https://docs.aws.amazon.com/vpc/latest/userguide/subnet-sizing.html' },
            { id: 'O313', en: 'Custom-named IAM resources in CloudFormation require CAPABILITY_NAMED_IAM, not CAPABILITY_IAM.', id_text: 'Resource IAM bernama kustom di CloudFormation wajib memakai CAPABILITY_NAMED_IAM, bukan CAPABILITY_IAM.', url: 'https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/control-access-with-iam.html' }
          ]
        },
        {
          c: '3.2',
          t: 'Otomatisasi manajemen resource & event-driven ops',
          d: 'Mengelola armada server dengan Systems Manager dan mengotomatisasi alur operasional berbasis event.',
          p: [
            '<b>AWS Systems Manager (SSM)</b> mengelola EC2 di private subnet tanpa bastion, SSH key, atau port 22/3389. Di subnet privat terisolasi tanpa NAT gateway, pastikan tersedia interface VPC endpoints untuk <code>ssm</code>, <code>ssmmessages</code>, dan <code>ec2messages</code> plus outbound HTTPS port 443:',
            '• <b>Session Manager</b>: akses shell interaktif aman dengan log sesi perintah lengkap ke S3 dan CloudWatch Logs.',
            '• <b>Run Command</b>: eksekusi skrip ad-hoc paralel ke ratusan instance berbasis tag dengan output ke S3.',
            '• <b>Patch Manager + Maintenance Windows</b>: patching OS terjadwal dengan Patch Baselines, Patch Groups, batas concurrency (<code>MaxConcurrency</code>), dan ambang error (<code>MaxErrors</code>) agar eksekusi berhenti otomatis bila banyak gagal.',
            '• <b>State Manager</b>: asosiasi berkala untuk menjaga konfigurasi atau agen (seperti CloudWatch agent) tetap terpasang dan berjalan setiap hari.',
            '• <b>Parameter Store vs Secrets Manager</b>: <b>SSM Parameter Store Standard</b> hemat/gratis untuk flag konfigurasi dan URL; <b>AWS Secrets Manager</b> untuk kredensial database (RDS/Aurora) dengan rotasi otomatis bawaan.',
            '<b>Event-driven automation</b>: pakai <b>S3 Event Notifications</b> (filter prefix/suffix) untuk memicu Lambda tanpa server polling; <b>AWS Step Functions</b> untuk alur stateful dengan jeda panjang (ingat: batas timeout standar Lambda kini <b>30 menit / 1.800 detik</b>); <b>Amazon SQS</b> untuk decouple API dan worker + scaling berdasar <code>ApproximateNumberOfMessagesVisible</code>; <b>Amazon Data Firehose + Amazon Athena</b> untuk streaming log Parquet ke S3 dan SQL serverless; <b>Amazon SES</b> untuk email transaksional HTML/DKIM/SPF; serta <b>AWS DevOps Agent</b> untuk investigasi insiden event-driven.'
          ],
          k: [
            ['private EC2 shell without bastion/port 22 + audit logs', '-> SSM Session Manager'],
            ['private EC2 missing from SSM despite valid IAM role', '-> interface VPC endpoints (ssm, ssmmessages, ec2messages) + outbound 443'],
            ['one-time fleet script vs continuous desired state', '-> SSM Run Command vs SSM State Manager'],
            ['scheduled patching with concurrency & error cutoffs', '-> SSM Patch Manager + Maintenance Windows'],
            ['multi-step workflow waiting >30 minutes', '-> AWS Step Functions (batas standar Lambda 30 menit)'],
            ['decouple bursty API from slower PDF workers', '-> Amazon SQS + Auto Scaling panjang antrean'],
            ['high-volume HTML transactional emails with DKIM/SPF', '-> Amazon SES (bukan SNS)']
          ],
          s: ['AWS Systems Manager', 'AWS Lambda', 'Amazon S3 Event Notifications', 'Amazon EventBridge', 'AWS Step Functions', 'Amazon SQS', 'Amazon Data Firehose', 'Amazon Athena', 'Amazon SES', 'AWS DevOps Agent'],
          traps: [
            { id: 'O321', en: 'Systems Manager uses PrivateLink interface VPC endpoints (ssm, ssmmessages, ec2messages), never a Gateway VPC endpoint.', id_text: 'Systems Manager membutuhkan interface VPC endpoints (ssm, ssmmessages, ec2messages), bukan Gateway VPC endpoint.', url: 'https://docs.aws.amazon.com/systems-manager/latest/userguide/setup-create-vpc.html' },
            { id: 'O322', en: 'Standard AWS Lambda timeout is up to 30 minutes (1,800 seconds); long multi-hour waits belong in AWS Step Functions.', id_text: 'Batas timeout standar AWS Lambda adalah 30 menit (1.800 detik); alur menunggu berjam-jam harus memakai Step Functions.', url: 'https://docs.aws.amazon.com/step-functions/latest/dg/welcome.html' }
          ]
        }
      ]
    },
    {
      id: 'soa-d4',
      n: 4,
      name: 'Security and Compliance',
      idn: 'Keamanan & Kepatuhan',
      weight: '16%',
      one: 'Kunci akses IAM & multi-akun (SCP, Identity Center, Control Tower), audit kebijakan, enkripsi KMS/ACM, dan remediasi temuan keamanan.',
      to: 'Setelah identitas, data, dan compliance aman, amankan dan optimalkan jalur jaringan di Domain 5.',
      intro: 'Walau bobotnya 16%, soal keamanan dan kepatuhan di SOA-C03 sangat praktis: kamu harus bisa membaca mengapa akses ditolak, menerapkan guardrail lintas akun dengan SCP, mengelola customer managed KMS key dan sertifikat ACM tanpa salah Region, serta mengotomatisasi remediasi temuan Config/Security Hub.',
      from: '<b>Domain 3:</b> pipeline deployment, StackSets, dan Systems Manager membutuhkan IAM role, SCP, dan manajemen rahasia yang ketat.',
      next: '<b>Domain 5:</b> kontrol akses dan enkripsi in transit dilanjutkan di lapisan jaringan lewat VPC, WAF, Shield, Network Firewall, dan DNS Firewall.',
      flows: [
        {
          t: 'Alur evaluasi akses & tata kelola multi-akun',
          s: [
            ['Organizations & SCP', 'Batas maksimum izin (tidak pernah memberi izin, skip management account)'],
            ['Identity Center', 'SSO terpusat & Permission Sets lintas akun dari IdP korporat'],
            ['IAM & Resource Policy', 'Explicit Deny menang -> Allow + condition (SecureTransport, PrincipalOrgID)'],
            ['Audit & Simulasi', 'CloudTrail, IAM Access Analyzer, IAM Policy Simulator'],
            ['Compliance', 'AWS Config Conformance Packs + Control Tower + Trusted Advisor']
          ],
          lp: '<b>Hafalan wajib:</b> <b>SCP tidak pernah memberi izin</b> dan <b>tidak berlaku untuk Management Account</b>; IAM account password policy hanya berlaku bagi IAM user di akun itu sendiri.'
        },
        {
          t: 'Perlindungan data & pipeline remediasi temuan',
          s: [
            ['Klasifikasi', 'Tag data + Amazon Macie (PII di S3)'],
            ['Enkripsi At Rest', 'Customer managed KMS key (rotasi opsional 90-2.560 hari) + S3 Bucket Keys'],
            ['Enkripsi In Transit', 'TLS + ACM DNS validation (CloudFront wajib di us-east-1)'],
            ['Deteksi', 'GuardDuty (ancaman), Inspector (CVE), Config, Macie, AWS Security Agent'],
            ['Agregasi & Aksi', 'AWS Security Hub -> EventBridge -> SSM Automation / Lambda']
          ],
          lp: 'Untuk rahasia database dengan rotasi tanpa downtime, pakai <b>Secrets Manager alternating-users rotation</b>; untuk semua EBS baru, aktifkan <b>EBS encryption by default</b> per Region.'
        }
      ],
      tasks: [
        {
          c: '4.1',
          t: 'Kontrol akses, audit, multi-akun, dan kepatuhan',
          d: 'Menerapkan fitur IAM, troubleshooting izin, mengamankan AWS Organizations, dan menegakkan compliance otomatis.',
          p: [
            '<b>Fitur IAM</b>: terapkan <b>IAM account password policy</b> (ingat: hanya berlaku bagi IAM user di akun itu, <b>bukan root user atau user federasi SSO</b>), <b>MFA</b>, <b>IAM Roles</b> lewat EC2 instance profile (jangan simpan static access key di server), <b>federated identity</b>, <b>resource-based policies</b>, dan <b>policy conditions</b> seperti Explicit Deny <code>aws:SecureTransport: false</code> (wajib HTTPS di S3) dan <code>aws:PrincipalOrgID</code>.',
            '<b>Troubleshooting &amp; audit akses</b>: mulai dari <b>AWS CloudTrail</b> (Event history atau log trail S3 di Athena; catatan: <i>CloudTrail Lake</i> sudah ditutup untuk pelanggan baru) untuk melihat <code>errorCode</code>, <code>errorMessage</code>, dan principal; gunakan <b>IAM Policy Simulator</b> untuk menguji rancangan policy secara aman tanpa memanggil API produksi; aktifkan <b>IAM Access Analyzer</b> untuk memindai akses eksternal/publik tak disengaja sekaligus izin IAM tak terpakai.',
            '<b>Multi-akun aman</b>: kelola akun dengan <b>AWS Organizations</b> + <b>AWS Control Tower</b> (landing zone siap pakai dengan Account Factory, akun Log Archive/Audit, serta guardrails) + <b>AWS IAM Identity Center</b> (SSO terpusat terfederasi SAML 2.0/OIDC). Ingat aturan <b>SCP</b>: tidak pernah memberi izin dan tidak berlaku untuk Management Account. Untuk membatasi Region di OU tanpa mematikan IAM, CloudFront, atau Route 53, pakai SCP Deny + <code>NotAction</code> layanan global + <code>aws:RequestedRegion</code>.',
            '<b>Trusted Advisor &amp; Config</b>: rutekan event <b>AWS Trusted Advisor</b> ke EventBridge -> SNS + Lambda/SSM untuk remediasi port terbuka atau key terekspos, dan bungkus aturan CIS + remediasi ke dalam <b>AWS Config Conformance Packs</b> lintas AWS Organizations.'
          ],
          k: [
            ['who is governed by IAM password policy', '-> hanya IAM users di akun itu (bukan root atau federated SSO)'],
            ['enforce HTTPS only on S3 + restrict to Org', '-> Explicit Deny aws:SecureTransport=false + aws:PrincipalOrgID'],
            ['restrict Regions on OU without breaking IAM/Route 53', '-> SCP Deny + NotAction layanan global + aws:RequestedRegion'],
            ['find unintended external sharing + unused permissions', '-> IAM Access Analyzer'],
            ['test draft IAM policy without live API calls', '-> IAM Policy Simulator'],
            ['turnkey landing zone + Account Factory', '-> AWS Control Tower'],
            ['bundle Config rules + remediation across Org', '-> AWS Config Conformance Packs']
          ],
          s: ['AWS IAM', 'MFA', 'IAM Access Analyzer', 'IAM Policy Simulator', 'AWS CloudTrail', 'AWS Organizations', 'Service Control Policies (SCPs)', 'AWS Control Tower', 'AWS IAM Identity Center', 'AWS Trusted Advisor', 'AWS Config'],
          traps: [
            { id: 'O411', en: 'Denying actions outside approved Regions without NotAction breaks global services like IAM, Route 53, and CloudFront.', id_text: 'SCP pembatas Region tanpa NotAction akan mematikan layanan global seperti IAM, Route 53, dan CloudFront di us-east-1.', url: 'https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_policies_scps_examples_general.html' },
            { id: 'O412', en: 'An IAM account password policy applies only to IAM users in that account, never to the root user or IAM Identity Center federated users.', id_text: 'IAM account password policy hanya berlaku bagi IAM user di akun itu, bukan root user atau pengguna SSO IAM Identity Center.', url: 'https://docs.aws.amazon.com/IAM/latest/UserGuide/id_credentials_passwords_account-policy.html' }
          ]
        },
        {
          c: '4.2',
          t: 'Proteksi data, enkripsi, secrets, dan remediasi temuan',
          d: 'Klasifikasi data, enkripsi at rest (KMS) & in transit (ACM), penyimpanan rahasia, dan tindak lanjut temuan keamanan.',
          p: [
            '<b>Klasifikasi data</b>: gunakan standar tagging dan <b>Amazon Macie</b> (managed dan custom data identifiers) untuk menemukan serta mengklasifikasikan PII dan data finansial di bucket Amazon S3 secara otomatis, lalu kirim temuannya ke AWS Security Hub.',
            '<b>Encryption at rest (AWS KMS &amp; EBS)</b>: akses objek S3 terenkripsi <b>customer managed KMS key</b> (SSE-KMS) membutuhkan izin <code>kms:Decrypt</code> (baca) dan <code>kms:GenerateDataKey</code> (tulis) serta izin di <b>KMS key policy</b>. Rotasi otomatis pada symmetric customer managed KMS key bersifat <b>opsional</b> dengan periode fleksibel (default 365 hari, dapat diatur 90–2.560 hari), mempertahankan ARN yang sama, dan tetap menyimpan material kunci lama. Aktifkan <b>Amazon S3 Bucket Keys</b> untuk memangkas biaya panggilan API KMS hingga 99%, dan aktifkan <b>EBS encryption by default</b> di tingkat Region.',
            '<b>Encryption in transit (ACM)</b>: gunakan <b>AWS Certificate Manager (ACM)</b> dengan <b>DNS validation</b> (pertahankan CNAME di Route 53) agar sertifikat publik diperpanjang otomatis tanpa klik email. Sertifikat ACM untuk <b>Amazon CloudFront wajib berada di Region <code>us-east-1</code></b>.',
            '<b>Menyimpan secrets</b>: gunakan <b>AWS Secrets Manager</b> dengan strategi rotasi <b>alternating-users</b> untuk merotasi password Aurora/RDS otomatis tanpa memutus koneksi aktif.',
            '<b>Laporan &amp; remediasi temuan</b>: <b>AWS Security Hub</b> menyeragamkan temuan dari <b>Amazon GuardDuty</b> (deteksi ancaman tanpa agen OS seperti crypto-mining/C2), <b>Amazon Inspector</b> (pemindaian CVE EC2/ECR/Lambda), <b>AWS Config</b>, dan <b>Amazon Macie</b> ke format ASFF, menilai standar FSBP/CIS (bagian ini kini bernama <b>Security Hub CSPM</b>), dan mengirim temuan ke EventBridge. <b>AWS Security Agent</b> (kini bagian dari <b>AWS Continuum</b> di dokumentasi terbaru) mendukung review keamanan desain/kode otomatis, threat modeling, dan penetration testing on-demand berbasis AI.'
          ],
          k: [
            ['discover PII / sensitive data in S3', '-> Amazon Macie'],
            ['AccessDenied reading/writing SSE-KMS S3', '-> cek KMS key policy + kms:Decrypt & kms:GenerateDataKey'],
            ['cut S3 SSE-KMS API charges up to 99%', '-> Amazon S3 Bucket Keys'],
            ['symmetric customer managed KMS key auto-rotation', '-> opsional, periode fleksibel (90-2.560 hari), ARN sama'],
            ['ACM cert for CloudFront + hands-off renewal', '-> us-east-1 + DNS validation (CNAME di Route 53)'],
            ['encrypt all new EBS volumes automatically', '-> EBS encryption by default (per Region)'],
            ['zero-downtime automatic Aurora password rotation', '-> Secrets Manager (alternating-users)'],
            ['aggregate GuardDuty/Inspector/Macie/Config findings', '-> AWS Security Hub'],
            ['AI design/code security reviews & on-demand pentest', '-> AWS Security Agent (bagian dari AWS Continuum)']
          ],
          s: ['Amazon Macie', 'AWS KMS', 'AWS Certificate Manager (ACM)', 'AWS Secrets Manager', 'AWS Systems Manager', 'AWS Security Hub', 'Amazon GuardDuty', 'AWS Config', 'Amazon Inspector', 'AWS Security Agent'],
          traps: [
            { id: 'O421', en: 'ACM public certificates for CloudFront must be created or imported in us-east-1 even when origins run in another Region.', id_text: 'Sertifikat ACM untuk CloudFront wajib di us-east-1 walau origin berada di ap-southeast-1 atau eu-central-1.', url: 'https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/cnames-and-https-requirements.html' },
            { id: 'O422', en: 'Single-user Secrets Manager rotation can briefly reject connections; use alternating-users rotation for zero-downtime DB credential updates.', id_text: 'Rotasi single-user bisa memutus koneksi sesaat; pakai strategi alternating-users di Secrets Manager untuk rotasi DB tanpa downtime.', url: 'https://docs.aws.amazon.com/secretsmanager/latest/userguide/rotating-secrets.html' }
          ]
        }
      ]
    },
    {
      id: 'soa-d5',
      n: 5,
      name: 'Networking and Content Delivery',
      idn: 'Jaringan & Pengiriman Konten',
      weight: '18%',
      one: 'Konfigurasi & efisiensi biaya VPC, Route 53 & CloudFront/Global Accelerator, serta troubleshooting jaringan & CloudWatch Network/Flow/Internet Monitor.',
      to: 'Log & sinyal jaringan dari sini kembali memperkuat monitoring & remediasi otomatis di Domain 1.',
      intro: 'Domain favorit di ujian Associate karena penuh skenario troubleshooting nyata: kenapa instance tidak bisa konek, kenapa tagihan NAT Gateway membengkak, kenapa CloudFront menyajikan konten basi, sampai bagaimana mendiagnosis jalur hybrid, EC2/EKS TCP flows, dan ISP publik.',
      from: '<b>Domain 4:</b> enkripsi TLS/ACM, proteksi WAF/Shield, dan audit kebijakan menjadi bagian tak terpisahkan dari desain jaringan aman ini.',
      next: '<b>↺ Kembali ke Domain 1:</b> VPC Flow Logs, ELB/CloudFront logs, dan CloudWatch Network/Flow/Internet Monitor masuk kembali ke dashboard, alarm, dan otomasi CloudWatch.',
      flows: [
        {
          t: 'Checklist cepat troubleshooting konektivitas VPC',
          s: [
            ['Route Table', 'Cek rute ke IGW / NAT GW / TGW / Peering / Endpoint'],
            ['NACL (Subnet)', 'Stateless! Cek inbound DAN outbound (ephemeral ports 1024-65535)'],
            ['Security Group', 'Stateful (allow only), cek source SG/CIDR & port'],
            ['Verifikasi', 'VPC Reachability Analyzer (analisis statis tanpa kirim paket)'],
            ['Bukti & Monitor', 'VPC Flow Logs (metadata saja) + Network/Flow/Internet Monitor']
          ],
          lp: '<b>Pembeda penting:</b> <b>VPC Flow Logs</b> hanya mencatat <b>metadata</b> (IP, port, protokol, ACCEPT/REJECT), <b>bukan isi payload paket</b>.'
        },
        {
          t: 'Pengiriman global & DNS hybrid',
          s: [
            ['Hybrid DNS', 'Route 53 Resolver Inbound (lokal->AWS) & Outbound (AWS->lokal)'],
            ['DNS Proteksi', 'Route 53 Resolver DNS Firewall + Resolver Query Logging'],
            ['Routing', '8 kebijakan Route 53 + Alias record di zone apex'],
            ['Edge Delivery', 'CloudFront (HTTP/S caching + OAC) vs Global Accelerator (2 static Anycast IP TCP/UDP)']
          ],
          lp: '<b>Hemat biaya NAT:</b> pasang <b>Gateway VPC Endpoint</b> (gratis per jam & per GB) untuk S3/DynamoDB dan taruh <b>1 NAT Gateway per AZ</b> untuk hapus biaya transfer lintas AZ.'
        }
      ],
      tasks: [
        {
          c: '5.1',
          t: 'Konfigurasi VPC, konektivitas privat, proteksi & optimasi biaya',
          d: 'Membangun VPC yang tepat, menyambungkan layanan secara privat, mengaudit firewall jaringan, dan menekan biaya transfer.',
          p: [
            '<b>Komponen VPC</b>: public subnet punya rute <code>0.0.0.0/0</code> ke <b>Internet Gateway (IGW)</b>; private subnet keluar internet IPv4 lewat <b>NAT Gateway</b> (di public subnet). Untuk keluar internet khusus <b>IPv6</b> sambil memblokir koneksi masuk dari internet, arahkan <code>::/0</code> ke <b>Egress-Only Internet Gateway</b>. Gunakan <b>Amazon VPC IPAM</b> untuk merencanakan dan mengaudit alokasi CIDR bebas bentrok lintas akun dan Region.',
            '<b>Security Groups vs NACLs</b>: <b>Security Group</b> bekerja di level ENI/instance, <b>stateful</b>, dan hanya mendukung Allow. <b>Network ACL (NACL)</b> bekerja di level subnet, <b>stateless</b> (wajib izinkan outbound <b>ephemeral ports 1024–65535</b> untuk return traffic), dan mendukung aturan Allow serta explicit Deny berurutan dari nomor terkecil.',
            '<b>Konektivitas privat</b>: <b>Gateway VPC Endpoints</b> (gratis tanpa biaya per jam atau per GB) untuk <b>S3 dan DynamoDB</b>; <b>Interface VPC Endpoints / AWS PrivateLink</b> untuk ekspos layanan satu arah secara privat lintas VPC <b>meski blok CIDR bertabrakan</b>; <b>VPC Peering</b> untuk koneksi 1-ke-1 (<b>non-transitif</b>, tidak boleh overlap CIDR); <b>AWS Transit Gateway</b> sebagai hub transitif terpusat untuk puluhan VPC, VPN, dan Direct Connect.',
            '<b>Audit proteksi jaringan</b>: <b>Route 53 Resolver DNS Firewall</b> memblokir kueri DNS keluar VPC ke domain malware; <b>AWS WAF</b> menyaring serangan HTTP Layer 7 (SQLi, rate limiting) di ALB/CloudFront; <b>AWS Shield</b> untuk DDoS; <b>AWS Network Firewall</b> untuk inspeksi paket stateful IDS/IPS Suricata di level VPC.',
            '<b>Optimasi biaya jaringan</b>: pasang <b>Gateway VPC Endpoint</b> (bukan Interface Endpoint) agar trafik besar S3/DynamoDB tidak kena biaya per GB NAT atau endpoint, serta pasang <b>1 NAT Gateway per AZ</b> dengan rute lokal untuk menghindari biaya cross-AZ data transfer sekaligus menghilangkan single point of failure.'
          ],
          k: [
            ['IPv6 outbound-only internet from private subnet', '-> Egress-Only Internet Gateway (khusus IPv6)'],
            ['explicit Deny one abusive IP at subnet level', '-> Network ACL (ingat outbound ephemeral ports 1024-65535)'],
            ['zero per-GB private S3/DynamoDB access', '-> Gateway VPC Endpoint'],
            ['expose SaaS API privately with overlapping CIDRs', '-> AWS PrivateLink (NLB Endpoint Service)'],
            ['non-transitive peering scaling to 40 VPCs + VPN/DX', '-> AWS Transit Gateway'],
            ['prevent overlapping VPC CIDRs across accounts', '-> Amazon VPC IPAM'],
            ['block malware DNS / HTTP SQLi / Suricata IDS-IPS', '-> DNS Firewall / AWS WAF / AWS Network Firewall']
          ],
          s: ['Amazon VPC', 'NAT Gateways', 'Internet Gateway', 'Egress-Only Internet Gateway', 'Security Groups', 'Network ACLs', 'Amazon VPC IPAM', 'Elastic IP Addresses', 'VPC Endpoints', 'AWS PrivateLink', 'VPC Peering', 'AWS Transit Gateway', 'Route 53 Resolver DNS Firewall', 'AWS WAF', 'AWS Shield', 'AWS Network Firewall'],
          traps: [
            { id: 'O511', en: 'Interface VPC endpoints for S3/DynamoDB incur hourly and per-GB fees; Gateway endpoints eliminate both.', id_text: 'Interface endpoint S3/DynamoDB tetap berbayar per jam dan per GB; Gateway endpoint gratis untuk keduanya.', url: 'https://docs.aws.amazon.com/vpc/latest/privatelink/vpc-endpoints-s3.html' },
            { id: 'O512', en: 'VPC peering is non-transitive and rejects overlapping CIDRs; use Transit Gateway for transitive scale and PrivateLink for overlapping CIDRs.', id_text: 'VPC peering non-transitif dan menolak CIDR bertabrakan; pakai Transit Gateway untuk hub transitif dan PrivateLink saat CIDR bentrok.', url: 'https://docs.aws.amazon.com/vpc/latest/privatelink/what-is-privatelink.html' }
          ]
        },
        {
          c: '5.2',
          t: 'DNS (Route 53) dan pengiriman konten global',
          d: 'Mengatur hybrid DNS dengan Route 53 Resolver, memilih 8 kebijakan routing, serta men-deploy CloudFront dan Global Accelerator.',
          p: [
            '<b>Route 53 Resolver (Hybrid DNS)</b>: <b>Inbound Endpoint</b> menerima kueri DNS dari on-premises menuju Private Hosted Zone di AWS; <b>Outbound Endpoint + Forwarding Rules</b> meneruskan kueri dari VPC keluar ke server DNS on-premises. Aktifkan <b>Route 53 Resolver Query Logging</b> untuk mencatat nama domain yang dicari EC2/Lambda di VPC ke S3, CloudWatch Logs, atau Data Firehose (VPC Flow Logs tidak melihat nama domain).',
            '<b>8 Kebijakan Routing Route 53</b>: <b>Simple</b>, <b>Weighted</b> (bagi persentase mis. 5%/95%), <b>Latency</b> (Region tercepat), <b>Failover</b> (active-passive), <b>Geolocation</b> (ketat negara/benua), <b>Geoproximity</b> (jarak geografis + bias -99 sampai +99), <b>Multivalue Answer</b> (hingga 8 IP sehat), dan <b>IP-based</b> (blok CIDR ISP klien). Untuk zone apex (<code>example.com</code>), wajib pakai <b>Alias A/AAAA record</b> karena CNAME dilarang di apex.',
            '<b>Amazon CloudFront</b>: CDN global HTTP/HTTPS. Kunci akses origin S3 privat (termasuk yang terenkripsi SSE-KMS) memakai <b>Origin Access Control (OAC)</b> dengan kondisi bucket policy <code>AWS:SourceArn</code> sambil menjaga S3 Block Public Access tetap aktif.',
            '<b>AWS Global Accelerator</b>: memberikan <b>2 IP Anycast statis global</b>, merutekan trafik non-HTTP <b>TCP/UDP</b> di backbone privat AWS, dan melakukan failover regional dalam hitungan detik tanpa tertahan cache TTL DNS klien.'
          ],
          k: [
            ['on-prem -> AWS PHZ vs AWS VPC -> on-prem DNS', '-> Resolver Inbound Endpoint vs Outbound Endpoint + Forwarding Rule'],
            ['log domain names queried by VPC instances', '-> Route 53 Resolver Query Logging (bukan VPC Flow Logs)'],
            ['zone apex example.com to ALB', '-> Route 53 Alias A/AAAA record (bukan CNAME)'],
            ['private SSE-KMS S3 only via CloudFront', '-> CloudFront Origin Access Control (OAC) + AWS:SourceArn'],
            ['2 static global IPs + non-HTTP UDP + instant failover', '-> AWS Global Accelerator']
          ],
          s: ['Amazon Route 53', 'Amazon CloudFront', 'AWS Global Accelerator', 'Amazon S3', 'Elastic Load Balancing (ELB)'],
          traps: [
            { id: 'O521', en: 'Legacy CloudFront OAI does not natively support SSE-KMS encrypted S3 buckets; use Origin Access Control (OAC).', id_text: 'OAI lama tidak mendukung bucket S3 terenkripsi SSE-KMS secara native; gunakan Origin Access Control (OAC).', url: 'https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/private-content-restricting-access-to-s3.html' },
            { id: 'O522', en: 'DNS standards forbid CNAME records at the zone apex (example.com); use a Route 53 Alias A/AAAA record instead.', id_text: 'Standar DNS melarang record CNAME di zone apex (example.com); wajib pakai Route 53 Alias A/AAAA record.', url: 'https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/resource-record-sets-choosing-alias-non-alias.html' }
          ]
        },
        {
          c: '5.3',
          t: 'Troubleshooting jaringan, log, CloudFront caching & monitor',
          d: 'Mendiagnosis masalah VPC/hybrid, membaca log jaringan, memperbaiki cache CloudFront, dan memakai CloudWatch Network/Flow/Internet Monitor.',
          p: [
            '<b>Troubleshooting VPC &amp; Hybrid</b>: gunakan <b>VPC Reachability Analyzer</b> untuk memodelkan jalur konfigurasi (route table, SG, NACL, Transit Gateway) secara statis tanpa mengirim paket nyata dan langsung menunjuk aturan pemblokir. Jika NACL kustom meloloskan inbound 443 namun Flow Logs menampilkan outbound REJECT di port tinggi acak, tambahkan aturan outbound ephemeral ports TCP <code>1024–65535</code>.',
            '<b>Log jaringan</b>: <b>VPC Flow Logs</b> hanya mencatat metadata IP/port/ACCEPT-REJECT (untuk isi payload paket, gunakan <b>VPC Traffic Mirroring</b> atau <b>AWS Network Firewall</b>). <b>ELB (ALB) Access Logs</b> di S3 + <b>Amazon Athena</b> melacak IP target backend, URL, kode 502/504, dan <code>target_processing_time</code>. <b>WAF Logs</b> dan <b>CloudFront Logs</b> melengkapi diagnosis edge.',
            '<b>Troubleshooting CloudFront Caching</b>: Cache Hit Ratio rendah disebabkan terlalu banyak header/cookie/query di Cache Key: sisakan hanya parameter pembeda konten di <b>Cache Policy</b> dan pindahkan header khusus analitik (mis. <code>User-Agent</code>) ke <b>Origin Request Policy</b>. Untuk konten basi darurat jalankan <b>targeted Invalidation</b>, lalu terapkan <b>nama file berversi</b> untuk jangka panjang.',
            '<b>3 Layanan CloudWatch Network Monitoring</b>: (1) <b>CloudWatch Network Monitor</b> (kini disebut <b>Network Synthetic Monitor</b>) memantau packet loss dan RTT jalur hybrid VPN/Direct Connect tanpa agen OS; (2) <b>CloudWatch Network Flow Monitor</b> memasang agen ringan di EC2/EKS untuk memantau performa TCP hampir real-time antar compute, ke S3/DynamoDB, lintas Region, serta indikator apakah jaringan AWS penyebab gangguan; (3) <b>CloudWatch Internet Monitor</b> memantau ketersediaan dan latensi internet publik/ISP per kota beserta saran optimasi Region/CloudFront.'
          ],
          k: [
            ['find exact blocking SG/NACL/TGW rule without live packets', '-> Amazon VPC Reachability Analyzer'],
            ['outbound REJECT on random high ports in Flow Logs', '-> buka outbound ephemeral ports 1024-65535 di NACL'],
            ['ALB 502/504 backend target IP & processing time', '-> ALB Access Logs di S3 + Amazon Athena'],
            ['low CloudFront Cache Hit Ratio + analytics-only header', '-> rapikan Cache Policy + taruh header di Origin Request Policy'],
            ['hybrid VPN/DX packet loss & RTT without agents', '-> CloudWatch Network Monitor (Network Synthetic Monitor)'],
            ['EC2/EKS TCP flows to S3/DynamoDB + AWS health indicator', '-> CloudWatch Network Flow Monitor'],
            ['public ISP degradation by city + Region optimization tips', '-> CloudWatch Internet Monitor']
          ],
          s: ['VPC Reachability Analyzer', 'VPC Flow Logs', 'ELB Access Logs', 'AWS WAF', 'CloudFront Logs', 'Container Logs', 'AWS Site-to-Site VPN', 'AWS Client VPN', 'Amazon Athena', 'Amazon CloudWatch'],
          traps: [
            { id: 'O531', en: 'VPC Flow Logs capture IP/port/ACCEPT-REJECT metadata only, never HTTP headers or packet payloads.', id_text: 'VPC Flow Logs hanya merekam metadata IP/port/ACCEPT-REJECT, bukan header HTTP atau isi paket.', url: 'https://docs.aws.amazon.com/vpc/latest/userguide/flow-logs.html' },
            { id: 'O532', en: 'Network Monitor probes hybrid VPN/DX agentlessly; Network Flow Monitor uses EC2/EKS agents for AWS TCP flows; Internet Monitor tracks public ISPs.', id_text: 'Network Monitor memantau hybrid VPN/DX tanpa agen; Network Flow Monitor memakai agen EC2/EKS untuk aliran TCP di AWS; Internet Monitor memantau ISP publik.', url: 'https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch-NetworkFlowMonitor.html' }
          ]
        }
      ]
    }
  ],
  services: [
    ['Monitoring & logging'],
    ['Amazon CloudWatch', 'Pusat metrik, log, alarm, anomaly detection, Logs Insights, Database Insights, Network/Flow/Internet Monitor', 'metrics, logs, alarms, Logs Insights, Network/Flow/Internet Monitor', '1, 5'],
    ['CloudWatch Agent', 'Agen di EC2/ECS/EKS untuk mengumpulkan metrik OS (memori, disk) dan file log; config di SSM Parameter Store', 'memory utilization, disk space, OS logs, EC2/ECS/EKS agent', '1'],
    ['CloudWatch Alarms', 'Pemicu otomatis saat metrik melewati ambang; Composite Alarm mendukung SNS, Lambda, dan SSM OpsItems (bukan aksi EC2 langsung)', 'threshold alerts, composite alarm, SNS, Lambda, OpsItem, anomaly detection', '1, 2'],
    ['CloudWatch Dashboards', 'Dasbor metrik & alarm yang bisa dibagikan serta lintas akun dan lintas Region (bersama CloudWatch OAM)', 'cross-account dashboards, cross-Region observability, shareable', '1'],
    ['AWS Health Dashboard', 'Tampilan terpusat gangguan layanan AWS dan jadwal pemeliharaan (EC2 retirement) lintas Organizations + integrasi EventBridge', 'AWS Health organizational view, scheduled retirement alerts, EventBridge', '1'],
    ['Amazon Bedrock', 'Layanan AI generatif terkelola; pantau runtime metrics (InvocationLatency, Throttles, token) di CloudWatch + Model Invocation Logging ke S3/Logs', 'AI workload monitoring, Bedrock metrics, Model Invocation Logging', '1'],
    ['AWS CloudTrail', 'Log audit semua panggilan API & aktivitas manajemen di akun AWS (multi-Region trail ke S3 + Event history 90 hari)', 'who did what, API audit log, AccessDenied investigation', '1, 4'],
    ['AWS CloudTrail Lake', 'Data lake kueri SQL untuk event CloudTrail.', 'legacy CloudTrail SQL store, closed to new customers', '1, 4', { status: { type: 'maintenance', note: { en: 'Closed to new customers.', id: 'Tidak menerima pelanggan baru.' }, url: 'https://docs.aws.amazon.com/general/latest/gr/maintenance_services.html' } }],
    ['Amazon Managed Service for Prometheus (AMP)', 'Layanan monitoring metrik kompatibel Prometheus yang terkelola penuh untuk container (ECS/EKS)', 'Prometheus metrics, PromQL, EKS/ECS container monitoring', '1'],
    ['Amazon Managed Grafana', 'Visualisasi & dasbor interaktif terkelola untuk data dari CloudWatch, AMP, X-Ray, dan sumber lain', 'Grafana dashboards, visualize Prometheus & CloudWatch', '1'],
    ['AWS X-Ray', 'Distributed tracing untuk melacak permintaan lintas microservices dan menemukan sumber latensi', 'distributed tracing, service map, microservice latency', '1'],
    ['VPC Flow Logs', 'Catat metadata traffic IP (ACCEPT/REJECT, IP, port) di VPC/subnet/ENI; tidak merekam isi paket', 'traffic metadata, ACCEPT/REJECT, troubleshoot SG/NACL, no packet payload', '5'],
    ['ELB Access Logs', 'Catat detail request yang masuk ke load balancer (IP klien, latensi, kode status 5xx, target:port)', 'load balancer logs, 502/503/504 errors, backend latency', '5'],
    ['CloudFront Logs', 'Standard logs (S3) dan Real-Time logs untuk menganalisis cache hit/miss, status, dan latensi edge', 'CDN access logs, Cache Hit/Miss, edge troubleshooting', '5'],
    ['Container Logs', 'Pengumpulan log container ECS/EKS lewat driver awslogs, FireLens, atau CloudWatch Container Insights', 'ECS/EKS logs, FireLens, Container Insights', '1, 5'],
    ['CloudWatch Network Monitor', 'Pantau kesehatan koneksi hybrid (packet loss & RTT) antara on-premises (VPN/DX) dan VPC tanpa agen (kini disebut Network Synthetic Monitor)', 'hybrid network monitoring, packet loss, RTT, VPN/Direct Connect health, Network Synthetic Monitor', '5'],
    ['CloudWatch Network Flow Monitor', 'Agen ringan di EC2/EKS untuk memantau TCP retransmissions, RTT, top contributors ke S3/DynamoDB/lintas Region, serta status jaringan AWS', 'TCP retransmissions, EC2/EKS network flow visibility, AWS network health', '5'],
    ['CloudWatch Internet Monitor', 'Pantau ketersediaan & latensi internet publik/ISP per kota antara pengguna global dan workload AWS beserta saran optimasi', 'internet availability, ISP latency, edge-to-user monitoring, optimization suggestions', '5'],

    ['Notifications & events'],
    ['Amazon SNS', 'Pub/sub messaging untuk mengirim notifikasi alert alarm & fan-out event ke email, SMS, SQS, Lambda, HTTPS', 'alarm notifications, pub/sub, fan-out alerts', '1, 3'],
    ['AWS User Notifications', 'Pusat notifikasi terkelola lintas akun dan Region untuk merutekan alert AWS ke email, chat, dan mobile push', 'centralized AWS notifications, notification hub', '1'],
    ['Amazon EventBridge', 'Event bus serverless untuk merutekan event dengan rules, Input Transformer, retry policy, dan SQS DLQ', 'event-driven rules, Input Transformer, schedule, DLQ, remediation', '1, 3, 4'],
    ['Amazon S3 Event Notifications', 'Memicu Lambda, SQS, SNS, atau EventBridge otomatis saat objek dibuat, dihapus, atau direstorasi di S3', 'trigger on S3 upload/delete, object event automation', '3'],
    ['Amazon SQS', 'Message queue terkelola untuk decoupling workload asinkron, scaling berdasar antrean, dan Dead-Letter Queue (DLQ)', 'message queue, decouple, Dead-Letter Queue, buffer spikes', '1, 3'],
    ['Amazon SES', 'Layanan pengiriman email transaksional HTML dengan autentikasi DKIM/SPF dan pelacakan bounce/complaint ke SNS', 'transactional email, HTML branding, DKIM/SPF, bounces', '3'],
    ['AWS Step Functions', 'Orkestrasi workflow serverless stateful multi-langkah (jeda berjam-jam, retry/catch, branching)', 'workflow orchestration, state machine, multi-step automation', '3'],
    ['Amazon Data Firehose', 'Streaming ETL serverless untuk mengirim dan mengonversi log/data ke Parquet langsung di S3 secara near real-time', 'stream logs to S3, Parquet conversion, near real-time delivery', '1, 3, 5'],
    ['Amazon Athena', 'Query SQL serverless langsung di atas file log (CloudTrail, VPC Flow, ELB, CUR, Parquet) di S3', 'SQL query logs in S3, serverless analytics, ad-hoc log search', '1, 3, 4, 5'],

    ['Automation & deployment'],
    ['AWS Lambda', 'Fungsi serverless event-driven (timeout standar hingga 30 menit / 1.800 detik) untuk remediasi dan otomasi', 'serverless automation, auto-remediation, Throttles, ConcurrentExecutions', '1, 3, 4'],
    ['AWS Systems Manager', 'Pusat operasi armada: Session Manager, Run Command, Patch Manager, Maintenance Windows, State Manager, Parameter Store', 'Session Manager, Patch Manager, Maintenance Windows, Run Command, State Manager', '1, 3, 4'],
    ['Systems Manager Change Manager & Incident Manager', 'Fitur manajemen perubahan dan insiden lama di Systems Manager.', 'legacy SSM change/incident workflow, closed to new customers', '1, 3', { status: { type: 'maintenance', note: { en: 'Closed to new customers.', id: 'Tidak menerima pelanggan baru.' }, url: 'https://docs.aws.amazon.com/general/latest/gr/maintenance_services.html' } }],
    ['Systems Manager Automation Runbooks', 'Workflow operasional otomatis (AWS-owned vs custom) untuk perbaikan insiden, AMI, dan tugas berulang', 'AWS-owned runbooks, custom runbooks, automated remediation', '1, 3'],
    ['SSM Parameter Store', 'Penyimpanan hierarkis hemat/gratis standar untuk konfigurasi, parameter AMI publik AWS, dan SecureString', 'config hierarchy, public AMI parameter, SecureString, CloudWatch agent config', '1, 3, 4'],
    ['AWS CodeDeploy', 'Otomatisasi deployment aplikasi (rolling, blue/green, canary) ke EC2, ECS, Lambda, dan on-premises', 'rolling, blue/green, canary deployment, Canary10Percent15Minutes, auto-rollback', '3'],
    ['Amazon EC2 Image Builder', 'Pipeline otomatis untuk membangun, menguji validasi keamanan, hardening, dan mendistribusikan Golden AMI & container image ECR', 'golden AMI pipeline, hardened images, automated image validation', '3'],
    ['AWS CloudFormation', 'IaC native AWS: Change Sets, Drift Detection, DeletionPolicy, Stack Policies, CAPABILITY_NAMED_IAM, dan cfn-init/signal', 'IaC templates, Change Sets, Drift Detection, DeletionPolicy, Stack Policy', '3'],
    ['CloudFormation StackSets', 'Deploy dan update template CloudFormation ke banyak akun dan Region sekaligus dengan service-managed auto-deploy OU', 'multi-account multi-Region CloudFormation deployment, Organizations OU', '3'],
    ['AWS Cloud Development Kit (AWS CDK)', 'Definisikan infrastruktur AWS dengan Python/TypeScript/Java/Go lalu sintesis menjadi template CloudFormation', 'IaC in programming language, synthesizes to CloudFormation', '3'],
    ['Terraform', 'Alat IaC open-source pihak ketiga; simpan state di S3 remote backend terenkripsi/berversi + state locking + Git CI/CD', 'third-party IaC, HCL, S3 remote state locking, Git CI/CD', '3'],
    ['Git', 'Kontrol versi untuk template IaC, pull request review (terraform plan), dan pemicu deployment CI/CD', 'version control, IaC repository, GitOps, PR review', '3'],
    ['AWS Resource Access Manager (AWS RAM)', 'Bagikan subnet VPC, Transit Gateway, dan Resolver rules lintas akun AWS Organizations tanpa duplikasi', 'share subnets/TGW across accounts, avoid duplication', '3, 5'],
    ['AWS DevOps Agent', 'Agen operasional berbasis AI (kini disebut AWS Ops Agent di dokumentasi terbaru) yang mengorelasikan telemetri dan deployment untuk investigasi akar masalah & mitigasi', 'AI DevOps operations assistant, root cause analysis, AWS Ops Agent', '1, 3'],
    ['Kiro', 'IDE AI agentic dari AWS dengan alur spec-driven development untuk menyusun skrip remediasi, IaC, tes otomatis, dan review kode', 'AI IDE, spec-driven development, remediation scripts', '1'],

    ['Compute & containers'],
    ['Amazon EC2', 'Server virtual elastis dengan berbagai famili instance, enhanced networking (ENA), dan EBS optimization', 'virtual servers, instance sizing, ENA, compute troubleshooting', '1, 2, 3'],
    ['EC2 Placement Groups', 'Penempatan fisik EC2: Cluster (low latency HPC), Spread (maks 7 aktif per AZ), Partition (rack besar Hadoop/Kafka)', 'Cluster, Spread max 7 per AZ, Partition placement group', '1'],
    ['Elastic IP Addresses', 'Alamat IPv4 publik statis untuk NAT Gateway atau Network Load Balancer per AZ', 'static public IPv4, NAT Gateway IP, NLB static IP', '5'],
    ['Auto Scaling (EC2 Auto Scaling)', 'Skala kapasitas EC2 otomatis (Target Tracking, Step, Scheduled, Predictive), Warm Pools, Lifecycle Hooks, dan ELB health check', 'Target Tracking, Predictive, Warm Pools, Lifecycle Hooks, ELB health check', '2'],
    ['AWS Auto Scaling', 'Pengaturan rencana scaling terpusat lintas layanan (EC2, ECS, DynamoDB, Aurora) untuk performa & biaya', 'unified scaling plans across services', '2'],
    ['AWS Compute Optimizer', 'Rekomendasi rightsizing berbasis ML untuk EC2, Auto Scaling, EBS, ECS, dan Lambda dari metrik CloudWatch (termasuk memori agen)', 'ML rightsizing, over-provisioned/under-provisioned compute & EBS', '1'],
    ['Amazon ECR', 'Container image registry terkelola penuh yang terintegrasi dengan ECS, EKS, Image Builder, dan Inspector', 'container registry, Docker images, image scanning', '3, 4'],
    ['Amazon ECS', 'Orkestrasi container terkelola AWS (EC2 atau Fargate) dengan ECS Service Auto Scaling (ALBRequestCountPerTarget)', 'managed containers, Fargate, ALBRequestCountPerTarget, blue/green', '1, 2, 3'],
    ['Amazon EKS', 'Kubernetes terkelola penuh di AWS; terintegrasi dengan CloudWatch Agent, Container Insights, AMP, dan Network Flow Monitor', 'managed Kubernetes, pods, Prometheus monitoring, Container Insights', '1, 2, 3'],

    ['Storage'],
    ['Amazon EBS', 'Block storage EC2: gp3 (baseline 3.000 IOPS/125 MiB/s; maks 80.000 IOPS/2.000 MiB/s), io2 Block Express (<=256k IOPS), st1/sc1 non-boot', 'gp3 vs gp2 BurstBalance, 80000 IOPS, io2 Block Express, st1/sc1 non-boot', '1, 2'],
    ['Amazon S3', 'Object storage (~3.500 PUT & 5.500 GET/dtk per prefix), Versioning, Object Lock, Bucket Keys, Event Notifications, dan Lifecycle', 'object storage, prefix throughput, versioning, Bucket Keys, OAC, lifecycle', '1, 2, 3, 4'],
    ['AWS DataSync', 'Transfer data online cepat & terotomatisasi dengan jadwal, batas bandwidth, dan cek integritas antara NFS/SMB lokal dan S3/EFS/FSx', 'automated online data migration, bandwidth throttling, checksum', '1'],
    ['S3 Transfer Acceleration', 'Percepat upload/download jarak jauh ke S3 memakai jaringan CloudFront Edge Locations', 'fast long-distance S3 upload via edge locations', '1'],
    ['Multipart Uploads', 'Pecah file besar (disarankan > 100 MB) untuk upload paralel ke S3 agar lebih cepat dan tahan putus koneksi', 'upload > 100 MB, parallel parts, resume failed upload', '1'],
    ['S3 Lifecycle Policies', 'Aturan otomatis memindahkan objek S3 ke kelas lebih murah (IA/Glacier) atau menghapus objek & multipart tak selesai', 'auto-tier storage class, expire old objects, abort incomplete multipart', '1'],
    ['Amazon EFS', 'File storage POSIX NFS multi-AZ elastis untuk Linux; mendukung lifecycle ke IA/Archive dan mode Elastic throughput', 'shared Linux NFS, multi-AZ, EFS lifecycle, Elastic throughput', '1, 2'],
    ['Amazon FSx', 'File system terkelola in-scope: Windows File Server (SMB + Shadow Copies), Lustre (HPC/ML + sinkronisasi S3), dan NetApp ONTAP', 'Windows SMB Shadow Copies, Lustre HPC S3 sync, NetApp ONTAP', '1, 2'],
    ['Amazon S3 Files', 'Shared POSIX file system (dibangun di atas EFS) yang menghubungkan EC2, ECS, EKS, dan Lambda langsung ke data bucket S3 tanpa menyalin data', 'file interface over S3, shared POSIX access to S3 bucket', '1'],
    ['AWS Storage Gateway', 'Jembatan storage hybrid dengan cache lokal on-premises: S3 File Gateway (SMB/NFS ke S3), Volume Gateway (iSCSI), dan Tape Gateway', 'hybrid storage cache, S3 File Gateway, Volume/Tape Gateway', '1, 2'],
    ['AWS Backup', 'Manajemen backup terpusat berbasis tag: Backup Plans, Vault Lock Compliance (WORM), serta copy lintas Region dan lintas akun', 'centralized backup, Vault Lock Compliance WORM, cross-account copy', '2'],

    ['Database'],
    ['Amazon RDS', 'Database relasional terkelola (Multi-AZ untuk HA, Read Replicas untuk beban baca, automated backups & PITR ke instance baru)', 'managed SQL, Multi-AZ vs Read Replica, PITR, Storage Auto Scaling', '1, 2'],
    ['Amazon RDS Performance Insights', 'Analisis DB Load, wait events, dan top SQL; fitur konsol mandiri sudah dimigrasikan AWS ke Amazon CloudWatch Database Insights (tetap muncul dengan nama ini di panduan ujian)', 'DB wait events, slow SQL analysis, CloudWatch Database Insights', '1', { status: { type: 'shutdown', date: '2026-07-31', note: { en: 'Migrated to CloudWatch Database Insights.', id: 'Dimigrasikan ke CloudWatch Database Insights.' }, url: 'https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/Database-Insights.html' } }],
    ['RDS Proxy', 'Connection pool terkelola untuk RDS/Aurora; cegah max_connections habis dari Lambda dan percepat failover Multi-AZ', 'connection pooling, serverless Lambda DB connections, faster failover', '1, 2'],
    ['Amazon Aurora', 'Database relasional cloud-native kompatibel MySQL/PostgreSQL (6 salinan di 3 AZ, Aurora Auto Scaling, Global DB)', 'high-throughput SQL, 6 copies 3 AZs, Aurora Replicas, Global Database', '2'],
    ['Amazon Aurora Serverless v2', 'Kapasitas Aurora (ACU) yang naik-turun halus otomatis dalam detik untuk beban fluktuatif/tak terduga', 'instant granular DB scaling, variable/intermittent SQL workload', '2'],
    ['Amazon DynamoDB', 'NoSQL serverless: On-Demand (lonjakan tak terduga) vs Provisioned + Auto Scaling, PITR (ke tabel baru) & Global Tables', 'On-Demand vs Provisioned, Auto Scaling, PITR, NoSQL throttling', '2'],
    ['Amazon DynamoDB Accelerator (DAX)', 'Cache in-memory terkelola khusus baca DynamoDB untuk latensi mikrodetik tanpa ubah logika SDK', 'DynamoDB read cache, microsecond latency, API-compatible', '2'],
    ['Amazon ElastiCache', 'Cache in-memory terkelola (Valkey, Redis OSS, Memcached) untuk offload baca database & simpan sesi web stateless', 'in-memory cache, Valkey/Redis/Memcached, offload DB reads', '2'],
    ['Point-in-Time Restore (PITR)', 'Pemulihan database RDS, Aurora, atau DynamoDB ke detik tertentu; selalu membuat DB instance atau tabel baru', 'restore to exact second, new instance/table, recover DROP TABLE', '2'],
    ['Multi-AZ Deployments', 'Replikasi sinkron ke standby di Availability Zone berbeda untuk High Availability dan failover DNS otomatis', 'synchronous replication, automatic failover, High Availability', '2'],

    ['Reliability'],
    ['Elastic Load Balancing (ELB)', 'ALB (L7 HTTP/S), NLB (L4 TCP/UDP, static IP/AZ, cross-zone default mati), GWLB; health check & integrasi ASG', 'ALB/NLB/GWLB, target group health checks, NLB cross-zone', '2, 5'],
    ['Amazon Route 53', 'DNS terkelola, health checks (endpoint/calculated/CloudWatch), 8 kebijakan routing, Resolver & Query Logging, Alias apex', 'DNS routing policies, health checks, Resolver inbound/outbound, Alias', '2, 5'],
    ['Amazon Application Recovery Controller (ARC)', 'Zonal Shift, Zonal Autoshift (isolasi AZ gray failure), dan Routing Control (failover lintas Region)', 'zonal shift, zonal autoshift, routing control, gray failure', '2'],
    ['ARC Readiness Check', 'Fitur pemeriksaan kesiapan failover lama di Application Recovery Controller.', 'legacy ARC readiness check, closed to new customers', '2', { status: { type: 'maintenance', note: { en: 'Closed to new customers.', id: 'Tidak menerima pelanggan baru.' }, url: 'https://docs.aws.amazon.com/general/latest/gr/maintenance_services.html' } }],

    ['Security & governance'],
    ['AWS IAM', 'Users, Groups, Roles (kredensial sementara), account password policy (khusus IAM user akun itu), resource policies, dan policy conditions', 'least privilege, IAM Roles, password policy scope, Explicit Deny', '4'],
    ['Multi-Factor Authentication (MFA)', 'Lapisan verifikasi kedua untuk akun root, user IAM, dan perlindungan S3 MFA Delete', 'MFA enforcement, root protection, MFA Delete', '4'],
    ['Federated Identity', 'Login ke AWS memakai identitas korporat (SAML 2.0 / OIDC) tanpa IAM user permanen', 'SAML 2.0, OIDC, temporary federated credentials', '4'],
    ['IAM Access Analyzer', 'Deteksi berkelanjutan akses eksternal/publik pada resource policy dan identifikasi izin IAM tak terpakai', 'external access findings, unused permissions, policy validation', '4'],
    ['IAM Policy Simulator', 'Uji dan debug baris Allow/Deny IAM policy secara aman tanpa memanggil API produksi', 'test IAM permissions safely, troubleshoot AccessDenied', '4'],
    ['AWS IAM Identity Center', 'Single Sign-On (SSO) terpusat untuk mengelola akses karyawan lintas banyak akun AWS Organizations dengan Permission Sets', 'centralized SSO, multi-account permission sets, SAML 2.0 IdP', '4'],
    ['AWS Organizations', 'Kelola banyak akun AWS terpusat: OU, Consolidated Billing, integrasi StackSets, AWS Health, dan SCP', 'multi-account governance, OUs, centralized management', '3, 4'],
    ['Service Control Policies (SCPs)', 'Guardrail batas maksimum izin di Organizations; tidak pernah memberi izin dan tidak memengaruhi management account', 'permission guardrails, never grants permissions, skips management account, NotAction', '4'],
    ['AWS Control Tower', 'Landing zone multi-akun siap pakai dengan Account Factory, Log Archive/Audit, dan guardrails preventif/detektif', 'landing zone, Account Factory, preventative & detective guardrails', '4'],
    ['AWS Trusted Advisor', 'Pemeriksaan best practice (keamanan, biaya, performa, kuota) yang dapat dihubungkan ke EventBridge untuk remediasi otomatis', 'security checks, open ports, EventBridge remediation, service quotas', '1, 4'],
    ['AWS Config', 'Catat riwayat konfigurasi resource, evaluasi aturan kepatuhan, serta deploy Conformance Packs + auto-remediation lintas Org', 'configuration compliance, conformance packs, auto-remediation', '4'],
    ['Data Classification Scheme', 'Kerangka pelabelan dan perlindungan tingkat sensitivitas data (tagging, enkripsi, Block Public Access, penemuan PII)', 'classify sensitive data, tagging policy, data protection tiers', '4'],
    ['AWS KMS', 'Kelola enkripsi at rest; rotasi otomatis customer managed KMS key simetris bersifat opsional (90-2.560 hari, default 365 hari) dengan ARN tetap', 'encryption at rest, customer managed KMS key, Key Policy, S3 Bucket Keys', '4'],
    ['AWS Certificate Manager (ACM)', 'Sertifikat SSL/TLS terkelola (validasi DNS untuk auto-renew); sertifikat untuk CloudFront wajib di Region us-east-1', 'TLS/HTTPS certificates, DNS validation, us-east-1 for CloudFront', '4, 5'],
    ['AWS Secrets Manager', 'Simpan dan rotasi otomatis password database (strategi alternating-users untuk zero downtime) serta rahasia aplikasi', 'auto-rotate DB secrets, alternating-users, encrypted credentials', '3, 4'],
    ['AWS Security Hub', 'Agregasi terpusat temuan GuardDuty, Inspector, Macie, dan Config ke format ASFF; pemeriksaan standar FSBP/CIS kini bernama Security Hub CSPM', 'centralized security findings, ASFF, FSBP, automated remediation', '4'],
    ['Amazon GuardDuty', 'Deteksi ancaman berbasis ML tanpa agen OS dari CloudTrail, VPC Flow Logs, DNS logs, S3, dan EKS', 'threat detection, crypto mining, C2, compromised credentials/EC2', '4'],
    ['Amazon Inspector', 'Pemindaian kerentanan software (CVE) dan eksposur jaringan berkelanjutan di EC2, ECR, dan Lambda', 'CVE vulnerability scan, network reachability, ECR/Lambda scan', '4'],
    ['Amazon Macie', 'Temukan dan klasifikasikan data sensitif/PII di Amazon S3 secara otomatis menggunakan ML dan custom identifiers', 'discover PII in S3, sensitive data classification', '4'],
    ['AWS Security Agent', 'Agen keamanan AI proaktif (kini bagian dari AWS Continuum) untuk review desain/kode, threat modeling, dan penetration testing on-demand', 'AI security reviews, threat modeling, penetration testing, AWS Continuum', '4'],

    ['Networking'],
    ['Amazon VPC', 'Jaringan virtual terisolasi milikmu di AWS dengan CIDR, subnet, route table, dan gateway', 'isolated virtual network, CIDR planning, VPC architecture', '5'],
    ['Subnets', 'Segmen IP di satu AZ (AWS cadangkan 5 IP per subnet; CIDR tidak bisa resize in-place)', 'public vs private subnet, IP exhaustion, /28 11 usable IPs', '3, 5'],
    ['Route Tables', 'Aturan arah paket jaringan dari subnet menuju IGW, NAT Gateway, VPC Peering, Transit Gateway, atau Endpoint', 'routing rules, asymmetric routing, missing route troubleshooting', '5'],
    ['Network ACLs (NACLs)', 'Firewall level subnet yang stateless (wajib aturan outbound ephemeral ports 1024-65535), mendukung Allow & explicit Deny bernomor', 'stateless subnet firewall, explicit Deny IP, ephemeral ports', '5'],
    ['Security Groups', 'Firewall level ENI/instance yang stateful (return traffic otomatis lolos) dan hanya mendukung aturan Allow', 'stateful instance firewall, allow-only, SG referencing SG', '5'],
    ['NAT Gateways', 'Akses keluar internet IPv4 dari private subnet; pasang 1 per AZ untuk HA dan menghilangkan biaya cross-AZ data transfer', 'outbound IPv4 from private subnet, NAT per AZ, cross-AZ cost', '5'],
    ['Internet Gateway (IGW)', 'Gerbang horizontal terkelola yang menghubungkan public subnet VPC ke internet publik (IPv4 & IPv6)', 'public internet connectivity, 0.0.0.0/0 route for public subnet', '5'],
    ['Egress-Only Internet Gateway', 'Gerbang khusus IPv6 agar instance di private subnet bisa keluar internet (::/0) tanpa menerima koneksi masuk dari luar', 'IPv6 outbound-only, IPv6 only, private subnet IPv6 egress', '5'],
    ['Amazon VPC IP Address Manager (IPAM)', 'Merencanakan, mengalokasikan, memantau, dan mengaudit pool CIDR IPv4/IPv6 lintas akun dan Region agar tidak bertabrakan', 'IP address planning, prevent overlapping CIDRs, IPAM pools', '5'],
    ['VPC Endpoints', 'Koneksi privat ke layanan AWS tanpa internet: Gateway (S3/DynamoDB, gratis per jam & per GB) & Interface (PrivateLink)', 'Gateway Endpoint S3/DynamoDB, Interface Endpoint, avoid NAT cost', '5'],
    ['AWS PrivateLink', 'Ekspos layanan secara privat dan satu arah lintas VPC lewat NLB Endpoint Service + Interface Endpoint walau CIDR bertabrakan', 'private service exposure, overlapping CIDR allowed, Interface Endpoint', '5'],
    ['VPC Peering', 'Koneksi jaringan privat langsung 1-ke-1 antar dua VPC (non-transitif, CIDR tidak boleh bertabrakan)', '1-to-1 VPC connection, non-transitive, no overlapping CIDR', '5'],
    ['AWS Transit Gateway', 'Hub jaringan regional terpusat untuk menghubungkan puluhan VPC, VPN, dan Direct Connect dengan rute transitif', 'central hub-and-spoke, connect many VPCs & on-prem', '5'],
    ['AWS Site-to-Site VPN', 'Terowongan IPsec terenkripsi antara jaringan on-premises dan VPC/Transit Gateway lewat internet publik', 'IPsec hybrid tunnel, BGP/static routing, quick hybrid link', '5'],
    ['AWS Client VPN', 'Layanan VPN berbasis OpenVPN terkelola agar pengguna remote dapat mengakses resource AWS dan on-premises', 'remote workforce VPN, OpenVPN, mutual/AD auth', '5'],
    ['AWS Direct Connect', 'Koneksi fiber optik privat khusus dari on-premises ke AWS dengan bandwidth konsisten dan latensi rendah', 'dedicated private link, BGP, consistent bandwidth, hybrid', '5'],
    ['Hybrid & Private Connectivity', 'Integrasi jaringan on-premises dengan AWS (Direct Connect, Site-to-Site VPN, Transit Gateway, PrivateLink)', 'Direct Connect, VPN failover, private hybrid architecture', '5'],
    ['VPC Reachability Analyzer', 'Alat diagnostik statis untuk melacak jalur antar dua endpoint VPC/TGW tanpa mengirim paket dan menunjuk SG/NACL/rute pemblokir', 'path analysis without packets, find blocking SG/NACL/route', '5'],
    ['Route 53 Resolver DNS Firewall', 'Memfilter dan memblokir query DNS keluar dari VPC ke domain berbahaya atau tidak diizinkan', 'block malicious outbound DNS, DNS exfiltration protection', '5'],
    ['AWS WAF', 'Web Application Firewall Layer 7 (CloudFront, ALB, API Gateway) untuk blokir SQLi, XSS, bot, dan rate limiting', 'Layer 7 HTTP firewall, SQLi/XSS, rate-based rules, WAF logs', '4, 5'],
    ['AWS Shield', 'Proteksi DDoS terkelola: Standard (gratis otomatis) dan Advanced (proteksi lanjutan, 24/7 SRT, cost protection)', 'DDoS mitigation, Shield Standard vs Advanced', '4, 5'],
    ['AWS Network Firewall', 'Firewall jaringan stateful & IDS/IPS Suricata terkelola di tingkat VPC untuk inspeksi paket mendalam', 'VPC-level stateful firewall, Suricata rules, deep packet inspection', '5'],
    ['Amazon CloudFront', 'CDN global: Cache Policy vs Origin Request Policy, Invalidation vs nama file berversi, OAC ke S3 SSE-KMS, ACM us-east-1', 'CDN, cache policy, origin request policy, invalidation, OAC', '2, 4, 5'],
    ['AWS Global Accelerator', '2 IP Anycast statis global lewat backbone AWS untuk trafik TCP/UDP non-HTTP & failover cepat tanpa jeda TTL DNS', 'static anycast IPs, TCP/UDP performance, instant regional failover', '5'],

    ['Cost'],
    ['AWS Cost and Usage Reports (CUR)', 'Laporan tagihan dan pemakaian paling rinci yang dikirim ke S3 untuk dianalisis mendalam dengan Athena', 'most granular billing data, S3 export, Athena cost analysis', '1, 5'],
    ['AWS Cost Explorer', 'Visualisasi tren biaya & pemakaian, analisis biaya transfer/NAT/storage, serta rekomendasi Savings Plans/RI', 'cost trends, filter by tag/service, identify data transfer spikes', '1, 5'],
    ['Savings Plans', 'Komitmen pemakaian fleksibel ($/jam 1 atau 3 tahun) untuk diskon besar pada EC2, Fargate, dan Lambda', 'flexible compute discount, Compute vs EC2 Instance Savings Plans', '1']
  ],
  resources: [
    { id: 'soa-res-01', type: 'Resmi', title: 'Panduan ujian SOA-C03', tasks: 'Semua bab', why: 'Cek format soal, bobot lima domain, dan skor kelulusan resmi CloudOps Engineer.', url: 'https://docs.aws.amazon.com/aws-certification/latest/sysops-administrator-associate-03/sysops-administrator-associate-03.html' },
    { id: 'soa-res-02', type: 'Resmi', title: 'Layanan dalam cakupan SOA-C03', tasks: 'Semua bab', why: 'Cocokkan daftar layanan in-scope terbaru termasuk Bedrock, Kiro, DevOps Agent, dan Security Agent.', url: 'https://docs.aws.amazon.com/aws-certification/latest/sysops-administrator-associate-03/soa-03-in-scope-services.html' },
    { id: 'soa-res-03', type: 'Latihan', title: 'AWS Skill Builder · bagian gratis', tasks: 'Semua bab', why: 'Masuk dengan akun gratis dan pilih Official Practice Question Set yang gratis. Lewati paket latihan berbayar.', url: 'https://skillbuilder.aws/category/exam-prep/cloudops-engineer-associate-SOA-C03' },
    { id: 'soa-res-04', type: 'Dokumentasi', title: 'Amazon CloudWatch User Guide', tasks: '1.1, 1.2', why: 'Pahami agen CloudWatch, metric filter, composite alarm, dan cross-account observability.', url: 'https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/WhatIsCloudWatch.html' },
    { id: 'soa-res-05', type: 'Dokumentasi', title: 'AWS Systems Manager Automation', tasks: '1.2, 3.2', why: 'Bedakan AWS-owned runbooks dengan custom runbooks untuk remediasi operasional otomatis.', url: 'https://docs.aws.amazon.com/systems-manager/latest/userguide/systems-manager-automation.html' },
    { id: 'soa-res-06', type: 'Dokumentasi', title: 'AWS DevOps Agent (AWS Ops Agent)', tasks: '1.2, 3.2', why: 'Pelajari peran agen AI operasional untuk investigasi akar masalah dan saran mitigasi insiden.', url: 'https://docs.aws.amazon.com/devopsagent/latest/userguide/about-aws-devops-agent.html' },
    { id: 'soa-res-07', type: 'Dokumentasi', title: 'Kiro Documentation', tasks: '1.2', why: 'Kenali kapabilitas tingkat tinggi IDE AI agentic berbasis spesifikasi dari AWS.', url: 'https://kiro.dev/docs/' },
    { id: 'soa-res-08', type: 'Dokumentasi', title: 'Amazon S3 Files', tasks: '1.3', why: 'Pahami cara S3 Files menyajikan bucket S3 langsung sebagai shared POSIX file system tanpa menyalin data.', url: 'https://docs.aws.amazon.com/AmazonS3/latest/userguide/s3-files.html' },
    { id: 'soa-res-09', type: 'Dokumentasi', title: 'CloudWatch Database Insights', tasks: '1.3', why: 'Lihat transisi dari RDS Performance Insights ke CloudWatch Database Insights untuk analisis wait events & SQL.', url: 'https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/Database-Insights.html' },
    { id: 'soa-res-10', type: 'Dokumentasi', title: 'EC2 Auto Scaling Lifecycle Hooks', tasks: '2.1', why: 'Pelajari cara menahan instance saat launch atau terminate agar skrip log/konfigurasi selesai lebih dulu.', url: 'https://docs.aws.amazon.com/autoscaling/ec2/userguide/lifecycle-hooks.html' },
    { id: 'soa-res-11', type: 'Whitepaper', title: 'Disaster Recovery di AWS', tasks: '2.3', why: 'Bandingkan Backup & Restore, Pilot Light, Warm Standby, dan Active/Active berdasarkan RTO, RPO, dan biaya.', url: 'https://docs.aws.amazon.com/whitepapers/latest/disaster-recovery-workloads-on-aws/disaster-recovery-options-in-the-cloud.html' },
    { id: 'soa-res-12', type: 'Dokumentasi', title: 'CloudFormation Troubleshooting & StackSets', tasks: '3.1', why: 'Pelajari penanganan UPDATE_ROLLBACK_FAILED, CAPABILITY_NAMED_IAM, serta deploy lintas akun dengan StackSets.', url: 'https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/troubleshooting.html' },
    { id: 'soa-res-13', type: 'Dokumentasi', title: 'AWS CloudFormation StackSets', tasks: '3.1', why: 'Pahami service-managed permissions dan automatic deployment untuk OU AWS Organizations.', url: 'https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/what-is-cfnstacksets.html' },
    { id: 'soa-res-14', type: 'Dokumentasi', title: 'AWS Config Conformance Packs', tasks: '4.1', why: 'Bungkus kumpulan aturan compliance dan aksi remediasi otomatis untuk seluruh organisasi.', url: 'https://docs.aws.amazon.com/config/latest/developerguide/conformance-packs.html' },
    { id: 'soa-res-15', type: 'Dokumentasi', title: 'AWS Security Agent (AWS Continuum)', tasks: '4.2', why: 'Pahami peran agen AI untuk security review desain/kode, threat modeling, dan penetration testing on-demand.', url: 'https://docs.aws.amazon.com/securityagent/latest/userguide/what-is.html' },
    { id: 'soa-res-16', type: 'Dokumentasi', title: 'VPC Reachability Analyzer & Network Flow Monitor', tasks: '5.3', why: 'Bedakan analisis jalur statis tanpa paket dengan pemantauan aliran TCP EC2/EKS hampir real-time.', url: 'https://docs.aws.amazon.com/vpc/latest/reachability/what-is-reachability-analyzer.html' },
    { id: 'soa-res-17', type: 'Resmi', title: 'Well-Architected: Operational Excellence & Reliability', tasks: 'Semua bab', why: 'Tinjau prinsip otomasi, pemulihan kegagalan, dan keandalan operasional CloudOps.', url: 'https://docs.aws.amazon.com/wellarchitected/latest/framework/operational-excellence.html' },
    { id: 'soa-res-18', type: 'Resmi', title: 'Perubahan status layanan AWS', tasks: 'Semua bab', why: 'Cek daftar layanan maintenance, sunset, dan full shutdown agar tidak memilih layanan yang ditutup.', url: 'https://docs.aws.amazon.com/general/latest/gr/service-lifecycle.html' }
  ],
  questions: []
};
