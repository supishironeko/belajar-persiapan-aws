/* AWS Certified CloudOps Engineer - Associate (SOA-C03) - Original Bilingual Practice Question Bank */
window.SOA_QUESTIONS = [
  // ===================== DOMAIN 1: Monitoring, Logging, Analysis, Remediation, and Performance Optimization =====================
  {
    id: 'soa-d1-01',
    domain: 1,
    task: '1.1',
    source: 'https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/Install-CloudWatch-Agent.html',
    q: {
      en: 'A CloudOps engineer manages 80 Amazon EC2 Linux instances in an Auto Scaling group and needs to track guest OS memory usage, disk space, and application logs centrally in Amazon CloudWatch. Which approach has the LEAST operational overhead?',
      id: 'Seorang CloudOps engineer mengelola 80 instance Amazon EC2 Linux dalam satu Auto Scaling group dan perlu memantau pemakaian memori OS, ruang disk, serta log aplikasi secara terpusat di Amazon CloudWatch. Pendekatan mana yang punya beban operasional PALING kecil?'
    },
    options: [
      { en: 'Bake the CloudWatch agent into the AMI, store its config in SSM Parameter Store, and attach an IAM role.', id: 'Pasang CloudWatch agent di AMI, simpan konfigurasinya di SSM Parameter Store, lalu tempelkan IAM role.' },
      { en: 'Enable CloudWatch detailed monitoring on the launch template and review OS memory and disk charts in the EC2 console.', id: 'Aktifkan CloudWatch detailed monitoring pada launch template lalu tinjau grafik memori dan disk OS di konsol EC2.' },
      { en: 'Run custom cron scripts on every EC2 instance calling PutMetricData and PutLogEvents using an IAM instance role.', id: 'Jalankan skrip cron kustom di setiap instance EC2 yang memanggil PutMetricData dan PutLogEvents lewat IAM instance role.' },
      { en: 'Use AWS Systems Manager Inventory and EC2 status checks to publish OS memory, disk, and application log metrics.', id: 'Gunakan AWS Systems Manager Inventory dan EC2 status checks untuk mengirim metrik memori OS, disk, dan log aplikasi.' }
    ],
    answer: 0,
    why: {
      en: 'Guest OS memory, disk utilization, and local log files are invisible to the EC2 hypervisor. Baking the unified CloudWatch agent into the AMI, storing its JSON config centrally in Systems Manager Parameter Store, and attaching an IAM role with CloudWatchAgentServerPolicy keeps Auto Scaling instances consistent automatically.',
      id: 'Memori OS, ruang disk, dan file log lokal tidak terlihat oleh hypervisor EC2. Memasang CloudWatch agent di AMI, menyimpan konfigurasinya di Systems Manager Parameter Store, dan memasang IAM role dengan CloudWatchAgentServerPolicy menjaga seluruh armada Auto Scaling tetap seragam otomatis.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'Detailed monitoring only reduces default hypervisor metric intervals from 5 minutes to 1 minute; it never reports guest OS memory, disk space, or application logs.', id: 'Detailed monitoring hanya mempercepat interval metrik hypervisor dari 5 menit ke 1 menit, tetap tidak mengumpulkan memori OS, ruang disk, atau log aplikasi.' },
      { en: 'Custom cron scripts require ongoing script maintenance and error handling across 80 instances, violating the least operational overhead requirement.', id: 'Skrip cron kustom butuh pemeliharaan dan penanganan error berkelanjutan di 80 instance, melanggar syarat beban operasional paling kecil.' },
      { en: 'SSM Inventory collects software and patch metadata, and EC2 status checks verify host reachability; neither collects live OS memory, disk metrics, or application logs.', id: 'SSM Inventory mengumpulkan metadata software/patch dan EC2 status checks mengecek kondisi host, bukan mengirim metrik memori, disk, atau log aplikasi.' }
    ],
    keywords: [
      ['guest OS memory usage, disk space', 'memori OS, ruang disk', 'Metrik level OS wajib pakai CloudWatch agent'],
      ['Auto Scaling group', 'Auto Scaling group', 'Simpan config agen di SSM Parameter Store agar seragam']
    ],
    tip: {
      en: 'EC2 memory, disk, and local logs at scale -> CloudWatch agent + config in SSM Parameter Store + IAM role.',
      id: 'Metrik memori, disk, dan log lokal EC2 skala besar -> CloudWatch agent + config di SSM Parameter Store + IAM role.'
    }
  },
  {
    id: 'soa-d1-02',
    domain: 1,
    task: '1.1',
    source: 'https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/Create_Composite_Alarm.html',
    q: {
      en: 'An operations team receives separate pages whenever high CPU and ALB 5XX alarms fire during the same outage. A CloudOps engineer wants a single Amazon SNS alert only when both alarms are in ALARM state, and also wants to reboot the affected EC2 instance automatically. Which CloudWatch configuration meets both requirements?',
      id: 'Tim operasi menerima banyak alert terpisah setiap kali alarm CPU tinggi dan alarm ALB 5XX menyala saat gangguan yang sama. Seorang CloudOps engineer ingin satu notifikasi Amazon SNS hanya saat kedua alarm sama-sama ALARM, sekaligus me-reboot instance EC2 terdampak secara otomatis. Konfigurasi CloudWatch mana yang memenuhi kedua syarat ini?'
    },
    options: [
      { en: 'Create a CloudWatch composite alarm with an SNS notification action and a direct EC2 reboot alarm action.', id: 'Buat CloudWatch composite alarm dengan aksi notifikasi SNS dan aksi reboot EC2 langsung pada alarm.' },
      { en: 'Create a CloudWatch composite alarm that notifies SNS and invokes a Lambda action to reboot the EC2 host.', id: 'Buat CloudWatch composite alarm yang mengirim notifikasi SNS dan memanggil aksi Lambda untuk me-reboot EC2.' },
      { en: 'Attach a direct EC2 reboot action to the CPU alarm and an SNS notification action to the ALB 5XX alarm separately.', id: 'Pasang aksi reboot EC2 langsung di alarm CPU dan aksi notifikasi SNS di alarm ALB 5XX secara terpisah.' },
      { en: 'Enable CloudWatch Anomaly Detection on both metric alarms and attach direct EC2 reboot actions to each alarm.', id: 'Aktifkan CloudWatch Anomaly Detection di kedua alarm metrik lalu pasang aksi reboot EC2 langsung pada masing-masing alarm.' }
    ],
    answer: 1,
    why: {
      en: 'CloudWatch composite alarms combine child alarm states with Boolean logic (AND/OR/NOT) to fire only when both conditions are met. Composite alarms support Amazon SNS notifications, AWS Lambda actions, and Systems Manager OpsItems, but they do not support direct EC2 or Auto Scaling actions. Invoking a Lambda action from the composite alarm (or routing its state change through EventBridge) reboots the EC2 instance automatically.',
      id: 'CloudWatch composite alarm menggabungkan status alarm anak dengan logika AND/OR/NOT agar menyala hanya saat kedua syarat terpenuhi. Aksi bawaannya mencakup notifikasi SNS, AWS Lambda, dan Systems Manager OpsItems, tetapi tidak mendukung aksi EC2 atau Auto Scaling langsung. Memanggil aksi Lambda dari composite alarm (atau merutekan lewat EventBridge) me-reboot instance EC2 otomatis.'
    },
    wrong: [
      { en: 'Only standard metric alarms support native EC2 reboot, stop, terminate, or recover actions; composite alarms cannot run direct EC2 actions.', id: 'Hanya standard metric alarm yang mendukung aksi EC2 langsung; composite alarm tidak mendukung aksi reboot EC2 langsung.' },
      { en: '', id: '' },
      { en: 'Keeping separate actions fails the requirement to alert and reboot only when both alarms are in ALARM state together.', id: 'Memisahkan aksi melanggar syarat untuk memberi alert dan reboot hanya ketika kedua alarm sama-sama ALARM.' },
      { en: 'Anomaly Detection replaces static thresholds on individual alarms but still does not combine both alarms with AND logic.', id: 'Anomaly Detection mengganti ambang statis tiap alarm tetapi tetap tidak menggabungkan kedua alarm dengan logika AND.' }
    ],
    keywords: [
      ['both alarms are in ALARM state', 'kedua alarm sama-sama ALARM', 'Gabungkan dengan CloudWatch Composite Alarm'],
      ['reboot the affected EC2 instance', 'me-reboot instance EC2 terdampak', 'Composite alarm tidak punya aksi EC2 langsung']
    ],
    tip: {
      en: 'Composite alarms support SNS, Lambda, and SSM OpsItems, but not direct EC2 or Auto Scaling actions.',
      id: 'Composite alarm mendukung SNS, Lambda, dan SSM OpsItems, tetapi bukan aksi EC2 atau Auto Scaling langsung.'
    }
  },
  {
    id: 'soa-d1-03',
    domain: 1,
    task: '1.1',
    source: 'https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch-Unified-Cross-Account.html',
    q: {
      en: 'An enterprise operates production workloads across 12 AWS accounts in three AWS Regions. The operations center needs one central view in a dedicated monitoring account showing live operational metrics, logs, and alarm states from all 12 accounts without exporting log data to Amazon S3. Which solution requires the LEAST operational overhead?',
      id: 'Sebuah perusahaan menjalankan workload produksi di 12 akun AWS pada tiga AWS Region. Pusat operasi butuh satu tampilan terpusat di akun monitoring khusus yang menampilkan metrik operasional, log, dan status alarm secara live dari 12 akun tanpa mengekspor log ke Amazon S3. Solusi mana yang punya beban operasional PALING kecil?'
    },
    options: [
      { en: 'Deploy a scheduled Lambda function in every account to copy metrics each minute into a central Amazon DynamoDB table.', id: 'Deploy fungsi Lambda terjadwal di tiap akun untuk menyalin metrik setiap menit ke tabel Amazon DynamoDB pusat.' },
      { en: 'Create cross-account IAM roles so operators switch roles in the CloudWatch console to inspect each account separately.', id: 'Buat IAM role lintas akun agar operator bisa switch role di konsol CloudWatch untuk memeriksa tiap akun terpisah.' },
      { en: 'Enable CloudWatch cross-account observability linking the 12 sources, then build a cross-Region CloudWatch dashboard.', id: 'Aktifkan CloudWatch cross-account observability untuk menautkan 12 akun sumber, lalu buat dasbor CloudWatch lintas Region.' },
      { en: 'Stream every log group through Amazon Data Firehose to Amazon S3 and query the archive every 5 minutes with Amazon Athena.', id: 'Alirkan setiap log group lewat Amazon Data Firehose ke Amazon S3 lalu kueri arsipnya tiap 5 menit dengan Amazon Athena.' }
    ],
    answer: 2,
    why: {
      en: 'CloudWatch cross-account observability (managed by Observability Access Manager) links source accounts to a central monitoring account natively, letting teams view metrics, logs, traces, and alarms in one cross-account, cross-Region CloudWatch dashboard without duplicating or exporting data.',
      id: 'CloudWatch cross-account observability (melalui Observability Access Manager) menautkan akun sumber ke satu akun monitoring secara native. Tim bisa melihat metrik, log, trace, dan alarm dalam satu dasbor lintas akun dan lintas Region tanpa menyalin atau mengekspor data.'
    },
    wrong: [
      { en: 'Custom Lambda polling and DynamoDB storage add code maintenance, latency, and unnecessary storage cost.', id: 'Polling Lambda kustom dan tabel DynamoDB menambah beban kode, latensi, serta biaya penyimpanan.' },
      { en: 'Switching IAM roles lets operators inspect one account at a time instead of providing one unified central view across all 12 accounts.', id: 'Switch role IAM hanya menampilkan satu akun dalam satu waktu, tidak memberi satu tampilan terpusat untuk ke-12 akun sekaligus.' },
      { en: '', id: '' },
      { en: 'Exporting logs to S3 violates the no-S3-export constraint and does not display live CloudWatch alarm states.', id: 'Mengekspor log ke S3 melanggar syarat tanpa ekspor ke S3 dan tidak menampilkan status alarm live.' }
    ],
    keywords: [
      ['12 AWS accounts in three AWS Regions', '12 akun AWS pada tiga AWS Region', 'Gunakan CloudWatch cross-account observability'],
      ['without exporting log data to Amazon S3', 'tanpa mengekspor log ke Amazon S3', 'Tautkan akun sumber langsung ke akun monitoring']
    ],
    tip: {
      en: 'Central real-time metrics, logs, and alarms across accounts and Regions -> CloudWatch cross-account observability (OAM).',
      id: 'Pantauan live metrik, log, dan alarm lintas akun dan Region -> CloudWatch cross-account observability (OAM).'
    }
  },
  {
    id: 'soa-d1-04',
    domain: 1,
    task: '1.1',
    source: 'https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/MonitoringLogData.html',
    q: {
      en: 'An application writes structured JSON logs to an Amazon CloudWatch Logs log group. A CloudOps engineer needs to alert on-call staff whenever more than 20 HTTP 500 errors occur in 5 minutes, and also run ad-hoc queries to rank the top 10 failing API paths during incidents. Which combination of CloudWatch features meets both needs?',
      id: 'Sebuah aplikasi menulis log JSON terstruktur ke log group Amazon CloudWatch Logs. Seorang CloudOps engineer perlu mengirim alert setiap kali muncul lebih dari 20 error HTTP 500 dalam 5 menit, sekaligus menjalankan kueri ad-hoc untuk mengurutkan 10 path API yang paling sering gagal saat insiden. Kombinasi fitur CloudWatch mana yang memenuhi keduanya?'
    },
    options: [
      { en: 'CloudWatch Contributor Insights for the 500 error alarm and CloudWatch Synthetics for ad-hoc path queries.', id: 'CloudWatch Contributor Insights untuk alarm error 500 dan CloudWatch Synthetics untuk kueri path ad-hoc.' },
      { en: 'CloudWatch Container Insights for the error threshold and AWS CloudTrail Event history for ad-hoc API queries.', id: 'CloudWatch Container Insights untuk ambang error dan AWS CloudTrail Event history untuk kueri API ad-hoc.' },
      { en: 'CloudWatch Logs subscription filters to Amazon S3 for alerting and CloudWatch RUM for ranking server API paths.', id: 'CloudWatch Logs subscription filter ke Amazon S3 untuk alert dan CloudWatch RUM untuk mengurutkan path API server.' },
      { en: 'CloudWatch Logs metric filters with an alarm for the threshold, and CloudWatch Logs Insights for ad-hoc queries.', id: 'CloudWatch Logs metric filter beserta alarm untuk ambang batas, dan CloudWatch Logs Insights untuk kueri ad-hoc.' }
    ],
    answer: 3,
    why: {
      en: 'CloudWatch Logs metric filters turn matching JSON log fields (such as status 500) into custom CloudWatch metrics that trigger an alarm, while CloudWatch Logs Insights runs fast ad-hoc queries with filter, stats, sort, and limit directly on the log group.',
      id: 'CloudWatch Logs metric filter mengubah pola log JSON (seperti status 500) menjadi metrik angka yang bisa dipasangi alarm, sedangkan CloudWatch Logs Insights menjalankan kueri ad-hoc cepat (filter, stats, sort, limit) langsung di atas log group.'
    },
    wrong: [
      { en: 'CloudWatch Synthetics runs scheduled canary scripts against endpoints rather than ad-hoc queries over application logs.', id: 'CloudWatch Synthetics menjalankan skrip canary terjadwal ke endpoint, bukan kueri ad-hoc pada log aplikasi.' },
      { en: 'Container Insights tracks ECS/EKS cluster telemetry and CloudTrail records AWS API management calls, not custom app HTTP logs.', id: 'Container Insights memantau cluster ECS/EKS dan CloudTrail mencatat panggilan API AWS, bukan log HTTP aplikasi kustom.' },
      { en: 'Subscription filters forward logs rather than directly firing metric alarms, and CloudWatch RUM captures browser telemetry.', id: 'Subscription filter hanya meneruskan log bukan memicu alarm metrik, dan CloudWatch RUM menangkap telemetri browser.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['more than 20 HTTP 500 errors', 'lebih dari 20 error HTTP 500', 'Hitung pola log jadi metrik pakai Metric Filter'],
      ['ad-hoc queries', 'kueri ad-hoc', 'Cari dan urutkan log dengan CloudWatch Logs Insights']
    ],
    tip: {
      en: 'Alert on log text patterns -> Metric Filter + Alarm; Ad-hoc log search -> CloudWatch Logs Insights.',
      id: 'Alarm dari pola teks log -> Metric Filter + Alarm; Kueri log ad-hoc -> CloudWatch Logs Insights.'
    }
  },
  {
    id: 'soa-d1-05',
    domain: 1,
    task: '1.1',
    source: 'https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch_Anomaly_Detection.html',
    q: {
      en: 'A streaming platform experiences sharp daily and weekly traffic cycles, with Friday evening traffic ten times higher than Tuesday mornings. Static CloudWatch thresholds either miss real drops during peak hours or trigger false alerts overnight. Which CloudWatch capability solves this with the LEAST ongoing tuning?',
      id: 'Sebuah platform streaming punya pola trafik harian dan mingguan yang tajam, dengan trafik Jumat malam sepuluh kali lebih tinggi daripada Selasa pagi. Ambang statis CloudWatch sering melewatkan penurunan nyata di jam sibuk atau memicu alert palsu tiap malam. Fitur CloudWatch mana yang menyelesaikan ini dengan penyetelan rutin PALING sedikit?'
    },
    options: [
      { en: 'Create CloudWatch Anomaly Detection alarms using dynamic machine learning bands.', id: 'Buat alarm CloudWatch Anomaly Detection dengan pita dinamis berbasis machine learning.' },
      { en: 'Publish high-resolution custom metrics at 1-second intervals with tighter static thresholds.', id: 'Kirim metrik kustom high-resolution per 1 detik dengan ambang statis yang lebih ketat.' },
      { en: 'Schedule a Lambda function to rewrite static alarm thresholds before every Friday peak.', id: 'Jadwalkan fungsi Lambda untuk mengubah ambang alarm statis setiap sebelum puncak Jumat.' },
      { en: 'Build a CloudWatch composite alarm combining fixed daytime and overnight static threshold alarms.', id: 'Buat CloudWatch composite alarm yang menggabungkan alarm ambang statis siang dan malam.' }
    ],
    answer: 0,
    why: {
      en: 'CloudWatch Anomaly Detection applies machine learning to historical metric values to model daily and weekly seasonality automatically. Alarms fire only when observed values fall outside the expected dynamic band, eliminating constant manual threshold updates.',
      id: 'CloudWatch Anomaly Detection memakai machine learning pada riwayat metrik untuk mempelajari pola musiman harian dan mingguan secara otomatis. Alarm hanya menyala jika nilai keluar dari pita normal dinamis tanpa perlu ubah ambang rutin.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'Higher metric resolution improves data granularity but still relies on fixed thresholds that ignore weekly seasonality.', id: 'Resolusi 1 detik hanya memperhalus data, tetapi ambang statis tetap tidak mengikuti pola musiman mingguan.' },
      { en: 'Scripting threshold edits creates custom code overhead and breaks whenever holiday or weekday patterns shift.', id: 'Skrip ubah ambang menambah beban kode kustom dan mudah meleset saat pola trafik berubah.' },
      { en: 'Composite alarms combine static child alarm states and still require manual threshold tuning as traffic patterns change.', id: 'Composite alarm hanya menggabungkan alarm statis dan tetap butuh penyesuaian ambang manual saat pola trafik berubah.' }
    ],
    keywords: [
      ['daily and weekly traffic cycles', 'pola trafik harian dan mingguan', 'Cocok untuk pita ML CloudWatch Anomaly Detection'],
      ['Static CloudWatch thresholds', 'Ambang statis CloudWatch', 'Ganti ambang tetap dengan pita dinamis']
    ],
    tip: {
      en: 'Seasonal traffic where fixed thresholds fail -> CloudWatch Anomaly Detection.',
      id: 'Trafik musiman yang gagal dipantau ambang tetap -> CloudWatch Anomaly Detection.'
    }
  },
  {
    id: 'soa-d1-06',
    domain: 1,
    task: '1.1',
    source: 'https://docs.aws.amazon.com/prometheus/latest/userguide/what-is-Amazon-Managed-Service-Prometheus.html',
    q: {
      en: 'A platform team runs containerized workloads on Amazon EKS and already relies on PromQL alert rules and existing Grafana dashboards. The team wants AWS to handle scaling, high availability, and patching for both the time-series metric store and visualization layer. Which approach meets all requirements?',
      id: 'Sebuah tim platform menjalankan workload kontainer di Amazon EKS dan sudah memakai aturan alert PromQL serta dasbor Grafana yang ada. Tim ingin AWS mengelola scaling, ketersediaan tinggi, dan patching untuk penyimpanan metrik deret waktu maupun lapisan visualisasinya. Pendekatan mana yang memenuhi semua syarat?'
    },
    options: [
      { en: 'Deploy self-managed Prometheus and Grafana on Amazon EKS backed by persistent EBS volumes.', id: 'Deploy Prometheus dan Grafana kelola sendiri di Amazon EKS dengan volume EBS persisten.' },
      { en: 'Adopt Amazon Managed Service for Prometheus paired with Amazon Managed Grafana.', id: 'Gunakan Amazon Managed Service for Prometheus yang dipasangkan dengan Amazon Managed Grafana.' },
      { en: 'Enable CloudWatch Container Insights with Prometheus metrics and native CloudWatch dashboards.', id: 'Aktifkan CloudWatch Container Insights untuk metrik Prometheus dengan dasbor bawaan CloudWatch.' },
      { en: 'Use Amazon Managed Service for Prometheus paired with self-managed Grafana on Amazon EC2.', id: 'Gunakan Amazon Managed Service for Prometheus dipasangkan dengan Grafana kelola sendiri di EC2.' }
    ],
    answer: 1,
    why: {
      en: 'Amazon Managed Service for Prometheus (AMP) provides fully managed, highly available, Prometheus-compatible metric storage and PromQL alerting for EKS/ECS, while Amazon Managed Grafana provides managed Grafana workspaces that reuse existing Grafana dashboards and query AMP natively without server patching.',
      id: 'Amazon Managed Service for Prometheus (AMP) menyediakan penyimpanan metrik dan alert PromQL terkelola yang skalabel untuk EKS/ECS, sementara Amazon Managed Grafana menyediakan workspace Grafana terkelola yang memakai ulang dasbor Grafana tanpa patching server.'
    },
    wrong: [
      { en: 'Self-managed Prometheus and Grafana on EKS leave scaling, high availability, and patching to the platform team.', id: 'Prometheus dan Grafana kelola sendiri di EKS tetap membebankan scaling, ketersediaan tinggi, dan patching ke tim.' },
      { en: '', id: '' },
      { en: 'CloudWatch dashboards do not natively run the team existing Grafana dashboards or PromQL alert rules.', id: 'Dasbor CloudWatch tidak menjalankan dasbor Grafana yang sudah ada maupun aturan alert PromQL secara native.' },
      { en: 'Running self-managed Grafana on EC2 solves metric storage but still leaves visualization scaling and OS patching to the team.', id: 'Menjalankan Grafana kelola sendiri di EC2 hanya menyelesaikan penyimpanan metrik, tetapi scaling dan patching visualisasi tetap dikerjakan tim.' }
    ],
    keywords: [
      ['Amazon EKS', 'Amazon EKS', 'Workload kontainer umum dipantau dengan ekosistem Prometheus'],
      ['PromQL alert rules', 'aturan alert PromQL', 'Gunakan AMP + Amazon Managed Grafana']
    ],
    tip: {
      en: 'Managed PromQL metrics and Grafana dashboards for EKS/ECS -> AMP + Amazon Managed Grafana.',
      id: 'Metrik PromQL dan dasbor Grafana terkelola untuk EKS/ECS -> AMP + Amazon Managed Grafana.'
    }
  },
  {
    id: 'soa-d1-07',
    domain: 1,
    task: '1.1',
    source: 'https://docs.aws.amazon.com/awscloudtrail/latest/userguide/cloudtrail-user-guide.html',
    q: {
      en: 'A security auditor needs to determine which IAM principal deleted an Amazon S3 bucket and modified an IAM role policy across all AWS Regions over the past 180 days. Standard Amazon CloudWatch application logs do not show these API calls. Which AWS service provides this account-wide audit history?',
      id: 'Seorang auditor keamanan perlu mengetahui principal IAM mana yang menghapus bucket Amazon S3 dan mengubah policy IAM role di seluruh AWS Region selama 180 hari terakhir. Log aplikasi Amazon CloudWatch tidak mencatat panggilan API tersebut. Layanan AWS mana yang menyediakan riwayat audit lintas Region ini?'
    },
    options: [
      { en: 'AWS Config with a multi-Region aggregator recording resource configuration history.', id: 'AWS Config dengan multi-Region aggregator yang mencatat riwayat konfigurasi resource.' },
      { en: 'AWS CloudTrail Event history viewed directly in the management console.', id: 'AWS CloudTrail Event history yang dilihat langsung di konsol manajemen.' },
      { en: 'AWS CloudTrail with a multi-Region trail logging management events to Amazon S3.', id: 'AWS CloudTrail dengan multi-Region trail yang mencatat management events ke Amazon S3.' },
      { en: 'Amazon GuardDuty with S3 Protection enabled across all active AWS Regions.', id: 'Amazon GuardDuty dengan S3 Protection yang aktif di seluruh AWS Region.' }
    ],
    answer: 2,
    why: {
      en: 'AWS CloudTrail records AWS API management events such as DeleteBucket and PutRolePolicy, capturing caller identity, timestamp, and source IP. A multi-Region trail delivers immutable records across all Regions to S3 so auditors can review history beyond the 90-day Event history window.',
      id: 'AWS CloudTrail mencatat management event API AWS seperti DeleteBucket dan PutRolePolicy lengkap dengan identitas pemanggil, waktu, dan IP sumber. Multi-Region trail menyimpan catatan di semua Region ke S3 sehingga auditor bisa menelusuri riwayat melampaui batas 90 hari Event history.'
    },
    wrong: [
      { en: 'AWS Config tracks what resource settings changed over time, not which IAM principal invoked DeleteBucket or PutRolePolicy without CloudTrail.', id: 'AWS Config mencatat apa yang berubah pada konfigurasi resource, bukan principal IAM mana yang memanggil API tanpa CloudTrail.' },
      { en: 'CloudTrail Event history retains only the past 90 days of management events per Region, missing the 180-day multi-Region requirement.', id: 'CloudTrail Event history hanya menyimpan 90 hari terakhir per Region sehingga tidak mencakup 180 hari lintas Region.' },
      { en: '', id: '' },
      { en: 'Amazon GuardDuty detects suspicious threat findings rather than keeping a complete 180-day API audit history of all administrative calls.', id: 'Amazon GuardDuty mendeteksi temuan ancaman, bukan menyimpan riwayat audit 180 hari untuk semua panggilan API administratif.' }
    ],
    keywords: [
      ['which IAM principal deleted', 'principal IAM mana yang menghapus', 'Audit siapa memanggil API apa memakai AWS CloudTrail'],
      ['across all AWS Regions', 'di seluruh AWS Region', 'Aktifkan multi-Region trail ke S3']
    ],
    tip: {
      en: 'Who called an AWS API (DeleteBucket, PutRolePolicy) across Regions -> AWS CloudTrail multi-Region trail.',
      id: 'Siapa memanggil API AWS lintas Region -> AWS CloudTrail multi-Region trail.'
    }
  },
  {
    id: 'soa-d1-08',
    domain: 1,
    task: '1.1',
    source: 'https://docs.aws.amazon.com/notifications/latest/userguide/what-is-service.html',
    q: {
      en: 'A CloudOps team needs CloudWatch alarms, AWS Health alerts, and S3 operational events from multiple Regions delivered consistently to email, chat integrations, and mobile push endpoints without building custom fan-out code for each source. Which setup meets this requirement with the LEAST operational overhead?',
      id: 'Tim CloudOps ingin alarm CloudWatch, alert AWS Health, dan event operasional S3 dari beberapa Region terkirim konsisten ke email, integrasi chat, dan mobile push tanpa membuat kode fan-out kustom untuk tiap sumber. Pengaturan mana yang punya beban operasional PALING kecil?'
    },
    options: [
      { en: 'Route alerts via EventBridge to custom Lambda functions calling Amazon SES and chat webhooks.', id: 'Rutekan alert lewat EventBridge ke fungsi Lambda kustom yang memanggil Amazon SES dan webhook chat.' },
      { en: 'Deliver all alerts into Amazon SQS standard queues polled by a custom internal alert viewer.', id: 'Kirim semua alert ke antrean standar Amazon SQS yang di-poll oleh penampil alert internal kustom.' },
      { en: 'Configure separate EventBridge API destinations in each Region for every alert source and channel.', id: 'Konfigurasikan EventBridge API destination terpisah di tiap Region untuk setiap sumber alert dan kanal.' },
      { en: 'Use Amazon SNS topics and AWS User Notifications to route alerts across delivery channels.', id: 'Gunakan topik Amazon SNS dan AWS User Notifications untuk merutekan alert ke berbagai kanal tujuan.' }
    ],
    answer: 3,
    why: {
      en: 'Amazon SNS provides managed pub/sub fan-out from CloudWatch alarms and AWS services to email, SMS, mobile push, and HTTPS/chat endpoints. AWS User Notifications complements this by providing a centralized notification hub across accounts and Regions without custom code.',
      id: 'Amazon SNS menyediakan fan-out pub/sub terkelola dari alarm CloudWatch dan layanan AWS ke email, SMS, mobile push, dan endpoint HTTPS/chat. AWS User Notifications melengkapinya sebagai pusat notifikasi terkelola lintas akun dan Region tanpa kode kustom.'
    },
    wrong: [
      { en: 'Writing custom Lambda fan-out functions for SES and chat webhooks adds code maintenance and violates the no-custom-code requirement.', id: 'Menulis fungsi Lambda fan-out kustom untuk SES dan webhook chat menambah beban kode dan melanggar syarat tanpa kode kustom.' },
      { en: 'SQS is a pull-based queue for decoupled applications and requires custom polling code instead of native multi-channel push delivery.', id: 'SQS adalah antrean berbasis pull untuk aplikasi dan butuh kode polling kustom, bukan pengiriman push multi-kanal bawaan.' },
      { en: 'Managing separate regional API destinations per source and channel duplicates configuration and does not handle native email or mobile push.', id: 'Mengelola API destination terpisah per Region dan kanal menggandakan konfigurasi serta tidak mendukung email atau mobile push bawaan.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['CloudWatch alarms, AWS Health alerts', 'alarm CloudWatch, alert AWS Health', 'Kirim alert terkelola via Amazon SNS / AWS User Notifications'],
      ['without building custom fan-out code', 'tanpa membuat kode fan-out kustom', 'SNS mendukung banyak subscriber secara native']
    ],
    tip: {
      en: 'Multi-channel operational alerts without custom fan-out code -> Amazon SNS + AWS User Notifications.',
      id: 'Alert operasional multi-kanal tanpa kode fan-out kustom -> Amazon SNS + AWS User Notifications.'
    }
  },
  {
    id: 'soa-d1-09',
    domain: 1,
    task: '1.1',
    source: 'https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/cloudwatch-and-interface-VPC.html',
    q: {
      en: 'After installing the CloudWatch agent on an Amazon EC2 instance in an isolated private network with no internet route, a CloudOps engineer sees no memory metrics in CloudWatch. The IAM instance profile already has CloudWatchAgentServerPolicy, and the JSON configuration is valid. What is the MOST likely cause?',
      id: 'Setelah memasang CloudWatch agent di instance Amazon EC2 pada jaringan privat terisolasi tanpa rute internet, seorang CloudOps engineer tidak melihat metrik memori di CloudWatch. IAM instance profile sudah memiliki CloudWatchAgentServerPolicy dan file JSON konfigurasi sudah valid. Apa penyebab PALING mungkin?'
    },
    options: [
      { en: 'The VPC lacks a NAT gateway or CloudWatch Monitoring interface VPC endpoint for API access.', id: 'VPC belum memiliki NAT gateway atau interface VPC endpoint CloudWatch Monitoring untuk akses API.' },
      { en: 'The EC2 instance requires an Elastic IPv4 address attached before the agent can publish metrics.', id: 'Instance EC2 wajib dipasangi alamat Elastic IPv4 sebelum agen bisa mengirim metrik.' },
      { en: 'CloudWatchAgentServerPolicy allows log delivery only and omits permission to publish custom metrics.', id: 'CloudWatchAgentServerPolicy hanya mengizinkan pengiriman log dan tidak memberi izin kirim metrik kustom.' },
      { en: 'Amazon CloudWatch cannot accept guest OS metrics published from instances without public DNS names.', id: 'Amazon CloudWatch tidak bisa menerima metrik OS tamu dari instance yang tidak punya nama DNS publik.' }
    ],
    answer: 0,
    why: {
      en: 'The CloudWatch agent pushes metrics and logs over HTTPS to regional CloudWatch endpoints (monitoring and logs). In a private subnet with no internet access, the instance must reach those endpoints through a NAT gateway or AWS PrivateLink interface VPC endpoints for CloudWatch Monitoring and Logs.',
      id: 'CloudWatch agent mengirim metrik dan log lewat HTTPS ke endpoint regional CloudWatch (monitoring dan logs). Di subnet privat tanpa akses internet, instance membutuhkan NAT gateway atau interface VPC endpoint (AWS PrivateLink) untuk CloudWatch Monitoring dan Logs.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'Instances do not need an Elastic IP; private routing via an interface VPC endpoint or NAT gateway is sufficient.', id: 'Instance tidak butuh Elastic IP; jalur privat lewat interface VPC endpoint atau NAT gateway sudah cukup.' },
      { en: 'CloudWatchAgentServerPolicy grants both cloudwatch:PutMetricData and logs:PutLogEvents.', id: 'CloudWatchAgentServerPolicy sudah menyertakan izin cloudwatch:PutMetricData dan logs:PutLogEvents.' },
      { en: 'CloudWatch accepts metrics from private instances without public DNS as long as endpoint connectivity exists.', id: 'CloudWatch menerima metrik dari instance privat tanpa DNS publik selama koneksi ke endpoint tersedia.' }
    ],
    keywords: [
      ['isolated private network with no internet route', 'jaringan privat terisolasi tanpa rute internet', 'Butuh interface VPC endpoint atau NAT gateway'],
      ['no memory metrics', 'tidak melihat metrik memori', 'Cek jalur jaringan ke endpoint CloudWatch Monitoring']
    ],
    tip: {
      en: 'CloudWatch agent in an isolated private subnet -> interface VPC endpoints (monitoring and logs).',
      id: 'CloudWatch agent di subnet privat terisolasi -> interface VPC endpoint (monitoring dan logs).'
    }
  },
  {
    id: 'soa-d1-10',
    domain: 1,
    task: '1.2',
    source: 'https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-troubleshooting.html',
    q: {
      en: 'A CloudOps engineer creates an Amazon EventBridge rule to run a remediation script in AWS Lambda whenever an Amazon EC2 instance enters the stopped state. CloudWatch shows MatchedEvents increasing, but FailedInvocations rises at the same rate and the downstream Lambda function never executes. What should the engineer check FIRST?',
      id: 'Seorang CloudOps engineer membuat rule Amazon EventBridge untuk menjalankan skrip remediasi di AWS Lambda setiap kali instance Amazon EC2 masuk ke status stopped. CloudWatch menunjukkan MatchedEvents naik, tetapi FailedInvocations ikut naik dengan laju sama dan fungsi Lambda tujuan tidak pernah berjalan. Apa yang harus diperiksa PERTAMA kali?'
    },
    options: [
      { en: 'Whether the EventBridge event pattern matches the EC2 state-change schema for the Lambda rule.', id: 'Apakah event pattern EventBridge cocok dengan skema perubahan status EC2 untuk rule Lambda tersebut.' },
      { en: 'Whether the Lambda resource-based policy allows events.amazonaws.com to invoke it.', id: 'Apakah resource-based policy pada Lambda mengizinkan events.amazonaws.com memanggilnya.' },
      { en: 'Whether the Lambda execution role grants ec2:StartInstances permission for the remediation.', id: 'Apakah execution role Lambda memberi izin ec2:StartInstances untuk langkah remediasi.' },
      { en: 'Whether the Lambda timeout is long enough for the remediation script to finish running.', id: 'Apakah timeout Lambda cukup panjang agar skrip remediasi selesai berjalan.' }
    ],
    answer: 1,
    why: {
      en: 'Because MatchedEvents is rising, the event pattern is already matching EC2 state-change events. When FailedInvocations rises for a Lambda target and the function never runs, the most common cause is a missing resource-based policy on the Lambda function granting events.amazonaws.com permission for lambda:InvokeFunction.',
      id: 'Naiknya MatchedEvents membuktikan event pattern sudah cocok dengan event perubahan status EC2. Jika FailedInvocations ikut naik pada target Lambda dan fungsi tidak pernah berjalan, penyebab tersering adalah resource-based policy di Lambda belum mengizinkan events.amazonaws.com melakukan lambda:InvokeFunction.'
    },
    wrong: [
      { en: 'Increasing MatchedEvents proves the event pattern is already matching incoming EC2 state-change events.', id: 'MatchedEvents yang terus naik sudah membuktikan event pattern berhasil cocok dengan event EC2.' },
      { en: '', id: '' },
      { en: 'Missing ec2:StartInstances in the execution role causes an error inside Lambda after it executes, not zero executions with EventBridge FailedInvocations.', id: 'Kurangnya izin ec2:StartInstances di execution role baru gagal di dalam Lambda setelah berjalan, bukan gagal dipanggil dari EventBridge.' },
      { en: 'A short Lambda timeout triggers a runtime error after invocation starts rather than preventing EventBridge from invoking the function.', id: 'Timeout Lambda yang pendek memicu error setelah fungsi mulai berjalan, bukan mencegah EventBridge memanggil Lambda.' }
    ],
    keywords: [
      ['MatchedEvents increasing, but FailedInvocations rises', 'MatchedEvents naik, tetapi FailedInvocations ikut naik', 'Pattern cocok tetapi izin pemanggilan target gagal'],
      ['downstream Lambda function never executes', 'fungsi Lambda tujuan tidak pernah berjalan', 'Cek resource-based policy Lambda untuk events.amazonaws.com']
    ],
    tip: {
      en: 'EventBridge MatchedEvents > 0 and FailedInvocations > 0 on Lambda -> check Lambda resource-based policy.',
      id: 'EventBridge MatchedEvents > 0 dan FailedInvocations > 0 ke Lambda -> cek resource-based policy Lambda.'
    }
  },
  {
    id: 'soa-d1-11',
    domain: 1,
    task: '1.2',
    source: 'https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-transform-target-input.html',
    q: {
      en: 'An operations team routes EBS impairment alerts to an Amazon SNS email topic. On-call engineers report that raw JSON payloads are slow to read during late-night incidents. What is the MOST operationally efficient way to deliver a concise text alert containing only the account ID, volume ID, and timestamp?',
      id: 'Tim operasi merutekan alert gangguan EBS ke topik email Amazon SNS. Engineer on-call mengeluhkan payload JSON mentah lambat dibaca saat insiden tengah malam. Cara mana yang PALING efisien secara operasional untuk mengirim alert teks ringkas berisi account ID, volume ID, dan timestamp saja?'
    },
    options: [
      { en: 'Run a Python daemon on an Amazon EC2 instance to reformat incoming SNS JSON alerts.', id: 'Jalankan daemon Python di instance Amazon EC2 untuk memformat ulang alert JSON dari SNS.' },
      { en: 'Build an AWS Step Functions workflow to parse the JSON and email operators via Amazon SES.', id: 'Bangun workflow AWS Step Functions untuk mem-parsing JSON lalu kirim email via Amazon SES.' },
      { en: 'Configure an EventBridge Input Transformer on the rule target with a custom text template.', id: 'Konfigurasikan EventBridge Input Transformer pada target rule dengan template teks kustom.' },
      { en: 'Invoke an AWS Lambda function from EventBridge to parse the JSON and republish it to SNS.', id: 'Panggil fungsi AWS Lambda dari EventBridge untuk mem-parsing JSON lalu mengirim ulang ke SNS.' }
    ],
    answer: 2,
    why: {
      en: 'An EventBridge Input Transformer extracts chosen JSON paths from the matched event and populates a clean, human-readable text template before sending it to SNS, with zero custom compute or code to maintain.',
      id: 'EventBridge Input Transformer mengambil field JSON tertentu dari event lalu memasukkannya ke template teks yang mudah dibaca sebelum dikirim ke SNS, tanpa server atau kode kustom yang perlu dirawat.'
    },
    wrong: [
      { en: 'Managing an EC2 daemon solely to reformat JSON adds patching overhead and compute cost.', id: 'Mengelola daemon EC2 hanya untuk memformat JSON menambah beban patching dan biaya compute.' },
      { en: 'Step Functions plus SES adds extra orchestration services when EventBridge transforms payloads natively.', id: 'Step Functions plus SES menambah layanan ekstra padahal EventBridge sudah punya transformasi bawaan.' },
      { en: '', id: '' },
      { en: 'A Lambda function can reformat JSON, but writing and maintaining custom code has higher operational overhead than a native Input Transformer.', id: 'Fungsi Lambda bisa memformat JSON, tetapi merawat kode kustom punya beban operasional lebih tinggi daripada Input Transformer bawaan.' }
    ],
    keywords: [
      ['raw JSON payloads are slow to read', 'payload JSON mentah lambat dibaca', 'Rapikan payload di EventBridge'],
      ['MOST operationally efficient', 'PALING efisien secara operasional', 'Gunakan Input Transformer tanpa kode tambahan']
    ],
    tip: {
      en: 'Reformat or enrich EventBridge JSON before delivery with zero code -> EventBridge Input Transformer.',
      id: 'Rapikan atau perkaya JSON EventBridge tanpa kode -> EventBridge Input Transformer.'
    }
  },
  {
    id: 'soa-d1-12',
    domain: 1,
    task: '1.2',
    source: 'https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-rule-dlq.html',
    q: {
      en: 'An EventBridge rule sends critical alarm events to a third-party webhook API destination. During brief downstream webhook outages, undelivered events are permanently dropped after delivery fails. How should the CloudOps engineer preserve failed events for later recovery?',
      id: 'Sebuah rule EventBridge mengirim event alarm kritis ke target API destination webhook pihak ketiga. Saat webhook mengalami gangguan singkat, event yang gagal terkirim langsung hilang permanen. Bagaimana cara CloudOps engineer menyimpan event yang gagal agar bisa dipulihkan nanti?'
    },
    options: [
      { en: 'Enable EventBridge Schema Registry discovery on the event bus to track failed webhook calls.', id: 'Aktifkan EventBridge Schema Registry discovery pada event bus untuk melacak panggilan webhook gagal.' },
      { en: 'Attach an Amazon SNS HTTP delivery retry policy directly to the EventBridge API destination.', id: 'Pasang kebijakan retry pengiriman HTTP Amazon SNS langsung pada EventBridge API destination.' },
      { en: 'Increase the EventBridge API destination invocation rate limit per second to clear backlogs.', id: 'Naikkan batas laju pemanggilan per detik EventBridge API destination agar antrean cepat terkuras.' },
      { en: 'Set a retry policy and attach an Amazon SQS dead-letter queue on the rule target.', id: 'Atur retry policy dan pasang Amazon SQS dead-letter queue pada target rule tersebut.' }
    ],
    answer: 3,
    why: {
      en: 'EventBridge target retry policies retry transient delivery failures with backoff, and attaching an Amazon SQS dead-letter queue (DLQ) preserves any event that still fails after retries are exhausted so operators can inspect or replay it.',
      id: 'Retry policy pada target EventBridge mencoba ulang pengiriman saat gangguan sementara, dan Amazon SQS dead-letter queue (DLQ) menampung event yang tetap gagal setelah semua percobaan habis agar bisa diperiksa atau diproses ulang.'
    },
    wrong: [
      { en: 'Schema Registry discovers event structures for developers; it does not retry or preserve undelivered webhook events.', id: 'Schema Registry hanya menemukan struktur skema event, bukan mencoba ulang atau menyimpan event webhook yang gagal.' },
      { en: 'SNS HTTP delivery retry policies apply to SNS topic subscriptions, not EventBridge API destination targets.', id: 'Kebijakan retry HTTP SNS hanya berlaku untuk subscriber topik SNS, bukan target API destination EventBridge.' },
      { en: 'Raising the per-second invocation rate limit controls throttling ceiling only and does not retain events dropped during an outage.', id: 'Menaikkan batas laju pemanggilan hanya mengatur batas throttling dan tidak menyimpan event yang gagal saat gangguan.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['undelivered events are permanently dropped', 'event yang gagal terkirim langsung hilang', 'Pasang retry policy + SQS dead-letter queue'],
      ['preserve failed events', 'menyimpan event yang gagal', 'DLQ di target EventBridge mencegah kehilangan event']
    ],
    tip: {
      en: 'Prevent lost EventBridge target deliveries -> target retry policy + Amazon SQS DLQ.',
      id: 'Cegah event EventBridge hilang saat target error -> retry policy + Amazon SQS DLQ.'
    }
  },
  {
    id: 'soa-d1-13',
    domain: 1,
    task: '1.2',
    source: 'https://docs.aws.amazon.com/systems-manager/latest/userguide/systems-manager-automation.html',
    q: {
      en: 'A company wants to automatically stop idle non-production Amazon EC2 instances whenever average CPU stays below 5% for 4 hours. The team wants an AWS-maintained workflow with no custom code to maintain. Which solution is the MOST operationally efficient?',
      id: 'Sebuah perusahaan ingin otomatis menghentikan instance Amazon EC2 non-produksi yang menganggur setiap kali rata-rata CPU di bawah 5% selama 4 jam. Tim ingin memakai workflow yang dirawat AWS tanpa kode kustom. Solusi mana yang PALING efisien secara operasional?'
    },
    options: [
      { en: 'Trigger the AWS-owned Systems Manager Automation runbook AWS-StopEC2Instance from an EventBridge rule.', id: 'Picu AWS-owned Systems Manager Automation runbook AWS-StopEC2Instance melalui EventBridge rule.' },
      { en: 'Run a custom Python container on Amazon EKS that polls CloudWatch every 5 minutes and calls StopInstances.', id: 'Jalankan kontainer Python kustom di Amazon EKS yang memantau CloudWatch tiap 5 menit lalu memanggil StopInstances.' },
      { en: 'Deploy a custom Python AWS Lambda function triggered by the CloudWatch alarm via SNS to call StopInstances.', id: 'Deploy fungsi AWS Lambda Python kustom yang dipicu alarm CloudWatch lewat SNS untuk memanggil StopInstances.' },
      { en: 'Use AWS Systems Manager State Manager with a custom shell script that shuts down instances on a schedule.', id: 'Gunakan AWS Systems Manager State Manager dengan skrip shell kustom untuk mematikan instance secara terjadwal.' }
    ],
    answer: 0,
    why: {
      en: 'AWS Systems Manager Automation provides AWS-owned predefined runbooks such as AWS-StopEC2Instance that execute common operational actions automatically via EventBridge or CloudWatch without writing or maintaining custom code. (A standard CloudWatch alarm can also stop an EC2 instance directly.)',
      id: 'AWS Systems Manager Automation menyediakan runbook bawaan AWS seperti AWS-StopEC2Instance yang menjalankan aksi operasional umum secara otomatis lewat EventBridge atau CloudWatch tanpa menulis kode kustom.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'Maintaining a custom polling container on EKS creates unnecessary code, cluster cost, and operational effort.', id: 'Merawat kontainer polling kustom di EKS menambah kode, biaya cluster, dan beban operasional.' },
      { en: 'A custom Lambda function works, but writing and maintaining Python code violates the no-custom-code requirement.', id: 'Fungsi Lambda kustom memang bisa bekerja, tetapi merawat kode Python melanggar syarat tanpa kode kustom.' },
      { en: 'State Manager enforces scheduled OS configuration rather than stopping EC2 instances based on low CPU alarms, and uses custom scripts.', id: 'State Manager menegakkan konfigurasi OS terjadwal, bukan menghentikan EC2 berdasarkan alarm CPU rendah, serta memakai skrip kustom.' }
    ],
    keywords: [
      ['AWS-maintained workflow', 'workflow yang dirawat AWS', 'Pilih AWS-owned Systems Manager Automation runbook'],
      ['no custom code', 'tanpa kode kustom', 'AWS-StopEC2Instance siap pakai tanpa skrip sendiri']
    ],
    tip: {
      en: 'Common operational remediation without custom code -> AWS-owned Systems Manager Automation runbook.',
      id: 'Remediasi operasional umum tanpa kode kustom -> AWS-owned Systems Manager Automation runbook.'
    }
  },
  {
    id: 'soa-d1-14',
    domain: 1,
    task: '1.2',
    source: 'https://docs.aws.amazon.com/systems-manager/latest/userguide/automation-documents.html',
    q: {
      en: 'When a legacy service suffers a memory leak, operators must upload a heap dump to Amazon S3, open a ticket in an internal ITSM API using Python and the AWS SDK, and gracefully bounce the daemon on the EC2 instance. No predefined AWS workflow covers all three steps. What should the CloudOps engineer build?',
      id: 'Saat layanan legacy mengalami memory leak, operator harus mengunggah heap dump ke Amazon S3, membuat tiket ke API ITSM internal memakai Python dan AWS SDK, lalu memulai ulang daemon dengan aman di EC2. Tidak ada workflow bawaan AWS yang mencakup ketiganya. Apa yang harus dibuat CloudOps engineer?'
    },
    options: [
      { en: 'An AWS-owned Systems Manager Automation runbook such as AWS-RestartEC2Instance triggered by the alarm.', id: 'AWS-owned Systems Manager Automation runbook seperti AWS-RestartEC2Instance yang dipicu alarm.' },
      { en: 'A custom Systems Manager Automation runbook combining aws:runCommand and aws:executeScript steps.', id: 'Custom Systems Manager Automation runbook yang menggabungkan langkah aws:runCommand dan aws:executeScript.' },
      { en: 'An AWS Systems Manager State Manager association scheduled to restart the daemon on the EC2 instance.', id: 'Association AWS Systems Manager State Manager yang dijadwalkan memulai ulang daemon di instance EC2.' },
      { en: 'An AWS Systems Manager Patch Manager baseline configured to reinstall the legacy package automatically.', id: 'Baseline AWS Systems Manager Patch Manager yang diatur memasang ulang paket legacy secara otomatis.' }
    ],
    answer: 1,
    why: {
      en: 'When no AWS-owned runbook matches a custom multi-step workflow, a custom Systems Manager Automation runbook lets you combine aws:runCommand (to capture the heap dump and restart the daemon on EC2) with aws:executeScript (to run Python and AWS SDK calls to the ITSM API) in an auditable, event-driven workflow.',
      id: 'Jika tidak ada runbook bawaan AWS yang sesuai alur multi-langkah khusus, custom Systems Manager Automation runbook memungkinkan kamu menggabungkan aws:runCommand (ambil heap dump dan restart daemon di EC2) serta aws:executeScript (skrip Python/SDK ke API ITSM) secara otomatis dan teraudit.'
    },
    wrong: [
      { en: 'AWS-RestartEC2Instance only reboots the whole instance; it does not upload a heap dump to S3 or call the internal ITSM API.', id: 'AWS-RestartEC2Instance hanya me-reboot instance tanpa mengunggah heap dump ke S3 atau membuat tiket di API ITSM.' },
      { en: '', id: '' },
      { en: 'State Manager enforces periodic OS state on a schedule rather than capturing heap dumps and opening ITSM tickets during memory leaks.', id: 'State Manager menegakkan kondisi OS terjadwal, bukan mengambil heap dump dan membuat tiket ITSM saat memory leak.' },
      { en: 'Patch Manager installs approved OS and package patches during maintenance windows rather than orchestrating heap dumps and ITSM API calls.', id: 'Patch Manager memasang patch paket saat maintenance window, bukan mengorkestrasi heap dump dan panggilan API ITSM.' }
    ],
    keywords: [
      ['No predefined AWS workflow', 'Tidak ada workflow bawaan AWS', 'Buat custom Systems Manager Automation runbook'],
      ['Python and the AWS SDK', 'Python dan AWS SDK', 'Gunakan langkah aws:executeScript bersama aws:runCommand']
    ],
    tip: {
      en: 'Multi-step custom remediation combining OS commands and Python/SDK -> custom SSM Automation runbook.',
      id: 'Remediasi kustom multi-langkah gabungan perintah OS dan Python/SDK -> custom SSM Automation runbook.'
    }
  },
  {
    id: 'soa-d1-15',
    domain: 1,
    task: '1.2',
    source: 'https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-events.html',
    q: {
      en: 'Security policy prohibits any EC2 security group from opening TCP port 22 to 0.0.0.0/0. Whenever someone adds such an ingress rule, the CloudOps team wants the rule automatically revoked within seconds and an API audit trail preserved. Which architecture meets both requirements?',
      id: 'Kebijakan keamanan melarang security group EC2 mana pun membuka port TCP 22 ke 0.0.0.0/0. Setiap kali ada yang menambah aturan ingress seperti itu, tim CloudOps ingin aturan tersebut dicabut otomatis dalam hitungan detik sambil menyimpan jejak audit API. Arsitektur mana yang memenuhi keduanya?'
    },
    options: [
      { en: 'Enable Amazon VPC Flow Logs and run scheduled Amazon Athena queries to detect SSH traffic.', id: 'Aktifkan Amazon VPC Flow Logs lalu jalankan kueri Amazon Athena terjadwal untuk mendeteksi trafik SSH.' },
      { en: 'Enable AWS Trusted Advisor security checks for unrestricted ports with automated email alerts.', id: 'Aktifkan pemeriksaan keamanan AWS Trusted Advisor untuk port terbuka dengan alert email otomatis.' },
      { en: 'Use CloudTrail management events with an EventBridge rule matching AuthorizeSecurityGroupIngress to invoke Lambda.', id: 'Gunakan CloudTrail management events dengan rule EventBridge untuk AuthorizeSecurityGroupIngress yang memanggil Lambda.' },
      { en: 'Run Amazon Inspector network reachability scans to report EC2 instances exposed on port 22.', id: 'Jalankan pemindaian network reachability Amazon Inspector untuk melaporkan EC2 yang terbuka di port 22.' }
    ],
    answer: 2,
    why: {
      en: 'AWS CloudTrail logs AuthorizeSecurityGroupIngress management events for auditing and delivers them to EventBridge in near real time. An EventBridge rule matching that API call can immediately invoke an AWS Lambda function (or SSM Automation runbook) to revoke the non-compliant port 22 rule.',
      id: 'AWS CloudTrail mencatat management event AuthorizeSecurityGroupIngress untuk audit sekaligus meneruskannya ke EventBridge hampir real-time. Rule EventBridge langsung memanggil fungsi Lambda (atau SSM Automation runbook) untuk mencabut aturan port 22 yang melanggar.'
    },
    wrong: [
      { en: 'Scheduled Athena queries over VPC Flow Logs are slow and passive; they never revoke the security group rule or log the API caller.', id: 'Kueri Athena terjadwal pada VPC Flow Logs lambat dan pasif, tidak mencabut aturan security group atau mencatat pemanggil API.' },
      { en: 'Trusted Advisor only flags unrestricted ports periodically via alerts; it does not revoke rules within seconds or record the API audit trail.', id: 'Trusted Advisor hanya menandai port terbuka secara berkala lewat alert, bukan mencabut aturan dalam hitungan detik atau menyimpan jejak audit API.' },
      { en: '', id: '' },
      { en: 'Amazon Inspector reports network reachability findings rather than revoking security group rules automatically or preserving API caller history.', id: 'Amazon Inspector hanya melaporkan temuan eksposur jaringan, bukan mencabut aturan security group otomatis atau menyimpan jejak API.' }
    ],
    keywords: [
      ['automatically revoked within seconds', 'dicabut otomatis dalam hitungan detik', 'EventBridge + Lambda / SSM Automation'],
      ['API audit trail', 'jejak audit API', 'Tangkap AuthorizeSecurityGroupIngress lewat CloudTrail']
    ],
    tip: {
      en: 'Near-real-time remediation on AWS API changes -> CloudTrail -> EventBridge -> Lambda or SSM Automation.',
      id: 'Remediasi cepat pada perubahan API AWS -> CloudTrail -> EventBridge -> Lambda atau SSM Automation.'
    }
  },
  {
    id: 'soa-d1-16',
    domain: 1,
    task: '1.2',
    source: 'https://docs.aws.amazon.com/lambda/latest/dg/lambda-concurrency.html',
    q: {
      en: 'A CloudOps engineer uses an AWS Lambda function triggered by alarm events to restart stalled worker processes. During a sudden burst of 500 alarms, invocations fail with TooManyRequestsException and remediations stop running. Which diagnostic metrics and adjustment should the engineer prioritize?',
      id: 'Seorang CloudOps engineer memakai fungsi AWS Lambda yang dipicu event alarm untuk me-restart proses worker yang macet. Saat terjadi lonjakan 500 alarm sekaligus, invokasi gagal dengan TooManyRequestsException dan remediasi berhenti berjalan. Metrik diagnostik dan penyesuaian mana yang harus diprioritaskan?'
    },
    options: [
      { en: 'Inspect Lambda Duration and Errors metrics, then raise the function timeout to its maximum limit.', id: 'Periksa metrik Lambda Duration dan Errors, lalu naikkan batas timeout fungsi ke nilai maksimal.' },
      { en: 'Inspect Lambda IteratorAge and Memory metrics, then raise allocated memory to 10,240 MB.', id: 'Periksa metrik Lambda IteratorAge dan Memory, lalu naikkan alokasi memori menjadi 10.240 MB.' },
      { en: 'Inspect Lambda Invocations and DeadLetterErrors metrics, then enable SnapStart on the function.', id: 'Periksa metrik Lambda Invocations dan DeadLetterErrors, lalu aktifkan SnapStart pada fungsi.' },
      { en: 'Inspect Lambda Throttles and ConcurrentExecutions metrics, then raise concurrency or buffer bursts with SQS.', id: 'Periksa metrik Lambda Throttles dan ConcurrentExecutions, lalu naikkan concurrency atau tampung lonjakan lewat SQS.' }
    ],
    answer: 3,
    why: {
      en: 'TooManyRequestsException indicates Lambda concurrency throttling. Reviewing the Throttles and ConcurrentExecutions metrics in CloudWatch confirms whether reserved or account concurrency limits were hit. Raising the concurrency limit or buffering spikes through an Amazon SQS queue prevents dropped remediations.',
      id: 'TooManyRequestsException menandakan throttling concurrency di Lambda. Memeriksa metrik Throttles dan ConcurrentExecutions di CloudWatch memastikan batas concurrency yang tercapai, lalu menaikkan batas atau menampung lonjakan lewat SQS mencegah remediasi terbuang.'
    },
    wrong: [
      { en: 'TooManyRequestsException happens before execution due to concurrency limits, not because invocations hit a function timeout.', id: 'TooManyRequestsException terjadi sebelum eksekusi karena batas concurrency, bukan karena fungsi terkena timeout.' },
      { en: 'Raising memory increases CPU per execution but does not lift the concurrency quota causing TooManyRequestsException.', id: 'Menaikkan memori menambah CPU per eksekusi tetapi tidak menaikkan kuota concurrency penyebab TooManyRequestsException.' },
      { en: 'SnapStart reduces cold-start latency for supported runtimes; it does not resolve concurrency throttling limits.', id: 'SnapStart mempercepat cold start runtime tertentu dan tidak menyelesaikan batas throttling concurrency.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['TooManyRequestsException', 'TooManyRequestsException', 'Tanda throttling concurrency di AWS Lambda'],
      ['burst of 500 alarms', 'lonjakan 500 alarm', 'Cek Throttles + ConcurrentExecutions, naikkan concurrency atau buffer SQS']
    ],
    tip: {
      en: 'Lambda TooManyRequestsException -> check Throttles and ConcurrentExecutions; raise concurrency or buffer with SQS.',
      id: 'Lambda TooManyRequestsException -> cek Throttles dan ConcurrentExecutions; naikkan concurrency atau buffer SQS.'
    }
  },
  {
    id: 'soa-d1-17',
    domain: 1,
    task: '1.2',
    source: 'https://docs.aws.amazon.com/devopsagent/latest/userguide/about-aws-devops-agent.html',
    q: {
      en: 'An operations team investigating recurring production latency spikes wants to reduce mean time to resolution by using an AI-powered agent that correlates observability telemetry, recent deployments, and code changes to propose root causes and mitigation steps. Which AWS capability matches this role?',
      id: 'Sebuah tim operasi yang menyelidiki lonjakan latensi produksi berulang ingin memangkas waktu pemulihan dengan memakai agen berbasis AI yang mengorelasikan telemetri observabilitas, deployment terbaru, dan perubahan kode untuk mengusulkan akar masalah serta langkah mitigasi. Kapabilitas AWS mana yang sesuai peran ini?'
    },
    options: [
      { en: 'AWS DevOps Agent integrated with metrics, logs, and deployment pipelines.', id: 'AWS DevOps Agent yang terintegrasi dengan alat telemetri dan pipeline deployment.' },
      { en: 'AWS Compute Optimizer analyzing historical EC2 and EBS utilization metrics.', id: 'AWS Compute Optimizer yang menganalisis riwayat metrik pemakaian EC2 dan EBS.' },
      { en: 'AWS Trusted Advisor running account best-practice checks across service quotas.', id: 'AWS Trusted Advisor yang menjalankan pemeriksaan best practice akun pada kuota layanan.' },
      { en: 'Amazon Inspector scanning EC2 instances and container images for CVE packages.', id: 'Amazon Inspector yang memindai instance EC2 dan image kontainer untuk paket CVE.' }
    ],
    answer: 0,
    why: {
      en: 'AWS DevOps Agent (referred to in current AWS documentation as AWS Ops Agent) is an AI-powered operational agent that correlates observability telemetry, code changes, and deployment data to investigate incidents, identify root causes, and suggest actionable mitigation plans.',
      id: 'AWS DevOps Agent (kini disebut AWS Ops Agent di dokumentasi AWS terbaru) adalah agen operasional berbasis AI yang mengorelasikan telemetri observabilitas, perubahan kode, dan data deployment untuk menyelidiki insiden, menemukan akar masalah, dan mengusulkan rencana mitigasi.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'Compute Optimizer recommends compute and storage rightsizing rather than investigating live incidents across code and deployments.', id: 'Compute Optimizer merekomendasikan rightsizing resource, bukan menyelidiki insiden produksi lintas kode dan deployment.' },
      { en: 'Trusted Advisor checks account security, cost, and quotas rather than performing AI-driven root-cause incident investigations.', id: 'Trusted Advisor memeriksa keamanan, biaya, dan kuota akun, bukan investigasi akar masalah insiden berbasis AI.' },
      { en: 'Amazon Inspector detects software vulnerabilities and network exposure rather than correlating operational latency incidents.', id: 'Amazon Inspector mendeteksi kerentanan software dan eksposur jaringan, bukan mengorelasikan insiden latensi operasional.' }
    ],
    keywords: [
      ['AI-powered agent', 'agen berbasis AI', 'Peran tingkat tinggi AWS DevOps Agent'],
      ['correlates observability telemetry, recent deployments', 'mengorelasikan telemetri observabilitas, deployment terbaru', 'Investigasi akar masalah & rencana mitigasi otomatis']
    ],
    tip: {
      en: 'AI-powered incident investigation correlating telemetry and deployments -> AWS DevOps Agent (AWS Ops Agent in current docs).',
      id: 'Investigasi insiden berbasis AI yang mengorelasikan telemetri dan deployment -> AWS DevOps Agent (kini AWS Ops Agent).'
    }
  },
  {
    id: 'soa-d1-18',
    domain: 1,
    task: '1.3',
    source: 'https://docs.aws.amazon.com/ebs/latest/userguide/general-purpose.html',
    q: {
      en: 'A database server backed by a 100 GiB Amazon EBS gp2 volume suffers severe I/O slowdowns every afternoon during batch jobs. CloudWatch shows BurstBalance dropping to 0% while VolumeQueueLength spikes. Which fix is the MOST cost-effective and operationally efficient?',
      id: 'Sebuah server database dengan volume Amazon EBS gp2 100 GiB mengalami perlambatan I/O parah tiap sore saat batch job. CloudWatch menunjukkan BurstBalance turun ke 0% sementara VolumeQueueLength melonjak. Perbaikan mana yang PALING hemat biaya dan efisien secara operasional?'
    },
    options: [
      { en: 'Convert the EBS volume to st1 to gain higher random database IOPS at lower storage cost.', id: 'Ubah volume EBS menjadi st1 untuk mendapat random IOPS database lebih tinggi dengan biaya lebih murah.' },
      { en: 'Modify the EBS volume online from gp2 to gp3 for a 3,000 IOPS baseline independent of size.', id: 'Ubah volume EBS secara online dari gp2 ke gp3 agar mendapat baseline 3.000 IOPS tanpa tergantung ukuran.' },
      { en: 'Expand the existing gp2 volume from 100 GiB to 4 TiB solely to increase baseline IOPS credits.', id: 'Perbesar volume gp2 yang ada dari 100 GiB menjadi 4 TiB hanya untuk menaikkan baseline IOPS.' },
      { en: 'Move the database data directory onto an EC2 Instance Store volume for durable low-latency I/O.', id: 'Pindahkan direktori data database ke volume EC2 Instance Store agar I/O cepat dan persisten.' }
    ],
    answer: 1,
    why: {
      en: 'A 100 GiB gp2 volume gets only 300 baseline IOPS and depends on burst credits that run out under sustained load. Modifying the volume online to gp3 via Elastic Volumes immediately provides a steady 3,000 IOPS and 125 MiB/s baseline regardless of size, with IOPS (up to 80,000) and throughput (up to 2,000 MiB/s) tunable independently.',
      id: 'Volume gp2 100 GiB hanya mendapat 300 baseline IOPS dan bergantung pada burst credits yang cepat habis saat beban berat. Mengubahnya secara online ke gp3 langsung memberi baseline stabil 3.000 IOPS dan 125 MiB/s tanpa memperbesar ukuran, serta IOPS (hingga 80.000) dan throughput (hingga 2.000 MiB/s) bisa diatur terpisah.'
    },
    wrong: [
      { en: 'st1 is magnetic HDD built for sequential throughput, not random database IOPS, and cannot be a boot volume.', id: 'st1 adalah HDD untuk throughput sekuensial, tidak cocok untuk random IOPS database dan tidak bisa jadi boot volume.' },
      { en: '', id: '' },
      { en: 'Over-provisioning 4 TiB of gp2 just for IOPS wastes storage spend when gp3 decouples IOPS from volume size.', id: 'Membeli 4 TiB gp2 hanya demi IOPS memboroskan biaya karena gp3 memisahkan IOPS dari ukuran volume.' },
      { en: 'EC2 Instance Store is ephemeral and loses all data when the instance stops or underlying hardware fails.', id: 'EC2 Instance Store bersifat sementara dan datanya hilang saat instance berhenti atau hardware rusak.' }
    ],
    keywords: [
      ['100 GiB Amazon EBS gp2', 'Amazon EBS gp2 100 GiB', 'Baseline gp2 = 3 IOPS/GiB dan tergantung burst credit'],
      ['BurstBalance dropping to 0%', 'BurstBalance turun ke 0%', 'Ubah online ke gp3 (baseline 3.000 IOPS dan 125 MiB/s)']
    ],
    tip: {
      en: 'gp2 BurstBalance hitting 0% -> modify online to gp3 (3,000 IOPS and 125 MiB/s baseline independent of size).',
      id: 'gp2 BurstBalance habis ke 0% -> ubah online ke gp3 (baseline 3.000 IOPS dan 125 MiB/s tanpa tergantung ukuran).'
    }
  },
  {
    id: 'soa-d1-19',
    domain: 1,
    task: '1.3',
    source: 'https://docs.aws.amazon.com/ebs/latest/userguide/provisioned-iops.html',
    q: {
      en: 'A CloudOps engineer needs to choose Amazon EBS volumes for two requirements: a low-cost root boot volume for a log server, and a separate data volume delivering 100,000 IOPS with sub-millisecond latency for a critical OLTP database. Which configuration meets both requirements?',
      id: 'Seorang CloudOps engineer harus memilih volume Amazon EBS untuk dua kebutuhan: root boot volume hemat biaya bagi server log, dan volume data terpisah berkapasitas 100.000 IOPS dengan latensi sub-milidetik untuk database OLTP kritis. Konfigurasi mana yang memenuhi keduanya?'
    },
    options: [
      { en: 'Use an encrypted st1 volume as the boot volume and a gp3 volume for the 100,000 IOPS database.', id: 'Gunakan volume st1 terenkripsi sebagai boot volume dan volume gp3 untuk database 100.000 IOPS.' },
      { en: 'Use an sc1 volume as the boot volume and a gp2 volume for the 100,000 IOPS database.', id: 'Gunakan volume sc1 sebagai boot volume dan volume gp2 untuk database 100.000 IOPS.' },
      { en: 'Use a gp3 SSD volume for boot and an io2 Block Express volume for the 100,000 IOPS database.', id: 'Gunakan volume SSD gp3 untuk boot dan volume io2 Block Express untuk database 100.000 IOPS.' },
      { en: 'Use a gp2 SSD volume for boot and a gp3 volume provisioned at 100,000 IOPS for the database.', id: 'Gunakan volume SSD gp2 untuk boot dan volume gp3 yang diprovisioning 100.000 IOPS untuk database.' }
    ],
    answer: 2,
    why: {
      en: 'HDD-backed EBS volumes (st1 and sc1) cannot be used as EC2 boot volumes, so an SSD volume such as gp3 is the right choice for root storage. Because gp3 tops out at 80,000 IOPS per volume, a 100,000 IOPS sub-millisecond database requires io2 Block Express (which supports up to 256,000 IOPS and 4,000 MiB/s).',
      id: 'Volume EBS berbasis HDD (st1 dan sc1) tidak bisa dipakai sebagai boot volume EC2, jadi SSD seperti gp3 tepat untuk root. Karena batas gp3 adalah 80.000 IOPS per volume, database 100.000 IOPS berlatensi sub-milidetik membutuhkan io2 Block Express (mendukung hingga 256.000 IOPS dan 4.000 MiB/s).'
    },
    wrong: [
      { en: 'KMS encryption does not make st1 bootable, and gp3 supports up to 80,000 IOPS per volume, below 100,000 IOPS.', id: 'Enkripsi KMS tidak membuat st1 bisa boot, dan batas maksimal gp3 adalah 80.000 IOPS per volume.' },
      { en: 'Neither sc1 nor st1 can serve as a boot volume, and gp2 cannot deliver 100,000 IOPS.', id: 'Baik sc1 maupun st1 tidak bisa menjadi boot volume, dan gp2 tidak mampu memberi 100.000 IOPS.' },
      { en: '', id: '' },
      { en: 'A gp3 volume maxes out at 80,000 IOPS per volume and cannot be provisioned at 100,000 IOPS.', id: 'Volume gp3 memiliki batas maksimal 80.000 IOPS per volume sehingga tidak bisa disetel ke 100.000 IOPS.' }
    ],
    keywords: [
      ['root boot volume', 'root boot volume', 'st1/sc1 tidak bisa boot; pakai SSD seperti gp3'],
      ['100,000 IOPS', '100.000 IOPS', 'Melebihi batas gp3 (80.000 IOPS); pilih io2 Block Express']
    ],
    tip: {
      en: 'st1/sc1 are non-bootable; >80,000 IOPS with sub-millisecond latency -> io2 Block Express.',
      id: 'st1/sc1 tidak bisa jadi boot volume; >80.000 IOPS latensi sub-milidetik -> io2 Block Express.'
    }
  },
  {
    id: 'soa-d1-20',
    domain: 1,
    task: '1.3',
    source: 'https://docs.aws.amazon.com/compute-optimizer/latest/ug/what-is-compute-optimizer.html',
    q: {
      en: 'An operations team wants to reduce EC2 and EBS spend across 300 instances without hurting performance. The team already installed the CloudWatch agent to collect memory metrics and tagged workloads by environment. Which AWS service uses machine learning on CloudWatch metrics to recommend optimal sizing for EC2, EBS, ECS, and Lambda?',
      id: 'Tim operasi ingin menekan biaya EC2 dan EBS di 300 instance tanpa menurunkan performa. Tim sudah memasang CloudWatch agent untuk metrik memori dan memberi tag per environment. Layanan AWS mana yang memakai machine learning pada metrik CloudWatch untuk merekomendasikan ukuran optimal EC2, EBS, ECS, dan Lambda?'
    },
    options: [
      { en: 'AWS Trusted Advisor.', id: 'AWS Trusted Advisor.' },
      { en: 'AWS Cost Explorer.', id: 'AWS Cost Explorer.' },
      { en: 'AWS Budgets.', id: 'AWS Budgets.' },
      { en: 'AWS Compute Optimizer.', id: 'AWS Compute Optimizer.' }
    ],
    answer: 3,
    why: {
      en: 'AWS Compute Optimizer analyzes historical CloudWatch metrics, including guest OS memory metrics from the CloudWatch agent, using machine learning to identify over-provisioned or under-provisioned EC2 instances, Auto Scaling groups, EBS volumes, ECS services, and Lambda functions.',
      id: 'AWS Compute Optimizer menganalisis riwayat metrik CloudWatch, termasuk metrik memori dari CloudWatch agent, dengan machine learning untuk menemukan EC2, Auto Scaling group, EBS, ECS, dan Lambda yang kebesaran atau kekecilan.'
    },
    wrong: [
      { en: 'Trusted Advisor flags basic low-utilization EC2 and idle EBS checks, not ML rightsizing across EBS, ECS, and Lambda using CloudWatch agent memory metrics.', id: 'Trusted Advisor hanya memeriksa pemakaian rendah dasar pada EC2/EBS, bukan rekomendasi ML lintas EBS, ECS, dan Lambda dengan metrik memori agen.' },
      { en: 'Cost Explorer analyzes historical billing spend and basic EC2 rightsizing without full ML recommendations across EBS, ECS, and Lambda.', id: 'Cost Explorer menganalisis tren tagihan historis dan rightsizing EC2 dasar tanpa rekomendasi ML penuh untuk EBS, ECS, dan Lambda.' },
      { en: 'AWS Budgets tracks cost and usage thresholds and sends alerts rather than generating ML resource sizing recommendations.', id: 'AWS Budgets memantau ambang biaya dan pemakaian untuk alert, bukan membuat rekomendasi ukuran resource berbasis ML.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['recommend optimal sizing', 'merekomendasikan ukuran optimal', 'Fungsi inti AWS Compute Optimizer'],
      ['machine learning on CloudWatch metrics', 'machine learning pada metrik CloudWatch', 'Compute Optimizer memanfaatkan metrik CPU dan memori agen']
    ],
    tip: {
      en: 'ML rightsizing for EC2, ASG, EBS, ECS, and Lambda from CloudWatch metrics -> AWS Compute Optimizer.',
      id: 'Rightsizing ML untuk EC2, ASG, EBS, ECS, dan Lambda dari metrik CloudWatch -> AWS Compute Optimizer.'
    }
  },
  {
    id: 'soa-d1-21',
    domain: 1,
    task: '1.3',
    source: 'https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/placement-groups.html',
    q: {
      en: 'A trading platform runs six critical Amazon EC2 nodes per Availability Zone. To minimize simultaneous outages from a single underlying hardware rack failure, each node in an Availability Zone must reside on completely separate physical hardware. Which EC2 placement strategy satisfies this requirement?',
      id: 'Sebuah platform trading menjalankan enam node Amazon EC2 kritis per Availability Zone. Untuk meminimalkan gangguan serentak akibat kegagalan satu rack hardware fisik, setiap node di satu Availability Zone wajib berjalan di hardware fisik yang benar-benar terpisah. Strategi penempatan EC2 mana yang memenuhi syarat ini?'
    },
    options: [
      { en: 'Spread placement group.', id: 'Spread placement group.' },
      { en: 'Cluster placement group.', id: 'Cluster placement group.' },
      { en: 'Partition placement group with one partition.', id: 'Partition placement group dengan satu partisi.' },
      { en: 'Dedicated Instances with default placement.', id: 'Dedicated Instances dengan penempatan default.' }
    ],
    answer: 0,
    why: {
      en: 'A Spread placement group places every instance on distinct underlying hardware to minimize correlated failures. It supports up to 7 running instances per Availability Zone per group, making six nodes per AZ an exact fit.',
      id: 'Spread placement group menempatkan setiap instance di hardware fisik terpisah untuk mencegah kegagalan bersamaan. Batasnya hingga 7 instance aktif per Availability Zone per group, sehingga enam node per AZ pas.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'Cluster placement groups pack instances close together inside one AZ for low-latency HPC networking, increasing shared hardware risk.', id: 'Cluster placement group justru merapatkan instance di satu AZ demi latensi rendah HPC, bukan memisahkan rack.' },
      { en: 'A single partition places all six instances in the same logical rack group instead of isolating each node.', id: 'Satu partisi menempatkan keenam instance dalam grup rack yang sama, bukan memisahkan tiap node.' },
      { en: 'Dedicated Instances isolate hardware from other AWS accounts but do not guarantee separate racks among your own six nodes.', id: 'Dedicated Instances memisahkan hardware dari akun AWS lain, tetapi tidak menjamin rack terpisah antar enam node milikmu.' }
    ],
    keywords: [
      ['six critical Amazon EC2 nodes', 'enam node Amazon EC2 kritis', 'Spread mendukung hingga 7 instance aktif per AZ'],
      ['separate physical hardware', 'hardware fisik yang benar-benar terpisah', 'Pilih Spread placement group']
    ],
    tip: {
      en: 'Cluster = low-latency HPC; Spread = distinct racks (max 7 running/AZ); Partition = large distributed fleets.',
      id: 'Cluster = HPC latensi rendah; Spread = rack terpisah (maks 7 aktif/AZ); Partition = armada terdistribusi besar.'
    }
  },
  {
    id: 'soa-d1-22',
    domain: 1,
    task: '1.3',
    source: 'https://docs.aws.amazon.com/AmazonS3/latest/userguide/optimizing-performance.html',
    q: {
      en: 'An analytics pipeline writes 20,000 objects per second under one Amazon S3 bucket key path and starts receiving HTTP 503 Slow Down errors. Separately, remote branch offices push 5 GB video files to S3 over long-distance links and experience frequent timeouts. Which solution resolves both issues?',
      id: 'Sebuah pipeline analitik menulis 20.000 objek per detik di bawah satu jalur key bucket Amazon S3 dan mulai menerima error HTTP 503 Slow Down. Secara terpisah, kantor cabang jarak jauh mengirim file video 5 GB ke S3 dan sering mengalami timeout. Solusi mana yang mengatasi kedua masalah tersebut?'
    },
    options: [
      { en: 'Use S3 Intelligent-Tiering for the 503 errors and raise single-part PUT request timeouts for the 5 GB videos.', id: 'Gunakan S3 Intelligent-Tiering untuk error 503 dan naikkan timeout single-part PUT untuk video 5 GB.' },
      { en: 'Spread object uploads across multiple S3 prefixes and use Multipart Upload with S3 Transfer Acceleration.', id: 'Sebar unggahan objek ke beberapa prefix S3 lalu gunakan Multipart Upload bersama S3 Transfer Acceleration.' },
      { en: 'Spread object uploads across multiple S3 prefixes and upload each 5 GB video using single-part PUT via an S3 VPC endpoint.', id: 'Sebar unggahan objek ke beberapa prefix S3 lalu unggah tiap video 5 GB dengan single-part PUT lewat S3 VPC endpoint.' },
      { en: 'Enable S3 Cross-Region Replication for the 503 errors and use Multipart Upload under the same single prefix.', id: 'Aktifkan S3 Cross-Region Replication untuk error 503 dan pakai Multipart Upload di satu prefix yang sama.' }
    ],
    answer: 1,
    why: {
      en: 'Amazon S3 scales to at least 3,500 PUT/COPY/POST/DELETE and 5,500 GET/HEAD requests per second per partitioned prefix, so distributing 20,000 writes/sec across multiple prefixes eliminates 503 Slow Down errors. For 5 GB remote uploads, Multipart Upload (recommended for objects over 100 MB) enables parallel resilient uploads, while S3 Transfer Acceleration routes traffic over nearby CloudFront edge locations.',
      id: 'Amazon S3 mendukung minimal 3.500 PUT/COPY/POST/DELETE dan 5.500 GET/HEAD per detik per prefix, jadi menyebar 20.000 penulisan per detik ke beberapa prefix menghilangkan 503 Slow Down. Untuk file 5 GB jarak jauh, Multipart Upload (disarankan di atas 100 MB) memungkinkan upload paralel dan resume bagian gagal, sementara S3 Transfer Acceleration mempercepat jalur lewat edge CloudFront.'
    },
    wrong: [
      { en: 'Intelligent-Tiering optimizes storage class cost only, and single-part PUT caps at 5 GB and restarts from zero on drops.', id: 'Intelligent-Tiering hanya mengatur biaya kelas storage, dan single-part PUT mentok di 5 GB serta mengulang dari awal saat putus.' },
      { en: '', id: '' },
      { en: 'Remote branch offices over long-distance internet links cannot use gateway VPC endpoints directly, and single-part PUT fails completely on timeouts.', id: 'Kantor cabang lewat internet jarak jauh tidak memakai gateway VPC endpoint secara langsung, dan single-part PUT gagal total saat timeout.' },
      { en: 'Cross-Region Replication does not raise single-prefix write throughput, so 20,000 PUTs/sec on one prefix still triggers 503 Slow Down.', id: 'Cross-Region Replication tidak menaikkan batas tulis satu prefix, sehingga 20.000 PUT/detik pada satu prefix tetap memicu 503 Slow Down.' }
    ],
    keywords: [
      ['20,000 objects per second under one Amazon S3 bucket key path', '20.000 objek per detik di bawah satu jalur key', 'Sebar ke banyak prefix (batas ~3.500 PUT/dtk per prefix)'],
      ['5 GB video files to S3 over long-distance links', 'file video 5 GB ke S3', 'Pakai Multipart Upload + S3 Transfer Acceleration']
    ],
    tip: {
      en: 'S3 prefix rates (~3,500 PUT / 5,500 GET/s) -> spread prefixes; large remote uploads -> Multipart Upload + Transfer Acceleration.',
      id: 'Batas prefix S3 (~3.500 PUT / 5.500 GET/dtk) -> sebar prefix; upload besar jarak jauh -> Multipart Upload + Transfer Acceleration.'
    }
  },
  {
    id: 'soa-d1-23',
    domain: 1,
    task: '1.3',
    source: 'https://docs.aws.amazon.com/efs/latest/ug/performance.html',
    q: {
      en: 'Linux EC2 instances across three Availability Zones must share a POSIX file system for user uploads. Most files see heavy activity for the first 14 days and remain cold afterward, while overall traffic spikes unpredictably. Which shared storage setup balances performance and cost?',
      id: 'Instance EC2 Linux di tiga Availability Zone harus berbagi file system POSIX untuk unggahan pengguna. Sebagian besar file ramai dipakai selama 14 hari pertama lalu jarang disentuh setelahnya, sementara total trafik melonjak tak menentu. Konfigurasi shared storage mana yang menyeimbangkan performa dan biaya?'
    },
    options: [
      { en: 'Amazon EBS Multi-Attach io2 volume mounted across all three Availability Zones simultaneously.', id: 'Volume Amazon EBS Multi-Attach io2 yang di-mount ke ketiga Availability Zone secara bersamaan.' },
      { en: 'Amazon EFS One Zone with Provisioned throughput mode and no lifecycle policy configured.', id: 'Amazon EFS One Zone dengan mode throughput Provisioned tanpa konfigurasi lifecycle policy.' },
      { en: 'Amazon EFS with Elastic throughput mode and a 14-day lifecycle policy to EFS Infrequent Access.', id: 'Amazon EFS dengan mode throughput Elastic serta lifecycle policy 14 hari ke EFS Infrequent Access.' },
      { en: 'Amazon FSx for Windows File Server Multi-AZ using SMB shares without cold storage tiering.', id: 'Amazon FSx for Windows File Server Multi-AZ dengan share SMB tanpa tiering penyimpanan dingin.' }
    ],
    answer: 2,
    why: {
      en: 'Amazon EFS delivers multi-AZ shared POSIX NFS storage for Linux. Elastic throughput automatically scales throughput up and down for unpredictable traffic without capacity planning, and a 14-day EFS Lifecycle policy automatically tiers older cold files into lower-cost EFS Infrequent Access.',
      id: 'Amazon EFS menyediakan penyimpanan POSIX NFS bersama multi-AZ untuk Linux. Mode Elastic throughput menaik-turunkan throughput otomatis untuk lonjakan tak terduga tanpa capacity planning, dan EFS Lifecycle policy 14 hari otomatis memindahkan file dingin ke kelas EFS Infrequent Access yang lebih hemat.'
    },
    wrong: [
      { en: 'EBS Multi-Attach works only within a single Availability Zone and requires a cluster-aware file system rather than native POSIX NFS.', id: 'EBS Multi-Attach hanya berjalan dalam satu Availability Zone dan butuh cluster-aware file system, bukan POSIX NFS lintas tiga AZ.' },
      { en: 'EFS One Zone fails the three-AZ requirement, Provisioned throughput overpays during quiet periods, and omitting lifecycle keeps cold files on Standard.', id: 'EFS One Zone gagal memenuhi syarat tiga AZ, mode Provisioned boros saat trafik sepi, dan tanpa lifecycle file dingin tetap di kelas mahal.' },
      { en: '', id: '' },
      { en: 'FSx for Windows File Server is built for Windows SMB/Active Directory shares rather than native Linux POSIX NFS with automated IA tiering.', id: 'FSx for Windows File Server ditujukan untuk SMB Windows/Active Directory, bukan Linux POSIX NFS dengan tiering otomatis ke IA.' }
    ],
    keywords: [
      ['three Availability Zones', 'tiga Availability Zone', 'Linux shared POSIX multi-AZ -> Amazon EFS'],
      ['spikes unpredictably', 'melonjak tak menentu', 'Gunakan Elastic throughput + EFS Lifecycle ke IA']
    ],
    tip: {
      en: 'Multi-AZ Linux POSIX files + spiky load + aging files -> EFS Elastic throughput + Lifecycle policy to IA.',
      id: 'File POSIX Linux multi-AZ + beban acak + file menua -> EFS Elastic throughput + Lifecycle policy ke IA.'
    }
  },
  {
    id: 'soa-d1-24',
    domain: 1,
    task: '1.3',
    source: 'https://docs.aws.amazon.com/fsx/latest/LustreGuide/what-is.html',
    q: {
      en: 'A research team runs a high-performance computing machine learning workload on EC2 that requires sub-millisecond shared POSIX storage, hundreds of GB/s of throughput, and native bi-directional data synchronization with a training dataset in Amazon S3. Which shared storage service fits BEST?',
      id: 'Sebuah tim riset menjalankan workload machine learning HPC di EC2 yang butuh shared POSIX storage berlatensi sub-milidetik, throughput ratusan GB/dtk, dan sinkronisasi data dua arah secara native dengan dataset latih di Amazon S3. Layanan shared storage mana yang PALING tepat?'
    },
    options: [
      { en: 'Amazon FSx for Windows File Server.', id: 'Amazon FSx for Windows File Server.' },
      { en: 'Amazon EFS One Zone-IA.', id: 'Amazon EFS One Zone-IA.' },
      { en: 'AWS Storage Gateway Volume Gateway.', id: 'AWS Storage Gateway Volume Gateway.' },
      { en: 'Amazon FSx for Lustre.', id: 'Amazon FSx for Lustre.' }
    ],
    answer: 3,
    why: {
      en: 'Amazon FSx for Lustre is built specifically for compute-intensive HPC and machine learning workloads, providing sub-millisecond latencies, hundreds of GB/s throughput, and native bi-directional data repository integration with Amazon S3.',
      id: 'Amazon FSx for Lustre dibuat khusus untuk workload HPC dan machine learning yang haus komputasi, menawarkan latensi sub-milidetik, throughput ratusan GB/dtk, serta sinkronisasi repositori data dua arah secara native dengan Amazon S3.'
    },
    wrong: [
      { en: 'FSx for Windows File Server provides SMB shares for Windows and Active Directory, not Linux HPC with S3 sync.', id: 'FSx for Windows File Server menyediakan share SMB untuk Windows/AD, bukan HPC Linux terintegrasi S3.' },
      { en: 'EFS One Zone-IA optimizes cost for infrequently accessed files rather than extreme HPC throughput.', id: 'EFS One Zone-IA menghemat biaya file jarang diakses, bukan untuk throughput HPC ekstrem.' },
      { en: 'Volume Gateway presents cloud-backed iSCSI block volumes to on-premises servers, not parallel HPC storage.', id: 'Volume Gateway menyediakan volume blok iSCSI untuk server lokal, bukan storage paralel HPC.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['high-performance computing', 'HPC', 'Pemicu kuat Amazon FSx for Lustre'],
      ['synchronization with a training dataset in Amazon S3', 'sinkronisasi data dua arah secara native dengan dataset latih di Amazon S3', 'Integrasi repositori data native FSx for Lustre']
    ],
    tip: {
      en: 'HPC/ML POSIX storage with hundreds of GB/s and native S3 sync -> Amazon FSx for Lustre.',
      id: 'Storage POSIX HPC/ML ratusan GB/dtk dengan sinkronisasi S3 native -> Amazon FSx for Lustre.'
    }
  },
  {
    id: 'soa-d1-25',
    domain: 1,
    task: '1.3',
    source: 'https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_PerfInsights.html',
    q: {
      en: 'An Amazon RDS for PostgreSQL instance hits 95% CPU every morning, slowing checkout requests. The CloudOps engineer needs to pinpoint which SQL statements and wait events drive the highest DB load, and review proactive tuning advice without installing third-party agents. Which feature should the engineer use?',
      id: 'Instance Amazon RDS for PostgreSQL menyentuh CPU 95% tiap pagi sehingga checkout melambat. CloudOps engineer perlu menemukan pernyataan SQL dan wait events mana yang memicu beban DB tertinggi, serta melihat saran tuning proaktif tanpa memasang agen pihak ketiga. Fitur mana yang harus dipakai?'
    },
    options: [
      { en: 'Amazon CloudWatch Database Insights.', id: 'Amazon CloudWatch Database Insights.' },
      { en: 'Amazon RDS Enhanced Monitoring with the OS process list.', id: 'Amazon RDS Enhanced Monitoring dengan daftar proses OS.' },
      { en: 'Amazon CloudWatch standard RDS metrics.', id: 'Metrik standar RDS di Amazon CloudWatch.' },
      { en: 'Amazon RDS slow query log exports to CloudWatch Logs.', id: 'Ekspor slow query log Amazon RDS ke CloudWatch Logs.' }
    ],
    answer: 0,
    why: {
      en: 'Amazon CloudWatch Database Insights shows database load by wait events, top SQL statements, hosts, and users, and gives proactive recommendations without external agents. It replaced RDS Performance Insights, which reached end of life on July 31, 2026. The exam guide still uses the older name.',
      id: 'Amazon CloudWatch Database Insights menampilkan beban database per wait events, query SQL terberat, host, dan user, plus saran proaktif tanpa agen eksternal. Layanan ini menggantikan RDS Performance Insights yang berakhir 31 Juli 2026. Panduan ujian masih memakai nama lama.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'Enhanced Monitoring collects granular OS-level CPU, memory, and process metrics, not SQL statement breakdowns or database wait events.', id: 'Enhanced Monitoring mengumpulkan metrik level OS seperti CPU, memori, dan proses, bukan rincian SQL atau wait events database.' },
      { en: 'Standard CloudWatch RDS metrics show aggregate instance CPU, memory, and IOPS without identifying individual SQL queries or wait events.', id: 'Metrik standar CloudWatch RDS hanya menampilkan angka agregat CPU, memori, dan IOPS tanpa mengidentifikasi query SQL atau wait events.' },
      { en: 'Slow query logs record statements exceeding a duration threshold, but do not chart database wait events or provide proactive tuning advice.', id: 'Slow query log mencatat query di atas batas durasi, tetapi tidak memetakan wait events database atau memberi saran tuning proaktif.' }
    ],
    keywords: [
      ['SQL statements and wait events', 'pernyataan SQL dan wait events', 'Analisis beban DB di RDS Performance Insights / Database Insights'],
      ['proactive tuning advice', 'saran tuning proaktif', 'Fitur rekomendasi proaktif bawaan']
    ],
    tip: {
      en: 'Top SQL queries and DB wait events on RDS -> RDS Performance Insights (now in CloudWatch Database Insights).',
      id: 'Query SQL berat dan wait events di RDS -> RDS Performance Insights (kini di CloudWatch Database Insights).'
    }
  },
  {
    id: 'soa-d1-26',
    domain: 1,
    task: '1.3',
    source: 'https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/rds-proxy.html',
    q: {
      en: 'An API built on AWS Lambda connects directly to an Amazon RDS for MySQL Multi-AZ instance. During traffic bursts, hundreds of concurrent Lambda invocations exhaust max_connections, and Multi-AZ failovers cause 45-second connection outages. Which AWS solution fixes BOTH issues with minimal code changes?',
      id: 'Sebuah API di AWS Lambda terhubung langsung ke instance Amazon RDS for MySQL Multi-AZ. Saat lonjakan trafik, ratusan eksekusi Lambda bersamaan menghabiskan max_connections, dan failover Multi-AZ memicu putus koneksi 45 detik. Solusi AWS mana yang mengatasi KEDUA masalah ini dengan perubahan kode minimal?'
    },
    options: [
      { en: 'Deploy an Amazon ElastiCache cluster in front of RDS to cache repeated MySQL read queries.', id: 'Deploy cluster Amazon ElastiCache di depan RDS untuk meng-cache kueri baca MySQL berulang.' },
      { en: 'Place Amazon RDS Proxy between Lambda and RDS to pool connections and speed up failover.', id: 'Pasang Amazon RDS Proxy di antara Lambda dan RDS untuk pooling koneksi dan mempercepat failover.' },
      { en: 'Add Amazon RDS Read Replicas and point all Lambda functions at the replica endpoints.', id: 'Tambahkan Amazon RDS Read Replicas lalu arahkan semua fungsi Lambda ke endpoint replica.' },
      { en: 'Raise Lambda reserved concurrency and increase max_connections in the RDS parameter group.', id: 'Naikkan reserved concurrency Lambda dan perbesar max_connections di parameter group RDS.' }
    ],
    answer: 1,
    why: {
      en: 'Amazon RDS Proxy is a managed, highly available proxy that pools and shares database connections across concurrent serverless invocations, preventing max_connections exhaustion, while preserving client connections and cutting failover disruption time significantly.',
      id: 'Amazon RDS Proxy adalah proxy terkelola yang melakukan pooling dan berbagi koneksi antar-invokasi serverless sehingga max_connections tidak habis, sekaligus menjaga koneksi aplikasi dan memangkas waktu gangguan saat failover.'
    },
    wrong: [
      { en: 'ElastiCache requires application cache logic and does not pool write connections or cut primary Multi-AZ failover time.', id: 'ElastiCache butuh perubahan kode cache dan tidak melakukan pooling koneksi tulis atau mempercepat failover primary Multi-AZ.' },
      { en: '', id: '' },
      { en: 'Read Replicas serve read-only queries, do not pool connections across Lambda bursts, and do not accelerate primary write failovers.', id: 'Read Replica hanya melayani baca, tidak melakukan pooling koneksi Lambda, dan tidak mempercepat failover primary.' },
      { en: 'Raising Lambda concurrency increases open connections further, higher max_connections strains DB RAM, and neither speeds up failover.', id: 'Menaikkan concurrency Lambda justru menambah koneksi, max_connections tinggi membebani RAM DB, dan tidak mempercepat failover.' }
    ],
    keywords: [
      ['exhaust max_connections', 'menghabiskan max_connections', 'Atasi dengan connection pooling Amazon RDS Proxy'],
      ['Multi-AZ failovers cause 45-second', 'failover Multi-AZ memicu putus koneksi 45 detik', 'RDS Proxy mempercepat pengalihan koneksi ke primary baru']
    ],
    tip: {
      en: 'Serverless Lambda bursts exhausting RDS connections + faster failover -> Amazon RDS Proxy.',
      id: 'Lonjakan Lambda menghabiskan koneksi RDS + failover lebih cepat -> Amazon RDS Proxy.'
    }
  },
  {
    id: 'soa-d1-27',
    domain: 1,
    task: '1.3',
    source: 'https://docs.aws.amazon.com/datasync/latest/userguide/what-is-datasync.html',
    q: {
      en: 'A media company must migrate 80 TB of active video assets from an on-premises NFS file server to Amazon S3 over a 1 Gbps AWS Direct Connect link. The operations team needs automated recurring runs, business-hour rate throttling, and automatic end-to-end data verification. Which AWS service is the MOST operationally efficient?',
      id: 'Sebuah perusahaan media harus memigrasikan 80 TB aset video aktif dari server file NFS lokal ke Amazon S3 lewat koneksi AWS Direct Connect 1 Gbps. Tim operasi butuh eksekusi berulang otomatis, pembatasan kecepatan di jam kerja, dan verifikasi data menyeluruh secara otomatis. Layanan AWS mana yang PALING efisien secara operasional?'
    },
    options: [
      { en: 'Schedule a custom rsync script in cron on an on-premises Linux server with rate flags.', id: 'Jadwalkan skrip rsync kustom di cron pada server Linux lokal lengkap dengan opsi batas kecepatan.' },
      { en: 'Enable Amazon S3 Transfer Acceleration and upload files via the AWS CLI from a workstation.', id: 'Aktifkan Amazon S3 Transfer Acceleration lalu unggah file memakai AWS CLI dari satu workstation.' },
      { en: 'Deploy an AWS DataSync agent with scheduled tasks, bandwidth limits, and checksum checks.', id: 'Deploy agen AWS DataSync dengan tugas terjadwal, batas bandwidth, dan pemeriksaan checksum.' },
      { en: 'Deploy an Amazon S3 File Gateway appliance on premises to sync the 80 TB archive on demand.', id: 'Deploy appliance Amazon S3 File Gateway di lokasi lokal untuk menyinkronkan arsip 80 TB sesuai permintaan.' }
    ],
    answer: 2,
    why: {
      en: 'AWS DataSync automates high-speed online transfers between on-premises NFS/SMB storage and S3, EFS, or FSx, offering native scheduling, network bandwidth limits, encryption in transit, and automatic end-to-end data integrity verification.',
      id: 'AWS DataSync mengotomatisasi transfer online berkecepatan tinggi antara NFS/SMB lokal dan S3, EFS, atau FSx, lengkap dengan penjadwalan, pembatasan bandwidth, enkripsi in transit, dan verifikasi integritas data otomatis.'
    },
    wrong: [
      { en: 'Custom rsync scripts lack native S3 optimization, managed scheduling, and automated integrity reporting.', id: 'Skrip rsync kustom tidak teroptimasi ke S3 dan merepotkan untuk penjadwalan serta verifikasi integritas.' },
      { en: 'Transfer Acceleration speeds internet uploads via edge locations rather than automated Direct Connect NFS transfers.', id: 'Transfer Acceleration mempercepat upload internet lewat edge, bukan migrasi NFS terjadwal lewat Direct Connect.' },
      { en: '', id: '' },
      { en: 'S3 File Gateway provides ongoing hybrid SMB/NFS access with a local cache rather than scheduled bulk migrations with bandwidth throttling and checksum verification.', id: 'S3 File Gateway untuk akses hybrid SMB/NFS harian dengan cache lokal, bukan migrasi massal terjadwal dengan batas bandwidth dan verifikasi checksum.' }
    ],
    keywords: [
      ['on-premises NFS file server to Amazon S3', 'server file NFS lokal ke Amazon S3', 'Transfer file online terkelola pakai AWS DataSync'],
      ['business-hour rate throttling, and automatic end-to-end data verification', 'pembatasan kecepatan di jam kerja, dan verifikasi data menyeluruh secara otomatis', 'Fitur bawaan AWS DataSync']
    ],
    tip: {
      en: 'Automated online NFS/SMB migration to S3/EFS/FSx with throttling and integrity checks -> AWS DataSync.',
      id: 'Migrasi file online NFS/SMB ke S3/EFS/FSx dengan throttle dan verifikasi integritas -> AWS DataSync.'
    }
  },

  // ===================== DOMAIN 2: Reliability and Business Continuity =====================
  {
    id: 'soa-d2-01',
    domain: 2,
    task: '2.1',
    source: 'https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-warm-pools.html',
    q: {
      en: 'A web tier behind an Application Load Balancer runs in an Amazon EC2 Auto Scaling group. Each new server needs 6 minutes to start services and populate caches before passing health checks. During sudden bursts, Auto Scaling terminates booting servers too early or adds healthy capacity too slowly. Which adjustment resolves both problems?',
      id: 'Lapisan web di belakang Application Load Balancer berjalan dalam satu Amazon EC2 Auto Scaling group. Setiap server baru butuh 6 menit untuk menyalakan layanan dan mengisi cache sebelum lulus health check. Saat lonjakan mendadak, Auto Scaling men-terminate server baru terlalu dini atau menambah kapasitas sehat terlalu lambat. Penyesuaian mana yang mengatasi kedua masalah itu?'
    },
    options: [
      { en: 'Lower the health check grace period to 60 seconds and switch health checks to EC2 status.', id: 'Turunkan health check grace period menjadi 60 detik dan ubah health check ke status EC2.' },
      { en: 'Add a step scaling policy with a 60-second cooldown and disable ELB health checks on the group.', id: 'Tambahkan kebijakan step scaling dengan cooldown 60 detik dan matikan ELB health checks pada grup.' },
      { en: 'Enable scale-in instance protection on every server and lower the Auto Scaling minimum size.', id: 'Aktifkan scale-in instance protection pada tiap server dan turunkan ukuran minimum Auto Scaling.' },
      { en: 'Raise the health check grace period beyond the startup window and add an Auto Scaling warm pool.', id: 'Naikkan health check grace period melewati waktu startup dan tambahkan Auto Scaling warm pool.' }
    ],
    answer: 3,
    why: {
      en: 'If the health check grace period is shorter than the 6-minute startup time, Auto Scaling marks initializing instances unhealthy and terminates them prematurely. Raising the grace period prevents early termination, and an Auto Scaling warm pool keeps pre-initialized instances ready so scale-out capacity joins service rapidly.',
      id: 'Jika health check grace period lebih pendek dari waktu startup 6 menit, Auto Scaling menganggap instance baru gagal dan langsung men-terminate-nya. Menaikkan grace period menghentikan terminasi dini, sementara warm pool menyiapkan instance pra-inisialisasi agar kapasitas baru masuk layanan jauh lebih cepat.'
    },
    wrong: [
      { en: 'A 60-second grace period is shorter than the 6-minute startup time and worsens premature termination.', id: 'Grace period 60 detik jauh lebih singkat dari 6 menit dan memperparah terminasi dini.' },
      { en: 'Step scaling does not shorten the 6-minute boot time, and disabling ELB health checks stops detecting crashed web services.', id: 'Step scaling tidak mempercepat boot 6 menit, dan mematikan ELB health checks menghentikan deteksi layanan web yang crash.' },
      { en: 'Scale-in protection prevents removal during scale-in rather than speeding up boot or fixing startup health checks.', id: 'Scale-in protection hanya menahan penghapusan saat scale-in, bukan memperbaiki startup lambat atau health check awal.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['needs 6 minutes to start', 'butuh 6 menit untuk menyalakan', 'Gunakan Auto Scaling warm pool untuk startup lambat'],
      ['terminates booting servers too early', 'men-terminate server baru terlalu dini', 'Naikkan health check grace period']
    ],
    tip: {
      en: 'Slow-booting EC2 instances terminated early -> raise health check grace period + add an Auto Scaling warm pool.',
      id: 'EC2 lambat boot terlanjur di-terminate -> naikkan health check grace period + tambahkan warm pool.'
    }
  },
  {
    id: 'soa-d2-02',
    domain: 2,
    task: '2.1',
    source: 'https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-predictive-scaling.html',
    q: {
      en: 'An e-commerce portal faces predictable weekday traffic surges at 08:30 AM and occasional unplanned promotional bursts in the afternoon. A CloudOps engineer wants EC2 Auto Scaling capacity ready ahead of the morning surge while still reacting automatically to unplanned afternoon spikes with minimal manual maintenance. Which scaling combination fits BEST?',
      id: 'Sebuah portal e-commerce menghadapi lonjakan trafik rutin setiap pagi hari kerja pukul 08:30 ditambah lonjakan promo tak terduga di sore hari. Seorang CloudOps engineer ingin kapasitas EC2 Auto Scaling sudah siap sebelum lonjakan pagi sekaligus bereaksi otomatis terhadap lonjakan sore dengan pemeliharaan manual minimal. Kombinasi scaling mana yang PALING cocok?'
    },
    options: [
      { en: 'Combine predictive scaling with a target tracking scaling policy on average CPU.', id: 'Gabungkan predictive scaling dengan kebijakan target tracking berdasarkan rata-rata CPU.' },
      { en: 'Configure simple scaling policies with a 30-minute default cooldown on every alarm.', id: 'Konfigurasikan kebijakan simple scaling dengan cooldown default 30 menit di setiap alarm.' },
      { en: 'Configure scheduled scaling alone to double capacity every weekday at 08:30 AM.', id: 'Konfigurasikan scheduled scaling saja untuk menggandakan kapasitas tiap hari kerja pukul 08:30.' },
      { en: 'Use a single target tracking scaling policy on average CPU without proactive scaling.', id: 'Gunakan satu kebijakan target tracking berdasarkan rata-rata CPU tanpa scaling proaktif.' }
    ],
    answer: 0,
    why: {
      en: 'Predictive scaling forecasts recurring daily and weekly load patterns with machine learning and scales capacity out before the 08:30 AM surge (Scheduled scaling also works for fixed times). Pairing it with a target tracking policy handles unexpected afternoon promotional bursts automatically with minimal tuning.',
      id: 'Predictive scaling memprediksi pola beban harian/mingguan dengan machine learning dan menyiapkan kapasitas sebelum 08:30 (Scheduled scaling juga bisa untuk jam pasti). Menggabungkannya dengan target tracking menangani lonjakan promo sore secara otomatis dengan sedikit penyetelan.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'Simple scaling is reactive only, and a 30-minute cooldown delays response to sharp bursts.', id: 'Simple scaling bersifat reaktif dan cooldown 30 menit membuat reaksi terhadap lonjakan sangat lambat.' },
      { en: 'Scheduled scaling alone handles fixed morning peaks but cannot react automatically to unplanned afternoon promotional bursts.', id: 'Scheduled scaling saja hanya menangani puncak pagi terjadwal dan tidak bereaksi otomatis terhadap lonjakan promo sore tak terduga.' },
      { en: 'Target tracking alone is purely reactive, so new instances launch only after the 08:30 AM surge has already arrived.', id: 'Target tracking saja bersifat reaktif sehingga instance baru baru diluncurkan setelah lonjakan 08:30 sudah terjadi.' }
    ],
    keywords: [
      ['predictable weekday traffic surges', 'lonjakan trafik rutin setiap pagi', 'Siapkan kapasitas lebih awal dengan Predictive / Scheduled scaling'],
      ['unplanned promotional bursts', 'lonjakan promo tak terduga', 'Tangani lonjakan mendadak dengan Target Tracking scaling']
    ],
    tip: {
      en: 'Recurring surges + unexpected spikes -> Predictive (or Scheduled) scaling + Target Tracking.',
      id: 'Lonjakan rutin + lonjakan mendadak -> Predictive (atau Scheduled) scaling + Target Tracking.'
    }
  },
  {
    id: 'soa-d2-03',
    domain: 2,
    task: '2.1',
    source: 'https://docs.aws.amazon.com/AmazonElastiCache/latest/dg/WhatIs.html',
    q: {
      en: 'A news website backed by Amazon RDS for MySQL suffers high CPU load during breaking news because 90% of requests fetch the same trending articles and active user sessions. The CloudOps engineer wants to offload repeated reads and store stateless web state with sub-millisecond latency. Which AWS service should be added?',
      id: 'Sebuah situs berita dengan Amazon RDS for MySQL mengalami beban CPU tinggi saat berita viral karena 90% permintaan membaca artikel tren yang sama serta sesi pengguna aktif. CloudOps engineer ingin mengurangi beban baca berulang dan menyimpan state web stateless dengan latensi sub-milidetik. Layanan AWS mana yang sebaiknya ditambahkan?'
    },
    options: [
      { en: 'Amazon RDS Read Replicas deployed across two Availability Zones.', id: 'Amazon RDS Read Replicas yang dipasang di dua Availability Zone.' },
      { en: 'Amazon ElastiCache for Valkey or Redis OSS as an in-memory cache.', id: 'Amazon ElastiCache for Valkey atau Redis OSS sebagai cache in-memory.' },
      { en: 'Amazon DynamoDB Accelerator for offloading MySQL SQL read queries.', id: 'Amazon DynamoDB Accelerator untuk mengurangi kueri baca SQL MySQL.' },
      { en: 'Amazon RDS Proxy placed in front of the MySQL primary instance.', id: 'Amazon RDS Proxy yang dipasang di depan instance primary MySQL.' }
    ],
    answer: 1,
    why: {
      en: 'Amazon ElastiCache (Valkey, Redis OSS, or Memcached) provides sub-millisecond in-memory caching to offload repeated read queries from Amazon RDS and serves as a fast shared session store for stateless web servers.',
      id: 'Amazon ElastiCache (Valkey, Redis OSS, atau Memcached) menyediakan cache in-memory sub-milidetik untuk meringankan beban baca berulang di Amazon RDS sekaligus menyimpan sesi bersama bagi web server stateless.'
    },
    wrong: [
      { en: 'RDS Read Replicas offload SQL reads to disk-backed databases, but do not deliver sub-millisecond in-memory caching or a dedicated session store.', id: 'RDS Read Replica membagi baca SQL ke DB lain, tetapi tidak memberi cache in-memory sub-milidetik atau penyimpanan sesi cepat.' },
      { en: '', id: '' },
      { en: 'DynamoDB Accelerator (DAX) only accelerates Amazon DynamoDB tables, not Amazon RDS for MySQL.', id: 'DynamoDB Accelerator (DAX) hanya bekerja untuk Amazon DynamoDB, bukan Amazon RDS for MySQL.' },
      { en: 'RDS Proxy pools database connections and speeds failover, but does not cache query results or store stateless web sessions in memory.', id: 'RDS Proxy melakukan pooling koneksi dan mempercepat failover, bukan meng-cache hasil kueri atau menyimpan sesi web di memori.' }
    ],
    keywords: [
      ['90% of requests fetch the same trending articles', '90% permintaan membaca artikel tren yang sama', 'Kurangi beban baca RDS dengan cache in-memory'],
      ['sub-millisecond latency', 'latensi sub-milidetik', 'Gunakan Amazon ElastiCache untuk cache dan sesi']
    ],
    tip: {
      en: 'Offload RDS reads + store stateless sessions at sub-millisecond latency -> Amazon ElastiCache.',
      id: 'Kurangi beban baca RDS + simpan sesi sub-milidetik -> Amazon ElastiCache.'
    }
  },
  {
    id: 'soa-d2-04',
    domain: 2,
    task: '2.1',
    source: 'https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/DAX.html',
    q: {
      en: 'A gaming leaderboard runs on Amazon DynamoDB and experiences tenfold read spikes during live tournaments. The engineering team needs microsecond read latency for hot keys without rewriting existing DynamoDB SDK read calls into custom cache-aside logic. Which service meets this requirement with the LEAST code change?',
      id: 'Sebuah papan skor game berjalan di Amazon DynamoDB dan mengalami lonjakan baca sepuluh kali lipat saat turnamen langsung. Tim engineering membutuhkan latensi baca tingkat mikrodetik untuk key populer tanpa menulis ulang panggilan baca SDK DynamoDB menjadi logika cache-aside kustom. Layanan mana yang memenuhi syarat ini dengan perubahan kode PALING sedikit?'
    },
    options: [
      { en: 'Amazon ElastiCache for Memcached with custom application cache-aside logic.', id: 'Amazon ElastiCache for Memcached dengan logika cache-aside kustom di aplikasi.' },
      { en: 'Amazon CloudFront configured to point straight at the DynamoDB table endpoint.', id: 'Amazon CloudFront yang diarahkan langsung ke endpoint tabel DynamoDB.' },
      { en: 'Amazon DynamoDB Accelerator (DAX) in front of the table.', id: 'Amazon DynamoDB Accelerator (DAX) di depan tabel tersebut.' },
      { en: 'Amazon DynamoDB On-Demand capacity mode with Global Tables enabled.', id: 'Mode kapasitas On-Demand Amazon DynamoDB dengan Global Tables aktif.' }
    ],
    answer: 2,
    why: {
      en: 'Amazon DynamoDB Accelerator (DAX) is a fully managed, in-memory cache purpose-built for DynamoDB. It delivers microsecond read latency and stays API-compatible with DynamoDB so applications point their client at DAX instead of writing custom cache-aside code.',
      id: 'Amazon DynamoDB Accelerator (DAX) adalah cache in-memory terkelola khusus DynamoDB yang memberi latensi baca mikrodetik dan kompatibel penuh dengan API DynamoDB sehingga aplikasi cukup mengganti klien tanpa menulis ulang logika cache.'
    },
    wrong: [
      { en: 'ElastiCache requires writing and maintaining custom cache lookup, population, and invalidation code.', id: 'ElastiCache mengharuskan tim menulis dan merawat logika cache-aside sendiri di aplikasi.' },
      { en: 'CloudFront caches HTTP web responses and cannot speak the native DynamoDB SDK API directly.', id: 'CloudFront meng-cache respons HTTP dan tidak berbicara langsung memakai protokol SDK DynamoDB.' },
      { en: '', id: '' },
      { en: 'On-Demand capacity and Global Tables scale throughput across Regions but still deliver single-digit millisecond latency, not microsecond caching.', id: 'Mode On-Demand dan Global Tables menskalakan throughput lintas Region, tetapi tetap berlatensi milidetik bukan mikrodetik.' }
    ],
    keywords: [
      ['Amazon DynamoDB', 'Amazon DynamoDB', 'Cache in-memory khusus DynamoDB adalah DAX'],
      ['microsecond read latency', 'latensi baca tingkat mikrodetik', 'DAX kompatibel API tanpa ubah logika cache-aside']
    ],
    tip: {
      en: 'DynamoDB read-heavy workload + microsecond latency + API-compatible -> Amazon DynamoDB Accelerator (DAX).',
      id: 'DynamoDB banyak baca + latensi mikrodetik + kompatibel API -> Amazon DynamoDB Accelerator (DAX).'
    }
  },
  {
    id: 'soa-d2-05',
    domain: 2,
    task: '2.1',
    source: 'https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_ReadRepl.html',
    q: {
      en: 'A business intelligence team runs heavy SELECT reporting queries against a production Amazon RDS for PostgreSQL Multi-AZ DB instance, slowing customer checkout writes. The CloudOps engineer needs to isolate and scale the read-only workload with minimal operational overhead. What should the engineer do?',
      id: 'Tim analitik menjalankan kueri SELECT laporan yang berat ke production Amazon RDS for PostgreSQL Multi-AZ DB instance sehingga transaksi checkout melambat. CloudOps engineer perlu memisahkan dan menskalakan beban baca laporan dengan beban operasional minimal. Apa yang harus dilakukan?'
    },
    options: [
      { en: 'Point the business intelligence dashboards directly at the Multi-AZ standby DB instance.', id: 'Arahkan dasbor analitik langsung ke instance standby Multi-AZ.' },
      { en: 'Deploy Amazon RDS Proxy in front of the primary instance to separate reporting load.', id: 'Pasang Amazon RDS Proxy di depan instance primary untuk memisahkan beban laporan.' },
      { en: 'Scale the primary DB instance vertically to a larger compute class for all queries.', id: 'Naikkan kelas compute instance DB primary secara vertikal untuk menampung semua kueri.' },
      { en: 'Create Amazon RDS Read Replicas and point the reporting queries to the replica endpoint.', id: 'Buat Amazon RDS Read Replicas lalu arahkan kueri pelaporan ke endpoint replica tersebut.' }
    ],
    answer: 3,
    why: {
      en: 'Amazon RDS Read Replicas replicate data asynchronously from the primary DB instance and expose dedicated read endpoints so analytical queries scale independently without slowing production writes.',
      id: 'Amazon RDS Read Replicas mereplikasi data secara asinkron dari primary dan memberi endpoint baca terpisah agar kueri laporan bisa diskalakan tanpa memperlambat transaksi tulis produksi.'
    },
    wrong: [
      { en: 'A standard RDS Multi-AZ DB instance standby serves automatic failover only and cannot accept read queries.', id: 'Standby pada RDS Multi-AZ DB instance standar hanya untuk failover otomatis dan tidak menerima kueri baca.' },
      { en: 'RDS Proxy pools connections to the same primary database and does not isolate heavy SELECT CPU load from checkout writes.', id: 'RDS Proxy hanya melakukan pooling koneksi ke primary yang sama dan tidak memisahkan beban CPU kueri SELECT dari transaksi tulis.' },
      { en: 'Vertical scaling keeps reporting queries competing with checkout writes on the same primary instance and causes brief downtime during resize.', id: 'Scaling vertikal tetap mencampur kueri laporan dengan transaksi tulis di primary yang sama dan memicu gangguan singkat saat resize.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['heavy SELECT reporting queries', 'kueri SELECT laporan yang berat', 'Pisahkan beban baca dengan RDS Read Replica'],
      ['Multi-AZ DB instance', 'Multi-AZ DB instance', 'Standby Multi-AZ standar untuk HA, bukan beban baca']
    ],
    tip: {
      en: 'Offload RDS read queries -> Read Replicas (standard Multi-AZ standby cannot serve reads).',
      id: 'Pisahkan beban baca RDS -> Read Replicas (standby Multi-AZ standar tidak melayani baca).'
    }
  },
  {
    id: 'soa-d2-06',
    domain: 2,
    task: '2.1',
    source: 'https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/aurora-serverless-v2.html',
    q: {
      en: 'A SaaS platform operates a PostgreSQL-compatible relational database whose load swings between near-idle periods and sudden 20-times bursts lasting only a few minutes. Keeping large fixed instances wastes money, while manual vertical resizing causes interruptions. Which managed database option fits BEST?',
      id: 'Sebuah platform SaaS menjalankan database relasional kompatibel PostgreSQL dengan beban yang berubah drastis dari hampir kosong menjadi lonjakan mendadak 20 kali lipat selama beberapa menit. Menjalankan instance besar tetap terlalu boros, sementara ubah ukuran manual memicu gangguan. Opsi database terkelola mana yang PALING pas?'
    },
    options: [
      { en: 'Amazon Aurora Serverless v2 with configured minimum and maximum ACUs.', id: 'Amazon Aurora Serverless v2 dengan batas minimum dan maksimum ACU yang diatur.' },
      { en: 'Amazon RDS for PostgreSQL Single-AZ resized by an AWS Lambda schedule.', id: 'Amazon RDS for PostgreSQL Single-AZ yang diubah ukurannya lewat jadwal AWS Lambda.' },
      { en: 'Self-managed PostgreSQL installed on a single Amazon EC2 Spot Instance.', id: 'PostgreSQL yang dikelola sendiri di satu Amazon EC2 Spot Instance.' },
      { en: 'An Amazon Redshift provisioned cluster configured with Concurrency Scaling.', id: 'Cluster Amazon Redshift provisioned yang dilengkapi Concurrency Scaling.' }
    ],
    answer: 0,
    why: {
      en: 'Amazon Aurora Serverless v2 automatically scales capacity smoothly in fine-grained Aurora Capacity Units (ACUs) within seconds to absorb sudden bursts without downtime, then scales back down during quiet periods to reduce cost.',
      id: 'Amazon Aurora Serverless v2 otomatis menaikkan dan menurunkan kapasitas secara halus dalam satuan ACU dalam hitungan detik untuk menyerap lonjakan mendadak tanpa downtime, lalu mengecil kembali saat sepi agar hemat.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'Modifying a provisioned RDS DB instance class triggers a reboot interruption and cannot react to sudden minutes-long bursts.', id: 'Mengubah kelas instance RDS biasa memicu reboot dan terlalu lambat untuk lonjakan mendadak beberapa menit.' },
      { en: 'Running a production relational database on one Spot Instance risks sudden interruptions and data unavailability.', id: 'Menjalankan database produksi di satu Spot Instance berisiko mati mendadak saat kapasitas ditarik AWS.' },
      { en: 'Redshift is an analytics data warehouse rather than a transactional PostgreSQL database for spiky SaaS workloads.', id: 'Redshift adalah data warehouse analitik, bukan database OLTP PostgreSQL untuk lonjakan SaaS.' }
    ],
    keywords: [
      ['near-idle periods and sudden 20-times bursts', 'hampir kosong menjadi lonjakan mendadak 20 kali lipat', 'Pilih Amazon Aurora Serverless v2'],
      ['PostgreSQL-compatible', 'kompatibel PostgreSQL', 'Aurora Serverless v2 mendukung PostgreSQL dan MySQL']
    ],
    tip: {
      en: 'Unpredictable spiky relational SQL load with instant granular scaling -> Amazon Aurora Serverless v2.',
      id: 'Beban SQL fluktuatif tak terduga dengan scaling instan halus -> Amazon Aurora Serverless v2.'
    }
  },
  {
    id: 'soa-d2-07',
    domain: 2,
    task: '2.1',
    source: 'https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/capacity-mode.html',
    q: {
      en: 'A mobile game uses Amazon DynamoDB in Provisioned mode with fixed RCUs and WCUs. After a viral launch, CloudWatch shows ThrottledRequests spiking and traffic will stay erratic for weeks. A separate internal inventory table has steady, predictable daily load. Which capacity setup fits both tables BEST?',
      id: 'Sebuah game mobile memakai Amazon DynamoDB mode Provisioned dengan RCU dan WCU tetap. Setelah peluncuran viral, CloudWatch menunjukkan ThrottledRequests melonjak dan trafik akan tetap tak menentu selama berminggu-minggu. Tabel inventaris internal lain punya beban harian stabil dan terprediksi. Pengaturan kapasitas mana yang PALING pas untuk kedua tabel?'
    },
    options: [
      { en: 'Keep fixed Provisioned capacity on the game table and switch the steady inventory table to On-Demand.', id: 'Pertahankan Provisioned tetap di tabel game dan ubah tabel inventaris yang stabil ke On-Demand.' },
      { en: 'Use On-Demand mode for the spiky game table and Provisioned mode with Auto Scaling for inventory.', id: 'Pakai mode On-Demand untuk tabel game yang melonjak dan Provisioned dengan Auto Scaling untuk inventaris.' },
      { en: 'Use Provisioned mode with Auto Scaling on both tables to absorb the viral spikes.', id: 'Pakai mode Provisioned dengan Auto Scaling di kedua tabel untuk menyerap lonjakan viral.' },
      { en: 'Use On-Demand mode on both tables and add DynamoDB Accelerator to the inventory table.', id: 'Pakai mode On-Demand di kedua tabel dan tambahkan DynamoDB Accelerator ke tabel inventaris.' }
    ],
    answer: 1,
    why: {
      en: 'DynamoDB On-Demand mode automatically scales to handle sudden, erratic traffic without manual capacity planning or throttling. For steady, predictable workloads like the inventory table, Provisioned mode with Auto Scaling lowers ongoing cost.',
      id: 'Mode On-Demand DynamoDB otomatis menyerap lonjakan mendadak tak menentu tanpa capacity planning atau throttling. Untuk beban stabil dan terprediksi seperti inventaris, mode Provisioned dengan Auto Scaling jauh lebih hemat biaya.'
    },
    wrong: [
      { en: 'Fixed Provisioned mode caused the viral throttling, and On-Demand costs more for steady predictable load.', id: 'Provisioned tetap justru penyebab throttling saat viral, dan On-Demand lebih mahal untuk beban stabil.' },
      { en: '', id: '' },
      { en: 'Provisioned Auto Scaling adjusts capacity over several minutes, which can still throttle sharp, erratic viral game bursts.', id: 'Auto Scaling pada mode Provisioned butuh beberapa menit untuk menyesuaikan sehingga masih bisa throttling saat lonjakan viral mendadak.' },
      { en: 'Running On-Demand plus DAX on a steady, predictable internal inventory table adds unnecessary ongoing cost.', id: 'Memakai On-Demand ditambah DAX pada tabel inventaris internal yang stabil menambah biaya berjalan yang tidak perlu.' }
    ],
    keywords: [
      ['ThrottledRequests spiking', 'ThrottledRequests melonjak', 'Pindahkan beban tak menentu ke DynamoDB On-Demand'],
      ['steady, predictable daily load', 'beban harian stabil dan terprediksi', 'Pakai Provisioned + Auto Scaling agar hemat']
    ],
    tip: {
      en: 'DynamoDB unpredictable spikes -> On-Demand; steady predictable traffic -> Provisioned + Auto Scaling.',
      id: 'DynamoDB lonjakan tak terduga -> On-Demand; trafik stabil terprediksi -> Provisioned + Auto Scaling.'
    }
  },
  {
    id: 'soa-d2-08',
    domain: 2,
    task: '2.1',
    source: 'https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/Introduction.html',
    q: {
      en: 'A global e-learning platform serves course PDFs and video thumbnails from Amazon S3 and dynamic catalog pages from an Application Load Balancer. Origin servers become overloaded during global exam weeks and distant learners report slow page loads. Which service reduces origin load and improves global latency?',
      id: 'Sebuah platform e-learning global menyajikan PDF materi dan thumbnail video dari Amazon S3 serta halaman katalog dinamis dari Application Load Balancer. Server origin kewalahan saat pekan ujian global dan pengguna jauh mengeluhkan halaman lambat. Layanan mana yang mengurangi beban origin sekaligus mempercepat latensi global?'
    },
    options: [
      { en: 'AWS Global Accelerator routing TCP packets across the AWS network.', id: 'AWS Global Accelerator yang merutekan paket TCP lewat jaringan AWS.' },
      { en: 'Amazon VPC interface endpoints attached to the load balancer subnets.', id: 'Amazon VPC interface endpoint yang dipasang di subnet load balancer.' },
      { en: 'Amazon CloudFront caching content at edge locations in front of S3 and ALB.', id: 'Amazon CloudFront yang meng-cache konten di edge location di depan S3 dan ALB.' },
      { en: 'AWS Transit Gateway linking regional VPCs to learner networks.', id: 'AWS Transit Gateway yang menghubungkan VPC regional ke jaringan pengguna.' }
    ],
    answer: 2,
    why: {
      en: 'Amazon CloudFront is a global content delivery network that caches static assets and cacheable dynamic HTTP/HTTPS responses at Edge Locations close to learners, cutting load on both S3 and ALB origins while lowering global latency.',
      id: 'Amazon CloudFront adalah CDN global yang meng-cache aset statis dan respons HTTP/HTTPS dinamis di Edge Locations dekat pengguna, menurunkan beban origin S3 dan ALB sekaligus mempercepat akses global.'
    },
    wrong: [
      { en: 'Global Accelerator optimizes TCP/UDP network paths over the AWS backbone, but it does not cache HTTP content.', id: 'Global Accelerator mengoptimalkan jalur TCP/UDP di backbone AWS, tetapi tidak menyimpan cache konten HTTP.' },
      { en: 'VPC interface endpoints keep internal AWS API traffic private inside a VPC rather than caching global web traffic.', id: 'VPC interface endpoint untuk trafik API privat dalam VPC, bukan caching web pengguna global.' },
      { en: '', id: '' },
      { en: 'Transit Gateway connects VPCs and on-premises networks rather than caching web assets at global edge locations.', id: 'Transit Gateway menghubungkan antar VPC dan jaringan lokal, bukan caching aset web di edge global.' }
    ],
    keywords: [
      ['Origin servers become overloaded', 'Server origin kewalahan', 'Ringankan origin S3 dan ALB dengan caching edge'],
      ['distant learners report slow page loads', 'pengguna jauh mengeluhkan halaman lambat', 'Gunakan Amazon CloudFront']
    ],
    tip: {
      en: 'Cache HTTP/HTTPS content globally to offload S3 and ALB origins -> Amazon CloudFront.',
      id: 'Cache konten HTTP/HTTPS global untuk meringankan origin S3 dan ALB -> Amazon CloudFront.'
    }
  },
  {
    id: 'soa-d2-09',
    domain: 2,
    task: '2.1',
    source: 'https://docs.aws.amazon.com/AmazonECS/latest/developerguide/service-auto-scaling.html',
    q: {
      en: 'An engineering team runs an Amazon ECS service on AWS Fargate behind an Application Load Balancer. Traffic spikes unpredictably during flash sales, and the team wants the number of running tasks to scale out and back in automatically based on incoming HTTP request volume per target. Which scaling setup should they configure?',
      id: 'Sebuah tim engineering menjalankan layanan Amazon ECS di AWS Fargate di belakang Application Load Balancer. Trafik melonjak tak terduga saat flash sale, dan tim ingin jumlah task aktif naik dan turun otomatis mengikuti volume permintaan HTTP masuk per target. Pengaturan scaling mana yang harus dikonfigurasi?'
    },
    options: [
      { en: 'ECS Scheduled Scaling configured to raise desired task counts during business hours.', id: 'ECS Scheduled Scaling yang diatur menaikkan jumlah task aktif selama jam kerja.' },
      { en: 'EC2 Auto Scaling target tracking attached to an EC2 capacity provider on the cluster.', id: 'Target tracking EC2 Auto Scaling yang dipasang pada EC2 capacity provider di cluster.' },
      { en: 'ECS Service Auto Scaling with a Target Tracking policy on ECSServiceAverageMemoryUtilization.', id: 'ECS Service Auto Scaling dengan kebijakan Target Tracking pada ECSServiceAverageMemoryUtilization.' },
      { en: 'ECS Service Auto Scaling with a Target Tracking policy using ALBRequestCountPerTarget.', id: 'ECS Service Auto Scaling dengan kebijakan Target Tracking memakai ALBRequestCountPerTarget.' }
    ],
    answer: 3,
    why: {
      en: 'ECS Service Auto Scaling supports Target Tracking policies using the predefined ALBRequestCountPerTarget metric, automatically scaling Fargate task counts out during flash sales and back in when request rates subside.',
      id: 'ECS Service Auto Scaling mendukung kebijakan Target Tracking dengan metrik bawaan ALBRequestCountPerTarget untuk menambah task Fargate saat flash sale dan menguranginya lagi saat trafik turun.'
    },
    wrong: [
      { en: 'Scheduled scaling follows fixed calendars and cannot react automatically to unpredictable flash sales.', id: 'Scheduled scaling mengikuti jadwal tetap dan tidak bisa merespons flash sale tak terduga.' },
      { en: 'EC2 Auto Scaling capacity providers manage EC2 container hosts, not serverless AWS Fargate tasks.', id: 'EC2 capacity provider mengelola host EC2, bukan task serverless AWS Fargate.' },
      { en: 'Scaling on memory utilization does not directly track incoming HTTP request volume per target as required.', id: 'Scaling berdasarkan pemakaian memori tidak langsung mengikuti volume permintaan HTTP masuk per target.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['Amazon ECS service on AWS Fargate', 'layanan Amazon ECS di AWS Fargate', 'Gunakan ECS Service Auto Scaling'],
      ['HTTP request volume per target', 'volume permintaan HTTP masuk per target', 'Target Tracking dengan ALBRequestCountPerTarget']
    ],
    tip: {
      en: 'Auto-scale ECS Fargate tasks by ALB request volume -> ECS Service Auto Scaling Target Tracking (ALBRequestCountPerTarget).',
      id: 'Skala otomatis task ECS Fargate ikut volume request ALB -> ECS Service Auto Scaling Target Tracking.'
    }
  },
  {
    id: 'soa-d2-10',
    domain: 2,
    task: '2.2',
    source: 'https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-health-checks.html',
    q: {
      en: 'An Amazon EC2 Auto Scaling group sits behind an Application Load Balancer. Occasionally the web daemon crashes inside an instance while the Linux OS remains responsive. The load balancer stops routing traffic to that server, yet Auto Scaling never terminates or replaces it. What is the root cause and fix?',
      id: 'Sebuah Amazon EC2 Auto Scaling group berada di belakang Application Load Balancer. Sesekali daemon web crash di dalam instance sementara OS Linux tetap responsif. Load balancer berhenti merutekan trafik ke server itu, tetapi Auto Scaling tidak pernah men-terminate atau menggantinya. Apa akar masalah dan perbaikannya?'
    },
    options: [
      { en: 'The ASG still relies on EC2 status checks; change the ASG health check type to ELB.', id: 'ASG masih mengandalkan EC2 status check; ubah tipe health check ASG menjadi ELB.' },
      { en: 'The ALB deregistration delay is too short; increase the draining timeout to 3,600 seconds.', id: 'Deregistration delay ALB terlalu singkat; naikkan batas waktu pengurasan menjadi 3.600 detik.' },
      { en: 'The ASG health check grace period is too long; lower the grace period to 10 seconds.', id: 'Health check grace period ASG terlalu panjang; turunkan grace period menjadi 10 detik.' },
      { en: 'The ASG default cooldown is blocking replacements; lower the cooldown period to 30 seconds.', id: 'Default cooldown ASG menghalangi penggantian; turunkan periode cooldown menjadi 30 detik.' }
    ],
    answer: 0,
    why: {
      en: 'By default, an Auto Scaling group relies only on EC2 status checks, which verify hypervisor and OS reachability but cannot detect a crashed web process. Enabling ELB health checks tells Auto Scaling to act on ALB target group health results and automatically replace unhealthy instances.',
      id: 'Secara default Auto Scaling hanya memakai EC2 status check yang mengecek VM/OS tanpa tahu proses web sudah mati. Mengaktifkan tipe health check ELB membuat Auto Scaling mengikuti status target group ALB dan otomatis mengganti instance yang tidak sehat.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'Deregistration delay controls connection draining when removing a target, not whether Auto Scaling detects failed apps.', id: 'Deregistration delay mengatur lama pengurasan koneksi saat target dicabut, bukan deteksi aplikasi mati.' },
      { en: 'The health check grace period only delays checks right after instance launch; EC2 status checks still miss a crashed web daemon.', id: 'Grace period hanya menunda pengecekan saat startup awal; EC2 status check tetap tidak mendeteksi daemon web yang crash.' },
      { en: 'The default cooldown pauses simple scaling policies and does not prevent Auto Scaling from replacing failed instances.', id: 'Default cooldown hanya menjeda kebijakan simple scaling dan tidak menghalangi penggantian instance yang gagal.' }
    ],
    keywords: [
      ['web daemon crashes inside an instance while the Linux OS remains responsive', 'daemon web crash di dalam instance sementara OS Linux tetap responsif', 'EC2 status check tetap sehat'],
      ['Auto Scaling never terminates or replaces it', 'Auto Scaling tidak pernah men-terminate atau menggantinya', 'Ubah tipe health check ASG ke ELB']
    ],
    tip: {
      en: 'App crashes while EC2 OS stays healthy -> enable ELB health checks on the Auto Scaling group.',
      id: 'Aplikasi crash sementara OS EC2 tetap hidup -> aktifkan ELB health check di Auto Scaling group.'
    }
  },
  {
    id: 'soa-d2-11',
    domain: 2,
    task: '2.2',
    source: 'https://docs.aws.amazon.com/elasticloadbalancing/latest/application/target-group-health-checks.html',
    q: {
      en: 'A CloudOps engineer deploys a new web app behind an Application Load Balancer. The EC2 servers are healthy and return HTTP 301 redirects from / to /login, and their security group permits port 80 from the ALB security group. Still, the target group marks every server Unhealthy. What is the MOST likely cause?',
      id: 'Seorang CloudOps engineer men-deploy aplikasi web baru di belakang Application Load Balancer. Server EC2 sehat dan mengembalikan redirect HTTP 301 dari / ke /login, serta security group-nya mengizinkan port 80 dari security group ALB. Namun target group menandai semua server Unhealthy. Apa penyebab PALING mungkin?'
    },
    options: [
      { en: 'The ALB needs an ACM TLS certificate issued in us-east-1 before target checks succeed.', id: 'ALB membutuhkan sertifikat TLS ACM yang diterbitkan di us-east-1 agar pemeriksaan target lulus.' },
      { en: 'The target group expects HTTP 200 on / by default; update the health path or matcher codes.', id: 'Target group mengharapkan HTTP 200 pada / secara default; ubah path pemeriksaan atau kode sukses.' },
      { en: 'ALB target groups cannot monitor application endpoints listening on plaintext TCP port 80.', id: 'Target group ALB tidak bisa memantau endpoint aplikasi yang berjalan di port TCP 80 plaintext.' },
      { en: 'Security groups are stateless, so an explicit outbound allow back to the ALB is missing.', id: 'Security group bersifat stateless sehingga aturan outbound eksplisit balik ke ALB belum ditambahkan.' }
    ],
    answer: 1,
    why: {
      en: 'By default, an ALB target group probes / and considers only HTTP 200 healthy. Because / returns HTTP 301, every check fails. Pointing the health check to a dedicated /health endpoint returning 200 (or adding 301 to the Matcher success codes) resolves the issue.',
      id: 'Secara default target group ALB memeriksa / dan hanya menganggap HTTP 200 sehat, sehingga respons 301 dinilai gagal. Mengarahkan health check ke endpoint /health yang mengembalikan 200 atau menambahkan 301 di Matcher success codes langsung memperbaikinya.'
    },
    wrong: [
      { en: 'ALB certificates belong in the ALB Region (us-east-1 is for CloudFront) and do not block HTTP health checks.', id: 'Sertifikat ACM untuk ALB berada di Region ALB (us-east-1 khusus CloudFront) dan tidak menghalangi cek HTTP.' },
      { en: '', id: '' },
      { en: 'ALB target groups routinely run HTTP health checks on port 80.', id: 'Target group ALB secara rutin menjalankan health check HTTP pada port 80.' },
      { en: 'Security groups are stateful, so return traffic to the ALB is automatically allowed.', id: 'Security group bersifat stateful sehingga trafik balasan ke ALB otomatis diizinkan.' }
    ],
    keywords: [
      ['return HTTP 301 redirects from /', 'mengembalikan redirect HTTP 301 dari /', 'Default ALB health check hanya menerima HTTP 200'],
      ['marks every server Unhealthy', 'menandai semua server Unhealthy', 'Sesuaikan health check path atau Matcher success codes']
    ],
    tip: {
      en: 'Healthy app marked Unhealthy by ALB when / returns 301/302 -> update health check path or success codes.',
      id: 'Aplikasi sehat ditandai Unhealthy oleh ALB saat / mengembalikan 301/302 -> ubah path atau success codes.'
    }
  },
  {
    id: 'soa-d2-12',
    domain: 2,
    task: '2.2',
    source: 'https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/health-checks-types.html',
    q: {
      en: 'A CloudOps engineer needs Amazon Route 53 failover routing for an internal service running inside a private VPC subnet with no public IP addresses. Standard Route 53 endpoint checks fail because external Route 53 checkers cannot reach private IPs over the internet. How should the engineer monitor this endpoint securely?',
      id: 'Seorang CloudOps engineer butuh failover routing Amazon Route 53 untuk layanan internal di dalam private subnet VPC tanpa alamat IP publik. Pemeriksaan endpoint standar Route 53 gagal karena pemeriksa eksternal Route 53 tidak bisa menjangkau IP privat lewat internet. Bagaimana cara memantau endpoint ini dengan aman?'
    },
    options: [
      { en: 'Configure Route 53 Resolver inbound endpoints so public health checkers reach private IPs.', id: 'Konfigurasikan Route 53 Resolver inbound endpoint agar health checker publik menjangkau IP privat.' },
      { en: 'Create a Route 53 calculated health check combining two private-IP TCP endpoint checks.', id: 'Buat Route 53 calculated health check yang menggabungkan dua TCP endpoint check ke IP privat.' },
      { en: 'Create a Route 53 health check that monitors the state of a CloudWatch alarm.', id: 'Buat Route 53 health check yang memantau status sebuah alarm CloudWatch.' },
      { en: 'Attach a NAT gateway to the private subnet so Route 53 checkers can initiate probes.', id: 'Pasang NAT gateway di private subnet agar pemeriksa Route 53 bisa memulai probe.' }
    ],
    answer: 2,
    why: {
      en: 'Route 53 supports health checks that monitor the state of an Amazon CloudWatch alarm. Because CloudWatch collects metrics from private VPC resources without internet exposure, tying a Route 53 health check to a CloudWatch alarm enables secure failover for private endpoints.',
      id: 'Route 53 mendukung health check yang memantau status alarm Amazon CloudWatch. Karena CloudWatch menerima metrik dari resource privat tanpa ekspos ke internet, menghubungkan health check Route 53 ke alarm CloudWatch memungkinkan failover privat secara aman.'
    },
    wrong: [
      { en: 'Route 53 Resolver inbound endpoints forward DNS queries from on-premises networks, not external HTTP or TCP health check probes.', id: 'Route 53 Resolver inbound endpoint hanya meneruskan kueri DNS dari jaringan lokal, bukan probe health check eksternal.' },
      { en: 'Child endpoint health checks still probe from public AWS checkers and cannot reach private VPC IP addresses.', id: 'Child endpoint health check tetap memeriksa dari jaringan publik AWS sehingga tidak bisa menjangkau IP privat VPC.' },
      { en: '', id: '' },
      { en: 'A NAT gateway allows outbound-initiated traffic only and blocks unsolicited inbound probes from public Route 53 checkers.', id: 'NAT gateway hanya mengizinkan koneksi keluar dari subnet privat dan memblokir probe masuk dari pemeriksa Route 53.' }
    ],
    keywords: [
      ['private VPC subnet with no public IP', 'private subnet VPC tanpa alamat IP publik', 'Route 53 tidak bisa ping IP privat lewat internet'],
      ['Route 53 failover routing', 'failover routing Amazon Route 53', 'Pakai Route 53 health check berbasis CloudWatch alarm']
    ],
    tip: {
      en: 'Route 53 health check for a private VPC resource -> monitor a CloudWatch alarm state.',
      id: 'Route 53 health check untuk resource privat di VPC -> pantau status alarm CloudWatch.'
    }
  },
  {
    id: 'soa-d2-13',
    domain: 2,
    task: '2.2',
    source: 'https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/health-checks-types.html',
    q: {
      en: 'A critical platform depends on three independent microservices: auth, catalog, and checkout. A Route 53 failover record must mark the primary Region unhealthy only when at least two of the three microservice checks fail at the same time. Which Route 53 configuration meets this requirement?',
      id: 'Sebuah platform kritis bergantung pada tiga microservice terpisah: auth, catalog, dan checkout. Record failover Route 53 harus menandai Region utama tidak sehat hanya jika minimal dua dari tiga pemeriksaan microservice gagal bersamaan. Konfigurasi Route 53 mana yang memenuhi syarat ini?'
    },
    options: [
      { en: 'A single HTTPS endpoint health check pointed exclusively at the checkout load balancer.', id: 'Satu HTTPS endpoint health check yang diarahkan khusus ke load balancer checkout.' },
      { en: 'Three separate Route 53 endpoint health checks attached directly to one failover record.', id: 'Tiga Route 53 endpoint health check terpisah yang ditempel langsung pada satu record failover.' },
      { en: 'A Route 53 calculated health check combining all three child checks with threshold 1.', id: 'Route 53 calculated health check yang menggabungkan ketiga child check dengan ambang 1.' },
      { en: 'A Route 53 calculated health check combining all three child checks with threshold 2.', id: 'Route 53 calculated health check yang menggabungkan ketiga child check dengan ambang 2.' }
    ],
    answer: 3,
    why: {
      en: 'A Route 53 calculated health check aggregates up to 256 child health checks and stays healthy when at least the configured threshold of child checks pass. Setting the threshold to 2 healthy out of 3 means the parent flips unhealthy as soon as 2 or more child checks fail.',
      id: 'Route 53 calculated health check menggabungkan beberapa child health check dan tetap sehat selama minimal sejumlah ambang batasnya lulus. Dengan ambang 2 sehat dari 3, parent langsung menjadi unhealthy begitu 2 atau lebih child check gagal.'
    },
    wrong: [
      { en: 'Checking only checkout cannot evaluate combined failures across auth and catalog.', id: 'Memeriksa checkout saja tidak bisa menilai kegagalan gabungan pada auth dan catalog.' },
      { en: 'A Route 53 record can associate with only one health check ID at a time, requiring a parent calculated health check to combine three.', id: 'Satu record Route 53 hanya bisa dihubungkan ke satu ID health check, jadi harus memakai parent calculated health check.' },
      { en: 'With threshold 1, the parent stays healthy as long as one service passes, failing over only when all three fail instead of two.', id: 'Dengan ambang 1, parent tetap sehat selama satu layanan lulus, sehingga baru failover jika ketiganya gagal bukan dua.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['at least two of the three microservice checks fail', 'minimal dua dari tiga pemeriksaan microservice gagal', 'Gunakan Route 53 calculated health check'],
      ['mark the primary Region unhealthy', 'menandai Region utama tidak sehat', 'Gabungkan child health check dengan ambang batas (threshold)']
    ],
    tip: {
      en: 'Combine multiple Route 53 health checks with an N-of-M threshold -> Route 53 calculated health check.',
      id: 'Gabungkan beberapa Route 53 health check dengan ambang N dari M -> calculated health check.'
    }
  },
  {
    id: 'soa-d2-14',
    domain: 2,
    task: '2.2',
    source: 'https://docs.aws.amazon.com/r53recovery/latest/dg/arc-zonal-shift.html',
    q: {
      en: 'A production web tier spans three Availability Zones behind an Application Load Balancer. One Availability Zone develops intermittent packet loss and elevated error rates, known as a gray failure, without going completely offline. The CloudOps engineer needs a fast AWS control to move traffic away from that single AZ without changing application code. Which capability is purpose-built for this?',
      id: 'Lapisan web produksi tersebar di tiga Availability Zone di belakang Application Load Balancer. Satu Availability Zone mengalami packet loss intermiten dan error meningkat (gray failure) tanpa mati total. CloudOps engineer butuh kontrol AWS cepat untuk mengalihkan trafik keluar dari satu AZ itu tanpa mengubah kode aplikasi. Kapabilitas mana yang dibuat khusus untuk ini?'
    },
    options: [
      { en: 'Amazon Application Recovery Controller Zonal Shift and Zonal Autoshift.', id: 'Amazon Application Recovery Controller Zonal Shift dan Zonal Autoshift.' },
      { en: 'Amazon Route 53 failover routing configured across the three AZ subnets.', id: 'Amazon Route 53 failover routing yang diatur di ketiga subnet AZ.' },
      { en: 'AWS Global Accelerator traffic dials adjusted across the three AZs.', id: 'Traffic dial AWS Global Accelerator yang diatur di ketiga AZ tersebut.' },
      { en: 'Disabling cross-zone load balancing on the Application Load Balancer.', id: 'Mematikan cross-zone load balancing pada Application Load Balancer.' }
    ],
    answer: 0,
    why: {
      en: 'Amazon Application Recovery Controller (ARC) provides Zonal Shift (manual temporary shift away from an impaired AZ) and Zonal Autoshift (AWS-initiated automatic shift based on internal telemetry) for supported resources like ALB, NLB, and EKS, plus Routing Control for multi-Region failover.',
      id: 'Amazon Application Recovery Controller (ARC) menyediakan Zonal Shift (pengalihan manual sementara keluar dari AZ terganggu) dan Zonal Autoshift (pengalihan otomatis oleh AWS berbasis telemetri internal) untuk resource seperti ALB, NLB, dan EKS, serta Routing Control untuk failover lintas Region.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'Route 53 failover operates at the regional ALB DNS record level with DNS TTL caching rather than shifting individual ALB AZ nodes instantly.', id: 'Route 53 failover bekerja di level DNS regional ALB dengan cache TTL, bukan menggeser node AZ ALB secara instan.' },
      { en: 'Global Accelerator traffic dials control traffic weights between regional endpoint groups, not individual AZs behind a single ALB.', id: 'Traffic dial Global Accelerator mengatur porsi trafik antar endpoint group Region, bukan per AZ di dalam satu ALB.' },
      { en: 'Disabling cross-zone load balancing does not drain client traffic away from the impaired AZ node.', id: 'Mematikan cross-zone load balancing tidak mengeluarkan trafik klien dari node AZ yang sedang terganggu.' }
    ],
    keywords: [
      ['move traffic away from that single AZ', 'mengalihkan trafik keluar dari satu AZ', 'Amazon Application Recovery Controller (ARC) Zonal Shift'],
      ['gray failure', 'gray failure', 'Zonal Shift dan Zonal Autoshift menangani gangguan parsial AZ']
    ],
    tip: {
      en: 'Rapidly shift traffic away from an impaired AZ during gray failures -> ARC Zonal Shift / Zonal Autoshift.',
      id: 'Alihkan trafik cepat dari AZ terganggu saat gray failure -> ARC Zonal Shift / Zonal Autoshift.'
    }
  },
  {
    id: 'soa-d2-15',
    domain: 2,
    task: '2.2',
    source: 'https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/Concepts.MultiAZSingleStandby.html',
    q: {
      en: 'An enterprise runs a stateful payment ledger on Amazon RDS for MySQL. Compliance mandates zero data loss during a single Availability Zone outage and automatic DNS failover with no manual promotion steps. Which RDS deployment option satisfies both requirements?',
      id: 'Sebuah perusahaan menjalankan buku besar pembayaran stateful di Amazon RDS for MySQL. Kepatuhan mewajibkan nol kehilangan data saat satu Availability Zone padam serta failover DNS otomatis tanpa promosi manual. Opsi deployment RDS mana yang memenuhi kedua syarat ini?'
    },
    options: [
      { en: 'Amazon RDS Single-AZ paired with hourly manual snapshots stored in S3.', id: 'Amazon RDS Single-AZ yang dipasangkan dengan snapshot manual per jam di S3.' },
      { en: 'Amazon RDS Multi-AZ using synchronous replication to a standby instance.', id: 'Amazon RDS Multi-AZ yang memakai replikasi sinkron ke instance standby.' },
      { en: 'Amazon RDS Single-AZ paired with an asynchronous cross-Region Read Replica.', id: 'Amazon RDS Single-AZ yang dipasangkan dengan Read Replica lintas Region asinkron.' },
      { en: 'Daily logical mysqldump backups streamed to Amazon S3 via cron.', id: 'Backup logis mysqldump harian yang dikirim ke Amazon S3 lewat cron.' }
    ],
    answer: 1,
    why: {
      en: 'Amazon RDS Multi-AZ synchronously replicates writes to a standby instance in another Availability Zone and automatically promotes the standby while updating the DB DNS endpoint during a primary or AZ outage, achieving zero data loss for committed writes.',
      id: 'Amazon RDS Multi-AZ mereplikasi setiap penulisan secara sinkron ke standby di Availability Zone lain dan otomatis mempromosikan standby serta memperbarui endpoint DNS saat gangguan AZ tanpa kehilangan data yang sudah commit.'
    },
    wrong: [
      { en: 'Hourly manual snapshots can lose up to an hour of writes and require manual restoration.', id: 'Snapshot manual per jam berisiko kehilangan data hingga 1 jam dan perlu pemulihan manual.' },
      { en: '', id: '' },
      { en: 'Read Replicas replicate asynchronously (risking data loss) and require manual promotion on failover.', id: 'Read Replica memakai replikasi asinkron (berisiko hilang data) dan promosinya harus manual.' },
      { en: 'Daily dumps can lose up to 24 hours of transactions and have slow manual recovery.', id: 'Dump harian berisiko kehilangan transaksi 24 jam dan pemulihannya lambat serta manual.' }
    ],
    keywords: [
      ['zero data loss during a single Availability Zone outage', 'nol kehilangan data saat satu Availability Zone padam', 'Replikasi sinkron Amazon RDS Multi-AZ'],
      ['automatic DNS failover', 'failover DNS otomatis', 'Multi-AZ otomatis mempromosikan standby']
    ],
    tip: {
      en: 'RDS zero-RPO single-AZ failure + automatic failover -> Amazon RDS Multi-AZ.',
      id: 'RDS nol kehilangan data saat gangguan AZ + failover otomatis -> Amazon RDS Multi-AZ.'
    }
  },
  {
    id: 'soa-d2-16',
    domain: 2,
    task: '2.2',
    source: 'https://docs.aws.amazon.com/elasticloadbalancing/latest/network/introduction.html',
    q: {
      en: 'A financial trading API uses raw TCP sockets and requires fixed static IP addresses per Availability Zone so partner firewalls can allowlist them. Connections must load balance across healthy Amazon EC2 targets in multiple Availability Zones with ultra-low latency. Which load balancer should the CloudOps engineer choose?',
      id: 'Sebuah API trading finansial memakai socket TCP mentah dan butuh alamat IP statis tetap per Availability Zone agar firewall mitra bisa memasukkannya ke daftar izin. Koneksi harus dibagi ke target Amazon EC2 sehat di beberapa Availability Zone dengan latensi sangat rendah. Load balancer mana yang harus dipilih CloudOps engineer?'
    },
    options: [
      { en: 'Application Load Balancer configured with HTTP listener rules.', id: 'Application Load Balancer yang dikonfigurasi dengan aturan listener HTTP.' },
      { en: 'Classic Load Balancer deployed across the public subnets.', id: 'Classic Load Balancer yang dipasang di seluruh subnet publik.' },
      { en: 'Network Load Balancer with one Elastic IP assigned per AZ.', id: 'Network Load Balancer dengan satu Elastic IP dipasang per AZ.' },
      { en: 'Gateway Load Balancer forwarding traffic through GENEVE tunnels.', id: 'Gateway Load Balancer yang meneruskan trafik lewat tunnel GENEVE.' }
    ],
    answer: 2,
    why: {
      en: 'Network Load Balancer (NLB) handles Layer 4 TCP, UDP, and TLS traffic with ultra-low latency and supports attaching one static Elastic IP address per Availability Zone for straightforward partner firewall allowlisting.',
      id: 'Network Load Balancer (NLB) menangani trafik Layer 4 TCP, UDP, dan TLS berlatensi sangat rendah serta mendukung pemasangan satu alamat Elastic IP statis per Availability Zone agar mudah di-allowlist di firewall mitra.'
    },
    wrong: [
      { en: 'ALB handles Layer 7 HTTP/HTTPS traffic only and does not provide native static Elastic IPs per AZ.', id: 'ALB hanya menangani trafik Layer 7 HTTP/HTTPS dan tidak menyediakan Elastic IP statis native per AZ.' },
      { en: 'Classic Load Balancer is previous-generation and does not support static Elastic IPs per AZ.', id: 'Classic Load Balancer adalah generasi lama dan tidak mendukung Elastic IP statis per AZ.' },
      { en: '', id: '' },
      { en: 'Gateway Load Balancer routes traffic through third-party inline security appliances using GENEVE rather than serving client TCP APIs.', id: 'Gateway Load Balancer mengarahkan trafik lewat appliance keamanan pihak ketiga via GENEVE, bukan API TCP klien.' }
    ],
    keywords: [
      ['raw TCP sockets', 'socket TCP mentah', 'Layer 4 TCP/UDP -> Network Load Balancer (NLB)'],
      ['fixed static IP addresses per Availability Zone', 'alamat IP statis tetap per Availability Zone', 'NLB mendukung Elastic IP per AZ']
    ],
    tip: {
      en: 'Layer 4 raw TCP/UDP + static Elastic IP per AZ + ultra-low latency -> Network Load Balancer (NLB).',
      id: 'Layer 4 TCP/UDP + Elastic IP statis per AZ + latensi ultra-rendah -> Network Load Balancer (NLB).'
    }
  },
  {
    id: 'soa-d2-17',
    domain: 2,
    task: '2.2',
    source: 'https://docs.aws.amazon.com/elasticloadbalancing/latest/userguide/how-elastic-load-balancing-works.html',
    q: {
      en: 'A team deploys a Network Load Balancer across two Availability Zones. AZ-a hosts two EC2 instances and AZ-b hosts eight EC2 instances. CloudWatch shows the two instances in AZ-a running at 90% CPU while the eight instances in AZ-b sit at 22% CPU. What is the MOST operationally efficient fix?',
      id: 'Sebuah tim men-deploy Network Load Balancer di dua Availability Zone. AZ-a menjalankan dua instance EC2 dan AZ-b menjalankan delapan instance EC2. CloudWatch menunjukkan dua instance di AZ-a ber-CPU 90% sementara delapan instance di AZ-b hanya 22%. Perbaikan mana yang PALING efisien secara operasional?'
    },
    options: [
      { en: 'Replace the Network Load Balancer with an Application Load Balancer using least requests.', id: 'Ganti Network Load Balancer dengan Application Load Balancer bermode least requests.' },
      { en: 'Enable sticky sessions on the Network Load Balancer target groups to rebalance traffic.', id: 'Aktifkan sticky sessions pada target group Network Load Balancer untuk meratakan trafik.' },
      { en: 'Lower the NLB target health check interval from 30 seconds to 10 seconds in both zones.', id: 'Turunkan interval health check target NLB dari 30 detik menjadi 10 detik di kedua zona.' },
      { en: 'Enable cross-zone load balancing on the Network Load Balancer target groups.', id: 'Aktifkan cross-zone load balancing pada target group Network Load Balancer.' }
    ],
    answer: 3,
    why: {
      en: 'Cross-zone load balancing is disabled by default on Network Load Balancers, so each AZ node receives 50% of traffic and divides it only among local targets (25% per instance in AZ-a versus 6.25% in AZ-b). Enabling cross-zone load balancing distributes connections evenly across all 10 healthy targets (and rebalancing the ASG across AZs also helps avoid cross-AZ data transfer charges).',
      id: 'Pada Network Load Balancer, cross-zone load balancing mati secara default sehingga tiap AZ menerima 50% trafik dan hanya membaginya ke target lokal (25% per instance di AZ-a vs 6,25% di AZ-b). Mengaktifkan cross-zone load balancing meratakan koneksi ke seluruh 10 instance sehat (dan menyeimbangkan ASG antar AZ membantu menghindari biaya transfer lintas AZ).'
    },
    wrong: [
      { en: 'Replacing the NLB with an ALB adds migration overhead and breaks Layer 4 workloads when a single NLB setting fixes the imbalance.', id: 'Mengganti NLB dengan ALB menambah kerja migrasi dan tidak cocok untuk workload Layer 4 padahal satu pengaturan NLB sudah cukup.' },
      { en: 'Sticky sessions pin client IPs to the same target and do not distribute traffic evenly across Availability Zones.', id: 'Sticky sessions mengikat IP klien ke target yang sama dan tidak meratakan trafik lintas Availability Zone.' },
      { en: 'Changing health check intervals does not alter how an NLB splits traffic between AZs.', id: 'Mengubah interval health check tidak mengubah pembagian trafik NLB antar AZ.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['Network Load Balancer across two Availability Zones', 'Network Load Balancer di dua Availability Zone', 'Cross-zone load balancing mati secara default di NLB'],
      ['two EC2 instances and AZ-b hosts eight EC2 instances', 'dua instance EC2 dan AZ-b menjalankan delapan instance EC2', 'Aktifkan cross-zone load balancing agar beban merata']
    ],
    tip: {
      en: 'Uneven NLB load across AZs with unequal target counts -> enable cross-zone load balancing (disabled by default on NLB).',
      id: 'Beban NLB timpang antar AZ -> aktifkan cross-zone load balancing (default mati di NLB).'
    }
  },
  {
    id: 'soa-d2-18',
    domain: 2,
    task: '2.3',
    source: 'https://docs.aws.amazon.com/aws-backup/latest/devguide/whatisbackup.html',
    q: {
      en: 'A company must automatically back up Amazon EBS volumes, RDS databases, DynamoDB tables, EFS file systems, and S3 buckets tagged with Backup=Daily across multiple AWS accounts, keep recovery points for 90 days, and copy them to a disaster recovery Region. Which service achieves this with the LEAST operational overhead?',
      id: 'Sebuah perusahaan wajib mem-backup otomatis volume Amazon EBS, database RDS, tabel DynamoDB, file system EFS, dan bucket S3 bertag Backup=Daily lintas beberapa akun AWS, menyimpan recovery point selama 90 hari, serta menyalinnya ke Region disaster recovery. Layanan mana yang mencapainya dengan beban operasional PALING rendah?'
    },
    options: [
      { en: 'AWS Backup with tag-based Backup Plans, Organizations policies, and cross-Region copies.', id: 'AWS Backup dengan Backup Plans berbasis tag, kebijakan Organizations, dan salinan lintas Region.' },
      { en: 'Amazon Data Lifecycle Manager policies deployed across every database and storage tier.', id: 'Kebijakan Amazon Data Lifecycle Manager yang dipasang di setiap layanan database dan storage.' },
      { en: 'EventBridge schedules triggering custom cross-Region Lambda snapshot scripts per service.', id: 'Jadwal EventBridge yang memicu skrip snapshot Lambda kustom per layanan.' },
      { en: 'Configure separate native backup policies inside RDS, DynamoDB, and S3 in each account.', id: 'Atur kebijakan backup bawaan secara terpisah di dalam RDS, DynamoDB, dan S3 di tiap akun.' }
    ],
    answer: 0,
    why: {
      en: 'AWS Backup unifies policy-driven backup automation across EBS, RDS, DynamoDB, EFS, FSx, and S3 using tag-based resource assignments, AWS Organizations backup policies, 90-day retention lifecycles, and automated cross-Region copies.',
      id: 'AWS Backup menyatukan otomatisasi backup berbasis tag untuk EBS, RDS, DynamoDB, EFS, FSx, dan S3 dengan kebijakan AWS Organizations, retensi 90 hari, dan salinan otomatis lintas Region.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'Data Lifecycle Manager manages only EBS snapshots and EBS-backed AMIs, not RDS, DynamoDB, EFS, or S3.', id: 'Data Lifecycle Manager hanya mengurus snapshot EBS dan AMI, bukan RDS, DynamoDB, EFS, atau S3.' },
      { en: 'Maintaining separate Lambda snapshot scripts across services and accounts creates heavy ongoing code overhead.', id: 'Merawat skrip Lambda terpisah untuk tiap layanan dan akun menambah beban kode yang berat.' },
      { en: 'Managing per-service backup policies in every account misses unified tag-based governance for EBS and EFS and adds heavy operational overhead.', id: 'Mengelola kebijakan backup terpisah per layanan di tiap akun tidak mencakup tata kelola tag terpusat untuk EBS/EFS dan menambah beban operasional.' }
    ],
    keywords: [
      ['EBS volumes, RDS databases, DynamoDB tables, EFS file systems, and S3 buckets', 'volume Amazon EBS, database RDS, tabel DynamoDB, file system EFS, dan bucket S3', 'Backup terpusat lintas layanan memakai AWS Backup'],
      ['tagged with Backup=Daily', 'bertag Backup=Daily', 'AWS Backup Plans mendukung penugasan tag dan salinan lintas Region']
    ],
    tip: {
      en: 'Centralized tag-based backups across EBS, RDS, DynamoDB, EFS, and S3 + cross-Region copy -> AWS Backup.',
      id: 'Backup terpusat berbasis tag lintas layanan + salinan lintas Region -> AWS Backup.'
    }
  },
  {
    id: 'soa-d2-19',
    domain: 2,
    task: '2.3',
    source: 'https://docs.aws.amazon.com/aws-backup/latest/devguide/vault-lock.html',
    q: {
      en: 'A regulated financial firm stores critical recovery points in AWS Backup vaults. Regulators mandate that once written, nobody, including the root user, can delete or shorten the 7-year retention period, and backups must survive if the primary AWS account is compromised. Which pair of AWS Backup capabilities satisfies BOTH requirements?',
      id: 'Sebuah lembaga keuangan teregulasi menyimpan recovery point kritis di vault AWS Backup. Regulator mewajibkan bahwa setelah tersimpan, tidak seorang pun termasuk root user bisa menghapus atau memperpendek masa retensi 7 tahun, dan backup harus tetap selamat jika akun AWS utama diretas. Pasangan fitur AWS Backup mana yang memenuhi KEDUA syarat ini?'
    },
    options: [
      { en: 'AWS Backup Vault Lock in Governance mode and cross-account backup copy.', id: 'AWS Backup Vault Lock dalam Governance mode dan salinan backup lintas akun.' },
      { en: 'AWS Backup Vault Lock in Compliance mode and cross-account backup copy.', id: 'AWS Backup Vault Lock dalam Compliance mode dan salinan backup lintas akun.' },
      { en: 'AWS Backup Vault Lock in Compliance mode and cross-Region copy in the same account.', id: 'AWS Backup Vault Lock dalam Compliance mode dan salinan lintas Region di akun sama.' },
      { en: 'An AWS Backup vault access policy denying deletes and cross-account backup copy.', id: 'Vault access policy AWS Backup yang menolak hapus dan salinan backup lintas akun.' }
    ],
    answer: 1,
    why: {
      en: 'AWS Backup Vault Lock in Compliance mode enforces Write-Once-Read-Many (WORM) immutability so nobody, not even the root user, can delete recovery points or reduce retention after the cooling-off period. Automated cross-account copy to an isolated backup account ensures recovery even if the primary account is compromised.',
      id: 'AWS Backup Vault Lock (Compliance mode) menegakkan sifat WORM sehingga tidak ada yang bisa menghapus recovery point atau memperpendek retensi termasuk root user. Salinan otomatis lintas akun ke akun backup terisolasi melindungi data meski akun utama diretas.'
    },
    wrong: [
      { en: 'Governance mode still lets privileged IAM users or the root user remove the vault lock and delete recovery points.', id: 'Governance mode masih memungkinkan IAM user berhak tinggi atau root user melepas kunci vault dan menghapus recovery point.' },
      { en: '', id: '' },
      { en: 'Copying backups within the same AWS account does not isolate recovery points if the primary account itself is compromised.', id: 'Menyalin backup di akun AWS yang sama tidak melindungi recovery point bila akun utama sendiri yang diretas.' },
      { en: 'A vault access policy can be modified or removed by the root user or a privileged admin, failing the immutability rule.', id: 'Vault access policy masih bisa diubah atau dihapus oleh root user atau admin berhak tinggi sehingga gagal memenuhi aturan tak bisa dihapus.' }
    ],
    keywords: [
      ['including the root user, can delete', 'termasuk root user bisa menghapus', 'Kunci WORM memakai AWS Backup Vault Lock (Compliance mode)'],
      ['primary AWS account is compromised', 'akun AWS utama diretas', 'Lindungi dengan cross-account backup copy ke akun terisolasi']
    ],
    tip: {
      en: 'Immutable backups (even vs root) + primary account compromise defense -> AWS Backup Vault Lock + cross-account copy.',
      id: 'Backup tak bisa dihapus (termasuk root) + tahan akun diretas -> AWS Backup Vault Lock + cross-account copy.'
    }
  },
  {
    id: 'soa-d2-20',
    domain: 2,
    task: '2.3',
    source: 'https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_PIT.html',
    q: {
      en: 'At 10:17 AM, a developer accidentally runs DROP TABLE on a production Amazon RDS for PostgreSQL database that has automated backups enabled with 7-day retention. The CloudOps engineer initiates a Point-in-Time Restore to 10:16 AM to minimize data loss. What happens during this RDS restore operation?',
      id: 'Pada pukul 10:17, seorang developer tidak sengaja menjalankan DROP TABLE di database produksi Amazon RDS for PostgreSQL yang punya automated backups berretensi 7 hari. CloudOps engineer menjalankan Point-in-Time Restore ke pukul 10:16 untuk meminimalkan kehilangan data. Apa yang terjadi saat operasi restore RDS ini?'
    },
    options: [
      { en: 'RDS rolls back the existing primary DB instance in place while keeping its original DNS endpoint.', id: 'RDS melakukan rollback pada primary DB instance yang ada di tempat dengan endpoint DNS lama.' },
      { en: 'RDS restores only to the last nightly automated snapshot, discarding all commits since midnight.', id: 'RDS hanya memulihkan ke snapshot otomatis malam sebelumnya sehingga semua commit sejak tengah malam hilang.' },
      { en: 'RDS launches a new DB instance restored to 10:16 AM with a new DNS endpoint.', id: 'RDS meluncurkan DB instance baru yang dipulihkan ke pukul 10:16 dengan endpoint DNS baru.' },
      { en: 'RDS pauses all write traffic across every database in the Region until recovery finishes.', id: 'RDS menjeda seluruh trafik tulis pada semua database di Region tersebut sampai pemulihan selesai.' }
    ],
    answer: 2,
    why: {
      en: 'RDS Point-in-Time Restore combines the latest daily snapshot with archived transaction logs to recover to a specific second. Critically, RDS never overwrites the existing DB instance in place; it always creates a brand-new DB instance with a new endpoint, so operators update application endpoints or swap instance names after verifying data.',
      id: 'RDS Point-in-Time Restore menggabungkan snapshot harian terakhir dengan transaction log untuk pulih tepat ke detik tertentu. RDS tidak pernah menimpa instance lama di tempat; ia selalu membuat DB instance baru dengan endpoint baru sehingga tim perlu memperbarui endpoint aplikasi atau menukar nama instance setelah verifikasi.'
    },
    wrong: [
      { en: 'RDS never rolls back an existing DB instance in place; every PITR creates a new DB instance.', id: 'RDS tidak pernah rollback in-place; setiap PITR selalu membuat DB instance baru.' },
      { en: 'Automated backups continuously archive transaction logs (every 5 minutes), allowing per-second recovery rather than midnight-only restores.', id: 'Automated backups menyimpan transaction log secara berkala sehingga pemulihan bisa ke detik spesifik, bukan cuma snapshot tengah malam.' },
      { en: '', id: '' },
      { en: 'Restoring an RDS instance does not pause other databases in the AWS Region.', id: 'Restore satu instance RDS tidak menjeda database lain di AWS Region tersebut.' }
    ],
    keywords: [
      ['Point-in-Time Restore to 10:16 AM', 'Point-in-Time Restore ke pukul 10:16', 'Pulih ke detik tertentu dari snapshot + transaction logs'],
      ['What happens during this RDS restore operation', 'Apa yang terjadi saat operasi restore RDS ini', 'RDS selalu membuat DB instance baru dengan endpoint baru']
    ],
    tip: {
      en: 'RDS PITR recovers to an exact second and always creates a new DB instance with a new DNS endpoint.',
      id: 'RDS PITR pulih ke detik spesifik dan selalu membuat DB instance baru dengan endpoint DNS baru.'
    }
  },
  {
    id: 'soa-d2-21',
    domain: 2,
    task: '2.3',
    source: 'https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Point-in-time-recovery.html',
    q: {
      en: 'A faulty release script overwrote thousands of items in a production Amazon DynamoDB table 20 minutes ago. Continuous backups via Point-in-Time Recovery were already turned on for the table. How should the CloudOps engineer restore the data from 25 minutes ago with minimal effort?',
      id: 'Sebuah skrip rilis bermasalah menimpa ribuan item di tabel produksi Amazon DynamoDB 20 menit lalu. Backup berkelanjutan melalui Point-in-Time Recovery sudah aktif pada tabel tersebut. Bagaimana cara CloudOps engineer memulihkan data dari 25 menit lalu dengan usaha minimal?'
    },
    options: [
      { en: 'Restore the latest on-demand DynamoDB backup in place over the production table.', id: 'Pulihkan backup on-demand DynamoDB terbaru secara in-place menimpa tabel produksi.' },
      { en: 'Run DynamoDB PITR to roll back overwritten items in place inside the existing table.', id: 'Jalankan DynamoDB PITR untuk membatalkan item tertimpa di tempat pada tabel yang sama.' },
      { en: 'Export the current DynamoDB table to S3 and re-import it to undo recent writes.', id: 'Ekspor tabel DynamoDB saat ini ke S3 lalu impor ulang untuk membatalkan penulisan terbaru.' },
      { en: 'Run DynamoDB PITR to recover the earlier timestamp into a new table and cut over.', id: 'Jalankan DynamoDB PITR untuk memulihkan timestamp sebelumnya ke tabel baru lalu alihkan aplikasi.' }
    ],
    answer: 3,
    why: {
      en: 'DynamoDB Point-in-Time Recovery (PITR) maintains continuous per-second backups (up to 35 days) and restores the exact table state from any timestamp into a brand-new DynamoDB table without degrading production throughput.',
      id: 'DynamoDB Point-in-Time Recovery (PITR) menjaga backup berkelanjutan per detik (hingga 35 hari) dan memulihkan kondisi tabel di timestamp mana pun ke tabel DynamoDB baru tanpa mengganggu performa produksi.'
    },
    wrong: [
      { en: 'On-demand backups must be manually created beforehand (not per-second continuous) and DynamoDB never restores in place.', id: 'Backup on-demand harus dibuat manual sebelumnya (bukan per detik) dan DynamoDB tidak pernah restore in-place.' },
      { en: 'DynamoDB PITR cannot roll back or overwrite an existing table in place; it always restores into a new table.', id: 'DynamoDB PITR tidak bisa rollback atau menimpa tabel yang ada di tempat; ia selalu membuat tabel baru.' },
      { en: 'Exporting the current table captures the already-overwritten items and adds unnecessary S3 round-trip effort.', id: 'Mengekspor tabel saat ini hanya mengambil data yang sudah tertimpa dan menambah langkah S3 yang tidak perlu.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['overwrote thousands of items', 'menimpa ribuan item', 'Pulihkan ke waktu sebelum insiden'],
      ['Point-in-Time Recovery', 'Point-in-Time Recovery', 'Restore ke tabel DynamoDB baru pada timestamp pilihan']
    ],
    tip: {
      en: 'DynamoDB accidental overwrite or deletion -> PITR restores to a new table at per-second precision.',
      id: 'Item DynamoDB tertimpa atau terhapus -> PITR memulihkan ke tabel baru per detik.'
    }
  },
  {
    id: 'soa-d2-22',
    domain: 2,
    task: '2.3',
    source: 'https://docs.aws.amazon.com/AmazonS3/latest/userguide/Versioning.html',
    q: {
      en: 'A legal archive stores signed contracts in Amazon S3. A CloudOps engineer must ensure that accidentally overwritten or deleted contracts can be recovered from prior states, and that permanent version removal is blocked even if IAM credentials are compromised. Which S3 combination meets both requirements?',
      id: 'Sebuah arsip hukum menyimpan kontrak bertanda tangan di Amazon S3. CloudOps engineer harus memastikan kontrak yang tak sengaja tertimpa atau terhapus bisa dikembalikan ke kondisi sebelumnya, dan penghapusan permanen versi diblokir meski kredensial IAM diretas. Kombinasi S3 mana yang memenuhi keduanya?'
    },
    options: [
      { en: 'Enable S3 Versioning together with S3 Object Lock or MFA Delete.', id: 'Aktifkan S3 Versioning bersama S3 Object Lock atau MFA Delete.' },
      { en: 'Enable S3 Versioning alone with a bucket policy denying s3:DeleteObject.', id: 'Aktifkan S3 Versioning saja dengan bucket policy yang menolak s3:DeleteObject.' },
      { en: 'Enable S3 Cross-Region Replication to another bucket in the same account.', id: 'Aktifkan S3 Cross-Region Replication ke bucket lain di dalam akun yang sama.' },
      { en: 'Enable S3 Block Public Access together with S3 Lifecycle rules to Glacier.', id: 'Aktifkan S3 Block Public Access bersama aturan S3 Lifecycle ke Glacier.' }
    ],
    answer: 0,
    why: {
      en: 'S3 Versioning keeps prior object versions (and adds delete markers on standard DELETE requests) so overwritten or deleted contracts can be restored. Pairing Versioning with S3 Object Lock (WORM retention) or MFA Delete prevents unauthorized permanent deletion of versions even if IAM credentials are stolen.',
      id: 'S3 Versioning menyimpan setiap versi objek lama (penghapusan biasa hanya menaruh delete marker) agar file tertimpa atau terhapus bisa dipulihkan. Memadukannya dengan S3 Object Lock (retensi WORM) atau MFA Delete mencegah penghapusan versi permanen meski kredensial IAM diretas.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'Without Object Lock or MFA Delete, compromised admin IAM credentials can still edit the bucket policy and delete object versions permanently.', id: 'Tanpa Object Lock atau MFA Delete, kredensial IAM admin yang diretas tetap bisa mengubah bucket policy lalu menghapus versi secara permanen.' },
      { en: 'Replicating to another bucket in the same account without Object Lock still allows compromised IAM credentials to delete versions in both buckets.', id: 'Replikasi ke bucket lain di akun sama tanpa Object Lock tetap memungkinkan kredensial IAM yang diretas menghapus versi di kedua bucket.' },
      { en: 'Block Public Access stops public exposure and Lifecycle changes storage class; neither keeps overwritten versions or blocks compromised IAM deletes.', id: 'Block Public Access mencegah akses publik dan Lifecycle memindah kelas storage, bukan menyimpan versi lama atau memblokir hapus dari IAM terkompromi.' }
    ],
    keywords: [
      ['accidentally overwritten or deleted contracts', 'kontrak yang tak sengaja tertimpa atau terhapus', 'Aktifkan S3 Versioning'],
      ['permanent version removal is blocked', 'penghapusan permanen versi diblokir', 'Tambahkan S3 Object Lock atau MFA Delete']
    ],
    tip: {
      en: 'Recover overwritten or deleted S3 files -> S3 Versioning + Object Lock (or MFA Delete).',
      id: 'Pulihkan file S3 tertimpa atau terhapus -> S3 Versioning + Object Lock (atau MFA Delete).'
    }
  },
  {
    id: 'soa-d2-23',
    domain: 2,
    task: '2.3',
    source: 'https://docs.aws.amazon.com/fsx/latest/WindowsGuide/shadow-copies-fsxW.html',
    q: {
      en: 'Staff store shared departmental spreadsheets on Amazon FSx for Windows File Server. When someone accidentally corrupts a file, users need to roll back to an earlier point-in-time copy from earlier that day directly from Windows File Explorer without filing an IT ticket. Which native FSx feature enables this?',
      id: 'Karyawan menyimpan spreadsheet departemen bersama di Amazon FSx for Windows File Server. Saat seseorang tidak sengaja merusak file, pengguna ingin mengembalikan salinan dari waktu lebih awal di hari yang sama langsung dari Windows File Explorer tanpa membuat tiket IT. Fitur bawaan FSx mana yang memungkinkan ini?'
    },
    options: [
      { en: 'FSx for Windows File Server automatic daily backups.', id: 'Backup harian otomatis pada FSx for Windows File Server.' },
      { en: 'Volume Shadow Copies enabled on the FSx file system.', id: 'Volume Shadow Copies yang diaktifkan pada file system FSx.' },
      { en: 'AWS Backup automated restore jobs for Amazon FSx.', id: 'Job restore otomatis AWS Backup untuk Amazon FSx.' },
      { en: 'Data Deduplication enabled on the FSx file system.', id: 'Data Deduplication yang diaktifkan pada file system FSx.' }
    ],
    answer: 1,
    why: {
      en: 'Amazon FSx for Windows File Server natively supports Windows Volume Shadow Copies (Previous Versions), allowing end users to browse and restore earlier file versions themselves right inside Windows File Explorer.',
      id: 'Amazon FSx for Windows File Server secara native mendukung Windows Volume Shadow Copies (Previous Versions), sehingga pengguna bisa melihat dan mengembalikan versi file sebelumnya langsung dari Windows File Explorer tanpa bantuan IT.'
    },
    wrong: [
      { en: 'FSx automatic daily backups restore an entire new file system via admin actions, not self-service per-file rollback in File Explorer.', id: 'Backup harian otomatis FSx memulihkan seluruh file system lewat admin, bukan pemulihan file mandiri di File Explorer.' },
      { en: '', id: '' },
      { en: 'AWS Backup restore jobs require an IT administrator to initiate recovery rather than letting users restore earlier versions themselves.', id: 'Job restore AWS Backup memerlukan admin IT untuk menjalankan pemulihan, bukan pemulihan mandiri oleh pengguna.' },
      { en: 'Data Deduplication saves disk space by removing duplicate data blocks; it does not keep previous file versions for recovery.', id: 'Data Deduplication hanya menghemat ruang disk dengan menghapus blok duplikat, bukan menyimpan versi file sebelumnya.' }
    ],
    keywords: [
      ['Amazon FSx for Windows File Server', 'Amazon FSx for Windows File Server', 'Mendukung Windows Shadow Copies'],
      ['Windows File Explorer without filing an IT ticket', 'Windows File Explorer tanpa membuat tiket IT', 'Pemulihan mandiri lewat Previous Versions / Shadow Copies']
    ],
    tip: {
      en: 'FSx for Windows user self-service file version restore -> Windows Shadow Copies.',
      id: 'Pemulihan versi file mandiri oleh pengguna di FSx for Windows -> Windows Shadow Copies.'
    }
  },
  {
    id: 'soa-d2-24',
    domain: 2,
    task: '2.3',
    source: 'https://docs.aws.amazon.com/whitepapers/latest/disaster-recovery-workloads-on-aws/disaster-recovery-options-in-the-cloud.html',
    q: {
      en: 'A retail company runs a critical storefront in us-east-1 and plans a Disaster Recovery architecture in us-west-2. Leadership sets an RTO of 15 minutes and an RPO under 5 minutes, while requiring lower secondary-Region compute spend than running full production capacity in both Regions. Which DR strategy fits BEST?',
      id: 'Sebuah perusahaan ritel menjalankan toko online kritis di us-east-1 dan merancang arsitektur Disaster Recovery di us-west-2. Manajemen menetapkan RTO 15 menit dan RPO di bawah 5 menit, sambil mewajibkan biaya compute Region sekunder lebih rendah daripada menjalankan kapasitas produksi penuh di kedua Region. Strategi DR mana yang PALING pas?'
    },
    options: [
      { en: 'Backup and Restore using cross-Region snapshots and CloudFormation templates.', id: 'Backup and Restore memakai snapshot lintas Region dan template CloudFormation.' },
      { en: 'Multi-site Active/Active running 100% full production fleets in both Regions.', id: 'Multi-site Active/Active dengan armada produksi penuh 100% di kedua Region.' },
      { en: 'Warm Standby running a scaled-down working stack with continuous replication.', id: 'Warm Standby menjalankan stack aktif versi kecil dengan replikasi data terus-menerus.' },
      { en: 'Pilot Light replicating data continuously while keeping application compute switched off.', id: 'Pilot Light mereplikasi data terus-menerus sementara compute aplikasi dimatikan.' }
    ],
    answer: 2,
    why: {
      en: 'Warm Standby combines continuous data replication (meeting an RPO under 5 minutes) with a scaled-down but fully functional copy of the application already running in us-west-2. During failover, scaling up existing compute fits a 15-minute RTO at far lower ongoing cost than Multi-site Active/Active.',
      id: 'Warm Standby menggabungkan replikasi data terus-menerus (memenuhi RPO di bawah 5 menit) dengan salinan aplikasi skala kecil yang sudah menyala di us-west-2. Saat failover, cukup scale-up untuk memenuhi RTO 15 menit dengan biaya jauh lebih hemat daripada Active/Active.'
    },
    wrong: [
      { en: 'Backup and Restore is the cheapest strategy but usually takes hours to rebuild, missing a 15-minute RTO and 5-minute RPO.', id: 'Backup and Restore paling murah tetapi biasanya butuh berjam-jam, gagal memenuhi RTO 15 menit dan RPO 5 menit.' },
      { en: 'Running 100% full production capacity in both Regions violates the lower standby compute cost requirement.', id: 'Menjalankan kapasitas 100% di kedua Region melanggar syarat biaya compute standby lebih hemat.' },
      { en: '', id: '' },
      { en: 'Pilot Light meets the RPO, but provisioning and starting turned-off application servers at failover puts a 15-minute RTO at risk.', id: 'Pilot Light memenuhi RPO, tetapi menyalakan server aplikasi yang mati saat failover membuat RTO 15 menit berisiko terlewat.' }
    ],
    keywords: [
      ['RTO of 15 minutes and an RPO under 5 minutes', 'RTO 15 menit dan RPO di bawah 5 menit', 'Butuh stack kecil yang sudah siap scale-up'],
      ['lower secondary-Region compute spend than running full production capacity', 'biaya compute Region sekunder lebih rendah daripada menjalankan kapasitas produksi penuh', 'Pilih Warm Standby bukan Active/Active']
    ],
    tip: {
      en: 'DR ladder: Backup & Restore (hrs) -> Pilot Light (tens of min) -> Warm Standby (min) -> Active/Active (near-zero).',
      id: 'Tangga DR: Backup & Restore (jam) -> Pilot Light (puluhan menit) -> Warm Standby (menit) -> Active/Active (mendekati nol).'
    }
  },
  {
    id: 'soa-d2-25',
    domain: 2,
    task: '2.3',
    source: 'https://docs.aws.amazon.com/whitepapers/latest/disaster-recovery-workloads-on-aws/disaster-recovery-options-in-the-cloud.html',
    q: {
      en: 'A non-critical internal archiving portal can tolerate up to 8 hours of downtime (RTO) and 4 hours of data loss (RPO) during a regional outage. Management instructs the CloudOps team to minimize ongoing Disaster Recovery spend in the secondary Region. Which DR strategy should the team implement?',
      id: 'Sebuah portal arsip internal non-kritis bisa menoleransi downtime hingga 8 jam (RTO) dan kehilangan data 4 jam (RPO) saat gangguan regional. Manajemen meminta tim CloudOps menekan biaya berjalan Disaster Recovery di Region sekunder seminimal mungkin. Strategi DR mana yang harus diterapkan?'
    },
    options: [
      { en: 'Multi-site Active/Active serving live requests in both AWS Regions.', id: 'Multi-site Active/Active yang melayani permintaan aktif di kedua AWS Region.' },
      { en: 'Warm Standby running an active scaled-down fleet in the secondary Region.', id: 'Warm Standby yang terus menjalankan armada skala kecil di Region sekunder.' },
      { en: 'Pilot Light replicating an Aurora Global Database into the secondary Region.', id: 'Pilot Light yang mereplikasi Aurora Global Database ke Region sekunder.' },
      { en: 'Backup and Restore copying snapshots and CloudFormation templates across Regions.', id: 'Backup and Restore menyalin snapshot dan template CloudFormation lintas Region.' }
    ],
    answer: 3,
    why: {
      en: 'Backup and Restore has the lowest ongoing DR cost because no compute or database instances run in the secondary Region until a disaster occurs. Copying 4-hour snapshots and CloudFormation templates cross-Region easily satisfies an 8-hour RTO and 4-hour RPO.',
      id: 'Backup and Restore punya biaya DR berjalan paling murah karena tidak ada compute atau DB menyala di Region sekunder sampai bencana terjadi. Menyalin snapshot tiap 4 jam dan template CloudFormation lintas Region sudah memenuhi RTO 8 jam dan RPO 4 jam.'
    },
    wrong: [
      { en: 'Active/Active is the costliest DR pattern and unnecessary for an 8-hour RTO.', id: 'Active/Active adalah pola DR termahal dan berlebihan untuk RTO 8 jam.' },
      { en: 'Warm Standby incurs continuous compute and database charges in the DR Region.', id: 'Warm Standby menanggung biaya compute dan DB berjalan terus di Region DR.' },
      { en: 'An always-on Aurora Global Database secondary cluster adds ongoing cost unnecessary for a 4-hour RPO.', id: 'Cluster sekunder Aurora Global Database yang terus aktif menambah biaya yang tidak perlu untuk RPO 4 jam.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['8 hours of downtime (RTO) and 4 hours of data loss (RPO)', 'downtime hingga 8 jam (RTO) dan kehilangan data 4 jam (RPO)', 'RTO/RPO jam cocok untuk Backup and Restore'],
      ['minimize ongoing Disaster Recovery spend', 'menekan biaya berjalan Disaster Recovery', 'Tidak ada compute/DB aktif sebelum bencana']
    ],
    tip: {
      en: 'Hours of RTO/RPO + lowest ongoing DR cost -> Backup and Restore with IaC templates in the DR Region.',
      id: 'RTO/RPO hitungan jam + biaya DR paling hemat -> Backup and Restore + template IaC di Region DR.'
    }
  },
  {
    id: 'soa-d2-26',
    domain: 2,
    task: '2.3',
    source: 'https://docs.aws.amazon.com/whitepapers/latest/disaster-recovery-workloads-on-aws/disaster-recovery-options-in-the-cloud.html',
    q: {
      en: 'A global banking platform requires near-zero RTO and near-zero RPO across two AWS Regions so customers experience virtually no interruption even if an entire Region fails. Both Regions must serve live production traffic simultaneously at full scale. Which DR strategy meets these requirements?',
      id: 'Sebuah platform perbankan global mewajibkan RTO mendekati nol dan RPO mendekati nol di dua AWS Region agar nasabah nyaris tidak merasakan gangguan meski satu Region padam total. Kedua Region wajib melayani trafik produksi aktif secara bersamaan dengan skala penuh. Strategi DR mana yang memenuhi syarat ini?'
    },
    options: [
      { en: 'Multi-site Active/Active with health-checked routing and multi-Region replication.', id: 'Multi-site Active/Active dengan routing ber-health check dan replikasi multi-Region.' },
      { en: 'Backup and Restore with automated daily Amazon S3 cross-Region snapshots.', id: 'Backup and Restore dengan snapshot harian otomatis Amazon S3 lintas Region.' },
      { en: 'Pilot Light with stopped EC2 fleets waiting in the secondary Region.', id: 'Pilot Light dengan armada EC2 dimatikan menunggu di Region sekunder.' },
      { en: 'Warm Standby running a single small instance in the secondary Region.', id: 'Warm Standby yang menjalankan satu instance kecil di Region sekunder.' }
    ],
    answer: 0,
    why: {
      en: 'Multi-site Active/Active runs full production workloads simultaneously in both Regions using real-time cross-Region replication (such as DynamoDB Global Tables or Aurora Global Database) and automated Route 53 or Global Accelerator routing, delivering near-zero RTO and RPO.',
      id: 'Multi-site Active/Active menjalankan workload produksi penuh serentak di kedua Region dengan replikasi real-time lintas Region (seperti DynamoDB Global Tables atau Aurora Global Database) serta routing otomatis Route 53 atau Global Accelerator, mencapai RTO dan RPO mendekati nol.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'Backup and Restore takes hours to recover and cannot serve live traffic in both Regions.', id: 'Backup and Restore butuh berjam-jam untuk pulih dan tidak melayani trafik bersamaan di dua Region.' },
      { en: 'Pilot Light keeps application servers off in the secondary Region and cannot serve simultaneous live load.', id: 'Pilot Light mematikan server aplikasi di Region sekunder sehingga tidak bisa melayani trafik serentak.' },
      { en: 'A scaled-down Warm Standby stack still requires scaling up during failover rather than serving full live traffic continuously.', id: 'Warm Standby skala kecil tetap butuh waktu scale-up dan tidak melayani beban penuh secara bersamaan.' }
    ],
    keywords: [
      ['near-zero RTO and near-zero RPO', 'RTO mendekati nol dan RPO mendekati nol', 'Pilih Multi-site Active/Active'],
      ['serve live production traffic simultaneously', 'melayani trafik produksi aktif secara bersamaan', 'Kedua Region aktif penuh dengan replikasi global']
    ],
    tip: {
      en: 'Near-zero RTO/RPO + both Regions serving live traffic -> Multi-site Active/Active.',
      id: 'RTO/RPO mendekati nol + kedua Region melayani trafik -> Multi-site Active/Active.'
    }
  },
  {
    id: 'soa-d2-27',
    domain: 2,
    task: '2.3',
    source: 'https://docs.aws.amazon.com/filegateway/latest/files3/what-is-file-s3.html',
    q: {
      en: 'A factory keeps 40 TB of historical CAD drawings on premises. Engineers need low-latency local SMB access to the newest 2 TB of files, while all 40 TB must be durably stored as objects in Amazon S3 without rewriting legacy desktop applications. Which AWS service provides this hybrid storage setup?',
      id: 'Sebuah pabrik menyimpan 40 TB gambar CAD historis di lokasi lokal. Para engineer butuh akses SMB lokal berlatensi rendah untuk 2 TB file terbaru, sementara seluruh 40 TB harus tersimpan tahan lama sebagai objek di Amazon S3 tanpa mengubah aplikasi desktop lama. Layanan AWS mana yang menyediakan arsitektur storage hybrid ini?'
    },
    options: [
      { en: 'AWS DataSync configured to run scheduled transfers from the local SMB server to S3.', id: 'AWS DataSync yang dijadwalkan mentransfer file dari server SMB lokal ke S3.' },
      { en: 'Amazon S3 File Gateway deployed locally with a fast disk cache.', id: 'Amazon S3 File Gateway yang dipasang di lokasi lokal dengan cache lokal.' },
      { en: 'AWS Storage Gateway Volume Gateway in Cached mode exposing iSCSI block volumes.', id: 'AWS Storage Gateway Volume Gateway mode Cached yang menyediakan volume blok iSCSI.' },
      { en: 'Amazon FSx for Windows File Server accessed directly over AWS Site-to-Site VPN.', id: 'Amazon FSx for Windows File Server yang diakses langsung lewat AWS Site-to-Site VPN.' }
    ],
    answer: 1,
    why: {
      en: 'Amazon S3 File Gateway (part of AWS Storage Gateway) presents Amazon S3 buckets as standard on-premises SMB or NFS file shares, keeping the frequently accessed 2 TB working set in a low-latency local cache while durably storing all 40 TB as native objects in S3.',
      id: 'Amazon S3 File Gateway (bagian dari AWS Storage Gateway) menyajikan bucket S3 sebagai share SMB atau NFS lokal di on-premises, menyimpan 2 TB data aktif di cache lokal berlatensi rendah sambil menyimpan seluruh 40 TB secara tahan lama di S3.'
    },
    wrong: [
      { en: 'DataSync runs scheduled bulk transfers rather than presenting a continuously cached local SMB share backed by S3.', id: 'DataSync hanya mentransfer data berkala, bukan menyediakan share SMB lokal dengan cache transparan ke S3.' },
      { en: '', id: '' },
      { en: 'Volume Gateway exposes iSCSI block volumes backed by EBS snapshots rather than storing files as native S3 objects over SMB.', id: 'Volume Gateway menyediakan volume blok iSCSI ber-backup EBS snapshot, bukan menyimpan file sebagai objek S3 native lewat SMB.' },
      { en: 'FSx for Windows stores files in AWS without a local on-premises cache and does not store them directly as S3 objects.', id: 'FSx for Windows menyimpan file di AWS tanpa cache lokal on-premises dan tidak menyimpannya langsung sebagai objek S3.' }
    ],
    keywords: [
      ['low-latency local SMB access', 'akses SMB lokal berlatensi rendah', 'Cache lokal + protokol SMB memakai S3 File Gateway'],
      ['stored as objects in Amazon S3', 'tersimpan tahan lama sebagai objek di Amazon S3', 'AWS Storage Gateway S3 File Gateway']
    ],
    tip: {
      en: 'On-prem SMB/NFS with local hot cache backed by S3 -> AWS Storage Gateway (S3 File Gateway).',
      id: 'Share SMB/NFS lokal dengan cache panas + backend S3 -> AWS Storage Gateway (S3 File Gateway).'
    }
  },

  // ===================== DOMAIN 3: Deployment, Provisioning, and Automation =====================
  {
    id: 'soa-d3-01',
    domain: 3,
    task: '3.1',
    source: 'https://docs.aws.amazon.com/imagebuilder/latest/userguide/what-is-image-builder.html',
    q: {
      en: 'A security team requires all EC2 instances and ECS containers across 15 AWS accounts to run hardened, CIS-compliant base images rebuilt weekly with current OS patches and tested automatically before release. Which AWS service automates building, testing, and sharing both AMIs and container images?',
      id: 'Tim keamanan mewajibkan seluruh instance EC2 dan kontainer ECS di 15 akun AWS memakai base image terhardening sesuai CIS yang dibangun ulang tiap minggu dengan patch OS terbaru dan diuji otomatis sebelum dirilis. Layanan AWS mana yang mengotomatisasi build, pengujian, dan distribusi AMI sekaligus image kontainer?'
    },
    options: [
      { en: 'AWS Systems Manager Patch Manager with scheduled maintenance windows.', id: 'AWS Systems Manager Patch Manager dengan jendela pemeliharaan terjadwal.' },
      { en: 'Amazon Data Lifecycle Manager with cross-account snapshot policies.', id: 'Amazon Data Lifecycle Manager dengan kebijakan snapshot lintas akun.' },
      { en: 'Amazon EC2 Image Builder distributing golden AMIs and ECR artifacts.', id: 'Amazon EC2 Image Builder yang mendistribusikan AMI dan image kontainer ECR.' },
      { en: 'Amazon ECR lifecycle policies paired with AWS Systems Manager Automation snapshots.', id: 'Kebijakan lifecycle Amazon ECR dipasangkan dengan snapshot AWS Systems Manager Automation.' }
    ],
    answer: 2,
    why: {
      en: 'Amazon EC2 Image Builder provides automated pipelines with recipes, CIS or custom hardening components, automated validation tests, weekly schedules, and multi-account/multi-Region distribution for both Golden AMIs and container images pushed to Amazon ECR.',
      id: 'Amazon EC2 Image Builder menyediakan pipeline otomatis lengkap dengan recipe, komponen hardening CIS, uji validasi otomatis, jadwal mingguan, serta distribusi multi-akun dan multi-Region untuk Golden AMI maupun image kontainer ke Amazon ECR.'
    },
    wrong: [
      { en: 'Patch Manager patches already-running instances rather than building, testing, and distributing Golden AMIs and container images.', id: 'Patch Manager mem-patch instance yang sedang berjalan, bukan membangun, menguji, dan mendistribusikan AMI dan image kontainer.' },
      { en: 'Data Lifecycle Manager automates EBS snapshots and basic AMIs without CIS hardening, automated tests, or container image pipelines.', id: 'Data Lifecycle Manager hanya mengurus snapshot EBS dan AMI dasar tanpa hardening CIS, tes otomatis, atau build kontainer.' },
      { en: '', id: '' },
      { en: 'ECR lifecycle policies only expire old container images, and basic Automation snapshots lack CIS hardening recipes and validation tests.', id: 'ECR lifecycle policy hanya menghapus image lama, dan snapshot Automation biasa tidak punya recipe hardening CIS maupun uji validasi.' }
    ],
    keywords: [
      ['hardened, CIS-compliant base images rebuilt weekly', 'base image terhardening sesuai CIS yang dibangun ulang tiap minggu', 'Bangun otomatis memakai Amazon EC2 Image Builder'],
      ['both AMIs and container images', 'AMI sekaligus image kontainer', 'Image Builder mendukung AMI dan image kontainer ke ECR']
    ],
    tip: {
      en: 'Automated hardened Golden AMIs + container images pushed to ECR -> Amazon EC2 Image Builder.',
      id: 'Pipeline otomatis Golden AMI + image kontainer ke ECR -> Amazon EC2 Image Builder.'
    }
  },
  {
    id: 'soa-d3-02',
    domain: 3,
    task: '3.1',
    source: 'https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-updating-stacks-changesets.html',
    q: {
      en: 'A CloudOps engineer must update a production AWS CloudFormation stack containing an Amazon RDS database and a VPC. Before applying the modified template, the engineer needs to verify whether any resource will be replaced or deleted as a result of the edit. What should the engineer do FIRST?',
      id: 'Seorang CloudOps engineer harus memperbarui stack produksi AWS CloudFormation yang berisi database Amazon RDS dan VPC. Sebelum menerapkan template yang diubah, engineer perlu memastikan apakah ada resource yang akan diganti atau dihapus akibat perubahan itu. Apa yang harus dilakukan PERTAMA kali?'
    },
    options: [
      { en: 'Run delete-stack and redeploy the updated template into a fresh staging Region.', id: 'Jalankan delete-stack lalu deploy ulang template baru di Region staging yang bersih.' },
      { en: 'Enable CloudFormation termination protection and run update-stack immediately.', id: 'Aktifkan termination protection CloudFormation lalu jalankan update-stack segera.' },
      { en: 'Run cloudformation validate-template via the AWS CLI before calling update-stack.', id: 'Jalankan cloudformation validate-template lewat AWS CLI sebelum memanggil update-stack.' },
      { en: 'Create and review a CloudFormation change set before executing the update.', id: 'Buat dan tinjau CloudFormation change set sebelum mengeksekusi pembaruan.' }
    ],
    answer: 3,
    why: {
      en: 'A CloudFormation change set previews the exact actions CloudFormation will take, explicitly flagging whether each resource will be modified in place, replaced (Replacement: True), or deleted before any live infrastructure changes.',
      id: 'CloudFormation change set mempratinjau aksi persis yang akan dijalankan, termasuk menandai apakah resource diubah di tempat, diganti (Replacement: True), atau dihapus sebelum perubahan nyata dilakukan.'
    },
    wrong: [
      { en: 'Deleting a production stack causes immediate downtime and potential data loss.', id: 'Menghapus stack produksi langsung memicu downtime dan risiko kehilangan data.' },
      { en: 'Termination protection only blocks deleting the entire stack; it does not stop update-stack from replacing an RDS database.', id: 'Termination protection hanya memblokir hapus stack, bukan mencegah update-stack mengganti database RDS.' },
      { en: 'validate-template checks YAML/JSON syntax only; it never predicts whether existing stack resources will be replaced or deleted.', id: 'validate-template hanya mengecek sintaks YAML/JSON dan tidak pernah memprediksi apakah resource aktif akan diganti atau dihapus.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['verify whether any resource will be replaced or deleted', 'memastikan apakah ada resource yang akan diganti atau dihapus', 'Pratinjau dampak update lewat CloudFormation change set'],
      ['Before applying the modified template', 'Sebelum menerapkan template yang diubah', 'Tinjau change set sebelum eksekusi']
    ],
    tip: {
      en: 'Preview CloudFormation updates for replacements or deletions before applying -> Change Sets.',
      id: 'Pratinjau update CloudFormation sebelum eksekusi untuk cek replacement/deletion -> Change Sets.'
    }
  },
  {
    id: 'soa-d3-03',
    domain: 3,
    task: '3.1',
    source: 'https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-stack-drift.html',
    q: {
      en: 'During an emergency weekend incident, an on-call engineer manually edited security group rules and EC2 instance types directly in the AWS Management Console for resources originally provisioned by AWS CloudFormation. On Monday morning, the CloudOps lead needs to list every resource whose live state differs from the template. Which feature should the lead run?',
      id: 'Saat insiden darurat akhir pekan, engineer on-call mengubah aturan security group dan tipe instance EC2 secara manual di AWS Management Console untuk resource yang awalnya dibuat oleh AWS CloudFormation. Pada Senin pagi, CloudOps lead perlu mendaftar semua resource yang kondisi aktifnya berbeda dari template. Fitur mana yang harus dijalankan?'
    },
    options: [
      { en: 'CloudFormation drift detection on the production stack.', id: 'CloudFormation drift detection pada stack produksi tersebut.' },
      { en: 'CloudFormation change sets comparing the current template.', id: 'CloudFormation change sets yang membandingkan template saat ini.' },
      { en: 'CloudFormation stack events history in the console.', id: 'Riwayat CloudFormation stack events di konsol.' },
      { en: 'AWS CloudFormation Guard validation on the template.', id: 'Validasi AWS CloudFormation Guard pada file template.' }
    ],
    answer: 0,
    why: {
      en: 'CloudFormation drift detection compares the live configuration of supported stack resources against their expected template property values and pinpoints out-of-band manual changes.',
      id: 'CloudFormation drift detection membandingkan konfigurasi aktual resource di AWS dengan properti template yang diharapkan lalu menunjukkan perubahan manual di luar jalur IaC.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'Change sets compare a proposed template to the last deployed template; they do not inspect live resources for manual console edits.', id: 'Change set membandingkan template baru dengan template lama dan tidak memeriksa perubahan manual langsung di konsol.' },
      { en: 'Stack events record only actions executed by CloudFormation itself and never capture out-of-band console edits.', id: 'Stack events hanya mencatat aksi yang dijalankan CloudFormation dan tidak merekam perubahan manual di konsol.' },
      { en: 'CloudFormation Guard checks templates against static compliance rules before deployment rather than detecting live resource drift.', id: 'CloudFormation Guard memvalidasi aturan kepatuhan statis pada file template sebelum deploy, bukan mendeteksi drift live.' }
    ],
    keywords: [
      ['manually edited', 'mengubah aturan security group dan tipe instance EC2 secara manual', 'Perubahan manual di luar template IaC'],
      ['live state differs from the template', 'kondisi aktifnya berbeda dari template', 'Gunakan CloudFormation drift detection']
    ],
    tip: {
      en: 'Identify manual out-of-band console edits against a CloudFormation template -> Drift Detection.',
      id: 'Deteksi perubahan manual di luar template CloudFormation -> Drift Detection.'
    }
  },
  {
    id: 'soa-d3-04',
    domain: 3,
    task: '3.1',
    source: 'https://docs.aws.amazon.com/AWSCloudFormation/latest/TemplateReference/aws-attribute-deletionpolicy.html',
    q: {
      en: 'A CloudFormation template defines an Amazon RDS DB instance and an Amazon S3 bucket. Management requires that deleting the stack automatically snapshots the RDS database while preserving the S3 bucket, and that routine stack updates cannot accidentally replace or remove the production RDS instance. Which pair of CloudFormation controls enforces BOTH rules?',
      id: 'Sebuah template CloudFormation mendefinisikan DB instance Amazon RDS dan bucket Amazon S3. Manajemen mewajibkan penghapusan stack otomatis membuat snapshot RDS sambil mempertahankan bucket S3, serta update stack rutin tidak boleh tak sengaja mengganti atau menghapus RDS produksi. Pasangan kontrol CloudFormation mana yang menegakkan KEDUA aturan ini?'
    },
    options: [
      { en: 'Stack termination protection plus a DeletionPolicy set to Delete on both resources.', id: 'Termination protection pada stack ditambah DeletionPolicy Delete pada kedua resource.' },
      { en: 'DeletionPolicy on the RDS and S3 resources plus a Stack Policy for updates.', id: 'DeletionPolicy pada resource RDS dan S3 ditambah Stack Policy untuk update.' },
      { en: 'UpdateReplacePolicy on both resources plus termination protection for stack updates.', id: 'UpdateReplacePolicy pada kedua resource ditambah termination protection untuk update.' },
      { en: 'DeletionPolicy set to Retain on both resources with drift detection enabled.', id: 'DeletionPolicy Retain pada kedua resource dengan drift detection diaktifkan.' }
    ],
    answer: 1,
    why: {
      en: 'DeletionPolicy controls what happens when a stack is deleted: Snapshot creates a final RDS snapshot, and Retain preserves the S3 bucket. A Stack Policy protects specified logical resources from destructive actions such as Update:Replace and Update:Delete during stack updates.',
      id: 'DeletionPolicy mengatur nasib resource saat stack dihapus: Snapshot membuat snapshot akhir RDS, dan Retain mempertahankan bucket S3. Stack Policy melindungi resource tertentu dari aksi destruktif seperti Update:Replace dan Update:Delete saat stack di-update.'
    },
    wrong: [
      { en: 'Termination protection blocks deleting the whole stack rather than snapshotting RDS and retaining S3, and it never stops destructive updates.', id: 'Termination protection memblokir hapus seluruh stack alih-alih snapshot/retain, dan tidak mencegah update destruktif.' },
      { en: '', id: '' },
      { en: 'UpdateReplacePolicy applies during replacement updates rather than stack deletion, and termination protection does not block update-stack.', id: 'UpdateReplacePolicy berlaku saat penggantian bukan penghapusan stack, dan termination protection tidak memblokir update-stack.' },
      { en: 'Retain does not create a final RDS snapshot on deletion, and drift detection only reports drift without blocking destructive updates.', id: 'Retain tidak membuat snapshot akhir RDS saat hapus, dan drift detection hanya melapor tanpa memblokir update destruktif.' }
    ],
    keywords: [
      ['deleting the stack automatically snapshots the RDS database while preserving the S3 bucket', 'penghapusan stack otomatis membuat snapshot RDS sambil mempertahankan bucket S3', 'Atur DeletionPolicy Snapshot dan Retain'],
      ['routine stack updates cannot accidentally replace or remove', 'update stack rutin tidak boleh tak sengaja mengganti atau menghapus', 'Pasang CloudFormation Stack Policy']
    ],
    tip: {
      en: 'Protect on stack deletion -> DeletionPolicy (Snapshot/Retain); protect during stack updates -> Stack Policy.',
      id: 'Lindungi saat hapus stack -> DeletionPolicy (Snapshot/Retain); lindungi saat update -> Stack Policy.'
    }
  },
  {
    id: 'soa-d3-05',
    domain: 3,
    task: '3.1',
    source: 'https://docs.aws.amazon.com/AWSCloudFormation/latest/TemplateReference/cfn-helper-scripts-reference.html',
    q: {
      en: 'A CloudFormation template launches an Amazon EC2 instance and installs application software during boot. Currently, CloudFormation marks the stack CREATE_COMPLETE as soon as the instance starts, even when software installation fails minutes later. How can the CloudOps engineer make CloudFormation wait for installation success and roll back on failure?',
      id: 'Sebuah template CloudFormation meluncurkan instance Amazon EC2 dan memasang software aplikasi saat boot. Saat ini, CloudFormation menandai stack CREATE_COMPLETE begitu instance menyala, meski instalasi software gagal beberapa menit kemudian. Bagaimana cara membuat CloudFormation menunggu instalasi sukses dan rollback jika gagal?'
    },
    options: [
      { en: 'Add a CloudFormation DependsOn attribute to the EC2 resource pointing to the User Data block.', id: 'Tambahkan atribut DependsOn pada resource EC2 yang menunjuk ke blok User Data.' },
      { en: 'Add an UpdatePolicy attribute on the EC2 resource to pause initial creation.', id: 'Tambahkan atribut UpdatePolicy pada resource EC2 untuk menjeda pembuatan awal.' },
      { en: 'Use AWS::CloudFormation::Init with a CreationPolicy, running cfn-init and cfn-signal.', id: 'Gunakan AWS::CloudFormation::Init dengan CreationPolicy, lalu jalankan cfn-init dan cfn-signal.' },
      { en: 'Attach a DeletionPolicy and enable termination protection on initial creation.', id: 'Pasang DeletionPolicy dan aktifkan termination protection saat pembuatan awal.' }
    ],
    answer: 2,
    why: {
      en: 'A CreationPolicy pauses CloudFormation until it receives the required success signals or times out. Running cfn-init executes AWS::CloudFormation::Init installation steps, and calling cfn-signal -e $? reports the exit status back so any installation failure triggers an automatic stack rollback.',
      id: 'CreationPolicy menahan CloudFormation sampai sinyal sukses diterima atau timeout. Menjalankan cfn-init mengeksekusi instalasi dari AWS::CloudFormation::Init, lalu cfn-signal -e $? melapor status akhir sehingga kegagalan memicu rollback stack otomatis.'
    },
    wrong: [
      { en: 'DependsOn only orders creation between separate template resources; it cannot wait for guest OS bootstrap scripts to succeed.', id: 'DependsOn hanya mengatur urutan antar resource template dan tidak bisa menunggu skrip bootstrap OS selesai.' },
      { en: 'UpdatePolicy controls rolling updates on Auto Scaling groups or ElastiCache clusters, not initial EC2 boot verification.', id: 'UpdatePolicy mengatur rolling update pada Auto Scaling group atau ElastiCache, bukan verifikasi boot awal EC2.' },
      { en: '', id: '' },
      { en: 'DeletionPolicy and termination protection affect stack deletion only and never pause CREATE_COMPLETE for software installation.', id: 'DeletionPolicy dan termination protection hanya berlaku saat hapus stack dan tidak menahan CREATE_COMPLETE.' }
    ],
    keywords: [
      ['marks the stack CREATE_COMPLETE as soon as the instance starts', 'menandai stack CREATE_COMPLETE begitu instance menyala', 'Tahan status dengan CreationPolicy'],
      ['wait for installation success and roll back on failure', 'menunggu instalasi sukses dan rollback jika gagal', 'Jalankan cfn-init dan cfn-signal dari User Data']
    ],
    tip: {
      en: 'Wait for EC2 bootstrap before CREATE_COMPLETE -> CreationPolicy + cfn-init + cfn-signal.',
      id: 'Tunggu bootstrap EC2 selesai sebelum CREATE_COMPLETE -> CreationPolicy + cfn-init + cfn-signal.'
    }
  },
  {
    id: 'soa-d3-06',
    domain: 3,
    task: '3.1',
    source: 'https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/troubleshooting.html',
    q: {
      en: 'A CloudFormation stack update failed and attempted to roll back, but a dependent resource had been altered manually outside CloudFormation, leaving the stack stuck in UPDATE_ROLLBACK_FAILED. Subsequent update commands are rejected immediately. How should the CloudOps engineer recover this stack?',
      id: 'Pembaruan stack CloudFormation gagal dan mencoba rollback, tetapi ada resource terkait yang sebelumnya diubah manual di luar CloudFormation sehingga stack macet di status UPDATE_ROLLBACK_FAILED. Perintah update berikutnya langsung ditolak. Bagaimana cara CloudOps engineer memulihkan stack ini?'
    },
    options: [
      { en: 'Delete the production stack completely and redeploy all stateful resources from backups.', id: 'Hapus stack produksi seluruhnya lalu deploy ulang semua resource stateful dari backup.' },
      { en: 'Run CloudFormation drift detection so the service clears UPDATE_ROLLBACK_FAILED automatically.', id: 'Jalankan CloudFormation drift detection agar layanan otomatis menghapus status UPDATE_ROLLBACK_FAILED.' },
      { en: 'Create and execute a new CloudFormation change set to override the failed rollback state.', id: 'Buat dan eksekusi CloudFormation change set baru untuk menimpa status rollback gagal.' },
      { en: 'Fix or skip the failing dependency and run Continue Update Rollback on the stack.', id: 'Perbaiki atau lewati resource yang bentrok lalu jalankan Continue Update Rollback pada stack.' }
    ],
    answer: 3,
    why: {
      en: 'A stack in UPDATE_ROLLBACK_FAILED rejects normal updates and change sets. You must resolve the underlying conflict (or list unreachable resources under ResourcesToSkip) and run Continue Update Rollback to return the stack to UPDATE_ROLLBACK_COMPLETE.',
      id: 'Stack berstatus UPDATE_ROLLBACK_FAILED menolak update normal maupun change set. Kamu harus memperbaiki konflik penyebabnya (atau mencantumkan resource bermasalah di ResourcesToSkip) lalu menjalankan Continue Update Rollback agar stack kembali ke UPDATE_ROLLBACK_COMPLETE.'
    },
    wrong: [
      { en: 'Deleting the production stack causes unnecessary downtime and risks losing stateful resources.', id: 'Menghapus stack produksi memicu downtime tidak perlu dan risiko pada resource stateful.' },
      { en: 'Drift detection only reports configuration differences; it cannot clear UPDATE_ROLLBACK_FAILED.', id: 'Drift detection hanya melaporkan perbedaan konfigurasi dan tidak mengubah status UPDATE_ROLLBACK_FAILED.' },
      { en: 'CloudFormation blocks change sets while a stack remains in UPDATE_ROLLBACK_FAILED.', id: 'CloudFormation menolak change set selama stack masih berada di UPDATE_ROLLBACK_FAILED.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['stuck in UPDATE_ROLLBACK_FAILED', 'macet di status UPDATE_ROLLBACK_FAILED', 'Pulihkan dengan Continue Update Rollback'],
      ['altered manually outside CloudFormation', 'diubah manual di luar CloudFormation', 'Perbaiki atau skip resource bentrok terlebih dahulu']
    ],
    tip: {
      en: 'CloudFormation stuck in UPDATE_ROLLBACK_FAILED -> fix (or skip) the blocking resource + Continue Update Rollback.',
      id: 'CloudFormation macet di UPDATE_ROLLBACK_FAILED -> perbaiki (atau skip) resource bentrok + Continue Update Rollback.'
    }
  },
  {
    id: 'soa-d3-07',
    domain: 3,
    task: '3.1',
    source: 'https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/control-access-with-iam.html',
    q: {
      en: 'A pipeline deploys a CloudFormation template that defines a custom-named IAM role called AppWorkerRole. The first run fails with InsufficientCapabilitiesException. After fixing that flag, a second run by a junior engineer fails with AccessDenied on iam:CreateRole. What explains both failures?',
      id: 'Sebuah pipeline men-deploy template CloudFormation yang mendefinisikan IAM role bernama kustom AppWorkerRole. Eksekusi pertama gagal dengan InsufficientCapabilitiesException. Setelah flag itu diperbaiki, eksekusi kedua oleh junior engineer gagal dengan AccessDenied pada iam:CreateRole. Apa penyebab kedua kegagalan tersebut?'
    },
    options: [
      { en: 'Custom-named IAM resources need CAPABILITY_NAMED_IAM, and the caller lacks iam:CreateRole.', id: 'Resource IAM bernama kustom butuh CAPABILITY_NAMED_IAM, dan pemanggil kurang izin iam:CreateRole.' },
      { en: 'Custom-named IAM resources need CAPABILITY_IAM, and the caller lacks iam:CreateRole.', id: 'Resource IAM bernama kustom butuh CAPABILITY_IAM, dan pemanggil kurang izin iam:CreateRole.' },
      { en: 'Custom-named IAM resources need CAPABILITY_NAMED_IAM, and the caller lacks iam:PassRole.', id: 'Resource IAM bernama kustom butuh CAPABILITY_NAMED_IAM, dan pemanggil kurang izin iam:PassRole.' },
      { en: 'Custom-named IAM resources need CAPABILITY_AUTO_EXPAND, and the caller lacks iam:CreateRole.', id: 'Resource IAM bernama kustom butuh CAPABILITY_AUTO_EXPAND, dan pemanggil kurang izin iam:CreateRole.' }
    ],
    answer: 0,
    why: {
      en: 'CloudFormation requires passing --capabilities CAPABILITY_NAMED_IAM to explicitly acknowledge templates that create custom-named IAM resources. In addition, the deploying principal (or assigned CloudFormation service role) must possess the underlying iam:CreateRole permission.',
      id: 'CloudFormation mewajibkan flag --capabilities CAPABILITY_NAMED_IAM sebagai persetujuan eksplisit saat template membuat resource IAM bernama kustom. Selain itu, identitas pelaksana (atau CloudFormation service role) tetap wajib punya izin iam:CreateRole.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'CAPABILITY_IAM only acknowledges auto-generated IAM names; custom-named roles like AppWorkerRole strictly require CAPABILITY_NAMED_IAM.', id: 'CAPABILITY_IAM hanya untuk nama IAM otomatis; role bernama kustom seperti AppWorkerRole wajib memakai CAPABILITY_NAMED_IAM.' },
      { en: 'iam:PassRole allows passing an existing role to a service, whereas the AccessDenied error specifically requires iam:CreateRole.', id: 'iam:PassRole untuk meneruskan role yang sudah ada ke layanan, sedangkan error AccessDenied spesifik membutuhkan iam:CreateRole.' },
      { en: 'CAPABILITY_AUTO_EXPAND acknowledges CloudFormation macros and transforms, not custom-named IAM roles.', id: 'CAPABILITY_AUTO_EXPAND untuk menyetujui macro dan transform CloudFormation, bukan pembuatan IAM role bernama kustom.' }
    ],
    keywords: [
      ['InsufficientCapabilitiesException', 'InsufficientCapabilitiesException', 'Resource IAM bernama kustom butuh CAPABILITY_NAMED_IAM'],
      ['AccessDenied on iam:CreateRole', 'AccessDenied pada iam:CreateRole', 'Cek izin caller atau CloudFormation service role']
    ],
    tip: {
      en: 'CloudFormation custom IAM name -> CAPABILITY_NAMED_IAM; AccessDenied -> verify caller or service role permissions.',
      id: 'Nama IAM kustom di CloudFormation -> CAPABILITY_NAMED_IAM; AccessDenied -> cek izin caller atau service role.'
    }
  },
  {
    id: 'soa-d3-08',
    domain: 3,
    task: '3.1',
    source: 'https://docs.aws.amazon.com/vpc/latest/userguide/subnet-sizing.html',
    q: {
      en: 'During a high-traffic release, an Auto Scaling group fails to launch new EC2 instances inside a /28 private subnet. CloudFormation and Auto Scaling activity logs report InsufficientFreeAddressesInSubnet. What is the root cause and BEST long-term remediation?',
      id: 'Saat rilis trafik tinggi, sebuah Auto Scaling group gagal meluncurkan instance EC2 baru di private subnet /28. Log aktivitas CloudFormation dan Auto Scaling melaporkan InsufficientFreeAddressesInSubnet. Apa akar masalah dan perbaikan jangka panjang TERBAIK?'
    },
    options: [
      { en: 'Attach a NAT gateway to the /28 subnet so EC2 instances share one private IPv4 address.', id: 'Pasang NAT gateway ke subnet /28 agar instance EC2 berbagi satu alamat IPv4 privat.' },
      { en: 'A /28 subnet leaves only 11 usable IPs; create larger subnets and update the ASG.', id: 'Subnet /28 hanya menyisakan 11 IP aktif; buat subnet lebih besar lalu perbarui ASG.' },
      { en: 'Expand the existing /28 subnet CIDR block in place to /22 without recreating resources.', id: 'Perbesar blok CIDR subnet /28 yang ada secara in-place menjadi /22 tanpa membuat ulang resource.' },
      { en: 'Use Amazon VPC IPAM to expand the existing /28 subnet CIDR automatically during scaling.', id: 'Gunakan Amazon VPC IPAM untuk memperbesar blok CIDR subnet /28 secara otomatis saat scaling.' }
    ],
    answer: 1,
    why: {
      en: 'AWS reserves 5 IP addresses in every VPC subnet, leaving only 11 usable IPv4 addresses in a /28 subnet (16 minus 5), which quickly runs out during scaling. Because an existing subnet CIDR cannot be resized in place, you must create larger subnets (adding a secondary CIDR block to the VPC if necessary) and update the ASG.',
      id: 'AWS mencadangkan 5 alamat IP di setiap subnet VPC sehingga subnet /28 hanya punya 11 IP aktif (16 dikurangi 5) yang cepat habis saat scaling. Karena blok CIDR subnet tidak bisa diperbesar di tempat, solusinya adalah membuat subnet baru lebih besar (tambah secondary CIDR di VPC bila perlu) lalu perbarui ASG.'
    },
    wrong: [
      { en: 'A NAT gateway translates outbound internet traffic; every EC2 network interface still requires its own private IPv4 address in the subnet.', id: 'NAT gateway hanya menerjemahkan trafik keluar ke internet; tiap ENI EC2 tetap butuh alamat IPv4 privat sendiri di subnet.' },
      { en: '', id: '' },
      { en: 'VPC subnet CIDR blocks are immutable after creation and cannot be resized in place.', id: 'Blok CIDR subnet VPC bersifat tetap setelah dibuat dan tidak bisa diperbesar in-place.' },
      { en: 'VPC IPAM plans and tracks IP allocations across VPCs, but cannot resize an existing subnet CIDR block in place.', id: 'VPC IPAM mengelola perencanaan alokasi IP lintas VPC, tetapi tidak bisa memperbesar blok CIDR subnet lama di tempat.' }
    ],
    keywords: [
      ['InsufficientFreeAddressesInSubnet', 'InsufficientFreeAddressesInSubnet', 'AWS mencadangkan 5 IP per subnet; /28 hanya 11 IP aktif'],
      ['/28 private subnet', 'private subnet /28', 'CIDR subnet tidak bisa resize in-place -> buat subnet baru lebih besar']
    ],
    tip: {
      en: 'AWS reserves 5 IPs per subnet and subnet CIDRs cannot be resized in place -> create larger subnets (+ secondary VPC CIDR).',
      id: 'AWS cadangkan 5 IP per subnet dan CIDR tidak bisa diperbesar in-place -> buat subnet baru lebih besar.'
    }
  },
  {
    id: 'soa-d3-09',
    domain: 3,
    task: '3.1',
    source: 'https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/what-is-cfnstacksets.html',
    q: {
      en: 'A CloudOps team manages 45 AWS accounts organized into Organizational Units in AWS Organizations. They must deploy a standardized AWS Config baseline and IAM audit role across all 45 accounts and four Regions, and provision the same baseline automatically whenever a new account joins an OU. Which tool is MOST operationally efficient?',
      id: 'Tim CloudOps mengelola 45 akun AWS yang tersusun dalam Organizational Units di AWS Organizations. Mereka harus men-deploy baseline AWS Config standar dan IAM audit role ke 45 akun di empat Region, serta otomatis menerapkan baseline sama setiap akun baru bergabung ke OU. Alat mana yang PALING efisien secara operasional?'
    },
    options: [
      { en: 'Use CloudFormation StackSets with self-managed permissions and manual account lists.', id: 'Gunakan CloudFormation StackSets dengan self-managed permissions dan daftar akun manual.' },
      { en: 'Use CloudFormation nested stacks inside the management account for all 45 accounts.', id: 'Gunakan CloudFormation nested stacks di management account untuk ke-45 akun.' },
      { en: 'Use CloudFormation StackSets with service-managed permissions and automatic deployment.', id: 'Gunakan CloudFormation StackSets dengan service-managed permissions dan automatic deployment.' },
      { en: 'Publish the template in AWS Service Catalog so each account team launches it manually.', id: 'Publikasikan template di AWS Service Catalog agar tiap tim akun meluncurkannya manual.' }
    ],
    answer: 2,
    why: {
      en: 'AWS CloudFormation StackSets with service-managed permissions integrates directly with AWS Organizations to deploy and update a single template across multiple accounts and Regions simultaneously, while automatic deployment provisions new member accounts as soon as they join target OUs.',
      id: 'AWS CloudFormation StackSets dengan service-managed permissions terintegrasi langsung dengan AWS Organizations untuk men-deploy satu template ke banyak akun dan Region sekaligus, sementara automatic deployment langsung menerapkannya begitu akun baru masuk OU.'
    },
    wrong: [
      { en: 'Self-managed StackSets require creating IAM execution roles manually in each account and do not support Organizations automatic deployment.', id: 'StackSets self-managed mewajibkan pembuatan IAM role manual di tiap akun dan tidak mendukung automatic deployment berbasis OU.' },
      { en: 'Nested stacks deploy resources within one account and Region rather than across 45 accounts and four Regions.', id: 'Nested stack hanya men-deploy di satu akun dan satu Region, bukan lintas 45 akun dan empat Region.' },
      { en: '', id: '' },
      { en: 'Service Catalog enables manual self-service launches per account rather than automatic provisioning whenever a new account joins an OU.', id: 'Service Catalog memerlukan peluncuran manual per akun, bukan deployment otomatis saat akun baru masuk OU.' }
    ],
    keywords: [
      ['45 AWS accounts organized into Organizational Units', '45 akun AWS yang tersusun dalam Organizational Units', 'CloudFormation StackSets (service-managed)'],
      ['whenever a new account joins an OU', 'setiap akun baru bergabung ke OU', 'Aktifkan automatic deployment pada StackSets']
    ],
    tip: {
      en: 'Deploy CloudFormation across Org OUs and Regions + auto-deploy to new accounts -> CloudFormation StackSets.',
      id: 'Deploy CloudFormation lintas OU dan Region + otomatis ke akun baru -> CloudFormation StackSets.'
    }
  },
  {
    id: 'soa-d3-10',
    domain: 3,
    task: '3.1',
    source: 'https://docs.aws.amazon.com/ram/latest/userguide/what-is.html',
    q: {
      en: 'A networking team operates a central AWS Transit Gateway and shared VPC subnets in a dedicated Network account. Application teams in 20 separate AWS accounts inside the same AWS Organization need to launch EC2 instances directly into those subnets and attach VPCs to the central Transit Gateway without duplicating network resources. Which service enables this securely?',
      id: 'Tim jaringan mengoperasikan AWS Transit Gateway pusat dan subnet VPC bersama di akun Network khusus. Tim aplikasi di 20 akun AWS terpisah dalam AWS Organization yang sama perlu meluncurkan EC2 langsung ke subnet tersebut dan menyambungkan VPC ke Transit Gateway pusat tanpa menduplikasi resource jaringan. Layanan mana yang memungkinkan ini secara aman?'
    },
    options: [
      { en: 'Create Amazon VPC peering connections across all 20 accounts.', id: 'Buat koneksi Amazon VPC peering di seluruh 20 akun tersebut.' },
      { en: 'Expose the shared subnets through AWS PrivateLink endpoint services.', id: 'Ekspos subnet bersama melalui AWS PrivateLink endpoint services.' },
      { en: 'Deploy a separate AWS Transit Gateway in each of the 20 accounts.', id: 'Deploy AWS Transit Gateway terpisah di setiap dari 20 akun tersebut.' },
      { en: 'Share them via AWS Resource Access Manager with AWS Organizations.', id: 'Bagikan melalui AWS Resource Access Manager dengan AWS Organizations.' }
    ],
    answer: 3,
    why: {
      en: 'AWS Resource Access Manager (AWS RAM) securely shares supported AWS resources, including VPC subnets, AWS Transit Gateways, Route 53 Resolver rules, and License Manager configurations, across accounts and OUs in AWS Organizations without duplicating infrastructure.',
      id: 'AWS Resource Access Manager (AWS RAM) membagikan resource AWS yang didukung, seperti subnet VPC, Transit Gateway, dan aturan Route 53 Resolver, secara aman ke akun atau OU lain dalam AWS Organizations tanpa duplikasi.'
    },
    wrong: [
      { en: 'VPC peering connects separate VPCs non-transitively and does not let other accounts launch EC2 into shared subnets or attach to one Transit Gateway.', id: 'VPC peering menghubungkan VPC terpisah secara non-transitif dan tidak membagikan subnet atau Transit Gateway pusat.' },
      { en: 'PrivateLink exposes specific services behind load balancers privately; it does not share VPC subnets for launching EC2 instances.', id: 'PrivateLink mengekspos layanan di belakang load balancer secara privat, bukan membagikan subnet VPC untuk meluncurkan EC2.' },
      { en: 'Deploying a Transit Gateway in every account duplicates network infrastructure, violating the no-duplication requirement.', id: 'Membuat Transit Gateway di setiap akun menduplikasi infrastruktur jaringan dan melanggar syarat tanpa duplikasi.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['central AWS Transit Gateway and shared VPC subnets', 'AWS Transit Gateway pusat dan subnet VPC bersama', 'Bagikan lintas akun dengan AWS Resource Access Manager (AWS RAM)'],
      ['without duplicating network resources', 'tanpa menduplikasi resource jaringan', 'Fungsi utama AWS RAM di Organizations']
    ],
    tip: {
      en: 'Share VPC subnets, Transit Gateways, or Resolver rules across Org accounts -> AWS RAM.',
      id: 'Bagikan subnet VPC, Transit Gateway, atau Resolver rules lintas akun -> AWS RAM.'
    }
  },
  {
    id: 'soa-d3-11',
    domain: 3,
    task: '3.1',
    source: 'https://docs.aws.amazon.com/cdk/v2/guide/home.html',
    q: {
      en: 'A team of Python and TypeScript engineers wants to replace thousands of lines of raw YAML templates with reusable object-oriented constructs and unit tests, while keeping AWS CloudFormation as the deployment engine for rollback, drift detection, and change sets. Which AWS IaC tool fits BEST?',
      id: 'Sebuah tim engineer Python dan TypeScript ingin mengganti ribuan baris template YAML mentah dengan construct berorientasi objek yang bisa dipakai ulang serta unit test, sambil tetap mempertahankan AWS CloudFormation sebagai mesin deployment untuk rollback, drift detection, dan change set. Alat IaC AWS mana yang PALING pas?'
    },
    options: [
      { en: 'AWS Cloud Development Kit synthesizing code into CloudFormation templates.', id: 'AWS Cloud Development Kit yang menyintesis kode menjadi template CloudFormation.' },
      { en: 'HashiCorp Terraform with the AWS provider managing remote state in S3.', id: 'HashiCorp Terraform dengan provider AWS yang menyimpan remote state di S3.' },
      { en: 'AWS CloudFormation nested stacks built from modular YAML templates in S3.', id: 'AWS CloudFormation nested stacks yang disusun dari template YAML modular di S3.' },
      { en: 'AWS Service Catalog portfolios distributing approved CloudFormation templates.', id: 'Portofolio AWS Service Catalog yang mendistribusikan template CloudFormation resmi.' }
    ],
    answer: 0,
    why: {
      en: 'The AWS Cloud Development Kit (AWS CDK) lets engineers define reusable cloud constructs in Python, TypeScript, Java, C#, or Go with full unit testing, then runs cdk synth to produce standard CloudFormation templates deployed by CloudFormation.',
      id: 'AWS Cloud Development Kit (AWS CDK) memungkinkan engineer mendefinisikan construct infrastruktur pakai Python, TypeScript, Java, C#, atau Go lengkap dengan unit test, lalu menyintesisnya (cdk synth) menjadi template CloudFormation standar.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'Terraform uses HCL and its own state engine rather than keeping AWS CloudFormation as the deployment engine for drift detection and change sets.', id: 'Terraform memakai HCL dan state engine sendiri, bukan mempertahankan AWS CloudFormation sebagai mesin deployment.' },
      { en: 'Nested stacks still rely on raw YAML templates rather than Python or TypeScript object-oriented constructs with unit tests.', id: 'Nested stack tetap menulis template YAML mentah, bukan construct berorientasi objek di Python atau TypeScript dengan unit test.' },
      { en: 'Service Catalog distributes curated self-service templates rather than authoring reusable Python or TypeScript IaC constructs.', id: 'Service Catalog mendistribusikan template self-service, bukan menulis construct IaC Python atau TypeScript.' }
    ],
    keywords: [
      ['Python and TypeScript', 'Python dan TypeScript', 'IaC dengan bahasa pemrograman memakai AWS CDK'],
      ['keeping AWS CloudFormation as the deployment engine', 'mempertahankan AWS CloudFormation sebagai mesin deployment', 'cdk synth menghasilkan template CloudFormation']
    ],
    tip: {
      en: 'Model IaC in TypeScript or Python and synthesize into CloudFormation -> AWS CDK.',
      id: 'Tulis IaC dengan TypeScript atau Python lalu sintesis ke CloudFormation -> AWS CDK.'
    }
  },
  {
    id: 'soa-d3-12',
    domain: 3,
    task: '3.1',
    source: 'https://docs.aws.amazon.com/codedeploy/latest/userguide/deployment-configurations.html',
    q: {
      en: 'A payment API team requires zero downtime during application releases and the ability to revert to the prior version in seconds if errors appear immediately after cutover. Running two parallel environments briefly during the cutover window is acceptable. Which release strategy satisfies these requirements?',
      id: 'Tim API pembayaran mewajibkan zero downtime saat rilis aplikasi dan kemampuan kembali ke versi sebelumnya dalam hitungan detik jika error muncul tepat setelah cutover. Menjalankan dua environment paralel secara singkat saat jendela cutover diperbolehkan. Strategi rilis mana yang memenuhi syarat ini?'
    },
    options: [
      { en: 'In-place all-at-once deployment across the existing production fleet.', id: 'Deployment in-place all-at-once pada armada produksi yang sedang berjalan.' },
      { en: 'Blue/Green deployment validating a full replacement fleet before shifting traffic.', id: 'Blue/Green deployment yang memvalidasi armada pengganti utuh sebelum mengalihkan trafik.' },
      { en: 'In-place rolling deployment updating one instance at a time without backups.', id: 'Deployment rolling in-place yang memperbarui satu instance bergantian tanpa salinan.' },
      { en: 'Scheduled maintenance window stopping the fleet for an offline AMI swap.', id: 'Jendela pemeliharaan terjadwal yang mematikan armada untuk mengganti AMI secara offline.' }
    ],
    answer: 1,
    why: {
      en: 'Blue/Green deployment provisions a full parallel Green environment alongside the live Blue environment. After validation, traffic shifts cleanly via ELB, CodeDeploy, or Route 53 with zero downtime, and keeping Blue warm briefly allows near-instant rollback by shifting traffic back.',
      id: 'Blue/Green deployment menyiapkan environment Green paralel utuh di samping Blue yang aktif. Setelah teruji, trafik dipindahkan mulus lewat ELB, CodeDeploy, atau Route 53 tanpa downtime, dan Blue yang tetap hangat memungkinkan rollback hampir instan.'
    },
    wrong: [
      { en: 'All-at-once takes every instance offline simultaneously (causing downtime) and requires redeploying old code to roll back.', id: 'All-at-once mematikan semua instance bersamaan (downtime) dan rollback-nya lambat karena harus deploy ulang.' },
      { en: '', id: '' },
      { en: 'In-place rolling updates modify existing hosts and take minutes to redeploy the old version during rollback instead of reverting in seconds.', id: 'Rolling in-place mengubah host yang ada sehingga rollback butuh waktu redeploy, tidak bisa kembali dalam hitungan detik.' },
      { en: 'Stopping the fleet offline directly violates the zero-downtime requirement.', id: 'Mematikan armada secara offline langsung melanggar syarat zero downtime.' }
    ],
    keywords: [
      ['zero downtime', 'zero downtime', 'Hindari all-at-once atau offline swap'],
      ['revert to the prior version in seconds', 'kembali ke versi sebelumnya dalam hitungan detik', 'Blue/Green deployment dengan dua environment paralel']
    ],
    tip: {
      en: 'Zero downtime + rollback in seconds with a brief parallel fleet -> Blue/Green deployment.',
      id: 'Zero downtime + rollback dalam hitungan detik lewat armada paralel singkat -> Blue/Green deployment.'
    }
  },
  {
    id: 'soa-d3-13',
    domain: 3,
    task: '3.1',
    source: 'https://docs.aws.amazon.com/codedeploy/latest/userguide/deployment-configurations.html',
    q: {
      en: 'A CloudOps engineer wants to release a new AWS Lambda version safely by routing only 10% of live production traffic to the new version for 15 minutes while CloudWatch alarms monitor error rates. If alarms stay OK, the remaining 90% shifts automatically; if errors spike, traffic reverts automatically. Which rollout pattern is this?',
      id: 'Seorang CloudOps engineer ingin merilis versi baru AWS Lambda dengan aman dengan mengarahkan hanya 10% trafik produksi ke versi baru selama 15 menit sambil alarm CloudWatch memantau tingkat error. Jika alarm tetap OK, sisa 90% otomatis beralih; jika error melonjak, trafik otomatis kembali. Pola rollout mana ini?'
    },
    options: [
      { en: 'In-place all-at-once deployment shifting 100% traffic immediately.', id: 'Deployment in-place all-at-once yang langsung memindahkan 100% trafik.' },
      { en: 'Blue/Green deployment shifting 100% traffic at cutover after offline tests.', id: 'Blue/Green deployment yang memindahkan 100% trafik saat cutover setelah uji offline.' },
      { en: 'Canary deployment using CodeDeploy staged traffic shifting with rollback triggers.', id: 'Canary deployment memakai CodeDeploy Canary10Percent15Minutes beserta alarm.' },
      { en: 'Linear deployment shifting equal 10% increments every single minute.', id: 'Linear deployment yang memindahkan porsi 10% rata setiap menit.' }
    ],
    answer: 2,
    why: {
      en: 'A Canary deployment (such as AWS CodeDeploy Canary10Percent15Minutes) shifts a small initial share (10%) of live traffic to the new release for a soak window (15 minutes) watched by CloudWatch alarms, then moves the remaining 90% at once or rolls back automatically on alarm.',
      id: 'Canary deployment (seperti AWS CodeDeploy Canary10Percent15Minutes) mengarahkan porsi kecil awal (10%) ke versi baru selama masa pemantauan (15 menit) dengan alarm CloudWatch, lalu memindahkan sisa 90% sekaligus atau rollback otomatis jika alarm menyala.'
    },
    wrong: [
      { en: 'All-at-once shifts 100% of traffic immediately without a 10% canary verification period.', id: 'All-at-once langsung memindahkan 100% trafik tanpa tahap uji 10% lebih dulu.' },
      { en: 'Blue/Green switches 100% of live traffic at cutover instead of validating 10% live production traffic for 15 minutes first.', id: 'Blue/Green langsung memindahkan 100% trafik aktif saat cutover, bukan menguji 10% trafik produksi selama 15 menit dulu.' },
      { en: '', id: '' },
      { en: 'Linear deployment shifts traffic in repeated equal increments (10%, 20%, 30%...) rather than 10% followed by the remaining 90%.', id: 'Linear deployment menggeser trafik bertahap merata (10%, 20%, 30%...), bukan 10% lalu langsung sisa 90%.' }
    ],
    keywords: [
      ['10% of live production traffic to the new version for 15 minutes', '10% trafik produksi ke versi baru selama 15 menit', 'Pola khas Canary deployment'],
      ['remaining 90% shifts automatically', 'sisa 90% otomatis beralih', 'CodeDeploy Canary10Percent15Minutes + alarm auto-rollback']
    ],
    tip: {
      en: 'Shift 10% live traffic first, wait and monitor alarms, then shift remaining 90% -> Canary deployment.',
      id: 'Geser 10% trafik dulu, pantau alarm, lalu sisanya 90% -> Canary deployment.'
    }
  },
  {
    id: 'soa-d3-14',
    domain: 3,
    task: '3.1',
    source: 'https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/using-features.rolling-version-deploy.html',
    q: {
      en: 'A team runs an internal batch web tool on six EC2 instances where minimizing extra compute cost during updates matters more than instant rollback. The tool must remain available throughout deployment without launching a full duplicate fleet of six extra servers. Which deployment strategy fits BEST?',
      id: 'Sebuah tim menjalankan aplikasi web internal di enam instance EC2 dengan prioritas biaya compute tambahan minimal saat update dibanding rollback instan. Aplikasi harus tetap tersedia selama deployment tanpa meluncurkan armada duplikat penuh berisi enam server tambahan. Strategi deployment mana yang PALING pas?'
    },
    options: [
      { en: 'Multi-Region Active/Active Blue/Green deployment across two Regions.', id: 'Blue/Green deployment Multi-Region Active/Active di dua Region.' },
      { en: 'All-at-once deployment replacing every instance at the same moment.', id: 'All-at-once deployment yang mengganti seluruh instance bersamaan.' },
      { en: 'Immutable deployment launching six fresh instances alongside the old fleet.', id: 'Immutable deployment yang meluncurkan enam instance baru di samping armada lama.' },
      { en: 'Rolling deployment updating one small batch of instances at a time.', id: 'Rolling deployment yang memperbarui satu batch kecil instance secara bergantian.' }
    ],
    answer: 3,
    why: {
      en: 'Rolling deployment updates existing instances incrementally in small batches with zero extra instances (or only one small extra batch with Rolling with additional batch if full capacity must stay intact), keeping extra compute cost minimal while preserving availability.',
      id: 'Rolling deployment memperbarui instance secara bertahap per batch kecil tanpa membuat armada duplikat penuh (atau cukup satu batch tambahan jika kapasitas penuh wajib dijaga), menekan biaya tambahan sambil tetap menjaga ketersediaan.'
    },
    wrong: [
      { en: 'Multi-Region Blue/Green duplicates full fleets across Regions and contradicts minimizing update cost.', id: 'Blue/Green Multi-Region menggandakan armada penuh lintas Region dan bertentangan dengan hemat biaya.' },
      { en: 'All-at-once takes all six instances offline at once, breaking availability during deployment.', id: 'All-at-once mematikan keenam instance bersamaan sehingga layanan terhenti.' },
      { en: 'Immutable deployment launches a full duplicate set of six instances during release, increasing temporary compute spend.', id: 'Immutable deployment meluncurkan enam instance duplikat penuh saat rilis sehingga biaya compute naik.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['minimizing extra compute cost during updates', 'biaya compute tambahan minimal saat update', 'Pilih Rolling deployment'],
      ['remain available throughout deployment without launching a full duplicate fleet', 'tetap tersedia selama deployment tanpa meluncurkan armada duplikat penuh', 'Update per batch kecil menjaga layanan tetap hidup']
    ],
    tip: {
      en: 'Lowest extra compute cost + stay available without a full duplicate fleet -> Rolling deployment.',
      id: 'Biaya tambahan terendah + tetap tersedia tanpa armada duplikat penuh -> Rolling deployment.'
    }
  },
  {
    id: 'soa-d3-15',
    domain: 3,
    task: '3.1',
    source: 'https://docs.aws.amazon.com/prescriptive-guidance/latest/terraform-aws-provider-best-practices/structure.html',
    q: {
      en: 'Multiple engineers use Terraform stored in Git to manage shared AWS infrastructure. Recently, two engineers ran terraform apply simultaneously from laptops using local .tfstate files, corrupting shared state and overwriting each other changes. What is the BEST remediation?',
      id: 'Beberapa engineer memakai Terraform yang disimpan di Git untuk mengelola infrastruktur AWS bersama. Baru-baru ini, dua engineer menjalankan terraform apply bersamaan dari laptop memakai file .tfstate lokal, merusak state bersama dan saling menimpa perubahan. Perbaikan mana yang PALING tepat?'
    },
    options: [
      { en: 'Move state to an encrypted, versioned Amazon S3 remote backend with locking and Git CI/CD.', id: 'Pindahkan state ke remote backend Amazon S3 terenkripsi dan berversi dengan locking serta CI/CD Git.' },
      { en: 'Move state to an encrypted Amazon S3 remote backend without state locking enabled.', id: 'Pindahkan state ke remote backend Amazon S3 terenkripsi tanpa mengaktifkan state locking.' },
      { en: 'Keep local .tfstate files and assign a separate Git branch to each engineer laptop.', id: 'Pertahankan file .tfstate lokal dan tetapkan branch Git terpisah untuk tiap laptop engineer.' },
      { en: 'Store the .tfstate file on a shared Amazon EFS mount accessed from engineer laptops.', id: 'Simpan file .tfstate di mount Amazon EFS bersama yang diakses dari laptop engineer.' }
    ],
    answer: 0,
    why: {
      en: 'Storing Terraform state in an encrypted, versioned Amazon S3 remote backend with state locking prevents concurrent conflicting applies, while running terraform plan and apply through a Git-triggered CI/CD pipeline keeps infrastructure updates auditable and consistent.',
      id: 'Menyimpan Terraform state di remote backend Amazon S3 yang terenkripsi, berversi, dan memakai state locking mencegah dua terraform apply bentrok bersamaan, sementara menjalankan plan/apply lewat pipeline CI/CD berbasis Git menjaga perubahan konsisten dan teraudit.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'An S3 backend without state locking still allows two simultaneous terraform apply runs to overwrite each other and corrupt state.', id: 'Backend S3 tanpa state locking tetap membiarkan dua terraform apply bersamaan saling menimpa dan merusak state.' },
      { en: 'Local .tfstate files per Git branch still diverge between laptops and risk committing sensitive state data into Git.', id: 'File .tfstate lokal per branch Git tetap tidak sinkron antar laptop dan berisiko membocorkan data sensitif ke Git.' },
      { en: 'A shared EFS mount does not provide Terraform remote state locking or auditable Git CI/CD execution, and exposes workstations directly to VPC storage.', id: 'Mount EFS bersama tidak menyediakan remote state locking Terraform maupun eksekusi CI/CD Git yang teraudit.' }
    ],
    keywords: [
      ['ran terraform apply simultaneously', 'menjalankan terraform apply bersamaan', 'Butuh remote state + state locking'],
      ['local .tfstate files', 'file .tfstate lokal', 'Pindahkan ke remote S3 backend terenkripsi + CI/CD Git']
    ],
    tip: {
      en: 'Team Terraform workflow -> encrypted, versioned S3 remote backend with state locking + Git CI/CD.',
      id: 'Kolaborasi Terraform tim -> remote backend S3 terenkripsi dan berversi dengan state locking + CI/CD Git.'
    }
  },
  {
    id: 'soa-d3-16',
    domain: 3,
    task: '3.1',
    source: 'https://docs.aws.amazon.com/systems-manager/latest/userguide/parameter-store-public-parameters-ami.html',
    q: {
      en: 'A CloudFormation stack fails to deploy an Auto Scaling group in a second AWS Region because the template hardcodes a us-east-1 AMI ID. What is the MOST operationally efficient way to make the template work across Regions while always launching the newest Amazon Linux AMI?',
      id: 'Sebuah stack CloudFormation gagal men-deploy Auto Scaling group di AWS Region kedua karena template meng-hardcode AMI ID milik us-east-1. Cara mana yang PALING efisien secara operasional agar template berjalan di berbagai Region sambil selalu meluncurkan AMI Amazon Linux terbaru?'
    },
    options: [
      { en: 'Add a CloudFormation Mappings table listing hardcoded Amazon Linux AMI IDs per Region.', id: 'Tambahkan tabel Mappings CloudFormation yang memuat daftar AMI ID Amazon Linux per Region.' },
      { en: 'Reference the AWS public SSM Parameter Store path for the latest Amazon Linux AMI.', id: 'Referensikan path publik SSM Parameter Store milik AWS untuk AMI Amazon Linux terbaru.' },
      { en: 'Copy the us-east-1 AMI into each target Region once and hardcode each copied AMI ID.', id: 'Salin AMI us-east-1 ke tiap Region target sekali saja lalu hardcode tiap AMI ID salinannya.' },
      { en: 'Pass the regional AMI ID manually as a CloudFormation Parameter prompt on every deploy.', id: 'Masukkan AMI ID regional secara manual lewat parameter CloudFormation di setiap deploy.' }
    ],
    answer: 1,
    why: {
      en: 'AMI IDs are Region-specific. Using a CloudFormation Systems Manager parameter type (AWS::SSM::Parameter::Value<AWS::EC2::Image::Id>) referencing the AWS-managed public parameter automatically resolves the latest valid regional Amazon Linux AMI ID with zero manual template edits.',
      id: 'AMI ID berbeda di setiap Region. Memakai tipe parameter Systems Manager CloudFormation (AWS::SSM::Parameter::Value<AWS::EC2::Image::Id>) yang menunjuk ke parameter publik AWS otomatis mengambil AMI Amazon Linux terbaru yang valid di Region mana pun tanpa edit manual.'
    },
    wrong: [
      { en: 'Static Mappings work across Regions, but require manual template updates every time AWS releases a newer Amazon Linux AMI.', id: 'Mappings statis bisa dipakai lintas Region, tetapi tetap butuh edit template manual setiap kali AMI Amazon Linux baru dirilis.' },
      { en: '', id: '' },
      { en: 'Copying one AMI freezes the OS image at that point in time instead of always launching the newest patched Amazon Linux AMI.', id: 'Menyalin satu AMI membekukan image di versi lama sehingga tidak otomatis memakai AMI Amazon Linux terbaru.' },
      { en: 'Looking up and typing AMI IDs manually on every deployment adds repetitive operational overhead.', id: 'Mencari dan mengetik AMI ID secara manual di tiap deployment menambah beban operasional berulang.' }
    ],
    keywords: [
      ['hardcodes a us-east-1 AMI ID', 'meng-hardcode AMI ID milik us-east-1', 'AMI ID bersifat spesifik per Region'],
      ['newest Amazon Linux AMI', 'AMI Amazon Linux terbaru', 'Gunakan parameter publik SSM Parameter Store di CloudFormation']
    ],
    tip: {
      en: 'Portable multi-Region latest AMI in CloudFormation -> AWS public SSM Parameter Store AMI parameter.',
      id: 'AMI terbaru lintas Region di CloudFormation tanpa edit manual -> parameter publik SSM Parameter Store.'
    }
  },
  {
    id: 'soa-d3-17',
    domain: 3,
    task: '3.2',
    source: 'https://docs.aws.amazon.com/systems-manager/latest/userguide/session-manager.html',
    q: {
      en: 'Security policy forbids bastion hosts, public IP addresses, SSH key pairs, and open inbound TCP port 22 or 3389 rules on all production EC2 instances in private subnets. Engineers still need interactive shell access for emergency troubleshooting with full interactive command audit logs saved to Amazon S3 and CloudWatch Logs. Which service meets all requirements?',
      id: 'Kebijakan keamanan melarang bastion host, alamat IP publik, SSH key pair, serta aturan inbound port TCP 22 atau 3389 terbuka pada semua EC2 produksi di subnet privat. Engineer tetap butuh akses shell interaktif untuk troubleshooting darurat lengkap dengan log sesi perintah ke Amazon S3 dan CloudWatch Logs. Layanan mana yang memenuhi semua syarat?'
    },
    options: [
      { en: 'EC2 Instance Connect Endpoint forwarding SSH sessions into private subnets.', id: 'EC2 Instance Connect Endpoint yang meneruskan sesi SSH ke subnet privat.' },
      { en: 'A hardened bastion host in a public subnet using short-lived SSH keys.', id: 'Bastion host terhardening di subnet publik memakai SSH key berumur pendek.' },
      { en: 'AWS Systems Manager Session Manager with SSM Agent and IAM instance role.', id: 'AWS Systems Manager Session Manager dengan SSM Agent dan IAM instance role.' },
      { en: 'AWS Systems Manager Run Command sending shell scripts to private EC2 hosts.', id: 'AWS Systems Manager Run Command yang mengirim skrip shell ke host EC2 privat.' }
    ],
    answer: 2,
    why: {
      en: 'AWS Systems Manager Session Manager provides interactive browser and CLI shell access (and port forwarding) to private EC2 instances without bastion hosts, public IPs, SSH keys, or inbound security group ports, while streaming complete session audit logs to S3 and CloudWatch Logs.',
      id: 'AWS Systems Manager Session Manager memberi akses shell interaktif via browser/CLI ke EC2 di subnet privat tanpa bastion host, IP publik, SSH key, maupun port inbound terbuka, sekaligus mengirim log sesi audit lengkap ke S3 dan CloudWatch Logs.'
    },
    wrong: [
      { en: 'EC2 Instance Connect Endpoint still requires inbound TCP port 22 from the endpoint security group and lacks built-in full command session logging to S3 and CloudWatch Logs.', id: 'EC2 Instance Connect Endpoint tetap membutuhkan inbound port TCP 22 dari security group endpoint dan tidak punya logging sesi perintah bawaan ke S3/CloudWatch Logs.' },
      { en: 'A bastion host with SSH keys directly violates the policy forbidding bastion hosts, SSH keys, and inbound port 22.', id: 'Bastion host dengan SSH key langsung melanggar kebijakan yang melarang bastion host, SSH key, dan inbound port 22.' },
      { en: '', id: '' },
      { en: 'SSM Run Command executes non-interactive batch scripts rather than providing an interactive troubleshooting shell session.', id: 'SSM Run Command menjalankan skrip batch non-interaktif, bukan menyediakan sesi shell interaktif untuk troubleshooting.' }
    ],
    keywords: [
      ['forbids bastion hosts, public IP addresses, SSH key pairs', 'melarang bastion host, alamat IP publik, SSH key pair', 'Akses shell aman tanpa port 22 memakai SSM Session Manager'],
      ['full interactive command audit logs saved to Amazon S3 and CloudWatch Logs', 'log sesi perintah ke Amazon S3 dan CloudWatch Logs', 'Fitur logging audit bawaan Session Manager']
    ],
    tip: {
      en: 'Private EC2 shell access with no bastion, no port 22, no SSH keys, plus audit logs -> SSM Session Manager.',
      id: 'Akses shell EC2 privat tanpa bastion, port 22, atau SSH key + log audit -> SSM Session Manager.'
    }
  },
  {
    id: 'soa-d3-18',
    domain: 3,
    task: '3.2',
    source: 'https://docs.aws.amazon.com/systems-manager/latest/userguide/patch-manager.html',
    q: {
      en: 'A zero-day advisory requires patching 250 Linux and Windows EC2 instances every Sunday from 02:00 to 04:00 AM with no manual intervention, installing only approved security updates and rebooting servers in controlled batches to maintain availability. Which AWS Systems Manager capabilities should the CloudOps engineer combine?',
      id: 'Sebuah advisori zero-day mewajibkan patching 250 instance EC2 Linux dan Windows setiap Minggu pukul 02:00 hingga 04:00 tanpa intervensi manual, hanya memasang pembaruan keamanan yang disetujui serta me-reboot server per batch terkontrol agar layanan tetap tersedia. Kombinasi kemampuan AWS Systems Manager mana yang harus dipakai?'
    },
    options: [
      { en: 'Amazon EC2 Image Builder pipelines rebuilding AMIs every Sunday morning.', id: 'Pipeline Amazon EC2 Image Builder yang membangun ulang AMI tiap Minggu pagi.' },
      { en: 'SSM Run Command triggered manually each Sunday with OS upgrade scripts.', id: 'SSM Run Command yang dijalankan manual tiap Minggu memakai skrip upgrade OS.' },
      { en: 'SSM State Manager associations patching all Linux and Windows nodes at once.', id: 'Association SSM State Manager yang meng-upgrade dan me-reboot 250 instance serentak.' },
      { en: 'SSM Patch Manager with Patch Baselines, Patch Groups, and Maintenance Windows.', id: 'SSM Patch Manager dengan Patch Baselines, Patch Groups, dan Maintenance Windows.' }
    ],
    answer: 3,
    why: {
      en: 'SSM Patch Manager automates OS and application patching across Linux and Windows fleets using Patch Baselines (to approve only security updates), Patch Groups (via EC2 tags), and Maintenance Windows (scheduling 02:00 to 04:00 AM with concurrency and error thresholds to preserve availability).',
      id: 'SSM Patch Manager mengotomatisasi patching Linux dan Windows memakai Patch Baselines (memilih update keamanan disetujui), Patch Groups (via tag EC2), serta Maintenance Windows (jadwal 02:00 hingga 04:00 dengan kontrol concurrency dan ambang error agar ketersediaan terjaga).'
    },
    wrong: [
      { en: 'EC2 Image Builder produces new AMIs for future launches; it does not patch already-running EC2 instances in place.', id: 'EC2 Image Builder membuat AMI baru untuk peluncuran mendatang, bukan mem-patch instance EC2 yang sedang berjalan.' },
      { en: 'Manually triggering Run Command each Sunday violates zero manual intervention and lacks approved patch baselines.', id: 'Menjalankan Run Command secara manual tiap Minggu melanggar syarat tanpa intervensi manual dan tidak punya patch baseline.' },
      { en: 'Rebooting all 250 instances simultaneously breaks availability, and State Manager lacks built-in security-only patch approval baselines.', id: 'Me-reboot 250 instance bersamaan memutus ketersediaan, dan State Manager tidak punya patch baseline khusus update keamanan.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['patching 250 Linux and Windows EC2 instances every Sunday', 'patching 250 instance EC2 Linux dan Windows setiap Minggu', 'SSM Patch Manager + Maintenance Windows'],
      ['only approved security updates', 'hanya memasang pembaruan keamanan yang disetujui', 'Atur SSM Patch Baselines + Patch Groups']
    ],
    tip: {
      en: 'Scheduled automated OS patching with approval rules and batch controls -> SSM Patch Manager + Baselines + Maintenance Windows.',
      id: 'Patching OS otomatis terjadwal dengan aturan approval dan kontrol batch -> SSM Patch Manager + Baselines + Maintenance Windows.'
    }
  },
  {
    id: 'soa-d3-19',
    domain: 3,
    task: '3.2',
    source: 'https://docs.aws.amazon.com/systems-manager/latest/userguide/systems-manager-state.html',
    q: {
      en: 'A CloudOps engineer must run an ad-hoc one-time diagnostic shell script across 120 EC2 instances tagged Role=Web, save script output in Amazon S3, and also ensure a host monitoring daemon stays continuously installed and active every day even if someone stops it. Which pair of Systems Manager capabilities fits each need?',
      id: 'Seorang CloudOps engineer harus menjalankan skrip shell diagnostik satu kali sekarang juga di 120 instance EC2 bertag Role=Web, menyimpan output ke Amazon S3, sekaligus memastikan daemon monitoring host terus terpasang dan aktif setiap hari meski ada yang mematikannya. Pasangan fitur Systems Manager mana yang cocok untuk keduanya?'
    },
    options: [
      { en: 'SSM Run Command for on-demand fleet execution and SSM State Manager for ongoing config.', id: 'SSM Run Command untuk eksekusi armada segera dan SSM State Manager untuk konfigurasi berkelanjutan.' },
      { en: 'SSM Parameter Store for fleet script execution and SSM Distributor for S3 output logs.', id: 'SSM Parameter Store untuk eksekusi skrip armada dan SSM Distributor untuk log output S3.' },
      { en: 'SSM Inventory for running the diagnostic script and SSM OpsCenter for keeping daemons running.', id: 'SSM Inventory untuk menjalankan skrip diagnostik dan SSM OpsCenter untuk menjaga daemon aktif.' },
      { en: 'SSM Automation for parallel 120-server runs and SSM Patch Manager for daemon state.', id: 'SSM Automation untuk eksekusi paralel 120 server dan SSM Patch Manager untuk status daemon.' }
    ],
    answer: 0,
    why: {
      en: 'SSM Run Command executes ad-hoc scripts in parallel across tag-targeted EC2 fleets with concurrency limits and S3 output logging. SSM State Manager uses recurring associations to continuously enforce a desired OS and agent state on managed nodes.',
      id: 'SSM Run Command menjalankan skrip ad-hoc paralel ke armada EC2 berbasis tag dengan batas concurrency dan log output ke S3. SSM State Manager memakai association berkala untuk terus menegakkan konfigurasi OS dan agen yang diinginkan.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'Parameter Store stores configuration strings rather than executing ad-hoc shell scripts on EC2 instances.', id: 'Parameter Store menyimpan string konfigurasi, bukan mengeksekusi skrip shell di EC2.' },
      { en: 'SSM Inventory collects metadata and OpsCenter tracks operational work items rather than running scripts or enforcing daemon state.', id: 'SSM Inventory mengumpulkan metadata dan OpsCenter melacak item kerja operasional, bukan menjalankan skrip atau menegakkan daemon.' },
      { en: 'Patch Manager manages OS software patches rather than continuously enforcing that a host monitoring daemon stays running.', id: 'Patch Manager mengelola patch OS, bukan terus menegakkan agar daemon monitoring tetap aktif tiap hari.' }
    ],
    keywords: [
      ['ad-hoc one-time diagnostic shell script across 120 EC2 instances', 'skrip shell diagnostik satu kali sekarang juga di 120 instance EC2', 'Eksekusi paralel berbasis tag memakai SSM Run Command'],
      ['stays continuously installed and active every day', 'terus terpasang dan aktif setiap hari', 'Tegakkan konfigurasi berkelanjutan dengan SSM State Manager']
    ],
    tip: {
      en: 'Ad-hoc fleet script -> SSM Run Command; continuous desired-state enforcement -> SSM State Manager.',
      id: 'Skrip cepat ke armada EC2 -> SSM Run Command; penegakan konfigurasi rutin -> SSM State Manager.'
    }
  },
  {
    id: 'soa-d3-20',
    domain: 3,
    task: '3.2',
    source: 'https://docs.aws.amazon.com/systems-manager/latest/userguide/setup-create-vpc.html',
    q: {
      en: 'A CloudOps engineer launches an Amazon EC2 instance inside an isolated private subnet with no NAT gateway. The SSM Agent is running and the IAM instance profile already has AmazonSSMManagedInstanceCore attached, yet the instance never registers in Systems Manager Fleet Manager. What is the MOST likely cause?',
      id: 'Seorang CloudOps engineer meluncurkan instance Amazon EC2 di subnet privat terisolasi tanpa NAT gateway. SSM Agent sudah berjalan dan IAM instance profile sudah memiliki AmazonSSMManagedInstanceCore, tetapi instance tidak pernah terdaftar di Systems Manager Fleet Manager. Apa penyebab PALING mungkin?'
    },
    options: [
      { en: 'The VPC lacks a Gateway VPC endpoint for AWS Systems Manager in the subnet route table.', id: 'VPC belum punya Gateway VPC endpoint untuk AWS Systems Manager di route table subnet.' },
      { en: 'The VPC lacks Systems Manager interface endpoints or blocks outbound HTTPS port 443.', id: 'VPC belum punya interface endpoint Systems Manager atau memblokir outbound HTTPS port 443.' },
      { en: 'The IAM instance profile is missing ssm:StartSession needed to register the instance.', id: 'IAM instance profile kekurangan izin ssm:StartSession yang dibutuhkan untuk registrasi.' },
      { en: 'The instance security group blocks inbound HTTPS port 443 from Systems Manager endpoints.', id: 'Security group instance memblokir inbound HTTPS port 443 dari endpoint Systems Manager.' }
    ],
    answer: 1,
    why: {
      en: 'The SSM Agent initiates outbound HTTPS (port 443) connections to Systems Manager endpoints. In an isolated private subnet with no NAT gateway, you must create AWS PrivateLink interface VPC endpoints for ssm, ssmmessages, and ec2messages (with private DNS enabled) and allow outbound port 443.',
      id: 'SSM Agent membuka koneksi keluar HTTPS (port 443) ke endpoint Systems Manager. Di subnet privat terisolasi tanpa NAT gateway, kamu harus membuat interface VPC endpoint (AWS PrivateLink) untuk ssm, ssmmessages, dan ec2messages (dengan private DNS aktif) serta mengizinkan outbound port 443.'
    },
    wrong: [
      { en: 'Gateway VPC endpoints exist only for Amazon S3 and DynamoDB; Systems Manager requires PrivateLink interface VPC endpoints.', id: 'Gateway VPC endpoint hanya tersedia untuk Amazon S3 dan DynamoDB; Systems Manager membutuhkan interface VPC endpoint.' },
      { en: '', id: '' },
      { en: 'AmazonSSMManagedInstanceCore already contains all registration permissions; ssm:StartSession belongs on the operator IAM identity, not the EC2 role.', id: 'AmazonSSMManagedInstanceCore sudah mencakup semua izin registrasi; ssm:StartSession dipasang di IAM operator, bukan role EC2.' },
      { en: 'The SSM Agent initiates outbound HTTPS port 443 traffic and security groups are stateful, so no inbound port 443 rule is needed on the instance.', id: 'SSM Agent memulai koneksi outbound HTTPS 443 dan security group bersifat stateful, jadi tidak perlu aturan inbound 443 di instance.' }
    ],
    keywords: [
      ['isolated private subnet with no NAT gateway', 'subnet privat terisolasi tanpa NAT gateway', 'Butuh interface VPC endpoint untuk Systems Manager'],
      ['never registers in Systems Manager Fleet Manager', 'tidak pernah terdaftar di Systems Manager Fleet Manager', 'Pasang endpoint ssm, ssmmessages, ec2messages + izinkan outbound 443']
    ],
    tip: {
      en: 'Private EC2 missing from SSM despite valid IAM role -> add interface VPC endpoints (ssm, ssmmessages, ec2messages) + outbound 443.',
      id: 'EC2 privat tidak muncul di SSM padahal IAM role benar -> pasang interface VPC endpoint (ssm, ssmmessages, ec2messages) + outbound 443.'
    }
  },
  {
    id: 'soa-d3-21',
    domain: 3,
    task: '3.2',
    source: 'https://docs.aws.amazon.com/secretsmanager/latest/userguide/intro.html',
    q: {
      en: 'An application must store two sets of values: 50 non-sensitive feature flags and environment URLs read frequently at lowest cost, and production Amazon RDS master credentials that must rotate automatically every 30 days with zero manual work. Which storage services fit each requirement?',
      id: 'Sebuah aplikasi harus menyimpan dua jenis nilai: 50 feature flag non-sensitif dan URL environment yang sering dibaca dengan biaya paling rendah, serta kredensial master Amazon RDS produksi yang wajib berotasi otomatis tiap 30 hari tanpa kerja manual. Layanan penyimpanan mana yang cocok untuk keduanya?'
    },
    options: [
      { en: 'Store both feature flags and RDS master credentials inside AWS Secrets Manager.', id: 'Simpan feature flag maupun kredensial master RDS di dalam AWS Secrets Manager.' },
      { en: 'Store both feature flags and RDS master credentials in SSM Parameter Store Standard.', id: 'Simpan feature flag maupun kredensial master RDS di SSM Parameter Store Standard.' },
      { en: 'Store feature flags in SSM Parameter Store and rotating RDS credentials in Secrets Manager.', id: 'Simpan feature flag di SSM Parameter Store dan kredensial RDS berotasi di Secrets Manager.' },
      { en: 'Store feature flags in an encrypted S3 bucket and RDS passwords in AWS KMS policies.', id: 'Simpan feature flag di bucket S3 terenkripsi dan password RDS di policy AWS KMS.' }
    ],
    answer: 2,
    why: {
      en: 'AWS Systems Manager Parameter Store Standard tier stores hierarchical configuration flags and basic KMS SecureStrings at no per-parameter fee, while AWS Secrets Manager provides built-in, scheduled automatic credential rotation natively integrated with Amazon RDS and Aurora.',
      id: 'AWS Systems Manager Parameter Store Standard tier menyimpan flag konfigurasi hierarkis dan SecureString KMS tanpa biaya per parameter, sementara AWS Secrets Manager menyediakan rotasi kredensial otomatis terjadwal yang terintegrasi native dengan Amazon RDS dan Aurora.'
    },
    wrong: [
      { en: 'Storing 50 non-sensitive feature flags in Secrets Manager incurs monthly per-secret charges, failing the lowest-cost requirement.', id: 'Menyimpan 50 feature flag non-sensitif di Secrets Manager menimbulkan biaya bulanan per secret sehingga tidak paling hemat.' },
      { en: 'SSM Parameter Store Standard does not provide built-in automatic 30-day RDS credential rotation without custom automation.', id: 'SSM Parameter Store Standard tidak menyediakan rotasi otomatis kredensial RDS 30 hari bawaan tanpa otomasi kustom.' },
      { en: '', id: '' },
      { en: 'KMS key policies control key access permissions rather than storing or rotating RDS database passwords.', id: 'Key policy KMS mengatur izin akses kunci, bukan menyimpan atau merotasi password database RDS.' }
    ],
    keywords: [
      ['50 non-sensitive feature flags and environment URLs read frequently at lowest cost', '50 feature flag non-sensitif dan URL environment yang sering dibaca dengan biaya paling rendah', 'SSM Parameter Store Standard tier'],
      ['RDS master credentials that must rotate automatically every 30 days', 'kredensial master Amazon RDS produksi yang wajib berotasi otomatis tiap 30 hari', 'AWS Secrets Manager']
    ],
    tip: {
      en: 'Low-cost config/flags -> SSM Parameter Store; built-in automatic DB credential rotation -> AWS Secrets Manager.',
      id: 'Konfigurasi/flag hemat -> SSM Parameter Store; rotasi otomatis kredensial DB -> AWS Secrets Manager.'
    }
  },
  {
    id: 'soa-d3-22',
    domain: 3,
    task: '3.2',
    source: 'https://docs.aws.amazon.com/AmazonS3/latest/userguide/EventNotifications.html',
    q: {
      en: 'Whenever a partner uploads a new CSV invoice under the incoming/ prefix of an Amazon S3 bucket, a CloudOps team wants an AWS Lambda function to validate the file automatically and move valid invoices into a processed bucket without running polling servers. What is the MOST operationally efficient trigger?',
      id: 'Setiap kali mitra mengunggah invoice CSV baru di bawah prefix incoming/ pada bucket Amazon S3, tim CloudOps ingin fungsi AWS Lambda memvalidasi file otomatis dan memindahkan invoice valid ke bucket terproses tanpa server polling. Pemicu mana yang PALING efisien secara operasional?'
    },
    options: [
      { en: 'Run a cron job on Amazon EC2 that calls ListObjectsV2 every 10 seconds.', id: 'Jalankan cron job di Amazon EC2 yang memanggil ListObjectsV2 setiap 10 detik.' },
      { en: 'Schedule an EventBridge rule every 5 minutes to invoke Lambda and scan incoming/.', id: 'Jadwalkan rule EventBridge tiap 5 menit untuk memanggil Lambda dan memindai incoming/.' },
      { en: 'Enable S3 Server Access Logging on the bucket to trigger Lambda on new uploads.', id: 'Aktifkan S3 Server Access Logging pada bucket untuk memicu Lambda saat unggahan baru.' },
      { en: 'Configure S3 Event Notifications on incoming/ with .csv suffix to invoke Lambda.', id: 'Konfigurasikan S3 Event Notifications di incoming/ berakhiran .csv untuk memanggil Lambda.' }
    ],
    answer: 3,
    why: {
      en: 'Amazon S3 Event Notifications fire automatically on s3:ObjectCreated:* events filtered by prefix (incoming/) and suffix (.csv) to invoke AWS Lambda, SQS, SNS, or Amazon EventBridge in near real time with zero polling infrastructure.',
      id: 'Amazon S3 Event Notifications otomatis terpicu pada event s3:ObjectCreated:* dengan filter prefix (incoming/) dan suffix (.csv) untuk memanggil AWS Lambda, SQS, SNS, atau Amazon EventBridge hampir real-time tanpa server polling.'
    },
    wrong: [
      { en: 'Polling S3 every 10 seconds from EC2 wastes compute, incurs ListObjects fees, and adds server maintenance.', id: 'Polling S3 tiap 10 detik dari EC2 memboroskan compute, biaya ListObjects, dan beban rawat server.' },
      { en: 'Scheduled polling every 5 minutes adds delay and repeated ListObjects API calls instead of event-driven processing on upload.', id: 'Polling terjadwal tiap 5 menit menambah jeda dan panggilan ListObjects berulang dibanding pemicu event-driven.' },
      { en: 'S3 Server Access Logging delivers best-effort access logs after hours and does not directly invoke Lambda on object uploads.', id: 'S3 Server Access Logging mengirim log akses tertunda berjam-jam dan tidak langsung memanggil Lambda saat unggahan.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['uploads a new CSV invoice under the incoming/ prefix', 'mengunggah invoice CSV baru di bawah prefix incoming/', 'Amazon S3 Event Notifications dengan filter prefix dan suffix'],
      ['without running polling servers', 'tanpa server polling', 'Picu Lambda atau EventBridge secara event-driven']
    ],
    tip: {
      en: 'Trigger serverless processing on S3 object upload -> S3 Event Notifications (prefix/suffix filter) -> Lambda/SQS/EventBridge.',
      id: 'Picu proses serverless saat file masuk S3 -> S3 Event Notifications (filter prefix/suffix) -> Lambda/SQS/EventBridge.'
    }
  },
  {
    id: 'soa-d3-23',
    domain: 3,
    task: '3.2',
    source: 'https://docs.aws.amazon.com/step-functions/latest/dg/welcome.html',
    q: {
      en: 'A CloudOps team must automate a multi-step incident response pipeline: isolate a compromised EC2 instance, create EBS forensic snapshots, wait up to 2 hours for completion with retries on transient errors, send a summary via Amazon SES, and branch if any step fails. Which AWS service should orchestrate this workflow?',
      id: 'Tim CloudOps harus mengotomatisasi pipeline respons insiden multi-langkah: mengisolasi EC2 terkompromi, membuat snapshot forensik EBS, menunggu hingga 2 jam hingga selesai dengan retry saat error sementara, mengirim ringkasan via Amazon SES, dan bercabang jika ada langkah gagal. Layanan AWS mana yang sebaiknya mengorkestrasi alur ini?'
    },
    options: [
      { en: 'AWS Step Functions orchestrating service integrations with wait, retry, and branching.', id: 'AWS Step Functions yang mengorkestrasi integrasi layanan dengan wait, retry, dan percabangan.' },
      { en: 'A single standard AWS Lambda function running every step and waiting 2 hours.', id: 'Satu fungsi AWS Lambda standar yang menjalankan semua langkah dan menunggu 2 jam.' },
      { en: 'Standalone Amazon EventBridge rules chaining separate Lambda functions without state.', id: 'Rule Amazon EventBridge terpisah yang merangkai fungsi Lambda tanpa penyimpanan state.' },
      { en: 'An Amazon SQS queue with a 2-hour visibility timeout between independent workers.', id: 'Antrean Amazon SQS dengan visibility timeout 2 jam di antara worker terpisah.' }
    ],
    answer: 0,
    why: {
      en: 'AWS Step Functions Standard workflows orchestrate long-running stateful sequences (up to 1 year) with built-in Wait states, Retry/Catch error handling, conditional Choice branching, and direct AWS SDK integrations. A standard AWS Lambda function times out at 30 minutes (1,800 seconds) and cannot wait 2 hours.',
      id: 'AWS Step Functions Standard workflows mengorkestrasi alur stateful jangka panjang (hingga 1 tahun) dengan Wait state, Retry/Catch, percabangan Choice, dan integrasi AWS SDK langsung. Fungsi AWS Lambda standar punya batas timeout 30 menit (1.800 detik) sehingga tidak bisa menunggu 2 jam.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'Standard AWS Lambda functions have a maximum timeout of 30 minutes (1,800 seconds), far short of a 2-hour wait.', id: 'Fungsi AWS Lambda standar memiliki batas timeout maksimal 30 menit (1.800 detik), tidak cukup untuk menunggu 2 jam.' },
      { en: 'EventBridge rules route stateless events and lack native multi-hour wait states, workflow state tracking, and conditional branching.', id: 'Rule EventBridge merutekan event stateless tanpa Wait state berjam-jam, pelacakan state alur kerja, atau percabangan bawaan.' },
      { en: 'SQS decouples individual messages rather than orchestrating multi-step snapshot polling, retries, and conditional error branching.', id: 'SQS hanya memisahkan antrean pesan, bukan mengorkestrasi pemantauan snapshot multi-langkah, retry, dan percabangan error.' }
    ],
    keywords: [
      ['multi-step incident response pipeline', 'pipeline respons insiden multi-langkah', 'Orkestrasi stateful memakai AWS Step Functions'],
      ['wait up to 2 hours', 'menunggu hingga 2 jam', 'Melebihi batas timeout standar Lambda 30 menit (1.800 detik)']
    ],
    tip: {
      en: 'Multi-step stateful workflow with long waits (>30 min), retry/catch, and branching -> AWS Step Functions.',
      id: 'Alur multi-langkah stateful dengan tunggu lama (>30 menit), retry/catch, dan percabangan -> AWS Step Functions.'
    }
  },
  {
    id: 'soa-d3-24',
    domain: 3,
    task: '3.2',
    source: 'https://docs.aws.amazon.com/firehose/latest/dev/what-is-this-service.html',
    q: {
      en: 'An operations team needs to stream high-volume application and CloudWatch logs in near real time into Amazon S3 in compressed Parquet format, then let engineers run occasional ad-hoc SQL queries on those S3 files without provisioning or managing any servers. Which pair of AWS services is MOST operationally efficient?',
      id: 'Tim operasi perlu mengalirkan log aplikasi dan CloudWatch bervolume tinggi secara near real-time ke Amazon S3 dalam format Parquet terkompresi, lalu membiarkan engineer menjalankan kueri SQL ad-hoc sesekali pada file S3 itu tanpa mengelola server apa pun. Pasangan layanan AWS mana yang PALING efisien secara operasional?'
    },
    options: [
      { en: 'Amazon EC2 running self-managed Logstash paired with Amazon RDS for PostgreSQL.', id: 'Amazon EC2 yang menjalankan Logstash kelola sendiri dipasangkan dengan Amazon RDS for PostgreSQL.' },
      { en: 'Amazon Data Firehose for columnar conversion to S3 and Amazon Athena for SQL.', id: 'Amazon Data Firehose untuk streaming Parquet ke S3 dan Amazon Athena untuk SQL.' },
      { en: 'CloudWatch Logs export tasks to S3 paired with Amazon Athena for SQL queries.', id: 'CloudWatch Logs export tasks ke S3 dipasangkan dengan Amazon Athena untuk kueri SQL.' },
      { en: 'S3 Event Notifications invoking Lambda to index raw logs into Amazon DynamoDB.', id: 'S3 Event Notifications yang memanggil Lambda untuk mengindeks log ke Amazon DynamoDB.' }
    ],
    answer: 1,
    why: {
      en: 'Amazon Data Firehose is a serverless streaming delivery service that buffers, compresses, converts records into Parquet, and delivers them near real time to Amazon S3. Amazon Athena runs serverless pay-per-query SQL directly over those S3 files with zero clusters to manage.',
      id: 'Amazon Data Firehose mengalirkan, mengompresi, dan mengonversi log ke Parquet secara serverless near real-time langsung ke Amazon S3. Amazon Athena lalu menjalankan kueri SQL serverless bayar-per-kueri langsung di atas file S3 tanpa mengelola cluster.'
    },
    wrong: [
      { en: 'Self-managed Logstash on EC2 and loading logs into RDS introduce heavy server and database administration.', id: 'Mengelola Logstash sendiri di EC2 dan memuat log ke RDS menambah beban manajemen server dan database.' },
      { en: '', id: '' },
      { en: 'CloudWatch Logs export tasks run as batch jobs (not near real time) and export gzip text instead of Parquet.', id: 'CloudWatch Logs export tasks berjalan secara batch (bukan near real-time) dan mengekspor teks gzip, bukan Parquet.' },
      { en: 'DynamoDB is a NoSQL database without native ad-hoc SQL over S3 Parquet files, and indexing via Lambda adds custom code overhead.', id: 'DynamoDB adalah NoSQL tanpa SQL ad-hoc di atas file Parquet S3, dan indexing via Lambda menambah beban kode kustom.' }
    ],
    keywords: [
      ['stream high-volume application and CloudWatch logs in near real time into Amazon S3', 'mengalirkan log aplikasi dan CloudWatch bervolume tinggi secara near real-time ke Amazon S3', 'Amazon Data Firehose (konversi Parquet bawaan)'],
      ['ad-hoc SQL queries on those S3 files without provisioning or managing any servers', 'kueri SQL ad-hoc sesekali pada file S3 itu tanpa mengelola server', 'Amazon Athena']
    ],
    tip: {
      en: 'Serverless near-real-time log delivery to S3 + ad-hoc SQL on S3 -> Amazon Data Firehose + Amazon Athena.',
      id: 'Streaming log serverless ke S3 + kueri SQL ad-hoc di S3 -> Amazon Data Firehose + Amazon Athena.'
    }
  },
  {
    id: 'soa-d3-25',
    domain: 3,
    task: '3.2',
    source: 'https://docs.aws.amazon.com/autoscaling/ec2/userguide/as-using-sqs-queue.html',
    q: {
      en: 'An order-fulfillment API forwards synchronous HTTP requests directly to a legacy PDF-generation worker fleet. During promotional bursts, workers fall behind and customer orders fail with HTTP 504 timeouts. How should the CloudOps engineer decouple the tiers so no orders drop and workers scale smoothly?',
      id: 'Sebuah API pemrosesan pesanan meneruskan permintaan HTTP sinkron langsung ke armada worker pembuat PDF legacy. Saat lonjakan promo, worker kewalahan dan pesanan pelanggan gagal dengan timeout HTTP 504. Bagaimana cara CloudOps engineer memisahkan kedua lapisan agar tidak ada pesanan hilang dan worker menskalakan beban dengan mulus?'
    },
    options: [
      { en: 'Increase the Application Load Balancer idle timeout from 60 seconds to 3,600 seconds.', id: 'Naikkan idle timeout Application Load Balancer dari 60 detik menjadi 3.600 detik.' },
      { en: 'Publish order jobs to an Amazon SNS topic pushing directly to worker HTTP endpoints.', id: 'Kirim pekerjaan pesanan ke topik Amazon SNS yang mendorong langsung ke endpoint HTTP worker.' },
      { en: 'Buffer jobs in Amazon SQS and scale workers on ApproximateNumberOfMessagesVisible.', id: 'Tampung pekerjaan di Amazon SQS lalu skalakan worker berdasarkan ApproximateNumberOfMessagesVisible.' },
      { en: 'Place Amazon ElastiCache in front of the workers and scale workers on ALB request count.', id: 'Pasang Amazon ElastiCache di depan worker lalu skalakan worker berdasarkan jumlah request ALB.' }
    ],
    answer: 2,
    why: {
      en: 'Placing an Amazon SQS queue between the API and worker fleet buffers bursty orders durably so the frontend responds immediately without HTTP 504 timeouts, and scaling the worker Auto Scaling group on backlog per instance (ApproximateNumberOfMessagesVisible) smoothly matches capacity to demand.',
      id: 'Menyisipkan antrean Amazon SQS di antara API dan armada worker menampung lonjakan pesanan secara durable agar frontend langsung merespons tanpa HTTP 504, sementara scaling Auto Scaling group berdasarkan panjang antrean (ApproximateNumberOfMessagesVisible) menyesuaikan kapasitas worker secara mulus.'
    },
    wrong: [
      { en: 'Raising the ALB idle timeout keeps synchronous connections blocked and does not buffer sudden bursts.', id: 'Menaikkan idle timeout ALB tetap menahan koneksi sinkron dan tidak menampung lonjakan pesanan.' },
      { en: 'Amazon SNS pushes messages immediately without durable queue-depth buffering, so overloaded workers still drop or fail burst requests.', id: 'Amazon SNS mendorong pesan langsung tanpa antrean penyangga durable sehingga worker yang kewalahan tetap gagal saat lonjakan.' },
      { en: '', id: '' },
      { en: 'ElastiCache caches repeated reads rather than durably queuing unique PDF generation jobs or preventing HTTP 504 timeouts.', id: 'ElastiCache meng-cache bacaan berulang, bukan menampung antrean pekerjaan PDF unik secara durable atau mencegah timeout 504.' }
    ],
    keywords: [
      ['workers fall behind and customer orders fail with HTTP 504 timeouts', 'worker kewalahan dan pesanan pelanggan gagal dengan timeout HTTP 504', 'Decouple dengan antrean Amazon SQS'],
      ['no orders drop and workers scale smoothly', 'tidak ada pesanan hilang dan worker menskalakan beban dengan mulus', 'Skalakan ASG berdasarkan metrik panjang antrean SQS']
    ],
    tip: {
      en: 'Decouple bursty API from slower workers + queue-depth scaling -> Amazon SQS + Auto Scaling on ApproximateNumberOfMessagesVisible.',
      id: 'Pisahkan lonjakan API dari worker lambat + scaling panjang antrean -> Amazon SQS + Auto Scaling.'
    }
  },
  {
    id: 'soa-d3-26',
    domain: 3,
    task: '3.2',
    source: 'https://docs.aws.amazon.com/ses/latest/dg/Welcome.html',
    q: {
      en: 'An e-commerce operations team needs to send high-volume transactional order confirmation emails with custom HTML branding, DKIM and SPF domain authentication, and automated bounce and complaint notifications routed to Amazon SNS. Which AWS service is purpose-built for this?',
      id: 'Tim operasi e-commerce perlu mengirim email konfirmasi pesanan transaksional bervolume tinggi dengan branding HTML kustom, autentikasi domain DKIM dan SPF, serta notifikasi bounce dan complaint otomatis yang diteruskan ke Amazon SNS. Layanan AWS mana yang dibuat khusus untuk ini?'
    },
    options: [
      { en: 'Amazon SNS email topic subscriptions alone.', id: 'Langganan topik email Amazon SNS saja.' },
      { en: 'Self-managed SMTP relay servers on Amazon EC2.', id: 'Server SMTP relay kelola sendiri di Amazon EC2.' },
      { en: 'AWS User Notifications email delivery hub.', id: 'Pusat pengiriman email AWS User Notifications.' },
      { en: 'Amazon Simple Email Service (Amazon SES).', id: 'Amazon Simple Email Service (Amazon SES).' }
    ],
    answer: 3,
    why: {
      en: 'Amazon SES is AWS managed email platform built for high-volume transactional and bulk email with custom HTML templates, DKIM and SPF authentication, deliverability tracking, and native SNS notifications for bounces and complaints.',
      id: 'Amazon SES adalah layanan email terkelola AWS untuk pengiriman email transaksional bervolume tinggi dengan template HTML kustom, autentikasi DKIM dan SPF, pemantauan reputasi, serta notifikasi bounce dan complaint ke SNS.'
    },
    wrong: [
      { en: 'Amazon SNS sends plain-text alerts to confirmed subscribers and does not support custom HTML branding or DKIM/SPF transactional delivery.', id: 'Amazon SNS hanya mengirim alert teks polos ke subscriber terkonfirmasi tanpa branding HTML atau DKIM/SPF transaksional.' },
      { en: 'Self-managed SMTP servers on EC2 add heavy patching, IP reputation management, and custom bounce-tracking overhead compared to SES.', id: 'Server SMTP kelola sendiri di EC2 menambah beban patching, pengelolaan reputasi IP, dan pelacakan bounce kustom dibanding SES.' },
      { en: 'AWS User Notifications aggregates internal AWS operational alerts rather than customer transactional emails.', id: 'AWS User Notifications mengagregasi alert operasional AWS internal, bukan email transaksional pelanggan.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['transactional order confirmation emails with custom HTML branding', 'email konfirmasi pesanan transaksional bervolume tinggi dengan branding HTML kustom', 'Gunakan Amazon SES'],
      ['DKIM and SPF domain authentication, and automated bounce and complaint', 'autentikasi domain DKIM dan SPF, serta notifikasi bounce dan complaint', 'Fitur khusus Amazon SES']
    ],
    tip: {
      en: 'Custom HTML transactional emails with DKIM/SPF and bounce tracking -> Amazon SES (not SNS).',
      id: 'Email transaksional HTML dengan DKIM/SPF dan pelacakan bounce -> Amazon SES (bukan SNS).'
    }
  },
  {
    id: 'soa-d3-27',
    domain: 3,
    task: '3.2',
    source: 'https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-what-is.html',
    q: {
      en: 'An operations team wants to standardize how daily AWS operational signals, such as an EBS volume filling up, a GuardDuty finding, or a failed batch job, launch automated remediation across services while eliminating brittle polling scripts. Which pattern follows AWS operational best practice?',
      id: 'Tim operasi ingin menstandarkan bagaimana event operasional harian AWS, seperti volume EBS hampir penuh, temuan GuardDuty, atau batch job gagal, memicu remediasi otomatis lintas layanan sambil menghilangkan skrip polling yang rapuh. Pola mana yang mengikuti best practice otomasi event-driven AWS?'
    },
    options: [
      { en: 'Route service events via EventBridge rules to SSM Automation, Lambda, or Step Functions.', id: 'Rutekan event layanan via aturan EventBridge ke SSM Automation, Lambda, atau Step Functions.' },
      { en: 'Run a dedicated EC2 host that connects via SSH every minute to inspect disk and logs.', id: 'Jalankan host EC2 khusus yang terhubung via SSH tiap menit untuk memeriksa disk dan log.' },
      { en: 'Schedule Amazon Athena queries hourly against CloudTrail S3 buckets to trigger tickets.', id: 'Jadwalkan kueri Amazon Athena tiap jam pada bucket S3 CloudTrail untuk membuat tiket.' },
      { en: 'Run AWS Config conformance packs evaluating resource snapshots on a daily schedule.', id: 'Jalankan AWS Config conformance packs yang mengevaluasi snapshot resource setiap hari.' }
    ],
    answer: 0,
    why: {
      en: 'Event-driven operations on AWS center on Amazon EventBridge rules routing AWS service events and alarms directly to serverless targets, such as Systems Manager Automation runbooks, AWS Lambda functions, or AWS Step Functions workflows, removing custom polling and shortening recovery time.',
      id: 'Otomasi operasional event-driven di AWS berpusat pada aturan Amazon EventBridge yang merutekan event layanan dan alarm langsung ke target serverless seperti Systems Manager Automation runbook, Lambda, atau Step Functions tanpa skrip polling kustom.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'Minute-by-minute SSH polling is insecure, brittle, and creates heavy scaling and maintenance overhead.', id: 'Polling SSH tiap menit tidak aman, rapuh, serta menambah beban scaling dan pemeliharaan.' },
      { en: 'Hourly Athena queries over S3 add significant delay and only generate manual tickets instead of instant automated remediation.', id: 'Kueri Athena tiap jam di S3 menambah jeda lama dan hanya membuat tiket manual, bukan remediasi otomatis instan.' },
      { en: 'Daily AWS Config conformance packs check configuration compliance rather than routing live GuardDuty or failed batch job events immediately.', id: 'Conformance pack AWS Config harian memeriksa kepatuhan konfigurasi, bukan merutekan event GuardDuty atau batch job gagal secara instan.' }
    ],
    keywords: [
      ['launch automated remediation across services', 'memicu remediasi otomatis lintas layanan', 'Amazon EventBridge -> SSM Automation / Lambda / Step Functions'],
      ['eliminating brittle polling scripts', 'menghilangkan skrip polling yang rapuh', 'Arsitektur event-driven memakai EventBridge']
    ],
    tip: {
      en: 'Central AWS event-driven ops automation hub -> Amazon EventBridge -> SSM Automation / Lambda / Step Functions.',
      id: 'Pusat otomasi operasional event-driven -> Amazon EventBridge -> SSM Automation / Lambda / Step Functions.'
    }
  },

  // ===================== DOMAIN 4: Security and Compliance =====================
  {
    id: 'soa-d4-01',
    domain: 4,
    task: '4.1',
    source: 'https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_policies_scps.html',
    q: {
      en: 'An organization attaches an AWS Organizations service control policy (SCP) to the Production OU allowing s3:* and ec2:*. A developer IAM user in a member account has no IAM policies attached, yet still gets AccessDenied on S3. Separately, a Deny SCP on the Root OU fails to restrict an admin in the management account. Why do both issues occur?',
      id: 'Sebuah organisasi memasang service control policy (SCP) AWS Organizations pada Production OU yang mengizinkan s3:* dan ec2:*. IAM user developer di member account tidak punya IAM policy, tetapi tetap terkena AccessDenied di S3. Secara terpisah, SCP Deny di Root OU tidak membatasi admin di management account. Mengapa kedua hal ini terjadi?'
    },
    options: [
      { en: 'SCPs grant permissions only to IAM roles in member accounts and apply strictly to the management account.', id: 'SCP hanya memberi izin ke IAM role di member account dan hanya berlaku di management account.' },
      { en: 'SCPs set maximum permission guardrails without granting access, and never apply to the management account.', id: 'SCP hanya menetapkan batas izin maksimum tanpa memberi akses, dan tidak berlaku di management account.' },
      { en: 'SCPs grant permissions only after attaching a permission boundary, and Root OU policies ignore Deny rules.', id: 'SCP baru memberi izin setelah permission boundary dipasang, dan kebijakan Root OU mengabaikan aturan Deny.' },
      { en: 'SCPs automatically grant S3 access to member accounts, but require IAM Identity Center to restrict management admins.', id: 'SCP otomatis memberi akses S3 ke member account, tetapi butuh IAM Identity Center untuk membatasi admin management.' }
    ],
    answer: 1,
    why: {
      en: 'AWS Organizations SCPs never grant permissions on their own; they only define the maximum available permissions, so an IAM or resource policy must still explicitly Allow access. In addition, SCPs never affect users or roles in the management account (nor service-linked roles).',
      id: 'SCP di AWS Organizations tidak pernah memberi izin sendiri; ia hanya membatasi izin maksimum sehingga IAM atau resource policy tetap wajib memberi Allow. Selain itu, SCP tidak pernah berlaku bagi user atau role di management account (maupun service-linked roles).'
    },
    wrong: [
      { en: 'SCPs never grant permissions to IAM roles or IAM users, and they never restrict the management account.', id: 'SCP tidak pernah memberi izin kepada IAM role maupun IAM user, dan tidak pernah membatasi management account.' },
      { en: '', id: '' },
      { en: 'Permission boundaries also cap permissions rather than granting them, and Root OU Deny SCPs do apply to member accounts.', id: 'Permission boundary juga hanya membatasi izin bukan memberi izin, dan SCP Deny di Root OU berlaku untuk member account.' },
      { en: 'SCPs do not grant S3 access on their own, and IAM Identity Center does not make SCPs apply to the management account.', id: 'SCP tidak memberi akses S3 sendiri, dan IAM Identity Center tidak membuat SCP berlaku di management account.' }
    ],
    keywords: [
      ['service control policy (SCP)', 'service control policy (SCP)', 'SCP tidak pernah memberi izin, hanya batas maksimum'],
      ['restrict an admin in the management account', 'membatasi admin di management account', 'SCP tidak pernah berlaku untuk management account']
    ],
    tip: {
      en: 'SCP rules: never grants permissions on its own, and never applies to the management account.',
      id: 'Aturan SCP: tidak pernah memberi izin sendiri, dan tidak pernah berlaku pada management account.'
    }
  },
  {
    id: 'soa-d4-02',
    domain: 4,
    task: '4.1',
    source: 'https://docs.aws.amazon.com/IAM/latest/UserGuide/what-is-access-analyzer.html',
    q: {
      en: 'A security audit discovers that an S3 bucket and an IAM role in a production account were unintentionally configured to grant permissions to a third-party AWS account. The CloudOps team wants a continuous AWS capability that inspects resource-based policies for unintended cross-account exposure and flags stale IAM permissions across accounts. Which tool should they enable?',
      id: 'Audit keamanan menemukan sebuah bucket S3 dan IAM role di akun produksi tidak sengaja mengizinkan akses dari akun AWS eksternal. Tim CloudOps butuh fitur AWS berkelanjutan yang memeriksa resource-based policies untuk menandai akses eksternal tak disengaja sekaligus menemukan izin IAM tak terpakai lintas akun. Alat mana yang harus diaktifkan?'
    },
    options: [
      { en: 'AWS IAM Policy Simulator for resource policies.', id: 'AWS IAM Policy Simulator untuk resource policies.' },
      { en: 'AWS Config managed rules for IAM credential reports.', id: 'Aturan terkelola AWS Config untuk laporan kredensial IAM.' },
      { en: 'AWS IAM Access Analyzer with external and unused access analyzers.', id: 'AWS IAM Access Analyzer dengan analyzer akses eksternal dan tak terpakai.' },
      { en: 'AWS Trusted Advisor IAM security best-practice checks.', id: 'Pemeriksaan keamanan IAM di AWS Trusted Advisor.' }
    ],
    answer: 2,
    why: {
      en: 'AWS IAM Access Analyzer uses automated reasoning to continuously analyze resource-based policies across S3, IAM roles, KMS, SQS, Secrets Manager, and Lambda for unintended external or public access, while unused access analyzers identify unused IAM roles, users, and permissions across an organization.',
      id: 'AWS IAM Access Analyzer terus menganalisis resource-based policy di S3, IAM role, KMS, SQS, Secrets Manager, dan Lambda untuk mendeteksi akses eksternal/publik tak disengaja, sementara unused access analyzer menemukan role, user, dan izin IAM yang tidak terpakai.'
    },
    wrong: [
      { en: 'IAM Policy Simulator manually tests specific API calls on demand rather than continuously scanning for external sharing and unused permissions.', id: 'IAM Policy Simulator menguji aksi API tertentu secara manual, bukan memindai akses eksternal dan izin tak terpakai secara berkelanjutan.' },
      { en: 'IAM credential reports track password and access key rotation dates rather than mathematically auditing resource-based external trust.', id: 'Laporan kredensial IAM melacak umur password dan access key, bukan mengaudit akses eksternal pada resource-based policy.' },
      { en: '', id: '' },
      { en: 'Trusted Advisor checks broad account posture rather than continuously analyzing every resource policy for external sharing and unused IAM actions.', id: 'Trusted Advisor mengecek postur akun umum, bukan menganalisis setiap resource policy untuk akses eksternal dan aksi IAM tak terpakai.' }
    ],
    keywords: [
      ['unintended cross-account exposure', 'menandai akses eksternal tak disengaja', 'IAM Access Analyzer (external access)'],
      ['flags stale IAM permissions', 'menemukan izin IAM tak terpakai', 'IAM Access Analyzer (unused access)']
    ],
    tip: {
      en: 'Continuous audit of unintended external resource sharing + unused IAM permissions -> IAM Access Analyzer.',
      id: 'Audit berkelanjutan akses eksternal tak disengaja + izin IAM tak terpakai -> IAM Access Analyzer.'
    }
  },
  {
    id: 'soa-d4-03',
    domain: 4,
    task: '4.1',
    source: 'https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_testing-policies.html',
    q: {
      en: 'A CloudOps engineer drafts a complex IAM policy containing Allow, Deny, and Condition blocks before attaching it to a production deployment role. The engineer needs to test whether actions such as s3:PutObject and rds:DeleteDBInstance are permitted or denied, and identify the exact matching statement, without running live API calls against production resources. Which tool should the engineer use?',
      id: 'Seorang CloudOps engineer menyusun IAM policy rumit berisi blok Allow, Deny, dan Condition sebelum memasangnya ke role deployment produksi. Engineer perlu menguji apakah aksi seperti s3:PutObject dan rds:DeleteDBInstance diizinkan atau ditolak, sekaligus melihat baris pernyataan penyebabnya, tanpa memanggil API produksi sungguhan. Alat mana yang harus dipakai?'
    },
    options: [
      { en: 'AWS IAM Access Analyzer policy validation.', id: 'Validasi policy di AWS IAM Access Analyzer.' },
      { en: 'AWS CloudTrail Event history lookup.', id: 'Pencarian di AWS CloudTrail Event history.' },
      { en: 'AWS Organizations SCP dry-run report.', id: 'Laporan dry-run SCP AWS Organizations.' },
      { en: 'AWS IAM Policy Simulator.', id: 'AWS IAM Policy Simulator.' }
    ],
    answer: 3,
    why: {
      en: 'The AWS IAM Policy Simulator tests identity-based policies, resource-based policies, permission boundaries, and SCPs against chosen API actions and condition context keys, pinpointing the exact statement that allowed or denied an action without making real production API calls.',
      id: 'AWS IAM Policy Simulator menguji IAM policy, resource policy, permission boundary, dan SCP terhadap aksi API dan context key pilihan tanpa memanggil API produksi sungguhan, lalu menunjukkan baris pernyataan persis yang mengizinkan atau menolak.'
    },
    wrong: [
      { en: 'IAM Access Analyzer policy validation checks policy grammar and security warnings, not simulating specific API action decisions.', id: 'Policy validation di IAM Access Analyzer mengecek sintaks dan peringatan keamanan, bukan menyimulasikan keputusan aksi API tertentu.' },
      { en: 'CloudTrail Event history records past live API calls after they occur rather than testing draft policies before deployment.', id: 'CloudTrail Event history mencatat panggilan API nyata yang sudah terjadi, bukan menguji rancangan policy sebelum dipasang.' },
      { en: 'Testing an IAM policy with Allow, Deny, and Condition statements on a specific role is handled by the IAM Policy Simulator, not an Organizations SCP report.', id: 'Menguji evaluasi Allow, Deny, dan Condition pada IAM role spesifik dilakukan oleh IAM Policy Simulator, bukan laporan SCP.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['test whether actions such as s3:PutObject and rds:DeleteDBInstance are permitted or denied', 'menguji apakah aksi seperti s3:PutObject dan rds:DeleteDBInstance diizinkan atau ditolak', 'Gunakan AWS IAM Policy Simulator'],
      ['without running live API calls', 'tanpa memanggil API produksi sungguhan', 'Simulasi aman yang menunjukkan baris pernyataan penyebab']
    ],
    tip: {
      en: 'Test which IAM policy statement allows or denies specific API actions safely -> IAM Policy Simulator.',
      id: 'Uji baris policy IAM mana yang mengizinkan/menolak aksi API tanpa sentuh produksi -> IAM Policy Simulator.'
    }
  },
  {
    id: 'soa-d4-04',
    domain: 4,
    task: '4.1',
    source: 'https://docs.aws.amazon.com/config/latest/developerguide/conformance-packs.html',
    q: {
      en: 'A compliance officer requires every AWS account in an organization to be continuously audited against a standardized bundle of 40 CIS security rules, paired with automated remediation actions deployed uniformly across all accounts as a single managed unit. Which AWS Config feature packages rules and remediation actions together for multi-account deployment?',
      id: 'Seorang petugas compliance mewajibkan setiap akun AWS di organisasi diaudit berkelanjutan terhadap paket standar berisi 40 aturan keamanan CIS, lengkap dengan aksi remediasi otomatis yang di-deploy seragam ke semua akun sebagai satu unit terkelola. Fitur AWS Config mana yang membungkus kumpulan aturan dan remediasi untuk deployment multi-akun?'
    },
    options: [
      { en: 'AWS Config conformance packs rolled out across AWS Organizations.', id: 'AWS Config conformance packs yang di-deploy lintas AWS Organizations.' },
      { en: 'AWS Config aggregators collecting multi-account rule compliance data.', id: 'AWS Config aggregators yang mengumpulkan data kepatuhan lintas akun.' },
      { en: 'Individual AWS Config managed rules configured manually per account.', id: 'Aturan terkelola AWS Config terpisah yang dipasang manual di tiap akun.' },
      { en: 'AWS Security Hub security standards enabled without remediation templates.', id: 'Standar keamanan AWS Security Hub tanpa template remediasi terpadu.' }
    ],
    answer: 0,
    why: {
      en: 'AWS Config conformance packs bundle a collection of AWS Config rules and associated remediation actions into a single YAML template that can be deployed and updated uniformly across an account or an entire AWS Organization.',
      id: 'AWS Config conformance packs membungkus kumpulan aturan AWS Config beserta aksi remediasinya ke dalam satu template YAML yang bisa di-deploy dan diperbarui seragam di satu akun maupun seluruh AWS Organizations.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'An AWS Config aggregator provides a centralized compliance view across accounts, but it does not deploy bundled rules or remediation actions.', id: 'Aggregator AWS Config hanya menyajikan tampilan kepatuhan terpusat, bukan men-deploy paket aturan dan remediasi.' },
      { en: 'Configuring 40 rules manually in every account is error-prone and fails the single managed unit requirement.', id: 'Memasang 40 aturan manual di tiap akun rawan salah dan tidak menjadi satu unit deploy terkelola.' },
      { en: 'Security Hub evaluates compliance standards and aggregates findings, whereas packaging Config rules and remediation actions into one deployable YAML unit is AWS Config conformance packs.', id: 'Security Hub menilai standar keamanan dan mengumpulkan temuan, sedangkan pembungkusan aturan Config dan remediasi dalam satu unit YAML adalah conformance packs.' }
    ],
    keywords: [
      ['standardized bundle of 40 CIS security rules', 'paket standar berisi 40 aturan keamanan CIS', 'AWS Config conformance packs'],
      ['single managed unit', 'satu unit terkelola', 'Organization conformance packs men-deploy aturan + remediasi sekaligus']
    ],
    tip: {
      en: 'Deployable bundle of AWS Config rules + remediation actions across an Organization -> Conformance Packs.',
      id: 'Paket aturan kepatuhan AWS Config + remediasi dalam satu unit deploy -> Conformance Packs.'
    }
  },
  {
    id: 'soa-d4-05',
    domain: 4,
    task: '4.1',
    source: 'https://docs.aws.amazon.com/singlesignon/latest/userguide/what-is.html',
    q: {
      en: 'A company with 30 AWS accounts and 400 employees currently creates individual IAM users with long-lived passwords and access keys in every account. Onboarding and offboarding are slow and error-prone, and the company already operates a corporate SAML 2.0 identity provider. What is the MOST operationally efficient way to manage workforce access across all 30 accounts?',
      id: 'Sebuah perusahaan dengan 30 akun AWS dan 400 karyawan saat ini membuat IAM user individu dengan password dan access key jangka panjang di tiap akun. Onboarding dan offboarding lambat serta rawan salah, dan perusahaan sudah memakai identity provider SAML 2.0 korporat. Cara mana yang PALING efisien untuk mengelola akses karyawan di seluruh 30 akun?'
    },
    options: [
      { en: 'Configure separate IAM SAML identity providers and IAM roles manually inside each of the 30 accounts.', id: 'Konfigurasikan IAM SAML identity provider dan IAM role terpisah secara manual di masing-masing 30 akun.' },
      { en: 'Enable AWS IAM Identity Center with AWS Organizations, federate the SAML 2.0 IdP, and assign Permission Sets.', id: 'Aktifkan AWS IAM Identity Center di AWS Organizations, federasikan IdP SAML 2.0, lalu tetapkan Permission Sets.' },
      { en: 'Run a scheduled AWS Lambda function to sync IAM user accounts and rotate passwords across all 30 accounts.', id: 'Jalankan fungsi AWS Lambda terjadwal untuk menyinkronkan IAM user dan merotasi password di ke-30 akun.' },
      { en: 'Use Amazon Cognito user pools federated with the corporate SAML 2.0 IdP for AWS Console admin sign-in.', id: 'Gunakan Amazon Cognito user pools yang difederasikan dengan IdP SAML 2.0 untuk login admin AWS Console.' }
    ],
    answer: 1,
    why: {
      en: 'AWS IAM Identity Center integrates directly with AWS Organizations as the central workforce SSO service. Connecting the corporate SAML 2.0 IdP once lets administrators assign short-lived temporary credentials via Permission Sets across all 30 accounts and immediately revoke access upon IdP offboarding.',
      id: 'AWS IAM Identity Center terintegrasi langsung dengan AWS Organizations sebagai SSO terpusat untuk karyawan. Menghubungkan IdP SAML 2.0 korporat sekali saja memungkinkan admin memberi kredensial sementara lewat Permission Sets ke semua 30 akun dan langsung mencabut akses saat offboarding.'
    },
    wrong: [
      { en: 'Configuring separate IAM SAML providers and roles in 30 accounts duplicates federation setup and adds heavy ongoing management overhead.', id: 'Mengatur IAM SAML provider dan role terpisah di 30 akun menggandakan konfigurasi dan menambah beban operasional.' },
      { en: '', id: '' },
      { en: 'Syncing IAM users via Lambda still maintains long-lived user credentials across 30 accounts instead of federated temporary sessions.', id: 'Menyinkronkan IAM user lewat Lambda tetap mempertahankan kredensial jangka panjang alih-alih sesi sementara terfederasi.' },
      { en: 'Amazon Cognito authenticates external customer-facing web and mobile app users, not multi-account AWS Organizations workforce SSO.', id: 'Amazon Cognito ditujukan untuk pengguna akhir aplikasi web/mobile, bukan SSO karyawan ke banyak akun AWS Organizations.' }
    ],
    keywords: [
      ['30 AWS accounts and 400 employees', '30 akun AWS dan 400 karyawan', 'SSO terpusat pakai AWS IAM Identity Center'],
      ['corporate SAML 2.0 identity provider', 'identity provider SAML 2.0 korporat', 'Federasikan sekali ke IAM Identity Center + Permission Sets']
    ],
    tip: {
      en: 'Centralized multi-account workforce SSO with a corporate SAML/OIDC IdP -> AWS IAM Identity Center.',
      id: 'SSO karyawan terpusat lintas akun dengan IdP korporat -> AWS IAM Identity Center.'
    }
  },
  {
    id: 'soa-d4-06',
    domain: 4,
    task: '4.1',
    source: 'https://docs.aws.amazon.com/AmazonS3/latest/userguide/security-best-practices.html',
    q: {
      en: 'A security policy states that objects in an Amazon S3 bucket must only be accessed over HTTPS, blocking any unencrypted HTTP request, and that only principals inside the company AWS Organization (o-1234567890) may read objects. Which S3 bucket policy configuration enforces BOTH rules cleanly?',
      id: 'Kebijakan keamanan mewajibkan objek di bucket Amazon S3 hanya boleh diakses lewat HTTPS dengan menolak setiap request HTTP tanpa enkripsi, dan hanya principal di dalam AWS Organization perusahaan (o-1234567890) yang boleh membaca objek. Konfigurasi S3 bucket policy mana yang menegakkan KEDUA aturan secara rapi?'
    },
    options: [
      { en: 'Enable default S3 SSE-KMS bucket encryption and list every individual IAM role ARN in the Allow statement.', id: 'Aktifkan enkripsi default S3 SSE-KMS lalu daftarkan setiap ARN IAM role satu per satu di pernyataan Allow.' },
      { en: 'Add an Explicit Allow with aws:SecureTransport true and attach an IAM password policy to the organization.', id: 'Tambahkan Explicit Allow dengan aws:SecureTransport true dan pasang IAM password policy pada organisasi.' },
      { en: 'Add an Explicit Deny when aws:SecureTransport is false and restrict reads with aws:PrincipalOrgID.', id: 'Tambahkan Explicit Deny saat aws:SecureTransport bernilai false dan batasi baca dengan aws:PrincipalOrgID.' },
      { en: 'Enable S3 Block Public Access on the bucket and restrict reads using an aws:SourceVpce condition only.', id: 'Aktifkan S3 Block Public Access pada bucket dan batasi baca hanya memakai kondisi aws:SourceVpce.' }
    ],
    answer: 2,
    why: {
      en: 'An Explicit Deny statement with Bool condition aws:SecureTransport set to false blocks all unencrypted HTTP requests (even if an IAM policy grants broad S3 access). Restricting reads with StringEquals on aws:PrincipalOrgID cleanly limits access to principals within AWS Organization o-1234567890 without maintaining per-account lists.',
      id: 'Pernyataan Explicit Deny dengan kondisi Bool aws:SecureTransport bernilai false memblokir semua request HTTP tanpa enkripsi. Membatasi baca lewat StringEquals aws:PrincipalOrgID membatasi akses hanya bagi akun di dalam AWS Organization tanpa perlu mendaftar akun satu per satu.'
    },
    wrong: [
      { en: 'SSE-KMS encrypts data at rest rather than blocking HTTP in transit, and listing individual role ARNs does not scale across an Organization.', id: 'SSE-KMS hanya mengenkripsi data at rest bukan memblokir HTTP, dan mendaftar ARN role satu per satu sulit dirawat.' },
      { en: 'An Allow on aws:SecureTransport true alone does not block HTTP if an identity policy allows s3:*, and password policies do not govern S3 access.', id: 'Allow pada aws:SecureTransport true saja tidak memblokir HTTP jika IAM policy mengizinkan s3:*, dan password policy tidak mengatur akses S3.' },
      { en: '', id: '' },
      { en: 'Block Public Access does not enforce HTTPS in transit, and aws:SourceVpce restricts by VPC endpoint rather than AWS Organization membership.', id: 'Block Public Access tidak memaksa HTTPS, dan aws:SourceVpce membatasi berdasarkan VPC endpoint bukan keanggotaan Organization.' }
    ],
    keywords: [
      ['blocking any unencrypted HTTP request', 'menolak setiap request HTTP tanpa enkripsi', 'Explicit Deny dengan kondisi aws:SecureTransport = false'],
      ['inside the company AWS Organization', 'di dalam AWS Organization perusahaan', 'Batasi akses dengan kondisi aws:PrincipalOrgID']
    ],
    tip: {
      en: 'Enforce S3 HTTPS -> Explicit Deny aws:SecureTransport=false; restrict to your Org -> aws:PrincipalOrgID.',
      id: 'Wajibkan HTTPS di S3 -> Explicit Deny aws:SecureTransport=false; batasi ke Org -> aws:PrincipalOrgID.'
    }
  },
  {
    id: 'soa-d4-07',
    domain: 4,
    task: '4.1',
    source: 'https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_policies_scps_examples_general.html',
    q: {
      en: 'Due to data residency laws, a European enterprise must prevent member accounts in an AWS Organizations OU from launching EC2 instances or creating S3 buckets outside eu-central-1 and eu-west-1, while keeping non-regional control plane services such as IAM, CloudFront, Route 53, and Support working normally. What is the BEST preventative control?',
      id: 'Karena aturan residensi data, sebuah perusahaan Eropa harus mencegah akun anggota dalam satu OU AWS Organizations membuat EC2 atau S3 di luar eu-central-1 dan eu-west-1, sambil menjaga layanan global seperti IAM, CloudFront, Route 53, dan Support tetap berjalan normal. Kontrol preventif mana yang TERBAIK?'
    },
    options: [
      { en: 'Attach an SCP with Effect Deny on all actions whenever aws:RequestedRegion is outside the two EU Regions.', id: 'Pasang SCP dengan Effect Deny pada semua aksi setiap kali aws:RequestedRegion di luar dua Region EU.' },
      { en: 'Deploy an AWS Config conformance pack that flags resources created outside eu-central-1 and eu-west-1.', id: 'Deploy AWS Config conformance pack yang menandai resource di luar eu-central-1 dan eu-west-1.' },
      { en: 'Attach an IAM permission boundary to each existing IAM role blocking Regions outside the two EU Regions.', id: 'Pasang IAM permission boundary di setiap IAM role yang ada untuk memblokir Region di luar dua Region EU.' },
      { en: 'Attach an SCP with Effect Deny, NotAction for global services, and aws:RequestedRegion outside the EU pair.', id: 'Pasang SCP dengan Effect Deny, NotAction untuk layanan global, dan aws:RequestedRegion di luar dua Region EU.' }
    ],
    answer: 3,
    why: {
      en: 'An AWS Organizations SCP with Effect Deny, a NotAction list exempting global services (such as IAM, Organizations, Route 53, CloudFront, and Support, whose control planes run in us-east-1), and a StringNotEquals condition on aws:RequestedRegion preventatively blocks non-EU regional resource creation across the OU without breaking global services.',
      id: 'SCP AWS Organizations dengan Effect Deny, NotAction untuk mengecualikan layanan global (seperti IAM, Route 53, CloudFront, dan Support yang berjalan di us-east-1), serta kondisi StringNotEquals pada aws:RequestedRegion mencegah pembuatan resource di luar EU secara preventif tanpa mematikan layanan global.'
    },
    wrong: [
      { en: 'Denying all actions outside the two EU Regions without NotAction breaks global services like IAM, Route 53, and CloudFront whose endpoints operate in us-east-1.', id: 'Menolak semua aksi di luar dua Region EU tanpa NotAction akan mematikan layanan global seperti IAM, Route 53, dan CloudFront.' },
      { en: 'AWS Config conformance packs are detective controls that report non-compliant resources after creation rather than preventing them upfront.', id: 'Conformance pack AWS Config bersifat detektif (melapor setelah resource terbuat), bukan kontrol preventif.' },
      { en: 'Attaching permission boundaries to existing roles does not cover future roles automatically and adds far more overhead than an OU-level SCP.', id: 'Memasang permission boundary di tiap role lama tidak otomatis mencakup role baru dan jauh lebih merepotkan dibanding SCP level OU.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['prevent member accounts in an AWS Organizations OU', 'mencegah akun anggota dalam satu OU AWS Organizations', 'Kontrol preventif memakai SCP'],
      ['keeping non-regional control plane services such as IAM, CloudFront, Route 53, and Support working', 'menjaga layanan global seperti IAM, CloudFront, Route 53, dan Support tetap berjalan', 'Gunakan NotAction + aws:RequestedRegion']
    ],
    tip: {
      en: 'Restrict Regions across an OU without breaking global services -> SCP Deny + NotAction + aws:RequestedRegion.',
      id: 'Batasi Region lintas OU tanpa mematikan layanan global -> SCP Deny + NotAction + aws:RequestedRegion.'
    }
  },
  {
    id: 'soa-d4-08',
    domain: 4,
    task: '4.1',
    source: 'https://docs.aws.amazon.com/awssupport/latest/user/cloudwatch-events-ta.html',
    q: {
      en: 'An AWS Trusted Advisor security check detects an exposed IAM access key and an EC2 security group allowing 0.0.0.0/0 on database port 3306. The CloudOps team wants future Trusted Advisor security check failures to automatically notify security staff and run remediation workflows with minimal custom polling. How should they integrate this?',
      id: 'Pemeriksaan keamanan AWS Trusted Advisor mendeteksi IAM access key terekspos dan security group EC2 yang membuka port database 3306 ke 0.0.0.0/0. Tim CloudOps ingin temuan keamanan Trusted Advisor ke depan otomatis mengirim notifikasi ke tim keamanan dan menjalankan workflow remediasi tanpa polling kustom. Bagaimana cara mengintegrasikannya?'
    },
    options: [
      { en: 'Match Trusted Advisor refresh events in EventBridge and route them to SNS and Lambda or SSM Automation.', id: 'Tangkap event refresh Trusted Advisor di EventBridge lalu rutekan ke SNS serta Lambda atau SSM Automation.' },
      { en: 'Enable Trusted Advisor weekly email digests and ask on-call staff to run manual remediation scripts.', id: 'Aktifkan ringkasan email mingguan Trusted Advisor lalu minta staf on-call menjalankan skrip remediasi manual.' },
      { en: 'Run a daily cron script on EC2 calling the AWS Support API to poll checks and close open ports.', id: 'Jalankan skrip cron harian di EC2 yang memanggil AWS Support API untuk polling pemeriksaan dan menutup port.' },
      { en: 'Stream Trusted Advisor check statuses into Amazon S3 via CloudTrail and query them with Amazon Athena.', id: 'Alirkan status pemeriksaan Trusted Advisor ke Amazon S3 lewat CloudTrail lalu kueri memakai Amazon Athena.' }
    ],
    answer: 0,
    why: {
      en: 'AWS Trusted Advisor publishes Trusted Advisor Check Item Refresh Notification events (with WARN or ERROR status) natively to Amazon EventBridge. An EventBridge rule can immediately notify engineers via Amazon SNS and trigger AWS Lambda or Systems Manager Automation runbooks to revoke exposed keys or restrict open ports.',
      id: 'AWS Trusted Advisor mengirim event Trusted Advisor Check Item Refresh Notification (status WARN atau ERROR) secara native ke Amazon EventBridge. Rule EventBridge langsung mengirim alert ke SNS dan memicu Lambda atau Systems Manager Automation runbook untuk remediasi otomatis.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'Weekly email digests and manual scripts introduce long delays and do not provide automated remediation.', id: 'Ringkasan email mingguan dan skrip manual menimbulkan jeda lama dan tidak menjalankan remediasi otomatis.' },
      { en: 'Polling the Support API from a cron script on EC2 adds server overhead and daily delay instead of event-driven integration.', id: 'Polling Support API dari skrip cron EC2 menambah beban server dan jeda harian dibanding integrasi event-driven.' },
      { en: 'CloudTrail records API management calls rather than pushing Trusted Advisor check statuses, and Athena does not execute remediation.', id: 'CloudTrail mencatat panggilan API, bukan status temuan Trusted Advisor, dan Athena tidak menjalankan remediasi.' }
    ],
    keywords: [
      ['Trusted Advisor security check failures', 'temuan keamanan Trusted Advisor', 'EventBridge menangkap Trusted Advisor Refresh Notification'],
      ['automatically notify security staff and run remediation', 'otomatis mengirim notifikasi ke tim keamanan dan menjalankan workflow remediasi', 'EventBridge -> SNS + Lambda / SSM Automation']
    ],
    tip: {
      en: 'Automate alerts and remediation for Trusted Advisor findings -> EventBridge -> SNS + Lambda / SSM Automation.',
      id: 'Otomatisasi alert dan remediasi temuan Trusted Advisor -> EventBridge -> SNS + Lambda / SSM Automation.'
    }
  },
  {
    id: 'soa-d4-09',
    domain: 4,
    task: '4.1',
    source: 'https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles_use_switch-role-ec2.html',
    q: {
      en: 'An Amazon EC2 batch worker reads files from an Amazon S3 bucket. A security audit flags that an IAM user access key and secret key are stored in /etc/environment on the instance. What is the BEST remediation to eliminate static credentials while keeping S3 access working seamlessly?',
      id: 'Sebuah worker batch di Amazon EC2 membaca file dari bucket Amazon S3. Audit keamanan menemukan IAM user access key dan secret key disimpan di /etc/environment pada instance tersebut. Apa perbaikan TERBAIK untuk menghilangkan kredensial statis sambil menjaga akses S3 tetap berjalan mulus?'
    },
    options: [
      { en: 'Move the IAM user access keys from /etc/environment into an encrypted local file on the EBS volume.', id: 'Pindahkan access key IAM user dari /etc/environment ke file lokal terenkripsi di volume EBS.' },
      { en: 'Attach a least-privilege IAM role via an EC2 instance profile and deactivate the static access keys.', id: 'Pasang IAM role least privilege lewat EC2 instance profile lalu nonaktifkan static access keys lama.' },
      { en: 'Store the static IAM user access keys in AWS Secrets Manager and rotate them every 90 days.', id: 'Simpan static IAM user access keys di AWS Secrets Manager lalu rotasi setiap 90 hari.' },
      { en: 'Replace the IAM user keys with an S3 bucket policy allowing read access from the instance Elastic IP.', id: 'Ganti key IAM user dengan S3 bucket policy yang mengizinkan baca dari Elastic IP instance.' }
    ],
    answer: 1,
    why: {
      en: 'Attaching a least-privilege IAM role through an EC2 instance profile lets the AWS SDK automatically retrieve short-lived, auto-rotated temporary credentials via IMDSv2 with zero static keys to manage. Deactivating and deleting the old IAM user access keys closes the audit finding.',
      id: 'Memasang IAM role least privilege lewat EC2 instance profile membuat AWS SDK otomatis mengambil kredensial sementara yang berotasi via IMDSv2 tanpa menyimpan key statis. Menonaktifkan dan menghapus access key IAM user lama menutup temuan audit.'
    },
    wrong: [
      { en: 'Keeping IAM user access keys anywhere on the EBS volume still relies on long-lived static credentials.', id: 'Menyimpan access key IAM user di file lain di EBS tetap mempertahankan kredensial statis jangka panjang.' },
      { en: '', id: '' },
      { en: 'Storing IAM user keys in Secrets Manager still uses static IAM user credentials and adds cost when EC2 instance profiles provide free temporary credentials natively.', id: 'Menyimpan key IAM user di Secrets Manager tetap memakai kredensial statis dan menambah biaya padahal EC2 instance profile gratis dan native.' },
      { en: 'Authorizing an S3 bucket by Elastic IP does not authenticate the workload identity cleanly and breaks if IPs change or NAT is shared.', id: 'Mengizinkan S3 hanya dari Elastic IP tidak mengautentikasi identitas workload dengan baik dan rawan saat IP berubah atau memakai NAT bersama.' }
    ],
    keywords: [
      ['EC2 batch worker reads files from an Amazon S3 bucket', 'worker batch di Amazon EC2 membaca file dari bucket Amazon S3', 'Gunakan IAM role lewat EC2 instance profile'],
      ['eliminate static credentials', 'menghilangkan kredensial statis', 'Kredensial STS sementara + hapus access key IAM user lama']
    ],
    tip: {
      en: 'EC2 accessing AWS services -> always attach a least-privilege IAM role (instance profile), never static keys.',
      id: 'EC2 mengakses layanan AWS -> selalu pasang IAM role least privilege (instance profile), jangan static keys.'
    }
  },
  {
    id: 'soa-d4-10',
    domain: 4,
    task: '4.1',
    source: 'https://docs.aws.amazon.com/awscloudtrail/latest/userguide/view-cloudtrail-events.html',
    q: {
      en: 'A developer gets an AccessDenied error when calling ec2:RunInstances, even though their IAM group permissions allow it. The CloudOps engineer needs to inspect the exact API event, error message, principal ARN, and source IP to determine whether an SCP, permission boundary, or explicit deny blocked the request. Which AWS tools should the engineer use FIRST?',
      id: 'Seorang developer terkena error AccessDenied saat memanggil ec2:RunInstances, padahal kebijakan IAM group-nya mengizinkan aksi itu. CloudOps engineer perlu memeriksa detail event API, pesan error, principal ARN, dan IP sumber untuk memastikan apakah SCP, permission boundary, atau explicit deny yang memblokirnya. Alat AWS mana yang harus dipakai PERTAMA kali?'
    },
    options: [
      { en: 'Amazon CloudWatch Logs Insights on EC2 system logs paired with VPC Flow Logs.', id: 'Amazon CloudWatch Logs Insights pada log sistem EC2 dipasangkan dengan VPC Flow Logs.' },
      { en: 'Amazon GuardDuty findings paired with AWS Trusted Advisor security checks.', id: 'Temuan Amazon GuardDuty yang dipasangkan dengan pemeriksaan keamanan AWS Trusted Advisor.' },
      { en: 'AWS CloudTrail Event history or S3 trail logs paired with IAM Policy Simulator.', id: 'AWS CloudTrail Event history atau log trail S3 dipasangkan dengan IAM Policy Simulator.' },
      { en: 'AWS Config configuration timeline paired with AWS IAM Access Analyzer unused access.', id: 'Linimasa konfigurasi AWS Config dipasangkan dengan AWS IAM Access Analyzer unused access.' }
    ],
    answer: 2,
    why: {
      en: 'AWS CloudTrail logs every management API call, including failed AccessDenied attempts, with errorCode, errorMessage (showing whether an SCP or explicit deny caused it), userIdentity, and sourceIPAddress. Pairing CloudTrail Event history (or querying S3 trail logs in Athena) with the IAM Policy Simulator pinpoints the exact blocking policy.',
      id: 'AWS CloudTrail mencatat setiap panggilan API manajemen termasuk AccessDenied lengkap dengan errorCode, errorMessage (yang menandakan SCP atau explicit deny), userIdentity, dan sourceIPAddress. Memadukan CloudTrail Event history (atau kueri log trail S3 di Athena) dengan IAM Policy Simulator langsung menemukan kebijakan pemblokirnya.'
    },
    wrong: [
      { en: 'EC2 OS logs and VPC Flow Logs capture guest output and IP packets, not AWS control-plane IAM authorization errors.', id: 'Log OS EC2 dan VPC Flow Logs merekam output OS dan paket IP, bukan error otorisasi API control-plane AWS.' },
      { en: 'GuardDuty flags suspicious security threats and Trusted Advisor checks account posture rather than auditing individual AccessDenied API calls.', id: 'GuardDuty mendeteksi ancaman dan Trusted Advisor mengecek postur akun, bukan mengaudit tiap panggilan API AccessDenied.' },
      { en: '', id: '' },
      { en: 'AWS Config records resource state changes and unused access analyzer finds stale permissions; neither logs individual failed API calls with source IP and errorMessage.', id: 'AWS Config mencatat perubahan resource dan unused access mencari izin lama; keduanya tidak mencatat panggilan API gagal beserta errorMessage.' }
    ],
    keywords: [
      ['AccessDenied error when calling ec2:RunInstances', 'error AccessDenied saat memanggil ec2:RunInstances', 'Periksa errorCode & errorMessage di AWS CloudTrail'],
      ['whether an SCP, permission boundary, or explicit deny blocked', 'apakah SCP, permission boundary, atau explicit deny yang memblokirnya', 'Konfirmasi evaluasi dengan IAM Policy Simulator']
    ],
    tip: {
      en: 'Debug AccessDenied API calls -> CloudTrail Event history / S3 trail logs + IAM Policy Simulator.',
      id: 'Debug error AccessDenied API -> CloudTrail Event history / log trail S3 + IAM Policy Simulator.'
    }
  },
  {
    id: 'soa-d4-11',
    domain: 4,
    task: '4.1',
    source: 'https://docs.aws.amazon.com/controltower/latest/userguide/what-is-control-tower.html',
    q: {
      en: 'A growing startup needs a compliant multi-account landing zone with automated new-account vending via Account Factory, centralized log archive and audit accounts, and curated preventative and detective governance guardrails, using minimal custom automation. Which AWS service provides this turnkey governance foundation?',
      id: 'Sebuah startup yang berkembang butuh landing zone multi-akun yang patuh dengan pembuatan akun baru otomatis lewat Account Factory, akun log archive dan audit terpusat, serta kontrol preventif SCP dan detektif AWS Config siap pakai dengan skrip kustom minimal. Layanan AWS mana yang menyediakan fondasi tata kelola siap pakai ini?'
    },
    options: [
      { en: 'AWS Organizations alone with custom CloudFormation scripts for every guardrail.', id: 'AWS Organizations saja dengan skrip CloudFormation kustom untuk setiap guardrail.' },
      { en: 'AWS Service Catalog portfolios managing manual account request workflows.', id: 'Portofolio AWS Service Catalog yang mengelola alur permintaan akun manual.' },
      { en: 'AWS Security Hub delegated administration across standalone member accounts.', id: 'Delegated administration AWS Security Hub di seluruh akun anggota terpisah.' },
      { en: 'AWS Control Tower orchestrating Organizations, IAM Identity Center, and Config.', id: 'AWS Control Tower yang mengorkestrasi Organizations, IAM Identity Center, dan Config.' }
    ],
    answer: 3,
    why: {
      en: 'AWS Control Tower sets up and governs a best-practice multi-account landing zone on top of AWS Organizations, IAM Identity Center, and AWS Config, providing Account Factory, centralized Log Archive and Audit accounts, and curated preventative and detective controls with minimal custom code.',
      id: 'AWS Control Tower membangun dan mengelola landing zone multi-akun sesuai best practice di atas AWS Organizations, IAM Identity Center, dan AWS Config, lengkap dengan Account Factory, akun Log Archive dan Audit, serta kontrol preventif dan detektif siap pakai.'
    },
    wrong: [
      { en: 'Building guardrails, logging accounts, and account vending manually on raw AWS Organizations adds heavy custom scripting overhead.', id: 'Membangun guardrail, akun log, dan otomatisasi akun manual di atas AWS Organizations saja butuh banyak skrip kustom.' },
      { en: 'Service Catalog governs product templates (and powers Account Factory under the hood), but does not build the landing zone or pre-packaged SCP/Config controls by itself.', id: 'Service Catalog mengelola katalog produk saja dan tidak otomatis membangun landing zone beserta kontrol SCP/Config bawaan.' },
      { en: 'Security Hub aggregates security findings rather than provisioning new accounts or creating a multi-account landing zone.', id: 'Security Hub hanya mengumpulkan temuan keamanan, bukan membuat akun baru atau membangun landing zone multi-akun.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['multi-account landing zone', 'landing zone multi-akun', 'AWS Control Tower'],
      ['Account Factory', 'Account Factory', 'Fitur pembuatan akun otomatis bawaan AWS Control Tower']
    ],
    tip: {
      en: 'Turnkey multi-account landing zone + Account Factory + curated SCP/Config controls -> AWS Control Tower.',
      id: 'Landing zone multi-akun siap pakai + Account Factory + kontrol SCP/Config -> AWS Control Tower.'
    }
  },
  {
    id: 'soa-d4-12',
    domain: 4,
    task: '4.2',
    source: 'https://docs.aws.amazon.com/macie/latest/user/what-is-macie.html',
    q: {
      en: 'A healthcare company stores millions of documents in Amazon S3 under a four-tier data classification policy. The CloudOps team must continuously scan S3 buckets to discover misclassified personally identifiable information (PII) and financial records, then forward findings to AWS Security Hub. Which AWS service meets this requirement?',
      id: 'Sebuah perusahaan kesehatan menyimpan jutaan dokumen di Amazon S3 dengan kebijakan klasifikasi data empat tingkat. Tim CloudOps harus memindai bucket S3 secara berkelanjutan untuk menemukan informasi identitas pribadi (PII) dan data finansial yang salah klasifikasi, lalu meneruskan temuannya ke AWS Security Hub. Layanan AWS mana yang memenuhi syarat ini?'
    },
    options: [
      { en: 'Amazon Macie with managed and custom data identifiers.', id: 'Amazon Macie dengan managed dan custom data identifiers.' },
      { en: 'Amazon GuardDuty with S3 Protection enabled.', id: 'Amazon GuardDuty dengan S3 Protection diaktifkan.' },
      { en: 'AWS Config managed rules for S3 bucket compliance.', id: 'Aturan terkelola AWS Config untuk kepatuhan bucket S3.' },
      { en: 'Amazon Inspector scanning S3 storage buckets.', id: 'Amazon Inspector yang memindai bucket penyimpanan S3.' }
    ],
    answer: 0,
    why: {
      en: 'Amazon Macie uses machine learning and pattern matching (managed and custom data identifiers) to automatically discover and classify PII, healthcare, and financial data inside Amazon S3 objects, sending findings directly to AWS Security Hub and EventBridge.',
      id: 'Amazon Macie memakai machine learning serta managed dan custom data identifiers untuk menemukan dan mengklasifikasikan PII, data kesehatan, dan data finansial di dalam objek Amazon S3 secara otomatis, lalu mengirim temuannya ke AWS Security Hub dan EventBridge.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'GuardDuty S3 Protection detects suspicious S3 API activity and malware uploads, not PII data classification inside documents.', id: 'GuardDuty S3 Protection mendeteksi aktivitas API S3 mencurigakan dan malware, bukan klasifikasi PII di dalam dokumen.' },
      { en: 'AWS Config checks bucket settings such as encryption and public access, not sensitive PII text inside S3 object contents.', id: 'AWS Config memeriksa setelan bucket seperti enkripsi dan akses publik, bukan isi teks PII di dalam objek S3.' },
      { en: 'Amazon Inspector scans EC2 instances, ECR container images, and Lambda functions for CVEs rather than S3 buckets for PII.', id: 'Amazon Inspector memindai CVE pada EC2, image ECR, dan Lambda, bukan memindai PII di bucket S3.' }
    ],
    keywords: [
      ['discover misclassified personally identifiable information (PII)', 'menemukan informasi identitas pribadi (PII)', 'Deteksi dan klasifikasi PII di S3 memakai Amazon Macie'],
      ['four-tier data classification policy', 'kebijakan klasifikasi data empat tingkat', 'Macie terintegrasi native ke AWS Security Hub']
    ],
    tip: {
      en: 'Discover and classify PII or sensitive data inside Amazon S3 buckets -> Amazon Macie.',
      id: 'Temukan dan klasifikasikan PII atau data sensitif di dalam bucket Amazon S3 -> Amazon Macie.'
    }
  },
  {
    id: 'soa-d4-13',
    domain: 4,
    task: '4.2',
    source: 'https://docs.aws.amazon.com/AmazonS3/latest/userguide/UsingKMSEncryption.html',
    q: {
      en: 'A CloudOps engineer switches an Amazon S3 bucket to SSE-KMS encryption using a customer managed KMS key. An EC2 application role already has s3:GetObject and s3:PutObject permissions on the bucket, yet after the change the application receives AccessDenied on both reads and writes. What is the MOST likely cause?',
      id: 'Seorang CloudOps engineer mengubah enkripsi bucket Amazon S3 ke SSE-KMS memakai customer managed KMS key. Role aplikasi EC2 sudah punya izin s3:GetObject dan s3:PutObject di bucket itu, tetapi setelah perubahan aplikasi terkena AccessDenied saat baca maupun tulis. Apa penyebab PALING mungkin?'
    },
    options: [
      { en: 'S3 Bucket Keys must be turned off before EC2 IAM roles can call SSE-KMS buckets.', id: 'S3 Bucket Keys harus dimatikan sebelum IAM role EC2 bisa mengakses bucket SSE-KMS.' },
      { en: 'The EC2 role lacks kms:Decrypt and kms:GenerateDataKey, or the KMS key policy denies it.', id: 'Role EC2 kurang izin kms:Decrypt dan kms:GenerateDataKey, atau key policy KMS belum mengizinkannya.' },
      { en: 'The bucket policy is missing an aws:SecureTransport condition required for KMS encryption.', id: 'Bucket policy belum memiliki kondisi aws:SecureTransport yang diwajibkan enkripsi KMS.' },
      { en: 'The customer managed KMS key was created in the bucket Region instead of us-east-1.', id: 'Customer managed KMS key dibuat di Region bucket alih-alih di Region us-east-1.' }
    ],
    answer: 1,
    why: {
      en: 'When S3 objects use a customer managed KMS key (SSE-KMS), the caller needs both S3 permissions and KMS permissions: kms:Decrypt to read objects and kms:GenerateDataKey (plus kms:Decrypt for multipart uploads) to write objects. The KMS key policy must also allow the principal or delegate permission to IAM policies in the account.',
      id: 'Saat objek S3 memakai customer managed KMS key (SSE-KMS), pemanggil butuh izin S3 sekaligus izin KMS: kms:Decrypt untuk membaca dan kms:GenerateDataKey (serta kms:Decrypt untuk multipart upload) untuk menulis. Key policy KMS juga wajib mengizinkan principal atau mendelegasikan ke IAM policy akun.'
    },
    wrong: [
      { en: 'S3 Bucket Keys reduce KMS request costs and work seamlessly with EC2 IAM roles without causing AccessDenied.', id: 'S3 Bucket Keys mengurangi biaya request KMS dan bekerja normal dengan IAM role EC2.' },
      { en: '', id: '' },
      { en: 'aws:SecureTransport enforces HTTPS in transit, not SSE-KMS read/write authorization.', id: 'aws:SecureTransport memaksa HTTPS in transit, bukan syarat otorisasi baca/tulis SSE-KMS.' },
      { en: 'A KMS key must reside in the same Region as the S3 bucket (us-east-1 is for CloudFront ACM certificates, not S3 KMS keys).', id: 'Kunci KMS wajib berada di Region yang sama dengan bucket S3 (syarat us-east-1 adalah untuk sertifikat ACM CloudFront).' }
    ],
    keywords: [
      ['SSE-KMS encryption using a customer managed KMS key', 'SSE-KMS memakai customer managed KMS key', 'Selain izin S3, wajib punya izin KMS dan KMS key policy'],
      ['AccessDenied on both reads and writes', 'AccessDenied saat baca maupun tulis', 'Tambahkan kms:Decrypt + kms:GenerateDataKey']
    ],
    tip: {
      en: 'AccessDenied after switching S3 to SSE-KMS -> check KMS key policy + kms:Decrypt and kms:GenerateDataKey.',
      id: 'AccessDenied setelah S3 pindah ke SSE-KMS -> cek KMS key policy + kms:Decrypt dan kms:GenerateDataKey.'
    }
  },
  {
    id: 'soa-d4-14',
    domain: 4,
    task: '4.2',
    source: 'https://docs.aws.amazon.com/kms/latest/developerguide/rotate-keys.html',
    q: {
      en: 'A compliance auditor asks how automatic key rotation behaves for a symmetric customer managed KMS key used by Amazon EBS and S3, and whether older encrypted data remains readable after rotation without modifying IAM policies. Which behavior applies to AWS KMS automatic rotation?',
      id: 'Seorang auditor compliance menanyakan cara kerja rotasi kunci otomatis pada symmetric customer managed KMS key yang dipakai Amazon EBS dan S3, serta apakah data terenkripsi lama tetap terbaca setelah rotasi tanpa mengubah IAM policy. Perilaku mana yang berlaku pada rotasi otomatis AWS KMS?'
    },
    options: [
      { en: 'Rotation is mandatory every 365 days and requires re-encrypting older S3 objects after rotation.', id: 'Rotasi wajib tiap 365 hari dan mewajibkan enkripsi ulang objek S3 lama setelah rotasi.' },
      { en: 'Rotation is optional with a fixed 365-day cycle that generates a new KMS key ARN each year.', id: 'Rotasi bersifat opsional dengan siklus tetap 365 hari yang menghasilkan ARN kunci KMS baru tiap tahun.' },
      { en: 'Rotation is optional with a configurable period, keeps the same ARN, and retains old key material.', id: 'Rotasi opsional dengan periode dapat diatur, ARN tetap sama, dan material kunci lama dipertahankan.' },
      { en: 'Rotation is supported only by deleting the old key and importing fresh key material manually.', id: 'Rotasi hanya didukung dengan menghapus kunci lama lalu mengimpor material kunci baru secara manual.' }
    ],
    answer: 2,
    why: {
      en: 'For symmetric customer managed KMS keys, automatic key rotation is optional (off by default) and uses a configurable rotation period (default 365 days, customizable between 90 and 2,560 days). The KMS key ID and ARN remain unchanged, so IAM policies need no edits, and KMS keeps prior key material so previously encrypted EBS volumes and S3 objects decrypt transparently.',
      id: 'Pada symmetric customer managed KMS key, rotasi otomatis bersifat opsional (mati secara default) dengan periode yang bisa diatur (default 365 hari, dapat diatur 90 sampai 2.560 hari). Key ID dan ARN tetap sama sehingga IAM policy tidak perlu diubah, dan KMS menyimpan material kunci lama agar data lama tetap terbaca otomatis.'
    },
    wrong: [
      { en: 'Automatic rotation is optional on customer managed keys, and KMS retains older key material so existing data never requires re-encryption.', id: 'Rotasi otomatis bersifat opsional pada customer managed key, dan KMS menyimpan material lama sehingga data tidak perlu dienkripsi ulang.' },
      { en: 'The rotation period is configurable (not fixed at 365 days), and automatic rotation never changes the KMS key ARN.', id: 'Periode rotasi dapat dikonfigurasi (tidak terkunci 365 hari) dan rotasi otomatis tidak mengubah ARN kunci KMS.' },
      { en: '', id: '' },
      { en: 'Deleting an active KMS key makes previously encrypted data permanently unreadable, and KMS rotates native symmetric keys automatically.', id: 'Menghapus kunci KMS aktif membuat data lama tidak bisa didekripsi permanen, dan KMS merotasi kunci simetris native secara otomatis.' }
    ],
    keywords: [
      ['symmetric customer managed KMS key', 'symmetric customer managed KMS key', 'Rotasi otomatis opsional, periode fleksibel (default 365 hari)'],
      ['older encrypted data remains readable', 'data terenkripsi lama tetap terbaca', 'ARN tetap sama dan KMS menyimpan material kunci lama']
    ],
    tip: {
      en: 'Symmetric customer managed KMS key auto-rotation: optional, configurable period, same ARN, old data stays decryptable.',
      id: 'Rotasi otomatis customer managed KMS key simetris: opsional, periode fleksibel, ARN sama, data lama tetap terbaca.'
    }
  },
  {
    id: 'soa-d4-15',
    domain: 4,
    task: '4.2',
    source: 'https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/cnames-and-https-requirements.html',
    q: {
      en: 'A CloudOps engineer hosts a web application in ap-southeast-1 behind Amazon CloudFront using custom domain app.example.com. The engineer requests and validates a public TLS certificate in AWS Certificate Manager (ACM) inside ap-southeast-1, yet the certificate never appears in the CloudFront console selector. What is the cause?',
      id: 'Seorang CloudOps engineer meng-host aplikasi web di ap-southeast-1 di belakang Amazon CloudFront dengan domain kustom app.example.com. Engineer meminta dan memvalidasi sertifikat TLS publik di AWS Certificate Manager (ACM) di ap-southeast-1, tetapi sertifikat itu tidak muncul di pilihan konsol CloudFront. Apa penyebabnya?'
    },
    options: [
      { en: 'CloudFront accepts only third-party certificates imported into IAM instead of public ACM certificates.', id: 'CloudFront hanya menerima sertifikat pihak ketiga yang diimpor ke IAM, bukan sertifikat publik ACM.' },
      { en: 'The ACM certificate must be validated by email before CloudFront lists it for custom domains.', id: 'Sertifikat ACM wajib divalidasi lewat email sebelum CloudFront menampilkannya untuk domain kustom.' },
      { en: 'The origin ALB in ap-southeast-1 must disable HTTPS before CloudFront can attach the certificate.', id: 'ALB origin di ap-southeast-1 harus mematikan HTTPS agar CloudFront bisa memasang sertifikat itu.' },
      { en: 'ACM certificates attached to CloudFront must be requested or imported in the us-east-1 Region.', id: 'Sertifikat ACM yang dipasang di CloudFront wajib diminta atau diimpor di Region us-east-1.' }
    ],
    answer: 3,
    why: {
      en: 'Because Amazon CloudFront is a global edge service, any ACM TLS certificate used with a CloudFront distribution must reside in the us-east-1 (N. Virginia) Region, regardless of where the origin S3 bucket or ALB runs. (The origin ALB itself still uses a separate ACM certificate in ap-southeast-1.)',
      id: 'Karena Amazon CloudFront adalah layanan global, sertifikat TLS ACM yang dipasang pada distribusi CloudFront wajib berada di Region us-east-1 (N. Virginia), terlepas dari Region origin S3 atau ALB. (ALB origin sendiri tetap memakai sertifikat ACM di ap-southeast-1.)'
    },
    wrong: [
      { en: 'CloudFront natively supports free public TLS certificates issued by ACM.', id: 'CloudFront secara native mendukung sertifikat TLS publik gratis dari ACM.' },
      { en: 'DNS validation works natively with CloudFront and is recommended over email validation; the missing cert is caused by Region mismatch.', id: 'Validasi DNS bekerja penuh dengan CloudFront dan justru disarankan; penyebab sertifikat tidak muncul adalah salah Region.' },
      { en: 'Origin HTTPS settings do not hide ACM certificates in CloudFront; end-to-end HTTPS is recommended.', id: 'Pengaturan HTTPS origin tidak menyembunyikan sertifikat ACM di CloudFront; HTTPS end-to-end justru disarankan.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['AWS Certificate Manager (ACM) inside ap-southeast-1', 'AWS Certificate Manager (ACM) di ap-southeast-1', 'CloudFront hanya membaca sertifikat ACM dari us-east-1'],
      ['never appears in the CloudFront console selector', 'tidak muncul di pilihan konsol CloudFront', 'Buat atau impor sertifikat ACM di us-east-1']
    ],
    tip: {
      en: 'ACM certificate for CloudFront -> must be in us-east-1; ACM certificate for ALB -> same Region as the ALB.',
      id: 'Sertifikat ACM untuk CloudFront -> wajib di us-east-1; untuk ALB -> di Region yang sama dengan ALB.'
    }
  },
  {
    id: 'soa-d4-16',
    domain: 4,
    task: '4.2',
    source: 'https://docs.aws.amazon.com/acm/latest/userguide/dns-validation.html',
    q: {
      en: 'An operations team manages 60 public HTTPS certificates in AWS Certificate Manager (ACM) for ALBs and CloudFront distributions. Several email-validated certificates expired unexpectedly after domain admin mailboxes missed renewal notices. How should the CloudOps engineer make ACM public certificate renewal fully automated?',
      id: 'Tim operasi mengelola 60 sertifikat HTTPS publik di AWS Certificate Manager (ACM) untuk ALB dan CloudFront. Beberapa sertifikat bervalidasi email sempat kedaluwarsa mendadak karena kotak surat admin melewatkan email perpanjangan. Bagaimana cara CloudOps engineer membuat perpanjangan sertifikat publik ACM benar-benar otomatis?'
    },
    options: [
      { en: 'Switch to DNS validation by keeping ACM CNAME validation records in Amazon Route 53.', id: 'Beralih ke validasi DNS dengan mempertahankan record CNAME validasi ACM di Amazon Route 53.' },
      { en: 'Import externally purchased CA certificates into ACM and attach an EventBridge renewal alarm.', id: 'Impor sertifikat CA eksternal ke ACM lalu pasang alarm perpanjangan EventBridge.' },
      { en: 'Configure AWS Secrets Manager automatic rotation on the existing email-validated ACM certificates.', id: 'Konfigurasikan rotasi otomatis AWS Secrets Manager pada sertifikat ACM bervalidasi email yang ada.' },
      { en: 'Enable CloudFront Origin Access Control to renew expired ALB certificates automatically.', id: 'Aktifkan CloudFront Origin Access Control untuk memperpanjang sertifikat ALB yang kedaluwarsa otomatis.' }
    ],
    answer: 0,
    why: {
      en: 'ACM public certificates validated via DNS renew automatically as long as the ACM CNAME validation record stays in place in DNS (such as Route 53) and the certificate remains associated with an AWS resource like an ALB or CloudFront distribution, eliminating manual renewal emails.',
      id: 'Sertifikat publik ACM dengan validasi DNS otomatis diperpanjang selama record CNAME validasi tetap ada di DNS (seperti Route 53) dan sertifikat terpasang pada layanan AWS seperti ALB atau CloudFront, tanpa klik email manual.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'Imported third-party certificates are never automatically renewed by ACM and still require manual re-import before expiration.', id: 'Sertifikat pihak ketiga yang diimpor tidak pernah diperpanjang otomatis oleh ACM dan tetap harus diimpor ulang manual.' },
      { en: 'Secrets Manager rotates database and API secrets; it does not automate ACM email-validated TLS certificate renewals.', id: 'Secrets Manager merotasi kredensial database/API, bukan mengotomatisasi perpanjangan sertifikat TLS ACM.' },
      { en: 'Origin Access Control secures CloudFront access to S3 origins and has no role in renewing TLS certificates.', id: 'Origin Access Control mengamankan akses CloudFront ke origin S3 dan tidak memperpanjang sertifikat TLS.' }
    ],
    keywords: [
      ['email-validated certificates expired unexpectedly', 'sertifikat bervalidasi email sempat kedaluwarsa mendadak', 'Beralih dari validasi email ke DNS validation'],
      ['make ACM public certificate renewal fully automated', 'membuat perpanjangan sertifikat publik ACM benar-benar otomatis', 'Pertahankan record CNAME di Route 53']
    ],
    tip: {
      en: 'Hands-off automatic ACM public certificate renewal -> DNS validation (keep CNAME records in Route 53).',
      id: 'Perpanjangan sertifikat publik ACM otomatis tanpa klik email -> DNS validation (biarkan CNAME di Route 53).'
    }
  },
  {
    id: 'soa-d4-17',
    domain: 4,
    task: '4.2',
    source: 'https://docs.aws.amazon.com/ebs/latest/userguide/ebs-encryption.html',
    q: {
      en: 'A compliance team requires every newly created Amazon EBS volume and EBS snapshot in a production AWS account and Region to be encrypted with a customer managed KMS key automatically, even when developers omit the Encrypted parameter in CLI calls or CloudFormation templates. Which approach enforces this with the LEAST operational overhead?',
      id: 'Tim kepatuhan mewajibkan setiap volume Amazon EBS dan snapshot EBS baru di akun dan Region produksi terenkripsi otomatis memakai customer managed KMS key, meski developer lupa mengisi parameter Encrypted di CLI atau template CloudFormation. Pendekatan mana yang menegakkan ini dengan beban operasional PALING kecil?'
    },
    options: [
      { en: 'Deploy an AWS Config rule and Lambda function that snapshots, re-encrypts, and swaps unencrypted volumes.', id: 'Deploy aturan AWS Config dan fungsi Lambda yang membuat snapshot, mengenkripsi ulang, lalu menukar volume.' },
      { en: 'Enable EBS encryption by default at the Region level specifying the customer managed KMS key.', id: 'Aktifkan EBS encryption by default di tingkat Region dengan memilih customer managed KMS key.' },
      { en: 'Update every EC2 launch template in the Region to specify the customer managed KMS key.', id: 'Perbarui setiap EC2 launch template secara manual untuk menyertakan Encrypted: true pada semua block device.' },
      { en: 'Enable default SSE-KMS encryption on the Amazon S3 bucket that stores EC2 AMI definitions.', id: 'Aktifkan enkripsi default SSE-KMS pada bucket Amazon S3 yang menyimpan definisi AMI EC2.' }
    ],
    answer: 1,
    why: {
      en: 'Enabling EBS encryption by default is a single account-and-Region setting that automatically encrypts every newly created EBS volume and snapshot copy using the specified KMS key, even when callers omit the encryption flag, with zero ongoing operational overhead.',
      id: 'Mengaktifkan EBS encryption by default cukup lewat satu pengaturan tingkat akun dan Region agar setiap volume dan snapshot EBS baru otomatis terenkripsi memakai kunci KMS pilihan meski developer lupa menuliskan parameter enkripsi.'
    },
    wrong: [
      { en: 'Detecting and replacing unencrypted volumes after creation causes downtime, adds custom Lambda overhead, and briefly allows unencrypted data.', id: 'Mendeteksi dan menukar volume setelah dibuat menimbulkan downtime, beban kode Lambda, dan sempat membiarkan data tak terenkripsi.' },
      { en: '', id: '' },
      { en: 'Editing launch templates does not cover ad-hoc CLI volume creations, standalone EBS volumes, or new CloudFormation templates.', id: 'Mengedit launch template tidak mencakup pembuatan volume ad-hoc via CLI atau template CloudFormation baru.' },
      { en: 'S3 bucket encryption encrypts S3 objects and does not enforce encryption on newly created Amazon EBS volumes.', id: 'Enkripsi bucket S3 hanya berlaku untuk objek S3, bukan volume Amazon EBS baru.' }
    ],
    keywords: [
      ['every newly created Amazon EBS volume and EBS snapshot', 'setiap volume Amazon EBS dan snapshot EBS baru', 'Aktifkan EBS encryption by default di tingkat Region'],
      ['even when developers omit the Encrypted parameter', 'meski developer lupa mengisi parameter Encrypted', 'Penegakan otomatis tanpa skrip tambahan']
    ],
    tip: {
      en: 'Encrypt all new EBS volumes and snapshots automatically per Region -> EBS encryption by default.',
      id: 'Enkripsi otomatis semua volume dan snapshot EBS baru di satu Region -> EBS encryption by default.'
    }
  },
  {
    id: 'soa-d4-18',
    domain: 4,
    task: '4.2',
    source: 'https://docs.aws.amazon.com/securityhub/latest/userguide/what-is-securityhub.html',
    q: {
      en: 'An operations team receives separate alerts from Amazon GuardDuty, Amazon Inspector, Amazon Macie, and AWS Config across 25 AWS accounts. They need one central dashboard that normalizes findings into a standard schema, evaluates AWS foundational compliance benchmarks, and routes findings to EventBridge for remediation. Which service should they enable?',
      id: 'Sebuah security operations center menerima alert terpisah dari Amazon GuardDuty, Amazon Inspector, Amazon Macie, dan AWS Config di 25 akun AWS. Mereka butuh satu dasbor pusat yang menyeragamkan temuan ke format standar, mengevaluasi AWS foundational compliance benchmarks, dan merutekan temuan ke EventBridge untuk remediasi. Layanan mana yang harus diaktifkan?'
    },
    options: [
      { en: 'AWS Config multi-account multi-Region aggregator.', id: 'AWS Config multi-account multi-Region aggregator.' },
      { en: 'Amazon GuardDuty delegated administrator dashboard.', id: 'Dasbor delegated administrator Amazon GuardDuty.' },
      { en: 'AWS Security Hub with delegated administration.', id: 'AWS Security Hub dengan delegated administration.' },
      { en: 'AWS CloudTrail Insights across the organization.', id: 'AWS CloudTrail Insights di seluruh organisasi.' }
    ],
    answer: 2,
    why: {
      en: 'AWS Security Hub aggregates and normalizes findings from GuardDuty, Inspector, Macie, AWS Config, IAM Access Analyzer, and partner tools into the AWS Security Finding Format (ASFF), runs automated security standards checks such as FSBP and CIS, and publishes findings to EventBridge for automated remediation.',
      id: 'AWS Security Hub mengumpulkan dan menyeragamkan temuan dari GuardDuty, Inspector, Macie, AWS Config, dan IAM Access Analyzer ke format AWS Security Finding Format (ASFF), menjalankan cek standar seperti FSBP dan CIS, serta mengirim temuan ke EventBridge untuk remediasi otomatis.'
    },
    wrong: [
      { en: 'An AWS Config aggregator summarizes Config rule compliance only; it does not normalize GuardDuty, Inspector, and Macie findings.', id: 'Aggregator AWS Config hanya merangkum kepatuhan aturan Config, tidak menyeragamkan temuan GuardDuty, Inspector, dan Macie.' },
      { en: 'The GuardDuty delegated administrator console consolidates GuardDuty threat findings only, not Inspector, Macie, or FSBP standards.', id: 'Konsol delegated administrator GuardDuty hanya menggabungkan temuan GuardDuty, bukan Inspector, Macie, atau standar FSBP.' },
      { en: '', id: '' },
      { en: 'CloudTrail Insights flags unusual API call spikes rather than normalizing multi-service security findings or scoring FSBP.', id: 'CloudTrail Insights hanya mendeteksi anomali panggilan API, bukan menyeragamkan temuan lintas layanan atau menilai FSBP.' }
    ],
    keywords: [
      ['normalizes findings into a standard schema', 'menyeragamkan temuan ke format standar', 'AWS Security Hub (format ASFF)'],
      ['AWS foundational compliance benchmarks', 'AWS foundational compliance benchmarks', 'Evaluasi standar keamanan bawaan Security Hub']
    ],
    tip: {
      en: 'Central aggregation of GuardDuty, Inspector, Macie, and Config findings + FSBP checks -> AWS Security Hub.',
      id: 'Pusat agregasi temuan GuardDuty, Inspector, Macie, dan Config + standar FSBP -> AWS Security Hub.'
    }
  },
  {
    id: 'soa-d4-19',
    domain: 4,
    task: '4.2',
    source: 'https://docs.aws.amazon.com/guardduty/latest/ug/what-is-guardduty.html',
    q: {
      en: 'A CloudOps engineer needs two continuous security controls: detect compromised EC2 instances contacting cryptocurrency mining pools or malicious command-and-control hosts without installing OS agents, and scan EC2 OS packages, Amazon ECR container images, and AWS Lambda functions for known software CVEs. Which pair of AWS services meets BOTH needs?',
      id: 'Seorang CloudOps engineer butuh dua kontrol keamanan berkelanjutan: mendeteksi instance EC2 terkompromi yang menghubungi pool crypto-mining atau host command-and-control berbahaya tanpa memasang agen OS, serta memindai paket OS EC2, image kontainer Amazon ECR, dan fungsi AWS Lambda untuk CVE software. Pasangan layanan AWS mana yang memenuhi KEDUANYA?'
    },
    options: [
      { en: 'Amazon GuardDuty for threat detection and AWS Security Hub for CVE scanning.', id: 'Amazon GuardDuty untuk deteksi ancaman dan AWS Security Hub untuk pemindaian CVE.' },
      { en: 'Amazon Inspector for threat detection and Amazon GuardDuty for CVE scanning.', id: 'Amazon Inspector untuk deteksi ancaman dan Amazon GuardDuty untuk pemindaian CVE.' },
      { en: 'Amazon Macie for threat detection and Amazon Inspector for CVE scanning.', id: 'Amazon Macie untuk deteksi ancaman dan Amazon Inspector untuk pemindaian CVE.' },
      { en: 'Amazon GuardDuty for threat detection and Amazon Inspector for CVE scanning.', id: 'Amazon GuardDuty untuk deteksi ancaman dan Amazon Inspector untuk pemindaian CVE.' }
    ],
    answer: 3,
    why: {
      en: 'Amazon GuardDuty analyzes VPC Flow Logs, DNS logs, and CloudTrail events passively (no OS agents required) to detect threats like cryptocurrency mining and C2 beacons. Amazon Inspector continuously scans EC2 instances (via SSM Agent), ECR container images, and Lambda functions for software CVEs and unintended network exposure.',
      id: 'Amazon GuardDuty menganalisis VPC Flow Logs, DNS logs, dan CloudTrail secara pasif (tanpa agen OS) untuk mendeteksi ancaman seperti crypto-mining dan C2. Amazon Inspector memindai CVE paket software dan eksposur jaringan pada EC2, image ECR, dan Lambda secara otomatis.'
    },
    wrong: [
      { en: 'GuardDuty covers the threat detection half, but Security Hub collects findings from services such as Inspector instead of scanning packages for CVEs itself.', id: 'GuardDuty sudah tepat untuk deteksi ancaman, tetapi Security Hub hanya mengumpulkan temuan dari layanan seperti Inspector, bukan memindai CVE sendiri.' },
      { en: 'The roles are swapped. Inspector scans for CVEs and network exposure, while GuardDuty detects crypto-mining and command-and-control traffic.', id: 'Perannya terbalik. Inspector memindai CVE dan eksposur jaringan, sedangkan GuardDuty mendeteksi trafik crypto-mining dan command-and-control.' },
      { en: 'Inspector covers the CVE half, but Macie discovers sensitive data in Amazon S3 and does not detect compromised EC2 instances.', id: 'Inspector sudah tepat untuk CVE, tetapi Macie menemukan data sensitif di Amazon S3, bukan mendeteksi EC2 yang terkompromi.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['cryptocurrency mining pools or malicious command-and-control hosts without installing OS agents', 'pool crypto-mining atau host command-and-control berbahaya tanpa memasang agen OS', 'Amazon GuardDuty'],
      ['scan EC2 OS packages, Amazon ECR container images, and AWS Lambda functions for known software CVEs', 'memindai paket OS EC2, image kontainer Amazon ECR, dan fungsi AWS Lambda untuk CVE software', 'Amazon Inspector']
    ],
    tip: {
      en: 'Agentless threat detection (crypto-mining, C2) -> GuardDuty; CVE vulnerability scanning (EC2/ECR/Lambda) -> Inspector.',
      id: 'Deteksi ancaman tanpa agen (crypto-mining, C2) -> GuardDuty; pemindaian CVE (EC2/ECR/Lambda) -> Inspector.'
    }
  },
  {
    id: 'soa-d4-20',
    domain: 4,
    task: '4.2',
    source: 'https://docs.aws.amazon.com/secretsmanager/latest/userguide/rotation-strategy.html',
    q: {
      en: 'A mission-critical application connects to an Amazon Aurora cluster using credentials stored in AWS Secrets Manager. Security policy mandates automatic password rotation every 30 days with zero dropped database connections during the switchover. How should the CloudOps engineer configure Secrets Manager rotation?',
      id: 'Sebuah aplikasi kritis terhubung ke cluster Amazon Aurora memakai kredensial di AWS Secrets Manager. Kebijakan keamanan mewajibkan rotasi password otomatis tiap 30 hari tanpa memutus koneksi database aktif saat pergantian. Bagaimana CloudOps engineer harus mengonfigurasi rotasi di Secrets Manager?'
    },
    options: [
      { en: 'Enable alternating-users rotation in Secrets Manager through its rotation Lambda function.', id: 'Aktifkan rotasi alternating-users di Secrets Manager lewat fungsi Lambda rotasinya.' },
      { en: 'Enable single-user rotation in Secrets Manager so the primary user password updates immediately.', id: 'Aktifkan rotasi single-user di Secrets Manager agar password user utama langsung diperbarui.' },
      { en: 'Move the Aurora credentials to SSM Parameter Store SecureString with a 30-day KMS key rotation.', id: 'Pindahkan kredensial Aurora ke SSM Parameter Store SecureString dengan rotasi kunci KMS 30 hari.' },
      { en: 'Schedule an EventBridge rule to reboot the Aurora writer instance after changing the master password.', id: 'Jadwalkan rule EventBridge untuk me-reboot instance writer Aurora setelah mengganti master password.' }
    ],
    answer: 0,
    why: {
      en: 'AWS Secrets Manager rotates database secrets through a rotation Lambda function that supports two strategies. The alternating-users strategy maintains two database users so existing connections keep working on the prior user while new connections shift to the rotated user, preventing dropped connections during rotation.',
      id: 'AWS Secrets Manager merotasi secret database lewat fungsi Lambda rotasi dengan dua pilihan strategi. Strategi alternating-users memakai dua user database bergantian sehingga koneksi lama tetap lancar saat koneksi baru beralih ke kredensial baru tanpa putus koneksi.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'Single-user rotation updates the single active user password in place, which can briefly reject connections until applications refresh the cached secret.', id: 'Rotasi single-user mengubah satu user aktif di tempat sehingga berisiko memutus koneksi sebelum aplikasi menyegarkan cache secret.' },
      { en: 'Rotating a KMS encryption key does not change the actual Aurora database password, and Parameter Store lacks built-in alternating-users DB rotation.', id: 'Rotasi kunci KMS tidak mengubah password database Aurora, dan Parameter Store tidak punya rotasi DB alternating-users bawaan.' },
      { en: 'Rebooting the Aurora writer instance causes application downtime and violates the zero-dropped-connections requirement.', id: 'Me-reboot instance writer Aurora memicu downtime dan melanggar syarat tanpa putus koneksi.' }
    ],
    keywords: [
      ['automatic password rotation every 30 days with zero dropped database connections', 'rotasi password otomatis tiap 30 hari tanpa memutus koneksi database aktif', 'Secrets Manager alternating-users rotation'],
      ['Amazon Aurora cluster', 'cluster Amazon Aurora', 'Rotasi database lewat fungsi Lambda rotasi']
    ],
    tip: {
      en: 'Zero-downtime automatic DB password rotation -> AWS Secrets Manager alternating-users rotation.',
      id: 'Rotasi otomatis password DB tanpa putus koneksi -> AWS Secrets Manager strategi alternating-users.'
    }
  },
  {
    id: 'soa-d4-21',
    domain: 4,
    task: '4.2',
    source: 'https://docs.aws.amazon.com/securityagent/latest/userguide/what-is.html',
    q: {
      en: 'A CloudOps engineering team wants an AI-powered AWS capability that enforces organizational compliance standards across design documents and code reviews, builds application threat models, and performs on-demand context-aware penetration testing before deployment. Which AWS capability fits this role?',
      id: 'Sebuah tim CloudOps menginginkan kapabilitas AWS berbasis AI yang menegakkan standar keamanan organisasi pada dokumen desain dan code review, menyusun threat model aplikasi, serta menjalankan penetration testing berbasis konteks secara on-demand sebelum deployment. Kapabilitas AWS mana yang sesuai peran ini?'
    },
    options: [
      { en: 'Amazon GuardDuty Malware Protection.', id: 'Amazon GuardDuty Malware Protection.' },
      { en: 'AWS Security Agent.', id: 'AWS Security Agent.' },
      { en: 'Amazon Inspector automated CVE scanning.', id: 'Pemindaian CVE otomatis Amazon Inspector.' },
      { en: 'AWS IAM Access Analyzer policy checks.', id: 'Pemeriksaan kebijakan AWS IAM Access Analyzer.' }
    ],
    answer: 1,
    why: {
      en: 'AWS Security Agent (now part of AWS Continuum in current AWS documentation) is a frontier AI security agent that proactively conducts automated design and code security reviews against organizational standards, builds threat models, and runs on-demand context-aware penetration testing before deployment.',
      id: 'AWS Security Agent (kini bagian dari AWS Continuum di dokumentasi AWS terbaru) adalah agen keamanan berbasis AI yang secara proaktif menjalankan security review otomatis pada desain dan kode sesuai standar organisasi, menyusun threat model, serta menjalankan penetration testing berbasis konteks secara on-demand.'
    },
    wrong: [
      { en: 'GuardDuty Malware Protection scans EBS volumes and S3 objects for malware rather than performing design reviews, threat modeling, or penetration testing.', id: 'GuardDuty Malware Protection memindai malware di EBS dan S3, bukan melakukan review desain, threat modeling, atau penetration testing.' },
      { en: '', id: '' },
      { en: 'Amazon Inspector checks EC2, ECR, and Lambda for known software CVEs and network reachability rather than building threat models or running penetration tests.', id: 'Amazon Inspector memindai CVE software dan eksposur jaringan di EC2/ECR/Lambda, bukan menyusun threat model atau penetration testing.' },
      { en: 'IAM Access Analyzer checks resource sharing and IAM policy syntax rather than running application design reviews or penetration tests.', id: 'IAM Access Analyzer memeriksa akses eksternal dan validasi IAM policy, bukan review desain aplikasi atau penetration testing.' }
    ],
    keywords: [
      ['design documents and code reviews, builds application threat models', 'dokumen desain dan code review, menyusun threat model aplikasi', 'Kapabilitas proaktif AWS Security Agent'],
      ['on-demand context-aware penetration testing', 'penetration testing berbasis konteks secara on-demand', 'AWS Security Agent (kini bagian dari AWS Continuum)']
    ],
    tip: {
      en: 'AI-driven security design/code reviews, threat modeling, and on-demand penetration testing -> AWS Security Agent.',
      id: 'Review keamanan desain/kode, threat modeling, dan penetration testing on-demand berbasis AI -> AWS Security Agent.'
    }
  },

  // ===================== DOMAIN 5: Networking and Content Delivery =====================
  {
    id: 'soa-d5-01',
    domain: 5,
    task: '5.1',
    source: 'https://docs.aws.amazon.com/vpc/latest/userguide/egress-only-internet-gateway.html',
    q: {
      en: 'A CloudOps engineer runs dual-stack EC2 instances inside a private subnet. The instances must initiate outbound IPv6 connections to download OS patches from the internet, while strictly blocking any unsolicited inbound IPv6 connections from the internet. Which VPC component should serve as the ::/0 route target?',
      id: 'Seorang CloudOps engineer menjalankan instance EC2 dual-stack di dalam private subnet. Instance harus bisa memulai koneksi keluar IPv6 untuk mengunduh patch OS dari internet, sambil memblokir keras semua koneksi masuk IPv6 dari internet. Komponen VPC mana yang harus menjadi target rute ::/0?'
    },
    options: [
      { en: 'An Internet Gateway attached directly to the private subnet route table for ::/0.', id: 'Internet Gateway yang dipasang langsung ke route table private subnet untuk ::/0.' },
      { en: 'A public NAT Gateway configured with an Elastic IPv4 address for outbound traffic.', id: 'Public NAT Gateway yang dikonfigurasi dengan alamat Elastic IPv4 untuk trafik keluar.' },
      { en: 'An Egress-Only Internet Gateway targeted by the ::/0 route in the subnet route table.', id: 'Egress-Only Internet Gateway sebagai target rute ::/0 di route table private subnet.' },
      { en: 'A Gateway VPC Endpoint attached to the private subnet route table for internet updates.', id: 'Gateway VPC Endpoint yang dipasang ke route table private subnet untuk pembaruan internet.' }
    ],
    answer: 2,
    why: {
      en: 'An Egress-Only Internet Gateway is stateful and works strictly for IPv6 traffic: it allows private-subnet instances to initiate outbound IPv6 connections to the internet (::/0) while preventing external hosts from initiating inbound IPv6 connections back to those instances.',
      id: 'Egress-Only Internet Gateway bersifat stateful dan khusus untuk IPv6 saja: ia mengizinkan instance di private subnet memulai koneksi keluar IPv6 ke internet (::/0) sambil mencegah host eksternal membuka koneksi masuk IPv6 ke instance tersebut.'
    },
    wrong: [
      { en: 'Routing ::/0 to an Internet Gateway allows unsolicited inbound IPv6 connections from the internet, making the subnet effectively public for IPv6.', id: 'Mengarahkan ::/0 ke Internet Gateway membuka koneksi masuk IPv6 dari internet sehingga subnet tidak lagi privat untuk IPv6.' },
      { en: 'A NAT Gateway handles IPv4 egress (and NAT64 for IPv6-to-IPv4); native outbound-only IPv6-to-IPv6 internet access uses an Egress-Only Internet Gateway.', id: 'NAT Gateway untuk egress IPv4 (dan NAT64 untuk IPv6-ke-IPv4), sedangkan akses keluar IPv6-ke-IPv6 murni memakai Egress-Only Internet Gateway.' },
      { en: '', id: '' },
      { en: 'A Gateway VPC Endpoint routes traffic only to Amazon S3 or DynamoDB, not external IPv6 OS patch repositories.', id: 'Gateway VPC Endpoint hanya merutekan trafik ke Amazon S3 atau DynamoDB, bukan repositori patch IPv6 di internet.' }
    ],
    keywords: [
      ['outbound IPv6 connections', 'koneksi keluar IPv6', 'Egress-Only Internet Gateway (khusus IPv6)'],
      ['blocking any unsolicited inbound IPv6 connections', 'memblokir keras semua koneksi masuk IPv6', 'Target rute ::/0 di route table private subnet']
    ],
    tip: {
      en: 'Private subnet outbound-only IPv6 internet access -> Egress-Only Internet Gateway (IPv6 only).',
      id: 'Akses internet keluar IPv6 saja dari private subnet -> Egress-Only Internet Gateway (khusus IPv6).'
    }
  },
  {
    id: 'soa-d5-02',
    domain: 5,
    task: '5.1',
    source: 'https://docs.aws.amazon.com/vpc/latest/userguide/vpc-network-acls.html',
    q: {
      en: 'A CloudOps engineer must immediately block one abusive external IP address (198.51.100.42/32) from reaching EC2 instances in a public web subnet whose security group permits inbound HTTPS from 0.0.0.0/0. Which VPC control supports an explicit subnet-level Deny rule while preserving legitimate HTTPS return traffic?',
      id: 'Seorang CloudOps engineer harus segera memblokir satu alamat IP eksternal pengganggu (198.51.100.42/32) agar tidak menjangkau EC2 di public web subnet yang security group-nya mengizinkan inbound HTTPS dari 0.0.0.0/0. Kontrol VPC mana yang mendukung aturan explicit Deny level subnet sambil menjaga trafik balasan HTTPS sah tetap lancar?'
    },
    options: [
      { en: 'Add a top-priority Deny rule for 198.51.100.42/32 directly inside the EC2 security group.', id: 'Tambahkan aturan Deny prioritas tertinggi untuk 198.51.100.42/32 di dalam security group EC2.' },
      { en: 'Add a blackhole route for 198.51.100.42/32 in the VPC route table pointing to the Internet Gateway.', id: 'Tambahkan rute blackhole untuk 198.51.100.42/32 di route table VPC yang menunjuk ke Internet Gateway.' },
      { en: 'Add a low-numbered Deny rule in the subnet NACL and remove all outbound ephemeral port rules.', id: 'Tambahkan aturan Deny bernomor kecil di NACL subnet lalu hapus semua aturan outbound ephemeral port.' },
      { en: 'Add a low-numbered Deny rule in the subnet NACL and keep outbound ephemeral ports allowed.', id: 'Tambahkan aturan Deny bernomor kecil di NACL subnet dan tetap izinkan outbound ephemeral ports.' }
    ],
    answer: 3,
    why: {
      en: 'Security groups are stateful and allow-only, so they cannot deny a single IP while allowing 0.0.0.0/0. Subnet Network ACLs support explicit Deny rules evaluated in ascending rule-number order, and because NACLs are stateless, outbound ephemeral ports (1024-65535) must remain allowed for legitimate return traffic.',
      id: 'Security group bersifat stateful dan hanya punya aturan Allow sehingga tidak bisa memblokir satu IP. Network ACL di level subnet mendukung aturan explicit Deny berurutan dari nomor terkecil, dan karena NACL stateless, outbound ephemeral ports (1024-65535) wajib tetap diizinkan agar trafik balasan sah tetap jalan.'
    },
    wrong: [
      { en: 'Security groups support Allow rules only and cannot define explicit Deny entries for specific IPs.', id: 'Security group hanya mendukung aturan Allow dan tidak memiliki aturan explicit Deny untuk IP tertentu.' },
      { en: 'VPC route tables route outbound destinations to gateways; pointing 198.51.100.42/32 to the Internet Gateway forwards packets rather than blocking inbound traffic.', id: 'Route table VPC meneruskan paket keluar; mengarahkan IP ke Internet Gateway justru meneruskan paket, bukan memblokir inbound.' },
      { en: 'Removing outbound ephemeral port rules on a stateless NACL breaks return HTTPS responses for all legitimate web users.', id: 'Menghapus aturan outbound ephemeral port pada NACL stateless akan memutus respons HTTPS ke semua pengguna sah.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['block one abusive external IP address', 'memblokir satu alamat IP eksternal pengganggu', 'Network ACL (NACL) mendukung explicit Deny bernomor kecil'],
      ['preserving legitimate HTTPS return traffic', 'menjaga trafik balasan HTTPS sah tetap lancar', 'NACL stateless -> izinkan outbound ephemeral ports 1024-65535']
    ],
    tip: {
      en: 'Security group = stateful allow-only; NACL = stateless (ephemeral ports), subnet-level explicit Deny by rule number.',
      id: 'Security group = stateful allow-only; NACL = stateless (ephemeral ports), explicit Deny level subnet berurutan.'
    }
  },
  {
    id: 'soa-d5-03',
    domain: 5,
    task: '5.1',
    source: 'https://docs.aws.amazon.com/vpc/latest/privatelink/vpc-endpoints-s3.html',
    q: {
      en: 'A data-processing fleet in private subnets transfers 60 TB per month to and from Amazon S3 and queries Amazon DynamoDB heavily. AWS Cost Explorer shows high monthly NAT Gateway data processing charges for this traffic. What is the MOST cost-effective way to eliminate those NAT Gateway charges?',
      id: 'Armada pemroses data di private subnet mentransfer 60 TB per bulan ke dan dari Amazon S3 serta banyak melakukan kueri Amazon DynamoDB. AWS Cost Explorer menunjukkan biaya data processing NAT Gateway yang tinggi untuk trafik ini. Cara mana yang PALING hemat biaya untuk menghilangkan biaya NAT Gateway tersebut?'
    },
    options: [
      { en: 'Create Gateway VPC Endpoints for S3 and DynamoDB attached to the private route tables.', id: 'Buat Gateway VPC Endpoints untuk S3 dan DynamoDB yang dipasang di private route table.' },
      { en: 'Create Interface VPC Endpoints for S3 and DynamoDB across all private subnets.', id: 'Buat Interface VPC Endpoints untuk S3 dan DynamoDB di semua private subnet.' },
      { en: 'Deploy one NAT Gateway in each Availability Zone to distribute the 60 TB transfer load.', id: 'Deploy satu NAT Gateway di setiap Availability Zone untuk membagi beban transfer 60 TB.' },
      { en: 'Move the data-processing EC2 instances into public subnets with Elastic IP addresses.', id: 'Pindahkan instance EC2 pemroses data ke public subnet dengan alamat Elastic IP.' }
    ],
    answer: 0,
    why: {
      en: 'Gateway VPC Endpoints are purpose-built for Amazon S3 and Amazon DynamoDB with zero hourly or per-GB data processing fees, routing private-subnet traffic directly over the AWS private network instead of paying NAT Gateway per-GB charges.',
      id: 'Gateway VPC Endpoints tersedia khusus untuk Amazon S3 dan Amazon DynamoDB tanpa biaya per jam maupun per GB, sehingga trafik dari private subnet langsung lewat jaringan privat AWS tanpa melewati NAT Gateway.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'Interface VPC Endpoints incur hourly per-AZ fees and per-GB data processing charges on 60 TB, making them far costlier than free Gateway Endpoints.', id: 'Interface VPC Endpoints mengenakan biaya per jam per AZ dan biaya per GB untuk 60 TB, jauh lebih mahal daripada Gateway Endpoint yang gratis.' },
      { en: 'Adding more NAT Gateways still incurs the same per-GB NAT Gateway data processing fees on 60 TB plus extra hourly NAT charges.', id: 'Menambah NAT Gateway tetap membayar biaya data processing per GB untuk 60 TB ditambah biaya per jam tambahan.' },
      { en: 'Moving private processing hosts to public subnets weakens network isolation and incurs public IPv4 charges.', id: 'Memindahkan host pemroses ke public subnet mengurangi isolasi jaringan dan memicu biaya alamat IPv4 publik.' }
    ],
    keywords: [
      ['Amazon S3 and queries Amazon DynamoDB', 'Amazon S3 serta banyak melakukan kueri Amazon DynamoDB', 'Gateway VPC Endpoints gratis untuk S3 dan DynamoDB'],
      ['eliminate those NAT Gateway charges', 'menghilangkan biaya NAT Gateway', 'Pasang Gateway Endpoint di private route table']
    ],
    tip: {
      en: 'Eliminate NAT Gateway cost for private-subnet S3 and DynamoDB traffic -> Gateway VPC Endpoints (no hourly or per-GB fee).',
      id: 'Hilangkan biaya NAT Gateway untuk trafik S3 dan DynamoDB dari private subnet -> Gateway VPC Endpoints (gratis).'
    }
  },
  {
    id: 'soa-d5-04',
    domain: 5,
    task: '5.1',
    source: 'https://docs.aws.amazon.com/vpc/latest/privatelink/what-is-privatelink.html',
    q: {
      en: 'A SaaS provider hosts an API in a VPC using CIDR 10.0.0.0/16 and must expose it privately to 50 customer VPCs without crossing the public internet. Several customer VPCs also use 10.0.0.0/16, and only unidirectional connections from customers to the API may be allowed. Which connectivity option fits BEST?',
      id: 'Sebuah penyedia SaaS meng-host API di VPC ber-CIDR 10.0.0.0/16 dan harus mengeksposnya secara privat ke 50 VPC pelanggan tanpa lewat internet publik. Beberapa VPC pelanggan juga memakai 10.0.0.0/16, dan hanya koneksi satu arah dari pelanggan ke API yang diizinkan. Opsi konektivitas mana yang PALING cocok?'
    },
    options: [
      { en: 'Amazon VPC peering connections between the provider VPC and all 50 customer VPCs.', id: 'Koneksi Amazon VPC peering antara VPC penyedia dan seluruh 50 VPC pelanggan.' },
      { en: 'AWS PrivateLink exposing an NLB Endpoint Service to customer Interface VPC Endpoints.', id: 'AWS PrivateLink yang mengekspos NLB Endpoint Service ke Interface VPC Endpoints pelanggan.' },
      { en: 'AWS Transit Gateway attaching the provider VPC and all 50 overlapping customer VPCs.', id: 'AWS Transit Gateway yang menautkan VPC penyedia dan seluruh 50 VPC pelanggan bertabrakan.' },
      { en: 'AWS Site-to-Site VPN tunnels terminated between the provider VPC and customer VPCs.', id: 'Tunnel AWS Site-to-Site VPN yang dipasang antara VPC penyedia dan VPC pelanggan.' }
    ],
    answer: 1,
    why: {
      en: 'AWS PrivateLink exposes a service behind a Network Load Balancer (or Gateway Load Balancer) as a VPC Endpoint Service, letting dozens or hundreds of consumer VPCs connect privately and unidirectionally through Interface VPC Endpoints even when VPC CIDR blocks overlap.',
      id: 'AWS PrivateLink mengekspos layanan di belakang Network Load Balancer sebagai VPC Endpoint Service sehingga puluhan hingga ratusan VPC konsumen bisa terhubung privat satu arah via Interface VPC Endpoint meski blok CIDR bertabrakan.'
    },
    wrong: [
      { en: 'VPC peering rejects overlapping CIDR blocks (10.0.0.0/16 cannot peer with 10.0.0.0/16) and establishes bidirectional routing.', id: 'VPC peering menolak blok CIDR yang tumpang tindih dan membuat routing jaringan dua arah.' },
      { en: '', id: '' },
      { en: 'Transit Gateway route tables cannot route directly between identical overlapping 10.0.0.0/16 CIDRs without complex NAT workarounds.', id: 'Route table Transit Gateway tidak dapat merutekan langsung blok CIDR 10.0.0.0/16 yang bertabrakan tanpa NAT rumit.' },
      { en: 'Site-to-Site VPN traverses internet endpoints, struggles with overlapping CIDRs without NAT, and adds heavy tunnel overhead across 50 customers.', id: 'Site-to-Site VPN melewati internet, terkendala CIDR bentrok, dan menambah beban pengelolaan 50 tunnel.' }
    ],
    keywords: [
      ['Several customer VPCs also use 10.0.0.0/16', 'Beberapa VPC pelanggan juga memakai 10.0.0.0/16', 'CIDR bertabrakan -> VPC Peering gagal, pakai AWS PrivateLink'],
      ['unidirectional connections from customers to the API', 'koneksi satu arah dari pelanggan ke API', 'NLB Endpoint Service + Interface VPC Endpoints']
    ],
    tip: {
      en: 'Expose a service privately and unidirectionally to many VPCs even with overlapping CIDRs -> AWS PrivateLink.',
      id: 'Ekspos layanan privat satu arah ke banyak VPC meski CIDR bentrok -> AWS PrivateLink.'
    }
  },
  {
    id: 'soa-d5-05',
    domain: 5,
    task: '5.1',
    source: 'https://docs.aws.amazon.com/vpc/latest/tgw/what-is-transit-gateway.html',
    q: {
      en: 'An enterprise connects three VPCs with VPC peering: VPC-A peers with VPC-B, and VPC-B peers with VPC-C, yet hosts in VPC-A cannot reach VPC-C. The company will expand to 40 VPCs plus two on-premises data centers over Site-to-Site VPN and Direct Connect. Why does VPC-A fail to reach VPC-C, and what is the MOST scalable topology?',
      id: 'Sebuah perusahaan menghubungkan tiga VPC dengan VPC peering: VPC-A terhubung ke VPC-B, dan VPC-B terhubung ke VPC-C, tetapi host di VPC-A tidak bisa menjangkau VPC-C. Perusahaan akan berkembang ke 40 VPC plus dua data center lokal lewat Site-to-Site VPN dan Direct Connect. Mengapa VPC-A gagal menjangkau VPC-C, dan topologi mana yang PALING skalabel?'
    },
    options: [
      { en: 'VPC peering lacks default route propagation; add static routes in VPC-B pointing to VPC-C.', id: 'VPC peering tidak menyebarkan rute default; tambahkan rute statis di VPC-B ke arah VPC-C.' },
      { en: 'VPC peering works only within one AZ; deploy a NAT Gateway in VPC-B to bridge VPC-C.', id: 'VPC peering hanya bekerja di satu AZ; pasang NAT Gateway di VPC-B untuk menjembatani VPC-C.' },
      { en: 'VPC peering is non-transitive; adopt AWS Transit Gateway as a central transitive regional hub.', id: 'VPC peering bersifat non-transitif; gunakan AWS Transit Gateway sebagai hub regional transitif pusat.' },
      { en: 'VPC peering caps at two peers per VPC; use AWS PrivateLink to mesh all 40 VPCs together.', id: 'VPC peering mentok di dua peer per VPC; pakai AWS PrivateLink untuk menghubungkan penuh 40 VPC.' }
    ],
    answer: 2,
    why: {
      en: 'VPC peering does not support transitive routing, so traffic from VPC-A cannot hop through VPC-B to VPC-C, and full-meshing 40 VPCs would require 780 peering links. AWS Transit Gateway acts as a central hub-and-spoke router supporting transitive routing across VPCs, Site-to-Site VPNs, and Direct Connect.',
      id: 'VPC peering tidak mendukung routing transitif sehingga trafik dari VPC-A tidak bisa melompat lewat VPC-B ke VPC-C, dan full mesh 40 VPC butuh 780 koneksi. AWS Transit Gateway menjadi hub-and-spoke pusat yang mendukung routing transitif lintas VPC, VPN, dan Direct Connect.'
    },
    wrong: [
      { en: 'Even with manual route entries, VPC peering strictly forbids transitive routing from VPC-A through VPC-B to VPC-C.', id: 'Meskipun rute statis ditambahkan, VPC peering tetap melarang routing transitif dari VPC-A lewat VPC-B ke VPC-C.' },
      { en: 'VPC peering spans Availability Zones and Regions, and adding a NAT Gateway in VPC-B does not make peering transitive.', id: 'VPC peering bekerja lintas AZ dan Region, dan memasang NAT Gateway di VPC-B tidak membuat peering jadi transitif.' },
      { en: '', id: '' },
      { en: 'VPC peering supports far more than two connections per VPC, and PrivateLink exposes individual services rather than full transitive VPN/Direct Connect routing.', id: 'VPC peering mendukung lebih dari dua koneksi per VPC, dan PrivateLink mengekspos layanan individual bukan routing transitif penuh.' }
    ],
    keywords: [
      ['VPC-A peers with VPC-B, and VPC-B peers with VPC-C', 'VPC-A terhubung ke VPC-B, dan VPC-B terhubung ke VPC-C', 'VPC peering bersifat non-transitif'],
      ['expand to 40 VPCs plus two on-premises data centers', 'berkembang ke 40 VPC plus dua data center lokal', 'Gunakan hub pusat AWS Transit Gateway']
    ],
    tip: {
      en: 'VPC peering is non-transitive; connect dozens of VPCs + VPN/Direct Connect centrally -> AWS Transit Gateway.',
      id: 'VPC peering non-transitif; hubungkan banyak VPC + VPN/Direct Connect terpusat -> AWS Transit Gateway.'
    }
  },
  {
    id: 'soa-d5-06',
    domain: 5,
    task: '5.1',
    source: 'https://docs.aws.amazon.com/vpc/latest/userguide/vpc-nat-gateway.html',
    q: {
      en: 'A workload runs across three Availability Zones with 50 TB per month of outbound internet API traffic. Currently, all three private subnets share a single NAT Gateway in AZ-a, creating both high cross-AZ data transfer charges and a single point of failure. Which change resolves BOTH reliability and cross-AZ costs?',
      id: 'Sebuah workload berjalan di tiga Availability Zone dengan 50 TB per bulan trafik API keluar ke internet. Saat ini ketiga private subnet berbagi satu NAT Gateway di AZ-a sehingga memicu biaya transfer lintas AZ tinggi sekaligus single point of failure. Perubahan mana yang menyelesaikan reliabilitas SEKALIGUS biaya lintas AZ?'
    },
    options: [
      { en: 'Deploy a second NAT Gateway inside AZ-a and split the three private subnets across both.', id: 'Deploy NAT Gateway kedua di dalam AZ-a lalu bagi ketiga private subnet ke keduanya.' },
      { en: 'Replace the NAT Gateway in AZ-a with an Egress-Only Internet Gateway for outbound IPv4 traffic.', id: 'Ganti NAT Gateway di AZ-a dengan Egress-Only Internet Gateway untuk trafik keluar IPv4.' },
      { en: 'Create an Interface VPC Endpoint in AZ-b and AZ-c to proxy external internet API calls.', id: 'Buat Interface VPC Endpoint di AZ-b dan AZ-c untuk meneruskan panggilan API internet eksternal.' },
      { en: 'Deploy one NAT Gateway per AZ and route each private subnet 0.0.0.0/0 to its local NAT Gateway.', id: 'Deploy satu NAT Gateway per AZ lalu arahkan 0.0.0.0/0 tiap private subnet ke NAT Gateway lokalnya.' }
    ],
    answer: 3,
    why: {
      en: 'Routing 50 TB/month from AZ-b and AZ-c through a NAT Gateway in AZ-a incurs cross-AZ data transfer fees and fails if AZ-a becomes impaired. Deploying one NAT Gateway in each Availability Zone and pointing each local private subnet route table to its own AZ NAT Gateway eliminates cross-AZ fees and removes the single point of failure.',
      id: 'Merutekan 50 TB/bulan dari AZ-b dan AZ-c lewat NAT Gateway di AZ-a memicu biaya transfer lintas AZ sekaligus gagal saat AZ-a terganggu. Memasang satu NAT Gateway per AZ dan mengarahkan tiap private subnet ke NAT Gateway di AZ lokalnya menghilangkan biaya lintas AZ dan single point of failure.'
    },
    wrong: [
      { en: 'Placing a second NAT Gateway in AZ-a still incurs cross-AZ data transfer fees from AZ-b and AZ-c and still fails if AZ-a goes down.', id: 'Menaruh NAT Gateway kedua di AZ-a tetap memicu biaya lintas AZ dari AZ-b/AZ-c dan tetap gagal bila AZ-a padam.' },
      { en: 'Egress-Only Internet Gateways handle IPv6 traffic only, not IPv4 outbound internet API calls.', id: 'Egress-Only Internet Gateway hanya menangani trafik IPv6, bukan trafik keluar IPv4.' },
      { en: 'Interface VPC Endpoints connect privately to AWS services or PrivateLink services, not arbitrary external internet APIs.', id: 'Interface VPC Endpoint hanya untuk layanan AWS atau PrivateLink, bukan panggilan API internet umum.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['all three private subnets share a single NAT Gateway in AZ-a', 'ketiga private subnet berbagi satu NAT Gateway di AZ-a', 'Memicu biaya transfer lintas AZ dan SPOF'],
      ['resolves BOTH reliability and cross-AZ costs', 'menyelesaikan reliabilitas SEKALIGUS biaya lintas AZ', 'Satu NAT Gateway per AZ dengan rute lokal']
    ],
    tip: {
      en: 'Multi-AZ outbound IPv4 traffic -> one NAT Gateway per AZ with local private subnet routes (HA + zero cross-AZ fee).',
      id: 'Trafik keluar IPv4 multi-AZ -> satu NAT Gateway per AZ dengan rute lokal (HA + hapus biaya lintas AZ).'
    }
  },
  {
    id: 'soa-d5-07',
    domain: 5,
    task: '5.1',
    source: 'https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/resolver-dns-firewall.html',
    q: {
      en: 'A security team auditing a single AWS account requires three network protection controls in order: block outbound VPC DNS queries to known malware domains, filter HTTP SQL injection and rate-limit abusive web clients at the ALB, and run stateful Suricata IDS/IPS deep packet inspection on VPC traffic. Which three AWS services match those controls?',
      id: 'Tim keamanan yang mengaudit satu akun AWS butuh tiga kontrol proteksi jaringan berurutan: memblokir kueri DNS keluar VPC ke domain malware, menyaring SQL injection HTTP dan rate-limiting di ALB, serta menjalankan inspeksi paket stateful IDS/IPS Suricata pada trafik VPC. Tiga layanan AWS mana yang sesuai?'
    },
    options: [
      { en: 'Route 53 Resolver DNS Firewall, AWS WAF, and AWS Network Firewall.', id: 'Route 53 Resolver DNS Firewall, AWS WAF, dan AWS Network Firewall.' },
      { en: 'AWS Shield Advanced, Amazon EC2 security groups, and VPC Flow Logs.', id: 'AWS Shield Advanced, security group Amazon EC2, dan VPC Flow Logs.' },
      { en: 'Amazon GuardDuty, AWS Network Firewall, and Network ACLs.', id: 'Amazon GuardDuty, AWS Network Firewall, dan Network ACLs.' },
      { en: 'Route 53 Resolver Query Logging, AWS Shield Standard, and AWS WAF.', id: 'Route 53 Resolver Query Logging, AWS Shield Standard, dan AWS WAF.' }
    ],
    answer: 0,
    why: {
      en: 'Route 53 Resolver DNS Firewall blocks outbound VPC DNS queries to malicious domains; AWS WAF filters Layer 7 HTTP/HTTPS attacks (SQL injection, rate-based blocking) at the ALB or CloudFront; and AWS Network Firewall provides stateful VPC-level deep packet inspection using Suricata IDS/IPS rules.',
      id: 'Route 53 Resolver DNS Firewall memblokir kueri DNS keluar VPC ke domain berbahaya; AWS WAF menyaring serangan HTTP Layer 7 (SQL injection, rate limiting) di ALB/CloudFront; dan AWS Network Firewall menjalankan deep packet inspection stateful dengan aturan Suricata IDS/IPS di tingkat VPC.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'Shield Advanced mitigates DDoS, security groups do not inspect SQL injection payloads, and VPC Flow Logs only log metadata without blocking.', id: 'Shield Advanced untuk DDoS, security group tidak menyaring SQL injection, dan VPC Flow Logs hanya mencatat metadata tanpa memblokir.' },
      { en: 'GuardDuty detects threats passively without blocking DNS queries, and Network ACLs are stateless IP/port filters rather than stateful Suricata IDS/IPS.', id: 'GuardDuty hanya mendeteksi pasif tanpa memblokir DNS, dan NACL adalah filter IP/port stateless bukan IDS/IPS Suricata stateful.' },
      { en: 'Resolver Query Logging only records DNS queries without blocking malware domains, and Shield Standard does not inspect SQL injection or run Suricata rules.', id: 'Resolver Query Logging hanya mencatat kueri DNS tanpa memblokir, dan Shield Standard tidak menyaring SQL injection atau aturan Suricata.' }
    ],
    keywords: [
      ['block outbound VPC DNS queries', 'memblokir kueri DNS keluar VPC', 'Route 53 Resolver DNS Firewall'],
      ['filter HTTP SQL injection and rate-limit', 'menyaring SQL injection HTTP dan rate-limiting', 'AWS WAF'],
      ['stateful Suricata IDS/IPS deep packet inspection', 'inspeksi paket stateful IDS/IPS Suricata', 'AWS Network Firewall']
    ],
    tip: {
      en: 'Outbound DNS blocking -> Route 53 DNS Firewall; HTTP L7 SQLi/rate limit -> AWS WAF; VPC Suricata IDS/IPS -> Network Firewall.',
      id: 'Blokir DNS keluar -> Route 53 DNS Firewall; HTTP L7 SQLi/rate limit -> AWS WAF; VPC Suricata IDS/IPS -> Network Firewall.'
    }
  },
  {
    id: 'soa-d5-08',
    domain: 5,
    task: '5.1',
    source: 'https://docs.aws.amazon.com/vpc/latest/ipam/how-it-works-ipam.html',
    q: {
      en: 'A CloudOps team operates 35 VPCs across multiple AWS accounts and Regions and previously tracked IP ranges in a spreadsheet, leading to overlapping CIDR blocks that broke Transit Gateway routing. Which AWS service automates planning, allocating, monitoring, and auditing IPv4 and IPv6 CIDR pools across accounts and Regions?',
      id: 'Tim CloudOps mengoperasikan 35 VPC di beberapa akun AWS dan Region, dan sebelumnya mencatat rentang IP di spreadsheet hingga terjadi blok CIDR bertabrakan yang merusak routing Transit Gateway. Layanan AWS mana yang mengotomatisasi perencanaan, alokasi, pemantauan, dan audit pool CIDR IPv4 dan IPv6 lintas akun dan Region?'
    },
    options: [
      { en: 'AWS Resource Access Manager sharing VPC subnets.', id: 'AWS Resource Access Manager yang membagikan subnet VPC.' },
      { en: 'Amazon VPC IP Address Manager (IPAM).', id: 'Amazon VPC IP Address Manager (IPAM).' },
      { en: 'Amazon VPC Reachability Analyzer across accounts.', id: 'Amazon VPC Reachability Analyzer lintas akun.' },
      { en: 'AWS Network Firewall centralized inspection pools.', id: 'Pool inspeksi terpusat AWS Network Firewall.' }
    ],
    answer: 1,
    why: {
      en: 'Amazon VPC IP Address Manager (IPAM) centrally plans, allocates, tracks, and audits IPv4 and IPv6 CIDR blocks across AWS Organizations accounts and Regions, preventing overlapping VPC CIDRs automatically.',
      id: 'Amazon VPC IP Address Manager (IPAM) merencanakan, mengalokasikan, melacak, dan mengaudit blok CIDR IPv4 dan IPv6 secara terpusat lintas akun AWS Organizations dan Region sehingga mencegah bentrokan CIDR VPC otomatis.'
    },
    wrong: [
      { en: 'AWS RAM can share IPAM pools or subnets across accounts, but it does not plan, allocate, or audit non-overlapping CIDR hierarchies by itself.', id: 'AWS RAM hanya membagikan subnet atau pool lintas akun, bukan merencanakan dan mengaudit alokasi CIDR bebas bentrok.' },
      { en: '', id: '' },
      { en: 'Reachability Analyzer troubleshoots static network paths between resources rather than managing IPv4/IPv6 CIDR address pools.', id: 'Reachability Analyzer memeriksa jalur konektivitas jaringan secara statis, bukan mengelola pool alokasi CIDR IP.' },
      { en: 'AWS Network Firewall inspects VPC packet traffic rather than planning and auditing CIDR pools across accounts.', id: 'AWS Network Firewall memfilter paket trafik VPC, bukan merencanakan dan mengaudit pool CIDR lintas akun.' }
    ],
    keywords: [
      ['overlapping CIDR blocks', 'blok CIDR bertabrakan', 'Cegah bentrokan CIDR dengan Amazon VPC IPAM'],
      ['planning, allocating, monitoring, and auditing IPv4 and IPv6 CIDR pools', 'perencanaan, alokasi, pemantauan, dan audit pool CIDR IPv4 dan IPv6', 'Fungsi inti Amazon VPC IPAM']
    ],
    tip: {
      en: 'Centrally plan, allocate, and audit non-overlapping VPC CIDRs across accounts and Regions -> Amazon VPC IPAM.',
      id: 'Rencanakan, alokasikan, dan audit CIDR VPC bebas bentrok lintas akun dan Region -> Amazon VPC IPAM.'
    }
  },
  {
    id: 'soa-d5-09',
    domain: 5,
    task: '5.2',
    source: 'https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/resolver.html',
    q: {
      en: 'A hybrid enterprise links its on-premises data center to an AWS VPC over AWS Direct Connect. On-premises servers must resolve private records in a Route 53 private hosted zone (aws.corp.internal), and VPC EC2 instances must resolve on-premises Active Directory names (onprem.corp.local). Which Route 53 Resolver setup satisfies BOTH directions?',
      id: 'Sebuah perusahaan hybrid menghubungkan data center lokal ke VPC AWS lewat AWS Direct Connect. Server lokal harus bisa me-resolve record privat di Route 53 private hosted zone (aws.corp.internal), dan EC2 di VPC harus me-resolve nama Active Directory lokal (onprem.corp.local). Pengaturan Route 53 Resolver mana yang memenuhi KEDUA arah?'
    },
    options: [
      { en: 'Associate the Route 53 private hosted zone with a public hosted zone sharing both domains.', id: 'Hubungkan Route 53 private hosted zone dengan public hosted zone yang memuat kedua domain.' },
      { en: 'Deploy a Route 53 Resolver Outbound Endpoint with a Forwarding Rule for both DNS directions.', id: 'Deploy Route 53 Resolver Outbound Endpoint dengan Forwarding Rule untuk kedua arah DNS.' },
      { en: 'Deploy a Resolver Inbound Endpoint for inbound corporate queries and an Outbound Endpoint with a Forwarding Rule.', id: 'Deploy Resolver Inbound Endpoint untuk kueri dari lokal serta Outbound Endpoint dengan Forwarding Rule.' },
      { en: 'Deploy a Resolver Inbound Endpoint alone and add conditional forwarders on the EC2 instances.', id: 'Deploy Resolver Inbound Endpoint saja lalu tambahkan conditional forwarder di tiap instance EC2.' }
    ],
    answer: 2,
    why: {
      en: 'A Route 53 Resolver Inbound Endpoint provides private VPC IPs so on-premises DNS forwarders can send aws.corp.internal queries into the VPC to resolve the Private Hosted Zone. An Outbound Endpoint paired with a Forwarding Rule sends onprem.corp.local queries from the VPC out to on-premises DNS servers.',
      id: 'Route 53 Resolver Inbound Endpoint menyediakan IP privat VPC agar DNS forwarder lokal bisa mengirim kueri aws.corp.internal ke VPC untuk Private Hosted Zone. Outbound Endpoint bersama Forwarding Rule meneruskan kueri onprem.corp.local dari VPC keluar ke server DNS lokal.'
    },
    wrong: [
      { en: 'Moving internal domains into a public hosted zone exposes private hostnames and IPs to the internet and cannot query internal AD servers.', id: 'Menaruh domain internal di public hosted zone membocorkan struktur jaringan ke internet dan tidak bisa meneruskan kueri ke AD lokal.' },
      { en: 'An Outbound Endpoint only forwards queries outward from AWS to on premises; it cannot receive inbound DNS queries from on premises.', id: 'Outbound Endpoint hanya meneruskan kueri keluar dari AWS ke lokal dan tidak menerima kueri masuk dari lokal.' },
      { en: '', id: '' },
      { en: 'An Inbound Endpoint receives queries into AWS only; without an Outbound Endpoint and Forwarding Rule, VPC Resolver cannot forward onprem.corp.local to on premises.', id: 'Inbound Endpoint hanya menerima kueri masuk ke AWS; tanpa Outbound Endpoint dan Forwarding Rule, VPC tidak meneruskan kueri ke DNS lokal.' }
    ],
    keywords: [
      ['On-premises servers must resolve private records', 'Server lokal harus bisa me-resolve record privat', 'On-prem -> AWS memakai Resolver Inbound Endpoint'],
      ['VPC EC2 instances must resolve on-premises Active Directory names', 'EC2 di VPC harus me-resolve nama Active Directory lokal', 'AWS -> on-prem memakai Resolver Outbound Endpoint + Forwarding Rule']
    ],
    tip: {
      en: 'Hybrid DNS: on-prem -> AWS PHZ uses Inbound Endpoint; AWS VPC -> on-prem DNS uses Outbound Endpoint + Forwarding Rule.',
      id: 'DNS hybrid: lokal -> AWS pakai Inbound Endpoint; VPC AWS -> lokal pakai Outbound Endpoint + Forwarding Rule.'
    }
  },
  {
    id: 'soa-d5-10',
    domain: 5,
    task: '5.2',
    source: 'https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/resolver-query-logs.html',
    q: {
      en: 'A security compliance audit requires recording every DNS query originating from EC2 instances and Lambda functions inside a VPC, including source instance ID, queried domain name, and DNS response code, and storing those logs in Amazon S3 or CloudWatch Logs for threat hunting. Which feature enables this with minimal operational overhead?',
      id: 'Audit keamanan mewajibkan pencatatan setiap kueri DNS yang berasal dari instance EC2 dan fungsi Lambda di dalam VPC, termasuk source instance ID, nama domain yang dicari, dan response code DNS, lalu menyimpannya di Amazon S3 atau CloudWatch Logs untuk threat hunting. Fitur mana yang mengaktifkan ini dengan beban operasional minimal?'
    },
    options: [
      { en: 'Amazon VPC Flow Logs capturing UDP and TCP port 53 traffic to Amazon S3.', id: 'Amazon VPC Flow Logs yang menangkap trafik UDP dan TCP port 53 ke Amazon S3.' },
      { en: 'Route 53 public hosted zone query logging delivered to CloudWatch Logs.', id: 'Logging kueri Route 53 public hosted zone yang dikirim ke CloudWatch Logs.' },
      { en: 'AWS CloudTrail data events capturing DNS API requests across the account.', id: 'AWS CloudTrail data events yang menangkap permintaan API DNS di seluruh akun.' },
      { en: 'Route 53 Resolver Query Logging associated with the VPC to S3 or CloudWatch Logs.', id: 'Route 53 Resolver Query Logging yang dihubungkan ke VPC menuju S3 atau CloudWatch Logs.' }
    ],
    answer: 3,
    why: {
      en: 'Route 53 Resolver Query Logging records full outbound DNS query details made by resources inside associated VPCs (queried domain name, record type, response code, and source instance ID) and delivers logs directly to Amazon S3, CloudWatch Logs, or Amazon Data Firehose.',
      id: 'Route 53 Resolver Query Logging mencatat detail lengkap kueri DNS dari resource di dalam VPC (domain yang diminta, tipe record, response code, dan instance ID sumber) lalu mengirimnya langsung ke Amazon S3, CloudWatch Logs, atau Amazon Data Firehose.'
    },
    wrong: [
      { en: 'VPC Flow Logs capture IP/port metadata (ACCEPT/REJECT on port 53) only and never record the queried domain name or DNS response code.', id: 'VPC Flow Logs hanya mencatat metadata IP/port pada port 53 dan tidak pernah merekam nama domain atau kode respons DNS.' },
      { en: 'Public hosted zone query logging records external lookups for your own public domain, not outbound DNS queries made by VPC instances.', id: 'Public hosted zone query logging hanya mencatat kueri eksternal untuk domain publikmu, bukan kueri keluar dari instance VPC.' },
      { en: 'CloudTrail records AWS control-plane API management calls rather than DNS resolution traffic inside a VPC.', id: 'CloudTrail mencatat panggilan API manajemen AWS, bukan lalu lintas resolusi DNS di dalam VPC.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['every DNS query originating from EC2 instances', 'setiap kueri DNS yang berasal dari instance EC2', 'Route 53 Resolver Query Logging'],
      ['queried domain name, and DNS response code', 'nama domain yang dicari, dan response code DNS', 'VPC Flow Logs tidak melihat isi domain; pakai Resolver Query Logging']
    ],
    tip: {
      en: 'Log domain names queried by VPC resources -> Route 53 Resolver Query Logging (to S3, CloudWatch Logs, or Data Firehose).',
      id: 'Catat nama domain yang dicari resource VPC -> Route 53 Resolver Query Logging.'
    }
  },
  {
    id: 'soa-d5-11',
    domain: 5,
    task: '5.2',
    source: 'https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/routing-policy.html',
    q: {
      en: 'A CloudOps engineer manages a multi-Region website in us-east-1 and eu-west-1 with two DNS goals: send global production visitors to whichever Region gives the fastest network response time, and route exactly 5% of traffic to a new checkout beta while keeping 95% on the stable stack. Which two Route 53 routing policies fit?',
      id: 'Seorang CloudOps engineer mengelola situs multi-Region di us-east-1 dan eu-west-1 dengan dua target DNS: mengarahkan pengunjung global ke Region dengan waktu respons jaringan tercepat, dan mengirim tepat 5% trafik ke beta checkout baru sementara 95% tetap di stack stabil. Dua kebijakan routing Route 53 mana yang cocok?'
    },
    options: [
      { en: 'Latency routing policy and Weighted routing policy.', id: 'Kebijakan Latency routing dan kebijakan Weighted routing.' },
      { en: 'Simple routing policy and Failover routing policy.', id: 'Kebijakan Simple routing dan kebijakan Failover routing.' },
      { en: 'Geolocation routing policy and Multivalue Answer routing policy.', id: 'Kebijakan Geolocation routing dan kebijakan Multivalue Answer routing.' },
      { en: 'IP-based routing policy and Geoproximity routing policy.', id: 'Kebijakan IP-based routing dan kebijakan Geoproximity routing.' }
    ],
    answer: 0,
    why: {
      en: 'Route 53 Latency routing selects the AWS Region with the lowest measured network latency for each user, while Weighted routing distributes requests according to configured numeric weights such as 5 and 95 for canary or beta releases.',
      id: 'Route 53 Latency routing memilih AWS Region dengan latensi jaringan terendah bagi tiap pengguna, sedangkan Weighted routing membagi porsi trafik sesuai bobot angka seperti 5 dan 95 untuk uji beta atau canary.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'Simple routing does not measure regional latency, and Failover routing is active-passive rather than a 5%/95% traffic split.', id: 'Simple routing tidak mengukur latensi, dan Failover bersifat active-passive bukan pembagian 5%/95%.' },
      { en: 'Geolocation routes strictly by country or continent rather than fastest latency, and Multivalue Answer does not split exact 5%/95% weights.', id: 'Geolocation memilih berdasar negara/benua bukan latensi tercepat, dan Multivalue Answer tidak membagi bobot 5%/95%.' },
      { en: 'IP-based routes by client CIDR blocks and Geoproximity uses physical distance plus bias rather than measured latency and 5%/95% splits.', id: 'IP-based memakai blok CIDR klien dan Geoproximity memakai jarak geografis + bias, bukan latensi dan bobot 5%/95%.' }
    ],
    keywords: [
      ['fastest network response time', 'waktu respons jaringan tercepat', 'Route 53 Latency routing'],
      ['exactly 5% of traffic to a new checkout beta while keeping 95%', 'tepat 5% trafik ke beta checkout baru sementara 95%', 'Route 53 Weighted routing']
    ],
    tip: {
      en: 'Lowest-latency AWS Region -> Latency routing; percentage traffic split (5%/95%) -> Weighted routing.',
      id: 'Region paling cepat -> Latency routing; bagi persentase trafik (5%/95%) -> Weighted routing.'
    }
  },
  {
    id: 'soa-d5-12',
    domain: 5,
    task: '5.2',
    source: 'https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/routing-policy-geoproximity.html',
    q: {
      en: 'A media platform needs three distinct Route 53 routing policies in order: restrict licensed content strictly by user country or continent, gradually shift load from a busy Region to a neighboring Region using a geographic bias value, and send a partner ISP CIDR block (203.0.113.0/24) to a dedicated endpoint. Which policies match?',
      id: 'Sebuah platform media butuh tiga kebijakan routing Route 53 berbeda secara berurutan: membatasi konten berlisensi ketat berdasar negara atau benua pengguna, menggeser beban dari Region padat ke Region tetangga memakai nilai bias geografis, dan mengarahkan blok CIDR ISP mitra (203.0.113.0/24) ke endpoint khusus. Kebijakan mana yang sesuai?'
    },
    options: [
      { en: 'Latency, Simple, and Failover routing policies.', id: 'Kebijakan Latency, Simple, dan Failover routing.' },
      { en: 'Geolocation, Geoproximity, and IP-based routing policies.', id: 'Kebijakan Geolocation, Geoproximity, dan IP-based routing.' },
      { en: 'Weighted, Multivalue Answer, and Latency routing policies.', id: 'Kebijakan Weighted, Multivalue Answer, dan Latency routing.' },
      { en: 'Failover, IP-based, and Simple routing policies.', id: 'Kebijakan Failover, IP-based, dan Simple routing.' }
    ],
    answer: 1,
    why: {
      en: 'Geolocation routing maps users strictly by country, state, or continent for content licensing; Geoproximity routing uses physical proximity with an adjustable bias (-99 to +99) to expand or shrink a Region geographic reach; and IP-based routing maps specific client CIDR blocks directly to chosen endpoints.',
      id: 'Geolocation routing memilih endpoint berdasar negara/benua untuk lisensi konten; Geoproximity routing memakai kedekatan geografis dengan bias (-99 sampai +99) untuk menggeser cakupan Region; dan IP-based routing memetakan blok CIDR klien langsung ke endpoint pilihan.'
    },
    wrong: [
      { en: 'Latency, Simple, and Failover do not support country restrictions, geographic bias, or client CIDR matching.', id: 'Latency, Simple, dan Failover tidak mendukung pembatasan negara, bias geografis, atau pencocokan CIDR klien.' },
      { en: '', id: '' },
      { en: 'Weighted, Multivalue Answer, and Latency do not enforce country licensing or partner CIDR-based routing.', id: 'Weighted, Multivalue Answer, dan Latency tidak menegakkan lisensi negara atau routing berdasar blok CIDR.' },
      { en: 'Failover is active-passive and Simple routing cannot match specific client CIDR blocks.', id: 'Failover bersifat active-passive dan Simple routing tidak bisa mencocokkan blok CIDR klien.' }
    ],
    keywords: [
      ['strictly by user country or continent', 'ketat berdasar negara atau benua pengguna', 'Route 53 Geolocation routing'],
      ['using a geographic bias value', 'memakai nilai bias geografis', 'Route 53 Geoproximity routing'],
      ['partner ISP CIDR block', 'blok CIDR ISP mitra', 'Route 53 IP-based routing']
    ],
    tip: {
      en: 'Country/continent -> Geolocation; distance + bias -> Geoproximity; client CIDR block -> IP-based routing.',
      id: 'Negara/benua -> Geolocation; jarak + bias -> Geoproximity; blok CIDR klien -> IP-based routing.'
    }
  },
  {
    id: 'soa-d5-13',
    domain: 5,
    task: '5.2',
    source: 'https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/resource-record-sets-choosing-alias-non-alias.html',
    q: {
      en: 'An operations team wants Route 53 to return up to 8 healthy IP addresses randomly while automatically omitting any unhealthy target, and separately needs to point the zone apex (example.com) directly to an Application Load Balancer without breaking DNS standards. Which Route 53 features should they configure?',
      id: 'Tim operasi ingin Route 53 mengembalikan hingga 8 alamat IP sehat secara acak sambil otomatis mengecualikan target tidak sehat, dan secara terpisah perlu mengarahkan zone apex (example.com) langsung ke Application Load Balancer tanpa melanggar standar DNS. Fitur Route 53 mana yang harus dikonfigurasi?'
    },
    options: [
      { en: 'Simple routing with multiple IPs and a CNAME record at the zone apex.', id: 'Simple routing dengan banyak IP dan record CNAME pada zone apex.' },
      { en: 'Failover routing with health checks and an NS record pointing to the ALB.', id: 'Failover routing dengan health check dan record NS yang menunjuk ke ALB.' },
      { en: 'Multivalue Answer routing with health checks and an Alias A record at the apex.', id: 'Multivalue Answer routing dengan health check dan Alias A record pada apex.' },
      { en: 'Weighted routing with equal weights and a TXT record pointing to the ALB.', id: 'Weighted routing dengan bobot sama dan record TXT yang menunjuk ke ALB.' }
    ],
    answer: 2,
    why: {
      en: 'Route 53 Multivalue Answer routing returns up to 8 healthy records at random and filters out endpoints that fail health checks (unlike Simple routing). Because DNS RFC standards forbid CNAME records at the zone apex (example.com), a Route 53 Alias A/AAAA record is required to map the apex directly to an ALB.',
      id: 'Route 53 Multivalue Answer routing mengembalikan hingga 8 record sehat secara acak dan menyaring endpoint yang gagal health check (berbeda dari Simple routing). Karena standar DNS melarang CNAME di zone apex (example.com), Alias A/AAAA record wajib dipakai untuk menunjuk ke ALB.'
    },
    wrong: [
      { en: 'Simple routing cannot associate health checks with individual IPs, and DNS standards prohibit a CNAME record at the zone apex.', id: 'Simple routing tidak memfilter health check per IP, dan standar DNS melarang record CNAME pada zone apex.' },
      { en: 'Failover returns only the active primary or secondary rather than up to 8 healthy IPs, and NS records delegate DNS zones.', id: 'Failover hanya mengembalikan primary/secondary aktif bukan hingga 8 IP sehat, dan NS record untuk delegasi zona DNS.' },
      { en: '', id: '' },
      { en: 'Weighted routing returns one weighted record per query rather than up to 8 IPs at once, and TXT records hold text metadata rather than ALB routing.', id: 'Weighted routing mengembalikan satu record berbobot bukan 8 IP sekaligus, dan TXT record bukan target routing ALB.' }
    ],
    keywords: [
      ['return up to 8 healthy IP addresses randomly', 'mengembalikan hingga 8 alamat IP sehat secara acak', 'Route 53 Multivalue Answer routing'],
      ['point the zone apex (example.com) directly to an Application Load Balancer', 'mengarahkan zone apex (example.com) langsung ke Application Load Balancer', 'Route 53 Alias A/AAAA record (bukan CNAME)']
    ],
    tip: {
      en: 'Up to 8 healthy IPs -> Multivalue Answer; zone apex (example.com) to ALB/CloudFront -> Alias record (never CNAME).',
      id: 'Hingga 8 IP sehat -> Multivalue Answer; zone apex ke ALB/CloudFront -> Alias record (jangan CNAME).'
    }
  },
  {
    id: 'soa-d5-14',
    domain: 5,
    task: '5.2',
    source: 'https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/private-content-restricting-access-to-s3.html',
    q: {
      en: 'A CloudOps engineer hosts a static web frontend in a private Amazon S3 bucket encrypted with SSE-KMS behind Amazon CloudFront. Users must access files strictly through CloudFront, direct S3 bucket URLs must be rejected, and S3 Block Public Access must stay enabled. Which setup meets all requirements?',
      id: 'Seorang CloudOps engineer meng-host frontend web statis di bucket Amazon S3 privat terenkripsi SSE-KMS di belakang Amazon CloudFront. Pengguna hanya boleh mengakses file lewat CloudFront, URL S3 langsung harus ditolak, dan S3 Block Public Access wajib tetap aktif. Pengaturan mana yang memenuhi semua syarat?'
    },
    options: [
      { en: 'Use CloudFront Origin Access Identity (OAI) with S3 Block Public Access disabled.', id: 'Gunakan CloudFront Origin Access Identity (OAI) dengan S3 Block Public Access dimatikan.' },
      { en: 'Enable S3 static website hosting and filter direct requests with an S3 IP bucket policy.', id: 'Aktifkan S3 static website hosting lalu saring akses langsung dengan bucket policy IP S3.' },
      { en: 'Attach a Gateway VPC Endpoint to CloudFront so the S3 bucket only accepts VPC traffic.', id: 'Pasang Gateway VPC Endpoint ke CloudFront agar bucket S3 hanya menerima trafik VPC.' },
      { en: 'Configure CloudFront Origin Access Control (OAC) with a bucket policy scoped to SourceArn.', id: 'Konfigurasikan CloudFront Origin Access Control (OAC) dengan bucket policy berdasar SourceArn.' }
    ],
    answer: 3,
    why: {
      en: 'CloudFront Origin Access Control (OAC) is the modern AWS-recommended mechanism for private S3 origins. Unlike legacy OAI, OAC supports SSE-KMS encrypted buckets, keeps S3 Block Public Access enabled, and pairs with an S3 bucket policy allowing s3:GetObject only from cloudfront.amazonaws.com conditioned on your distribution AWS:SourceArn.',
      id: 'CloudFront Origin Access Control (OAC) adalah mekanisme modern rekomendasi AWS untuk origin S3 privat. Berbeda dari OAI lama, OAC mendukung bucket terenkripsi SSE-KMS, menjaga S3 Block Public Access tetap aktif, serta dipadukan dengan bucket policy yang membatasi akses ke AWS:SourceArn distribusi CloudFront.'
    },
    wrong: [
      { en: 'Legacy OAI does not support SSE-KMS encrypted S3 buckets natively, and disabling Block Public Access violates the security requirement.', id: 'OAI lama tidak mendukung bucket S3 terenkripsi SSE-KMS secara native, dan mematikan Block Public Access melanggar syarat keamanan.' },
      { en: 'S3 static website endpoints require public bucket access and do not integrate with OAC or SSE-KMS private signing.', id: 'Endpoint S3 static website membutuhkan akses bucket publik dan tidak mendukung penandatanganan privat OAC/SSE-KMS.' },
      { en: 'CloudFront edge locations do not run inside your VPC and cannot attach a Gateway VPC Endpoint.', id: 'Edge location CloudFront tidak berjalan di dalam VPC dan tidak bisa dipasangi Gateway VPC Endpoint.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['private Amazon S3 bucket encrypted with SSE-KMS behind Amazon CloudFront', 'bucket Amazon S3 privat terenkripsi SSE-KMS di belakang Amazon CloudFront', 'CloudFront Origin Access Control (OAC)'],
      ['S3 Block Public Access must stay enabled', 'S3 Block Public Access wajib tetap aktif', 'Bucket policy izinkan CloudFront dengan kondisi AWS:SourceArn']
    ],
    tip: {
      en: 'Private S3 bucket (including SSE-KMS) accessible only through CloudFront -> Origin Access Control (OAC) + SourceArn policy.',
      id: 'Bucket S3 privat (termasuk SSE-KMS) hanya lewat CloudFront -> Origin Access Control (OAC) + policy SourceArn.'
    }
  },
  {
    id: 'soa-d5-15',
    domain: 5,
    task: '5.2',
    source: 'https://docs.aws.amazon.com/global-accelerator/latest/dg/what-is-global-accelerator.html',
    q: {
      en: 'A multiplayer gaming platform uses custom non-HTTP UDP protocols across North America, Europe, and Asia. Players need low-jitter routing over the AWS global backbone, partners require two static IP addresses for firewall allowlists, and regional failover must occur in seconds without client DNS TTL delays. Which AWS service fits BEST?',
      id: 'Sebuah platform game multiplayer memakai protokol UDP non-HTTP kustom di Amerika Utara, Eropa, dan Asia. Pemain butuh routing rendah jitter di backbone global AWS, mitra meminta dua alamat IP statis untuk allowlist firewall, dan failover lintas Region harus terjadi dalam hitungan detik tanpa tertahan TTL DNS klien. Layanan AWS mana yang PALING cocok?'
    },
    options: [
      { en: 'AWS Global Accelerator providing fixed Anycast IPs and fast TCP/UDP rerouting.', id: 'AWS Global Accelerator yang menyediakan IP Anycast statis dan failover TCP/UDP cepat.' },
      { en: 'Amazon CloudFront caching UDP traffic across global Edge Locations.', id: 'Amazon CloudFront yang meng-cache trafik UDP di seluruh Edge Locations global.' },
      { en: 'Amazon Route 53 Latency routing paired with regional Network Load Balancers.', id: 'Amazon Route 53 Latency routing yang dipasangkan dengan Network Load Balancer regional.' },
      { en: 'Amazon S3 Transfer Acceleration paired with regional Elastic IP addresses.', id: 'Amazon S3 Transfer Acceleration yang dipasangkan dengan alamat Elastic IP regional.' }
    ],
    answer: 0,
    why: {
      en: 'AWS Global Accelerator provides two static global Anycast IP addresses, routes non-HTTP TCP and UDP traffic over the private AWS global backbone from the nearest edge point of presence, and performs rapid health-checked regional failover independent of client DNS TTL caching.',
      id: 'AWS Global Accelerator menyediakan dua alamat IP Anycast statis global, merutekan trafik TCP dan UDP non-HTTP di backbone privat AWS dari edge terdekat, serta menjalankan failover regional cepat tanpa tergantung cache TTL DNS klien.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'CloudFront is an HTTP/HTTPS content delivery network and does not route arbitrary non-HTTP UDP gaming protocols or give two static Anycast IPs.', id: 'CloudFront adalah CDN HTTP/HTTPS dan tidak merutekan protokol UDP non-HTTP kustom atau memberi dua IP Anycast statis.' },
      { en: 'Route 53 Latency routing relies on DNS resolution and client TTL caching, and NLBs provide per-AZ IPs per Region rather than two global static IPs.', id: 'Route 53 Latency routing bergantung pada cache TTL DNS klien dan NLB memberi IP per AZ per Region, bukan dua IP statis global.' },
      { en: 'S3 Transfer Acceleration only accelerates HTTP transfers to Amazon S3 buckets, not UDP multiplayer game servers.', id: 'S3 Transfer Acceleration hanya mempercepat transfer HTTP ke bucket S3, bukan server game UDP.' }
    ],
    keywords: [
      ['custom non-HTTP UDP protocols', 'protokol UDP non-HTTP kustom', 'AWS Global Accelerator (bukan CloudFront)'],
      ['two static IP addresses', 'dua alamat IP statis', 'Global Accelerator memberi 2 IP Anycast statis + failover bebas DNS TTL']
    ],
    tip: {
      en: 'Two static global Anycast IPs + non-HTTP TCP/UDP + instant failover without DNS TTL lag -> AWS Global Accelerator.',
      id: 'Dua IP Anycast statis global + TCP/UDP non-HTTP + failover cepat tanpa jeda DNS TTL -> AWS Global Accelerator.'
    }
  },
  {
    id: 'soa-d5-16',
    domain: 5,
    task: '5.3',
    source: 'https://docs.aws.amazon.com/vpc/latest/reachability/what-is-reachability-analyzer.html',
    q: {
      en: 'An EC2 instance in VPC-A cannot connect over TCP port 5432 to an Amazon RDS instance in VPC-B linked through AWS Transit Gateway. The CloudOps engineer wants an AWS diagnostic tool that statically analyzes route tables, security groups, NACLs, and Transit Gateway attachments to pinpoint the exact blocking component without sending live packets. Which tool should they run?',
      id: 'Sebuah instance EC2 di VPC-A tidak bisa terhubung lewat port TCP 5432 ke Amazon RDS di VPC-B yang tersambung melalui AWS Transit Gateway. CloudOps engineer butuh alat diagnostik AWS yang menganalisis route table, security group, NACL, dan attachment Transit Gateway secara statis untuk menunjuk komponen pemblokirnya tanpa mengirim paket nyata. Alat mana yang harus dijalankan?'
    },
    options: [
      { en: 'Amazon VPC Flow Logs queried with Amazon Athena.', id: 'Amazon VPC Flow Logs yang dikueri memakai Amazon Athena.' },
      { en: 'Amazon VPC Reachability Analyzer.', id: 'Amazon VPC Reachability Analyzer.' },
      { en: 'Amazon CloudWatch Network Flow Monitor.', id: 'Amazon CloudWatch Network Flow Monitor.' },
      { en: 'Amazon VPC Traffic Mirroring to an analyzer EC2 host.', id: 'Amazon VPC Traffic Mirroring ke host EC2 penganalisis.' }
    ],
    answer: 1,
    why: {
      en: 'Amazon VPC Reachability Analyzer performs static configuration modeling between a source and destination across VPCs, Transit Gateways, and VPC peering without transmitting live packets, directly identifying the exact blocking security group, NACL, or route table rule.',
      id: 'Amazon VPC Reachability Analyzer memodelkan konfigurasi jaringan secara statis antara sumber dan tujuan lintas VPC, Transit Gateway, dan VPC peering tanpa mengirim paket nyata, lalu langsung menunjuk aturan security group, NACL, atau route table yang memblokir.'
    },
    wrong: [
      { en: 'VPC Flow Logs record live packet ACCEPT/REJECT metadata after traffic is sent, without identifying which specific SG, NACL, or TGW route blocked it.', id: 'VPC Flow Logs butuh paket nyata dan hanya mencatat ACCEPT/REJECT tanpa menunjuk aturan SG, NACL, atau rute TGW spesifik.' },
      { en: '', id: '' },
      { en: 'Network Flow Monitor measures live TCP network performance via agents on running hosts rather than statically modeling blocked VPC paths.', id: 'Network Flow Monitor mengukur performa TCP live lewat agen di host, bukan memodelkan jalur konfigurasi VPC yang terblokir.' },
      { en: 'VPC Traffic Mirroring copies live network packets to an appliance rather than statically identifying blocking rules without sending packets.', id: 'VPC Traffic Mirroring menyalin paket jaringan live ke appliance, bukan analisis statis tanpa paket.' }
    ],
    keywords: [
      ['statically analyzes route tables, security groups, NACLs, and Transit Gateway', 'menganalisis route table, security group, NACL, dan attachment Transit Gateway secara statis', 'Amazon VPC Reachability Analyzer'],
      ['without sending live packets', 'tanpa mengirim paket nyata', 'Reachability Analyzer menunjuk langsung komponen pemblokir']
    ],
    tip: {
      en: 'Find exact blocking SG, NACL, or route across VPC/TGW without sending live packets -> VPC Reachability Analyzer.',
      id: 'Cari SG, NACL, atau rute pemblokir lintas VPC/TGW tanpa mengirim paket nyata -> VPC Reachability Analyzer.'
    }
  },
  {
    id: 'soa-d5-17',
    domain: 5,
    task: '5.3',
    source: 'https://docs.aws.amazon.com/vpc/latest/userguide/flow-logs.html',
    q: {
      en: 'A security engineer investigates suspected data exfiltration from an EC2 instance and enables VPC Flow Logs expecting to view HTTP headers and transferred file contents. What does VPC Flow Logs actually capture, and which AWS feature is needed for full packet payload inspection?',
      id: 'Seorang security engineer menyelidiki dugaan pencurian data dari instance EC2 dan mengaktifkan VPC Flow Logs dengan harapan bisa melihat HTTP header serta isi file yang dikirim. Apa yang sebenarnya direkam VPC Flow Logs, dan fitur AWS mana yang dibutuhkan untuk inspeksi isi payload paket penuh?'
    },
    options: [
      { en: 'Flow Logs capture full unencrypted HTTP headers; enable CloudWatch Logs Insights for TLS payloads.', id: 'Flow Logs merekam penuh HTTP header tak terenkripsi; aktifkan CloudWatch Logs Insights untuk payload TLS.' },
      { en: 'Flow Logs capture DNS domain names and IAM principals; enable Route 53 Query Logging for payloads.', id: 'Flow Logs merekam nama domain DNS dan principal IAM; aktifkan Route 53 Query Logging untuk payload.' },
      { en: 'Flow Logs capture IP/port/action metadata only; use VPC Traffic Mirroring or Network Firewall for payloads.', id: 'Flow Logs hanya merekam metadata IP/port/aksi; pakai VPC Traffic Mirroring atau Network Firewall untuk payload.' },
      { en: 'Flow Logs capture packet payloads on ENI level only; switch Flow Logs from VPC level to ENI level.', id: 'Flow Logs merekam payload paket hanya di level ENI; pindahkan Flow Logs dari level VPC ke level ENI.' }
    ],
    answer: 2,
    why: {
      en: 'VPC Flow Logs record network flow metadata (source/destination IP, ports, protocol, packet/byte counts, and ACCEPT/REJECT) at the VPC, subnet, or ENI level and never capture packet contents or HTTP headers. Inspecting actual packet payloads requires VPC Traffic Mirroring or AWS Network Firewall.',
      id: 'VPC Flow Logs hanya merekam metadata aliran IP (IP sumber/tujuan, port, protokol, jumlah paket/byte, dan ACCEPT/REJECT) di level VPC, subnet, maupun ENI dan tidak pernah merekam isi paket. Untuk memeriksa isi payload paket dibutuhkan VPC Traffic Mirroring atau AWS Network Firewall.'
    },
    wrong: [
      { en: 'VPC Flow Logs never capture HTTP headers or file contents, and CloudWatch Logs Insights cannot decrypt TLS packet payloads.', id: 'VPC Flow Logs tidak pernah menangkap HTTP header atau isi file, dan Logs Insights tidak bisa mendekripsi payload TLS.' },
      { en: 'VPC Flow Logs do not record queried DNS domain names or IAM principals, and Route 53 Query Logging logs DNS queries rather than packet payloads.', id: 'VPC Flow Logs tidak merekam nama domain DNS atau IAM principal, dan Route 53 Query Logging hanya mencatat kueri DNS.' },
      { en: '', id: '' },
      { en: 'Whether configured at the VPC, subnet, or ENI level, VPC Flow Logs record metadata only and never packet payloads.', id: 'Baik di level VPC, subnet, maupun ENI, VPC Flow Logs tetap hanya merekam metadata tanpa isi payload paket.' }
    ],
    keywords: [
      ['enables VPC Flow Logs', 'mengaktifkan VPC Flow Logs', 'Hanya merekam metadata IP, port, dan ACCEPT/REJECT'],
      ['full packet payload inspection', 'inspeksi isi payload paket penuh', 'Gunakan VPC Traffic Mirroring atau AWS Network Firewall']
    ],
    tip: {
      en: 'VPC Flow Logs = IP/port/ACCEPT-REJECT metadata only, never packet contents (payloads -> Traffic Mirroring / Network Firewall).',
      id: 'VPC Flow Logs = hanya metadata IP/port/ACCEPT-REJECT, bukan isi paket (payload -> Traffic Mirroring / Network Firewall).'
    }
  },
  {
    id: 'soa-d5-18',
    domain: 5,
    task: '5.3',
    source: 'https://docs.aws.amazon.com/vpc/latest/userguide/vpc-network-acls.html',
    q: {
      en: 'A CloudOps engineer attaches a custom Network ACL to a public web subnet with Inbound rule 100 allowing TCP 443 from 0.0.0.0/0 and Outbound rule 100 allowing TCP 443 to 0.0.0.0/0. Users immediately lose HTTPS access, and VPC Flow Logs show inbound ACCEPT on port 443 followed by outbound REJECT on high random ports. What fixes the outage?',
      id: 'Seorang CloudOps engineer memasang Network ACL kustom di public web subnet dengan aturan Inbound 100 mengizinkan TCP 443 dari 0.0.0.0/0 dan Outbound 100 mengizinkan TCP 443 ke 0.0.0.0/0. Pengguna langsung gagal mengakses HTTPS, dan VPC Flow Logs menampilkan inbound ACCEPT di port 443 diikuti outbound REJECT di port tinggi acak. Apa perbaikannya?'
    },
    options: [
      { en: 'Add an inbound rule to the EC2 security group allowing TCP port 80 from 0.0.0.0/0.', id: 'Tambahkan aturan inbound di security group EC2 yang mengizinkan TCP port 80 dari 0.0.0.0/0.' },
      { en: 'Add an inbound NACL rule 110 allowing TCP ephemeral ports 1024-65535 from 0.0.0.0/0.', id: 'Tambahkan aturan inbound NACL 110 yang mengizinkan TCP ephemeral ports 1024-65535 dari 0.0.0.0/0.' },
      { en: 'Change Outbound NACL rule 100 priority number from 100 to 50 for TCP port 443.', id: 'Ubah nomor prioritas aturan Outbound NACL 100 menjadi 50 untuk TCP port 443.' },
      { en: 'Add an outbound NACL rule allowing TCP ephemeral ports 1024-65535 to 0.0.0.0/0.', id: 'Tambahkan aturan outbound NACL yang mengizinkan TCP ephemeral ports 1024-65535 ke 0.0.0.0/0.' }
    ],
    answer: 3,
    why: {
      en: 'Network ACLs are stateless, so outbound return packets from the HTTPS web server travel to each client browser random ephemeral destination port (1024-65535), not port 443. Allowing outbound TCP 1024-65535 to 0.0.0.0/0 stops the outbound REJECT entries and restores HTTPS access.',
      id: 'Network ACL bersifat stateless sehingga paket balasan keluar dari web server HTTPS menuju port tujuan ephemeral acak di browser klien (1024-65535), bukan port 443. Mengizinkan outbound TCP 1024-65535 ke 0.0.0.0/0 menghilangkan outbound REJECT dan memulihkan akses HTTPS.'
    },
    wrong: [
      { en: 'Flow Logs confirm inbound port 443 already reached the server; the drops occur on outbound return packets at the stateless NACL.', id: 'Flow Logs memastikan inbound port 443 sudah lolos; paket jatuh pada respons keluar di NACL stateless.' },
      { en: 'Clients connect inbound to port 443 (already allowed); the blocked packets are outbound return responses to client ephemeral ports.', id: 'Klien masuk lewat port 443 (sudah diizinkan); paket yang ditolak adalah respons keluar menuju ephemeral ports klien.' },
      { en: 'Changing rule 100 to 50 still permits only outbound port 443 and continues rejecting return traffic on ports 1024-65535.', id: 'Mengubah nomor aturan 100 menjadi 50 tetap hanya mengizinkan outbound port 443 dan terus menolak port 1024-65535.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['custom Network ACL', 'Network ACL kustom', 'NACL bersifat stateless -> return traffic wajib diizinkan'],
      ['outbound REJECT on high random ports', 'outbound REJECT di port tinggi acak', 'Tambahkan aturan outbound TCP ephemeral ports 1024-65535']
    ],
    tip: {
      en: 'Custom NACL allows inbound 443 but Flow Logs show outbound REJECT on high ports -> allow outbound ephemeral ports 1024-65535.',
      id: 'NACL izinkan inbound 443 tapi Flow Logs tampilkan outbound REJECT di port tinggi -> izinkan outbound ephemeral ports 1024-65535.'
    }
  },
  {
    id: 'soa-d5-19',
    domain: 5,
    task: '5.3',
    source: 'https://docs.aws.amazon.com/elasticloadbalancing/latest/application/load-balancer-access-logs.html',
    q: {
      en: 'Users report intermittent HTTP 502 Bad Gateway and 504 Gateway Timeout errors on an app behind an Application Load Balancer. The CloudOps engineer needs to identify which backend EC2 target IP, request path, and backend processing time produced each 502 or 504 response. Which log should the engineer enable and query with Amazon Athena?',
      id: 'Pengguna melaporkan error HTTP 502 Bad Gateway dan 504 Gateway Timeout secara berkala pada aplikasi di belakang Application Load Balancer. CloudOps engineer perlu mengetahui IP target EC2 backend mana, path request mana, dan waktu proses backend berapa yang memicu setiap 502 atau 504. Log mana yang harus diaktifkan dan dikueri dengan Amazon Athena?'
    },
    options: [
      { en: 'ALB Access Logs delivered to Amazon S3.', id: 'ALB Access Logs yang dikirim ke Amazon S3.' },
      { en: 'Amazon VPC Flow Logs delivered to Amazon S3.', id: 'Amazon VPC Flow Logs yang dikirim ke Amazon S3.' },
      { en: 'AWS WAF web ACL logs delivered to Amazon S3.', id: 'Log web ACL AWS WAF yang dikirim ke Amazon S3.' },
      { en: 'AWS CloudTrail management logs delivered to Amazon S3.', id: 'Log manajemen AWS CloudTrail yang dikirim ke Amazon S3.' }
    ],
    answer: 0,
    why: {
      en: 'ALB Access Logs deliver per-request HTTP records to Amazon S3 capturing client IP, request URL, target:port, elb_status_code, target_status_code, and target_processing_time, letting Athena pinpoint which backend EC2 target caused each 502 or 504 error.',
      id: 'ALB Access Logs mengirim catatan per-request HTTP ke Amazon S3 lengkap dengan IP klien, URL, target:port, elb_status_code, target_status_code, dan target_processing_time sehingga Athena langsung menemukan target EC2 pemicu 502/504.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'VPC Flow Logs record Layer 3/4 IP and port metadata only, without HTTP URLs, 502/504 status codes, or backend processing times.', id: 'VPC Flow Logs hanya mencatat metadata IP/port Layer 3/4 tanpa URL HTTP, status 502/504, atau waktu proses backend.' },
      { en: 'AWS WAF logs inspect matched web ACL rules on incoming requests and do not report ALB backend target IPs or target processing latency.', id: 'Log AWS WAF mencatat kecocokan aturan web ACL dan tidak melaporkan IP target backend atau waktu proses target ALB.' },
      { en: 'CloudTrail records AWS control-plane API calls such as ModifyListener rather than end-user HTTP 502/504 traffic.', id: 'CloudTrail mencatat panggilan API manajemen AWS, bukan trafik HTTP 502/504 pengguna akhir.' }
    ],
    keywords: [
      ['HTTP 502 Bad Gateway and 504 Gateway Timeout', 'HTTP 502 Bad Gateway dan 504 Gateway Timeout', 'Aktifkan ALB Access Logs ke S3'],
      ['backend EC2 target IP, request path, and backend processing time', 'IP target EC2 backend mana, path request mana, dan waktu proses backend', 'Kueri field target:port dan target_processing_time di Athena']
    ],
    tip: {
      en: 'Troubleshoot ALB 502/504, backend target IP, URL, and target processing time -> ALB Access Logs in S3 + Athena.',
      id: 'Troubleshoot error ALB 502/504, IP target backend, URL, dan waktu proses -> ALB Access Logs di S3 + Athena.'
    }
  },
  {
    id: 'soa-d5-20',
    domain: 5,
    task: '5.3',
    source: 'https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/controlling-the-cache-key.html',
    q: {
      en: 'A CloudFront distribution in front of an ALB shows a 4% Cache Hit Ratio because its Cache Policy adds all headers, cookies, and query strings to the Cache Key. The backend ALB varies content only by the currency query string and reads the User-Agent header strictly for analytics without changing cached output. How should the engineer raise the hit ratio?',
      id: 'Sebuah distribusi CloudFront di depan ALB hanya mencatat Cache Hit Ratio 4% karena Cache Policy memasukkan semua header, cookie, dan query string ke Cache Key. Origin hanya membedakan konten dari query string currency, sedangkan header User-Agent cuma untuk analitik tanpa mengubah isi cache. Bagaimana cara menaikkan hit ratio?'
    },
    options: [
      { en: 'Schedule a CloudFront wildcard invalidation every 5 minutes and raise the default TTL.', id: 'Jadwalkan CloudFront wildcard invalidation tiap 5 menit dan naikkan default TTL.' },
      { en: 'Include only currency in the Cache Policy and forward User-Agent in an Origin Request Policy.', id: 'Sertakan hanya currency di Cache Policy dan teruskan User-Agent lewat Origin Request Policy.' },
      { en: 'Include both currency and User-Agent in the Cache Policy while removing all cookies.', id: 'Sertakan currency dan User-Agent di Cache Policy sambil menghapus semua cookie.' },
      { en: 'Set Minimum TTL and Default TTL to 0 seconds so CloudFront revalidates headers dynamically.', id: 'Atur Minimum TTL dan Default TTL ke 0 detik agar CloudFront memvalidasi header secara dinamis.' }
    ],
    answer: 1,
    why: {
      en: 'Unneeded headers, cookies, and query strings in the CloudFront Cache Key fragment cached objects and drive Cache Misses. Limiting the Cache Policy to only the currency query string maximizes cache hits, while an Origin Request Policy forwards User-Agent to the origin for analytics without adding it to the Cache Key.',
      id: 'Header, cookie, dan query string yang tidak perlu di Cache Key memecah cache dan memicu Cache Miss. Membatasi Cache Policy hanya pada query string currency memaksimalkan cache hit, sedangkan Origin Request Policy tetap meneruskan User-Agent ke origin untuk analitik tanpa memecah Cache Key.'
    },
    wrong: [
      { en: 'Running wildcard invalidations every 5 minutes purges cached objects repeatedly and lowers the Cache Hit Ratio further.', id: 'Menjalankan wildcard invalidation tiap 5 menit terus menghapus cache dan makin menurunkan Cache Hit Ratio.' },
      { en: '', id: '' },
      { en: 'Keeping User-Agent in the Cache Key still fragments cached objects across thousands of distinct browser strings.', id: 'Menyimpan User-Agent di Cache Key tetap memecah cache karena ribuan variasi string browser pengguna.' },
      { en: 'Setting TTL to 0 seconds disables edge caching and sends every request back to the ALB origin.', id: 'Menyetel TTL ke 0 detik mematikan caching edge sehingga semua request langsung menghantam ALB origin.' }
    ],
    keywords: [
      ['4% Cache Hit Ratio', 'Cache Hit Ratio 4%', 'Pangkas Cache Key di CloudFront Cache Policy'],
      ['reads the User-Agent header strictly for analytics without changing cached output', 'header User-Agent cuma untuk analitik tanpa mengubah isi cache', 'Pindahkan User-Agent ke Origin Request Policy']
    ],
    tip: {
      en: 'Low CloudFront Cache Hit Ratio -> trim Cache Policy to varying fields only; pass analytics-only headers via Origin Request Policy.',
      id: 'Cache Hit Ratio CloudFront rendah -> sisakan pembeda konten saja di Cache Policy; header analitik taruh di Origin Request Policy.'
    }
  },
  {
    id: 'soa-d5-21',
    domain: 5,
    task: '5.3',
    source: 'https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/Invalidation.html',
    q: {
      en: 'A marketing team overwrites promo-banner.jpg in Amazon S3 behind CloudFront, yet visitors keep seeing the old image under a 24-hour TTL. The team needs an immediate one-time fix today and a long-term release practice that avoids recurring invalidation charges and edge propagation waits. What should the CloudOps engineer recommend?',
      id: 'Tim marketing menimpa promo-banner.jpg di Amazon S3 di belakang CloudFront, tetapi pengunjung tetap melihat gambar lama karena TTL 24 jam. Tim butuh perbaikan cepat satu kali hari ini sekaligus praktik rilis jangka panjang yang menghindari biaya invalidation berulang dan jeda propagasi edge. Apa rekomendasi CloudOps engineer?'
    },
    options: [
      { en: 'Lower the distribution TTL to 0 seconds today and keep 0-second TTLs for all future images.', id: 'Turunkan TTL distribusi ke 0 detik hari ini dan pertahankan TTL 0 detik untuk semua gambar.' },
      { en: 'Run a wildcard invalidation for /* today and schedule automated wildcard invalidations on every S3 upload.', id: 'Jalankan wildcard invalidation /* hari ini dan jadwalkan wildcard invalidation otomatis di tiap unggahan S3.' },
      { en: 'Run a targeted single-path invalidation today and adopt versioned object filenames long term.', id: 'Jalankan invalidation spesifik untuk /promo-banner.jpg hari ini dan pakai nama file berversi jangka panjang.' },
      { en: 'Turn off S3 Versioning today and recreate the CloudFront distribution on every major campaign update.', id: 'Matikan S3 Versioning hari ini dan buat ulang distribusi CloudFront pada tiap pembaruan kampanye besar.' }
    ],
    answer: 2,
    why: {
      en: 'A targeted CloudFront invalidation for /promo-banner.jpg clears the stale cached object immediately for the urgent overwrite. Long term, versioned filenames (such as promo-banner-v2.jpg or content hashes) serve updated assets immediately without recurring invalidation costs while preserving long TTLs and high cache hit ratios.',
      id: 'CloudFront invalidation spesifik untuk /promo-banner.jpg langsung membersihkan file basi untuk perbaikan darurat hari ini. Untuk jangka panjang, penamaan file berversi (misalnya promo-banner-v2.jpg) langsung menyajikan aset baru tanpa biaya invalidation berulang sambil tetap mempertahankan TTL panjang.'
    },
    wrong: [
      { en: 'Setting TTL to 0 seconds permanently disables edge caching, hurting global latency and increasing S3 origin load.', id: 'Menyetel TTL 0 detik secara permanen mematikan cache edge, memperlambat akses global, dan menaikkan beban origin S3.' },
      { en: 'Wildcard invalidations on every upload purge unrelated cached assets, hurt cache hit ratios, and incur recurring invalidation charges.', id: 'Wildcard invalidation di tiap unggahan menghapus aset cache lain, menurunkan hit ratio, dan menimbulkan biaya invalidation berulang.' },
      { en: '', id: '' },
      { en: 'S3 Versioning does not clear CloudFront edge caches, and recreating a CloudFront distribution causes downtime and DNS delays.', id: 'S3 Versioning tidak menghapus cache CloudFront, dan membuat ulang distribusi memicu downtime serta jeda DNS.' }
    ],
    keywords: [
      ['immediate one-time fix today', 'perbaikan cepat satu kali hari ini', 'Targeted CloudFront invalidation (/promo-banner.jpg)'],
      ['avoids recurring invalidation charges and edge propagation waits', 'menghindari biaya invalidation berulang dan jeda propagasi edge', 'Gunakan versioned object filenames jangka panjang']
    ],
    tip: {
      en: 'Stale CloudFront asset: urgent fix -> targeted invalidation; long-term best practice -> versioned object filenames.',
      id: 'Aset basi di CloudFront: perbaikan darurat -> targeted invalidation; jangka panjang -> nama file berversi.'
    }
  },
  {
    id: 'soa-d5-22',
    domain: 5,
    task: '5.3',
    source: 'https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/what-is-network-monitor.html',
    q: {
      en: 'A global SaaS company faces two network troubleshooting problems in order: hybrid users over AWS Site-to-Site VPN and Direct Connect suffer intermittent packet loss and high round-trip time, and external browser users in one country report slow loads even though origin metrics look healthy. Which two CloudWatch network monitoring services address these issues?',
      id: 'Sebuah perusahaan SaaS global menghadapi dua masalah jaringan secara berurutan: pengguna hybrid lewat AWS Site-to-Site VPN dan Direct Connect mengalami packet loss intermiten dan round-trip time tinggi, sementara pengguna internet publik di satu negara melaporkan akses lambat padahal metrik origin sehat. Dua layanan monitoring jaringan CloudWatch mana yang menangani keduanya?'
    },
    options: [
      { en: 'CloudWatch Synthetics canaries and CloudWatch RUM.', id: 'CloudWatch Synthetics canaries dan CloudWatch RUM.' },
      { en: 'CloudWatch Network Flow Monitor and VPC Flow Logs.', id: 'CloudWatch Network Flow Monitor dan VPC Flow Logs.' },
      { en: 'VPC Reachability Analyzer and CloudWatch Container Insights.', id: 'VPC Reachability Analyzer dan CloudWatch Container Insights.' },
      { en: 'CloudWatch Network Monitor and CloudWatch Internet Monitor.', id: 'CloudWatch Network Monitor dan CloudWatch Internet Monitor.' }
    ],
    answer: 3,
    why: {
      en: 'Amazon CloudWatch Network Monitor (referred to as Network Synthetic Monitor in current CloudWatch documentation) monitors packet loss and round-trip time across hybrid Site-to-Site VPN and Direct Connect paths without OS agents. Amazon CloudWatch Internet Monitor tracks global public internet and local ISP availability and latency between end users and AWS workloads.',
      id: 'Amazon CloudWatch Network Monitor (kini disebut Network Synthetic Monitor di dokumentasi CloudWatch terbaru) memantau packet loss dan round-trip time pada jalur hybrid VPN dan Direct Connect tanpa agen OS. Amazon CloudWatch Internet Monitor memantau ketersediaan dan latensi internet publik serta ISP lokal antara pengguna global dan workload AWS.'
    },
    wrong: [
      { en: 'Synthetics probes HTTP endpoints and RUM measures browser UX; neither provides native hybrid VPN/Direct Connect probes or global AWS ISP weather maps.', id: 'Synthetics menguji endpoint HTTP dan RUM mengukur pengalaman browser; keduanya tidak memantau jalur hybrid VPN/DX atau peta gangguan ISP global.' },
      { en: 'Network Flow Monitor uses agents for EC2/EKS intra-AWS TCP flows and VPC Flow Logs record IP metadata; neither diagnoses global ISP outages.', id: 'Network Flow Monitor memakai agen untuk aliran TCP EC2/EKS di AWS dan VPC Flow Logs hanya metadata IP; keduanya tidak mendiagnosis gangguan ISP global.' },
      { en: 'Reachability Analyzer checks static VPC paths and Container Insights monitors ECS/EKS containers rather than hybrid RTT or ISP performance.', id: 'Reachability Analyzer mengecek jalur konfigurasi statis dan Container Insights memantau kontainer, bukan RTT hybrid atau performa ISP.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['Site-to-Site VPN and Direct Connect suffer intermittent packet loss and high round-trip time', 'AWS Site-to-Site VPN dan Direct Connect mengalami packet loss intermiten dan round-trip time tinggi', 'CloudWatch Network Monitor (kini Network Synthetic Monitor)'],
      ['external browser users in one country report slow loads', 'pengguna internet publik di satu negara melaporkan akses lambat', 'CloudWatch Internet Monitor']
    ],
    tip: {
      en: 'Hybrid VPN/DX packet loss & RTT -> CloudWatch Network Monitor (Network Synthetic Monitor); public ISP issues -> Internet Monitor.',
      id: 'Packet loss & RTT hybrid VPN/DX -> CloudWatch Network Monitor (Network Synthetic Monitor); gangguan ISP publik -> Internet Monitor.'
    }
  },

  // ===================== ADDITIONAL SINGLE-ANSWER GAP QUESTIONS (soa-g01 .. soa-g12) =====================
  {
    id: 'soa-g01',
    domain: 1,
    task: '1.2',
    source: 'https://kiro.dev/docs/',
    q: {
      en: 'A CloudOps team maintains dozens of Python remediation scripts and Infrastructure as Code templates used during incident response. Engineers want an agentic AI IDE from AWS that applies spec-driven workflows to draft remediation code, generate automated tests, and assist with operational code reviews. Which AWS offering fits BEST?',
      id: 'Sebuah tim CloudOps merawat puluhan skrip remediasi Python dan template Infrastructure as Code untuk respons insiden. Engineer menginginkan IDE AI agentic dari AWS yang memakai alur berbasis spesifikasi untuk menyusun kode remediasi, membuat tes otomatis, dan membantu code review operasional. Layanan AWS mana yang PALING cocok?'
    },
    options: [
      { en: 'Kiro.', id: 'Kiro.' },
      { en: 'AWS DevOps Agent.', id: 'AWS DevOps Agent.' },
      { en: 'AWS CloudShell.', id: 'AWS CloudShell.' },
      { en: 'AWS Infrastructure Composer.', id: 'AWS Infrastructure Composer.' }
    ],
    answer: 0,
    why: {
      en: 'Kiro is the agentic AI IDE from AWS designed around spec-driven development, helping engineers draft and refine operational automation scripts, Infrastructure as Code, automated tests, and code reviews.',
      id: 'Kiro adalah IDE AI agentic dari AWS dengan pendekatan spec-driven development yang membantu engineer menyusun dan merapikan skrip otomasi operasional, Infrastructure as Code, tes otomatis, serta code review.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'AWS DevOps Agent investigates incidents and recommends mitigations. It is not an IDE for writing code from specifications.', id: 'AWS DevOps Agent menyelidiki insiden dan menyarankan mitigasi, bukan IDE untuk menulis kode dari spesifikasi.' },
      { en: 'CloudShell is a browser-based shell with the AWS CLI preinstalled. It has no spec-driven AI workflow.', id: 'CloudShell adalah shell di browser dengan AWS CLI siap pakai, tanpa alur AI berbasis spesifikasi.' },
      { en: 'Infrastructure Composer designs CloudFormation templates visually. It does not write Python scripts, tests, and code reviews from specifications.', id: 'Infrastructure Composer merancang template CloudFormation secara visual, bukan menyusun skrip Python, tes, dan code review dari spesifikasi.' }
    ],
    keywords: [
      ['agentic AI IDE from AWS', 'IDE AI agentic dari AWS', 'Kapabilitas tingkat tinggi Kiro'],
      ['spec-driven workflows to draft remediation code', 'alur berbasis spesifikasi untuk menyusun kode remediasi', 'Gunakan Kiro untuk skrip & IaC operasional']
    ],
    tip: {
      en: 'AWS agentic IDE for spec-driven development, tests, and remediation scripts -> Kiro.',
      id: 'IDE AI agentic AWS untuk pengembangan berbasis spesifikasi, tes, dan skrip remediasi -> Kiro.'
    }
  },
  {
    id: 'soa-g02',
    domain: 1,
    task: '1.2',
    source: 'https://docs.aws.amazon.com/health/latest/ug/cloudwatch-events-health.html',
    q: {
      en: 'An enterprise operates 40 AWS accounts in AWS Organizations. An EC2 instance running a critical queue worker stopped during an AWS scheduled hardware retirement because operators missed the notice. The team wants centralized tracking of upcoming AWS maintenance events across all 40 accounts and automatic alerting before retirement dates. Which setup meets both needs?',
      id: 'Sebuah perusahaan menjalankan 40 akun AWS di AWS Organizations. Satu instance EC2 worker antrean kritis berhenti saat AWS scheduled hardware retirement karena operator melewatkan pemberitahuannya. Tim butuh pemantauan terpusat untuk jadwal pemeliharaan AWS di ke-40 akun sekaligus alert otomatis sebelum tanggal retirement. Pengaturan mana yang memenuhi keduanya?'
    },
    options: [
      { en: 'Enable AWS CloudTrail Insights across all 40 accounts to detect scheduled EC2 retirements.', id: 'Aktifkan AWS CloudTrail Insights di ke-40 akun untuk mendeteksi jadwal retirement EC2.' },
      { en: 'Enable AWS Health Dashboard organizational view and route health events via EventBridge to SNS.', id: 'Aktifkan organizational view AWS Health Dashboard lalu rutekan event lewat EventBridge ke SNS.' },
      { en: 'Configure AWS Trusted Advisor weekly email digests for upcoming maintenance events.', id: 'Konfigurasikan ringkasan email mingguan AWS Trusted Advisor untuk event pemeliharaan mendatang.' },
      { en: 'Create CloudWatch EC2 StatusCheckFailed alarms in each account to predict future retirements.', id: 'Buat alarm CloudWatch StatusCheckFailed EC2 di tiap akun untuk memprediksi retirement mendatang.' }
    ],
    answer: 1,
    why: {
      en: 'AWS Health Dashboard organizational view aggregates personalized service health and scheduled maintenance events (such as EC2 instance retirements) across every account in AWS Organizations. Routing AWS Health events through Amazon EventBridge to Amazon SNS or SSM Automation delivers instant proactive alerts and optional automated replacement.',
      id: 'Organizational view di AWS Health Dashboard mengumpulkan semua event kesehatan layanan dan jadwal pemeliharaan (seperti EC2 retirement) di seluruh akun AWS Organizations. Merutekan event AWS Health lewat Amazon EventBridge ke SNS atau SSM Automation memberi alert proaktif otomatis.'
    },
    wrong: [
      { en: 'CloudTrail Insights flags unusual API management call spikes rather than upcoming AWS scheduled hardware retirements.', id: 'CloudTrail Insights mendeteksi lonjakan panggilan API tak biasa, bukan jadwal hardware retirement dari AWS.' },
      { en: '', id: '' },
      { en: 'Trusted Advisor evaluates account configuration best practices rather than aggregating AWS Health scheduled maintenance across an Organization.', id: 'Trusted Advisor mengevaluasi best practice konfigurasi, bukan pusat jadwal pemeliharaan AWS Health lintas organisasi.' },
      { en: 'StatusCheckFailed alarms fire only after hardware has already failed, not ahead of upcoming scheduled retirements.', id: 'Alarm StatusCheckFailed baru menyala setelah hardware terlanjur bermasalah, bukan sebelum tanggal retirement.' }
    ],
    keywords: [
      ['scheduled hardware retirement', 'scheduled hardware retirement', 'Pantau lewat AWS Health Dashboard'],
      ['across all 40 accounts and automatic alerting', 'di ke-40 akun sekaligus alert otomatis', 'Organizational view + EventBridge -> SNS']
    ],
    tip: {
      en: 'Centralized AWS maintenance/retirement tracking across Organizations + automated alerts -> AWS Health Dashboard + EventBridge.',
      id: 'Pantauan terpusat jadwal maintenance/retirement AWS lintas Organizations + alert otomatis -> AWS Health Dashboard + EventBridge.'
    }
  },
  {
    id: 'soa-g03',
    domain: 1,
    task: '1.1',
    source: 'https://docs.aws.amazon.com/bedrock/latest/userguide/model-invocation-logging.html',
    q: {
      en: 'An engineering team operates a generative AI support assistant powered by Amazon Bedrock. CloudOps must trigger automatic alarms when model response times or API throttling spike, and archive complete prompt and response payloads for auditing without adding custom logging libraries to application code. Which native features satisfy BOTH requirements?',
      id: 'Tim engineering menjalankan asisten dukungan AI generatif memakai Amazon Bedrock. CloudOps wajib memicu alarm otomatis saat waktu respons model atau throttling API melonjak, serta mengarsipkan payload prompt dan respons lengkap untuk audit tanpa menambah pustaka logging kustom di kode aplikasi. Fitur bawaan mana yang memenuhi KEDUA syarat?'
    },
    options: [
      { en: 'AWS CloudTrail management events for Bedrock latency alarms and VPC Flow Logs for prompt archives.', id: 'AWS CloudTrail management events untuk alarm latensi Bedrock dan VPC Flow Logs untuk arsip prompt.' },
      { en: 'CloudWatch Container Insights for throttling alarms and AWS Config rules for prompt archiving.', id: 'CloudWatch Container Insights untuk alarm throttling dan aturan AWS Config untuk arsip prompt.' },
      { en: 'CloudWatch alarms on Bedrock runtime metrics plus Bedrock Model Invocation Logging to S3.', id: 'Alarm CloudWatch pada metrik runtime Bedrock ditambah Bedrock Model Invocation Logging ke S3.' },
      { en: 'Amazon GuardDuty findings for latency alarms and Amazon Macie jobs for prompt logging.', id: 'Temuan Amazon GuardDuty untuk alarm latensi dan job Amazon Macie untuk mencatat prompt.' }
    ],
    answer: 2,
    why: {
      en: 'Amazon Bedrock publishes native runtime metrics to Amazon CloudWatch (including InvocationLatency, InvocationThrottles, InputTokenCount, and OutputTokenCount) for real-time alarming. Enabling Bedrock Model Invocation Logging natively captures full prompts, completions, and metadata into Amazon S3 and/or CloudWatch Logs without custom app logging code.',
      id: 'Amazon Bedrock mengirim metrik runtime langsung ke Amazon CloudWatch (termasuk InvocationLatency, InvocationThrottles, InputTokenCount, dan OutputTokenCount) untuk alarm real-time. Mengaktifkan Bedrock Model Invocation Logging secara native menyimpan prompt dan respons lengkap ke Amazon S3 atau CloudWatch Logs tanpa kode tambahan.'
    },
    wrong: [
      { en: 'CloudTrail records control-plane API calls rather than runtime latency metrics, and VPC Flow Logs capture IP metadata without prompt payloads.', id: 'CloudTrail mencatat panggilan API control-plane bukan metrik latensi runtime, dan VPC Flow Logs tidak merekam isi prompt.' },
      { en: 'Container Insights tracks ECS/EKS containers and AWS Config evaluates resource settings rather than Bedrock inference metrics or prompts.', id: 'Container Insights untuk kontainer ECS/EKS dan AWS Config mengevaluasi konfigurasi, bukan metrik inferensi atau prompt Bedrock.' },
      { en: '', id: '' },
      { en: 'GuardDuty detects security threats and Macie scans S3 for PII rather than measuring Bedrock latency or archiving model prompts.', id: 'GuardDuty mendeteksi ancaman dan Macie memindai PII di S3, bukan mengukur latensi Bedrock atau mencatat prompt.' }
    ],
    keywords: [
      ['Amazon Bedrock', 'Amazon Bedrock', 'Pantau metrik runtime di CloudWatch + Model Invocation Logging'],
      ['archive complete prompt and response payloads', 'mengarsipkan payload prompt dan respons lengkap', 'Aktifkan Bedrock Model Invocation Logging ke S3 / CloudWatch Logs']
    ],
    tip: {
      en: 'Monitor AI workloads on Amazon Bedrock -> CloudWatch Bedrock runtime metrics + Model Invocation Logging (S3/CloudWatch Logs).',
      id: 'Pantau workload AI di Amazon Bedrock -> metrik runtime CloudWatch + Model Invocation Logging (S3/CloudWatch Logs).'
    }
  },
  {
    id: 'soa-g04',
    domain: 2,
    task: '2.1',
    source: 'https://docs.aws.amazon.com/autoscaling/ec2/userguide/lifecycle-hooks.html',
    q: {
      en: 'An Amazon EC2 Auto Scaling group scales in every night after business hours. Currently, terminating instances lose up to 10 minutes of local buffered transaction logs before an upload script can copy them to Amazon S3. How should the CloudOps engineer pause termination until the log upload succeeds?',
      id: 'Sebuah Amazon EC2 Auto Scaling group melakukan scale-in tiap malam setelah jam kerja. Saat ini, instance yang di-terminate kehilangan hingga 10 menit log transaksi lokal sebelum skrip sempat mengunggahnya ke Amazon S3. Bagaimana cara CloudOps engineer menjeda terminasi sampai unggahan log selesai?'
    },
    options: [
      { en: 'Add a termination lifecycle hook invoking SSM Run Command via EventBridge.', id: 'Tambahkan termination lifecycle hook yang memicu SSM Run Command lewat EventBridge.' },
      { en: 'Enable scale-in instance protection on every EC2 instance to block termination.', id: 'Aktifkan scale-in instance protection di tiap instance EC2 untuk menahan terminasi.' },
      { en: 'Increase the Auto Scaling health check grace period to 1,800 seconds on the group.', id: 'Naikkan health check grace period Auto Scaling menjadi 1.800 detik pada grup tersebut.' },
      { en: 'Increase the default cooldown period to 900 seconds on the nightly scale-in policy.', id: 'Naikkan default cooldown period menjadi 900 detik pada kebijakan scale-in malam.' }
    ],
    answer: 0,
    why: {
      en: 'An EC2 Auto Scaling termination lifecycle hook holds each terminating instance in a Terminating:Wait state while EventBridge triggers an SSM Run Command document or Lambda workflow to flush logs to S3, then calls CompleteLifecycleAction so termination finishes cleanly with zero lost logs.',
      id: 'Termination lifecycle hook pada EC2 Auto Scaling menahan instance dalam status Terminating:Wait saat EventBridge memicu SSM Run Command atau Lambda untuk mengunggah log ke S3, lalu memanggil CompleteLifecycleAction agar terminasi dilanjutkan tanpa kehilangan log.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'Enabling scale-in protection on all instances prevents nightly scale-in completely instead of letting instances drain logs and terminate.', id: 'Mengaktifkan scale-in protection di semua instance menghentikan scale-in malam sepenuhnya alih-alih mengunggah log lalu terminate.' },
      { en: 'The health check grace period applies only during instance launch initialization, not during scale-in termination.', id: 'Health check grace period hanya berlaku saat startup awal instance, bukan saat terminasi scale-in.' },
      { en: 'Cooldown pauses subsequent scaling triggers rather than holding an individual terminating instance open for log uploads.', id: 'Cooldown hanya menjeda pemicu scaling berikutnya, bukan menahan instance yang sedang di-terminate untuk unggah log.' }
    ],
    keywords: [
      ['terminating instances lose up to 10 minutes of local buffered transaction logs', 'instance yang di-terminate kehilangan hingga 10 menit log transaksi lokal', 'Tahan proses terminasi dengan lifecycle hook'],
      ['pause termination until the log upload succeeds', 'menjeda terminasi sampai unggahan log selesai', 'Auto Scaling lifecycle hook (Terminating:Wait) + CompleteLifecycleAction']
    ],
    tip: {
      en: 'Run custom setup on launch or flush logs before EC2 ASG termination -> Auto Scaling lifecycle hooks.',
      id: 'Jalankan aksi kustom saat launch atau unggah log sebelum terminasi EC2 ASG -> Auto Scaling lifecycle hooks.'
    }
  },
  {
    id: 'soa-g05',
    domain: 2,
    task: '2.3',
    source: 'https://docs.aws.amazon.com/whitepapers/latest/disaster-recovery-workloads-on-aws/disaster-recovery-options-in-the-cloud.html',
    q: {
      en: 'A SaaS company runs a multi-tier web application in us-east-1 and plans Disaster Recovery in us-west-2. Business continuity requires an RPO of a few minutes and an RTO of 30 minutes, while keeping ongoing secondary-Region compute spend lower than running continuously active scaled-down application servers. Which DR strategy fits BEST?',
      id: 'Sebuah perusahaan SaaS menjalankan aplikasi web multi-tier di us-east-1 dan merencanakan Disaster Recovery di us-west-2. Kelangsungan bisnis menuntut RPO beberapa menit dan RTO 30 menit, sambil menjaga biaya compute Region sekunder lebih rendah daripada menjalankan server aplikasi versi kecil yang terus aktif. Strategi DR mana yang PALING cocok?'
    },
    options: [
      { en: 'Backup and Restore using daily cross-Region snapshots and CloudFormation templates.', id: 'Backup and Restore memakai snapshot harian lintas Region dan template CloudFormation.' },
      { en: 'Pilot Light replicating core data while leaving application tiers switched off.', id: 'Pilot Light yang mereplikasi data inti sementara server aplikasi dimatikan.' },
      { en: 'Warm Standby running an always-on scaled-down application fleet with continuous replication.', id: 'Warm Standby yang terus menjalankan armada aplikasi skala kecil dengan replikasi kontinu.' },
      { en: 'Multi-site Active/Active serving live user requests across both Regions simultaneously.', id: 'Multi-site Active/Active yang melayani permintaan aktif pengguna di kedua Region bersamaan.' }
    ],
    answer: 1,
    why: {
      en: 'Pilot Light keeps core data continuously replicated in us-west-2 (achieving an RPO of minutes) while leaving application servers switched off or unprovisioned until failover, meeting a tens-of-minutes RTO at lower ongoing compute cost than Warm Standby.',
      id: 'Pilot Light menjaga replikasi data inti tetap berjalan di us-west-2 (memenuhi RPO hitungan menit) sementara server aplikasi tetap dimatikan hingga failover, sehingga memenuhi RTO puluhan menit dengan biaya compute lebih hemat daripada Warm Standby.'
    },
    wrong: [
      { en: 'Daily cross-Region snapshots risk up to 24 hours of data loss and hours of rebuild time, missing both the RPO and 30-minute RTO.', id: 'Snapshot harian berisiko kehilangan data hingga 24 jam dan pemulihan berjam-jam, gagal memenuhi RPO dan RTO 30 menit.' },
      { en: '', id: '' },
      { en: 'Warm Standby keeps a scaled-down application tier running 24/7, which violates the requirement to pay less than always-on scaled-down app servers.', id: 'Warm Standby menjalankan lapisan aplikasi skala kecil 24/7, melanggar syarat biaya compute lebih rendah daripada server aktif terus.' },
      { en: 'Multi-site Active/Active incurs full production compute spend in both Regions simultaneously.', id: 'Multi-site Active/Active menanggung biaya compute produksi penuh di kedua Region bersamaan.' }
    ],
    keywords: [
      ['RPO of a few minutes and an RTO of 30 minutes', 'RPO beberapa menit dan RTO 30 menit', 'Replikasi data kontinu + compute aplikasi mati = Pilot Light'],
      ['lower than running continuously active scaled-down application servers', 'lebih rendah daripada menjalankan server aplikasi versi kecil yang terus aktif', 'Lebih hemat dari Warm Standby -> Pilot Light']
    ],
    tip: {
      en: 'Continuous DB replication + app compute off until failover (minutes RPO, tens-of-minutes RTO) -> Pilot Light.',
      id: 'Replikasi DB terus jalan + compute aplikasi mati sampai failover (RPO menit, RTO puluhan menit) -> Pilot Light.'
    }
  },
  {
    id: 'soa-g06',
    domain: 3,
    task: '3.2',
    source: 'https://docs.aws.amazon.com/devopsagent/latest/userguide/about-aws-devops-agent.html',
    q: {
      en: 'A CloudOps team routes CloudWatch alarms and deployment changes through Amazon EventBridge. When complex multi-service incidents occur, engineers still spend hours manually correlating metrics, logs, and recent releases before running fixes. Which AWS capability can be triggered automatically by operational events to investigate root causes and propose remediation steps?',
      id: 'Tim CloudOps merutekan alarm CloudWatch dan perubahan deployment lewat Amazon EventBridge. Saat insiden multi-layanan kompleks terjadi, engineer masih menghabiskan berjam-jam mencocokkan metrik, log, dan rilis terbaru secara manual sebelum memperbaiki. Kapabilitas AWS mana yang bisa dipicu otomatis oleh event operasional untuk menyelidiki akar masalah dan mengusulkan remediasi?'
    },
    options: [
      { en: 'Amazon CloudWatch anomaly detection alarming on unusual metric values.', id: 'Amazon CloudWatch anomaly detection yang memicu alarm saat nilai metrik tidak wajar.' },
      { en: 'AWS Systems Manager Automation restarting the service that raised the alarm.', id: 'AWS Systems Manager Automation yang me-restart layanan pemicu alarm.' },
      { en: 'AWS DevOps Agent analyzing telemetry and CI/CD pipelines to recommend fixes.', id: 'AWS DevOps Agent yang menganalisis telemetri dan perubahan deployment untuk mengusulkan perbaikan.' },
      { en: 'Amazon EventBridge archive replaying earlier events after each new release.', id: 'Arsip Amazon EventBridge yang memutar ulang event lama setelah setiap rilis baru.' }
    ],
    answer: 2,
    why: {
      en: 'AWS DevOps Agent (called AWS Ops Agent in current AWS documentation) integrates with event-driven incident workflows to correlate logs, metrics, code changes, and recent deployments, accelerating root-cause analysis and recommending concrete remediation actions.',
      id: 'AWS DevOps Agent (kini disebut AWS Ops Agent di dokumentasi AWS terbaru) terintegrasi ke alur insiden event-driven untuk mengorelasikan log, metrik, perubahan kode, dan deployment terbaru agar akar masalah cepat ditemukan beserta saran remediasinya.'
    },
    wrong: [
      { en: 'Anomaly detection flags unusual values for a metric. It does not correlate logs and releases or propose a fix.', id: 'Anomaly detection hanya menandai nilai metrik yang tidak wajar, bukan mencocokkan log dan rilis atau mengusulkan perbaikan.' },
      { en: 'An Automation runbook performs predefined steps. It does not investigate which change caused a multi-service incident.', id: 'Runbook Automation menjalankan langkah yang sudah ditentukan, bukan menyelidiki perubahan mana yang memicu insiden multi-layanan.' },
      { en: '', id: '' },
      { en: 'Archive and replay resends stored events to rules, for example after fixing a target. It does not analyze root causes.', id: 'Archive dan replay mengirim ulang event tersimpan ke rule, misalnya setelah target diperbaiki, bukan menganalisis akar masalah.' }
    ],
    keywords: [
      ['triggered automatically by operational events to investigate root causes', 'dipicu otomatis oleh event operasional untuk menyelidiki akar masalah', 'AWS DevOps Agent untuk otomasi investigasi insiden'],
      ['correlating metrics, logs, and recent releases', 'mencocokkan metrik, log, dan rilis terbaru', 'AWS DevOps Agent (kini AWS Ops Agent di dokumentasi terbaru)']
    ],
    tip: {
      en: 'Event-driven AI root-cause investigation across telemetry and deployments -> AWS DevOps Agent (AWS Ops Agent in current docs).',
      id: 'Investigasi akar masalah AI event-driven lintas telemetri dan deployment -> AWS DevOps Agent (kini AWS Ops Agent).'
    }
  },
  {
    id: 'soa-g07',
    domain: 1,
    task: '1.3',
    source: 'https://docs.aws.amazon.com/AmazonS3/latest/userguide/s3-files.html',
    q: {
      en: 'A data engineering team keeps 50 TB of shared datasets in Amazon S3. File-based analytics jobs running on Amazon EC2 and AWS Lambda need low-latency POSIX file and directory access directly against those S3 objects without copying data into a separate storage system or running sync pipelines. Which shared storage capability fits BEST?',
      id: 'Tim data engineering menyimpan 50 TB dataset bersama di Amazon S3. Job analitik berbasis file di Amazon EC2 dan AWS Lambda butuh akses file dan direktori POSIX berlatensi rendah langsung ke objek S3 tersebut tanpa menyalin data ke sistem penyimpanan terpisah atau merawat pipeline sinkronisasi. Kapabilitas shared storage mana yang PALING cocok?'
    },
    options: [
      { en: 'Amazon EBS Multi-Attach io2 volumes shared across the EC2 and Lambda tiers.', id: 'Volume Amazon EBS Multi-Attach io2 yang dibagi ke lapisan EC2 dan Lambda.' },
      { en: 'Amazon EFS Standard paired with hourly AWS DataSync transfers from S3.', id: 'Amazon EFS Standard yang dipasangkan dengan transfer AWS DataSync per jam dari S3.' },
      { en: 'Amazon FSx for Windows File Server mounted over SMB with manual S3 copies.', id: 'Amazon FSx for Windows File Server yang di-mount lewat SMB dengan salinan manual S3.' },
      { en: 'Amazon S3 Files presenting the S3 bucket directly as a shared POSIX file system.', id: 'Amazon S3 Files yang menyajikan bucket S3 langsung sebagai shared POSIX file system.' }
    ],
    answer: 3,
    why: {
      en: 'Amazon S3 Files (built on Amazon EFS) exposes data in an Amazon S3 bucket or prefix directly as a low-latency shared POSIX file system for compute services like EC2, ECS, EKS, and Lambda, synchronizing changes automatically without duplicating data or managing external sync jobs.',
      id: 'Amazon S3 Files (dibangun di atas Amazon EFS) menyajikan data di bucket atau prefix Amazon S3 langsung sebagai shared POSIX file system berlatensi rendah untuk EC2, ECS, EKS, dan Lambda dengan sinkronisasi otomatis tanpa menggandakan data atau merawat pipeline sync.'
    },
    wrong: [
      { en: 'EBS Multi-Attach is single-AZ block storage that cannot attach to AWS Lambda or directly synchronize with an S3 bucket.', id: 'EBS Multi-Attach adalah block storage satu AZ yang tidak bisa dipasang ke Lambda maupun tersinkron langsung dengan S3.' },
      { en: 'Copying 50 TB into EFS with scheduled DataSync jobs duplicates data into a separate repository and adds sync latency and pipeline overhead.', id: 'Menyalin 50 TB ke EFS dengan DataSync menggandakan data ke storage terpisah dan melanggar syarat tanpa pipeline sync.' },
      { en: 'FSx for Windows File Server uses SMB for Windows workloads and requires separate data copies rather than direct POSIX S3 access.', id: 'FSx for Windows memakai SMB untuk Windows dan membutuhkan salinan terpisah, bukan akses POSIX langsung ke S3.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['POSIX file and directory access directly against those S3 objects', 'akses file dan direktori POSIX berlatensi rendah langsung ke objek S3', 'Amazon S3 Files'],
      ['without copying data into a separate storage system', 'tanpa menyalin data ke sistem penyimpanan terpisah', 'S3 Files menyinkronkan perubahan langsung dengan bucket S3']
    ],
    tip: {
      en: 'Direct low-latency shared POSIX file system over Amazon S3 data for EC2/Lambda without extra sync pipelines -> Amazon S3 Files.',
      id: 'Shared POSIX file system berlatensi rendah langsung di atas data Amazon S3 untuk EC2/Lambda -> Amazon S3 Files.'
    }
  },
  {
    id: 'soa-g08',
    domain: 3,
    task: '3.1',
    source: 'https://docs.aws.amazon.com/imagebuilder/latest/userguide/what-is-image-builder.html',
    q: {
      en: 'A platform team must rebuild a hardened container image for Amazon ECR and a matching Linux AMI across three AWS Regions every Monday. Each build must pass automated security validation tests before distribution, and failed builds must never promote to the production tag. Which AWS service automates this with the LEAST operational overhead?',
      id: 'Tim platform harus membangun ulang image kontainer terhardening untuk Amazon ECR dan AMI Linux pasangannya di tiga AWS Region tiap Senin. Setiap build wajib lulus uji validasi keamanan otomatis sebelum didistribusikan, dan build yang gagal tidak boleh naik ke tag produksi. Layanan AWS mana yang mengotomatisasi ini dengan beban operasional PALING kecil?'
    },
    options: [
      { en: 'Amazon Data Lifecycle Manager policies scheduling automated weekly EBS snapshots.', id: 'Kebijakan Amazon Data Lifecycle Manager yang menjadwalkan snapshot EBS mingguan otomatis.' },
      { en: 'AWS Systems Manager Patch Manager baselines applied across running EC2 fleets.', id: 'Baseline AWS Systems Manager Patch Manager yang diterapkan ke armada EC2 yang berjalan.' },
      { en: 'AWS CloudFormation StackSets executing custom shell build scripts per Region.', id: 'AWS CloudFormation StackSets yang menjalankan skrip build shell kustom di tiap Region.' },
      { en: 'Amazon EC2 Image Builder pipelines with recipes, automated tests, and multi-Region publishing.', id: 'Pipeline Amazon EC2 Image Builder dengan recipe, tes otomatis, dan publikasi multi-Region.' }
    ],
    answer: 3,
    why: {
      en: 'Amazon EC2 Image Builder automates scheduled builds of both AMIs and container images using recipes, runs automated security and functional validation tests before promotion, and distributes only passing images across multiple AWS Regions and accounts.',
      id: 'Amazon EC2 Image Builder mengotomatisasi build terjadwal untuk AMI maupun image kontainer memakai recipe, menjalankan uji validasi otomatis sebelum rilis, lalu mendistribusikan hanya image yang lulus ke berbagai AWS Region dan akun.'
    },
    wrong: [
      { en: 'Data Lifecycle Manager automates EBS snapshots and basic AMIs without container image builds or automated security test gates.', id: 'Data Lifecycle Manager hanya mengurus snapshot EBS dan AMI dasar tanpa build kontainer atau gerbang uji keamanan otomatis.' },
      { en: 'Patch Manager patches already-running EC2 instances rather than building, validating, and distributing AMIs and ECR container images.', id: 'Patch Manager mem-patch instance EC2 yang sedang berjalan, bukan membangun dan menguji AMI serta image kontainer ECR.' },
      { en: 'Running custom shell build scripts inside StackSets creates heavy custom code overhead compared to managed image pipelines.', id: 'Menjalankan skrip build kustom di StackSets menambah beban perawatan tinggi dibanding pipeline terkelola.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['hardened container image for Amazon ECR and a matching Linux AMI', 'image kontainer terhardening untuk Amazon ECR dan AMI Linux', 'Pipeline terkelola Amazon EC2 Image Builder'],
      ['pass automated security validation tests before distribution', 'lulus uji validasi keamanan otomatis sebelum didistribusikan', 'Image Builder menguji build sebelum distribusi multi-Region']
    ],
    tip: {
      en: 'Scheduled, automatically tested, multi-Region AMI and ECR container image builds -> Amazon EC2 Image Builder.',
      id: 'Build terjadwal, teruji otomatis, dan distribusi multi-Region untuk AMI dan kontainer ECR -> Amazon EC2 Image Builder.'
    }
  },
  {
    id: 'soa-g09',
    domain: 4,
    task: '4.1',
    source: 'https://docs.aws.amazon.com/IAM/latest/UserGuide/id_credentials_passwords_account-policy.html',
    q: {
      en: 'A CloudOps engineer configures an IAM account password policy requiring 16-character complex passwords, 90-day rotation, and blocking reuse of the last five passwords. During an audit, leadership asks which identities in the AWS environment are actually governed by this account password policy. Which scope is accurate?',
      id: 'Seorang CloudOps engineer mengatur IAM account password policy yang mewajibkan password kompleks 16 karakter, rotasi 90 hari, dan larangan memakai ulang lima password terakhir. Saat audit, manajemen menanyakan identitas mana saja di lingkungan AWS yang benar-benar diatur oleh password policy akun ini. Cakupan mana yang akurat?'
    },
    options: [
      { en: 'The AWS account root user, all IAM users, and federated IAM Identity Center users.', id: 'AWS account root user, seluruh IAM user, dan pengguna terfederasi IAM Identity Center.' },
      { en: 'Only IAM users inside that specific account, excluding the root user and federated users.', id: 'Hanya IAM user di akun tersebut saja, tidak mencakup root user maupun pengguna terfederasi.' },
      { en: 'Only IAM users and IAM roles inside that account, including the AWS account root user.', id: 'Hanya IAM user dan IAM role di akun tersebut, termasuk AWS account root user.' },
      { en: 'All IAM users across every member account automatically when set in the management account.', id: 'Seluruh IAM user di semua member account otomatis saat diatur di management account.' }
    ],
    answer: 1,
    why: {
      en: 'An IAM account password policy applies strictly to IAM users within that individual AWS account. It never governs the AWS account root user password, IAM roles (which have no passwords), or externally federated users signing in via IAM Identity Center or SAML.',
      id: 'IAM account password policy hanya berlaku bagi IAM user di dalam satu akun AWS tersebut. Kebijakan ini tidak mengatur password root user, IAM role (tidak memakai password), maupun pengguna terfederasi yang masuk lewat IAM Identity Center atau SAML.'
    },
    wrong: [
      { en: 'An IAM password policy does not control the AWS account root user or external IdP/IAM Identity Center federated users.', id: 'IAM password policy tidak mengontrol root user maupun pengguna terfederasi IdP eksternal/IAM Identity Center.' },
      { en: '', id: '' },
      { en: 'IAM roles do not have passwords, and the AWS account root user is never governed by the IAM account password policy.', id: 'IAM role tidak punya password, dan root user tidak pernah tunduk pada IAM account password policy.' },
      { en: 'IAM password policies are scoped per individual AWS account and do not cascade across AWS Organizations member accounts automatically.', id: 'IAM password policy berlaku per akun AWS individu dan tidak otomatis menurun ke seluruh member account AWS Organizations.' }
    ],
    keywords: [
      ['IAM account password policy', 'IAM account password policy', 'Hanya berlaku untuk IAM users di akun itu sendiri'],
      ['which identities in the AWS environment are actually governed', 'identitas mana saja di lingkungan AWS yang benar-benar diatur', 'Tidak berlaku bagi root user atau federated users']
    ],
    tip: {
      en: 'IAM account password policy -> applies ONLY to IAM users in that single account (never root user or federated SSO users).',
      id: 'IAM account password policy -> berlaku HANYA bagi IAM user di satu akun itu (bukan root user atau user SSO terfederasi).'
    }
  },
  {
    id: 'soa-g10',
    domain: 3,
    task: '3.2',
    source: 'https://docs.aws.amazon.com/systems-manager/latest/userguide/systems-manager-maintenance.html',
    q: {
      en: 'A CloudOps team must run a disk-cleanup runbook and OS kernel updates on 180 production EC2 instances strictly during a Sunday 01:00 to 03:00 AM window. Execution must halt automatically if more than 5% of instances fail and target at most 10% of the fleet at once. Which Systems Manager capability enforces these controls?',
      id: 'Tim CloudOps harus menjalankan runbook pembersihan disk dan update kernel OS pada 180 instance EC2 produksi ketat di jendela Minggu pukul 01:00 hingga 03:00. Eksekusi wajib berhenti otomatis jika lebih dari 5% instance gagal dan memproses maksimal 10% armada sekaligus. Fitur Systems Manager mana yang menegakkan kontrol ini?'
    },
    options: [
      { en: 'Systems Manager Maintenance Windows with concurrency limits and error thresholds.', id: 'Systems Manager Maintenance Windows dengan batas concurrency dan ambang error.' },
      { en: 'Systems Manager Run Command with rate control, started manually by the on-call engineer.', id: 'Systems Manager Run Command dengan rate control yang dijalankan manual oleh engineer jaga.' },
      { en: 'Systems Manager Patch Manager baselines with a seven-day auto-approval delay for kernel patches.', id: 'Patch baseline Systems Manager Patch Manager dengan jeda persetujuan otomatis tujuh hari.' },
      { en: 'Systems Manager Change Calendar entries that mark Sunday from 01:00 to 03:00 AM as open.', id: 'Entri Systems Manager Change Calendar yang menandai Minggu 01:00 sampai 03:00 sebagai open.' }
    ],
    answer: 0,
    why: {
      en: 'AWS Systems Manager Maintenance Windows schedule disruptive tasks (such as Run Command, Automation runbooks, and Patch Manager installs) strictly inside approved time windows, with built-in cutoff times, target concurrency limits (10%), and error thresholds (5%) to halt faulty rollouts safely.',
      id: 'AWS Systems Manager Maintenance Windows menjadwalkan tugas berdampak seperti Run Command, Automation runbook, dan Patch Manager khusus di jam yang disetujui, lengkap dengan cutoff time, batas concurrency (10%), dan ambang error (5%) agar rollout otomatis berhenti bila banyak error.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'Run Command supports concurrency and error limits, but a manual start does not enforce the Sunday window or its cutoff time.', id: 'Run Command punya batas concurrency dan error, tetapi start manual tidak menegakkan jendela Minggu maupun cutoff time.' },
      { en: 'A patch baseline decides which patches are approved. It does not schedule the cleanup runbook or limit how many instances run at once.', id: 'Patch baseline hanya menentukan patch yang disetujui, bukan menjadwalkan runbook pembersihan atau membatasi jumlah instance sekaligus.' },
      { en: 'Change Calendar only marks when changes are allowed. It does not run tasks or apply concurrency and error thresholds.', id: 'Change Calendar hanya menandai kapan perubahan boleh dilakukan, tidak menjalankan tugas atau menerapkan batas concurrency dan error.' }
    ],
    keywords: [
      ['Sunday 01:00 to 03:00 AM window', 'jendela Minggu pukul 01:00 hingga 03:00', 'Jadwalkan dengan SSM Maintenance Windows'],
      ['halt automatically if more than 5% of instances fail and target at most 10%', 'berhenti otomatis jika lebih dari 5% instance gagal dan memproses maksimal 10%', 'Atur MaxConcurrency dan MaxErrors di Maintenance Windows']
    ],
    tip: {
      en: 'Approved maintenance schedule + MaxConcurrency + MaxErrors safety cutoffs -> SSM Maintenance Windows.',
      id: 'Jadwal pemeliharaan resmi + batas MaxConcurrency + MaxErrors -> SSM Maintenance Windows.'
    }
  },
  {
    id: 'soa-g11',
    domain: 5,
    task: '5.3',
    source: 'https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch-NetworkFlowMonitor.html',
    q: {
      en: 'A platform team runs latency-sensitive services on Amazon EC2 and Amazon EKS that communicate heavily with Amazon S3, Amazon DynamoDB, and another AWS Region. Operations engineers need near real-time visibility into TCP retransmissions and round-trip time across those flows, top contributors, and an indicator of whether an AWS network issue caused degradation. Which CloudWatch feature fits BEST?',
      id: 'Tim platform menjalankan layanan sensitif latensi di Amazon EC2 dan Amazon EKS yang sering berkomunikasi dengan Amazon S3, Amazon DynamoDB, serta AWS Region lain. Engineer butuh visibilitas hampir real-time atas TCP retransmissions dan round-trip time, kontributor teratas, serta indikator apakah gangguan jaringan AWS penyebabnya. Fitur CloudWatch mana yang PALING cocok?'
    },
    options: [
      { en: 'Amazon VPC Reachability Analyzer running scheduled static path analyses.', id: 'Amazon VPC Reachability Analyzer yang menjalankan analisis jalur statis terjadwal.' },
      { en: 'Amazon CloudWatch Internet Monitor observing public ISP performance.', id: 'Amazon CloudWatch Internet Monitor yang memantau performa ISP internet publik.' },
      { en: 'Amazon CloudWatch Network Flow Monitor using lightweight instance agents.', id: 'Amazon CloudWatch Network Flow Monitor memakai agen ringan pada instance.' },
      { en: 'Amazon VPC Flow Logs archived in S3 to inspect network traffic with Athena.', id: 'Amazon VPC Flow Logs yang diarsipkan di S3 untuk memeriksa trafik jaringan di Athena.' }
    ],
    answer: 2,
    why: {
      en: 'Amazon CloudWatch Network Flow Monitor installs lightweight agents on EC2 and EKS instances to capture near real-time TCP performance metrics (retransmissions, timeouts, round-trip time) for flows between compute hosts, to AWS services like S3 and DynamoDB, and across Regions, identifying top contributors and surfacing AWS network health indicators.',
      id: 'Amazon CloudWatch Network Flow Monitor memasang agen ringan di instance EC2 dan EKS untuk menangkap metrik performa TCP hampir real-time (retransmissions, timeout, RTT) antar compute, ke S3/DynamoDB, serta lintas Region, lengkap dengan top contributors dan indikator kesehatan jaringan AWS.'
    },
    wrong: [
      { en: 'VPC Reachability Analyzer checks static configuration reachability and never measures live TCP retransmissions or round-trip times.', id: 'VPC Reachability Analyzer hanya mengecek konfigurasi jalur statis dan tidak mengukur TCP retransmission atau RTT live.' },
      { en: 'Internet Monitor tracks public internet and ISP traffic between end users and AWS rather than internal EC2/EKS flows to S3 or DynamoDB.', id: 'Internet Monitor memantau internet publik dan ISP pengguna, bukan aliran internal EC2/EKS ke S3 atau DynamoDB.' },
      { en: '', id: '' },
      { en: 'VPC Flow Logs record IP/port/byte ACCEPT and REJECT metadata rather than live TCP retransmissions, RTT, or AWS network health indicators.', id: 'VPC Flow Logs hanya mencatat metadata IP/port/ACCEPT-REJECT, bukan TCP retransmission, RTT live, atau status jaringan AWS.' }
    ],
    keywords: [
      ['EC2 and Amazon EKS that communicate heavily with Amazon S3, Amazon DynamoDB', 'EC2 dan Amazon EKS yang sering berkomunikasi dengan Amazon S3, Amazon DynamoDB', 'CloudWatch Network Flow Monitor'],
      ['TCP retransmissions and round-trip time', 'TCP retransmissions dan round-trip time', 'Agen ringan Network Flow Monitor + indikator gangguan jaringan AWS']
    ],
    tip: {
      en: 'Near real-time TCP performance for EC2/EKS flows to S3, DynamoDB, and cross-Region + AWS health indicator -> CloudWatch Network Flow Monitor.',
      id: 'Performa TCP hampir real-time dari EC2/EKS ke S3, DynamoDB, dan lintas Region + indikator gangguan AWS -> CloudWatch Network Flow Monitor.'
    }
  },
  {
    id: 'soa-g12',
    domain: 5,
    task: '5.3',
    source: 'https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch-InternetMonitor.html',
    q: {
      en: 'Users in Southeast Asia report sudden latency spikes reaching a web app served through Amazon CloudFront and an ALB, while origin CPU and ALB metrics remain healthy. The CloudOps engineer wants to determine whether a local ISP issue is responsible and see AWS estimates of whether adding another Region or edge optimization would improve user latency. Which tool fits BEST?',
      id: 'Pengguna di Asia Tenggara melaporkan lonjakan latensi mendadak saat mengakses aplikasi web lewat Amazon CloudFront dan ALB, padahal metrik CPU origin dan ALB tetap sehat. CloudOps engineer ingin memastikan apakah gangguan ISP lokal penyebabnya sekaligus melihat estimasi AWS apakah menambah Region atau optimasi edge akan menurunkan latensi. Alat mana yang PALING cocok?'
    },
    options: [
      { en: 'Amazon VPC Flow Logs enabled on the Application Load Balancer interfaces.', id: 'Amazon VPC Flow Logs yang diaktifkan pada antarmuka Application Load Balancer.' },
      { en: 'Amazon CloudWatch Network Monitor probing hybrid Site-to-Site VPN tunnels.', id: 'Amazon CloudWatch Network Monitor yang memantau tunnel Site-to-Site VPN hybrid.' },
      { en: 'AWS X-Ray distributed traces inspecting backend database query latency.', id: 'Trace terdistribusi AWS X-Ray yang memeriksa latensi kueri database backend.' },
      { en: 'Amazon CloudWatch Internet Monitor tracking city-network health and recommendations.', id: 'Amazon CloudWatch Internet Monitor yang melacak kesehatan jaringan kota dan rekomendasinya.' }
    ],
    answer: 3,
    why: {
      en: 'Amazon CloudWatch Internet Monitor uses AWS global internet measurements to monitor public internet availability and latency per city and ISP network for VPC, CloudFront, and WorkSpaces workloads, and provides optimization suggestions estimating latency improvements from adding AWS Regions or CloudFront.',
      id: 'Amazon CloudWatch Internet Monitor memanfaatkan data pengukuran internet global AWS untuk memantau ketersediaan dan latensi per kota serta ISP bagi workload VPC dan CloudFront, lengkap dengan saran optimasi estimasi perbaikan latensi bila menambah Region atau CloudFront.'
    },
    wrong: [
      { en: 'VPC Flow Logs record IP/port metadata inside the VPC and have no visibility into local ISP routing issues across Southeast Asia.', id: 'VPC Flow Logs hanya merekam metadata IP/port di VPC dan tidak punya visibilitas ke gangguan ISP lokal di Asia Tenggara.' },
      { en: 'CloudWatch Network Monitor (Network Synthetic Monitor) monitors private hybrid VPN and Direct Connect links, not public end-user ISPs.', id: 'CloudWatch Network Monitor memantau jalur hybrid privat VPN/Direct Connect, bukan ISP pengguna internet publik.' },
      { en: 'AWS X-Ray traces internal application and database requests after traffic reaches AWS; it does not diagnose regional ISP routing issues.', id: 'AWS X-Ray melacak permintaan internal aplikasi setelah tiba di AWS dan tidak mendiagnosis gangguan ISP regional.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['whether a local ISP issue is responsible', 'apakah gangguan ISP lokal penyebabnya', 'Amazon CloudWatch Internet Monitor'],
      ['whether adding another Region or edge optimization would improve user latency', 'apakah menambah Region atau optimasi edge akan menurunkan latensi', 'Fitur rekomendasi optimasi bawaan Internet Monitor']
    ],
    tip: {
      en: 'Diagnose public ISP latency/availability drops + get Region/CloudFront optimization suggestions -> CloudWatch Internet Monitor.',
      id: 'Diagnosis gangguan ISP publik + saran optimasi Region/CloudFront -> CloudWatch Internet Monitor.'
    }
  },

  // ===================== MULTIPLE-RESPONSE QUESTIONS (Select TWO: soa-m01 .. soa-m14) =====================
  {
    id: 'soa-m01',
    domain: 1,
    task: '1.1',
    select: 2,
    source: 'https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch-Unified-Cross-Account.html',
    q: {
      en: 'An enterprise runs workloads on Amazon EKS across six AWS accounts. The CloudOps team must collect node-level OS memory and pod metrics from each cluster and display live metrics, logs, and alarm states from all six accounts in one central CloudWatch monitoring hub without exporting logs to Amazon S3. Which TWO actions meet these requirements? (Select TWO.)',
      id: 'Sebuah perusahaan menjalankan workload di Amazon EKS pada enam akun AWS. Tim CloudOps harus mengumpulkan metrik memori OS node dan pod dari tiap cluster serta menampilkan metrik, log, dan status alarm secara live dari enam akun dalam satu akun monitoring CloudWatch pusat tanpa mengekspor log ke Amazon S3. Dua aksi mana yang memenuhi syarat ini? (Pilih DUA.)'
    },
    options: [
      { en: 'Deploy the CloudWatch agent with Container Insights on the EKS clusters to collect node and pod metrics.', id: 'Pasang CloudWatch agent dengan Container Insights di cluster EKS untuk mengumpulkan metrik node dan pod.' },
      { en: 'Enable AWS CloudTrail multi-Region trails across all six accounts to record EKS pod memory usage.', id: 'Aktifkan multi-Region trail AWS CloudTrail di enam akun untuk merekam pemakaian memori pod EKS.' },
      { en: 'Stream all CloudWatch log groups via Amazon Data Firehose into a central Amazon S3 bucket.', id: 'Alirkan semua log group CloudWatch lewat Amazon Data Firehose ke satu bucket Amazon S3 pusat.' },
      { en: 'Enable CloudWatch cross-account observability linking all six sources to the monitoring hub.', id: 'Aktifkan CloudWatch cross-account observability yang menautkan enam akun sumber ke pusat monitoring.' },
      { en: 'Enable EC2 detailed monitoring on EKS worker nodes to collect guest OS memory and container metrics.', id: 'Aktifkan EC2 detailed monitoring pada node worker EKS untuk mengambil memori OS tamu dan metrik kontainer.' }
    ],
    answer: [0, 3],
    why: {
      en: 'Installing the CloudWatch agent with Container Insights on Amazon EKS gathers guest OS memory and pod/container telemetry that the EC2 hypervisor cannot see. Configuring CloudWatch cross-account observability natively links all six source accounts to the central monitoring account for live cross-account metrics, logs, and alarms without exporting data to S3.',
      id: 'Memasang CloudWatch agent dengan Container Insights di EKS mengumpulkan metrik memori OS dan pod yang tak terlihat hypervisor EC2. Mengaktifkan CloudWatch cross-account observability menautkan enam akun sumber ke akun monitoring pusat secara native untuk tampilan live tanpa mengekspor ke S3.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'AWS CloudTrail audits AWS API calls and never captures EKS guest OS memory or pod performance metrics.', id: 'AWS CloudTrail mencatat audit panggilan API AWS dan tidak pernah mengumpulkan memori OS atau metrik pod EKS.' },
      { en: 'Streaming logs to Amazon S3 via Data Firehose directly violates the no-S3-export requirement and does not show live alarm states.', id: 'Mengalirkan log ke S3 lewat Data Firehose melanggar syarat tanpa ekspor ke S3 dan tidak menampilkan status alarm live.' },
      { en: '', id: '' },
      { en: 'EC2 detailed monitoring only reduces hypervisor metric intervals to 1 minute and never collects guest OS memory or pod telemetry.', id: 'EC2 detailed monitoring hanya mempercepat interval metrik hypervisor ke 1 menit, tidak mengumpulkan memori OS atau metrik pod.' }
    ],
    keywords: [
      ['node-level OS memory and pod metrics', 'metrik memori OS node dan pod', 'CloudWatch agent + Container Insights di EKS'],
      ['one central CloudWatch monitoring hub without exporting logs to Amazon S3', 'satu akun monitoring CloudWatch pusat tanpa mengekspor log ke Amazon S3', 'CloudWatch cross-account observability']
    ],
    tip: {
      en: 'EKS OS/pod metrics -> CloudWatch agent + Container Insights; multi-account live central view without S3 -> Cross-account observability.',
      id: 'Metrik OS/pod EKS -> CloudWatch agent + Container Insights; pantauan pusat live lintas akun -> Cross-account observability.'
    }
  },
  {
    id: 'soa-m02',
    domain: 1,
    task: '1.3',
    select: 2,
    source: 'https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/rds-proxy.html',
    q: {
      en: 'A serverless API on AWS Lambda hits high database CPU and max_connections exhaustion against an Amazon RDS for PostgreSQL Multi-AZ instance during bursts. CloudOps must pinpoint which SQL queries and wait events drive peak DB load without third-party agents, and pool Lambda connections while reducing Multi-AZ failover disruption. Which TWO features should they enable? (Select TWO.)',
      id: 'Sebuah API serverless di AWS Lambda mengalami CPU DB tinggi dan kehabisan max_connections pada Amazon RDS for PostgreSQL Multi-AZ saat lonjakan. CloudOps harus menemukan query SQL dan wait events pemicu beban tertinggi tanpa agen pihak ketiga, sekaligus melakukan pooling koneksi Lambda dan memangkas gangguan failover Multi-AZ. Dua fitur mana yang harus diaktifkan? (Pilih DUA.)'
    },
    options: [
      { en: 'Enable Amazon RDS Enhanced Monitoring to identify top SQL statements and database wait events.', id: 'Aktifkan Amazon RDS Enhanced Monitoring untuk mengidentifikasi query SQL teratas dan wait events DB.' },
      { en: 'Enable Amazon CloudWatch Database Insights to analyze DB load by SQL statements and wait events.', id: 'Aktifkan Amazon CloudWatch Database Insights untuk menganalisis beban DB per query SQL dan wait events.' },
      { en: 'Add Amazon RDS Read Replicas to pool concurrent Lambda write connections and speed primary failover.', id: 'Tambahkan Amazon RDS Read Replicas untuk pooling koneksi tulis Lambda dan mempercepat failover primary.' },
      { en: 'Deploy Amazon ElastiCache for Memcached to pool open TCP connections and speed write failover.', id: 'Deploy Amazon ElastiCache for Memcached untuk pooling koneksi TCP dan mempercepat failover tulis.' },
      { en: 'Deploy Amazon RDS Proxy between Lambda and RDS for connection pooling and faster failover.', id: 'Deploy Amazon RDS Proxy di antara Lambda dan RDS untuk pooling koneksi dan failover lebih cepat.' }
    ],
    answer: [1, 4],
    why: {
      en: 'Amazon CloudWatch Database Insights, which replaced RDS Performance Insights after its end of life on July 31, 2026, pinpoints top SQL statements and wait events without external agents. Amazon RDS Proxy pools connections across concurrent Lambda bursts and preserves client connections to cut Multi-AZ failover disruption.',
      id: 'Amazon CloudWatch Database Insights, pengganti RDS Performance Insights yang berakhir 31 Juli 2026, menemukan query SQL terberat dan wait events tanpa agen eksternal. Amazon RDS Proxy melakukan pooling koneksi Lambda dan mempercepat pemulihan saat failover Multi-AZ.'
    },
    wrong: [
      { en: 'Enhanced Monitoring collects OS-level CPU, memory, and process telemetry, not SQL query breakdowns or database wait events.', id: 'Enhanced Monitoring hanya mengumpulkan metrik level OS, bukan rincian query SQL atau wait events database.' },
      { en: '', id: '' },
      { en: 'Read Replicas scale read-only traffic; they do not pool Lambda write connections or shorten primary Multi-AZ failover times.', id: 'Read Replica hanya menskalakan baca, tidak melakukan pooling koneksi tulis Lambda maupun mempercepat failover primary.' },
      { en: 'ElastiCache caches query responses in memory with custom app logic; it does not pool SQL connections or accelerate DB failover.', id: 'ElastiCache meng-cache hasil baca di memori, bukan pooling koneksi SQL atau mempercepat failover database.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['SQL queries and wait events drive peak DB load', 'query SQL dan wait events pemicu beban tertinggi', 'RDS Performance Insights (kini CloudWatch Database Insights)'],
      ['pool Lambda connections while reducing Multi-AZ failover disruption', 'pooling koneksi Lambda dan memangkas gangguan failover Multi-AZ', 'Amazon RDS Proxy']
    ],
    tip: {
      en: 'Top SQL & wait events -> RDS Performance Insights (CloudWatch Database Insights); Lambda pooling + fast failover -> RDS Proxy.',
      id: 'SQL terberat & wait events -> RDS Performance Insights (CloudWatch Database Insights); pooling Lambda + failover cepat -> RDS Proxy.'
    }
  },
  {
    id: 'soa-m03',
    domain: 2,
    task: '2.1',
    select: 2,
    source: 'https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/capacity-mode.html',
    q: {
      en: 'A ticketing platform runs web servers in an EC2 Auto Scaling group and stores seat inventory in Amazon DynamoDB. The web tier experiences recurring weekday morning peaks needing proactive capacity ahead of traffic, while DynamoDB faces sudden, completely unpredictable flash-sale write bursts where throttling must be avoided with zero capacity planning. Which TWO configurations fit? (Select TWO.)',
      id: 'Sebuah platform tiket menjalankan web server di EC2 Auto Scaling group dan menyimpan stok kursi di Amazon DynamoDB. Lapisan web mengalami puncak pagi hari kerja berulang yang butuh kapasitas proaktif sebelum trafik datang, sementara DynamoDB menghadapi lonjakan tulis flash sale tak terduga tanpa throttling dan tanpa capacity planning. Dua konfigurasi mana yang cocok? (Pilih DUA.)'
    },
    options: [
      { en: 'Enable EC2 Auto Scaling predictive scaling to scale out ahead of daily morning peaks.', id: 'Aktifkan EC2 Auto Scaling predictive scaling untuk menambah kapasitas sebelum puncak pagi harian.' },
      { en: 'Configure EC2 Auto Scaling simple scaling with a 30-minute cooldown for morning peaks.', id: 'Konfigurasikan EC2 Auto Scaling simple scaling dengan cooldown 30 menit untuk puncak pagi.' },
      { en: 'Configure the Amazon DynamoDB ticket table to use On-Demand capacity mode.', id: 'Konfigurasikan tabel tiket Amazon DynamoDB untuk memakai mode kapasitas On-Demand.' },
      { en: 'Keep the DynamoDB table in fixed Provisioned capacity mode without Auto Scaling enabled.', id: 'Pertahankan tabel DynamoDB di mode Provisioned tetap tanpa mengaktifkan Auto Scaling.' },
      { en: 'Add Amazon DynamoDB Accelerator (DAX) in front of the table to prevent write throttling.', id: 'Pasang Amazon DynamoDB Accelerator (DAX) di depan tabel untuk mencegah throttling penulisan.' }
    ],
    answer: [0, 2],
    why: {
      en: 'EC2 Auto Scaling predictive scaling uses machine learning on historical load to forecast recurring weekday morning peaks and provision instances before demand hits. DynamoDB On-Demand capacity mode scales instantly for sudden, unpredictable write bursts without capacity planning or throttling.',
      id: 'Predictive scaling di EC2 Auto Scaling memprediksi pola puncak pagi hari kerja dan menyiapkan instance lebih awal. Mode On-Demand di DynamoDB langsung menyerap lonjakan tulis tak terduga tanpa capacity planning atau throttling.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'Simple scaling is reactive only and a 30-minute cooldown delays capacity additions until after traffic has already spiked.', id: 'Simple scaling bersifat reaktif dan cooldown 30 menit membuat penambahan kapasitas terlambat saat trafik sudah melonjak.' },
      { en: '', id: '' },
      { en: 'Fixed Provisioned capacity throttles sudden flash-sale bursts once requests exceed the fixed WCU limit.', id: 'Mode Provisioned tetap langsung mengalami throttling begitu lonjakan tulis melampaui batas WCU tetap.' },
      { en: 'DAX accelerates microsecond reads via in-memory caching; write operations still pass through to DynamoDB and remain subject to write throttling.', id: 'DAX mempercepat pembacaan mikrodetik lewat cache in-memory; penulisan tetap diteruskan ke DynamoDB sehingga masih bisa throttling.' }
    ],
    keywords: [
      ['recurring weekday morning peaks needing proactive capacity', 'puncak pagi hari kerja berulang yang butuh kapasitas proaktif', 'EC2 Auto Scaling predictive scaling'],
      ['completely unpredictable flash-sale write bursts', 'lonjakan tulis flash sale tak terduga', 'DynamoDB On-Demand capacity mode']
    ],
    tip: {
      en: 'Proactive recurring EC2 scale-out -> Predictive scaling; unpredictable DynamoDB write bursts -> On-Demand capacity mode.',
      id: 'Scale-out proaktif pola rutin EC2 -> Predictive scaling; lonjakan tulis DynamoDB tak terduga -> mode On-Demand.'
    }
  },
  {
    id: 'soa-m04',
    domain: 2,
    task: '2.2',
    select: 2,
    source: 'https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-health-checks.html',
    q: {
      en: 'A CloudOps engineer operates a multi-AZ web fleet behind an Application Load Balancer in an EC2 Auto Scaling group, plus a private-subnet internal API needing Route 53 failover without exposing private IPs to the internet. Auto Scaling must replace instances when the web daemon crashes while the OS stays healthy, and Route 53 must detect private API outages securely. Which TWO actions meet both needs? (Select TWO.)',
      id: 'Seorang CloudOps engineer mengelola armada web multi-AZ di belakang Application Load Balancer dalam EC2 Auto Scaling group, ditambah API internal di private subnet yang butuh failover Route 53 tanpa mengekspos IP privat ke internet. Auto Scaling wajib mengganti instance saat daemon web crash meski OS sehat, dan Route 53 harus mendeteksi gangguan API privat secara aman. Dua aksi mana yang memenuhi keduanya? (Pilih DUA.)'
    },
    options: [
      { en: 'Keep the Auto Scaling group on default EC2 status checks with a shorter grace period.', id: 'Pertahankan Auto Scaling group di EC2 status checks default dengan grace period lebih pendek.' },
      { en: 'Enable ELB health checks on the Auto Scaling group so failed ALB targets get replaced.', id: 'Aktifkan ELB health checks pada Auto Scaling group agar target ALB yang gagal diganti otomatis.' },
      { en: 'Point a standard Route 53 HTTP endpoint health check directly at the private API IP.', id: 'Arahkan HTTP endpoint health check standar Route 53 langsung ke IP privat API tersebut.' },
      { en: 'Create a Route 53 health check that monitors the state of an Amazon CloudWatch alarm.', id: 'Buat Route 53 health check yang memantau status sebuah alarm Amazon CloudWatch.' },
      { en: 'Attach Elastic IPs to the private API instances so public Route 53 checkers reach them.', id: 'Pasang Elastic IP ke instance API privat agar pemeriksa publik Route 53 bisa menjangkaunya.' }
    ],
    answer: [1, 3],
    why: {
      en: 'Switching the Auto Scaling group health check type to ELB ensures Auto Scaling replaces instances marked unhealthy by the ALB when the web daemon crashes. For private VPC endpoints with no internet exposure, a Route 53 health check monitoring a CloudWatch alarm drives automated failover safely.',
      id: 'Mengaktifkan tipe health check ELB pada Auto Scaling group memastikan instance diganti otomatis saat daemon web crash menurut ALB. Untuk endpoint privat VPC tanpa ekspos internet, Route 53 health check yang memantau status alarm CloudWatch memicu failover dengan aman.'
    },
    wrong: [
      { en: 'EC2 status checks verify only hypervisor and OS reachability; shortening the grace period never detects a crashed web process.', id: 'EC2 status checks hanya memeriksa hypervisor/OS; memperpendek grace period tetap tidak mendeteksi proses web yang crash.' },
      { en: '', id: '' },
      { en: 'Public AWS Route 53 endpoint health checkers cannot reach private RFC 1918 IP addresses inside a VPC.', id: 'Pemeriksa endpoint publik Route 53 tidak bisa menjangkau alamat IP privat di dalam VPC.' },
      { en: '', id: '' },
      { en: 'Assigning public Elastic IPs violates the requirement not to expose the private API to the internet.', id: 'Memasang Elastic IP publik melanggar syarat untuk tidak mengekspos API privat ke internet.' }
    ],
    keywords: [
      ['web daemon crashes while the OS stays healthy', 'daemon web crash meski OS sehat', 'Aktifkan ELB health checks pada Auto Scaling group'],
      ['Route 53 failover without exposing private IPs', 'failover Route 53 tanpa mengekspos IP privat', 'Route 53 health check berbasis alarm CloudWatch']
    ],
    tip: {
      en: 'Replace crashed web apps in ASG -> ELB health checks; private-VPC Route 53 failover -> CloudWatch alarm health check.',
      id: 'Ganti aplikasi crash di ASG -> ELB health checks; failover Route 53 untuk VPC privat -> health check alarm CloudWatch.'
    }
  },
  {
    id: 'soa-m05',
    domain: 2,
    task: '2.2',
    select: 2,
    source: 'https://docs.aws.amazon.com/r53recovery/latest/dg/arc-zonal-shift.html',
    q: {
      en: 'A production platform runs an Application Load Balancer across three Availability Zones and a separate Network Load Balancer across two Availability Zones with unequal target counts per AZ. Operations needs a fast AWS control to move ALB traffic away from one partially impaired AZ during a gray failure, and balanced NLB traffic across all healthy targets. Which TWO settings satisfy both goals? (Select TWO.)',
      id: 'Sebuah platform produksi menjalankan Application Load Balancer di tiga Availability Zone serta Network Load Balancer terpisah di dua Availability Zone dengan jumlah target tak seimbang per AZ. Tim operasi butuh kontrol AWS cepat untuk mengalihkan trafik ALB keluar dari satu AZ terganggu sebagian saat gray failure, dan trafik NLB merata ke semua target sehat. Dua pengaturan mana yang memenuhi keduanya? (Pilih DUA.)'
    },
    options: [
      { en: 'Disable cross-zone load balancing on the Application Load Balancer nodes.', id: 'Matikan cross-zone load balancing pada node Application Load Balancer.' },
      { en: 'Lower the Route 53 alias record TTL for the regional ALB to 10 seconds.', id: 'Turunkan TTL alias record Route 53 untuk ALB regional menjadi 10 detik.' },
      { en: 'Enable ARC Zonal Shift or Zonal Autoshift on the Application Load Balancer.', id: 'Aktifkan ARC Zonal Shift atau Zonal Autoshift pada Application Load Balancer.' },
      { en: 'Enable sticky sessions on the Network Load Balancer target groups.', id: 'Aktifkan sticky sessions pada target group Network Load Balancer.' },
      { en: 'Enable cross-zone load balancing on the Network Load Balancer target groups.', id: 'Aktifkan cross-zone load balancing pada target group Network Load Balancer.' }
    ],
    answer: [2, 4],
    why: {
      en: 'Amazon Application Recovery Controller (ARC) Zonal Shift and Zonal Autoshift quickly route ALB traffic away from a single impaired AZ during gray failures. Enabling cross-zone load balancing on the NLB target groups (disabled by default on NLB) distributes connections evenly across all healthy targets despite unequal AZ counts.',
      id: 'Amazon Application Recovery Controller (ARC) Zonal Shift dan Zonal Autoshift segera mengalihkan trafik ALB keluar dari satu AZ terganggu saat gray failure. Mengaktifkan cross-zone load balancing pada target group NLB (default mati di NLB) meratakan koneksi ke seluruh target sehat.'
    },
    wrong: [
      { en: 'Disabling cross-zone load balancing on an ALB does not drain traffic away from the impaired Availability Zone node.', id: 'Mematikan cross-zone load balancing di ALB tidak mengeluarkan trafik klien dari node AZ yang terganggu.' },
      { en: 'Route 53 failover operates on the regional ALB endpoint rather than shifting individual Availability Zone nodes out of rotation.', id: 'Route 53 bekerja di level endpoint regional ALB, bukan mengeluarkan satu Availability Zone tertentu dari rotasi ALB.' },
      { en: '', id: '' },
      { en: 'Sticky sessions pin client IPs to a single target and do not rebalance uneven traffic across Availability Zones.', id: 'Sticky sessions mengikat IP klien ke satu target saja dan tidak meratakan beban timpang antar Availability Zone.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['move ALB traffic away from one partially impaired AZ during a gray failure', 'mengalihkan trafik ALB keluar dari satu AZ terganggu sebagian saat gray failure', 'ARC Zonal Shift / Zonal Autoshift'],
      ['unequal target counts per AZ', 'jumlah target tak seimbang per AZ', 'Aktifkan cross-zone load balancing pada NLB']
    ],
    tip: {
      en: 'Isolate one gray-failure AZ on ALB -> ARC Zonal Shift/Autoshift; balance uneven NLB targets -> NLB cross-zone load balancing.',
      id: 'Isolasi satu AZ gray failure di ALB -> ARC Zonal Shift/Autoshift; ratakan target NLB timpang -> NLB cross-zone load balancing.'
    }
  },
  {
    id: 'soa-m06',
    domain: 2,
    task: '2.3',
    select: 2,
    source: 'https://docs.aws.amazon.com/aws-backup/latest/devguide/vault-lock.html',
    q: {
      en: 'A regulated financial firm backs up EBS volumes, DynamoDB tables, and Amazon RDS databases via AWS Backup. Auditors mandate that nobody, including the root user, can delete backups for 7 years and that backups survive primary AWS account compromise. Separately, operators must recover an RDS database to an exact minute before an accidental DROP TABLE. Which TWO controls meet all requirements? (Select TWO.)',
      id: 'Sebuah lembaga keuangan teregulasi mem-backup volume EBS, tabel DynamoDB, dan database Amazon RDS lewat AWS Backup. Kepatuhan mewajibkan tidak seorang pun termasuk root user bisa menghapus backup selama 7 tahun serta backup selamat jika akun AWS utama diretas. Secara terpisah, operator harus bisa memulihkan RDS ke menit tepat sebelum DROP TABLE tak sengaja. Dua kontrol mana yang memenuhi semua syarat? (Pilih DUA.)'
    },
    options: [
      { en: 'Configure AWS Backup Vault Lock in Compliance mode with automated cross-account backup copy.', id: 'Konfigurasikan AWS Backup Vault Lock dalam Compliance mode dengan salinan backup lintas akun.' },
      { en: 'Configure AWS Backup Vault Lock in Governance mode with same-account cross-Region copy.', id: 'Konfigurasikan AWS Backup Vault Lock dalam Governance mode dengan salinan lintas Region di akun sama.' },
      { en: 'Disable RDS automated backups and rely on weekly manual snapshots for per-minute recovery.', id: 'Matikan automated backups RDS dan andalkan snapshot manual mingguan untuk pemulihan per menit.' },
      { en: 'Attach an AWS Backup vault access policy denying delete actions inside the primary account only.', id: 'Pasang vault access policy AWS Backup yang menolak penghapusan di dalam akun utama saja.' },
      { en: 'Keep RDS automated backups enabled so Point-in-Time Restore launches a recovered DB instance.', id: 'Pertahankan automated backups RDS aktif agar Point-in-Time Restore meluncurkan DB instance terpulihkan.' }
    ],
    answer: [0, 4],
    why: {
      en: 'AWS Backup Vault Lock in Compliance mode prevents even the root user from deleting recovery points or shortening 7-year retention, and cross-account copy protects backups inside an isolated account. Keeping RDS automated backups active archives transaction logs continuously so Point-in-Time Restore recovers to any exact second into a new DB instance.',
      id: 'AWS Backup Vault Lock mode Compliance mencegah penghapusan bahkan oleh root user selama 7 tahun, dan salinan lintas akun melindungi backup bila akun utama diretas. Menjaga automated backups RDS tetap aktif menyimpan transaction log kontinu sehingga Point-in-Time Restore bisa pulih tepat ke menit sebelum insiden.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'Governance mode still allows privileged users or root to remove the lock, and same-account copies do not isolate against primary account compromise.', id: 'Mode Governance masih memungkinkan user berhak tinggi/root melepas kunci, dan salinan di akun sama tidak terlindung saat akun utama diretas.' },
      { en: 'Disabling RDS automated backups turns off continuous transaction log archiving and makes Point-in-Time Restore impossible.', id: 'Mematikan automated backups RDS menghentikan pengarsipan transaction log sehingga Point-in-Time Restore tidak bisa dijalankan.' },
      { en: 'A vault access policy in the primary account can be altered by the root user and offers no cross-account isolation.', id: 'Vault access policy di akun utama masih bisa diubah root user dan tidak memberi isolasi lintas akun.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['nobody, including the root user, can delete backups for 7 years', 'tidak seorang pun termasuk root user bisa menghapus backup selama 7 tahun', 'AWS Backup Vault Lock Compliance mode + cross-account copy'],
      ['recover an RDS database to an exact minute', 'memulihkan RDS ke menit tepat', 'Pertahankan RDS automated backups untuk Point-in-Time Restore']
    ],
    tip: {
      en: 'Root-proof backups + account compromise defense -> Vault Lock Compliance + cross-account copy; per-minute RDS recovery -> Automated backups + PITR.',
      id: 'Backup anti-hapus root + tahan akun diretas -> Vault Lock Compliance + cross-account copy; pulih RDS per menit -> Automated backups + PITR.'
    }
  },
  {
    id: 'soa-m07',
    domain: 3,
    task: '3.1',
    select: 2,
    source: 'https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-updating-stacks-changesets.html',
    q: {
      en: 'A CloudOps team manages production Amazon RDS databases and Amazon S3 buckets with AWS CloudFormation. Management requires two safeguards: previewing whether a template edit will replace or delete live resources before updating, and ensuring that stack deletion automatically snapshots the RDS database while preserving the S3 bucket. Which TWO CloudFormation controls enforce both safeguards? (Select TWO.)',
      id: 'Tim CloudOps mengelola database Amazon RDS produksi dan bucket Amazon S3 dengan AWS CloudFormation. Manajemen mewajibkan dua pengaman: mempratinjau apakah edit template akan mengganti atau menghapus resource aktif sebelum update, dan memastikan penghapusan stack otomatis membuat snapshot RDS sambil mempertahankan bucket S3. Dua kontrol CloudFormation mana yang menegakkan keduanya? (Pilih DUA.)'
    },
    options: [
      { en: 'Run cloudformation validate-template via the AWS CLI before executing each stack update.', id: 'Jalankan cloudformation validate-template lewat AWS CLI sebelum mengeksekusi tiap update stack.' },
      { en: 'Create and review a CloudFormation change set before executing each stack update.', id: 'Buat dan tinjau CloudFormation change set sebelum mengeksekusi tiap update stack.' },
      { en: 'Set DeletionPolicy to Snapshot on the RDS database and Retain on the S3 bucket.', id: 'Atur DeletionPolicy ke Snapshot pada database RDS dan Retain pada bucket S3.' },
      { en: 'Run CloudFormation drift detection on the stack right before deleting the stack.', id: 'Jalankan CloudFormation drift detection pada stack tepat sebelum menghapus stack.' },
      { en: 'Add a DependsOn attribute between the RDS database and S3 bucket inside the template.', id: 'Tambahkan atribut DependsOn di antara database RDS dan bucket S3 dalam template.' }
    ],
    answer: [1, 2],
    why: {
      en: 'CloudFormation change sets preview exact resource modifications, highlighting Replacement: True or deletions before live changes run. Setting DeletionPolicy to Snapshot on RDS creates a final backup on stack deletion, while Retain preserves the S3 bucket.',
      id: 'CloudFormation change set mempratinjau dampak update secara persis termasuk penanda Replacement atau penghapusan sebelum dijalankan. Mengatur DeletionPolicy ke Snapshot pada RDS membuat snapshot akhir saat stack dihapus, sementara Retain mempertahankan bucket S3.'
    },
    wrong: [
      { en: 'validate-template checks YAML or JSON syntax only; it never predicts whether live resources will be replaced or deleted.', id: 'validate-template hanya mengecek sintaks YAML/JSON dan tidak pernah memprediksi penggantian atau penghapusan resource.' },
      { en: '', id: '' },
      { en: '', id: '' },
      { en: 'Drift detection reports manual out-of-band console edits; it neither previews template updates nor retains/snapshots resources on delete.', id: 'Drift detection hanya melaporkan edit manual di konsol, bukan mempratinjau update atau menahan/snapshot resource saat hapus.' },
      { en: 'DependsOn controls resource creation and deletion order only; it does not preview updates or snapshot/retain data.', id: 'DependsOn hanya mengatur urutan pembuatan/penghapusan resource, bukan mempratinjau update atau snapshot/retain data.' }
    ],
    keywords: [
      ['previewing whether a template edit will replace or delete live resources', 'mempratinjau apakah edit template akan mengganti atau menghapus resource aktif', 'CloudFormation change set'],
      ['automatically snapshots the RDS database while preserving the S3 bucket', 'otomatis membuat snapshot RDS sambil mempertahankan bucket S3', 'DeletionPolicy: Snapshot dan Retain']
    ],
    tip: {
      en: 'Preview replacements before CloudFormation update -> Change Sets; preserve data on delete -> DeletionPolicy (Snapshot/Retain).',
      id: 'Pratinjau replacement sebelum update CloudFormation -> Change Sets; lindungi data saat hapus -> DeletionPolicy (Snapshot/Retain).'
    }
  },
  {
    id: 'soa-m08',
    domain: 3,
    task: '3.1',
    select: 2,
    source: 'https://docs.aws.amazon.com/prescriptive-guidance/latest/terraform-aws-provider-best-practices/structure.html',
    q: {
      en: 'Five CloudOps engineers manage shared AWS infrastructure using Terraform stored in Git. Concurrent laptop runs of terraform apply recently corrupted shared state, and unreviewed local changes bypassed peer review. Which TWO practices prevent concurrent state corruption and enforce auditable peer-reviewed deployments? (Select TWO.)',
      id: 'Lima CloudOps engineer mengelola infrastruktur AWS bersama memakai Terraform di Git. Eksekusi terraform apply bersamaan dari laptop baru-baru ini merusak state bersama, dan perubahan lokal tanpa tinjauan lolos tanpa peer review. Dua praktik mana yang mencegah kerusakan state bersamaan dan menegakkan deployment teraudit dengan peer review? (Pilih DUA.)'
    },
    options: [
      { en: 'Store state in an encrypted, versioned Amazon S3 remote backend with state locking enabled.', id: 'Simpan state di remote backend Amazon S3 terenkripsi dan berversi dengan state locking aktif.' },
      { en: 'Commit each engineer local terraform.tfstate file into a personal Git branch after apply.', id: 'Commit file terraform.tfstate lokal tiap engineer ke branch Git pribadi setelah apply.' },
      { en: 'Disable state locking on the shared backend so multiple engineers deploy in parallel.', id: 'Matikan state locking pada backend bersama agar banyak engineer bisa deploy paralel.' },
      { en: 'Run terraform plan on Git pull requests and execute terraform apply via a CI/CD pipeline.', id: 'Jalankan terraform plan pada pull request Git dan eksekusi terraform apply lewat pipeline CI/CD.' },
      { en: 'Store terraform.tfstate in an unversioned S3 bucket without state locking configured.', id: 'Simpan terraform.tfstate di bucket S3 tanpa versioning dan tanpa konfigurasi state locking.' }
    ],
    answer: [0, 3],
    why: {
      en: 'An encrypted, versioned Amazon S3 remote backend with state locking prevents simultaneous terraform apply runs from overwriting each other and protects sensitive state history. Running terraform plan on Git pull requests and applying only from a CI/CD pipeline ensures peer review and an auditable deployment trail.',
      id: 'Remote backend Amazon S3 yang terenkripsi, berversi, dan memakai state locking mencegah dua terraform apply bersamaan merusak state. Menjalankan terraform plan pada pull request Git dan terraform apply lewat pipeline CI/CD menjamin peer review dan jejak audit.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'Committing .tfstate to Git branches risks exposing sensitive values in version control and never prevents concurrent apply conflicts.', id: 'Commit .tfstate ke branch Git berisiko membocorkan data sensitif dan tidak mencegah bentrokan apply bersamaan.' },
      { en: 'Disabling state locking directly causes concurrent applies to overwrite each other and corrupt shared state.', id: 'Mematikan state locking justru membuat eksekusi bersamaan saling menimpa dan merusak state bersama.' },
      { en: '', id: '' },
      { en: 'An unversioned S3 bucket without state locking still allows concurrent applies to corrupt state and loses rollback history.', id: 'Bucket S3 tanpa versioning dan tanpa state locking tetap membiarkan apply bersamaan merusak state.' }
    ],
    keywords: [
      ['prevent concurrent state corruption', 'mencegah kerusakan state bersamaan', 'Remote S3 backend terenkripsi, berversi + state locking'],
      ['enforce auditable peer-reviewed deployments', 'menegakkan deployment teraudit dengan peer review', 'terraform plan di PR Git + terraform apply lewat CI/CD']
    ],
    tip: {
      en: 'Safe team Terraform on AWS -> encrypted versioned S3 remote state with locking + Git PR plan / CI-CD apply.',
      id: 'Terraform tim yang aman di AWS -> remote state S3 terenkripsi, berversi, dengan locking + plan di PR Git / apply via CI-CD.'
    }
  },
  {
    id: 'soa-m09',
    domain: 3,
    task: '3.2',
    select: 2,
    source: 'https://docs.aws.amazon.com/systems-manager/latest/userguide/systems-manager-state.html',
    q: {
      en: 'A CloudOps team must simplify two operational tasks without writing custom AWS Lambda code: reformat raw JSON EBS impairment events routed from Amazon EventBridge to Amazon SNS into concise human-readable text alerts, and ensure the CloudWatch agent stays installed and running daily across 200 tagged EC2 instances even if manually stopped. Which TWO features meet both goals? (Select TWO.)',
      id: 'Tim CloudOps harus menyederhanakan dua tugas operasional tanpa menulis kode AWS Lambda kustom: memformat ulang JSON mentah event gangguan EBS dari Amazon EventBridge ke Amazon SNS menjadi teks ringkas yang mudah dibaca, dan memastikan CloudWatch agent tetap terpasang serta aktif tiap hari di 200 instance EC2 bertag meski dihentikan manual. Dua fitur mana yang memenuhi keduanya? (Pilih DUA.)'
    },
    options: [
      { en: 'Invoke a custom Python Lambda function from EventBridge to rewrite JSON payloads for SNS.', id: 'Panggil fungsi Lambda Python kustom dari EventBridge untuk menulis ulang payload JSON ke SNS.' },
      { en: 'Run a one-time SSM Run Command script manually whenever an agent stops reporting.', id: 'Jalankan skrip SSM Run Command satu kali secara manual setiap kali agen berhenti melapor.' },
      { en: 'Configure an EventBridge Input Transformer on the SNS target with a clean text template.', id: 'Konfigurasikan EventBridge Input Transformer pada target SNS dengan template teks ringkas.' },
      { en: 'Schedule weekly Amazon EC2 Image Builder runs to restart agents on running instances.', id: 'Jadwalkan eksekusi mingguan Amazon EC2 Image Builder untuk me-restart agen di instance aktif.' },
      { en: 'Create an AWS Systems Manager State Manager association targeting the 200 EC2 instances by tag.', id: 'Buat association AWS Systems Manager State Manager yang menargetkan 200 instance EC2 lewat tag.' }
    ],
    answer: [2, 4],
    why: {
      en: 'An EventBridge Input Transformer maps JSON fields into a clean text template natively before delivery to SNS, requiring zero custom Lambda code. An AWS Systems Manager State Manager association runs on a recurring schedule across tag-targeted EC2 fleets to continuously verify and enforce that the CloudWatch agent remains installed and running.',
      id: 'EventBridge Input Transformer memetakan field JSON ke template teks bersih sebelum dikirim ke SNS tanpa kode Lambda kustom. Association AWS Systems Manager State Manager berjalan rutin pada armada EC2 berbasis tag untuk terus memastikan CloudWatch agent tetap terpasang dan aktif.'
    },
    wrong: [
      { en: 'Writing a custom Python Lambda function violates the requirement to avoid custom Lambda code.', id: 'Menulis fungsi Lambda Python kustom melanggar syarat tanpa menulis kode Lambda kustom.' },
      { en: 'Running SSM Run Command manually is reactive and one-time rather than continuously enforcing desired agent state daily.', id: 'Menjalankan SSM Run Command manual bersifat satu kali dan reaktif, bukan penegakan konfigurasi rutin otomatis.' },
      { en: '', id: '' },
      { en: 'EC2 Image Builder produces new AMIs for future launches and never restarts daemons on already-running instances.', id: 'EC2 Image Builder membuat AMI baru untuk peluncuran mendatang, bukan me-restart agen pada instance yang sedang berjalan.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['reformat raw JSON EBS impairment events', 'memformat ulang JSON mentah event gangguan EBS', 'EventBridge Input Transformer tanpa kode kustom'],
      ['stays installed and running daily across 200 tagged EC2 instances', 'tetap terpasang serta aktif tiap hari di 200 instance EC2 bertag', 'SSM State Manager association berbasis tag']
    ],
    tip: {
      en: 'Zero-code EventBridge JSON formatting -> Input Transformer; continuous EC2 desired-state enforcement -> SSM State Manager.',
      id: 'Format ulang JSON EventBridge tanpa kode -> Input Transformer; tegakkan kondisi agen EC2 rutin -> SSM State Manager.'
    }
  },
  {
    id: 'soa-m10',
    domain: 4,
    task: '4.1',
    select: 2,
    source: 'https://docs.aws.amazon.com/singlesignon/latest/userguide/what-is.html',
    q: {
      en: 'An enterprise with 35 AWS accounts in AWS Organizations wants to replace per-account static IAM users with centralized SSO federated to its corporate SAML 2.0 IdP, and prevent member accounts in a European OU from creating regional resources outside eu-central-1 and eu-west-1 while keeping global services like IAM working. Which TWO controls satisfy both needs? (Select TWO.)',
      id: 'Sebuah perusahaan dengan 35 akun AWS di AWS Organizations ingin mengganti IAM user statis per akun dengan SSO terpusat yang terfederasi ke IdP SAML 2.0 korporat, serta mencegah akun anggota di OU Eropa membuat resource regional di luar eu-central-1 dan eu-west-1 sambil menjaga layanan global seperti IAM tetap berjalan. Dua kontrol mana yang memenuhi keduanya? (Pilih DUA.)'
    },
    options: [
      { en: 'Configure separate IAM SAML providers and static IAM users inside all 35 accounts.', id: 'Konfigurasikan IAM SAML provider terpisah dan IAM user statis di seluruh 35 akun.' },
      { en: 'Enable AWS IAM Identity Center connected to the SAML 2.0 IdP with Permission Sets.', id: 'Aktifkan AWS IAM Identity Center yang terhubung ke IdP SAML 2.0 dengan Permission Sets.' },
      { en: 'Deploy an AWS Config managed rule to flag resources launched outside eu-central-1 and eu-west-1.', id: 'Deploy aturan terkelola AWS Config untuk menandai resource yang dibuat di luar eu-central-1 dan eu-west-1.' },
      { en: 'Attach a Deny SCP blocking all actions outside the two EU Regions with no NotAction exemption.', id: 'Pasang SCP Deny yang memblokir semua aksi di luar dua Region EU tanpa pengecualian NotAction.' },
      { en: 'Attach a Deny SCP on the EU OU using NotAction for IAM and Route 53 with aws:RequestedRegion.', id: 'Pasang SCP Deny pada OU Eropa memakai NotAction untuk IAM dan Route 53 dengan aws:RequestedRegion.' }
    ],
    answer: [1, 4],
    why: {
      en: 'AWS IAM Identity Center integrates with AWS Organizations and a corporate SAML 2.0 IdP to provide centralized temporary-credential SSO across all 35 accounts via Permission Sets. A Deny SCP conditioned on aws:RequestedRegion with a NotAction list for global services (IAM, Route 53, CloudFront, Support) preventatively enforces EU residency without breaking global control planes.',
      id: 'AWS IAM Identity Center terintegrasi dengan AWS Organizations dan IdP SAML 2.0 korporat untuk SSO terpusat berkredensial sementara lintas 35 akun. SCP Deny dengan kondisi aws:RequestedRegion dan pengecualian NotAction untuk layanan global mencegah pembuatan resource di luar EU tanpa mematikan layanan global.'
    },
    wrong: [
      { en: 'Duplicating SAML providers and keeping static IAM users across 35 accounts fails centralized SSO and adds heavy toil.', id: 'Menduplikasi SAML provider dan mempertahankan IAM user statis di 35 akun gagal memenuhi SSO terpusat dan menambah beban kerja.' },
      { en: '', id: '' },
      { en: 'AWS Config rules are detective controls that report violations after creation rather than preventing non-EU launches upfront.', id: 'Aturan AWS Config bersifat detektif (melapor setelah terbuat), bukan mencegah pembuatan resource di luar EU.' },
      { en: 'Omitting NotAction for global services blocks IAM, Route 53, and CloudFront calls whose global endpoints run in us-east-1.', id: 'Tanpa NotAction untuk layanan global, panggilan IAM, Route 53, dan CloudFront di us-east-1 ikut terblokir.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['centralized SSO federated to its corporate SAML 2.0 IdP', 'SSO terpusat yang terfederasi ke IdP SAML 2.0 korporat', 'AWS IAM Identity Center + Permission Sets'],
      ['prevent member accounts in a European OU from creating regional resources', 'mencegah akun anggota di OU Eropa membuat resource regional', 'SCP Deny + NotAction layanan global + aws:RequestedRegion']
    ],
    tip: {
      en: 'Multi-account workforce SSO -> IAM Identity Center; preventative Region lock preserving IAM/Route 53 -> SCP Deny + NotAction + aws:RequestedRegion.',
      id: 'SSO karyawan multi-akun -> IAM Identity Center; kunci Region preventif tanpa matikan IAM/Route 53 -> SCP Deny + NotAction + aws:RequestedRegion.'
    }
  },
  {
    id: 'soa-m11',
    domain: 4,
    task: '4.2',
    select: 2,
    source: 'https://docs.aws.amazon.com/AmazonS3/latest/userguide/bucket-key.html',
    q: {
      en: 'A compliance team stores millions of frequently accessed objects in an Amazon S3 bucket encrypted with a customer managed KMS key. Finance wants to significantly reduce AWS KMS API request charges without switching away from the customer managed KMS key, and Security requires blocking every unencrypted HTTP request to the bucket. Which TWO S3 settings meet both needs? (Select TWO.)',
      id: 'Tim kepatuhan menyimpan jutaan objek yang sering diakses di bucket Amazon S3 terenkripsi customer managed KMS key. Tim keuangan ingin memangkas biaya permintaan API AWS KMS secara signifikan tanpa mengganti customer managed KMS key, dan tim keamanan mewajibkan penolakan semua request HTTP tak terenkripsi. Dua pengaturan S3 mana yang memenuhi keduanya? (Pilih DUA.)'
    },
    options: [
      { en: 'Enable Amazon S3 Bucket Keys on the bucket to cut KMS API call volume.', id: 'Aktifkan Amazon S3 Bucket Keys pada bucket untuk menurunkan volume panggilan KMS.' },
      { en: 'Change default bucket encryption from SSE-KMS to SSE-S3 managed keys.', id: 'Ubah enkripsi default bucket dari SSE-KMS menjadi kunci terkelola SSE-S3.' },
      { en: 'Add an Explicit Allow bucket policy statement when aws:SecureTransport equals true.', id: 'Tambahkan pernyataan Explicit Allow di bucket policy saat aws:SecureTransport bernilai true.' },
      { en: 'Add an Explicit Deny bucket policy statement when aws:SecureTransport equals false.', id: 'Tambahkan pernyataan Explicit Deny di bucket policy saat aws:SecureTransport bernilai false.' },
      { en: 'Enable S3 Block Public Access on the bucket to block unencrypted HTTP calls.', id: 'Aktifkan S3 Block Public Access pada bucket untuk memblokir panggilan HTTP tak terenkripsi.' }
    ],
    answer: [0, 3],
    why: {
      en: 'Amazon S3 Bucket Keys generate a short-lived bucket-level key from your customer managed KMS key, cutting AWS KMS request traffic and costs by up to 99% while keeping SSE-KMS protection. Adding an Explicit Deny bucket policy when aws:SecureTransport is false strictly blocks every unencrypted HTTP request regardless of IAM Allow policies.',
      id: 'Amazon S3 Bucket Keys memakai kunci level bucket berumur pendek dari customer managed KMS key sehingga memangkas panggilan dan biaya API KMS hingga 99% tanpa melepas SSE-KMS. Explicit Deny saat aws:SecureTransport bernilai false menolak keras semua request HTTP tanpa enkripsi.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'Switching to SSE-S3 violates the requirement to keep encrypting with the customer managed KMS key.', id: 'Berpindah ke SSE-S3 melanggar syarat tetap memakai customer managed KMS key.' },
      { en: 'An Allow statement on aws:SecureTransport true does not block HTTP if an identity policy grants s3:* access.', id: 'Pernyataan Allow pada aws:SecureTransport true tidak memblokir HTTP bila IAM policy memberi akses s3:*.' },
      { en: '', id: '' },
      { en: 'S3 Block Public Access prevents public bucket exposure via ACLs/policies, not authenticated unencrypted HTTP requests.', id: 'S3 Block Public Access mencegah akses publik lewat ACL/policy, bukan memblokir request HTTP terautentikasi.' }
    ],
    keywords: [
      ['reduce AWS KMS API request charges without switching away from the customer managed KMS key', 'memangkas biaya permintaan API AWS KMS secara signifikan tanpa mengganti customer managed KMS key', 'Aktifkan Amazon S3 Bucket Keys'],
      ['blocking every unencrypted HTTP request', 'penolakan semua request HTTP tak terenkripsi', 'Explicit Deny dengan kondisi aws:SecureTransport = false']
    ],
    tip: {
      en: 'Cut S3 SSE-KMS API costs up to 99% -> S3 Bucket Keys; block HTTP -> Explicit Deny aws:SecureTransport=false.',
      id: 'Pangkas biaya API S3 SSE-KMS hingga 99% -> S3 Bucket Keys; blokir HTTP -> Explicit Deny aws:SecureTransport=false.'
    }
  },
  {
    id: 'soa-m12',
    domain: 5,
    task: '5.1',
    select: 2,
    source: 'https://docs.aws.amazon.com/vpc/latest/privatelink/vpc-endpoints-s3.html',
    q: {
      en: 'A multi-AZ workload in private subnets across three Availability Zones sends 40 TB/month to Amazon S3 and DynamoDB plus 25 TB/month to external third-party internet APIs. All three private subnets share one NAT Gateway in AZ-a, creating high NAT charges, cross-AZ fees, and a single point of failure. Which TWO changes eliminate per-GB charges for S3/DynamoDB, cut cross-AZ costs, and remove the single point of failure? (Select TWO.)',
      id: 'Workload multi-AZ di private subnet pada tiga Availability Zone mengirim 40 TB/bulan ke Amazon S3 dan DynamoDB ditambah 25 TB/bulan ke API internet pihak ketiga. Ketiga private subnet berbagi satu NAT Gateway di AZ-a sehingga menimbulkan biaya NAT tinggi, biaya lintas AZ, dan single point of failure. Dua perubahan mana yang menghapus biaya per-GB S3/DynamoDB, menekan biaya lintas AZ, dan menghilangkan single point of failure? (Pilih DUA.)'
    },
    options: [
      { en: 'Create Interface VPC Endpoints for S3 and DynamoDB across all three private subnets.', id: 'Buat Interface VPC Endpoints untuk S3 dan DynamoDB di ketiga private subnet.' },
      { en: 'Create Gateway VPC Endpoints for S3 and DynamoDB in the private subnet route tables.', id: 'Buat Gateway VPC Endpoints untuk S3 dan DynamoDB di route table private subnet.' },
      { en: 'Deploy one NAT Gateway per AZ and route each private subnet 0.0.0.0/0 locally.', id: 'Deploy satu NAT Gateway per AZ lalu arahkan 0.0.0.0/0 tiap private subnet secara lokal.' },
      { en: 'Deploy a second NAT Gateway inside AZ-a and split the three subnets across both.', id: 'Deploy NAT Gateway kedua di dalam AZ-a lalu bagi ketiga subnet ke keduanya.' },
      { en: 'Replace the NAT Gateway with an Egress-Only Internet Gateway for the IPv4 APIs.', id: 'Ganti NAT Gateway dengan Egress-Only Internet Gateway untuk API IPv4 tersebut.' }
    ],
    answer: [1, 2],
    why: {
      en: 'Gateway VPC Endpoints for S3 and DynamoDB have zero hourly and zero per-GB data processing charges, removing the 40 TB/month from NAT Gateways completely. Deploying one NAT Gateway per Availability Zone with local 0.0.0.0/0 routes eliminates cross-AZ transfer fees for the 25 TB/month of external API traffic and removes the AZ-a single point of failure.',
      id: 'Gateway VPC Endpoints untuk S3 dan DynamoDB gratis tanpa biaya per jam maupun per GB sehingga 40 TB/bulan langsung keluar dari NAT Gateway. Memasang satu NAT Gateway per AZ dengan rute lokal menghapus biaya transfer lintas AZ untuk 25 TB/bulan API eksternal sekaligus menghilangkan single point of failure di AZ-a.'
    },
    wrong: [
      { en: 'Interface VPC Endpoints still incur hourly per-AZ charges and per-GB data processing charges on 40 TB, failing to eliminate per-GB charges.', id: 'Interface VPC Endpoints tetap mengenakan biaya per jam per AZ dan biaya per GB pada 40 TB sehingga tidak menghapus biaya per GB.' },
      { en: '', id: '' },
      { en: '', id: '' },
      { en: 'Putting a second NAT Gateway in AZ-a still incurs cross-AZ fees from AZ-b and AZ-c and still fails during an AZ-a outage.', id: 'Menaruh NAT Gateway kedua di AZ-a tetap terkena biaya lintas AZ dari AZ-b/AZ-c dan tetap gagal saat AZ-a padam.' },
      { en: 'Egress-Only Internet Gateways work for IPv6 traffic only, not IPv4 external internet API calls.', id: 'Egress-Only Internet Gateway hanya bekerja untuk IPv6, bukan panggilan API eksternal IPv4.' }
    ],
    keywords: [
      ['eliminate per-GB charges for S3/DynamoDB', 'menghapus biaya per-GB S3/DynamoDB', 'Gateway VPC Endpoints (gratis per jam & per GB)'],
      ['cut cross-AZ costs, and remove the single point of failure', 'menekan biaya lintas AZ, dan menghilangkan single point of failure', 'Satu NAT Gateway per AZ dengan rute lokal']
    ],
    tip: {
      en: 'Zero-fee private S3/DynamoDB routing -> Gateway VPC Endpoints; multi-AZ IPv4 egress HA + no cross-AZ fee -> 1 NAT Gateway per AZ.',
      id: 'Rute privat S3/DynamoDB gratis -> Gateway VPC Endpoints; HA egress IPv4 multi-AZ tanpa biaya lintas AZ -> 1 NAT Gateway per AZ.'
    }
  },
  {
    id: 'soa-m13',
    domain: 5,
    task: '5.2',
    select: 2,
    source: 'https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/private-content-restricting-access-to-s3.html',
    q: {
      en: 'A CloudOps engineer deploys a static website at app.example.com using Amazon CloudFront backed by a private Amazon S3 bucket encrypted with SSE-KMS in eu-central-1. Direct S3 bucket URLs must be rejected while S3 Block Public Access stays enabled, and CloudFront must serve HTTPS with a public ACM certificate. Which TWO steps are required? (Select TWO.)',
      id: 'Seorang CloudOps engineer men-deploy situs statis di app.example.com memakai Amazon CloudFront dengan backend bucket Amazon S3 privat terenkripsi SSE-KMS di eu-central-1. URL S3 langsung harus ditolak sambil menjaga S3 Block Public Access aktif, dan CloudFront wajib melayani HTTPS memakai sertifikat publik ACM. Dua langkah mana yang wajib dilakukan? (Pilih DUA.)'
    },
    options: [
      { en: 'Request and validate the public ACM TLS certificate for app.example.com in us-east-1.', id: 'Minta dan validasi sertifikat TLS publik ACM untuk app.example.com di us-east-1.' },
      { en: 'Request and validate the public ACM TLS certificate for app.example.com in eu-central-1.', id: 'Minta dan validasi sertifikat TLS publik ACM untuk app.example.com di eu-central-1.' },
      { en: 'Configure legacy CloudFront Origin Access Identity (OAI) for the SSE-KMS S3 bucket.', id: 'Konfigurasikan CloudFront Origin Access Identity (OAI) lama untuk bucket S3 SSE-KMS.' },
      { en: 'Enable S3 static website hosting and turn off S3 Block Public Access on the bucket.', id: 'Aktifkan S3 static website hosting dan matikan S3 Block Public Access pada bucket.' },
      { en: 'Configure CloudFront Origin Access Control (OAC) and restrict the bucket policy with AWS:SourceArn.', id: 'Konfigurasikan CloudFront Origin Access Control (OAC) dan batasi bucket policy dengan AWS:SourceArn.' }
    ],
    answer: [0, 4],
    why: {
      en: 'Amazon CloudFront requires public ACM TLS certificates to reside in the us-east-1 Region regardless of where the S3 origin lives. CloudFront Origin Access Control (OAC) supports SSE-KMS encrypted private S3 buckets while keeping S3 Block Public Access enabled and limiting the bucket policy to your distribution AWS:SourceArn.',
      id: 'Amazon CloudFront mewajibkan sertifikat TLS publik ACM berada di Region us-east-1 meskipun bucket origin berada di eu-central-1. CloudFront Origin Access Control (OAC) mendukung bucket S3 privat terenkripsi SSE-KMS sambil menjaga S3 Block Public Access aktif dengan kondisi AWS:SourceArn.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'An ACM certificate issued in eu-central-1 cannot be attached to a global Amazon CloudFront distribution.', id: 'Sertifikat ACM yang dibuat di eu-central-1 tidak bisa dipasang pada distribusi global Amazon CloudFront.' },
      { en: 'Legacy Origin Access Identity (OAI) does not natively support SSE-KMS encrypted S3 origins; AWS recommends OAC.', id: 'Origin Access Identity (OAI) lama tidak mendukung origin S3 terenkripsi SSE-KMS secara native; AWS merekomendasikan OAC.' },
      { en: 'Turning off Block Public Access and enabling static website endpoints exposes direct S3 access, violating the requirement.', id: 'Mematikan Block Public Access dan mengaktifkan static website endpoint membuka akses langsung ke S3 sehingga melanggar syarat.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['CloudFront must serve HTTPS with a public ACM certificate', 'CloudFront wajib melayani HTTPS memakai sertifikat publik ACM', 'Buat sertifikat ACM di us-east-1'],
      ['private Amazon S3 bucket encrypted with SSE-KMS', 'bucket Amazon S3 privat terenkripsi SSE-KMS', 'Gunakan CloudFront OAC + kondisi AWS:SourceArn']
    ],
    tip: {
      en: 'CloudFront custom HTTPS + private SSE-KMS S3 origin -> ACM certificate in us-east-1 + CloudFront OAC (not OAI).',
      id: 'CloudFront HTTPS kustom + origin S3 privat SSE-KMS -> sertifikat ACM di us-east-1 + CloudFront OAC (bukan OAI).'
    }
  },
  {
    id: 'soa-m14',
    domain: 5,
    task: '5.3',
    select: 2,
    source: 'https://docs.aws.amazon.com/vpc/latest/reachability/what-is-reachability-analyzer.html',
    q: {
      en: 'A networking team investigates two separate problems: an EC2 instance in VPC-A cannot reach an RDS database in VPC-B across Transit Gateway and engineers must identify the exact blocking security group, NACL, or route without sending live packets, and hybrid users over Site-to-Site VPN and Direct Connect report intermittent packet loss and high RTT that must be tracked without OS agents. Which TWO tools fit? (Select TWO.)',
      id: 'Tim jaringan menyelidiki dua masalah terpisah: instance EC2 di VPC-A tidak bisa menjangkau RDS di VPC-B lewat Transit Gateway dan engineer wajib menunjuk security group, NACL, atau rute pemblokir tanpa mengirim paket nyata, sementara pengguna hybrid lewat Site-to-Site VPN dan Direct Connect melaporkan packet loss intermiten dan RTT tinggi yang harus dipantau tanpa agen OS. Dua alat mana yang tepat? (Pilih DUA.)'
    },
    options: [
      { en: 'Enable VPC Flow Logs on both VPCs to pinpoint the exact blocking rule without live packets.', id: 'Aktifkan VPC Flow Logs di kedua VPC untuk menunjuk aturan pemblokir tanpa paket nyata.' },
      { en: 'Deploy CloudWatch Network Flow Monitor agents to monitor hybrid VPN packet loss agentlessly.', id: 'Pasang agen CloudWatch Network Flow Monitor untuk memantau packet loss VPN hybrid tanpa agen.' },
      { en: 'Run Amazon VPC Reachability Analyzer between the EC2 host and the RDS endpoint.', id: 'Jalankan Amazon VPC Reachability Analyzer antara host EC2 dan endpoint RDS.' },
      { en: 'Configure Amazon CloudWatch Network Monitor probes across the hybrid VPN and DX paths.', id: 'Konfigurasikan probe Amazon CloudWatch Network Monitor di jalur hybrid VPN dan Direct Connect.' },
      { en: 'Enable Amazon CloudWatch Internet Monitor to diagnose private VPN and Transit Gateway paths.', id: 'Aktifkan Amazon CloudWatch Internet Monitor untuk mendiagnosis jalur privat VPN dan Transit Gateway.' }
    ],
    answer: [2, 3],
    why: {
      en: 'Amazon VPC Reachability Analyzer statically evaluates route tables, security groups, NACLs, and Transit Gateway attachments without sending live traffic to name the exact blocking component. Amazon CloudWatch Network Monitor (referred to as Network Synthetic Monitor in current docs) provides fully managed, agentless probes measuring packet loss and RTT across hybrid VPN and Direct Connect links.',
      id: 'Amazon VPC Reachability Analyzer menganalisis route table, security group, NACL, dan Transit Gateway secara statis tanpa paket nyata untuk menunjuk komponen pemblokir. Amazon CloudWatch Network Monitor (kini disebut Network Synthetic Monitor) memantau packet loss dan RTT pada jalur hybrid VPN dan Direct Connect tanpa agen OS.'
    },
    wrong: [
      { en: 'VPC Flow Logs require live network traffic and show only ACCEPT/REJECT metadata without identifying which SG, NACL, or route rule blocked packets.', id: 'VPC Flow Logs butuh paket live dan hanya mencatat ACCEPT/REJECT tanpa menunjuk aturan SG, NACL, atau rute spesifik.' },
      { en: 'Network Flow Monitor requires installing lightweight agents on EC2/EKS and focuses on AWS compute/service TCP flows rather than agentless hybrid probes.', id: 'Network Flow Monitor memakai agen di EC2/EKS untuk aliran TCP di dalam AWS, bukan pemantauan hybrid tanpa agen.' },
      { en: '', id: '' },
      { en: '', id: '' },
      { en: 'CloudWatch Internet Monitor observes public internet and local ISP weather rather than private Site-to-Site VPN or Transit Gateway routing.', id: 'CloudWatch Internet Monitor memantau internet publik dan ISP lokal, bukan jalur privat VPN atau Transit Gateway.' }
    ],
    keywords: [
      ['identify the exact blocking security group, NACL, or route without sending live packets', 'menunjuk security group, NACL, atau rute pemblokir tanpa mengirim paket nyata', 'Amazon VPC Reachability Analyzer'],
      ['Site-to-Site VPN and Direct Connect report intermittent packet loss and high RTT', 'Site-to-Site VPN dan Direct Connect melaporkan packet loss intermiten dan RTT tinggi', 'CloudWatch Network Monitor (Network Synthetic Monitor)']
    ],
    tip: {
      en: 'Static VPC/TGW blocking rule check -> VPC Reachability Analyzer; agentless hybrid VPN/DX packet loss & RTT -> CloudWatch Network Monitor.',
      id: 'Cek aturan pemblokir statis VPC/TGW -> VPC Reachability Analyzer; packet loss & RTT hybrid tanpa agen -> CloudWatch Network Monitor.'
    }
  }
];
