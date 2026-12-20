/* Complete DVA-C02 Exam Mind Map Data */
window.DVA_MINDMAP = {
  root: {
    code: 'DVA-C02',
    label: 'AWS Certified Developer - Associate'
  },
  flow: [
    { id: 'dva-d1', code: 'D1', label: 'Pengembangan AWS (32%)' },
    { id: 'dva-d2', code: 'D2', label: 'Keamanan (26%)' },
    { id: 'dva-d3', code: 'D3', label: 'Deployment CI/CD (24%)' },
    { id: 'dva-d4', code: 'D4', label: 'Troubleshooting & Optimasi (18%)' }
  ],
  loopNote: '↺ Temuan trace X-Ray, log CloudWatch, dan bottleneck performa di D4 menjadi masukan untuk memperbaiki kode, indeks DB, dan caching kembali ke D1',
  domains: [
    {
      id: 'dva-d1',
      code: 'D1',
      label: 'Pengembangan Aplikasi AWS (32%)',
      en: 'Development with AWS Services',
      tasks: [
        {
          code: '1.1',
          label: 'Kode Aplikasi di AWS',
          leaves: [
            'Pola arsitektur: microservices vs monolithic · choreography (EventBridge/SNS/SQS) vs orchestration (Step Functions) · fan-out (SNS → SQS)',
            'Stateless web tier (session di ElastiCache/DynamoDB) · loosely coupled · sync vs async · retry + exponential backoff + jitter + circuit breaker',
            'API Gateway: REST (VTL, cache 300–3.600 dtk, usage plans, WAF) vs HTTP (hemat, JWT) vs WebSocket · timeout default 29 dtk · error 502/504/429 · CORS',
            'SQS: Visibility default 30 dtk (maks 12 jam), retensi 4–14 hari, Long Polling ≤20 dtk, delay ≤15 mnt, DLQ maxReceiveCount, FIFO (MessageGroupId + dedup 5 mnt)',
            'SNS (fan-out + filter policy atribut/payload) · EventBridge (rules, Pipes, Scheduler, Archive & Replay, Schema Registry) · Kinesis Data Streams (Enhanced Fan-Out)',
            'AWS SDK (paginator, default credential chain) · unit test lokal (AWS SAM) · Amazon Q Developer (saran kode & scan keamanan)'
          ]
        },
        {
          code: '1.2',
          label: 'Pengembangan AWS Lambda',
          leaves: [
            'Batas inti: timeout maks 900 dtk · RAM 128–10.240 MB (CPU ikut naik) · /tmp 512 MB–10 GB (+ EFS >10 GB) · env vars ≤4 KB (KMS helpers)',
            'Packaging: zip 50 MB langsung / 250 MB unzipped (maks 5 layers) · Container Image ECR hingga 10 GB · Versions (immutable) & Aliases (weighted shift)',
            'Invokasi Sync (klien retry) vs Async (2× retry default, max event age 6 jam, Destinations on-success/on-failure, DLQ khusus async)',
            'Event Source Mapping (SQS/Kinesis/DDB Streams): batch size/window, Bisect on Error, On-Failure Destination, ReportBatchItemFailures',
            'Concurrency: kuota akun default 1.000 (soft) · Reserved (batasi/jamin) vs Provisioned (tanpa cold start) · SnapStart (pangkas cold start)',
            'Lambda di VPC: pakai ENI, butuh NAT Gateway untuk internet luar · init SDK/DB di luar handler · Powertools for AWS Lambda'
          ]
        },
        {
          code: '1.3',
          label: 'Data Store & Caching Aplikasi',
          leaves: [
            'DynamoDB kapasitas: 1 RCU = 1 strong / 2 eventual read ≤4 KB · 1 WCU = 1 write ≤1 KB · Transactional 2× · bulatkan ukuran item KE ATAS',
            'Item maks 400 KB (simpan file besar di S3 + pointer) · high-cardinality partition key cegah hot partition',
            'GSI (eventual saja, kapasitas sendiri, tambah kapan saja) vs LSI (hanya saat create table, strong consistency, maks 10 GB/PK)',
            'Query vs Scan (+ Parallel Scan) · paginasi LastEvaluatedKey → ExclusiveStartKey · ProjectionExpression · FilterExpression tetap makan RCU',
            'Conditional Writes & Optimistic Locking (atribut version) · DynamoDB TTL (gratis WCU) + Streams · BatchGet/BatchWrite',
            'Caching & store khusus: DynamoDB DAX (mikrodetik, write-through) · ElastiCache (Redis/Valkey vs Memcached) · OpenSearch (full-text) · RDS Proxy'
          ]
        }
      ]
    },
    {
      id: 'dva-d2',
      code: 'D2',
      label: 'Keamanan Aplikasi & Data (26%)',
      en: 'Security',
      tasks: [
        {
          code: '2.1',
          label: 'Autentikasi & Otorisasi',
          leaves: [
            'Cognito User Pools (daftar/login, federasi, terbitkan JWT ID/access/refresh) vs Identity Pools (tukar token → kredensial AWS sementara)',
            'API Gateway Authorizers: IAM SigV4 (antar-microservice), Cognito User Pool, Lambda Authorizer (TOKEN vs REQUEST + cache IAM policy) — API key BUKAN auth',
            'AWS STS: AssumeRole, AssumeRoleWithWebIdentity, GetSessionToken (MFA), GetCallerIdentity, decode-authorization-message',
            'Jangan hardcode IAM key — pakai IAM Roles + default credential provider chain SDK (SigV4) · Explicit Deny selalu menang',
            'Fine-grained auth: IAM Condition dynamodb:LeadingKeys = ${cognito-identity.amazonaws.com:sub} & pembatasan prefix S3 per user'
          ]
        },
        {
          code: '2.2',
          label: 'Enkripsi dengan Layanan AWS',
          leaves: [
            'AWS KMS: direct Encrypt ≤4 KB · data >4 KB wajib Envelope Encryption via kms:GenerateDataKey (simpan ciphertext + encrypted DEK) · EncryptionContext (AAD)',
            'Rotasi KMS: symmetric CMK auto-rotate opsional 90–2.560 hari · AWS managed tahunan · asymmetric & imported key material TIDAK bisa auto-rotate',
            'Cross-account KMS: WAJIB izin di KMS Key Policy (pemilik kunci) DAN IAM Policy (akun pemanggil)',
            'Client-Side Encryption (enkripsi sebelum kirim, AWS Encryption SDK) vs Server-Side (SSE-S3/SSE-KMS/SSE-C) · HTTPS S3 (Deny aws:SecureTransport=false)',
            'Sertifikat & SSH: ACM (TLS publik auto-renew; us-east-1 untuk CloudFront/Edge API GW) vs AWS Private CA (PKI/mTLS privat) · SSM Session Manager tanpa SSH'
          ]
        },
        {
          code: '2.3',
          label: 'Data Sensitif di Kode Aplikasi',
          leaves: [
            'Klasifikasi PII/PHI (deteksi S3 dengan Amazon Macie) · sanitasi & masking di kode + CloudWatch Logs Data Protection · AWS WAF (L7 SQLi/XSS)',
            'Lambda env vars ≤4 KB total: gunakan KMS encryption helpers (+ kms:Decrypt di kode) untuk nilai sensitif',
            'Secrets Manager (rotasi otomatis bawaan untuk RDS/Aurora/Redshift) vs SSM Parameter Store (SecureString hemat tanpa rotasi bawaan)',
            'Cache secret di memori global / AWS Parameters and Secrets Lambda Extension untuk hindari throttling & biaya API berulang',
            'Isolasi multi-tenant: STS AssumeRole inline session policy, dynamodb:LeadingKeys, S3 prefix per tenant, dan KMS EncryptionContext'
          ]
        }
      ]
    },
    {
      id: 'dva-d3',
      code: 'D3',
      label: 'Deployment, CI/CD & IaC (24%)',
      en: 'Deployment',
      tasks: [
        {
          code: '3.1',
          label: 'Menyiapkan Artefak Deployment',
          leaves: [
            'AWS CodeArtifact (repositori privat npm/PyPI/Maven/NuGet) · Amazon ECR (container image + Immutable Image Tags + scan)',
            'Struktur file: buildspec.yml (CodeBuild), appspec.yml (CodeDeploy), .ebextensions/*.config (Beanstalk), template.yaml (SAM)',
            'Repositori kode: Git repository (mis. GitHub via AWS CodeConnections) sebagai pemicu otomatis CodePipeline',
            'Resource sizing: ECS Task Definition cpu/memory · Lambda MemorySize · AWS AppConfig (feature flags, validators, rollback via alarm)'
          ]
        },
        {
          code: '3.2',
          label: 'Menguji di Lingkungan Development',
          leaves: [
            'AWS SAM CLI: sam build · sam local invoke · sam local start-api (uji lokal Docker) · sam sync (iterasi cepat dev cloud)',
            'API Gateway Mock Integration (respons stub sebelum backend jadi) · API Gateway Stages (dev/staging/prod terisolasi)',
            'AWS CloudFormation Change Sets (pratinjau dampak update/replace DB sebelum eksekusi)',
            'EventBridge Archive & Replay (uji perbaikan bug memakai event historis) · AWS CloudShell (CLI browser siap pakai)'
          ]
        },
        {
          code: '3.3',
          label: 'Otomasi Pengujian Deployment',
          leaves: [
            'Test events JSON (sam local generate-event) · environment berbasis versi terkunci (Lambda Versions/Aliases, ECR tags)',
            'AWS Amplify Hosting branches (URL preview otomatis per branch/PR Git) · AWS Copilot (CLI environment container)',
            'AWS SAM (Transform: AWS::Serverless-2016-10-31) · CloudFormation (Parameters, Mappings, Conditions) · AWS CDK (bootstrap → synth → deploy)',
            'Amazon Q Developer: generate automated unit & integration tests langsung di IDE'
          ]
        },
        {
          code: '3.4',
          label: 'CI/CD & Strategi Rilis AWS',
          leaves: [
            'CodePipeline (Source Git via CodeConnections → Build → Test → Manual Approval + SNS → Deploy) · CodeBuild buildspec.yml (install → pre_build → build → post_build, env parameter-store/secrets-manager, cache, artifacts)',
            'CodeDeploy EC2 hooks: ApplicationStop → DownloadBundle → BeforeInstall → Install → AfterInstall → ApplicationStart → ValidateService',
            'CodeDeploy Lambda/ECS: Canary, Linear, AllAtOnce · Lambda hooks BeforeAllowTraffic / AfterAllowTraffic · SAM AutoPublishAlias + DeploymentPreference + auto rollback alarm',
            'API Gateway Stage Variables (${stageVariables.lambdaAlias}), Canary stage, Custom Domain + Base Path Mappings (ACM + Route 53)',
            'Elastic Beanstalk policies: All at once · Rolling · Rolling with additional batch · Immutable · Traffic splitting · Blue/Green (Swap Environment URLs)'
          ]
        }
      ]
    },
    {
      id: 'dva-d4',
      code: 'D4',
      label: 'Troubleshooting & Optimasi (18%)',
      en: 'Troubleshooting and Optimization',
      tasks: [
        {
          code: '4.1',
          label: 'Root Cause Analysis (RCA)',
          leaves: [
            'API Gateway debug: 502 (format JSON Lambda proxy salah) · 504 (lewat timeout 29 dtk default → ubah async) · 429 (throttling) · CORS',
            'CloudWatch Logs Insights (query lintas log group, filter JSON, stats by bin) · CloudWatch EMF (custom metrics asinkron via log JSON)',
            'Health & APM: CloudWatch Application Signals (SLO/latensi/fault), Lambda/Container Insights, Contributor Insights (hot keys DynamoDB)',
            'Deployment debug: CloudFormation Events (cari CREATE_FAILED/UPDATE_FAILED pertama), CodeBuild logs, CodeDeploy View Events & agent logs'
          ]
        },
        {
          code: '4.2',
          label: 'Instrumentasi Observabilitas',
          leaves: [
            'Logging (event) vs Monitoring (metrik/alarm kondisi diketahui) vs Observability (logs + metrics + traces untuk masalah tak terduga)',
            'Structured JSON logging (+ correlationId, Powertools) · High-Resolution Custom Metrics (PutMetricData StorageResolution=1 dtk) · Metric Filters + Alarms → SNS',
            'AWS X-Ray: Segments, Subsegments, Annotations (diindeks & bisa difilter) vs Metadata (tidak diindeks), Sampling Rules, Daemon / Active Tracing (izin xray:PutTraceSegments)',
            'AWS merekomendasikan OpenTelemetry (AWS Distro for OpenTelemetry / ADOT) untuk instrumentasi baru · ELB/ECS health checks & EKS readiness vs liveness probes'
          ]
        },
        {
          code: '4.3',
          label: 'Optimasi Aplikasi & Resource',
          leaves: [
            'Concurrency & profiling: Reserved vs Provisioned Concurrency · tuning RAM Lambda (CPU ikut naik, AWS Lambda Power Tuning) · Amazon RDS Proxy',
            'Filter event dini sebelum invoke Lambda: SNS Subscription Filter Policies (atribut/payload) & Lambda ESM Event Filtering (FilterCriteria)',
            'Caching edge & API: CloudFront Cache Policies (cache key header spesifik) · API Gateway Stage Caching (TTL 300–3.600 dtk, cache key parameters)',
            'App caching & analisis log: ElastiCache (Lazy Loading + TTL vs Write-Through), DynamoDB DAX, init global di luar handler · Logs Insights @initDuration & pct(@duration, 99)'
          ]
        }
      ]
    }
  ]
};
