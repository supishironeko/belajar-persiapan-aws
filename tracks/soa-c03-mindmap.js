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
  loopNote: '↺ Log jaringan & CloudWatch Network/Internet Monitor D5 memberi umpan balik ke alarm & remediasi D1',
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
            'CloudWatch Agent: memori, disk & log (config di SSM)',
            'Metric Filters, Logs Insights & Anomaly Detection',
            'Composite Alarms: aksi hanya SNS & SSM OpsItems',
            'Cross-account, cross-Region dashboards & OAM',
            'AMP + Managed Grafana untuk ECS/EKS & CloudTrail',
            'Notifikasi via Amazon SNS & AWS User Notifications'
          ]
        },
        {
          code: '1.2',
          label: 'Analisis Masalah & Remediasi Otomatis',
          leaves: [
            'CloudWatch + EventBridge + Lambda / SSM remediasi',
            'EventBridge rules, Input Transformer, retry & SQS DLQ',
            'Debug EventBridge: event pattern & target IAM policy',
            'SSM Automation runbooks: AWS-owned vs custom',
            'Dukungan ops modern: AWS DevOps Agent & Kiro'
          ]
        },
        {
          code: '1.3',
          label: 'Optimasi Compute, Storage & Database',
          leaves: [
            'Compute Optimizer & EC2 Placement (Cluster/Spread≤7/Partition)',
            'EBS: gp3 (3.000 IOPS, 125 MiB/s), gp2 burst, io2 BE, st1/sc1 non-boot',
            'S3: ~3.500 PUT & 5.500 GET/dtk/prefix, multipart >100 MB, Transfer Accel',
            'Shared storage: EFS (lifecycle/throughput), FSx (4 varian), S3 Files',
            'RDS Performance Insights (wait events, top SQL) & RDS Proxy'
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
            'EC2 ASG: Target Tracking, Step, Scheduled, Predictive, Warm Pools',
            'Caching: CloudFront, ElastiCache (Valkey/Redis/Memcached), DAX',
            'RDS Read Replicas & Storage Auto Scaling',
            'Aurora Auto Scaling & Aurora Serverless v2',
            'DynamoDB On-Demand vs Provisioned + Auto Scaling'
          ]
        },
        {
          code: '2.2',
          label: 'High Availability & Fault Tolerance',
          leaves: [
            'ELB (ALB/NLB/GWLB) & ASG ELB Health Checks',
            'Debug unhealthy target: SG, NACL, port, path, status code',
            'Route 53 Health Checks: endpoint, calculated, CloudWatch alarm',
            'Multi-AZ: EC2 ASG, RDS Multi-AZ (HA) vs Read Replica (read)',
            'Application Recovery Controller (ARC): readiness, routing, zonal shift'
          ]
        },
        {
          code: '2.3',
          label: 'Backup, Versioning, Restore & DR',
          leaves: [
            'AWS Backup: Plans, Vaults, Vault Lock (WORM), cross-Region/account',
            'DB Restore & Point-in-Time Restore (PITR) sesuai RTO/RPO',
            'Storage versioning: S3 Versioning (+ Object Lock) & FSx snapshots',
            'DR Ladder: Backup & Restore → Pilot Light → Warm Standby → Active/Active'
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
            'EC2 Image Builder (Golden AMI & container image ke ECR)',
            'CloudFormation: Change Sets, Drift, DeletionPolicy, Stack Policy, cfn-*',
            'Debug deploy: UPDATE_ROLLBACK_FAILED, IAM perms, subnet IP habis',
            'Multi-akun/Region: CloudFormation StackSets & AWS RAM',
            'Strategi deploy: Rolling, Blue/Green, Canary (CodeDeploy/ECS/Lambda)',
            'AWS CDK, Terraform (state/HCL) & Git'
          ]
        },
        {
          code: '3.2',
          label: 'Otomasi Manajemen Resource',
          leaves: [
            'SSM Session Manager (tanpa SSH/bastion) & Run Command',
            'SSM Patch Manager (Baselines, Maintenance Windows) & State Manager',
            'SSM Parameter Store vs Secrets Manager (rotasi otomatis)',
            'Event-driven: S3 Event Notifications, EventBridge, Lambda, Step Functions',
            'Amazon Data Firehose + Amazon Athena untuk pipeline log'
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
            'IAM: password policy, MFA, Roles, Federation, resource policy, conditions',
            'Audit & debug: CloudTrail, IAM Access Analyzer, IAM Policy Simulator',
            'Organizations & SCP: tidak memberi izin & tidak kena management account',
            'AWS IAM Identity Center (SSO) & AWS Control Tower',
            'Trusted Advisor security checks & AWS Config Conformance Packs'
          ]
        },
        {
          code: '4.2',
          label: 'Proteksi Data, Enkripsi & Temuan',
          leaves: [
            'Klasifikasi data (tagging) & Amazon Macie (PII di S3)',
            'AWS KMS: Key Policy, CMK auto-rotation opsional & periodenya fleksibel',
            'ACM (TLS in transit): sertifikat untuk CloudFront wajib di us-east-1',
            'Secrets Manager (rotasi otomatis) vs SSM Parameter Store SecureString',
            'Security Hub agregasi GuardDuty, Inspector, Config, Macie (+ Security Agent)'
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
            'Security Group (stateful, allow) vs NACL (stateless, ephemeral ports)',
            'Private: Gateway Endpoint (S3/DDB), Interface/PrivateLink, Peering, TGW',
            'Proteksi: DNS Firewall, AWS WAF, AWS Shield, AWS Network Firewall',
            'Hemat biaya: Gateway Endpoint + NAT GW per AZ (cegah cross-AZ cost)'
          ]
        },
        {
          code: '5.2',
          label: 'DNS (Route 53) & Pengiriman Konten',
          leaves: [
            'Route 53 Resolver: Inbound (on-prem→AWS) & Outbound (AWS→on-prem)',
            '8 Routing Policies: Simple, Weighted, Latency, Failover',
            'Geolocation, Geoproximity, Multivalue Answer, IP-based + Query Logging',
            'CloudFront (CDN, OAC ke S3) vs Global Accelerator (anycast IP TCP/UDP)'
          ]
        },
        {
          code: '5.3',
          label: 'Troubleshooting Jaringan & Monitor',
          leaves: [
            'Debug VPC/VPN/TGW & VPC Reachability Analyzer (tanpa kirim paket)',
            'VPC Flow Logs: hanya metadata (ACCEPT/REJECT), bukan isi paket',
            'ELB Access Logs, WAF Logs, CloudFront Logs, Container Logs + Athena',
            'CloudFront cache: rapikan Cache Key, TTL/Cache-Control, Invalidation',
            'CloudWatch Network Monitor (hybrid) & Internet Monitor (internet publik)'
          ]
        }
      ]
    }
  ]
};
