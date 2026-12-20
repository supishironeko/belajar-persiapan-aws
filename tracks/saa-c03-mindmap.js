/* Complete SAA-C03 Exam Mind Map Data */
window.SAA_MINDMAP = {
  root: {
    code: 'SAA-C03',
    label: 'AWS Certified Solutions Architect - Associate'
  },
  flow: [
    { id: 'saa-d1', code: 'D1', label: 'Arsitektur Aman (30%)' },
    { id: 'saa-d2', code: 'D2', label: 'Arsitektur Tangguh (26%)' },
    { id: 'saa-d3', code: 'D3', label: 'Performa Tinggi (24%)' },
    { id: 'saa-d4', code: 'D4', label: 'Hemat Biaya (20%)' }
  ],
  loopNote: '↺ Audit biaya & penyederhanaan jalur privat di D4 kembali memperkecil permukaan serangan di D1',
  domains: [
    {
      id: 'saa-d1',
      code: 'D1',
      label: 'Arsitektur Aman (30%)',
      en: 'Design Secure Architectures',
      tasks: [
        {
          code: '1.1',
          label: 'Akses Aman ke Resource AWS',
          leaves: [
            'IAM: Explicit Deny selalu menang · least privilege · root MFA tanpa access keys',
            'AWS STS AssumeRole + ExternalId untuk akses cross-account sementara',
            'Organizations + Control Tower + SCP (tidak memberi izin, skip management account)',
            'Resource-based policies (S3/SQS/KMS) vs IAM Roles & Permissions Boundaries',
            'IAM Identity Center (workforce SSO) · Directory Service (AD Connector vs Managed Microsoft AD)',
            'AWS Shared Responsibility Model (EC2 vs RDS vs Serverless)'
          ]
        },
        {
          code: '1.2',
          label: 'Workload & Aplikasi Aman',
          leaves: [
            'Segmentasi VPC: public/private subnet, SG (stateful Allow) vs NACL (stateless Allow/Deny)',
            'VPC Endpoints: Gateway (S3 & DynamoDB, gratis) vs Interface / PrivateLink (berbayar)',
            'NAT Gateway per AZ (HA) · SSM Session Manager (tanpa SSH/bastion)',
            'Cognito User Pools (auth/JWT) vs Identity Pools (kredensial AWS sementara)',
            'Edge & firewall: CloudFront OAC (ganti OAI), WAF (L7), Shield Std/Adv, Network Firewall, Firewall Manager',
            'Secrets Manager (auto-rotate DB) · GuardDuty · Inspector · Security Hub',
            'Hybrid aman: Site-to-Site VPN (IPsec), Client VPN, Direct Connect + VPN / MACsec'
          ]
        },
        {
          code: '1.3',
          label: 'Kontrol Keamanan Data',
          leaves: [
            'S3 Encryption: SSE-S3 (default), SSE-KMS (audit CloudTrail), DSSE-KMS (2 lapis), SSE-C',
            'AWS KMS: Key Policies (cross-account butuh Key Policy + IAM) & KMS Multi-Region Keys',
            'AWS CloudHSM: single-tenant hardware HSM dikelola pelanggan (FIPS Level 3)',
            'Enkripsi in transit: ACM TLS (sertifikat CloudFront wajib di us-east-1) & aws:SecureTransport',
            'Proteksi & retensi: S3 Versioning, Object Lock (Compliance WORM), AWS Backup Vault Lock',
            'Klasifikasi & audit: Amazon Macie (PII di S3), CloudTrail, Config, Artifact, Audit Manager'
          ]
        }
      ]
    },
    {
      id: 'saa-d2',
      code: 'D2',
      label: 'Arsitektur Tangguh (26%)',
      en: 'Design Resilient Architectures',
      tasks: [
        {
          code: '2.1',
          label: 'Skalabel & Loosely Coupled',
          leaves: [
            'Stateless multi-tier: horizontal scaling (ASG) + simpan session di ElastiCache / DynamoDB',
            'SQS Standard vs FIFO (batas throughput tanpa high throughput mode), Visibility Timeout, DLQ',
            'SNS fan-out ke banyak SQS · EventBridge (rules/SaaS) · Amazon MQ (JMS/AMQP legacy)',
            'Step Functions: Standard (≤1 thn, exactly-once) vs Express (≤5 mnt, volume tinggi)',
            'Lambda limits: maks 15 mnt, RAM ≤10.240 MB (CPU ikut naik), /tmp ≤10 GB, Reserved vs Provisioned',
            'Containers: ECS/EKS on AWS Fargate (ops minimal) vs EC2 launch type',
            'API Gateway (REST/HTTP/WS, Usage Plans) · AppSync (GraphQL) · Transfer Family (SFTP) · MediaConvert'
          ]
        },
        {
          code: '2.2',
          label: 'High Availability & Fault Tolerant',
          leaves: [
            'Multi-AZ tanpa SPOF: ELB + ASG (ELB health check), NAT GW per AZ, RDS Multi-AZ (sinkron HA)',
            'Aurora (6 salinan di 3 AZ, ≤15 replicas, Global Database) & Amazon RDS Proxy',
            'Multi-Region data: DynamoDB Global Tables, Aurora Global DB, S3 CRR (wajib Versioning)',
            'DNS & Global Failover: Route 53 (Failover, Latency, Health Checks) & Global Accelerator',
            'DR Ladder: Backup & Restore → Pilot Light → Warm Standby → Multi-Site Active-Active',
            'Service Quotas di Region DR · AWS X-Ray (distributed tracing) · Immutable Infra (Image Builder)',
            'Reliabilitas app legacy tanpa ubah kode: ASG (Min/Max=1 multi-AZ) + EFS/FSx'
          ]
        }
      ]
    },
    {
      id: 'saa-d3',
      code: 'D3',
      label: 'Arsitektur Berperforma Tinggi (24%)',
      en: 'Design High-Performing Architectures',
      tasks: [
        {
          code: '3.1',
          label: 'Solusi Storage Berperforma Tinggi',
          leaves: [
            'EBS (single-AZ): gp3 (baseline 3.000 IOPS), io2 Block Express (≤256k IOPS), st1/sc1 (non-boot)',
            'EFS (multi-AZ Linux NFS elastis untuk EC2/ECS/Lambda) & EC2 Instance Store (scratch sementara)',
            'FSx: Windows (SMB/AD), Lustre (HPC/ML + S3), NetApp ONTAP (NFS/SMB/iSCSI), OpenZFS',
            'Hybrid & S3 speed: Storage Gateway (S3 File/Volume/Tape), DataSync, Transfer Accel, Multipart'
          ]
        },
        {
          code: '3.2',
          label: 'Solusi Compute Elastis & Cepat',
          leaves: [
            'EC2 instance families (C/M/R/I/G/P/T) · AWS Batch (>15 mnt paralel/Spot) · Amazon EMR',
            'Auto Scaling: Target Tracking berbasis SQS BacklogPerInstance agar tier scale independen',
            'Lambda performance: naikkan RAM (≤10.240 MB) untuk naikkan CPU & /tmp (≤10 GB)',
            'Placement Groups: Cluster (+ ENA/EFA untuk HPC), Spread (≤7/AZ), Partition',
            'Edge & Distributed: CloudFront Functions (sub-ms) vs Lambda@Edge, Wavelength (5G), Local Zones, Outposts'
          ]
        },
        {
          code: '3.3',
          label: 'Solusi Database Berperforma Tinggi',
          leaves: [
            'RDS Multi-AZ (sinkron HA) vs Read Replicas (asinkron read scaling, bisa lintas Region)',
            'Aurora (6 salinan 3 AZ, ≤15 replicas, Serverless v2, Global DB) & RDS Proxy',
            'Caching: ElastiCache Valkey/Redis OSS (Sorted Sets, Multi-AZ) vs Memcached (sederhana) & DAX (DynamoDB µs)',
            'Purpose-built NoSQL: DynamoDB, DocumentDB (MongoDB), Neptune (Graph), Keyspaces (Cassandra)',
            'Migrasi DB: Homogeneous (DMS) vs Heterogeneous (AWS SCT + AWS DMS CDC)'
          ]
        },
        {
          code: '3.4',
          label: 'Arsitektur Jaringan Skalabel',
          leaves: [
            'Load Balancer: ALB (L7 path/host), NLB (L4 TCP/UDP, static IP), GWLB (appliance firewall/IDS)',
            'VPC Peering (1-to-1, non-transitif) vs AWS Transit Gateway (hub regional transitif)',
            'Hybrid: Site-to-Site VPN vs Direct Connect (+ Direct Connect Gateway multi-Region)',
            'Edge: CloudFront (HTTP/S CDN) vs Global Accelerator (2 static Anycast IPs, TCP/UDP backbone)'
          ]
        },
        {
          code: '3.5',
          label: 'Ingest & Transformasi Data',
          leaves: [
            'Streaming: Kinesis Data Streams (real-time, replay) vs Amazon Data Firehose (serverless S3/Parquet) vs MSK',
            'Transfer massal online: AWS DataSync · Storage Gateway · Transfer Family',
            'ETL & Big Data: AWS Glue (CSV/JSON → Parquet + partisi + Data Catalog) · Amazon EMR (Spark)',
            'Data Lake & BI: S3 + Lake Formation (izin kolom/baris) + Athena (SQL) + Redshift + Amazon Quick (QuickSight)'
          ]
        }
      ]
    },
    {
      id: 'saa-d4',
      code: 'D4',
      label: 'Arsitektur Hemat Biaya (20%)',
      en: 'Design Cost-Optimized Architectures',
      tasks: [
        {
          code: '4.1',
          label: 'Storage Hemat Biaya',
          leaves: [
            'S3 classes: Intelligent-Tiering (pola tak tentu), One Zone-IA (recreatable), Glacier Instant (ms), Deep Archive (termurah)',
            'S3 Lifecycle (termasuk AbortIncompleteMultipartUpload) & S3 Requester Pays',
            'EFS Lifecycle ke IA/Archive · migrasi EBS gp2 → gp3 · RDS Storage Auto Scaling',
            'Cost tools: Cost Allocation Tags, Consolidated Billing, Cost Explorer, Budgets, CUR (ke S3 + Athena)'
          ]
        },
        {
          code: '4.2',
          label: 'Compute Hemat Biaya',
          leaves: [
            'Purchasing: On-Demand · Compute SP (EC2/Fargate/Lambda) · EC2 Instance SP · RI (Std/Conv)',
            'Spot Instances (≤90% diskon, stateless/batch) · Dedicated Hosts (BYOL) · Capacity Reservations (jangka pendek)',
            'EC2 Hibernation (simpan RAM ke EBS terenkripsi, hemat compute off-hours + resume cepat)',
            'Rightsizing: AWS Compute Optimizer, AWS Graviton, stop non-prod, konsolidasi 1 ALB (host/path routing)'
          ]
        },
        {
          code: '4.3',
          label: 'Database Hemat Biaya',
          leaves: [
            'Aurora Serverless v2 untuk beban SQL sporadis/dev-test · RDS RI untuk produksi 24/7 (Savings Plans tidak cover RDS)',
            'DynamoDB: On-Demand (lonjakan) → Provisioned + Auto Scaling (+ Reserved Capacity) saat stabil',
            'Hapus lisensi komersial (Oracle/SQL Server) → migrasi ke Aurora/RDS PostgreSQL/MySQL (SCT + DMS)',
            'Cache ElastiCache cegah scale-up DB · bersihkan manual RDS snapshots · arsip data historis ke S3 Parquet + Athena'
          ]
        },
        {
          code: '4.4',
          label: 'Jaringan Hemat Biaya',
          leaves: [
            'Data Transfer: Inbound GRATIS · Same-AZ IP privat GRATIS · Cross-AZ & Inter-Region BERBAYAR',
            'Pasang Gateway VPC Endpoint (GRATIS) untuk S3/DynamoDB agar bebas biaya NAT Gateway',
            'NAT GW per AZ di prod volume besar (hindari cross-AZ) vs 1 NAT GW / NAT instance di dev kecil',
            'CloudFront turunkan egress internet · VPC Peering untuk 2 VPC · Direct Connect egress besar · API GW/WAF throttling'
          ]
        }
      ]
    }
  ]
};
