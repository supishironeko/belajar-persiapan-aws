/* Complete ANS-C01 Exam Mind Map Data */
window.ANS_MINDMAP = {
  root: {
    code: 'ANS-C01',
    label: 'AWS Certified Advanced Networking - Specialty'
  },
  flow: [
    { id: 'ans-d1', code: 'D1', label: 'Desain Jaringan (30%)' },
    { id: 'ans-d2', code: 'D2', label: 'Implementasi Jaringan (26%)' },
    { id: 'ans-d3', code: 'D3', label: 'Operasi & Optimasi (20%)' },
    { id: 'ans-d4', code: 'D4', label: 'Keamanan & Kepatuhan (24%)' }
  ],
  loopNote: '↺ Temuan audit log, Flow Logs/Traffic Mirroring, dan kepatuhan enkripsi di D4 menyempurnakan topologi & segmentasi di D1',
  domains: [
    {
      id: 'ans-d1',
      code: 'D1',
      label: 'Desain Jaringan (30%)',
      en: 'Network Design',
      tasks: [
        {
          code: '1.1',
          label: 'Layanan Jaringan Edge Global',
          leaves: [
            'CloudFront (L7 HTTP/S): OAC (ganti OAI), Signed URL/Cookie, Field-Level Encryption, Origin Shield, ACM wajib di us-east-1',
            'Edge compute: CloudFront Functions (sub-ms, Viewer Req/Resp) vs Lambda@Edge (Regional Edge Cache, body/network)',
            'Global Accelerator (L4 TCP/UDP): 2 IP Anycast statis, endpoint weights, client affinity, custom routing, failover tanpa TTL DNS',
            'Integrasi Edge dengan ALB/NLB, S3, dan API Gateway (Regional API + CloudFront milik sendiri untuk kontrol penuh)'
          ]
        },
        {
          code: '1.2',
          label: 'Solusi DNS Publik, Privat & Hybrid',
          leaves: [
            'Route 53 Alias (gratis di zone apex) vs CNAME · Traffic Policies · Health Checks (CloudWatch Alarm untuk endpoint privat)',
            '8 Routing Policies: Simple, Weighted, Latency, Failover, Geolocation, Geoproximity (+ bias), Multivalue, IP-based',
            'DNSSEC signing (KSK = asymmetric CMK KMS di us-east-1 + DS record di parent) & Resolver DNSSEC validation',
            'Logging DNS: Public query log (CW Logs us-east-1) vs Resolver query log (CW Logs / S3 / Firehose Regional)',
            'Hybrid & Multi-Akun: Inbound/Outbound Resolver Endpoints, share rules via RAM, Route 53 Profiles, PHZ cross-account via CLI/API'
          ]
        },
        {
          code: '1.3',
          label: 'Arsitektur Load Balancing (L3/L4/L7)',
          leaves: [
            'ALB (L7 HTTP/S/gRPC): TLS termination, WAF, OIDC/Cognito, sticky cookies, LOR, cross-zone ON default',
            'NLB (L4 TCP/UDP/TLS): static IP/AZ, preserve client IP, Proxy Protocol v2, NLB Security Groups, TLS listener vs TCP passthrough, cross-zone OFF',
            'GWLB (L3 transparan): enkapsulasi GENEVE UDP 6081 + GWLB Endpoints untuk armada firewall/IDS pihak ketiga, cross-zone OFF',
            'EKS AWS Load Balancer Controller: Ingress → ALB · Service type LoadBalancer → NLB · IP target mode langsung ke pod'
          ]
        },
        {
          code: '1.4',
          label: 'Desain Logging & Monitoring Jaringan',
          leaves: [
            'CloudWatch metrics (DX optical light, VPN TunnelState, NAT ErrorPortAllocation, TGW drops) + CW Agent ENA ethtool metrics',
            'VPC Flow Logs: custom fields (pkt-srcaddr, pkt-dstaddr, tcp-flags, flow-direction, traffic-path) · TIDAK menangkap DNS .2, DHCP, IMDS 169.254.169.254, Windows activation',
            'VPC Traffic Mirroring: sumber Nitro ENI → VXLAN UDP 4789 → target ENI / NLB / GWLB Endpoint (full pcap/DPI)',
            'TGW Network Manager (peta global + Route Analyzer) · VPC Reachability Analyzer (uji jalur statis tanpa paket live)'
          ]
        },
        {
          code: '1.5',
          label: 'Routing & Konektivitas Hybrid (DX/VPN/SD-WAN)',
          leaves: [
            'Prioritas rute: LPM menang pertama → VPC Static > Propagated → DX > VPN → DX Local Pref (7224:7300 > 7200 > 7100) → AS_PATH terpendek',
            'Public VIF scope communities: 7224:9100 (local Region) · 7224:9200 (continent) · 7224:9300 (global)',
            'Direct Connect: Dedicated (1/10/100/400 Gbps, LAG sama speed/device, MACsec) vs Hosted · VIF (Private/Public/Transit) · DXGW (global, SiteLink site-to-site, bukan VPC↔VPC) · High vs Max Resiliency · BFD',
            'VPN: 2 tunnel (~1,25 Gbps) · ECMP & Accelerated VPN khusus TGW (bukan VGW) · Private IP VPN over DX · Client VPN · TGW Connect (GRE + BGP untuk SD-WAN)'
          ]
        },
        {
          code: '1.6',
          label: 'Konektivitas Multi-Akun, Multi-Region & Multi-VPC',
          leaves: [
            'VPC Peering: 1-ke-1 non-transitif, 0 biaya per jam/GB, intra-Region 9001 MTU (inter-Region 1500), referensi SG intra-Region',
            'Transit Gateway: hub transitif, route domains (association/propagation), Appliance Mode, Inter-Region Peering (static routes), Multicast',
            'VPC Sharing (RAM): hemat IP & bebas biaya TGW/peering · participant TIDAK bisa ubah subnet/route table owner',
            'Overlapping CIDRs: AWS PrivateLink (unidirectional NLB + Interface Endpoint), Private NAT GW + secondary CIDR, atau Amazon VPC Lattice (L7)'
          ]
        }
      ]
    },
    {
      id: 'ans-d2',
      code: 'D2',
      label: 'Implementasi Jaringan (26%)',
      en: 'Network Implementation',
      tasks: [
        {
          code: '2.1',
          label: 'Implementasi Hybrid On-Premises ↔ AWS',
          leaves: [
            'Fisik DX: unduh LOA-CFA → cross-connect fiber single-mode → 802.1Q VLAN unik per VIF → BGP + MD5 + BFD',
            'TGW tidak auto-propagate ke VPC subnet route table → wajib tambah static route / prefix list di VPC RT menuju TGW',
            'TGW Connect: transport attachment (VPC/DX) + Connect peer (GRE + eBGP pada inner CIDR 169.254.x.x/29)',
            'Berbagi TGW & resource via AWS RAM (+ Auto-accept di Organizations) · Validasi pakai Route Analyzer & Reachability Analyzer'
          ]
        },
        {
          code: '2.2',
          label: 'Implementasi Multi-Akun, Multi-Region & Multi-VPC',
          leaves: [
            'Hub-and-spoke TGW: subnet khusus /28 per AZ · Spoke RT (0.0.0.0/0 → Inspection) + Inspection RT (+ Appliance Mode ON)',
            'PrivateLink Private DNS name (verifikasi TXT domain) · Private ECR butuh ecr.api + ecr.dkr + S3 Gateway Endpoint',
            'DHCP Option Sets bersifat immutable (buat baru + asosiasikan) · Customer-Managed Prefix Lists (share via RAM)',
            'Service discovery: AWS Cloud Map / ECS Service Connect / VPC Lattice (AWS App Mesh DIHENTIKAN — jangan pilih untuk desain baru) · Client VPN SAML/AD'
          ]
        },
        {
          code: '2.3',
          label: 'Implementasi DNS Hybrid & Multi-Akun Kompleks',
          leaves: [
            'Delegasi subdomain lintas akun: Hosted Zone anak + 4 NS record di Hosted Zone induk · Reverse DNS = PTR di in-addr.arpa',
            'Split-horizon DNS: Public HZ + Private HZ bernama sama · Resolver Endpoint butuh ≥2 IP di 2 AZ + SG buka UDP & TCP 53',
            'Resolver rule most-specific wins: buat tipe SYSTEM untuk mengecualikan subdomain AWS dari FORWARD rule induknya',
            'Cross-account PHZ (authorize + associate CLI/API) · Route 53 Profiles + RAM · DNSSEC (KSK KMS us-east-1 + DS)'
          ]
        },
        {
          code: '2.4',
          label: 'Otomasi & Konfigurasi Infrastruktur Jaringan',
          leaves: [
            'IaC: CloudFormation (+ StackSets multi-akun & Drift Detection), AWS CDK (construct reusable), CLI/SDK',
            'Hindari hardcoding CIDR/AZ/Subnet ID: pakai Amazon VPC IPAM, Fn::Cidr, Fn::GetAZs, Parameters, dan SSM Parameter Store (lepas kunci Export/ImportValue)',
            'Otomasi event-driven: CloudTrail / AWS Config / TGW Events → EventBridge → Lambda + SNS + SQS (auto-PHZ, auto-remediate SG 0.0.0.0/0)',
            'Efisiensi biaya IaC: Conditions per environment (centralized non-prod NAT/endpoints + Gateway Endpoint S3/DDB gratis + cleanup EIP)'
          ]
        }
      ]
    },
    {
      id: 'ans-d3',
      code: 'D3',
      label: 'Operasi & Optimasi Jaringan (20%)',
      en: 'Network Management and Operation',
      tasks: [
        {
          code: '3.1',
          label: 'Pemeliharaan Routing & Kuota Hybrid',
          leaves: [
            'Batas 100 prefix BGP pada Private/Transit VIF & VGW (melebihi → sesi BGP drop ke Idle) → wajib BGP Route Summarization',
            'DXGW ↔ TGW: pastikan VPC CIDR baru masuk daftar Allowed Prefixes · TGW RT static (termasuk Blackhole) mengalahkan propagated',
            'Gateway Endpoint S3/DDB hanya lokal VPC (tidak bisa dari on-prem) → gunakan Interface Endpoint S3 untuk on-prem',
            'Jebakan Prefix List: memakan kuota VPC RT/SG sebesar max-entries (bukan 1) · Cek CloudWatch DX ConnectionLightLevelRx/Tx & Health Dashboard'
          ]
        },
        {
          code: '3.2',
          label: 'Monitoring & Troubleshooting Trafik',
          leaves: [
            'Clue Flow Logs: Inbound 443 ACCEPT + Outbound ephemeral port REJECT = NACL stateless lupa buka ephemeral ports 1024–65535',
            'Clue Flow Logs log-status: OK · NODATA (tanpa trafik) · SKIPDATA (record log terlewat, bukan bukti packet loss)',
            'Clue NAT GW ErrorPortAllocation = SNAT port exhaustion (~55k/EIP ke 1 tujuan) → tambah secondary Elastic IP / NAT GW',
            'Ping kecil lolos tapi transfer besar/TLS macet = MTU mismatch / PMTUD blackhole → izinkan ICMP Fragmentation Needed (Type 3 Code 4) & MSS clamp 1406 (VPN)',
            'VPC Traffic Mirroring (VXLAN UDP 4789) untuk packet shaping · Otomasi verifikasi connectivity intent via API Reachability Analyzer'
          ]
        },
        {
          code: '3.3',
          label: 'Optimasi Performa, Reliabilitas & Biaya',
          leaves: [
            'MTU: VPC & Intra-Region Peering = 9001 · TGW & DX Transit VIF = 8500 · DX Private VIF ≤ 9001 · IGW & Inter-Region Peering = 1500 · VPN = 1446 (MSS 1406)',
            'Network Interface: ENA (+ ENA Express SRD) untuk high PPS/P99 TCP/UDP vs EFA (OS-bypass) + Cluster Placement Group untuk HPC/MPI',
            'Pangkas bandwidth & biaya: TGW Multicast (ganti unicast), shortcut VPC Peering untuk 2 VPC besar, CloudFront + OAC, Direct Connect egress, NAT GW per AZ / private zonal DNS',
            'IP depletion (ASG/EKS): Primary CIDR & subnet tak bisa resize → tambah Secondary IPv4 CIDR block + subnet baru (atau IPv6 / Prefix Delegation)'
          ]
        }
      ]
    },
    {
      id: 'ans-d4',
      code: 'D4',
      label: 'Keamanan, Kepatuhan & Tata Kelola (24%)',
      en: 'Network Security, Compliance, and Governance',
      tasks: [
        {
          code: '4.1',
          label: 'Kontrol Keamanan & Kepatuhan Jaringan',
          leaves: [
            'Inbound: AWS WAF (L7 SQLi/XSS/bot), Shield Std/Adv (24/7 SRT + DDoS cost protection), IGW Ingress Routing (Edge Association → Firewall/GWLBE), cegah bypass CloudFront (Prefix List + custom header)',
            'AWS Network Firewall: stateless + stateful Suricata IDS/IPS & SNI/FQDN egress filtering · Model Distributed, Centralized (TGW Appliance Mode ON!), Combined',
            'GWLB (GENEVE UDP 6081) untuk autoscaling appliance NGFW pihak ketiga · Route 53 Resolver DNS Firewall blokir C2 di layer DNS',
            'SG (stateful Allow-only) vs NACL (stateless explicit IP Deny) · VPC Endpoint Policy (aws:ResourceOrgID cegah S3 exfiltration) · DX Failover Testing'
          ]
        },
        {
          code: '4.2',
          label: 'Validasi & Audit Lewat Logging & Monitoring',
          leaves: [
            'AWS Firewall Manager (Organizations): enforce & audit terpusat WAF, Shield Advanced, Security Groups, Network Firewall, dan DNS Firewall',
            'Korelasi log multi-TB: VPC Flow Logs (Apache Parquet + Hive partitions) + ALB/CloudFront Access Logs di S3 + Amazon Athena',
            'Real-time SIEM: CloudFront Real-Time Logs (Kinesis Data Streams) & WAF/Resolver/NFW logs (Amazon Data Firehose) · CW Metric Filter → Custom Metric → Alarm',
            'Audit control-plane: CloudTrail (SIAPA ubah SG/RT) + Config (riwayat JSON sebelum/sesudah) + Trusted Advisor + VPC Network Access Analyzer (nol jalur IGW tak sengaja)'
          ]
        },
        {
          code: '4.3',
          label: 'Kerahasiaan Data & Komunikasi (Enkripsi)',
          leaves: [
            'Direct Connect TIDAK terenkripsi default → Private IP VPN over DX Transit VIF (TGW, tanpa IP publik) · Public VIF + VPN (VGW) · MACsec (L2 line-rate di Dedicated DX hop colocation)',
            'Shared Responsibility: AWS auto-encrypt TGW Inter-Region Peering & Inter-Region VPC Peering; pelanggan wajib urus TLS/IPsec aplikasi & hybrid',
            'Sertifikat: ACM publik (CloudFront wajib us-east-1, ALB/NLB Region lokal, DNS validation auto-renew) vs AWS Private CA (dulu ACM PCA, internal PKI/mTLS/Client VPN + RAM)',
            'Enkripsi in transit: S3 Deny aws:SecureTransport=false · RDS rds.force_ssl=1 · NLB TLS listener (ACM) vs TCP passthrough · DNSSEC (integritas) + Resolver DoH (enkripsi DNS)'
          ]
        }
      ]
    }
  ]
};
