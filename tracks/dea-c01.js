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
    },
    {
      id: 'dea-d2',
      n: 2,
      name: 'Data Store Management',
      idn: 'Manajemen Data Store',
      weight: '26%',
      one: 'Pilih data store tepat (Redshift, S3 lake, DynamoDB, RDS/Aurora, OpenSearch, MemoryDB, Iceberg), kelola Data Catalog, siklus hidup data, serta desain skema & vektor.',
      to: 'Data yang tertata, terkatalog, dan punya skema rapi siap diotomasi, dianalisis, dipantau, dan dicek kualitasnya di Domain 3.',
      intro: 'Domain kedua (26%) fokus pada cara menyimpan dan merapikan data agar query cepat, biaya hemat, dan skema siap berkembang: pemilihan data store purpose-built, katalog teknis & bisnis, load/unload & lifecycle, hingga pemodelan data, open table format (Iceberg), dan vector indexing.',
      from: '<b>Domain 1:</b> data mentah dan hasil ETL (Parquet/ORC/Iceberg) mengalir masuk dari Kinesis, Firehose, Glue, EMR, dan DMS ke data store pilihanmu.',
      next: '<b>Domain 3:</b> tabel di Data Catalog, Redshift, dan S3 data lake menjadi sumber utama untuk otomasi pipeline, query Athena/Spark, visualisasi, dan pengecekan kualitas data.',
      flows: [
        {
          t: 'Memilih & menghubungkan ekosistem penyimpanan data AWS',
          s: [
            ['Data Lake (S3)', 'Parquet/ORC + Apache Iceberg / S3 Tables + Lake Formation'],
            ['Data Warehouse', 'Redshift (RA3 / Serverless) · Spectrum ke S3 · Federated ke RDS'],
            ['Operasional & Cache', 'RDS/Aurora (SQL + pgvector) · DynamoDB (NoSQL) · MemoryDB'],
            ['Search & Vektor', 'OpenSearch Service (teks/log/vektor) · Aurora pgvector (HNSW/IVF)'],
            ['Katalog Data', 'Glue Data Catalog (teknis) · SageMaker Catalog (bisnis)']
          ],
          lp: '<b>Pola klasik Redshift:</b> pakai <b>COPY</b> dari S3 (file terpecah / manifest) untuk muat paralel, <b>UNLOAD</b> ke S3 (Parquet) untuk ekspor paralel, dan <b>Spectrum</b> untuk query langsung ke S3 tanpa menyalin data.'
        },
        {
          t: 'Siklus hidup data dari ingest hingga arsip / hapus',
          s: [
            ['Hot / Aktif', 'S3 Standard · DynamoDB aktif · Redshift RA3 / Serverless'],
            ['Aging / Tiering', 'S3 Lifecycle → Intelligent-Tiering / Standard-IA / Glacier'],
            ['Auto-Expire', 'S3 Lifecycle Expiration · DynamoDB TTL (gratis WCU) + Streams'],
            ['Kepatuhan & DR', 'Iceberg DELETE/MERGE · S3 Versioning/Object Lock · PITR · Backup']
          ],
          lp: '<b>Hemat biaya DynamoDB:</b> aktifkan <b>DynamoDB TTL</b> agar item kadaluwarsa dihapus otomatis di latar belakang <b>tanpa memakan WCU</b> — bisa dipadukan dengan DynamoDB Streams untuk arsip ke S3.'
        }
      ],
      tasks: [
        {
          c: '2.1',
          t: 'Memilih dan mengonfigurasi data store yang tepat',
          d: 'Menentukan data store sesuai biaya, performa, dan pola akses; remote access Redshift, manajemen lock, Apache Iceberg, migrasi, serta indeks vektor (HNSW vs IVF).',
          p: [
            '<b>Data Warehouse, Data Lake, NoSQL &amp; In-Memory</b>: pilih <b>Amazon Redshift</b> (<b>Provisioned RA3</b> dengan pemisahan compute-storage vs <b>Redshift Serverless</b> untuk beban fluktuatif; atur <b>WLM</b> dan <b>Concurrency Scaling</b> untuk lonjakan query), <b>Amazon S3 Data Lake + Lake Formation</b>, <b>Amazon DynamoDB</b> (<b>On-Demand</b> vs <b>Provisioned</b>, <i>partition key</i> + <i>sort key</i>, <b>GSI</b> bisa dibuat kapan saja vs <b>LSI hanya bisa dibuat saat tabel pertama kali dibuat</b>), <b>Amazon RDS / Aurora</b>, <b>Amazon OpenSearch Service</b> (full-text search &amp; log real-time), <b>Amazon MemoryDB</b> (kini kompatibel Valkey/Redis OSS dengan durabilitas multi-AZ untuk akses key/value mikrodetik–milidetik), serta <b>Amazon EMR</b>.',
            '<b>Akses Remote, Migrasi &amp; Integrasi Transfer</b>: di Redshift, pakai <b>Redshift Spectrum</b> untuk query data langsung di S3, <b>Redshift Federated Queries</b> untuk query live ke RDS/Aurora PostgreSQL &amp; MySQL tanpa ETL, <b>Redshift Materialized Views</b> (dengan <i>auto refresh</i>) untuk mempercepat query berulang, dan <b>Redshift Data Sharing</b> untuk berbagi data lintas cluster/akun tanpa salin data. Integrasikan transfer file dari mitra memakai <b>AWS Transfer Family</b> (SFTP/FTPS/FTP/AS2 langsung ke S3/EFS), <b>AWS DataSync</b>, atau <b>AWS Data Exchange</b>. <i>Catatan:</i> sebagian besar perangkat <i>AWS Snow Family</i> tidak lagi ditawarkan ke pelanggan baru — jangan pilih untuk desain baru bila ada opsi transfer online seperti DataSync.',
            '<b>Manajemen Lock &amp; Open Table Formats (Apache Iceberg)</b>: cegah query saling tunggu (<i>deadlock/blocking</i>) di Redshift dengan memeriksa tabel sistem <code>STV_LOCKS</code> dan memutus sesi bermasalah lewat <code>PG_TERMINATE_BACKEND</code> (di RDS/Aurora gunakan level isolasi tepat &amp; monitor lock). Untuk transaksi data lake skala besar di S3, gunakan <b>Apache Iceberg</b> (mendukung <b>ACID</b> <code>INSERT/UPDATE/DELETE/MERGE</code>, <b>time travel</b>, dan <i>schema evolution</i>) atau <b>Amazon S3 Tables</b> (tabel Apache Iceberg terkelola penuh dengan kompaksi otomatis).',
            '<b>Vector Index Types (HNSW vs IVF)</b>: untuk pencarian kemiripan semantik (AI/RAG) pada database vektor seperti <b><code>pgvector</code> di Amazon Aurora PostgreSQL</b> atau OpenSearch: <b>HNSW (Hierarchical Navigable Small Worlds)</b> memakai struktur graf bertingkat yang sangat cepat dan akurasi (<i>recall</i>) tinggi tanpa perlu fase training, tetapi <b>memakan memori (RAM) lebih besar</b>; sedangkan <b>IVF / IVFFlat (Inverted File Index)</b> mengelompokkan vektor ke klaster sehingga <b>hemat memori</b> dan build cepat, tetapi butuh fase training klaster dan akurasinya bergantung pada jumlah <i>probe</i>.',
            '<b>Tabel Keputusan Data Store AWS:</b><div class="scroll"><table class="stack"><thead><tr><th>Layanan</th><th>Model &amp; Pola Akses</th><th>Kekuatan Utama</th><th>Kapan Dipilih</th></tr></thead><tbody><tr><td data-l="Layanan">Amazon Redshift</td><td data-l="Model &amp; Pola Akses">Data Warehouse OLAP kolumnar (MPP)</td><td data-l="Kekuatan Utama">Provisioned RA3 / Serverless, Spectrum ke S3, Federated Query, Materialized Views, Data Sharing</td><td data-l="Kapan Dipilih">Query analitik SQL kompleks, agregasi &amp; join besar, serta dashboard BI rutin</td></tr><tr><td data-l="Layanan">Amazon DynamoDB</td><td data-l="Model &amp; Pola Akses">NoSQL key-value &amp; document serverless</td><td data-l="Kekuatan Utama">Latensi ms tunggal, On-Demand/Provisioned, GSI/LSI, TTL, Streams, Global Tables</td><td data-l="Kapan Dipilih">Akses operasional berkecepatan tinggi berbasis key, traffic tak terduga, skala tak terbatas</td></tr><tr><td data-l="Layanan">Amazon RDS / Aurora</td><td data-l="Model &amp; Pola Akses">Relasional OLTP (SQL + ACID)</td><td data-l="Kekuatan Utama">Multi-AZ HA, Read Replicas, RDS Proxy, Aurora Serverless v2, <b>pgvector (HNSW/IVFFlat)</b></td><td data-l="Kapan Dipilih">Transaksi bisnis relasional kompleks, foreign key, atau hybrid SQL + vector search</td></tr><tr><td data-l="Layanan">Amazon S3 Data Lake</td><td data-l="Model &amp; Pola Akses">Object storage + Parquet/ORC/Iceberg</td><td data-l="Kekuatan Utama">Termurah di skala petabyte, query via Athena/EMR/Glue/Spectrum, izin via Lake Formation</td><td data-l="Kapan Dipilih">Simpan seluruh data mentah &amp; olahan terpusat untuk multi-engine analitik &amp; ML</td></tr><tr><td data-l="Layanan">Amazon OpenSearch Service</td><td data-l="Model &amp; Pola Akses">Search engine indeks terbalik &amp; vektor</td><td data-l="Kekuatan Utama">Full-text search, analitik log near real-time, k-NN vector search, OpenSearch Dashboards</td><td data-l="Kapan Dipilih">Pencarian teks bebas, eksplorasi log aplikasi/keamanan real-time, dan analitik operasional</td></tr></tbody></table></div>'
          ],
          k: [
            ['query S3 directly from Redshift without loading data', '→ Amazon Redshift Spectrum'],
            ['query live Aurora/RDS PostgreSQL tables from Redshift', '→ Amazon Redshift Federated Queries'],
            ['share live Redshift data across accounts without copying', '→ Amazon Redshift Data Sharing'],
            ['resolve blocking table locks in Amazon Redshift', '→ STV_LOCKS + PG_TERMINATE_BACKEND'],
            ['add secondary index after DynamoDB table already exists', '→ GSI (LSI hanya bisa dibuat saat create table)'],
            ['managed Apache Iceberg tables with automatic compaction', '→ Amazon S3 Tables'],
            ['fast high-recall vector search using more RAM vs low-memory clustered index', '→ HNSW vs IVF / IVFFlat (didukung Aurora pgvector)'],
            ['durable in-memory key-value store (Valkey/Redis OSS)', '→ Amazon MemoryDB'],
            ['managed SFTP endpoint landing files directly in S3', '→ AWS Transfer Family']
          ],
          s: ['Amazon Redshift', 'Amazon S3', 'Amazon S3 Tables', 'Apache Iceberg', 'AWS Lake Formation', 'Amazon DynamoDB', 'Amazon RDS', 'Amazon Aurora', 'Amazon OpenSearch Service', 'Amazon MemoryDB', 'Amazon EMR', 'AWS Transfer Family']
        },
        {
          c: '2.2',
          t: 'Memahami sistem data cataloging',
          d: 'Membangun katalog teknis (Glue Data Catalog, Hive metastore), Glue Crawlers, sinkronisasi partisi, Glue Connections, dan katalog bisnis (SageMaker Catalog).',
          p: [
            '<b>Katalog Teknis (Technical Data Catalog)</b>: gunakan <b>AWS Glue Data Catalog</b> sebagai repositori metadata terpusat (database, tabel, skema, lokasi S3, dan partisi) yang langsung dipakai bersama oleh <b>Athena, AWS Glue, Amazon EMR, dan Redshift Spectrum</b>. Glue Data Catalog juga bisa menggantikan <b>Apache Hive metastore</b> eksternal di cluster Amazon EMR agar metadata tetap persisten meski cluster EMR dimatikan.',
            '<b>Schema Discovery &amp; AWS Glue Crawlers</b>: jalankan <b>AWS Glue Crawlers</b> (bisa dijadwalkan atau dipicu event) untuk memindai data di S3/JDBC secara otomatis, mendeteksi format (CSV, JSON, Parquet, Avro, atau <i>custom classifiers</i>), dan memperbarui definisi tabel di Data Catalog.',
            '<b>Sinkronisasi Partisi ke Katalog</b>: bandingkan tiga cara mengenali partisi baru di S3: (1) <b>Glue Crawlers</b> (otomatis tapi ada biaya DPU &amp; waktu jalan); (2) <code>MSCK REPAIR TABLE</code> atau <code>ALTER TABLE ADD PARTITION</code> di Athena (cepat untuk beberapa partisi, tapi <code>MSCK REPAIR TABLE</code> melambat bila partisi ribuan); (3) <b>Athena Partition Projection</b> (<b>paling cepat &amp; tanpa biaya metadata</b> — Athena menghitung jalur partisi dinamis di memori untuk pola terprediksi seperti <code>year/month/day</code> tanpa perlu memperbarui Glue Catalog setiap hari).',
            '<b>Koneksi Sumber/Target &amp; Katalog Bisnis</b>: buat <b>AWS Glue Connections</b> untuk menyimpan detail JDBC/Kafka/VPC (subnet, security group, Secrets Manager) agar crawler dan job bisa membaca sumber privat. Untuk kebutuhan tata kelola bisnis (glosarium istilah bisnis, pencarian aset lintas tim, dan alur persetujuan langganan data), gunakan <b>Amazon SageMaker Catalog</b> (katalog data bisnis di dalam <b>Amazon SageMaker Unified Studio</b>, dibangun di atas Amazon DataZone).'
          ],
          k: [
            ['shared persistent metadata store for EMR Spark/Hive & Athena', '→ AWS Glue Data Catalog (sebagai Hive metastore)'],
            ['auto-discover schema changes from new S3 files', '→ AWS Glue Crawlers'],
            ['avoid running crawlers or MSCK REPAIR TABLE for predictable date partitions', '→ Athena Partition Projection'],
            ['register a few newly added S3 partitions manually in Athena', '→ ALTER TABLE ADD PARTITION / MSCK REPAIR TABLE'],
            ['store VPC and JDBC metadata for Glue crawlers & jobs', '→ AWS Glue Connections'],
            ['business data catalog, glossary, and data product discovery', '→ Amazon SageMaker Catalog (di SageMaker Unified Studio)']
          ],
          s: ['AWS Glue', 'Amazon Athena', 'Amazon EMR', 'Amazon Redshift', 'Amazon SageMaker Catalog', 'Amazon SageMaker Unified Studio']
        },
        {
          c: '2.3',
          t: 'Mengelola siklus hidup (lifecycle) data',
          d: 'COPY/UNLOAD S3 ↔ Redshift, S3 Lifecycle tiering & expiration, S3 Versioning, DynamoDB TTL, penghapusan patuh regulasi, serta resiliensi & backup.',
          p: [
            '<b>Load &amp; Unload S3 ↔ Amazon Redshift</b>: muat data massal ke Redshift memakai perintah <b><code>COPY</code> dari Amazon S3</b> (<b>jauh lebih cepat</b> daripada <code>INSERT</code> satu per satu karena membaca secara paralel lintas <i>slices</i>; pecah file menjadi kelipatan jumlah slice, kompres dengan Gzip/Zstd/Parquet, dan pakai <b>manifest file</b> agar hanya memuat daftar file pasti tanpa duplikat). Untuk mengekspor hasil query Redshift kembali ke S3 secara paralel (mis. sebagai Parquet terpartisi untuk data lake), gunakan perintah <b><code>UNLOAD</code></b>.',
            '<b>S3 Lifecycle Tiering &amp; Expiration</b>: buat aturan <b>S3 Lifecycle</b> untuk memindahkan data lama secara otomatis ke kelas lebih hemat (Standard → <b>Intelligent-Tiering</b> / Standard-IA → <b>Glacier Instant</b> / <b>Glacier Flexible</b> / <b>Glacier Deep Archive</b>) dan menghapus objek secara otomatis saat mencapai umur retensi (<i>Expiration</i>), termasuk menghapus versi lama (<i>noncurrent versions</i>) dan membatalkan multipart upload yang gagal.',
            '<b>S3 Versioning, DynamoDB TTL &amp; Penghapusan Legal</b>: aktifkan <b>S3 Versioning</b> untuk melindungi objek dari penimpaan atau hapus tak sengaja. Aktifkan <b>DynamoDB TTL (Time to Live)</b> untuk menghapus item kadaluwarsa otomatis di latar belakang <b>tanpa biaya WCU</b> (hubungkan ke DynamoDB Streams → Lambda/Firehose bila item yang terhapus perlu diarsipkan ke S3). Untuk permintaan hapus regulasi (mis. GDPR <i>right to be forgotten</i>), gunakan <code>DELETE</code>/<code>MERGE</code> pada tabel <b>Apache Iceberg</b> (lalu bersihkan snapshot lama) atau <code>DELETE</code> + <code>VACUUM</code> di Redshift.',
            '<b>Resiliensi &amp; Ketersediaan Data</b>: lindungi data penting dengan <b>S3 Cross-Region Replication (CRR)</b>, <b>S3 Object Lock</b> (WORM), <b>DynamoDB Point-in-Time Recovery (PITR)</b> &amp; Global Tables, <b>RDS Multi-AZ</b> &amp; automated snapshots, <b>Redshift cross-Region snapshot copy</b>, serta <b>AWS Backup</b> terpusat.'
          ],
          k: [
            ['fastest way to bulk-load S3 files into Redshift', '→ COPY command (split files sesuai jumlah slices + manifest)'],
            ['export Redshift query results to S3 as Parquet in parallel', '→ UNLOAD command (FORMAT AS PARQUET)'],
            ['move aging S3 data lake logs to archive & expire after 7 years', '→ S3 Lifecycle policies (Transition + Expiration)'],
            ['auto-delete expired DynamoDB items at zero write cost', '→ DynamoDB TTL (tanpa biaya WCU)'],
            ['delete specific user records in S3 data lake for GDPR', '→ Apache Iceberg DELETE/MERGE (+ expire snapshots)'],
            ['recover DynamoDB table to any second in last 35 days', '→ DynamoDB Point-in-Time Recovery (PITR)']
          ],
          s: ['Amazon Redshift', 'Amazon S3', 'Amazon S3 Glacier', 'Amazon DynamoDB', 'Apache Iceberg', 'AWS Backup', 'Amazon RDS']
        },
        {
          c: '2.4',
          t: 'Mendesain model data, evolusi skema & vektorisasi',
          d: 'Skema Redshift/DynamoDB/Lake Formation, schema evolution & conversion (SCT/DMS), data lineage, optimasi partisi/kompresi, serta konsep vektorisasi (Bedrock KB).',
          p: [
            '<b>Desain Skema Redshift, DynamoDB &amp; Data Lake</b>: di <b>Amazon Redshift</b>, gunakan <i>star schema</i> dan pilih <b>Distribution Style</b> tepat — <code>AUTO</code> (default cerdas), <code>KEY</code> (kolom join besar ditaruh di slice yang sama agar tanpa network shuffle), <code>ALL</code> (salin tabel dimensi kecil ke semua node), atau <code>EVEN</code> (round-robin); atur <b>Sort Keys</b> (<i>Compound</i> untuk filter prefix/ORDER BY berurutan vs <i>Interleaved</i> untuk filter bobot setara di banyak kolom) serta jalankan <b><code>VACUUM</code></b> (reclaim space &amp; urutkan ulang) dan <b><code>ANALYZE</code></b> (perbarui statistik query planner). Di <b>DynamoDB</b>, desain berdasarkan pola akses (<i>access patterns</i>), pilih <i>partition key</i> ber-kardinalitas tinggi agar tidak <i>hot partition</i>, gunakan <i>sort key</i> untuk range query, serta GSI/LSI. Di <b>S3 / Lake Formation</b>, atur hierarki partisi Hive-style (<code>year=YYYY/month=MM/day=DD</code>) dengan ukuran file optimal (~128 MB–1 GB).',
            '<b>Evolusi Skema &amp; Konversi Skema</b>: tangani perubahan kolom/tipe data dengan format ramah evolusi seperti <b>Apache Iceberg</b>, <b>Parquet</b>, atau <b>Avro</b> (+ <b>AWS Glue Schema Registry</b> untuk memvalidasi skema streaming Kinesis/MSK), dan pecah JSON bersarang memakai transformasi <code>Relationalize</code> di Glue. Untuk migrasi skema lintas engine (<i>heterogeneous</i>, mis. Oracle/SQL Server/Teradata → Redshift atau Aurora PostgreSQL), pakai <b>AWS Schema Conversion Tool (AWS SCT)</b> atau <b>AWS DMS Schema Conversion</b>.',
            '<b>Data Lineage &amp; Teknik Optimasi</b>: lacak asal-usul data, dataset pelatihan, dan artefak model ML dengan <b>Amazon SageMaker ML Lineage Tracking</b>, serta lacak alur aset data bisnis lintas pipeline memakai <b>Amazon SageMaker Catalog</b>. Optimalkan penyimpanan dan kecepatan baca dengan kompresi kolumnar (<b>Snappy/Zstd</b> di Parquet, <b>AZ64</b> dan <code>ANALYZE COMPRESSION</code> di Redshift), indeks DB yang selektif, serta hindari <i>over-partitioning</i> yang memicu jutaan file kecil.',
            '<b>Konsep Vektorisasi (Vectorization &amp; Embeddings)</b>: data tidak terstruktur (PDF, dokumen, teks) dipecah (<i>chunking</i>) lalu diubah menjadi vektor numerik (<i>embeddings</i>) oleh model embedding agar bisa dicari berdasarkan makna semantik. <b>Amazon Bedrock Knowledge Bases</b> mengotomasi seluruh proses ini — mengambil dokumen dari S3, melakukan <i>chunking</i> &amp; <i>embedding</i>, lalu menyinkronkannya ke vector store (seperti OpenSearch Serverless atau Aurora PostgreSQL <code>pgvector</code>).'
          ],
          k: [
            ['avoid network redistribution during large Redshift joins', '→ DISTSTYLE KEY pada kolom join yang sama'],
            ['small dimension table joined frequently in Redshift', '→ DISTSTYLE ALL (salin ke semua node)'],
            ['reclaim deleted space & refresh query planner stats in Redshift', '→ VACUUM dan ANALYZE'],
            ['validate & evolve Kafka/Kinesis record schemas centrally', '→ AWS Glue Schema Registry (+ Avro)'],
            ['convert Oracle / Teradata schema to Redshift or Aurora', '→ AWS SCT / AWS DMS Schema Conversion'],
            ['track ML dataset, training job, and model artifact lineage', '→ Amazon SageMaker ML Lineage Tracking'],
            ['managed chunking, embedding, and syncing S3 docs to vector store', '→ Amazon Bedrock Knowledge Bases']
          ],
          s: ['Amazon Redshift', 'Amazon DynamoDB', 'AWS Lake Formation', 'AWS Glue', 'AWS Schema Conversion Tool (AWS SCT)', 'AWS DMS', 'Amazon SageMaker ML Lineage Tracking', 'Amazon SageMaker Catalog', 'Amazon Bedrock']
        }
      ]
    },
    {
      id: 'dea-d3',
      n: 3,
      name: 'Data Operations and Support',
      idn: 'Operasi & Kualitas Data',
      weight: '22%',
      one: 'Otomasi & troubleshoot workflow (MWAA, Step Functions, DataBrew, Athena), analisis & visualisasi (Quick, Spark notebooks), pantau log, dan jaga kualitas/skew data.',
      to: 'Pipeline yang berjalan otomatis dan terpantau tetap wajib diamankan akses, enkripsi, audit, dan privasinya di Domain 4.',
      intro: 'Domain ketiga (22%) membahas cara menjalankan pipeline data setiap hari tanpa drama: mengotomasi pemrosesan dengan SDK/DataBrew/Athena/EventBridge, menganalisis & memvisualisasikan data (termasuk fungsi SQL & Athena Spark), memantau serta men-troubleshoot log, dan memastikan kualitas data bebas error maupun data skew.',
      from: '<b>Domain 2:</b> tabel di Glue Data Catalog, S3 data lake, dan Redshift menjadi pondasi bagi query Athena, dashboard BI, dan aturan kualitas data di sini.',
      next: '<b>Domain 4:</b> seluruh log CloudWatch/CloudTrail, data sensitif/PII yang ditemukan DataBrew, serta akses pengguna BI/notebook harus dikunci lewat IAM, KMS, Lake Formation, dan Macie.',
      flows: [
        {
          t: 'Siklus operasi harian: otomasi → analisis → monitor → kualitas',
          s: [
            ['Otomasi & Prep', 'Step Functions / MWAA · EventBridge Scheduler · Glue DataBrew · Unified Studio'],
            ['Query & BI', 'Athena (SQL / Spark notebooks / Workgroups) · Redshift · Amazon Quick (QuickSight)'],
            ['Observabilitas', 'CloudWatch Logs Insights · Spark UI · CloudTrail · Managed Grafana · SNS Alerts'],
            ['Kualitas Data', 'Glue Data Quality (DQDL) · DataBrew Rulesets · Sampling · Mitigasi Data Skew']
          ],
          lp: '<b>Kontrol biaya Athena:</b> selalu pasang <b>Athena Workgroups dengan batas data scanned per query</b> agar satu query tanpa filter partisi tidak menghabiskan anggaran.'
        },
        {
          t: 'Memilih alat analisis log sesuai kebutuhan',
          s: [
            ['Log Group Ad-hoc', 'CloudWatch Logs Insights (serverless, cepat untuk investigasi)'],
            ['Log Historis di S3', 'Amazon Athena (bayar per TB scan; kompresi & partisi)'],
            ['Search Real-time', 'Amazon OpenSearch Service (full-text search & dashboard)'],
            ['Skala Petabyte', 'Amazon EMR (Spark/Hadoop batch log processing)']
          ],
          lp: '<b>Troubleshooting MWAA:</b> cek <b>CloudWatch Logs</b> terpisah per komponen (DAG processing, Scheduler, Worker, Task) dan Airflow Web UI.'
        }
      ],
      tasks: [
        {
          c: '3.1',
          t: 'Mengotomasi pemrosesan data dengan layanan AWS',
          d: 'Orkestrasi & troubleshooting MWAA/Step Functions, pemakaian AWS SDK, persiapan data visual (DataBrew, Unified Studio), query Athena, Lambda, dan EventBridge.',
          p: [
            '<b>Orkestrasi &amp; Troubleshooting Managed Workflows</b>: jalankan alur otomatis memakai <b>Amazon MWAA</b> (Apache Airflow) dan <b>AWS Step Functions</b>. Saat <b>MWAA</b> bermasalah (DAG tidak muncul atau task gagal), periksa log terpisah di <b>CloudWatch Logs</b> (<i>DAG processing, Scheduler, Worker, Task, Web server</i>), struktur file <code>requirements.txt</code>, serta izin IAM execution role dan akses VPC ke S3. Di <b>Step Functions</b>, telusuri <i>Execution Event History</i>, cek konfigurasi timeout/<code>Retry</code>/<code>Catch</code>, dan batas ukuran payload state.',
            '<b>AWS SDK, Data API &amp; Fitur Pemrosesan Layanan</b>: panggil layanan AWS dari kode (mis. Python <code>boto3</code>) dengan <i>paginators</i> dan <i>waiters</i> untuk memulai job Glue, menambahkan <b>EMR Steps</b>, atau menjalankan query asinkron via <b>Amazon Redshift Data API</b> (tanpa perlu kelola driver JDBC maupun koneksi persisten, ideal dari Lambda/Step Functions). Kelola <b>Data API</b> dengan versioning, throttling, dan autentikasi API Gateway.',
            '<b>Persiapan Data Visual &amp; Query Serverless (Athena)</b>: bersihkan dan profil data tanpa menulis kode memakai <b>AWS Glue DataBrew</b> (250+ transformasi <i>recipes</i> siap pakai) atau kolaborasi end-to-end di <b>Amazon SageMaker Unified Studio</b>. Jalankan query SQL serverless langsung ke S3 memakai <b>Amazon Athena</b> — bayar per TB data yang dipindai, gunakan <b>CTAS</b> / <code>INSERT INTO</code> untuk membuat tabel Parquet/Iceberg, batasi biaya dengan <b>Athena Workgroups (per-query data usage limits)</b>, dan baca sumber di luar S3 (DynamoDB, RDS, OpenSearch) memakai <b>Athena Federated Query</b>.',
            '<b>Otomasi Event-Driven (Lambda &amp; EventBridge)</b>: kombinasikan <b>Amazon EventBridge Rules</b>, <b>EventBridge Scheduler</b> (jadwal cron/one-time dengan dukungan zona waktu &amp; flexible time window), dan <b>AWS Lambda</b> untuk memvalidasi file baru di S3, memicu Glue/Step Functions, atau menyinkronkan metadata secara otomatis.'
          ],
          k: [
            ['run Redshift SQL asynchronously from Lambda without JDBC drivers', '→ Amazon Redshift Data API'],
            ['no-code visual data preparation with 250+ transformation recipes', '→ AWS Glue DataBrew'],
            ['unified workspace for SQL, notebooks, ETL, and AI', '→ Amazon SageMaker Unified Studio'],
            ['cap accidental expensive SQL scans in Amazon Athena', '→ Athena Workgroups dengan data usage limit'],
            ['query DynamoDB or RDS directly from Athena SQL', '→ Athena Federated Query (Lambda connector)'],
            ['schedule one-time or timezone-aware pipeline triggers', '→ Amazon EventBridge Scheduler'],
            ['troubleshoot missing Airflow DAG or failed task in MWAA', '→ cek CloudWatch Logs MWAA (DAG processing / Scheduler / Task)']
          ],
          s: ['Amazon MWAA', 'AWS Step Functions', 'AWS Glue DataBrew', 'Amazon SageMaker Unified Studio', 'Amazon Athena', 'AWS Lambda', 'Amazon EventBridge', 'Amazon Redshift', 'Amazon EMR', 'AWS Glue']
        },
        {
          c: '3.2',
          t: 'Menganalisis data dengan layanan AWS',
          d: 'Visualisasi BI (Quick/QuickSight, DataBrew), verifikasi & pembersihan data (Data Wrangler, Jupyter), SQL views, Athena Spark notebooks, provisioned vs serverless, dan agregasi/windowing.',
          p: [
            '<b>Visualisasi &amp; Pembersihan Data</b>: bangun dashboard BI interaktif serverless menggunakan <b>Amazon Quick (QuickSight)</b> (sebelumnya Amazon QuickSight — memakai mesin in-memory <b>SPICE</b> untuk respons cepat, mendukung ML Insights, anomaly detection, dan tanya-jawab bahasa alami dengan Q). Lakukan profil visual di <b>AWS Glue DataBrew</b>, serta bersihkan/verifikasi dataset ML (imputasi nilai kosong, deteksi bias/outlier, one-hot encoding) memakai <b>Amazon SageMaker Data Wrangler</b>, <b>Jupyter Notebooks</b>, Lambda, atau Athena.',
            '<b>SQL Views &amp; Athena for Apache Spark</b>: tulis SQL di <b>Redshift</b> dan <b>Athena</b> untuk membuat <i>standard views</i>, <b>Redshift late-binding views</b> (schema dicek saat query, bisa mereferensikan tabel eksternal Redshift Spectrum), dan <b>materialized views</b> (hasil dihitung di muka + <i>auto refresh</i>). Untuk eksplorasi data besar interaktif dengan Python/PySpark tanpa menyiapkan cluster EMR, gunakan <b>Amazon Athena for Apache Spark</b> (notebook Jupyter serverless yang siap jalan dalam hitungan detik).',
            '<b>Tradeoff Provisioned vs Serverless</b>: pilih <b>Provisioned</b> (mis. Redshift RA3, EMR EC2, MSK Provisioned, DynamoDB Provisioned) saat beban stabil/terprediksi 24/7, butuh kontrol konfigurasi/OS mendalam, dan ingin diskon komitmen (Reserved Nodes/Instances); pilih <b>Serverless</b> (Athena, Glue, Redshift Serverless, EMR Serverless, MSK Serverless, DynamoDB On-Demand) saat beban sporadis/lonjakan tak terduga, butuh skala instan, dan ingin beban operasional seminimal mungkin.',
            '<b>Agregasi, Rolling Average, Grouping &amp; Pivoting</b>: pahami operasi analitik inti — <b>Aggregation &amp; Grouping</b> (<code>SUM</code>, <code>AVG</code>, <code>COUNT</code>, <code>GROUP BY</code>, <code>HAVING</code>, <code>ROLLUP</code>/<code>CUBE</code>), <b>Rolling / Moving Average</b> memakai SQL <i>window functions</i> (mis. <code>AVG(sales) OVER (PARTITION BY region ORDER BY dt ROWS BETWEEN 6 PRECEDING AND CURRENT ROW)</code>), serta <b>Pivoting</b> (mengubah nilai baris unik menjadi kolom memakai <code>PIVOT</code> atau agregasi kondisional <code>SUM(CASE WHEN ...)</code>).'
          ],
          k: [
            ['serverless BI dashboards with fast in-memory SPICE engine', '→ Amazon Quick (QuickSight)'],
            ['visual ML data cleaning, outlier & bias detection', '→ Amazon SageMaker Data Wrangler'],
            ['interactive serverless PySpark Jupyter notebooks on S3', '→ Amazon Athena for Apache Spark'],
            ['Redshift view referencing external Spectrum tables without binding schema', '→ Redshift Late-Binding View'],
            ['calculate 7-day moving average in SQL', '→ Window Function (AVG OVER ORDER BY ROWS BETWEEN 6 PRECEDING)'],
            ['convert distinct row values into columns in SQL', '→ PIVOT / conditional aggregation (CASE WHEN)'],
            ['intermittent analytics with zero cluster management vs steady 24/7 workload', '→ Serverless (Athena/Redshift Serverless) vs Provisioned (RA3 + RI)']
          ],
          s: ['Amazon Quick (QuickSight)', 'AWS Glue DataBrew', 'Amazon SageMaker Data Wrangler', 'Amazon Athena', 'Amazon Redshift', 'AWS Lambda', 'Amazon Q']
        },
        {
          c: '3.3',
          t: 'Memelihara dan memantau data pipelines',
          d: 'Ekstraksi & analisis log (CloudWatch Logs Insights, Athena, OpenSearch, EMR), audit API CloudTrail, alerting, serta troubleshooting Glue, EMR, Redshift, dan Athena.',
          p: [
            '<b>Logging, Monitoring &amp; Notifikasi Terotomasi</b>: kumpulkan metrik dan log aplikasi otomatis di <b>Amazon CloudWatch Logs</b> (atur <i>retention policy</i>, <i>metric filters</i>, <i>subscription filters</i> ke Firehose/OpenSearch/Lambda, serta aktifkan <b>Glue Continuous Logging</b>). Visualisasikan metrik lintas sumber memakai <b>CloudWatch Dashboards</b> atau <b>Amazon Managed Grafana</b>. Kirim alert proaktif saat job gagal, antrean menumpuk, atau iterator age Kinesis meninggi melalui <b>CloudWatch Alarms</b> dan <b>EventBridge rules → Amazon SNS</b>.',
            '<b>Ekstraksi &amp; Analisis Log</b>: untuk audit dan penelusuran, aktifkan <b>AWS CloudTrail</b> guna merekam seluruh panggilan API (<i>management events</i> dan <i>data events</i> S3/Lambda — tahu siapa mengubah skema, menghapus bucket, atau memodifikasi job). Analisis log sesuai skala: <b>CloudWatch Logs Insights</b> untuk query ad-hoc cepat pada log group, <b>Amazon Athena</b> untuk log historis terarsip di S3, <b>Amazon OpenSearch Service</b> untuk pencarian teks real-time &amp; dashboard, serta <b>Amazon EMR</b> bila volume log mencapai skala petabyte.',
            '<b>Troubleshooting Performa &amp; Pipeline</b>: di <b>AWS Glue</b>, aktifkan <b>Spark UI</b> untuk melihat stage lambat, spill ke disk, dan driver/executor OOM, serta cek apakah <b>Job Bookmarks</b> aktif dengan benar. Di <b>Amazon EMR</b>, simpan log cluster/step ke S3, periksa log YARN/Spark, dan pakai <i>Instance Fleets</i> bila Spot sering terinterupsi. Di <b>Redshift</b>, periksa <code>STL_ALERT_EVENT_LOG</code>, <code>SVL_QUERY_REPORT</code>, antrean WLM, dan distribusi tabel. Di <b>Athena</b>, cek jumlah data terpindai (<i>Data Scanned</i>), konversi ke Parquet, dan pastikan <i>partition pruning</i> bekerja.'
          ],
          k: [
            ['interactive ad-hoc SQL-like queries over CloudWatch Log Groups', '→ CloudWatch Logs Insights'],
            ['track who modified a Glue job or deleted S3 objects (API audit)', '→ AWS CloudTrail (Management & S3 Data Events)'],
            ['real-time full-text log search and operational dashboards', '→ Amazon OpenSearch Service'],
            ['cost-effective SQL analysis on archived logs in S3', '→ Amazon Athena'],
            ['debug Spark shuffle spill, executor OOM, or slow stages in Glue', '→ Glue Spark UI + Continuous Logging di CloudWatch'],
            ['alert team immediately when a Glue or Step Functions job fails', '→ EventBridge state-change rule → Amazon SNS'],
            ['unified observability dashboard across CloudWatch & Prometheus', '→ Amazon Managed Grafana']
          ],
          s: ['Amazon CloudWatch', 'Amazon CloudWatch Logs', 'AWS CloudTrail', 'Amazon Athena', 'Amazon OpenSearch Service', 'Amazon EMR', 'AWS Glue', 'Amazon Managed Grafana', 'Amazon SNS', 'Amazon EventBridge']
        },
        {
          c: '3.4',
          t: 'Menjaga kualitas data (Data Quality & Skew)',
          d: 'Menjalankan cek kualitas inline (Glue Data Quality DQDL), aturan & profil konsistensi DataBrew, teknik sampling data, serta mitigasi data skew.',
          p: [
            '<b>Pengecekan Kualitas Data Inline &amp; Aturan DQ</b>: validasi data secara otomatis <b>saat pipeline berjalan</b> untuk mendeteksi kolom kosong (<i>null/empty</i>), duplikat, nilai di luar rentang, atau perubahan skema. Gunakan <b>AWS Glue Data Quality</b> berbasis aturan <b>DQDL (Data Quality Definition Language)</b> — mis. <code>IsComplete</code>, <code>IsUnique</code>, <code>ColumnValues</code>, <code>RowCount</code> — langsung di Glue ETL (bisa otomatis menghentikan job atau memisahkan baris rusak ke bucket karantina) maupun pada tabel Glue Data Catalog.',
            '<b>Aturan &amp; Investigasi Konsistensi di DataBrew</b>: gunakan <b>AWS Glue DataBrew Data Profile jobs</b> untuk memeriksa distribusi statistik, persentase nilai hilang, korelasi, anomali, dan deteksi PII secara visual tanpa kode, lalu buat <b>DataBrew Data Quality Rulesets</b> yang bisa memicu notifikasi EventBridge bila validasi gagal.',
            '<b>Teknik Data Sampling</b>: saat dataset terlalu besar untuk diperiksa penuh secara cepat/murah, pilih teknik sampling tepat — <b>Random Sampling</b> (acak seragam), <b>Stratified Sampling</b> (menjaga proporsi sub-kelompok/kelas minoritas tetap terwakili — krusial bila data tidak seimbang), <b>Systematic Sampling</b> (ambil tiap interval ke-<i>k</i>), dan <b>Reservoir Sampling</b> (mengambil sampel acak merata dari aliran data streaming yang panjangnya tak diketahui).',
            '<b>Mekanisme Mengatasi Data Skew</b>: <i>data skew</i> terjadi saat satu kunci (mis. <code>customer_id = NULL</code> atau satu merchant raksasa) menumpuk di satu partisi/shard/slice sehingga satu worker macet lama (<i>straggler</i>) atau kena OOM. Solusinya: <b>Key Salting</b> (tambahkan akhiran/awalan angka acak pada key panas agar tersebar ke banyak partisi), aktifkan <b>Spark Adaptive Query Execution (AQE) skew join optimization</b>, gunakan <b>Broadcast Join</b> bila salah satu tabel kecil, perbaiki <b>Redshift DISTKEY</b> (atau ganti ke <code>EVEN</code>), serta pilih partition key ber-kardinalitas tinggi di DynamoDB/Kinesis.'
          ],
          k: [
            ['validate nulls, duplicates, and value ranges inline during Glue ETL', '→ AWS Glue Data Quality (DQDL rules)'],
            ['no-code data profiling & data quality rulesets with visual stats', '→ AWS Glue DataBrew (Profile jobs & Rulesets)'],
            ['preserve proportions of rare subgroups when sampling large data', '→ Stratified Sampling'],
            ['uniform random sample from continuous unbounded stream', '→ Reservoir Sampling'],
            ['one Spark executor runs forever / OOM due to uneven key distribution', '→ Data Skew → Key Salting / Spark AQE / Broadcast Join'],
            ['uneven slice storage & slow joins in Amazon Redshift', '→ Data Skew → ubah DISTKEY ke kolom kardinalitas tinggi atau DISTSTYLE EVEN']
          ],
          s: ['AWS Glue', 'AWS Glue DataBrew', 'Amazon EMR', 'Amazon Redshift', 'Amazon EventBridge', 'Amazon SNS']
        }
      ]
    },
    {
      id: 'dea-d4',
      n: 4,
      name: 'Data Security and Governance',
      idn: 'Keamanan & Tata Kelola Data',
      weight: '18%',
      one: 'Kunci autentikasi & otorisasi (IAM, Secrets Manager, S3 Access Points, Lake Formation, Redshift RBAC), enkripsi/masking, audit CloudTrail Lake, serta PII & kedaulatan data.',
      to: 'Temuan audit, PII, dan aturan tata kelola dari sini kembali memicu perbaikan masking, enkripsi, dan jalur ingest di Domain 1.',
      intro: 'Domain keempat (18%) menjaga agar data lake, warehouse, dan pipeline patuh regulasi dan bebas kebocoran: mulai dari autentikasi jaringan/IAM/Secrets Manager, otorisasi granular Lake Formation (LF-Tags) & Redshift RBAC, enkripsi KMS lintas akun & masking PII, log audit CloudTrail Lake, sampai data sovereignty dan SageMaker Catalog.',
      from: '<b>Domain 3:</b> seluruh log operasional, hasil profil DataBrew, dan aset analitik Athena/Quick/Redshift harus dikunci izin, enkripsi, dan jejak auditnya di sini.',
      next: '<b>↺ Kembali ke Domain 1:</b> saat Macie menemukan PII baru atau AWS Config/CloudTrail Lake mendeteksi celah kepatuhan, aturan masking, enkripsi KMS, dan kebijakan ingest langsung diperketat dari awal pipeline.',
      flows: [
        {
          t: 'Lapisan keamanan data end-to-end di AWS',
          s: [
            ['Jaringan & Auth', 'VPC Security Groups · PrivateLink · S3 Access Points · IAM Roles · Secrets Manager'],
            ['Otorisasi Data', 'Lake Formation (DB/tabel/kolom/baris/sel + LF-Tags) · Redshift RBAC · ABAC'],
            ['Enkripsi & Masking', 'AWS KMS (cross-account Key Policy + IAM) · TLS · Redshift Dynamic Masking · Glue PII'],
            ['Audit & Privasi', 'CloudTrail Lake · CloudWatch Logs · AWS Config · Amazon Macie · SCP Region Guardrail']
          ],
          lp: '<b>Jebakan klasik KMS cross-account:</b> akses enkripsi lintas akun <b>WAJIB</b> diizinkan di <b>KMS Key Policy</b> akun pemilik kunci DAN <b>IAM Policy</b> akun pemanggil.'
        },
        {
          t: 'Tata kelola data modern: Producer → Catalog → Consumer',
          s: [
            ['Producer Domain', 'Simpan data terenkripsi di S3 / Redshift · deteksi PII (Macie / Glue)'],
            ['SageMaker Unified Studio', 'Atur Domain, Domain Units & Projects · terbitkan aset ke SageMaker Catalog'],
            ['Governance Layer', 'Lake Formation LF-Tags · Redshift Data Sharing (tanpa salin data)'],
            ['Consumer & Audit', 'Akses least-privilege via Athena/Quick/Redshift · diaudit CloudTrail Lake & Config']
          ],
          lp: '<b>Cegah replikasi ke Region terlarang:</b> pasang <b>AWS Organizations SCP</b> dengan kondisi <code>aws:RequestedRegion</code> dan kunci aturan replikasi S3.'
        }
      ],
      tasks: [
        {
          c: '4.1',
          t: 'Menerapkan mekanisme autentikasi',
          d: 'VPC Security Groups, IAM roles/groups, rotasi kredensial Secrets Manager, S3 Access Points & PrivateLink, managed vs unmanaged, serta SageMaker Unified Studio.',
          p: [
            '<b>Keamanan Jaringan, IAM Roles &amp; Endpoints</b>: perbarui <b>VPC Security Groups</b> agar hanya sumber terpercaya yang bisa mengakses Redshift/RDS/EMR/MSK (untuk <b>AWS Glue</b> di VPC, sertakan <i>self-referencing rule</i> agar worker saling berkomunikasi). Gunakan <b>IAM Roles</b> (kredensial sementara, bukan access key permanen) untuk Lambda, API Gateway, AWS CLI, dan CloudFormation. Kelola akses banyak tim ke satu bucket S3 data lake memakai <b>Amazon S3 Access Points</b> (masing-masing dengan policy &amp; pembatasan VPC sendiri) dan alirkan trafik layanan AWS secara privat via <b>AWS PrivateLink / VPC Endpoints</b> lengkap dengan <i>VPC Endpoint Policies</i>.',
            '<b>Manajemen &amp; Rotasi Kredensial</b>: simpan dan aktifkan <b>rotasi password otomatis</b> untuk database (RDS, Aurora, Redshift) menggunakan <b>AWS Secrets Manager</b> sehingga tidak ada kredensial statis tertulis di kode ETL.',
            '<b>Managed vs Unmanaged Services</b>: pahami batas <i>Shared Responsibility</i> — pada <b>managed services</b> (AWS Glue, Redshift Serverless, RDS, MSK Serverless, Athena), AWS mengurus patching OS, HA, dan infrastruktur dasar sehingga tim fokus ke data; pada <b>unmanaged / self-managed</b> (mis. menjalankan Spark/Kafka/PostgreSQL sendiri di EC2), pelanggan menanggung penuh patching OS, keamanan host, backup, dan scaling.',
            '<b>Organisasi Akses di SageMaker Unified Studio</b>: gunakan struktur hierarki <b>Domain</b> (lingkungan utama organisasi), <b>Domain Units</b> (pengelompokan sub-organisasi/departemen dengan kebijakan tata kelola sendiri), dan <b>Projects</b> (ruang kolaborasi tim berisi anggota, peran, blueprint alat, dan aset data) di <b>Amazon SageMaker Unified Studio</b>.'
          ],
          k: [
            ['rotate RDS / Redshift database passwords automatically', '→ AWS Secrets Manager'],
            ['separate per-team access policies on one shared S3 data lake bucket', '→ Amazon S3 Access Points'],
            ['restrict VPC traffic only to approved buckets/services privately', '→ AWS PrivateLink / VPC Endpoint Policy'],
            ['Glue job in VPC fails to communicate between workers', '→ tambah self-referencing rule di VPC Security Group'],
            ['organize teams, governance boundaries, and workspaces in Unified Studio', '→ Domain, Domain Units, dan Projects (SageMaker Unified Studio)']
          ],
          s: ['AWS IAM', 'Amazon VPC', 'AWS Secrets Manager', 'Amazon S3', 'AWS PrivateLink', 'AWS Lambda', 'Amazon API Gateway', 'Amazon SageMaker Unified Studio']
        },
        {
          c: '4.2',
          t: 'Menerapkan mekanisme otorisasi',
          d: 'Custom IAM policies (least privilege), Secrets Manager vs Parameter Store, Redshift GRANT/RBAC, AWS Lake Formation (LF-Tags, kolom/baris/sel), serta RBAC/TBAC/ABAC.',
          p: [
            '<b>Custom IAM Policies &amp; Secrets Storage</b>: saat AWS managed policy terlalu luas, buat <b>custom IAM policy</b> sesuai <b>principle of least privilege</b> (batasi action, ARN resource spesifik, dan condition keys; ingat Explicit Deny selalu menang). Bedakan penyimpanan rahasia: pilih <b>AWS Secrets Manager</b> jika butuh <b>rotasi kredensial otomatis bawaan</b> (terintegrasi RDS/Redshift/Glue) vs <b>AWS Systems Manager Parameter Store</b> (<code>SecureString</code> dengan KMS) untuk parameter konfigurasi atau secret berbiaya rendah tanpa kebutuhan rotasi bawaan.',
            '<b>Otorisasi Database (Amazon Redshift)</b>: berikan hak akses di dalam Redshift memakai perintah <code>GRANT</code> / <code>REVOKE</code> ke <b>users, groups, dan roles</b>. Gunakan <b>Redshift Role-Based Access Control (RBAC)</b> untuk menyederhanakan pemberian izin ke peran bisnis (mis. <i>analyst_role</i>, <i>finance_role</i>) lintas banyak tabel dan skema.',
            '<b>AWS Lake Formation (Izin Granular &amp; LF-Tags)</b>: kelola izin data lake terpusat untuk <b>Amazon Athena, Redshift Spectrum, Amazon EMR, AWS Glue, dan Amazon S3</b> dari satu tempat — mendukung izin hingga level <b>database, tabel, kolom, baris (row-level), dan sel (cell-level)</b> serta <b>cross-account sharing</b>. Saat jumlah tabel dan tim membengkak, beralih dari izin per-tabel ke <b>LF-Tags (Tag-Based Access Control / TBAC)</b> agar izin otomatis mengikuti tag (mis. <code>confidentiality=public</code>).',
            '<b>Memilih Model Otorisasi (RBAC vs TBAC vs ABAC)</b>: <b>RBAC</b> (<i>Role-Based</i>) cocok bila izin dipetakan langsung ke peran/grup pekerjaan tetap; <b>TBAC</b> (<i>Tag-Based</i>, mis. Lake Formation LF-Tags) ideal untuk tata kelola ribuan tabel data lake berbasis klasifikasi; <b>ABAC</b> (<i>Attribute-Based</i> di IAM memakai <code>aws:PrincipalTag</code> dan <code>aws:ResourceTag</code>) ideal untuk lingkungan cepat tumbuh agar policy tidak perlu diedit tiap ada proyek baru.'
          ],
          k: [
            ['column-level, row-level, and cell-level permissions across Athena/EMR/Spectrum', '→ AWS Lake Formation'],
            ['scale Lake Formation permissions across thousands of tables & teams', '→ Lake Formation LF-Tags (TBAC)'],
            ['scale IAM permissions dynamically using user/resource tags', '→ ABAC (aws:PrincipalTag / aws:ResourceTag)'],
            ['manage table/schema privileges cleanly for Redshift teams', '→ Redshift GRANT to Roles (RBAC)'],
            ['store DB secrets with auto-rotation vs low-cost config strings', '→ Secrets Manager vs SSM Parameter Store (SecureString)']
          ],
          s: ['AWS Lake Formation', 'AWS IAM', 'AWS Secrets Manager', 'AWS Systems Manager', 'Amazon Redshift', 'Amazon Athena', 'Amazon EMR', 'Amazon S3']
        },
        {
          c: '4.3',
          t: 'Memastikan enkripsi dan masking data',
          d: 'Data masking & anonimisasi (Redshift dynamic masking, Glue PII), enkripsi at rest AWS KMS, enkripsi lintas akun, serta enkripsi in transit & sebelum transit.',
          p: [
            '<b>Data Masking &amp; Anonimisasi</b>: lindungi kolom sensitif (NIK, email, kartu kredit) agar patuh regulasi tanpa menggandakan tabel. Di data warehouse, gunakan <b>Amazon Redshift Dynamic Data Masking</b> (menyamarkan/hash/null nilai kolom secara dinamis saat query berdasarkan peran pengguna). Di pipeline ETL, gunakan transformasi <b>AWS Glue PII Detection</b> (mendeteksi lalu me-redact/hash/mengganti kolom PII di Glue Studio/Spark) atau <b>AWS Glue DataBrew PII masking recipes</b> (substitusi, hashing deterministik, kriptografi, atau penghapusan).',
            '<b>Enkripsi At Rest (AWS KMS)</b>: enkripsi seluruh penyimpanan data memakai <b>AWS KMS</b> — S3 (SSE-KMS dengan audit CloudTrail &amp; S3 Bucket Keys untuk hemat biaya panggilan KMS), Redshift, RDS/Aurora, DynamoDB, Kinesis, MSK, EBS/EFS, serta <b>AWS Glue Security Configurations</b> (mengenkripsi output S3, bookmark, dan log CloudWatch Glue).',
            '<b>Enkripsi Lintas Akun (Cross-Account KMS)</b>: saat Akun B harus membaca/menulis data terenkripsi SSE-KMS milik Akun A, kamu <b>WAJIB</b> memberikan izin di <b>dua tempat</b>: (1) <b>KMS Key Policy</b> di Akun A (mengizinkan principal/akun B memakai <code>kms:Decrypt</code>/<code>kms:GenerateDataKey</code>) DAN (2) <b>IAM Policy</b> di Akun B (serta S3 Bucket Policy bila membaca S3 lintas akun).',
            '<b>Enkripsi In Transit &amp; Before Transit</b>: wajibkan TLS/HTTPS di seluruh koneksi (S3 bucket policy <code>Deny</code> jika <code>aws:SecureTransport: false</code>, parameter <code>require_ssl</code> di Redshift/RDS, TLS di MSK/Kinesis). Jika regulasi menuntut data terenkripsi <b>sebelum meninggalkan aplikasi/on-premises</b> (<i>before transit</i>), terapkan <b>Client-Side Encryption</b> (mis. AWS Encryption SDK / S3 Client-Side Encryption) sebelum upload.'
          ],
          k: [
            ['mask sensitive Redshift columns dynamically by user role without copying tables', '→ Amazon Redshift Dynamic Data Masking'],
            ['detect and redact/hash PII automatically during Spark ETL', '→ AWS Glue PII Detection transform (atau DataBrew PII recipes)'],
            ['cross-account decryption of SSE-KMS S3 objects fails with AccessDenied', '→ izin wajib ada di KMS Key Policy (Akun A) DAN IAM Policy (Akun B)'],
            ['enforce HTTPS-only access to S3 data lake buckets', '→ S3 Bucket Policy Deny saat aws:SecureTransport = false'],
            ['encrypt sensitive payload before leaving on-prem / client application', '→ Client-Side Encryption (before transit)'],
            ['encrypt Glue job bookmarks, S3 output, and CloudWatch logs', '→ AWS Glue Security Configuration']
          ],
          s: ['AWS KMS', 'Amazon Redshift', 'AWS Glue', 'AWS Glue DataBrew', 'Amazon S3', 'AWS Lake Formation']
        },
        {
          c: '4.4',
          t: 'Menyiapkan log untuk kebutuhan audit',
          d: 'Audit API CloudTrail, penyimpanan log aplikasi CloudWatch Logs, query terpusat CloudTrail Lake, serta analisis log memakai Athena, Logs Insights, OpenSearch, dan EMR.',
          p: [
            '<b>Audit Panggilan API &amp; Log Aplikasi</b>: aktifkan <b>AWS CloudTrail</b> (termasuk <i>Management Events</i>, <i>S3/Lambda Data Events</i>, serta <i>Log File Integrity Validation</i>) untuk bukti audit forensik siapa mengakses/mengubah data apa dan kapan. Kumpulkan seluruh log aplikasi ETL/container/Lambda secara terpusat di <b>Amazon CloudWatch Logs</b> (terenkripsi KMS dengan kebijakan retensi sesuai kepatuhan).',
            '<b>AWS CloudTrail Lake</b>: gunakan <b>AWS CloudTrail Lake</b> bila auditor perlu menjalankan <b>query SQL terpusat langsung atas event CloudTrail</b> (plus AWS Config dan log audit eksternal) dengan penyimpanan <i>immutable</i> terkelola hingga 10 tahun — tanpa repot membangun pipeline S3 + Glue Crawler + Athena sendiri.',
            '<b>Memilih Layanan Analisis Log Audit</b>: pilih <b>CloudWatch Logs Insights</b> untuk investigasi interaktif cepat pada log group; <b>Amazon Athena</b> untuk query SQL hemat biaya atas log historis yang tersimpan di S3; <b>Amazon OpenSearch Service</b> untuk pencarian teks penuh real-time &amp; dashboard SIEM/keamanan; dan <b>Amazon EMR</b> (Spark/Hadoop) bila volume log mentah sangat masif (skala petabyte) yang perlu pemrosesan batch terdistribusi.'
          ],
          k: [
            ['run centralized SQL queries over immutable audit events without S3/Athena setup', '→ AWS CloudTrail Lake'],
            ['audit object-level S3 GetObject / PutObject access in data lake', '→ AWS CloudTrail Data Events'],
            ['quick ad-hoc log query over CloudWatch Log Groups', '→ CloudWatch Logs Insights'],
            ['process petabyte-scale raw audit logs in distributed batch', '→ Amazon EMR'],
            ['real-time full-text audit log exploration & dashboards', '→ Amazon OpenSearch Service']
          ],
          s: ['AWS CloudTrail', 'Amazon CloudWatch Logs', 'Amazon Athena', 'Amazon OpenSearch Service', 'Amazon EMR', 'Amazon Data Firehose']
        },
        {
          c: '4.5',
          t: 'Memahami privasi data dan tata kelola (Governance)',
          d: 'Data sharing (Redshift), deteksi PII (Macie + Lake Formation), cegah replikasi lintas Region (SCP), riwayat konfigurasi AWS Config, kedaulatan data, dan SageMaker Catalog.',
          p: [
            '<b>Data Sharing Aman &amp; Pola Tata Kelola</b>: bagikan data live lintas cluster, akun, atau Region tanpa menyalin maupun memindahkan file memakai <b>Amazon Redshift Data Sharing</b> (producer memberi <code>GRANT USAGE</code> pada datashare ke consumer), atau lintas akun data lake memakai <b>AWS Lake Formation</b>. Terapkan pola tata kelola terfederasi (seperti <i>data mesh</i> / <i>hub-and-spoke</i>) dengan kepemilikan domain jelas, katalog terpusat, lineage, dan akses <i>least privilege</i>.',
            '<b>Identifikasi PII Otomatis</b>: jalankan <b>Amazon Macie</b> untuk memindai bucket S3 secara otomatis dan mendeteksi data sensitif/PII (kartu kredit, paspor, nama, email). Hubungkan temuan Macie melalui EventBridge ke Lambda/Step Functions dan <b>AWS Lake Formation</b> untuk segera menandai tag PII atau mencabut akses kolom/tabel.',
            '<b>Cegah Replikasi ke Region Terlarang &amp; Data Sovereignty</b>: untuk menjaga <b>kedaulatan data (<i>data sovereignty</i>)</b> agar data dan backup tidak pernah keluar dari negara/Region yang diizinkan, pasang <b>AWS Organizations Service Control Policies (SCPs)</b> dengan kondisi <code>aws:RequestedRegion</code>, batasi izin <code>s3:PutReplicationConfiguration</code>, dan verifikasi aturan <b>S3 Replication</b> serta snapshot AWS Backup hanya mengarah ke Region resmi.',
            '<b>Audit Perubahan Konfigurasi &amp; SageMaker Catalog Projects</b>: pantau setiap perubahan konfigurasi resource dan ketidakpatuhan (mis. bucket S3 mendadak publik atau enkripsi dimatikan) menggunakan <b>AWS Config</b> (riwayat konfigurasi &amp; Config Rules). Kelola permintaan dan persetujuan akses aset data antar tim bisnis lewat <b>Amazon SageMaker Catalog projects</b> — pemilik data mempublikasikan aset ke katalog, lalu tim konsumen mengajukan langganan yang otomatis mengatur izin Lake Formation/Redshift setelah disetujui.'
          ],
          k: [
            ['share live Redshift tables across AWS accounts without copying data', '→ Amazon Redshift Data Sharing'],
            ['automatically discover PII in S3 and restrict access in data lake', '→ Amazon Macie (+ EventBridge + AWS Lake Formation)'],
            ['prevent backups or S3 replication to disallowed AWS Regions (data sovereignty)', '→ AWS Organizations SCP (aws:RequestedRegion) + batasi S3 replication rules'],
            ['view historical configuration changes & compliance drift of S3/Redshift', '→ AWS Config'],
            ['self-service data product discovery, subscription approval & access grants', '→ Amazon SageMaker Catalog projects']
          ],
          s: ['Amazon Redshift', 'Amazon Macie', 'AWS Lake Formation', 'AWS Config', 'Amazon SageMaker Catalog', 'Amazon SageMaker Unified Studio', 'AWS Data Exchange', 'AWS Organizations']
        }
      ]
    }
  ],
  services: [
    ['Analytics & streaming'],
    ['Amazon Kinesis Data Streams', 'Streaming real-time sub-detik: 1 shard provisioned = 1 MB/s atau 1.000 rec/dtk tulis & 2 MB/s baca (atau On-Demand), retensi replay 24 jam–365 hari, Enhanced Fan-Out 2 MB/s/konsumer', 'real-time streaming, shards, replay 365 days, Enhanced Fan-Out, hot shard', '1, 2'],
    ['Amazon Data Firehose', 'Pengiriman streaming near real-time serverless (dulu Amazon Kinesis Data Firehose): buffering ukuran/waktu, transform Lambda, konversi Parquet/ORC via Glue Catalog, Dynamic Partitioning ke S3/Redshift/OpenSearch/HTTP', 'near real-time serverless delivery, convert to Parquet/ORC, Dynamic Partitioning, Kinesis Data Firehose', '1, 4'],
    ['Amazon Managed Service for Apache Flink', 'Pemrosesan streaming stateful real-time (dulu Kinesis Data Analytics): agregasi windowing, stream joins, dan deteksi anomali dengan checkpointing', 'stateful stream processing, windowed aggregation, Kinesis Data Analytics', '1'],
    ['Amazon MSK (Managed Streaming for Apache Kafka)', 'Cluster Apache Kafka terkelola penuh termasuk MSK Serverless (skala otomatis) dan MSK Connect (konektor sumber/sink Kafka)', 'managed Apache Kafka, MSK Serverless, MSK Connect, existing Kafka apps', '1, 2'],
    ['AWS Glue', 'ETL serverless berbasis Spark/Python Shell + Data Catalog, Crawlers, Job Bookmarks, DynamicFrame, Glue Streaming ETL, Workflows, Auto Scaling, Flex execution, dan PII Detection', 'serverless ETL, Data Catalog, Crawlers, Job Bookmarks, Flex execution, CSV to Parquet', '1, 2, 3, 4'],
    ['AWS Glue Data Quality', 'Validasi kualitas data otomatis berbasis aturan DQDL (IsComplete, IsUnique, ColumnValues) langsung di dalam Glue ETL dan tabel Glue Data Catalog', 'DQDL rules, inline data quality checks, quarantine bad rows', '3'],
    ['AWS Glue Schema Registry', 'Repositori terpusat untuk memvalidasi dan mengelola evolusi skema (Avro/JSON/Protobuf) secara otomatis pada pipeline streaming Kinesis dan MSK', 'streaming schema validation, schema evolution, Avro/JSON registry', '2'],
    ['AWS Glue DataBrew', 'Persiapan dan pembersihan data visual tanpa kode (250+ recipes), Data Profile jobs (statistik/konsistensi/PII), dan Data Quality Rulesets', 'no-code data prep, visual recipes, data profiling, PII masking, DQ rulesets', '3, 4'],
    ['Amazon EMR', 'Platform big data terkelola untuk Apache Spark, Hadoop, Hive, HBase, dan Presto/Trino (EC2, EMR on EKS, EMR Serverless); pakai Spot untuk Task nodes, Core nodes pegang HDFS, EMRFS ke S3', 'managed Spark/Hadoop, EMR on EKS, EMR Serverless, Spot task nodes, EMRFS', '1, 2, 3, 4'],
    ['Amazon Athena', 'Query SQL serverless langsung ke S3 (bayar per TB dipindai — optimalkan dengan Parquet/ORC + partisi + kompresi); mendukung CTAS, Workgroups limit, Partition Projection, Federated Query, Iceberg, dan Athena for Apache Spark', 'serverless SQL on S3, pay per data scanned, Partition Projection, Workgroups, Athena Spark notebooks', '2, 3, 4'],
    ['AWS Lake Formation', 'Tata kelola & keamanan data lake terpusat untuk S3, Athena, Redshift Spectrum, EMR, dan Glue: izin level DB/tabel/kolom/baris/sel, LF-Tags (TBAC), dan cross-account sharing', 'fine-grained column/row/cell permissions, LF-Tags, cross-account data lake', '2, 4'],
    ['Amazon OpenSearch Service', 'Mesin pencarian full-text, analitik log operasional near real-time, pencarian vektor k-NN, dan visualisasi OpenSearch Dashboards', 'full-text search, real-time log analytics, k-NN vector search, Dashboards', '2, 3, 4'],
    ['Amazon Quick (QuickSight)', 'Layanan BI & visualisasi dashboard serverless (dulu Amazon QuickSight) dengan mesin in-memory SPICE, ML Insights, dan generative BI', 'serverless BI dashboards, SPICE in-memory, QuickSight, Amazon Quick', '3'],
    ['Amazon SageMaker AI', 'Platform lengkap membangun, melatih, dan men-deploy model ML/LLM kustom (dulu Amazon SageMaker) yang bisa diintegrasikan ke pipeline data', 'custom ML/LLM endpoints, model training & inference, SageMaker', '1, 3'],

    ['SageMaker data & governance tools'],
    ['Amazon SageMaker Unified Studio', 'Ruang kerja terpadu untuk data, analitik, SQL, notebooks, ETL, dan AI — terorganisasi dalam hierarki Domain, Domain Units, dan Projects', 'unified data & AI workspace, Domain, Domain Units, Projects', '3, 4'],
    ['Amazon SageMaker Catalog', 'Katalog data bisnis di dalam SageMaker Unified Studio (dibangun di atas Amazon DataZone) untuk glosarium bisnis, penemuan aset, lineage, dan persetujuan akses proyek', 'business data catalog, DataZone, publish/subscribe data products, glossary', '2, 4'],
    ['Amazon SageMaker ML Lineage Tracking', 'Melacak asal-usul (lineage) dataset, transformasi, job pelatihan, parameter, dan artefak model ML secara end-to-end untuk audit dan reproduksibilitas', 'ML data & model lineage, dataset provenance, experiment traceability', '2'],
    ['Amazon SageMaker Data Wrangler', 'Alat visual untuk membersihkan, memverifikasi, menganalisis bias/outlier, dan melakukan feature engineering data sebelum pelatihan ML', 'visual ML data prep, clean & verify data, outlier/bias analysis', '3'],

    ['Application integration & orchestration'],
    ['AWS Step Functions', 'Orkestrasi workflow serverless lintas layanan AWS: Standard Workflows (≤1 thn, audit penuh, exactly-once) vs Express Workflows (≤5 mnt, volume tinggi, at-least-once)', 'serverless ETL orchestration, Standard vs Express, Retry/Catch', '1, 3'],
    ['Amazon MWAA (Managed Workflows for Apache Airflow)', 'Apache Airflow terkelola penuh dengan file Python DAG disimpan di Amazon S3 dan log terpisah (DAG processing, Scheduler, Worker, Task) di CloudWatch', 'managed Apache Airflow, Python DAGs in S3, complex workflow dependencies', '1, 3'],
    ['Amazon EventBridge', 'Event bus serverless untuk routing event (S3, Glue, Macie, SaaS) dan EventBridge Scheduler (jadwal cron/one-time/zona waktu) guna memicu pipeline data', 'event-driven rules, EventBridge Scheduler, trigger pipelines on S3/job state', '1, 3, 4'],
    ['Amazon AppFlow', 'Ingest dan integrasi data dua arah tanpa kode (no-code) secara aman antara aplikasi SaaS (Salesforce, SAP, ServiceNow, Zendesk) dan S3/Redshift', 'no-code SaaS ingestion, Salesforce/SAP to S3 or Redshift', '1'],
    ['Amazon SNS', 'Layanan pub/sub untuk mengirim notifikasi alert kegagalan pipeline (email, SMS, Slack) dan pola fan-out satu event ke banyak antrean SQS', 'pipeline failure alerts, pub/sub notifications, fan-out to SQS', '1, 3'],
    ['Amazon SQS', 'Antrean pesan terkelola untuk decoupling, buffering lonjakan beban, dan Dead-Letter Queue (DLQ) guna menampung record/event yang gagal diproses', 'decoupling buffer, Dead-Letter Queue (DLQ), Lambda on-failure destination', '1, 3'],

    ['Database & data warehousing'],
    ['Amazon Redshift', 'Data warehouse kolumnar MPP (Provisioned RA3 vs Serverless): COPY/UNLOAD paralel ke S3, DISTSTYLE (AUTO/EVEN/KEY/ALL), sort keys, VACUUM/ANALYZE, WLM/Concurrency Scaling, streaming ingestion, dan STV_LOCKS', 'columnar OLAP warehouse, RA3 vs Serverless, COPY/UNLOAD, DISTKEY, VACUUM, WLM', '1, 2, 3, 4'],
    ['Amazon Redshift Spectrum & Federated Queries', 'Spectrum men-query data di S3 langsung tanpa muat ulang; Federated Queries men-query tabel live RDS/Aurora PostgreSQL & MySQL; Materialized Views (auto refresh) mempercepat query berulang', 'query S3 from Redshift (Spectrum), query live RDS/Aurora (Federated), auto-refresh MV', '2, 3'],
    ['Amazon Redshift Data Sharing, Data API & Dynamic Data Masking', 'Data Sharing berbagi data live lintas cluster/akun tanpa salin; Data API menjalankan SQL asinkron tanpa JDBC; Dynamic Data Masking & RBAC (GRANT roles) menyamarkan kolom sensitif sesuai peran', 'zero-copy Data Sharing, async Data API, Dynamic Data Masking, Redshift RBAC', '2, 3, 4'],
    ['Amazon DynamoDB', 'NoSQL key-value/document serverless latensi milidetik: On-Demand vs Provisioned + Adaptive Capacity, Partition/Sort Key, GSI vs LSI (LSI hanya saat create table), PITR, dan Global Tables', 'NoSQL key-value, On-Demand vs Provisioned, GSI vs LSI, adaptive capacity, PITR', '1, 2'],
    ['Amazon DynamoDB Streams & TTL', 'DynamoDB Streams menangkap aliran perubahan item (CDC, retensi 24 jam) untuk memicu Lambda/Kinesis; TTL menghapus item kadaluwarsa otomatis di latar belakang tanpa biaya WCU', 'DynamoDB CDC 24h retention, TTL free background deletion, archive expired items', '1, 2'],
    ['Amazon RDS', 'Database relasional OLTP terkelola (PostgreSQL, MySQL, MariaDB, Oracle, SQL Server) dengan Multi-AZ HA, Read Replicas, automated backups, dan RDS Proxy', 'managed relational OLTP, Multi-AZ, Read Replicas, RDS Proxy', '1, 2'],
    ['Amazon Aurora', 'Database relasional MySQL/PostgreSQL cloud-native (6 salinan di 3 AZ, Aurora Serverless v2, Global DB); Aurora PostgreSQL mendukung pgvector dengan indeks HNSW dan IVFFlat', 'high-performance PostgreSQL/MySQL, pgvector HNSW/IVFFlat, Aurora Serverless v2', '2'],
    ['Amazon MemoryDB', 'Database in-memory durable (kini kompatibel Valkey & Redis OSS; dulu MemoryDB for Redis) untuk akses key/value mikrodetik–milidetik dengan durabilitas multi-AZ', 'durable in-memory key-value, Valkey/Redis OSS compatible, ultra-fast reads/writes', '2'],
    ['Amazon DocumentDB (with MongoDB compatibility)', 'Database dokumen JSON terkelola yang kompatibel dengan workload MongoDB untuk data semi-terstruktur', 'MongoDB compatible, JSON document store, semi-structured data', '2'],
    ['Amazon Neptune', 'Graph database terkelola penuh (Gremlin, openCypher, SPARQL) untuk data relasional berbentuk graf seperti deteksi fraud, lineage, dan rekomendasi', 'graph database, connected relationships, fraud/knowledge graph', '2'],
    ['Amazon Keyspaces (for Apache Cassandra)', 'Database wide-column serverless terkelola yang kompatibel dengan Apache Cassandra untuk ingest time-series/IoT skala besar', 'managed Apache Cassandra, wide-column serverless NoSQL', '2'],

    ['Storage'],
    ['Amazon S3', 'Fondasi object storage data lake (durabilitas 11 9s) dengan S3 Lifecycle (tiering & expiration), S3 Versioning, S3 Replication (CRR/SRR), S3 Object Lock, dan S3 Event Notifications', 'data lake foundation, S3 Lifecycle, Versioning, Replication, Event Notifications', '1, 2, 3, 4'],
    ['Amazon S3 Tables', 'Bucket tabel Apache Iceberg terkelola penuh di Amazon S3 dengan kompaksi otomatis, manajemen snapshot, dan performa query analitik optimal', 'managed Apache Iceberg tables on S3, automatic compaction', '1, 2'],
    ['Amazon S3 Access Points', 'Endpoint bernama dengan kebijakan IAM & pembatasan VPC terpisah untuk menyederhanakan kontrol akses puluhan tim pada satu bucket S3 data lake bersama', 'per-team S3 bucket access policies, simplify shared data lake permissions', '4'],
    ['Amazon S3 Glacier', 'Kelas arsip S3 berbiaya sangat rendah (Glacier Instant Retrieval, Flexible Retrieval, Deep Archive) yang diotomasi lewat S3 Lifecycle policies', 'long-term archive tiers, compliance retention, lowest storage cost', '2'],
    ['Amazon EFS', 'Shared file system Linux NFS multi-AZ elastis — dapat di-mount langsung ke AWS Lambda bila fungsi butuh penyimpanan bersama/persisten melebihi batas /tmp 10 GB', 'mount shared/large storage (>10 GB) to Lambda, multi-AZ Linux NFS', '1'],
    ['Amazon EBS', 'Block storage berkinerja tinggi (gp3, io2, st1, sc1) untuk disk instance EC2, node HDFS EMR, dan database terkelola', 'EC2/EMR block storage, gp3/io2/st1, KMS volume encryption', '1, 2'],
    ['AWS Backup', 'Manajemen backup, jadwal retensi, salinan lintas Region, dan kepatuhan (Vault Lock) terpusat lintas S3, RDS, Aurora, DynamoDB, EFS, dan EBS', 'centralized backup plans, cross-Region backup, Vault Lock', '2, 4'],

    ['Compute & containers'],
    ['AWS Lambda', 'Komputasi serverless event-driven: timeout maks 15 mnt, RAM ≤10.240 MB (CPU ikut naik), /tmp ≤10 GB (+ EFS mount), Reserved vs Provisioned Concurrency, dan Kinesis Event Source Mapping (batch/parallelization/bisect/DLQ)', 'max 15 min, 10240 MB RAM, /tmp 10 GB, mount EFS, Reserved vs Provisioned, Kinesis ESM', '1, 3, 4'],
    ['AWS SAM (Serverless Application Model)', 'Framework IaC & CLI khusus untuk mengemas, menguji lokal, dan men-deploy pipeline data serverless (Lambda, Step Functions, DynamoDB, EventBridge)', 'package & deploy serverless data pipelines, sam build/deploy', '1'],
    ['Amazon EC2', 'Server virtual fleksibel untuk beban komputasi kustom, cluster EMR/ECS/EKS, atau workload unmanaged (Spot Instances untuk hemat biaya job fault-tolerant)', 'custom compute, Spot for fault-tolerant jobs, unmanaged workloads', '1, 4'],
    ['AWS Batch', 'Menjalankan pekerjaan pemrosesan batch paralel skala besar (otomatis kelola EC2/Spot/Fargate) untuk tugas transformasi yang melebihi batas 15 menit Lambda', 'large-scale parallel batch jobs > 15 min, Spot/Fargate queues', '1'],
    ['Amazon ECS & Amazon EKS', 'Orkestrasi container terkelola (ECS native AWS vs EKS Kubernetes; AWS Fargate untuk serverless tanpa kelola node; mendukung EMR on EKS)', 'containerized ETL, ECS vs EKS, Fargate serverless containers, EMR on EKS', '1'],
    ['Amazon ECR', 'Container image registry privat terkelola untuk menyimpan image Docker pipeline data ECS, EKS, Batch, dan Lambda container images', 'private Docker/OCI image registry for data jobs', '1'],

    ['AI, front-end & developer tools'],
    ['Amazon Bedrock', 'Akses serverless API ke Foundation Models/LLMs untuk pemrosesan teks tidak terstruktur dalam ETL, serta Amazon Bedrock Knowledge Bases untuk otomasi chunking, embedding, dan sinkronisasi vector store', 'LLM data processing, Bedrock Knowledge Bases, managed chunking & embedding', '1, 2'],
    ['Amazon Q', 'Asisten AI generatif di AWS (termasuk Q in QuickSight untuk analisis BI bahasa alami serta Q Developer untuk bantuan SQL/kode/troubleshooting)', 'generative BI natural language queries, AI coding & analytics assistant', '3'],
    ['Amazon API Gateway', 'Membuat, mengamankan, me-throttle, dan mengekspos Data API (REST/HTTP/WebSocket) di depan Lambda, DynamoDB, Athena, atau Step Functions', 'create & expose Data APIs, throttling, IAM/Cognito auth', '1, 3, 4'],
    ['Amazon Kendra', 'Mesin pencarian enterprise cerdas berbasis ML untuk mengindeks dan mencari dokumen internal perusahaan dengan bahasa alami', 'intelligent enterprise document search, NLP search', '2, 3'],
    ['AWS CloudFormation & AWS CDK', 'Infrastructure as Code (IaC) untuk deployment pipeline data yang konsisten dan berulang: CloudFormation (YAML/JSON) vs AWS CDK (Python/TypeScript/Java)', 'repeatable IaC deployment, CloudFormation templates vs CDK code', '1, 4'],
    ['AWS CodePipeline, CodeBuild & CodeDeploy', 'Layanan CI/CD terkelola untuk membangun, menguji otomatis (unit/data tests), dan men-deploy kode ETL, DAG MWAA, serta template IaC ke dev/staging/prod', 'CI/CD for data pipelines, automated testing & deployment', '1'],
    ['AWS CLI', 'Antarmuka command-line untuk otomasi tugas data engineering, manajemen S3/Glue/Athena, dan skrip Bash/PowerShell dengan peran IAM', 'CLI automation, scripting S3/Glue/Athena operations', '1, 4'],

    ['Migration & transfer'],
    ['AWS DMS (Database Migration Service)', 'Migrasi database homogeneous/heterogeneous (full load + CDC berkelanjutan) sekaligus menarik data perubahan ke S3, Kinesis, atau Redshift', 'continuous CDC ingestion, minimal downtime DB migration, DMS Schema Conversion', '1, 2'],
    ['AWS Schema Conversion Tool (AWS SCT)', 'Mengonversi skema database, view, dan stored procedures lintas engine (heterogeneous, mis. Oracle/Teradata/SQL Server → Redshift atau Aurora PostgreSQL)', 'heterogeneous schema conversion, Oracle/SQL Server to Redshift/Aurora', '2'],
    ['AWS DataSync', 'Transfer data massal online cepat, terenkripsi, dan terjadwal antara storage on-premises (NFS/SMB/HDFS) dan Amazon S3, EFS, atau FSx', 'automated online bulk transfer, on-prem HDFS/NFS to S3', '1, 2'],
    ['AWS Transfer Family', 'Endpoint SFTP, FTPS, FTP, dan AS2 terkelola penuh yang mengintegrasikan file mitra eksternal langsung ke Amazon S3 atau EFS untuk diproses pipeline', 'managed SFTP/FTPS/AS2 directly into S3 data lake', '1, 2'],
    ['AWS Data Exchange', 'Marketplace untuk menemukan, berlangganan, dan mengekspor dataset pihak ketiga langsung ke S3 atau Amazon Redshift', 'third-party datasets, external data subscription to S3/Redshift', '2, 4'],
    ['AWS Application Discovery Service & Application Migration Service (MGN)', 'Discovery menginventarisasi server & dependensi on-premises; MGN melakukan migrasi lift-and-shift server ke EC2 secara otomatis', 'on-prem discovery inventory, lift-and-shift server migration', '2'],
    ['AWS Snow Family', 'Perangkat transfer data fisik offline. [Catatan penting: sebagian besar perangkat Snow Family tidak lagi ditawarkan ke pelanggan baru — JANGAN pilih untuk desain baru; utamakan DataSync atau jalur transfer online]', 'legacy physical transfer, mostly discontinued for new customers, do not pick for new designs', '2'],

    ['Security, governance & cost management'],
    ['AWS IAM & AWS Organizations (SCPs)', 'IAM mengatur roles, groups, custom least-privilege policies, dan ABAC (PrincipalTag/ResourceTag); Organizations SCPs memasang guardrail lintas akun (mis. blokir Region lewat aws:RequestedRegion)', 'least privilege IAM roles, ABAC, SCP aws:RequestedRegion, data sovereignty', '4'],
    ['AWS KMS', 'Enkripsi at rest terkelola (S3 SSE-KMS, Redshift, RDS, Kinesis, Glue Security Config); akses lintas akun WAJIB diizinkan di KMS Key Policy DAN IAM Policy', 'encryption at rest, cross-account KMS Key Policy + IAM Policy', '4'],
    ['AWS Secrets Manager', 'Menyimpan, mengenkripsi, dan merotasi password database/API secara otomatis (terintegrasi RDS, Aurora, Redshift, Glue)', 'auto-rotate DB credentials, secure password management', '4'],
    ['AWS Systems Manager (Parameter Store)', 'Menyimpan parameter konfigurasi dan secret terenkripsi (SecureString + KMS) berbiaya rendah untuk pipeline data tanpa kebutuhan rotasi otomatis bawaan', 'low-cost config & SecureString parameters (vs Secrets Manager rotation)', '4'],
    ['Amazon Macie', 'Menemukan dan mengklasifikasikan data sensitif/PII di Amazon S3 secara otomatis menggunakan ML; dapat dipadukan dengan EventBridge & Lake Formation', 'automated PII discovery in S3, sensitive data governance', '4'],
    ['AWS CloudTrail & CloudTrail Lake', 'CloudTrail merekam audit panggilan API & S3 data events; CloudTrail Lake menyediakan query SQL terpusat atas event audit immutable tanpa perlu setup S3/Athena', 'API audit trail, S3 data events, CloudTrail Lake SQL audit queries', '3, 4'],
    ['Amazon CloudWatch & CloudWatch Logs Insights', 'Metrik, alarm, dashboard, dan penyimpanan log aplikasi (Glue, MWAA, Lambda); CloudWatch Logs Insights menjalankan query ad-hoc cepat atas log groups', 'pipeline metrics/alarms, MWAA/Glue logs, CloudWatch Logs Insights', '3, 4'],
    ['AWS Config', 'Merekam riwayat perubahan konfigurasi resource AWS dan mengevaluasi kepatuhan aturan (mis. enkripsi S3/Redshift, akses publik) untuk audit', 'configuration history timeline, compliance drift detection', '4'],
    ['Amazon Managed Grafana', 'Dashboard visualisasi observabilitas terkelola lintas sumber metrik (CloudWatch, Prometheus, Athena, OpenSearch)', 'unified observability dashboards, multi-source monitoring', '3'],
    ['AWS Well-Architected Tool', 'Meninjau arsitektur data dan analitik secara sistematis terhadap pilar Well-Architected Framework termasuk Data Analytics Lens', 'architecture review, Data Analytics Lens best practices', '3'],
    ['AWS Cost Explorer & AWS Budgets', 'Cost Explorer menganalisis tren & proyeksi biaya pipeline (Glue/Redshift/S3/Athena); Budgets mengirim alert otomatis saat biaya mendekati ambang batas', 'analyze data pipeline spend, cost threshold alerts', '1, 3'],
    ['AWS WAF & AWS Shield', 'WAF (Layer 7) melindungi Data API (API Gateway/CloudFront) dari serangan web/bot & rate flood; Shield menyediakan proteksi DDoS terkelola', 'protect Data APIs L7 (WAF), DDoS protection (Shield)', '4'],

    ['Networking'],
    ['Amazon VPC', 'Jaringan terisolasi untuk subnet privat, Security Groups (termasuk self-referencing SG untuk Glue), NAT Gateway (Elastic IP allowlist), dan Gateway VPC Endpoint gratis ke S3/DynamoDB', 'VPC Security Groups, NAT Gateway static IP allowlist, S3 Gateway Endpoint', '1, 4'],
    ['AWS PrivateLink', 'Konektivitas privat melalui Interface VPC Endpoint agar trafik antar VPC dan layanan AWS (Glue, Kinesis, Redshift, Secrets Manager) tidak lewat internet publik', 'private service connectivity, Interface VPC Endpoint policy', '1, 4'],
    ['Amazon CloudFront & Amazon Route 53', 'CloudFront meng-cache dan mengamankan distribusi Data API/aset global; Route 53 menyediakan DNS terkelola, health checks, dan routing failover', 'edge caching for Data APIs, managed DNS & routing', '1, 4'],

    ['Open source & core data engineering concepts'],
    ['Apache Spark', 'Engine pemrosesan big data terdistribusi di memori (dipakai AWS Glue, Amazon EMR, dan Athena for Apache Spark); kuasai broadcast join, partition pruning, AQE, dan mitigasi data skew', 'distributed big data engine, Glue/EMR/Athena Spark, broadcast join, AQE', '1, 3'],
    ['Apache Iceberg', 'Open table format di atas S3 (Parquet/ORC/Avro) yang menambahkan transaksi ACID (UPDATE/DELETE/MERGE), time travel, hidden partitioning, dan schema evolution', 'open table format, ACID on S3, time travel, schema evolution, GDPR delete', '1, 2'],
    ['Apache Parquet, ORC & Avro', 'Parquet & ORC = format kolumnar terkompresi (Snappy/Zstd) optimal untuk query analitik (Athena/Spark); Avro = format row-based biner ideal untuk streaming Kafka & schema evolution', 'columnar Parquet/ORC for analytics, row-based Avro for streaming/schema evolution', '1, 2'],
    ['Apache Airflow', 'Platform orkestrasi workflow open-source berbasis Python DAGs (dijalankan terkelola di Amazon MWAA)', 'Python DAGs, task scheduling & dependencies, MWAA', '1, 3'],
    ['Apache Hive Metastore', 'Katalog metadata tabel/partisi standar ekosistem Hadoop/Spark/Hive — di AWS dapat digantikan oleh AWS Glue Data Catalog agar persisten lintas cluster EMR', 'table metadata catalog, external metastore replaced by Glue Data Catalog', '2'],
    ['JDBC & ODBC', 'Driver konektivitas standar untuk menghubungkan alat ETL (Glue, Spark) dan alat BI (QuickSight/Tableau) ke database relasional dan data warehouse (RDS, Redshift, Athena)', 'database connectivity drivers, Glue Connections, BI client connections', '1, 2'],
    ['Jupyter Notebooks', 'Lingkungan notebook interaktif (Athena for Apache Spark, EMR Studio, SageMaker Unified Studio) untuk eksplorasi, pembersihan, dan analisis data dengan Python/SQL', 'interactive data exploration, PySpark/SQL notebooks', '3'],
    ['Python, SQL, Scala, R, Java, Bash & PowerShell', 'Bahasa utama data engineering: Python (PySpark/boto3/Airflow), SQL (Redshift/Athena/window functions), Scala/Java (Spark native), R (statistik), Bash/PowerShell (otomasi skrip & CLI)', 'PySpark, SQL window functions/PIVOT, Scala/Java, R, shell scripting', '1, 3'],
    ['Git, CI/CD & Infrastructure as Code (IaC)', 'Praktik rekayasa perangkat lunak untuk pipeline data: version control Git, pipeline CI/CD otomatis (testing + deploy), serta IaC deklaratif (CloudFormation, CDK, SAM)', 'version control, automated pipeline testing & deploy, repeatable IaC', '1'],
    ['Distributed Computing & Data Skew', 'Membagi komputasi & data paralel ke banyak node; atasi data skew (satu partisi/key terlalu berat) dengan key salting, Spark AQE, broadcast join, atau partition/DISTKEY yang merata', 'parallel cluster processing, hot partition/key skew, key salting, AQE', '1, 3'],
    ['Graph & Tree Data Structures', 'Graph (node & edge) mendasari DAG workflow, data lineage, dan Amazon Neptune; Tree (B-tree/hierarki) mendasari indeks database, struktur partisi, dan dokumen JSON/XML', 'DAGs & lineage (graph), DB indexes & hierarchical partitions (tree)', '1, 2'],
    ['HNSW & IVF (Vector Indexes) & Vectorization', 'Vektorisasi mengubah teks/dokumen jadi embeddings (mis. via Bedrock KB); HNSW = indeks graf cepat & akurasi tinggi namun butuh RAM besar; IVF/IVFFlat = klaster hemat RAM tapi butuh training (keduanya didukung Aurora pgvector)', 'HNSW (fast/high RAM) vs IVF (clusters/less RAM), embeddings, pgvector', '2'],
    ['ETL Pipelines, Data APIs & Large Language Models (LLMs)', 'ETL/ELT menarik, membersihkan, dan memuat data; Data API mengekspos data ke sistem lain secara aman; LLM (Bedrock/SageMaker AI) memperkaya & mengekstrak struktur dari data tak terstruktur', 'batch/streaming ETL, expose/consume Data APIs, LLM enrichment', '1, 3'],
    ['Data Sampling Techniques', 'Sampling untuk validasi/profil dataset besar: Random (acak merata), Stratified (jaga proporsi sub-kelompok minoritas), Systematic (interval k), dan Reservoir (aliran streaming tak terbatas)', 'Random, Stratified (imbalanced groups), Systematic, Reservoir (streaming)', '3'],
    ['PII Identification & Data Sovereignty', 'PII identification mendeteksi/menyamarkan data pribadi (Macie, Glue PII, Redshift Dynamic Masking); Data sovereignty menjaga data & backup tetap berada di Region/negara yang diizinkan (SCP + S3 Replication)', 'Macie PII detection, masking/anonymization, Region restriction SCP, sovereignty', '4']
  ],
  questions: []
};
