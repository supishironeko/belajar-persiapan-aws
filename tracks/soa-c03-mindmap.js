/* Complete SOA-C03 Exam Mind Map Data */
window.SOA_MINDMAP = {
  root: {
    code: 'SOA-C03',
    label: 'AWS Certified CloudOps Engineer - Associate'
  },
  flow: [
    { id: 'soa-d1', code: 'D1', label: 'Monitoring & Optimasi (22%)' },
    { id: 'soa-d2', code: 'D2', label: 'Reliabilitas & DR (22%)' },
    { id: 'soa-d3', code: 'D3', label: 'Deployment & Otomasi (22%)' },
    { id: 'soa-d4', code: 'D4', label: 'Keamanan & Kepatuhan (16%)' },
    { id: 'soa-d5', code: 'D5', label: 'Jaringan & Konten (18%)' }
  ],
  loopNote: '↺ Log jaringan & CloudWatch Network/Flow/Internet Monitor D5 memberi umpan balik ke alarm & remediasi D1',
  domains: [
    {
      id: 'soa-d1',
      code: 'D1',
      label: 'Monitoring, Remediasi & Optimasi (22%)',
      en: 'Monitoring, Logging, Analysis, Remediation, and Performance Optimization',
      tasks: [
        {
          code: '1.1',
          label: 'Metrik, Alarm, Filter & Dashboard',
          leaves: [
            'CloudWatch Agent: memori, disk & log EC2/ECS/EKS (config di SSM)',
            'Metric Filters, Logs Insights & Anomaly Detection',
            'Composite Alarms: aksi SNS, Lambda & SSM OpsItems (bukan EC2 langsung)',
            'Cross-account, cross-Region dashboards & CloudWatch OAM',
            'AMP + Managed Grafana untuk EKS/ECS & CloudTrail multi-Region',
            'Monitoring workload AI Amazon Bedrock: runtime metrics & invocation logging'
          ]
        },
        {
          code: '1.2',
          label: 'Analisis Masalah & Remediasi Otomatis',
          leaves: [
            'CloudWatch + EventBridge + Lambda / SSM Automation remediasi',
            'EventBridge rules, Input Transformer, retry policy & SQS DLQ',
            'Debug EventBridge: MatchedEvents vs FailedInvocations & IAM policy target',
            'AWS Health Dashboard organizational view + EventBridge untuk jadwal maintenance',
            'SSM Automation runbooks (AWS-owned vs custom) + AWS DevOps Agent & Kiro'
          ]
        },
        {
          code: '1.3',
          label: 'Optimasi Compute, Storage & Database',
          leaves: [
            'Compute Optimizer & EC2 Placement (Cluster / Spread maks 7 per AZ / Partition)',
            'EBS: gp3 (baseline 3.000 IOPS, maks 80.000 IOPS / 2.000 MiB/s), io2 BE, st1/sc1 non-boot',
            'S3: ~3.500 PUT & 5.500 GET/dtk/prefix, multipart >100 MB, Transfer Accel, DataSync',
            'Shared storage: EFS (Elastic + IA lifecycle), FSx (Windows/Lustre/ONTAP), S3 Files',
            'RDS Performance Insights (migrasi ke CloudWatch Database Insights) & RDS Proxy'
          ]
        }
      ]
    },
    {
      id: 'soa-d2',
      code: 'D2',
      label: 'Reliabilitas & Kontinuitas Bisnis (22%)',
      en: 'Reliability and Business Continuity',
      tasks: [
        {
          code: '2.1',
          label: 'Skalabilitas & Elastisitas',
          leaves: [
            'EC2 ASG: Target Tracking, Step, Scheduled, Predictive, Warm Pools & Lifecycle Hooks',
            'Caching: CloudFront, ElastiCache (Valkey/Redis/Memcached), DynamoDB DAX',
            'RDS Read Replicas & Storage Auto Scaling',
            'Aurora Auto Scaling & Aurora Serverless v2',
            'DynamoDB On-Demand vs Provisioned + Auto Scaling'
          ]
        },
        {
          code: '2.2',
          label: 'High Availability & Fault Tolerance',
          leaves: [
            'ELB (ALB/NLB/GWLB), ASG ELB Health Checks & NLB cross-zone load balancing',
            'Debug unhealthy target: SG, NACL, port, path & Matcher status code',
            'Route 53 Health Checks: endpoint, calculated (N dari M), CloudWatch alarm (privat)',
            'Multi-AZ: EC2 ASG, RDS Multi-AZ (HA) vs Read Replica (read scale)',
            'Application Recovery Controller (ARC): Zonal Shift, Zonal Autoshift & Routing Control'
          ]
        },
        {
          code: '2.3',
          label: 'Backup, Versioning, Restore & DR',
          leaves: [
            'AWS Backup: Plans, Vaults, Vault Lock Compliance (WORM), cross-Region/cross-account',
            'DB Restore & Point-in-Time Restore (PITR) -> selalu buat DB/tabel baru',
            'Storage versioning: S3 Versioning (+ Object Lock / MFA Delete) & FSx Shadow Copies',
            'DR Ladder: Backup & Restore -> Pilot Light -> Warm Standby -> Active/Active'
          ]
        }
      ]
    },
    {
      id: 'soa-d3',
      code: 'D3',
      label: 'Deployment, Provisioning & Otomasi (22%)',
      en: 'Deployment, Provisioning, and Automation',
      tasks: [
        {
          code: '3.1',
          label: 'Provisioning & Pemeliharaan Resource',
          leaves: [
            'EC2 Image Builder: pipeline Golden AMI & container image ECR teruji otomatis',
            'CloudFormation: Change Sets, Drift Detection, DeletionPolicy, Stack Policy, cfn-*',
            'Debug deploy: UPDATE_ROLLBACK_FAILED, CAPABILITY_NAMED_IAM, subnet /28 habis IP',
            'Multi-akun/Region: CloudFormation StackSets (service-managed) & AWS RAM',
            'Strategi deploy: Rolling, Blue/Green, Canary (CodeDeploy/ECS/Lambda)',
            'AWS CDK, Terraform (S3 remote state + locking) & Git CI/CD'
          ]
        },
        {
          code: '3.2',
          label: 'Otomasi Manajemen Resource',
          leaves: [
            'SSM Session Manager (tanpa SSH/bastion/port 22) & Run Command berbasis tag',
            'SSM Patch Manager (Baselines, Patch Groups, Maintenance Windows) & State Manager',
            'SSM Parameter Store (config hemat) vs Secrets Manager (rotasi otomatis DB)',
            'Event-driven: S3 Event Notifications, EventBridge, Lambda (maks 30 mnt), Step Functions',
            'Amazon Data Firehose (Parquet ke S3) + Amazon Athena & AWS DevOps Agent'
          ]
        }
      ]
    },
    {
      id: 'soa-d4',
      code: 'D4',
      label: 'Keamanan & Kepatuhan (16%)',
      en: 'Security and Compliance',
      tasks: [
        {
          code: '4.1',
          label: 'Kontrol Akses, Audit & Kepatuhan',
          leaves: [
            'IAM: password policy (khusus IAM user akun itu), MFA, Roles, Federation, conditions',
            'Audit & debug: CloudTrail, IAM Access Analyzer (eksternal & unused), Policy Simulator',
            'Organizations & SCP: tidak memberi izin & tidak kena management account',
            'AWS IAM Identity Center (SSO) & AWS Control Tower landing zone',
            'Trusted Advisor security checks (+ EventBridge) & AWS Config Conformance Packs'
          ]
        },
        {
          code: '4.2',
          label: 'Proteksi Data, Enkripsi & Temuan',
          leaves: [
            'Klasifikasi data (tagging) & Amazon Macie (PII di S3)',
            'AWS KMS: customer managed KMS key (rotasi opsional 90-2.560 hari), S3 Bucket Keys',
            'ACM (TLS in transit): validasi DNS auto-renew; CloudFront wajib di us-east-1',
            'Secrets Manager (alternating-users zero downtime) & EBS encryption by default',
            'Security Hub agregasi GuardDuty, Inspector, Config, Macie + AWS Security Agent'
          ]
        }
      ]
    },
    {
      id: 'soa-d5',
      code: 'D5',
      label: 'Jaringan & Pengiriman Konten (18%)',
      en: 'Networking and Content Delivery',
      tasks: [
        {
          code: '5.1',
          label: 'Fitur VPC, Konektivitas Privat & Biaya',
          leaves: [
            'VPC: Subnets, Route Tables, IGW, NAT GW, IPAM, Egress-Only IGW (IPv6 only)',
            'Security Group (stateful, allow) vs NACL (stateless, explicit Deny, ephemeral ports)',
            'Private: Gateway Endpoint (S3/DDB, gratis), PrivateLink (overlap CIDR), Peering, TGW',
            'Proteksi: Route 53 DNS Firewall, AWS WAF, AWS Shield, AWS Network Firewall',
            'Hemat biaya: Gateway Endpoint (S3/DDB) + NAT GW per AZ (hapus cross-AZ cost)'
          ]
        },
        {
          code: '5.2',
          label: 'DNS (Route 53) & Pengiriman Konten',
          leaves: [
            'Route 53 Resolver: Inbound (lokal->AWS), Outbound (AWS->lokal) & Query Logging',
            '8 Routing Policies: Simple, Weighted, Latency, Failover',
            'Geolocation, Geoproximity (bias), Multivalue Answer (<=8), IP-based + Alias apex',
            'CloudFront (CDN, OAC ke S3 SSE-KMS) vs Global Accelerator (2 static Anycast IP TCP/UDP)'
          ]
        },
        {
          code: '5.3',
          label: 'Troubleshooting Jaringan & Monitor',
          leaves: [
            'Debug VPC/VPN/TGW & VPC Reachability Analyzer (analisis statis tanpa paket)',
            'VPC Flow Logs: hanya metadata (ACCEPT/REJECT), bukan payload paket',
            'ELB Access Logs (502/504), WAF Logs, CloudFront Logs, Container Logs + Athena',
            'CloudFront cache: Cache Policy vs Origin Request Policy, Invalidation vs file berversi',
            'CloudWatch Network Monitor (hybrid), Network Flow Monitor (agen TCP) & Internet Monitor'
          ]
        }
      ]
    }
  ]
};
