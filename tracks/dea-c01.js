/* Data materi AWS Certified Data Engineer - Associate (DEA-C01)
   Selaras dengan exam-topics-dea-c01.md (4 domain, task 1.1–4.5, dan kamus layanan). */
window.TRACK_DEA = {
  code: 'DEA-C01',
  name: 'AWS Certified Data Engineer - Associate',
  note: 'Peta 4 domain data engineering AWS tingkat Associate: ingest & transformasi, manajemen data store, operasional & kualitas data, serta keamanan & tata kelola.',
  hero: {
    title: 'Empat domain, satu alur data engineering AWS',
    lead: 'Mulai dari menarik dan mengolah data batch maupun streaming (Domain 1), memilih dan mengelola data store, katalog, siklus hidup, serta skema (Domain 2), mengotomasi, menganalisis, memantau, dan menjaga kualitas pipeline (Domain 3), sampai mengunci keamanan, enkripsi, audit, dan tata kelola data (Domain 4). Klik domain mana saja untuk lompat ke materinya.',
    loop: '<b>↺ Alurnya berputar:</b> temuan keamanan, PII, atau audit akses di Domain 4 (Macie, Lake Formation, CloudTrail Lake, Config) langsung memicu perbaikan skema masking, aturan enkripsi, dan jalur ingest privat kembali ke <b>Domain 1</b>.'
  },
  domains: [
    {
      id: 'dea-d1',
      n: 1,
      name: 'Data Ingestion and Transformation',
      idn: 'Ingest & Transformasi Data',
      weight: '34%',
      one: 'Tarik data streaming/batch (Kinesis, Firehose, MSK, DMS, AppFlow), olah & ubah format (Glue, EMR, Lambda, Redshift), orkestrasi pipeline, dan optimasi kode.',
      to: 'Data bersih berformat kolumnar lanjut masuk ke data lake, data warehouse, dan katalog di Domain 2.',
      intro: 'Domain terbesar di DEA-C01 (34%). Fokusnya membangun jalur masuk data (streaming real-time maupun batch), memilih mesin ETL dan format file yang pas, mengorkestrasi workflow serverless/Airflow, serta mengoptimalkan kode, Lambda, container, dan CI/CD/IaC.',
      from: 'Titik awal siklus hidup data. Semua analitik, data lake, dan pelaporan di domain berikutnya bergantung pada kualitas jalur ingest dan transformasi di sini.',
      next: '<b>Domain 2:</b> hasil ingest dan transformasi (mis. Parquet/Iceberg) disimpan ke S3, Redshift, DynamoDB, atau Aurora, lalu didaftarkan ke Data Catalog.',
      flows: [
        {
          t: 'Alur ingest streaming vs batch ke zona olahan',
          s: [
            ['Sumber Data', 'Clickstream/IoT · DB OLTP (CDC) · SaaS (AppFlow) · API · File S3'],
            ['Ingest', 'Kinesis Data Streams / Data Firehose / MSK · DMS · S3 Events'],
            ['Transformasi', 'Managed Flink (stateful) · AWS Glue · EMR (Spark) · Lambda · Redshift'],
            ['Orkestrasi', 'Step Functions · Amazon MWAA · Glue Workflows · EventBridge'],
            ['Output Bersih', 'Parquet / ORC / Iceberg di S3 · Redshift · Data API (API GW)']
          ],
          lp: '<b>Aturan cepat streaming:</b> butuh <b>replay + banyak konsumer kustom</b> → Kinesis Data Streams; butuh <b>kirim langsung ke S3/Redshift + ubah ke Parquet tanpa urus shard</b> → Amazon Data Firehose.'
        },
        {
          t: 'Penanganan error & throttling pada pipeline ingest',
          s: [
            ['Rate Limit', 'Kinesis ProvisionedThroughputExceeded / DynamoDB throttling'],
            ['Mitigasi Awal', 'Exponential backoff + jitter · perbaiki partition key (hindari hot shard)'],
            ['Skala Kapasitas', 'Tambah shard / mode On-Demand · Enhanced Fan-Out (2 MB/s/konsumer)'],
            ['Lambda ESM', 'Batch size/window · Parallelization factor · Bisect on error · On-failure DLQ']
          ],
          lp: '<b>Ingat replayability:</b> Kinesis Data Streams menyimpan data default <b>24 jam</b> dan bisa diperpanjang hingga <b>365 hari</b> sehingga pipeline bisa diputar ulang saat ada bug.'
        }
      ],
      tasks: [
        {
          c: '1.1',
          t: 'Melakukan ingest data (streaming & batch)',
          d: 'Menarik data dari sumber streaming, batch, dan API; mengatur jadwal, event trigger, allowlist IP, throttling, fan-in/fan-out, replayability, serta transaksi stateful vs stateless.',
          p: [
            '<b>Streaming Ingestion</b>: tarik event real-time dari <b>Amazon Kinesis Data Streams</b> (1 shard provisioned = <b>1 MB/s atau 1.000 record/dtk</b> tulis, <b>2 MB/s</b> baca; tersedia mode <i>On-Demand</i>), <b>Amazon Data Firehose</b> (dulu <i>Amazon Kinesis Data Firehose</i> — delivery near real-time serverless dengan buffering ukuran/waktu, transformasi Lambda, konversi Parquet/ORC via Glue Data Catalog, dan <i>Dynamic Partitioning</i> ke S3, Redshift via S3 COPY, OpenSearch, atau HTTP), <b>Amazon MSK</b> (Apache Kafka terkelola, termasuk <b>MSK Serverless</b> dan <b>MSK Connect</b>), <b>Amazon DynamoDB Streams</b> (CDC perubahan tabel 24 jam), <b>AWS DMS</b> (CDC database), <b>AWS Glue Streaming ETL</b>, serta <b>Amazon Redshift Streaming Ingestion</b> langsung dari Kinesis/MSK.',
            '<b>Batch Ingestion, Konfigurasi &amp; Data API</b>: tarik data berkala dari <b>Amazon S3</b>, <b>AWS Glue</b>, <b>Amazon EMR</b>, <b>AWS DMS</b> (full load), <b>Amazon Redshift</b>, <b>AWS Lambda</b>, dan <b>Amazon AppFlow</b> (integrasi SaaS tanpa kode seperti Salesforce/SAP/ServiceNow). Atur opsi batch seperti pemecahan file (<i>split files</i>), ukuran batch, koneksi paralel JDBC, dan <b>Glue Job Bookmarks</b> agar data lama tidak diproses ulang. Untuk konsumsi <b>Data API</b> eksternal/internal, tangani paginasi, autentikasi aman, dan retry.',
            '<b>Scheduler, Event Triggers &amp; Lambda dari Kinesis</b>: jadwalkan job &amp; crawler memakai <b>Amazon EventBridge / EventBridge Scheduler</b>, <b>Apache Airflow (Amazon MWAA)</b>, atau jadwal bawaan <b>Glue Triggers/Crawlers</b>. Untuk pemicu berbasis kejadian, gunakan <b>Amazon S3 Event Notifications</b> (ke Lambda/SQS/SNS/EventBridge) dan aturan EventBridge. Saat memicu <b>AWS Lambda dari Kinesis Data Streams</b>, atur <i>Event Source Mapping</i>: <b>Batch Size</b>, <b>Batching Window</b>, <b>Parallelization Factor</b> (hingga 10 batch paralel per shard), <b>Bisect Batch on Function Error</b> (pecah batch saat error), dan <b>On-Failure Destination</b> (SQS/SNS).',
            '<b>IP Allowlists, Throttling &amp; Fan-In/Fan-Out</b>: saat sumber data eksternal mewajibkan <b>IP allowlist</b>, tempatkan job/Lambda di private subnet keluar lewat <b>NAT Gateway dengan Elastic IP statis</b> dan perbarui VPC Security Group. Atasi <b>throttling / rate limit</b> di Kinesis (<code>ProvisionedThroughputExceededException</code> → retry + exponential backoff, perbaiki partition key agar tidak terjadi <i>hot shard</i>, tambah shard atau pakai On-Demand), DynamoDB (adaptive capacity, partition key merata, On-Demand, backoff), dan RDS (Read Replicas, RDS Proxy). Terapkan <b>fan-in</b> (banyak produser ke satu stream/bucket) dan <b>fan-out</b> (<b>Kinesis Enhanced Fan-Out</b> memberi <b>2 MB/s khusus per konsumer per shard</b>, atau pola SNS → banyak SQS).',
            '<b>Replayability &amp; Stateful vs Stateless</b>: pastikan pipeline bisa diputar ulang (<b>replayable</b>) lewat retensi Kinesis Data Streams (default <b>24 jam</b>, hingga <b>365 hari</b>), retensi topik MSK, atau zona mentah (<i>raw zone</i>) di S3. Bedakan pemrosesan <b>stateless</b> (transformasi per record independen seperti filter/format di Lambda atau Firehose) vs <b>stateful</b> (agregasi berjendela waktu/<i>windowing</i>, deduplikasi, atau join antar-stream di <b>Amazon Managed Service for Apache Flink</b> — dulu Kinesis Data Analytics — atau Glue Streaming ETL).',
            '<b>Tabel Keputusan Layanan Streaming AWS:</b><div class="scroll"><table class="stack"><thead><tr><th>Layanan</th><th>Latensi &amp; Replay</th><th>Cara Kerja &amp; Pengelolaan</th><th>Kapan Dipilih</th></tr></thead><tbody><tr><td data-l="Layanan">Kinesis Data Streams</td><td data-l="Latensi &amp; Replay">Real-time (&lt;1 dtk) · Replay 24 jam–365 hari</td><td data-l="Cara Kerja &amp; Pengelolaan">Provisioned shard (1 MB/s tulis, 2 MB/s baca) atau On-Demand; Enhanced Fan-Out 2 MB/s/konsumer</td><td data-l="Kapan Dipilih">Banyak konsumer kustom paralel, butuh replay, urutan per partition key, atau trigger Lambda</td></tr><tr><td data-l="Layanan">Amazon Data Firehose</td><td data-l="Latensi &amp; Replay">Near real-time (buffer ukuran/interval) · Tanpa replay</td><td data-l="Cara Kerja &amp; Pengelolaan">Serverless penuh (dulu Kinesis Data Firehose); transform Lambda, konversi Parquet/ORC, Dynamic Partitioning</td><td data-l="Kapan Dipilih">Kirim data stream langsung ke S3, Redshift (via S3 COPY), OpenSearch, atau HTTP dengan beban ops minimal</td></tr><tr><td data-l="Layanan">Amazon MSK</td><td data-l="Latensi &amp; Replay">Real-time · Retensi topik dapat diatur</td><td data-l="Cara Kerja &amp; Pengelolaan">Apache Kafka terkelola (Provisioned, <b>MSK Serverless</b>, <b>MSK Connect</b>)</td><td data-l="Kapan Dipilih">Tim/aplikasi sudah memakai ekosistem Apache Kafka dan ingin migrasi tanpa ubah kode klien</td></tr><tr><td data-l="Layanan">Managed Service for Apache Flink</td><td data-l="Latensi &amp; Replay">Real-time sub-detik (stateful)</td><td data-l="Cara Kerja &amp; Pengelolaan">Mesin Apache Flink terkelola (dulu Kinesis Data Analytics) dengan checkpoint/state</td><td data-l="Kapan Dipilih">Agregasi windowing, stream-to-stream join, deteksi anomali stateful di atas Kinesis/MSK</td></tr></tbody></table></div>'
          ],
          k: [
            ['ProvisionedThroughputExceededException / hot shard', '→ retry backoff, perbaiki partition key, tambah shard / On-Demand'],
            ['multiple stream consumers competing for 2 MB/s read', '→ Kinesis Enhanced Fan-Out (2 MB/s per konsumer/shard)'],
            ['replay streaming data from past 7 days', '→ Kinesis Data Streams (retensi 24 jam–365 hari)'],
            ['near real-time delivery to S3 in Parquet with least ops', '→ Amazon Data Firehose (konversi Parquet via Glue Catalog)'],
            ['stateful windowed aggregation on streaming data', '→ Amazon Managed Service for Apache Flink'],
            ['existing Apache Kafka producers/consumers', '→ Amazon MSK (Serverless / Connect)'],
            ['Lambda failing on poison-pill record in Kinesis batch', '→ Bisect Batch on Function Error + On-Failure Destination'],
            ['static IP allowlist for external data source', '→ Private subnet + NAT Gateway (Elastic IP)'],
            ['no-code ingestion from SaaS (Salesforce/ServiceNow)', '→ Amazon AppFlow']
          ],
          s: ['Amazon Kinesis Data Streams', 'Amazon Data Firehose', 'Amazon MSK', 'Amazon Managed Service for Apache Flink', 'Amazon DynamoDB Streams', 'AWS DMS', 'Amazon AppFlow', 'AWS Glue', 'AWS Lambda', 'Amazon EventBridge', 'Amazon S3', 'Amazon Redshift']
        },
        {
          c: '1.2',
          t: 'Mentransformasi dan memproses data',
          d: 'Memilih engine ETL (Glue, EMR, Lambda, Redshift), optimasi container, koneksi JDBC/ODBC, ubah format file, debugging, Data API, 3Vs, dan integrasi LLM.',
          p: [
            '<b>3Vs &amp; Integrasi Multi-Sumber</b>: pahami karakteristik data <b>Volume</b> (ukuran), <b>Velocity</b> (kecepatan masuk), dan <b>Variety</b> (<i>structured</i> SQL/tabel, <i>semi-structured</i> JSON/XML/log, <i>unstructured</i> teks/gambar/audio). Hubungkan berbagai sumber data memakai driver <b>JDBC/ODBC</b> (mis. AWS Glue Connections di VPC) untuk menggabungkan dataset lintas S3, RDS/Aurora, Redshift, dan SaaS.',
            '<b>Memilih Engine Transformasi &amp; Optimasi Biaya/Container</b>: pakai <b>AWS Glue</b> (Spark/Python Shell serverless, <i>DynamicFrame</i>, <i>Auto Scaling</i>, <b>Glue Flex execution</b> untuk job non-mendesak agar hemat ~34%), <b>Amazon EMR</b> (cluster Spark/Hadoop/Hive/Presto penuh di EC2, <b>EMR on EKS</b>, atau <b>EMR Serverless</b>; gunakan <b>Spot Instances untuk Task nodes</b> sementara <b>Core nodes</b> menyimpan HDFS dan gunakan <b>EMRFS</b> ke S3), <b>AWS Lambda</b> (transformasi ringan &lt; 15 menit), atau <b>Amazon Redshift</b> (ELT memakai SQL di dalam warehouse). Untuk workload berbasis container di <b>Amazon ECS/EKS</b>, optimalkan alokasi CPU/RAM, Fargate vs EC2, dan Spot untuk hemat biaya.',
            '<b>Konversi Format File &amp; Troubleshooting</b>: ubah data mentah <code>.csv</code>/<code>.json</code> menjadi format kolumnar terkompresi <b>Apache Parquet</b> atau <b>Apache ORC</b> agar query Athena/Redshift Spectrum jauh lebih cepat dan murah. Saat terjadi kegagalan atau pelambatan transformasi, periksa <b>data skew</b> (terapkan <i>salting</i>/repartition), <b>small files problem</b> (lakukan compaction / <code>groupFiles</code> di Glue), <b>OOM</b> (ubah worker type Glue <code>G.1X</code>/<code>G.2X</code> atau naikkan memori executor), dan cek log CloudWatch / Spark UI.',
            '<b>Data API &amp; Integrasi LLM untuk Pemrosesan Data</b>: ekspos data hasil olahan ke aplikasi lain via <b>Amazon API Gateway</b> + Lambda/DynamoDB/Athena atau <b>Redshift Data API</b>. Untuk memproses data teks/dokumen tidak terstruktur (ringkasan, ekstraksi entitas/JSON terstruktur, klasifikasi, atau pembuatan <i>embeddings</i>), integrasikan <b>Large Language Models (LLMs)</b> melalui <b>Amazon Bedrock</b> (serverless API) atau endpoint <b>Amazon SageMaker AI</b> di dalam pipeline Lambda/Glue/Step Functions.',
            '<b>Tabel Keputusan Engine Transformasi (ETL/ELT):</b><div class="scroll"><table class="stack"><thead><tr><th>Layanan</th><th>Model &amp; Kekuatan</th><th>Optimasi Biaya</th><th>Kapan Dipilih</th></tr></thead><tbody><tr><td data-l="Layanan">AWS Glue</td><td data-l="Model &amp; Kekuatan">Serverless Spark / Ray / Python Shell · Data Catalog &amp; Job Bookmarks</td><td data-l="Optimasi Biaya">Auto Scaling · <b>Flex execution</b> · Bookmarks</td><td data-l="Kapan Dipilih">ETL serverless terkelola, konversi CSV/JSON → Parquet, beban operasional paling rendah</td></tr><tr><td data-l="Layanan">Amazon EMR</td><td data-l="Model &amp; Kekuatan">Cluster Spark, Hadoop, Hive, HBase, Presto/Trino (EC2, EKS, Serverless)</td><td data-l="Optimasi Biaya"><b>Spot untuk Task nodes</b> (Core nodes pegang HDFS) · EMRFS ke S3 · Transient cluster</td><td data-l="Kapan Dipilih">Skala petabyte, butuh kustomisasi OS/versi Spark/library, atau migrasi Hadoop on-prem</td></tr><tr><td data-l="Layanan">AWS Lambda</td><td data-l="Model &amp; Kekuatan">Serverless event-driven · maks 15 mnt · RAM ≤10 GB · /tmp ≤10 GB</td><td data-l="Optimasi Biaya">Bayar per ms · right-size RAM (CPU ikut naik)</td><td data-l="Kapan Dipilih">Transformasi per-file ringan, enrichment cepat, atau inline transform Firehose/Kinesis</td></tr><tr><td data-l="Layanan">Amazon Redshift</td><td data-l="Model &amp; Kekuatan">ELT berbasis SQL kolumnar MPP di dalam data warehouse</td><td data-l="Optimasi Biaya">Redshift Serverless · pause/resume · COPY/UNLOAD paralel</td><td data-l="Kapan Dipilih">Data sudah masuk warehouse dan transformasi kompleks paling natural ditulis dalam SQL</td></tr></tbody></table></div>',
            '<b>Tabel Keputusan Format File &amp; Open Table Format:</b><div class="scroll"><table class="stack"><thead><tr><th>Format</th><th>Orientasi &amp; Skema</th><th>Kompresi &amp; Splittable</th><th>Kapan Dipilih</th></tr></thead><tbody><tr><td data-l="Format">CSV</td><td data-l="Orientasi &amp; Skema">Row-based · teks datar, tanpa skema tertanam</td><td data-l="Kompresi &amp; Splittable">Besar; hindari Gzip besar (non-splittable)</td><td data-l="Kapan Dipilih">Pertukaran data sederhana / ekspor legacy; segera ubah ke Parquet untuk analitik</td></tr><tr><td data-l="Format">JSON</td><td data-l="Orientasi &amp; Skema">Row-based · semi-structured (nested)</td><td data-l="Kompresi &amp; Splittable">Besar; gunakan JSON Lines (NDJSON) agar splittable</td><td data-l="Kapan Dipilih">Payload API, log aplikasi, event streaming sebelum dikompaksi ke format kolumnar</td></tr><tr><td data-l="Format">Apache Parquet</td><td data-l="Orientasi &amp; Skema"><b>Columnar</b> · skema tertanam + statistik min/max</td><td data-l="Kompresi &amp; Splittable">Tinggi (Snappy/Zstd) &amp; splittable</td><td data-l="Kapan Dipilih"><b>Pilihan utama analitik</b> (Athena, Spark, Glue, Redshift Spectrum) — hanya pindai kolom yang diminta</td></tr><tr><td data-l="Format">Apache ORC</td><td data-l="Orientasi &amp; Skema"><b>Columnar</b> · skema tertanam + index stripe</td><td data-l="Kompresi &amp; Splittable">Sangat tinggi (Zlib/Snappy) &amp; splittable</td><td data-l="Kapan Dipilih">Analitik berat di ekosistem Hive / EMR / Athena dengan kompresi kolom sangat efisien</td></tr><tr><td data-l="Format">Apache Avro</td><td data-l="Orientasi &amp; Skema"><b>Row-based</b> · biner + skema JSON kuat</td><td data-l="Kompresi &amp; Splittable">Baik &amp; splittable</td><td data-l="Kapan Dipilih">Streaming/write-heavy (Kafka/MSK) dan <b>schema evolution</b> mulus antar produser-konsumer</td></tr><tr><td data-l="Format">Apache Iceberg <i>(Table Format)</i></td><td data-l="Orientasi &amp; Skema">Lapisan metadata tabel di atas Parquet/ORC/Avro</td><td data-l="Kompresi &amp; Splittable">Ikut format file dasar + compaction</td><td data-l="Kapan Dipilih">Butuh <b>ACID (UPDATE/DELETE/MERGE)</b>, <b>time travel</b>, hidden partitioning, dan schema evolution di S3 / <b>S3 Tables</b></td></tr></tbody></table></div>'
          ],
          k: [
            ['non-urgent Glue ETL job at lowest cost', '→ AWS Glue Flex execution'],
            ['save cost on EMR Spark cluster without losing HDFS data', '→ Spot Instances untuk Task nodes (Core nodes On-Demand)'],
            ['reduce Athena scan cost & speed up column queries', '→ konversi CSV/JSON ke Apache Parquet (+ Snappy + partisi)'],
            ['row-based binary format for Kafka schema evolution', '→ Apache Avro'],
            ['ACID upserts, deletes, and time travel on S3 data lake', '→ Apache Iceberg (atau Amazon S3 Tables)'],
            ['Glue job fails with OOM on many small JSON files', '→ aktifkan groupFiles / kompaksi file kecil / naikkan worker type'],
            ['connect Glue to private on-prem/RDS database', '→ AWS Glue Connection (JDBC + VPC/subnet/SG)'],
            ['enrich unstructured text in ETL using LLM', '→ Amazon Bedrock API / Amazon SageMaker AI']
          ],
          s: ['AWS Glue', 'Amazon EMR', 'AWS Lambda', 'Amazon Redshift', 'Amazon ECS', 'Amazon EKS', 'Amazon API Gateway', 'Amazon Bedrock', 'Amazon SageMaker AI', 'Apache Iceberg', 'Amazon S3 Tables']
        },
        {
          c: '1.3',
          t: 'Mengorkestrasi data pipelines',
          d: 'Membangun workflow ETL (Step Functions, MWAA, Glue Workflows, EventBridge) yang serverless, tangguh, skalabel, dan dilengkapi notifikasi.',
          p: [
            '<b>Pemilihan Layanan Orkestrasi</b>: pakai <b>AWS Step Functions</b> untuk workflow serverless lintas banyak layanan AWS (Glue, EMR, Athena, Lambda, Redshift, SageMaker) — bedakan <b>Standard Workflows</b> (hingga 1 tahun, audit penuh, <i>exactly-once</i>, cocok untuk ETL harian) vs <b>Express Workflows</b> (maks 5 menit, volume event sangat tinggi, <i>at-least-once</i>). Pakai <b>Amazon MWAA (Managed Workflows for Apache Airflow)</b> bila tim sudah menulis <b>DAG Python Airflow</b> (file DAG disimpan di S3). Pakai <b>AWS Glue Workflows</b> untuk alur sederhana yang hanya melibatkan Glue Crawlers dan Glue Jobs. Pakai <b>Amazon EventBridge / EventBridge Scheduler</b> untuk penjadwalan cron/rate dan routing event lintas layanan.',
            '<b>Resiliency, Fault Tolerance &amp; Serverless Workflows</b>: rancang pipeline agar <b>idempotent</b> (aman diulang tanpa duplikasi data — mis. overwrite partisi atau MERGE di Iceberg), tambahkan blok <code>Retry</code> (dengan <i>exponential backoff</i>) dan <code>Catch</code> di Step Functions, gunakan <b>Amazon SQS + DLQ</b> untuk memisahkan beban dan menyimpan pesan gagal, serta manfaatkan <b>Glue Job Bookmarks</b> agar pemrosesan inkremental tidak mengulang file lama.',
            '<b>Notifikasi &amp; Alerting</b>: hubungkan status gagal/sukses pipeline dari EventBridge, Step Functions, atau CloudWatch Alarms ke <b>Amazon SNS</b> (kirim alert ke email, SMS, Slack/Chatbot, atau fan-out ke banyak penerima) dan <b>Amazon SQS</b> (antrean pemrosesan ulang otomatis).',
            '<b>Tabel Keputusan Layanan Orkestrasi Data:</b><div class="scroll"><table class="stack"><thead><tr><th>Layanan</th><th>Definisi Workflow</th><th>Kelebihan Utama</th><th>Kapan Dipilih</th></tr></thead><tbody><tr><td data-l="Layanan">AWS Step Functions</td><td data-l="Definisi Workflow">JSON/YAML (ASL) · visual Workflow Studio</td><td data-l="Kelebihan Utama">Serverless penuh, integrasi native 200+ AWS SDK, <b>Standard</b> (≤1 thn, exactly-once) vs <b>Express</b> (≤5 mnt, high-rate)</td><td data-l="Kapan Dipilih">Orkestrasi ETL multi-layanan AWS (Glue + Athena + Redshift + Lambda) dengan beban ops paling rendah</td></tr><tr><td data-l="Layanan">Amazon MWAA</td><td data-l="Definisi Workflow">Python DAGs (Apache Airflow) di Amazon S3</td><td data-l="Kelebihan Utama">Ekosistem plugin Airflow kaya, portabel lintas cloud/on-prem, dependensi DAG kompleks</td><td data-l="Kapan Dipilih">Tim sudah memakai Apache Airflow atau butuh DAG Python kompleks + operator pihak ketiga</td></tr><tr><td data-l="Layanan">AWS Glue Workflows</td><td data-l="Definisi Workflow">Triggers (scheduled, on-demand, event-based)</td><td data-l="Kelebihan Utama">Gratis (bayar Glue job/crawler saja), sederhana &amp; native di dalam konsol Glue</td><td data-l="Kapan Dipilih">Pipeline ringan yang hanya merangkai Glue Crawlers dan Glue ETL Jobs</td></tr><tr><td data-l="Layanan">Amazon EventBridge</td><td data-l="Definisi Workflow">Event rules &amp; EventBridge Scheduler</td><td data-l="Kelebihan Utama">Event-driven serverless, jadwal satu kali/berulang, memicu pipeline saat file S3 tiba</td><td data-l="Kapan Dipilih">Memicu pipeline berdasarkan jadwal waktu atau event dari S3, Glue, atau SaaS</td></tr></tbody></table></div>'
          ],
          k: [
            ['orchestrate Glue + Redshift + SNS with least ops overhead', '→ AWS Step Functions (Standard Workflows)'],
            ['high-volume short (<5 min) streaming workflow', '→ Step Functions Express Workflows'],
            ['existing Apache Airflow Python DAGs stored in S3', '→ Amazon MWAA'],
            ['simple dependency chain of Glue crawlers and jobs only', '→ AWS Glue Workflows'],
            ['schedule cron / one-time triggers or react to S3 events', '→ Amazon EventBridge / EventBridge Scheduler'],
            ['alert data engineers when an ETL pipeline fails', '→ EventBridge / Step Functions Catch → Amazon SNS'],
            ['buffer failed records for later inspection', '→ Amazon SQS Dead-Letter Queue (DLQ)']
          ],
          s: ['AWS Step Functions', 'Amazon MWAA', 'AWS Glue', 'Amazon EventBridge', 'AWS Lambda', 'Amazon SNS', 'Amazon SQS']
        },
        {
          c: '1.4',
          t: 'Menerapkan konsep pemrograman & IaC',
          d: 'Optimasi kode ETL, tuning & storage Lambda, bahasa pemrograman, IaC (CloudFormation/CDK/SAM), CI/CD, komputasi terdistribusi, serta struktur data.',
          p: [
            '<b>Optimasi Kode ETL &amp; Distributed Computing</b>: pahami prinsip <b>distributed computing</b> (Spark membagi data ke partisi di banyak executor; hindari <i>shuffle</i> berlebihan). Percepat kode PySpark/Glue dengan <b>pushdown predicates</b> (filter partisi sebelum baca S3), <b>broadcast join</b> untuk tabel referensi kecil, menghindari Python UDF lambat (pakai fungsi bawaan Spark SQL), <code>cache()</code>/<code>persist()</code> untuk DataFrame yang dipakai berulang, serta inisialisasi koneksi DB/SDK di luar handler Lambda.',
            '<b>Tuning &amp; Storage AWS Lambda</b>: ingat batas keras Lambda — timeout maks <b>15 menit</b>, memori hingga <b>10.240 MB</b> (CPU &amp; network throughput ikut naik seiring memori), dan <code>/tmp</code> ephemeral hingga <b>10 GB</b>. Jika fungsi butuh ruang file bersama/persisten atau model/dataset &gt; 10 GB lintas invokasi, mount <b>Amazon EFS</b> ke Lambda. Bedakan <b>Reserved Concurrency</b> (membatasi maks eksekusi agar tidak membanjiri DB downstream) vs <b>Provisioned Concurrency</b> (menjaga fungsi tetap hangat tanpa <i>cold start</i>).',
            '<b>Bahasa, Best Practices, IaC &amp; CI/CD</b>: kuasai peran bahasa populer data engineering — <b>Python (PySpark/pandas)</b>, <b>SQL</b>, <b>Scala</b> (Spark native), <b>R</b>, <b>Java</b>, <b>Bash</b>, dan <b>PowerShell</b>. Terapkan <b>Git</b> version control, automated unit/data testing, logging terstruktur, dan <b>CI/CD</b> (<b>AWS CodePipeline</b>, <b>CodeBuild</b>, <b>CodeDeploy</b>) untuk deploy pipeline yang aman. Gunakan <b>Infrastructure as Code (IaC)</b> agar deployment repeatable: <b>AWS CloudFormation</b> (template YAML/JSON), <b>AWS CDK</b> (kode Python/TypeScript), dan <b>AWS SAM</b> (<i>Serverless Application Model</i> khusus mengemas &amp; men-deploy pipeline serverless Lambda, Step Functions, DynamoDB, dan EventBridge).',
            '<b>Struktur Data &amp; Algoritma Dasar</b>: <b>Graph data structures</b> (node &amp; edge — dasar <i>Directed Acyclic Graph / DAG</i> di Airflow/Spark, pelacakan data lineage, serta Amazon Neptune); <b>Tree data structures</b> (B-tree / LSM-tree untuk indeks database, hierarki partisi, dan dokumen JSON/XML); serta <b>Hash tables</b> untuk hash join dan partisi distribusi data.'
          ],
          k: [
            ['Lambda needs shared/persistent storage > 10 GB', '→ mount Amazon EFS ke Lambda (/tmp maks 10 GB)'],
            ['prevent Lambda from overwhelming downstream RDS', '→ Lambda Reserved Concurrency'],
            ['eliminate Lambda cold starts for low-latency API', '→ Lambda Provisioned Concurrency'],
            ['package & deploy serverless Lambda + Step Functions + DynamoDB', '→ AWS SAM'],
            ['deploy repeatable data infrastructure using Python/TypeScript', '→ AWS CDK (atau AWS CloudFormation YAML/JSON)'],
            ['filter S3 partitions early in AWS Glue before reading', '→ Pushdown Predicates'],
            ['join large fact table with small lookup table in Spark', '→ Broadcast Join (hindari full shuffle)'],
            ['DAG dependencies and data lineage representation', '→ Graph data structures (vs Tree untuk indeks DB)']
          ],
          s: ['AWS Lambda', 'Amazon EFS', 'AWS SAM', 'AWS CloudFormation', 'AWS CDK', 'AWS CodePipeline', 'AWS CodeBuild', 'AWS CodeDeploy', 'AWS CLI']
        }
      ]
    }
  ],
  services: [],
  questions: []
};
