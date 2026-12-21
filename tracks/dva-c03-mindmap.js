/* DVA-C03 Exam Mind Map Data (12 tasks across 4 domains) */
window.DVA_MINDMAP = {
  root: {
    code: 'DVA-C03',
    label: 'AWS Certified Developer - Associate'
  },
  flow: [
    { id: 'dva-d1', code: 'D1', label: 'Pengembangan AWS (30%)' },
    { id: 'dva-d2', code: 'D2', label: 'Keamanan & AI (26%)' },
    { id: 'dva-d3', code: 'D3', label: 'Pengujian & Deployment (22%)' },
    { id: 'dva-d4', code: 'D4', label: 'Troubleshooting & Optimasi (22%)' }
  ],
  loopNote: '↺ Temuan trace X-Ray, CloudWatch Logs Insights, dan bottleneck performa di D4 menjadi masukan untuk memperbaiki kode, indeks DB, dan caching kembali ke D1',
  domains: [
    {
      id: 'dva-d1',
      code: 'D1',
      label: 'Pengembangan Aplikasi AWS (30%)',
      en: 'Development with AWS Services',
      tasks: [
        {
          code: '1.1',
          label: 'Kode Aplikasi di AWS',
          leaves: [
            'Decoupling: loosely coupled · choreography (EventBridge/SNS/SQS) vs orchestration (Step Functions Retry/Catch) · fan-out (SNS → banyak SQS)',
            'Ketahanan kode: stateless web tier · sync vs async · bounded exponential backoff + jitter · idempotency (conditional write DynamoDB)',
            'API Gateway: REST (VTL, validasi, cache 300–3.600 dtk, usage plans, WAF) vs HTTP (hemat, JWT) vs WebSocket · timeout default 29 dtk · CORS · 502/504/429',
            'SQS (Visibility 30 dtk–12 jam, Long Polling ≤20 dtk, batch ≤10 / 1 MiB, DLQ, FIFO MessageGroupId + dedup 5 mnt) · SNS filter · EventBridge patterns/Pipes/Replay · Kinesis Enhanced Fan-Out',
            'AWS SDK (paginator, default credential chain) · serialisasi (DynamoDB AttributeValue vs DocumentClient marshalling)',
            'AI-assisted dev & integrasi: Kiro (Specs, Workspace Steering, Hooks) · Amazon Bedrock Runtime Converse/ConverseStream API · Bedrock Knowledge Bases (RAG + sitasi)'
          ]
        },
        {
          code: '1.2',
          label: 'Pengembangan AWS Lambda',
          leaves: [
            'Batas inti: timeout standar maks 1.800 dtk (30 mnt; ≤90 mnt sebagian Managed Instances) · RAM 128–10.240 MB (CPU ikut naik) · /tmp 512 MB–10 GB (+ EFS >10 GB) · env vars ≤4 KB',
            'Packaging & Extensions: zip 50/250 MB (maks 5 layers) · Container Image ECR ≤10 GB · Internal vs External Extensions (proses sendiri + Shutdown event)',
            'Lambda di VPC: Hyperplane ENI (tanpa IPv4 publik) → butuh NAT Gateway untuk internet luar, Gateway Endpoint (S3/DDB), atau Interface Endpoint (Secrets Manager/Bedrock)',
            'Invokasi Sync (klien retry) vs Async (2× retry default, max event age 6 jam, Destinations on-success/on-failure, DLQ khusus async)',
            'Event Source Mapping (SQS/Kinesis/DDB Streams): batch size/window, FilterCriteria, Bisect on Error, On-Failure Destination, ReportBatchItemFailures'
          ]
        },
        {
          code: '1.3',
          label: 'Data Store & Caching Aplikasi',
          leaves: [
            'DynamoDB kapasitas: 1 RCU = 1 strong / 2 eventual read ≤4 KB · 1 WCU = 1 write ≤1 KB · Transactional 2× · bulatkan ukuran item KE ATAS',
            'Item maks 400 KB (simpan file besar di S3 + pointer key) · high-cardinality partition key cegah hot partition',
            'GSI (eventual saja, kapasitas sendiri, tambah kapan saja) vs LSI (hanya saat create table, strong consistency, maks 10 GB/PK)',
            'Query vs Scan (+ Parallel Scan) · paginasi LastEvaluatedKey → ExclusiveStartKey · ProjectionExpression · FilterExpression tetap makan RCU',
            'Conditional Writes & Optimistic Locking (version) · DynamoDB TTL (tanpa WCU) + Streams arsip · S3 Multipart Upload + AbortIncompleteMultipartUpload',
            'Caching & store khusus: DynamoDB DAX (mikrodetik, write-through) · ElastiCache (Valkey/Redis vs Memcached) · OpenSearch (full-text) · RDS/Aurora (+ RDS Proxy)'
          ]
        }
      ]
    },
    {
      id: 'dva-d2',
      code: 'D2',
      label: 'Keamanan Aplikasi, Data & AI (26%)',
      en: 'Security',
      tasks: [
        {
          code: '2.1',
          label: 'Autentikasi & Otorisasi',
          leaves: [
            'Cognito User Pools (login/federasi, terbitkan JWT) vs Identity Pools (tukar token → kredensial AWS sementara)',
            'Presigned URLs: Amazon S3 Presigned URL (akses objek privat berbatas waktu) · CloudFront Signed URLs (trusted key group) + OAC (blokir akses S3 langsung)',
            'API Gateway Authorizers: IAM SigV4 (antar-microservice), Cognito User Pool, Lambda Authorizer (TOKEN vs REQUEST + cache) — API key BUKAN auth',
            'AWS STS: AssumeRole (+ session policy multi-tenant), AssumeRoleWithWebIdentity (OIDC), GetSessionToken (MFA), GetCallerIdentity, decode-authorization-message',
            'IAM Roles + default credential provider chain SDK (jangan hardcode key) · Explicit Deny selalu menang · dynamodb:LeadingKeys'
          ]
        },
        {
          code: '2.2',
          label: 'Enkripsi & Data Sensitif',
          leaves: [
            'AWS KMS: direct Encrypt ≤4 KB · >4 KB wajib Envelope Encryption (kms:GenerateDataKey) · EncryptionContext wajib sama saat Decrypt (InvalidCiphertextException)',
            'Rotasi KMS: symmetric customer managed key 90–2.560 hari · material impor simetris on-demand · asimetris manual · AWS managed tahunan · cross-account wajib Key Policy + IAM',
            'Client-Side Encryption (S3 Encryption Client / AWS Encryption SDK) vs Server-Side (SSE-S3/SSE-KMS/SSE-C) · HTTPS S3 (Deny aws:SecureTransport=false)',
            'Sertifikat & dev keys: ACM (TLS publik auto-renew; us-east-1 untuk CloudFront/Edge API GW) vs AWS Private CA (mTLS internal) · EC2 private SSH key / SSM Session Manager',
            'Secrets & PII: Secrets Manager (rotasi otomatis RDS/Aurora) vs SSM Parameter Store (SecureString hemat) · cache lewat Parameters & Secrets Lambda Extension · Lambda env vars ≤4 KB (encryption helpers) · masking PII di server'
          ]
        },
        {
          code: '2.3',
          label: 'Keamanan Layanan AI (Baru di C03)',
          leaves: [
            'Akses model: IAM least privilege (bedrock:InvokeModel dibatasi ke ARN model/inference profile yang disetujui)',
            'Privasi & jaringan: AWS PrivateLink interface endpoint bedrock-runtime + VPC endpoint policy · data Bedrock tidak dibagikan ke penyedia atau melatih base model',
            'Bedrock Guardrails: Content Filters (konten berbahaya), Denied Topics (topik bisnis terlarang), Sensitive Information Filters (masking PII/PHI), Prompt Attack Filters',
            'Indirect prompt injection: pertahanan berlapis — Guardrails prompt attack + input tagging dinamis + otorisasi tool least privilege di server',
            'Bedrock AgentCore: Runtime isolasi sesi per microVM terdedikasi · Policy in AgentCore & Identity untuk otorisasi tool deterministik · human-in-the-loop approval untuk aksi sensitif',
            'Log AI aman: pakai CloudWatch service metrics jika payload logging tidak wajib; jika wajib, enkripsi customer managed KMS key + batasi IAM + CloudWatch Logs Data Protection Policy (logs:Unmask)'
          ]
        }
      ]
    },
    {
      id: 'dva-d3',
      code: 'D3',
      label: 'Pengujian & Deployment CI/CD (22%)',
      en: 'Testing and Deployment',
      tasks: [
        {
          code: '3.1',
          label: 'Menyiapkan Artefak & Konfigurasi',
          leaves: [
            'Dependensi & struktur: AWS CodeArtifact (npm/PyPI/Maven privat) · Lambda Layers · buildspec.yml, appspec.yml, .ebextensions/*.config, template.yaml',
            'Container images & Amazon ECR: Dockerfile, tag commit SHA, Tag Immutability (cegah timpa tag), Lifecycle Policies (pratinjau & hapus untagged tua)',
            'Repositori & konfigurasi dinamis: Git via AWS CodeConnections · AWS AppConfig (feature flags, JSON Schema/Lambda Validators, rilis bertahap & alarm rollback)',
            'API Gateway stages & endpoints: pisahkan dev/prod stages · Stage Variables (${stageVariables.lambdaAlias}) · Custom Domain Name + Base Path Mappings (1 TLS cert)'
          ]
        },
        {
          code: '3.2',
          label: 'Implementasi & Otomasi Pengujian',
          leaves: [
            'Pengujian lokal & dev: AWS SAM CLI (sam local invoke, sam local start-api, sam sync --watch, sam local generate-event) · AWS CloudShell',
            'Mock & replay: API Gateway Mock Integration (respons stub tanpa backend) · Amazon EventBridge Archive & Replay (uji ulang event produksi)',
            'Environment versi terkunci: Lambda Alias staging menunjuk satu published version (bukan $LATEST) · ECR immutable tags · AWS Amplify Hosting pull request previews',
            'Otomasi tes berbantuan AI: Kiro hooks (mis. draf unit test otomatis saat buat file baru) & cakupan regresi — tetap tinjau asersi sebelum merge'
          ]
        },
        {
          code: '3.3',
          label: 'Deployment CI/CD & Strategi Rilis',
          leaves: [
            'Kontainer ECS/EKS/Fargate: ECS rolling update + Deployment Circuit Breaker rollback · CodeDeploy ECS Blue/Green (2 ALB target groups + test listener + alarm) · EKS digest/SHA pinning',
            'IaC templates: AWS SAM (Transform: AWS::Serverless-2016-10-31, AutoPublishAlias + DeploymentPreference) · CloudFormation (Parameters, Conditions, Change Sets) · AWS CDK (bootstrap → synth → deploy)',
            'CodePipeline & CodeBuild: Source via CodeConnections → buildspec.yml (install/pre_build/build/post_build, env.secrets-manager, S3 cache) → Manual Approval + SNS → Deploy',
            'CodeDeploy hooks: EC2 (ApplicationStop → … → ApplicationStart → ValidateService) · Lambda (BeforeAllowTraffic/PreTraffic & AfterAllowTraffic/PostTraffic) + auto rollback alarm',
            'Elastic Beanstalk policies: All at once · Rolling · Rolling with additional batch · Immutable · Traffic splitting · Blue/Green (Swap Environment URLs)'
          ]
        }
      ]
    },
    {
      id: 'dva-d4',
      code: 'D4',
      label: 'Troubleshooting & Optimasi (22%)',
      en: 'Troubleshooting and Optimization',
      tasks: [
        {
          code: '4.1',
          label: 'Root Cause Analysis (RCA)',
          leaves: [
            'API Gateway debug: 502 (format JSON Lambda proxy salah) · 504 (lewat timeout 29 dtk → ubah async/polling) · 429 (throttling) · CORS · sts decode-authorization-message',
            'CloudWatch Logs Insights (query lintas log group, filter JSON, stats by bin) · Application Signals (APM/SLO) · Contributor Insights (hot keys DynamoDB)',
            'Deployment debug: CloudFormation Events (cari alasan status event gagal paling awal, bukan cancelled) · CodeBuild logs · CodeDeploy scripts.log pada host EC2',
            'AI error analysis: CloudWatch investigations memindai metrik, log & event deployment terkait untuk menyarankan hipotesis akar masalah'
          ]
        },
        {
          code: '4.2',
          label: 'Logging, Monitoring & Observabilitas',
          leaves: [
            'Structured logging: JSON log format bawaan Lambda (+ correlationId, Powertools) agar field otomatis terpisah tanpa formatter kustom',
            'Custom metrics & alerts: CloudWatch EMF (async via log) · PutMetricData StorageResolution=1 (1 dtk) · Metric Filters + Alarm → SNS · Service Quotas alarm + EventBridge → SNS',
            'Distributed tracing: AWS X-Ray (Segments, Subsegments, Annotations diindeks vs Metadata tidak diindeks, prioritas Sampling Rules, xray:PutTraceSegments) · rekomendasi baru: OpenTelemetry + ADOT',
            'Workload health: ALB/ECS health checks · Amazon EKS Readiness Probe (tahan trafik tanpa restart) vs Liveness Probe (restart kontainer deadlock) vs Startup Probe'
          ]
        },
        {
          code: '4.3',
          label: 'Optimasi Aplikasi & Resource',
          leaves: [
            'Concurrency & koneksi: Reserved vs Provisioned Concurrency (terjadwal) · Lambda SnapStart · Amazon RDS Proxy (connection pooling/multiplexing) · inisialisasi klien di tingkat modul',
            'Tuning Lambda: RAM naik → CPU ikut naik · AWS Lambda Power Tuning · cek cold start p99 lewat REPORT Init Duration di Logs Insights',
            'Optimasi messaging & DB: SNS Subscription Filter Policy · Lambda ESM FilterCriteria · SQS batch (SendMessageBatch/Receive 10/DeleteMessageBatch ≤1 MiB) · DynamoDB BatchGetItem + ProjectionExpression',
            'Caching & optimasi AI: CloudFront Cache Policies (header pengubah respons) · API GW Stage Caching (query param di cache key) · ElastiCache Lazy Loading + TTL · DAX · validasi saran AI dengan tes regresi & benchmark staging'
          ]
        }
      ]
    }
  ]
};
