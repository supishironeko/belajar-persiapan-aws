/* Data materi AWS Certified Data Engineer - Associate (DEA-C01)
   Selaras dengan exam-topics-dea-c01.md (4 domain, task 1.1-4.5, dan kamus layanan). */
window.TRACK_DEA = {
  code: 'DEA-C01',
  name: 'AWS Certified Data Engineer - Associate',
  audience: 'Untuk kamu yang sudah bekerja 2-3 tahun di data engineering (dan sekitar 1-2 tahun hands-on AWS) serta ingin menguasai pipeline batch/streaming, arsitektur data lakehouse, kualitas & operasi data, hingga tata kelola dan enkripsi di AWS.',
  examFacts: [
    '{total} soal ({scored} dinilai + {unscored} tidak dinilai)',
    '{minutes} menit',
    'Skor lulus {pass} (skala 100-1000)',
    'USD 150'
  ],
  story: 'Bayangkan sebuah platform e-commerce dan fintech yang menerima jutaan event klik tiap menit, transaksi pesanan di Aurora, serta file mitra lewat SFTP. Bagaimana menariknya tanpa bottleneck, menyatukannya di lakehouse Iceberg dan Redshift tanpa duplikasi, mengecek kualitas serta data skew secara otomatis, lalu mengunci kolom PII dan batas Region agar patuh regulasi? Empat bab di bawah membedah seluruh alur data engineering tersebut.',
  note: 'Peta 4 domain data engineering AWS tingkat Associate: ingest & transformasi, manajemen data store, operasional & kualitas data, serta keamanan & tata kelola.',
  hero: {
    title: 'Empat domain, satu alur data engineering AWS',
    lead: 'Mulai dari menarik dan mengolah data batch maupun streaming (Domain 1), memilih dan mengelola data store, katalog, siklus hidup, serta skema (Domain 2), mengotomasi, menganalisis, memantau, dan menjaga kualitas pipeline (Domain 3), sampai mengunci keamanan, enkripsi, audit, dan tata kelola data (Domain 4). Klik domain mana saja untuk lompat ke materinya.',
    loop: '<b>↺ Alurnya berputar:</b> temuan keamanan, PII, atau audit akses di Domain 4 (Macie, Lake Formation, CloudTrail, Config) langsung memicu perbaikan skema masking, aturan enkripsi, dan jalur ingest privat kembali ke <b>Domain 1</b>.'
  },
  domains: [
    {
      id: 'dea-d1',
      n: 1,
      name: 'Data Ingestion and Transformation',
      idn: 'Ingest & Transformasi Data',
      weight: '34%',
      one: 'Tarik data streaming/batch/zero-ETL (Kinesis, Firehose, MSK, DMS, AppFlow), olah & ubah format (Glue, EMR, Fargate, Lambda, Redshift), orkestrasi pipeline, dan optimasi kode.',
      to: 'Data bersih berformat kolumnar lanjut masuk ke data lake, data warehouse, dan katalog di Domain 2.',
      intro: 'Domain terbesar di DEA-C01 (34%). Fokusnya membangun jalur masuk data (streaming real-time, batch, maupun zero-ETL), memilih mesin ETL dan format file yang pas, mengorkestrasi workflow serverless/Airflow termasuk Distributed Map, serta mengoptimalkan kode, Lambda, container Fargate/EKS, dan CI/CD/IaC.',
      from: 'Titik awal siklus hidup data. Semua analitik, data lake, dan pelaporan di domain berikutnya bergantung pada kualitas jalur ingest dan transformasi di sini.',
      next: '<b>Domain 2:</b> hasil ingest dan transformasi (mis. Parquet/Iceberg) disimpan ke S3, S3 Tables, Redshift, DynamoDB, Keyspaces, atau Aurora, lalu didaftarkan ke Data Catalog.',
      flows: [
        {
          t: 'Alur ingest streaming, CDC, zero-ETL & batch ke zona olahan',
          s: [
            ['Sumber Data', 'Clickstream/IoT · DB OLTP (CDC / Zero-ETL) · SaaS (AppFlow) · API · File S3'],
            ['Ingest', 'Kinesis Data Streams / Data Firehose / MSK · DMS · Zero-ETL · S3 Events'],
            ['Transformasi', 'Managed Flink (stateful) · AWS Glue · EMR · ECS Fargate · Lambda · Redshift'],
            ['Orkestrasi', 'Step Functions (Standard/Express/Distributed Map) · MWAA · Glue Workflows · EventBridge'],
            ['Output Bersih', 'Parquet / ORC / Iceberg di S3 · Redshift · Data API (API GW)']
          ],
          lp: '<b>Aturan cepat streaming:</b> butuh <b>replay + banyak konsumer kustom</b> -> Kinesis Data Streams; butuh <b>kirim langsung ke S3/Redshift + ubah ke Parquet tanpa urus shard</b> -> Amazon Data Firehose.'
        },
        {
          t: 'Penanganan error & throttling pada pipeline ingest',
          s: [
            ['Rate Limit', 'Kinesis ProvisionedThroughputExceeded / DynamoDB throttling'],
            ['Mitigasi Awal', 'Exponential backoff + jitter · perbaiki partition key (hindari hot shard)'],
            ['Skala Kapasitas', 'Tambah shard / On-Demand (Standard/Advantage) · Enhanced Fan-Out (2 MB/s/konsumer)'],
            ['Lambda ESM', 'Batch size/window · Parallelization factor (<=10/shard) · Bisect on error · On-failure DLQ']
          ],
          lp: '<b>Ingat replayability & batas baru:</b> Kinesis Data Streams menyimpan data default <b>24 jam</b> (maks <b>365 hari</b>) dengan ukuran 1 record hingga <b>10 MiB</b>.'
        }
      ],
      tasks: [
        {
          c: '1.1',
          t: 'Melakukan ingest data (streaming, batch & zero-ETL)',
          d: 'Menarik data dari sumber streaming, batch, zero-ETL, dan API; mengatur jadwal, event trigger, allowlist IP, throttling, fan-in/fan-out, replayability, serta transaksi stateful vs stateless.',
          p: [
            '<b>Streaming Ingestion</b>: tarik event real-time dari <b>Amazon Kinesis Data Streams</b> (1 shard provisioned = <b>1 MB/s atau 1.000 record/dtk</b> tulis, <b>2 MB/s</b> baca bersama; ukuran satu record dan permintaan <code>PutRecords</code> hingga <b>10 MiB</b>; mode <i>Provisioned</i>, <i>On-Demand Standard</i>, dan <i>On-Demand Advantage</i>), <b>Amazon Data Firehose</b> (dulu <i>Amazon Kinesis Data Firehose</i>, batas 1 record <b>1.000 KiB</b>, delivery near real-time serverless dengan buffering ukuran/interval, transformasi Lambda, konversi Parquet/ORC via Glue Data Catalog, dan <i>Dynamic Partitioning</i> ke S3, Redshift via S3 COPY, OpenSearch, atau HTTP; catatan: tujuan Snowflake di Firehose sedang sunset), <b>Amazon MSK</b> (Apache Kafka terkelola, termasuk <b>MSK Serverless</b> dan <b>MSK Connect</b>), <b>Amazon DynamoDB Streams</b> (CDC 24 jam), <b>AWS DMS</b> (CDC log transaksi), <b>AWS Glue Streaming ETL</b>, serta <b>Amazon Redshift Streaming Ingestion</b> langsung dari Kinesis/MSK.',
            '<b>Zero-ETL Integrations &amp; Batch Ingestion</b>: untuk mereplikasi data transaksional langsung ke Amazon Redshift dalam hitungan detik tanpa membangun job Glue, task DMS, atau bucket staging S3, gunakan <b>Redshift zero-ETL integrations</b> (mendukung Aurora MySQL/PostgreSQL, DynamoDB, RDS MySQL/PostgreSQL/Oracle, aplikasi SaaS seperti Salesforce/SAP/ServiceNow/Zendesk, serta database self-managed). Untuk batch berkala, gunakan <b>Amazon S3</b>, <b>AWS Glue</b>, <b>Amazon EMR</b>, <b>AWS DMS</b>, <b>Amazon Redshift</b>, <b>AWS Lambda</b>, dan <b>Amazon AppFlow</b> (integrasi SaaS tanpa kode). Atur split files, koneksi JDBC paralel, dan <b>Glue Job Bookmarks</b> agar file lama tidak diolah ulang.',
            '<b>Scheduler, Event Triggers &amp; Lambda dari Kinesis</b>: jadwalkan job dan crawler memakai <b>Amazon EventBridge / EventBridge Scheduler</b>, <b>Apache Airflow (Amazon MWAA)</b>, atau jadwal bawaan Glue. Untuk reaksi instan tanpa polling, gunakan <b>Amazon S3 Event Notifications</b> (filter prefix/suffix ke Lambda/SQS/SNS/EventBridge). Pada <i>Event Source Mapping</i> Lambda dari Kinesis, atur <b>Batch Size</b>, <b>Batching Window</b>, <b>Parallelization Factor</b> (hingga 10 batch paralel per shard), <b>Bisect Batch on Function Error</b> (isolasi poison pill), <b>Maximum Retry Attempts</b>, dan <b>On-Failure Destination</b> (SQS/SNS/S3).',
            '<b>IP Allowlists, Throttling &amp; Fan-In/Fan-Out</b>: bila sumber API eksternal mewajibkan <b>IP allowlist</b>, taruh Lambda/Glue di private subnet keluar lewat <b>NAT Gateway dengan Elastic IP statis</b>. Atasi <b>throttling</b> di Kinesis (<code>ProvisionedThroughputExceededException</code> -> perbaiki kardinalitas partition key agar bebas <i>hot shard</i>, tambah shard atau pakai On-Demand, tambah exponential backoff), DynamoDB (partition key merata, On-Demand, backoff), dan RDS (Read Replicas, RDS Proxy). Untuk banyak konsumer baca di Kinesis, daftarkan <b>Kinesis Enhanced Fan-Out</b> (jalur baca khusus <b>2 MB/s per konsumer per shard</b>; hingga <b>20 konsumer</b> atau <b>50</b> dengan On-Demand Advantage).',
            '<b>Replayability &amp; Stateful vs Stateless</b>: pastikan pipeline bisa diputar ulang (<b>replayable</b>) lewat retensi Kinesis Data Streams (default <b>24 jam</b>, maks <b>365 hari</b>), retensi topik MSK, atau raw zone S3. Bedakan transaksi <b>stateless</b> (memproses tiap record secara terpisah tanpa mengingat konteks sebelumnya, seperti filter JSON di Lambda atau Firehose) vs <b>stateful</b> (agregasi jendela waktu/<i>windowing</i>, pelacakan sesi, atau stream-to-stream join di <b>Amazon Managed Service for Apache Flink</b>; catatan: <i>Kinesis Data Analytics for SQL</i> sudah ditutup penuh).',
            '<b>Tabel Keputusan Layanan Streaming &amp; Zero-ETL AWS:</b><div class="scroll"><table class="stack"><thead><tr><th>Layanan</th><th>Latensi &amp; Replay</th><th>Cara Kerja &amp; Batas</th><th>Kapan Dipilih</th></tr></thead><tbody><tr><td data-l="Layanan">Kinesis Data Streams</td><td data-l="Latensi &amp; Replay">Real-time (&lt;1 dtk) · Replay 24 jam-365 hari</td><td data-l="Cara Kerja &amp; Batas">1 MB/s atau 1.000 rec/dtk tulis, 2 MB/s baca/shard, maks 10 MiB/record; Provisioned / On-Demand Standard &amp; Advantage; EFO 20 (50 Advantage)</td><td data-l="Kapan Dipilih">Banyak konsumer kustom paralel, butuh replay, urutan per partition key, atau trigger Lambda</td></tr><tr><td data-l="Layanan">Amazon Data Firehose</td><td data-l="Latensi &amp; Replay">Near real-time (buffer ukuran/interval) · Tanpa replay</td><td data-l="Cara Kerja &amp; Batas">Serverless penuh (maks 1.000 KiB/record); transform Lambda, konversi Parquet/ORC, Dynamic Partitioning</td><td data-l="Kapan Dipilih">Kirim data stream langsung ke S3, Redshift (via S3 COPY), OpenSearch, atau HTTP tanpa kelola shard/ETL</td></tr><tr><td data-l="Layanan">Amazon MSK</td><td data-l="Latensi &amp; Replay">Real-time · Retensi topik dapat diatur</td><td data-l="Cara Kerja &amp; Batas">Apache Kafka terkelola (Provisioned, <b>MSK Serverless</b>, <b>MSK Connect</b>)</td><td data-l="Kapan Dipilih">Aplikasi sudah memakai protokol Apache Kafka dan ingin migrasi dengan ubahan kode minimal</td></tr><tr><td data-l="Layanan">Managed Service for Apache Flink</td><td data-l="Latensi &amp; Replay">Real-time sub-detik (stateful)</td><td data-l="Cara Kerja &amp; Batas">Mesin Apache Flink terkelola dengan checkpoint/snapshot (pengganti Kinesis Data Analytics)</td><td data-l="Kapan Dipilih">Windowed aggregation, stream-to-stream join, pelacakan sesi stateful di atas Kinesis/MSK</td></tr><tr><td data-l="Layanan">Redshift Zero-ETL</td><td data-l="Latensi &amp; Replay">Near real-time (detik) · Tanpa pipeline ETL</td><td data-l="Cara Kerja &amp; Batas">Replikasi otomatis dari Aurora, RDS, DynamoDB, SaaS, dan DB self-managed langsung ke Redshift</td><td data-l="Kapan Dipilih">Analitik near real-time atas data OLTP di Redshift tanpa merawat Glue/DMS/staging S3</td></tr></tbody></table></div>'
          ],
          k: [
            ['ProvisionedThroughputExceededException / hot shard', '-> retry backoff, perbaiki partition key, tambah shard / On-Demand'],
            ['multiple stream consumers competing for 2 MB/s read', '-> Kinesis Enhanced Fan-Out (2 MB/s/konsumer/shard; 20 atau 50 di Advantage)'],
            ['replay streaming data from past 7 days', '-> Kinesis Data Streams (retensi 24 jam-365 hari; maks 10 MiB/record)'],
            ['near real-time delivery to S3 in Parquet with least ops', '-> Amazon Data Firehose (konversi Parquet via Glue Catalog + buffer)'],
            ['Aurora/RDS/DynamoDB to Redshift in seconds with no ETL/S3', '-> Redshift zero-ETL integration'],
            ['stateless per-record filter vs stateful 15-min window', '-> AWS Lambda (stateless) vs Managed Service for Apache Flink (stateful)'],
            ['Lambda failing on poison-pill record in Kinesis batch', '-> Bisect Batch on Function Error + Max Retries + On-Failure Destination'],
            ['static IP allowlist for external data source', '-> Private subnet + NAT Gateway (Elastic IP)'],
            ['no-code ingestion from SaaS (Salesforce/ServiceNow)', '-> Amazon AppFlow']
          ],
          s: ['Amazon Kinesis Data Streams', 'Amazon Data Firehose', 'Amazon MSK', 'Amazon Managed Service for Apache Flink', 'Amazon DynamoDB Streams', 'AWS DMS', 'Amazon AppFlow', 'AWS Glue', 'AWS Lambda', 'Amazon EventBridge', 'Amazon S3', 'Amazon Redshift'],
          traps: [
            { id: 'E111', en: 'Kinesis Enhanced Fan-Out gives dedicated read throughput to consumers; it never increases producer write throughput or fixes hot-shard write skew.', id_text: 'Kinesis Enhanced Fan-Out hanya memberi jalur baca khusus bagi konsumer, tidak menaikkan batas tulis produser atau mengatasi hot shard.', url: 'https://docs.aws.amazon.com/streams/latest/dev/enhanced-consumers.html' },
            { id: 'E112', en: 'Kinesis Data Streams now supports up to 10 MiB per record (up from 1 MB), while Data Firehose stays capped at 1,000 KiB per record.', id_text: 'Batas satu record Kinesis Data Streams kini hingga 10 MiB (bukan 1 MB), sedangkan Data Firehose maksimal 1.000 KiB per record.', url: 'https://docs.aws.amazon.com/streams/latest/dev/service-sizes-and-limits.html' },
            { id: 'E113', en: 'Placing a VPC-connected Lambda in a public subnet does not assign it a public IP; static vendor IP allowlists require private subnets plus a NAT Gateway with an Elastic IP.', id_text: 'Lambda di public subnet VPC tidak mendapat IP publik; allowlist IP statis wajib memakai private subnet + NAT Gateway ber-Elastic IP.', url: 'https://docs.aws.amazon.com/lambda/latest/dg/configuration-vpc.html' }
          ]
        },
        {
          c: '1.2',
          t: 'Mentransformasi dan memproses data',
          d: 'Memilih engine ETL (Glue, EMR, Fargate/EKS, Lambda, Redshift), koneksi JDBC/ODBC, ubah format file, debugging, Data API, 3Vs, dan integrasi LLM.',
          p: [
            '<b>3Vs &amp; Integrasi Multi-Sumber</b>: pahami karakteristik data <b>Volume</b> (ukuran), <b>Velocity</b> (kecepatan masuk), dan <b>Variety</b> (<i>structured</i> SQL/tabel, <i>semi-structured</i> JSON/XML/log, <i>unstructured</i> teks/PDF/audio), ditambah <i>Veracity</i> (keandalan data). Hubungkan sumber privat memakai driver <b>JDBC/ODBC</b> via <b>AWS Glue Connections</b> (VPC, private subnet, <i>self-referencing security group</i>, dan S3 Gateway Endpoint).',
            '<b>Memilih Engine Transformasi &amp; Optimasi Biaya/Container</b>: pakai <b>AWS Glue</b> (Spark/Python Shell serverless, <i>DynamicFrame</i>, <i>Auto Scaling</i>, <b>Glue Flex execution</b> hanya mendukung worker <b>G.1X dan G.2X</b> untuk job non-mendesak agar hemat biaya; catatan: Glue 0.9/1.0/2.0 sudah EOL dan <i>Glue for Ray</i> ditutup untuk pelanggan baru), <b>Amazon EMR</b> (Spark/Hadoop/Hive/Presto di EC2, <b>EMR on EKS</b>, atau <b>EMR Serverless</b>; jalankan <b>primary dan core nodes</b> di On-Demand/RI untuk melindungi HDFS, sementara <b>task nodes</b> di <b>Spot Instances</b>), <b>AWS Lambda</b> (transformasi ringan hingga timeout standar <b>30 menit / 1.800 detik</b>), atau <b>Amazon Redshift</b> (ELT SQL MPP). Untuk transformasi container non-Spark berdurasi panjang (mis. 2 jam lebih atau butuh 32 GB RAM) tanpa kelola EC2, gunakan <b>Amazon ECS di AWS Fargate</b> (hingga 16 vCPU / 120 GB RAM) atau <b>AWS Batch on Fargate</b>.',
            '<b>Konversi Format File &amp; Troubleshooting</b>: ubah data mentah <code>.csv</code>/<code>.json</code> menjadi format kolumnar terkompresi <b>Apache Parquet</b> atau <b>Apache ORC</b> agar query Athena/Redshift Spectrum hemat biaya dan cepat. Atasi <b>small files problem</b> dengan <code>groupFiles: inPartition</code> + <code>groupSize</code> di Glue dan kompaksi output ke Parquet/Iceberg, serta atasi <b>data skew</b> dan OOM lewat Spark UI dan AQE.',
            '<b>Data API &amp; Integrasi LLM untuk Pemrosesan Data</b>: ekspos data olahan lewat <b>Amazon API Gateway</b> (REST API + Usage Plans/API keys + autentikasi IAM/JWT) ke Lambda/DynamoDB. Untuk meringkas atau mengekstrak JSON terstruktur dari teks tak terstruktur tanpa melatih atau menghosting model sendiri, panggil foundation LLM lewat <b>Amazon Bedrock API / Batch Inference</b>.',
            '<b>Tabel Keputusan Engine Transformasi (ETL/ELT):</b><div class="scroll"><table class="stack"><thead><tr><th>Layanan</th><th>Model &amp; Kekuatan</th><th>Optimasi Biaya</th><th>Kapan Dipilih</th></tr></thead><tbody><tr><td data-l="Layanan">AWS Glue</td><td data-l="Model &amp; Kekuatan">Serverless Spark / Python Shell · Data Catalog &amp; Job Bookmarks</td><td data-l="Optimasi Biaya">Auto Scaling · <b>Flex execution (G.1X &amp; G.2X)</b> · Bookmarks</td><td data-l="Kapan Dipilih">ETL serverless terkelola, konversi CSV/JSON -> Parquet, beban operasional paling rendah</td></tr><tr><td data-l="Layanan">Amazon EMR</td><td data-l="Model &amp; Kekuatan">Cluster Spark, Hadoop, Hive, HBase, Presto/Trino (EC2, EKS, Serverless)</td><td data-l="Optimasi Biaya"><b>Spot untuk task nodes</b> (primary &amp; core nodes pegang HDFS) · EMRFS · Transient</td><td data-l="Kapan Dipilih">Skala petabyte, butuh kustomisasi OS/Spark, atau berbagi compute Kubernetes (EMR on EKS)</td></tr><tr><td data-l="Layanan">ECS on AWS Fargate</td><td data-l="Model &amp; Kekuatan">Container non-Spark serverless hingga 32 vCPU &amp; 244 GB RAM, tanpa batas 30 mnt</td><td data-l="Optimasi Biaya">Right-size task vCPU/RAM · Fargate Spot · bayar hanya saat task jalan</td><td data-l="Kapan Dipilih">Transformasi biner/C++/Python non-Spark dalam container &gt; 30 menit atau &gt; 10 GB RAM tanpa kelola EC2</td></tr><tr><td data-l="Layanan">AWS Lambda</td><td data-l="Model &amp; Kekuatan">Serverless event-driven · timeout standar <b>30 mnt (1.800 dtk)</b> · RAM &lt;=10 GB · /tmp &lt;=10 GB</td><td data-l="Optimasi Biaya">Bayar per ms · right-size RAM (vCPU ikut naik proporsional)</td><td data-l="Kapan Dipilih">Transformasi per-file ringan, enrichment cepat, atau inline transform Firehose/Kinesis</td></tr><tr><td data-l="Layanan">Amazon Redshift</td><td data-l="Model &amp; Kekuatan">ELT berbasis SQL kolumnar MPP di dalam data warehouse</td><td data-l="Optimasi Biaya">Redshift Serverless · COPY/UNLOAD paralel · materialized views</td><td data-l="Kapan Dipilih">Data sudah masuk warehouse dan transformasi multi-tabel kompleks paling cepat memakai SQL</td></tr></tbody></table></div>',
            '<b>Tabel Keputusan Format File &amp; Open Table Format:</b><div class="scroll"><table class="stack"><thead><tr><th>Format</th><th>Orientasi &amp; Skema</th><th>Kompresi &amp; Splittable</th><th>Kapan Dipilih</th></tr></thead><tbody><tr><td data-l="Format">CSV</td><td data-l="Orientasi &amp; Skema">Row-based · teks datar, tanpa skema tertanam</td><td data-l="Kompresi &amp; Splittable">Besar; hindari satu file Gzip raksasa (non-splittable)</td><td data-l="Kapan Dipilih">Pertukaran data sederhana / ekspor legacy; segera ubah ke Parquet untuk analitik</td></tr><tr><td data-l="Format">JSON</td><td data-l="Orientasi &amp; Skema">Row-based · semi-structured (nested)</td><td data-l="Kompresi &amp; Splittable">Besar; gunakan JSON Lines (NDJSON) agar splittable</td><td data-l="Kapan Dipilih">Payload API, log aplikasi, event streaming sebelum dikompaksi ke format kolumnar</td></tr><tr><td data-l="Format">Apache Parquet</td><td data-l="Orientasi &amp; Skema"><b>Columnar</b> · skema tertanam + statistik min/max</td><td data-l="Kompresi &amp; Splittable">Tinggi (Snappy/Zstd) &amp; splittable</td><td data-l="Kapan Dipilih"><b>Pilihan utama analitik</b> (Athena, Spark, Glue, Redshift Spectrum): hanya pindai kolom yang diminta</td></tr><tr><td data-l="Format">Apache ORC</td><td data-l="Orientasi &amp; Skema"><b>Columnar</b> · skema tertanam + index stripe</td><td data-l="Kompresi &amp; Splittable">Sangat tinggi (Zlib/Snappy) &amp; splittable</td><td data-l="Kapan Dipilih">Analitik berat di ekosistem Hive / EMR / Athena dengan kompresi kolom sangat efisien</td></tr><tr><td data-l="Format">Apache Avro</td><td data-l="Orientasi &amp; Skema"><b>Row-based</b> · biner + skema JSON kuat</td><td data-l="Kompresi &amp; Splittable">Baik &amp; splittable</td><td data-l="Kapan Dipilih">Streaming/write-heavy (Kafka/MSK) dan <b>schema evolution</b> ketat via Glue Schema Registry</td></tr><tr><td data-l="Format">Apache Iceberg <i>(Table Format)</i></td><td data-l="Orientasi &amp; Skema">Lapisan metadata tabel di atas Parquet/ORC/Avro</td><td data-l="Kompresi &amp; Splittable">Ikut format file dasar + compaction</td><td data-l="Kapan Dipilih">Butuh <b>ACID (UPDATE/DELETE/MERGE)</b>, <b>time travel</b>, dan schema evolution di S3 / <b>S3 Tables</b></td></tr></tbody></table></div>'
          ],
          k: [
            ['non-urgent Glue ETL job at lowest cost', '-> AWS Glue Flex execution (khusus G.1X & G.2X) + Auto Scaling'],
            ['save cost on EMR Spark cluster without losing HDFS data', '-> On-Demand/RI untuk primary & core nodes, Spot untuk task nodes'],
            ['non-Spark custom container > 30 min or > 10 GB RAM, no EC2', '-> Amazon ECS on AWS Fargate'],
            ['reduce Athena scan cost & speed up column queries', '-> konversi CSV/JSON ke Apache Parquet (+ Snappy + partisi)'],
            ['row-based binary format for Kafka schema evolution', '-> Apache Avro (+ AWS Glue Schema Registry)'],
            ['Glue job fails with OOM on 500,000 tiny JSON files', '-> aktifkan groupFiles (inPartition + groupSize) & kompaksi Parquet'],
            ['connect Glue in private VPC to RDS and S3', '-> Glue JDBC Connection + self-referencing SG + RDS SG + S3 Gateway Endpoint'],
            ['summarize or extract JSON from unstructured text with no ML hosting', '-> Amazon Bedrock (API / Batch Inference)']
          ],
          s: ['AWS Glue', 'Amazon EMR', 'AWS Lambda', 'Amazon Redshift', 'Amazon ECS', 'Amazon EKS', 'Amazon API Gateway', 'Amazon Bedrock', 'Amazon SageMaker AI', 'Apache Iceberg', 'Amazon S3 Tables'],
          traps: [
            { id: 'E121', en: 'AWS Glue Flex execution supports only G.1X and G.2X workers, and Glue for Ray is closed to new customers.', id_text: 'AWS Glue Flex execution hanya mendukung worker G.1X dan G.2X, dan Glue for Ray sudah ditutup untuk pelanggan baru.', url: 'https://docs.aws.amazon.com/glue/latest/dg/add-job.html' },
            { id: 'E122', en: 'In Amazon EMR, core nodes store HDFS blocks while task nodes only run compute; never put primary or core nodes on Spot when HDFS durability matters.', id_text: 'Di Amazon EMR, core nodes menyimpan blok HDFS sedangkan task nodes hanya komputasi; jangan taruh primary/core nodes di Spot bila butuh HDFS.', url: 'https://docs.aws.amazon.com/emr/latest/ManagementGuide/emr-master-core-task-nodes.html' },
            { id: 'E123', en: 'A Glue job connected to a private VPC subnet loses default S3 access unless you attach an S3 Gateway VPC Endpoint (or NAT) and include a self-referencing SG rule.', id_text: 'Job Glue di private subnet VPC butuh S3 Gateway VPC Endpoint dan aturan self-referencing pada security group agar worker bisa berkomunikasi dan baca S3.', url: 'https://docs.aws.amazon.com/glue/latest/dg/setup-vpc-for-glue-access.html' }
          ]
        },
        {
          c: '1.3',
          t: 'Mengorkestrasi data pipelines',
          d: 'Membangun workflow ETL (Step Functions Standard/Express/Distributed Map, MWAA, Glue Workflows, EventBridge) yang serverless, tangguh, idempotent, dan bernotifikasi.',
          p: [
            '<b>Pemilihan Layanan Orkestrasi</b>: pakai <b>AWS Step Functions</b> untuk workflow serverless lintas layanan AWS (Glue, EMR, Athena, Lambda, Redshift, SageMaker). Bedakan <b>Standard Workflows</b> (hingga <b>1 tahun</b>, audit penuh, <b>exactly-once</b>, ideal untuk ETL harian) vs <b>Express Workflows</b> (maks <b>5 menit</b>, volume sangat tinggi; <i>asynchronous Express</i> bersifat <b>at-least-once</b>, <i>synchronous Express</i> bersifat <b>at-most-once</b>). Untuk memproses jutaan objek S3 secara paralel (hingga 10.000 eksekusi serentak) tanpa cluster Spark, gunakan <b>Step Functions Distributed Map</b>. Pakai <b>Amazon MWAA</b> bila tim sudah memiliki <b>DAG Python Apache Airflow</b> (disimpan di S3), <b>AWS Glue Workflows</b> bila alur hanya merangkai Glue Crawlers dan Jobs (tanpa biaya orkestrasi ekstra), dan <b>Amazon EventBridge Scheduler</b> untuk jadwal cron/one-time yang peka zona waktu dan DST.',
            '<b>Resiliency, Idempotency &amp; Decoupling</b>: rancang penulisan pipeline agar <b>idempotent</b> (aman diulang otomatis tanpa baris duplikat lewat overwrite partisi atomik atau Apache Iceberg <code>MERGE</code>), pasang blok <code>Retry</code> (dengan exponential backoff dan jitter) serta <code>Catch</code> di Step Functions, dan gunakan <b>Amazon SQS + DLQ</b> + <b>Lambda Reserved Concurrency</b> untuk meredam lonjakan 10x tanpa menumbangkan API hilir.',
            '<b>Notifikasi &amp; Event SaaS</b>: tangkap perubahan status job Glue/Step Functions via <b>EventBridge rules</b> lalu fan-out melalui <b>Amazon SNS</b> ke email tim ops dan antrean <b>Amazon SQS</b> untuk remediasi otomatis. Untuk menerima event SaaS real-time (mis. Zendesk/Datadog) tanpa server webhook, gunakan <b>EventBridge partner event bus</b>.',
            '<b>Tabel Keputusan Layanan Orkestrasi Data:</b><div class="scroll"><table class="stack"><thead><tr><th>Layanan</th><th>Definisi Workflow</th><th>Kelebihan Utama</th><th>Kapan Dipilih</th></tr></thead><tbody><tr><td data-l="Layanan">AWS Step Functions</td><td data-l="Definisi Workflow">JSON/YAML (ASL) · visual Workflow Studio</td><td data-l="Kelebihan Utama">Serverless penuh, <b>Standard</b> (&lt;=1 thn, exactly-once) vs <b>Express</b> (&lt;=5 mnt, async at-least-once / sync at-most-once) + <b>Distributed Map</b></td><td data-l="Kapan Dipilih">Orkestrasi ETL multi-layanan AWS (Glue + Athena + Redshift + Lambda) atau fan-out jutaan objek S3</td></tr><tr><td data-l="Layanan">Amazon MWAA</td><td data-l="Definisi Workflow">Python DAGs (Apache Airflow) di Amazon S3</td><td data-l="Kelebihan Utama">Ekosistem plugin &amp; sensor Airflow kaya, portabel lintas cloud/on-prem, dependensi DAG kompleks</td><td data-l="Kapan Dipilih">Tim sudah memakai Apache Airflow atau butuh DAG Python kompleks dengan minimal tulis ulang</td></tr><tr><td data-l="Layanan">AWS Glue Workflows</td><td data-l="Definisi Workflow">Triggers (scheduled, on-demand, event-based)</td><td data-l="Kelebihan Utama">Tanpa biaya orkestrasi ekstra (bayar Glue job/crawler saja), native di konsol Glue</td><td data-l="Kapan Dipilih">Pipeline khusus yang hanya merangkai AWS Glue Crawlers dan AWS Glue Jobs</td></tr><tr><td data-l="Layanan">Amazon EventBridge</td><td data-l="Definisi Workflow">Event rules, partner buses &amp; EventBridge Scheduler</td><td data-l="Kelebihan Utama">Peka zona waktu/DST, jadwal one-time, filter isi JSON, integrasi SaaS tanpa webhook server</td><td data-l="Kapan Dipilih">Jadwal DST/one-time, routing event kegagalan Glue, atau menerima event mitra SaaS</td></tr></tbody></table></div>'
          ],
          k: [
            ['orchestrate Glue + Redshift + SNS > 5 min with least ops', '-> AWS Step Functions Standard Workflows (maks 1 tahun, exactly-once)'],
            ['high-volume short (<5 min) event workflow at lowest cost', '-> Step Functions Express Workflows (async at-least-once, sync at-most-once)'],
            ['fan-out processing over millions of S3 objects serverlessly', '-> Step Functions Distributed Map (hingga 10.000 paralel)'],
            ['existing Apache Airflow Python DAGs stored in S3', '-> Amazon MWAA'],
            ['Glue crawlers and jobs only at zero extra orchestration fee', '-> AWS Glue Workflows'],
            ['timezone-aware DST cron or one-time serverless schedule', '-> Amazon EventBridge Scheduler'],
            ['absorb 10x spikes and protect slow downstream API', '-> Amazon SQS (+ DLQ) + Lambda Reserved Concurrency']
          ],
          s: ['AWS Step Functions', 'Amazon MWAA', 'AWS Glue', 'Amazon EventBridge', 'AWS Lambda', 'Amazon SNS', 'Amazon SQS'],
          traps: [
            { id: 'E131', en: 'Step Functions Express Workflows cap duration at 5 minutes (async is at-least-once, sync is at-most-once); multi-hour ETL pipelines require Standard Workflows.', id_text: 'Step Functions Express Workflows dibatasi maksimal 5 menit (async at-least-once, sync at-most-once); pipeline ETL berjam-jam wajib pakai Standard Workflows.', url: 'https://docs.aws.amazon.com/step-functions/latest/dg/choosing-workflow-type.html' },
            { id: 'E132', en: 'Standard EventBridge scheduled rules run strictly in UTC; timezone-aware schedules with automatic DST and one-time schedules require EventBridge Scheduler.', id_text: 'Aturan cron EventBridge biasa hanya memakai UTC; jadwal peka zona waktu/DST atau satu kali (one-time) harus memakai EventBridge Scheduler.', url: 'https://docs.aws.amazon.com/scheduler/latest/UserGuide/what-is-scheduler.html' },
            { id: 'E133', en: 'Inline Map in Step Functions hits a 40-concurrency and 256 KB payload cap; iterating over millions of S3 objects requires Distributed Map.', id_text: 'Inline Map di Step Functions dibatasi 40 paralel dan payload 256 KB; memproses jutaan objek S3 secara paralel wajib pakai Distributed Map.', url: 'https://docs.aws.amazon.com/step-functions/latest/dg/sample-dist-map-s3data-process.html' }
          ]
        },
        {
          c: '1.4',
          t: 'Menerapkan konsep pemrograman & IaC',
          d: 'Optimasi kode ETL, batas terbaru & storage Lambda, bahasa pemrograman, IaC (CloudFormation/CDK/SAM), CI/CD, komputasi terdistribusi, serta struktur data.',
          p: [
            '<b>Optimasi Kode ETL &amp; Distributed Computing</b>: pahami <b>distributed computing</b> (Spark membagi data ke partisi di banyak executor; hindari shuffle besar). Percepat PySpark/Glue dengan <b>pushdown predicates</b> (<code>push_down_predicate</code> menyaring partisi S3 sebelum membaca file), <b>broadcast join</b> untuk tabel lookup kecil, mengganti scalar Python UDF lambat dengan fungsi bawaan <b>Spark SQL</b> atau vectorized Pandas UDF (Apache Arrow), <code>cache()</code>/<code>persist()</code> bila dipakai berulang, serta inisialisasi klien SDK/DB di luar handler Lambda.',
            '<b>Tuning, Batas Terbaru &amp; Storage AWS Lambda</b>: batas timeout standar AWS Lambda kini hingga <b>1.800 detik (30 menit)</b> (dan dengan <i>Lambda Managed Instances</i>, invokasi asinkron serta sebagian besar event source mapping hingga <b>5.400 detik / 90 menit</b>; angka lama 15 menit sudah usang). Memori bisa diatur hingga <b>10.240 MB</b> (vCPU dan bandwidth jaringan naik proporsional, 1 vCPU penuh pada 1.769 MB), dan penyimpanan sementara <code>/tmp</code> <b>512 MB hingga 10.240 MB (10 GB)</b>. Jika butuh ruang file persisten/bersama &gt; 10 GB lintas invokasi di VPC, mount <b>Amazon EFS</b> lewat EFS Access Point. Bedakan <b>Reserved Concurrency</b> (batas maksimum untuk melindungi downstream) vs <b>Provisioned Concurrency</b> (menjaga environment hangat bebas <i>cold start</i>).',
            '<b>Bahasa, Best Practices, IaC &amp; CI/CD</b>: kuasai peran bahasa populer data engineering (Python/PySpark/pandas, SQL, Scala, R, Java, Bash, PowerShell). Terapkan <b>Git</b> pull-request review, automated unit/data testing, serta <b>CI/CD</b> (<b>AWS CodePipeline</b> + <b>AWS CodeBuild</b> + <b>CodeDeploy</b>). Untuk <b>Infrastructure as Code (IaC)</b>: <b>AWS CloudFormation</b> (YAML/JSON), <b>AWS CDK</b> (Python/TypeScript/Java/Go dengan konstruksi reusable dan cek tipe IDE), serta <b>AWS SAM</b> (sintaks ringkas &amp; uji lokal <code>sam local</code> khusus pipeline serverless Lambda, Step Functions, EventBridge, DynamoDB).',
            '<b>Struktur Data &amp; Algoritma Dasar</b>: <b>Graph data structures</b> (khususnya <i>Directed Acyclic Graph / DAG</i> dari node dan directed edge) memodelkan dependensi workflow banyak-ke-banyak tanpa siklus, data lineage multi-hop, dan Amazon Neptune; <b>Tree data structures</b> (B-tree/LSM-tree) memodelkan indeks database dan hierarki satu parent; serta <b>Hash tables</b> untuk hash join dan distribusi partisi.'
          ],
          k: [
            ['Lambda standard timeout & /tmp ephemeral storage limits', '-> timeout 30 menit (1.800 dtk), RAM <=10.240 MB, /tmp 512 MB-10.240 MB'],
            ['Lambda needs > 10 GB disk or shared persistent POSIX files', '-> mount Amazon EFS lewat EFS Access Point'],
            ['CPU-bound Lambda function running slow at 512 MB', '-> naikkan alokasi memory (vCPU ikut naik proporsional)'],
            ['cap max concurrency vs eliminate cold starts in Lambda', '-> Reserved Concurrency vs Provisioned Concurrency'],
            ['package, test locally & deploy serverless Lambda/SFN/DDB', '-> AWS SAM'],
            ['define reusable IaC constructs in Python/TypeScript', '-> AWS CDK (sintesis ke CloudFormation)'],
            ['prune S3 partitions before reading in Glue / join small lookup in Spark', '-> push_down_predicate / Broadcast Join'],
            ['slow scalar Python UDF in PySpark', '-> ganti ke native pyspark.sql.functions atau Arrow Pandas UDF']
          ],
          s: ['AWS Lambda', 'Amazon EFS', 'AWS SAM', 'AWS CloudFormation', 'AWS CDK', 'AWS CodePipeline', 'AWS CodeBuild', 'AWS CodeDeploy', 'AWS CLI'],
          traps: [
            { id: 'E141', en: 'Lambda standard timeout is now up to 1,800 seconds (30 minutes), not 15 minutes; use multi-hour workloads (2+ hours) when comparing against Glue or Fargate.', id_text: 'Batas timeout standar AWS Lambda kini 1.800 detik (30 menit), bukan 15 menit; untuk tugas 2 jam lebih pilih Glue, EMR, atau ECS Fargate.', url: 'https://docs.aws.amazon.com/lambda/latest/dg/gettingstarted-limits.html' },
            { id: 'E142', en: 'Increasing Lambda /tmp ephemeral storage never adds vCPU power; to speed up CPU-bound Lambda code, increase configured memory.', id_text: 'Menaikkan /tmp Lambda tidak menambah tenaga CPU; untuk mempercepat Lambda yang berat di CPU, naikkan pengaturan memory.', url: 'https://docs.aws.amazon.com/lambda/latest/dg/configuration-memory.html' },
            { id: 'E143', en: 'Reserved Concurrency caps maximum parallel runs to protect downstream databases, but it does not pre-warm containers or eliminate cold starts (use Provisioned Concurrency).', id_text: 'Reserved Concurrency hanya membatasi paralel maksimum tanpa menghilangkan cold start; untuk menghapus cold start wajib pakai Provisioned Concurrency.', url: 'https://docs.aws.amazon.com/lambda/latest/dg/provisioned-concurrency.html' }
          ]
        }
      ]
    },
    {
      id: 'dea-d2',
      n: 2,
      name: 'Data Store Management',
      idn: 'Manajemen Data Store',
      weight: '26%',
      one: 'Pilih data store tepat (Redshift, SageMaker lakehouse, S3 Tables, S3 Vectors, DynamoDB, Keyspaces, RDS/Aurora, OpenSearch, MemoryDB), kelola Data Catalog, siklus hidup data, serta desain skema & vektor.',
      to: 'Data yang tertata, terkatalog, dan punya skema rapi siap diotomasi, dianalisis, dipantau, dan dicek kualitasnya di Domain 3.',
      intro: 'Domain kedua (26%) fokus pada cara menyimpan dan merapikan data agar query cepat, biaya hemat, dan skema siap berkembang: pemilihan data store purpose-built termasuk lakehouse dan S3 Vectors, katalog teknis & bisnis, load/unload & lifecycle, hingga pemodelan data, Apache Iceberg, dan vector indexing.',
      from: '<b>Domain 1:</b> data mentah dan hasil ETL (Parquet/ORC/Iceberg) mengalir masuk dari Kinesis, Firehose, Glue, EMR, Zero-ETL, dan DMS ke data store pilihanmu.',
      next: '<b>Domain 3:</b> tabel di Data Catalog, Redshift, dan S3 data lake menjadi sumber utama untuk otomasi pipeline, query Athena/Spark, visualisasi, dan pengecekan kualitas data.',
      flows: [
        {
          t: 'Memilih & menghubungkan ekosistem penyimpanan data AWS',
          s: [
            ['Lakehouse & Lake', 'SageMaker Lakehouse · S3 Tables (managed Iceberg) · Lake Formation'],
            ['Data Warehouse', 'Redshift (RA3 / Serverless) · Spectrum ke S3 · Federated ke RDS · Zero-ETL'],
            ['Operasional & NoSQL', 'RDS/Aurora (SQL + pgvector) · DynamoDB · Keyspaces (Cassandra) · MemoryDB'],
            ['Search & Vektor', 'OpenSearch Service (full-text/vektor aktif) · S3 Vectors (vektor hemat) · Aurora pgvector'],
            ['Katalog Data', 'Glue Data Catalog (teknis) · SageMaker Catalog (bisnis)']
          ],
          lp: '<b>Pola klasik Redshift:</b> pakai <b>COPY</b> dari S3 (file terpecah / manifest) untuk muat paralel, <b>UNLOAD</b> ke S3 (Parquet) untuk ekspor paralel, dan <b>Spectrum</b> untuk query langsung ke S3 tanpa menyalin data.'
        },
        {
          t: 'Siklus hidup data dari ingest hingga arsip / hapus',
          s: [
            ['Hot / Aktif', 'S3 Standard · DynamoDB aktif · Redshift RA3 / Serverless'],
            ['Aging / Tiering', 'S3 Lifecycle -> Intelligent-Tiering / Standard-IA / Glacier Instant & Deep Archive'],
            ['Auto-Expire', 'S3 Lifecycle Expiration (termasuk noncurrent versions) · DynamoDB TTL (gratis WCU, best-effort)'],
            ['Kepatuhan & DR', 'Iceberg DELETE + OPTIMIZE + VACUUM · S3 Versioning/Object Lock · PITR (1-35 hari) · AWS Backup']
          ],
          lp: '<b>Catatan penting DynamoDB:</b> <b>TTL</b> menghapus item di latar belakang tanpa biaya WCU secara <i>best-effort</i> dalam beberapa hari (bukan detik tepat), dan <b>PITR</b> (1-35 hari) selalu memulihkan ke <b>tabel baru</b>.'
        }
      ],
      tasks: [
        {
          c: '2.1',
          t: 'Memilih dan mengonfigurasi data store yang tepat',
          d: 'Menentukan data store sesuai biaya, performa, dan pola akses; SageMaker lakehouse, S3 Tables, S3 Vectors, Keyspaces, remote access Redshift, manajemen lock, serta HNSW vs IVF.',
          p: [
            '<b>Data Warehouse, Lakehouse, NoSQL &amp; In-Memory</b>: pilih <b>Amazon Redshift</b> (<b>Provisioned RA3</b> vs <b>Redshift Serverless</b> untuk beban sporadis; atur <b>Automatic WLM</b> dan <b>Concurrency Scaling</b> untuk lonjakan query), <b>arsitektur lakehouse Amazon SageMaker</b> (menyatukan data lake Amazon S3 dan warehouse Amazon Redshift dalam satu salinan terbuka kompatibel Apache Iceberg), <b>Amazon DynamoDB</b> (<b>GSI</b> bisa dibuat kapan saja dengan partition key bebas vs <b>LSI hanya saat buat tabel dengan partition key sama</b>), <b>Amazon Keyspaces</b> (database wide-column serverless terkelola yang kompatibel dengan driver CQL <b>Apache Cassandra</b>), <b>Amazon RDS / Aurora</b>, <b>Amazon OpenSearch Service</b> (full-text search &amp; log real-time), serta <b>Amazon MemoryDB</b> (kompatibel Valkey/Redis OSS dengan durabilitas multi-AZ untuk akses key/value mikrodetik).',
            '<b>Akses Remote, Migrasi &amp; Integrasi Transfer</b>: di Redshift, pakai <b>Redshift Spectrum</b> untuk query data langsung di S3, <b>Redshift Federated Queries</b> untuk query live ke RDS/Aurora PostgreSQL &amp; MySQL tanpa ETL, <b>Redshift Materialized Views</b> (dengan <code>AUTO REFRESH YES</code>) untuk pra-hitung agregasi berulang secara inkremental, serta <b>Redshift Data Sharing</b> untuk berbagi data live lintas akun tanpa salin data. Integrasikan file mitra memakai <b>AWS Transfer Family</b> (SFTP/FTPS/FTP/AS2 langsung ke S3/EFS) dan <b>AWS DataSync</b> (migrasi online NFS/SMB/HDFS ke S3). <i>Catatan lifecycle:</i> perangkat <i>AWS Snow Family</i> (Snowball Edge/Snowmobile) sudah <b>shut down</b> dan <i>AWS Data Exchange</i> dalam fase <b>sunset</b> (berakhir Feb 2028) sehingga jangan dipilih untuk desain baru.',
            '<b>Manajemen Lock &amp; Open Table Formats (Apache Iceberg &amp; S3 Tables)</b>: atasi transaksi yang memblokir di Redshift dengan memeriksa <code>STV_LOCKS</code> lalu memutus sesi lewat <code>PG_TERMINATE_BACKEND(pid)</code>. Untuk transaksi ACID (<code>INSERT/UPDATE/DELETE/MERGE</code>), <b>time travel</b> (<code>FOR TIMESTAMP AS OF</code> / <code>FOR VERSION AS OF</code>), dan <b>schema evolution</b> (tambah/rename kolom di metadata tanpa rewrite file) di S3, gunakan <b>Apache Iceberg</b> atau <b>Amazon S3 Tables</b> (tabel Iceberg terkelola penuh dengan kompaksi otomatis aktif default target <b>64 MB hingga 512 MB</b> dan manajemen snapshot).',
            '<b>Penyimpanan &amp; Indeks Vektor (HNSW vs IVF vs S3 Vectors)</b>: pada <b><code>pgvector</code> di Amazon Aurora PostgreSQL</b> atau OpenSearch, <b>HNSW</b> memakai graf bertingkat yang sangat cepat dengan recall tinggi tanpa tahap training, tetapi <b>memakan RAM besar dan build lebih lama</b>; sedangkan <b>IVF / IVFFlat</b> mengelompokkan vektor ke klaster sehingga <b>lebih hemat RAM dan build lebih cepat</b>, namun perlu data latih awal dan recall sedikit lebih rendah. Untuk puluhan juta embedding yang <b>jarang di-query</b> dengan latensi sub-detik dan biaya termurah tanpa cluster compute 24/7, pilih <b>Amazon S3 Vectors</b>.',
            '<b>Tabel Keputusan Data Store AWS:</b><div class="scroll"><table class="stack"><thead><tr><th>Layanan</th><th>Model &amp; Pola Akses</th><th>Kekuatan Utama</th><th>Kapan Dipilih</th></tr></thead><tbody><tr><td data-l="Layanan">Amazon Redshift</td><td data-l="Model &amp; Pola Akses">Data Warehouse OLAP kolumnar (MPP)</td><td data-l="Kekuatan Utama">RA3 / Serverless, Spectrum, Federated Query, Materialized Views (Auto Refresh), Data Sharing, Zero-ETL</td><td data-l="Kapan Dipilih">Query analitik SQL kompleks, join miliaran baris, dan dashboard BI rutin</td></tr><tr><td data-l="Layanan">SageMaker Lakehouse / S3 Tables</td><td data-l="Model &amp; Pola Akses">Lakehouse &amp; Managed Apache Iceberg di S3</td><td data-l="Kekuatan Utama">Satukan S3 + Redshift lewat API terbuka Iceberg; S3 Tables auto-compaction 64-512 MB</td><td data-l="Kapan Dipilih">Satu salinan terbuka bebas silo dengan ACID, time travel, dan tata kelola terpusat</td></tr><tr><td data-l="Layanan">Amazon DynamoDB / Keyspaces</td><td data-l="Model &amp; Pola Akses">NoSQL Serverless (Key-Value vs Cassandra CQL)</td><td data-l="Kekuatan Utama">DynamoDB (GSI/LSI, TTL, PITR, Streams) · Keyspaces (kompatibel Apache Cassandra CQL)</td><td data-l="Kapan Dipilih">DynamoDB untuk app AWS native ms tunggal; Keyspaces untuk migrasi cluster Cassandra</td></tr><tr><td data-l="Layanan">Amazon RDS / Aurora</td><td data-l="Model &amp; Pola Akses">Relasional OLTP (SQL + ACID)</td><td data-l="Kekuatan Utama">Multi-AZ HA, Read Replicas, Aurora Serverless v2, <b>pgvector (HNSW/IVFFlat)</b></td><td data-l="Kapan Dipilih">Transaksi relasional kompleks atau hybrid SQL + vector search</td></tr><tr><td data-l="Layanan">OpenSearch vs S3 Vectors</td><td data-l="Model &amp; Pola Akses">Search Full-Text / Vector Aktif vs Vector Hemat</td><td data-l="Kekuatan Utama">OpenSearch (full-text, fuzzy, k-NN QPS tinggi) · S3 Vectors (biaya sangat rendah, query jarang sub-detik)</td><td data-l="Kapan Dipilih">OpenSearch untuk pencarian teks/log real-time; S3 Vectors untuk arsip jutaan embedding jarang di-query</td></tr></tbody></table></div>'
          ],
          k: [
            ['unify S3 data lake and Redshift warehouse with Iceberg APIs', '-> arsitektur lakehouse Amazon SageMaker'],
            ['managed Apache Iceberg with default auto-compaction (64-512 MB)', '-> Amazon S3 Tables'],
            ['migrate on-prem Apache Cassandra CQL cluster serverlessly', '-> Amazon Keyspaces'],
            ['lowest-cost storage for 80M vectors queried infrequently (sub-second)', '-> Amazon S3 Vectors'],
            ['faster build & lower RAM (tunable recall) vs fastest high-recall RAM-heavy', '-> IVFFlat vs HNSW (Aurora pgvector)'],
            ['precompute repeated Redshift joins with background incremental refresh', '-> Redshift Materialized View (AUTO REFRESH YES)'],
            ['resolve blocking table locks in Amazon Redshift', '-> STV_LOCKS + PG_TERMINATE_BACKEND'],
            ['add secondary index to existing DynamoDB table with new key', '-> GSI (LSI hanya saat pembuatan tabel)'],
            ['managed SFTP endpoint landing directly into S3', '-> AWS Transfer Family']
          ],
          s: ['Amazon Redshift', 'Amazon SageMaker Lakehouse Architecture', 'Amazon S3', 'Amazon S3 Tables', 'Amazon S3 Vectors', 'Apache Iceberg', 'AWS Lake Formation', 'Amazon DynamoDB', 'Amazon Keyspaces', 'Amazon RDS', 'Amazon Aurora', 'Amazon OpenSearch Service', 'Amazon MemoryDB', 'Amazon EMR', 'AWS Transfer Family'],
          traps: [
            { id: 'E211', en: 'DynamoDB Local Secondary Indexes (LSIs) can only be created at table creation time and must share the base partition key; existing tables require a GSI.', id_text: 'LSI di DynamoDB hanya bisa dibuat saat tabel pertama kali dibuat dan wajib memakai partition key sama; tabel yang sudah ada harus memakai GSI.', url: 'https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/GSI.html' },
            { id: 'E212', en: 'In pgvector, HNSW gives faster search and higher recall but uses far more RAM than IVFFlat; pick IVFFlat when memory is tight and faster builds matter.', id_text: 'Di pgvector, HNSW memang cepat dan akurat tetapi boros RAM; pilih IVFFlat saat memori terbatas dan butuh build indeks lebih cepat.', url: 'https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/AuroraPostgreSQL.VectorDB.html' },
            { id: 'E213', en: 'S3 Tables enables Iceberg compaction (64-512 MB target) and snapshot management automatically by default; do not choose shut-down Snow devices or sunset Data Exchange for new pipelines.', id_text: 'S3 Tables mengaktifkan kompaksi Iceberg (target 64-512 MB) dan manajemen snapshot secara default; jangan pilih Snow Family (shut down) atau Data Exchange (sunset) untuk desain baru.', url: 'https://docs.aws.amazon.com/AmazonS3/latest/userguide/s3-tables-maintenance.html' }
          ]
        },
        {
          c: '2.2',
          t: 'Memahami sistem data cataloging',
          d: 'Membangun katalog teknis (Glue Data Catalog, Hive metastore), Glue Crawlers (incremental & custom classifiers), sinkronisasi partisi, Glue Connections, dan katalog bisnis (SageMaker Catalog).',
          p: [
            '<b>Katalog Teknis (Technical Data Catalog)</b>: gunakan <b>AWS Glue Data Catalog</b> sebagai repositori metadata teknis serverless yang dipakai bersama oleh <b>Athena, AWS Glue, Amazon EMR, dan Redshift Spectrum</b>. Konfigurasikan Glue Data Catalog sebagai <b>external persistent Apache Hive metastore</b> pada cluster EMR sementara (transient) agar definisi tabel tetap aman saat cluster dimatikan.',
            '<b>Schema Discovery &amp; AWS Glue Crawlers</b>: jalankan <b>AWS Glue Crawlers</b> untuk menemukan skema file S3 atau tabel JDBC. Untuk data lake multi-terabyte yang terus bertambah, aktifkan <b>incremental crawls</b> (hanya folder baru atau berbasis S3 Event) dengan schema change policy tanpa menghapus kolom lama. Untuk log/CSV dengan format header atau pemisah non-standar, pasang <b>Glue Custom Classifier</b> (Grok, XML, JSON path, atau custom CSV).',
            '<b>Sinkronisasi Partisi ke Katalog</b>: bandingkan tiga cara mengenali partisi S3 baru: (1) <b>Glue Crawlers</b> (otomatis tetapi berbiaya DPU); (2) <code>ALTER TABLE ADD PARTITION</code> atau API <b>Glue BatchCreatePartition</b> (tercepat dan hampir gratis jika jalur partisi baru sudah diketahui pasti, jauh lebih cepat dari <code>MSCK REPAIR TABLE</code> yang memindai seluruh prefix); (3) <b>Athena Partition Projection</b> (paling cepat dan nol biaya crawler untuk pola tanggal/jam terprediksi karena Athena menghitung jalur partisi di memori).',
            '<b>Koneksi Sumber/Target &amp; Katalog Bisnis</b>: simpan detail JDBC, VPC, subnet, security group, dan referensi <b>AWS Secrets Manager</b> secara terpusat di <b>AWS Glue Connections</b> agar bisa dipakai ulang oleh crawler dan job ETL. Untuk <b>katalog data bisnis</b> (glosarium bisnis, pencarian aset, pemilik data, dan persetujuan langganan), gunakan <b>Amazon SageMaker Catalog</b> (bagian dari SageMaker Unified Studio berbasis Amazon DataZone).'
          ],
          k: [
            ['shared persistent metadata store for transient EMR & Athena', '-> AWS Glue Data Catalog (sebagai external Hive metastore)'],
            ['avoid scanning historical terabytes with Glue Crawler daily', '-> incremental crawl (folder baru / S3 event)'],
            ['non-standard pipe-delimited log misread by built-in crawler', '-> AWS Glue Custom Classifier (Grok / custom CSV)'],
            ['zero crawler/MSCK overhead for predictable date/hour prefixes', '-> Athena Partition Projection'],
            ['fastest low-cost way to register two known new S3 partitions', '-> ALTER TABLE ADD PARTITION / Glue BatchCreatePartition'],
            ['business glossary, data owners, and subscription approvals', '-> Amazon SageMaker Catalog']
          ],
          s: ['AWS Glue', 'Amazon Athena', 'Amazon EMR', 'Amazon Redshift', 'Amazon SageMaker Catalog', 'Amazon SageMaker Unified Studio'],
          traps: [
            { id: 'E221', en: 'MSCK REPAIR TABLE lists every S3 prefix under a table and slows down or times out at tens of thousands of partitions; use Partition Projection for predictable patterns or ALTER TABLE ADD PARTITION for known paths.', id_text: 'MSCK REPAIR TABLE mendaftar seluruh prefix S3 dan menjadi lambat pada puluhan ribu partisi; pakai Partition Projection untuk pola terprediksi atau ALTER TABLE ADD PARTITION untuk jalur yang sudah pasti.', url: 'https://docs.aws.amazon.com/athena/latest/ug/partition-projection.html' },
            { id: 'E222', en: 'AWS Glue Data Catalog is a technical metadata store (schemas and partitions); business glossaries, asset ownership, and governed subscriptions belong in Amazon SageMaker Catalog.', id_text: 'AWS Glue Data Catalog hanya katalog teknis (skema & partisi); glosarium bisnis, pemilik aset, dan persetujuan langganan memakai Amazon SageMaker Catalog.', url: 'https://docs.aws.amazon.com/sagemaker-unified-studio/latest/userguide/what-is-sagemaker-unified-studio.html' }
          ]
        },
        {
          c: '2.3',
          t: 'Mengelola siklus hidup (lifecycle) data',
          d: 'COPY/UNLOAD S3 <-> Redshift, S3 Lifecycle tiering & expiration (termasuk noncurrent versions), S3 Versioning, DynamoDB TTL & PITR, penghapusan GDPR, serta AWS Backup Vault Lock.',
          p: [
            '<b>Load &amp; Unload S3 &lt;-&gt; Amazon Redshift</b>: muat data massal ke Redshift memakai <b><code>COPY</code> dari Amazon S3</b> secara paralel lintas slices (pecah file terkompresi Parquet/Gzip/Zstd menjadi kelipatan jumlah slice cluster dan sertakan <b>JSON manifest</b> dengan opsi <code>MANIFEST</code> agar file nyasar tidak ikut termuat). Ekspor hasil query Redshift kembali ke S3 secara paralel memakai <b><code>UNLOAD</code></b> dengan <code>FORMAT AS PARQUET</code> dan <code>PARTITION BY</code>.',
            '<b>S3 Lifecycle Tiering &amp; Expiration</b>: atur <b>S3 Lifecycle</b> untuk perpindahan kelas otomatis sesuai pola akses (S3 Standard -> Standard-IA / Glacier Instant Retrieval untuk ambil milidetik -> Glacier Flexible / Deep Archive untuk arsip 12 jam) serta <b>Expiration</b> di akhir retensi. Bila <b>S3 Versioning</b> aktif pada tabel yang sering ditimpa, tambahkan aturan <b>NoncurrentVersionExpiration</b> agar versi lama tidak membengkakkan biaya selamanya.',
            '<b>DynamoDB TTL, PITR &amp; Penghapusan Legal (GDPR)</b>: aktifkan <b>DynamoDB TTL</b> untuk menghapus item kadaluwarsa otomatis di latar belakang <b>tanpa biaya WCU</b> (bersifat <i>best-effort</i> dalam beberapa hari, tidak menjamin detik tepat; sambungkan ke DynamoDB Streams untuk arsip ke S3). Untuk pemulihan kerusakan data per detik tanpa mengganggu produksi, aktifkan <b>DynamoDB PITR</b> (periode pemulihan dapat diatur <b>1 hingga 35 hari</b> dan <b>selalu memulihkan ke tabel baru</b>). Untuk hapus baris legal (GDPR) di data lake S3, jalankan SQL <code>DELETE</code>/<code>MERGE</code> pada <b>Apache Iceberg</b>, lalu <b><code>OPTIMIZE</code></b> (menulis ulang file tanpa baris yang dihapus) dan <b><code>VACUUM</code></b> (membuang snapshot dan file lama) agar data terhapus secara fisik.',
            '<b>Resiliensi &amp; Backup Terpusat</b>: lindungi multi-layanan (S3, RDS, DynamoDB, EFS, EBS) dari satu mesin kebijakan memakai <b>AWS Backup Plans</b> dengan jadwal otomatis, <b>cross-Region copy</b>, serta penguncian WORM immutable lewat <b>AWS Backup Vault Lock (Compliance mode)</b>.'
          ],
          k: [
            ['fastest deterministic bulk load S3 -> Redshift (ignore stray files)', '-> COPY + file terkompresi kelipatan slices + JSON MANIFEST'],
            ['export Redshift summary to S3 as partitioned Parquet', '-> UNLOAD ... FORMAT AS PARQUET PARTITION BY'],
            ['recover overwritten S3 tables without infinite old-version costs', '-> S3 Versioning + Lifecycle NoncurrentVersionExpiration'],
            ['best-effort DynamoDB auto-delete at zero WCU + archive to S3', '-> DynamoDB TTL + DynamoDB Streams'],
            ['GDPR physical row deletion in S3 data lake', '-> Apache Iceberg DELETE, lalu OPTIMIZE, lalu VACUUM'],
            ['restore DynamoDB to any second without impacting live table', '-> DynamoDB PITR (1-35 hari, selalu ke tabel baru)'],
            ['centralized multi-service backups + cross-Region + WORM lock', '-> AWS Backup Plans + Vault Lock (Compliance)']
          ],
          s: ['Amazon Redshift', 'Amazon S3', 'Amazon S3 Glacier', 'Amazon DynamoDB', 'Apache Iceberg', 'AWS Backup', 'Amazon RDS'],
          traps: [
            { id: 'E231', en: 'DynamoDB TTL deletion is best-effort within a few days at zero WCU cost; never rely on it when exact-second deletion is required, and filter expired timestamps in reads if strict cutoff matters.', id_text: 'Penghapusan DynamoDB TTL bersifat best-effort dalam beberapa hari tanpa biaya WCU; jangan andalkan bila butuh hapus tepat detik tertentu.', url: 'https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/TTL.html' },
            { id: 'E232', en: 'DynamoDB PITR lets you set a recovery period from 1 to 35 days and always restores into a brand-new table rather than overwriting the live table.', id_text: 'Periode pemulihan DynamoDB PITR dapat diatur 1 hingga 35 hari dan hasil restore selalu masuk ke tabel baru, tidak menimpa tabel aktif.', url: 'https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Point-in-time-recovery.html' },
            { id: 'E233', en: 'SQL DELETE on Apache Iceberg in Athena only writes delete files. Physical GDPR erasure also needs OPTIMIZE to rewrite the data files and VACUUM to remove old snapshots and files.', id_text: 'SQL DELETE di Iceberg lewat Athena hanya menulis delete file. Hapus fisik untuk GDPR juga butuh OPTIMIZE (tulis ulang file, ambang bawaan 2 delete file) lalu VACUUM (buang snapshot dan file lama, bawaan setelah 5 hari).', url: 'https://docs.aws.amazon.com/athena/latest/ug/querying-iceberg-data-optimization.html' }
          ]
        },
        {
          c: '2.4',
          t: 'Mendesain model data, evolusi skema & vektorisasi',
          d: 'Skema Redshift/DynamoDB/Lake Formation, schema evolution & conversion (SCT/DMS), data lineage, optimasi partisi/kompresi, serta konsep vektorisasi (Bedrock KB).',
          p: [
            '<b>Desain Skema Redshift, DynamoDB &amp; Data Lake</b>: di <b>Amazon Redshift</b>, gunakan <i>star schema</i> dan pilih <b>Distribution Style</b> tepat: <code>AUTO</code>, <code>KEY</code> (kolom join besar ditaruh di slice yang sama agar tanpa network shuffle), <code>ALL</code> (salin tabel dimensi kecil ke semua node), atau <code>EVEN</code> (round-robin); atur <b>Sort Keys</b> (<i>Compound</i> untuk filter rentang tanggal/prefix agar zone map melompati blok lama vs <i>Interleaved</i> untuk bobot setara di banyak kolom) serta jalankan <b><code>VACUUM</code></b> (reclaim ruang &amp; urutkan ulang) dan <b><code>ANALYZE</code></b> (perbarui statistik optimizer). Di <b>DynamoDB</b>, pilih <i>partition key</i> berkardinalitas tinggi (seperti <code>sensor_id</code>, bukan enum 3 nilai) untuk mencegah <i>hot partition</i> ditambah <i>sort key</i> timestamp.',
            '<b>Evolusi Skema &amp; Konversi Skema</b>: tangani evolusi skema aman tanpa rewrite data memakai <b>Apache Iceberg</b> (melacak kolom via ID internal) dan tegakkan kompatibilitas streaming (<code>BACKWARD</code>/<code>FORWARD</code>/<code>FULL</code>) untuk Avro/JSON/Protobuf di MSK/Kinesis via <b>AWS Glue Schema Registry</b>. Ratakan JSON bersarang berisi array menjadi tabel relasional memakai transformasi <b>Glue <code>Relationalize</code></b>. Untuk migrasi skema dan PL/SQL lintas engine (<i>heterogeneous</i> seperti Oracle/SQL Server -> Redshift/Aurora), gunakan <b>AWS Schema Conversion Tool (AWS SCT)</b> atau <b>AWS DMS Schema Conversion</b>.',
            '<b>Data Lineage &amp; Vektorisasi (RAG)</b>: lacak asal-usul dataset S3, preprocessing, hyperparameter, dan artefak model ML memakai <b>Amazon SageMaker ML Lineage Tracking</b>, serta lacak aset data bisnis lewat <b>Amazon SageMaker Catalog</b>. Untuk pipeline RAG dokumen S3, <b>Amazon Bedrock Knowledge Bases</b> mengotomatisasi <i>chunking</i>, pembuatan <i>vector embeddings</i>, dan sinkronisasi ke vector store (OpenSearch Serverless, Aurora <code>pgvector</code>, atau S3 Vectors) dengan kode minimal.'
          ],
          k: [
            ['eliminate Redshift join shuffle & prune date-range blocks', '-> DISTSTYLE KEY di kolom join + COMPOUND SORTKEY di kolom tanggal'],
            ['small lookup dimension table in Redshift', '-> DISTSTYLE ALL (salin ke tiap node)'],
            ['reclaim deleted space & update planner stats in Redshift', '-> VACUUM dan ANALYZE'],
            ['enforce BACKWARD Avro schema compatibility on MSK/Kinesis', '-> AWS Glue Schema Registry'],
            ['flatten deeply nested JSON arrays into relational tables in Glue', '-> DynamicFrame Relationalize transform'],
            ['convert Oracle DDL & PL/SQL to Redshift before DMS', '-> AWS SCT / AWS DMS Schema Conversion'],
            ['end-to-end ML dataset-to-endpoint provenance', '-> Amazon SageMaker ML Lineage Tracking'],
            ['managed S3 chunking, embeddings & vector store sync for RAG', '-> Amazon Bedrock Knowledge Bases']
          ],
          s: ['Amazon Redshift', 'Amazon DynamoDB', 'AWS Lake Formation', 'AWS Glue', 'AWS Schema Conversion Tool (AWS SCT)', 'AWS DMS', 'Amazon SageMaker ML Lineage Tracking', 'Amazon SageMaker Catalog', 'Amazon Bedrock'],
          traps: [
            { id: 'E241', en: 'Choosing a low-cardinality column (such as boolean is_active) as a Redshift DISTKEY or DynamoDB partition key concentrates writes/storage onto a few slices or partitions (skew and throttling).', id_text: 'Memilih kolom berkardinalitas rendah (mis. boolean) sebagai DISTKEY Redshift atau partition key DynamoDB memicu skew penyimpanan dan throttling.', url: 'https://docs.aws.amazon.com/redshift/latest/dg/c_choosing_dist_sort.html' },
            { id: 'E242', en: 'Glue ApplyMapping renames/casts known fields and ResolveChoice fixes mixed column types, but only Relationalize automatically pivots nested JSON arrays into normalized child tables.', id_text: 'ApplyMapping hanya mengganti nama/tipe kolom dan ResolveChoice merapikan tipe campuran; hanya Relationalize yang otomatis memecah array JSON bersarang jadi tabel anak.', url: 'https://docs.aws.amazon.com/glue/latest/dg/aws-glue-api-crawler-pyspark-transforms-Relationalize.html' }
          ]
        }
      ]
    },
    {
      id: 'dea-d3',
      n: 3,
      name: 'Data Operations and Support',
      idn: 'Operasi & Kualitas Data',
      weight: '22%',
      one: 'Otomasi & troubleshoot workflow (MWAA, Step Functions, DataBrew, Athena, Redshift Data API & Lambda UDF), analisis & visualisasi (QuickSight, Athena Spark), pantau log & WLM, serta jaga kualitas/skew data.',
      to: 'Pipeline yang berjalan otomatis dan terpantau tetap wajib diamankan akses, enkripsi, audit, dan privasinya di Domain 4.',
      intro: 'Domain ketiga (22%) membahas cara menjalankan pipeline data setiap hari tanpa drama: mengotomasi pemrosesan dengan SDK/DataBrew/Athena/Redshift Data API & Lambda UDF, menganalisis & memvisualisasikan data (termasuk window functions & Athena Spark), memantau log dan prioritas WLM, serta memastikan kualitas data bebas error maupun data skew.',
      from: '<b>Domain 2:</b> tabel di Glue Data Catalog, S3 data lake, dan Redshift menjadi pondasi bagi query Athena, dashboard BI, dan aturan kualitas data di sini.',
      next: '<b>Domain 4:</b> seluruh log CloudWatch/CloudTrail, data sensitif/PII yang ditemukan DataBrew, serta akses pengguna BI/notebook harus dikunci lewat IAM, KMS, Lake Formation, dan Macie.',
      flows: [
        {
          t: 'Siklus operasi harian: otomasi -> analisis -> monitor -> kualitas',
          s: [
            ['Otomasi & Prep', 'Step Functions / MWAA · Redshift Data API / Lambda UDF · Glue DataBrew · Unified Studio'],
            ['Query & BI', 'Athena (SQL / Spark / Workgroups) · Redshift (Automatic WLM) · Amazon QuickSight'],
            ['Observabilitas', 'CloudWatch Logs Insights · Glue Spark UI · EMR S3 Logs · CloudTrail · Managed Grafana · SNS'],
            ['Kualitas Data', 'Glue Data Quality (DQDL + karantina) · DataBrew Rulesets · Sampling · Mitigasi Data Skew']
          ],
          lp: '<b>Kontrol biaya Athena:</b> gabungkan <b>Parquet terkompresi + partisi</b> (perkecil scan sah) dan <b>Athena Workgroup per-query byte limit</b> (batalkan otomatis query boros).'
        },
        {
          t: 'Memilih alat analisis log sesuai kebutuhan',
          s: [
            ['Log Group Ad-hoc', 'CloudWatch Logs Insights (serverless cepat langsung di log group)'],
            ['Log Historis di S3', 'Amazon Athena (bayar per TB scan; kompresi & partisi)'],
            ['Search Real-time', 'Amazon OpenSearch Service (full-text search & dashboard)'],
            ['Skala Petabyte', 'Amazon EMR (Spark/Hadoop batch log processing)']
          ],
          lp: '<b>Troubleshooting MWAA:</b> cek <b>CloudWatch Logs</b> terpisah per komponen (DAG processing, Scheduler, Worker, Task) dan <code>requirements.txt</code>.'
        }
      ],
      tasks: [
        {
          c: '3.1',
          t: 'Mengotomasi pemrosesan data dengan layanan AWS',
          d: 'Orkestrasi & troubleshooting MWAA/Step Functions, boto3 SDK, Redshift Data API & Lambda UDF, DataBrew, Unified Studio, Athena (CTAS/Workgroups/Federated), dan EventBridge.',
          p: [
            '<b>Orkestrasi &amp; Troubleshooting Managed Workflows</b>: kelola alur otomatis di <b>Amazon MWAA</b> dan <b>AWS Step Functions</b>. Saat DAG di <b>MWAA</b> tidak muncul di Airflow UI atau task gagal, periksa dulu log group <b>DAG Processing</b> dan <b>Scheduler</b> di Amazon CloudWatch Logs (serta <code>requirements.txt</code> dan izin IAM/VPC). Di <b>Step Functions</b>, pantau <i>Execution Event History</i> serta Retry/Catch.',
            '<b>AWS SDK (boto3), Redshift Data API &amp; Redshift UDF</b>: di skrip Python <code>boto3</code>, gunakan <b>Paginators</b> (menembus batas 1.000 item per halaman seperti <code>list_objects_v2</code>), <b>standard/adaptive retries</b> (backoff terhadap throttling), dan <b>waiters</b>. Untuk menjalankan SQL Redshift berdurasi panjang secara asinkron dari Lambda/Step Functions tanpa driver JDBC/psycopg2, gunakan <b>Amazon Redshift Data API</b>. Untuk memperluas SQL Redshift dengan logika eksternal (mis. panggil API tokenisasi dari dalam <code>SELECT</code>), buat <b>Amazon Redshift scalar Lambda UDF</b> (catatan penting: <b>Redshift Python UDF sudah tidak didukung lagi setelah 30 Juni 2026</b>; gunakan <b>SQL UDF</b> untuk ekspresi SQL murni dan <b>Lambda UDF</b> untuk kode eksternal).',
            '<b>Persiapan Data Visual &amp; Query Serverless (Athena)</b>: bersihkan data tanpa kode lewat <b>AWS Glue DataBrew</b> (250+ recipes terjadwal) atau kolaborasi end-to-end di <b>Amazon SageMaker Unified Studio</b>. Di <b>Amazon Athena</b>, konversi CSV/JSON ke Parquet murni SQL memakai <b>CTAS</b> (<code>CREATE TABLE AS SELECT</code>) + <code>INSERT INTO</code>, pasang batas keras byte dipindai per query lewat <b>Athena Workgroups</b>, dan gabungkan S3 dengan DynamoDB/RDS live tanpa salin data memakai <b>Athena Federated Query</b> (konektor Lambda).'
          ],
          k: [
            ['run async long Redshift SQL from Lambda without JDBC drivers', '-> Amazon Redshift Data API (+ EventBridge)'],
            ['call external tokenization API inside Redshift SELECT query', '-> Amazon Redshift scalar Lambda UDF (Python UDF sudah pensiun)'],
            ['boto3 list_objects_v2 stops at 1,000 keys & hits throttling', '-> boto3 Paginators + standard/adaptive retries + waiters'],
            ['no-code visual CSV cleaning & daily scheduled recipes', '-> AWS Glue DataBrew'],
            ['hard per-query byte cap to cancel runaway Athena scans', '-> Athena Workgroups (per-query data usage control limit)'],
            ['SQL-only CSV -> Snappy partitioned Parquet conversion in Athena', '-> Athena CTAS (CREATE TABLE AS SELECT)'],
            ['join S3 Parquet with live DynamoDB & RDS from Athena SQL', '-> Athena Federated Query (konektor Lambda)'],
            ['new Python DAG missing from MWAA Airflow Web UI', '-> cek CloudWatch Logs MWAA (DAG Processing & Scheduler)']
          ],
          s: ['Amazon MWAA', 'AWS Step Functions', 'AWS Glue DataBrew', 'Amazon SageMaker Unified Studio', 'Amazon Athena', 'AWS Lambda', 'Amazon EventBridge', 'Amazon Redshift', 'Amazon EMR', 'AWS Glue'],
          traps: [
            { id: 'E311', en: 'Redshift Python UDFs are no longer supported (after June 30, 2026); use SQL UDFs for pure-SQL expressions and Lambda UDFs for custom or external API logic.', id_text: 'Python UDF di Amazon Redshift sudah tidak didukung lagi; pakai SQL UDF untuk ekspresi SQL murni dan Lambda UDF untuk logika kustom atau panggilan API eksternal.', url: 'https://docs.aws.amazon.com/redshift/latest/dg/user-defined-functions.html' },
            { id: 'E312', en: 'AWS Budgets sends cost notifications after spend accumulates, whereas an Athena Workgroup per-query data usage limit cancels runaway queries automatically.', id_text: 'AWS Budgets hanya memberi notifikasi saat biaya naik, sedangkan batas per-query pada Athena Workgroup otomatis membatalkan query boros.', url: 'https://docs.aws.amazon.com/athena/latest/ug/workgroups-manage-queries-control-costs.html' },
            { id: 'E313', en: 'S3 list_objects_v2 caps MaxKeys at 1,000 per response even if you pass a larger number; always iterate using SDK Paginators.', id_text: 'S3 list_objects_v2 tetap membatasi maksimal 1.000 key per respons walau MaxKeys diisi lebih besar; selalu gunakan SDK Paginators.', url: 'https://docs.aws.amazon.com/AmazonS3/latest/API/API_ListObjectsV2.html' }
          ]
        },
        {
          c: '3.2',
          t: 'Menganalisis data dengan layanan AWS',
          d: 'Visualisasi BI (QuickSight/Quick & SPICE), verifikasi & pembersihan ML (Data Wrangler), SQL views (late-binding), Athena for Apache Spark, provisioned vs serverless, serta windowing/PIVOT.',
          p: [
            '<b>Visualisasi BI &amp; Pembersihan Data ML</b>: bangun dashboard BI serverless berskala ratusan hingga ribuan pembaca dengan <b>Amazon QuickSight</b> (kini bagian dari <b>AWS Quick</b> sebagai <i>Quick Sight</i>). Impor dataset Redshift ke mesin in-memory <b>SPICE</b> untuk filter dashboard sub-detik sekaligus membebaskan Redshift dari beban query puncak. Untuk persiapan data ML visual (cek ketimpangan kelas, bias fitur, outlier, dan ekspor ke SageMaker Pipelines), gunakan <b>Amazon SageMaker Data Wrangler</b> (bagian dari SageMaker Canvas).',
            '<b>SQL Views &amp; Athena for Apache Spark</b>: di Redshift, pakai <b>late-binding views</b> (<code>CREATE VIEW ... WITH NO SCHEMA BINDING</code>) saat view harus mereferensikan tabel eksternal Redshift Spectrum atau tetap fleksibel saat skema tabel dasar diubah. Untuk eksplorasi interaktif PySpark di S3 yang menyala dalam detik tanpa cluster EMR, gunakan <b>Amazon Athena for Apache Spark</b> (engine versi 3 menyediakan notebook konsol, sedangkan Spark 3.5 berjalan lewat notebook SageMaker Unified Studio atau klien Spark Connect).',
            '<b>Tradeoff Provisioned vs Serverless &amp; Operasi SQL Inti</b>: pilih <b>Serverless</b> (Athena, Glue, Redshift Serverless, EMR Serverless) untuk beban sporadis/intermiten dan tim kecil agar bebas biaya idle &amp; perawatan cluster; pilih <b>Provisioned</b> untuk beban 24/7 stabil (dengan diskon komitmen) atau butuh kontrol OS/Spark mendalam. Kuasai <b>Rolling Average</b> dengan window function (<code>AVG(revenue) OVER (PARTITION BY store_id ORDER BY sale_date ROWS BETWEEN 6 PRECEDING AND CURRENT ROW)</code>) serta <b>PIVOT</b> / <code>SUM(CASE WHEN ...)</code> untuk mengubah baris kategori menjadi kolom (kebalikan dari <code>UNPIVOT</code>).'
          ],
          k: [
            ['sub-second BI dashboards for 500 users offloading Redshift', '-> Amazon QuickSight (kini bagian AWS Quick) + SPICE in-memory'],
            ['visual ML class-imbalance, bias & outlier prep -> SageMaker Pipelines', '-> Amazon SageMaker Data Wrangler (di SageMaker Canvas)'],
            ['instant serverless interactive PySpark over S3', '-> Amazon Athena for Apache Spark (v3 console / Spark 3.5 Unified Studio)'],
            ['Redshift view over Spectrum external tables without DDL lock', '-> Redshift Late-Binding View (WITH NO SCHEMA BINDING)'],
            ['7-day rolling average per store in SQL', '-> AVG OVER (PARTITION BY store ORDER BY date ROWS BETWEEN 6 PRECEDING AND CURRENT ROW)'],
            ['rotate row categories (Q1-Q4) into separate columns', '-> PIVOT / conditional SUM(CASE WHEN ...)']
          ],
          s: ['Amazon QuickSight', 'AWS Glue DataBrew', 'Amazon SageMaker Data Wrangler', 'Amazon Athena', 'Amazon Redshift', 'AWS Lambda'],
          traps: [
            { id: 'E321', en: 'Standard Redshift views cannot reference Redshift Spectrum external tables and block dropping/altering underlying columns; use WITH NO SCHEMA BINDING.', id_text: 'Standard view Redshift tidak bisa membaca tabel eksternal Spectrum dan mengunci DDL tabel dasar; wajib pakai late-binding view (WITH NO SCHEMA BINDING).', url: 'https://docs.aws.amazon.com/redshift/latest/dg/r_CREATE_VIEW.html' },
            { id: 'E322', en: 'In SQL window frames, a 7-day rolling average uses 6 PRECEDING AND CURRENT ROW (6 + 1 = 7 rows), whereas UNBOUNDED PRECEDING computes an all-time cumulative average.', id_text: 'Pada SQL window frame, rata-rata 7 hari memakai 6 PRECEDING AND CURRENT ROW (bukan 7 PRECEDING yang jadi 8 baris, dan bukan UNBOUNDED PRECEDING).', url: 'https://docs.aws.amazon.com/redshift/latest/dg/c_Window_functions.html' },
            { id: 'E323', en: 'QuickSight Direct Query sends live SQL to Redshift on every user click; import datasets into SPICE to offload Redshift during peak dashboard viewing.', id_text: 'QuickSight Direct Query tetap mengirim query live ke Redshift di tiap klik; impor dataset ke SPICE untuk membebaskan Redshift saat jam ramai.', url: 'https://docs.aws.amazon.com/quick/latest/userguide/spice.html' }
          ]
        },
        {
          c: '3.3',
          t: 'Memelihara dan memantau data pipelines',
          d: 'Ekstraksi & analisis log (CloudWatch Logs Insights, Athena, OpenSearch, EMR), Subscription Filters, CloudTrail, Managed Grafana, Automatic WLM, serta troubleshooting Glue & EMR.',
          p: [
            '<b>Logging, Monitoring &amp; Alerting</b>: kumpulkan metrik dan log di <b>Amazon CloudWatch Logs</b>. Untuk arsip kontinu near real-time ke S3 tanpa kode, pasang <b>CloudWatch Logs Subscription Filter -> Amazon Data Firehose -> S3</b>. Gabungkan observabilitas CloudWatch, Prometheus (EKS), dan OpenSearch di satu portal lewat <b>Amazon Managed Grafana</b>. Pantau keterlambatan konsumer Kinesis/Lambda dengan alarm CloudWatch pada metrik <b><code>IteratorAge</code></b> (<code>GetRecords.IteratorAgeMilliseconds</code>) menuju <b>Amazon SNS</b>.',
            '<b>Analisis Log &amp; Audit API</b>: gunakan <b>AWS CloudTrail</b> untuk melacak siapa memanggil API apa, kapan, dan dari IP mana (mis. siapa menghapus job Glue). Pilih alat analisis log sesuai tempat &amp; skala: <b>CloudWatch Logs Insights</b> (ad-hoc langsung di log group), <b>Amazon Athena</b> (log arsip terkompresi di S3), <b>Amazon OpenSearch Service</b> (full-text real-time), dan <b>Amazon EMR</b> (batch log skala petabyte).',
            '<b>Troubleshooting Glue, EMR &amp; Redshift WLM</b>: di <b>AWS Glue</b>, aktifkan <b>Spark UI</b> (event log S3), <b>Continuous Logging</b>, dan <b>Job Metrics</b> untuk mendiagnosis shuffle spill, jeda GC, dan executor OOM. Di cluster <b>EMR</b> sementara (transient), pasang <b>S3 Log URI</b> + persistent Application UI agar log YARN/stderr tersimpan sebelum EC2 mati, serta lindungi HDFS dengan primary/core On-Demand + task Spot. Di <b>Redshift</b>, aktifkan <b>Automatic WLM dengan query priorities</b> (mis. <code>HIGHEST</code> untuk BI eksekutif dan <code>LOW</code> untuk batch ETL) agar memori dan konkurensi dikelola dinamis tanpa ETL mencekik dashboard.'
          ],
          k: [
            ['interactive ad-hoc JSON queries directly over CloudWatch Log Groups', '-> CloudWatch Logs Insights'],
            ['stream CloudWatch Logs continuously to S3 in near real time', '-> Subscription Filter -> Amazon Data Firehose -> S3'],
            ['detect Kinesis / Lambda consumer lag > 60s', '-> CloudWatch Alarm pada IteratorAge (> 60.000 ms) -> SNS'],
            ['debug Spark shuffle spill, GC pauses & executor OOM in Glue', '-> AWS Glue Spark UI + Continuous Logging + Job Metrics'],
            ['preserve YARN/stderr logs on auto-terminating transient EMR', '-> EMR S3 Log URI + persistent Application UI'],
            ['prioritize executive BI queries over ETL dynamically in Redshift', '-> Automatic WLM dengan query priorities (HIGHEST vs LOW)'],
            ['unified managed observability across CloudWatch + Prometheus + OpenSearch', '-> Amazon Managed Grafana']
          ],
          s: ['Amazon CloudWatch', 'Amazon CloudWatch Logs', 'AWS CloudTrail', 'Amazon Athena', 'Amazon OpenSearch Service', 'Amazon EMR', 'AWS Glue', 'Amazon Managed Grafana', 'Amazon SNS', 'Amazon EventBridge', 'Amazon Redshift'],
          traps: [
            { id: 'E331', en: 'CloudWatch Metric Filters only extract numeric metrics from future log events; use CloudWatch Logs Insights for ad-hoc queries over historical log groups.', id_text: 'CloudWatch Metric Filters hanya mengubah log masa depan jadi metrik angka; pakai Logs Insights untuk query ad-hoc atas log yang sudah masuk.', url: 'https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/AnalyzingLogData.html' },
            { id: 'E332', en: 'IncomingBytes and PutRecord.Success monitor Kinesis producers, not consumer lag; consumer lag is measured by IteratorAge (milliseconds).', id_text: 'IncomingBytes dan PutRecord.Success hanya memantau produser Kinesis; keterlambatan konsumer diukur lewat IteratorAge (milidetik).', url: 'https://docs.aws.amazon.com/streams/latest/dev/monitoring-with-cloudwatch.html' },
            { id: 'E333', en: 'Manual WLM requires static memory allocation; Automatic WLM with query priorities dynamically manages memory/concurrency while favoring BI dashboards over ETL.', id_text: 'Manual WLM butuh alokasi memori statis; Automatic WLM dengan query priorities mengelola memori/konkurensi dinamis sekaligus memprioritaskan BI di atas ETL.', url: 'https://docs.aws.amazon.com/redshift/latest/dg/automatic-wlm.html' }
          ]
        },
        {
          c: '3.4',
          t: 'Menjaga kualitas data (Data Quality & Skew)',
          d: 'Validasi inline + karantina (Glue Data Quality DQDL), profil & aturan DataBrew, rekonsiliasi end-to-end, teknik sampling, serta mitigasi data skew Spark/Redshift.',
          p: [
            '<b>Pengecekan Kualitas Data Inline &amp; Karantina Baris Rusak</b>: jalankan <b>AWS Glue Data Quality</b> (aturan deklaratif <b>DQDL</b> seperti <code>IsComplete</code>, <code>IsUnique</code>, <code>ColumnValues</code>, <code>RowCount</code>) secara inline di dalam job Glue Spark atau pada Glue Data Catalog. Selain menggagalkan job saat ambang dilanggar, arahkan hasil evaluasi agar baris valid tetap masuk ke tabel terkurasi sementara baris gagal dipisahkan ke <b>prefix karantina S3</b> tanpa kehilangan data.',
            '<b>Profil Visual DataBrew &amp; Rekonsiliasi End-to-End</b>: gunakan <b>AWS Glue DataBrew Data Profile jobs</b> untuk ringkasan visual nilai hilang, duplikat, distribusi, korelasi, dan PII tanpa kode, ditambah <b>DataBrew Data Quality Rulesets</b>. Untuk memverifikasi tidak ada baris hilang antar sistem (mis. RDS -> S3 -> Redshift), tambahkan langkah <b>rekonsiliasi otomatis pasca-muat</b> yang membandingkan jumlah baris, null, dan total kontrol finansial (<code>SUM</code>) lalu mengirim alert SNS jika ada selisih.',
            '<b>Teknik Data Sampling</b>: pilih teknik sampling sesuai struktur data: <b>Random Sampling</b> (acak seragam), <b>Stratified Sampling</b> (membagi data ke strata dan mengambil sampel proporsional agar kelas minoritas langka seperti 0,4% fraud tetap terwakili persis), <b>Systematic Sampling</b> (tiap baris ke-<i>k</i>), dan <b>Reservoir Sampling</b> (algoritma satu kali lewat untuk menjaga sampel acak seragam berukuran tetap <i>k</i> dari stream tak terbatas yang panjangnya tidak diketahui).',
            '<b>Mekanisme Mengatasi Data Skew</b>: bila 199 dari 200 task Spark selesai dalam 30 detik sementara 1 task straggler macet/OOM karena satu nilai join key dominan, aktifkan <b>Spark Adaptive Query Execution (AQE) skew join optimization</b> dan/atau terapkan <b>key salting</b> (serta broadcast join bila salah satu tabel kecil). Di Redshift (cek <code>SVV_TABLE_INFO</code>), perbaiki slice disk penuh 95% dengan mengganti DISTKEY kardinalitas rendah ke <b>DISTKEY berkardinalitas tinggi atau <code>DISTSTYLE EVEN/AUTO</code></b>.'
          ],
          k: [
            ['inline uniqueness/range validation + isolate bad rows without data loss', '-> AWS Glue Data Quality (DQDL) + split failing rows ke prefix karantina S3'],
            ['no-code visual profiling (nulls, duplicates, correlations) & rulesets', '-> AWS Glue DataBrew Data Profile jobs + Data Quality Rulesets'],
            ['verify zero missing rows between RDS and Redshift after batch load', '-> rekonsiliasi otomatis row count + null + SUM kontrol -> alert SNS'],
            ['keep exact 0.4% fraud minority proportions in 1% sample', '-> Stratified Sampling'],
            ['uniform fixed-size k sample from unknown-length live stream', '-> Reservoir Sampling'],
            ['1 Spark straggler task OOM from dominant join key', '-> Spark AQE skew join optimization + key salting'],
            ['Redshift slice #3 at 95% disk while other slices < 20%', '-> ganti DISTKEY kardinalitas rendah ke DISTKEY merata / DISTSTYLE EVEN']
          ],
          s: ['AWS Glue', 'AWS Glue Data Quality', 'AWS Glue DataBrew', 'Amazon EMR', 'Amazon Redshift', 'Amazon EventBridge', 'Amazon SNS'],
          traps: [
            { id: 'E341', en: 'Stratified sampling preserves rare subgroup proportions in static datasets; Reservoir sampling maintains a fixed-size uniform sample in a single pass over an unknown-length stream.', id_text: 'Stratified sampling menjaga proporsi kelas minoritas di dataset statis; Reservoir sampling menjaga sampel seragam ukuran tetap k dari stream tak terbatas.', url: 'https://docs.aws.amazon.com/sagemaker/latest/dg/canvas-transform.html' },
            { id: 'E342', en: 'Adding a Redshift sort key or enabling Concurrency Scaling never fixes uneven slice storage skew; you must change the low-cardinality DISTKEY.', id_text: 'Menambah sort key atau Concurrency Scaling tidak memperbaiki slice storage skew di Redshift; yang wajib diubah adalah DISTKEY berkardinalitas rendah.', url: 'https://docs.aws.amazon.com/redshift/latest/dg/r_SVV_TABLE_INFO.html' }
          ]
        }
      ]
    },
    {
      id: 'dea-d4',
      n: 4,
      name: 'Data Security and Governance',
      idn: 'Keamanan & Tata Kelola Data',
      weight: '18%',
      one: 'Kunci autentikasi & otorisasi (IAM, Secrets Manager, S3 Access Points, PrivateLink overlapping CIDR, Lake Formation, Redshift RBAC), enkripsi/masking (Macie vs Glue PII), audit CloudTrail + Athena, serta kedaulatan data.',
      to: 'Temuan audit, PII, dan aturan tata kelola dari sini kembali memicu perbaikan masking, enkripsi, dan jalur ingest di Domain 1.',
      intro: 'Domain keempat (18%) menjaga agar data lake, warehouse, dan pipeline patuh regulasi dan bebas kebocoran: mulai dari autentikasi jaringan/PrivateLink/IAM/Secrets Manager, otorisasi granular Lake Formation (LF-Tags) & Redshift RBAC, enkripsi customer managed KMS key lintas akun & masking PII, log audit CloudTrail ke S3 + Athena, sampai data sovereignty dan SageMaker Catalog.',
      from: '<b>Domain 3:</b> seluruh log operasional, hasil profil DataBrew, dan aset analitik Athena/QuickSight/Redshift harus dikunci izin, enkripsi, dan jejak auditnya di sini.',
      next: '<b>↺ Kembali ke Domain 1:</b> saat Macie menemukan PII baru atau AWS Config/CloudTrail mendeteksi celah kepatuhan, aturan masking, enkripsi KMS, dan kebijakan ingest langsung diperketat dari awal pipeline.',
      flows: [
        {
          t: 'Lapisan keamanan data end-to-end di AWS',
          s: [
            ['Jaringan & Auth', 'VPC Security Groups · PrivateLink (CIDR boleh sama) · S3 Access Points · IAM Roles · Secrets Manager'],
            ['Otorisasi Data', 'Lake Formation (kolom/baris/sel + LF-Tags) · Redshift RBAC · IAM ABAC'],
            ['Enkripsi & Masking', 'Customer managed KMS key (Key Policy + IAM) · TLS · Redshift Dynamic Masking · Glue Detect PII'],
            ['Audit & Privasi', 'CloudTrail Org Trail -> S3 + Athena · CloudWatch Logs · AWS Config · Macie · SCP Region Guardrail']
          ],
          lp: '<b>Dua jebakan klasik ujian:</b> (1) KMS lintas akun <b>WAJIB</b> izin di <b>KMS Key Policy</b> pemilik kunci DAN <b>IAM Policy</b> pemanggil; (2) <b>Macie menemukan PII tetapi TIDAK menyensor/masking</b> (pakai Glue Detect PII / DataBrew).'
        },
        {
          t: 'Tata kelola data modern: Producer -> Catalog -> Consumer',
          s: [
            ['Producer Domain', 'Simpan data terenkripsi di S3 / Redshift · deteksi PII (Macie) & masking (Glue PII)'],
            ['SageMaker Unified Studio', 'Atur Domain, Domain Units & Projects · terbitkan aset ke SageMaker Catalog'],
            ['Governance Layer', 'Lake Formation LF-Tags + cross-account RAM · Redshift Data Sharing (zero copy)'],
            ['Consumer & Audit', 'Akses least-privilege via Athena/QuickSight/Redshift · diaudit CloudTrail + Config']
          ],
          lp: '<b>Cegah replikasi ke Region terlarang:</b> pasang <b>AWS Organizations SCP</b> (<code>aws:RequestedRegion</code>) DAN blokir aturan replikasi S3 serta salinan lintas Region AWS Backup.'
        }
      ],
      tasks: [
        {
          c: '4.1',
          t: 'Menerapkan mekanisme autentikasi',
          d: 'VPC Security Groups, IAM roles, rotasi Secrets Manager, S3 Access Points, PrivateLink (termasuk overlapping CIDR), managed vs unmanaged, serta SageMaker Unified Studio.',
          p: [
            '<b>Keamanan Jaringan, S3 Access Points &amp; AWS PrivateLink</b>: perbarui <b>VPC Security Groups</b> (sertakan <i>self-referencing rule</i> untuk cluster worker Glue). Pecah S3 bucket policy raksasa yang mendekati batas 20 KB untuk banyak tim memakai <b>Amazon S3 Access Points</b> (masing-masing dengan policy IAM &amp; pembatasan VPC sendiri). Untuk akses privat ke Secrets Manager, CloudWatch, Glue, atau layanan API lintas akun <b>meski CIDR VPC bertabrakan (overlapping CIDR)</b>, gunakan <b>AWS PrivateLink</b> (NLB Endpoint Service + Interface VPC Endpoint + VPC Endpoint Policy); ingat VPC Peering melarang CIDR yang sama.',
            '<b>Manajemen &amp; Rotasi Kredensial</b>: simpan password RDS, Aurora, Redshift, dan DocumentDB secara terenkripsi di <b>AWS Secrets Manager</b> dengan <b>rotasi otomatis</b> (mendukung <i>managed rotation</i> tanpa fungsi Lambda untuk layanan yang didukung, atau rotasi berbasis Lambda memakai strategi <i>single-user</i> maupun <i>alternating-users</i> untuk zero downtime).',
            '<b>Managed vs Unmanaged &amp; SageMaker Unified Studio</b>: pada <b>managed services</b> (MSK Serverless, Glue, Redshift Serverless), AWS mengelola patching OS, engine, HA, dan scaling, sedangkan pelanggan selalu bertanggung jawab atas izin IAM/ACL dan keamanan data. Di <b>Amazon SageMaker Unified Studio</b>, strukturkan tata kelola secara hierarkis lewat <b>Domain -> Domain Units -> Projects</b>.'
          ],
          k: [
            ['20 teams hitting S3 bucket policy 20 KB limit', '-> Amazon S3 Access Points (policy & VPC khusus per tim)'],
            ['private cross-account API access with overlapping VPC CIDRs', '-> AWS PrivateLink (NLB Endpoint Service + Interface Endpoint)'],
            ['private VPC access to Secrets Manager/CloudWatch without IGW', '-> Interface VPC Endpoints (PrivateLink) + VPC Endpoint Policy'],
            ['encrypted DB credentials with built-in automatic 30-day rotation', '-> AWS Secrets Manager'],
            ['departmental governance & team workspaces in Unified Studio', '-> Domain -> Domain Units -> Projects']
          ],
          s: ['AWS IAM', 'Amazon VPC', 'AWS Secrets Manager', 'Amazon S3', 'Amazon S3 Access Points', 'AWS PrivateLink', 'AWS Lambda', 'Amazon API Gateway', 'Amazon SageMaker Unified Studio'],
          traps: [
            { id: 'E411', en: 'Gateway VPC Endpoints exist only for S3 and DynamoDB; private access to Secrets Manager, CloudWatch, Glue, or overlapping-CIDR partner APIs requires Interface Endpoints (AWS PrivateLink).', id_text: 'Gateway VPC Endpoint hanya untuk S3 dan DynamoDB; akses privat ke Secrets Manager, CloudWatch, Glue, atau API lintas VPC dengan CIDR bertabrakan wajib pakai Interface Endpoint (PrivateLink).', url: 'https://docs.aws.amazon.com/vpc/latest/privatelink/what-is-privatelink.html' },
            { id: 'E412', en: 'In Secrets Manager, managed rotation works without a Lambda function for supported AWS services, while alternating-users is a Lambda-based rotation strategy.', id_text: 'Di Secrets Manager, managed rotation berjalan tanpa fungsi Lambda untuk layanan yang didukung, sedangkan alternating-users adalah strategi rotasi berbasis Lambda.', url: 'https://docs.aws.amazon.com/secretsmanager/latest/userguide/rotate-secrets_managed.html' }
          ]
        },
        {
          c: '4.2',
          t: 'Menerapkan mekanisme otorisasi',
          d: 'Custom IAM policies (least privilege), Secrets Manager vs Parameter Store, Redshift RBAC, AWS Lake Formation (kolom/baris/sel, LF-Tags, cross-account RAM), serta RBAC/TBAC/ABAC.',
          p: [
            '<b>Custom IAM Policies &amp; Secrets Storage</b>: susun <b>custom IAM policy</b> sesuai <i>least privilege</i> (Explicit Deny selalu menang). Pilih <b>AWS Secrets Manager</b> bila butuh rotasi otomatis bawaan, dan pilih <b>AWS Systems Manager Parameter Store (Standard tier, SecureString terenkripsi KMS)</b> untuk konfigurasi statis atau token API eksternal tanpa rotasi otomatis dengan biaya penyimpanan nol.',
            '<b>Otorisasi Database (Redshift RBAC) &amp; AWS Lake Formation</b>: di Redshift, berikan <code>GRANT</code>/<code>REVOKE</code> ke <b>database roles (Redshift RBAC)</b> bukan ke tiap user satu per satu. Di data lake S3, kelola izin <b>kolom, baris, dan sel</b> lintas Athena, Redshift Spectrum, EMR, dan Glue dari satu tempat memakai <b>AWS Lake Formation</b> (berbagi lintas akun lewat <b>AWS RAM</b> + resource link). Untuk ribuan tabel dan puluhan tim, beralih dari named-resource grants ke <b>Lake Formation Tag-Based Access Control (LF-TBAC)</b> memakai <b>LF-Tags</b>.',
            '<b>RBAC vs TBAC vs ABAC</b>: <b>RBAC</b> memetakan izin ke peran/grup tetap (mis. Redshift roles); <b>TBAC</b> (Lake Formation LF-Tags) menskalakan ribuan tabel data lake berdasarkan tag klasifikasi; <b>ABAC</b> di IAM membandingkan <code>aws:PrincipalTag</code> dengan <code>aws:ResourceTag</code> agar satu policy IAM otomatis melayani proyek baru tanpa diedit.'
          ],
          k: [
            ['column/row/cell permissions across Athena, Spectrum & EMR', '-> AWS Lake Formation (+ cross-account via AWS RAM)'],
            ['scale Lake Formation across 4,000 tables without per-table grants', '-> Lake Formation LF-Tags (LF-TBAC)'],
            ['one IAM policy auto-matching engineer tag to project resource tag', '-> IAM ABAC (aws:PrincipalTag = aws:ResourceTag)'],
            ['manage 150 Redshift analysts cleanly across departments', '-> Redshift RBAC (GRANT to database roles)'],
            ['lowest-cost encrypted static config/token with no rotation', '-> SSM Parameter Store Standard (SecureString)']
          ],
          s: ['AWS Lake Formation', 'AWS IAM', 'AWS Secrets Manager', 'AWS Systems Manager', 'Amazon Redshift', 'Amazon Athena', 'Amazon EMR', 'Amazon S3'],
          traps: [
            { id: 'E421', en: 'When an SSE-KMS encrypted table is shared through Lake Formation, the IAM role that registered the S3 location needs access to the KMS key. The analysts in the other account do not.', id_text: 'Saat tabel terenkripsi SSE-KMS dibagikan lewat Lake Formation, yang butuh izin KMS key adalah IAM role pendaftar lokasi S3, bukan analis di akun lain. Izin kms:Decrypt lintas akun baru wajib kalau analis membaca S3 langsung.', url: 'https://docs.aws.amazon.com/lake-formation/latest/dg/register-encrypted.html' },
            { id: 'E422', en: 'SSM Parameter Store Standard tier encrypts SecureString with KMS at no storage fee, but it lacks built-in automatic database password rotation (use Secrets Manager for that).', id_text: 'SSM Parameter Store Standard gratis simpan SecureString terenkripsi KMS, tetapi tidak punya rotasi password DB otomatis bawaan (pakai Secrets Manager).', url: 'https://docs.aws.amazon.com/systems-manager/latest/userguide/systems-manager-parameter-store.html' }
          ]
        },
        {
          c: '4.3',
          t: 'Memastikan enkripsi dan masking data',
          d: 'Data masking (Redshift Dynamic Data Masking, Glue Detect PII, DataBrew), perbedaan Macie vs masking, customer managed KMS key lintas akun, serta in transit & before transit.',
          p: [
            '<b>Data Masking &amp; Anonimisasi (Beda Macie vs Masking!)</b>: ingat aturan penting ujian: <b>Amazon Macie hanya MENEMUKAN dan mengklasifikasikan PII di S3, TIDAK menyamarkan atau menyensor isi file</b>. Untuk menyamarkan kolom sensitif di Redshift secara dinamis per role tanpa menggandakan tabel, gunakan <b>Amazon Redshift Dynamic Data Masking</b> (<code>CREATE MASKING POLICY</code>). Untuk mendeteksi dan menyensor/hash PII langsung di pipeline ETL sebelum menulis Parquet, gunakan transformasi <b>AWS Glue Detect PII</b> (<code>DetectSensitiveData</code>) atau <b>AWS Glue DataBrew PII masking recipes</b>.',
            '<b>Enkripsi At Rest &amp; Lintas Akun (Customer Managed KMS Key)</b>: enkripsi penyimpanan dengan <b>customer managed AWS KMS key</b> (aktifkan <b>S3 Bucket Keys</b> untuk menekan biaya request KMS; catatan: bucket S3 baru secara default memblokir SSE-C). Enkripsi output S3, job bookmarks, dan log CloudWatch Glue secara terpusat memakai <b>AWS Glue Security Configuration</b>. Untuk dekripsi SSE-KMS lintas akun (Akun B membaca data Akun A), izin <b>WAJIB ada di DUA sisi</b>: <b>KMS Key Policy</b> di Akun A DAN <b>IAM Policy</b> di Akun B.',
            '<b>Enkripsi In Transit &amp; Before Transit</b>: wajibkan HTTPS/TLS di bucket S3 dengan Explicit Deny saat <code>aws:SecureTransport</code> bernilai <code>false</code>. Bila regulasi mewajibkan enkripsi <b>sebelum data meninggalkan aplikasi klien/on-premises</b> (<i>before transit</i>), terapkan <b>Client-Side Encryption</b> (Amazon S3 Client-Side Encryption / AWS Encryption SDK).'
          ],
          k: [
            ['Macie found PII in S3, now redact/mask before curated Parquet', '-> AWS Glue Detect PII transform atau Glue DataBrew (Macie tidak mengubah isi objek)'],
            ['mask Redshift credit_card dynamically per role without copying tables', '-> Amazon Redshift Dynamic Data Masking'],
            ['cross-account AccessDenied on SSE-KMS S3 objects despite IAM policy', '-> tambah izin kms:Decrypt di KMS Key Policy akun pemilik kunci'],
            ['reject unencrypted HTTP requests to S3 even if IAM allows', '-> S3 Bucket Policy Explicit Deny aws:SecureTransport = false'],
            ['encrypt files before leaving client app + encrypt Glue bookmarks & logs', '-> Client-Side Encryption + AWS Glue Security Configuration']
          ],
          s: ['AWS KMS', 'Amazon Redshift', 'AWS Glue', 'AWS Glue DataBrew', 'Amazon S3', 'AWS Lake Formation', 'Amazon Macie'],
          traps: [
            { id: 'E431', en: 'Amazon Macie discovers and classifies PII in S3 buckets, but it never modifies, masks, or redacts object contents; pair it with AWS Glue Detect PII or Glue DataBrew for redaction.', id_text: 'Amazon Macie hanya menemukan dan mengklasifikasikan PII di S3, tidak pernah menyensor atau mengubah isi objek; masking wajib dilakukan lewat AWS Glue Detect PII atau Glue DataBrew.', url: 'https://docs.aws.amazon.com/glue/latest/dg/detect-PII.html' },
            { id: 'E432', en: 'SSE-KMS only encrypts objects at rest; it does not block unencrypted HTTP requests in transit. Always add an S3 bucket policy Explicit Deny when aws:SecureTransport is false.', id_text: 'SSE-KMS hanya mengenkripsi data at rest dan tidak memblokir request HTTP tanpa TLS; wajib tambah Explicit Deny aws:SecureTransport = false di bucket policy.', url: 'https://docs.aws.amazon.com/AmazonS3/latest/userguide/security-best-practices.html' },
            { id: 'E433', en: 'Cross-account KMS decryption always requires permissions in both the key owner account’s KMS Key Policy and the caller account’s IAM Policy.', id_text: 'Dekripsi KMS lintas akun selalu wajib izin di kedua sisi: KMS Key Policy akun pemilik kunci DAN IAM Policy akun pemanggil.', url: 'https://docs.aws.amazon.com/kms/latest/developerguide/key-policy-modifying-external-accounts.html' }
          ]
        },
        {
          c: '4.4',
          t: 'Menyiapkan log untuk kebutuhan audit',
          d: 'CloudTrail (Organization Trail -> S3 + Athena, Data Events, Log File Integrity Validation), status CloudTrail Lake, CloudWatch Logs KMS/retention lintas akun, serta analisis skala petabyte.',
          p: [
            '<b>Audit Panggilan API (CloudTrail Organization Trail + Athena)</b>: aktifkan <b>AWS CloudTrail organization trail</b> yang mengirim seluruh log API dari semua akun anggota ke satu bucket Amazon S3 terpusat, lalu jalankan query SQL ad-hoc bayar-per-scan memakai <b>Amazon Athena</b>. Untuk mengaudit siapa mengunduh atau mengunggah file sensitif (<code>s3:GetObject</code>/<code>s3:PutObject</code>), aktifkan <b>CloudTrail Data Events untuk Amazon S3</b>. Untuk bukti kriptografis bahwa file log tidak pernah diubah atau dihapus diam-diam, aktifkan <b>CloudTrail Log File Integrity Validation</b> (hash SHA-256 dan file digest bertanda tangan RSA). <i>Catatan lifecycle:</i> panduan ujian menyebut <b>AWS CloudTrail Lake</b> di skill 4.4.3 sebagai audit store SQL terkelola, tetapi layanan ini kini <b>ditutup untuk pelanggan baru</b>; untuk desain baru gunakan organization trail ke S3 + Athena.',
            '<b>Log Aplikasi Terpusat (CloudWatch Logs)</b>: enkripsi tiap CloudWatch Log Group dengan <b>customer managed KMS key</b>, atur <b>retention policy</b> (mis. 365 hari) agar patuh regulasi, dan alirkan log dari banyak akun workload ke akun Security Audit memakai <b>cross-account CloudWatch Logs Subscription Filters</b>.',
            '<b>Skala Analisis Log Audit</b>: <b>CloudWatch Logs Insights</b> (query ad-hoc langsung di log group), <b>Amazon Athena</b> (SQL hemat atas log arsip S3), <b>Amazon OpenSearch Service</b> (full-text real-time &amp; dashboard SIEM), serta <b>Amazon EMR</b> (Spark transient + Spot task nodes untuk parsing dan join log batch skala petabyte).'
          ],
          k: [
            ['centralized multi-account CloudTrail SQL audits for new org', '-> CloudTrail organization trail ke S3 + Amazon Athena (CloudTrail Lake ditutup bagi pelanggan baru)'],
            ['audit every object-level s3:GetObject and s3:PutObject call', '-> AWS CloudTrail Data Events untuk Amazon S3'],
            ['mathematically prove CloudTrail S3 logs were never tampered with', '-> CloudTrail Log File Integrity Validation (SHA-256 + RSA digest)'],
            ['centralize encrypted CloudWatch Logs across 20 accounts with 365d retention', '-> customer managed KMS key + 365d retention + cross-account Subscription Filters'],
            ['distributed regex parsing & cross-log joins over 2 PB/month in S3', '-> Amazon EMR (transient Spark + Spot task nodes)']
          ],
          s: ['AWS CloudTrail', 'AWS CloudTrail Lake', 'Amazon CloudWatch Logs', 'Amazon Athena', 'Amazon OpenSearch Service', 'Amazon EMR', 'Amazon Data Firehose'],
          traps: [
            { id: 'E441', en: 'AWS CloudTrail Lake appears in exam guide skill 4.4.3 as a concept, but it is closed to new customers; teach and build new centralized SQL audit architectures with an organization trail in S3 queried by Athena.', id_text: 'AWS CloudTrail Lake masih tercantum sebagai konsep di panduan ujian (4.4.3), tetapi sudah ditutup bagi pelanggan baru; untuk desain baru pakai organization trail ke S3 + Athena.', url: 'https://docs.aws.amazon.com/awscloudtrail/latest/userguide/creating-trail-organization.html' },
            { id: 'E442', en: 'CloudTrail Management Events do not log individual s3:GetObject or s3:PutObject calls; you must enable CloudTrail Data Events explicitly on the regulated bucket.', id_text: 'CloudTrail Management Events tidak mencatat s3:GetObject atau s3:PutObject per objek; wajib mengaktifkan CloudTrail Data Events pada bucket terkait.', url: 'https://docs.aws.amazon.com/awscloudtrail/latest/userguide/logging-data-events-with-cloudtrail.html' },
            { id: 'E443', en: 'A Multi-Region Trail captures events everywhere, but only CloudTrail Log File Integrity Validation creates signed SHA-256 digest files to prove logs were never altered or deleted.', id_text: 'Multi-Region Trail hanya merekam event di semua Region; bukti matematis bahwa file log tidak pernah diubah/dihapus hanya dari Log File Integrity Validation.', url: 'https://docs.aws.amazon.com/awscloudtrail/latest/userguide/cloudtrail-log-file-validation-intro.html' }
          ]
        },
        {
          c: '4.5',
          t: 'Memahami privasi data dan tata kelola (Governance)',
          d: 'Redshift Data Sharing, deteksi PII Macie + Lake Formation, cegah replikasi & backup ke Region terlarang (SCP + data sovereignty), AWS Config, serta SageMaker Catalog projects.',
          p: [
            '<b>Data Sharing Tanpa Salin &amp; Data Mesh</b>: bagikan tabel Redshift live lintas cluster, workgroup Serverless, atau akun AWS dengan isolasi compute penuh dan <b>nol penyalinan data</b> memakai <b>Amazon Redshift Data Sharing</b> (<code>CREATE DATASHARE</code> + <code>GRANT USAGE</code>). Untuk pola <i>federated data mesh</i> lintas S3 dan Redshift dengan penemuan aset, pengajuan alasan bisnis, persetujuan pemilik data, dan pemberian grant otomatis Lake Formation/Redshift, gunakan <b>Amazon SageMaker Catalog projects</b>.',
            '<b>Deteksi PII Otomatis (Macie + Lake Formation)</b>: jalankan discovery job <b>Amazon Macie</b> di bucket landing S3 untuk mendeteksi PII tak terduga (KTP/SSN, kartu kredit, rekening bank), lalu rutekan temuan lewat <b>EventBridge -> Lambda/Step Functions</b> untuk memberi alert, mengkarantina file, atau memperketat izin/LF-Tags <b>AWS Lake Formation</b>.',
            '<b>Data Sovereignty &amp; Cegah Backup/Replikasi ke Region Terlarang</b>: untuk menegakkan residensi data secara preventif di seluruh member account AWS Organizations, gabungkan <b>Service Control Policy (SCP)</b> dengan explicit Deny berkondisi <code>aws:RequestedRegion</code> di luar Region resmi DAN pembatasan tegas pada <b>salinan lintas Region AWS Backup</b> serta <b>aturan replikasi S3</b> (<code>s3:PutReplicationConfiguration</code>) agar data tidak keluar dari Region yang diizinkan.',
            '<b>Audit Perubahan Konfigurasi (AWS Config)</b>: pantau linimasa historis perubahan konfigurasi S3, Redshift, KMS, dan IAM serta deteksi drift kepatuhan otomatis (mis. bucket mendadak publik atau enkripsi mati) menggunakan <b>AWS Config</b> dan <b>AWS Config Rules</b>.'
          ],
          k: [
            ['instant live cross-account Redshift sharing with zero copy & isolated compute', '-> Amazon Redshift Data Sharing'],
            ['auto-discover unexpected PII in S3 and tighten Lake Formation permissions', '-> Amazon Macie + EventBridge + Lambda/Lake Formation'],
            ['prevent creating resources, backups, or S3 copies outside EU Regions', '-> Organizations SCP (aws:RequestedRegion) + blokir cross-Region Backup/S3 replication'],
            ['6-month configuration change timeline & compliance drift alerts', '-> AWS Config + AWS Config Rules'],
            ['federated data mesh discovery, owner approval & auto Lake Formation/Redshift grants', '-> Amazon SageMaker Catalog projects']
          ],
          s: ['Amazon Redshift', 'Amazon Macie', 'AWS Lake Formation', 'AWS Config', 'Amazon SageMaker Catalog', 'Amazon SageMaker Unified Studio', 'AWS Organizations', 'AWS Backup'],
          traps: [
            { id: 'E451', en: 'AWS Config rules are detective (alerting after a violation occurs), whereas an Organizations SCP with aws:RequestedRegion plus replication/backup restrictions enforces data sovereignty preventively.', id_text: 'AWS Config bersifat detektif (baru melapor setelah melanggar); penegakan preventif data sovereignty wajib memakai Organizations SCP (aws:RequestedRegion) plus larangan salinan backup/replikasi lintas Region.', url: 'https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_policies_scps_examples.html' },
            { id: 'E452', en: 'CloudTrail Event history keeps only 90 days of API logs; a 6-month resource configuration timeline and continuous compliance drift evaluation require AWS Config.', id_text: 'CloudTrail Event history hanya menyimpan 90 hari log API; linimasa perubahan konfigurasi 6 bulan dan cek kepatuhan kontinu memerlukan AWS Config.', url: 'https://docs.aws.amazon.com/config/latest/developerguide/WhatIsConfig.html' }
          ]
        }
      ]
    }
  ],
  services: [
    ['Analytics & streaming'],
    ['Amazon Kinesis Data Streams', 'Streaming real-time sub-detik: 1 shard provisioned = 1 MB/s atau 1.000 rec/dtk tulis & 2 MB/s baca bersama, ukuran 1 record hingga 10 MiB; mode Provisioned, On-Demand Standard & On-Demand Advantage; retensi replay 24 jam-365 hari; Enhanced Fan-Out 20 konsumer (50 di Advantage)', 'real-time streaming, 10 MiB record, shards, On-Demand Advantage, replay 365 days, Enhanced Fan-Out', '1, 2'],
    ['Amazon Data Firehose', 'Pengiriman streaming near real-time serverless (dulu Amazon Kinesis Data Firehose, batas 1.000 KiB/record): buffering ukuran/interval, transform Lambda, konversi Parquet/ORC via Glue Catalog, Dynamic Partitioning ke S3/Redshift/OpenSearch/HTTP (tujuan Snowflake sedang sunset)', 'near real-time serverless delivery, 1000 KiB limit, convert to Parquet/ORC, Dynamic Partitioning', '1, 4'],
    ['Amazon Managed Service for Apache Flink', 'Pemrosesan streaming stateful real-time (menggantikan Kinesis Data Analytics): agregasi windowing, stream-to-stream joins, dan checkpointing tahan gangguan', 'stateful stream processing, windowed aggregation, stream joins, Flink', '1'],
    ['Amazon Kinesis Data Analytics for SQL', 'Mesin SQL streaming lama yang sudah dihentikan penuh oleh AWS; gunakan Amazon Managed Service for Apache Flink.', 'legacy SQL streaming, full shutdown, replaced by Managed Service for Apache Flink', '1', { status: { type: 'shutdown', date: '2026-01-27', note: { en: 'Shut down; use Managed Service for Apache Flink.', id: 'Sudah ditutup penuh; gunakan Managed Service for Apache Flink.' }, url: 'https://docs.aws.amazon.com/general/latest/gr/full_shutdown_services.html' } }],
    ['Amazon MSK (Managed Streaming for Apache Kafka)', 'Cluster Apache Kafka terkelola penuh termasuk MSK Serverless (skala otomatis tanpa atur broker) dan MSK Connect', 'managed Apache Kafka, MSK Serverless, MSK Connect, existing Kafka apps', '1, 2'],
    ['AWS Glue', 'ETL serverless berbasis Spark/Python Shell + Data Catalog, Crawlers (incremental & custom classifiers), Job Bookmarks, push_down_predicate, DynamicFrame, Workflows, Auto Scaling, Flex execution (G.1X & G.2X), Detect PII, dan Security Configuration (Glue 0.9/1.0/2.0 sudah EOL)', 'serverless ETL, Data Catalog, Crawlers, Job Bookmarks, Flex G.1X G.2X, Detect PII', '1, 2, 3, 4'],
    ['AWS Glue for Ray', 'Runtime Ray pada AWS Glue yang tidak lagi menerima pelanggan baru.', 'Glue Ray jobs, closed to new customers', '1', { status: { type: 'maintenance', note: { en: 'Closed to new customers.', id: 'Tidak menerima pelanggan baru.' }, url: 'https://docs.aws.amazon.com/general/latest/gr/maintenance_services.html' } }],
    ['AWS Glue Data Quality', 'Validasi kualitas data otomatis berbasis aturan DQDL (IsComplete, IsUnique, ColumnValues) inline di Glue ETL (dengan karantina baris gagal) dan pada tabel Glue Data Catalog', 'DQDL rules, inline data quality checks, quarantine bad rows', '3'],
    ['AWS Glue Schema Registry', 'Repositori terpusat untuk memvalidasi dan menegakkan kompatibilitas evolusi skema (Avro/JSON/Protobuf) secara otomatis pada pipeline streaming Kinesis dan MSK', 'streaming schema validation, BACKWARD compatibility, Avro/JSON registry', '2'],
    ['AWS Glue DataBrew', 'Persiapan dan pembersihan data visual tanpa kode (250+ recipes), Data Profile jobs (statistik/konsistensi/PII), PII masking recipes, dan Data Quality Rulesets', 'no-code data prep, visual recipes, data profiling, PII masking, DQ rulesets', '3, 4'],
    ['Amazon EMR', 'Platform big data terkelola untuk Apache Spark, Hadoop, Hive, HBase, dan Presto/Trino (EC2, EMR on EKS, EMR Serverless); primary & core nodes (HDFS) pada On-Demand/RI, task nodes pada Spot Instances, S3 Log URI & EMRFS', 'managed Spark/Hadoop, primary core task nodes, EMR on EKS, EMR Serverless, Spot task nodes', '1, 2, 3, 4'],
    ['Amazon Athena', 'Query SQL serverless langsung ke S3 (bayar per TB dipindai; optimalkan dengan Parquet/ORC + partisi + kompresi); CTAS, Workgroups per-query limit, Partition Projection, Federated Query, Iceberg, dan Athena for Apache Spark (v3 console / Spark 3.5 Unified Studio)', 'serverless SQL on S3, CTAS, Partition Projection, Workgroups, Federated Query, Athena Spark', '2, 3, 4'],
    ['AWS Lake Formation', 'Tata kelola & keamanan data lake terpusat untuk S3, Athena, Redshift Spectrum, EMR, dan Glue: izin DB/tabel/kolom/baris/sel, LF-Tags (LF-TBAC), dan cross-account sharing via AWS RAM', 'fine-grained column/row/cell permissions, LF-Tags, cross-account data lake', '2, 4'],
    ['Governed Tables in AWS Lake Formation', 'Fitur tabel transaksional lama Lake Formation yang sudah dihentikan penuh; gunakan Apache Iceberg atau Amazon S3 Tables.', 'legacy Governed Tables, full shutdown, use Apache Iceberg or S3 Tables', '2', { status: { type: 'shutdown', date: '2024-12-31', note: { en: 'Shut down; use Apache Iceberg or Amazon S3 Tables.', id: 'Sudah ditutup penuh; gunakan Apache Iceberg atau Amazon S3 Tables.' }, url: 'https://docs.aws.amazon.com/general/latest/gr/full_shutdown_services.html' } }],
    ['Amazon OpenSearch Service', 'Mesin pencarian full-text, fuzzy matching, analitik log operasional near real-time, pencarian vektor k-NN aktif, dan OpenSearch Dashboards', 'full-text search, real-time log analytics, k-NN vector search, Dashboards', '2, 3, 4'],
    ['Amazon QuickSight', 'Layanan BI & dashboard serverless (kini bagian dari AWS Quick sebagai Quick Sight) dengan mesin in-memory SPICE untuk filter sub-detik dan offload Redshift', 'serverless BI dashboards, SPICE in-memory, QuickSight, AWS Quick', '3'],
    ['Amazon SageMaker AI', 'Platform lengkap membangun, melatih, dan men-deploy model ML/LLM kustom (catatan: fitur lama seperti Clarify, Model Monitor, Ground Truth, dan Debugger kini ditutup bagi pelanggan baru)', 'custom ML/LLM endpoints, model training & inference, SageMaker AI', '1, 3'],

    ['SageMaker lakehouse, data & governance tools'],
    ['Amazon SageMaker Lakehouse Architecture', 'Arsitektur lakehouse terbuka yang menyatukan data lake Amazon S3 dan data warehouse Amazon Redshift dengan kompatibilitas Apache Iceberg dan tata kelola terpusat', 'unified S3 and Redshift lakehouse, Apache Iceberg open APIs', '2'],
    ['Amazon SageMaker Unified Studio', 'Ruang kerja terpadu untuk data, analitik, SQL, notebooks, ETL, dan AI yang terorganisasi dalam hierarki Domain, Domain Units, dan Projects', 'unified data & AI workspace, Domain, Domain Units, Projects', '3, 4'],
    ['Amazon SageMaker Catalog', 'Katalog data bisnis di dalam SageMaker Unified Studio (berbasis Amazon DataZone) untuk glosarium bisnis, penemuan aset, lineage, dan persetujuan langganan proyek', 'business data catalog, DataZone, publish/subscribe data products, glossary', '2, 4'],
    ['Amazon SageMaker ML Lineage Tracking', 'Melacak asal-usul (lineage) dataset S3, job preprocessing, hyperparameter, training, dan artefak model ML secara end-to-end untuk audit', 'ML data & model lineage, dataset provenance, experiment traceability', '2'],
    ['Amazon SageMaker Data Wrangler', 'Alat visual (bagian dari SageMaker Canvas) untuk membersihkan, memverifikasi, menganalisis class imbalance/bias/outlier, dan mengekspor fitur ke SageMaker Pipelines', 'visual ML data prep, SageMaker Canvas, outlier/bias/imbalance analysis', '3'],

    ['Application integration & orchestration'],
    ['AWS Step Functions', 'Orkestrasi workflow serverless lintas layanan AWS: Standard Workflows (<=1 thn, exactly-once), Express Workflows (<=5 mnt, async at-least-once / sync at-most-once), dan Distributed Map (hingga 10.000 paralel atas jutaan objek S3)', 'serverless ETL orchestration, Standard vs Express, Distributed Map, Retry/Catch', '1, 3'],
    ['Amazon MWAA (Managed Workflows for Apache Airflow)', 'Apache Airflow terkelola penuh dengan file Python DAG di Amazon S3 dan log terpisah (DAG processing, Scheduler, Worker, Task) di CloudWatch Logs', 'managed Apache Airflow, Python DAGs in S3, MWAA CloudWatch Logs', '1, 3'],
    ['Amazon EventBridge', 'Event bus serverless (S3, Glue, Macie, SaaS partner event buses) dan EventBridge Scheduler (jadwal cron/one-time peka zona waktu & DST)', 'event-driven rules, EventBridge Scheduler DST, SaaS partner event bus', '1, 3, 4'],
    ['Amazon AppFlow', 'Ingest dan integrasi data dua arah tanpa kode (no-code) secara aman antara aplikasi SaaS (Salesforce, SAP, ServiceNow, Zendesk) dan S3/Redshift', 'no-code SaaS ingestion, Salesforce/SAP/ServiceNow to S3 or Redshift', '1'],
    ['Amazon SNS', 'Layanan pub/sub untuk mengirim notifikasi alert kegagalan pipeline (email, SMS, chat) dan fan-out satu event ke banyak antrean SQS', 'pipeline failure alerts, pub/sub notifications, fan-out to SQS', '1, 3'],
    ['Amazon SQS', 'Antrean pesan terkelola untuk decoupling, buffering lonjakan beban, dan Dead-Letter Queue (DLQ) guna menampung record/event gagal', 'decoupling buffer, Dead-Letter Queue (DLQ), Lambda on-failure destination', '1, 3'],

    ['Database & data warehousing'],
    ['Amazon Redshift', 'Data warehouse kolumnar MPP (RA3 vs Serverless): COPY/UNLOAD paralel, Zero-ETL integrations, DISTSTYLE (AUTO/EVEN/KEY/ALL), sort keys, VACUUM/ANALYZE, Automatic WLM priorities, Concurrency Scaling, Streaming Ingestion, dan STV_LOCKS', 'columnar OLAP warehouse, RA3 vs Serverless, Zero-ETL, COPY/UNLOAD, DISTKEY, Automatic WLM', '1, 2, 3, 4'],
    ['Amazon Redshift Spectrum, Federated Queries & Materialized Views', 'Spectrum men-query S3 langsung; Federated Queries men-query RDS/Aurora live; Materialized Views (AUTO REFRESH YES) mempercepat agregasi berulang; Late-Binding Views (WITH NO SCHEMA BINDING) untuk tabel Spectrum', 'Redshift Spectrum, Federated Queries, Materialized Views auto refresh, late-binding view', '2, 3'],
    ['Amazon Redshift Data Sharing, Data API, Lambda UDF & Dynamic Data Masking', 'Data Sharing berbagi data live lintas akun tanpa salin; Data API menjalankan SQL asinkron tanpa JDBC; Lambda UDF menggantikan Python UDF yang sudah berakhir; Dynamic Data Masking & RBAC menyamarkan kolom sensitif per role', 'zero-copy Data Sharing, async Data API, Lambda UDF, Dynamic Data Masking, RBAC', '2, 3, 4'],
    ['Amazon DynamoDB', 'NoSQL key-value/document serverless latensi milidetik: On-Demand vs Provisioned, Partition/Sort Key (kardinalitas tinggi), GSI vs LSI (LSI hanya saat create table), PITR (1-35 hari selalu ke tabel baru), dan Global Tables', 'NoSQL key-value, On-Demand vs Provisioned, GSI vs LSI, PITR 1-35 days', '1, 2'],
    ['Amazon DynamoDB Streams & TTL', 'DynamoDB Streams menangkap aliran perubahan item (CDC, retensi 24 jam) ke Lambda/OpenSearch; TTL menghapus item kadaluwarsa otomatis di latar belakang tanpa biaya WCU secara best-effort dalam beberapa hari', 'DynamoDB CDC 24h retention, TTL free best-effort deletion, archive to S3', '1, 2'],
    ['Amazon RDS', 'Database relasional OLTP terkelola (PostgreSQL, MySQL, MariaDB, Oracle, SQL Server) dengan Multi-AZ HA, Read Replicas, automated backups, dan RDS Proxy', 'managed relational OLTP, Multi-AZ, Read Replicas, RDS Proxy', '1, 2'],
    ['Amazon Aurora', 'Database relasional MySQL/PostgreSQL cloud-native (6 salinan di 3 AZ, Zero-ETL ke Redshift, Aurora Serverless v2, Global DB); Aurora PostgreSQL mendukung pgvector (HNSW vs IVFFlat)', 'high-performance PostgreSQL/MySQL, Zero-ETL, pgvector HNSW/IVFFlat', '1, 2'],
    ['Amazon MemoryDB', 'Database in-memory durable (kompatibel Valkey & Redis OSS) untuk akses key/value mikrodetik dengan durabilitas multi-AZ sebagai database operasional utama', 'durable in-memory key-value, Valkey/Redis OSS compatible, microsecond reads', '2'],
    ['Amazon DocumentDB (with MongoDB compatibility)', 'Database dokumen JSON terkelola yang kompatibel dengan workload MongoDB untuk data semi-terstruktur', 'MongoDB compatible, JSON document store, semi-structured data', '2'],
    ['Amazon Neptune', 'Graph database terkelola penuh (Gremlin, openCypher, SPARQL) untuk data relasional berbentuk graf seperti deteksi fraud, lineage, dan rekomendasi', 'graph database, connected relationships, fraud/knowledge graph', '2'],
    ['Amazon Keyspaces (for Apache Cassandra)', 'Database wide-column serverless terkelola yang kompatibel penuh dengan driver CQL Apache Cassandra untuk ingest time-series/telemetri skala besar tanpa kelola server', 'managed Apache Cassandra, CQL compatible, wide-column serverless NoSQL', '2'],

    ['Storage'],
    ['Amazon S3', 'Fondasi object storage data lake (durabilitas 11 9s) dengan S3 Lifecycle (tiering & noncurrent version expiration), S3 Versioning, S3 Replication, S3 Object Lock, S3 Bucket Keys, dan S3 Event Notifications (bucket baru memblokir SSE-C secara default)', 'data lake foundation, S3 Lifecycle, Versioning, Bucket Keys, Event Notifications', '1, 2, 3, 4'],
    ['Amazon S3 Tables', 'Bucket tabel Apache Iceberg terkelola penuh di Amazon S3 dengan kompaksi otomatis (target 64-512 MB) dan manajemen snapshot aktif secara default', 'managed Apache Iceberg tables on S3, default auto compaction 64-512 MB', '1, 2'],
    ['Amazon S3 Vectors', 'Penyimpanan objek vektor berbiaya rendah di Amazon S3 untuk menyimpan puluhan juta embedding yang jarang di-query dengan latensi sub-detik tanpa cluster 24/7', 'low-cost S3 vector buckets, infrequent sub-second vector queries', '2'],
    ['Amazon S3 Access Points', 'Endpoint bernama dengan kebijakan IAM & pembatasan VPC terpisah untuk menyederhanakan kontrol akses puluhan tim pada satu bucket S3 data lake bersama (menghindari batas bucket policy 20 KB)', 'per-team S3 bucket access policies, simplify shared data lake permissions', '4'],
    ['Amazon S3 Glacier', 'Kelas arsip S3 berbiaya sangat rendah (Glacier Instant Retrieval, Flexible Retrieval, Deep Archive) yang diotomasi lewat S3 Lifecycle policies', 'long-term archive tiers, compliance retention, lowest storage cost', '2'],
    ['Amazon EFS', 'Shared file system Linux NFS multi-AZ elastis yang dapat di-mount langsung ke AWS Lambda (lewat Access Point) bila butuh penyimpanan bersama/persisten > 10 GB', 'mount shared/large storage (>10 GB) to Lambda, multi-AZ Linux NFS', '1'],
    ['Amazon EBS', 'Block storage berkinerja tinggi (gp3 hingga 80.000 IOPS & 2.000 MiB/s, io2, st1, sc1) untuk disk instance EC2, node HDFS EMR, dan database terkelola', 'EC2/EMR block storage, gp3 80000 IOPS, io2/st1, KMS encryption', '1, 2'],
    ['AWS Backup', 'Manajemen backup, jadwal retensi, salinan lintas Region, dan kunci WORM immutable (Vault Lock Compliance) terpusat lintas S3, RDS, Aurora, DynamoDB, EFS, dan EBS', 'centralized backup plans, cross-Region backup, Vault Lock Compliance', '2, 4'],

    ['Compute & containers'],
    ['AWS Lambda', 'Komputasi serverless event-driven: timeout standar maks 30 menit (1.800 dtk; hingga 90 mnt dengan Lambda Managed Instances), RAM <=10.240 MB (vCPU ikut naik proporsional), /tmp 512 MB-10.240 MB (+ EFS mount), Reserved vs Provisioned Concurrency, dan Kinesis ESM', 'max 30 min (1800s), 10240 MB RAM, /tmp 10 GB, mount EFS, Reserved vs Provisioned', '1, 3, 4'],
    ['AWS SAM (Serverless Application Model)', 'Framework IaC & CLI (sam local/build/deploy) khusus untuk mengemas, menguji lokal, dan men-deploy pipeline data serverless (Lambda, Step Functions, DynamoDB, EventBridge)', 'package & deploy serverless data pipelines, sam local/build/deploy', '1'],
    ['Amazon EC2', 'Server virtual fleksibel untuk beban komputasi kustom, cluster EMR/ECS/EKS, atau workload unmanaged (Spot Instances untuk tugas fault-tolerant)', 'custom compute, Spot for fault-tolerant jobs, unmanaged workloads', '1, 4'],
    ['AWS Batch', 'Menjalankan pekerjaan pemrosesan batch container paralel skala besar (EC2/Spot/Fargate) untuk beban transformasi berdurasi panjang (2+ jam)', 'large-scale parallel batch jobs, Spot/Fargate queues', '1'],
    ['Amazon ECS & Amazon EKS', 'Orkestrasi container terkelola (ECS di AWS Fargate hingga 32 vCPU/244 GB RAM untuk container non-Spark serverless; EKS Kubernetes mendukung EMR on EKS)', 'containerized ETL, ECS Fargate sizing, EKS, EMR on EKS', '1'],
    ['Amazon ECR', 'Container image registry privat terkelola untuk menyimpan image Docker pipeline data ECS, EKS, Batch, dan Lambda container images', 'private Docker/OCI image registry for data jobs', '1'],

    ['AI, front-end & developer tools'],
    ['Amazon Bedrock', 'Akses serverless API & Batch Inference ke Foundation Models/LLMs untuk pemrosesan teks tidak terstruktur dalam ETL, serta Amazon Bedrock Knowledge Bases untuk otomasi chunking, embedding, dan sinkronisasi vector store', 'LLM data processing, Batch Inference, Bedrock Knowledge Bases', '1, 2'],
    ['Amazon API Gateway', 'Membuat, mengamankan, me-throttle (Usage Plans/API keys), dan mengekspos Data API (REST/HTTP/WebSocket) serverless di depan Lambda, DynamoDB, atau Step Functions', 'create & expose Data APIs, Usage Plans throttling, IAM/JWT auth', '1, 3, 4'],
    ['Amazon Kendra', 'Mesin pencarian dokumen enterprise berbasis ML yang kini tidak lagi menerima pelanggan baru.', 'enterprise document search, closed to new customers', '2, 3', { status: { type: 'maintenance', note: { en: 'Closed to new customers.', id: 'Tidak menerima pelanggan baru.' }, url: 'https://docs.aws.amazon.com/general/latest/gr/maintenance_services.html' } }],
    ['AWS CloudFormation & AWS CDK', 'Infrastructure as Code (IaC) untuk deployment pipeline data berulang: CloudFormation (YAML/JSON) vs AWS CDK (Python/TypeScript/Java/Go dengan konstruksi reusable)', 'repeatable IaC deployment, CloudFormation YAML vs AWS CDK Python/TS', '1, 4'],
    ['AWS CodePipeline, CodeBuild & CodeDeploy', 'Layanan CI/CD terkelola untuk membangun, menjalankan unit/data tests otomatis, dan men-deploy kode ETL, DAG MWAA, serta template IaC ke staging/prod', 'CI/CD for data pipelines, automated testing & staged deploy', '1'],
    ['AWS CLI', 'Antarmuka command-line untuk otomasi tugas data engineering, manajemen S3/Glue/Athena, dan skrip Bash/PowerShell dengan peran IAM', 'CLI automation, scripting S3/Glue/Athena operations', '1, 4'],

    ['Migration & transfer'],
    ['AWS DMS (Database Migration Service)', 'Migrasi database homogeneous/heterogeneous (full load + CDC berkelanjutan dari Read Replica) sekaligus mereplikasi perubahan ke S3, Kinesis, atau Redshift', 'continuous CDC ingestion, Read Replica, DMS Schema Conversion', '1, 2'],
    ['AWS Schema Conversion Tool (AWS SCT)', 'Mengonversi skema database, view, dan stored procedures PL/SQL lintas engine (heterogeneous, mis. Oracle/Teradata/SQL Server -> Redshift atau Aurora PostgreSQL)', 'heterogeneous schema conversion, Oracle/SQL Server to Redshift/Aurora', '2'],
    ['AWS DataSync', 'Transfer data massal online cepat, terenkripsi, dan terjadwal antara storage on-premises (NFS/SMB/HDFS) dan Amazon S3, EFS, atau FSx', 'automated online bulk transfer, on-prem HDFS/NFS to S3', '1, 2'],
    ['AWS Transfer Family', 'Endpoint SFTP, FTPS, FTP, dan AS2 terkelola penuh yang mengintegrasikan file mitra eksternal langsung ke Amazon S3 atau EFS untuk memicu pipeline', 'managed SFTP/FTPS/AS2 directly into S3 data lake', '1, 2'],
    ['AWS Data Exchange', 'Marketplace pertukaran dataset pihak ketiga; tidak menerima pelanggan baru setelah 15 Jan 2027 dan dukungan berakhir 28 Feb 2028 (alternatif: Data as a Service di AWS Marketplace).', 'third-party datasets, sunset Feb 2028, use AWS Marketplace DaaS', '2, 4', { status: { type: 'sunset', date: '2028-02-28', note: { en: 'Sunset; end of support Feb 28, 2028.', id: 'Dalam masa sunset; berakhir 28 Feb 2028.' }, url: 'https://docs.aws.amazon.com/general/latest/gr/sunset_services.html' } }],
    ['AWS Application Migration Service (MGN)', 'Layanan migrasi lift-and-shift server on-premises ke Amazon EC2 secara otomatis', 'lift-and-shift server migration to EC2', '2'],
    ['AWS Application Discovery Service', 'Alat inventarisasi server on-premises lama yang kini tidak lagi menerima pelanggan baru.', 'on-prem discovery inventory, closed to new customers', '2', { status: { type: 'maintenance', note: { en: 'Closed to new customers.', id: 'Tidak menerima pelanggan baru.' }, url: 'https://docs.aws.amazon.com/general/latest/gr/maintenance_services.html' } }],
    ['AWS Snow Family', 'Perangkat transfer data fisik offline (Snowball Edge, Snowblade, Snowmobile) yang sudah dihentikan penuh; gunakan AWS DataSync atau jalur transfer online.', 'legacy physical transfer, full shutdown, use DataSync', '2', { status: { type: 'shutdown', date: '2025-11-12', note: { en: 'Shut down; use online transfer (DataSync).', id: 'Sudah ditutup penuh; gunakan transfer online (DataSync).' }, url: 'https://docs.aws.amazon.com/general/latest/gr/full_shutdown_services.html' } }],

    ['Security, governance & cost management'],
    ['AWS IAM & AWS Organizations (SCPs)', 'IAM mengatur roles, custom least-privilege policies, dan ABAC (PrincipalTag/ResourceTag); Organizations SCPs memasang guardrail preventif lintas akun (mis. blokir Region lewat aws:RequestedRegion)', 'least privilege IAM roles, ABAC, SCP aws:RequestedRegion, data sovereignty', '4'],
    ['AWS KMS', 'Enkripsi at rest terkelola memakai customer managed KMS key (S3 SSE-KMS + Bucket Keys, Redshift, RDS, Kinesis, Glue Security Config); akses lintas akun WAJIB diizinkan di KMS Key Policy DAN IAM Policy', 'encryption at rest, customer managed KMS key, cross-account Key Policy + IAM Policy', '4'],
    ['AWS Secrets Manager', 'Menyimpan, mengenkripsi, dan merotasi password database/API secara otomatis (managed rotation atau rotasi Lambda single-user/alternating-users; terintegrasi RDS, Aurora, Redshift, Glue)', 'auto-rotate DB credentials, managed rotation, Lambda alternating-users', '4'],
    ['AWS Systems Manager (Parameter Store)', 'Menyimpan parameter konfigurasi dan secret terenkripsi (Standard tier SecureString + KMS, biaya simpan nol) untuk pipeline data tanpa kebutuhan rotasi otomatis bawaan', 'low-cost config & SecureString parameters (vs Secrets Manager rotation)', '4'],
    ['Amazon Macie', 'Menemukan dan mengklasifikasikan data sensitif/PII di Amazon S3 secara otomatis menggunakan ML (Macie hanya mendeteksi, TIDAK menyensor; padukan EventBridge/Lake Formation/Glue Detect PII)', 'automated PII discovery in S3, does not redact, sensitive data governance', '4'],
    ['AWS CloudTrail', 'Audit panggilan API (organization trail ke S3 + Athena untuk SQL terpusat), S3/Lambda Data Events, serta Log File Integrity Validation (SHA-256 & RSA digest)', 'API audit trail, organization trail S3 Athena, S3 Data Events, Integrity Validation', '3, 4'],
    ['AWS CloudTrail Lake', 'Audit data lake SQL terkelola yang masih disebut di panduan ujian (skill 4.4.3), tetapi kini ditutup bagi pelanggan baru; gunakan CloudTrail organization trail ke S3 + Athena.', 'managed SQL audit store, closed to new customers, use org trail + Athena', '4', { status: { type: 'maintenance', note: { en: 'Closed to new customers; use org trail + S3 + Athena.', id: 'Tidak menerima pelanggan baru; gunakan org trail + S3 + Athena.' }, url: 'https://docs.aws.amazon.com/general/latest/gr/maintenance_services.html' } }],
    ['Amazon CloudWatch & CloudWatch Logs Insights', 'Metrik (IteratorAge), alarm, dashboard, dan log aplikasi (terenkripsi customer managed KMS key + retention + cross-account Subscription Filters); Logs Insights untuk query ad-hoc cepat', 'IteratorAge alarm, MWAA/Glue logs, Subscription Filters, Logs Insights', '3, 4'],
    ['AWS Config', 'Merekam linimasa riwayat perubahan konfigurasi resource AWS dan mengevaluasi kepatuhan Config Rules (mis. enkripsi S3/Redshift, akses publik) secara kontinu', 'configuration history timeline, compliance drift detection', '4'],
    ['Amazon Managed Grafana', 'Dashboard visualisasi observabilitas terkelola lintas sumber metrik (CloudWatch, Prometheus, Athena, OpenSearch)', 'unified observability dashboards, multi-source monitoring', '3'],
    ['AWS Well-Architected Tool', 'Meninjau arsitektur data dan analitik terhadap pilar Well-Architected Framework termasuk Data Analytics Lens', 'architecture review, Data Analytics Lens best practices', '3'],
    ['AWS Cost Explorer & AWS Budgets', 'Cost Explorer menganalisis tren biaya pipeline (Glue/Redshift/S3/Athena); Budgets mengirim alert otomatis saat biaya mendekati ambang batas', 'analyze data pipeline spend, cost threshold alerts', '1, 3'],
    ['AWS WAF & AWS Shield', 'WAF (Layer 7) melindungi Data API (API Gateway/CloudFront) dari serangan web/bot; Shield menyediakan proteksi DDoS terkelola', 'protect Data APIs L7 (WAF), DDoS protection (Shield)', '4'],

    ['Networking'],
    ['Amazon VPC', 'Jaringan terisolasi untuk subnet privat, Security Groups (termasuk self-referencing SG untuk Glue), NAT Gateway (Elastic IP allowlist), dan Gateway VPC Endpoint gratis ke S3/DynamoDB', 'VPC Security Groups, NAT Gateway static IP allowlist, S3 Gateway Endpoint', '1, 4'],
    ['AWS PrivateLink', 'Konektivitas privat satu arah melalui Interface VPC Endpoint agar trafik ke layanan AWS atau API mitra lintas akun tidak lewat internet dan tetap bekerja meski CIDR VPC bertabrakan', 'private service connectivity, overlapping CIDR allowed, Interface VPC Endpoint policy', '1, 4'],
    ['Amazon CloudFront & Amazon Route 53', 'CloudFront meng-cache distribusi Data API global; Route 53 menyediakan DNS terkelola, health checks, dan routing failover', 'edge caching for Data APIs, managed DNS & routing', '1, 4'],

    ['Open source & core data engineering concepts'],
    ['Apache Spark', 'Engine pemrosesan big data terdistribusi di memori (dipakai AWS Glue, Amazon EMR, dan Athena for Apache Spark); kuasai broadcast join, push_down_predicate, AQE skew join, dan hindari scalar Python UDF', 'distributed big data engine, Glue/EMR/Athena Spark, broadcast join, AQE', '1, 3'],
    ['Apache Iceberg', 'Open table format di atas S3 (Parquet/ORC/Avro) yang menambahkan transaksi ACID (UPDATE/DELETE/MERGE), time travel (FOR TIMESTAMP/VERSION AS OF), dan schema evolution khusus metadata', 'open table format, ACID on S3, time travel, schema evolution, GDPR delete', '1, 2'],
    ['Apache Parquet, ORC & Avro', 'Parquet & ORC = format kolumnar terkompresi (Snappy/Zstd) optimal untuk query analitik (Athena/Spark); Avro = format row-based biner ideal untuk streaming Kafka & schema evolution', 'columnar Parquet/ORC for analytics, row-based Avro for streaming/schema evolution', '1, 2'],
    ['Apache Airflow', 'Platform orkestrasi workflow open-source berbasis Python DAGs (dijalankan terkelola di Amazon MWAA)', 'Python DAGs, task scheduling & dependencies, MWAA', '1, 3'],
    ['Apache Hive Metastore', 'Katalog metadata tabel/partisi standar ekosistem Hadoop/Spark/Hive yang di AWS digantikan oleh AWS Glue Data Catalog agar persisten lintas cluster EMR transient', 'table metadata catalog, external metastore replaced by Glue Data Catalog', '2'],
    ['JDBC & ODBC', 'Driver konektivitas standar untuk menghubungkan alat ETL (Glue, Spark) dan alat BI (QuickSight/Tableau) ke database relasional dan data warehouse', 'database connectivity drivers, Glue Connections, BI client connections', '1, 2'],
    ['Jupyter Notebooks', 'Lingkungan notebook interaktif (Athena for Apache Spark, EMR Studio, SageMaker Unified Studio) untuk eksplorasi, pembersihan, dan analisis data dengan Python/SQL', 'interactive data exploration, PySpark/SQL notebooks', '3'],
    ['Python, SQL, Scala, R, Java, Bash & PowerShell', 'Bahasa utama data engineering: Python (PySpark/boto3/Airflow), SQL (Redshift/Athena/window functions/PIVOT), Scala/Java (Spark native), R (statistik), Bash/PowerShell (otomasi skrip & CLI)', 'PySpark, SQL window functions/PIVOT, Scala/Java, R, shell scripting', '1, 3'],
    ['Git, CI/CD & Infrastructure as Code (IaC)', 'Praktik rekayasa perangkat lunak untuk pipeline data: version control Git PR, pipeline CI/CD otomatis (CodePipeline + CodeBuild), serta IaC deklaratif (CloudFormation, CDK, SAM)', 'version control, automated pipeline testing & deploy, repeatable IaC', '1'],
    ['Distributed Computing & Data Skew', 'Membagi komputasi & data paralel ke banyak node; atasi data skew (satu partisi/key terlalu berat) dengan key salting, Spark AQE skew join, broadcast join, atau partition/DISTKEY merata', 'parallel cluster processing, hot partition/key skew, key salting, AQE', '1, 3'],
    ['Graph & Tree Data Structures', 'Graph (node & edge, khususnya DAG) mendasari dependensi workflow banyak-ke-banyak, data lineage multi-hop, dan Amazon Neptune; Tree (B-tree/hierarki) mendasari indeks DB dan hierarki satu parent', 'DAGs & lineage (graph), DB indexes & hierarchical partitions (tree)', '1, 2'],
    ['HNSW & IVF (Vector Indexes) & Vectorization', 'Vektorisasi mengubah dokumen jadi embeddings (Bedrock KB); HNSW = indeks graf cepat & recall tinggi namun boros RAM; IVF/IVFFlat = klaster hemat RAM & build cepat tapi perlu training (Aurora pgvector)', 'HNSW (fast/high RAM) vs IVF (clusters/less RAM), embeddings, pgvector', '2'],
    ['ETL Pipelines, Data APIs & Large Language Models (LLMs)', 'ETL/ELT menarik, membersihkan, dan memuat data; Data API mengekspos data aman; LLM (Bedrock/SageMaker AI) meringkas & mengekstrak struktur dari data tak terstruktur', 'batch/streaming ETL, expose/consume Data APIs, LLM enrichment', '1, 3'],
    ['Data Sampling Techniques', 'Sampling untuk validasi dataset besar: Random, Stratified (jaga proporsi sub-kelompok minoritas), Systematic (interval k), dan Reservoir (sampel seragam ukuran k dari stream tak terbatas)', 'Random, Stratified (imbalanced groups), Systematic, Reservoir (streaming)', '3'],
    ['PII Identification & Data Sovereignty', 'PII identification mendeteksi (Macie) lalu menyensor/masking (Glue Detect PII, DataBrew, Redshift Dynamic Masking); Data sovereignty mengunci data & backup di Region resmi (SCP + blokir replikasi/backup lintas Region)', 'Macie PII detection, masking/redaction, Region restriction SCP, sovereignty', '4']
  ],
  resources: [
    { id: 'dea-res-01', type: 'Resmi', title: 'Panduan ujian DEA-C01', tasks: 'Semua bab', why: 'Cek format soal, bobot empat domain (34/26/22/18%), dan rincian setiap task resmi Data Engineer - Associate.', url: 'https://docs.aws.amazon.com/aws-certification/latest/data-engineer-associate-01/data-engineer-associate-01.html' },
    { id: 'dea-res-02', type: 'Resmi', title: 'Layanan dalam cakupan DEA-C01', tasks: 'Semua bab', why: 'Cocokkan daftar layanan in-scope terbaru termasuk S3 Tables, SageMaker Unified Studio, Keyspaces, dan Bedrock.', url: 'https://docs.aws.amazon.com/aws-certification/latest/data-engineer-associate-01/dea-01-in-scope-services.html' },
    { id: 'dea-res-03', type: 'Latihan', title: 'AWS Skill Builder · bagian gratis', tasks: 'Semua bab', why: 'Masuk dengan akun gratis dan kerjakan Official Practice Question Set yang gratis. Lewati paket latihan berbayar.', url: 'https://skillbuilder.aws/category/exam-prep/data-engineer-associate-DEA-C01' },
    { id: 'dea-res-04', type: 'Whitepaper', title: 'Well-Architected: Data Analytics Lens', tasks: 'Semua bab', why: 'Pelajari pola desain ingest, data lake, katalog, kualitas data, keamanan, dan biaya analitik terbaik di AWS.', url: 'https://docs.aws.amazon.com/wellarchitected/latest/analytics-lens/analytics-lens.html' },
    { id: 'dea-res-05', type: 'Panduan', title: 'Choosing an AWS Analytics Service', tasks: '1.1, 1.2, 2.1, 3.2', why: 'Bandingkan Glue, EMR, Athena, Redshift, Kinesis, Firehose, MSK, Flink, dan OpenSearch sesuai pola beban kerja.', url: 'https://docs.aws.amazon.com/decision-guides/latest/decision-guides/analytics-on-aws-how-to-choose.html' },
    { id: 'dea-res-06', type: 'Dokumentasi', title: 'Kinesis Data Streams Consumers & Quotas', tasks: '1.1, 3.3', why: 'Pahami shard throughput, batas record 10 MiB, On-Demand Advantage, Enhanced Fan-Out, dan metrik IteratorAge.', url: 'https://docs.aws.amazon.com/streams/latest/dev/building-consumers.html' },
    { id: 'dea-res-07', type: 'Dokumentasi', title: 'AWS Glue Job Bookmarks', tasks: '1.2', why: 'Pelajari cara melacak objek S3 dan kunci JDBC yang sudah diproses agar job Glue inkremental bebas duplikat.', url: 'https://docs.aws.amazon.com/glue/latest/dg/monitor-continuations.html' },
    { id: 'dea-res-08', type: 'Dokumentasi', title: 'AWS Glue Data Quality', tasks: '3.4', why: 'Kuasai aturan deklaratif DQDL (IsComplete, IsUnique, ColumnValues) dan pola karantina baris gagal saat ETL.', url: 'https://docs.aws.amazon.com/glue/latest/dg/glue-data-quality.html' },
    { id: 'dea-res-09', type: 'Dokumentasi', title: 'Amazon Redshift Best Practices', tasks: '2.1, 2.3, 2.4', why: 'Pelajari praktik terbaik COPY/UNLOAD, DISTSTYLE/SORTKEY, VACUUM/ANALYZE, Automatic WLM, dan Concurrency Scaling.', url: 'https://docs.aws.amazon.com/redshift/latest/dg/best-practices.html' },
    { id: 'dea-res-10', type: 'Dokumentasi', title: 'Redshift Zero-ETL Integrations', tasks: '1.1, 2.1', why: 'Lihat sumber yang didukung (Aurora, RDS, DynamoDB, SaaS) untuk replikasi near real-time ke Redshift tanpa ETL.', url: 'https://docs.aws.amazon.com/redshift/latest/mgmt/zero-etl-using.html' },
    { id: 'dea-res-11', type: 'Dokumentasi', title: 'Amazon Athena Performance Tuning', tasks: '1.2, 2.2, 3.1', why: 'Pahami konversi Parquet/ORC, partisi, Partition Projection, CTAS, dan batas biaya Workgroups.', url: 'https://docs.aws.amazon.com/athena/latest/ug/performance-tuning.html' },
    { id: 'dea-res-12', type: 'Dokumentasi', title: 'Amazon S3 Tables (Managed Iceberg)', tasks: '2.1, 2.3', why: 'Pelajari tabel Apache Iceberg terkelola penuh di S3 dengan kompaksi otomatis (64-512 MB) dan manajemen snapshot.', url: 'https://docs.aws.amazon.com/AmazonS3/latest/userguide/s3-tables.html' },
    { id: 'dea-res-13', type: 'Panduan', title: 'Using Apache Iceberg on AWS', tasks: '1.3, 2.1, 2.3, 2.4', why: 'Kuasai transaksi ACID (UPDATE/DELETE/MERGE), time travel, schema evolution, dan penghapusan patuh GDPR di S3.', url: 'https://docs.aws.amazon.com/prescriptive-guidance/latest/apache-iceberg-on-aws/introduction.html' },
    { id: 'dea-res-14', type: 'Dokumentasi', title: 'Amazon S3 Vectors', tasks: '2.1', why: 'Kenali S3 vector buckets berbiaya rendah untuk menyimpan jutaan embedding yang jarang di-query dengan latensi sub-detik.', url: 'https://docs.aws.amazon.com/AmazonS3/latest/userguide/s3-vectors.html' },
    { id: 'dea-res-15', type: 'Dokumentasi', title: 'SageMaker Lakehouse & Unified Studio', tasks: '2.1, 2.2, 3.1, 4.1, 4.5', why: 'Pahami arsitektur lakehouse terbuka (S3 + Redshift), Domain/Domain Units/Projects, dan SageMaker Catalog.', url: 'https://docs.aws.amazon.com/sagemaker-unified-studio/latest/userguide/what-is-sagemaker-unified-studio.html' },
    { id: 'dea-res-16', type: 'Dokumentasi', title: 'AWS Lake Formation User Guide', tasks: '4.2, 4.5', why: 'Pelajari izin granular kolom/baris/sel, skala ribuan tabel dengan LF-Tags (LF-TBAC), dan berbagi lintas akun via RAM.', url: 'https://docs.aws.amazon.com/lake-formation/latest/dg/what-is-lake-formation.html' },
    { id: 'dea-res-17', type: 'Resmi', title: 'Perubahan status layanan AWS', tasks: 'Semua bab', why: 'Cek daftar resmi layanan maintenance, sunset, dan full shutdown (CloudTrail Lake, Snow, Data Exchange, Glue Ray, KDA SQL).', url: 'https://docs.aws.amazon.com/general/latest/gr/service-lifecycle.html' }
  ],
  questions: []
};
