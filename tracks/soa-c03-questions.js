/* AWS Certified CloudOps Engineer - Associate (SOA-C03) - Original Bilingual Practice Question Bank */
window.SOA_QUESTIONS = [
  // ===================== DOMAIN 1: Monitoring, Logging, Analysis, Remediation, and Performance Optimization (27 questions) =====================
  {
    id: 'soa-d1-01',
    domain: 1,
    task: '1.1',
    q: {
      en: 'A CloudOps engineer manages 80 Amazon EC2 Linux instances in an Auto Scaling group and needs to monitor OS-level memory utilization, disk space usage, and application log files centrally in Amazon CloudWatch. Which approach is the MOST operationally efficient?',
      id: 'Seorang CloudOps engineer mengelola 80 instance Amazon EC2 Linux di dalam Auto Scaling group dan perlu memantau pemakaian memori level OS, ruang disk, serta file log aplikasi secara terpusat di Amazon CloudWatch. Pendekatan mana yang PALING efisien secara operasional?'
    },
    options: [
      { en: 'Install the CloudWatch agent on the AMI, store the agent configuration in AWS Systems Manager Parameter Store, and attach an IAM role with CloudWatchAgentServerPolicy.', id: 'Pasang CloudWatch agent di AMI, simpan konfigurasi agen di AWS Systems Manager Parameter Store, dan pasang IAM role dengan CloudWatchAgentServerPolicy.' },
      { en: 'Enable CloudWatch detailed monitoring on the EC2 instances and view memory and disk metrics directly in the EC2 console.', id: 'Aktifkan CloudWatch detailed monitoring pada instance EC2 lalu lihat metrik memori dan disk langsung di konsol EC2.' },
      { en: 'Schedule a cron job on each EC2 instance to push memory and disk metrics to CloudWatch using hardcoded IAM access keys.', id: 'Jadwalkan cron job di tiap instance EC2 untuk mengirim metrik memori dan disk ke CloudWatch memakai IAM access keys yang di-hardcode.' },
      { en: 'Enable VPC Flow Logs for the EC2 subnets and parse memory utilization events using Amazon Athena.', id: 'Aktifkan VPC Flow Logs untuk subnet EC2 lalu parsing event pemakaian memori memakai Amazon Athena.' }
    ],
    answer: 0,
    why: {
      en: 'Memory and disk utilization are guest OS-level metrics that the EC2 hypervisor cannot see by default. Installing the unified CloudWatch agent and storing its JSON config in SSM Parameter Store lets Auto Scaling instances fetch a consistent configuration automatically using an IAM role.',
      id: 'Pemakaian memori dan disk adalah metrik level OS tamu yang tidak terlihat oleh hypervisor secara default. Memasang CloudWatch agent dan menyimpan konfigurasinya di SSM Parameter Store membuat seluruh instance di Auto Scaling otomatis mengambil konfigurasi seragam dengan IAM role.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'Detailed monitoring only increases default EC2 metric frequency from 5 minutes to 1 minute; it still does not collect guest OS memory or disk space metrics.', id: 'Detailed monitoring hanya mempercepat frekuensi metrik bawaan EC2 dari 5 menit jadi 1 menit, tetap tidak mengumpulkan metrik memori atau disk OS.' },
      { en: 'Custom cron scripts with hardcoded IAM access keys create security risks and heavy maintenance overhead compared to the unified CloudWatch agent with an IAM role.', id: 'Skrip cron kustom dengan access key yang di-hardcode berisiko keamanan tinggi dan repot dirawat dibanding CloudWatch agent dengan IAM role.' },
      { en: 'VPC Flow Logs only capture IP network traffic metadata, not operating system memory or disk metrics.', id: 'VPC Flow Logs hanya mencatat metadata lalu lintas jaringan IP, bukan metrik memori atau disk sistem operasi.' }
    ],
    keywords: [
      ['OS-level memory utilization, disk space', 'memori & disk level OS', 'Metrik OS wajib pakai CloudWatch agent'],
      ['Auto Scaling group', 'armada dinamis', 'Simpan config agen di SSM Parameter Store agar seragam']
    ],
    tip: {
      en: 'EC2 memory/disk metrics + logs at scale → CloudWatch agent + config in SSM Parameter Store',
      id: 'Metrik memori/disk + log EC2 skala besar → CloudWatch agent + config di SSM Parameter Store'
    }
  },
  {
    id: 'soa-d1-02',
    domain: 1,
    task: '1.1',
    q: {
      en: 'An engineering team receives separate pager alerts whenever CPU utilization, ALB 5XX errors, and latency alarms trigger during the same outage. The CloudOps engineer wants to reduce alarm noise by sending a single Amazon SNS notification only when both the high CPU alarm and the ALB 5XX alarm are in ALARM state, and also wants to automatically reboot the EC2 instance if that combined condition occurs. What is true about using a CloudWatch composite alarm here?',
      id: 'Sebuah tim engineering menerima alert terpisah setiap kali alarm CPU, error ALB 5XX, dan latensi menyala bersamaan saat gangguan. CloudOps engineer ingin mengurangi alarm noise dengan mengirim satu notifikasi Amazon SNS hanya saat alarm CPU tinggi DAN alarm ALB 5XX sama-sama ALARM, sekaligus ingin me-reboot EC2 otomatis saat kondisi gabungan itu terjadi. Mana pernyataan yang benar tentang penggunaan CloudWatch composite alarm di sini?'
    },
    options: [
      { en: 'A composite alarm can directly execute both the SNS notification and the EC2 reboot action without any other service.', id: 'Composite alarm dapat langsung menjalankan notifikasi SNS sekaligus aksi reboot EC2 tanpa layanan lain.' },
      { en: 'A composite alarm can trigger SNS notifications and Systems Manager OpsItems/incidents, but cannot directly run EC2 actions; use an EventBridge rule that matches the composite alarm state change (or a Lambda function subscribed to the SNS topic) to reboot the instance.', id: 'Composite alarm hanya bisa memicu notifikasi SNS dan Systems Manager OpsItems/incidents, bukan aksi EC2 langsung; pakai EventBridge rule yang menangkap perubahan state composite alarm (atau Lambda yang subscribe ke topik SNS) untuk me-reboot instance.' },
      { en: 'Composite alarms cannot combine alarms from different AWS namespaces such as EC2 and Application Load Balancer.', id: 'Composite alarm tidak dapat menggabungkan alarm dari namespace AWS yang berbeda seperti EC2 dan Application Load Balancer.' },
      { en: 'Composite alarms only evaluate metrics at 1-second resolution and require CloudWatch Anomaly Detection to be enabled first.', id: 'Composite alarm hanya mengevaluasi metrik beresolusi 1 detik dan mewajibkan CloudWatch Anomaly Detection aktif terlebih dahulu.' }
    ],
    answer: 1,
    why: {
      en: 'CloudWatch composite alarms combine multiple child alarms with Boolean logic (AND/OR) to cut alarm noise, but their native actions are limited to Amazon SNS notifications and AWS Systems Manager OpsItems/incidents. They do not support direct EC2 or Auto Scaling actions, so automated EC2 reboot must be triggered via SNS → Lambda or EventBridge.',
      id: 'CloudWatch composite alarm menggabungkan beberapa alarm dengan logika AND/OR untuk mengurangi alarm noise, namun aksi bawaannya terbatas pada notifikasi SNS dan Systems Manager OpsItems/incidents. Composite alarm tidak bisa langsung menjalankan aksi EC2 atau Auto Scaling, sehingga reboot harus dijalankan lewat SNS → Lambda atau EventBridge.'
    },
    wrong: [
      { en: 'Composite alarms do not support direct EC2 or Auto Scaling actions; only standard metric alarms can run EC2 actions directly.', id: 'Composite alarm tidak mendukung aksi EC2 atau Auto Scaling secara langsung; hanya standard metric alarm yang bisa.' },
      { en: '', id: '' },
      { en: 'Composite alarms can combine any alarms within the same Region and account regardless of service namespace.', id: 'Composite alarm bebas menggabungkan alarm dari namespace layanan berbeda dalam satu Region dan akun.' },
      { en: 'Composite alarms evaluate child alarm states, not 1-second metrics, and do not depend on Anomaly Detection.', id: 'Composite alarm mengevaluasi status alarm anaknya, bukan metrik 1 detik, dan tidak bergantung pada Anomaly Detection.' }
    ],
    keywords: [
      ['reduce alarm noise', 'kurangi banjir alert', 'Fungsi utama CloudWatch Composite Alarm'],
      ['automatically reboot the EC2 instance', 'reboot EC2 otomatis', 'Composite alarm tidak bisa jalankan aksi EC2 langsung']
    ],
    tip: {
      en: 'Composite alarm actions = SNS & SSM OpsItems/incidents ONLY (no direct EC2/ASG actions)',
      id: 'Aksi Composite Alarm = HANYA SNS & SSM OpsItems/incidents (bukan EC2/ASG langsung)'
    }
  },
  {
    id: 'soa-d1-03',
    domain: 1,
    task: '1.1',
    q: {
      en: 'An enterprise runs workloads across 12 AWS accounts in three AWS Regions. The operations center wants a single unified dashboard in a dedicated monitoring account that displays real-time CloudWatch metrics, logs, and alarm states from all 12 accounts without copying log data into S3. Which solution meets this requirement with the LEAST operational overhead?',
      id: 'Sebuah perusahaan menjalankan workload di 12 akun AWS pada tiga AWS Region. Pusat operasi menginginkan satu dasbor terpadu di akun monitoring khusus yang menampilkan metrik CloudWatch, log, dan status alarm real-time dari seluruh 12 akun tanpa menyalin data log ke S3. Solusi mana yang memenuhi kebutuhan ini dengan beban operasional PALING kecil?'
    },
    options: [
      { en: 'Deploy a Lambda function in each member account to export CloudWatch metrics every minute to a DynamoDB table in the monitoring account.', id: 'Deploy fungsi Lambda di tiap member account untuk mengekspor metrik CloudWatch tiap menit ke tabel DynamoDB di akun monitoring.' },
      { en: 'Create an IAM user in the monitoring account and share its credentials across all 12 accounts to push duplicate custom metrics.', id: 'Buat IAM user di akun monitoring lalu bagikan kredensialnya ke 12 akun untuk mengirim metrik kustom duplikat.' },
      { en: 'Configure CloudWatch cross-account observability (Observability Access Manager) linking the 12 source accounts to the monitoring account, and build a cross-account, cross-Region CloudWatch dashboard.', id: 'Konfigurasikan CloudWatch cross-account observability (Observability Access Manager) yang menautkan 12 source account ke akun monitoring, lalu buat dasbor CloudWatch lintas akun dan lintas Region.' },
      { en: 'Stream all CloudWatch Logs via Amazon Data Firehose to an S3 bucket and query them with Amazon Athena every 5 minutes.', id: 'Alirkan semua CloudWatch Logs lewat Amazon Data Firehose ke bucket S3 lalu query dengan Amazon Athena setiap 5 menit.' }
    ],
    answer: 2,
    why: {
      en: 'CloudWatch cross-account observability (OAM) links multiple source accounts to a central monitoring account natively, allowing real-time cross-account, cross-Region dashboards, log queries, and alarm views without duplicating or exporting data.',
      id: 'CloudWatch cross-account observability (OAM) menautkan banyak akun sumber ke satu akun monitoring pusat secara native, sehingga dasbor, query log, dan status alarm lintas akun & lintas Region tampil real-time tanpa menduplikasi data.'
    },
    wrong: [
      { en: 'Building custom Lambda polling and DynamoDB storage adds unnecessary code, cost, and latency.', id: 'Membuat polling Lambda dan tabel DynamoDB kustom menambah kode, biaya, dan keterlambatan yang tidak perlu.' },
      { en: 'Sharing IAM user credentials violates security best practices and duplicates metric storage costs.', id: 'Berbagi kredensial IAM user melanggar praktik keamanan dan menggandakan biaya penyimpanan metrik.' },
      { en: '', id: '' },
      { en: 'Exporting logs to S3 for Athena violates the requirement to avoid copying data to S3 and does not provide real-time alarm dashboards.', id: 'Mengekspor log ke S3 untuk Athena melanggar syarat tanpa salin ke S3 dan tidak menampilkan status alarm real-time.' }
    ],
    keywords: [
      ['12 AWS accounts in three AWS Regions', 'lintas akun & lintas Region', 'Pemicu CloudWatch cross-account observability'],
      ['single unified dashboard', 'satu dasbor terpusat', 'Cross-account, cross-Region CloudWatch dashboard']
    ],
    tip: {
      en: 'Central real-time view across accounts & Regions → CloudWatch cross-account observability (OAM) + cross-Region dashboard',
      id: 'Pantauan real-time lintas akun & Region → CloudWatch cross-account observability (OAM) + dasbor lintas Region'
    }
  },
  {
    id: 'soa-d1-04',
    domain: 1,
    task: '1.1',
    q: {
      en: 'An application writes structured JSON logs to an Amazon CloudWatch Logs log group. A CloudOps engineer needs to trigger an alert whenever more than 20 HTTP 500 errors appear in the logs within a 5-minute window, and also wants to run ad-hoc interactive queries to find the top 10 failing API paths during incidents. Which combination of CloudWatch features should the engineer use?',
      id: 'Sebuah aplikasi menulis log JSON terstruktur ke log group Amazon CloudWatch Logs. Seorang CloudOps engineer perlu memicu alert setiap kali muncul lebih dari 20 error HTTP 500 di log dalam jendela 5 menit, sekaligus ingin menjalankan query interaktif ad-hoc untuk mencari 10 path API yang paling sering gagal saat insiden. Kombinasi fitur CloudWatch mana yang harus dipakai?'
    },
    options: [
      { en: 'CloudWatch Contributor Insights for the alert and CloudWatch Synthetics for the ad-hoc log queries.', id: 'CloudWatch Contributor Insights untuk alert dan CloudWatch Synthetics untuk query log ad-hoc.' },
      { en: 'CloudWatch Container Insights for the alert and CloudTrail Lake for the ad-hoc application log queries.', id: 'CloudWatch Container Insights untuk alert dan CloudTrail Lake untuk query log aplikasi ad-hoc.' },
      { en: 'CloudWatch Logs subscription filter to Amazon S3 for the alert and CloudWatch RUM for querying API paths.', id: 'CloudWatch Logs subscription filter ke Amazon S3 untuk alert dan CloudWatch RUM untuk query path API.' },
      { en: 'A CloudWatch Logs metric filter with a CloudWatch alarm for the 500 error threshold, and CloudWatch Logs Insights for interactive ad-hoc queries.', id: 'CloudWatch Logs metric filter dengan alarm CloudWatch untuk ambang error 500, serta CloudWatch Logs Insights untuk query interaktif ad-hoc.' }
    ],
    answer: 3,
    why: {
      en: 'CloudWatch Logs metric filters extract numeric counts from log patterns (like HTTP 500) so a CloudWatch alarm can trigger alerts, while CloudWatch Logs Insights provides fast interactive query syntax (filter, stats, sort, limit) directly over log groups.',
      id: 'CloudWatch Logs metric filter mengekstrak jumlah kemunculan pola log (seperti HTTP 500) menjadi metrik untuk dipasangi alarm, sedangkan CloudWatch Logs Insights menyediakan bahasa query interaktif cepat langsung di atas log group.'
    },
    wrong: [
      { en: 'CloudWatch Synthetics runs headless canary scripts against endpoints rather than querying application log groups ad hoc.', id: 'CloudWatch Synthetics menjalankan skrip canary terhadap endpoint, bukan melakukan query ad-hoc pada log group.' },
      { en: 'CloudTrail Lake queries AWS API audit events, not custom application JSON logs stored in CloudWatch Logs.', id: 'CloudTrail Lake untuk query log audit API AWS, bukan log aplikasi kustom di CloudWatch Logs.' },
      { en: 'CloudWatch RUM monitors client-side browser telemetry rather than querying server-side CloudWatch Logs.', id: 'CloudWatch RUM memantau telemetri browser sisi klien, bukan query log server di CloudWatch Logs.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['more than 20 HTTP 500 errors appear in the logs', 'hitung pola teks di log untuk alarm', 'Gunakan CloudWatch Logs Metric Filter'],
      ['ad-hoc interactive queries', 'query log cepat saat insiden', 'Gunakan CloudWatch Logs Insights']
    ],
    tip: {
      en: 'Alert on log patterns → Metric Filter; Interactive log search → Logs Insights',
      id: 'Alarm dari teks log → Metric Filter; Query log interaktif → Logs Insights'
    }
  },
  {
    id: 'soa-d1-05',
    domain: 1,
    task: '1.1',
    q: {
      en: 'A streaming media platform has strong daily and weekly traffic cycles: traffic is 10x higher on Friday evenings than on Tuesday mornings. Static CloudWatch alarm thresholds either miss real drops during peak hours or fire false alarms every night. Which CloudWatch feature solves this with the LEAST manual tuning?',
      id: 'Sebuah platform streaming memiliki pola traffic harian dan mingguan yang kontras: traffic Jumat malam 10 kali lebih tinggi dibanding Selasa pagi. Ambang alarm CloudWatch statis sering melewatkan penurunan nyata di jam sibuk atau memicu false alarm setiap malam. Fitur CloudWatch mana yang menyelesaikan ini dengan penyetelan manual PALING sedikit?'
    },
    options: [
      { en: 'CloudWatch Anomaly Detection alarms using machine learning bands.', id: 'Alarm CloudWatch Anomaly Detection yang memakai pita prediksi berbasis machine learning.' },
      { en: 'CloudWatch high-resolution custom metrics published every 1 second.', id: 'Metrik kustom high-resolution CloudWatch yang dikirim setiap 1 detik.' },
      { en: 'Multiple static alarms adjusted manually by an on-call engineer every Friday.', id: 'Beberapa alarm statis yang diubah manual oleh engineer on-call setiap hari Jumat.' },
      { en: 'CloudWatch Logs Live Tail attached to the load balancer log group.', id: 'CloudWatch Logs Live Tail yang dihubungkan ke log group load balancer.' }
    ],
    answer: 0,
    why: {
      en: 'CloudWatch Anomaly Detection applies machine learning to historical metric patterns—automatically modeling daily and weekly seasonality—so alarms trigger only when values fall outside the expected dynamic band.',
      id: 'CloudWatch Anomaly Detection menerapkan ML pada riwayat metrik untuk otomatis mempelajari pola musiman harian dan mingguan, sehingga alarm hanya menyala jika nilai keluar dari pita normal dinamis.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'Higher metric resolution improves granularity but does not adapt a static threshold to seasonal traffic cycles.', id: 'Resolusi metrik lebih rapat hanya memperhalus data, tetapi tidak membuat ambang statis beradaptasi dengan pola musiman.' },
      { en: 'Manual weekly threshold edits are error-prone and operationally inefficient.', id: 'Mengubah ambang secara manual tiap minggu rawan salah dan tidak efisien secara operasional.' },
      { en: 'Live Tail streams raw log lines for real-time debugging rather than seasonal metric alerting.', id: 'Live Tail menampilkan aliran log mentah secara real-time, bukan alarm metrik musiman.' }
    ],
    keywords: [
      ['daily and weekly traffic cycles', 'pola musiman berulang', 'Cocok dengan model ML di Anomaly Detection'],
      ['Static CloudWatch alarm thresholds', 'ambang statis tidak cocok', 'Ganti ke CloudWatch Anomaly Detection']
    ],
    tip: {
      en: 'Seasonal/cyclical metrics where static thresholds fail → CloudWatch Anomaly Detection',
      id: 'Metrik musiman di mana threshold statis gagal → CloudWatch Anomaly Detection'
    }
  },
  {
    id: 'soa-d1-06',
    domain: 1,
    task: '1.1',
    q: {
      en: 'A platform team runs containerized microservices on Amazon EKS and already uses PromQL queries and open-source Grafana dashboards. They want AWS to manage the scaling, availability, and patching of their Prometheus storage and visualization stack. Which AWS services should they adopt?',
      id: 'Sebuah tim platform menjalankan microservices berbasis container di Amazon EKS dan sudah terbiasa memakai query PromQL serta dasbor Grafana open-source. Mereka ingin AWS mengelola scaling, ketersediaan, dan patching dari stack penyimpanan Prometheus serta visualisasinya. Layanan AWS mana yang sebaiknya mereka pakai?'
    },
    options: [
      { en: 'AWS CloudTrail and Amazon QuickSight.', id: 'AWS CloudTrail dan Amazon QuickSight.' },
      { en: 'Amazon Managed Service for Prometheus (AMP) and Amazon Managed Grafana.', id: 'Amazon Managed Service for Prometheus (AMP) dan Amazon Managed Grafana.' },
      { en: 'Amazon CloudWatch Synthetics and AWS X-Ray.', id: 'Amazon CloudWatch Synthetics dan AWS X-Ray.' },
      { en: 'AWS Config and Amazon Athena.', id: 'AWS Config dan Amazon Athena.' }
    ],
    answer: 1,
    why: {
      en: 'Amazon Managed Service for Prometheus (AMP) provides a fully managed, Prometheus-compatible monitoring service supporting PromQL, and Amazon Managed Grafana provides managed Grafana workspaces that natively query AMP and CloudWatch.',
      id: 'Amazon Managed Service for Prometheus (AMP) menyediakan layanan monitoring kompatibel Prometheus (PromQL) terkelola penuh, dan Amazon Managed Grafana menyediakan workspace Grafana terkelola yang langsung terhubung ke AMP dan CloudWatch.'
    },
    wrong: [
      { en: 'CloudTrail records AWS API activity and QuickSight is a business intelligence tool, neither of which runs PromQL or Grafana dashboards.', id: 'CloudTrail mencatat audit API AWS dan QuickSight adalah alat BI, keduanya tidak menjalankan PromQL atau dasbor Grafana.' },
      { en: '', id: '' },
      { en: 'Synthetics runs canary endpoint checks and X-Ray performs distributed tracing, not Prometheus time-series metric storage.', id: 'Synthetics menjalankan uji canary endpoint dan X-Ray untuk distributed tracing, bukan penyimpanan metrik Prometheus.' },
      { en: 'AWS Config tracks resource configuration compliance and Athena queries S3 files with SQL, not Prometheus metrics.', id: 'AWS Config memantau kepatuhan konfigurasi dan Athena menjalankan SQL di S3, bukan metrik Prometheus.' }
    ],
    keywords: [
      ['Amazon EKS', 'cluster Kubernetes', 'Umumnya dipantau memakai stack Prometheus'],
      ['PromQL queries and open-source Grafana', 'PromQL & Grafana terkelola', 'AMP + Amazon Managed Grafana']
    ],
    tip: {
      en: 'Managed Prometheus + PromQL + Grafana on EKS/ECS → AMP + Amazon Managed Grafana',
      id: 'Prometheus/PromQL + Grafana terkelola di EKS/ECS → AMP + Amazon Managed Grafana'
    }
  },
  {
    id: 'soa-d1-07',
    domain: 1,
    task: '1.1',
    q: {
      en: 'A security auditor asks for a record of who deleted an Amazon S3 bucket and who modified an IAM role policy across all AWS Regions in an account over the past 60 days. Amazon CloudWatch Logs does not contain these events. Which service provides this audit history?',
      id: 'Seorang auditor keamanan meminta catatan siapa yang menghapus sebuah bucket Amazon S3 dan siapa yang mengubah IAM role policy di semua AWS Region dalam satu akun selama 60 hari terakhir. Amazon CloudWatch Logs tidak memuat kejadian tersebut. Layanan mana yang menyediakan riwayat audit ini?'
    },
    options: [
      { en: 'Amazon CloudWatch Metrics.', id: 'Amazon CloudWatch Metrics.' },
      { en: 'Amazon EventBridge Scheduler.', id: 'Amazon EventBridge Scheduler.' },
      { en: 'AWS CloudTrail with a multi-Region trail delivering management events to an S3 bucket.', id: 'AWS CloudTrail dengan multi-Region trail yang mengirim management events ke bucket S3.' },
      { en: 'Amazon VPC Flow Logs.', id: 'Amazon VPC Flow Logs.' }
    ],
    answer: 2,
    why: {
      en: 'AWS CloudTrail records AWS API management events (such as DeleteBucket and PutRolePolicy) including caller identity, timestamp, and source IP. A multi-Region trail captures activity across all Regions and stores long-term history in S3.',
      id: 'AWS CloudTrail merekam seluruh management event panggilan API AWS (seperti DeleteBucket dan PutRolePolicy) lengkap dengan identitas pemanggil, waktu, dan IP sumber. Multi-Region trail menangkap aktivitas di semua Region dan menyimpannya jangka panjang di S3.'
    },
    wrong: [
      { en: 'CloudWatch Metrics stores numeric performance time-series data, not API caller audit trails.', id: 'CloudWatch Metrics menyimpan data angka performa, bukan riwayat audit siapa memanggil API.' },
      { en: 'EventBridge Scheduler triggers scheduled tasks and does not log account API history.', id: 'EventBridge Scheduler menjalankan tugas terjadwal dan tidak mencatat riwayat API akun.' },
      { en: '', id: '' },
      { en: 'VPC Flow Logs record network packet metadata inside a VPC, not IAM or S3 control-plane API calls.', id: 'VPC Flow Logs mencatat metadata trafik jaringan VPC, bukan panggilan API IAM atau S3.' }
    ],
    keywords: [
      ['who deleted an Amazon S3 bucket', 'siapa memanggil API apa', 'Ciri khas AWS CloudTrail'],
      ['across all AWS Regions', 'lintas semua Region', 'Gunakan multi-Region trail']
    ],
    tip: {
      en: 'Who called which AWS API (DeleteBucket, IAM changes) → AWS CloudTrail multi-Region trail',
      id: 'Siapa memanggil API AWS apa → AWS CloudTrail multi-Region trail'
    }
  },
  {
    id: 'soa-d1-08',
    domain: 1,
    task: '1.1',
    q: {
      en: 'A CloudOps team wants CloudWatch alarms, AWS Health events, and S3 operational alerts from multiple Regions to be delivered consistently to email, chat channels, and mobile push endpoints without writing custom fan-out logic for every alert source. Which combination BEST fits this notification setup?',
      id: 'Sebuah tim CloudOps ingin alarm CloudWatch, event AWS Health, dan alert operasional S3 dari beberapa Region terkirim konsisten ke email, kanal chat, dan mobile push tanpa menulis logika fan-out kustom untuk tiap sumber alert. Kombinasi mana yang PALING sesuai?'
    },
    options: [
      { en: 'Store every alarm event in Amazon DynamoDB and poll the table from an EC2 instance.', id: 'Simpan setiap event alarm di Amazon DynamoDB lalu lakukan polling dari instance EC2.' },
      { en: 'Route alerts directly into Amazon SQS standard queues and have engineers inspect the queues in the console.', id: 'Rutekan alert langsung ke Amazon SQS standard queue lalu minta engineer mengecek antrean di konsol.' },
      { en: 'Send alerts through Amazon Glacier vaults with retrieval notifications enabled.', id: 'Kirim alert melalui vault Amazon Glacier dengan notifikasi retrieval aktif.' },
      { en: 'Use Amazon SNS topics (and optionally AWS User Notifications as a central notification hub) to fan out alarm and service event notifications to subscribed channels.', id: 'Gunakan topik Amazon SNS (dan opsional AWS User Notifications sebagai pusat notifikasi) untuk menyebarkan notifikasi alarm dan event layanan ke kanal tujuan.' }
    ],
    answer: 3,
    why: {
      en: 'Amazon SNS is AWS native pub/sub fan-out service for CloudWatch alarms and service events across email, SMS, HTTPS, and chat integrations, while AWS User Notifications provides a centralized hub to manage and aggregate AWS notifications across accounts and Regions.',
      id: 'Amazon SNS adalah layanan pub/sub fan-out native AWS untuk alarm CloudWatch dan event layanan ke email, SMS, HTTPS, dan integrasi chat, sedangkan AWS User Notifications menyediakan pusat notifikasi terkelola lintas akun dan Region.'
    },
    wrong: [
      { en: 'Polling DynamoDB from EC2 adds unnecessary infrastructure, cost, and custom code.', id: 'Melakukan polling DynamoDB dari EC2 menambah server, biaya, dan kode kustom yang tidak perlu.' },
      { en: 'SQS is a pull-based queue for decoupled consumers, not a push notification service for human operators.', id: 'SQS adalah antrean berbasis pull untuk aplikasi, bukan layanan push notifikasi untuk operator manusia.' },
      { en: 'S3 Glacier is for long-term archival storage, not operational alerting.', id: 'S3 Glacier adalah penyimpanan arsip jangka panjang, bukan layanan alert operasional.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['CloudWatch alarms, AWS Health events', 'notifikasi alarm & event AWS', 'Pub/sub alert via Amazon SNS / AWS User Notifications'],
      ['without writing custom fan-out logic', 'fan-out terkelola', 'Amazon SNS mendukung multi-subscriber secara native']
    ],
    tip: {
      en: 'Push operational alerts to email/chat/HTTPS → Amazon SNS (+ AWS User Notifications hub)',
      id: 'Kirim alert operasional ke banyak kanal → Amazon SNS (+ AWS User Notifications)'
    }
  },
  {
    id: 'soa-d1-09',
    domain: 1,
    task: '1.1',
    q: {
      en: 'After installing the CloudWatch agent on an Amazon EC2 instance in a private subnet with no internet access, the CloudOps engineer sees no memory metrics in CloudWatch. The IAM instance profile already has CloudWatchAgentServerPolicy, and the agent config is valid. What is the MOST likely cause?',
      id: 'Setelah memasang CloudWatch agent di instance Amazon EC2 pada private subnet tanpa akses internet, CloudOps engineer tidak melihat metrik memori di CloudWatch. IAM instance profile sudah memiliki CloudWatchAgentServerPolicy dan konfigurasi agen sudah benar. Apa penyebab PALING mungkin?'
    },
    options: [
      { en: 'The private subnet has no route to CloudWatch endpoints because there is neither a NAT gateway nor a CloudWatch Monitoring Interface VPC endpoint (AWS PrivateLink).', id: 'Private subnet tidak punya jalur ke endpoint CloudWatch karena tidak ada NAT gateway maupun Interface VPC endpoint (AWS PrivateLink) untuk CloudWatch Monitoring.' },
      { en: 'The EC2 instance must have an Elastic IP address attached before the CloudWatch agent can start.', id: 'Instance EC2 wajib memiliki Elastic IP address sebelum CloudWatch agent dapat berjalan.' },
      { en: 'CloudWatchAgentServerPolicy only allows reading logs and cannot put custom metrics.', id: 'CloudWatchAgentServerPolicy hanya mengizinkan baca log dan tidak bisa mengirim metrik kustom.' },
      { en: 'Amazon CloudWatch does not collect metrics from instances placed in private subnets.', id: 'Amazon CloudWatch tidak dapat mengumpulkan metrik dari instance yang berada di private subnet.' }
    ],
    answer: 0,
    why: {
      en: 'The CloudWatch agent sends metrics and logs over HTTPS to regional CloudWatch API endpoints (monitoring and logs). In an isolated private subnet without a NAT gateway, you must create Interface VPC endpoints (PrivateLink) for CloudWatch Monitoring and CloudWatch Logs.',
      id: 'CloudWatch agent mengirim metrik dan log lewat HTTPS ke endpoint API CloudWatch regional. Di private subnet terisolasi tanpa NAT gateway, kamu harus membuat Interface VPC endpoint (PrivateLink) untuk CloudWatch Monitoring dan CloudWatch Logs.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'EC2 instances do not need an Elastic IP to send metrics; they only need network reachability via NAT or VPC endpoints.', id: 'EC2 tidak butuh Elastic IP untuk mengirim metrik; cukup jalur jaringan lewat NAT atau VPC endpoint.' },
      { en: 'CloudWatchAgentServerPolicy explicitly grants cloudwatch:PutMetricData and logs:PutLogEvents.', id: 'CloudWatchAgentServerPolicy secara resmi sudah menyertakan izin cloudwatch:PutMetricData dan logs:PutLogEvents.' },
      { en: 'CloudWatch works seamlessly with private-subnet instances as long as endpoint connectivity is configured.', id: 'CloudWatch bekerja normal di private subnet selama konektivitas ke endpoint sudah tersedia.' }
    ],
    keywords: [
      ['private subnet with no internet access', 'subnet privat terisolasi', 'Butuh Interface VPC endpoint (PrivateLink) ke CloudWatch'],
      ['no memory metrics in CloudWatch', 'agen gagal mengirim data', 'Cek konektivitas jaringan ke endpoint monitoring/logs']
    ],
    tip: {
      en: 'CloudWatch agent in isolated private subnet → Interface VPC endpoints (monitoring & logs)',
      id: 'CloudWatch agent di private subnet tanpa internet → Interface VPC endpoint (monitoring & logs)'
    }
  },
  {
    id: 'soa-d1-10',
    domain: 1,
    task: '1.2',
    q: {
      en: 'A CloudOps engineer configured an Amazon EventBridge rule to invoke an AWS Lambda remediation function whenever an EC2 instance enters the stopped state. The rule shows MatchedEvents increasing, but FailedInvocations also increases and the Lambda function never runs. What should the engineer check FIRST?',
      id: 'Seorang CloudOps engineer membuat rule Amazon EventBridge untuk memanggil fungsi AWS Lambda remediasi setiap kali EC2 masuk ke status stopped. Rule menunjukkan MatchedEvents naik, tetapi FailedInvocations juga naik dan fungsi Lambda tidak pernah berjalan. Apa yang harus diperiksa PERTAMA kali?'
    },
    options: [
      { en: 'Whether the event pattern JSON is matching the EC2 state-change event format.', id: 'Apakah format JSON event pattern sudah cocok dengan event perubahan status EC2.' },
      { en: 'Whether the Lambda function resource-based policy grants events.amazonaws.com permission to invoke the function.', id: 'Apakah resource-based policy fungsi Lambda sudah mengizinkan events.amazonaws.com memanggil fungsi tersebut.' },
      { en: 'Whether CloudTrail data events are enabled for Amazon S3.', id: 'Apakah CloudTrail data events sudah diaktifkan untuk Amazon S3.' },
      { en: 'Whether the EC2 instance has an Elastic IP address assigned.', id: 'Apakah instance EC2 memiliki Elastic IP address.' }
    ],
    answer: 1,
    why: {
      en: 'Because MatchedEvents is increasing, the event pattern is already matching correctly. When FailedInvocations rises for a Lambda target, the most common root cause is a missing resource-based policy permission on the Lambda function allowing EventBridge (events.amazonaws.com) to call lambda:InvokeFunction.',
      id: 'Karena MatchedEvents sudah naik, artinya event pattern sudah cocok. Ketika FailedInvocations naik pada target Lambda, penyebab paling sering adalah resource-based policy di Lambda belum mengizinkan EventBridge (events.amazonaws.com) melakukan lambda:InvokeFunction.'
    },
    wrong: [
      { en: 'MatchedEvents already proves the event pattern matched incoming EC2 state-change events.', id: 'MatchedEvents yang naik sudah membuktikan event pattern berhasil mencocokkan event.' },
      { en: '', id: '' },
      { en: 'EC2 instance state-change notifications are emitted natively by EC2 to EventBridge and do not require S3 CloudTrail data events.', id: 'Notifikasi perubahan status EC2 dikirim langsung ke EventBridge dan tidak butuh CloudTrail data events S3.' },
      { en: 'An Elastic IP has no impact on EventBridge invoking a Lambda function.', id: 'Elastic IP tidak ada hubungannya dengan pemanggilan Lambda oleh EventBridge.' }
    ],
    keywords: [
      ['MatchedEvents increasing, but FailedInvocations also increases', 'pola cocok tapi gagal memanggil target', 'Cek resource-based policy target Lambda'],
      ['Lambda function never runs', 'gagal invoke Lambda', 'Butuh izin events.amazonaws.com di resource policy Lambda']
    ],
    tip: {
      en: 'EventBridge MatchedEvents > 0 + FailedInvocations > 0 (Lambda) → missing Lambda resource-based policy',
      id: 'EventBridge MatchedEvents naik + FailedInvocations naik (Lambda) → cek resource-based policy Lambda'
    }
  },
  {
    id: 'soa-d1-11',
    domain: 1,
    task: '1.2',
    q: {
      en: 'An operations team sends Amazon EventBridge alerts to an Amazon SNS email topic whenever an EBS volume becomes impaired. Operators complain that the raw JSON payload is hard to read during late-night incidents. What is the MOST operationally efficient way to send a concise, human-readable message containing only the account ID, volume ID, and timestamp?',
      id: 'Tim operasi mengirim alert Amazon EventBridge ke topik email Amazon SNS setiap kali volume EBS bermasalah. Operator mengeluh payload JSON mentah sulit dibaca saat insiden tengah malam. Cara mana yang PALING efisien secara operasional untuk mengirim pesan ringkas berisi account ID, volume ID, dan timestamp saja?'
    },
    options: [
      { en: 'Deploy an EC2 instance running a Python daemon to reformat SNS messages.', id: 'Deploy instance EC2 yang menjalankan daemon Python untuk memformat ulang pesan SNS.' },
      { en: 'Write a Step Functions state machine to parse the JSON and email operators via Amazon SES.', id: 'Buat state machine Step Functions untuk mem-parsing JSON lalu kirim email via Amazon SES.' },
      { en: 'Configure an EventBridge Input Transformer on the rule target to map specific JSON fields into a clean text template.', id: 'Konfigurasikan EventBridge Input Transformer pada target rule untuk memetakan field JSON tertentu ke template teks yang rapi.' },
      { en: 'Enable CloudWatch Logs Metric Filters on the SNS topic to rewrite the JSON output.', id: 'Aktifkan CloudWatch Logs Metric Filters pada topik SNS untuk menulis ulang output JSON.' }
    ],
    answer: 2,
    why: {
      en: 'EventBridge Input Transformer is a built-in, zero-code target setting that extracts selected JSON paths from the incoming event and formats them into a custom human-readable string before delivery to SNS.',
      id: 'EventBridge Input Transformer adalah fitur bawaan tanpa kode pada target rule yang mengambil field JSON tertentu dari event lalu memformatnya menjadi teks rapi sebelum dikirim ke SNS.'
    },
    wrong: [
      { en: 'Running an EC2 daemon solely to reformat JSON creates unnecessary server management and cost.', id: 'Menjalankan daemon EC2 hanya untuk memformat JSON menambah beban server dan biaya.' },
      { en: 'Step Functions plus SES adds extra services and complexity when EventBridge supports input transformation natively.', id: 'Step Functions + SES terlalu rumit padahal EventBridge sudah punya Input Transformer bawaan.' },
      { en: '', id: '' },
      { en: 'CloudWatch Metric Filters count log patterns into metrics; they cannot rewrite SNS payloads.', id: 'Metric Filter mengubah pola log menjadi metrik angka, bukan memformat ulang pesan SNS.' }
    ],
    keywords: [
      ['raw JSON payload is hard to read', 'JSON mentah sulit dibaca', 'Rapikan payload di EventBridge'],
      ['MOST operationally efficient', 'tanpa kode tambahan', 'Gunakan EventBridge Input Transformer']
    ],
    tip: {
      en: 'Reformat/enrich EventBridge JSON before sending to target (no code) → Input Transformer',
      id: 'Rapikan/perkaya JSON EventBridge sebelum ke target tanpa kode → Input Transformer'
    }
  },
  {
    id: 'soa-d1-12',
    domain: 1,
    task: '1.2',
    q: {
      en: 'An EventBridge rule invokes a third-party webhook API destination whenever a critical CloudWatch alarm triggers. Occasionally, the webhook experiences brief outages and events are lost permanently after delivery fails. How should the CloudOps engineer make event delivery reliable?',
      id: 'Sebuah rule EventBridge memanggil target API destination webhook pihak ketiga setiap kali alarm kritis CloudWatch menyala. Terkadang webhook mengalami gangguan singkat sehingga event hilang permanen setelah pengiriman gagal. Bagaimana CloudOps engineer membuat pengiriman event ini andal?'
    },
    options: [
      { en: 'Switch the EventBridge rule to run on a fixed 1-minute schedule instead of an event pattern.', id: 'Ubah rule EventBridge menjadi jadwal tetap tiap 1 menit alih-alih event pattern.' },
      { en: 'Disable encryption on the EventBridge rule so failed deliveries are cached in plain text.', id: 'Matikan enkripsi pada rule EventBridge agar pengiriman gagal di-cache sebagai plain text.' },
      { en: 'Increase the CloudWatch alarm evaluation period to 24 hours so fewer events are generated.', id: 'Perpanjang periode evaluasi alarm CloudWatch menjadi 24 jam agar event lebih sedikit.' },
      { en: 'Configure a retry policy and attach an Amazon SQS Dead-Letter Queue (DLQ) to the EventBridge rule target so undelivered events are preserved for replay or investigation.', id: 'Konfigurasikan retry policy dan pasang Amazon SQS Dead-Letter Queue (DLQ) pada target rule EventBridge agar event yang gagal terkirim tetap tersimpan untuk diproses ulang atau diinvestigasi.' }
    ],
    answer: 3,
    why: {
      en: 'EventBridge target retry policies retry transient failures with backoff, and attaching an SQS Dead-Letter Queue (DLQ) captures any event that exhausts all retries so no critical operational alerts are lost.',
      id: 'Retry policy pada target EventBridge mencoba ulang pengiriman saat gangguan sementara, dan memasang SQS Dead-Letter Queue (DLQ) menampung event yang tetap gagal setelah batas retry agar alert penting tidak pernah hilang.'
    },
    wrong: [
      { en: 'A fixed schedule does not capture alarm state changes or store failed webhook deliveries.', id: 'Jadwal tetap tidak menangkap perubahan alarm dan tidak menyimpan pengiriman webhook yang gagal.' },
      { en: 'Encryption settings do not control delivery caching or retry persistence.', id: 'Pengaturan enkripsi tidak memengaruhi penyimpanan ulang event yang gagal terkirim.' },
      { en: 'Delaying alarm evaluation to 24 hours ruins incident response time and still drops events during outages.', id: 'Menunda evaluasi alarm hingga 24 jam merusak waktu tanggap insiden dan tetap bisa kehilangan event.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['brief outages and events are lost permanently', 'event hilang saat target error', 'Pasang Retry Policy + SQS DLQ di target EventBridge'],
      ['make event delivery reliable', 'pengiriman event andal', 'Dead-Letter Queue menyimpan event gagal untuk replay']
    ],
    tip: {
      en: 'Prevent lost EventBridge target deliveries → Retry policy + SQS Dead-Letter Queue (DLQ)',
      id: 'Cegah event EventBridge hilang saat target gagal → Retry policy + SQS DLQ'
    }
  },
  {
    id: 'soa-d1-13',
    domain: 1,
    task: '1.2',
    q: {
      en: 'A company wants to automatically stop non-production Amazon EC2 instances whenever their average CPU utilization stays below 5% for 4 hours, using an AWS-maintained remediation workflow rather than writing custom code. Which solution is the MOST operationally efficient?',
      id: 'Sebuah perusahaan ingin otomatis menghentikan instance Amazon EC2 non-produksi jika rata-rata CPU di bawah 5% selama 4 jam, memakai workflow remediasi yang dirawat AWS alih-alih menulis kode kustom. Solusi mana yang PALING efisien secara operasional?'
    },
    options: [
      { en: 'Use a CloudWatch alarm (or EventBridge rule) to invoke the AWS-owned Systems Manager Automation runbook AWS-StopEC2Instance.', id: 'Gunakan alarm CloudWatch (atau EventBridge rule) untuk memanggil AWS-owned Systems Manager Automation runbook AWS-StopEC2Instance.' },
      { en: 'Write a custom container image on Amazon EKS that polls CloudWatch every 5 minutes and calls StopInstances.', id: 'Buat container image kustom di Amazon EKS yang melakukan polling CloudWatch tiap 5 menit dan memanggil StopInstances.' },
      { en: 'Create a CloudFormation StackSet that deletes the EC2 instances whenever CPU drops.', id: 'Buat CloudFormation StackSet yang menghapus instance EC2 setiap kali CPU turun.' },
      { en: 'Configure AWS Config to manually email an administrator to SSH in and run shutdown.', id: 'Konfigurasikan AWS Config untuk mengirim email manual agar admin SSH masuk dan menjalankan shutdown.' }
    ],
    answer: 0,
    why: {
      en: 'AWS Systems Manager Automation includes AWS-owned predefined runbooks such as AWS-StopEC2Instance that can be triggered automatically without writing or maintaining custom code. (A standard CloudWatch alarm can also stop EC2 directly or trigger an SSM Automation runbook via EventBridge.)',
      id: 'AWS Systems Manager Automation menyediakan runbook bawaan AWS (AWS-owned) seperti AWS-StopEC2Instance yang dapat dipicu otomatis tanpa menulis atau merawat kode kustom.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'Running an EKS polling container is massive overkill compared to an AWS-owned SSM Automation runbook.', id: 'Menjalankan container polling di EKS jauh terlalu rumit dibanding runbook bawaan SSM Automation.' },
      { en: 'StackSets are for multi-account IaC provisioning, not stopping idle instances.', id: 'StackSets untuk deploy IaC lintas akun, bukan menghentikan instance menganggur.' },
      { en: 'Manual SSH intervention violates the automation requirement and increases operational effort.', id: 'Intervensi SSH manual melanggar kebutuhan otomatisasi dan merepotkan tim operasi.' }
    ],
    keywords: [
      ['AWS-maintained remediation workflow', 'workflow bawaan AWS', 'Pilih AWS-owned SSM Automation runbook'],
      ['rather than writing custom code', 'tanpa kode kustom', 'AWS-StopEC2Instance sudah siap pakai']
    ],
    tip: {
      en: 'Common operational action without custom code → AWS-owned SSM Automation runbook',
      id: 'Aksi operasional umum tanpa kode kustom → AWS-owned SSM Automation runbook'
    }
  },
  {
    id: 'soa-d1-14',
    domain: 1,
    task: '1.2',
    q: {
      en: 'During a memory leak on a legacy application, operators must capture a heap dump to S3, post a ticket to an internal ITSM API using the AWS SDK/Python, and then gracefully restart the service on the affected EC2 instance. No predefined AWS runbook covers all three steps. What should the CloudOps engineer build?',
      id: 'Saat terjadi memory leak pada aplikasi legacy, operator harus mengambil heap dump ke S3, membuat tiket ke API ITSM internal memakai AWS SDK/Python, lalu me-restart layanan dengan aman di EC2 terdampak. Tidak ada runbook bawaan AWS yang mencakup ketiga langkah tersebut. Apa yang harus dibangun CloudOps engineer?'
    },
    options: [
      { en: 'An Amazon CloudWatch composite alarm that directly executes Python scripts on the EC2 instance.', id: 'CloudWatch composite alarm yang langsung mengeksekusi skrip Python di instance EC2.' },
      { en: 'A custom AWS Systems Manager Automation runbook combining aws:runCommand (to dump/restart) and aws:executeScript (to call the ITSM API), triggered automatically by CloudWatch/EventBridge.', id: 'Custom AWS Systems Manager Automation runbook yang menggabungkan aws:runCommand (dump/restart) dan aws:executeScript (panggil API ITSM), dipicu otomatis oleh CloudWatch/EventBridge.' },
      { en: 'An AWS Trusted Advisor custom check that restarts EC2 services.', id: 'Custom check AWS Trusted Advisor yang me-restart layanan EC2.' },
      { en: 'An Amazon Route 53 failover rule that captures heap dumps.', id: 'Aturan failover Amazon Route 53 yang mengambil heap dump.' }
    ],
    answer: 1,
    why: {
      en: 'When no AWS-owned runbook matches a company-specific multi-step remediation workflow, creating a custom Systems Manager Automation runbook (YAML/JSON) with aws:runCommand and aws:executeScript (Python/PowerShell + AWS SDK) provides auditable, repeatable, event-driven remediation.',
      id: 'Saat tidak ada runbook bawaan AWS yang mencakup alur multi-langkah khusus perusahaan, membuat custom Systems Manager Automation runbook dengan aws:runCommand dan aws:executeScript memberikan remediasi otomatis yang konsisten dan teraudit.'
    },
    wrong: [
      { en: 'Composite alarms cannot run Python scripts on EC2 instances directly.', id: 'Composite alarm tidak dapat menjalankan skrip Python secara langsung di EC2.' },
      { en: '', id: '' },
      { en: 'Trusted Advisor provides predefined AWS best-practice checks and does not run custom EC2 remediation scripts.', id: 'Trusted Advisor menyediakan pemeriksaan best practice bawaan dan tidak mengeksekusi skrip remediasi kustom.' },
      { en: 'Route 53 handles DNS routing and health checks, not OS heap dumps or ITSM calls.', id: 'Route 53 menangani routing DNS dan health check, bukan heap dump OS atau panggilan ITSM.' }
    ],
    keywords: [
      ['No predefined AWS runbook covers all three steps', 'alur khusus multi-langkah', 'Buat custom SSM Automation runbook'],
      ['using the AWS SDK/Python', 'skrip Python/SDK', 'Gunakan langkah aws:executeScript di custom runbook']
    ],
    tip: {
      en: 'Company-specific multi-step remediation with scripts/SDK → Custom SSM Automation runbook',
      id: 'Remediasi multi-langkah khusus dengan skrip/SDK → Custom SSM Automation runbook'
    }
  },
  {
    id: 'soa-d1-15',
    domain: 1,
    task: '1.2',
    q: {
      en: 'A security policy forbids any EC2 security group from opening port 22 to 0.0.0.0/0. Whenever someone adds such a rule, the CloudOps team wants the rule automatically revoked within seconds and an audit trail recorded. Which architecture achieves this?',
      id: 'Kebijakan keamanan melarang security group EC2 mana pun membuka port 22 ke 0.0.0.0/0. Setiap kali ada yang menambahkan rule seperti itu, tim CloudOps ingin rule tersebut otomatis dicabut dalam hitungan detik dan jejak auditnya tercatat. Arsitektur mana yang mencapai hal ini?'
    },
    options: [
      { en: 'Enable VPC Flow Logs and run an Athena query every night to list SSH traffic.', id: 'Aktifkan VPC Flow Logs lalu jalankan query Athena tiap malam untuk mendaftar trafik SSH.' },
      { en: 'Attach a CloudWatch agent to every EC2 instance to block security group API calls.', id: 'Pasang CloudWatch agent di setiap instance EC2 untuk memblokir panggilan API security group.' },
      { en: 'Enable CloudTrail management events, create an EventBridge rule matching AuthorizeSecurityGroupIngress API calls, and invoke a Lambda function (or SSM Automation runbook) to revoke the non-compliant rule.', id: 'Aktifkan CloudTrail management events, buat EventBridge rule yang menangkap panggilan API AuthorizeSecurityGroupIngress, lalu panggil fungsi Lambda (atau SSM Automation runbook) untuk mencabut rule tidak patuh tersebut.' },
      { en: 'Configure Amazon Macie to scan security group configurations every hour.', id: 'Konfigurasikan Amazon Macie untuk memindai konfigurasi security group setiap jam.' }
    ],
    answer: 2,
    why: {
      en: 'CloudTrail records AuthorizeSecurityGroupIngress API calls for auditing and forwards them in near real time to EventBridge. An EventBridge rule can immediately invoke a Lambda function or SSM Automation runbook to inspect and revoke any 0.0.0.0/0 port 22 ingress rule.',
      id: 'CloudTrail mencatat panggilan API AuthorizeSecurityGroupIngress untuk audit sekaligus meneruskannya hampir real-time ke EventBridge. Rule EventBridge langsung memanggil Lambda atau SSM Automation runbook untuk mencabut aturan port 22 ke 0.0.0.0/0.'
    },
    wrong: [
      { en: 'Nightly Athena queries over VPC Flow Logs are slow, reactive, and do not revoke the security group rule.', id: 'Query Athena tiap malam di VPC Flow Logs terlalu lambat dan tidak mencabut aturan security group.' },
      { en: 'The CloudWatch agent collects OS metrics/logs and has no control over AWS EC2 security group APIs.', id: 'CloudWatch agent hanya mengumpulkan metrik/log OS dan tidak mengontrol API security group.' },
      { en: '', id: '' },
      { en: 'Amazon Macie discovers sensitive data/PII inside S3 buckets, not EC2 security group rules.', id: 'Amazon Macie mencari data sensitif/PII di bucket S3, bukan aturan security group EC2.' }
    ],
    keywords: [
      ['automatically revoked within seconds', 'remediasi otomatis cepat', 'EventBridge + Lambda / SSM Automation'],
      ['adds such a rule', 'panggilan API ubah SG', 'Tangkap AuthorizeSecurityGroupIngress dari CloudTrail']
    ],
    tip: {
      en: 'Near-real-time remediation on AWS API changes → CloudTrail → EventBridge → Lambda/SSM Automation',
      id: 'Remediasi cepat saat ada perubahan API AWS → CloudTrail → EventBridge → Lambda/SSM Automation'
    }
  },
  {
    id: 'soa-d1-16',
    domain: 1,
    task: '1.2',
    q: {
      en: 'A CloudOps engineer uses a Lambda function triggered by CloudWatch alarms to remediate stalled worker processes. During a sudden burst of 500 alarms, the Lambda function starts throwing TooManyRequestsException errors and stops remediating new alarms. Which metric and adjustment should the engineer prioritize?',
      id: 'Seorang CloudOps engineer memakai fungsi Lambda yang dipicu alarm CloudWatch untuk meremediasi proses worker yang macet. Saat terjadi lonjakan 500 alarm sekaligus, fungsi Lambda mulai memunculkan error TooManyRequestsException dan gagal meremediasi alarm baru. Metrik dan penyesuaian mana yang harus diprioritaskan?'
    },
    options: [
      { en: 'Check the Lambda MemorySize metric and attach an EBS gp3 volume to the Lambda function.', id: 'Periksa metrik Lambda MemorySize lalu pasang volume EBS gp3 ke fungsi Lambda.' },
      { en: 'Check CloudTrail Data Events and disable IAM role session caching.', id: 'Periksa CloudTrail Data Events dan matikan caching sesi IAM role.' },
      { en: 'Check the EC2 BurstBalance metric and move the Lambda function into a Cluster placement group.', id: 'Periksa metrik EC2 BurstBalance lalu pindahkan fungsi Lambda ke Cluster placement group.' },
      { en: 'Check the Lambda Throttles and ConcurrentExecutions metrics in CloudWatch, increase reserved/account concurrency as needed, or buffer bursts through an Amazon SQS queue.', id: 'Periksa metrik Lambda Throttles dan ConcurrentExecutions di CloudWatch, tingkatkan reserved/account concurrency bila perlu, atau tampung lonjakan lewat antrean Amazon SQS.' }
    ],
    answer: 3,
    why: {
      en: 'TooManyRequestsException in Lambda indicates concurrency throttling. Checking CloudWatch Throttles and ConcurrentExecutions confirms whether reserved or account concurrency limits were hit, and raising concurrency or buffering alarm events through SQS prevents dropped remediations.',
      id: 'TooManyRequestsException di Lambda menandakan concurrency throttling. Memeriksa metrik Throttles dan ConcurrentExecutions di CloudWatch mengonfirmasi batas concurrency yang tercapai, lalu menaikkannya atau menampung lonjakan lewat SQS mencegah remediasi gagal.'
    },
    wrong: [
      { en: 'Lambda functions cannot attach EBS volumes directly, and TooManyRequestsException is a concurrency limit error rather than disk space.', id: 'Lambda tidak bisa dipasang volume EBS langsung, dan TooManyRequestsException adalah error batas concurrency.' },
      { en: 'CloudTrail Data Events and IAM role caching do not cause Lambda TooManyRequestsException.', id: 'CloudTrail Data Events dan caching IAM role bukan penyebab TooManyRequestsException pada Lambda.' },
      { en: 'Placement groups and EBS BurstBalance apply to EC2/EBS, not serverless AWS Lambda functions.', id: 'Placement group dan EBS BurstBalance berlaku untuk EC2/EBS, bukan AWS Lambda.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['TooManyRequestsException', 'error throttling Lambda', 'Cek metrik Throttles & ConcurrentExecutions'],
      ['sudden burst of 500 alarms', 'lonjakan eksekusi bersamaan', 'Naikkan concurrency atau buffer dengan SQS']
    ],
    tip: {
      en: 'Lambda TooManyRequestsException → CloudWatch Throttles + ConcurrentExecutions (raise concurrency or buffer via SQS)',
      id: 'Lambda TooManyRequestsException → cek Throttles & ConcurrentExecutions (naikkan concurrency / buffer SQS)'
    }
  },
  {
    id: 'soa-d1-17',
    domain: 1,
    task: '1.2',
    q: {
      en: 'An operations team investigating recurring production latency spikes wants to reduce mean time to resolution (MTTR) by combining CloudWatch telemetry, CloudTrail change history, and AI-assisted operational investigation tools. Which high-level AWS capability is specifically aligned with AI-assisted operational investigation and remediation workflows?',
      id: 'Sebuah tim operasi yang menyelidiki lonjakan latensi produksi berulang ingin memangkas mean time to resolution (MTTR) dengan menggabungkan telemetri CloudWatch, riwayat perubahan CloudTrail, dan alat investigasi operasional berbantuan AI. Kapabilitas AWS tingkat tinggi mana yang secara khusus selaras dengan investigasi dan dukungan operasional berbantuan AI?'
    },
    options: [
      { en: 'AWS DevOps Agent integrated alongside CloudWatch and operational automation tools.', id: 'AWS DevOps Agent yang digunakan berdampingan dengan CloudWatch dan alat otomasi operasional.' },
      { en: 'Amazon Polly integrated with Amazon S3 Glacier.', id: 'Amazon Polly yang diintegrasikan dengan Amazon S3 Glacier.' },
      { en: 'AWS Artifact paired with Amazon Route 53 domain registration.', id: 'AWS Artifact yang dipasangkan dengan registrasi domain Amazon Route 53.' },
      { en: 'AWS Data Exchange paired with Amazon WorkSpaces.', id: 'AWS Data Exchange yang dipasangkan dengan Amazon WorkSpaces.' }
    ],
    answer: 0,
    why: {
      en: 'AWS DevOps Agent is AWS AI-assisted operational agent designed at a high level to support incident investigation and operational workflows alongside telemetry from CloudWatch and CloudTrail.',
      id: 'AWS DevOps Agent adalah agen operasional berbantuan AI dari AWS yang dirancang untuk membantu investigasi insiden dan alur kerja operasional bersama telemetri CloudWatch dan CloudTrail.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'Amazon Polly converts text to speech and S3 Glacier archives data; neither investigates operational incidents.', id: 'Amazon Polly mengubah teks menjadi suara dan S3 Glacier untuk arsip data, bukan investigasi insiden operasional.' },
      { en: 'AWS Artifact provides compliance documents and Route 53 manages DNS, not AI-assisted incident investigation.', id: 'AWS Artifact menyediakan dokumen compliance dan Route 53 mengelola DNS, bukan investigasi insiden AI.' },
      { en: 'AWS Data Exchange distributes third-party datasets and WorkSpaces provides virtual desktops.', id: 'AWS Data Exchange untuk langganan dataset pihak ketiga dan WorkSpaces untuk desktop virtual.' }
    ],
    keywords: [
      ['AI-assisted operational investigation', 'investigasi operasional berbantuan AI', 'Peran tingkat tinggi AWS DevOps Agent'],
      ['reduce mean time to resolution', 'percepat MTTR', 'Gabungkan CloudWatch, CloudTrail, dan otomasi ops']
    ],
    tip: {
      en: 'AI-assisted operational investigation & DevOps support → AWS DevOps Agent',
      id: 'Dukungan investigasi insiden operasional berbantuan AI → AWS DevOps Agent'
    }
  },
  {
    id: 'soa-d1-18',
    domain: 1,
    task: '1.3',
    q: {
      en: 'A CloudOps engineer notices that a database server backed by a 100 GB Amazon EBS gp2 volume experiences severe I/O slowdowns every afternoon during batch jobs. CloudWatch shows BurstBalance dropping to 0% while VolumeQueueLength spikes. What is the MOST cost-effective and operationally efficient fix?',
      id: 'Seorang CloudOps engineer mendapati server database dengan volume Amazon EBS gp2 100 GB mengalami perlambatan I/O parah tiap sore saat batch job. CloudWatch menunjukkan BurstBalance turun ke 0% sementara VolumeQueueLength melonjak. Perbaikan mana yang PALING hemat biaya dan efisien secara operasional?'
    },
    options: [
      { en: 'Convert the EBS volume to st1 (Throughput Optimized HDD) to gain higher random IOPS.', id: 'Ubah volume EBS menjadi st1 (Throughput Optimized HDD) untuk mendapat random IOPS lebih tinggi.' },
      { en: 'Modify the EBS volume online from gp2 to gp3 to get a steady 3,000 IOPS and 125 MiB/s baseline independent of volume size, and tune IOPS/throughput separately if needed.', id: 'Ubah volume EBS secara online dari gp2 ke gp3 agar mendapat baseline stabil 3.000 IOPS dan 125 MiB/s terlepas dari ukuran volume, serta bisa di-tuning terpisah bila perlu.' },
      { en: 'Resize the gp2 volume to 4 TB solely to earn more baseline IOPS credits.', id: 'Perbesar volume gp2 menjadi 4 TB hanya untuk mendapatkan baseline IOPS lebih tinggi.' },
      { en: 'Move the database files onto an EC2 Instance Store volume for permanent durability.', id: 'Pindahkan file database ke volume EC2 Instance Store untuk ketahanan permanen.' }
    ],
    answer: 1,
    why: {
      en: 'A 100 GB gp2 volume only gets 300 baseline IOPS and relies on burst credits that deplete under sustained load. Migrating online to gp3 via Elastic Volumes immediately delivers 3,000 baseline IOPS and 125 MiB/s independent of size, usually at a lower per-GB cost, with independent IOPS/throughput provisioning.',
      id: 'Volume gp2 100 GB hanya punya 300 baseline IOPS dan bergantung pada burst credits yang cepat habis saat beban berat. Migrasi online ke gp3 langsung memberi baseline 3.000 IOPS dan 125 MiB/s tanpa perlu memperbesar kapasitas, serta IOPS dan throughput bisa diatur terpisah.'
    },
    wrong: [
      { en: 'st1 is magnetic HDD designed for sequential throughput, not random database IOPS, and cannot serve as a boot volume.', id: 'st1 adalah HDD untuk throughput sekuensial, tidak cocok untuk random IOPS database dan tidak bisa menjadi boot volume.' },
      { en: '', id: '' },
      { en: 'Over-provisioning 4 TB of gp2 storage just for IOPS wastes significant storage cost when gp3 decouples IOPS from size.', id: 'Membeli 4 TB gp2 hanya demi IOPS sangat boros karena gp3 sudah memisahkan IOPS dari ukuran volume.' },
      { en: 'EC2 Instance Store is ephemeral and loses all data when the instance stops or hardware fails.', id: 'EC2 Instance Store bersifat sementara (ephemeral) dan datanya hilang jika instance berhenti atau hardware rusak.' }
    ],
    keywords: [
      ['gp2 volume', 'volume gp2 terikat ukuran', 'Baseline gp2 = 3 IOPS/GB, bergantung burst credit'],
      ['BurstBalance dropping to 0%', 'kredit burst habis', 'Migrasi online ke gp3 (baseline 3.000 IOPS & 125 MiB/s)']
    ],
    tip: {
      en: 'gp2 BurstBalance hits 0% → migrate online to gp3 (3,000 IOPS & 125 MiB/s baseline independent of size)',
      id: 'gp2 BurstBalance habis ke 0% → ubah online ke gp3 (baseline 3.000 IOPS & 125 MiB/s independen dari ukuran)'
    }
  },
  {
    id: 'soa-d1-19',
    domain: 1,
    task: '1.3',
    q: {
      en: 'A CloudOps engineer tries to launch a new EC2 instance using an Amazon EBS st1 volume as the root boot volume to save money on a log-processing server, and also needs a separate volume delivering 100,000 IOPS with sub-millisecond latency for a mission-critical OLTP database. Which statement is accurate?',
      id: 'Seorang CloudOps engineer mencoba meluncurkan instance EC2 baru memakai volume Amazon EBS st1 sebagai root boot volume untuk menghemat biaya server pemroses log, sekaligus membutuhkan volume terpisah dengan 100.000 IOPS dan latensi sub-milidetik untuk database OLTP kritis. Pernyataan mana yang akurat?'
    },
    options: [
      { en: 'st1 can be used as a boot volume if encrypted with KMS, and gp3 supports 100,000 IOPS.', id: 'st1 bisa dipakai sebagai boot volume asalkan dienkripsi KMS, dan gp3 mendukung 100.000 IOPS.' },
      { en: 'sc1 should be used as the boot volume instead of st1, and gp2 should be used for 100,000 IOPS.', id: 'sc1 sebaiknya dipakai sebagai boot volume menggantikan st1, dan gp2 untuk 100.000 IOPS.' },
      { en: 'st1 and sc1 cannot be used as EC2 boot volumes (use SSD such as gp3 for boot), and io2 Block Express is designed for ultra-high IOPS (up to 256,000 IOPS) and sub-millisecond latency.', id: 'st1 dan sc1 tidak bisa dipakai sebagai boot volume EC2 (gunakan SSD seperti gp3 untuk boot), dan io2 Block Express dirancang untuk IOPS sangat tinggi dan latensi sub-milidetik.' },
      { en: 'All EBS volume types support booting, and Amazon EFS should be attached as the EC2 root volume.', id: 'Semua tipe volume EBS mendukung booting, dan Amazon EFS sebaiknya dipasang sebagai root volume EC2.' }
    ],
    answer: 2,
    why: {
      en: 'HDD-backed EBS volumes (st1 and sc1) cannot be used as EC2 boot volumes—root volumes must be SSD (gp3, gp2, io1, io2) or magnetic standard. For extreme database workloads needing 100,000+ IOPS and sub-millisecond latency, io2 Block Express is the right EBS volume type.',
      id: 'Volume EBS berbasis HDD (st1 dan sc1) tidak dapat dipakai sebagai boot volume EC2—gunakan SSD seperti gp3 untuk root. Untuk database kritis yang butuh 100.000+ IOPS dan latensi sub-milidetik, pilih io2 Block Express.'
    },
    wrong: [
      { en: 'KMS encryption does not make st1 bootable, and gp3 maxes out at 16,000 IOPS per volume.', id: 'Enkripsi KMS tidak membuat st1 bisa boot, dan batas maksimal gp3 adalah 16.000 IOPS per volume.' },
      { en: 'Neither st1 nor sc1 can be a boot volume, and gp2 cannot deliver 100,000 IOPS.', id: 'Baik st1 maupun sc1 tidak bisa jadi boot volume, dan gp2 tidak mampu menyediakan 100.000 IOPS.' },
      { en: '', id: '' },
      { en: 'st1/sc1 are non-bootable, and EFS is a network file system that cannot be used as an EC2 root volume.', id: 'st1/sc1 tidak bisa boot, dan EFS adalah network file system yang tidak bisa jadi root volume EC2.' }
    ],
    keywords: [
      ['st1 volume as the root boot volume', 'st1 untuk boot', 'st1 dan sc1 TIDAK bisa menjadi boot volume'],
      ['100,000 IOPS with sub-millisecond latency', 'IOPS ekstrem & latensi sub-ms', 'Gunakan EBS io2 Block Express']
    ],
    tip: {
      en: 'st1/sc1 cannot be boot volumes; extreme IOPS + sub-ms latency → io2 Block Express',
      id: 'st1/sc1 tidak bisa boot volume; IOPS ekstrem + latensi sub-ms → io2 Block Express'
    }
  },
  {
    id: 'soa-d1-20',
    domain: 1,
    task: '1.3',
    q: {
      en: 'An operations team wants to reduce EC2 and EBS spending across 300 instances without risking performance degradation. They have already installed the CloudWatch agent to capture memory metrics and applied environment tags. Which AWS tool analyzes historical CloudWatch metrics with ML to generate rightsizing recommendations for EC2, Auto Scaling groups, EBS volumes, ECS, and Lambda?',
      id: 'Sebuah tim operasi ingin menekan biaya EC2 dan EBS di 300 instance tanpa mengorbankan performa. Mereka sudah memasang CloudWatch agent untuk metrik memori dan memberi tag environment. Alat AWS mana yang menganalisis riwayat metrik CloudWatch dengan ML untuk memberi rekomendasi rightsizing bagi EC2, Auto Scaling group, EBS, ECS, dan Lambda?'
    },
    options: [
      { en: 'AWS CloudFormation Drift Detection.', id: 'AWS CloudFormation Drift Detection.' },
      { en: 'Amazon Inspector.', id: 'Amazon Inspector.' },
      { en: 'AWS Config Conformance Packs.', id: 'AWS Config Conformance Packs.' },
      { en: 'AWS Compute Optimizer.', id: 'AWS Compute Optimizer.' }
    ],
    answer: 3,
    why: {
      en: 'AWS Compute Optimizer uses machine learning to analyze CloudWatch utilization metrics (including CloudWatch agent memory metrics when available) and recommends optimal instance families, sizes, and EBS/ECS/Lambda configurations to eliminate over- or under-provisioning.',
      id: 'AWS Compute Optimizer memakai machine learning untuk menganalisis metrik CloudWatch (termasuk metrik memori dari CloudWatch agent) dan memberi rekomendasi ukuran optimal untuk EC2, ASG, EBS, ECS, dan Lambda.'
    },
    wrong: [
      { en: 'Drift Detection identifies manual changes against a CloudFormation template, not compute rightsizing.', id: 'Drift Detection mendeteksi perubahan manual terhadap template CloudFormation, bukan rightsizing compute.' },
      { en: 'Amazon Inspector scans for software vulnerabilities (CVEs) and network exposure, not compute sizing.', id: 'Amazon Inspector memindai kerentanan CVE dan eksposur jaringan, bukan ukuran compute.' },
      { en: 'AWS Config Conformance Packs evaluate compliance rules, not ML performance rightsizing.', id: 'AWS Config Conformance Packs mengevaluasi aturan kepatuhan, bukan rightsizing performa berbasis ML.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['rightsizing recommendations', 'rekomendasi ukuran pas', 'Fungsi utama AWS Compute Optimizer'],
      ['historical CloudWatch metrics with ML', 'analisis ML metrik CloudWatch', 'Compute Optimizer memanfaatkan metrik CPU + memori agen']
    ],
    tip: {
      en: 'ML rightsizing for EC2, ASG, EBS, ECS, Lambda using CloudWatch metrics → AWS Compute Optimizer',
      id: 'Rightsizing ML untuk EC2, ASG, EBS, ECS, Lambda dari metrik CloudWatch → AWS Compute Optimizer'
    }
  },
  {
    id: 'soa-d1-21',
    domain: 1,
    task: '1.3',
    q: {
      en: 'A financial trading system runs 6 critical EC2 instances per Availability Zone. To minimize the blast radius of a single hardware rack failure, each instance in an AZ must run on completely distinct underlying hardware. Which EC2 placement group strategy satisfies this requirement?',
      id: 'Sebuah sistem trading finansial menjalankan 6 instance EC2 kritis per Availability Zone. Untuk meminimalkan dampak kegagalan satu rack hardware fisik, setiap instance dalam satu AZ wajib berjalan di hardware fisik yang benar-benar terpisah. Strategi EC2 placement group mana yang memenuhi syarat ini?'
    },
    options: [
      { en: 'Spread placement group (which supports up to 7 running instances per AZ per group).', id: 'Spread placement group (yang mendukung hingga 7 instance aktif per AZ per group).' },
      { en: 'Cluster placement group.', id: 'Cluster placement group.' },
      { en: 'Auto Scaling warm pool.', id: 'Auto Scaling warm pool.' },
      { en: 'Dedicated Instance with default placement.', id: 'Dedicated Instance dengan penempatan default.' }
    ],
    answer: 0,
    why: {
      en: 'A Spread placement group places every instance on distinct underlying hardware racks to reduce simultaneous failures, with a strict limit of 7 running instances per AZ per group—making 6 instances per AZ an exact fit.',
      id: 'Spread placement group menempatkan setiap instance pada rack hardware fisik terpisah untuk mencegah kegagalan bersamaan, dengan batas maksimal 7 instance aktif per AZ per group—cocok persis untuk 6 instance per AZ.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'Cluster placement groups pack instances close together inside a single AZ for low-latency HPC networking, increasing shared hardware risk.', id: 'Cluster placement group justru merapatkan instance di satu AZ demi latensi rendah HPC, bukan memisahkan rack.' },
      { en: 'Warm pools pre-initialize instances for faster scale-out and do not control physical rack separation.', id: 'Warm pool mempercepat booting saat scale-out dan tidak mengatur pemisahan rack fisik.' },
      { en: 'Dedicated Instances isolate hardware from other AWS customers but do not guarantee separate racks among your own 6 instances.', id: 'Dedicated Instance memisahkan hardware dari pelanggan lain, bukan menjamin pemisahan rack antar 6 instance milikmu sendiri.' }
    ],
    keywords: [
      ['6 critical EC2 instances per Availability Zone', 'maks 7 instance aktif per AZ', 'Batas resmi Spread placement group'],
      ['distinct underlying hardware', 'rack fisik terpisah', 'Spread placement group meminimalkan kegagalan serentak']
    ],
    tip: {
      en: 'Cluster = low-latency HPC; Spread = distinct racks (max 7 running/AZ); Partition = big distributed racks (Kafka/Hadoop)',
      id: 'Cluster = latensi rendah HPC; Spread = rack terpisah (maks 7 aktif/AZ); Partition = grup rack besar (Kafka/Hadoop)'
    }
  },
  {
    id: 'soa-d1-22',
    domain: 1,
    task: '1.3',
    q: {
      en: 'An analytics pipeline uploads 20,000 objects per second into a single Amazon S3 bucket prefix and begins receiving HTTP 503 Slow Down errors. Separately, field offices overseas upload 5 GB video files to S3 over unreliable links and frequently experience failed uploads. Which two optimizations solve both issues?',
      id: 'Sebuah pipeline analitik mengunggah 20.000 objek per detik ke satu prefix bucket Amazon S3 dan mulai menerima error HTTP 503 Slow Down. Secara terpisah, kantor cabang luar negeri mengunggah file video 5 GB ke S3 lewat koneksi kurang stabil dan sering gagal di tengah jalan. Dua optimasi mana yang menyelesaikan kedua masalah tersebut?'
    },
    options: [
      { en: 'Enable S3 Versioning for the 503 errors and switch the bucket to S3 Glacier Deep Archive for the 5 GB uploads.', id: 'Aktifkan S3 Versioning untuk error 503 dan ubah bucket ke S3 Glacier Deep Archive untuk upload 5 GB.' },
      { en: 'Distribute objects across multiple prefixes (each prefix supports ~3,500 PUT and 5,500 GET req/sec) and use Multipart Upload (recommended >100 MB) with S3 Transfer Acceleration for the overseas 5 GB files.', id: 'Sebar objek ke beberapa prefix (tiap prefix mendukung ~3.500 PUT dan 5.500 GET req/dtk) lalu gunakan Multipart Upload (disarankan >100 MB) bersama S3 Transfer Acceleration untuk file 5 GB dari luar negeri.' },
      { en: 'Create a separate AWS account for every 1,000 objects and use single-part PUT requests with larger TCP timeouts.', id: 'Buat akun AWS terpisah untuk setiap 1.000 objek dan pakai single-part PUT dengan timeout TCP lebih lama.' },
      { en: 'Attach an Application Load Balancer in front of S3 and disable HTTPS encryption.', id: 'Pasang Application Load Balancer di depan S3 dan matikan enkripsi HTTPS.' }
    ],
    answer: 1,
    why: {
      en: 'Amazon S3 scales to ~3,500 PUT/COPY/POST/DELETE and ~5,500 GET/HEAD requests per second per partitioned prefix, so spreading 20,000 PUTs/sec across multiple prefixes eliminates 503 Slow Down errors. For 5 GB overseas uploads, Multipart Upload (recommended above 100 MB) enables parallel upload and resuming failed parts, while Transfer Acceleration routes traffic through nearby CloudFront edge locations.',
      id: 'Amazon S3 mendukung sekitar 3.500 PUT dan 5.500 GET request per detik per prefix, sehingga menyebar 20.000 PUT/dtk ke beberapa prefix menghilangkan error 503 Slow Down. Untuk file 5 GB jarak jauh, Multipart Upload (>100 MB) memungkinkan upload paralel & resume bagian gagal, sementara Transfer Acceleration mempercepat jalur lewat Edge Location.'
    },
    wrong: [
      { en: 'S3 Versioning does not increase prefix request rate limits, and Glacier Deep Archive is for archival storage, not upload resilience.', id: 'S3 Versioning tidak menaikkan batas request per prefix, dan Glacier Deep Archive untuk arsip, bukan ketahanan upload.' },
      { en: '', id: '' },
      { en: 'Splitting AWS accounts is unnecessary overhead, and single-part PUT fails completely on a single network blip (and maxes out at 5 GB).', id: 'Memecah akun AWS tidak perlu, dan single-part PUT gagal total saat koneksi putus sejenak.' },
      { en: 'ALBs cannot front S3 buckets to increase S3 prefix limits, and disabling HTTPS violates security best practices.', id: 'ALB tidak bisa menaikkan batas prefix S3, dan mematikan HTTPS tidak aman.' }
    ],
    keywords: [
      ['20,000 objects per second into a single Amazon S3 bucket prefix', 'melebihi ~3.500 PUT/dtk per prefix', 'Sebar ke beberapa prefix S3'],
      ['5 GB video files to S3 over unreliable links', 'file >100 MB jarak jauh', 'Gunakan Multipart Upload + S3 Transfer Acceleration']
    ],
    tip: {
      en: 'S3 limits: ~3,500 PUT & ~5,500 GET/sec per prefix; >100 MB → Multipart Upload; long distance → Transfer Acceleration',
      id: 'Batas S3: ~3.500 PUT & ~5.500 GET/dtk/prefix; >100 MB → Multipart Upload; jarak jauh → Transfer Acceleration'
    }
  },
  {
    id: 'soa-d1-23',
    domain: 1,
    task: '1.3',
    q: {
      en: 'A web platform runs Linux EC2 instances across three Availability Zones that must share a POSIX file system containing user uploads. Most files are accessed heavily during the first 14 days and rarely afterward, and traffic bursts unpredictably. Which shared storage configuration optimizes both performance and cost?',
      id: 'Sebuah platform web menjalankan instance EC2 Linux di tiga Availability Zone yang harus berbagi file system POSIX berisi file unggahan pengguna. Sebagian besar file sering diakses dalam 14 hari pertama lalu jarang diakses sesudahnya, dengan lonjakan traffic yang sulit diprediksi. Konfigurasi shared storage mana yang paling mengoptimalkan performa dan biaya?'
    },
    options: [
      { en: 'Amazon EBS Multi-Attach gp3 volume mounted across all three Availability Zones.', id: 'Volume Amazon EBS Multi-Attach gp3 yang di-mount ke ketiga Availability Zone.' },
      { en: 'Amazon FSx for Windows File Server using SMB shares.', id: 'Amazon FSx for Windows File Server dengan share SMB.' },
      { en: 'Amazon EFS with Elastic throughput mode and an EFS Lifecycle policy transitioning files not accessed for 14 days to EFS Infrequent Access (IA).', id: 'Amazon EFS dengan mode throughput Elastic serta EFS Lifecycle policy yang memindahkan file tidak diakses selama 14 hari ke EFS Infrequent Access (IA).' },
      { en: 'Amazon S3 Glacier Instant Retrieval mounted directly as an ext4 disk.', id: 'Amazon S3 Glacier Instant Retrieval yang di-mount langsung sebagai disk ext4.' }
    ],
    answer: 2,
    why: {
      en: 'Amazon EFS provides multi-AZ shared Linux NFS/POSIX storage. Elastic throughput automatically scales throughput up and down for unpredictable spiky workloads without provisioning capacity, and an EFS Lifecycle policy (14 days) automatically moves older cold files to the lower-cost EFS IA storage class.',
      id: 'Amazon EFS menyediakan shared Linux NFS/POSIX multi-AZ. Mode Elastic throughput otomatis menaik-turunkan throughput untuk beban tak terduga tanpa capacity planning, dan EFS Lifecycle policy (14 hari) otomatis memindahkan file lama ke kelas EFS IA yang jauh lebih hemat.'
    },
    wrong: [
      { en: 'EBS volumes (including Multi-Attach, which is only for io1/io2, not gp3) are bound to a single AZ and require a cluster-aware file system.', id: 'Volume EBS (Multi-Attach hanya di io1/io2, bukan gp3) hanya berlaku di satu AZ dan butuh file system cluster-aware.' },
      { en: 'FSx for Windows File Server uses SMB designed for Windows/AD environments rather than Linux POSIX NFS.', id: 'FSx for Windows File Server memakai SMB khusus ekosistem Windows/AD, bukan Linux POSIX NFS.' },
      { en: '', id: '' },
      { en: 'Amazon S3 is object storage and cannot be mounted directly as a native ext4 block file system.', id: 'Amazon S3 adalah object storage yang tidak bisa di-mount langsung sebagai disk ext4.' }
    ],
    keywords: [
      ['Linux EC2 instances across three Availability Zones', 'Linux shared file multi-AZ', 'Pilih Amazon EFS'],
      ['rarely afterward, and traffic bursts unpredictably', 'akses dingin + lonjakan tak terduga', 'EFS Lifecycle (IA) + Elastic throughput']
    ],
    tip: {
      en: 'Multi-AZ Linux shared files + spiky load + aging files → EFS Elastic throughput + EFS Lifecycle to IA/Archive',
      id: 'Shared file Linux multi-AZ + beban acak + file lama → EFS Elastic throughput + Lifecycle ke IA/Archive'
    }
  },
  {
    id: 'soa-d1-24',
    domain: 1,
    task: '1.3',
    q: {
      en: 'A research team runs a high-performance computing (HPC) machine learning workload on EC2 that requires sub-millisecond shared POSIX storage with hundreds of GB/s throughput and direct synchronization with a training dataset stored in Amazon S3. Which shared storage service is the BEST fit?',
      id: 'Sebuah tim riset menjalankan workload HPC machine learning di EC2 yang membutuhkan shared POSIX storage berlatensi sub-milidetik dengan throughput ratusan GB/dtk serta sinkronisasi langsung dengan dataset latih di Amazon S3. Layanan shared storage mana yang PALING tepat?'
    },
    options: [
      { en: 'Amazon FSx for Windows File Server.', id: 'Amazon FSx for Windows File Server.' },
      { en: 'Amazon EFS One Zone-IA.', id: 'Amazon EFS One Zone-IA.' },
      { en: 'AWS Storage Gateway Volume Gateway.', id: 'AWS Storage Gateway Volume Gateway.' },
      { en: 'Amazon FSx for Lustre.', id: 'Amazon FSx for Lustre.' }
    ],
    answer: 3,
    why: {
      en: 'Amazon FSx for Lustre is purpose-built for compute-intensive HPC and ML workloads, delivering sub-millisecond latencies, hundreds of GB/s throughput, and native bi-directional data repository integration with Amazon S3.',
      id: 'Amazon FSx for Lustre dibuat khusus untuk workload HPC dan ML yang haus komputasi, menawarkan latensi sub-milidetik, throughput ratusan GB/dtk, serta integrasi repositori data dua arah secara native dengan Amazon S3.'
    },
    wrong: [
      { en: 'FSx for Windows File Server targets Windows SMB shares and Active Directory workloads, not Linux HPC with S3 integration.', id: 'FSx for Windows File Server ditujukan untuk SMB Windows/AD, bukan HPC Linux terintegrasi S3.' },
      { en: 'EFS One Zone-IA is optimized for low-cost infrequently accessed files, not ultra-high-throughput HPC.', id: 'EFS One Zone-IA untuk file murah yang jarang diakses, bukan HPC ber-throughput sangat tinggi.' },
      { en: 'Storage Gateway Volume Gateway connects on-premises servers to iSCSI block volumes backed by AWS.', id: 'Storage Gateway Volume Gateway menghubungkan server on-premises ke volume iSCSI di AWS.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['high-performance computing (HPC)', 'komputasi HPC/ML', 'Pemicu kuat Amazon FSx for Lustre'],
      ['direct synchronization with a training dataset stored in Amazon S3', 'sinkronisasi native dengan S3', 'Keunggulan khas FSx for Lustre']
    ],
    tip: {
      en: 'FSx variants: Windows (SMB/AD) · Lustre (HPC/ML + S3) · NetApp ONTAP (multiprotocol) · OpenZFS (low-latency Linux ZFS)',
      id: 'Varian FSx: Windows (SMB) · Lustre (HPC + S3) · NetApp ONTAP (multiprotokol) · OpenZFS (Linux ZFS cepat)'
    }
  },
  {
    id: 'soa-d1-25',
    domain: 1,
    task: '1.3',
    q: {
      en: 'An Amazon RDS for PostgreSQL database shows 95% CPU utilization every morning, causing slow checkout times. The CloudOps engineer needs to identify which specific SQL queries and database wait events are consuming the most DB load, and see proactive tuning recommendations without installing third-party agents. Which feature should the engineer use?',
      id: 'Database Amazon RDS for PostgreSQL menunjukkan pemakaian CPU 95% tiap pagi sehingga checkout melambat. CloudOps engineer perlu mengetahui query SQL spesifik dan database wait events mana yang paling membebani DB, serta melihat rekomendasi tuning proaktif tanpa memasang agen pihak ketiga. Fitur mana yang harus dipakai?'
    },
    options: [
      { en: 'Amazon RDS Performance Insights.', id: 'Amazon RDS Performance Insights.' },
      { en: 'AWS CloudTrail Insights.', id: 'AWS CloudTrail Insights.' },
      { en: 'Amazon VPC Reachability Analyzer.', id: 'Amazon VPC Reachability Analyzer.' },
      { en: 'AWS Compute Optimizer.', id: 'AWS Compute Optimizer.' }
    ],
    answer: 0,
    why: {
      en: 'Amazon RDS Performance Insights visualizes database load (DB Load) broken down by wait events, top SQL statements, hosts, and users, and surfaces proactive recommendations to diagnose and resolve RDS bottlenecks.',
      id: 'Amazon RDS Performance Insights menampilkan visualisasi beban database (DB Load) berdasarkan wait events, query SQL terberat, host, dan user, lengkap dengan proactive recommendations untuk mengurai bottleneck RDS.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'CloudTrail Insights detects unusual AWS API management activity, not SQL query wait events inside PostgreSQL.', id: 'CloudTrail Insights mendeteksi anomali panggilan API AWS, bukan wait events query SQL di PostgreSQL.' },
      { en: 'VPC Reachability Analyzer diagnoses network path connectivity between VPC endpoints, not database queries.', id: 'VPC Reachability Analyzer menganalisis jalur konektivitas VPC, bukan query database.' },
      { en: 'Compute Optimizer provides compute/storage rightsizing recommendations rather than SQL-level wait-event analysis.', id: 'Compute Optimizer memberi rekomendasi ukuran resource, bukan analisis wait events per query SQL.' }
    ],
    keywords: [
      ['specific SQL queries and database wait events', 'top SQL & wait events DB', 'Fungsi utama RDS Performance Insights'],
      ['proactive tuning recommendations', 'rekomendasi proaktif DB', 'Fitur bawaan RDS Performance Insights']
    ],
    tip: {
      en: 'Find slow SQL queries & DB wait events on RDS/Aurora → RDS Performance Insights',
      id: 'Cari query SQL lambat & wait events di RDS/Aurora → RDS Performance Insights'
    }
  },
  {
    id: 'soa-d1-26',
    domain: 1,
    task: '1.3',
    q: {
      en: 'An event-driven API built on AWS Lambda connects directly to an Amazon RDS for MySQL Multi-AZ database. During traffic surges, hundreds of concurrent Lambda invocations exhaust the database max_connections limit, and during RDS failovers the application experiences 45-second connection outages. Which AWS solution addresses BOTH issues with minimal code changes?',
      id: 'Sebuah API event-driven di AWS Lambda terhubung langsung ke database Amazon RDS for MySQL Multi-AZ. Saat traffic melonjak, ratusan eksekusi Lambda bersamaan menghabiskan batas max_connections database, dan saat failover RDS aplikasi mengalami putus koneksi 45 detik. Solusi AWS mana yang mengatasi KEDUA masalah ini dengan perubahan kode minimal?'
    },
    options: [
      { en: 'Add an Amazon ElastiCache for Memcached cluster in front of the Lambda functions to pool TCP connections.', id: 'Tambahkan cluster Amazon ElastiCache for Memcached di depan Lambda untuk melakukan pooling koneksi TCP.' },
      { en: 'Deploy Amazon RDS Proxy between the Lambda functions and the RDS database to pool and share database connections and reduce failover disruption.', id: 'Deploy Amazon RDS Proxy di antara fungsi Lambda dan database RDS untuk melakukan pooling/berbagi koneksi serta memangkas waktu gangguan failover.' },
      { en: 'Increase Lambda memory to 10 GB so each invocation closes connections faster.', id: 'Naikkan memori Lambda ke 10 GB agar tiap eksekusi menutup koneksi lebih cepat.' },
      { en: 'Switch RDS from Multi-AZ to Single-AZ so failovers no longer occur.', id: 'Ubah RDS dari Multi-AZ ke Single-AZ agar failover tidak pernah terjadi.' }
    ],
    answer: 1,
    why: {
      en: 'Amazon RDS Proxy is a fully managed, highly available database proxy that pools and shares established DB connections—preventing serverless Lambda bursts from exhausting max_connections—and preserves application connections while routing traffic rapidly to the new primary during failovers.',
      id: 'Amazon RDS Proxy adalah proxy database terkelola yang melakukan pooling & berbagi koneksi sehingga lonjakan Lambda tidak menghabiskan max_connections, sekaligus mempercepat pengalihan koneksi ke primary baru saat failover.'
    },
    wrong: [
      { en: 'ElastiCache caches read results in memory; it does not pool SQL connections or accelerate RDS write-primary failover.', id: 'ElastiCache meng-cache hasil baca di memori; bukan melakukan pooling koneksi SQL atau mempercepat failover RDS.' },
      { en: '', id: '' },
      { en: 'Raising Lambda memory does not solve high concurrent connection counts from hundreds of simultaneous Lambda containers.', id: 'Menaikkan memori Lambda tidak mengatasi ratusan koneksi bersamaan yang dibuka saat lonjakan concurrency.' },
      { en: 'Disabling Multi-AZ destroys High Availability and creates much longer outages during hardware or AZ failures.', id: 'Mematikan Multi-AZ menghancurkan High Availability dan justru membuat downtime jauh lebih lama saat gangguan AZ.' }
    ],
    keywords: [
      ['concurrent Lambda invocations exhaust the database max_connections', 'koneksi Lambda membludak ke RDS', 'Gunakan Amazon RDS Proxy (connection pooling)'],
      ['45-second connection outages', 'failover lebih cepat', 'RDS Proxy memangkas waktu failover aplikasi']
    ],
    tip: {
      en: 'Lambda/serverless exhausting RDS connections + faster failover → Amazon RDS Proxy',
      id: 'Lambda menghabiskan koneksi RDS + butuh failover lebih cepat → Amazon RDS Proxy'
    }
  },
  {
    id: 'soa-d1-27',
    domain: 1,
    task: '1.3',
    q: {
      en: 'A media company needs to migrate 80 TB of active files from an on-premises NFS server to Amazon S3 over a 1 Gbps AWS Direct Connect link with automated scheduling, bandwidth throttling during business hours, and built-in data integrity verification. Which AWS service is the MOST operationally efficient choice?',
      id: 'Sebuah perusahaan media perlu memindahkan 80 TB file aktif dari server NFS on-premises ke Amazon S3 lewat koneksi AWS Direct Connect 1 Gbps dengan penjadwalan otomatis, pembatasan bandwidth di jam kerja, dan verifikasi integritas data bawaan. Layanan AWS mana yang PALING efisien secara operasional?'
    },
    options: [
      { en: 'Run a custom rsync script inside a cron job on an on-premises Linux box.', id: 'Jalankan skrip rsync kustom di dalam cron job pada server Linux on-premises.' },
      { en: 'Use Amazon S3 Transfer Acceleration from a single developer laptop.', id: 'Gunakan Amazon S3 Transfer Acceleration dari satu laptop developer.' },
      { en: 'Use AWS DataSync with an on-premises DataSync agent, scheduled tasks, and bandwidth limits.', id: 'Gunakan AWS DataSync dengan agen DataSync on-premises, jadwal tugas, dan pembatasan bandwidth.' },
      { en: 'Use AWS Database Migration Service (DMS) to copy the NFS files to S3.', id: 'Gunakan AWS Database Migration Service (DMS) untuk menyalin file NFS ke S3.' }
    ],
    answer: 2,
    why: {
      en: 'AWS DataSync automates high-speed online transfers between on-premises NFS/SMB/HDFS storage and AWS storage (S3, EFS, FSx), including built-in scheduling, bandwidth throttling, encryption in transit, and automatic end-to-end integrity checks.',
      id: 'AWS DataSync mengotomatisasi transfer data online berkecepatan tinggi antara NFS/SMB on-premises dan S3/EFS/FSx, lengkap dengan penjadwalan, pembatasan bandwidth, enkripsi in transit, serta verifikasi integritas otomatis.'
    },
    wrong: [
      { en: 'Manual rsync scripts lack native S3 optimization, managed integrity reporting, and easy bandwidth governance.', id: 'Skrip rsync manual tidak teroptimasi ke S3 dan merepotkan untuk dikelola serta diverifikasi.' },
      { en: 'Transfer Acceleration speeds internet uploads via Edge Locations, not automated Direct Connect NFS migrations with scheduling.', id: 'Transfer Acceleration mempercepat upload internet lewat Edge, bukan migrasi NFS terjadwal lewat Direct Connect.' },
      { en: '', id: '' },
      { en: 'AWS DMS migrates relational/NoSQL databases, not POSIX NFS file systems.', id: 'AWS DMS untuk migrasi database, bukan file system NFS.' }
    ],
    keywords: [
      ['on-premises NFS server to Amazon S3', 'migrasi file online ke S3', 'Gunakan AWS DataSync'],
      ['bandwidth throttling during business hours, and built-in data integrity verification', 'jadwal + batasi bandwidth + cek integritas', 'Fitur native AWS DataSync']
    ],
    tip: {
      en: 'Automated online NFS/SMB transfer to S3/EFS/FSx with throttling & integrity check → AWS DataSync',
      id: 'Migrasi file online NFS/SMB ke S3/EFS/FSx terjadwal + throttle + verifikasi → AWS DataSync'
    }
  },

  // ===================== DOMAIN 2: Reliability and Business Continuity (27 questions) =====================
  {
    id: 'soa-d2-01',
    domain: 2,
    task: '2.1',
    q: {
      en: 'A web application behind an Application Load Balancer runs on an Amazon EC2 Auto Scaling group. The application takes 6 minutes to boot and warm its caches before passing health checks. During sudden spikes, the ASG terminates new instances prematurely or scales too slowly to handle traffic. Which two ASG settings should the CloudOps engineer configure?',
      id: 'Sebuah aplikasi web di belakang Application Load Balancer berjalan di EC2 Auto Scaling group. Aplikasi butuh 6 menit untuk booting dan memanaskan cache sebelum lulus health check. Saat lonjakan mendadak, ASG sering men-terminate instance baru terlalu cepat atau terlambat siap melayani traffic. Dua pengaturan ASG mana yang harus dikonfigurasi CloudOps engineer?'
    },
    options: [
      { en: 'Set the health check grace period to 60 seconds and disable ELB health checks.', id: 'Atur health check grace period menjadi 60 detik dan matikan ELB health checks.' },
      { en: 'Switch the scaling policy to manual scaling and attach a Cluster placement group.', id: 'Ubah kebijakan scaling menjadi manual scaling dan pasang Cluster placement group.' },
      { en: 'Disable Auto Scaling instance termination protection and reduce the desired capacity.', id: 'Matikan termination protection Auto Scaling dan kurangi desired capacity.' },
      { en: 'Increase the health check grace period to exceed the 6-minute startup time, and configure an Auto Scaling Warm Pool so pre-initialized instances can enter service rapidly.', id: 'Naikkan health check grace period melebihi waktu startup 6 menit, dan konfigurasikan Auto Scaling Warm Pool agar instance yang sudah diinisialisasi bisa langsung masuk melayani traffic dengan cepat.' }
    ],
    answer: 3,
    why: {
      en: 'If the health check grace period is shorter than the 6-minute startup time, Auto Scaling marks booting instances unhealthy and terminates them. Increasing the grace period stops premature termination, while a Warm Pool keeps pre-initialized (stopped or hibernated) instances ready to drastically cut scale-out time.',
      id: 'Jika health check grace period lebih singkat dari waktu startup 6 menit, ASG menganggap instance baru gagal dan langsung men-terminate-nya. Menaikkan grace period mencegah terminasi dini, sementara Warm Pool menyiapkan instance pra-inisialisasi agar scale-out jauh lebih cepat.'
    },
    wrong: [
      { en: 'A 60-second grace period is far shorter than the 6-minute boot time and makes premature termination worse.', id: 'Grace period 60 detik jauh lebih pendek dari 6 menit dan justru memperparah terminasi dini.' },
      { en: 'Manual scaling cannot handle sudden spikes automatically, and Cluster placement groups do not speed up application boot.', id: 'Manual scaling tidak menangani lonjakan otomatis, dan Cluster placement group tidak mempercepat booting aplikasi.' },
      { en: 'Reducing desired capacity worsens performance during spikes and does not address slow startup.', id: 'Mengurangi desired capacity memperburuk performa saat lonjakan dan tidak mengatasi startup lambat.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['takes 6 minutes to boot', 'waktu booting lama', 'Gunakan ASG Warm Pool untuk percepat scale-out'],
      ['terminates new instances prematurely', 'instance baru langsung dihapus sebelum siap', 'Naikkan Health Check Grace Period']
    ],
    tip: {
      en: 'Slow-booting EC2 killed too early → raise Health Check Grace Period + add ASG Warm Pool',
      id: 'EC2 lambat boot terlanjur di-terminate → naikkan Health Check Grace Period + pakai ASG Warm Pool'
    }
  },
  {
    id: 'soa-d2-02',
    domain: 2,
    task: '2.1',
    q: {
      en: 'An e-commerce portal experiences predictable morning surges every weekday at 08:30 AM, plus occasional unplanned promotional spikes during the afternoon. The CloudOps engineer wants capacity ready before 08:30 AM while still reacting dynamically to unplanned afternoon spikes with minimal manual configuration. Which scaling approach is BEST?',
      id: 'Sebuah portal e-commerce mengalami lonjakan rutin setiap pagi hari kerja pukul 08:30, ditambah lonjakan promo tak terduga di sore hari. CloudOps engineer ingin kapasitas sudah siap sebelum 08:30 sekaligus tetap bereaksi dinamis terhadap lonjakan sore dengan konfigurasi manual minimal. Pendekatan scaling mana yang PALING tepat?'
    },
    options: [
      { en: 'Combine Predictive Scaling (or Scheduled Scaling for the fixed 08:30 surge) with a Target Tracking dynamic scaling policy (such as average CPU or ALBRequestCountPerTarget).', id: 'Gabungkan Predictive Scaling (atau Scheduled Scaling untuk lonjakan pasti 08:30) dengan kebijakan dynamic Target Tracking (seperti rata-rata CPU atau ALBRequestCountPerTarget).' },
      { en: 'Use only Simple Scaling with a 30-minute cooldown period.', id: 'Gunakan hanya Simple Scaling dengan cooldown 30 menit.' },
      { en: 'Keep maximum peak capacity running 24/7 with no Auto Scaling policies.', id: 'Jalankan kapasitas puncak maksimum 24/7 tanpa kebijakan Auto Scaling.' },
      { en: 'Use AWS Compute Optimizer to launch instances in real time at 08:30 AM.', id: 'Gunakan AWS Compute Optimizer untuk meluncurkan instance secara real-time pukul 08:30.' }
    ],
    answer: 0,
    why: {
      en: 'Predictive Scaling (using ML forecast on historical traffic) or Scheduled Scaling proactively adds capacity ahead of recurring weekday surges, while Target Tracking automatically scales out and in during unexpected afternoon spikes with minimal tuning.',
      id: 'Predictive Scaling (prediksi ML dari pola historis) atau Scheduled Scaling menyiapkan kapasitas sebelum lonjakan rutin pagi, sedangkan Target Tracking otomatis menyesuaikan kapasitas saat ada lonjakan promo mendadak di sore hari.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'Simple Scaling is reactive only and a 30-minute cooldown slows reaction to sudden spikes.', id: 'Simple Scaling hanya reaktif dan cooldown 30 menit membuat respons terhadap lonjakan sangat lambat.' },
      { en: 'Running peak capacity 24/7 wastes money during off-peak hours and defeats cloud elasticity.', id: 'Menjalankan kapasitas puncak 24/7 sangat boros di jam sepi dan menghilangkan manfaat elastisitas.' },
      { en: 'Compute Optimizer generates rightsizing recommendations; it does not execute real-time Auto Scaling.', id: 'Compute Optimizer hanya memberi rekomendasi rightsizing, bukan menjalankan Auto Scaling real-time.' }
    ],
    keywords: [
      ['predictable morning surges', 'lonjakan rutin terjadwal', 'Predictive Scaling / Scheduled Scaling'],
      ['unplanned promotional spikes', 'lonjakan mendadak', 'Gabungkan dengan Target Tracking Scaling']
    ],
    tip: {
      en: 'Recurring surges + unexpected spikes → Predictive/Scheduled Scaling + Target Tracking',
      id: 'Lonjakan rutin + lonjakan mendadak → Predictive/Scheduled Scaling + Target Tracking'
    }
  },
  {
    id: 'soa-d2-03',
    domain: 2,
    task: '2.1',
    q: {
      en: 'A news website backed by Amazon RDS for MySQL struggles with high CPU during breaking news events because 90% of requests read the same trending articles and user session state. The CloudOps engineer wants to offload repeated reads and store stateless web sessions with sub-millisecond latency. Which AWS service should be introduced?',
      id: 'Sebuah situs berita dengan Amazon RDS for MySQL kewalahan CPU tinggi saat berita viral karena 90% request membaca artikel tren yang sama serta data sesi pengguna. CloudOps engineer ingin mengurangi beban baca berulang dan menyimpan sesi web stateless dengan latensi sub-milidetik. Layanan AWS mana yang sebaiknya ditambahkan?'
    },
    options: [
      { en: 'Amazon S3 Glacier Flexible Retrieval.', id: 'Amazon S3 Glacier Flexible Retrieval.' },
      { en: 'Amazon ElastiCache (for Valkey or Redis OSS) as an in-memory cache and session store.', id: 'Amazon ElastiCache (untuk Valkey atau Redis OSS) sebagai cache in-memory dan penyimpanan sesi.' },
      { en: 'Amazon DynamoDB Accelerator (DAX).', id: 'Amazon DynamoDB Accelerator (DAX).' },
      { en: 'AWS DataSync.', id: 'AWS DataSync.' }
    ],
    answer: 1,
    why: {
      en: 'Amazon ElastiCache (Valkey/Redis/Memcached) sits in front of RDS to cache hot query results and store shared web sessions in memory with sub-millisecond latency, dramatically lowering RDS read load.',
      id: 'Amazon ElastiCache (Valkey/Redis/Memcached) ditempatkan di depan RDS untuk meng-cache hasil query populer dan menyimpan sesi web bersama di memori dengan latensi sub-milidetik, menurunkan beban baca RDS secara drastis.'
    },
    wrong: [
      { en: 'S3 Glacier is cold archival storage with minutes-to-hours retrieval times.', id: 'S3 Glacier adalah penyimpanan arsip dingin dengan waktu ambil menit hingga jam.' },
      { en: '', id: '' },
      { en: 'DAX works exclusively as a cache for Amazon DynamoDB, not Amazon RDS for MySQL.', id: 'DAX hanya berfungsi khusus untuk Amazon DynamoDB, bukan Amazon RDS for MySQL.' },
      { en: 'AWS DataSync migrates file data between on-premises and AWS storage, not database caching.', id: 'AWS DataSync untuk migrasi file on-premises ke AWS, bukan caching database.' }
    ],
    keywords: [
      ['90% of requests read the same trending articles', 'beban baca berulang tinggi', 'Offload baca dengan cache in-memory'],
      ['store stateless web sessions with sub-millisecond latency', 'simpan sesi + sub-milidetik', 'Amazon ElastiCache (Valkey/Redis)']
    ],
    tip: {
      en: 'Offload RDS reads + shared session store at sub-ms latency → Amazon ElastiCache',
      id: 'Kurangi beban baca RDS + simpan sesi sub-ms → Amazon ElastiCache'
    }
  },
  {
    id: 'soa-d2-04',
    domain: 2,
    task: '2.1',
    q: {
      en: 'A gaming leaderboard uses Amazon DynamoDB and experiences 10x read spikes during tournaments. The application needs microsecond read latency for hot items without rewriting DynamoDB API calls in the application code. Which caching solution meets this requirement with the LEAST code change?',
      id: 'Sebuah papan skor game memakai Amazon DynamoDB dan mengalami lonjakan baca 10x saat turnamen. Aplikasi membutuhkan latensi baca tingkat mikrodetik untuk item populer tanpa menulis ulang panggilan API DynamoDB di kode aplikasi. Solusi caching mana yang memenuhi kebutuhan ini dengan perubahan kode PALING sedikit?'
    },
    options: [
      { en: 'Amazon ElastiCache for Memcached with custom cache-aside logic.', id: 'Amazon ElastiCache for Memcached dengan logika cache-aside kustom.' },
      { en: 'Amazon CloudFront configured with a DynamoDB origin.', id: 'Amazon CloudFront yang dikonfigurasi langsung ke origin DynamoDB.' },
      { en: 'Amazon DynamoDB Accelerator (DAX).', id: 'Amazon DynamoDB Accelerator (DAX).' },
      { en: 'Amazon RDS Read Replicas.', id: 'Amazon RDS Read Replicas.' }
    ],
    answer: 2,
    why: {
      en: 'Amazon DynamoDB Accelerator (DAX) is a fully managed, in-memory write-through cache built specifically for DynamoDB. It delivers microsecond read performance and is API-compatible with DynamoDB so apps only swap the client endpoint rather than rewriting cache logic.',
      id: 'Amazon DynamoDB Accelerator (DAX) adalah cache in-memory terkelola khusus DynamoDB dengan latensi mikrodetik yang kompatibel penuh dengan API DynamoDB sehingga aplikasi tidak perlu menulis ulang logika cache.'
    },
    wrong: [
      { en: 'ElastiCache requires writing and maintaining custom cache-aside invalidation logic in application code.', id: 'ElastiCache mengharuskan developer menulis dan merawat logika cache-aside sendiri di kode aplikasi.' },
      { en: 'CloudFront caches HTTP responses from web origins and cannot directly speak the native DynamoDB SDK protocol.', id: 'CloudFront meng-cache respons HTTP dan tidak kompatibel langsung dengan protokol SDK DynamoDB.' },
      { en: '', id: '' },
      { en: 'RDS Read Replicas scale relational RDS databases, not DynamoDB tables.', id: 'RDS Read Replica untuk database relasional RDS, bukan tabel DynamoDB.' }
    ],
    keywords: [
      ['Amazon DynamoDB', 'database NoSQL DynamoDB', 'Cache native khusus DynamoDB = DAX'],
      ['microsecond read latency', 'latensi mikrodetik tanpa ubah API', 'DynamoDB Accelerator (DAX)']
    ],
    tip: {
      en: 'DynamoDB read-heavy + microsecond latency + API-compatible → DynamoDB Accelerator (DAX)',
      id: 'DynamoDB banyak baca + latensi mikrodetik + kompatibel API → DAX'
    }
  },
  {
    id: 'soa-d2-05',
    domain: 2,
    task: '2.1',
    q: {
      en: 'A reporting team runs heavy analytical SELECT queries against a production Amazon RDS for PostgreSQL Multi-AZ database, degrading checkout writes for customers. The CloudOps engineer needs to isolate and scale the read-only reporting load with minimal operational effort. What should the engineer do?',
      id: 'Sebuah tim pelaporan menjalankan query SELECT analitik berat ke database produksi Amazon RDS for PostgreSQL Multi-AZ sehingga transaksi checkout pelanggan melambat. CloudOps engineer perlu mengisolasi dan menskalakan beban baca pelaporan dengan beban operasional minimal. Apa yang harus dilakukan?'
    },
    options: [
      { en: 'Direct the reporting queries to the RDS Multi-AZ standby instance.', id: 'Arahkan query pelaporan ke instance standby RDS Multi-AZ.' },
      { en: 'Disable RDS automated backups during reporting hours.', id: 'Matikan automated backups RDS selama jam pelaporan.' },
      { en: 'Change the EBS storage type of the primary DB to st1.', id: 'Ubah tipe storage EBS pada primary DB menjadi st1.' },
      { en: 'Create one or more Amazon RDS Read Replicas and point the reporting application to the Read Replica endpoint.', id: 'Buat satu atau lebih Amazon RDS Read Replicas lalu arahkan aplikasi pelaporan ke endpoint Read Replica tersebut.' }
    ],
    answer: 3,
    why: {
      en: 'Amazon RDS Read Replicas asynchronously replicate data from the primary instance and expose separate endpoints to offload heavy read-only reporting queries without impacting production writes.',
      id: 'Amazon RDS Read Replicas mereplikasi data secara asinkron dari primary dan menyediakan endpoint terpisah untuk menampung query baca pelaporan tanpa mengganggu transaksi tulis di produksi.'
    },
    wrong: [
      { en: 'A standard RDS Multi-AZ DB instance standby is strictly for automatic failover and cannot serve read traffic.', id: 'Standby pada RDS Multi-AZ DB instance standar hanya untuk failover otomatis dan tidak dapat melayani query baca.' },
      { en: 'Disabling backups risks data loss and does not offload continuous reporting queries.', id: 'Mematikan backup membahayakan data dan tidak memisahkan beban query pelaporan.' },
      { en: 'RDS does not use st1 HDD volumes for high-performance OLTP workloads and changing storage does not isolate reporting CPU load.', id: 'RDS tidak menggunakan st1 untuk OLTP dan mengubah storage tidak memisahkan beban CPU pelaporan.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['heavy analytical SELECT queries', 'beban baca berat', 'Pisahkan ke RDS Read Replica'],
      ['Multi-AZ database', 'standby Multi-AZ tidak layani read', 'Bedakan Multi-AZ (HA) vs Read Replica (read scaling)']
    ],
    tip: {
      en: 'Offload RDS read queries → Read Replicas (standard Multi-AZ standby cannot serve reads)',
      id: 'Pisahkan beban baca RDS → Read Replicas (standby Multi-AZ standar tidak bisa dibaca)'
    }
  },
  {
    id: 'soa-d2-06',
    domain: 2,
    task: '2.1',
    q: {
      en: 'A SaaS company runs a PostgreSQL-compatible database whose traffic fluctuates wildly between near-zero usage and sudden 20x bursts lasting only a few minutes. Provisioning fixed large instances wastes money, while manual vertical scaling causes downtime. Which database configuration is MOST suitable?',
      id: 'Sebuah perusahaan SaaS menjalankan database kompatibel PostgreSQL yang traffic-nya sangat fluktuatif dari hampir nol hingga lonjakan mendadak 20x selama beberapa menit. Menyiapkan instance besar permanen terlalu boros, sementara vertical scaling manual menyebabkan downtime. Konfigurasi database mana yang PALING cocok?'
    },
    options: [
      { en: 'Amazon Aurora Serverless v2 with configured minimum and maximum Aurora Capacity Units (ACUs).', id: 'Amazon Aurora Serverless v2 dengan batas minimum dan maksimum Aurora Capacity Units (ACUs) yang dikonfigurasi.' },
      { en: 'Amazon RDS for PostgreSQL Single-AZ with manual instance class resizing via Lambda.', id: 'Amazon RDS for PostgreSQL Single-AZ dengan ubah ukuran instance manual via Lambda.' },
      { en: 'Self-managed PostgreSQL on a single EC2 Spot Instance.', id: 'PostgreSQL yang dikelola sendiri di satu EC2 Spot Instance.' },
      { en: 'Amazon Redshift Provisioned cluster.', id: 'Cluster Amazon Redshift Provisioned.' }
    ],
    answer: 0,
    why: {
      en: 'Amazon Aurora Serverless v2 scales database capacity smoothly and instantaneously in fine-grained increments (ACUs) within seconds to handle unpredictable bursts without downtime, and scales back down during quiet periods to save cost.',
      id: 'Amazon Aurora Serverless v2 menaikkan dan menurunkan kapasitas database secara halus dalam hitungan detik (satuan ACU) untuk menghadapi lonjakan tak terduga tanpa downtime, lalu mengecil kembali saat sepi agar hemat biaya.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'Modifying a provisioned RDS DB instance class causes a reboot/failover interruption and cannot react within seconds.', id: 'Mengubah ukuran instance RDS biasa memicu reboot/downtime dan terlalu lambat untuk lonjakan beberapa menit.' },
      { en: 'Running a production database on a single Spot Instance risks sudden 2-minute interruptions and data availability loss.', id: 'Menjalankan database produksi di satu Spot Instance berisiko mati mendadak saat Spot ditarik AWS.' },
      { en: 'Redshift is an OLAP data warehouse, not a transactional PostgreSQL database for spiky SaaS workloads.', id: 'Redshift adalah data warehouse OLAP, bukan database transaksional PostgreSQL untuk lonjakan singkat.' }
    ],
    keywords: [
      ['fluctuates wildly between near-zero usage and sudden 20x bursts', 'beban sangat fluktuatif tak terduga', 'Pilih Amazon Aurora Serverless v2'],
      ['PostgreSQL-compatible', 'kompatibel PostgreSQL', 'Aurora Serverless v2 mendukung PostgreSQL & MySQL']
    ],
    tip: {
      en: 'Unpredictable/intermittent spiky SQL traffic with instant granular scaling → Aurora Serverless v2',
      id: 'Traffic SQL fluktuatif/tak terduga dengan scaling instan halus → Aurora Serverless v2'
    }
  },
  {
    id: 'soa-d2-07',
    domain: 2,
    task: '2.1',
    q: {
      en: 'A mobile game backend uses Amazon DynamoDB in Provisioned capacity mode with fixed RCUs and WCUs. After a viral marketing campaign, users report errors and CloudWatch shows a spike in ThrottledRequests. The traffic pattern will remain unpredictable for the next month, while another internal inventory table has steady, predictable daily traffic. What capacity modes should the CloudOps engineer choose?',
      id: 'Backend game mobile memakai Amazon DynamoDB mode Provisioned dengan RCU/WCU tetap. Setelah kampanye viral, pengguna melaporkan error dan CloudWatch menunjukkan lonjakan ThrottledRequests. Pola traffic akan tetap tak terduga selama sebulan ke depan, sementara tabel inventaris internal lain memiliki traffic harian stabil dan terprediksi. Mode kapasitas mana yang harus dipilih CloudOps engineer?'
    },
    options: [
      { en: 'Use Provisioned mode without Auto Scaling for the viral game table and On-Demand mode for the steady inventory table.', id: 'Gunakan mode Provisioned tanpa Auto Scaling untuk tabel game viral dan mode On-Demand untuk tabel inventaris yang stabil.' },
      { en: 'Switch the viral game table to DynamoDB On-Demand mode to absorb unpredictable spikes without throttling, and use Provisioned mode with Auto Scaling for the predictable inventory table to optimize cost.', id: 'Ubah tabel game viral ke mode DynamoDB On-Demand agar menyerap lonjakan tak terduga tanpa throttling, dan gunakan mode Provisioned dengan Auto Scaling untuk tabel inventaris yang terprediksi agar biaya lebih hemat.' },
      { en: 'Migrate both tables to Amazon S3 Standard to avoid capacity limits.', id: 'Migrasikan kedua tabel ke Amazon S3 Standard untuk menghindari batas kapasitas.' },
      { en: 'Enable Point-in-Time Restore (PITR) on the viral table to eliminate ThrottledRequests.', id: 'Aktifkan Point-in-Time Restore (PITR) pada tabel viral untuk menghilangkan ThrottledRequests.' }
    ],
    answer: 1,
    why: {
      en: 'DynamoDB On-Demand capacity automatically accommodates sudden, unpredictable traffic surges without capacity planning or throttling, whereas Provisioned mode combined with DynamoDB Auto Scaling is more cost-effective for steady, predictable workloads.',
      id: 'Mode DynamoDB On-Demand otomatis menyerap lonjakan mendadak tak terduga tanpa perlu capacity planning, sedangkan mode Provisioned dengan Auto Scaling jauh lebih hemat untuk workload stabil dan terprediksi.'
    },
    wrong: [
      { en: 'Fixed Provisioned mode is what caused throttling on the viral table, and On-Demand costs more than Provisioned for steady predictable traffic.', id: 'Provisioned tetap justru penyebab throttling pada tabel viral, sementara On-Demand lebih mahal untuk beban stabil.' },
      { en: '', id: '' },
      { en: 'Amazon S3 is object storage and cannot replace DynamoDB transactional key-value lookups.', id: 'Amazon S3 adalah object storage dan tidak bisa menggantikan pencarian key-value transaksional DynamoDB.' },
      { en: 'PITR provides continuous backups for recovery; it has no effect on read/write throughput throttling.', id: 'PITR adalah fitur backup untuk pemulihan data, tidak memengaruhi throttling kapasitas baca/tulis.' }
    ],
    keywords: [
      ['ThrottledRequests', 'kapasitas DynamoDB terlampaui', 'Pindahkan traffic tak terduga ke DynamoDB On-Demand'],
      ['steady, predictable daily traffic', 'traffic stabil terprediksi', 'Gunakan Provisioned + Auto Scaling agar hemat']
    ],
    tip: {
      en: 'DynamoDB unpredictable spikes → On-Demand; steady predictable load → Provisioned + Auto Scaling',
      id: 'DynamoDB lonjakan tak terduga → On-Demand; beban stabil terprediksi → Provisioned + Auto Scaling'
    }
  },
  {
    id: 'soa-d2-08',
    domain: 2,
    task: '2.1',
    q: {
      en: 'A global e-learning site serves large course PDFs and video thumbnails from Amazon S3 and dynamic catalog pages from an Application Load Balancer. Origin servers are overloaded during global exam weeks. Which caching layer reduces origin load and improves latency for users worldwide?',
      id: 'Sebuah situs e-learning global menyajikan PDF materi berukuran besar dan thumbnail video dari Amazon S3 serta halaman katalog dinamis dari Application Load Balancer. Server origin kewalahan saat pekan ujian global. Lapisan caching mana yang menurunkan beban origin sekaligus mempercepat latensi bagi pengguna di seluruh dunia?'
    },
    options: [
      { en: 'AWS Global Accelerator.', id: 'AWS Global Accelerator.' },
      { en: 'Amazon VPC Interface Endpoint.', id: 'Amazon VPC Interface Endpoint.' },
      { en: 'Amazon CloudFront caching content at global Edge Locations in front of the S3 and ALB origins.', id: 'Amazon CloudFront yang meng-cache konten di Edge Locations global di depan origin S3 dan ALB.' },
      { en: 'AWS Transit Gateway.', id: 'AWS Transit Gateway.' }
    ],
    answer: 2,
    why: {
      en: 'Amazon CloudFront is a global CDN that caches static and cacheable dynamic HTTP/HTTPS content at Edge Locations close to viewers, dramatically lowering requests hitting S3 and ALB origins while improving global latency.',
      id: 'Amazon CloudFront adalah CDN global yang meng-cache konten HTTP/HTTPS di Edge Locations dekat pengguna, sehingga beban ke origin S3 dan ALB turun drastis dan latensi global jauh lebih cepat.'
    },
    wrong: [
      { en: 'Global Accelerator optimizes TCP/UDP network routing over the AWS backbone, but it does not cache content at Edge Locations.', id: 'Global Accelerator mengoptimalkan jalur jaringan TCP/UDP di backbone AWS, tetapi tidak melakukan caching konten.' },
      { en: 'Interface VPC Endpoints provide private VPC connectivity to AWS services, not global user content caching.', id: 'Interface VPC Endpoint untuk koneksi privat dari dalam VPC, bukan caching konten pengguna global.' },
      { en: '', id: '' },
      { en: 'Transit Gateway interconnects VPCs and on-premises networks, not web edge caching.', id: 'Transit Gateway menghubungkan antar VPC dan on-premises, bukan caching web edge.' }
    ],
    keywords: [
      ['Origin servers are overloaded', 'kurangi beban ke origin S3 & ALB', 'Cache di edge dengan Amazon CloudFront'],
      ['improves latency for users worldwide', 'latensi global lebih rendah', 'CloudFront Edge Locations']
    ],
    tip: {
      en: 'Cache static/dynamic HTTP content globally to offload S3/ALB → Amazon CloudFront',
      id: 'Cache konten HTTP global untuk ringankan origin S3/ALB → Amazon CloudFront'
    }
  },
  {
    id: 'soa-d2-09',
    domain: 2,
    task: '2.1',
    q: {
      en: 'An engineering team runs an Amazon ECS service on AWS Fargate behind an ALB. CPU spikes unpredictably during flash sales, and the team wants the number of running ECS tasks to scale out and scale back in automatically based on ALB request count per target. Which scaling policy should they configure?',
      id: 'Sebuah tim engineering menjalankan layanan Amazon ECS di AWS Fargate di belakang ALB. CPU melonjak tak terduga saat flash sale, dan tim ingin jumlah task ECS yang aktif naik-turun otomatis berdasarkan jumlah request ALB per target. Kebijakan scaling mana yang harus dikonfigurasi?'
    },
    options: [
      { en: 'ECS Scheduled Scaling set to run once per month.', id: 'ECS Scheduled Scaling yang dijadwalkan sebulan sekali.' },
      { en: 'EC2 Auto Scaling Warm Pools attached to Fargate.', id: 'EC2 Auto Scaling Warm Pools yang dipasang ke Fargate.' },
      { en: 'AWS Compute Optimizer automatic task launching.', id: 'Peluncuran task otomatis oleh AWS Compute Optimizer.' },
      { en: 'ECS Service Auto Scaling with a Target Tracking policy using the ALBRequestCountPerTarget metric.', id: 'ECS Service Auto Scaling dengan kebijakan Target Tracking memakai metrik ALBRequestCountPerTarget.' }
    ],
    answer: 3,
    why: {
      en: 'ECS Service Auto Scaling supports Target Tracking scaling policies on predefined metrics including ALBRequestCountPerTarget, automatically adding and removing Fargate tasks as request volume changes.',
      id: 'ECS Service Auto Scaling mendukung kebijakan Target Tracking dengan metrik bawaan ALBRequestCountPerTarget untuk menambah dan mengurangi task Fargate otomatis mengikuti jumlah request.'
    },
    wrong: [
      { en: 'Monthly scheduled scaling cannot respond to unpredictable flash sales.', id: 'Scheduled scaling bulanan tidak bisa merespons flash sale yang tak terduga.' },
      { en: 'Warm Pools are an EC2 Auto Scaling feature and do not apply to serverless AWS Fargate tasks.', id: 'Warm Pool adalah fitur EC2 Auto Scaling dan tidak berlaku untuk task serverless AWS Fargate.' },
      { en: 'Compute Optimizer recommends task CPU/memory sizes; it does not auto-scale task counts during flash sales.', id: 'Compute Optimizer hanya memberi rekomendasi ukuran CPU/memori, bukan auto-scaling jumlah task.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['Amazon ECS service on AWS Fargate', 'scaling container ECS', 'Gunakan ECS Service Auto Scaling'],
      ['ALB request count per target', 'metrik request ALB', 'Target Tracking dengan ALBRequestCountPerTarget']
    ],
    tip: {
      en: 'Auto-scale ECS Fargate tasks on request load → ECS Service Auto Scaling Target Tracking (ALBRequestCountPerTarget)',
      id: 'Skala otomatis task ECS Fargate ikut request → ECS Service Auto Scaling Target Tracking (ALBRequestCountPerTarget)'
    }
  },
  {
    id: 'soa-d2-10',
    domain: 2,
    task: '2.2',
    q: {
      en: 'An EC2 Auto Scaling group sits behind an Application Load Balancer. Occasionally the web server process crashes inside an EC2 instance while the Linux OS remains running. The ALB stops sending traffic to that instance, but the Auto Scaling group never replaces it. What is the root cause and fix?',
      id: 'Sebuah EC2 Auto Scaling group berada di belakang Application Load Balancer. Sesekali proses web server crash di dalam EC2 sementara OS Linux tetap menyala. ALB berhenti mengirim traffic ke instance itu, tetapi Auto Scaling group tidak pernah menggantinya. Apa akar masalah dan perbaikannya?'
    },
    options: [
      { en: 'The ASG health check type is still set to EC2 (which only checks instance status); change the ASG health check type to ELB so unhealthy application targets are replaced automatically.', id: 'Tipe health check ASG masih disetel ke EC2 (hanya cek status VM); ubah tipe health check ASG ke ELB agar target aplikasi yang unhealthy otomatis diganti.' },
      { en: 'The ALB deregistration delay is too short; increase it to 3,600 seconds.', id: 'Deregistration delay ALB terlalu singkat; naikkan menjadi 3.600 detik.' },
      { en: 'Cross-zone load balancing is disabled on the ALB; enable it so the ASG replaces crashed processes.', id: 'Cross-zone load balancing mati di ALB; aktifkan agar ASG mengganti proses yang crash.' },
      { en: 'The EC2 instance needs a public IP address for the ASG to detect web server crashes.', id: 'Instance EC2 butuh alamat IP publik agar ASG dapat mendeteksi crash web server.' }
    ],
    answer: 0,
    why: {
      en: 'By default, an EC2 Auto Scaling group uses EC2 status checks, which only verify hypervisor/OS reachability. Enabling ELB health checks on the ASG makes Auto Scaling act on ALB target group health failures and automatically replace instances whose web process has crashed.',
      id: 'Secara default EC2 Auto Scaling hanya memakai EC2 status check (cek VM/OS). Mengaktifkan ELB health check pada ASG membuat Auto Scaling mengikuti hasil health check ALB dan otomatis mengganti instance yang proses web-nya crash.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'Deregistration delay controls how long in-flight requests drain before removing a target; it does not trigger ASG replacement.', id: 'Deregistration delay mengatur lama pengurasan koneksi saat target dicabut, bukan memicu penggantian instance oleh ASG.' },
      { en: 'Cross-zone load balancing distributes traffic evenly across AZs (and is always on for ALB), unrelated to ASG replacement logic.', id: 'Cross-zone load balancing meratakan traffic lintas AZ (dan selalu aktif di ALB), tidak terkait logika penggantian ASG.' },
      { en: 'Private-subnet instances work seamlessly with ALB and ASG ELB health checks without public IPs.', id: 'Instance di private subnet bekerja normal dengan ALB dan ELB health check tanpa IP publik.' }
    ],
    keywords: [
      ['web server process crashes inside an EC2 instance while the Linux OS remains running', 'aplikasi mati tapi OS hidup', 'EC2 status check tetap hijau'],
      ['Auto Scaling group never replaces it', 'ASG tidak mengganti instance', 'Ubah ASG health check type ke ELB']
    ],
    tip: {
      en: 'App crashes while EC2 OS stays healthy → enable ELB Health Checks on the Auto Scaling group',
      id: 'Aplikasi hang tapi OS EC2 tetap hidup → aktifkan ELB Health Check di Auto Scaling Group'
    }
  },
  {
    id: 'soa-d2-11',
    domain: 2,
    task: '2.2',
    q: {
      en: 'A CloudOps engineer deploys a new web application behind an Application Load Balancer. The EC2 instances are healthy and serving HTTP 301 redirects on / to /login, and their security group allows port 80 from the ALB security group. However, the ALB target group reports every target as Unhealthy. What is the MOST likely cause?',
      id: 'Seorang CloudOps engineer men-deploy aplikasi web baru di belakang Application Load Balancer. Instance EC2 aktif dan mengembalikan redirect HTTP 301 pada / ke /login, dan security group-nya sudah mengizinkan port 80 dari security group ALB. Namun target group ALB melaporkan semua target Unhealthy. Apa penyebab PALING mungkin?'
    },
    options: [
      { en: 'The ALB requires an ACM certificate in us-east-1 before target health checks can pass.', id: 'ALB membutuhkan sertifikat ACM di us-east-1 sebelum health check target bisa lulus.' },
      { en: 'The target group health check expects HTTP 200 on / by default, so receiving HTTP 301 fails the check; point the health check to a dedicated /health endpoint returning 200 (or include 301 in Matcher success codes).', id: 'Health check target group secara default mengharapkan HTTP 200 pada /, sehingga respons HTTP 301 dianggap gagal; arahkan health check ke endpoint /health yang mengembalikan 200 (atau tambahkan 301 di Matcher success codes).' },
      { en: 'ALB target groups cannot health-check instances listening on TCP port 80.', id: 'Target group ALB tidak bisa melakukan health check pada instance di port TCP 80.' },
      { en: 'Security groups are stateless, so an outbound rule back to the ALB must be added on the EC2 security group.', id: 'Security group bersifat stateless sehingga aturan outbound balik ke ALB wajib ditambahkan pada security group EC2.' }
    ],
    answer: 1,
    why: {
      en: 'By default, ALB health checks request / and expect HTTP 200. A 301 redirect fails a 200-only matcher and marks every target Unhealthy. Configuring a lightweight /health path returning 200 (or updating the success code matcher) fixes it immediately.',
      id: 'Secara default health check ALB mengecek / dan hanya menerima kode HTTP 200. Respons 301 dianggap gagal sehingga semua target menjadi Unhealthy. Mengarahkan health check ke /health (200) atau memperbarui success code langsung menyelesaikannya.'
    },
    wrong: [
      { en: 'ACM certificates for ALBs live in the same Region as the ALB (us-east-1 is the CloudFront requirement) and do not block HTTP health checks.', id: 'Sertifikat ACM untuk ALB berada di Region yang sama dengan ALB (us-east-1 khusus CloudFront) dan tidak memblokir health check HTTP.' },
      { en: '', id: '' },
      { en: 'ALB target groups routinely perform HTTP health checks on port 80.', id: 'Target group ALB sangat lazim melakukan health check HTTP di port 80.' },
      { en: 'Security groups are stateful, so return traffic to the ALB is automatically allowed.', id: 'Security group bersifat stateful sehingga return traffic balik ke ALB otomatis diizinkan.' }
    ],
    keywords: [
      ['serving HTTP 301 redirects on /', 'endpoint mengembalikan 301 bukan 200', 'Default ALB health check hanya anggap HTTP 200 sehat'],
      ['reports every target as Unhealthy', 'semua target Unhealthy', 'Sesuaikan health check path (/health) atau success code']
    ],
    tip: {
      en: 'ALB marks healthy app Unhealthy when / redirects (301/302) → update health check path or success codes',
      id: 'Target ALB Unhealthy padahal app jalan (redirect 301/302) → ubah path health check / success code'
    }
  },
  {
    id: 'soa-d2-12',
    domain: 2,
    task: '2.2',
    q: {
      en: 'A CloudOps engineer needs Amazon Route 53 failover routing for an internal application hosted inside a private VPC subnet with no public IP addresses. Standard Route 53 endpoint health checks fail because Route 53 health checkers cannot reach the private IP over the public internet. How should the engineer configure the health check?',
      id: 'Seorang CloudOps engineer membutuhkan failover routing Amazon Route 53 untuk aplikasi internal di dalam private subnet VPC tanpa alamat IP publik. Endpoint health check standar Route 53 gagal karena health checker Route 53 tidak bisa menjangkau IP privat lewat internet publik. Bagaimana cara mengonfigurasi health check tersebut?'
    },
    options: [
      { en: 'Attach an Internet Gateway and assign public IPs to the private application servers.', id: 'Pasang Internet Gateway dan beri IP publik ke server aplikasi privat.' },
      { en: 'Disable Route 53 health checks and rely solely on DNS TTL expiration.', id: 'Matikan health check Route 53 dan andalkan kedaluwarsa TTL DNS saja.' },
      { en: 'Create a Route 53 health check that monitors the state of an Amazon CloudWatch alarm tracking the private resource health metric.', id: 'Buat Route 53 health check yang memantau status alarm Amazon CloudWatch atas metrik kesehatan resource privat tersebut.' },
      { en: 'Create a VPC Peering connection between the private VPC and the public Route 53 health checker network.', id: 'Buat koneksi VPC Peering antara VPC privat dan jaringan health checker publik Route 53.' }
    ],
    answer: 2,
    why: {
      en: 'Route 53 supports health checks that monitor CloudWatch alarms. Because CloudWatch receives metrics from private VPC resources without exposing them to the internet, associating a Route 53 health check with a CloudWatch alarm enables failover for private endpoints securely.',
      id: 'Route 53 mendukung health check yang memantau status alarm CloudWatch. Karena CloudWatch bisa menerima metrik resource di private subnet tanpa ekspos ke internet, health check berbasis CloudWatch alarm memungkinkan failover privat dengan aman.'
    },
    wrong: [
      { en: 'Exposing private internal servers with public IPs violates network isolation and security requirements.', id: 'Memberi IP publik ke server internal melanggar isolasi jaringan dan keamanan.' },
      { en: 'Without a health check, Route 53 failover routing cannot detect outages or switch to the secondary endpoint.', id: 'Tanpa health check, Route 53 failover tidak bisa mendeteksi gangguan untuk berpindah ke sekunder.' },
      { en: '', id: '' },
      { en: 'You cannot establish VPC Peering with AWS public Route 53 health checker infrastructure.', id: 'VPC Peering tidak bisa dibuat ke infrastruktur health checker publik Route 53.' }
    ],
    keywords: [
      ['private VPC subnet with no public IP', 'resource privat tak terjangkau internet', 'Route 53 tidak bisa ping langsung'],
      ['Route 53 failover routing', 'butuh health check Route 53', 'Gunakan Route 53 health check berbasis CloudWatch Alarm']
    ],
    tip: {
      en: 'Route 53 health check for private VPC resource → CloudWatch Alarm-based Route 53 health check',
      id: 'Route 53 health check untuk resource privat di VPC → pantau status CloudWatch Alarm'
    }
  },
  {
    id: 'soa-d2-13',
    domain: 2,
    task: '2.2',
    q: {
      en: 'A critical application depends on three separate microservices (auth, catalog, checkout). A Route 53 failover record should mark the primary Region unhealthy only when at least two of the three microservice health checks fail simultaneously. Which Route 53 health check type satisfies this requirement?',
      id: 'Sebuah aplikasi kritis bergantung pada tiga microservice terpisah (auth, catalog, checkout). Record failover Route 53 harus menandai Region utama tidak sehat hanya jika minimal dua dari tiga health check microservice gagal bersamaan. Jenis Route 53 health check mana yang memenuhi kebutuhan ini?'
    },
    options: [
      { en: 'A single TCP endpoint health check pointed at the checkout server.', id: 'Satu TCP endpoint health check yang diarahkan ke server checkout.' },
      { en: 'Route 53 Resolver Query Logging.', id: 'Route 53 Resolver Query Logging.' },
      { en: 'Route 53 Geolocation routing.', id: 'Route 53 Geolocation routing.' },
      { en: 'A Route 53 calculated health check combining the three child health checks with a health threshold of 2.', id: 'Route 53 calculated health check yang menggabungkan ketiga child health check dengan threshold sehat minimal 2.' }
    ],
    answer: 3,
    why: {
      en: 'A Route 53 calculated health check aggregates up to 256 child health checks and stays healthy as long as at least the specified threshold number of child checks are healthy (here, threshold = 2 healthy means if 2 or more fail, fewer than 2 remain healthy and the parent flips unhealthy).',
      id: 'Route 53 calculated health check menggabungkan beberapa child health check dengan ambang batas (threshold) jumlah child yang harus sehat; jika minimal 2 dari 3 gagal, jumlah yang sehat kurang dari 2 sehingga parent health check langsung berubah unhealthy.'
    },
    wrong: [
      { en: 'A single TCP check on checkout cannot evaluate combined failure across all three services.', id: 'Satu cek TCP pada checkout tidak dapat mengevaluasi kombinasi kegagalan ketiga microservice.' },
      { en: 'Resolver Query Logging logs VPC DNS queries and does not perform health checks.', id: 'Resolver Query Logging hanya mencatat query DNS VPC, bukan health check.' },
      { en: 'Geolocation routing selects endpoints based on user geography, not multi-check thresholds.', id: 'Geolocation routing memilih endpoint berdasarkan lokasi pengguna, bukan ambang gabungan health check.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['at least two of the three microservice health checks fail', 'gabungan beberapa health check', 'Route 53 calculated health check'],
      ['mark the primary Region unhealthy', 'parent health check untuk failover', 'Calculated health check dengan threshold']
    ],
    tip: {
      en: 'Combine multiple Route 53 health checks with a threshold → Route 53 Calculated Health Check',
      id: 'Gabungkan beberapa Route 53 health check dengan ambang batas → Calculated Health Check'
    }
  },
  {
    id: 'soa-d2-14',
    domain: 2,
    task: '2.2',
    q: {
      en: 'A production web tier spans three Availability Zones behind an Application Load Balancer. One Availability Zone starts experiencing intermittent packet loss and elevated error rates (gray failure) that do not fully take down the AZ. The CloudOps engineer wants a fast, reliable AWS mechanism to immediately shift traffic away from the impaired AZ without modifying application code. Which service is purpose-built for this?',
      id: 'Lapisan web produksi tersebar di tiga Availability Zone di belakang Application Load Balancer. Satu Availability Zone mulai mengalami packet loss intermiten dan error meningkat (gray failure) tanpa mati total. CloudOps engineer menginginkan mekanisme AWS yang cepat dan andal untuk segera mengalihkan traffic keluar dari AZ bermasalah tanpa mengubah kode aplikasi. Layanan mana yang dibuat khusus untuk ini?'
    },
    options: [
      { en: 'Amazon Application Recovery Controller (ARC) Zonal Shift (and Zonal Autoshift).', id: 'Amazon Application Recovery Controller (ARC) Zonal Shift (dan Zonal Autoshift).' },
      { en: 'AWS CloudFormation Drift Detection.', id: 'AWS CloudFormation Drift Detection.' },
      { en: 'Amazon S3 Cross-Region Replication.', id: 'Amazon S3 Cross-Region Replication.' },
      { en: 'AWS Systems Manager Patch Manager.', id: 'AWS Systems Manager Patch Manager.' }
    ],
    answer: 0,
    why: {
      en: 'Amazon Application Recovery Controller (ARC) provides Zonal Shift and Zonal Autoshift (plus readiness checks and routing control) to rapidly move traffic away from an impaired AZ for supported resources like ALB/NLB/EKS during gray failures.',
      id: 'Amazon Application Recovery Controller (ARC) menyediakan Zonal Shift dan Zonal Autoshift (serta readiness checks dan routing control) untuk mengalihkan traffic dengan cepat dari AZ yang terganggu pada resource seperti ALB/NLB.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'CloudFormation Drift Detection checks IaC template divergence, not AZ traffic shifting.', id: 'Drift Detection mengecek perbedaan template IaC, bukan pengalihan traffic antar AZ.' },
      { en: 'S3 Cross-Region Replication copies S3 objects between Regions and does not shift ALB traffic.', id: 'S3 CRR menyalin objek antar Region dan tidak mengalihkan traffic ALB.' },
      { en: 'SSM Patch Manager patches operating systems and does not steer traffic away from an impaired AZ.', id: 'SSM Patch Manager mengurus patching OS, bukan mengalihkan traffic dari AZ bermasalah.' }
    ],
    keywords: [
      ['immediately shift traffic away from the impaired AZ', 'alihkan traffic keluar dari AZ terganggu', 'Amazon Application Recovery Controller (ARC) Zonal Shift'],
      ['gray failure', 'gangguan parsial di satu AZ', 'ARC Zonal Shift / Zonal Autoshift']
    ],
    tip: {
      en: 'Rapidly shift traffic away from impaired AZ/Region + failover readiness → Amazon Application Recovery Controller (ARC)',
      id: 'Alihkan traffic cepat dari AZ/Region terganggu + cek kesiapan failover → Application Recovery Controller (ARC)'
    }
  },
  {
    id: 'soa-d2-15',
    domain: 2,
    task: '2.2',
    q: {
      en: 'An enterprise runs a stateful payment ledger on Amazon RDS for MySQL. Compliance requires zero data loss (RPO = 0) during a single Availability Zone failure and automatic DNS failover without manual intervention. Which RDS deployment option meets this requirement?',
      id: 'Sebuah perusahaan menjalankan buku besar pembayaran stateful di Amazon RDS for MySQL. Kepatuhan mewajibkan nol kehilangan data (RPO = 0) saat satu Availability Zone gagal serta failover DNS otomatis tanpa campur tangan manual. Opsi deployment RDS mana yang memenuhi syarat ini?'
    },
    options: [
      { en: 'Amazon RDS Single-AZ with hourly manual snapshots.', id: 'Amazon RDS Single-AZ dengan snapshot manual per jam.' },
      { en: 'Amazon RDS Multi-AZ deployment using synchronous replication to a standby in another AZ.', id: 'Amazon RDS Multi-AZ deployment yang memakai replikasi sinkron ke standby di AZ lain.' },
      { en: 'Amazon RDS Single-AZ with an asynchronous cross-Region Read Replica only.', id: 'Amazon RDS Single-AZ hanya dengan Read Replica lintas Region asinkron.' },
      { en: 'Daily mysqldump scripts uploaded to Amazon S3.', id: 'Skrip mysqldump harian yang diunggah ke Amazon S3.' }
    ],
    answer: 1,
    why: {
      en: 'RDS Multi-AZ synchronously replicates every write to a standby in another Availability Zone and automatically updates the DB DNS endpoint to promote the standby upon primary or AZ failure, preventing data loss.',
      id: 'RDS Multi-AZ mereplikasi setiap penulisan secara sinkron ke standby di Availability Zone lain dan otomatis mempromosikan standby serta memperbarui endpoint DNS saat gangguan AZ tanpa kehilangan data.'
    },
    wrong: [
      { en: 'Hourly manual snapshots in a Single-AZ setup can lose up to an hour of data and require manual restore.', id: 'Snapshot manual per jam di Single-AZ bisa kehilangan data hingga 1 jam dan harus di-restore manual.' },
      { en: '', id: '' },
      { en: 'Read Replicas use asynchronous replication (non-zero RPO) and require manual promotion during failover.', id: 'Read Replica memakai replikasi asinkron (ada risiko kehilangan data) dan promosinya manual.' },
      { en: 'Daily dumps risk losing up to 24 hours of transactions and have slow manual recovery.', id: 'Dump harian berisiko kehilangan transaksi hingga 24 jam dan pemulihannya manual serta lama.' }
    ],
    keywords: [
      ['zero data loss (RPO = 0) during a single Availability Zone failure', 'replikasi sinkron antar AZ', 'Amazon RDS Multi-AZ'],
      ['automatic DNS failover', 'failover otomatis', 'Multi-AZ otomatis mempromosikan standby']
    ],
    tip: {
      en: 'RDS automatic failover + synchronous replication across AZs → RDS Multi-AZ',
      id: 'Failover otomatis RDS + replikasi sinkron antar AZ → RDS Multi-AZ'
    }
  },
  {
    id: 'soa-d2-16',
    domain: 2,
    task: '2.2',
    q: {
      en: 'A low-latency financial trading API uses raw TCP connections and requires fixed static IP addresses per Availability Zone so partner firewalls can allowlist them. Traffic must be distributed across healthy EC2 targets in multiple AZs with ultra-low latency. Which load balancer should the CloudOps engineer choose?',
      id: 'Sebuah API trading finansial berlatensi rendah memakai koneksi TCP mentah dan membutuhkan alamat IP statis tetap per Availability Zone agar firewall mitra dapat melakukan allowlisting. Traffic harus dibagi ke target EC2 sehat di beberapa AZ dengan latensi ultra-rendah. Load balancer mana yang harus dipilih CloudOps engineer?'
    },
    options: [
      { en: 'Application Load Balancer (ALB).', id: 'Application Load Balancer (ALB).' },
      { en: 'Classic Load Balancer.', id: 'Classic Load Balancer.' },
      { en: 'Network Load Balancer (NLB) with Elastic IP addresses assigned per AZ.', id: 'Network Load Balancer (NLB) dengan Elastic IP address yang dipasang per AZ.' },
      { en: 'Gateway Load Balancer (GWLB).', id: 'Gateway Load Balancer (GWLB).' }
    ],
    answer: 2,
    why: {
      en: 'Network Load Balancer (NLB) operates at Layer 4 (TCP/UDP/TLS) with ultra-low latency and supports assigning one static IP (or Elastic IP) per Availability Zone, making partner firewall allowlisting straightforward.',
      id: 'Network Load Balancer (NLB) bekerja di Layer 4 (TCP/UDP/TLS) berlatensi ultra-rendah dan mendukung satu IP statis (atau Elastic IP) per Availability Zone sehingga mudah di-allowlist di firewall mitra.'
    },
    wrong: [
      { en: 'ALB operates at Layer 7 (HTTP/HTTPS) only and does not provide native static IPs per AZ without Global Accelerator.', id: 'ALB hanya bekerja di Layer 7 (HTTP/HTTPS) dan tidak menyediakan IP statis native per AZ.' },
      { en: 'Classic Load Balancer is legacy and does not support static Elastic IPs per AZ.', id: 'Classic Load Balancer sudah lawas dan tidak mendukung Elastic IP statis per AZ.' },
      { en: '', id: '' },
      { en: 'Gateway Load Balancer uses GENEVE encapsulation to route traffic through third-party virtual firewall appliances, not client TCP APIs.', id: 'Gateway Load Balancer memakai enkapsulasi GENEVE untuk appliance firewall pihak ketiga, bukan API TCP klien.' }
    ],
    keywords: [
      ['raw TCP connections', 'trafik TCP Layer 4', 'Network Load Balancer (NLB)'],
      ['fixed static IP addresses per Availability Zone', 'IP statis per AZ', 'NLB mendukung Elastic IP per AZ']
    ],
    tip: {
      en: 'Layer 4 TCP/UDP + static/Elastic IP per AZ + ultra-low latency → Network Load Balancer (NLB)',
      id: 'Layer 4 TCP/UDP + IP statis per AZ + latensi ultra-rendah → Network Load Balancer (NLB)'
    }
  },
  {
    id: 'soa-d2-17',
    domain: 2,
    task: '2.2',
    q: {
      en: 'An engineering team deploys a Network Load Balancer across two Availability Zones. AZ-a has 2 EC2 instances and AZ-b has 8 EC2 instances. CloudWatch shows the 2 instances in AZ-a are running at 90% CPU while the 8 instances in AZ-b are at 22% CPU. What is the MOST operationally efficient way to balance the load evenly across all 10 instances?',
      id: 'Sebuah tim engineering men-deploy Network Load Balancer di dua Availability Zone. AZ-a berisi 2 instance EC2 dan AZ-b berisi 8 instance EC2. CloudWatch menunjukkan 2 instance di AZ-a ber-CPU 90% sementara 8 instance di AZ-b hanya 22%. Cara mana yang PALING efisien secara operasional untuk meratakan beban ke seluruh 10 instance?'
    },
    options: [
      { en: 'Manually terminate 6 instances in AZ-b so both AZs have 2 instances.', id: 'Hapus manual 6 instance di AZ-b agar kedua AZ sama-sama berisi 2 instance.' },
      { en: 'Replace the NLB with Route 53 Simple routing.', id: 'Ganti NLB dengan Route 53 Simple routing.' },
      { en: 'Increase the NLB health check interval to 300 seconds.', id: 'Naikkan interval health check NLB menjadi 300 detik.' },
      { en: 'Enable Cross-Zone Load Balancing on the Network Load Balancer (or rebalance the Auto Scaling group evenly across AZs).', id: 'Aktifkan Cross-Zone Load Balancing pada Network Load Balancer (atau seimbangkan Auto Scaling group merata lintas AZ).' }
    ],
    answer: 3,
    why: {
      en: 'Cross-zone load balancing is disabled by default on Network Load Balancers, so each AZ node receives 50% of DNS traffic and splits it only among targets in that AZ (25% per instance in AZ-a vs 6.25% in AZ-b). Enabling cross-zone load balancing distributes traffic evenly (10% each) across all 10 targets.',
      id: 'Pada NLB, Cross-Zone Load Balancing mati secara default sehingga tiap AZ menerima 50% traffic dan hanya membaginya ke target di AZ itu saja (25% per instance di AZ-a vs 6,25% di AZ-b). Mengaktifkan Cross-Zone Load Balancing meratakan traffic ke seluruh 10 instance (10% masing-masing).'
    },
    wrong: [
      { en: 'Terminating 6 instances reduces total fleet capacity and worsens CPU overload.', id: 'Menghapus 6 instance justru mengurangi kapasitas armada dan memperparah beban CPU.' },
      { en: 'Route 53 Simple routing lacks real-time Layer 4 connection balancing and instant failover.', id: 'Route 53 Simple routing tidak memiliki penyeimbangan koneksi Layer 4 real-time.' },
      { en: 'Changing health check intervals does not change how the NLB splits traffic across Availability Zones.', id: 'Mengubah interval health check tidak mengubah pembagian traffic NLB antar AZ.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['Network Load Balancer across two Availability Zones', 'NLB default cross-zone OFF', 'Tiap AZ dapat 50% traffic'],
      ['AZ-a has 2 EC2 instances and AZ-b has 8 EC2 instances', 'jumlah instance tak imbang antar AZ', 'Aktifkan Cross-Zone Load Balancing']
    ],
    tip: {
      en: 'NLB uneven load across AZs with unequal target counts → enable Cross-Zone Load Balancing (off by default on NLB)',
      id: 'Beban NLB jomplang antar AZ → aktifkan Cross-Zone Load Balancing (default mati di NLB)'
    }
  },
  {
    id: 'soa-d2-18',
    domain: 2,
    task: '2.3',
    q: {
      en: 'A company must automatically back up Amazon EBS volumes, RDS databases, DynamoDB tables, EFS file systems, and S3 buckets tagged with Backup=Daily across multiple AWS accounts, retain backups for 90 days, and automatically copy them to a disaster recovery Region. Which service achieves this with the LEAST operational overhead?',
      id: 'Sebuah perusahaan wajib mem-backup otomatis volume Amazon EBS, database RDS, tabel DynamoDB, file system EFS, dan bucket S3 bertag Backup=Daily lintas beberapa akun AWS, menyimpannya selama 90 hari, serta otomatis menyalinnya ke Region disaster recovery. Layanan mana yang mencapainya dengan beban operasional PALING rendah?'
    },
    options: [
      { en: 'AWS Backup with tag-based Backup Plans, AWS Organizations backup policies, and cross-Region backup copies.', id: 'AWS Backup dengan Backup Plans berbasis tag, backup policies di AWS Organizations, serta salinan backup lintas Region.' },
      { en: 'Amazon Data Lifecycle Manager (DLM) policies across every service.', id: 'Kebijakan Amazon Data Lifecycle Manager (DLM) di setiap layanan.' },
      { en: 'Custom EventBridge schedules invoking separate Lambda snapshot scripts per service in every account.', id: 'Jadwal EventBridge kustom yang memanggil skrip snapshot Lambda terpisah untuk tiap layanan di setiap akun.' },
      { en: 'Manual weekly console snapshots exported to an EC2 instance.', id: 'Snapshot konsol manual mingguan yang diekspor ke instance EC2.' }
    ],
    answer: 0,
    why: {
      en: 'AWS Backup provides centralized, policy-driven backup automation across EBS, RDS, DynamoDB, EFS, FSx, and S3 using tag-based resource assignment, retention lifecycles, AWS Organizations integration, and automated cross-Region and cross-account copies.',
      id: 'AWS Backup menyediakan otomatisasi backup terpusat berbasis tag untuk EBS, RDS, DynamoDB, EFS, FSx, dan S3 dengan retensi, integrasi AWS Organizations, serta salinan otomatis lintas Region dan lintas akun.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'Data Lifecycle Manager (DLM) only manages EBS snapshots and EBS-backed AMIs, not RDS, DynamoDB, EFS, or S3.', id: 'Data Lifecycle Manager (DLM) hanya mengurus snapshot EBS dan AMI, bukan RDS, DynamoDB, EFS, atau S3.' },
      { en: 'Maintaining custom Lambda scripts per service across accounts creates significant operational overhead.', id: 'Merawat skrip Lambda kustom per layanan di banyak akun sangat merepotkan secara operasional.' },
      { en: 'Manual console snapshots are error-prone and do not meet automated daily multi-account requirements.', id: 'Snapshot manual rawan lupa dan tidak memenuhi syarat otomatisasi harian lintas akun.' }
    ],
    keywords: [
      ['EBS volumes, RDS databases, DynamoDB tables, EFS file systems, and S3 buckets', 'backup lintas banyak layanan', 'Gunakan AWS Backup'],
      ['tagged with Backup=Daily', 'penugasan berbasis tag', 'AWS Backup Plans mendukung tag-based assignment + cross-Region copy']
    ],
    tip: {
      en: 'Centralized tag-based backups across EBS/RDS/DynamoDB/EFS/S3 + cross-Region copy → AWS Backup',
      id: 'Backup terpusat berbasis tag lintas layanan + copy lintas Region → AWS Backup'
    }
  },
  {
    id: 'soa-d2-19',
    domain: 2,
    task: '2.3',
    q: {
      en: 'A regulated financial institution stores critical backups in AWS Backup vaults. Regulators require that once backups are written, nobody—not even an administrator with root credentials—can delete or shorten the retention period of those recovery points for 7 years, and backups must survive if the primary AWS account is compromised. Which two AWS Backup features satisfy BOTH requirements?',
      id: 'Sebuah lembaga keuangan teregulasi menyimpan backup kritis di vault AWS Backup. Regulator mewajibkan bahwa setelah backup tersimpan, tidak seorang pun—bahkan admin dengan kredensial root—boleh menghapus atau memperpendek masa retensinya selama 7 tahun, dan backup harus tetap selamat jika akun AWS utama diretas. Dua fitur AWS Backup mana yang memenuhi KEDUA syarat tersebut?'
    },
    options: [
      { en: 'AWS Backup Audit Manager and EBS fast snapshot restore.', id: 'AWS Backup Audit Manager dan EBS fast snapshot restore.' },
      { en: 'AWS Backup Vault Lock in Compliance mode (WORM) combined with automated cross-account backup copy to a dedicated isolated backup account.', id: 'AWS Backup Vault Lock dalam Compliance mode (WORM) dikombinasikan dengan salinan backup otomatis lintas akun ke akun backup terisolasi.' },
      { en: 'IAM password policies and S3 Transfer Acceleration.', id: 'IAM password policies dan S3 Transfer Acceleration.' },
      { en: 'CloudWatch Logs retention policies and KMS automatic rotation.', id: 'Kebijakan retensi CloudWatch Logs dan rotasi otomatis KMS.' }
    ],
    answer: 1,
    why: {
      en: 'AWS Backup Vault Lock in Compliance mode enforces Write-Once-Read-Many (WORM) immutability so no user—including root—can delete recovery points or reduce retention once the grace period expires. Copying backups cross-account into a locked vault in a separate account protects against primary account compromise.',
      id: 'AWS Backup Vault Lock (Compliance mode) menegakkan sifat WORM sehingga tidak ada yang bisa menghapus backup atau memperpendek retensi (termasuk root). Salinan otomatis lintas akun ke akun backup terisolasi melindunginya jika akun utama diretas.'
    },
    wrong: [
      { en: 'Backup Audit Manager evaluates compliance posture and reports findings, but it does not lock vaults against deletion.', id: 'Backup Audit Manager hanya mengecek dan melaporkan kepatuhan, bukan mengunci vault dari penghapusan.' },
      { en: '', id: '' },
      { en: 'Password policies and Transfer Acceleration do not enforce immutable backup retention or cross-account backup isolation.', id: 'Password policy dan Transfer Acceleration tidak mengunci retensi backup maupun isolasi lintas akun.' },
      { en: 'CloudWatch Logs retention and KMS rotation do not prevent deletion of AWS Backup recovery points.', id: 'Retensi CloudWatch Logs dan rotasi KMS tidak mencegah penghapusan recovery point di AWS Backup.' }
    ],
    keywords: [
      ['not even an administrator with root credentials—can delete', 'WORM tak bisa dihapus siapapun', 'AWS Backup Vault Lock (Compliance mode)'],
      ['survive if the primary AWS account is compromised', 'aman meski akun utama diretas', 'Cross-account backup copy ke akun terisolasi']
    ],
    tip: {
      en: 'Immutable backups (WORM, even vs root) + account compromise defense → AWS Backup Vault Lock + cross-account copy',
      id: 'Backup tak bisa dihapus (WORM, termasuk root) + tahan akun diretas → AWS Backup Vault Lock + cross-account copy'
    }
  },
  {
    id: 'soa-d2-20',
    domain: 2,
    task: '2.3',
    q: {
      en: 'At 10:17 AM, a developer accidentally runs a DROP TABLE statement on a production Amazon RDS for PostgreSQL database that has automated backups enabled with a 7-day retention period. The CloudOps engineer wants to recover the database to 10:16 AM with minimal data loss. What happens when the engineer performs a Point-in-Time Restore (PITR)?',
      id: 'Pada pukul 10:17, seorang developer tidak sengaja menjalankan perintah DROP TABLE di database produksi Amazon RDS for PostgreSQL yang memiliki automated backups dengan retensi 7 hari. CloudOps engineer ingin memulihkan database ke pukul 10:16 dengan kehilangan data minimal. Apa yang terjadi saat engineer menjalankan Point-in-Time Restore (PITR)?'
    },
    options: [
      { en: 'RDS rolls back the existing primary DB instance in place without changing its endpoint.', id: 'RDS melakukan rollback pada primary DB instance yang ada di tempat tanpa mengubah endpoint-nya.' },
      { en: 'RDS can only restore to the last nightly automated snapshot, losing all changes since midnight.', id: 'RDS hanya bisa memulihkan ke snapshot otomatis malam sebelumnya sehingga semua perubahan sejak tengah malam hilang.' },
      { en: 'RDS creates a brand-new DB instance restored to 10:16 AM with a new DNS endpoint (using the latest snapshot plus transaction logs), so the engineer must update app endpoints or rename the instances after verification.', id: 'RDS membuat DB instance baru yang dipulihkan ke pukul 10:16 dengan endpoint DNS baru (memakai snapshot terakhir + transaction logs), sehingga engineer harus memperbarui endpoint aplikasi atau mengganti nama instance setelah verifikasi.' },
      { en: 'PITR automatically pauses all S3 buckets in the account until the restore finishes.', id: 'PITR otomatis menjeda seluruh bucket S3 di akun sampai proses restore selesai.' }
    ],
    answer: 2,
    why: {
      en: 'RDS Point-in-Time Restore replays transaction logs archived to S3 on top of the previous daily snapshot to recover to any second up to the latest restorable time. Crucially, RDS always restores into a new DB instance with a new endpoint rather than overwriting the existing instance in place.',
      id: 'RDS Point-in-Time Restore memutar ulang transaction log di atas snapshot harian untuk kembali tepat ke detik tertentu. Penting diingat: RDS selalu membuat DB instance BARU dengan endpoint baru, bukan menimpa instance lama di tempat.'
    },
    wrong: [
      { en: 'RDS never performs in-place rollback of an existing DB instance during PITR; it always creates a new instance.', id: 'RDS tidak pernah melakukan rollback in-place saat PITR; selalu membuat instance baru.' },
      { en: 'Automated backups archive transaction logs continuously (every 5 minutes), allowing recovery to a specific second rather than only nightly snapshots.', id: 'Automated backups menyimpan transaction log terus-menerus sehingga bisa pulih tepat ke detik tertentu, bukan cuma snapshot malam.' },
      { en: '', id: '' },
      { en: 'RDS PITR has no impact on customer S3 buckets.', id: 'RDS PITR tidak memengaruhi bucket S3 milik pelanggan.' }
    ],
    keywords: [
      ['recover the database to 10:16 AM', 'pulih tepat ke detik tertentu', 'RDS Point-in-Time Restore (PITR)'],
      ['What happens when the engineer performs a Point-in-Time Restore', 'perilaku restore RDS', 'Selalu membuat DB instance baru dengan endpoint baru']
    ],
    tip: {
      en: 'RDS PITR restores to exact second AND always creates a NEW DB instance with a new endpoint',
      id: 'RDS PITR pulih ke detik spesifik DAN selalu membuat DB instance BARU dengan endpoint baru'
    }
  },
  {
    id: 'soa-d2-21',
    domain: 2,
    task: '2.3',
    q: {
      en: 'A bug in a deployment script overwrote thousands of items in a production Amazon DynamoDB table 20 minutes ago. Continuous backups (Point-in-Time Recovery) were enabled on the table. How can the CloudOps engineer recover the data from 25 minutes ago with minimal effort?',
      id: 'Sebuah bug di skrip deployment menimpa ribuan item di tabel produksi Amazon DynamoDB 20 menit lalu. Continuous backups (Point-in-Time Recovery) sudah aktif pada tabel tersebut. Bagaimana CloudOps engineer memulihkan data dari 25 menit lalu dengan usaha minimal?'
    },
    options: [
      { en: 'Run a DynamoDB UpdateItem loop reading from VPC Flow Logs.', id: 'Jalankan loop DynamoDB UpdateItem dengan membaca VPC Flow Logs.' },
      { en: 'Use AWS CloudTrail to replay the previous DynamoDB item values automatically.', id: 'Gunakan AWS CloudTrail untuk memutar ulang nilai item DynamoDB sebelumnya secara otomatis.' },
      { en: 'Enable DynamoDB Accelerator (DAX) to revert overwritten writes.', id: 'Aktifkan DynamoDB Accelerator (DAX) untuk membatalkan penulisan yang tertimpa.' },
      { en: 'Perform a DynamoDB Point-in-Time Recovery (PITR) to a new table at the timestamp 25 minutes ago, verify the data, and cut over the application.', id: 'Lakukan DynamoDB Point-in-Time Recovery (PITR) ke tabel baru pada timestamp 25 menit lalu, verifikasi datanya, lalu alihkan aplikasi.' }
    ],
    answer: 3,
    why: {
      en: 'DynamoDB PITR provides per-second continuous backups (up to 35 days) and restores the table state at any chosen timestamp into a new DynamoDB table without affecting production table performance.',
      id: 'DynamoDB PITR menyediakan backup berkelanjutan per detik (hingga 35 hari) dan memulihkan kondisi tabel pada waktu tertentu ke sebuah tabel DynamoDB baru tanpa mengganggu performa tabel produksi.'
    },
    wrong: [
      { en: 'VPC Flow Logs only log IP packet metadata and never contain DynamoDB item contents.', id: 'VPC Flow Logs hanya berisi metadata paket IP, tidak pernah berisi data item DynamoDB.' },
      { en: 'CloudTrail records API call metadata and does not store full prior item snapshots for point-in-time table restoration.', id: 'CloudTrail mencatat metadata API dan tidak menyimpan snapshot nilai item sebelumnya untuk restore tabel.' },
      { en: 'DAX is a read cache and cannot roll back committed writes in DynamoDB.', id: 'DAX adalah cache baca dan tidak bisa membatalkan penulisan di DynamoDB.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['overwrote thousands of items', 'data tertimpa tak sengaja', 'Pulihkan ke waktu sebelum insiden'],
      ['Point-in-Time Recovery', 'PITR DynamoDB', 'Restore ke tabel baru pada timestamp yang dipilih']
    ],
    tip: {
      en: 'DynamoDB accidental overwrite/delete → PITR restores to a NEW table at per-second precision',
      id: 'Item DynamoDB tertimpa/terhapus tak sengaja → PITR restore ke tabel BARU per detik'
    }
  },
  {
    id: 'soa-d2-22',
    domain: 2,
    task: '2.3',
    q: {
      en: 'A document management system stores legal contracts in Amazon S3. A CloudOps engineer wants to ensure that if a bug or user accidentally overwrites or deletes a contract, previous versions can still be recovered—and that permanent deletion of object versions requires extra protection against compromised IAM credentials. Which S3 features should be enabled?',
      id: 'Sebuah sistem manajemen dokumen menyimpan kontrak hukum di Amazon S3. CloudOps engineer ingin memastikan jika bug atau pengguna tak sengaja menimpa atau menghapus kontrak, versi sebelumnya tetap bisa dipulihkan—dan penghapusan permanen versi objek memerlukan perlindungan ekstra terhadap kredensial IAM yang diretas. Fitur S3 mana yang harus diaktifkan?'
    },
    options: [
      { en: 'Enable S3 Versioning along with S3 Object Lock (or MFA Delete) to prevent unauthorized permanent deletion of versions.', id: 'Aktifkan S3 Versioning bersama S3 Object Lock (atau MFA Delete) untuk mencegah penghapusan permanen versi objek tanpa otorisasi.' },
      { en: 'Enable S3 Transfer Acceleration and S3 Intelligent-Tiering.', id: 'Aktifkan S3 Transfer Acceleration dan S3 Intelligent-Tiering.' },
      { en: 'Enable S3 Server Access Logging and Requester Pays.', id: 'Aktifkan S3 Server Access Logging dan Requester Pays.' },
      { en: 'Create an S3 Lifecycle rule that expires current versions after 1 day.', id: 'Buat aturan S3 Lifecycle yang menghapus versi saat ini setelah 1 hari.' }
    ],
    answer: 0,
    why: {
      en: 'S3 Versioning preserves every version of an object (and uses delete markers on normal DELETE calls) so overwritten or deleted files can be restored. Pairing Versioning with S3 Object Lock (WORM retention) or MFA Delete prevents permanent version deletion even if IAM credentials are compromised.',
      id: 'S3 Versioning menyimpan setiap versi objek (penghapusan biasa hanya menaruh delete marker) sehingga file yang tertimpa/terhapus bisa dikembalikan. Menggabungkannya dengan S3 Object Lock (WORM) atau MFA Delete mencegah penghapusan permanen versi meski kredensial IAM diretas.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'Transfer Acceleration speeds uploads and Intelligent-Tiering optimizes storage cost; neither recovers deleted versions.', id: 'Transfer Acceleration mempercepat upload dan Intelligent-Tiering menghemat biaya; keduanya tidak memulihkan versi terhapus.' },
      { en: 'Server Access Logging audits requests and Requester Pays shifts transfer billing; neither protects against overwrites.', id: 'Server Access Logging mencatat akses dan Requester Pays memindahkan tagihan; keduanya tidak mencegah timpa file.' },
      { en: 'Expiring current versions after 1 day accelerates data deletion rather than protecting contracts.', id: 'Menghapus versi setelah 1 hari justru menghilangkan data lebih cepat.' }
    ],
    keywords: [
      ['overwrites or deletes a contract, previous versions can still be recovered', 'pulihkan versi sebelumnya', 'Aktifkan S3 Versioning'],
      ['permanent deletion of object versions requires extra protection', 'cegah hapus permanen versi', 'Gunakan S3 Object Lock / MFA Delete']
    ],
    tip: {
      en: 'Recover overwritten/deleted S3 files → S3 Versioning (+ Object Lock or MFA Delete against permanent deletion)',
      id: 'Pulihkan file S3 tertimpa/terhapus → S3 Versioning (+ Object Lock / MFA Delete)'
    }
  },
  {
    id: 'soa-d2-23',
    domain: 2,
    task: '2.3',
    q: {
      en: 'Employees store shared departmental spreadsheets on Amazon FSx for Windows File Server. Occasionally an employee accidentally corrupts a spreadsheet and needs to roll back to an earlier version from earlier that day without submitting an IT ticket. Which built-in FSx capability enables self-service file version recovery?',
      id: 'Karyawan menyimpan spreadsheet departemen bersama di Amazon FSx for Windows File Server. Sesekali karyawan tidak sengaja merusak isi spreadsheet dan ingin mengembalikannya ke versi sebelumnya di hari yang sama tanpa membuat tiket IT. Kemampuan bawaan FSx mana yang memungkinkan pemulihan versi file mandiri?'
    },
    options: [
      { en: 'S3 Object Lock in Governance mode.', id: 'S3 Object Lock dalam Governance mode.' },
      { en: 'Windows Shadow Copies enabled on the FSx for Windows File Server file system.', id: 'Windows Shadow Copies yang diaktifkan pada file system FSx for Windows File Server.' },
      { en: 'EC2 Instance Store snapshots.', id: 'Snapshot EC2 Instance Store.' },
      { en: 'Route 53 Multivalue Answer routing.', id: 'Route 53 Multivalue Answer routing.' }
    ],
    answer: 1,
    why: {
      en: 'Amazon FSx for Windows File Server supports Windows Volume Shadow Copies (Previous Versions), enabling end users to restore earlier point-in-time versions of files directly from Windows File Explorer without administrator intervention.',
      id: 'Amazon FSx for Windows File Server mendukung Windows Volume Shadow Copies (Previous Versions), sehingga pengguna akhir bisa langsung mengembalikan versi file sebelumnya dari Windows File Explorer tanpa bantuan admin IT.'
    },
    wrong: [
      { en: 'S3 Object Lock applies to Amazon S3 buckets, not FSx for Windows SMB shares.', id: 'S3 Object Lock berlaku untuk bucket S3, bukan share SMB FSx for Windows.' },
      { en: '', id: '' },
      { en: 'EC2 Instance Store is ephemeral block storage and does not support snapshots or Windows file versioning.', id: 'EC2 Instance Store adalah penyimpanan sementara yang tidak mendukung snapshot maupun versioning file Windows.' },
      { en: 'Route 53 handles DNS routing, not file system versioning.', id: 'Route 53 menangani routing DNS, bukan versioning file system.' }
    ],
    keywords: [
      ['Amazon FSx for Windows File Server', 'file server Windows SMB', 'Mendukung Windows Shadow Copies'],
      ['self-service file version recovery', 'pengguna pulihkan versi file sendiri', 'Shadow Copies / Previous Versions di Explorer']
    ],
    tip: {
      en: 'FSx for Windows user self-service previous file versions → Windows Shadow Copies',
      id: 'Pemulihan versi file mandiri di FSx for Windows → Windows Shadow Copies'
    }
  },
  {
    id: 'soa-d2-24',
    domain: 2,
    task: '2.3',
    q: {
      en: 'A retail company has a business-critical application in us-east-1 and wants a Disaster Recovery (DR) architecture in us-west-2. Leadership sets an RTO of 15 minutes and an RPO of under 5 minutes, while wanting to keep standby compute costs lower than running full production capacity in both Regions. Which DR strategy BEST balances these RTO, RPO, and cost requirements?',
      id: 'Sebuah perusahaan ritel memiliki aplikasi penting di us-east-1 dan menginginkan arsitektur Disaster Recovery (DR) di us-west-2. Manajemen menetapkan RTO 15 menit dan RPO di bawah 5 menit, tetapi ingin biaya compute standby lebih hemat daripada menjalankan kapasitas produksi penuh di kedua Region. Strategi DR mana yang PALING seimbang antara RTO, RPO, dan biaya?'
    },
    options: [
      { en: 'Backup and Restore.', id: 'Backup and Restore.' },
      { en: 'Multi-site Active/Active at 100% production capacity in both Regions.', id: 'Multi-site Active/Active dengan kapasitas produksi 100% di kedua Region.' },
      { en: 'Warm Standby: continuous data replication plus a scaled-down but fully working copy of the stack always running in us-west-2, scaled up at failover.', id: 'Warm Standby: replikasi data terus-menerus plus salinan stack versi kecil yang selalu menyala di us-west-2, tinggal di-scale up saat failover.' },
      { en: 'Pilot Light: continuous data replication in us-west-2, with application servers kept off and provisioned only at failover.', id: 'Pilot Light: replikasi data terus-menerus di us-west-2, server aplikasi dimatikan dan baru dinyalakan saat failover.' }
    ],
    answer: 2,
    why: {
      en: 'Warm Standby keeps data replicating continuously (RPO under 5 minutes) and a small working copy of the whole stack already running, so failover only needs a scale-up that fits a 15-minute RTO. It costs much less than full Multi-site Active/Active.',
      id: 'Warm Standby menjaga replikasi data terus jalan (RPO < 5 menit) dan salinan kecil seluruh stack sudah menyala, jadi saat failover tinggal scale-up, cukup untuk RTO 15 menit. Biayanya jauh lebih hemat daripada Active/Active penuh.'
    },
    wrong: [
      { en: 'Backup and Restore has the lowest cost but typically takes hours to restore infrastructure and data, missing a 15-minute RTO and 5-minute RPO.', id: 'Backup and Restore paling murah, tetapi pemulihannya biasanya memakan waktu berjam-jam sehingga gagal memenuhi RTO 15 menit dan RPO 5 menit.' },
      { en: 'Full 100% Multi-site Active/Active achieves near-zero RTO/RPO but violates the requirement to keep standby compute costs lower than full dual-Region capacity.', id: 'Multi-site Active/Active 100% berbiaya paling mahal dan melanggar syarat menjaga biaya compute standby lebih rendah.' },
      { en: '', id: '' },
      { en: 'Pilot Light meets the RPO, but application servers must be started and configured during failover, which usually takes tens of minutes, so a 15-minute RTO is at risk.', id: 'Pilot Light memenuhi RPO, tapi server aplikasi harus dinyalakan dan disiapkan saat failover, biasanya puluhan menit, jadi RTO 15 menit berisiko lewat.' }
    ],
    keywords: [
      ['RTO of 15 minutes and an RPO of under 5 minutes', 'RTO menit + RPO < 5 menit', 'Terlalu cepat untuk Backup & Restore'],
      ['keep standby compute costs lower than running full production capacity', 'lebih hemat dari Active/Active penuh', 'Warm Standby']
    ],
    tip: {
      en: 'DR ladder: Backup & Restore (hrs, cheapest) → Pilot Light (tens of min) → Warm Standby (min) → Active/Active (near-zero, costliest)',
      id: 'Tangga DR: Backup & Restore (jam) → Pilot Light (puluhan menit) → Warm Standby (menit) → Active/Active (hampir nol)'
    }
  },
  {
    id: 'soa-d2-25',
    domain: 2,
    task: '2.3',
    q: {
      en: 'A non-critical internal archiving portal can tolerate up to 8 hours of downtime (RTO) and 4 hours of data loss (RPO) during a regional disaster. Management instructs the CloudOps team to minimize ongoing DR spend in the secondary Region. Which DR strategy should be implemented?',
      id: 'Sebuah portal arsip internal non-kritis dapat menoleransi downtime hingga 8 jam (RTO) dan kehilangan data hingga 4 jam (RPO) saat bencana regional. Manajemen meminta tim CloudOps menekan biaya DR berjalan di Region sekunder seminimal mungkin. Strategi DR mana yang harus diterapkan?'
    },
    options: [
      { en: 'Multi-site Active/Active across both Regions.', id: 'Multi-site Active/Active di kedua Region.' },
      { en: 'Warm Standby with continuously running web and application fleets in the DR Region.', id: 'Warm Standby dengan armada web dan aplikasi yang terus menyala di Region DR.' },
      { en: 'Pilot Light with an Aurora Global Database continuously replicating writes.', id: 'Pilot Light dengan Aurora Global Database yang mereplikasi penulisan terus-menerus.' },
      { en: 'Backup and Restore, copying scheduled backups/snapshots and CloudFormation templates to the secondary Region and provisioning resources only if a disaster occurs.', id: 'Backup and Restore, menyalin backup/snapshot terjadwal dan template CloudFormation ke Region sekunder lalu membuat resource hanya jika bencana terjadi.' }
    ],
    answer: 3,
    why: {
      en: 'Backup and Restore is the most cost-effective DR strategy because no compute or database instances run in the DR Region until an actual disaster. Scheduled 4-hour cross-Region backups and IaC templates comfortably meet an 8-hour RTO and 4-hour RPO.',
      id: 'Backup and Restore adalah strategi DR termurah karena tidak ada instance compute atau DB yang menyala di Region DR sebelum bencana terjadi. Backup lintas Region tiap 4 jam dan template IaC sudah cukup memenuhi RTO 8 jam dan RPO 4 jam.'
    },
    wrong: [
      { en: 'Active/Active is the most expensive DR pattern and unnecessary for an 8-hour RTO.', id: 'Active/Active adalah pola DR termahal dan berlebihan untuk RTO 8 jam.' },
      { en: 'Warm Standby pays for continuously running compute and DB instances in the DR Region.', id: 'Warm Standby tetap membayar compute dan DB yang terus menyala di Region DR.' },
      { en: 'Aurora Global Database incurs ongoing secondary cluster and replication costs unnecessary for a 4-hour RPO.', id: 'Aurora Global Database menimbulkan biaya cluster sekunder berjalan yang tidak dibutuhkan untuk RPO 4 jam.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['8 hours of downtime (RTO) and 4 hours of data loss (RPO)', 'RTO & RPO longgar (jam)', 'Cocok dengan Backup and Restore'],
      ['minimize ongoing DR spend', 'biaya DR seminimal mungkin', 'Jangan nyalakan compute/DB sebelum bencana']
    ],
    tip: {
      en: 'Hours of RTO/RPO + lowest DR cost → Backup and Restore + IaC templates in DR Region',
      id: 'RTO/RPO hitungan jam + biaya DR termurah → Backup and Restore + template IaC di Region DR'
    }
  },
  {
    id: 'soa-d2-26',
    domain: 2,
    task: '2.3',
    q: {
      en: 'A global banking application requires near-zero RTO and near-zero RPO across two AWS Regions so customers experience virtually no interruption even if an entire AWS Region becomes unavailable. Both Regions must serve live production traffic simultaneously. Which DR architecture meets this requirement?',
      id: 'Sebuah aplikasi perbankan global mewajibkan RTO mendekati nol dan RPO mendekati nol di dua AWS Region agar nasabah nyaris tidak merasakan gangguan meski satu AWS Region padam total. Kedua Region harus melayani traffic produksi secara bersamaan. Arsitektur DR mana yang memenuhi kebutuhan ini?'
    },
    options: [
      { en: 'Multi-site Active/Active using Route 53 health-checked routing (or Global Accelerator) with multi-Region active data replication such as DynamoDB Global Tables or Aurora Global Database.', id: 'Multi-site Active/Active memakai routing Route 53 dengan health check (atau Global Accelerator) bersama replikasi data aktif multi-Region seperti DynamoDB Global Tables atau Aurora Global Database.' },
      { en: 'Backup and Restore with daily S3 snapshots.', id: 'Backup and Restore dengan snapshot S3 harian.' },
      { en: 'Pilot Light with stopped EC2 instances in the DR Region.', id: 'Pilot Light dengan instance EC2 yang dimatikan di Region DR.' },
      { en: 'Warm Standby with a single small t3.micro instance in the secondary Region.', id: 'Warm Standby dengan satu instance t3.micro kecil di Region sekunder.' }
    ],
    answer: 0,
    why: {
      en: 'Multi-site Active/Active runs full production workloads simultaneously in both Regions with real-time cross-Region data replication (e.g., DynamoDB Global Tables or Aurora Global Database) and automated global routing failover, achieving near-zero RTO and RPO.',
      id: 'Multi-site Active/Active menjalankan beban kerja produksi penuh secara bersamaan di kedua Region dengan replikasi data real-time lintas Region dan failover routing global otomatis, mencapai RTO dan RPO mendekati nol.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'Backup and Restore takes hours to recover and cannot serve live traffic in both Regions simultaneously.', id: 'Backup and Restore butuh waktu berjam-jam dan tidak melayani traffic bersamaan di dua Region.' },
      { en: 'Pilot Light keeps application servers off in the DR Region, so it cannot serve simultaneous active traffic or deliver near-zero RTO.', id: 'Pilot Light mematikan server aplikasi di Region DR sehingga tidak aktif melayani traffic bersamaan.' },
      { en: 'A tiny Warm Standby stack still requires scaling up during failover and cannot handle full simultaneous live traffic.', id: 'Warm Standby skala kecil masih perlu waktu scale-up dan belum siap melayani traffic penuh secara bersamaan.' }
    ],
    keywords: [
      ['near-zero RTO and near-zero RPO', 'RTO & RPO mendekati nol', 'Multi-site Active/Active'],
      ['Both Regions must serve live production traffic simultaneously', 'kedua Region aktif bersamaan', 'Active/Active + Global Tables / Aurora Global DB']
    ],
    tip: {
      en: 'Near-zero RTO/RPO + both Regions live → Multi-site Active/Active',
      id: 'RTO/RPO mendekati nol + kedua Region melayani traffic → Multi-site Active/Active'
    }
  },
  {
    id: 'soa-d2-27',
    domain: 2,
    task: '2.3',
    q: {
      en: 'A manufacturing plant keeps 40 TB of historical CAD drawings on-premises, where engineers need low-latency local SMB access to the most recent 2 TB while all 40 TB are durably backed up to Amazon S3 without rewriting legacy desktop applications. Which AWS service provides this hybrid architecture?',
      id: 'Sebuah pabrik manufaktur menyimpan 40 TB gambar CAD historis di on-premises; para engineer butuh akses SMB lokal berlatensi rendah untuk 2 TB file terbaru sementara seluruh 40 TB tersimpan tahan lama di Amazon S3 tanpa mengubah aplikasi desktop legacy. Layanan AWS mana yang menyediakan arsitektur hybrid ini?'
    },
    options: [
      { en: 'AWS DataSync scheduled monthly.', id: 'AWS DataSync yang dijadwalkan bulanan.' },
      { en: 'AWS Storage Gateway (Amazon S3 File Gateway) deployed on-premises with a local cache for frequently accessed files.', id: 'AWS Storage Gateway (Amazon S3 File Gateway) yang di-deploy di on-premises dengan cache lokal untuk file yang sering diakses.' },
      { en: 'Amazon Elastic Block Store (EBS) mounted over the public internet.', id: 'Amazon Elastic Block Store (EBS) yang di-mount lewat internet publik.' },
      { en: 'Amazon DynamoDB Global Tables.', id: 'Amazon DynamoDB Global Tables.' }
    ],
    answer: 1,
    why: {
      en: 'Amazon S3 File Gateway (part of AWS Storage Gateway) exposes S3 buckets as standard on-premises SMB/NFS file shares while caching the hot working set (2 TB) locally for low-latency access and storing all 40 TB durably as native objects in S3.',
      id: 'Amazon S3 File Gateway (bagian dari AWS Storage Gateway) menyajikan bucket S3 sebagai share SMB/NFS standar di on-premises sambil menyimpan cache lokal (2 TB) untuk akses cepat dan menyimpan seluruh 40 TB di S3.'
    },
    wrong: [
      { en: 'DataSync transfers data periodically but does not act as a continuously cached local SMB file share backed by S3.', id: 'DataSync mentransfer data berkala, bukan menyediakan share SMB lokal dengan cache transparan ke S3.' },
      { en: '', id: '' },
      { en: 'EBS volumes can only attach to EC2 instances inside AWS and cannot be mounted directly from on-premises over the internet.', id: 'Volume EBS hanya bisa dipasang ke EC2 di AWS, tidak bisa di-mount langsung dari on-premises.' },
      { en: 'DynamoDB is a NoSQL database, not an SMB file storage gateway for 40 TB of CAD files.', id: 'DynamoDB adalah database NoSQL, bukan file gateway SMB untuk 40 TB file CAD.' }
    ],
    keywords: [
      ['low-latency local SMB access', 'akses SMB lokal cepat + cache lokal', 'AWS Storage Gateway (S3 File Gateway)'],
      ['all 40 TB are durably backed up to Amazon S3', 'penyimpanan penuh di S3', 'S3 File Gateway menyimpan objek langsung ke S3']
    ],
    tip: {
      en: 'On-prem SMB/NFS with local cache backed by S3 → AWS Storage Gateway (S3 File Gateway)',
      id: 'Akses SMB/NFS on-premises dengan cache lokal + backend S3 → AWS Storage Gateway (S3 File Gateway)'
    }
  },

  // ===================== DOMAIN 3: Deployment, Provisioning, and Automation (27 questions) =====================
  {
    id: 'soa-d3-01',
    domain: 3,
    task: '3.1',
    q: {
      en: 'A security team requires all EC2 instances and ECS containers across 15 AWS accounts to run hardened, CIS-compliant base images rebuilt weekly with the latest OS patches and tested automatically before release. Which AWS service automates building, testing, and distributing both Golden AMIs and container images?',
      id: 'Tim keamanan mewajibkan seluruh instance EC2 dan container ECS di 15 akun AWS memakai base image yang sudah di-hardening sesuai standar CIS, dibangun ulang tiap minggu dengan patch OS terbaru, dan diuji otomatis sebelum dirilis. Layanan AWS mana yang mengotomatisasi pembuatan, pengujian, dan distribusi Golden AMI sekaligus container image?'
    },
    options: [
      { en: 'AWS Systems Manager Patch Manager.', id: 'AWS Systems Manager Patch Manager.' },
      { en: 'Amazon Data Lifecycle Manager (DLM).', id: 'Amazon Data Lifecycle Manager (DLM).' },
      { en: 'Amazon EC2 Image Builder (distributing AMIs to accounts/Regions and container images to Amazon ECR).', id: 'Amazon EC2 Image Builder (mendistribusikan AMI ke berbagai akun/Region dan container image ke Amazon ECR).' },
      { en: 'AWS Config Conformance Packs.', id: 'AWS Config Conformance Packs.' }
    ],
    answer: 2,
    why: {
      en: 'Amazon EC2 Image Builder provides automated pipelines with recipes, CIS/custom hardening components, automated validation tests, scheduled rebuilds, and multi-account/multi-Region distribution for both AMIs and container images (pushed to Amazon ECR).',
      id: 'Amazon EC2 Image Builder menyediakan pipeline otomatis lengkap dengan recipe, komponen hardening CIS, uji validasi otomatis, rebuild terjadwal, serta distribusi multi-akun & multi-Region untuk AMI maupun container image (ke Amazon ECR).'
    },
    wrong: [
      { en: 'Patch Manager patches existing running instances rather than building and testing Golden AMIs and container images.', id: 'Patch Manager mem-patch instance yang sudah berjalan, bukan membangun dan menguji Golden AMI atau container image.' },
      { en: 'DLM automates EBS snapshots and basic snapshot-backed AMIs without hardening pipelines, tests, or container image builds.', id: 'DLM hanya mengurus snapshot EBS/AMI dasar tanpa pipeline hardening, testing, atau container image.' },
      { en: '', id: '' },
      { en: 'AWS Config Conformance Packs audit resource compliance; they do not build AMIs or container images.', id: 'AWS Config Conformance Packs mengevaluasi kepatuhan konfigurasi, bukan membangun AMI atau container image.' }
    ],
    keywords: [
      ['hardened, CIS-compliant base images rebuilt weekly', 'Golden AMI & container image terjadwal', 'Amazon EC2 Image Builder'],
      ['tested automatically before release', 'pipeline build + test + distribusi', 'Fitur native EC2 Image Builder']
    ],
    tip: {
      en: 'Automated hardened Golden AMIs + container images (to ECR) → Amazon EC2 Image Builder',
      id: 'Pipeline otomatis Golden AMI & container image (+ ECR) → Amazon EC2 Image Builder'
    }
  },
  {
    id: 'soa-d3-02',
    domain: 3,
    task: '3.1',
    q: {
      en: 'A CloudOps engineer needs to modify an existing production AWS CloudFormation stack that contains an Amazon RDS database and a VPC. Before applying the template update, the engineer wants to verify whether any resource will be replaced or deleted as a result of the changes. What should the engineer do FIRST?',
      id: 'Seorang CloudOps engineer perlu memodifikasi stack produksi AWS CloudFormation yang berisi database Amazon RDS dan VPC. Sebelum menerapkan pembaruan template, engineer ingin memastikan apakah ada resource yang akan diganti (replaced) atau dihapus akibat perubahan tersebut. Apa yang harus dilakukan PERTAMA kali?'
    },
    options: [
      { en: 'Run aws cloudformation delete-stack and recreate the stack in a test Region.', id: 'Jalankan aws cloudformation delete-stack lalu buat ulang stack di Region uji coba.' },
      { en: 'Enable CloudFormation termination protection and run update-stack immediately.', id: 'Aktifkan termination protection CloudFormation lalu jalankan update-stack langsung.' },
      { en: 'Run AWS Trusted Advisor to check the YAML syntax of the template.', id: 'Jalankan AWS Trusted Advisor untuk memeriksa sintaks YAML template.' },
      { en: 'Create and review a CloudFormation Change Set before executing the stack update.', id: 'Buat dan tinjau CloudFormation Change Set sebelum mengeksekusi pembaruan stack.' }
    ],
    answer: 3,
    why: {
      en: 'A CloudFormation Change Set previews exact proposed modifications—specifically flagging whether each resource will be modified in place, replaced (Replacement: True), or removed—before any live infrastructure changes occur.',
      id: 'CloudFormation Change Set menampilkan pratinjau dampak perubahan secara persis—termasuk apakah resource akan diganti (Replacement: True) atau dihapus—sebelum perubahan benar-benar dieksekusi.'
    },
    wrong: [
      { en: 'Deleting a production stack causes an outage and data loss.', id: 'Menghapus stack produksi menyebabkan gangguan total dan kehilangan data.' },
      { en: 'Termination protection only blocks deleting the entire stack; it does not prevent an update-stack call from replacing an RDS instance.', id: 'Termination protection hanya mencegah penghapusan stack, tidak mencegah update-stack mengganti instance RDS.' },
      { en: 'Trusted Advisor checks account best practices and does not preview CloudFormation stack diffs.', id: 'Trusted Advisor memeriksa best practice akun, bukan pratinjau perubahan CloudFormation.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['verify whether any resource will be replaced or deleted', 'pratinjau dampak sebelum update', 'CloudFormation Change Set'],
      ['Before applying the template update', 'cek dulu sebelum eksekusi', 'Review Change Set terlebih dahulu']
    ],
    tip: {
      en: 'Preview CloudFormation updates for replacements/deletions before executing → Change Sets',
      id: 'Pratinjau dampak update CloudFormation sebelum eksekusi → Change Sets'
    }
  },
  {
    id: 'soa-d3-03',
    domain: 3,
    task: '3.1',
    q: {
      en: 'After an emergency weekend outage, an on-call engineer manually changed security group rules and EC2 instance types directly in the AWS Management Console for resources originally deployed by AWS CloudFormation. On Monday morning, the CloudOps lead wants to quickly identify every resource whose live configuration no longer matches the CloudFormation template. Which feature should the lead run?',
      id: 'Setelah gangguan darurat akhir pekan, engineer on-call mengubah aturan security group dan tipe instance EC2 secara manual langsung di AWS Management Console untuk resource yang awalnya di-deploy lewat AWS CloudFormation. Pada Senin pagi, CloudOps lead ingin cepat mendeteksi semua resource yang konfigurasi aktualnya tidak lagi cocok dengan template CloudFormation. Fitur mana yang harus dijalankan?'
    },
    options: [
      { en: 'CloudFormation Drift Detection on the stack.', id: 'CloudFormation Drift Detection pada stack tersebut.' },
      { en: 'CloudFormation StackSets.', id: 'CloudFormation StackSets.' },
      { en: 'CloudFormation CreationPolicy.', id: 'CloudFormation CreationPolicy.' },
      { en: 'AWS CloudFormation Registry.', id: 'AWS CloudFormation Registry.' }
    ],
    answer: 0,
    why: {
      en: 'CloudFormation Drift Detection compares the current live state of stack resources against their expected template property values and highlights exact out-of-band manual changes.',
      id: 'CloudFormation Drift Detection membandingkan kondisi aktual resource di AWS dengan properti yang didefinisikan di template, lalu menampilkan daftar perubahan manual di luar template.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'StackSets deploy stacks across multiple accounts and Regions rather than inspecting manual out-of-band console edits.', id: 'StackSets untuk deploy lintas akun & Region, bukan mendeteksi perubahan manual di luar template.' },
      { en: 'CreationPolicy pauses stack creation until cfn-signal confirms bootstrap readiness.', id: 'CreationPolicy menahan status create stack sampai sinyal cfn-signal masuk.' },
      { en: 'The CloudFormation Registry manages third-party/custom resource type extensions.', id: 'CloudFormation Registry mengelola ekstensi tipe resource kustom.' }
    ],
    keywords: [
      ['manually changed', 'diubah manual di konsol', 'Perubahan out-of-band di luar template'],
      ['no longer matches the CloudFormation template', 'cek perbedaan template vs kondisi aktual', 'CloudFormation Drift Detection']
    ],
    tip: {
      en: 'Detect manual console edits vs CloudFormation template → Drift Detection',
      id: 'Deteksi perubahan manual di luar template CloudFormation → Drift Detection'
    }
  },
  {
    id: 'soa-d3-04',
    domain: 3,
    task: '3.1',
    q: {
      en: 'A CloudOps engineer writes a CloudFormation template containing an Amazon RDS DB instance and an S3 bucket. Management requires that (1) if the stack is ever deleted, the RDS database must automatically create a final snapshot and the S3 bucket must be preserved, and (2) during routine stack updates, nobody can accidentally replace or delete the production RDS instance. Which two CloudFormation controls enforce BOTH requirements?',
      id: 'Seorang CloudOps engineer menulis template CloudFormation berisi RDS DB instance dan bucket S3. Manajemen mewajibkan bahwa (1) jika stack dihapus, database RDS wajib otomatis membuat final snapshot dan bucket S3 tetap dipertahankan, serta (2) saat update stack rutin, tidak ada yang bisa tak sengaja mengganti atau menghapus RDS produksi. Dua kontrol CloudFormation mana yang menegakkan KEDUA syarat ini?'
    },
    options: [
      { en: 'Use Outputs for preservation and Parameters to block RDS updates.', id: 'Gunakan Outputs untuk mempertahankan resource dan Parameters untuk memblokir update RDS.' },
      { en: 'Set DeletionPolicy (Snapshot on RDS, Retain on S3) for stack deletion protection, and attach a Stack Policy denying Update:Replace and Update:Delete on the RDS logical resource ID.', id: 'Atur DeletionPolicy (Snapshot pada RDS, Retain pada S3) untuk perlindungan saat stack dihapus, dan pasang Stack Policy yang menolak Update:Replace dan Update:Delete pada logical ID RDS.' },
      { en: 'Use Mappings for snapshot retention and Conditions for update blocking.', id: 'Gunakan Mappings untuk retensi snapshot dan Conditions untuk memblokir update.' },
      { en: 'Set DependsOn on the S3 bucket and disable rollback on failure.', id: 'Atur DependsOn pada bucket S3 dan matikan rollback saat gagal.' }
    ],
    answer: 1,
    why: {
      en: 'DeletionPolicy controls what happens to individual resources when a stack is deleted (Snapshot creates a final RDS/EBS snapshot; Retain keeps the resource intact). A Stack Policy protects specified resources from unintentional replacement or deletion during stack updates.',
      id: 'DeletionPolicy mengatur nasib tiap resource saat stack dihapus (Snapshot membuat snapshot akhir RDS; Retain mempertahankan S3). Stack Policy melindungi resource tertentu dari modifikasi destruktif (Update:Replace/Delete) saat stack di-update.'
    },
    wrong: [
      { en: 'Outputs export stack values and Parameters supply inputs; neither protects resources during delete or update.', id: 'Outputs hanya mengekspor nilai dan Parameters untuk input; keduanya tidak melindungi resource dari hapus/update.' },
      { en: '', id: '' },
      { en: 'Mappings store static lookup tables and Conditions control conditional creation, not delete/update protection.', id: 'Mappings hanya tabel lookup dan Conditions untuk logika bersyarat, bukan proteksi hapus/update.' },
      { en: 'DependsOn only controls resource creation/deletion order, not retention or update protection.', id: 'DependsOn hanya mengatur urutan pembuatan/penghapusan resource.' }
    ],
    keywords: [
      ['stack is ever deleted, the RDS database must automatically create a final snapshot and the S3 bucket must be preserved', 'proteksi saat stack dihapus', 'DeletionPolicy: Snapshot / Retain'],
      ['during routine stack updates, nobody can accidentally replace or delete', 'proteksi saat update stack', 'CloudFormation Stack Policy']
    ],
    tip: {
      en: 'Protect on stack delete → DeletionPolicy (Retain/Snapshot); protect during stack update → Stack Policy',
      id: 'Lindungi saat hapus stack → DeletionPolicy; lindungi saat update stack → Stack Policy'
    }
  },
  {
    id: 'soa-d3-05',
    domain: 3,
    task: '3.1',
    q: {
      en: 'A CloudFormation template launches an EC2 instance and installs application packages during bootstrap. Currently, CloudFormation marks the stack CREATE_COMPLETE as soon as the EC2 instance boots, even if the package installation script fails minutes later. How can the CloudOps engineer make CloudFormation wait until installation succeeds and roll back if it fails?',
      id: 'Sebuah template CloudFormation meluncurkan instance EC2 dan menginstal paket aplikasi saat bootstrap. Saat ini, CloudFormation menandai stack CREATE_COMPLETE begitu EC2 menyala, meskipun skrip instalasi paket gagal beberapa menit kemudian. Bagaimana CloudOps engineer membuat CloudFormation menunggu sampai instalasi benar-benar berhasil dan rollback jika gagal?'
    },
    options: [
      { en: 'Add an EC2 User Data sleep command of 10 minutes without any CloudFormation attributes.', id: 'Tambahkan perintah sleep 10 menit di EC2 User Data tanpa atribut CloudFormation apa pun.' },
      { en: 'Use AWS CloudFormation Change Sets during initial stack creation.', id: 'Gunakan AWS CloudFormation Change Sets saat pembuatan stack awal.' },
      { en: 'Define AWS::CloudFormation::Init metadata with a CreationPolicy on the EC2 resource, and run cfn-init followed by cfn-signal from User Data to report success or failure.', id: 'Definisikan metadata AWS::CloudFormation::Init bersama CreationPolicy pada resource EC2, lalu jalankan cfn-init diikuti cfn-signal dari User Data untuk melapor sukses atau gagal.' },
      { en: 'Attach an Elastic IP to the EC2 instance so CloudFormation pings port 80 automatically.', id: 'Pasang Elastic IP ke instance EC2 agar CloudFormation otomatis melakukan ping port 80.' }
    ],
    answer: 2,
    why: {
      en: 'Adding a CreationPolicy forces CloudFormation to pause until it receives the required number of success signals (or times out). Running cfn-init processes AWS::CloudFormation::Init package/file steps and cfn-signal -e $? sends the exit status back to CloudFormation so failures trigger an automatic rollback.',
      id: 'CreationPolicy menahan CloudFormation sampai menerima sinyal sukses (atau timeout). Menjalankan cfn-init mengeksekusi instalasi dari metadata dan cfn-signal -e $? melapor kode sukses/gagal balik ke CloudFormation sehingga kegagalan memicu rollback otomatis.'
    },
    wrong: [
      { en: 'CloudFormation does not wait for User Data to finish unless a CreationPolicy/WaitCondition is defined, so sleep does nothing.', id: 'CloudFormation tidak menunggu User Data selesai tanpa CreationPolicy, jadi perintah sleep tidak berpengaruh.' },
      { en: 'Change Sets preview template changes; they do not verify guest OS bootstrap scripts.', id: 'Change Sets mempratinjau perubahan template, bukan memverifikasi skrip bootstrap di dalam OS.' },
      { en: '', id: '' },
      { en: 'CloudFormation does not ping Elastic IP port 80 to validate EC2 bootstrap success.', id: 'CloudFormation tidak melakukan ping port 80 Elastic IP untuk mengecek sukses bootstrap.' }
    ],
    keywords: [
      ['marks the stack CREATE_COMPLETE as soon as the EC2 instance boots', 'tidak menunggu bootstrap selesai', 'Tambahkan CreationPolicy + cfn-init + cfn-signal'],
      ['roll back if it fails', 'rollback jika skrip gagal', 'cfn-signal melapor exit code ke CloudFormation']
    ],
    tip: {
      en: 'Wait for EC2 bootstrap before CREATE_COMPLETE → CreationPolicy + cfn-init + cfn-signal',
      id: 'Tunggu bootstrap EC2 selesai sebelum CREATE_COMPLETE → CreationPolicy + cfn-init + cfn-signal'
    }
  },
  {
    id: 'soa-d3-06',
    domain: 3,
    task: '3.1',
    q: {
      en: 'A CloudFormation stack update failed and attempted to roll back, but a dependent resource had been modified manually outside CloudFormation, leaving the stack stuck in the UPDATE_ROLLBACK_FAILED state. Subsequent update attempts are rejected. How should the CloudOps engineer recover the stack?',
      id: 'Pembaruan stack CloudFormation gagal dan mencoba rollback, tetapi ada resource terkait yang sebelumnya diubah manual di luar CloudFormation sehingga stack macet di status UPDATE_ROLLBACK_FAILED. Upaya update berikutnya ditolak. Bagaimana CloudOps engineer memulihkan stack tersebut?'
    },
    options: [
      { en: 'Force-delete the AWS account and rebuild the environment from scratch.', id: 'Hapus paksa akun AWS dan bangun ulang environment dari nol.' },
      { en: 'Run CloudFormation Drift Detection to automatically clear the UPDATE_ROLLBACK_FAILED status.', id: 'Jalankan CloudFormation Drift Detection untuk otomatis menghapus status UPDATE_ROLLBACK_FAILED.' },
      { en: 'Create a new Change Set on the stuck stack to overwrite the failed state.', id: 'Buat Change Set baru pada stack yang macet untuk menimpa status gagal.' },
      { en: 'Resolve the underlying issue on the conflicting resource (or specify it to skip if unreachable) and execute Continue Update Rollback to return the stack to UPDATE_ROLLBACK_COMPLETE.', id: 'Perbaiki masalah pada resource yang bentrok (atau pilih skip resource bila tidak dapat dipulihkan) lalu jalankan Continue Update Rollback agar stack kembali ke UPDATE_ROLLBACK_COMPLETE.' }
    ],
    answer: 3,
    why: {
      en: 'When a stack enters UPDATE_ROLLBACK_FAILED, you cannot update it directly. You must fix the underlying cause (such as restoring permissions, quota, or manual out-of-band changes) and run Continue Update Rollback (optionally skipping specific broken resources) so the stack transitions to UPDATE_ROLLBACK_COMPLETE.',
      id: 'Saat stack macet di UPDATE_ROLLBACK_FAILED, stack tidak bisa di-update langsung. Kamu harus memperbaiki penyebab masalahnya lalu menjalankan Continue Update Rollback (bisa skip resource tertentu bila perlu) hingga kembali ke UPDATE_ROLLBACK_COMPLETE.'
    },
    wrong: [
      { en: 'Deleting the account is destructive and completely unnecessary.', id: 'Menghapus akun bersifat destruktif dan tidak masuk akal.' },
      { en: 'Drift Detection only reports template differences; it cannot transition a stack out of UPDATE_ROLLBACK_FAILED.', id: 'Drift Detection hanya melaporkan perbedaan konfigurasi, tidak mengubah status UPDATE_ROLLBACK_FAILED.' },
      { en: 'CloudFormation rejects Change Sets and normal updates while a stack is in UPDATE_ROLLBACK_FAILED.', id: 'CloudFormation menolak Change Set maupun update normal selama stack masih di UPDATE_ROLLBACK_FAILED.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['stuck in the UPDATE_ROLLBACK_FAILED state', 'stack macet UPDATE_ROLLBACK_FAILED', 'Jalankan Continue Update Rollback'],
      ['modified manually outside CloudFormation', 'konflik resource saat rollback', 'Perbaiki penyebab / skip resource lalu Continue Update Rollback']
    ],
    tip: {
      en: 'CloudFormation stuck in UPDATE_ROLLBACK_FAILED → fix underlying error (or skip resource) + Continue Update Rollback',
      id: 'Stack macet di UPDATE_ROLLBACK_FAILED → perbaiki error (atau skip resource) + Continue Update Rollback'
    }
  },
  {
    id: 'soa-d3-07',
    domain: 3,
    task: '3.1',
    q: {
      en: 'A CI/CD pipeline deploys a CloudFormation template that creates a custom-named IAM role (AppWorkerRole). The deployment fails immediately with InsufficientCapabilitiesException: Requires capabilities : [CAPABILITY_NAMED_IAM]. Even after adding that capability, a second deployment by a junior developer fails with AccessDenied on iam:CreateRole. What caused each error?',
      id: 'Sebuah pipeline CI/CD men-deploy template CloudFormation yang membuat IAM role dengan nama kustom (AppWorkerRole). Deployment langsung gagal dengan InsufficientCapabilitiesException: Requires capabilities : [CAPABILITY_NAMED_IAM]. Setelah kapabilitas itu ditambahkan, deployment kedua oleh junior developer gagal dengan AccessDenied pada iam:CreateRole. Apa penyebab masing-masing error?'
    },
    options: [
      { en: 'First, templates defining custom-named IAM resources require passing --capabilities CAPABILITY_NAMED_IAM to acknowledge IAM creation; second, the caller (or CloudFormation service role) lacks the actual IAM permission iam:CreateRole.', id: 'Pertama, template yang membuat resource IAM bernama kustom wajib menyertakan --capabilities CAPABILITY_NAMED_IAM; kedua, pemanggil (atau CloudFormation service role) tidak punya izin IAM iam:CreateRole.' },
      { en: 'CloudFormation cannot create IAM roles at all and requires AWS CDK instead.', id: 'CloudFormation sama sekali tidak dapat membuat IAM role dan mewajibkan AWS CDK.' },
      { en: 'Both errors occur because the VPC subnet ran out of IP addresses.', id: 'Kedua error terjadi karena subnet VPC kehabisan alamat IP.' },
      { en: 'Both errors are resolved by enabling S3 Versioning on the template bucket.', id: 'Kedua error selesai dengan mengaktifkan S3 Versioning pada bucket template.' }
    ],
    answer: 0,
    why: {
      en: 'CloudFormation requires explicit acknowledgment (CAPABILITY_NAMED_IAM) whenever a template creates IAM resources with custom names, AND the executing identity (or assigned CloudFormation service role) must actually hold IAM permissions such as iam:CreateRole to provision them.',
      id: 'CloudFormation mewajibkan persetujuan eksplisit (CAPABILITY_NAMED_IAM) untuk resource IAM bernama kustom, DAN identitas yang menjalankan deploy (atau service role CloudFormation) tetap wajib memiliki izin iam:CreateRole.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'CloudFormation natively creates IAM users, roles, and policies (and AWS CDK compiles to CloudFormation anyway).', id: 'CloudFormation secara native membuat resource IAM (dan CDK pun dikompilasi ke CloudFormation).' },
      { en: 'IAM capability and AccessDenied errors are permission/acknowledgment issues, not subnet CIDR exhaustion.', id: 'Error kapabilitas IAM dan AccessDenied adalah masalah izin, bukan kehabisan IP subnet.' },
      { en: 'S3 Versioning on the template bucket has no effect on IAM capabilities or iam:CreateRole permissions.', id: 'S3 Versioning tidak berpengaruh pada kapabilitas IAM maupun izin iam:CreateRole.' }
    ],
    keywords: [
      ['InsufficientCapabilitiesException', 'belum menyetujui pembuatan IAM kustom', 'Tambahkan CAPABILITY_NAMED_IAM'],
      ['AccessDenied on iam:CreateRole', 'kurang izin IAM', 'Beri izin iam:CreateRole pada caller / CloudFormation service role']
    ],
    tip: {
      en: 'CloudFormation IAM errors: custom IAM name → CAPABILITY_NAMED_IAM; AccessDenied → check caller/service role IAM perms',
      id: 'Error IAM CloudFormation: nama kustom → CAPABILITY_NAMED_IAM; AccessDenied → cek izin caller/service role'
    }
  },
  {
    id: 'soa-d3-08',
    domain: 3,
    task: '3.1',
    q: {
      en: 'During a high-traffic release, an Auto Scaling group fails to launch new EC2 instances in a /28 private subnet. CloudFormation and Auto Scaling activity logs show InsufficientFreeAddressesInSubnet. What is the root cause and BEST remediation?',
      id: 'Saat rilis traffic tinggi, sebuah Auto Scaling group gagal meluncurkan instance EC2 baru di private subnet /28. Log aktivitas CloudFormation dan Auto Scaling menampilkan InsufficientFreeAddressesInSubnet. Apa akar masalah dan perbaikan TERBAIK?'
    },
    options: [
      { en: 'Attach an Internet Gateway to the private subnet to double its private IP range.', id: 'Pasang Internet Gateway ke private subnet untuk menggandakan rentang IP privatnya.' },
      { en: 'A /28 VPC subnet only has 11 usable IP addresses (16 total minus 5 reserved by AWS); create larger subnets (e.g., /24 or /22, adding a secondary CIDR block to the VPC if needed) and update the ASG/deployment to use them.', id: 'Subnet VPC /28 hanya punya 11 alamat IP yang bisa dipakai (16 total dikurangi 5 dicadangkan AWS); buat subnet lebih besar (mis. /24 atau /22, tambah secondary CIDR ke VPC bila perlu) lalu perbarui ASG/deployment untuk memakainya.' },
      { en: 'Resize the existing /28 subnet CIDR block in place to /20 without recreating the subnet.', id: 'Ubah ukuran CIDR subnet /28 yang ada secara in-place menjadi /20 tanpa membuat subnet baru.' },
      { en: 'Enable CloudWatch detailed monitoring on the subnet to free unused IP addresses.', id: 'Aktifkan CloudWatch detailed monitoring pada subnet untuk membebaskan alamat IP.' }
    ],
    answer: 1,
    why: {
      en: 'AWS reserves 5 IP addresses in every VPC subnet, leaving only 11 usable IPs in a /28 subnet—which quickly exhausts during scaling or ENI/Lambda/ALB creation. Because an existing subnet CIDR cannot be modified in place, you must provision larger subnets (and associate a secondary CIDR block to the VPC if needed).',
      id: 'AWS mencadangkan 5 alamat IP di setiap subnet VPC sehingga subnet /28 hanya menyisakan 11 IP aktif yang cepat habis saat scaling. Karena CIDR subnet tidak bisa diperbesar in-place, solusinya adalah membuat subnet baru yang lebih besar (dengan secondary CIDR pada VPC bila diperlukan).'
    },
    wrong: [
      { en: 'An Internet Gateway enables public routing; it does not increase private IP address capacity in a subnet.', id: 'Internet Gateway untuk rute internet, bukan menambah jumlah alamat IP privat subnet.' },
      { en: '', id: '' },
      { en: 'VPC subnet CIDR blocks are immutable after creation and cannot be resized in place.', id: 'Blok CIDR subnet VPC bersifat tetap setelah dibuat dan tidak dapat diubah ukurannya secara in-place.' },
      { en: 'CloudWatch monitoring observes metrics and does not release IP addresses.', id: 'CloudWatch hanya memantau metrik, tidak membebaskan alamat IP.' }
    ],
    keywords: [
      ['InsufficientFreeAddressesInSubnet', 'kehabisan IP di subnet', 'AWS cadangkan 5 IP per subnet; /28 hanya 11 IP aktif'],
      ['/28 private subnet', 'CIDR terlalu kecil', 'Subnet tidak bisa resize in-place → buat subnet baru lebih besar']
    ],
    tip: {
      en: 'InsufficientFreeAddressesInSubnet → AWS reserves 5 IPs/subnet; cannot resize subnet in place → create larger subnets (+ secondary VPC CIDR)',
      id: 'IP subnet habis → AWS cadangkan 5 IP/subnet; tak bisa resize in-place → buat subnet baru lebih besar'
    }
  },
  {
    id: 'soa-d3-09',
    domain: 3,
    task: '3.1',
    q: {
      en: 'A CloudOps team manages 45 AWS accounts organized into Organizational Units (OUs) in AWS Organizations. They need to deploy a standardized AWS Config baseline and IAM audit role across all 45 accounts and four AWS Regions—and automatically deploy the same baseline whenever a new account joins an OU. Which tool is the MOST operationally efficient?',
      id: 'Tim CloudOps mengelola 45 akun AWS yang tersusun dalam Organizational Units (OU) di AWS Organizations. Mereka perlu men-deploy baseline AWS Config standar dan IAM audit role ke seluruh 45 akun di empat AWS Region—serta otomatis men-deploy baseline yang sama setiap kali akun baru masuk ke OU. Alat mana yang PALING efisien secara operasional?'
    },
    options: [
      { en: 'Manually run aws cloudformation create-stack 180 times from a laptop.', id: 'Jalankan aws cloudformation create-stack secara manual 180 kali dari laptop.' },
      { en: 'Use AWS Systems Manager Session Manager to configure each account interactively.', id: 'Gunakan AWS Systems Manager Session Manager untuk mengonfigurasi tiap akun secara interaktif.' },
      { en: 'Use AWS CloudFormation StackSets with service-managed permissions and automatic deployment enabled for the target OUs across all four Regions.', id: 'Gunakan AWS CloudFormation StackSets dengan service-managed permissions dan automatic deployment aktif untuk target OU di keempat Region.' },
      { en: 'Share the IAM audit role across accounts using Amazon S3 Cross-Region Replication.', id: 'Bagikan IAM audit role lintas akun memakai Amazon S3 Cross-Region Replication.' }
    ],
    answer: 2,
    why: {
      en: 'CloudFormation StackSets with service-managed permissions integrates directly with AWS Organizations to deploy and update a single template across multiple accounts and Regions simultaneously, and automatic deployment provisions new accounts the moment they join the target OU.',
      id: 'CloudFormation StackSets dengan service-managed permissions terintegrasi langsung dengan AWS Organizations untuk men-deploy satu template ke banyak akun & Region sekaligus, serta automatic deployment otomatis menerapkan stack saat akun baru masuk OU.'
    },
    wrong: [
      { en: 'Running 180 manual CLI deployments does not scale and will not auto-provision newly added accounts.', id: 'Menjalankan 180 perintah CLI manual tidak skalabel dan tidak otomatis memproses akun baru.' },
      { en: 'Session Manager opens shell sessions to EC2 instances, not multi-account CloudFormation baseline provisioning.', id: 'Session Manager untuk akses shell EC2, bukan provisioning baseline lintas akun.' },
      { en: '', id: '' },
      { en: 'S3 Cross-Region Replication replicates S3 objects, not IAM roles or AWS Config stacks.', id: 'S3 CRR mereplikasi objek S3, bukan IAM role atau stack AWS Config.' }
    ],
    keywords: [
      ['45 AWS accounts organized into Organizational Units', 'multi-akun & OU di Organizations', 'CloudFormation StackSets (service-managed)'],
      ['automatically deploy the same baseline whenever a new account joins an OU', 'otomatis saat akun baru gabung OU', 'Aktifkan automatic deployment pada StackSets']
    ],
    tip: {
      en: 'Deploy CloudFormation across Org OUs & multiple Regions + auto-deploy to new accounts → CloudFormation StackSets',
      id: 'Deploy stack lintas OU & banyak Region + otomatis ke akun baru → CloudFormation StackSets'
    }
  },
  {
    id: 'soa-d3-10',
    domain: 3,
    task: '3.1',
    q: {
      en: 'A networking team manages a centralized AWS Transit Gateway and shared VPC subnets in a dedicated Network Account. Application teams in 20 separate AWS accounts inside the same AWS Organization need to launch EC2 instances directly into those shared subnets and attach their VPCs to the central Transit Gateway without duplicating infrastructure. Which service enables this securely?',
      id: 'Tim jaringan mengelola AWS Transit Gateway terpusat dan subnet VPC bersama di Network Account khusus. Tim aplikasi di 20 akun AWS terpisah dalam AWS Organization yang sama perlu meluncurkan EC2 langsung ke subnet bersama tersebut dan menyambungkan VPC mereka ke Transit Gateway pusat tanpa menduplikasi infrastruktur. Layanan mana yang memungkinkan hal ini secara aman?'
    },
    options: [
      { en: 'AWS CloudFormation Drift Detection.', id: 'AWS CloudFormation Drift Detection.' },
      { en: 'Amazon S3 Bucket Policies.', id: 'Amazon S3 Bucket Policies.' },
      { en: 'AWS Secrets Manager cross-Region replication.', id: 'Replikasi lintas Region AWS Secrets Manager.' },
      { en: 'AWS Resource Access Manager (AWS RAM) integrated with AWS Organizations.', id: 'AWS Resource Access Manager (AWS RAM) yang terintegrasi dengan AWS Organizations.' }
    ],
    answer: 3,
    why: {
      en: 'AWS Resource Access Manager (AWS RAM) lets you share supported AWS resources—including VPC subnets, Transit Gateways, Route 53 Resolver rules, and License Manager configurations—securely across accounts or OUs in AWS Organizations without creating duplicate resources.',
      id: 'AWS Resource Access Manager (AWS RAM) memungkinkan berbagi resource AWS yang didukung (seperti subnet VPC, Transit Gateway, dan Route 53 Resolver rules) secara aman ke akun/OU lain dalam AWS Organizations tanpa duplikasi.'
    },
    wrong: [
      { en: 'Drift Detection audits CloudFormation template divergence, not cross-account resource sharing.', id: 'Drift Detection mengecek perbedaan template CloudFormation, bukan berbagi resource lintas akun.' },
      { en: 'S3 Bucket Policies only control access to S3 buckets, not VPC subnets or Transit Gateways.', id: 'S3 Bucket Policy hanya mengatur akses bucket S3, bukan subnet VPC atau Transit Gateway.' },
      { en: 'Secrets Manager replicates encrypted secrets, not network subnets or Transit Gateways.', id: 'Secrets Manager mereplikasi secret, bukan subnet VPC atau Transit Gateway.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['centralized AWS Transit Gateway and shared VPC subnets', 'berbagi subnet VPC & Transit Gateway', 'AWS Resource Access Manager (AWS RAM)'],
      ['without duplicating infrastructure', 'tanpa duplikasi lintas akun', 'Fungsi inti AWS RAM']
    ],
    tip: {
      en: 'Share VPC subnets, Transit Gateway, or Resolver rules across Org accounts → AWS RAM',
      id: 'Berbagi subnet VPC, Transit Gateway, atau Resolver rules lintas akun → AWS RAM'
    }
  },
  {
    id: 'soa-d3-11',
    domain: 3,
    task: '3.1',
    q: {
      en: 'A team of Python and TypeScript engineers dislikes maintaining thousands of lines of verbose raw YAML templates, yet wants to keep AWS CloudFormation as the underlying deployment engine with rollback, drift detection, and Change Sets. Which AWS IaC tool fits best?',
      id: 'Sebuah tim engineer Python dan TypeScript kurang nyaman merawat ribuan baris template YAML mentah yang panjang, tetapi tetap ingin memakai AWS CloudFormation sebagai mesin deployment di balik layar lengkap dengan rollback, drift detection, dan Change Sets. Alat IaC AWS mana yang paling cocok?'
    },
    options: [
      { en: 'AWS Cloud Development Kit (AWS CDK), which lets engineers define reusable constructs in TypeScript/Python and synthesizes them into CloudFormation templates.', id: 'AWS Cloud Development Kit (AWS CDK), yang memungkinkan engineer mendefinisikan construct di TypeScript/Python lalu menyintesisnya menjadi template CloudFormation.' },
      { en: 'AWS Management Console click-ops wizards.', id: 'Wizard klik manual di AWS Management Console.' },
      { en: 'AWS Systems Manager Inventory.', id: 'AWS Systems Manager Inventory.' },
      { en: 'Amazon CloudWatch Logs Insights.', id: 'Amazon CloudWatch Logs Insights.' }
    ],
    answer: 0,
    why: {
      en: 'The AWS CDK lets developers model cloud infrastructure using familiar programming languages (TypeScript, Python, Java, C#, Go) with loops, abstractions, and unit tests, then compiles (cdk synth) into standard CloudFormation templates deployed via CloudFormation.',
      id: 'AWS CDK memungkinkan developer mendefinisikan infrastruktur cloud dengan bahasa pemrograman (TypeScript, Python, dll.) lengkap dengan abstraksi dan unit test, lalu menyintesisnya (cdk synth) menjadi template CloudFormation standar.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'Console click-ops is manual, non-repeatable, and does not provide IaC version control.', id: 'Klik manual di konsol tidak repeatable dan bukan Infrastructure as Code.' },
      { en: 'SSM Inventory collects software/patch metadata from managed nodes, not IaC provisioning.', id: 'SSM Inventory mengumpulkan daftar software/patch dari server, bukan alat IaC.' },
      { en: 'CloudWatch Logs Insights queries log data and does not provision AWS infrastructure.', id: 'CloudWatch Logs Insights untuk query log, bukan provisioning infrastruktur.' }
    ],
    keywords: [
      ['Python and TypeScript', 'IaC pakai bahasa pemrograman', 'AWS Cloud Development Kit (AWS CDK)'],
      ['keep AWS CloudFormation as the underlying deployment engine', 'dikompilasi ke CloudFormation', 'cdk synth menghasilkan template CloudFormation']
    ],
    tip: {
      en: 'Define IaC in TypeScript/Python and synthesize to CloudFormation → AWS CDK',
      id: 'Tulis IaC pakai TypeScript/Python lalu sintesis ke CloudFormation → AWS CDK'
    }
  },
  {
    id: 'soa-d3-12',
    domain: 3,
    task: '3.1',
    q: {
      en: 'A payment API team wants zero downtime during releases and the ability to roll back to the previous application version in seconds if errors appear right after cutover. Running two parallel environments briefly during the cutover window is acceptable. Which deployment strategy meets these requirements?',
      id: 'Sebuah tim API pembayaran menginginkan zero downtime saat rilis dan kemampuan rollback ke versi aplikasi sebelumnya dalam hitungan detik jika error muncul tepat setelah cutover. Menjalankan dua environment paralel sejenak selama jendela cutover diperbolehkan. Strategi deployment mana yang memenuhi kebutuhan ini?'
    },
    options: [
      { en: 'All-at-once in-place deployment.', id: 'Deployment in-place All-at-once.' },
      { en: 'Blue/Green deployment, provisioning a full parallel Green environment, validating it, shifting traffic over (via ELB/CodeDeploy/Route 53), and keeping Blue warm briefly for instant rollback.', id: 'Blue/Green deployment, menyiapkan environment Green paralel secara utuh, memvalidasinya, mengalihkan traffic (via ELB/CodeDeploy/Route 53), dan menjaga Blue sejenak untuk rollback instan.' },
      { en: 'Manual SSH file replacement on each EC2 instance.', id: 'Penggantian file via SSH manual pada tiap instance EC2.' },
      { en: 'Stopping all instances, updating the AMI, and restarting them one hour later.', id: 'Mematikan semua instance, memperbarui AMI, lalu menyalakannya kembali satu jam kemudian.' }
    ],
    answer: 1,
    why: {
      en: 'Blue/Green deployment launches a complete parallel environment (Green) alongside the live environment (Blue). Once tested, traffic shifts cleanly with zero downtime, and reverting traffic back to Blue provides near-instant rollback.',
      id: 'Blue/Green deployment menyiapkan environment baru (Green) secara paralel di samping versi lama (Blue). Setelah teruji, traffic dipindahkan tanpa downtime, dan jika ada masalah traffic tinggal dikembalikan ke Blue dalam hitungan detik.'
    },
    wrong: [
      { en: 'All-at-once in-place updates take all instances offline simultaneously (causing downtime) and require redeploying old code to roll back.', id: 'All-at-once mematikan semua instance serentak (downtime) dan rollback-nya lambat karena harus deploy ulang.' },
      { en: '', id: '' },
      { en: 'Manual SSH file copying is error-prone, slow to roll back, and violates CloudOps automation best practices.', id: 'Salin file via SSH manual rawan salah, lambat rollback, dan melanggar best practice otomasi.' },
      { en: 'Stopping all instances for an hour directly violates the zero-downtime requirement.', id: 'Mematikan seluruh instance selama satu jam melanggar syarat zero downtime.' }
    ],
    keywords: [
      ['zero downtime', 'tanpa henti layanan', 'Hindari All-at-once'],
      ['roll back to the previous application version in seconds', 'rollback instan', 'Blue/Green deployment (dua environment paralel)']
    ],
    tip: {
      en: 'Zero downtime + instant rollback with brief parallel environment → Blue/Green deployment',
      id: 'Zero downtime + rollback instan lewat environment paralel → Blue/Green deployment'
    }
  },
  {
    id: 'soa-d3-13',
    domain: 3,
    task: '3.1',
    q: {
      en: 'A CloudOps engineer wants to release a new version of an AWS Lambda function (or ECS service) safely by routing only 10% of live production traffic to the new version for 15 minutes while CloudWatch alarms monitor error rates. If no alarms trigger, the remaining 90% shifts automatically; if errors spike, traffic automatically rolls back to the old version. Which deployment strategy is this?',
      id: 'Seorang CloudOps engineer ingin merilis versi baru fungsi AWS Lambda (atau layanan ECS) secara aman dengan mengalirkan hanya 10% traffic produksi ke versi baru selama 15 menit sambil alarm CloudWatch memantau tingkat error. Jika tidak ada alarm, sisa 90% otomatis beralih; jika error melonjak, traffic otomatis rollback ke versi lama. Strategi deployment mana ini?'
    },
    options: [
      { en: 'In-place All-at-once deployment.', id: 'In-place All-at-once deployment.' },
      { en: 'Backup and Restore.', id: 'Backup and Restore.' },
      { en: 'Canary deployment (e.g., AWS CodeDeploy Canary10Percent15Minutes with CloudWatch alarm auto-rollback).', id: 'Canary deployment (mis. AWS CodeDeploy Canary10Percent15Minutes dengan auto-rollback alarm CloudWatch).' },
      { en: 'Cold Standby deployment.', id: 'Cold Standby deployment.' }
    ],
    answer: 2,
    why: {
      en: 'Canary deployment tests a new release with a small percentage of live traffic (such as 10% for 15 minutes) while monitoring CloudWatch alarms, then shifts the remainder automatically if healthy or rolls back immediately if an alarm triggers.',
      id: 'Canary deployment menguji rilis baru pada porsi kecil traffic produksi (mis. 10% selama 15 menit) sembari dipantau alarm CloudWatch, lalu mengalihkan sisanya otomatis jika sehat atau langsung rollback jika alarm menyala.'
    },
    wrong: [
      { en: 'All-at-once shifts 100% of traffic immediately with no progressive validation.', id: 'All-at-once langsung memindahkan 100% traffic tanpa uji bertahap.' },
      { en: 'Backup and Restore is a disaster recovery pattern, not a progressive release strategy.', id: 'Backup and Restore adalah strategi DR, bukan pola rilis aplikasi bertahap.' },
      { en: '', id: '' },
      { en: 'Cold Standby is a disaster recovery concept, not a 10%-then-90% deployment rollout.', id: 'Cold Standby adalah konsep DR, bukan strategi rollout 10% lalu 90%.' }
    ],
    keywords: [
      ['routing only 10% of live production traffic to the new version for 15 minutes', '10% traffic dulu lalu 90%', 'Ciri khas Canary deployment'],
      ['automatically rolls back', 'auto-rollback via alarm', 'CodeDeploy Canary + CloudWatch alarm']
    ],
    tip: {
      en: 'Shift small % of live traffic first, monitor alarms, then shift rest (or auto-rollback) → Canary deployment',
      id: 'Alihkan sebagian kecil traffic dulu, pantau alarm, baru sisanya → Canary deployment'
    }
  },
  {
    id: 'soa-d3-14',
    domain: 3,
    task: '3.1',
    q: {
      en: 'An engineering team runs an internal batch web tool on 6 EC2 instances where minimizing extra compute cost during updates is more important than instant rollback, though the service must remain available throughout deployment without launching a full duplicate fleet. Which deployment strategy fits best?',
      id: 'Sebuah tim engineering menjalankan tool web internal di 6 instance EC2; mereka lebih mengutamakan biaya compute tambahan minimal saat update dibanding rollback instan, asalkan layanan tetap tersedia sepanjang deployment tanpa meluncurkan armada duplikat penuh. Strategi deployment mana yang paling pas?'
    },
    options: [
      { en: 'Multi-Region Active/Active Blue/Green deployment.', id: 'Multi-Region Active/Active Blue/Green deployment.' },
      { en: 'All-at-once deployment.', id: 'All-at-once deployment.' },
      { en: 'Manual termination of all 6 instances before creating new ones.', id: 'Menghapus manual seluruh 6 instance sebelum membuat yang baru.' },
      { en: 'Rolling deployment (updating a small batch of instances at a time—or Rolling with additional batch if full capacity must be preserved).', id: 'Rolling deployment (memperbarui sebagian kecil batch instance secara bergantian—atau Rolling with additional batch jika kapasitas penuh wajib dijaga).' }
    ],
    answer: 3,
    why: {
      en: 'Rolling deployment updates instances incrementally in batches without provisioning a full duplicate fleet, keeping extra compute cost minimal (or zero extra instances for standard rolling) while maintaining availability.',
      id: 'Rolling deployment memperbarui instance secara bertahap per batch tanpa membuat armada duplikat penuh, sehingga biaya tambahan minimal sambil menjaga layanan tetap berjalan.'
    },
    wrong: [
      { en: 'Multi-Region Blue/Green doubles fleet cost across Regions and contradicts minimizing deployment cost.', id: 'Blue/Green multi-Region menggandakan biaya armada lintas Region dan bertentangan dengan hemat biaya.' },
      { en: 'All-at-once takes all 6 instances offline at once, breaking availability.', id: 'All-at-once mematikan semua 6 instance bersamaan sehingga layanan mati.' },
      { en: 'Terminating all 6 instances causes complete downtime.', id: 'Menghapus seluruh 6 instance menyebabkan downtime total.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['minimizing extra compute cost during updates', 'hemat biaya tanpa duplikat penuh', 'Rolling deployment'],
      ['remain available throughout deployment', 'tetap tersedia saat update', 'Update per batch menjaga kapasitas tetap melayani']
    ],
    tip: {
      en: 'Low cost + stay available without full duplicate fleet → Rolling deployment',
      id: 'Hemat biaya + tetap hidup tanpa armada ganda penuh → Rolling deployment'
    }
  },
  {
    id: 'soa-d3-15',
    domain: 3,
    task: '3.1',
    q: {
      en: 'A team uses Terraform stored in Git to provision AWS resources across multiple engineers. Recently, two engineers ran terraform apply at the same time from their laptops using local .tfstate files, corrupting the shared environment and overwriting each other changes. What is the BEST practice to fix this?',
      id: 'Sebuah tim memakai Terraform yang disimpan di Git untuk provisioning resource AWS oleh banyak engineer. Baru-baru ini, dua engineer menjalankan terraform apply bersamaan dari laptop memakai file .tfstate lokal, merusak environment bersama dan saling menimpa perubahan. Apa praktik TERBAIK untuk memperbaikinya?'
    },
    options: [
      { en: 'Configure a shared remote Terraform backend in Amazon S3 (with versioning, encryption, and state locking) and execute terraform plan/apply through a Git-triggered CI/CD pipeline.', id: 'Konfigurasikan remote Terraform backend bersama di Amazon S3 (dengan versioning, enkripsi, dan state locking) lalu jalankan terraform plan/apply melalui pipeline CI/CD yang dipicu Git.' },
      { en: 'Email the local terraform.tfstate file to the team channel after every change.', id: 'Kirim file lokal terraform.tfstate lewat email ke grup tim setiap kali selesai mengubah sesuatu.' },
      { en: 'Commit unencrypted terraform.tfstate files with database passwords directly into a public Git repository.', id: 'Commit file terraform.tfstate tanpa enkripsi berisi password database langsung ke repositori Git publik.' },
      { en: 'Delete the .tfstate file before every terraform apply run.', id: 'Hapus file .tfstate sebelum setiap eksekusi terraform apply.' }
    ],
    answer: 0,
    why: {
      en: 'Storing Terraform state remotely in an encrypted, versioned Amazon S3 backend with state locking prevents concurrent conflicting applies, and running plan/apply from Git-driven CI/CD ensures auditable, consistent infrastructure changes.',
      id: 'Menyimpan Terraform state secara remote di Amazon S3 (terenkripsi, versioned, dengan state locking) mencegah dua terraform apply bentrok bersamaan, sementara pipeline CI/CD berbasis Git menjaga perubahan konsisten dan teraudit.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'Emailing state files is manual, insecure, and does not provide state locking against concurrent runs.', id: 'Mengirim state file lewat email bersifat manual, tidak aman, dan tidak punya state locking.' },
      { en: 'Terraform state files frequently contain sensitive values and must never be committed to public Git repos.', id: 'File state Terraform sering memuat data sensitif dan tidak boleh di-commit ke Git publik.' },
      { en: 'Deleting state causes Terraform to lose track of existing resources and attempt to recreate or duplicate infrastructure.', id: 'Menghapus state membuat Terraform kehilangan jejak resource dan mencoba membuat ulang infrastruktur.' }
    ],
    keywords: [
      ['two engineers ran terraform apply at the same time', 'konflik apply bersamaan', 'Butuh remote state + state locking'],
      ['local .tfstate files', 'state lokal rawan bentrok', 'Pindahkan ke remote S3 backend + CI/CD Git']
    ],
    tip: {
      en: 'Team Terraform collaboration → encrypted versioned S3 remote backend + state locking + Git CI/CD',
      id: 'Kolaborasi Terraform tim → remote backend S3 terenkripsi & versioned + state locking + CI/CD Git'
    }
  },
  {
    id: 'soa-d3-16',
    domain: 3,
    task: '3.1',
    q: {
      en: 'A CloudFormation stack fails to deploy an Auto Scaling group with an AWS Systems Manager Parameter Store AMI reference in a second Region because the template hardcodes a us-east-1 AMI ID (ami-0abc12345). What is the MOST operationally efficient way to make the template portable across AWS Regions and always use the latest Amazon Linux AMI?',
      id: 'Sebuah stack CloudFormation gagal men-deploy Auto Scaling group di Region kedua karena template meng-hardcode AMI ID milik us-east-1 (ami-0abc12345). Cara mana yang PALING efisien secara operasional agar template portabel lintas AWS Region dan selalu memakai AMI Amazon Linux terbaru?'
    },
    options: [
      { en: 'Maintain separate CloudFormation template files for every AWS Region and edit AMI IDs manually each month.', id: 'Rawat file template CloudFormation terpisah untuk tiap AWS Region dan edit AMI ID secara manual tiap bulan.' },
      { en: 'Reference the AWS-managed public SSM Parameter Store path (e.g., AWS::SSM::Parameter::Value<AWS::EC2::Image::Id>) for the latest Amazon Linux AMI so CloudFormation resolves the regional AMI ID automatically.', id: 'Referensikan path publik SSM Parameter Store yang dikelola AWS (mis. AWS::SSM::Parameter::Value<AWS::EC2::Image::Id>) untuk AMI Amazon Linux terbaru agar CloudFormation otomatis mengambil AMI ID sesuai Region.' },
      { en: 'Copy the us-east-1 AMI ID string into a CloudFormation Outputs section.', id: 'Salin string AMI ID us-east-1 ke bagian Outputs CloudFormation.' },
      { en: 'Disable Region validation in AWS Organizations SCPs.', id: 'Matikan validasi Region di SCP AWS Organizations.' }
    ],
    answer: 1,
    why: {
      en: 'AMI IDs are Region-specific. Using a CloudFormation SSM parameter type (AWS::SSM::Parameter::Value<AWS::EC2::Image::Id>) pointing to the AWS public parameter for Amazon Linux dynamically resolves the latest valid AMI ID in whichever Region the stack deploys, eliminating manual updates.',
      id: 'AMI ID bersifat spesifik per Region. Memakai tipe parameter SSM CloudFormation yang menunjuk ke parameter publik AWS otomatis mengambil AMI ID terbaru yang valid di Region mana pun stack di-deploy tanpa edit manual.'
    },
    wrong: [
      { en: 'Maintaining per-Region templates and editing AMI IDs monthly adds heavy manual maintenance.', id: 'Merawat template terpisah per Region dan edit AMI tiap bulan sangat merepotkan.' },
      { en: '', id: '' },
      { en: 'Outputs only display stack results; they do not translate a us-east-1 AMI ID into another Region.', id: 'Outputs hanya menampilkan hasil stack, tidak menerjemahkan AMI ID antar Region.' },
      { en: 'SCPs control IAM permission boundaries and cannot make a us-east-1 AMI ID exist in another Region.', id: 'SCP mengatur batas izin dan tidak bisa membuat AMI ID us-east-1 berlaku di Region lain.' }
    ],
    keywords: [
      ['hardcodes a us-east-1 AMI ID', 'AMI ID spesifik per Region', 'Jangan hardcode AMI di template multi-Region'],
      ['always use the latest Amazon Linux AMI', 'otomatis ambil AMI terbaru lintas Region', 'Referensi SSM Parameter Store publik di CloudFormation']
    ],
    tip: {
      en: 'Multi-Region latest AMI in CloudFormation without manual edits → SSM Parameter Store public AMI parameter',
      id: 'AMI terbaru lintas Region di CloudFormation tanpa edit manual → parameter SSM Parameter Store publik'
    }
  },
  {
    id: 'soa-d3-17',
    domain: 3,
    task: '3.2',
    q: {
      en: 'Security policy prohibits bastion hosts, public IP addresses, SSH keys, and open inbound port 22/3389 rules on all production EC2 instances in private subnets. Yet CloudOps engineers still need interactive shell access for emergency troubleshooting with full command session logs archived to Amazon S3 and CloudWatch Logs. Which service meets all requirements?',
      id: 'Kebijakan keamanan melarang bastion host, IP publik, SSH key, dan aturan inbound port 22/3389 pada seluruh EC2 produksi di private subnet. Namun CloudOps engineer tetap butuh akses shell interaktif untuk troubleshooting darurat lengkap dengan log sesi perintah yang diarsipkan ke Amazon S3 dan CloudWatch Logs. Layanan mana yang memenuhi semua syarat?'
    },
    options: [
      { en: 'EC2 Instance Connect with inbound port 22 opened to 0.0.0.0/0.', id: 'EC2 Instance Connect dengan port inbound 22 dibuka ke 0.0.0.0/0.' },
      { en: 'AWS Direct Connect public VIF directly to each EC2 instance.', id: 'AWS Direct Connect public VIF langsung ke setiap instance EC2.' },
      { en: 'AWS Systems Manager Session Manager (using the SSM Agent, an IAM role with AmazonSSMManagedInstanceCore, and VPC endpoints for private subnets if no NAT gateway exists).', id: 'AWS Systems Manager Session Manager (memakai SSM Agent, IAM role dengan AmazonSSMManagedInstanceCore, dan VPC endpoints untuk private subnet jika tanpa NAT gateway).' },
      { en: 'Amazon GuardDuty remote shell.', id: 'Remote shell Amazon GuardDuty.' }
    ],
    answer: 2,
    why: {
      en: 'AWS Systems Manager Session Manager provides browser/CLI interactive shell and port forwarding to private EC2 instances without bastion hosts, public IPs, SSH keys, or inbound security group ports, while streaming full session audit logs to S3 and CloudWatch Logs.',
      id: 'AWS Systems Manager Session Manager menyediakan akses shell interaktif ke EC2 di private subnet tanpa bastion host, IP publik, SSH key, maupun port inbound terbuka, sekaligus mengirim log sesi audit lengkap ke S3 dan CloudWatch Logs.'
    },
    wrong: [
      { en: 'Opening port 22 to 0.0.0.0/0 directly violates the security policy.', id: 'Membuka port 22 ke 0.0.0.0/0 langsung melanggar kebijakan keamanan.' },
      { en: 'Direct Connect public VIF reaches public AWS endpoints, not private interactive shell sessions with session logging.', id: 'Direct Connect public VIF menjangkau endpoint publik AWS, bukan akses shell teraudit ke EC2 privat.' },
      { en: '', id: '' },
      { en: 'Amazon GuardDuty is a threat detection service and provides no remote shell capability.', id: 'Amazon GuardDuty adalah layanan deteksi ancaman dan tidak memiliki fitur remote shell.' }
    ],
    keywords: [
      ['prohibits bastion hosts, public IP addresses, SSH keys, and open inbound port 22', 'akses shell tanpa SSH/bastion/port 22', 'AWS Systems Manager Session Manager'],
      ['full command session logs archived to Amazon S3 and CloudWatch Logs', 'log sesi ke S3 & CloudWatch', 'Fitur audit bawaan Session Manager']
    ],
    tip: {
      en: 'Shell access to private EC2 with NO bastion, NO port 22, NO SSH keys + audit logs → SSM Session Manager',
      id: 'Akses shell EC2 privat TANPA bastion/port 22/SSH key + log audit → SSM Session Manager'
    }
  },
  {
    id: 'soa-d3-18',
    domain: 3,
    task: '3.2',
    q: {
      en: 'A critical zero-day vulnerability requires patching 250 Linux and Windows EC2 instances every Sunday between 02:00 and 04:00 AM without human intervention, applying only approved security updates and rebooting instances in controlled batches so the service stays available. Which AWS Systems Manager capabilities should the CloudOps engineer combine?',
      id: 'Sebuah kerentanan zero-day mewajibkan patching 250 instance EC2 Linux dan Windows setiap Minggu pukul 02:00–04:00 tanpa campur tangan manusia, hanya memasang update keamanan yang disetujui, serta me-reboot instance per batch terkontrol agar layanan tetap hidup. Kombinasi kemampuan AWS Systems Manager mana yang harus dipakai CloudOps engineer?'
    },
    options: [
      { en: 'SSM Parameter Store and AWS Artifact.', id: 'SSM Parameter Store dan AWS Artifact.' },
      { en: 'SSM Session Manager used manually by engineers on Sunday mornings.', id: 'SSM Session Manager yang dipakai manual oleh engineer setiap Minggu pagi.' },
      { en: 'AWS CloudFormation Drift Detection scheduled on Sundays.', id: 'AWS CloudFormation Drift Detection yang dijadwalkan setiap Minggu.' },
      { en: 'SSM Patch Manager with custom Patch Baselines, Patch Groups (via EC2 tags), and SSM Maintenance Windows with concurrency/rate controls.', id: 'SSM Patch Manager dengan Patch Baselines, Patch Groups (via tag EC2), dan SSM Maintenance Windows dengan kontrol concurrency/rate.' }
    ],
    answer: 3,
    why: {
      en: 'SSM Patch Manager automates OS and application patching across Linux and Windows fleets using Patch Baselines (to approve only security patches), Patch Groups (resource tags), and Maintenance Windows (scheduling 02:00–04:00 AM with concurrency/error thresholds to protect availability).',
      id: 'SSM Patch Manager mengotomatisasi patching Linux & Windows dengan Patch Baselines (memilih patch keamanan disetujui), Patch Groups (berbasis tag), dan Maintenance Windows (jadwal Minggu 02:00–04:00 dengan kontrol concurrency agar layanan tetap aman).'
    },
    wrong: [
      { en: 'Parameter Store stores configuration strings and AWS Artifact provides compliance reports; neither patches OS packages.', id: 'Parameter Store menyimpan konfigurasi dan AWS Artifact berisi laporan compliance; keduanya tidak mem-patch OS.' },
      { en: 'Manual Session Manager logins violate the no-human-intervention requirement.', id: 'Login manual Session Manager melanggar syarat tanpa campur tangan manusia.' },
      { en: 'Drift Detection inspects CloudFormation template drift, not OS security patching.', id: 'Drift Detection mengecek perbedaan template CloudFormation, bukan patching keamanan OS.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['patching 250 Linux and Windows EC2 instances every Sunday between 02:00 and 04:00 AM', 'patching terjadwal armada besar', 'SSM Patch Manager + Maintenance Windows'],
      ['only approved security updates', 'filter patch yang disetujui', 'Konfigurasikan SSM Patch Baselines + Patch Groups']
    ],
    tip: {
      en: 'Automated scheduled OS patching with approval rules & batch controls → SSM Patch Manager + Baselines + Maintenance Windows',
      id: 'Patching OS otomatis terjadwal dengan aturan approval → SSM Patch Manager + Patch Baselines + Maintenance Windows'
    }
  },
  {
    id: 'soa-d3-19',
    domain: 3,
    task: '3.2',
    q: {
      en: 'A CloudOps engineer needs to run a one-time diagnostic shell script across 120 EC2 instances tagged Role=Web right now, collect the command output in Amazon S3, and also ensure that a security agent stays continuously installed and running on those instances every day even if someone accidentally stops it. Which two Systems Manager tools match each requirement?',
      id: 'Seorang CloudOps engineer perlu menjalankan skrip diagnostik satu kali di 120 instance EC2 bertag Role=Web sekarang juga, mengumpulkan outputnya di Amazon S3, sekaligus memastikan sebuah agen keamanan selalu terpasang dan menyala setiap hari meski ada yang tak sengaja mematikannya. Dua alat Systems Manager mana yang cocok untuk masing-masing kebutuhan?'
    },
    options: [
      { en: 'SSM Run Command for the immediate fleet-wide script execution, and SSM State Manager (associations) to continuously enforce the desired agent configuration on a schedule.', id: 'SSM Run Command untuk eksekusi skrip langsung ke seluruh armada, dan SSM State Manager (associations) untuk terus menegakkan konfigurasi agen yang diinginkan secara berkala.' },
      { en: 'SSM Parameter Store for the script execution and SSM Distributor for S3 output storage.', id: 'SSM Parameter Store untuk menjalankan skrip dan SSM Distributor untuk menyimpan output ke S3.' },
      { en: 'SSM Inventory for running the diagnostic script and SSM OpsCenter for keeping the agent started.', id: 'SSM Inventory untuk menjalankan skrip diagnostik dan SSM OpsCenter untuk menjaga agen tetap menyala.' },
      { en: 'SSM Session Manager for parallel 120-instance execution and AWS Backup for continuous agent configuration.', id: 'SSM Session Manager untuk eksekusi paralel 120 instance dan AWS Backup untuk konfigurasi agen berkelanjutan.' }
    ],
    answer: 0,
    why: {
      en: 'SSM Run Command executes ad-hoc commands/scripts in parallel across tagged fleets with concurrency control and S3/CloudWatch output logging. SSM State Manager maintains continuous desired configuration state via recurring associations (e.g., ensuring an agent stays installed and running).',
      id: 'SSM Run Command menjalankan skrip ad-hoc secara paralel ke ratusan instance berbasis tag dan menyimpan output ke S3. SSM State Manager menjaga konfigurasi yang diinginkan tetap ditegakkan secara rutin lewat association.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'Parameter Store stores key-value parameters and does not execute scripts on EC2 instances.', id: 'Parameter Store menyimpan parameter konfigurasi dan tidak menjalankan skrip di EC2.' },
      { en: 'SSM Inventory collects metadata and OpsCenter tracks operational work items; neither runs ad-hoc scripts or enforces ongoing OS state.', id: 'SSM Inventory mengumpulkan metadata dan OpsCenter melacak tiket insiden, bukan eksekusi skrip atau penegakan state.' },
      { en: 'Session Manager is for 1-to-1 interactive shell access, and AWS Backup backs up data rather than enforcing OS daemon state.', id: 'Session Manager untuk shell interaktif 1-ke-1, dan AWS Backup untuk backup data, bukan menegakkan layanan OS.' }
    ],
    keywords: [
      ['one-time diagnostic shell script across 120 EC2 instances tagged Role=Web', 'eksekusi skrip paralel berbasis tag', 'SSM Run Command'],
      ['stays continuously installed and running', 'jaga konfigurasi terus konsisten', 'SSM State Manager']
    ],
    tip: {
      en: 'Ad-hoc fleet script → SSM Run Command; continuous desired-state config enforcement → SSM State Manager',
      id: 'Jalankan skrip cepat ke banyak EC2 → SSM Run Command; jaga konfigurasi terus aktif → SSM State Manager'
    }
  },
  {
    id: 'soa-d3-20',
    domain: 3,
    task: '3.2',
    q: {
      en: 'A CloudOps engineer launches a new EC2 instance in an isolated private subnet with no NAT gateway. The SSM Agent is installed, and the IAM instance profile includes AmazonSSMManagedInstanceCore, but the instance never appears in Systems Manager Fleet Manager. What is the MOST likely cause?',
      id: 'Seorang CloudOps engineer meluncurkan instance EC2 baru di private subnet terisolasi tanpa NAT gateway. SSM Agent sudah terpasang dan IAM instance profile sudah memiliki AmazonSSMManagedInstanceCore, tetapi instance tersebut tidak pernah muncul di Systems Manager Fleet Manager. Apa penyebab PALING mungkin?'
    },
    options: [
      { en: 'Systems Manager requires inbound port 22 to be opened from 0.0.0.0/0.', id: 'Systems Manager mewajibkan port inbound 22 dibuka dari 0.0.0.0/0.' },
      { en: 'The private subnet lacks the required Interface VPC Endpoints (AWS PrivateLink) for Systems Manager (ssm, ssmmessages, and ec2messages), or the security group blocks outbound HTTPS (port 443) to those endpoints.', id: 'Private subnet belum memiliki Interface VPC Endpoints (AWS PrivateLink) yang dibutuhkan Systems Manager (ssm, ssmmessages, dan ec2messages), atau security group memblokir outbound HTTPS (port 443) ke endpoint tersebut.' },
      { en: 'Systems Manager only manages instances that have an Elastic IP address attached.', id: 'Systems Manager hanya mengelola instance yang memiliki Elastic IP address.' },
      { en: 'The EC2 instance must use an EBS st1 volume to register with Systems Manager.', id: 'Instance EC2 wajib memakai volume EBS st1 agar bisa mendaftar ke Systems Manager.' }
    ],
    answer: 1,
    why: {
      en: 'The SSM Agent initiates outbound HTTPS (port 443) connections to AWS Systems Manager service endpoints. In a private subnet with no internet/NAT route, you must provision Interface VPC Endpoints for ssm, ssmmessages, and ec2messages (with Private DNS enabled and port 443 allowed).',
      id: 'SSM Agent melakukan koneksi keluar HTTPS (port 443) ke endpoint Systems Manager. Di private subnet tanpa NAT/internet, kamu wajib menyediakan Interface VPC Endpoints untuk ssm, ssmmessages, dan ec2messages serta mengizinkan outbound port 443.'
    },
    wrong: [
      { en: 'Systems Manager never uses inbound port 22; all agent communication is outbound HTTPS port 443.', id: 'Systems Manager tidak pernah memakai inbound port 22; komunikasinya selalu outbound HTTPS port 443.' },
      { en: '', id: '' },
      { en: 'Private instances with no Elastic IP register cleanly with SSM via NAT Gateway or VPC Endpoints.', id: 'Instance privat tanpa Elastic IP bisa terdaftar normal di SSM lewat NAT Gateway atau VPC Endpoint.' },
      { en: 'EBS volume type has nothing to do with SSM registration (and st1 cannot be a boot volume).', id: 'Tipe volume EBS tidak berkaitan dengan registrasi SSM (dan st1 tidak bisa menjadi boot volume).' }
    ],
    keywords: [
      ['isolated private subnet with no NAT gateway', 'tanpa akses internet keluar', 'Butuh Interface VPC Endpoints untuk SSM'],
      ['never appears in Systems Manager Fleet Manager', 'SSM Agent gagal registrasi', 'Cek endpoint ssm, ssmmessages, ec2messages + port 443']
    ],
    tip: {
      en: 'Private EC2 missing from SSM (with IAM role already set) → add Interface VPC Endpoints (ssm, ssmmessages, ec2messages) + outbound 443',
      id: 'EC2 privat tidak muncul di SSM (padahal IAM role sudah benar) → pasang VPC Endpoints (ssm, ssmmessages, ec2messages) + outbound 443'
    }
  },
  {
    id: 'soa-d3-21',
    domain: 3,
    task: '3.2',
    q: {
      en: 'An application needs to store two types of data: (1) 50 non-sensitive feature flags and environment URLs accessed frequently at minimal cost, and (2) production Amazon RDS master credentials that must automatically rotate every 30 days with zero manual intervention. Which AWS services should store each item?',
      id: 'Sebuah aplikasi perlu menyimpan dua jenis data: (1) 50 feature flag dan URL environment non-sensitif yang sering diakses dengan biaya seminimal mungkin, dan (2) kredensial master Amazon RDS produksi yang wajib otomatis dirotasi setiap 30 hari tanpa campur tangan manual. Layanan AWS mana yang sebaiknya menyimpan masing-masing?'
    },
    options: [
      { en: 'Store both in EC2 User Data scripts in plain text.', id: 'Simpan keduanya di skrip EC2 User Data dalam bentuk teks polos.' },
      { en: 'Store the feature flags in AWS Secrets Manager and the auto-rotating RDS credentials in an S3 public bucket.', id: 'Simpan feature flag di AWS Secrets Manager dan kredensial RDS berotasi otomatis di bucket S3 publik.' },
      { en: 'Store the feature flags and URLs in AWS Systems Manager Parameter Store (Standard tier) and the auto-rotating RDS credentials in AWS Secrets Manager.', id: 'Simpan feature flag dan URL di AWS Systems Manager Parameter Store (Standard tier) dan kredensial RDS berotasi otomatis di AWS Secrets Manager.' },
      { en: 'Store both in AWS CloudTrail event history.', id: 'Simpan keduanya di riwayat event AWS CloudTrail.' }
    ],
    answer: 2,
    why: {
      en: 'SSM Parameter Store Standard tier stores configuration hierarchies (and basic KMS-encrypted SecureStrings) at no per-parameter charge, while AWS Secrets Manager provides built-in, automated scheduled credential rotation natively integrated with Amazon RDS/Aurora.',
      id: 'SSM Parameter Store Standard tier menyimpan konfigurasi dan hierarki parameter dengan biaya sangat minim/gratis standar, sementara AWS Secrets Manager menyediakan fitur rotasi kredensial terjadwal bawaan yang langsung terintegrasi dengan RDS/Aurora.'
    },
    wrong: [
      { en: 'Hardcoding credentials in EC2 User Data exposes them to anyone with instance metadata or console read access and cannot auto-rotate.', id: 'Menaruh kredensial di User Data membocorkan rahasia dan tidak bisa rotasi otomatis.' },
      { en: 'Using Secrets Manager for 50 plain feature flags wastes per-secret monthly fees, and storing RDS credentials in a public S3 bucket is a severe security breach.', id: 'Memakai Secrets Manager untuk 50 flag polos boros biaya, dan menaruh password RDS di S3 publik adalah celah keamanan fatal.' },
      { en: '', id: '' },
      { en: 'CloudTrail is an audit log of API calls, not a key-value or secrets store.', id: 'CloudTrail adalah log audit API, bukan penyimpanan konfigurasi atau rahasia.' }
    ],
    keywords: [
      ['50 non-sensitive feature flags and environment URLs accessed frequently at minimal cost', 'konfigurasi hemat biaya', 'SSM Parameter Store'],
      ['Amazon RDS master credentials that must automatically rotate every 30 days', 'rotasi otomatis kredensial DB', 'AWS Secrets Manager']
    ],
    tip: {
      en: 'Config/flags & cheap SecureString → SSM Parameter Store; built-in automatic DB credential rotation → Secrets Manager',
      id: 'Konfigurasi/flag hemat → SSM Parameter Store; rotasi otomatis password DB → Secrets Manager'
    }
  },
  {
    id: 'soa-d3-22',
    domain: 3,
    task: '3.2',
    q: {
      en: 'Whenever a partner uploads a new CSV invoice into the incoming/ prefix of an Amazon S3 bucket, a CloudOps team wants an AWS Lambda function to automatically validate the file and move valid invoices into a processed bucket—without running any polling servers. What is the MOST operationally efficient trigger mechanism?',
      id: 'Setiap kali mitra mengunggah file invoice CSV baru ke prefix incoming/ di bucket Amazon S3, tim CloudOps ingin fungsi AWS Lambda otomatis memvalidasi file tersebut dan memindahkan invoice yang valid ke bucket hasil proses—tanpa menjalankan server polling. Mekanisme pemicu mana yang PALING efisien secara operasional?'
    },
    options: [
      { en: 'Run an EC2 cron job that lists the S3 bucket every 10 seconds.', id: 'Jalankan cron job di EC2 yang mengecek isi bucket S3 setiap 10 detik.' },
      { en: 'Use AWS DataSync to validate CSV schemas every hour.', id: 'Gunakan AWS DataSync untuk memvalidasi skema CSV setiap jam.' },
      { en: 'Use AWS Config to inspect S3 object contents on upload.', id: 'Gunakan AWS Config untuk memeriksa isi objek S3 saat diunggah.' },
      { en: 'Configure Amazon S3 Event Notifications on s3:ObjectCreated:* filtered by prefix incoming/ and suffix .csv to invoke the Lambda function (or route through Amazon EventBridge).', id: 'Konfigurasikan Amazon S3 Event Notifications pada s3:ObjectCreated:* dengan filter prefix incoming/ dan suffix .csv untuk memanggil fungsi Lambda (atau rutekan lewat Amazon EventBridge).' }
    ],
    answer: 3,
    why: {
      en: 'Amazon S3 Event Notifications trigger Lambda, SQS, SNS, or EventBridge automatically in near real time when objects matching specific prefixes/suffixes are created, requiring zero polling infrastructure.',
      id: 'Amazon S3 Event Notifications langsung memicu Lambda, SQS, SNS, atau EventBridge secara otomatis ketika objek dengan prefix/suffix tertentu diunggah, tanpa server polling apa pun.'
    },
    wrong: [
      { en: 'Polling S3 every 10 seconds from EC2 wastes compute, incurs ListObjects API costs, and adds unnecessary server maintenance.', id: 'Polling S3 tiap 10 detik dari EC2 memboroskan server, biaya API ListObjects, dan beban maintenance.' },
      { en: 'AWS DataSync transfers files between storage systems; it does not run custom CSV validation logic.', id: 'AWS DataSync untuk transfer file antar storage, bukan validasi isi CSV.' },
      { en: 'AWS Config evaluates AWS resource configurations (like bucket encryption), not CSV object contents.', id: 'AWS Config mengevaluasi konfigurasi bucket, bukan isi file CSV di dalamnya.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['uploads a new CSV invoice into the incoming/ prefix', 'event saat objek S3 dibuat', 'Amazon S3 Event Notifications (filter prefix & suffix)'],
      ['without running any polling servers', 'event-driven tanpa polling', 'Langsung panggil Lambda / EventBridge']
    ],
    tip: {
      en: 'Trigger processing automatically when an S3 object is uploaded → S3 Event Notifications (prefix/suffix filter) → Lambda/SQS/EventBridge',
      id: 'Picu proses otomatis saat file diunggah ke S3 → S3 Event Notifications → Lambda/SQS/EventBridge'
    }
  },
  {
    id: 'soa-d3-23',
    domain: 3,
    task: '3.2',
    q: {
      en: 'A CloudOps team must automate a multi-step incident response workflow: (1) isolate a compromised EC2 instance, (2) create EBS forensic snapshots, (3) wait up to 2 hours for snapshot completion with automatic retries on transient API errors, (4) send a summary email via Amazon SES, and (5) branch to a different action if any step fails. Which service should orchestrate this workflow?',
      id: 'Tim CloudOps harus mengotomatisasi workflow respons insiden multi-langkah: (1) isolasi EC2 terkompromi, (2) buat snapshot forensik EBS, (3) tunggu hingga 2 jam sampai snapshot selesai dengan retry otomatis saat error API sementara, (4) kirim ringkasan email via Amazon SES, dan (5) bercabang ke aksi lain jika ada langkah gagal. Layanan mana yang sebaiknya mengorkestrasi workflow ini?'
    },
    options: [
      { en: 'AWS Step Functions orchestrating Lambda/AWS SDK service integrations with built-in wait states, retry/catch error handling, and branching.', id: 'AWS Step Functions yang mengorkestrasi integrasi Lambda/AWS SDK dengan wait state, retry/catch error handling, dan percabangan bawaan.' },
      { en: 'A single AWS Lambda function sleeping in a while loop for 2 hours.', id: 'Satu fungsi AWS Lambda yang tidur dalam loop while selama 2 jam.' },
      { en: 'Amazon SNS topic subscriptions chained together.', id: 'Langganan topik Amazon SNS yang dirangkai berurutan.' },
      { en: 'Amazon Data Firehose delivery stream.', id: 'Delivery stream Amazon Data Firehose.' }
    ],
    answer: 0,
    why: {
      en: 'AWS Step Functions orchestrates long-running, stateful multi-step workflows (up to 1 year for Standard workflows) with native wait states, exponential retry/catch blocks, conditional branching, and direct AWS SDK integrations—whereas Lambda times out at 15 minutes.',
      id: 'AWS Step Functions mengorkestrasi workflow multi-langkah stateful jangka panjang lengkap dengan wait state, retry/catch, dan percabangan bawaan—sedangkan Lambda memiliki batas timeout maksimal 15 menit.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'AWS Lambda has a hard maximum execution timeout of 15 minutes, so it cannot wait 2 hours in a loop.', id: 'AWS Lambda memiliki batas timeout maksimal 15 menit, sehingga tidak bisa menunggu 2 jam dalam loop.' },
      { en: 'Amazon SNS delivers pub/sub notifications and does not maintain workflow state, wait loops, or conditional branching.', id: 'Amazon SNS hanya menyebarkan notifikasi pub/sub, tidak menyimpan state workflow atau percabangan.' },
      { en: 'Amazon Data Firehose streams data/logs to storage/analytics destinations, not multi-step workflow orchestration.', id: 'Amazon Data Firehose untuk streaming data/log ke S3/OpenSearch, bukan orkestrasi workflow.' }
    ],
    keywords: [
      ['multi-step incident response workflow', 'orkestrasi multi-langkah', 'AWS Step Functions'],
      ['wait up to 2 hours', 'melebihi batas 15 menit Lambda', 'Step Functions Standard mendukung wait state panjang']
    ],
    tip: {
      en: 'Multi-step workflow with wait >15 min, retry/catch, and branching → AWS Step Functions',
      id: 'Workflow multi-langkah + tunggu >15 menit + retry/catch + percabangan → AWS Step Functions'
    }
  },
  {
    id: 'soa-d3-24',
    domain: 3,
    task: '3.2',
    q: {
      en: 'An operations team needs to stream high-volume application and CloudWatch logs in near real time into Amazon S3 in compressed Parquet format, and then let engineers run occasional ad-hoc SQL queries on those S3 files without provisioning or managing any servers or clusters. Which pair of AWS services is the MOST operationally efficient?',
      id: 'Tim operasi perlu mengalirkan log aplikasi dan CloudWatch bervolume tinggi secara near real-time ke Amazon S3 dalam format Parquet terkompresi, lalu membiarkan engineer menjalankan query SQL ad-hoc sesekali pada file S3 tersebut tanpa mengelola server atau cluster apa pun. Pasangan layanan AWS mana yang PALING efisien secara operasional?'
    },
    options: [
      { en: 'Amazon EC2 running Logstash and Amazon RDS for PostgreSQL.', id: 'Amazon EC2 yang menjalankan Logstash dan Amazon RDS for PostgreSQL.' },
      { en: 'Amazon Data Firehose (for serverless near-real-time delivery and format conversion to S3) and Amazon Athena (for serverless SQL queries directly on S3).', id: 'Amazon Data Firehose (untuk pengiriman near real-time serverless dan konversi format ke S3) serta Amazon Athena (untuk query SQL serverless langsung di S3).' },
      { en: 'Amazon SQS FIFO and Amazon ElastiCache.', id: 'Amazon SQS FIFO dan Amazon ElastiCache.' },
      { en: 'AWS Snowball Edge and Amazon Glacier Deep Archive.', id: 'AWS Snowball Edge dan Amazon Glacier Deep Archive.' }
    ],
    answer: 1,
    why: {
      en: 'Amazon Data Firehose is a fully managed, serverless streaming delivery service that buffers, compresses, converts formats (such as Parquet), and writes directly to S3. Amazon Athena runs pay-per-query serverless SQL directly over those S3 log files with zero cluster management.',
      id: 'Amazon Data Firehose secara serverless mengalirkan, mengompresi, dan mengonversi log (seperti Parquet) langsung ke S3. Amazon Athena lalu menjalankan query SQL serverless bayar-per-query langsung di atas file S3 tanpa mengelola cluster.'
    },
    wrong: [
      { en: 'Self-managed Logstash on EC2 and loading logs into RDS adds heavy server and database management overhead.', id: 'Mengelola Logstash sendiri di EC2 dan memasukkan log ke RDS menambah beban manajemen server dan DB.' },
      { en: '', id: '' },
      { en: 'SQS buffers messages and ElastiCache is an in-memory cache; neither streams Parquet to S3 nor executes SQL over S3.', id: 'SQS adalah antrean pesan dan ElastiCache adalah cache; keduanya tidak mengonversi Parquet ke S3 atau query SQL di S3.' },
      { en: 'Snowball Edge is a physical offline device and Glacier Deep Archive is cold archival storage, not near-real-time SQL log analytics.', id: 'Snowball Edge adalah perangkat fisik offline dan Glacier Deep Archive untuk arsip dingin, bukan analitik SQL near real-time.' }
    ],
    keywords: [
      ['stream high-volume application and CloudWatch logs in near real time into Amazon S3', 'streaming log serverless ke S3', 'Amazon Data Firehose'],
      ['ad-hoc SQL queries on those S3 files without provisioning or managing any servers', 'SQL serverless langsung di S3', 'Amazon Athena']
    ],
    tip: {
      en: 'Serverless log streaming to S3 + ad-hoc SQL on S3 → Amazon Data Firehose + Amazon Athena',
      id: 'Streaming log serverless ke S3 + query SQL di S3 → Amazon Data Firehose + Amazon Athena'
    }
  },
  {
    id: 'soa-d3-25',
    domain: 3,
    task: '3.2',
    q: {
      en: 'An order-fulfillment backend sends synchronous HTTP requests from its frontend API directly to a legacy PDF-generation worker fleet. During promotional bursts, the worker fleet is overwhelmed and incoming customer orders fail with HTTP 504 timeouts. How should the CloudOps engineer decouple the tiers so zero orders are dropped and workers scale smoothly?',
      id: 'Backend pemrosesan pesanan mengirim request HTTP sinkron dari API frontend langsung ke armada worker pembuat PDF legacy. Saat lonjakan promo, armada worker kewalahan dan pesanan pelanggan gagal dengan timeout HTTP 504. Bagaimana CloudOps engineer memisahkan (decouple) kedua lapisan agar nol pesanan hilang dan worker bisa menskalakan beban dengan mulus?'
    },
    options: [
      { en: 'Increase the ALB idle timeout to 1 hour.', id: 'Naikkan idle timeout ALB menjadi 1 jam.' },
      { en: 'Replace the worker EC2 instances with Amazon S3 Lifecycle rules.', id: 'Ganti instance worker EC2 dengan aturan Amazon S3 Lifecycle.' },
      { en: 'Insert an Amazon SQS queue between the frontend API and the worker fleet, and scale the worker Auto Scaling group based on the SQS ApproximateNumberOfMessagesVisible metric.', id: 'Sisipkan antrean Amazon SQS di antara API frontend dan armada worker, lalu skalakan Auto Scaling group worker berdasarkan metrik SQS ApproximateNumberOfMessagesVisible.' },
      { en: 'Route frontend traffic directly through AWS Direct Connect.', id: 'Rutekan traffic frontend langsung melalui AWS Direct Connect.' }
    ],
    answer: 2,
    why: {
      en: 'Amazon SQS buffers bursty order requests durably so the frontend responds quickly without dropping orders during spikes, while scaling the worker ASG on ApproximateNumberOfMessagesVisible (backlog per instance) lets workers drain the queue smoothly.',
      id: 'Amazon SQS menampung lonjakan pesanan secara durable agar frontend langsung merespons tanpa kehilangan order, sementara Auto Scaling worker berdasarkan metrik panjang antrean (ApproximateNumberOfMessagesVisible) memproses beban secara stabil.'
    },
    wrong: [
      { en: 'Raising ALB timeout still leaves synchronous connections blocked and does not buffer sudden bursts.', id: 'Menaikkan timeout ALB tetap membiarkan koneksi sinkron menumpuk dan tidak menampung lonjakan.' },
      { en: 'S3 Lifecycle rules transition storage classes; they cannot generate PDFs.', id: 'S3 Lifecycle mengatur transisi kelas storage, bukan membuat PDF.' },
      { en: '', id: '' },
      { en: 'Direct Connect connects on-premises networks to AWS and does not decouple internal APIs from worker fleets.', id: 'Direct Connect menghubungkan on-premises ke AWS, bukan memisahkan API dari armada worker.' }
    ],
    keywords: [
      ['worker fleet is overwhelmed and incoming customer orders fail', 'beban meledak saat sinkron', 'Decouple pakai antrean Amazon SQS'],
      ['zero orders are dropped and workers scale smoothly', 'buffer pesan + auto scaling worker', 'SQS + ASG berdasarkan panjang antrean']
    ],
    tip: {
      en: 'Decouple spiky producer from slower workers + queue-based scaling → Amazon SQS + ASG',
      id: 'Pisahkan lonjakan request dari worker lambat + scaling antrean → Amazon SQS + ASG'
    }
  },
  {
    id: 'soa-d3-26',
    domain: 3,
    task: '3.2',
    q: {
      en: 'An e-commerce operations team wants to send high-volume transactional order confirmation emails with custom HTML branding, DKIM/SPF domain verification, and automated bounce/complaint tracking routed to Amazon SNS. Which AWS service is designed specifically for this?',
      id: 'Tim operasi e-commerce ingin mengirim email konfirmasi pesanan transaksional bervolume tinggi dengan branding HTML kustom, verifikasi domain DKIM/SPF, serta pelacakan bounce/complaint otomatis yang diteruskan ke Amazon SNS. Layanan AWS mana yang dirancang khusus untuk ini?'
    },
    options: [
      { en: 'Amazon SNS email subscriptions alone.', id: 'Langganan email Amazon SNS saja.' },
      { en: 'Amazon SQS standard queues.', id: 'Antrean standar Amazon SQS.' },
      { en: 'AWS User Notifications.', id: 'AWS User Notifications.' },
      { en: 'Amazon Simple Email Service (Amazon SES).', id: 'Amazon Simple Email Service (Amazon SES).' }
    ],
    answer: 3,
    why: {
      en: 'Amazon SES is AWS managed email platform built for high-volume transactional and marketing email with custom HTML templates, DKIM/SPF authentication, reputation metrics, and SNS notifications for bounces and complaints.',
      id: 'Amazon SES adalah layanan email terkelola AWS untuk pengiriman email transaksional bervolume tinggi dengan template HTML kustom, autentikasi DKIM/SPF, serta pelaporan bounce/complaint ke SNS.'
    },
    wrong: [
      { en: 'Amazon SNS sends plain-text operational alerts to confirmed subscribers and does not support rich customer HTML branding or DKIM/SPF transactional delivery.', id: 'Amazon SNS hanya mengirim alert teks polos ke subscriber yang sudah konfirmasi, bukan email HTML pelanggan dengan DKIM/SPF.' },
      { en: 'Amazon SQS is an application message queue and cannot send emails to customers.', id: 'Amazon SQS adalah antrean pesan aplikasi dan tidak mengirim email ke pelanggan.' },
      { en: 'AWS User Notifications aggregates internal AWS operational event alerts, not customer-facing transactional emails.', id: 'AWS User Notifications untuk alert operasional AWS internal, bukan email transaksional pelanggan.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['transactional order confirmation emails with custom HTML branding', 'email transaksional HTML pelanggan', 'Amazon SES'],
      ['DKIM/SPF domain verification, and automated bounce/complaint tracking', 'DKIM/SPF + bounce/complaint', 'Fitur khusus Amazon SES']
    ],
    tip: {
      en: 'Custom HTML transactional emails with DKIM/SPF & bounce tracking → Amazon SES (not SNS)',
      id: 'Email transaksional HTML + DKIM/SPF + lacak bounce → Amazon SES (bukan SNS)'
    }
  },
  {
    id: 'soa-d3-27',
    domain: 3,
    task: '3.2',
    q: {
      en: 'An operations team wants to standardize how daily operational events—such as an EBS volume filling up, a GuardDuty alert, or a failed batch job—trigger automated runbooks across services while minimizing brittle custom polling scripts. Which architectural pattern represents AWS event-driven automation best practice?',
      id: 'Tim operasi ingin menstandarkan bagaimana event operasional harian—seperti volume EBS hampir penuh, alert GuardDuty, atau batch job gagal—memicu runbook otomatis lintas layanan sembari menghindari skrip polling kustom yang rapuh. Pola arsitektur mana yang mewakili best practice otomasi event-driven di AWS?'
    },
    options: [
      { en: 'Route service events through Amazon EventBridge rules to invoke AWS Systems Manager Automation runbooks, AWS Lambda functions, or AWS Step Functions workflows automatically.', id: 'Rutekan event layanan melalui aturan Amazon EventBridge untuk memanggil AWS Systems Manager Automation runbooks, fungsi AWS Lambda, atau workflow AWS Step Functions secara otomatis.' },
      { en: 'Have an EC2 instance SSH into every server every minute to check disk usage and log files.', id: 'Gunakan satu EC2 untuk SSH masuk ke setiap server tiap menit demi mengecek disk dan log.' },
      { en: 'Export all metrics to spreadsheets weekly and assign manual tickets.', id: 'Ekspor semua metrik ke spreadsheet tiap minggu lalu buat tiket manual.' },
      { en: 'Disable all alarms and rely on customer support calls to detect outages.', id: 'Matikan semua alarm dan andalkan laporan pelanggan untuk mendeteksi gangguan.' }
    ],
    answer: 0,
    why: {
      en: 'Event-driven automation on AWS uses Amazon EventBridge as the central event router connecting AWS service state changes and alarms directly to serverless targets—Systems Manager Automation runbooks, Lambda, and Step Functions—eliminating manual polling and shrinking MTTR.',
      id: 'Otomasi event-driven di AWS menjadikan Amazon EventBridge sebagai router event pusat yang langsung memicu SSM Automation runbook, Lambda, atau Step Functions tanpa polling manual.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'Minute-by-minute SSH polling is insecure, brittle, and does not scale.', id: 'Polling SSH tiap menit tidak aman, rapuh, dan tidak bisa diskalakan.' },
      { en: 'Weekly manual spreadsheets introduce massive delay and operational toil.', id: 'Spreadsheet mingguan manual sangat lambat dan penuh kerja manual.' },
      { en: 'Waiting for customer complaints breaks operational excellence and reliability.', id: 'Menunggu komplain pelanggan melanggar prinsip operational excellence dan reliabilitas.' }
    ],
    keywords: [
      ['trigger automated runbooks across services', 'picu runbook otomatis dari event', 'Amazon EventBridge → SSM Automation / Lambda / Step Functions'],
      ['minimizing brittle custom polling scripts', 'event-driven tanpa polling', 'EventBridge event bus']
    ],
    tip: {
      en: 'Central AWS event-driven ops automation hub → Amazon EventBridge → SSM Automation / Lambda / Step Functions',
      id: 'Pusat otomasi operasional event-driven → Amazon EventBridge → SSM Automation / Lambda / Step Functions'
    }
  },

  // ===================== DOMAIN 4: Security and Compliance (21 questions) =====================
  {
    id: 'soa-d4-01',
    domain: 4,
    task: '4.1',
    q: {
      en: 'An organization attaches an AWS Organizations Service Control Policy (SCP) to the Production OU that allows s3:* and ec2:*. A developer IAM user inside a member account in that OU has no IAM policies attached, yet the team expects the developer to access S3 because of the SCP. Meanwhile, the security team also expects a Deny SCP on the Root OU to restrict the AWS Organizations management account. Which statement accurately describes how SCPs work?',
      id: 'Sebuah organisasi memasang Service Control Policy (SCP) AWS Organizations pada Production OU yang mengizinkan s3:* dan ec2:*. Seorang IAM user developer di dalam member account pada OU tersebut tidak memiliki IAM policy apa pun, namun tim berharap developer bisa mengakses S3 karena SCP tadi. Di sisi lain, tim keamanan berharap SCP Deny pada Root OU membatasi management account AWS Organizations. Pernyataan mana yang akurat tentang cara kerja SCP?'
    },
    options: [
      { en: 'SCPs automatically grant permissions to all IAM users in member accounts and also restrict the management account.', id: 'SCP otomatis memberi izin ke semua IAM user di member account dan juga membatasi management account.' },
      { en: 'SCPs never grant permissions on their own (they only set maximum permission boundaries; IAM policies must still grant access), and SCPs do NOT affect users or roles in the management account.', id: 'SCP tidak pernah memberikan izin secara mandiri (hanya menetapkan batas maksimum; IAM policy tetap harus memberi izin), dan SCP TIDAK memengaruhi user atau role di management account.' },
      { en: 'SCPs grant permissions only to IAM roles, not IAM users, and apply strictly to the management account.', id: 'SCP hanya memberi izin ke IAM role (bukan IAM user) dan hanya berlaku pada management account.' },
      { en: 'SCPs override Explicit Deny statements in IAM policies inside member accounts.', id: 'SCP mengalahkan pernyataan Explicit Deny pada IAM policy di member account.' }
    ],
    answer: 1,
    why: {
      en: 'Two foundational rules of AWS Organizations SCPs: (1) SCPs NEVER grant permissions—they only define the maximum available permissions, so an identity still needs an Allow from an IAM or resource policy; and (2) SCPs NEVER apply to the management account (nor to service-linked roles).',
      id: 'Dua aturan wajib SCP di AWS Organizations: (1) SCP TIDAK PERNAH memberi izin—hanya membatasi izin maksimum sehingga user tetap butuh Allow dari IAM policy; dan (2) SCP TIDAK berlaku pada management account.'
    },
    wrong: [
      { en: 'Both claims are false: SCPs neither grant permissions nor restrict the management account.', id: 'Kedua pernyataan salah: SCP tidak memberi izin dan tidak membatasi management account.' },
      { en: '', id: '' },
      { en: 'SCPs never grant permissions to roles or users, and they never restrict the management account.', id: 'SCP tidak pernah memberi izin kepada role/user dan tidak berlaku pada management account.' },
      { en: 'An Explicit Deny in either an SCP or an IAM policy always wins.', id: 'Explicit Deny baik di SCP maupun di IAM policy selalu menang.' }
    ],
    keywords: [
      ['Service Control Policy (SCP)', 'guardrail AWS Organizations', 'SCP tidak pernah memberi izin (hanya batas maksimum)'],
      ['restrict the AWS Organizations management account', 'pengaruh SCP ke management account', 'SCP TIDAK berlaku di management account']
    ],
    tip: {
      en: 'SCP rules: NEVER grants permissions + NEVER affects the management account',
      id: 'Aturan wajib SCP: TIDAK pernah memberi izin + TIDAK berlaku untuk management account'
    }
  },
  {
    id: 'soa-d4-02',
    domain: 4,
    task: '4.1',
    q: {
      en: 'A security audit discovers that an S3 bucket and an IAM role in a production account were accidentally configured to allow access from an external AWS account outside the company. The CloudOps team wants a continuous, automated AWS service that analyzes resource-based policies (S3, IAM roles, KMS, SQS, Lambda) to flag unintended external or public access AND identify unused IAM permissions. Which tool should they enable?',
      id: 'Audit keamanan menemukan sebuah bucket S3 dan IAM role di akun produksi tidak sengaja mengizinkan akses dari akun AWS eksternal di luar perusahaan. Tim CloudOps menginginkan layanan AWS otomatis berkelanjutan yang menganalisis resource-based policies (S3, IAM role, KMS, SQS, Lambda) untuk mendeteksi akses eksternal/publik tak disengaja SEKALIGUS mengidentifikasi izin IAM tak terpakai. Alat mana yang harus diaktifkan?'
    },
    options: [
      { en: 'AWS Certificate Manager (ACM).', id: 'AWS Certificate Manager (ACM).' },
      { en: 'Amazon VPC Flow Logs.', id: 'Amazon VPC Flow Logs.' },
      { en: 'AWS IAM Access Analyzer (external access and unused access analyzers).', id: 'AWS IAM Access Analyzer (analyzer akses eksternal dan akses tak terpakai).' },
      { en: 'AWS Compute Optimizer.', id: 'AWS Compute Optimizer.' }
    ],
    answer: 2,
    why: {
      en: 'IAM Access Analyzer uses automated reasoning to continuously inspect resource-based policies across S3, IAM roles, KMS, SQS, Secrets Manager, and Lambda to detect unintended public/external sharing, and also identifies unused IAM roles, users, and permissions for least-privilege cleanup.',
      id: 'IAM Access Analyzer menganalisis resource-based policy secara berkelanjutan untuk mendeteksi akses eksternal/publik yang tidak diinginkan pada S3, IAM role, KMS, SQS, dan Lambda, serta menemukan izin/role yang tidak terpakai demi prinsip least privilege.'
    },
    wrong: [
      { en: 'ACM provisions and renews TLS/SSL certificates, not IAM/resource policy external access auditing.', id: 'ACM mengelola sertifikat TLS/SSL, bukan audit akses eksternal policy IAM/resource.' },
      { en: 'VPC Flow Logs capture IP traffic metadata, not S3 bucket or IAM role trust policies.', id: 'VPC Flow Logs mencatat metadata trafik IP, bukan policy bucket S3 atau trust policy IAM role.' },
      { en: '', id: '' },
      { en: 'Compute Optimizer recommends compute/storage rightsizing, not IAM access auditing.', id: 'Compute Optimizer untuk rightsizing compute/storage, bukan audit akses IAM.' }
    ],
    keywords: [
      ['unintended external or public access', 'resource dibagikan ke luar/publik', 'IAM Access Analyzer (external access)'],
      ['identify unused IAM permissions', 'izin IAM tak terpakai', 'IAM Access Analyzer (unused access)']
    ],
    tip: {
      en: 'Find unintended external/public resource policies + unused IAM permissions → IAM Access Analyzer',
      id: 'Deteksi akses eksternal/publik tak sengaja + izin IAM tak terpakai → IAM Access Analyzer'
    }
  },
  {
    id: 'soa-d4-03',
    domain: 4,
    task: '4.1',
    q: {
      en: 'A CloudOps engineer writes a complex IAM policy with multiple Allow, Deny, and Condition blocks before assigning it to a production CI/CD role. The engineer wants to verify whether specific API actions (such as s3:PutObject and rds:DeleteDBInstance) will be allowed or denied—and see exactly which policy statement caused a deny—without making real API calls against production resources. Which tool should the engineer use?',
      id: 'Seorang CloudOps engineer menulis IAM policy kompleks dengan banyak blok Allow, Deny, dan Condition sebelum memasangnya ke role CI/CD produksi. Engineer ingin menguji apakah aksi API tertentu (seperti s3:PutObject dan rds:DeleteDBInstance) diizinkan atau ditolak—serta melihat tepat pernyataan policy mana yang menolak—tanpa memanggil API produksi sungguhan. Alat mana yang harus dipakai?'
    },
    options: [
      { en: 'Amazon GuardDuty.', id: 'Amazon GuardDuty.' },
      { en: 'Amazon Macie.', id: 'Amazon Macie.' },
      { en: 'AWS CloudFormation Change Sets.', id: 'AWS CloudFormation Change Sets.' },
      { en: 'AWS IAM Policy Simulator.', id: 'AWS IAM Policy Simulator.' }
    ],
    answer: 3,
    why: {
      en: 'The IAM Policy Simulator safely tests identity-based policies, resource-based policies, permission boundaries, and SCPs against chosen API actions and condition context keys—pinpointing the exact statement that allowed or denied an action without touching live resources.',
      id: 'IAM Policy Simulator menguji kombinasi IAM policy, resource policy, permission boundary, dan SCP terhadap aksi API dan context condition tertentu secara aman—langsung menunjukkan baris pernyataan mana yang menolak atau mengizinkan tanpa menyentuh produksi.'
    },
    wrong: [
      { en: 'GuardDuty detects active security threats from account logs, not pre-deployment IAM policy simulation.', id: 'GuardDuty mendeteksi ancaman keamanan dari log, bukan simulasi IAM policy.' },
      { en: 'Macie discovers PII and sensitive data in S3, not IAM policy debugging.', id: 'Macie menemukan PII di S3, bukan menguji IAM policy.' },
      { en: 'CloudFormation Change Sets preview infrastructure resource changes, not IAM API permission evaluation.', id: 'CloudFormation Change Sets mempratinjau perubahan stack, bukan evaluasi izin API IAM.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['verify whether specific API actions', 'uji izin aksi API tertentu', 'AWS IAM Policy Simulator'],
      ['without making real API calls against production resources', 'simulasi aman tanpa sentuh produksi', 'IAM Policy Simulator tunjukkan statement penyebab deny']
    ],
    tip: {
      en: 'Test/debug which IAM policy statement allows or denies an action safely → IAM Policy Simulator',
      id: 'Uji & debug baris policy IAM mana yang mengizinkan/menolak aksi tanpa sentuh produksi → IAM Policy Simulator'
    }
  },
  {
    id: 'soa-d4-04',
    domain: 4,
    task: '4.1',
    q: {
      en: 'A compliance officer requires that every AWS account in the organization be continuously audited against a standardized bundle of 40 CIS security rules (such as S3 encryption, CloudTrail enabled, and restricted SSH), with automatic remediation actions deployed uniformly across all accounts. Which AWS Config feature packages rules and remediation actions together as a single deployable unit?',
      id: 'Seorang petugas compliance mewajibkan setiap akun AWS di organisasi diaudit berkelanjutan terhadap paket standar berisi 40 aturan keamanan CIS (seperti enkripsi S3, CloudTrail aktif, dan pembatasan SSH), lengkap dengan aksi remediasi otomatis yang di-deploy seragam ke semua akun. Fitur AWS Config mana yang membungkus kumpulan aturan dan aksi remediasi dalam satu unit deploy?'
    },
    options: [
      { en: 'AWS Config Conformance Packs (deployed across AWS Organizations).', id: 'AWS Config Conformance Packs (di-deploy lintas AWS Organizations).' },
      { en: 'AWS Artifact Agreements.', id: 'AWS Artifact Agreements.' },
      { en: 'Amazon CloudWatch Composite Alarms.', id: 'Amazon CloudWatch Composite Alarms.' },
      { en: 'AWS Backup Vault Lock.', id: 'AWS Backup Vault Lock.' }
    ],
    answer: 0,
    why: {
      en: 'AWS Config Conformance Packs bundle a collection of AWS Config rules and remediation actions into a single YAML template that can be deployed and managed uniformly across an account or an entire AWS Organization.',
      id: 'AWS Config Conformance Packs membungkus kumpulan aturan AWS Config beserta aksi remediasinya ke dalam satu template YAML yang bisa di-deploy seragam di satu akun maupun seluruh AWS Organizations.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'AWS Artifact provides AWS compliance reports (SOC/ISO) and agreements (BAA); it does not enforce customer Config rules or remediations.', id: 'AWS Artifact untuk mengunduh laporan compliance AWS dan perjanjian, bukan menegakkan aturan Config.' },
      { en: 'CloudWatch Composite Alarms aggregate metric alarms and do not evaluate CIS resource compliance bundles.', id: 'CloudWatch Composite Alarms menggabungkan alarm metrik, bukan mengevaluasi paket compliance CIS.' },
      { en: 'AWS Backup Vault Lock enforces WORM immutability on backups, not CIS Config rule bundles.', id: 'AWS Backup Vault Lock mengunci backup agar WORM, bukan paket aturan AWS Config.' }
    ],
    keywords: [
      ['standardized bundle of 40 CIS security rules', 'paket kumpulan aturan kepatuhan', 'AWS Config Conformance Packs'],
      ['automatic remediation actions deployed uniformly across all accounts', 'aturan + remediasi lintas organisasi', 'Organization Conformance Packs']
    ],
    tip: {
      en: 'Bundle of AWS Config compliance rules + remediation deployed across accounts → AWS Config Conformance Packs',
      id: 'Paket kumpulan aturan kepatuhan AWS Config + remediasi lintas akun → AWS Config Conformance Packs'
    }
  },
  {
    id: 'soa-d4-05',
    domain: 4,
    task: '4.1',
    q: {
      en: 'A company with 30 AWS accounts and 400 employees currently creates individual IAM users with long-lived passwords and access keys in every account. Onboarding and offboarding engineers is slow and error-prone. The company already uses an external corporate SAML 2.0 identity provider (IdP). What is the MOST operationally efficient and secure way to manage workforce access across all 30 accounts?',
      id: 'Sebuah perusahaan dengan 30 akun AWS dan 400 karyawan saat ini membuat IAM user individu dengan password dan access key jangka panjang di setiap akun. Onboarding dan offboarding engineer lambat serta rawan salah. Perusahaan sudah memakai corporate identity provider (IdP) SAML 2.0 eksternal. Cara mana yang PALING efisien dan aman untuk mengelola akses karyawan di seluruh 30 akun?'
    },
    options: [
      { en: 'Share one root account email and password across all 400 employees.', id: 'Bagikan satu email dan password akun root ke seluruh 400 karyawan.' },
      { en: 'Enable AWS IAM Identity Center integrated with AWS Organizations, federate it with the corporate SAML 2.0 IdP, and assign temporary-credential Permission Sets to groups across accounts.', id: 'Aktifkan AWS IAM Identity Center yang terintegrasi dengan AWS Organizations, federasikan dengan IdP SAML 2.0 perusahaan, lalu tetapkan Permission Sets berkredensial sementara ke grup lintas akun.' },
      { en: 'Write a Lambda script to sync IAM user passwords across all 30 accounts every hour.', id: 'Tulis skrip Lambda untuk menyinkronkan password IAM user ke 30 akun setiap jam.' },
      { en: 'Use Amazon Cognito User Pools to manage AWS Management Console administrator logins.', id: 'Gunakan Amazon Cognito User Pools untuk mengelola login admin AWS Management Console.' }
    ],
    answer: 1,
    why: {
      en: 'AWS IAM Identity Center is AWS recommended centralized SSO service for workforce access across AWS Organizations. Federating with the corporate SAML 2.0 IdP eliminates long-lived IAM users/keys, issues short-lived temporary credentials via Permission Sets, and makes offboarding instant when disabled in the IdP.',
      id: 'AWS IAM Identity Center adalah layanan SSO terpusat rekomendasi AWS untuk akses karyawan lintas AWS Organizations. Federasi dengan IdP SAML 2.0 menghilangkan IAM user/access key permanen, memberi kredensial sementara lewat Permission Sets, dan membuat offboarding langsung efektif.'
    },
    wrong: [
      { en: 'Sharing root credentials is one of the worst possible security violations in AWS.', id: 'Berbagi kredensial root adalah pelanggaran keamanan paling fatal di AWS.' },
      { en: '', id: '' },
      { en: 'Syncing static IAM user passwords across 30 accounts still relies on long-lived credentials and adds maintenance toil.', id: 'Menyinkronkan password IAM user statis masih menyimpan kredensial permanen dan merepotkan.' },
      { en: 'Amazon Cognito authenticates end users of customer-facing web/mobile apps, not AWS Organizations workforce console SSO.', id: 'Amazon Cognito untuk autentikasi pengguna akhir aplikasi web/mobile, bukan SSO tenaga kerja ke konsol AWS.' }
    ],
    keywords: [
      ['30 AWS accounts and 400 employees', 'akses tenaga kerja multi-akun', 'AWS IAM Identity Center (SSO)'],
      ['corporate SAML 2.0 identity provider', 'federasi identitas korporat', 'Federasi IdP ke IAM Identity Center + Permission Sets']
    ],
    tip: {
      en: 'Centralized multi-account workforce SSO + corporate SAML/OIDC IdP → AWS IAM Identity Center',
      id: 'SSO tenaga kerja terpusat lintas banyak akun + IdP korporat → AWS IAM Identity Center'
    }
  },
  {
    id: 'soa-d4-06',
    domain: 4,
    task: '4.1',
    q: {
      en: 'A security requirement states that all objects in an Amazon S3 bucket must only be accessed over HTTPS (TLS)—any unencrypted HTTP request must be blocked—and only principals belonging to the company AWS Organization (o-1234567890) may read objects. Which S3 bucket policy conditions enforce BOTH rules?',
      id: 'Persyaratan keamanan mewajibkan seluruh objek di bucket Amazon S3 hanya boleh diakses lewat HTTPS (TLS)—setiap request HTTP tanpa enkripsi harus ditolak—dan hanya principal dari AWS Organization perusahaan (o-1234567890) yang boleh membaca objek. Kondisi S3 bucket policy mana yang menegakkan KEDUA aturan tersebut?'
    },
    options: [
      { en: 'Allow all principals and rely solely on default S3 bucket encryption.', id: 'Izinkan semua principal dan andalkan enkripsi bucket S3 default saja.' },
      { en: 'Use an NACL rule on the S3 bucket to block port 80.', id: 'Gunakan aturan NACL pada bucket S3 untuk memblokir port 80.' },
      { en: 'Add an Explicit Deny statement with Condition Bool: { "aws:SecureTransport": "false" } to block HTTP, and restrict reads using Condition StringEquals: { "aws:PrincipalOrgID": "o-1234567890" }.', id: 'Tambahkan pernyataan Explicit Deny dengan Condition Bool: { "aws:SecureTransport": "false" } untuk memblokir HTTP, serta batasi baca dengan Condition StringEquals: { "aws:PrincipalOrgID": "o-1234567890" }.' },
      { en: 'Set an IAM password policy requiring 16-character passwords.', id: 'Atur IAM password policy yang mewajibkan password 16 karakter.' }
    ],
    answer: 2,
    why: {
      en: 'Denying any request where aws:SecureTransport is false strictly enforces encryption in transit (HTTPS/TLS) on S3, and conditioning access on aws:PrincipalOrgID cleanly restricts access to principals inside your AWS Organization without maintaining a growing list of account IDs.',
      id: 'Menolak request saat aws:SecureTransport bernilai false menegakkan HTTPS (TLS) pada S3, dan condition aws:PrincipalOrgID membatasi akses hanya bagi akun di dalam AWS Organization tanpa perlu mendaftar ID akun satu per satu.'
    },
    wrong: [
      { en: 'Default S3 encryption encrypts data at rest, not in transit, and does not restrict access to your AWS Organization.', id: 'Enkripsi default S3 hanya enkripsi at rest, bukan memaksa HTTPS atau membatasi Organization.' },
      { en: 'Network ACLs apply to VPC subnets, not directly to Amazon S3 buckets.', id: 'NACL berlaku di subnet VPC, tidak bisa dipasang langsung ke bucket S3.' },
      { en: '', id: '' },
      { en: 'IAM password policies apply to IAM user console sign-in passwords, not S3 TLS or Organization access.', id: 'IAM password policy hanya mengatur kekuatan password login user, bukan HTTPS S3 atau pembatasan Org.' }
    ],
    keywords: [
      ['only be accessed over HTTPS (TLS)', 'wajib HTTPS / blokir HTTP', 'Condition aws:SecureTransport = false (Explicit Deny)'],
      ['principals belonging to the company AWS Organization', 'batasi ke satu Organization', 'Condition aws:PrincipalOrgID']
    ],
    tip: {
      en: 'Force S3 HTTPS → Deny aws:SecureTransport=false; restrict to your Org → aws:PrincipalOrgID',
      id: 'Wajibkan HTTPS di S3 → Deny aws:SecureTransport=false; batasi ke Org → aws:PrincipalOrgID'
    }
  },
  {
    id: 'soa-d4-07',
    domain: 4,
    task: '4.1',
    q: {
      en: 'Due to data residency laws, a European company must prevent developers in all member accounts of an AWS Organizations OU from launching EC2 instances or creating S3 buckets outside eu-central-1 and eu-west-1, while still allowing global services like IAM, CloudFront, Route 53, and Support to function normally. What is the BEST way to enforce this?',
      id: 'Karena aturan residensi data, perusahaan Eropa harus mencegah developer di seluruh member account dalam satu OU AWS Organizations membuat EC2 atau S3 di luar eu-central-1 dan eu-west-1, sementara layanan global seperti IAM, CloudFront, Route 53, dan Support tetap berjalan normal. Cara TERBAIK untuk menegakkannya?'
    },
    options: [
      { en: 'Manually email developers every week asking them not to use other Regions.', id: 'Kirim email manual ke developer tiap minggu agar tidak memakai Region lain.' },
      { en: 'Create a Security Group in every VPC blocking non-EU IP addresses.', id: 'Buat Security Group di tiap VPC untuk memblokir alamat IP non-EU.' },
      { en: 'Enable Amazon GuardDuty in us-east-1 only.', id: 'Aktifkan Amazon GuardDuty hanya di us-east-1.' },
      { en: 'Attach an AWS Organizations Service Control Policy (SCP) using Effect: Deny, NotAction for global services (IAM, CloudFront, Route 53, Support, etc.), and Condition StringNotEquals: { "aws:RequestedRegion": ["eu-central-1", "eu-west-1"] }.', id: 'Pasang Service Control Policy (SCP) AWS Organizations dengan Effect: Deny, NotAction untuk layanan global (IAM, CloudFront, Route 53, Support, dll.), dan Condition StringNotEquals: { "aws:RequestedRegion": ["eu-central-1", "eu-west-1"] }.' }
    ],
    answer: 3,
    why: {
      en: 'An SCP denying actions when aws:RequestedRegion is not in the approved EU list—while exempting global control-plane services via NotAction—prevents resource creation outside approved Regions preventatively across the entire OU.',
      id: 'SCP dengan Effect: Deny pada condition StringNotEquals: aws:RequestedRegion (sambil mengecualikan layanan global lewat NotAction) mencegah pembuatan resource di luar Region yang diizinkan secara preventif di seluruh OU.'
    },
    wrong: [
      { en: 'Email reminders do not provide technical preventative enforcement.', id: 'Imbauan email tidak memberi penegakan teknis secara preventif.' },
      { en: 'Security Groups filter VPC network traffic and cannot stop IAM users from launching resources in another AWS Region.', id: 'Security Group memfilter trafik VPC, tidak mencegah pembuatan resource di Region lain.' },
      { en: 'GuardDuty detects threats; it does not prevent resource provisioning in unauthorized Regions.', id: 'GuardDuty mendeteksi ancaman, tidak memblokir pembuatan resource di Region terlarang.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['prevent developers in all member accounts of an AWS Organizations OU', 'pencegahan lintas OU', 'Service Control Policy (SCP)'],
      ['outside eu-central-1 and eu-west-1, while still allowing global services', 'batasi Region + kecualikan layanan global', 'SCP Deny + NotAction + aws:RequestedRegion']
    ],
    tip: {
      en: 'Restrict AWS Regions across an Org OU without breaking global services → SCP Deny + NotAction + aws:RequestedRegion',
      id: 'Batasi Region di OU tanpa mematikan layanan global → SCP Deny + NotAction + aws:RequestedRegion'
    }
  },
  {
    id: 'soa-d4-08',
    domain: 4,
    task: '4.1',
    q: {
      en: 'An AWS Trusted Advisor security check flags that an IAM user access key was exposed publicly and that several EC2 security groups allow unrestricted access (0.0.0.0/0) on database port 3306. The CloudOps team wants future Trusted Advisor security check failures to automatically alert security engineers and trigger remediation workflows. How should they wire this up?',
      id: 'Pemeriksaan keamanan AWS Trusted Advisor menandai adanya IAM access key terekspos publik dan beberapa security group EC2 membuka port database 3306 ke 0.0.0.0/0. Tim CloudOps ingin temuan keamanan Trusted Advisor di masa depan otomatis mengirim alert ke tim keamanan dan memicu workflow remediasi. Bagaimana cara merangkainya?'
    },
    options: [
      { en: 'Create an Amazon EventBridge rule matching AWS Trusted Advisor Check Item Refresh Notification events (status WARN/ERROR) and route them to Amazon SNS and AWS Lambda / Systems Manager Automation runbooks.', id: 'Buat rule Amazon EventBridge yang menangkap event AWS Trusted Advisor Check Item Refresh Notification (status WARN/ERROR) lalu rutekan ke Amazon SNS dan AWS Lambda / Systems Manager Automation runbooks.' },
      { en: 'Configure Trusted Advisor to SSH into EC2 instances directly.', id: 'Konfigurasikan Trusted Advisor agar langsung SSH ke instance EC2.' },
      { en: 'Use Amazon S3 Transfer Acceleration to push Trusted Advisor checks to CloudFormation.', id: 'Gunakan Amazon S3 Transfer Acceleration untuk mendorong cek Trusted Advisor ke CloudFormation.' },
      { en: 'Disable Trusted Advisor security checks so warnings no longer appear.', id: 'Matikan pemeriksaan keamanan Trusted Advisor agar peringatan tidak muncul lagi.' }
    ],
    answer: 0,
    why: {
      en: 'AWS Trusted Advisor emits state-change events (Trusted Advisor Check Item Refresh Notification) directly to Amazon EventBridge, which can immediately notify operators via SNS and invoke Lambda or SSM Automation runbooks to revoke exposed keys or close risky security group ports.',
      id: 'AWS Trusted Advisor mengirim event perubahan status langsung ke Amazon EventBridge, yang bisa langsung memberi tahu tim via SNS serta menjalankan Lambda atau SSM Automation runbook untuk remediasi otomatis.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'Trusted Advisor cannot SSH into EC2 instances or modify security groups by itself.', id: 'Trusted Advisor tidak bisa SSH ke EC2 atau mengubah security group sendiri.' },
      { en: 'S3 Transfer Acceleration speeds up S3 uploads and has no integration with Trusted Advisor remediation.', id: 'S3 Transfer Acceleration untuk mempercepat upload S3, tidak terkait remediasi Trusted Advisor.' },
      { en: 'Silencing security checks hides critical vulnerabilities instead of remediating them.', id: 'Mematikan cek keamanan hanya menyembunyikan celah berbahaya tanpa memperbaikinya.' }
    ],
    keywords: [
      ['AWS Trusted Advisor security check flags', 'temuan keamanan Trusted Advisor', 'EventBridge menangkap Trusted Advisor Refresh Notification'],
      ['automatically alert security engineers and trigger remediation', 'alert + remediasi otomatis', 'EventBridge → SNS + Lambda / SSM Automation']
    ],
    tip: {
      en: 'Automate remediation for Trusted Advisor security checks → EventBridge → SNS + Lambda / SSM Automation',
      id: 'Otomatisasi remediasi temuan Trusted Advisor → EventBridge → SNS + Lambda / SSM Automation'
    }
  },
  {
    id: 'soa-d4-09',
    domain: 4,
    task: '4.1',
    q: {
      en: 'An EC2 instance running a batch processor needs to read objects from an Amazon S3 bucket. Previously, a developer stored an IAM user access key and secret key in /etc/environment on the EC2 instance, which failed a security audit. What is the BEST remediation?',
      id: 'Sebuah instance EC2 yang menjalankan pemroses batch perlu membaca objek dari bucket Amazon S3. Sebelumnya, developer menyimpan IAM user access key dan secret key di /etc/environment pada EC2 tersebut, yang tidak lolos audit keamanan. Apa perbaikan TERBAIK?'
    },
    options: [
      { en: 'Move the IAM user access key from /etc/environment into a hidden file in /root/.aws/credentials.', id: 'Pindahkan IAM user access key dari /etc/environment ke file tersembunyi /root/.aws/credentials.' },
      { en: 'Attach a least-privilege IAM Role (via an EC2 Instance Profile) to the EC2 instance so the AWS SDK retrieves short-lived temporary credentials automatically, and deactivate/delete the static IAM access keys.', id: 'Pasang IAM Role berprinsip least privilege (lewat EC2 Instance Profile) ke EC2 agar AWS SDK otomatis mengambil kredensial sementara jangka pendek, lalu nonaktifkan/hapus static IAM access keys tersebut.' },
      { en: 'Make the S3 bucket publicly readable so no IAM credentials are needed.', id: 'Ubah bucket S3 menjadi dapat dibaca publik agar tidak perlu kredensial IAM.' },
      { en: 'Encode the IAM access keys in Base64 inside the EC2 User Data script.', id: 'Encode IAM access keys dalam Base64 di dalam skrip EC2 User Data.' }
    ],
    answer: 1,
    why: {
      en: 'Attaching an IAM Role via an EC2 Instance Profile eliminates long-lived static credentials on disk; the AWS SDK fetches automatically rotated temporary STS credentials via IMDSv2, while deleting the leaked static IAM keys removes the risk.',
      id: 'Memasang IAM Role lewat EC2 Instance Profile menghilangkan kredensial statis permanen di disk; AWS SDK otomatis mengambil kredensial STS sementara yang berotasi via IMDSv2, lalu hapus access key statis lama.'
    },
    wrong: [
      { en: 'Moving static IAM access keys to another file on disk still leaves long-lived credentials exposed on the instance.', id: 'Memindahkan access key statis ke file lain tetap meninggalkan kredensial permanen di server.' },
      { en: '', id: '' },
      { en: 'Making a private company S3 bucket public creates a severe data breach.', id: 'Membuka bucket S3 menjadi publik menyebabkan kebocoran data serius.' },
      { en: 'Base64 is trivial encoding, not encryption, and User Data is readable via instance metadata and the console.', id: 'Base64 bukan enkripsi, dan User Data mudah dibaca dari metadata maupun konsol.' }
    ],
    keywords: [
      ['EC2 instance running a batch processor needs to read objects from an Amazon S3 bucket', 'EC2 mengakses S3', 'Gunakan IAM Role (EC2 Instance Profile)'],
      ['stored an IAM user access key and secret key', 'hindari static access key di EC2', 'Ganti ke kredensial sementara IAM Role + hapus key statis']
    ],
    tip: {
      en: 'EC2/Lambda accessing AWS services → ALWAYS use least-privilege IAM Role (never static access keys)',
      id: 'EC2/Lambda akses layanan AWS → SELALU pakai IAM Role least privilege (jangan static access key)'
    }
  },
  {
    id: 'soa-d4-10',
    domain: 4,
    task: '4.1',
    q: {
      en: 'A developer reports receiving an AccessDenied error when trying to start an EC2 instance, even though their IAM group policy allows ec2:RunInstances. The CloudOps engineer needs to investigate the exact API call, error message, principal ARN, and source IP to determine whether an IAM policy, SCP, or permission boundary blocked the call. Which service gives the authoritative API event log to start this audit?',
      id: 'Seorang developer melaporkan error AccessDenied saat mencoba menyalakan instance EC2, padahal kebijakan IAM group-nya mengizinkan ec2:RunInstances. CloudOps engineer perlu memeriksa detail panggilan API, pesan error, principal ARN, dan IP sumber untuk mengetahui apakah IAM policy, SCP, atau permission boundary yang memblokirnya. Layanan mana yang memberi log event API resmi untuk memulai audit ini?'
    },
    options: [
      { en: 'Amazon CloudWatch Container Insights.', id: 'Amazon CloudWatch Container Insights.' },
      { en: 'AWS Cost Explorer.', id: 'AWS Cost Explorer.' },
      { en: 'AWS CloudTrail Event History (or CloudTrail Lake / Athena over CloudTrail logs) paired with IAM Policy Simulator to test the policy evaluation.', id: 'AWS CloudTrail Event History (atau CloudTrail Lake / Athena di atas log CloudTrail) dipasangkan dengan IAM Policy Simulator untuk menguji evaluasi kebijakan.' },
      { en: 'Amazon Route 53 Query Logging.', id: 'Amazon Route 53 Query Logging.' }
    ],
    answer: 2,
    why: {
      en: 'AWS CloudTrail records every AccessDenied management event with exact errorCode, errorMessage (often indicating whether an SCP or explicit deny caused it), userIdentity, and sourceIPAddress, and IAM Policy Simulator confirms the exact policy logic.',
      id: 'AWS CloudTrail mencatat setiap event AccessDenied lengkap dengan errorCode, errorMessage (yang sering menunjukkan keterlibatan SCP atau Explicit Deny), userIdentity, dan sourceIPAddress, lalu IAM Policy Simulator mengonfirmasi evaluasinya.'
    },
    wrong: [
      { en: 'Container Insights monitors ECS/EKS container metrics, not IAM AccessDenied API logs.', id: 'Container Insights memantau metrik container ECS/EKS, bukan log API AccessDenied.' },
      { en: 'Cost Explorer analyzes billing and usage costs, not IAM authorization failures.', id: 'Cost Explorer menganalisis tagihan biaya, bukan kegagalan otorisasi IAM.' },
      { en: '', id: '' },
      { en: 'Route 53 Query Logging captures DNS lookups, not EC2 API AccessDenied errors.', id: 'Route 53 Query Logging mencatat query DNS, bukan error AccessDenied API EC2.' }
    ],
    keywords: [
      ['AccessDenied error', 'investigasi penolakan akses API', 'Cek AWS CloudTrail (errorCode, errorMessage, userIdentity)'],
      ['whether an IAM policy, SCP, or permission boundary blocked', 'uji evaluasi kebijakan', 'Gabungkan CloudTrail + IAM Policy Simulator']
    ],
    tip: {
      en: 'Troubleshoot AccessDenied API calls → CloudTrail (exact caller/errorMessage) + IAM Policy Simulator',
      id: 'Troubleshoot error AccessDenied API → CloudTrail (cek caller & errorMessage) + IAM Policy Simulator'
    }
  },
  {
    id: 'soa-d4-11',
    domain: 4,
    task: '4.1',
    q: {
      en: 'A fast-growing startup wants to establish a secure, compliant multi-account AWS environment (landing zone) with automated Account Factory provisioning, centralized logging/audit accounts, and pre-packaged preventative (SCP) and detective (AWS Config) guardrails—with minimal custom scripting. Which AWS service provides this turnkey governance foundation?',
      id: 'Sebuah startup yang tumbuh cepat ingin membangun lingkungan multi-akun AWS (landing zone) yang aman dan patuh dengan pembuatan akun otomatis (Account Factory), akun log/audit terpusat, serta guardrails preventif (SCP) dan detektif (AWS Config) siap pakai—dengan skrip kustom minimal. Layanan AWS mana yang menyediakan fondasi tata kelola siap pakai ini?'
    },
    options: [
      { en: 'Amazon EC2 Auto Scaling.', id: 'Amazon EC2 Auto Scaling.' },
      { en: 'AWS Direct Connect Gateway.', id: 'AWS Direct Connect Gateway.' },
      { en: 'Amazon S3 Storage Lens.', id: 'Amazon S3 Storage Lens.' },
      { en: 'AWS Control Tower (built on top of AWS Organizations, IAM Identity Center, and AWS Config).', id: 'AWS Control Tower (dibangun di atas AWS Organizations, IAM Identity Center, dan AWS Config).' }
    ],
    answer: 3,
    why: {
      en: 'AWS Control Tower automates setting up a best-practice multi-account landing zone using AWS Organizations, IAM Identity Center, Account Factory, centralized Log Archive & Audit accounts, and out-of-the-box preventative (SCP) and detective (AWS Config) controls.',
      id: 'AWS Control Tower mengotomatisasi pembangunan multi-account landing zone sesuai best practice menggunakan AWS Organizations, IAM Identity Center, Account Factory, akun Log Archive/Audit, serta guardrails preventif (SCP) dan detektif (AWS Config) siap pakai.'
    },
    wrong: [
      { en: 'EC2 Auto Scaling scales EC2 compute fleets, not multi-account landing zones.', id: 'EC2 Auto Scaling untuk menskalakan instance EC2, bukan landing zone multi-akun.' },
      { en: 'Direct Connect Gateway routes hybrid fiber connections across VPCs, not account governance.', id: 'Direct Connect Gateway untuk merutekan koneksi fiber hybrid, bukan tata kelola akun.' },
      { en: 'S3 Storage Lens analyzes S3 storage usage and activity trends, not multi-account guardrails.', id: 'S3 Storage Lens menganalisis tren pemakaian storage S3, bukan guardrails multi-akun.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['multi-account AWS environment (landing zone)', 'landing zone multi-akun', 'AWS Control Tower'],
      ['Account Factory provisioning', 'pembuatan akun otomatis + guardrails', 'Fitur inti AWS Control Tower']
    ],
    tip: {
      en: 'Turnkey multi-account landing zone + Account Factory + SCP/Config guardrails → AWS Control Tower',
      id: 'Landing zone multi-akun siap pakai + Account Factory + guardrails → AWS Control Tower'
    }
  },
  {
    id: 'soa-d4-12',
    domain: 4,
    task: '4.2',
    q: {
      en: 'A healthcare company stores millions of uploaded documents in Amazon S3 and enforces a four-tier data classification scheme (Public, Internal, Confidential, Restricted). The CloudOps team needs an automated way to continuously scan S3 buckets to discover unencrypted or misclassified personally identifiable information (PII) and sensitive financial data, and forward findings to AWS Security Hub. Which service should they enable?',
      id: 'Sebuah perusahaan kesehatan menyimpan jutaan dokumen unggahan di Amazon S3 dan menerapkan skema klasifikasi data 4 tingkat (Public, Internal, Confidential, Restricted). Tim CloudOps membutuhkan cara otomatis untuk memindai bucket S3 secara berkelanjutan guna menemukan PII atau data finansial sensitif yang salah klasifikasi lalu mengirim temuannya ke AWS Security Hub. Layanan mana yang harus diaktifkan?'
    },
    options: [
      { en: 'Amazon Macie (using managed and custom data identifiers to classify sensitive data/PII in S3 and integrate findings with Security Hub).', id: 'Amazon Macie (memakai managed dan custom data identifiers untuk mengklasifikasikan data sensitif/PII di S3 dan mengintegrasikan temuan ke Security Hub).' },
      { en: 'Amazon Inspector.', id: 'Amazon Inspector.' },
      { en: 'AWS Certificate Manager (ACM).', id: 'AWS Certificate Manager (ACM).' },
      { en: 'Amazon Route 53 Resolver DNS Firewall.', id: 'Amazon Route 53 Resolver DNS Firewall.' }
    ],
    answer: 0,
    why: {
      en: 'Amazon Macie uses machine learning and pattern matching to automatically discover and classify PII, PHI, and financial data stored inside Amazon S3 buckets, alerting on misclassified or publicly exposed buckets and sending findings directly to Security Hub and EventBridge.',
      id: 'Amazon Macie memakai ML dan pencocokan pola untuk menemukan dan mengklasifikasikan PII serta data finansial di bucket Amazon S3 secara otomatis, lalu meneruskan temuannya ke Security Hub dan EventBridge.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'Amazon Inspector scans EC2, ECR images, and Lambda functions for software CVEs and network exposure, not PII inside S3 objects.', id: 'Amazon Inspector memindai kerentanan CVE di EC2, ECR, dan Lambda, bukan PII di dalam file S3.' },
      { en: 'ACM manages SSL/TLS certificates for encryption in transit, not S3 PII discovery.', id: 'ACM mengelola sertifikat TLS/SSL, bukan penemuan PII di S3.' },
      { en: 'DNS Firewall filters outbound VPC DNS queries and does not inspect S3 object contents.', id: 'DNS Firewall memfilter query DNS keluar VPC, bukan memindai isi objek S3.' }
    ],
    keywords: [
      ['discover unencrypted or misclassified personally identifiable information (PII)', 'temukan PII & data sensitif di S3', 'Amazon Macie'],
      ['data classification scheme', 'klasifikasi data di S3', 'Macie + integrasi Security Hub']
    ],
    tip: {
      en: 'Discover & classify PII / sensitive data in Amazon S3 → Amazon Macie',
      id: 'Temukan & klasifikasikan PII / data sensitif di Amazon S3 → Amazon Macie'
    }
  },
  {
    id: 'soa-d4-13',
    domain: 4,
    task: '4.2',
    q: {
      en: 'A CloudOps engineer enables SSE-KMS encryption using a Customer Managed Key (CMK) on an Amazon S3 bucket. An EC2 application role already has s3:GetObject and s3:PutObject permissions on the bucket, but after switching to SSE-KMS the application gets AccessDenied on both reads and writes. What is the MOST likely cause and fix?',
      id: 'Seorang CloudOps engineer mengaktifkan enkripsi SSE-KMS memakai Customer Managed Key (CMK) pada bucket Amazon S3. Role aplikasi EC2 sudah memiliki izin s3:GetObject dan s3:PutObject, namun setelah pindah ke SSE-KMS aplikasi menerima AccessDenied saat baca maupun tulis. Apa penyebab dan perbaikan PALING mungkin?'
    },
    options: [
      { en: 'SSE-KMS cannot be used with EC2 IAM roles and requires static IAM user keys instead.', id: 'SSE-KMS tidak bisa dipakai bersama EC2 IAM role dan mewajibkan static IAM user keys.' },
      { en: 'The EC2 role lacks KMS permissions (kms:Decrypt for reading and kms:GenerateDataKey for writing) and/or the KMS Key Policy does not allow access to the role or account.', id: 'Role EC2 kekurangan izin KMS (kms:Decrypt untuk membaca dan kms:GenerateDataKey untuk menulis) dan/atau KMS Key Policy belum mengizinkan akses bagi role atau akun tersebut.' },
      { en: 'The S3 bucket must have S3 Transfer Acceleration enabled before KMS keys work.', id: 'Bucket S3 wajib mengaktifkan S3 Transfer Acceleration agar kunci KMS berfungsi.' },
      { en: 'The CMK must be created in us-east-1 regardless of which Region hosts the S3 bucket.', id: 'CMK wajib dibuat di us-east-1 terlepas dari Region tempat bucket S3 berada.' }
    ],
    answer: 1,
    why: {
      en: 'When S3 objects are encrypted with an AWS KMS CMK, calling s3:GetObject also requires kms:Decrypt, and calling s3:PutObject requires kms:GenerateDataKey (and kms:Decrypt for multipart uploads)—and the KMS Key Policy must allow the principal (or delegate to IAM policies in the account).',
      id: 'Saat objek S3 dienkripsi dengan KMS CMK, s3:GetObject juga membutuhkan kms:Decrypt dan s3:PutObject membutuhkan kms:GenerateDataKey—serta KMS Key Policy wajib mengizinkan principal atau delegasi ke IAM policy akun.'
    },
    wrong: [
      { en: 'IAM roles work natively with SSE-KMS and are strongly recommended over static keys.', id: 'IAM role bekerja native dengan SSE-KMS dan jauh lebih disarankan daripada key statis.' },
      { en: '', id: '' },
      { en: 'Transfer Acceleration optimizes upload speed and has no relation to KMS permissions.', id: 'Transfer Acceleration hanya mempercepat upload, tidak berhubungan dengan izin KMS.' },
      { en: 'A KMS CMK must reside in the SAME Region as the S3 bucket (us-east-1 is the ACM certificate requirement for CloudFront, not S3 KMS).', id: 'KMS CMK harus berada di Region yang SAMA dengan bucket S3 (syarat us-east-1 itu untuk sertifikat ACM CloudFront).' }
    ],
    keywords: [
      ['SSE-KMS encryption using a Customer Managed Key (CMK)', 'enkripsi S3 pakai KMS CMK', 'Butuh izin KMS selain izin S3'],
      ['AccessDenied on both reads and writes', 'gagal baca & tulis objek terenkripsi KMS', 'Tambahkan kms:Decrypt + kms:GenerateDataKey + cek KMS Key Policy']
    ],
    tip: {
      en: 'AccessDenied after enabling SSE-KMS on S3 → check KMS Key Policy + grant kms:Decrypt & kms:GenerateDataKey',
      id: 'AccessDenied setelah aktifkan SSE-KMS di S3 → cek KMS Key Policy + beri kms:Decrypt & kms:GenerateDataKey'
    }
  },
  {
    id: 'soa-d4-14',
    domain: 4,
    task: '4.2',
    q: {
      en: 'A compliance auditor asks how automatic cryptographic key rotation works for symmetric AWS KMS Customer Managed Keys (CMKs) and whether previously encrypted data in Amazon EBS and S3 remains readable after rotation. Which statement is accurate?',
      id: 'Seorang auditor compliance bertanya bagaimana cara kerja rotasi kunci kriptografi otomatis pada AWS KMS Customer Managed Keys (CMK) simetris, serta apakah data lama di Amazon EBS dan S3 tetap bisa dibaca setelah rotasi. Pernyataan mana yang akurat?'
    },
    options: [
      { en: 'Automatic rotation of CMKs is always mandatory every 90 days and immediately breaks decryption of older S3 objects until they are re-uploaded.', id: 'Rotasi otomatis CMK selalu wajib tiap 90 hari dan langsung membuat objek S3 lama tidak bisa didekripsi kecuali diunggah ulang.' },
      { en: 'AWS KMS CMKs can only be rotated manually by deleting the old key and re-encrypting every volume offline.', id: 'AWS KMS CMK hanya bisa dirotasi manual dengan menghapus kunci lama lalu mengenkripsi ulang semua volume secara offline.' },
      { en: 'Automatic rotation of symmetric KMS CMKs is optional and its rotation period is configurable (for example, between 90 and 2,560 days); KMS retains all previous key material transparently so previously encrypted data remains readable without re-encryption.', id: 'Rotasi otomatis pada KMS CMK simetris bersifat opsional dan periodenya dapat dikonfigurasi; KMS menyimpan material kunci lama secara transparan sehingga data yang sudah dienkripsi sebelumnya tetap bisa dibaca tanpa enkripsi ulang.' },
      { en: 'Automatic rotation changes the KMS Key ARN every cycle, requiring updates to every IAM policy and S3 bucket configuration.', id: 'Rotasi otomatis mengubah ARN kunci KMS di setiap siklus sehingga semua IAM policy dan konfigurasi bucket S3 harus diperbarui.' }
    ],
    answer: 2,
    why: {
      en: 'For symmetric AWS KMS Customer Managed Keys, automatic key rotation is optional (off by default) and the rotation period is configurable (90 to 2,560 days, default 365 days). The Key ID/ARN stays unchanged and KMS retains older key material internally so previously encrypted data decrypts seamlessly.',
      id: 'Pada KMS Customer Managed Key simetris, rotasi otomatis bersifat opsional dan periodenya bisa dikonfigurasi (90–2.560 hari, default 365 hari). Key ID/ARN tidak berubah dan material kunci lama tetap disimpan KMS sehingga data lama tetap terbaca otomatis.'
    },
    wrong: [
      { en: 'CMK automatic rotation is optional (not mandatory), and KMS preserves old key material so existing objects remain decryptable.', id: 'Rotasi otomatis CMK bersifat opsional, dan KMS menyimpan material kunci lama agar data lama tetap bisa didekripsi.' },
      { en: 'Deleting an active KMS key destroys access to all data encrypted by it; automatic rotation avoids manual key replacement.', id: 'Menghapus kunci KMS aktif akan membuat data lama tidak bisa didekripsi lagi.' },
      { en: '', id: '' },
      { en: 'Automatic rotation keeps the same KMS Key ID and ARN, so no policy or bucket updates are needed.', id: 'Rotasi otomatis mempertahankan Key ID dan ARN yang sama sehingga tidak perlu mengubah policy apa pun.' }
    ],
    keywords: [
      ['automatic cryptographic key rotation', 'rotasi otomatis KMS CMK', 'Opsional & periodenya dapat dikonfigurasi'],
      ['previously encrypted data', 'data lama setelah rotasi', 'Tetap terbaca otomatis karena KMS simpan material kunci lama']
    ],
    tip: {
      en: 'KMS CMK auto-rotation: optional, configurable period, same Key ARN, old data still decrypts seamlessly',
      id: 'Rotasi otomatis KMS CMK: opsional, periode fleksibel, ARN tetap sama, data lama tetap bisa dibaca'
    }
  },
  {
    id: 'soa-d4-15',
    domain: 4,
    task: '4.2',
    q: {
      en: 'A CloudOps engineer deploys a web application in ap-southeast-1 (Singapore) behind Amazon CloudFront using a custom domain app.example.com. The engineer requests and validates a public SSL/TLS certificate in AWS Certificate Manager (ACM) inside ap-southeast-1, but the certificate does not appear in the CloudFront distribution dropdown. Why?',
      id: 'Seorang CloudOps engineer men-deploy aplikasi web di ap-southeast-1 (Singapura) di belakang Amazon CloudFront dengan domain kustom app.example.com. Engineer meminta dan memvalidasi sertifikat SSL/TLS publik di AWS Certificate Manager (ACM) di ap-southeast-1, namun sertifikat itu tidak muncul di daftar pilihan CloudFront. Mengapa?'
    },
    options: [
      { en: 'Amazon CloudFront does not support custom SSL/TLS certificates from ACM.', id: 'Amazon CloudFront tidak mendukung sertifikat SSL/TLS kustom dari ACM.' },
      { en: 'ACM certificates only work with Amazon Route 53 and cannot be attached to CloudFront.', id: 'Sertifikat ACM hanya bekerja dengan Amazon Route 53 dan tidak bisa dipasang ke CloudFront.' },
      { en: 'The engineer must disable HTTPS on the origin ALB before CloudFront lists the certificate.', id: 'Engineer harus mematikan HTTPS pada origin ALB agar CloudFront menampilkan sertifikat tersebut.' },
      { en: 'ACM certificates used with Amazon CloudFront MUST be requested or imported in the us-east-1 (N. Virginia) Region, regardless of where the origin servers run.', id: 'Sertifikat ACM yang digunakan oleh Amazon CloudFront WAJIB diminta atau diimpor di Region us-east-1 (N. Virginia), terlepas dari Region tempat server origin berada.' }
    ],
    answer: 3,
    why: {
      en: 'Because Amazon CloudFront is a global edge service, any ACM certificate attached to a CloudFront distribution MUST exist in the us-east-1 (US East - N. Virginia) Region—even if the S3 bucket or ALB origin is in ap-southeast-1. (The origin ALB itself still uses an ACM certificate in ap-southeast-1.)',
      id: 'Karena CloudFront adalah layanan global, sertifikat ACM yang dipasang pada distribusi CloudFront WAJIB berada di Region us-east-1 (N. Virginia)—meskipun origin S3/ALB berada di ap-southeast-1.'
    },
    wrong: [
      { en: 'CloudFront natively integrates with free public ACM certificates.', id: 'CloudFront terintegrasi secara native dengan sertifikat publik ACM gratis.' },
      { en: 'ACM integrates directly with CloudFront, ALB, and API Gateway.', id: 'ACM terintegrasi langsung dengan CloudFront, ALB, dan API Gateway.' },
      { en: 'Origin HTTPS settings do not hide ACM certificates in the CloudFront console; the Region mismatch does.', id: 'Pengaturan HTTPS origin tidak menyembunyikan sertifikat ACM; penyebabnya adalah salah Region.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['(ACM) inside ap-southeast-1', 'sertifikat dibuat di Region origin', 'CloudFront hanya membaca ACM dari us-east-1'],
      ['does not appear in the CloudFront distribution dropdown', 'sertifikat tidak muncul di CloudFront', 'Buat/impor sertifikat ACM di us-east-1']
    ],
    tip: {
      en: 'ACM certificate for CloudFront → MUST be in us-east-1 (N. Virginia); ALB cert → same Region as ALB',
      id: 'Sertifikat ACM untuk CloudFront → WAJIB di us-east-1; untuk ALB → di Region yang sama dengan ALB'
    }
  },
  {
    id: 'soa-d4-16',
    domain: 4,
    task: '4.2',
    q: {
      en: 'An operations team manages 60 public HTTPS certificates in AWS Certificate Manager (ACM) for ALBs and CloudFront distributions. Previously, email-validated certificates expired unexpectedly because the domain admin mailbox missed renewal emails. How should the CloudOps engineer make ACM certificate renewal fully hands-off?',
      id: 'Sebuah tim operasi mengelola 60 sertifikat HTTPS publik di AWS Certificate Manager (ACM) untuk ALB dan CloudFront. Sebelumnya, sertifikat bervalidasi email sempat kedaluwarsa mendadak karena kotak surat admin domain melewatkan email perpanjangan. Bagaimana CloudOps engineer membuat perpanjangan sertifikat ACM benar-benar otomatis tanpa campur tangan manual?'
    },
    options: [
      { en: 'Switch to DNS validation by adding the ACM CNAME validation records in Amazon Route 53 (and keeping them in place), so ACM automatically renews associated certificates without human action.', id: 'Beralih ke validasi DNS dengan menambahkan record CNAME validasi ACM di Amazon Route 53 (dan membiarkannya tetap ada), sehingga ACM otomatis memperpanjang sertifikat tanpa aksi manusia.' },
      { en: 'Import self-signed certificates into ACM every 30 days via cron.', id: 'Impor sertifikat self-signed ke ACM setiap 30 hari lewat cron.' },
      { en: 'Disable TLS renewal checks in IAM Identity Center.', id: 'Matikan pemeriksaan perpanjangan TLS di IAM Identity Center.' },
      { en: 'Store the private TLS keys in a public S3 bucket for automatic renewal.', id: 'Simpan private key TLS di bucket S3 publik agar diperpanjang otomatis.' }
    ],
    answer: 0,
    why: {
      en: 'ACM certificates validated via DNS automatically renew as long as the CNAME validation record remains in DNS (such as Route 53) and the certificate is associated with an AWS resource like an ALB or CloudFront distribution—avoiding missed renewal emails.',
      id: 'Sertifikat ACM yang memakai validasi DNS otomatis diperpanjang selama record CNAME validasinya tetap ada di DNS (mis. Route 53) dan sertifikat terpasang pada layanan AWS—sehingga tidak bergantung pada klik email manual.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'Imported certificates do not receive ACM managed automatic renewal, and self-signed certs cause browser trust errors.', id: 'Sertifikat impor tidak diperpanjang otomatis oleh ACM, dan self-signed memicu error keamanan di browser.' },
      { en: 'IAM Identity Center manages SSO logins and has nothing to do with ACM TLS renewal.', id: 'IAM Identity Center mengurus SSO, tidak terkait perpanjangan sertifikat ACM.' },
      { en: 'Putting private keys in a public S3 bucket is a catastrophic security breach and does not renew certs.', id: 'Menaruh private key di S3 publik adalah kebocoran fatal dan tidak memperpanjang sertifikat.' }
    ],
    keywords: [
      ['email-validated certificates expired unexpectedly', 'validasi email rawan terlewat', 'Beralih ke ACM DNS validation'],
      ['make ACM certificate renewal fully hands-off', 'perpanjangan otomatis tanpa klik manual', 'Pertahankan record CNAME di Route 53']
    ],
    tip: {
      en: 'Hands-off automatic ACM renewal → DNS validation (keep CNAME record in Route 53)',
      id: 'Perpanjangan ACM otomatis tanpa klik email → DNS validation (biarkan CNAME tetap di Route 53)'
    }
  },
  {
    id: 'soa-d4-17',
    domain: 4,
    task: '4.2',
    q: {
      en: 'A security compliance team wants to ensure that every newly created Amazon EBS volume and EBS snapshot in a production AWS account and Region is encrypted by default with a KMS key—even if a developer forgets to set Encrypted: true in their CLI command or CloudFormation template. What is the MOST operationally efficient way to enforce this?',
      id: 'Tim kepatuhan keamanan ingin memastikan setiap volume Amazon EBS dan snapshot EBS baru yang dibuat di akun dan Region produksi terenkripsi secara default dengan kunci KMS—meskipun developer lupa menulis Encrypted: true di perintah CLI atau template CloudFormation. Cara mana yang PALING efisien secara operasional?'
    },
    options: [
      { en: 'Inspect every EC2 instance weekly using SSM Session Manager and manually rebuild unencrypted volumes.', id: 'Periksa setiap EC2 tiap minggu lewat SSM Session Manager lalu bangun ulang volume tidak terenkripsi secara manual.' },
      { en: 'Enable EBS Encryption by Default at the account/Region level (selecting the desired KMS key), so all new EBS volumes and snapshots are encrypted automatically.', id: 'Aktifkan EBS Encryption by Default di level akun/Region (memilih kunci KMS yang diinginkan), sehingga semua volume dan snapshot EBS baru otomatis terenkripsi.' },
      { en: 'Attach a WAF Web ACL to the EC2 instances.', id: 'Pasang WAF Web ACL pada instance EC2.' },
      { en: 'Enable VPC Flow Logs on all subnets.', id: 'Aktifkan VPC Flow Logs di semua subnet.' }
    ],
    answer: 1,
    why: {
      en: 'Enabling EBS Encryption by Default in an AWS Region enforces automatic KMS encryption on every newly created EBS volume and snapshot copy in that Region with zero ongoing operational overhead—even if callers omit the encryption flag.',
      id: 'Mengaktifkan EBS Encryption by Default di tingkat Region otomatis mengenkripsi setiap volume EBS dan snapshot baru dengan KMS tanpa beban operasional, meskipun developer lupa menyalakan opsi enkripsi.'
    },
    wrong: [
      { en: 'Manual weekly inspection is reactive, slow, and leaves unencrypted volumes running in the meantime.', id: 'Pengecekan manual mingguan lambat dan membiarkan volume tanpa enkripsi sempat berjalan.' },
      { en: '', id: '' },
      { en: 'AWS WAF protects HTTP/HTTPS web applications and does not encrypt EBS storage.', id: 'AWS WAF melindungi aplikasi web HTTP/HTTPS, bukan mengenkripsi volume EBS.' },
      { en: 'VPC Flow Logs record network traffic metadata and do not enforce EBS encryption.', id: 'VPC Flow Logs mencatat metadata jaringan, tidak menegakkan enkripsi EBS.' }
    ],
    keywords: [
      ['every newly created Amazon EBS volume and EBS snapshot', 'semua EBS & snapshot baru wajib terenkripsi', 'EBS Encryption by Default (per akun/Region)'],
      ['even if a developer forgets to set Encrypted: true', 'otomatis tanpa bergantung developer', 'Setting account-level EBS Encryption by Default']
    ],
    tip: {
      en: 'Automatically encrypt all new EBS volumes & snapshots in a Region → enable EBS Encryption by Default',
      id: 'Otomatis enkripsi semua EBS volume & snapshot baru di suatu Region → aktifkan EBS Encryption by Default'
    }
  },
  {
    id: 'soa-d4-18',
    domain: 4,
    task: '4.2',
    q: {
      en: 'A security operations center receives separate alerts from Amazon GuardDuty, Amazon Inspector, Amazon Macie, and AWS Config across 25 AWS accounts. They want a single dashboard that aggregates and normalizes all findings into one standard format, scores compliance against AWS Foundational Security Best Practices, and triggers automated remediation via EventBridge. Which service should they enable?',
      id: 'Sebuah security operations center menerima alert terpisah dari Amazon GuardDuty, Amazon Inspector, Amazon Macie, dan AWS Config di 25 akun AWS. Mereka ingin satu dasbor yang mengumpulkan dan menyeragamkan semua temuan dalam satu format standar, menilai kepatuhan terhadap AWS Foundational Security Best Practices, serta memicu remediasi otomatis lewat EventBridge. Layanan mana yang harus diaktifkan?'
    },
    options: [
      { en: 'AWS CloudTrail Insights.', id: 'AWS CloudTrail Insights.' },
      { en: 'AWS Artifact.', id: 'AWS Artifact.' },
      { en: 'AWS Security Hub (with delegated administrator across AWS Organizations and EventBridge integration for automated remediation).', id: 'AWS Security Hub (dengan delegated administrator lintas AWS Organizations serta integrasi EventBridge untuk remediasi otomatis).' },
      { en: 'Amazon Athena alone.', id: 'Amazon Athena saja.' }
    ],
    answer: 2,
    why: {
      en: 'AWS Security Hub aggregates findings from GuardDuty, Inspector, Macie, Config, IAM Access Analyzer, and partner tools into the normalized AWS Security Finding Format (ASFF), runs automated security standards checks (such as FSBP and CIS), and sends findings to EventBridge for automated remediation.',
      id: 'AWS Security Hub mengumpulkan temuan dari GuardDuty, Inspector, Macie, Config, dan IAM Access Analyzer ke satu format standar (ASFF), menjalankan cek standar keamanan otomatis, serta mengirim temuan ke EventBridge untuk remediasi otomatis.'
    },
    wrong: [
      { en: 'CloudTrail Insights flags unusual API call spikes; it does not aggregate GuardDuty, Inspector, and Macie findings.', id: 'CloudTrail Insights hanya mendeteksi anomali panggilan API, bukan agregator temuan GuardDuty/Inspector/Macie.' },
      { en: 'AWS Artifact is a portal for AWS compliance reports and agreements, not a multi-account findings aggregator.', id: 'AWS Artifact untuk mengunduh laporan compliance AWS, bukan pusat agregasi temuan keamanan.' },
      { en: '', id: '' },
      { en: 'Athena queries files in S3 ad hoc and does not natively normalize live security findings or run FSBP security standard checks.', id: 'Athena hanya query SQL file di S3, bukan pusat agregasi dan penilaian standar keamanan.' }
    ],
    keywords: [
      ['aggregates and normalizes all findings', 'pusat agregasi temuan keamanan', 'AWS Security Hub (format ASFF)'],
      ['GuardDuty, Amazon Inspector, Amazon Macie, and AWS Config', 'gabungkan temuan lintas layanan keamanan', 'Security Hub + EventBridge untuk remediasi']
    ],
    tip: {
      en: 'Centralized aggregation of GuardDuty/Inspector/Macie/Config findings + FSBP checks → AWS Security Hub',
      id: 'Pusat agregasi temuan GuardDuty/Inspector/Macie/Config + standar keamanan → AWS Security Hub'
    }
  },
  {
    id: 'soa-d4-19',
    domain: 4,
    task: '4.2',
    q: {
      en: 'A CloudOps engineer needs to (1) continuously detect compromised EC2 instances communicating with known cryptocurrency mining pools or malicious command-and-control IPs without installing OS agents, and (2) continuously scan EC2 OS packages, Amazon ECR container images, and AWS Lambda functions for known software CVEs. Which pair of AWS security services matches each requirement?',
      id: 'Seorang CloudOps engineer perlu (1) mendeteksi secara berkelanjutan instance EC2 yang terkompromi dan berkomunikasi dengan pool crypto-mining atau IP command-and-control berbahaya tanpa memasang agen OS, serta (2) memindai paket OS EC2, container image Amazon ECR, dan fungsi AWS Lambda terhadap CVE software yang diketahui. Pasangan layanan keamanan AWS mana yang sesuai untuk masing-masing?'
    },
    options: [
      { en: 'Amazon Macie for crypto-mining detection and AWS Shield for ECR CVE scanning.', id: 'Amazon Macie untuk deteksi crypto-mining dan AWS Shield untuk pemindaian CVE ECR.' },
      { en: 'AWS Config for crypto-mining detection and AWS KMS for Lambda CVE scanning.', id: 'AWS Config untuk deteksi crypto-mining dan AWS KMS untuk pemindaian CVE Lambda.' },
      { en: 'AWS WAF for crypto-mining detection and Amazon CloudTrail for EC2 OS package CVE scanning.', id: 'AWS WAF untuk deteksi crypto-mining dan Amazon CloudTrail untuk pemindaian CVE paket OS EC2.' },
      { en: 'Amazon GuardDuty for agentless ML threat detection (crypto-mining/C2 traffic) and Amazon Inspector for automated CVE vulnerability scanning across EC2, ECR, and Lambda.', id: 'Amazon GuardDuty untuk deteksi ancaman berbasis ML tanpa agen (crypto-mining/C2) dan Amazon Inspector untuk pemindaian kerentanan CVE otomatis di EC2, ECR, dan Lambda.' }
    ],
    answer: 3,
    why: {
      en: 'Amazon GuardDuty analyzes VPC Flow Logs, DNS logs, and CloudTrail management events passively (without OS agents) to detect threats like crypto-mining and C2 beacons. Amazon Inspector continuously scans EC2 instances (via SSM Agent), ECR container images, and Lambda functions for software CVEs and unintended network reachability.',
      id: 'Amazon GuardDuty menganalisis VPC Flow Logs, DNS logs, dan CloudTrail secara pasif (tanpa agen OS) untuk mendeteksi ancaman seperti crypto-mining & C2. Amazon Inspector memindai CVE paket software dan eksposur jaringan pada EC2, ECR, dan Lambda secara otomatis.'
    },
    wrong: [
      { en: 'Macie discovers PII in S3 and Shield mitigates DDoS attacks; neither matches crypto-mining threat detection or CVE scanning.', id: 'Macie untuk PII di S3 dan Shield untuk DDoS; tidak cocok untuk crypto-mining maupun CVE ECR.' },
      { en: 'AWS Config tracks resource configuration compliance and KMS manages encryption keys.', id: 'AWS Config memantau kepatuhan konfigurasi dan KMS mengelola kunci enkripsi.' },
      { en: 'WAF filters Layer 7 web requests and CloudTrail logs AWS API calls, not OS package CVE databases.', id: 'WAF memfilter HTTP Layer 7 dan CloudTrail mencatat panggilan API, bukan pemindaian CVE paket OS.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['cryptocurrency mining pools or malicious command-and-control IPs without installing OS agents', 'deteksi ancaman ML tanpa agen', 'Amazon GuardDuty'],
      ['scan EC2 OS packages, Amazon ECR container images, and AWS Lambda functions for known software CVEs', 'scan kerentanan CVE EC2/ECR/Lambda', 'Amazon Inspector']
    ],
    tip: {
      en: 'Threat detection (crypto mining, compromised IAM/EC2) → GuardDuty; CVE vulnerability scan (EC2/ECR/Lambda) → Inspector',
      id: 'Deteksi ancaman (crypto-mining, akun/EC2 diretas) → GuardDuty; scan CVE (EC2/ECR/Lambda) → Inspector'
    }
  },
  {
    id: 'soa-d4-20',
    domain: 4,
    task: '4.2',
    q: {
      en: 'An enterprise application connects to an Amazon Aurora database using credentials stored in AWS Secrets Manager. Security requires automatic password rotation every 30 days with zero application downtime during rotation. How does Secrets Manager accomplish this?',
      id: 'Sebuah aplikasi enterprise terhubung ke database Amazon Aurora memakai kredensial yang tersimpan di AWS Secrets Manager. Kebijakan keamanan mewajibkan rotasi password otomatis setiap 30 hari tanpa downtime aplikasi saat rotasi berlangsung. Bagaimana Secrets Manager melakukannya?'
    },
    options: [
      { en: 'Secrets Manager invokes a managed rotation Lambda function (supporting alternating-user / multi-user rotation strategy for zero downtime) that updates both the Aurora database password and the secret version automatically.', id: 'Secrets Manager memanggil fungsi Lambda rotasi terkelola (mendukung strategi alternating/multi-user agar zero downtime) yang otomatis memperbarui password di database Aurora sekaligus versi secret-nya.' },
      { en: 'Secrets Manager restarts the Aurora cluster and emails a new password to developers to paste into code.', id: 'Secrets Manager me-restart cluster Aurora lalu mengirim email password baru agar developer menyalinnya ke kode.' },
      { en: 'Secrets Manager disables database authentication for 10 minutes while swapping passwords.', id: 'Secrets Manager mematikan autentikasi database selama 10 menit saat mengganti password.' },
      { en: 'Secrets Manager delegates automatic rotation to Amazon S3 Lifecycle rules.', id: 'Secrets Manager menyerahkan rotasi otomatis ke aturan Amazon S3 Lifecycle.' }
    ],
    answer: 0,
    why: {
      en: 'AWS Secrets Manager integrates natively with RDS/Aurora to rotate secrets automatically on a schedule via a rotation Lambda function. Using the alternating-users strategy keeps the previous user valid while transitioning connections to the newly rotated user, ensuring zero downtime.',
      id: 'AWS Secrets Manager terintegrasi native dengan RDS/Aurora untuk rotasi terjadwal otomatis lewat fungsi Lambda rotasi. Strategi alternating-users menjaga koneksi aktif tetap berjalan tanpa downtime saat password diperbarui.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'Secrets Manager never emails passwords for manual pasting or forces Aurora cluster restarts for routine credential rotation.', id: 'Secrets Manager tidak pernah mengirim password lewat email atau me-restart cluster Aurora saat rotasi.' },
      { en: 'Secrets Manager never disables database authentication during rotation.', id: 'Secrets Manager tidak pernah mematikan autentikasi database saat rotasi.' },
      { en: 'S3 Lifecycle manages object storage tier transitions, not database credential rotation.', id: 'S3 Lifecycle mengatur kelas storage S3, bukan rotasi kredensial database.' }
    ],
    keywords: [
      ['automatic password rotation every 30 days with zero application downtime', 'rotasi otomatis tanpa downtime', 'Secrets Manager + rotation Lambda (alternating users)'],
      ['Amazon Aurora database', 'integrasi DB native', 'Secrets Manager update password Aurora & versi secret otomatis']
    ],
    tip: {
      en: 'Zero-downtime automatic DB credential rotation → AWS Secrets Manager (alternating-users rotation)',
      id: 'Rotasi otomatis kredensial DB tanpa downtime → AWS Secrets Manager (strategi alternating-users)'
    }
  },
  {
    id: 'soa-d4-21',
    domain: 4,
    task: '4.2',
    q: {
      en: 'A security engineering team wants to streamline how they review findings from AWS Security Hub, GuardDuty, Inspector, and AWS Config and explore newer AI-assisted AWS security tooling alongside existing automated EventBridge remediation pipelines. Which high-level AWS capability aligns specifically with AI-assisted security operations?',
      id: 'Sebuah tim security engineering ingin mempermudah peninjauan temuan dari AWS Security Hub, GuardDuty, Inspector, dan AWS Config serta memanfaatkan dukungan keamanan berbantuan AI terbaru berdampingan dengan pipeline remediasi otomatis EventBridge. Kapabilitas AWS tingkat tinggi mana yang secara khusus selaras dengan dukungan operasi keamanan berbantuan AI?'
    },
    options: [
      { en: 'Amazon Transcribe.', id: 'Amazon Transcribe.' },
      { en: 'AWS Security Agent used alongside AWS Security Hub, GuardDuty, Config, and Inspector.', id: 'AWS Security Agent yang digunakan berdampingan dengan AWS Security Hub, GuardDuty, Config, dan Inspector.' },
      { en: 'AWS Migration Hub.', id: 'AWS Migration Hub.' },
      { en: 'Amazon ElastiCache.', id: 'Amazon ElastiCache.' }
    ],
    answer: 1,
    why: {
      en: 'AWS Security Agent is AWS AI-assisted security capability designed at a high level to support security reviews and security operations workflows alongside findings from Security Hub, GuardDuty, Config, and Inspector.',
      id: 'AWS Security Agent adalah kapabilitas keamanan berbantuan AI dari AWS yang dirancang secara tingkat tinggi untuk mendukung aktivitas keamanan berdampingan dengan temuan Security Hub, GuardDuty, Config, dan Inspector.'
    },
    wrong: [
      { en: 'Amazon Transcribe converts audio speech to text and is unrelated to cloud security operations.', id: 'Amazon Transcribe mengubah suara menjadi teks, tidak terkait operasi keamanan cloud.' },
      { en: '', id: '' },
      { en: 'AWS Migration Hub tracks server and application migration progress, not security findings.', id: 'AWS Migration Hub melacak progres migrasi server/aplikasi, bukan temuan keamanan.' },
      { en: 'Amazon ElastiCache is an in-memory caching service, not a security operations agent.', id: 'Amazon ElastiCache adalah layanan cache in-memory, bukan agen operasi keamanan.' }
    ],
    keywords: [
      ['AI-assisted AWS security tooling', 'dukungan keamanan berbantuan AI', 'AWS Security Agent (tingkat tinggi)'],
      ['Security Hub, GuardDuty, Inspector, and AWS Config', 'ekosistem temuan keamanan', 'Berdampingan dengan remediasi otomatis EventBridge']
    ],
    tip: {
      en: 'AI-assisted security operations support alongside Security Hub/GuardDuty/Inspector → AWS Security Agent',
      id: 'Dukungan operasi keamanan berbantuan AI bersama Security Hub/GuardDuty/Inspector → AWS Security Agent'
    }
  },

  // ===================== DOMAIN 5: Networking and Content Delivery (22 questions) =====================
  {
    id: 'soa-d5-01',
    domain: 5,
    task: '5.1',
    q: {
      en: 'A CloudOps engineer runs dual-stack (IPv4 + IPv6) EC2 instances inside a private subnet. The instances must initiate outbound IPv6 connections to download OS patches from the internet, while strictly blocking any unsolicited inbound IPv6 connections from the internet. Which VPC component should the engineer attach and route ::/0 to?',
      id: 'Seorang CloudOps engineer menjalankan instance EC2 dual-stack (IPv4 + IPv6) di dalam private subnet. Instance harus dapat melakukan koneksi keluar IPv6 untuk mengunduh patch OS dari internet, sambil memblokir keras seluruh koneksi masuk IPv6 dari internet. Komponen VPC mana yang harus dipasang dan dijadikan target rute ::/0?'
    },
    options: [
      { en: 'An Internet Gateway attached directly to the private subnet route table for ::/0.', id: 'Internet Gateway yang dipasang langsung ke route table private subnet untuk ::/0.' },
      { en: 'A NAT Gateway configured with an Elastic IPv4 address.', id: 'NAT Gateway yang dikonfigurasi dengan alamat Elastic IPv4.' },
      { en: 'An Egress-Only Internet Gateway (which works for IPv6 traffic only) as the target for the ::/0 route in the private subnet route table.', id: 'Egress-Only Internet Gateway (yang bekerja khusus untuk trafik IPv6 saja) sebagai target rute ::/0 di route table private subnet.' },
      { en: 'A Gateway VPC Endpoint for Amazon S3.', id: 'Gateway VPC Endpoint untuk Amazon S3.' }
    ],
    answer: 2,
    why: {
      en: 'An Egress-Only Internet Gateway is stateful and strictly for IPv6 traffic: it allows instances in a private subnet to initiate outbound IPv6 connections to the internet (::/0) while preventing external internet hosts from initiating inbound IPv6 connections to those instances.',
      id: 'Egress-Only Internet Gateway bersifat stateful dan khusus untuk IPv6 saja: mengizinkan instance di private subnet memulai koneksi keluar IPv6 ke internet (::/0) sembari mencegah koneksi masuk dari internet.'
    },
    wrong: [
      { en: 'Routing ::/0 to an Internet Gateway allows unsolicited inbound IPv6 connectivity from the internet, effectively making the subnet public for IPv6.', id: 'Mengarahkan ::/0 ke Internet Gateway membuka jalur masuk IPv6 dari internet sehingga subnet tidak lagi privat untuk IPv6.' },
      { en: 'NAT Gateways translate IPv4 traffic (and NAT64 for IPv6-to-IPv4), whereas native outbound-only IPv6-to-IPv6 egress uses an Egress-Only Internet Gateway.', id: 'NAT Gateway untuk translasi IPv4, sedangkan akses keluar IPv6-ke-IPv6 murni tanpa koneksi masuk menggunakan Egress-Only Internet Gateway.' },
      { en: '', id: '' },
      { en: 'A Gateway VPC Endpoint only routes traffic to S3 or DynamoDB, not general internet IPv6 patch repositories.', id: 'Gateway VPC Endpoint hanya merutekan trafik ke S3 atau DynamoDB, bukan internet IPv6.' }
    ],
    keywords: [
      ['outbound IPv6 connections', 'koneksi keluar khusus IPv6', 'Egress-Only Internet Gateway (hanya IPv6)'],
      ['blocking any unsolicited inbound IPv6 connections', 'blokir koneksi masuk IPv6', 'Target rute ::/0 di private subnet']
    ],
    tip: {
      en: 'Private subnet outbound-only IPv6 internet access → Egress-Only Internet Gateway (IPv6 ONLY)',
      id: 'Akses internet keluar IPv6 saja dari private subnet → Egress-Only Internet Gateway (khusus IPv6)'
    }
  },
  {
    id: 'soa-d5-02',
    domain: 5,
    task: '5.1',
    q: {
      en: 'A CloudOps engineer needs to immediately block a specific abusive external IP address (198.51.100.42/32) from reaching any EC2 instance in a public web subnet. Security Groups currently allow inbound HTTPS (443) from 0.0.0.0/0. Which VPC firewall control supports explicit Deny rules at the subnet level, and what must the engineer remember when editing its rules?',
      id: 'Seorang CloudOps engineer perlu segera memblokir satu alamat IP eksternal pengganggu (198.51.100.42/32) agar tidak bisa menjangkau EC2 mana pun di public web subnet. Security Group saat ini mengizinkan inbound HTTPS (443) dari 0.0.0.0/0. Kontrol firewall VPC mana yang mendukung aturan explicit Deny di level subnet, dan apa yang wajib diingat saat mengedit aturannya?'
    },
    options: [
      { en: 'Add a Deny rule inside the EC2 Security Group because Security Groups support both Allow and Deny rules.', id: 'Tambahkan aturan Deny di dalam Security Group EC2 karena Security Group mendukung aturan Allow dan Deny.' },
      { en: 'Delete the VPC Internet Gateway so the abusive IP cannot connect.', id: 'Hapus Internet Gateway VPC agar IP pengganggu tidak bisa terhubung.' },
      { en: 'Attach an Egress-Only Internet Gateway to drop inbound IPv4 packets.', id: 'Pasang Egress-Only Internet Gateway untuk membuang paket inbound IPv4.' },
      { en: 'Add a low-numbered explicit Deny rule for 198.51.100.42/32 to the subnet Network ACL (NACL), remembering that NACLs are evaluated in rule-number order and are stateless (requiring explicit outbound ephemeral port rules for return traffic).', id: 'Tambahkan aturan explicit Deny bernomor kecil untuk 198.51.100.42/32 di Network ACL (NACL) subnet, sambil mengingat NACL dievaluasi berurutan sesuai nomor dan bersifat stateless (wajib punya aturan outbound ephemeral ports untuk return traffic).' }
    ],
    answer: 3,
    why: {
      en: 'Security Groups are stateful and Allow-only—they cannot explicitly deny a single IP while allowing 0.0.0.0/0. Network ACLs operate at the subnet boundary, support explicit Deny rules evaluated in ascending rule number order, and are stateless (so return traffic on ephemeral ports 1024–65535 must be explicitly allowed).',
      id: 'Security Group bersifat stateful dan hanya mendukung Allow—tidak bisa memblokir satu IP tertentu. Network ACL bekerja di level subnet, mendukung aturan explicit Deny (dievaluasi dari nomor terkecil), dan bersifat stateless sehingga return traffic di ephemeral ports 1024–65535 harus diizinkan secara eksplisit.'
    },
    wrong: [
      { en: 'Security Groups only support Allow rules; they have no explicit Deny option.', id: 'Security Group hanya mendukung aturan Allow, tidak memiliki opsi explicit Deny.' },
      { en: 'Deleting the Internet Gateway would disconnect all legitimate users from the entire public VPC.', id: 'Menghapus Internet Gateway akan memutus seluruh pengguna sah di seluruh VPC publik.' },
      { en: 'Egress-Only Internet Gateways work for IPv6 only, not IPv4 address blocking.', id: 'Egress-Only Internet Gateway hanya untuk IPv6, bukan memblokir alamat IPv4.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['block a specific abusive external IP address', 'blokir satu IP dengan explicit Deny', 'Network ACL (NACL) di level subnet'],
      ['at the subnet level', 'firewall level subnet', 'NACL bersifat stateless (cek nomor aturan & ephemeral ports)']
    ],
    tip: {
      en: 'Security Group = stateful, allow-only; NACL = stateless (ephemeral ports!), subnet-level, explicit Deny by lowest rule number',
      id: 'SG = stateful, allow saja; NACL = stateless (ephemeral ports!), level subnet, explicit Deny urutan nomor terkecil'
    }
  },
  {
    id: 'soa-d5-03',
    domain: 5,
    task: '5.1',
    q: {
      en: 'A data-processing fleet in private subnets uploads and downloads 60 TB of files every month to Amazon S3 and queries Amazon DynamoDB heavily. AWS Cost Explorer shows thousands of dollars per month in NAT Gateway data processing charges. What is the MOST cost-effective and operationally efficient way to eliminate those NAT Gateway charges for S3 and DynamoDB?',
      id: 'Armada pemroses data di private subnet mengunggah dan mengunduh 60 TB file tiap bulan ke Amazon S3 serta banyak melakukan query ke Amazon DynamoDB. AWS Cost Explorer menunjukkan biaya data processing NAT Gateway mencapai ribuan dolar per bulan. Cara mana yang PALING hemat biaya dan efisien untuk menghilangkan biaya NAT Gateway bagi S3 dan DynamoDB tersebut?'
    },
    options: [
      { en: 'Create Gateway VPC Endpoints for Amazon S3 and Amazon DynamoDB and associate them with the private subnet route tables (zero hourly or per-GB endpoint data processing charges).', id: 'Buat Gateway VPC Endpoints untuk Amazon S3 dan Amazon DynamoDB lalu asosiasikan ke route table private subnet (tanpa biaya per jam maupun biaya data processing per GB).' },
      { en: 'Assign public IPv4 addresses to every EC2 instance and move them into public subnets.', id: 'Berikan alamat IPv4 publik ke setiap instance EC2 lalu pindahkan ke public subnet.' },
      { en: 'Add a second NAT Gateway in the same Availability Zone.', id: 'Tambahkan NAT Gateway kedua di Availability Zone yang sama.' },
      { en: 'Route S3 traffic over an AWS Site-to-Site VPN back to on-premises and out to the internet.', id: 'Rutekan trafik S3 lewat AWS Site-to-Site VPN ke on-premises lalu keluar ke internet.' }
    ],
    answer: 0,
    why: {
      en: 'Gateway VPC Endpoints exist specifically for Amazon S3 and Amazon DynamoDB, have no hourly or per-GB data processing charges, and route private-subnet traffic directly over the AWS private network instead of paying NAT Gateway per-GB charges.',
      id: 'Gateway VPC Endpoints dibuat khusus untuk Amazon S3 dan Amazon DynamoDB tanpa biaya per jam maupun per GB, sehingga trafik dari private subnet langsung lewat jaringan privat AWS tanpa melewati NAT Gateway.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'Moving private data-processing servers into public subnets weakens security and incurs public IPv4 charges.', id: 'Memindahkan server privat ke public subnet melemahkan keamanan dan memicu biaya IPv4 publik.' },
      { en: 'Adding another NAT Gateway still pays the exact same per-GB NAT Gateway data processing charges on 60 TB.', id: 'Menambah NAT Gateway tetap membayar biaya data processing per GB untuk 60 TB.' },
      { en: 'Hairpinning 60 TB over VPN to on-premises adds huge latency and egress costs.', id: 'Memutar 60 TB lewat VPN ke on-premises justru sangat lambat dan mahal.' }
    ],
    keywords: [
      ['Amazon S3 and queries Amazon DynamoDB', 'akses S3 & DynamoDB dari private subnet', 'Gateway VPC Endpoint (gratis)'],
      ['NAT Gateway data processing charges', 'tagihan NAT Gateway membengkak', 'Bypass NAT Gateway dengan Gateway VPC Endpoint']
    ],
    tip: {
      en: 'Eliminate NAT Gateway cost for private-subnet S3/DynamoDB traffic → Gateway VPC Endpoints (free)',
      id: 'Hilangkan biaya NAT Gateway untuk trafik S3/DynamoDB dari private subnet → Gateway VPC Endpoints (gratis)'
    }
  },
  {
    id: 'soa-d5-04',
    domain: 5,
    task: '5.1',
    q: {
      en: 'A SaaS provider hosts a proprietary API inside its own VPC (10.0.0.0/16) and needs to expose it privately—without crossing the public internet—to 50 customer VPCs, several of which also use the overlapping CIDR 10.0.0.0/16. Only unidirectional connections from customers to the API should be allowed. Which connectivity option works despite overlapping CIDRs?',
      id: 'Sebuah penyedia SaaS meng-host API internal di VPC-nya (10.0.0.0/16) dan perlu mengeksposnya secara privat—tanpa melewati internet publik—ke 50 VPC pelanggan, di mana beberapa di antaranya juga memakai CIDR bertabrakan 10.0.0.0/16. Hanya koneksi satu arah dari pelanggan ke API yang boleh diizinkan. Opsi konektivitas mana yang bekerja meski CIDR bertabrakan?'
    },
    options: [
      { en: 'VPC Peering between the provider VPC and all 50 customer VPCs.', id: 'VPC Peering antara VPC penyedia dan seluruh 50 VPC pelanggan.' },
      { en: 'AWS PrivateLink (an Endpoint Service fronted by an NLB in the provider VPC, accessed via Interface VPC Endpoints in each customer VPC).', id: 'AWS PrivateLink (Endpoint Service di depan NLB pada VPC penyedia, diakses lewat Interface VPC Endpoints di masing-masing VPC pelanggan).' },
      { en: 'AWS Transit Gateway attaching all 51 VPCs with overlapping 10.0.0.0/16 CIDRs directly.', id: 'AWS Transit Gateway yang langsung menautkan seluruh 51 VPC dengan CIDR 10.0.0.0/16 yang tumpang tindih.' },
      { en: 'A public Internet Gateway with an NACL allowing all traffic.', id: 'Public Internet Gateway dengan NACL yang mengizinkan semua traffic.' }
    ],
    answer: 1,
    why: {
      en: 'AWS PrivateLink exposes a service behind a Network Load Balancer (or GWLB) as a VPC Endpoint Service, letting hundreds of consumer VPCs connect privately and unidirectionally via Interface VPC Endpoints—even when consumer and provider VPC CIDR blocks overlap.',
      id: 'AWS PrivateLink mengekspos layanan di belakang NLB sebagai VPC Endpoint Service sehingga puluhan/ratusan VPC konsumen bisa terhubung privat satu arah lewat Interface VPC Endpoint meskipun blok CIDR-nya bertabrakan.'
    },
    wrong: [
      { en: 'VPC Peering strictly forbids overlapping CIDR blocks (10.0.0.0/16 cannot peer with 10.0.0.0/16) and creates bidirectional network routing.', id: 'VPC Peering tidak mendukung CIDR yang tumpang tindih dan sifatnya dua arah.' },
      { en: '', id: '' },
      { en: 'Transit Gateway routing tables cannot route cleanly between identical overlapping 10.0.0.0/16 CIDRs without complex NAT workarounds.', id: 'Transit Gateway tidak dapat merutekan langsung blok CIDR 10.0.0.0/16 yang tumpang tindih.' },
      { en: 'An Internet Gateway routes over the public internet and violates the private connectivity requirement.', id: 'Internet Gateway melewati internet publik sehingga melanggar syarat konektivitas privat.' }
    ],
    keywords: [
      ['overlapping CIDR 10.0.0.0/16', 'CIDR bertabrakan', 'VPC Peering gagal; gunakan AWS PrivateLink'],
      ['unidirectional connections from customers to the API', 'ekspos layanan privat satu arah ke banyak VPC', 'AWS PrivateLink (NLB + Endpoint Service + Interface Endpoint)']
    ],
    tip: {
      en: 'Expose service privately to many VPCs + unidirectional + overlapping CIDRs allowed → AWS PrivateLink',
      id: 'Ekspos layanan privat satu arah ke banyak VPC walau CIDR bentrok → AWS PrivateLink'
    }
  },
  {
    id: 'soa-d5-05',
    domain: 5,
    task: '5.1',
    q: {
      en: 'An enterprise connects three VPCs (VPC-A, VPC-B, VPC-C) using VPC Peering: VPC-A is peered with VPC-B, and VPC-B is peered with VPC-C, but instances in VPC-A cannot reach VPC-C. The company plans to grow to 40 VPCs plus two on-premises data centers over Site-to-Site VPN and Direct Connect. Why does VPC-A fail to reach VPC-C, and what is the MOST scalable architecture?',
      id: 'Sebuah perusahaan menghubungkan tiga VPC (VPC-A, VPC-B, VPC-C) memakai VPC Peering: VPC-A di-peer dengan VPC-B, dan VPC-B di-peer dengan VPC-C, tetapi instance di VPC-A tidak bisa menjangkau VPC-C. Perusahaan berencana berkembang menjadi 40 VPC plus dua data center on-premises via Site-to-Site VPN dan Direct Connect. Mengapa VPC-A gagal menjangkau VPC-C, dan apa arsitektur PALING skalabel?'
    },
    options: [
      { en: 'VPC Peering only works inside a single Availability Zone; move all 40 VPCs into one AZ.', id: 'VPC Peering hanya bekerja di satu Availability Zone; pindahkan seluruh 40 VPC ke satu AZ.' },
      { en: 'VPC-B needs a NAT Gateway to forward VPC Peering packets to VPC-C.', id: 'VPC-B membutuhkan NAT Gateway untuk meneruskan paket VPC Peering ke VPC-C.' },
      { en: 'VPC Peering is non-transitive (VPC-A cannot route through VPC-B to VPC-C); adopt AWS Transit Gateway as a central regional hub connecting all 40 VPCs, VPNs, and Direct Connect with transitive routing.', id: 'VPC Peering bersifat non-transitif (VPC-A tidak bisa melewati VPC-B menuju VPC-C); gunakan AWS Transit Gateway sebagai hub regional terpusat untuk menghubungkan seluruh 40 VPC, VPN, dan Direct Connect dengan routing transitif.' },
      { en: 'Replace VPC Peering with Amazon CloudFront distributions between the VPCs.', id: 'Ganti VPC Peering dengan distribusi Amazon CloudFront antar VPC.' }
    ],
    answer: 2,
    why: {
      en: 'VPC Peering does not support transitive routing—a full mesh of 40 VPCs would require 780 peering connections. AWS Transit Gateway acts as a central hub-and-spoke router supporting transitive routing across dozens or thousands of VPCs, Site-to-Site VPNs, and Direct Connect.',
      id: 'VPC Peering tidak bersifat transitif—membuat full mesh untuk 40 VPC butuh 780 koneksi peering. AWS Transit Gateway menjadi hub-and-spoke terpusat dengan routing transitif bagi puluhan hingga ribuan VPC, VPN, dan Direct Connect.'
    },
    wrong: [
      { en: 'VPC Peering works across AZs and even across Regions; the failure is due to non-transitivity.', id: 'VPC Peering bekerja lintas AZ dan lintas Region; kegagalannya murni karena sifat non-transitif.' },
      { en: 'Adding a NAT Gateway in VPC-B does not make VPC Peering transitive.', id: 'Memasang NAT Gateway di VPC-B tidak membuat VPC Peering menjadi transitif.' },
      { en: '', id: '' },
      { en: 'CloudFront is a public edge CDN, not a private inter-VPC router.', id: 'CloudFront adalah CDN publik, bukan router jaringan privat antar VPC.' }
    ],
    keywords: [
      ['VPC-A is peered with VPC-B, and VPC-B is peered with VPC-C, but instances in VPC-A cannot reach VPC-C', 'VPC Peering tidak transitif', 'Non-transitive routing'],
      ['grow to 40 VPCs plus two on-premises data centers', 'banyak VPC + hybrid VPN/DX', 'Gunakan AWS Transit Gateway']
    ],
    tip: {
      en: 'VPC Peering is non-transitive; connecting many VPCs + VPN/Direct Connect → AWS Transit Gateway',
      id: 'VPC Peering non-transitif; hubungkan banyak VPC + VPN/DX terpusat → AWS Transit Gateway'
    }
  },
  {
    id: 'soa-d5-06',
    domain: 5,
    task: '5.1',
    q: {
      en: 'A single-account workload runs across three Availability Zones with heavy outbound internet API calls (50 TB/month). Currently, all three private subnets share a single NAT Gateway in AZ-a. A CloudOps engineer notices both high cross-AZ data transfer costs on AWS Cost Explorer and a single point of failure if AZ-a goes down. What change resolves BOTH reliability and cross-AZ transfer costs?',
      id: 'Sebuah workload single-account berjalan di tiga Availability Zone dengan panggilan API internet keluar yang besar (50 TB/bulan). Saat ini ketiga private subnet berbagi satu NAT Gateway di AZ-a. CloudOps engineer melihat biaya cross-AZ data transfer tinggi di Cost Explorer sekaligus adanya single point of failure jika AZ-a padam. Perubahan apa yang mengatasi reliabilitas SEKALIGUS biaya transfer lintas AZ tersebut?'
    },
    options: [
      { en: 'Keep the single NAT Gateway in AZ-a and increase its EBS volume size.', id: 'Pertahankan satu NAT Gateway di AZ-a lalu perbesar ukuran volume EBS-nya.' },
      { en: 'Replace the NAT Gateway with an Egress-Only Internet Gateway for IPv4.', id: 'Ganti NAT Gateway dengan Egress-Only Internet Gateway untuk IPv4.' },
      { en: 'Disable Route Tables in AZ-b and AZ-c so traffic stops leaving those AZs.', id: 'Matikan Route Table di AZ-b dan AZ-c agar trafik berhenti keluar dari kedua AZ tersebut.' },
      { en: 'Deploy one NAT Gateway in a public subnet in EACH Availability Zone (AZ-a, AZ-b, AZ-c) and update each AZ private subnet route table to point 0.0.0.0/0 to the NAT Gateway in its own local AZ.', id: 'Deploy satu NAT Gateway di public subnet pada MASING-MASING Availability Zone (AZ-a, AZ-b, AZ-c) lalu arahkan route table 0.0.0.0/0 tiap private subnet ke NAT Gateway di AZ lokalnya sendiri.' }
    ],
    answer: 3,
    why: {
      en: 'When AZ-b and AZ-c route 50 TB/month through a shared NAT Gateway in AZ-a, AWS charges cross-AZ data transfer fees (in addition to creating an AZ-a single point of failure). Placing one NAT Gateway per AZ and routing each private subnet locally eliminates cross-AZ data transfer charges and ensures AZ-independent High Availability.',
      id: 'Saat AZ-b dan AZ-c mengirim 50 TB/bulan melewati satu NAT Gateway di AZ-a, timbul biaya transfer data lintas AZ sekaligus single point of failure. Memasang satu NAT Gateway per AZ dan merutekan setiap private subnet ke NAT Gateway di AZ-nya sendiri menghilangkan biaya cross-AZ dan menjaga HA.'
    },
    wrong: [
      { en: 'NAT Gateways are AWS-managed appliances without customer-configurable EBS volumes, and keeping one in AZ-a preserves both the SPOF and cross-AZ fees.', id: 'NAT Gateway tidak memiliki volume EBS yang bisa diubah, dan tetap di satu AZ mempertahankan SPOF serta biaya cross-AZ.' },
      { en: 'Egress-Only Internet Gateways only support IPv6, not IPv4.', id: 'Egress-Only Internet Gateway hanya mendukung IPv6, bukan IPv4.' },
      { en: 'Removing routes breaks internet API calls for instances in AZ-b and AZ-c.', id: 'Menghapus rute akan memutus koneksi API dari instance di AZ-b dan AZ-c.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['share a single NAT Gateway in AZ-a', '1 NAT GW dipakai bersama lintas AZ', 'Menimbulkan biaya cross-AZ transfer + SPOF'],
      ['both reliability and cross-AZ transfer costs', 'HA + hemat cross-AZ', 'Pasang 1 NAT Gateway per AZ dan rutekan secara lokal']
    ],
    tip: {
      en: 'High-volume multi-AZ outbound IPv4 → deploy one NAT Gateway per AZ (HA + eliminates cross-AZ transfer fees)',
      id: 'Trafik keluar IPv4 besar lintas AZ → pasang 1 NAT Gateway per AZ (HA + hapus biaya transfer lintas AZ)'
    }
  },
  {
    id: 'soa-d5-07',
    domain: 5,
    task: '5.1',
    q: {
      en: 'A security team auditing a single AWS account needs three distinct network protection controls: (1) block outbound DNS queries from VPC instances to known malware/command-and-control domains, (2) filter HTTP/HTTPS SQL injection and rate-limit abusive web clients at the ALB/CloudFront layer, and (3) perform stateful deep packet inspection (IDS/IPS with Suricata rules) on VPC ingress/egress traffic. Which set of AWS services matches (1), (2), and (3)?',
      id: 'Tim keamanan yang mengaudit satu akun AWS membutuhkan tiga kontrol proteksi jaringan berbeda: (1) memblokir query DNS keluar dari instance VPC ke domain malware/C2, (2) memfilter SQL injection HTTP/HTTPS serta rate-limiting klien nakal di lapisan ALB/CloudFront, dan (3) melakukan deep packet inspection stateful (IDS/IPS dengan aturan Suricata) pada trafik keluar-masuk VPC. Paket layanan AWS mana yang cocok untuk (1), (2), dan (3)?'
    },
    options: [
      { en: '(1) Route 53 Resolver DNS Firewall, (2) AWS WAF, and (3) AWS Network Firewall.', id: '(1) Route 53 Resolver DNS Firewall, (2) AWS WAF, dan (3) AWS Network Firewall.' },
      { en: '(1) AWS Shield Standard, (2) Security Groups, and (3) VPC Flow Logs.', id: '(1) AWS Shield Standard, (2) Security Groups, dan (3) VPC Flow Logs.' },
      { en: '(1) Amazon Macie, (2) AWS KMS, and (3) AWS CloudTrail.', id: '(1) Amazon Macie, (2) AWS KMS, dan (3) AWS CloudTrail.' },
      { en: '(1) Amazon Inspector, (2) Network ACLs, and (3) Amazon CloudFront OAC.', id: '(1) Amazon Inspector, (2) Network ACLs, dan (3) Amazon CloudFront OAC.' }
    ],
    answer: 0,
    why: {
      en: 'Route 53 Resolver DNS Firewall filters outbound VPC DNS queries against domain allow/block lists; AWS WAF provides Layer 7 HTTP/HTTPS filtering (SQLi, XSS, rate-based rules) on ALB/CloudFront/API Gateway; AWS Network Firewall delivers stateful VPC-level deep packet inspection and Suricata IDS/IPS rules.',
      id: 'Route 53 Resolver DNS Firewall memfilter query DNS keluar VPC; AWS WAF menyaring serangan HTTP Layer 7 (SQLi, rate limiting) di ALB/CloudFront; AWS Network Firewall menjalankan inspeksi paket mendalam stateful/IDS-IPS berbasis Suricata di tingkat VPC.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'Shield Standard mitigates DDoS, Security Groups do not inspect SQLi payloads, and VPC Flow Logs only log metadata without blocking traffic.', id: 'Shield Standard untuk DDoS, SG tidak menyaring SQLi, dan VPC Flow Logs hanya mencatat metadata tanpa memblokir paket.' },
      { en: 'Macie, KMS, and CloudTrail handle S3 PII discovery, encryption keys, and API auditing rather than DNS/WAF/IDS network filtering.', id: 'Macie, KMS, dan CloudTrail untuk PII S3, kunci enkripsi, dan audit API, bukan firewall jaringan.' },
      { en: 'Inspector scans CVEs, NACLs are stateless IP/port filters (not SQLi/rate-limit WAFs), and CloudFront OAC secures S3 origins.', id: 'Inspector memindai CVE, NACL hanya filter IP/port stateless, dan OAC mengamankan origin S3.' }
    ],
    keywords: [
      ['block outbound DNS queries from VPC', 'filter domain DNS keluar', 'Route 53 Resolver DNS Firewall'],
      ['SQL injection and rate-limit abusive web clients', 'filter HTTP Layer 7', 'AWS WAF'],
      ['stateful deep packet inspection (IDS/IPS with Suricata rules)', 'IDS/IPS stateful level VPC', 'AWS Network Firewall']
    ],
    tip: {
      en: 'DNS filtering → Route 53 DNS Firewall; HTTP L7 SQLi/rate limit → AWS WAF; VPC stateful IDS/IPS → AWS Network Firewall',
      id: 'Filter DNS → DNS Firewall; HTTP L7 SQLi/rate limit → AWS WAF; VPC stateful IDS/IPS → AWS Network Firewall'
    }
  },
  {
    id: 'soa-d5-08',
    domain: 5,
    task: '5.1',
    q: {
      en: 'A CloudOps team manages 35 VPCs across multiple Regions and accounts and previously tracked CIDR allocations in a spreadsheet, resulting in overlapping IP blocks that broke Transit Gateway peering. Which AWS networking tool automates planning, tracking, and auditing IPv4/IPv6 CIDR pools across accounts and Regions?',
      id: 'Tim CloudOps mengelola 35 VPC di beberapa Region dan akun, dan sebelumnya mencatat alokasi CIDR di spreadsheet hingga terjadi bentrokan blok IP yang mengganggu Transit Gateway. Alat jaringan AWS mana yang mengotomatisasi perencanaan, pelacakan, dan audit pool CIDR IPv4/IPv6 lintas akun dan Region?'
    },
    options: [
      { en: 'AWS Resource Access Manager alone.', id: 'AWS Resource Access Manager saja.' },
      { en: 'Amazon VPC IP Address Manager (IPAM).', id: 'Amazon VPC IP Address Manager (IPAM).' },
      { en: 'Amazon Route 53 Geoproximity routing.', id: 'Amazon Route 53 Geoproximity routing.' },
      { en: 'AWS Cost and Usage Reports (CUR).', id: 'AWS Cost and Usage Reports (CUR).' }
    ],
    answer: 1,
    why: {
      en: 'Amazon VPC IP Address Manager (IPAM) centrally plans, allocates, monitors, and audits IPv4 and IPv6 CIDR blocks across AWS Organizations accounts and Regions, preventing accidental overlapping VPC CIDRs.',
      id: 'Amazon VPC IP Address Manager (IPAM) merencanakan, mengalokasikan, memantau, dan mengaudit blok CIDR IPv4/IPv6 secara terpusat lintas akun AWS Organizations dan Region sehingga mencegah bentrokan CIDR VPC.'
    },
    wrong: [
      { en: 'AWS RAM can share IPAM pools across accounts, but it does not plan, track, or audit CIDR allocation itself.', id: 'AWS RAM hanya membagikan pool lintas akun, bukan mengelola perencanaan dan audit CIDR.' },
      { en: '', id: '' },
      { en: 'Route 53 Geoproximity routes DNS queries by geographic bias, not VPC CIDR management.', id: 'Route 53 Geoproximity untuk routing DNS geografis, bukan manajemen CIDR VPC.' },
      { en: 'CUR provides detailed billing files in S3, not IP address pool management.', id: 'CUR menyediakan laporan tagihan rinci di S3, bukan pengelolaan alamat IP.' }
    ],
    keywords: [
      ['overlapping IP blocks', 'cegah bentrokan CIDR VPC', 'Amazon VPC IP Address Manager (IPAM)'],
      ['planning, tracking, and auditing IPv4/IPv6 CIDR pools', 'kelola alokasi IP lintas akun & Region', 'Fungsi utama VPC IPAM']
    ],
    tip: {
      en: 'Centrally plan/track/audit VPC CIDRs and avoid overlapping IPs → Amazon VPC IPAM',
      id: 'Rencanakan & lacak alokasi CIDR VPC lintas akun/Region agar tidak bentrok → Amazon VPC IPAM'
    }
  },
  {
    id: 'soa-d5-09',
    domain: 5,
    task: '5.2',
    q: {
      en: 'A hybrid enterprise connects its on-premises data center to an AWS VPC over AWS Direct Connect. Two DNS requirements exist: (1) on-premises servers must resolve private domain names in an Amazon Route 53 Private Hosted Zone (aws.corp.internal), and (2) EC2 instances in the VPC must resolve internal on-premises Active Directory DNS names (onprem.corp.local). Which Route 53 Resolver configuration satisfies BOTH directions?',
      id: 'Sebuah perusahaan hybrid menghubungkan data center on-premises ke VPC AWS lewat AWS Direct Connect. Ada dua kebutuhan DNS: (1) server on-premises harus bisa me-resolve nama domain privat di Amazon Route 53 Private Hosted Zone (aws.corp.internal), dan (2) instance EC2 di VPC harus bisa me-resolve nama DNS Active Directory on-premises (onprem.corp.local). Konfigurasi Route 53 Resolver mana yang memenuhi KEDUA arah tersebut?'
    },
    options: [
      { en: 'Create only a Route 53 public hosted zone and expose internal IPs to the public internet.', id: 'Buat hanya Route 53 public hosted zone dan ekspos IP internal ke internet publik.' },
      { en: 'Configure only an Outbound Endpoint for both directions.', id: 'Konfigurasikan hanya Outbound Endpoint untuk kedua arah.' },
      { en: 'Create a Route 53 Resolver Inbound Endpoint (so on-premises DNS forwarders send aws.corp.internal queries into the VPC) AND a Route 53 Resolver Outbound Endpoint with a Forwarding Rule for onprem.corp.local pointing to on-premises DNS servers.', id: 'Buat Route 53 Resolver Inbound Endpoint (agar DNS forwarder on-premises mengirim query aws.corp.internal ke VPC) DAN Route 53 Resolver Outbound Endpoint dengan Forwarding Rule untuk onprem.corp.local yang menunjuk ke server DNS on-premises.' },
      { en: 'Attach an Internet Gateway and edit /etc/hosts manually on every EC2 instance and on-premises server.', id: 'Pasang Internet Gateway dan edit /etc/hosts secara manual di setiap EC2 dan server on-premises.' }
    ],
    answer: 2,
    why: {
      en: 'Route 53 Resolver Inbound Endpoints provide private VPC IP addresses that accept DNS queries coming FROM on-premises INTO AWS (resolving Private Hosted Zones). Outbound Endpoints paired with Forwarding Rules send matching DNS queries FROM AWS VPCs OUT TO on-premises DNS servers.',
      id: 'Route 53 Resolver Inbound Endpoint menerima query DNS masuk DARI on-premises KE AWS (untuk Private Hosted Zone), sedangkan Outbound Endpoint + Forwarding Rule meneruskan query DNS keluar DARI VPC AWS KE server DNS on-premises.'
    },
    wrong: [
      { en: 'Putting private internal hostnames and IPs into a public hosted zone leaks internal network architecture.', id: 'Menaruh hostname internal ke public hosted zone membocorkan struktur jaringan privat ke publik.' },
      { en: 'An Outbound Endpoint only forwards queries outward from AWS to on-premises; it cannot receive inbound queries from on-premises.', id: 'Outbound Endpoint hanya mengirim query keluar dari AWS ke on-premises, tidak menerima query masuk dari on-premises.' },
      { en: '', id: '' },
      { en: 'Editing /etc/hosts manually across hybrid servers does not scale and breaks dynamic AWS IP resolution.', id: 'Mengedit /etc/hosts manual tidak skalabel dan gagal mengikuti perubahan IP dinamis di AWS.' }
    ],
    keywords: [
      ['on-premises servers must resolve private domain names in an Amazon Route 53 Private Hosted Zone', 'on-prem → AWS DNS', 'Route 53 Resolver Inbound Endpoint'],
      ['EC2 instances in the VPC must resolve internal on-premises', 'AWS → on-prem DNS', 'Route 53 Resolver Outbound Endpoint + Forwarding Rule']
    ],
    tip: {
      en: 'Hybrid DNS: on-prem → AWS PHZ = Inbound Endpoint; AWS VPC → on-prem DNS = Outbound Endpoint + Forwarding Rule',
      id: 'DNS hybrid: on-prem → AWS = Inbound Endpoint; AWS → on-prem = Outbound Endpoint + Forwarding Rule'
    }
  },
  {
    id: 'soa-d5-10',
    domain: 5,
    task: '5.2',
    q: {
      en: 'A security compliance audit requires recording every DNS query made by EC2 instances and Lambda functions inside a VPC—including source instance ID, queried domain name, and response code—and storing those records in Amazon S3 (or CloudWatch Logs) for threat hunting. Which Route 53 feature enables this with minimal operational overhead?',
      id: 'Audit kepatuhan keamanan mewajibkan pencatatan setiap query DNS yang dilakukan oleh instance EC2 dan fungsi Lambda di dalam VPC—termasuk source instance ID, nama domain yang dicari, dan response code—lalu menyimpannya di Amazon S3 (atau CloudWatch Logs) untuk threat hunting. Fitur Route 53 mana yang mengaktifkan ini dengan beban operasional minimal?'
    },
    options: [
      { en: 'Route 53 Domain Registration Privacy Protection.', id: 'Route 53 Domain Registration Privacy Protection.' },
      { en: 'Route 53 Traffic Flow visual policy editor.', id: 'Editor visual Route 53 Traffic Flow.' },
      { en: 'VPC Flow Logs on port 53.', id: 'VPC Flow Logs pada port 53.' },
      { en: 'Route 53 Resolver Query Logging associated with the VPC, sending logs to CloudWatch Logs, Amazon S3, or Amazon Data Firehose.', id: 'Route 53 Resolver Query Logging yang diasosiasikan ke VPC, mengirim log ke CloudWatch Logs, Amazon S3, atau Amazon Data Firehose.' }
    ],
    answer: 3,
    why: {
      en: 'Route 53 Resolver Query Logging captures full DNS query details originating from resources inside associated VPCs (queried domain, query type, response code, source instance ID) and delivers them directly to CloudWatch Logs, S3, or Amazon Data Firehose.',
      id: 'Route 53 Resolver Query Logging mencatat detail lengkap query DNS dari resource di dalam VPC (domain yang diminta, tipe query, response code, instance ID sumber) dan langsung mengirimnya ke CloudWatch Logs, S3, atau Amazon Data Firehose.'
    },
    wrong: [
      { en: 'Domain registration privacy hides WHOIS contact details; it does not log VPC DNS queries.', id: 'Privacy Protection hanya menyembunyikan data kontak WHOIS, bukan mencatat query DNS VPC.' },
      { en: 'Traffic Flow designs routing policies and does not log outbound VPC DNS lookups.', id: 'Traffic Flow untuk merancang kebijakan routing DNS, bukan logging query DNS.' },
      { en: 'VPC Flow Logs only log IP/port metadata (e.g., UDP 53 ACCEPT/REJECT) and NEVER capture the queried domain name inside the DNS packet payload.', id: 'VPC Flow Logs hanya mencatat metadata IP/port dan TIDAK pernah merekam nama domain di dalam isi paket DNS.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['recording every DNS query made by EC2 instances', 'catat semua query DNS dari VPC', 'Route 53 Resolver Query Logging'],
      ['queried domain name, and response code', 'nama domain & kode respons DNS', 'Flow Logs tidak melihat isi paket; pakai Resolver Query Logging']
    ],
    tip: {
      en: 'Log domain names queried by VPC resources → Route 53 Resolver Query Logging (to S3 / CloudWatch / Data Firehose)',
      id: 'Catat nama domain yang di-query resource VPC → Route 53 Resolver Query Logging'
    }
  },
  {
    id: 'soa-d5-11',
    domain: 5,
    task: '5.2',
    q: {
      en: 'A CloudOps engineer manages a multi-Region website in us-east-1 and eu-west-1. Two different DNS routing scenarios arise: (1) for the main production site, users worldwide should automatically be routed to whichever Region gives them the fastest network response time; (2) for a new checkout beta feature, exactly 5% of traffic should go to the new environment while 95% stays on the stable environment. Which two Route 53 routing policies fit (1) and (2)?',
      id: 'Seorang CloudOps engineer mengelola situs multi-Region di us-east-1 dan eu-west-1. Ada dua skenario routing DNS berbeda: (1) untuk situs produksi utama, pengguna di seluruh dunia otomatis diarahkan ke Region dengan waktu respons jaringan tercepat; (2) untuk fitur beta checkout baru, tepat 5% traffic diarahkan ke environment baru dan 95% tetap di environment stabil. Dua kebijakan routing Route 53 mana yang cocok untuk (1) dan (2)?'
    },
    options: [
      { en: '(1) Latency routing policy and (2) Weighted routing policy.', id: '(1) Latency routing policy dan (2) Weighted routing policy.' },
      { en: '(1) Simple routing policy and (2) Failover routing policy.', id: '(1) Simple routing policy dan (2) Failover routing policy.' },
      { en: '(1) Geolocation routing policy and (2) Multivalue Answer routing policy.', id: '(1) Geolocation routing policy dan (2) Multivalue Answer routing policy.' },
      { en: '(1) IP-based routing policy and (2) Geoproximity routing policy.', id: '(1) IP-based routing policy dan (2) Geoproximity routing policy.' }
    ],
    answer: 0,
    why: {
      en: 'Route 53 Latency routing selects the AWS Region that provides the lowest measured network latency for each user, while Weighted routing splits traffic across endpoints according to assigned numeric weights (such as 5 and 95 for canary/A-B testing).',
      id: 'Route 53 Latency routing memilih Region AWS dengan latensi jaringan terendah bagi tiap pengguna, sedangkan Weighted routing membagi porsi traffic sesuai bobot angka (mis. 5 dan 95 untuk canary/A-B testing).'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'Simple routing does not measure regional latency, and Failover routing is active-passive rather than a 5%/95% traffic split.', id: 'Simple routing tidak mengukur latensi, dan Failover bersifat active-passive bukan bagi persentase 5%/95%.' },
      { en: 'Geolocation routes strictly by country/continent (not fastest latency), and Multivalue Answer returns up to 8 healthy IPs rather than exact 5%/95% weights.', id: 'Geolocation berdasarkan negara/benua (bukan latensi tercepat), dan Multivalue Answer tidak membagi bobot 5%/95%.' },
      { en: 'IP-based routes by user CIDR blocks and Geoproximity uses geographic distance plus bias rather than latency + exact 5%/95% weights.', id: 'IP-based berdasarkan blok CIDR pengguna dan Geoproximity memakai jarak geografis + bias, bukan latensi & bobot 5%/95%.' }
    ],
    keywords: [
      ['fastest network response time', 'Region dengan latensi terendah', 'Route 53 Latency routing'],
      ['exactly 5% of traffic should go to the new environment while 95% stays', 'bagi persentase traffic 5%/95%', 'Route 53 Weighted routing']
    ],
    tip: {
      en: 'Lowest latency Region → Latency routing; split % traffic (e.g., 95/5) → Weighted routing',
      id: 'Region paling cepat → Latency routing; bagi persentase traffic → Weighted routing'
    }
  },
  {
    id: 'soa-d5-12',
    domain: 5,
    task: '5.2',
    q: {
      en: 'A media streaming company has three specialized DNS routing requirements across different products: (1) serve region-locked licensing content strictly based on the user country/continent, (2) gradually shift traffic from a busy Region to a neighboring Region by adjusting a geographic bias value, and (3) route traffic from a specific partner ISP CIDR block (203.0.113.0/24) to a dedicated endpoint. Which three Route 53 routing policies match (1), (2), and (3)?',
      id: 'Sebuah perusahaan streaming media memiliki tiga kebutuhan routing DNS khusus: (1) menyajikan konten berlisensi wilayah secara ketat berdasarkan negara/benua pengguna, (2) menggeser sebagian traffic dari Region padat ke Region tetangga secara bertahap dengan mengubah nilai bias geografis, dan (3) mengarahkan traffic dari blok CIDR ISP mitra tertentu (203.0.113.0/24) ke endpoint khusus. Tiga kebijakan routing Route 53 mana yang cocok untuk (1), (2), dan (3)?'
    },
    options: [
      { en: '(1) Latency, (2) Simple, and (3) Failover.', id: '(1) Latency, (2) Simple, dan (3) Failover.' },
      { en: '(1) Geolocation, (2) Geoproximity (with bias), and (3) IP-based routing.', id: '(1) Geolocation, (2) Geoproximity (dengan bias), dan (3) IP-based routing.' },
      { en: '(1) Weighted, (2) Multivalue Answer, and (3) Latency.', id: '(1) Weighted, (2) Multivalue Answer, dan (3) Latency.' },
      { en: '(1) Failover, (2) IP-based, and (3) Simple.', id: '(1) Failover, (2) IP-based, dan (3) Simple.' }
    ],
    answer: 1,
    why: {
      en: 'Geolocation routes strictly by user country/state/continent (ideal for content licensing/localization); Geoproximity routes by physical proximity and lets you expand or shrink an endpoint geographic region using a bias (-99 to +99); IP-based routing maps specific client CIDR blocks directly to chosen endpoints.',
      id: 'Geolocation merutekan ketat berdasarkan negara/benua (cocok untuk lisensi konten); Geoproximity memakai kedekatan geografis + nilai bias (-99 s.d. +99) untuk menggeser cakupan; IP-based routing memetakan blok CIDR pengguna/ISP langsung ke endpoint tertentu.'
    },
    wrong: [
      { en: 'Latency, Simple, and Failover do not support country restrictions, geographic bias, or client CIDR matching.', id: 'Latency, Simple, dan Failover tidak mendukung pembatasan negara, bias geografis, maupun pencocokan CIDR klien.' },
      { en: '', id: '' },
      { en: 'Weighted, Multivalue Answer, and Latency do not enforce country licensing or client CIDR-based routing.', id: 'Weighted, Multivalue Answer, dan Latency tidak mendukung aturan negara atau blok CIDR klien.' },
      { en: 'Failover is active-passive and Simple cannot match client CIDR blocks.', id: 'Failover adalah active-passive dan Simple tidak dapat mencocokkan blok CIDR klien.' }
    ],
    keywords: [
      ['strictly based on the user country/continent', 'berdasarkan negara/benua', 'Route 53 Geolocation'],
      ['adjusting a geographic bias value', 'jarak geografis + bias', 'Route 53 Geoproximity'],
      ['specific partner ISP CIDR block', 'berdasarkan blok CIDR pengguna', 'Route 53 IP-based routing']
    ],
    tip: {
      en: 'Country/continent → Geolocation; distance + bias → Geoproximity; client CIDR block → IP-based routing',
      id: 'Negara/benua → Geolocation; jarak + bias → Geoproximity; blok CIDR klien → IP-based routing'
    }
  },
  {
    id: 'soa-d5-13',
    domain: 5,
    task: '5.2',
    q: {
      en: 'An operations team wants Route 53 to return up to 8 healthy IP addresses at random for client-side load distribution while automatically omitting any endpoint whose health check fails—AND for the apex domain (example.com) pointing to an Application Load Balancer, they need a record type that works at the zone apex without violating DNS RFC rules. Which Route 53 features should they use?',
      id: 'Tim operasi ingin Route 53 mengembalikan hingga 8 alamat IP sehat secara acak untuk distribusi beban di sisi klien sambil otomatis mengecualikan endpoint yang health check-nya gagal—DAN untuk domain puncak/apex (example.com) yang menunjuk ke Application Load Balancer, mereka butuh tipe record yang sah di zone apex tanpa melanggar aturan DNS. Fitur Route 53 mana yang harus dipakai?'
    },
    options: [
      { en: 'Simple routing with a CNAME record at the zone apex.', id: 'Simple routing dengan record CNAME di zone apex.' },
      { en: 'Failover routing with an NS record pointing to the ALB.', id: 'Failover routing dengan record NS yang menunjuk ke ALB.' },
      { en: 'Multivalue Answer routing (returns up to 8 healthy records with health checks) and an Alias A/AAAA record for the zone apex pointing to the ALB.', id: 'Multivalue Answer routing (mengembalikan hingga 8 record sehat dengan health check) serta Alias A/AAAA record untuk zone apex yang menunjuk ke ALB.' },
      { en: 'Geolocation routing with a TXT record pointing to the ALB.', id: 'Geolocation routing dengan record TXT yang menunjuk ke ALB.' }
    ],
    answer: 2,
    why: {
      en: 'Route 53 Multivalue Answer routing responds with up to 8 healthy records selected at random (checking endpoint health, unlike Simple routing). For the zone apex (example.com), DNS standards forbid CNAME records, so Route 53 Alias records (A/AAAA) are required to point directly to an ALB, CloudFront distribution, or S3 website.',
      id: 'Route 53 Multivalue Answer routing mengembalikan hingga 8 IP sehat sekaligus sambil memfilter endpoint yang mati. Untuk zone apex (example.com), standar DNS melarang CNAME sehingga harus memakai Alias record (A/AAAA) ke ALB/CloudFront.'
    },
    wrong: [
      { en: 'Simple routing does not filter individual IPs by health check, and DNS standards forbid placing a CNAME record at the zone apex.', id: 'Simple routing tidak memfilter health check per IP, dan CNAME dilarang pada zone apex.' },
      { en: 'Failover returns only the active primary (or secondary), not up to 8 healthy IPs, and NS records delegate DNS zones rather than routing to an ALB.', id: 'Failover hanya mengembalikan primary/secondary aktif, dan NS record untuk delegasi zona DNS.' },
      { en: '', id: '' },
      { en: 'TXT records hold verification metadata, not IP routing targets for an ALB.', id: 'TXT record hanya menyimpan teks verifikasi, bukan target routing ALB.' }
    ],
    keywords: [
      ['return up to 8 healthy IP addresses', 'hingga 8 IP sehat dengan health check', 'Route 53 Multivalue Answer routing'],
      ['apex domain (example.com) pointing to an Application Load Balancer', 'zone apex ke ALB (CNAME tidak boleh)', 'Route 53 Alias record (A/AAAA)']
    ],
    tip: {
      en: 'Up to 8 healthy IPs → Multivalue Answer; zone apex (example.com) to ALB/CloudFront → Alias record (never CNAME)',
      id: 'Hingga 8 IP sehat → Multivalue Answer; zone apex ke ALB/CloudFront → Alias record (bukan CNAME)'
    }
  },
  {
    id: 'soa-d5-14',
    domain: 5,
    task: '5.2',
    q: {
      en: 'A CloudOps engineer hosts a static web frontend in a private Amazon S3 bucket behind Amazon CloudFront. Users must ONLY be able to access the files through CloudFront—direct S3 URLs must be rejected—while keeping S3 Block Public Access enabled. What is the current AWS-recommended way to configure this?',
      id: 'Seorang CloudOps engineer meng-host frontend web statis di bucket Amazon S3 privat di belakang Amazon CloudFront. Pengguna HANYA boleh mengakses file melalui CloudFront—URL S3 langsung harus ditolak—sambil tetap menyalakan S3 Block Public Access. Apa cara rekomendasi AWS saat ini untuk mengonfigurasinya?'
    },
    options: [
      { en: 'Turn off S3 Block Public Access and attach a public read bucket policy.', id: 'Matikan S3 Block Public Access dan pasang bucket policy publik read.' },
      { en: 'Move the static files onto an EC2 instance behind a Network Load Balancer.', id: 'Pindahkan file statis ke instance EC2 di belakang Network Load Balancer.' },
      { en: 'Generate pre-signed S3 URLs manually every hour and paste them into HTML.', id: 'Buat pre-signed URL S3 secara manual tiap jam lalu tempel ke HTML.' },
      { en: 'Configure CloudFront Origin Access Control (OAC) on the S3 origin and update the S3 bucket policy to allow s3:GetObject only from the CloudFront service principal conditioned on your distribution ARN (AWS:SourceArn).', id: 'Konfigurasikan CloudFront Origin Access Control (OAC) pada origin S3 lalu perbarui S3 bucket policy agar mengizinkan s3:GetObject hanya dari principal CloudFront dengan kondisi ARN distribusi (AWS:SourceArn).' }
    ],
    answer: 3,
    why: {
      en: 'CloudFront Origin Access Control (OAC)—the modern successor to legacy OAI—signs requests to private S3 origins (including SSE-KMS buckets) while keeping S3 Block Public Access enabled and restricting the bucket policy strictly to your CloudFront distribution ARN.',
      id: 'CloudFront Origin Access Control (OAC) adalah cara modern rekomendasi AWS untuk mengakses origin S3 privat secara aman (termasuk bucket terenkripsi SSE-KMS) sambil tetap menjaga S3 Block Public Access aktif dan membatasi bucket policy hanya ke ARN distribusi CloudFront-mu.'
    },
    wrong: [
      { en: 'Making the S3 bucket public violates the requirement to block direct S3 URLs and keep Block Public Access enabled.', id: 'Membuka bucket S3 ke publik melanggar syarat memblokir akses langsung URL S3.' },
      { en: 'Serving static assets from EC2 adds unnecessary servers and operational overhead.', id: 'Menyajikan aset statis dari EC2 menambah beban server yang tidak perlu.' },
      { en: 'Hourly manual pre-signed URLs are operationally unworkable for a production website.', id: 'Membuat pre-signed URL manual tiap jam tidak layak untuk website produksi.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['ONLY be able to access the files through CloudFront', 'S3 privat hanya lewat CloudFront', 'CloudFront Origin Access Control (OAC)'],
      ['keeping S3 Block Public Access enabled', 'bucket tetap privat', 'Bucket policy izinkan CloudFront dengan AWS:SourceArn']
    ],
    tip: {
      en: 'Private S3 bucket accessible ONLY via CloudFront → Origin Access Control (OAC) + S3 bucket policy',
      id: 'Bucket S3 privat hanya bisa diakses lewat CloudFront → Origin Access Control (OAC)'
    }
  },
  {
    id: 'soa-d5-15',
    domain: 5,
    task: '5.2',
    q: {
      en: 'A multiplayer gaming platform uses custom non-HTTP UDP protocols across Regions in North America, Europe, and Asia. Players need consistent low-jitter connections entering the AWS global network as close to them as possible, corporate partners require two static IP addresses for firewall allowlisting, and regional failover must happen in seconds without being delayed by client DNS TTL caching. Which AWS service is the BEST fit?',
      id: 'Sebuah platform game multiplayer memakai protokol UDP non-HTTP kustom di Region Amerika Utara, Eropa, dan Asia. Pemain butuh koneksi stabil rendah jitter yang masuk ke jaringan global AWS sedekat mungkin, mitra korporat meminta dua alamat IP statis untuk firewall allowlist, dan failover lintas Region harus terjadi dalam hitungan detik tanpa tertahan cache TTL DNS klien. Layanan AWS mana yang PALING tepat?'
    },
    options: [
      { en: 'AWS Global Accelerator (providing two static Anycast IPs, TCP/UDP routing over the AWS global backbone, and rapid health-checked regional failover independent of DNS caching).', id: 'AWS Global Accelerator (menyediakan dua IP Anycast statis, routing TCP/UDP di jaringan backbone global AWS, serta failover regional cepat yang tidak terhambat cache DNS).' },
      { en: 'Amazon CloudFront caching UDP packets at Edge Locations.', id: 'Amazon CloudFront yang meng-cache paket UDP di Edge Locations.' },
      { en: 'Amazon Route 53 Failover routing with a 24-hour DNS TTL.', id: 'Amazon Route 53 Failover routing dengan TTL DNS 24 jam.' },
      { en: 'Amazon S3 Transfer Acceleration.', id: 'Amazon S3 Transfer Acceleration.' }
    ],
    answer: 0,
    why: {
      en: 'AWS Global Accelerator assigns two static global Anycast IP addresses, routes TCP and UDP traffic over the private AWS global backbone from the nearest edge point of presence, and performs sub-minute health-checked failover without depending on client DNS TTL caches.',
      id: 'AWS Global Accelerator memberikan dua IP Anycast statis global, merutekan trafik TCP dan UDP lewat backbone privat AWS dari edge terdekat, serta melakukan failover regional cepat tanpa menunggu TTL DNS klien kedaluwarsa.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'CloudFront is an HTTP/HTTPS CDN and does not route arbitrary non-HTTP UDP game protocols or provide two static anycast IPs for NLB/EC2 UDP.', id: 'CloudFront adalah CDN HTTP/HTTPS dan tidak merutekan protokol UDP non-HTTP kustom.' },
      { en: 'A 24-hour DNS TTL causes clients to cache failed regional IPs for up to a day, violating fast failover and static IP requirements.', id: 'TTL DNS 24 jam membuat klien menyimpan IP mati hingga sehari penuh dan tidak menyediakan IP Anycast statis.' },
      { en: 'S3 Transfer Acceleration only accelerates HTTP uploads/downloads to Amazon S3 buckets.', id: 'S3 Transfer Acceleration hanya mempercepat upload/download HTTP ke bucket S3.' }
    ],
    keywords: [
      ['non-HTTP UDP protocols', 'protokol TCP/UDP non-HTTP', 'AWS Global Accelerator (bukan CloudFront)'],
      ['two static IP addresses', '2 IP Anycast statis', 'Global Accelerator + failover cepat bebas DNS TTL']
    ],
    tip: {
      en: 'Static Anycast IPs + non-HTTP TCP/UDP + instant failover bypassing DNS TTL → AWS Global Accelerator',
      id: 'IP Anycast statis + TCP/UDP non-HTTP + failover cepat bebas DNS TTL → AWS Global Accelerator'
    }
  },
  {
    id: 'soa-d5-16',
    domain: 5,
    task: '5.3',
    q: {
      en: 'An EC2 instance in VPC-A cannot connect over TCP port 5432 to an Amazon RDS instance in VPC-B connected via AWS Transit Gateway. Rather than manually inspecting dozens of route tables, Security Groups, NACLs, and Transit Gateway attachments across both VPCs, the CloudOps engineer wants an AWS diagnostic tool that statically models the network configuration and pinpoints the exact blocking rule without sending live packets. Which tool should the engineer run?',
      id: 'Sebuah instance EC2 di VPC-A tidak bisa terhubung ke port TCP 5432 pada Amazon RDS di VPC-B yang tersambung lewat AWS Transit Gateway. Alih-alih memeriksa manual puluhan route table, Security Group, NACL, dan attachment Transit Gateway di kedua VPC, CloudOps engineer menginginkan alat diagnostik AWS yang memodelkan konfigurasi jaringan secara statis dan langsung menunjukkan aturan pemblokirnya tanpa mengirim paket nyata. Alat mana yang harus dijalankan?'
    },
    options: [
      { en: 'Amazon GuardDuty.', id: 'Amazon GuardDuty.' },
      { en: 'Amazon VPC Reachability Analyzer.', id: 'Amazon VPC Reachability Analyzer.' },
      { en: 'AWS Trusted Advisor.', id: 'AWS Trusted Advisor.' },
      { en: 'Amazon Athena.', id: 'Amazon Athena.' }
    ],
    answer: 1,
    why: {
      en: 'VPC Reachability Analyzer performs static configuration analysis between a chosen source and destination (even across Transit Gateways, VPC Peering, and accounts) without transmitting actual traffic, immediately reporting whether the path is reachable and identifying the exact blocking Security Group, NACL, or route table.',
      id: 'VPC Reachability Analyzer menganalisis jalur konfigurasi secara statis antara sumber dan tujuan (termasuk lintas Transit Gateway dan VPC Peering) tanpa mengirim paket nyata, lalu langsung menunjukkan Security Group, NACL, atau route table mana yang memblokir koneksi.'
    },
    wrong: [
      { en: 'GuardDuty detects malicious threats from logs; it does not perform static source-to-destination path diagnostics.', id: 'GuardDuty mendeteksi ancaman dari log, bukan analisis jalur konektivitas sumber-ke-tujuan.' },
      { en: '', id: '' },
      { en: 'Trusted Advisor checks general account best practices and does not trace specific port 5432 paths across Transit Gateway.', id: 'Trusted Advisor mengecek best practice umum akun, bukan melacak jalur port 5432 lintas Transit Gateway.' },
      { en: 'Athena queries log files in S3 and does not statically model VPC route tables and security rules.', id: 'Athena hanya menjalankan SQL pada log di S3, bukan memodelkan konfigurasi rute & firewall VPC.' }
    ],
    keywords: [
      ['statically models the network configuration', 'analisis jalur konfigurasi tanpa paket', 'Amazon VPC Reachability Analyzer'],
      ['pinpoints the exact blocking rule without sending live packets', 'tunjukkan langsung SG/NACL/rute pemblokir', 'VPC Reachability Analyzer']
    ],
    tip: {
      en: 'Diagnose blocked VPC/TGW path & find exact blocking SG/NACL/route without sending packets → VPC Reachability Analyzer',
      id: 'Cari SG/NACL/route table yang memblokir jalur VPC tanpa kirim paket → VPC Reachability Analyzer'
    }
  },
  {
    id: 'soa-d5-17',
    domain: 5,
    task: '5.3',
    q: {
      en: 'A security engineer investigates suspected data exfiltration from an EC2 instance. The engineer enables VPC Flow Logs and expects to inspect the HTTP headers and file contents inside the packets leaving the EC2 instance. What can VPC Flow Logs actually show, and what is needed if full packet payload inspection is required?',
      id: 'Seorang security engineer menyelidiki dugaan pencurian data dari sebuah instance EC2. Engineer mengaktifkan VPC Flow Logs dan berharap dapat memeriksa HTTP header serta isi file di dalam paket yang keluar dari EC2 tersebut. Apa yang sebenarnya bisa ditampilkan VPC Flow Logs, dan apa yang dibutuhkan jika inspeksi isi payload paket penuh diperlukan?'
    },
    options: [
      { en: 'VPC Flow Logs capture complete unencrypted HTTP headers and file contents by default.', id: 'VPC Flow Logs menangkap seluruh HTTP header dan isi file secara default.' },
      { en: 'VPC Flow Logs only log DNS domain names and IAM user ARNs.', id: 'VPC Flow Logs hanya mencatat nama domain DNS dan ARN IAM user.' },
      { en: 'VPC Flow Logs capture IP traffic metadata only (source/destination IP, ports, protocol, byte/packet counts, and ACCEPT/REJECT)—never packet contents; for deep packet payload inspection, use VPC Traffic Mirroring or AWS Network Firewall.', id: 'VPC Flow Logs hanya mencatat metadata trafik IP (IP sumber/tujuan, port, protokol, jumlah byte/paket, dan ACCEPT/REJECT)—bukan isi paket; untuk inspeksi isi payload paket, gunakan VPC Traffic Mirroring atau AWS Network Firewall.' },
      { en: 'VPC Flow Logs automatically decrypt TLS traffic and store the payloads in CloudWatch Metrics.', id: 'VPC Flow Logs otomatis mendekripsi trafik TLS dan menyimpan payload-nya di CloudWatch Metrics.' }
    ],
    answer: 2,
    why: {
      en: 'VPC Flow Logs record network flow metadata (source/destination IP, ports, protocol, packet/byte counts, ACCEPT/REJECT) at the VPC, subnet, or ENI level—they NEVER capture packet payloads or HTTP contents. Inspecting actual packet contents requires VPC Traffic Mirroring (to an IDS/packet analyzer) or AWS Network Firewall.',
      id: 'VPC Flow Logs hanya merekam metadata aliran jaringan (IP, port, protokol, jumlah byte/paket, ACCEPT/REJECT) dan TIDAK PERNAH merekam isi paket. Untuk memeriksa isi payload paket dibutuhkan VPC Traffic Mirroring atau AWS Network Firewall.'
    },
    wrong: [
      { en: 'VPC Flow Logs never capture HTTP headers, request bodies, or file contents.', id: 'VPC Flow Logs tidak pernah menangkap HTTP header atau isi file.' },
      { en: 'VPC Flow Logs do not record DNS domain names or IAM user ARNs.', id: 'VPC Flow Logs tidak mencatat nama domain DNS maupun ARN IAM user.' },
      { en: '', id: '' },
      { en: 'VPC Flow Logs cannot decrypt TLS or store packet payloads in CloudWatch Metrics.', id: 'VPC Flow Logs tidak bisa mendekripsi TLS maupun menyimpan payload di CloudWatch Metrics.' }
    ],
    keywords: [
      ['VPC Flow Logs', 'log trafik jaringan VPC', 'Hanya mencatat metadata (IP, port, ACCEPT/REJECT)'],
      ['inspect the HTTP headers and file contents inside the packets', 'isi payload paket', 'VPC Flow Logs TIDAK mencatat isi paket (pakai Traffic Mirroring / Network Firewall)']
    ],
    tip: {
      en: 'VPC Flow Logs = IP/port/ACCEPT-REJECT metadata ONLY, NEVER packet contents (payloads → Traffic Mirroring / Network Firewall)',
      id: 'VPC Flow Logs = HANYA metadata (IP/port/ACCEPT-REJECT), BUKAN isi paket'
    }
  },
  {
    id: 'soa-d5-18',
    domain: 5,
    task: '5.3',
    q: {
      en: 'A CloudOps engineer creates a new custom Network ACL for a public web subnet to harden security. The engineer adds Inbound rule 100 allowing TCP port 443 from 0.0.0.0/0 and Outbound rule 100 allowing TCP port 443 to 0.0.0.0/0, leaving the default deny-all rule at the end. Immediately afterward, users can no longer load the HTTPS website and VPC Flow Logs show inbound ACCEPT on port 443 followed by outbound REJECT on high random ports. Why did the site break?',
      id: 'Seorang CloudOps engineer membuat Network ACL kustom baru untuk public web subnet. Engineer menambahkan aturan Inbound 100 mengizinkan TCP port 443 dari 0.0.0.0/0 dan Outbound 100 mengizinkan TCP port 443 ke 0.0.0.0/0, membiarkan aturan default deny-all di bawah. Seketika pengguna tidak bisa membuka situs HTTPS dan VPC Flow Logs menunjukkan inbound ACCEPT di port 443 diikuti outbound REJECT di port tinggi acak. Mengapa situs itu gagal diakses?'
    },
    options: [
      { en: 'The EC2 Security Group needs an inbound rule for port 80.', id: 'Security Group EC2 membutuhkan aturan inbound untuk port 80.' },
      { en: 'The Internet Gateway blocked the return packets because port 443 is encrypted.', id: 'Internet Gateway memblokir paket balasan karena port 443 terenkripsi.' },
      { en: 'Route 53 deleted the domain A record when the NACL changed.', id: 'Route 53 menghapus A record domain saat NACL diubah.' },
      { en: 'NACLs are stateless, so outbound return traffic from the web server goes to the client random ephemeral ports (1024–65535), not port 443; add an outbound NACL rule allowing TCP 1024–65535 to 0.0.0.0/0.', id: 'NACL bersifat stateless, sehingga trafik balasan keluar dari web server menuju ephemeral ports acak klien (1024–65535), bukan port 443; tambahkan aturan outbound NACL yang mengizinkan TCP 1024–65535 ke 0.0.0.0/0.' }
    ],
    answer: 3,
    why: {
      en: 'Because Network ACLs are stateless, return packets from the web server to the user browser use ephemeral destination ports (typically 1024–65535). Allowing only outbound port 443 causes the NACL to REJECT every response packet back to clients.',
      id: 'Karena NACL bersifat stateless, paket balasan dari server ke browser klien dikirim ke ephemeral ports tujuan (1024–65535). Mengizinkan outbound hanya port 443 membuat seluruh paket balasan ditolak (REJECT) oleh NACL.'
    },
    wrong: [
      { en: 'The VPC Flow Log clearly shows inbound port 443 was ACCEPTed and outbound high random ports were REJECTed by the stateless NACL.', id: 'VPC Flow Log jelas menunjukkan inbound port 443 ACCEPT dan outbound port tinggi acak REJECT akibat NACL stateless.' },
      { en: 'Internet Gateways do not block encrypted HTTPS return traffic.', id: 'Internet Gateway tidak memblokir paket balasan HTTPS.' },
      { en: 'Editing a VPC NACL has no effect on Route 53 DNS records.', id: 'Mengubah NACL tidak memengaruhi DNS record Route 53.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['custom Network ACL', 'NACL bersifat stateless', 'Return traffic harus diizinkan eksplisit'],
      ['outbound REJECT on high random ports', 'port tinggi acak ditolak saat keluar', 'Izinkan outbound ephemeral ports TCP 1024–65535 di NACL']
    ],
    tip: {
      en: 'Custom NACL allows inbound 443 but Flow Logs show outbound REJECT on high ports → allow outbound ephemeral ports (1024–65535)',
      id: 'NACL izinkan inbound 443 tapi Flow Log tampilkan outbound REJECT di port tinggi → buka outbound ephemeral ports (1024–65535)'
    }
  },
  {
    id: 'soa-d5-19',
    domain: 5,
    task: '5.3',
    q: {
      en: 'Users report intermittent HTTP 502 Bad Gateway and 504 Gateway Timeout errors on a web application behind an Application Load Balancer, and the CloudOps engineer needs to determine which specific backend EC2 target IP, request path, and backend processing time caused each 502/504 response. Which networking log should the engineer enable and analyze with Amazon Athena?',
      id: 'Pengguna melaporkan error HTTP 502 Bad Gateway dan 504 Gateway Timeout secara sporadis pada aplikasi web di belakang Application Load Balancer. CloudOps engineer perlu mengetahui IP target EC2 backend spesifik mana, path request mana, dan waktu proses backend berapa yang memicu setiap 502/504 tersebut. Log jaringan mana yang harus diaktifkan dan dianalisis dengan Amazon Athena?'
    },
    options: [
      { en: 'ELB (ALB) Access Logs delivered to Amazon S3, then queried with Amazon Athena to inspect elb_status_code, target_status_code, target:port, and target_processing_time.', id: 'ELB (ALB) Access Logs yang dikirim ke Amazon S3, lalu di-query dengan Amazon Athena untuk memeriksa elb_status_code, target_status_code, target:port, dan target_processing_time.' },
      { en: 'AWS CloudTrail Management Events.', id: 'AWS CloudTrail Management Events.' },
      { en: 'Amazon VPC Flow Logs.', id: 'Amazon VPC Flow Logs.' },
      { en: 'Route 53 Resolver Query Logs.', id: 'Route 53 Resolver Query Logs.' }
    ],
    answer: 0,
    why: {
      en: 'ALB Access Logs capture request-level HTTP details for every request handled by the load balancer—including client IP, request URL, target IP/port, elb_status_code, target_status_code, and target_processing_time—making Athena queries ideal for pinpointing 502/504 root causes.',
      id: 'ALB Access Logs mencatat detail setiap request HTTP termasuk IP klien, URL, IP/port target backend, elb_status_code, target_status_code, dan target_processing_time, sehingga sangat tepat dianalisis memakai Amazon Athena untuk melacak sumber 502/504.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'CloudTrail records AWS control-plane API calls (like ModifyListener), not end-user HTTP 502/504 web requests.', id: 'CloudTrail mencatat panggilan API manajemen AWS, bukan request HTTP 502/504 dari pengguna web.' },
      { en: 'VPC Flow Logs only log IP/port metadata and do not see HTTP paths, 502/504 status codes, or backend processing latency.', id: 'VPC Flow Logs hanya mencatat metadata IP/port dan tidak melihat path HTTP atau status 502/504.' },
      { en: 'Route 53 Query Logs record DNS lookups, not ALB HTTP status codes.', id: 'Route 53 Query Logs hanya mencatat pencarian DNS, bukan kode status HTTP ALB.' }
    ],
    keywords: [
      ['HTTP 502 Bad Gateway and 504 Gateway Timeout', 'error HTTP 5xx di ALB', 'Aktifkan ELB (ALB) Access Logs'],
      ['specific backend EC2 target IP, request path, and backend processing time', 'detail target, URL & latensi backend', 'Query ELB Access Logs di S3 memakai Amazon Athena']
    ],
    tip: {
      en: 'Troubleshoot ALB 502/504, target IP & request latency → ELB Access Logs in S3 + Amazon Athena',
      id: 'Troubleshoot error ALB 502/504, IP target & latensi request → ELB Access Logs di S3 + Amazon Athena'
    }
  },
  {
    id: 'soa-d5-20',
    domain: 5,
    task: '5.3',
    q: {
      en: 'After deploying a new Amazon CloudFront distribution in front of an ALB, CloudFront logs show a Cache Hit Ratio of only 4%, causing heavy origin load. Investigation reveals that the Cache Policy forwards all incoming HTTP headers (Accept-Language, User-Agent, Authorization), all cookies, and all query strings as part of the Cache Key—even though the origin only needs the currency query parameter to render different content and only needs the User-Agent header for analytics without varying the cached response. How should the engineer fix the low cache hit ratio?',
      id: 'Setelah men-deploy distribusi Amazon CloudFront baru di depan ALB, log CloudFront menunjukkan Cache Hit Ratio hanya 4% sehingga beban origin tinggi. Investigasi menunjukkan Cache Policy meneruskan semua header HTTP (Accept-Language, User-Agent, Authorization), semua cookie, dan semua query string ke dalam Cache Key—padahal origin hanya butuh parameter query currency untuk membedakan isi halaman, dan header User-Agent hanya untuk analitik origin tanpa mengubah isi cache. Bagaimana engineer memperbaiki Cache Hit Ratio yang rendah ini?'
    },
    options: [
      { en: 'Run a CloudFront wildcard invalidation (/*) every 5 minutes.', id: 'Jalankan CloudFront invalidation wildcard (/*) setiap 5 menit.' },
      { en: 'Update the CloudFront Cache Policy so the Cache Key includes ONLY the currency query string (removing unneeded headers and cookies), and move User-Agent to an Origin Request Policy so it is forwarded to the origin without fragmenting the cache.', id: 'Perbarui CloudFront Cache Policy agar Cache Key HANYA menyertakan query string currency (menghapus header dan cookie yang tak perlu), lalu pindahkan User-Agent ke Origin Request Policy agar diteruskan ke origin tanpa memecah cache.' },
      { en: 'Lower the CloudFront Minimum TTL and Maximum TTL to 0 seconds.', id: 'Turunkan Minimum TTL dan Maximum TTL CloudFront menjadi 0 detik.' },
      { en: 'Disable gzip/Brotli compression on the CloudFront distribution.', id: 'Matikan kompresi gzip/Brotli pada distribusi CloudFront.' }
    ],
    answer: 1,
    why: {
      en: 'Including unnecessary headers, cookies, and query strings in the CloudFront Cache Key fragments the cache so almost every request becomes a Cache Miss. Trimming the Cache Policy to only currency maximizes cache hits, while an Origin Request Policy still passes User-Agent to the origin without adding it to the Cache Key.',
      id: 'Memasukkan terlalu banyak header, cookie, dan query string ke Cache Key memecah cache sehingga hampir semua request menjadi Cache Miss. Merapikan Cache Policy hanya ke currency menaikkan Cache Hit Ratio, sementara Origin Request Policy tetap meneruskan User-Agent ke origin tanpa memecah cache.'
    },
    wrong: [
      { en: 'Running invalidations every 5 minutes purges cached objects and makes the cache hit ratio even worse.', id: 'Menjalankan invalidation tiap 5 menit justru menghapus cache dan makin memperburuk Cache Hit Ratio.' },
      { en: '', id: '' },
      { en: 'Setting TTL to 0 disables caching entirely and sends 100% of requests to the origin.', id: 'Menyetel TTL ke 0 mematikan caching sepenuhnya sehingga 100% request menghantam origin.' },
      { en: 'Disabling compression increases payload size and latency without improving the Cache Hit Ratio.', id: 'Mematikan kompresi memperbesar ukuran payload tanpa memperbaiki Cache Hit Ratio.' }
    ],
    keywords: [
      ['Cache Hit Ratio of only 4%', 'rasio cache hit sangat rendah', 'Cache Key terlalu ramai header/cookie/query'],
      ['only needs the User-Agent header for analytics without varying the cached response', 'teruskan ke origin tanpa masuk Cache Key', 'Pisahkan Cache Policy vs Origin Request Policy']
    ],
    tip: {
      en: 'Low CloudFront cache hit ratio → minimize Cache Policy (Cache Key) and put origin-only headers in Origin Request Policy',
      id: 'CloudFront Cache Hit rendah → rapikan Cache Policy (Cache Key) & taruh header khusus origin di Origin Request Policy'
    }
  },
  {
    id: 'soa-d5-21',
    domain: 5,
    task: '5.3',
    q: {
      en: 'A marketing team updates promo-banner.jpg in Amazon S3 behind CloudFront, but customers continue seeing the old banner because CloudFront has a 24-hour TTL. The team needs an immediate one-time fix right now AND a best-practice long-term process for future asset updates that avoids recurring invalidation charges and propagation delays. What should the CloudOps engineer recommend?',
      id: 'Tim marketing memperbarui promo-banner.jpg di Amazon S3 di belakang CloudFront, tetapi pelanggan masih melihat banner lama karena CloudFront memiliki TTL 24 jam. Tim butuh perbaikan darurat satu kali sekarang SEKALIGUS proses jangka panjang terbaik untuk pembaruan aset berikutnya agar terhindar dari biaya invalidation berulang dan jeda propagasi. Apa rekomendasi CloudOps engineer?'
    },
    options: [
      { en: 'Delete and recreate the entire CloudFront distribution every time an image changes.', id: 'Hapus dan buat ulang seluruh distribusi CloudFront setiap kali gambar berubah.' },
      { en: 'Set the S3 bucket to S3 Glacier Deep Archive so CloudFront always fetches fresh copies.', id: 'Ubah bucket S3 ke S3 Glacier Deep Archive agar CloudFront selalu mengambil salinan baru.' },
      { en: 'Create a targeted CloudFront Invalidation for /promo-banner.jpg right now for the urgent fix, and adopt versioned object filenames (such as promo-banner-v2.jpg or content hashes) long term alongside appropriate Cache-Control / TTL headers.', id: 'Buat CloudFront Invalidation spesifik untuk /promo-banner.jpg sekarang untuk perbaikan cepat, lalu terapkan penamaan file berversi (seperti promo-banner-v2.jpg atau hash konten) untuk jangka panjang bersama header Cache-Control / TTL yang tepat.' },
      { en: 'Disable CloudFront permanently and serve all global traffic directly from S3.', id: 'Matikan CloudFront permanen dan layani seluruh traffic global langsung dari S3.' }
    ],
    answer: 2,
    why: {
      en: 'A targeted CloudFront Invalidation clears the stale /promo-banner.jpg from Edge Locations immediately for an urgent overwrite. Long term, versioned filenames (promo-banner-v2.jpg) bypass stale caches immediately, avoid invalidation costs at scale, and let you keep long TTLs for high cache hit ratios.',
      id: 'CloudFront Invalidation spesifik segera membersihkan /promo-banner.jpg basi dari Edge saat darurat. Untuk jangka panjang, penamaan file berversi (promo-banner-v2.jpg) langsung menampilkan versi baru tanpa biaya invalidation dan tetap menjaga TTL panjang.'
    },
    wrong: [
      { en: 'Recreating a CloudFront distribution causes downtime and takes far longer than a targeted invalidation.', id: 'Menghapus dan membuat ulang distribusi CloudFront menyebabkan downtime dan jauh lebih lama.' },
      { en: 'S3 Glacier Deep Archive cannot serve live CloudFront web images.', id: 'S3 Glacier Deep Archive tidak bisa melayani gambar web CloudFront secara langsung.' },
      { en: '', id: '' },
      { en: 'Disabling CloudFront hurts global latency and increases origin data transfer costs.', id: 'Mematikan CloudFront memperburuk latensi global dan menaikkan biaya transfer data origin.' }
    ],
    keywords: [
      ['customers continue seeing the old banner because CloudFront has a 24-hour TTL', 'konten lama / stale di CloudFront', 'Invalidation untuk darurat'],
      ['avoids recurring invalidation charges and propagation delays', 'best practice jangka panjang', 'Gunakan versioned filenames (cache busting) + Cache-Control/TTL']
    ],
    tip: {
      en: 'CloudFront stale content: urgent fix → targeted Invalidation; best practice long-term → versioned filenames + Cache-Control/TTL',
      id: 'Konten basi di CloudFront: darurat → Invalidation; jangka panjang → nama file berversi + Cache-Control/TTL'
    }
  },
  {
    id: 'soa-d5-22',
    domain: 5,
    task: '5.3',
    q: {
      en: 'A global SaaS company faces two separate network troubleshooting challenges: (1) hybrid users connected over AWS Site-to-Site VPN and AWS Direct Connect report intermittent packet loss and high round-trip time (RTT) between on-premises and AWS VPCs; (2) public internet users in a specific country report slow page loads even though AWS origin servers and CloudFront health metrics look normal, suggesting a local ISP routing issue. Which two Amazon CloudWatch network monitoring services address (1) and (2)?',
      id: 'Sebuah perusahaan SaaS global menghadapi dua masalah troubleshooting jaringan berbeda: (1) pengguna hybrid yang terhubung lewat AWS Site-to-Site VPN dan AWS Direct Connect melaporkan packet loss intermiten dan round-trip time (RTT) tinggi antara on-premises dan VPC AWS; (2) pengguna internet publik di suatu negara melaporkan halaman lambat padahal metrik server origin AWS dan CloudFront terlihat normal, mengindikasikan gangguan ISP lokal. Dua layanan monitoring jaringan Amazon CloudWatch mana yang menangani (1) dan (2)?'
    },
    options: [
      { en: '(1) CloudWatch Logs Insights and (2) AWS CloudTrail.', id: '(1) CloudWatch Logs Insights dan (2) AWS CloudTrail.' },
      { en: '(1) CloudWatch Container Insights and (2) CloudWatch Composite Alarms.', id: '(1) CloudWatch Container Insights dan (2) CloudWatch Composite Alarms.' },
      { en: '(1) Amazon Inspector and (2) AWS WAF Web ACL Logs.', id: '(1) Amazon Inspector dan (2) AWS WAF Web ACL Logs.' },
      { en: '(1) Amazon CloudWatch Network Monitor (for hybrid VPN/Direct Connect packet loss and RTT) and (2) Amazon CloudWatch Internet Monitor (for public internet/ISP availability and performance between end users and AWS workloads).', id: '(1) Amazon CloudWatch Network Monitor (untuk packet loss dan RTT koneksi hybrid VPN/Direct Connect) dan (2) Amazon CloudWatch Internet Monitor (untuk ketersediaan dan performa internet publik/ISP antara pengguna dan workload AWS).' }
    ],
    answer: 3,
    why: {
      en: 'Amazon CloudWatch Network Monitor continuously monitors packet loss and round-trip time across hybrid connectivity (Site-to-Site VPN and Direct Connect) between on-premises networks and AWS VPCs. Amazon CloudWatch Internet Monitor observes global public internet weather/ISP performance between end users and AWS resources (VPC, CloudFront, WorkSpaces) to isolate ISP issues from AWS origin problems.',
      id: 'Amazon CloudWatch Network Monitor memantau packet loss dan RTT pada koneksi hybrid (VPN & Direct Connect) antara on-premises dan VPC. Amazon CloudWatch Internet Monitor memantau ketersediaan dan performa internet publik/ISP antara pengguna global dan workload AWS untuk memisahkan masalah ISP dari masalah aplikasi.'
    },
    wrong: [
      { en: 'Logs Insights queries text logs and CloudTrail records API calls; neither measures hybrid RTT/packet loss or global ISP internet weather.', id: 'Logs Insights untuk query teks log dan CloudTrail untuk audit API, bukan mengukur RTT hybrid atau gangguan ISP.' },
      { en: 'Container Insights monitors ECS/EKS containers and Composite Alarms aggregate alarms, not hybrid RTT or global ISP performance.', id: 'Container Insights untuk container ECS/EKS dan Composite Alarms untuk menggabung alarm.' },
      { en: 'Inspector scans software CVEs and WAF logs track HTTP web attacks, not VPN packet loss or regional ISP routing outages.', id: 'Inspector memindai CVE dan WAF logs mencatat serangan HTTP, bukan packet loss VPN atau gangguan ISP.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['Site-to-Site VPN and AWS Direct Connect report intermittent packet loss and high round-trip time (RTT)', 'pantau packet loss & RTT koneksi hybrid', 'Amazon CloudWatch Network Monitor'],
      ['public internet users in a specific country', 'gangguan ISP / internet publik global', 'Amazon CloudWatch Internet Monitor']
    ],
    tip: {
      en: 'Hybrid VPN/DX packet loss & RTT → CloudWatch Network Monitor; global public internet/ISP issues → CloudWatch Internet Monitor',
      id: 'Packet loss & RTT hybrid (VPN/DX) → CloudWatch Network Monitor; masalah ISP/internet publik → CloudWatch Internet Monitor'
    }
  }
];
