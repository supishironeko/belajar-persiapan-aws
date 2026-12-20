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
  loopNote: '↺ Temuan PII, enkripsi & audit di D4 (Macie, Lake Formation, CloudTrail Lake, Config) memicu perbaikan masking & jalur ingest kembali ke D1',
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
            'Kinesis Data Streams: shard 1 MB/s (1.000 rec/dtk) tulis, 2 MB/s baca · On-Demand · retensi replay 24 jam–365 hari',
            'Kinesis Enhanced Fan-Out (2 MB/s khusus per konsumer/shard) · atasi hot shard & ProvisionedThroughputExceeded',
            'Amazon Data Firehose (dulu Kinesis Data Firehose): serverless, buffer, Lambda transform, auto Parquet/ORC, Dynamic Partitioning',
            'Amazon MSK (Serverless & Connect) · Managed Service for Apache Flink (stateful windowing & stream joins)',
            'Lambda ESM dari Kinesis: Batch Size, Batching Window, Parallelization Factor (≤10/shard), Bisect on Error, On-Failure DLQ',
            'Batch & CDC: AWS DMS (CDC), DynamoDB Streams (24 jam), Redshift Streaming Ingestion, AppFlow (SaaS no-code), S3 Events',
            'IP allowlist sumber eksternal → Private subnet + NAT Gateway (Elastic IP statis)'
          ]
        },
        {
          code: '1.2',
          label: 'Transformasi & Pemrosesan Data',
          leaves: [
            'AWS Glue: serverless Spark/DynamicFrame, Job Bookmarks, Auto Scaling, Flex execution (~34% hemat), groupFiles (small files)',
            'Amazon EMR: EC2 / EMR on EKS / Serverless · Spot untuk Task nodes (Core nodes pegang HDFS) · EMRFS ke S3',
            'Format file: CSV/JSON → Parquet/ORC (kolumnar analitik + Snappy/Zstd) · Avro (row-based streaming) · Iceberg (open table ACID)',
            'Koneksi multi-sumber: JDBC/ODBC via AWS Glue Connections (VPC + self-referencing SG + S3 Gateway Endpoint)',
            'Data API (API Gateway + Lambda/DynamoDB) · 3Vs (Volume, Velocity, Variety) · LLM enrichment (Amazon Bedrock / SageMaker AI)'
          ]
        },
        {
          code: '1.3',
          label: 'Orkestrasi Data Pipelines',
          leaves: [
            'AWS Step Functions: Standard (≤1 thn, audit penuh, exactly-once) vs Express (≤5 mnt, volume sangat tinggi)',
            'Amazon MWAA: Apache Airflow terkelola (Python DAGs di S3) · AWS Glue Workflows (khusus Glue, gratis biaya orkestrasi)',
            'Amazon EventBridge Rules & EventBridge Scheduler (zona waktu, DST, jadwal one-time)',
            'Resiliency: Idempotent writes (overwrite partisi / Iceberg MERGE), Step Functions Retry (backoff/jitter) + Catch',
            'Notifikasi & decoupling: EventBridge → Amazon SNS (alert/fan-out) & Amazon SQS (+ DLQ)'
          ]
        },
        {
          code: '1.4',
          label: 'Konsep Pemrograman & IaC',
          leaves: [
            'Optimasi Spark/Glue: push_down_predicate, broadcast join (tabel kecil), fungsi bawaan Spark SQL (hindari Python UDF)',
            'AWS Lambda: maks 15 mnt, RAM ≤10.240 MB (CPU ikut naik), /tmp ≤10 GB, mount Amazon EFS (>10 GB / file bersama)',
            'Lambda Concurrency: Reserved (batasi maks lindungi downstream) vs Provisioned (hapus cold start)',
            'IaC & CI/CD: AWS SAM (serverless), AWS CloudFormation (YAML/JSON), AWS CDK (Python/TS), Git + CodePipeline/CodeBuild',
            'Bahasa & struktur data: Python/SQL/Scala/R/Java/Bash/PowerShell · Graph (DAG/lineage/Neptune) vs Tree (indeks DB)'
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
            'Amazon Redshift: Provisioned RA3 vs Serverless · WLM & Concurrency Scaling · locks (STV_LOCKS + PG_TERMINATE_BACKEND)',
            'Redshift remote access: Spectrum (query S3), Federated Queries (RDS/Aurora live), Materialized Views (auto refresh), Data Sharing',
            'DynamoDB: On-Demand vs Provisioned · GSI (kapan saja, key bebas) vs LSI (hanya saat create table, partition key sama)',
            'S3 Data Lake + Apache Iceberg (ACID, time travel, schema evolution) · Amazon S3 Tables (managed Iceberg)',
            'Purpose-built & vektor: OpenSearch (full-text/log), MemoryDB (Valkey/Redis durable), Aurora pgvector (HNSW cepat/RAM besar vs IVF hemat RAM)',
            'Migrasi/transfer: AWS Transfer Family (SFTP → S3/EFS), DataSync, Data Exchange (hindari Snow Family untuk desain baru)'
          ]
        },
        {
          code: '2.2',
          label: 'Sistem Data Cataloging',
          leaves: [
            'Technical catalog: AWS Glue Data Catalog (berbagi metadata lintas Athena, EMR Hive metastore, Glue, Redshift Spectrum)',
            'Schema discovery: AWS Glue Crawlers (incremental crawls, custom Grok/CSV classifiers, schema change policies)',
            'Sinkronisasi partisi: Athena Partition Projection (pola terprediksi, nol biaya crawler) vs ALTER TABLE ADD PARTITION vs MSCK REPAIR',
            'AWS Glue Connections (simpan JDBC, VPC, SG, referensi Secrets Manager)',
            'Business catalog: Amazon SageMaker Catalog (di SageMaker Unified Studio, berbasis Amazon DataZone)'
          ]
        },
        {
          code: '2.3',
          label: 'Siklus Hidup (Lifecycle) Data',
          leaves: [
            'S3 ↔ Redshift: COPY paralel (split files kelipatan slices + MANIFEST) & UNLOAD paralel ke S3 (FORMAT AS PARQUET + PARTITION BY)',
            'S3 Lifecycle: Transition (Standard → IA/Glacier Instant/Flexible/Deep Archive) & Expiration + abort incomplete multipart',
            'Proteksi & auto-delete: S3 Versioning, S3 Object Lock (WORM), DynamoDB TTL (gratis WCU + Streams arsip S3), DynamoDB PITR',
            'Penghapusan legal (GDPR): Apache Iceberg DELETE/MERGE + expire/vacuum snapshots · backup terpusat via AWS Backup (+ Vault Lock)'
          ]
        },
        {
          code: '2.4',
          label: 'Model Data, Evolusi Skema & Vektorisasi',
          leaves: [
            'Redshift schema: DISTSTYLE AUTO/KEY (join besar)/ALL (dimensi kecil)/EVEN · Compound vs Interleaved sort key · VACUUM & ANALYZE',
            'DynamoDB schema: high-cardinality partition key (cegah hot partition) + sort key · S3 Hive partitioning (year/month/day)',
            'Evolusi & konversi: AWS Glue Schema Registry (Avro), Glue Relationalize (nested JSON), AWS SCT / DMS Schema Conversion',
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
            'AWS SDK (boto3 Paginators, retries/backoff, waiters) · Amazon Redshift Data API (SQL asinkron tanpa driver JDBC)',
            'Prep data visual: AWS Glue DataBrew (250+ recipes no-code) & Amazon SageMaker Unified Studio',
            'Amazon Athena: CTAS / INSERT INTO, Workgroups (batas data scanned/query), Federated Query (konektor Lambda ke DynamoDB/RDS)',
            'Otomasi event & jadwal: Lambda + EventBridge Rules + EventBridge Scheduler'
          ]
        },
        {
          code: '3.2',
          label: 'Analisis & Visualisasi Data',
          leaves: [
            'Visualisasi & prep ML: Amazon Quick (QuickSight + SPICE in-memory + Q) · DataBrew · Amazon SageMaker Data Wrangler',
            'SQL views: Redshift standard view, Late-Binding View (WITH NO SCHEMA BINDING untuk Spectrum), Materialized Views',
            'Amazon Athena for Apache Spark: Jupyter notebook PySpark serverless instan di atas S3',
            'Provisioned (beban stabil 24/7, kontrol OS/Spark, diskon RI) vs Serverless (beban sporadis, nol idle, ops minimal)',
            'Operasi analitik SQL: GROUP BY/HAVING, Rolling Average (window AVG OVER ROWS BETWEEN 6 PRECEDING), dan PIVOT / CASE WHEN'
          ]
        },
        {
          code: '3.3',
          label: 'Pemeliharaan & Pemantauan Pipeline',
          leaves: [
            'Analisis log: CloudWatch Logs Insights (ad-hoc CW), Athena (log arsip S3), OpenSearch (full-text real-time), EMR (petabyte)',
            'Ekspor log kontinu: CloudWatch Logs Subscription Filter → Amazon Data Firehose → S3 / OpenSearch',
            'Observabilitas: Glue Spark UI + Continuous Logging · EMR S3 Log URI · Amazon Managed Grafana · AWS CloudTrail (audit API)',
            'Alerting: CloudWatch Alarm (Kinesis/Lambda IteratorAge lag) & EventBridge failure rules → Amazon SNS'
          ]
        },
        {
          code: '3.4',
          label: 'Kualitas Data & Mitigasi Skew',
          leaves: [
            'AWS Glue Data Quality (DQDL rules: IsComplete, IsUnique, ColumnValues) inline saat ETL atau pada Glue Catalog',
            'AWS Glue DataBrew Data Profile jobs (null, duplikat, korelasi, PII) & Data Quality Rulesets',
            'Sampling: Random · Stratified (jaga proporsi kelas minoritas/imbalanced) · Systematic · Reservoir (stream tak terbatas)',
            'Data Skew: Spark AQE skew join + Key Salting + Broadcast Join · Redshift ubah DISTKEY kardinalitas tinggi / DISTSTYLE EVEN',
            'Konsistensi end-to-end: rekonsiliasi otomatis row count & SUM kontrol antara sumber dan target → SNS alert'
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
            'VPC Security Groups (self-referencing SG untuk Glue) · AWS PrivateLink / Interface VPC Endpoint Policies',
            'Amazon S3 Access Points (pecah kebijakan akses per tim/VPC di satu bucket data lake bersama)',
            'IAM Roles (kredensial sementara untuk Lambda, API GW, CLI, CloudFormation) · AWS Secrets Manager (rotasi otomatis)',
            'Managed vs Unmanaged services (Shared Responsibility: patching OS/broker vs data & IAM)',
            'Amazon SageMaker Unified Studio: hierarki Domain → Domain Units → Projects'
          ]
        },
        {
          code: '4.2',
          label: 'Mekanisme Otorisasi',
          leaves: [
            'Custom IAM policies (least privilege, Explicit Deny menang) · Secrets Manager (rotasi) vs SSM Parameter Store SecureString (murah)',
            'Amazon Redshift: GRANT/REVOKE ke users, groups & roles (Redshift RBAC)',
            'AWS Lake Formation: izin DB/tabel/kolom/baris/sel lintas Athena, Redshift Spectrum, EMR, Glue + cross-account',
            'Model otorisasi: RBAC (peran) · TBAC (Lake Formation LF-Tags untuk ribuan tabel) · ABAC (IAM PrincipalTag = ResourceTag)'
          ]
        },
        {
          code: '4.3',
          label: 'Enkripsi & Masking Data',
          leaves: [
            'Data masking: Amazon Redshift Dynamic Data Masking (per role) · AWS Glue Detect PII transform · DataBrew PII recipes',
            'AWS KMS at rest (S3 SSE-KMS, Redshift, RDS, Kinesis, AWS Glue Security Configuration untuk bookmark & log)',
            'Cross-account KMS: WAJIB izin di KMS Key Policy (akun pemilik kunci) DAN IAM Policy (akun pemanggil)',
            'In transit & before transit: S3 Deny aws:SecureTransport=false (HTTPS) · Client-Side Encryption sebelum upload'
          ]
        },
        {
          code: '4.4',
          label: 'Menyiapkan Log untuk Audit',
          leaves: [
            'AWS CloudTrail: Management Events + S3/Lambda Data Events + Log File Integrity Validation (SHA-256 digest)',
            'AWS CloudTrail Lake: query SQL terpusat atas event audit immutable (CloudTrail + Config) tanpa setup S3/Glue/Athena',
            'Amazon CloudWatch Logs: enkripsi KMS CMK, retention policy, cross-account Subscription Filters',
            'Skala analisis audit: CloudWatch Logs Insights · Athena (S3) · OpenSearch (real-time) · Amazon EMR (skala petabyte)'
          ]
        },
        {
          code: '4.5',
          label: 'Privasi & Tata Kelola Data',
          leaves: [
            'Amazon Redshift Data Sharing (berbagi tabel live lintas cluster/akun/Region TANPA salin data)',
            'Identifikasi PII: Amazon Macie (scan PII di S3) → EventBridge → karantina / izin AWS Lake Formation',
            'Data sovereignty & cegah replikasi Region terlarang: AWS Organizations SCP (aws:RequestedRegion) + batasi S3 Replication/Backup',
            'AWS Config: riwayat perubahan konfigurasi resource & evaluasi Config Rules (deteksi drift kepatuhan)',
            'Amazon SageMaker Catalog projects: publikasi aset, permintaan langganan, persetujuan pemilik & grant Lake Formation/Redshift otomatis'
          ]
        }
      ]
    }
  ]
};
