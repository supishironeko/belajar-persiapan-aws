/* Complete DEA-C01 Exam Mind Map Data */
window.DEA_MINDMAP = {
  root: {
    code: 'DEA-C01',
    label: 'AWS Certified Data Engineer - Associate'
  },
  flow: [
    { id: 'dea-d1', code: 'D1', label: 'Ingest & Transformasi (34%)' },
    { id: 'dea-d2', code: 'D2', label: 'Manajemen Data Store (26%)' },
    { id: 'dea-d3', code: 'D3', label: 'Operasi & Kualitas Data (22%)' },
    { id: 'dea-d4', code: 'D4', label: 'Keamanan & Tata Kelola (18%)' }
  ],
  loopNote: '↺ Temuan PII, enkripsi & audit di D4 (Macie, Lake Formation, CloudTrail, Config) memicu perbaikan masking & jalur ingest kembali ke D1',
  domains: [
    {
      id: 'dea-d1',
      code: 'D1',
      label: 'Ingest & Transformasi Data (34%)',
      en: 'Data Ingestion and Transformation',
      tasks: [
        {
          code: '1.1',
          label: 'Melakukan Ingest Data',
          leaves: [
            'Kinesis Data Streams: shard 1 MB/s (1.000 rec/dtk) tulis, 2 MB/s baca, maks 10 MiB/record · Provisioned / On-Demand (Standard & Advantage) · replay 24 jam-365 hari',
            'Kinesis Enhanced Fan-Out (2 MB/s/konsumer/shard; 20 atau 50 di Advantage) · atasi hot shard & ProvisionedThroughputExceeded',
            'Amazon Data Firehose (batas 1.000 KiB/record): serverless, buffer ukuran/interval, konversi Parquet/ORC, Dynamic Partitioning',
            'Amazon MSK (Serverless & Connect) · Managed Service for Apache Flink (stateful windowing & stream joins; KDA SQL shut down)',
            'Lambda ESM dari Kinesis: Batch Size, Batching Window, Parallelization Factor (<=10/shard), Bisect on Error, Max Retries, On-Failure DLQ',
            'Zero-ETL & CDC: Redshift zero-ETL (Aurora/RDS/DynamoDB/SaaS tanpa ETL/S3) · AWS DMS CDC · DynamoDB Streams · Redshift Streaming Ingestion · AppFlow · S3 Events',
            'Stateless (filter per record di Lambda) vs Stateful (windowing di Flink) · IP allowlist -> Private subnet + NAT Gateway (Elastic IP)'
          ]
        },
        {
          code: '1.2',
          label: 'Transformasi & Pemrosesan Data',
          leaves: [
            'AWS Glue: serverless Spark/DynamicFrame, Job Bookmarks, Auto Scaling, Flex execution (G.1X & G.2X saja), groupFiles (small files; Glue Ray ditutup)',
            'Amazon EMR: EC2 / EMR on EKS / Serverless · primary & core nodes (HDFS) On-Demand/RI · task nodes Spot · EMRFS ke S3',
            'Container non-Spark > 30 mnt / > 10 GB RAM tanpa kelola EC2 -> Amazon ECS di AWS Fargate (hingga 16 vCPU / 120 GB RAM)',
            'Format file: CSV/JSON -> Parquet/ORC (kolumnar + Snappy/Zstd) · Avro (row-based streaming) · Iceberg (open table ACID)',
            'Koneksi multi-sumber: JDBC/ODBC via AWS Glue Connections (VPC + self-referencing SG + RDS SG + S3 Gateway Endpoint)',
            'Data API (API Gateway Usage Plans + Lambda/DynamoDB) · 3Vs (Volume, Velocity, Variety) · LLM enrichment (Amazon Bedrock Batch Inference)'
          ]
        },
        {
          code: '1.3',
          label: 'Orkestrasi Data Pipelines',
          leaves: [
            'AWS Step Functions: Standard (<=1 thn, exactly-once), Express (<=5 mnt, async at-least-once / sync at-most-once), Distributed Map (jutaan objek S3)',
            'Amazon MWAA: Apache Airflow terkelola (Python DAGs di S3) · AWS Glue Workflows (khusus Glue, tanpa biaya orkestrasi ekstra)',
            'Amazon EventBridge Rules, SaaS partner event buses & EventBridge Scheduler (peka zona waktu/DST, jadwal one-time)',
            'Resiliency: Idempotent writes (overwrite partisi atomik / Iceberg MERGE), Step Functions Retry (backoff/jitter) + Catch',
            'Notifikasi & decoupling: EventBridge -> Amazon SNS (email + SQS fan-out) · SQS (+ DLQ) + Lambda Reserved Concurrency'
          ]
        },
        {
          code: '1.4',
          label: 'Konsep Pemrograman & IaC',
          leaves: [
            'Optimasi Spark/Glue: push_down_predicate, broadcast join (tabel kecil), fungsi bawaan Spark SQL / Arrow Pandas UDF (hindari scalar Python UDF)',
            'AWS Lambda: timeout standar 30 mnt (1.800 dtk; 90 mnt Managed Instances), RAM <=10.240 MB (vCPU ikut naik), /tmp <=10 GB, mount EFS (>10 GB / file bersama)',
            'Lambda Concurrency: Reserved (batasi maks lindungi downstream) vs Provisioned (hapus cold start + init di luar handler)',
            'IaC & CI/CD: AWS SAM (serverless + sam local), CloudFormation (YAML/JSON), AWS CDK (Python/TS), Git PR + CodePipeline/CodeBuild',
            'Bahasa & struktur data: Python/SQL/Scala/R/Java/Bash/PowerShell · Graph/DAG (dependensi & lineage) vs Tree (indeks DB)'
          ]
        }
      ]
    },
    {
      id: 'dea-d2',
      code: 'D2',
      label: 'Manajemen Data Store (26%)',
      en: 'Data Store Management',
      tasks: [
        {
          code: '2.1',
          label: 'Memilih & Mengonfigurasi Data Store',
          leaves: [
            'Amazon Redshift: Provisioned RA3 vs Serverless · Automatic WLM & Concurrency Scaling · locks (STV_LOCKS + PG_TERMINATE_BACKEND)',
            'Redshift remote access: Spectrum (S3), Federated Queries (RDS/Aurora live), Materialized Views (AUTO REFRESH YES), Data Sharing',
            'SageMaker Lakehouse (satukan S3 + Redshift, kompatibel Iceberg) · S3 Tables (managed Iceberg, auto-compaction 64-512 MB default)',
            'DynamoDB (GSI kapan saja, key bebas vs LSI hanya saat create table) · Amazon Keyspaces (serverless Apache Cassandra CQL)',
            'Vektor & Search: OpenSearch (full-text/log/vektor aktif) · S3 Vectors (biaya rendah, query jarang sub-detik) · Aurora pgvector (HNSW vs IVFFlat) · MemoryDB (Valkey/Redis durable)',
            'Transfer: AWS Transfer Family (SFTP -> S3/EFS) & DataSync (Snow Family shut down; Data Exchange sunset Feb 2028)'
          ]
        },
        {
          code: '2.2',
          label: 'Sistem Data Cataloging',
          leaves: [
            'Technical catalog: AWS Glue Data Catalog (berbagi metadata lintas Athena, EMR external Hive metastore, Glue, Redshift Spectrum)',
            'Schema discovery: AWS Glue Crawlers (incremental crawls, custom Grok/CSV classifiers, schema change policies)',
            'Sinkronisasi partisi: Athena Partition Projection (pola terprediksi, nol crawler) vs ALTER TABLE ADD PARTITION / BatchCreatePartition vs MSCK REPAIR',
            'AWS Glue Connections (simpan JDBC, VPC, SG, referensi Secrets Manager)',
            'Business catalog: Amazon SageMaker Catalog (glosarium bisnis, pemilik data, persetujuan langganan di Unified Studio)'
          ]
        },
        {
          code: '2.3',
          label: 'Siklus Hidup (Lifecycle) Data',
          leaves: [
            'S3 <-> Redshift: COPY paralel (file terkompresi kelipatan slices + JSON MANIFEST) & UNLOAD paralel ke S3 (FORMAT AS PARQUET + PARTITION BY)',
            'S3 Lifecycle: Transition (Standard -> IA/Glacier Instant/Deep Archive) & Expiration + NoncurrentVersionExpiration (untuk S3 Versioning)',
            'Proteksi & auto-delete: S3 Versioning, Object Lock, DynamoDB TTL (gratis WCU best-effort + Streams arsip S3), DynamoDB PITR (1-35 hari selalu ke tabel baru)',
            'Penghapusan legal (GDPR): Apache Iceberg DELETE/MERGE + VACUUM/expire snapshots · backup terpusat via AWS Backup Plans + Vault Lock Compliance'
          ]
        },
        {
          code: '2.4',
          label: 'Model Data, Evolusi Skema & Vektorisasi',
          leaves: [
            'Redshift schema: DISTSTYLE AUTO/KEY (join besar)/ALL (dimensi kecil)/EVEN · Compound vs Interleaved sort key · VACUUM & ANALYZE',
            'DynamoDB schema: high-cardinality partition key (cegah hot partition) + sort key · S3 Hive partitioning (year/month/day)',
            'Evolusi & konversi: Iceberg metadata schema evolution, Glue Schema Registry (Avro), Glue Relationalize (nested JSON), AWS SCT / DMS Schema Conversion',
            'Data lineage: Amazon SageMaker ML Lineage Tracking (ML) & Amazon SageMaker Catalog (aset data)',
            'Vektorisasi & RAG: Amazon Bedrock Knowledge Bases (otomasi chunking, embeddings & sinkronisasi vector store)'
          ]
        }
      ]
    },
    {
      id: 'dea-d3',
      code: 'D3',
      label: 'Operasi & Kualitas Data (22%)',
      en: 'Data Operations and Support',
      tasks: [
        {
          code: '3.1',
          label: 'Otomasi Pemrosesan Data',
          leaves: [
            'Troubleshoot MWAA (CloudWatch Logs: DAG processing, Scheduler, Worker, Task) & Step Functions (Execution History)',
            'AWS SDK (boto3 Paginators, standard/adaptive retries, waiters) · Redshift Data API (SQL asinkron) & Lambda UDF (Python UDF pensiun)',
            'Prep data visual: AWS Glue DataBrew (250+ recipes no-code) & Amazon SageMaker Unified Studio',
            'Amazon Athena: CTAS / INSERT INTO, Workgroups (batas byte/query), Federated Query (konektor Lambda ke DynamoDB/RDS)',
            'Otomasi event & jadwal: Lambda + EventBridge Rules + EventBridge Scheduler'
          ]
        },
        {
          code: '3.2',
          label: 'Analisis & Visualisasi Data',
          leaves: [
            'Visualisasi & prep ML: Amazon QuickSight (kini bagian AWS Quick; pakai SPICE offload Redshift) · DataBrew · SageMaker Data Wrangler (Canvas)',
            'SQL views: Redshift standard view, Late-Binding View (WITH NO SCHEMA BINDING untuk Spectrum), Materialized Views (AUTO REFRESH YES)',
            'Amazon Athena for Apache Spark: PySpark serverless instan (v3 console notebooks; Spark 3.5 lewat SageMaker Unified Studio / Spark Connect)',
            'Provisioned (beban stabil 24/7, kontrol OS/Spark, diskon RI) vs Serverless (beban sporadis, nol idle, ops minimal)',
            'Operasi analitik SQL: GROUP BY/HAVING, Rolling Average 7 hari (AVG OVER ROWS BETWEEN 6 PRECEDING AND CURRENT ROW), PIVOT / CASE WHEN'
          ]
        },
        {
          code: '3.3',
          label: 'Pemeliharaan & Pemantauan Pipeline',
          leaves: [
            'Analisis log: CloudWatch Logs Insights (ad-hoc CW), Athena (log arsip S3), OpenSearch (full-text real-time), EMR (batch petabyte)',
            'Ekspor log kontinu: CloudWatch Logs Subscription Filter -> Amazon Data Firehose -> S3 / OpenSearch',
            'Observabilitas: Glue Spark UI + Continuous Logging · EMR S3 Log URI · Amazon Managed Grafana · AWS CloudTrail (audit API)',
            'Alerting & WLM: CloudWatch Alarm (Kinesis/Lambda IteratorAge lag) -> SNS · Redshift Automatic WLM dengan query priorities (BI HIGHEST vs ETL LOW)'
          ]
        },
        {
          code: '3.4',
          label: 'Kualitas Data & Mitigasi Skew',
          leaves: [
            'AWS Glue Data Quality (DQDL rules: IsComplete, IsUnique, ColumnValues) inline saat ETL + arahkan baris gagal ke prefix karantina S3',
            'AWS Glue DataBrew Data Profile jobs (null, duplikat, korelasi, PII) & Data Quality Rulesets',
            'Sampling: Random · Stratified (jaga proporsi kelas minoritas/imbalanced) · Systematic · Reservoir (sampel ukuran k dari stream tak terbatas)',
            'Data Skew: Spark AQE skew join + Key Salting + Broadcast Join · Redshift ganti DISTKEY kardinalitas rendah ke DISTKEY merata / DISTSTYLE EVEN',
            'Konsistensi end-to-end: rekonsiliasi otomatis row count, null & SUM kontrol antara sumber dan target -> alert SNS'
          ]
        }
      ]
    },
    {
      id: 'dea-d4',
      code: 'D4',
      label: 'Keamanan & Tata Kelola Data (18%)',
      en: 'Data Security and Governance',
      tasks: [
        {
          code: '4.1',
          label: 'Mekanisme Autentikasi',
          leaves: [
            'VPC Security Groups (self-referencing SG untuk Glue) · AWS PrivateLink (Interface Endpoint + Endpoint Policy, CIDR boleh bertabrakan)',
            'Amazon S3 Access Points (pecah kebijakan akses per tim/VPC saat bucket policy mendekati 20 KB)',
            'IAM Roles (kredensial sementara) · AWS Secrets Manager (rotasi otomatis: managed rotation vs Lambda alternating-users)',
            'Managed vs Unmanaged services (Shared Responsibility: AWS urus patching OS/broker vs pelanggan selalu urus data & IAM)',
            'Amazon SageMaker Unified Studio: hierarki Domain -> Domain Units -> Projects'
          ]
        },
        {
          code: '4.2',
          label: 'Mekanisme Otorisasi',
          leaves: [
            'Custom IAM policies (least privilege, Explicit Deny menang) · Secrets Manager (rotasi) vs SSM Parameter Store Standard SecureString (gratis simpan)',
            'Amazon Redshift: GRANT/REVOKE ke users, groups & database roles (Redshift RBAC)',
            'AWS Lake Formation: izin DB/tabel/kolom/baris/sel lintas Athena, Spectrum, EMR, Glue + cross-account sharing via AWS RAM',
            'Model otorisasi: RBAC (peran) · LF-TBAC (Lake Formation LF-Tags untuk ribuan tabel) · ABAC (IAM PrincipalTag = ResourceTag)'
          ]
        },
        {
          code: '4.3',
          label: 'Enkripsi & Masking Data',
          leaves: [
            'Data masking: Amazon Redshift Dynamic Data Masking (per role) · AWS Glue Detect PII transform · DataBrew PII recipes (Macie TIDAK menyensor!)',
            'Customer managed KMS key at rest (S3 SSE-KMS + Bucket Keys, Redshift, RDS, Kinesis, Glue Security Configuration untuk bookmark & log)',
            'Cross-account KMS: WAJIB izin di KMS Key Policy (akun pemilik kunci) DAN IAM Policy (akun pemanggil)',
            'In transit & before transit: S3 Explicit Deny aws:SecureTransport=false (HTTPS) · Client-Side Encryption sebelum upload'
          ]
        },
        {
          code: '4.4',
          label: 'Menyiapkan Log untuk Audit',
          leaves: [
            'AWS CloudTrail: Organization Trail ke S3 + Amazon Athena (SQL terpusat; CloudTrail Lake ditutup untuk pelanggan baru)',
            'Audit objek & integritas: CloudTrail S3/Lambda Data Events + Log File Integrity Validation (SHA-256 & RSA digest)',
            'Amazon CloudWatch Logs: customer managed KMS key, retention policy (mis. 365 hari), cross-account Subscription Filters',
            'Skala analisis audit: CloudWatch Logs Insights · Athena (S3) · OpenSearch (real-time) · Amazon EMR (skala petabyte)'
          ]
        },
        {
          code: '4.5',
          label: 'Privasi & Tata Kelola Data',
          leaves: [
            'Amazon Redshift Data Sharing (berbagi tabel live lintas cluster/workgroup/akun TANPA salin data & compute terpisah)',
            'Identifikasi PII: Amazon Macie (deteksi PII di S3) -> EventBridge -> karantina / izin AWS Lake Formation',
            'Data sovereignty & cegah replikasi Region terlarang: Organizations SCP (aws:RequestedRegion) + larang cross-Region AWS Backup & S3 Replication',
            'AWS Config: linimasa perubahan konfigurasi resource 6+ bulan & evaluasi Config Rules (deteksi drift kepatuhan)',
            'Amazon SageMaker Catalog projects: publikasi aset, permintaan langganan, persetujuan pemilik & grant Lake Formation/Redshift otomatis'
          ]
        }
      ]
    }
  ]
};
