/* Complete CLF-C02 Exam Mind Map Data */
window.CLF_MINDMAP = {
  root: {
    code: 'CLF-C02',
    label: 'AWS Certified Cloud Practitioner'
  },
  flow: [
    { id: 'clf-d1', code: 'D1', label: 'Konsep Cloud (24%)' },
    { id: 'clf-d2', code: 'D2', label: 'Keamanan & Kepatuhan (30%)' },
    { id: 'clf-d3', code: 'D3', label: 'Teknologi & Layanan (34%)' },
    { id: 'clf-d4', code: 'D4', label: 'Tagihan & Dukungan (12%)' }
  ],
  loopNote: '↺ Temuan biaya & Trusted Advisor D4 kembali menyempurnakan arsitektur D1',
  domains: [
    {
      id: 'clf-d1',
      code: 'D1',
      label: 'Konsep Cloud (24%)',
      en: 'Cloud Concepts',
      tasks: [
        {
          code: '1.1',
          label: 'Manfaat AWS Cloud',
          leaves: [
            '6 keuntungan: OpEx, skala, agility, global',
            'Stop guessing capacity (pay-as-you-go)',
            'Elasticity (skala naik-turun otomatis)',
            'High availability & fault tolerance',
            'Go global in minutes (infrastruktur global)'
          ]
        },
        {
          code: '1.2',
          label: 'Well-Architected Framework (6 Pilar)',
          leaves: [
            'Operational Excellence (ops as code)',
            'Security (least privilege, enkripsi)',
            'Reliability (auto-recover, multi-AZ)',
            'Performance Efficiency (serverless, tepat)',
            'Cost Optimization (bayar sesuai pakai)',
            'Sustainability (hemat energi & karbon)',
            'AWS Well-Architected Tool (review gratis)'
          ]
        },
        {
          code: '1.3',
          label: 'Migrasi & AWS CAF',
          leaves: [
            'CAF Bisnis: Business, People, Governance',
            'CAF Teknis: Platform, Security, Operations',
            'Manfaat CAF: risiko turun, ESG, revenue',
            '7 Rs: Retire, Retain, Rehost, Relocate',
            '7 Rs: Replatform, Repurchase, Refactor',
            'AWS DMS, SCT, AWS Transform MGN, DataSync',
            'Migration Hub (pelanggan lama), Snowball Edge (dihentikan)'
          ]
        },
        {
          code: '1.4',
          label: 'Konsep Cloud Economics',
          leaves: [
            'Fixed (CapEx) vs Variable (OpEx)',
            'Biaya on-prem: listrik, cooling, ruang',
            'BYOL (Dedicated Hosts) vs License Included',
            'Rightsizing & AWS Compute Optimizer',
            'Otomatisasi & Economies of scale',
            'Free Tier: Free plan 6 bln / kredit s.d. USD 200'
          ]
        }
      ]
    },
    {
      id: 'clf-d2',
      code: 'D2',
      label: 'Keamanan & Kepatuhan (30%)',
      en: 'Security and Compliance',
      tasks: [
        {
          code: '2.1',
          label: 'Shared Responsibility Model',
          leaves: [
            'AWS = Security OF the cloud (fisik/infra)',
            'Customer = Security IN the cloud (data/IAM)',
            'Inherited (fisik) vs Shared (patch/train)',
            'EC2: pelanggan patch guest OS & firewall',
            'RDS standar: AWS patch OS/minor; pelanggan major upgrade',
            'Lambda: AWS urus runtime; container image di-rebuild pelanggan'
          ]
        },
        {
          code: '2.2',
          label: 'Keamanan, Governance & Compliance',
          leaves: [
            'AWS Artifact (SOC/ISO Reports & BAA)',
            'Enkripsi: TLS/ACM (transit) & KMS/CloudHSM',
            'GuardDuty (ancaman) & Inspector (CVE)',
            'Security Hub CSPM (standar CIS) & Macie (PII S3)',
            'CloudTrail (API log) & CloudWatch (metrik)',
            'AWS Config (kepatuhan) & Audit Manager (lama)'
          ]
        },
        {
          code: '2.3',
          label: 'Manajemen Akses (IAM)',
          leaves: [
            'Users, Groups, Roles (sementara), Policies',
            'Principle of least privilege',
            'Root-only: tutup akun, ubah Support, MFA Del',
            'Lindungi Root: MFA, tanpa access keys',
            'IAM Identity Center (SSO) & Cognito (apps)',
            'Secrets Manager (rotasi) & SSM Param Store'
          ]
        },
        {
          code: '2.4',
          label: 'Proteksi & Sumber Info Keamanan',
          leaves: [
            'AWS WAF (Layer 7: SQLi, XSS, HTTP)',
            'AWS Shield (DDoS: Standard vs Advanced)',
            'AWS Firewall Manager (multi-akun WAF/SG)',
            'AWS RAM (berbagi resource lintas akun)',
            'AWS Marketplace (firewall/SIEM pihak ke-3)',
            'Trusted Advisor, Security Center & Blog'
          ]
        }
      ]
    },
    {
      id: 'clf-d3',
      code: 'D3',
      label: 'Teknologi & Layanan (34%)',
      en: 'Cloud Technology and Services',
      tasks: [
        {
          code: '3.1',
          label: 'Deploy & Operasi di AWS',
          leaves: [
            'Console (UI), CLI (skrip), SDK/API (kode)',
            'IaC: AWS CloudFormation (repeatable)',
            'Model: Cloud, Hybrid (Outposts), On-prem',
            'Control Tower, Service Catalog, SSM'
          ]
        },
        {
          code: '3.2',
          label: 'AWS Global Infrastructure',
          leaves: [
            'Region (terisolasi) ⊃ AZ ⊃ Data Centers',
            'AZ: tanpa shared single point of failure',
            'Multi-AZ untuk High Availability',
            'Multi-Region: DR, latency, data sovereignty',
            'Edge Locations (CloudFront, Route 53, GA)'
          ]
        },
        {
          code: '3.3',
          label: 'Layanan Compute AWS',
          leaves: [
            'EC2: General, Compute, Memory, Storage',
            'Containers: ECS, EKS, ECR',
            'Serverless: AWS Lambda & AWS Fargate',
            'Elastic Beanstalk (PaaS), Lightsail, Batch',
            'Auto Scaling (elasticity) & ELB (ALB/NLB)'
          ]
        },
        {
          code: '3.4',
          label: 'Layanan Database AWS',
          leaves: [
            'EC2 DB (kontrol penuh) vs Managed DB',
            'Relasional: Amazon RDS & Amazon Aurora',
            'NoSQL: DynamoDB (ms), DocumentDB, Neptune',
            'In-memory cache: Amazon ElastiCache',
            'Migrasi DB: AWS DMS & AWS SCT'
          ]
        },
        {
          code: '3.5',
          label: 'Layanan Jaringan (VPC & DNS)',
          leaves: [
            'VPC: Public/Private Subnet, IGW, NAT GW',
            'Security Group (stateful) vs NACL (stateless)',
            'Amazon Route 53 (DNS) & CloudFront (CDN)',
            'Hybrid: Direct Connect (fiber) vs VPN',
            'Transit Gateway (hub) & AWS PrivateLink'
          ]
        },
        {
          code: '3.6',
          label: 'Layanan Storage AWS',
          leaves: [
            'S3: Standard, Intelligent-Tiering, IA',
            'S3 Glacier: Instant, Flexible, Deep Archive',
            'S3 Lifecycle policies (transisi/hapus)',
            'Block: EBS (persisten) vs Instance Store',
            'File: EFS (Linux NFS) & FSx (Windows/HPC)',
            'Storage Gateway (hybrid), Backup & DRS'
          ]
        },
        {
          code: '3.7',
          label: 'AI/ML & Analytics AWS',
          leaves: [
            'SageMaker AI (custom ML) & Amazon Q',
            'AI APIs: Lex, Comprehend, Rekognition',
            'Textract, Transcribe, Polly, Translate, Kendra (lama)',
            'Athena (SQL on S3) & Kinesis (streaming)',
            'AWS Glue (ETL), EMR, Redshift, OpenSearch',
            'AWS Quick & AWS Quick Sight (dulu QuickSight)'
          ]
        },
        {
          code: '3.8',
          label: 'Integrasi, DevTools, EUC & IoT',
          leaves: [
            'SQS (queue), SNS (pub/sub), EventBridge',
            'Step Functions (workflow), Connect Customer, SES',
            'CodeBuild, CodePipeline, X-Ray (+ OpenTelemetry)',
            'WorkSpaces, WorkSpaces Applications (AppStream 2.0)',
            'WorkSpaces Secure Browser (lama), Amplify, IoT Core'
          ]
        }
      ]
    },
    {
      id: 'clf-d4',
      code: 'D4',
      label: 'Tagihan & Dukungan (12%)',
      en: 'Billing, Pricing, and Support',
      tasks: [
        {
          code: '4.1',
          label: 'Model Harga AWS',
          leaves: [
            'On-Demand (fleksibel) & Spot (hemat 90%)',
            'RI (Standard/Convertible, Regional/Zonal)',
            'Savings Plans (Compute, EC2, Database 1th, SageMaker)',
            'Dedicated Hosts (BYOL) & Capacity Res.',
            'Transfer: Inbound gratis; Out/AZ/Region cek jalur',
            'Free Tier: Free plan 6 bln / kredit s.d. USD 200'
          ]
        },
        {
          code: '4.2',
          label: 'Tagihan, Anggaran & Biaya',
          leaves: [
            'Pricing Calculator (estimasi sebelum deploy)',
            'AWS Budgets (alert saat lewat batas)',
            'Cost Explorer (grafik tren & forecast)',
            'CUR (laporan tagihan paling rinci ke S3)',
            'Organizations (Consolidated Billing & RI)',
            'Cost Allocation Tags (AWS & user-defined)'
          ]
        },
        {
          code: '4.3',
          label: 'Sumber Teknis, Support & Partner',
          leaves: [
            'Basic, Business+ (<30m), Enterprise (TAM <15m), Unified (<5m)',
            'Trusted Advisor, Health Dashboard & API',
            'Abuse report → AWS Trust and Safety team',
            'Prescriptive Guidance, Knowledge Center, re:Post',
            'APN (ISVs, SIs) & AWS Marketplace',
            'Professional Services & Solutions Architects'
          ]
        }
      ]
    }
  ]
};
if (window.TRACK_CLF) {
  window.TRACK_CLF.mindmap = window.CLF_MINDMAP;
}
