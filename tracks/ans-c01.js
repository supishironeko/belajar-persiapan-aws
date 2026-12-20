/* Data materi AWS Certified Advanced Networking - Specialty (ANS-C01)
   Selaras dengan exam-topics-ans-c01.md (4 domain, task 1.1–4.3, dan kamus layanan & protokol). */
window.TRACK_ANS = {
  code: 'ANS-C01',
  name: 'AWS Certified Advanced Networking - Specialty',
  note: 'Peta 4 domain jaringan lanjutan AWS tingkat Specialty: desain arsitektur jaringan, implementasi hybrid & multi-akun, operasi & troubleshooting, serta keamanan, kepatuhan & tata kelola.',
  hero: {
    title: 'Empat domain, satu alur arsitektur jaringan AWS',
    lead: 'Mulai dengan merancang topologi edge, DNS, load balancing, hybrid, dan multi-VPC (Domain 1), terapkan konfigurasi koneksi, routing, DNS hybrid, dan otomasi IaC (Domain 2), kelola operasi harian, bedah log/paket untuk troubleshooting, serta optimalkan performa & biaya jaringan (Domain 3), lalu kunci keamanan perimeter, audit trafik, dan enkripsi data in transit (Domain 4). Klik domain mana saja untuk lompat ke materinya.',
    loop: '<b>↺ Alurnya berputar:</b> hasil audit keamanan, temuan VPC Flow Logs/Traffic Mirroring, dan kebutuhan kepatuhan enkripsi di Domain 4 sering menuntut revisi topologi segmentasi, route domain Transit Gateway, atau jalur enkripsi hybrid kembali ke <b>Domain 1</b>.'
  },
  domains: [
    {
      id: 'ans-d1',
      n: 1,
      name: 'Network Design',
      idn: 'Desain Jaringan',
      weight: '30%',
      one: 'Rancang edge (CloudFront, Global Accelerator), DNS hybrid Route 53, load balancing L3/L4/L7, visibilitas log, hybrid BGP/DX/VPN, dan topologi multi-VPC.',
      to: 'Setelah cetak biru topologi dan routing beres, wujudkan konfigurasi koneksi, DNS hybrid, dan otomasi IaC di Domain 2.',
      intro: 'Domain terbesar di ANS-C01 (30%). Ujian Specialty tidak sekadar tanya fungsi layanan, tapi menguji kemampuan memilih pola arsitektur jaringan yang tepat: edge global, resolusi DNS kompleks, perilaku load balancer, strategi BGP di Direct Connect/VPN, sampai desain multi-akun dan solusi CIDR overlap.',
      from: 'Titik awal siklus desain jaringan. Semua konfigurasi BGP, DNS forwarding, troubleshooting MTU, dan firewall di domain berikutnya bertumpu pada arsitektur yang dirancang di sini.',
      next: '<b>Domain 2:</b> cetak biru topologi hybrid, multi-VPC, dan DNS ini langsung diterjemahkan ke implementasi fisik/logis, Route 53 Resolver, dan otomasi IaC.',
      flows: [
        {
          t: 'Topologi hybrid & pemilihan jalur BGP (On-Prem ↔ AWS)',
          s: [
            ['On-Prem / Colo', 'Customer Router · Cross-connect + LOA-CFA · 802.1Q VLAN / LAG / MACsec'],
            ['Jalur Hybrid', 'Direct Connect (Private/Public/Transit VIF) · Site-to-Site VPN (IPsec/ECMP)'],
            ['Gateway AWS', 'DX Gateway (global, non-transitif*) → VGW atau Transit Gateway'],
            ['Evaluasi Rute', '1. Longest Prefix Match → 2. VPC Static > Propagated → 3. DX > VPN → 4. BGP Local Pref / AS_PATH']
          ],
          lp: '<b>Aturan emas routing AWS:</b> <b>Longest Prefix Match selalu menang pertama</b>! Jika prefix sama persis, <b>Static route VPC mengalahkan propagated route</b>, dan <b>Direct Connect mengalahkan Site-to-Site VPN</b>. (*DXGW mendukung site-to-site lewat SiteLink, bukan VPC↔VPC).'
        },
        {
          t: 'Alur resolusi DNS hybrid (Route 53 Resolver)',
          s: [
            ['On-Prem → AWS', 'DNS On-Prem conditional forwarder → Route 53 Resolver Inbound Endpoint (ENI) → Private Hosted Zone'],
            ['AWS → On-Prem', 'EC2/VPC (.2 resolver) → Resolver Outbound Forwarding Rule (share via RAM) → Outbound Endpoint → DNS On-Prem'],
            ['Global Public', 'Klien Internet → Route 53 Public Hosted Zone (Alias/Routing Policy/Health Check/DNSSEC) → Edge/ALB/NLB']
          ],
          lp: '<b>Jangan terbalik:</b> <b>Inbound Endpoint</b> menerima query <i>MASUK</i> ke AWS dari on-prem; <b>Outbound Endpoint</b> + Forwarding Rule mengirim query <i>KELUAR</i> dari AWS ke DNS on-prem.'
        }
      ],
      tasks: [
        {
          c: '1.1',
          t: 'Desain layanan jaringan edge untuk performa & trafik global',
          d: 'Pola desain Amazon CloudFront, AWS Global Accelerator, integrasi dengan ELB/API Gateway, serta evaluasi trafik global inbound & outbound.',
          p: [
            '<b>Amazon CloudFront (CDN L7 HTTP/HTTPS)</b>: menyajikan konten statis dan dinamis lewat ratusan Edge Locations + Regional Edge Caches untuk memangkas latensi dan biaya egress. Kunci akses origin S3 memakai <b>Origin Access Control (OAC)</b> (menggantikan OAI). Lindungi konten privat dengan <b>Signed URLs</b> (satu file/RTMP) atau <b>Signed Cookies</b> (banyak file/HLS), dan enkripsi field sensitif memakai <b>Field-Level Encryption</b>. Tambahkan <b>Origin Shield</b> sebagai lapisan cache terpusat untuk mengurangi beban ke origin. Ingat: <b>sertifikat ACM untuk CloudFront WAJIB dibuat/diimpor di <code>us-east-1</code></b>.',
            '<b>Compute di Edge (CloudFront Functions vs Lambda@Edge)</b>: pakai <b>CloudFront Functions</b> (JavaScript ringan, eksekusi sub-milidetik di Edge Location, <i>Viewer Request/Response</i> saja, tanpa akses jaringan/body) untuk rewrite URL, manipulasi header, dan validasi JWT cepat. Pakai <b>Lambda@Edge</b> (Node.js/Python di Regional Edge Cache, mendukung <i>Viewer &amp; Origin Request/Response</i>, boleh akses body &amp; jaringan eksternal) untuk logika berat seperti A/B testing dinamis atau autentikasi kompleks.',
            '<b>AWS Global Accelerator (L4 Anycast TCP/UDP)</b>: memberikan <b>2 IP Anycast statis global</b> (cocok untuk allowlist firewall klien!) yang langsung menarik trafik masuk ke <b>AWS global backbone</b> di Edge terdekat, sehingga memangkas jitter dan mempercepat trafik <b>TCP/UDP non-HTTP</b> (gaming, VoIP, IoT, MQTT) maupun HTTP global. Mendukung <b>endpoint weights</b> (traffic dials &amp; weights), <b>client affinity</b> (source IP stickiness), <b>custom routing</b> (memetakan port ke IP/port EC2 spesifik), dan failover lintas Region instan tanpa terhambat <i>DNS TTL caching</i>.',
            '<b>Integrasi Edge dengan ELB &amp; API Gateway + Evaluasi Inbound/Outbound</b>: pasang CloudFront di depan <b>S3, ALB, NLB (via custom origin), atau API Gateway</b> (Edge-optimized API Gateway memakai CloudFront terkelola AWS; Regional API Gateway bisa dipasangi CloudFront sendiri agar kontrol cache &amp; WAF penuh). Global Accelerator terintegrasi langsung dengan <b>ALB, NLB, EC2, dan Elastic IP</b>. Evaluasi arah trafik: untuk distribusi <i>inbound</i> HTTP/cacheable pilih CloudFront; untuk <i>non-HTTP / static IP / instant multi-Region failover</i> pilih Global Accelerator; untuk <i>outbound</i> dari VPC tetap gunakan NAT Gateway/IGW/Egress-Only IGW (bukan layanan edge).',
            '<b>Tabel Keputusan Amazon CloudFront vs AWS Global Accelerator:</b><div class="scroll"><table class="stack"><thead><tr><th>Aspek</th><th>Amazon CloudFront</th><th>AWS Global Accelerator</th></tr></thead><tbody><tr><td data-l="Aspek">Protokol &amp; Layer</td><td data-l="Amazon CloudFront">HTTP/HTTPS (Layer 7) + WebSocket</td><td data-l="AWS Global Accelerator">TCP &amp; UDP (Layer 4, termasuk HTTP/non-HTTP)</td></tr><tr><td data-l="Aspek">Caching di Edge</td><td data-l="Amazon CloudFront">Ya — cache konten statis &amp; dinamis di Edge + Origin Shield</td><td data-l="AWS Global Accelerator">Tidak ada caching; murni akselerasi jalur backbone AWS</td></tr><tr><td data-l="Aspek">Alamat IP</td><td data-l="Amazon CloudFront">Rentang IP dinamis/berubah (prefix list managed)</td><td data-l="AWS Global Accelerator"><b>2 IP Anycast statis global</b> (ideal untuk allowlist firewall)</td></tr><tr><td data-l="Aspek">Failover &amp; Routing</td><td data-l="Amazon CloudFront">Origin Groups (failover antar origin), geo-restriction</td><td data-l="AWS Global Accelerator">Failover lintas Region instan tanpa TTL DNS; traffic dial, weights, client affinity, custom routing</td></tr><tr><td data-l="Aspek">Keamanan &amp; Origin</td><td data-l="Amazon CloudFront">WAF, Shield, OAC (S3), Signed URL/Cookie, Field-Level Encryption, ACM di <code>us-east-1</code></td><td data-l="AWS Global Accelerator">Shield (DDoS L3/L4); target ALB, NLB, EC2, EIP (bisa lintas Region)</td></tr></tbody></table></div>'
          ],
          k: [
            ['2 static global IP addresses for client firewall allowlist', '→ AWS Global Accelerator (Anycast IP)'],
            ['accelerate global UDP / VoIP / MQTT / gaming traffic', '→ AWS Global Accelerator (TCP/UDP backbone)'],
            ['instant multi-Region failover without DNS TTL caching delay', '→ AWS Global Accelerator'],
            ['cache static/dynamic HTTP content and cut S3 egress cost', '→ Amazon CloudFront (+ OAC & Origin Shield)'],
            ['sub-ms header rewrite or URL redirect at CloudFront edge', '→ CloudFront Functions (Viewer Req/Resp)'],
            ['inspect request body or call external auth API at CloudFront', '→ Lambda@Edge (Origin/Viewer Req/Resp)'],
            ['ACM TLS certificate for CloudFront distribution', '→ wajib dibuat di Region us-east-1'],
            ['restrict multiple private HLS video files via CloudFront', '→ CloudFront Signed Cookies (Signed URL untuk 1 file)']
          ],
          s: ['Amazon CloudFront', 'AWS Global Accelerator', 'Elastic Load Balancing (ELB)', 'Amazon API Gateway', 'Amazon S3', 'AWS Certificate Manager (ACM)', 'AWS WAF', 'AWS Shield']
        },
        {
          c: '1.2',
          t: 'Desain solusi DNS publik, privat, dan hybrid',
          d: 'Protokol DNS, DNSSEC, logging/monitoring DNS, fitur Route 53 (Alias, traffic policies, health checks, routing policies), Resolver hybrid, multi-akun, dan registrasi domain.',
          p: [
            '<b>Protokol DNS, Delegasi &amp; DNSSEC</b>: kuasai record kunci (<code>A</code> IPv4, <code>AAAA</code> IPv6, <code>CNAME</code> alias non-apex, <code>NS</code> delegasi subdomain ke hosted zone lain, <code>SOA</code>, <code>TXT</code>, <code>PTR</code> reverse DNS, <code>MX</code>, <code>CAA</code>) serta pengaruh <b>TTL</b> terhadap kecepatan failover vs beban query. Untuk mencegah spoofing DNS, aktifkan <b>DNSSEC signing</b> di Route 53 Public Hosted Zone: <b>Key-Signing Key (KSK)</b> wajib memakai <b>customer managed asymmetric KMS key di Region <code>us-east-1</code></b>, lalu tambahkan <b>DS record</b> di parent zone/registrar agar membentuk <i>chain of trust</i>. Di sisi VPC, aktifkan <b>Route 53 Resolver DNSSEC validation</b> agar resolver memvalidasi tanda tangan DNS.',
            '<b>Logging &amp; Monitoring DNS</b>: bedakan dua jenis log! <b>Public DNS query logging</b> mencatat query ke Public Hosted Zone dan <b>log group CloudWatch Logs-nya WAJIB di <code>us-east-1</code></b>. Sedangkan <b>Route 53 Resolver query logging</b> mencatat query DNS dari resource di dalam VPC dan bisa dikirim ke <b>CloudWatch Logs, Amazon S3, atau Amazon Data Firehose</b> di Region VPC terkait. Pantau juga metrik <code>HealthCheckStatus</code> di CloudWatch.',
            '<b>Fitur Route 53 &amp; Routing Policies</b>: gunakan <b>Alias records</b> untuk menunjuk resource AWS (CloudFront, ALB/NLB, S3 website, API GW, Global Accelerator, VPC endpoint) — bekerja di <b>zone apex</b> (root domain) dan <b>gratis</b> untuk query ke target AWS (CNAME tidak bisa di apex dan berbayar). Gunakan <b>Traffic Policies</b> untuk merancang pohon routing visual kompleks, dan <b>Health Checks</b> (endpoint check, calculated check, atau CloudWatch alarm check — cocok untuk resource privat!). Kuasai semua <b>8 Routing Policies</b>: <b>Simple</b>, <b>Weighted</b> (persentase/canary), <b>Latency</b> (Region tercepat), <b>Failover</b> (Active-Passive dengan health check), <b>Geolocation</b> (berdasar negara/benua untuk kepatuhan), <b>Geoproximity</b> (jarak geografis + <i>bias</i> via Traffic Flow), <b>Multivalue Answer</b> (maks 8 IP sehat acak), dan <b>IP-Based</b> (berdasar CIDR klien/ISP).',
            '<b>Public vs Private Hosted Zone, Multi-Akun &amp; Hybrid Resolver</b>: gunakan <b>Public Hosted Zone</b> untuk internet dan <b>Private Hosted Zone (PHZ)</b> untuk resolusi internal VPC (mendukung <i>split-horizon DNS</i> dengan nama domain sama). Untuk mengasosiasikan <b>PHZ lintas akun AWS</b>, pemilik PHZ harus menjalankan <i>authorize</i> lalu akun VPC menjalankan <i>associate</i> lewat <b>AWS CLI/API/SDK</b> (tidak tersedia langsung di console). Untuk hybrid, pasang <b>Route 53 Resolver Inbound Endpoint</b> (on-prem → AWS) dan <b>Outbound Endpoint + Forwarding Rules</b> (AWS → on-prem); bagikan forwarding rules lintas akun lewat <b>AWS RAM</b>. Untuk skala besar multi-akun/multi-VPC, <b>Route 53 Profiles</b> memungkinkan berbagi konfigurasi DNS (seperti PHZ, Resolver rules, dan DNS Firewall) secara terpusat lintas akun. Kelola juga <b>domain registration</b> (registrasi baru, transfer domain, transfer lock, auto-renew) di Route 53.'
          ],
          k: [
            ['point zone apex (example.com) to ALB or CloudFront', '→ Route 53 Alias record (CNAME dilarang di apex)'],
            ['enable DNSSEC signing on Route 53 public hosted zone', '→ Asymmetric CMK KMS di us-east-1 (KSK) + DS record di parent'],
            ['log public DNS queries vs VPC internal DNS queries', '→ Public query log (CW Logs us-east-1) vs Resolver query log'],
            ['associate Private Hosted Zone with VPC in another account', '→ Authorize + Associate via CLI/API (bukan console)'],
            ['share Route 53 Resolver forwarding rules across accounts', '→ AWS RAM (atau Route 53 Profiles untuk konfigurasi DNS terpusat)'],
            ['route users based on country compliance vs lowest RTT', '→ Geolocation routing vs Latency-based routing'],
            ['shift traffic geographically using a bias value', '→ Geoproximity routing (Traffic Flow)'],
            ['route clients based on their source IP / ISP CIDR blocks', '→ IP-based routing'],
            ['health check for private internal endpoint in VPC', '→ CloudWatch Alarm-backed Route 53 Health Check']
          ],
          s: ['Amazon Route 53', 'Route 53 Resolver', 'Route 53 Profiles', 'AWS RAM', 'AWS KMS', 'Amazon CloudWatch', 'Amazon VPC']
        },
        {
          c: '1.3',
          t: 'Desain solusi load balancing untuk HA, skalabilitas & keamanan',
          d: 'Cara kerja LB di OSI L3/L4/L7, tipe ELB (ALB/NLB/GWLB), konektivitas internal/eksternal, scaling, integrasi EKS/WAF/ACM, opsi konfigurasi, target group, dan TLS.',
          p: [
            '<b>Load Balancing OSI Layer 3, 4, dan 7</b>: pilih tipe ELB sesuai lapisan OSI dan kebutuhan trafik. <b>Application Load Balancer (ALB — Layer 7)</b> memahami HTTP/HTTPS/gRPC/WebSocket, mendukung routing berbasis path/host/header/query string, autentikasi OIDC/Cognito, integrasi <b>AWS WAF</b>, dan target EC2/IP/Lambda. <b>Network Load Balancer (NLB — Layer 4)</b> menangani jutaan request/detik dengan latensi ultra-rendah untuk TCP/UDP/TLS, punya <b>static IP / Elastic IP per AZ</b>, serta mendukung <b>Security Groups</b> (saat dibuat). <b>Gateway Load Balancer (GWLB — Layer 3)</b> bertindak sebagai transparent bump-in-the-wire untuk menyalurkan trafik ke armada appliance pihak ketiga (firewall, IDS/IPS, DPI) melalui protokol <b>GENEVE di UDP port 6081</b> dan <b>GWLB Endpoints (PrivateLink)</b>.',
            '<b>Pola Konektivitas, Scaling &amp; Integrasi</b>: gunakan <b>internet-facing LB</b> (di public subnet) untuk trafik publik dan <b>internal LB</b> (di private subnet) untuk antar-tier atau di belakang PrivateLink/VPN/DX. Pahami faktor scaling: ALB/NLB/GWLB otomatis scale berdasarkan beban (LCU/NLCU/GLCU), namun untuk <i>flash sale</i>/lonjakan trafik masif mendadak, minta <b>pre-warming</b> (atau siapkan kapasitas minimum lewat AWS Support/fitur kapasitas). Integrasikan dengan <b>EC2 Auto Scaling</b> (ELB health check), <b>CloudFront/Global Accelerator/Route 53 Alias</b>, <b>ACM</b>, dan <b>Amazon EKS</b> lewat <b>AWS Load Balancer Controller</b>: Kubernetes <b><code>Ingress</code> → membuat ALB</b>, sedangkan <b><code>Service</code> tipe <code>LoadBalancer</code> → membuat NLB</b>; utamakan <b>IP target mode</b> agar trafik langsung menuju IP pod tanpa hop extra melalui kube-proxy.',
            '<b>Opsi Konfigurasi &amp; Target Group</b>: bedakan default <b>Cross-Zone Load Balancing</b>: <b>ALB = ON secara default</b>, sedangkan <b>NLB dan GWLB = OFF secara default</b> (mengaktifkan cross-zone di NLB bisa menimbulkan biaya data transfer lintas AZ!). <b>NLB mempertahankan source client IP</b> untuk <i>instance targets</i> secara default (dan bisa diatur untuk IP targets); aktifkan <b>Proxy Protocol v2</b> jika aplikasi di belakang NLB butuh metadata koneksi klien (seperti VPC Endpoint ID pada PrivateLink). ALB mendukung <b>sticky sessions</b> (duration/app cookie) dan algoritma routing <b>Round Robin</b>, <b>Least Outstanding Requests (LOR)</b>, atau <b>Weighted Random</b>.',
            '<b>Enkripsi &amp; Autentikasi (TLS Termination vs Passthrough)</b>: <b>ALB selalu melakukan TLS termination</b> (menggunakan sertifikat ACM, lalu bisa re-encrypt HTTPS ke backend untuk end-to-end TLS) dan bisa menangani autentikasi user via OIDC/Cognito. <b>NLB mendukung dua opsi</b>: <b>TLS listener</b> (offload dekripsi di NLB dengan ACM, mendukung SNI) atau <b>TCP passthrough</b> (NLB tidak mendekripsi trafik sama sekali — cocok jika kepatuhan mewajibkan <i>end-to-end mTLS</i> langsung sampai ke server backend).',
            '<b>Tabel Keputusan ALB vs NLB vs GWLB:</b><div class="scroll"><table class="stack"><thead><tr><th>Aspek</th><th>ALB (Layer 7)</th><th>NLB (Layer 4)</th><th>GWLB (Layer 3)</th></tr></thead><tbody><tr><td data-l="Aspek">Protokol</td><td data-l="ALB (Layer 7)">HTTP, HTTPS, gRPC, WebSocket</td><td data-l="NLB (Layer 4)">TCP, UDP, TCP_UDP, TLS</td><td data-l="GWLB (Layer 3)">IP (semua protokol) via enkapsulasi <b>GENEVE (UDP 6081)</b></td></tr><tr><td data-l="Aspek">IP Statis &amp; Client IP</td><td data-l="ALB (Layer 7)">IP dinamis; client IP lewat header <code>X-Forwarded-For</code></td><td data-l="NLB (Layer 4)">Static IP / EIP per AZ; <b>preserve client IP</b> (instance target) + <b>Proxy Protocol v2</b></td><td data-l="GWLB (Layer 3)">Transparan (src/dst IP asli utuh di dalam paket GENEVE)</td></tr><tr><td data-l="Aspek">Cross-Zone Default</td><td data-l="ALB (Layer 7)"><b>ON</b> (gratis lintas AZ)</td><td data-l="NLB (Layer 4)"><b>OFF</b> (cek biaya cross-AZ bila diaktifkan)</td><td data-l="GWLB (Layer 3)"><b>OFF</b></td></tr><tr><td data-l="Aspek">Security Group &amp; WAF</td><td data-l="ALB (Layer 7)">Mendukung SG &amp; <b>AWS WAF</b></td><td data-l="NLB (Layer 4)">Mendukung <b>Security Groups</b>; tanpa WAF langsung</td><td data-l="GWLB (Layer 3)">SG di ENI appliance target</td></tr><tr><td data-l="Aspek">TLS &amp; Target</td><td data-l="ALB (Layer 7)">TLS termination (+ re-encrypt); target: Instance, IP, Lambda</td><td data-l="NLB (Layer 4)">TLS termination ATAU <b>TCP passthrough</b>; target: Instance, IP, ALB</td><td data-l="GWLB (Layer 3)">Transparan ke appliance; target: Instance, IP (firewall/IDS pihak ketiga)</td></tr></tbody></table></div>'
          ],
          k: [
            ['preserve client IP + static IP per AZ + ultra-low latency TCP/UDP', '→ Network Load Balancer (NLB)'],
            ['end-to-end TLS passthrough directly to backend instances', '→ NLB dengan TCP listener (passthrough)'],
            ['inspect all IP traffic with third-party firewall/IDS fleet', '→ Gateway Load Balancer (GWLB, GENEVE UDP 6081)'],
            ['path/host/header routing + AWS WAF + OIDC auth', '→ Application Load Balancer (ALB)'],
            ['NLB needs VPC Endpoint ID from PrivateLink client', '→ aktifkan Proxy Protocol v2 di NLB target group'],
            ['Kubernetes Ingress vs Service LoadBalancer on EKS', '→ AWS Load Balancer Controller (Ingress→ALB, Service LB→NLB, IP mode)'],
            ['cross-zone load balancing default behavior', '→ ALB ON secara default · NLB & GWLB OFF secara default'],
            ['filter inbound traffic directly on NLB without backend SG tricks', '→ NLB Security Groups']
          ],
          s: ['Elastic Load Balancing (ELB)', 'Application Load Balancer (ALB)', 'Network Load Balancer (NLB)', 'Gateway Load Balancer (GWLB)', 'AWS Load Balancer Controller', 'Amazon EKS', 'AWS WAF', 'AWS Certificate Manager (ACM)', 'Amazon EC2 Auto Scaling']
        },
        {
          c: '1.4',
          t: 'Menentukan kebutuhan logging dan monitoring jaringan',
          d: 'CloudWatch, Transit Gateway Network Manager, VPC Reachability Analyzer, VPC Flow Logs, Traffic Mirroring, access logs, serta baseline performa jaringan.',
          p: [
            '<b>Amazon CloudWatch untuk Visibilitas Jaringan</b>: pantau metrik bawaan VPC/NAT GW (<code>ErrorPortAllocation</code>, <code>PacketsDropCount</code>), Direct Connect (<code>ConnectionState</code>, <code>ConnectionLightLevelRx/Tx</code>, <code>VirtualInterfaceBpsIngress/Egress</code>), VPN (<code>TunnelState</code>), TGW (<code>PacketDropCountNoRoute</code>, <code>PacketDropCountBlackhole</code>), dan ELB (<code>TargetResponseTime</code>, <code>HTTPCode_ELB_5XX</code>). Pasang <b>CloudWatch Agent</b> di EC2 untuk metrik level OS (<code>ethtool</code> network driver metrics seperti <code>bw_in_allowance_exceeded</code>, <code>conntrack_allowance_exceeded</code>, <code>pps_allowance_exceeded</code>). Gunakan <b>CloudWatch Logs Insights</b>, <b>Alarms</b>, dan <b>Dashboards</b> untuk baseline &amp; deteksi anomali.',
            '<b>TGW Network Manager &amp; VPC Reachability Analyzer</b>: pakai <b>AWS Transit Gateway Network Manager</b> untuk peta topologi global terpusat (TGW, VPN, DX, SD-WAN), event status koneksi/BGP, metrik lintas Region, dan <b>Route Analyzer</b> guna menguji jalur routing di TGW. Pakai <b>VPC Reachability Analyzer</b> untuk analisis jalur konfigurasi statis antara sumber dan tujuan di AWS (mengecek route table, SG, NACL, peering, TGW, GWLB) <b>tanpa mengirim paket asli</b> — juga cocok untuk memverifikasi <i>connectivity intent</i> pasca-perubahan.',
            '<b>VPC Flow Logs (Metadata Aliran IP)</b>: merekam metadata header IP (bukan isi payload) di level VPC, Subnet, atau ENI lalu dikirim ke CloudWatch Logs, S3, atau Kinesis Data Firehose. Gunakan <b>custom format fields</b> penting untuk troubleshooting lanjutan: <code>pkt-srcaddr</code> dan <code>pkt-dstaddr</code> (melihat IP asli sebelum/sesudah NAT/LB!), <code>tcp-flags</code> (melihat SYN/ACK/RST), <code>flow-direction</code> (ingress/egress), dan <code>traffic-path</code> (jalur spesifik seperti IGW/TGW/peering). <b>Pengecualian wajib hafal:</b> VPC Flow Logs <b>TIDAK merekam</b> trafik ke <b>Amazon DNS resolver (.2)</b>, <b>DHCP</b>, <b>EC2 Instance Metadata (<code>169.254.169.254</code>)</b>, <b>Amazon Time Sync (<code>169.254.169.123</code>)</b>, maupun <b>aktivasi lisensi Windows</b>.',
            '<b>VPC Traffic Mirroring &amp; Access Logs</b>: jika butuh inspeksi <b>isi paket penuh (deep packet inspection / pcap)</b> di luar metadata Flow Logs, gunakan <b>VPC Traffic Mirroring</b> — menyalin trafik dari ENI instance <b>berbasis Nitro</b>, membungkusnya dengan <b>VXLAN (UDP port 4789)</b>, dan mengirimnya ke target berupa <b>ENI, NLB, atau GWLB Endpoint</b> (bisa memfilter protokol/port serta memotong panjang paket/truncate). Lengkapi visibilitas L7 dengan <b>Access Logging</b>: <b>ALB/NLB access logs</b> ke S3 dan <b>CloudFront Standard Logs (S3) / Real-Time Logs (Kinesis Data Streams)</b>. Tetapkan <b>baseline performa jaringan</b> (latensi, throughput, packet loss, conntrack) sebelum insiden terjadi.'
          ],
          k: [
            ['see original client/target IP behind NAT Gateway or NLB in Flow Logs', '→ VPC Flow Logs custom fields (pkt-srcaddr, pkt-dstaddr)'],
            ['traffic NOT captured by VPC Flow Logs', '→ Amazon DNS (.2), DHCP, IMDS 169.254.169.254, Windows license activation'],
            ['capture full packet payload (pcap) for deep inspection / IDS', '→ VPC Traffic Mirroring (Nitro ENI → VXLAN UDP 4789 → ENI/NLB/GWLBE)'],
            ['verify network path statically without sending live packets', '→ VPC Reachability Analyzer'],
            ['global map & topology events for TGW, VPN, DX, and SD-WAN', '→ AWS Transit Gateway Network Manager (+ Route Analyzer)'],
            ['detect EC2 PPS, bandwidth, or conntrack allowance throttling', '→ CloudWatch Agent ethtool ENA metrics (conntrack/pps/bw allowance exceeded)'],
            ['real-time HTTP request logs from CloudFront', '→ CloudFront Real-Time Logs → Kinesis Data Streams']
          ],
          s: ['Amazon CloudWatch', 'AWS Transit Gateway Network Manager', 'VPC Reachability Analyzer', 'VPC Flow Logs', 'VPC Traffic Mirroring', 'Elastic Load Balancing (ELB)', 'Amazon CloudFront', 'Amazon Kinesis', 'Amazon S3']
        },
        {
          c: '1.5',
          t: 'Desain strategi routing & konektivitas hybrid (On-Prem ↔ AWS)',
          d: 'Fundamental routing & BGP (communities, AS_PATH, LPM), Layer 1/2 Direct Connect (LOA-CFA, VLAN, LAG, MACsec, VIF), VPN, SD-WAN (TGW Connect), dan resource sharing.',
          p: [
            '<b>Hierarki Routing &amp; Atribut BGP di AWS</b>: urutan evaluasi rute: (1) <b>Longest Prefix Match (LPM)</b> selalu menang pertama (mis. <code>/25</code> mengalahkan <code>/24</code> tanpa peduli asal rutenya!); (2) Di route table VPC, <b>static route mengalahkan propagated route</b>; (3) Untuk prefix identik, <b>Direct Connect mengalahkan Site-to-Site VPN</b>; (4) Untuk memengaruhi arah <b>AWS → On-Prem</b> lewat Direct Connect, gunakan <b>BGP Local Preference communities</b>: <b><code>7224:7100</code> (low)</b>, <b><code>7224:7200</code> (medium)</b>, dan <b><code>7224:7300</code> (high)</b> — atau gunakan <b>AS_PATH prepending</b> (lebih panjang = kurang disukai, berlaku untuk skenario active/passive). Untuk <b>Public VIF</b>, kendalikan cakupan iklan prefix AWS memakai scope communities: <b><code>7224:9100</code> (local Region)</b>, <b><code>7224:9200</code> (continent)</b>, dan <b><code>7224:9300</code> (global)</b>. Terapkan <b>route summarization</b> agar tidak menabrak batas kuota rute BGP (mis. maks 100 prefix pada Private/Transit VIF atau VGW).',
            '<b>Layer 1/2 Direct Connect, LAG, MACsec &amp; Resiliency</b>: penyediaan koneksi fisik memakai <b>LOA-CFA</b> (Letter of Authorization and Connecting Facility Assignment) untuk menyambungkan <i>cross-connect</i> fiber single-mode di fasilitas colocation, lalu memisahkan trafik dengan <b>802.1Q VLANs</b>. Gabungkan beberapa port untuk throughput/redundansi memakai <b>Link Aggregation Group (LAG)</b> — syarat ketat: <b>kecepatan sama, semua Dedicated connection, dan berada di perangkat DX yang sama</b>. Aktifkan <b>MACsec</b> untuk enkripsi Layer 2 langsung di port Dedicated tertentu (10/100/400 Gbps yang mendukung) dan aktifkan <b>BFD (Bidirectional Forwarding Detection)</b> untuk deteksi kegagalan link sub-detik (lebih cepat dari BGP hold timer 90 detik). Pilih model ketahanan: <b>High Resiliency</b> (2 koneksi di 2 lokasi DX berbeda) vs <b>Maximum Resiliency</b> (4 koneksi di minimal 2 lokasi DX dengan 2 perangkat berbeda per lokasi).',
            '<b>Direct Connect Dedicated vs Hosted, VIFs &amp; Direct Connect Gateway</b>: <b>Dedicated Connections</b> tersedia di <b>1, 10, 100, dan 400 Gbps</b> (port fisik milik sendiri, mendukung LAG &amp; multi-VIF). <b>Hosted Connections</b> disediakan lewat AWS Direct Connect Partner dengan beragam pilihan kecepatan (lebih cepat aktif, biasanya 1 VIF per hosted connection, tidak bisa masuk LAG). Pahami 3 tipe <b>Virtual Interface (VIF)</b>: <b>Private VIF</b> (ke VGW atau DX Gateway → VPC), <b>Public VIF</b> (ke endpoint publik AWS seperti S3/DynamoDB/endpoint VPN), dan <b>Transit VIF</b> (ke <b>Transit Gateway via DX Gateway</b>). <b>Direct Connect Gateway (DXGW)</b> bersifat <b>global</b> (bisa hubungkan 1 DX ke banyak Region/akun via RAM/proposal), tetapi <b>TIDAK menyediakan routing transit VPC↔VPC atau site↔site</b> — kecuali jika fitur <b>Direct Connect SiteLink</b> diaktifkan khusus untuk routing <b>site-to-site antar lokasi on-prem</b> melalui backbone AWS.',
            '<b>VPN, Enkapsulasi &amp; Integrasi SD-WAN</b>: <b>AWS Site-to-Site VPN</b> memakai IPsec dengan <b>2 tunnel aktif</b> (masing-masing hingga sekitar <b>1,25 Gbps</b>). Untuk agregasi bandwidth melampaui 1,25 Gbps, gunakan <b>ECMP di Transit Gateway</b> (<b>ECMP hanya di TGW, TIDAK di VGW</b>). <b>Accelerated Site-to-Site VPN</b> (memakai Global Accelerator) juga <b>hanya didukung di Transit Gateway</b>. Jika butuh IPsec privat di atas Direct Connect tanpa IP publik, gunakan <b>Private IP VPN over Direct Connect</b> (di TGW). Untuk pekerja remote, gunakan <b>AWS Client VPN</b>. Untuk integrasi <b>SD-WAN / overlay network</b> dengan throughput lebih tinggi dari IPsec biasa, gunakan <b>Transit Gateway Connect</b> (enkapsulasi <b>GRE + BGP dinamis</b> antara appliance SD-WAN dan TGW). Bagikan TGW dan resource jaringan lintas akun lewat <b>AWS RAM</b>.',
            '<b>Tabel Keputusan Direct Connect (Dedicated vs Hosted &amp; Tipe VIF):</b><div class="scroll"><table class="stack"><thead><tr><th>Jenis / VIF</th><th>Karakteristik Utama</th><th>Target &amp; Fitur</th><th>Kapan Dipilih</th></tr></thead><tbody><tr><td data-l="Jenis / VIF">Dedicated Connection</td><td data-l="Karakteristik Utama">Port fisik khusus <b>1 / 10 / 100 / 400 Gbps</b>; butuh LOA-CFA &amp; cross-connect</td><td data-l="Target &amp; Fitur">Mendukung banyak VIF, <b>LAG</b> (port sama kecepatan &amp; device), dan <b>MACsec</b> (port yang mendukung)</td><td data-l="Kapan Dipilih">Bandwidth besar, kontrol penuh multi-VIF, butuh LAG atau enkripsi L2 MACsec</td></tr><tr><td data-l="Jenis / VIF">Hosted Connection</td><td data-l="Karakteristik Utama">Disediakan lewat AWS Partner dengan beragam kecepatan; cepat diaktifkan</td><td data-l="Target &amp; Fitur">Umumnya 1 VIF per koneksi; tidak mendukung LAG</td><td data-l="Kapan Dipilih">Butuh aktivasi cepat atau bandwidth kecil–menengah tanpa sewa port penuh</td></tr><tr><td data-l="Jenis / VIF">Private VIF</td><td data-l="Karakteristik Utama">IP privat RFC 1918; dukung jumbo frame hingga <b>9001 MTU</b></td><td data-l="Target &amp; Fitur">Menuju <b>VGW</b> (1 VPC) atau <b>DX Gateway</b> (banyak VPC lintas Region)</td><td data-l="Kapan Dipilih">Akses privat langsung ke EC2/RDS/endpoint internal VPC tanpa Transit Gateway</td></tr><tr><td data-l="Jenis / VIF">Public VIF</td><td data-l="Karakteristik Utama">IP publik; scope community <code>7224:9100/9200/9300</code></td><td data-l="Target &amp; Fitur">Menuju <b>AWS public endpoints</b> (S3, DynamoDB, CloudWatch, publik VPN endpoint)</td><td data-l="Kapan Dipilih">Akses layanan publik AWS via jalur privat DX atau menjalankan IPsec VPN publik di atas DX</td></tr><tr><td data-l="Jenis / VIF">Transit VIF</td><td data-l="Karakteristik Utama">Khusus hub-and-spoke; jumbo frame hingga <b>8500 MTU</b></td><td data-l="Target &amp; Fitur">Menuju <b>Transit Gateway via DX Gateway</b> (tidak bisa langsung ke VGW)</td><td data-l="Kapan Dipilih">Menyambungkan on-premises ke puluhan/ratusan VPC secara terpusat melalui TGW</td></tr></tbody></table></div>',
            '<b>Tabel Keputusan Opsi VPN di AWS:</b><div class="scroll"><table class="stack"><thead><tr><th>Opsi VPN</th><th>Gateway &amp; Throughput</th><th>Fitur Khas</th><th>Kapan Dipilih</th></tr></thead><tbody><tr><td data-l="Opsi VPN">Site-to-Site VPN (VGW)</td><td data-l="Gateway &amp; Throughput">VGW · 2 tunnel, maks ~<b>1,25 Gbps</b> (1 tunnel aktif tanpa ECMP)</td><td data-l="Fitur Khas">Cepat &amp; murah untuk 1 VPC; <b>tidak mendukung ECMP atau Accelerated VPN</b></td><td data-l="Kapan Dipilih">Koneksi IPsec sederhana ke satu VPC atau backup murah untuk DX ke VGW</td></tr><tr><td data-l="Opsi VPN">Site-to-Site VPN (TGW + ECMP)</td><td data-l="Gateway &amp; Throughput">TGW · multi-tunnel <b>ECMP</b> agregasi &gt; 1,25 Gbps; opsional <b>Accelerated VPN</b></td><td data-l="Fitur Khas">Skalabel multi-VPC; Accelerated VPN kurangi jitter lewat AWS Global Accelerator</td><td data-l="Kapan Dipilih">Butuh bandwidth IPsec &gt; 1,25 Gbps, banyak VPC, atau jalur internet lintas negara yang stabil</td></tr><tr><td data-l="Opsi VPN">Private IP VPN over DX</td><td data-l="Gateway &amp; Throughput">TGW · IPsec privat di atas Direct Connect (Transit VIF)</td><td data-l="Fitur Khas">Enkripsi IPsec end-to-end memakai IP privat tanpa butuh IP publik/Public VIF</td><td data-l="Kapan Dipilih">Wajib enkripsi IPsec di atas DX untuk kepatuhan ketat tanpa ekspos IP publik</td></tr><tr><td data-l="Opsi VPN">AWS Client VPN</td><td data-l="Gateway &amp; Throughput">Endpoint terkelola berbasis OpenVPN / TLS</td><td data-l="Fitur Khas">Autentikasi AD, SAML/SSO, atau mutual cert; akses VPC &amp; on-prem</td><td data-l="Kapan Dipilih">Karyawan remote / laptop perorangan yang butuh akses privat ke VPC</td></tr></tbody></table></div>'
          ],
          k: [
            ['prefer one DX link over another for AWS → on-prem traffic', '→ BGP Local Preference community (7224:7300 High > 7224:7200 Med > 7224:7100 Low)'],
            ['advertise Public VIF prefixes only to local Region vs global', '→ BGP Scope communities (7224:9100 local · 9200 continent · 9300 global)'],
            ['same prefix advertised over both DX and Site-to-Site VPN', '→ AWS memilih Direct Connect (kecuali VPN punya prefix lebih spesifik / LPM)'],
            ['aggregate Site-to-Site VPN bandwidth beyond 1.25 Gbps', '→ ECMP di AWS Transit Gateway (TIDAK didukung di VGW)'],
            ['reduce internet jitter/latency for Site-to-Site VPN', '→ Accelerated Site-to-Site VPN (khusus Transit Gateway)'],
            ['fast sub-second link failure detection on Direct Connect', '→ BFD (Bidirectional Forwarding Detection)'],
            ['connect SD-WAN appliances to Transit Gateway with GRE + BGP', '→ Transit Gateway Connect'],
            ['branch-to-branch routing across AWS backbone via DX', '→ AWS Direct Connect SiteLink (DXGW sendiri tidak VPC↔VPC)'],
            ['LAG requirements on Direct Connect', '→ kecepatan sama, semua Dedicated, perangkat DX yang sama']
          ],
          s: ['AWS Direct Connect', 'Direct Connect Gateway', 'AWS Site-to-Site VPN', 'AWS Client VPN', 'AWS Transit Gateway', 'Transit Gateway Connect', 'AWS RAM']
        },
        {
          c: '1.6',
          t: 'Desain konektivitas multi-akun, multi-Region & multi-VPC',
          d: 'Pola VPC Peering, Transit Gateway, AWS PrivateLink, VPC Sharing (RAM), VPC Lattice, serta strategi menangani IP CIDR yang tumpang tindih (overlapping CIDRs).',
          p: [
            '<b>VPC Peering vs AWS Transit Gateway</b>: <b>VPC Peering</b> adalah koneksi 1-ke-1 tanpa SPOF dan tanpa batas bandwidth serta tanpa biaya per jam (hanya biaya data transfer lintas AZ/Region), cocok untuk <b>sedikit VPC</b> dengan trafik masif antar dua VPC — tetapi <b>bersifat non-transitif</b> (A↔B dan B↔C tidak berarti A↔C) dan CIDR tidak boleh overlap. Saat jumlah VPC berkembang (puluhan hingga ribuan) atau butuh routing transitif + segmentasi antar departemen + koneksi hybrid terpusat, pilih <b>AWS Transit Gateway (TGW)</b>: hub regional dengan <b>TGW Route Tables</b> (mendukung <i>association</i>, <i>propagation</i>, dan isolasi domain rute seperti Prod vs Dev vs Inspection), <b>Appliance Mode</b> (menjaga simetri aliran firewall stateful lintas AZ), <b>Inter-Region Peering</b> (memakai <b>static routes</b>, terenkripsi di backbone AWS), dan <b>TGW Multicast</b>.',
            '<b>AWS PrivateLink &amp; VPC Lattice</b>: saat hanya perlu mengekspos <b>satu aplikasi/layanan secara satu arah (unidirectional)</b> ke VPC konsumen (termasuk akun/organisasi lain) tanpa membuka akses jaringan penuh, gunakan <b>AWS PrivateLink</b> (Provider: <b>NLB/GWLB + Endpoint Service</b> → Consumer: <b>Interface VPC Endpoint</b>). PrivateLink <b>aman untuk CIDR yang overlap</b>! Sebagai opsi terkait di level aplikasi (Layer 7 HTTP/HTTPS/gRPC), <b>Amazon VPC Lattice</b> menyediakan service discovery, routing L7, autentikasi IAM, dan juga <b>bekerja mulus meski CIDR VPC overlap</b>.',
            '<b>VPC Sharing (via AWS RAM)</b>: satu akun <i>Owner</i> (tim jaringan pusat) membuat VPC, subnet, route table, NAT Gateway, dan koneksi TGW/DX, lalu membagikan <b>subnet</b> ke akun <i>Participant</i> via <b>AWS RAM</b>. Keuntungannya: menghemat ruang alamat IP, menghemat biaya (berbagi NAT GW/VPC Endpoint, tanpa biaya peering/TGW intra-VPC), serta pemisahan tanggung jawab jelas. <b>Batasan penting ujian:</b> akun <i>Participant</i> dapat membuat/mengelola EC2/RDS/ALB mereka sendiri di subnet bersama, tetapi <b>TIDAK bisa melihat atau memodifikasi subnet, route table, NACL, atau gateway milik Owner</b> (dan tetap terisolasi dengan SG masing-masing).',
            '<b>Mengatasi Overlapping CIDRs</b>: VPC Peering dan routing langsung TGW tidak bisa merutekan dua VPC dengan CIDR sama persis. Tiga pola solusi standar di ujian: (1) <b>AWS PrivateLink</b> (paling bersih untuk akses layanan client→server satu arah); (2) <b>Private NAT Gateway + Secondary CIDR</b> (tambahkan secondary CIDR non-overlap di VPC, arahkan trafik keluar lewat Private NAT Gateway agar di-SNAT ke IP non-overlap sebelum melewati TGW/peering); (3) <b>Amazon VPC Lattice</b> (untuk layanan HTTP/HTTPS/gRPC lintas VPC dengan CIDR bertabrakan).',
            '<b>Tabel Keputusan VPC Peering vs Transit Gateway vs PrivateLink vs VPC Sharing (+ VPC Lattice):</b><div class="scroll"><table class="stack"><thead><tr><th>Opsi Konektivitas</th><th>Skala &amp; Transitivitas</th><th>CIDR Overlap?</th><th>Keunggulan &amp; Batasan Kunci</th></tr></thead><tbody><tr><td data-l="Opsi Konektivitas">VPC Peering</td><td data-l="Skala &amp; Transitivitas">1-ke-1 · <b>Non-transitif</b> · intra &amp; inter-Region</td><td data-l="CIDR Overlap?">Tidak boleh overlap</td><td data-l="Keunggulan &amp; Batasan Kunci">Tanpa biaya per jam &amp; tanpa batas bandwidth; intra-Region <b>9001 MTU</b> (inter-Region 1500); repot jika VPC banyak (full-mesh <code>n(n-1)/2</code>)</td></tr><tr><td data-l="Opsi Konektivitas">AWS Transit Gateway</td><td data-l="Skala &amp; Transitivitas">Hub-and-spoke · <b>Transitif</b> · 1000+ VPC</td><td data-l="CIDR Overlap?">Tidak langsung (butuh Private NAT / isolasi RT)</td><td data-l="Keunggulan &amp; Batasan Kunci">Route domain &amp; segmentasi, <b>Appliance Mode</b>, hybrid DX/VPN/Connect, Multicast; inter-Region pakai <b>static routes</b>; <b>8500 MTU</b>; bayar attachment + per GB</td></tr><tr><td data-l="Opsi Konektivitas">AWS PrivateLink</td><td data-l="Skala &amp; Transitivitas">Service-to-VPC · <b>Unidirectional</b> (client→service)</td><td data-l="CIDR Overlap?"><b>Ya, aman!</b></td><td data-l="Keunggulan &amp; Batasan Kunci">Ekspos layanan spesifik via NLB/GWLB tanpa buka rute VPC penuh; cocok SaaS/multi-akun; hemat permukaan serangan</td></tr><tr><td data-l="Opsi Konektivitas">VPC Sharing (RAM)</td><td data-l="Skala &amp; Transitivitas">Multi-akun berbagi <b>1 VPC sama</b></td><td data-l="CIDR Overlap?">N/A (satu VPC)</td><td data-l="Keunggulan &amp; Batasan Kunci">Hemat IP &amp; tanpa biaya peering/TGW; <b>participant tidak bisa ubah subnet/route table owner</b>; tetap dalam 1 Region &amp; 1 trust boundary jaringan</td></tr><tr><td data-l="Opsi Konektivitas">Amazon VPC Lattice <i>(opsi terkait L7)</i></td><td data-l="Skala &amp; Transitivitas">Service network L7 lintas VPC &amp; akun</td><td data-l="CIDR Overlap?"><b>Ya, aman!</b></td><td data-l="Keunggulan &amp; Batasan Kunci">Fokus HTTP/HTTPS/gRPC dengan IAM auth &amp; weighted routing tanpa atur peering/TGW manual</td></tr></tbody></table></div>'
          ],
          k: [
            ['lowest-cost high-throughput link between just 2 VPCs', '→ VPC Peering (tanpa biaya per jam, tanpa batas bandwidth)'],
            ['central hub connecting dozens of VPCs + DX + VPN + inspection', '→ AWS Transit Gateway (hub-and-spoke transitif)'],
            ['expose internal service to partner VPC with overlapping CIDRs', '→ AWS PrivateLink (NLB + Interface Endpoint)'],
            ['allow overlapping CIDR VPCs to reach each other over TGW/peering', '→ Private NAT Gateway + Secondary non-overlapping CIDR'],
            ['multi-account apps share subnets without peering/TGW cost', '→ VPC Sharing via AWS RAM (participant tak bisa ubah subnet/RT)'],
            ['L7 HTTP/gRPC connectivity across overlapping VPCs with IAM auth', '→ Amazon VPC Lattice'],
            ['Transit Gateway inter-Region peering routing type', '→ Static routes (tidak ada propagasi dinamis antar-Region TGW)']
          ],
          s: ['Amazon VPC', 'VPC Peering', 'AWS Transit Gateway', 'AWS PrivateLink', 'AWS RAM', 'Amazon VPC Lattice', 'NAT Gateways']
        }
      ]
    },
    {
      id: 'ans-d2',
      n: 2,
      name: 'Network Implementation',
      idn: 'Implementasi Jaringan',
      weight: '26%',
      one: 'Konfigurasikan koneksi hybrid (DX, VPN, BGP, TGW Connect), hub-and-spoke multi-akun (TGW, PrivateLink, RAM), DNS hybrid kompleks, dan otomasi IaC/event-driven.',
      to: 'Setelah jaringan hybrid, multi-VPC, dan DNS terpasang otomatis, kelola operasi harian, troubleshooting, dan optimasi di Domain 3.',
      intro: 'Domain kedua (26%) menguji langkah konkret implementasi: menyiapkan cross-connect & BGP, merangkai route table Transit Gateway dan PrivateLink lintas akun, membangun DNS hybrid terpusat dengan Route 53 Resolver & DNSSEC, serta mengotomatiskan semuanya pakai CloudFormation, CDK, dan EventBridge tanpa hardcode.',
      from: '<b>Domain 1:</b> desain edge, DNS, LB, hybrid BGP, dan topologi multi-VPC dari Domain 1 diimplementasikan langkah demi langkah di sini.',
      next: '<b>Domain 3:</b> jaringan yang sudah berjalan ini lalu dipantau, diuji konektivitasnya, di-troubleshoot dari log/rute, dan dioptimalkan performa maupun biayanya.',
      flows: [
        {
          t: 'Segmentasi Transit Gateway Route Domains (Hub-and-Spoke + Inspection)',
          s: [
            ['Spoke RT (Prod / Dev)', 'Associate VPC Prod/Dev · Static 0.0.0.0/0 → Inspection VPC (atau isolasi antar env)'],
            ['Inspection VPC RT', 'TGW attachment aktifkan Appliance Mode · rute → GWLB Endpoint / Network Firewall → TGW'],
            ['Hybrid / Shared RT', 'Propagate DXGW & VPN attachments · rute balik ke Spoke VPC lewat Inspection bila perlu'],
            ['Validasi Jalur', 'TGW Network Manager Route Analyzer & VPC Reachability Analyzer sebelum go-live']
          ],
          lp: '<b>Best practice implementasi TGW:</b> buat <b>subnet khusus /28 per AZ</b> untuk TGW attachment (dengan route table sendiri) dan aktifkan <b>Appliance Mode</b> di Inspection VPC agar trafik bolak-balik stateful selalu masuk AZ yang sama!'
        },
        {
          t: 'Implementasi DNS hybrid terpusat multi-akun',
          s: [
            ['Central Network Acct', 'Buat PHZ + Inbound Endpoint (≥2 AZ) + Outbound Endpoint (≥2 AZ) + Forwarding Rules'],
            ['Distribusi Multi-Akun', 'Share Forwarding Rules via AWS RAM (atau Route 53 Profiles) · Authorize + Associate PHZ via CLI/API'],
            ['Pengecualian Rute', 'Tambahkan SYSTEM rule bila subdomain tertentu tetap harus di-resolve lokal di AWS'],
            ['Keamanan & Audit', 'Aktifkan DNSSEC signing (KSK KMS us-east-1 + DS) · Resolver Query Logging ke CW/S3/Firehose']
          ],
          lp: '<b>Aturan pencocokan rule Resolver:</b> <b>most specific domain match menang</b>. Pasang rule tipe <b><code>SYSTEM</code></b> untuk mengecualikan subdomain AWS dari rule forwarding <code>FORWARD</code> induknya.'
        }
      ],
      tasks: [
        {
          c: '2.1',
          t: 'Implementasi routing & konektivitas On-Premises ↔ AWS',
          d: 'Konfigurasi fisik DX (LOA-CFA, VLAN, optik), BGP/static routing, VPN & Accelerated VPN, TGW Connect (SD-WAN), DNS hybrid, security appliances, RAM, dan validasi.',
          p: [
            '<b>Persiapan Fisik &amp; Layer 1/2/3 Direct Connect</b>: pesan port Dedicated atau Hosted connection di lokasi colocation, unduh <b>LOA-CFA</b> dari console AWS lalu serahkan ke operator colocation untuk menarik <i>cross-connect</i> fiber optik single-mode. Konfigurasikan <b>802.1Q VLAN tag</b> unik per VIF, alamat IP peer <code>/30</code> (atau IPv6), nomor <b>ASN BGP</b> (publik untuk Public VIF, privat/publik untuk Private/Transit VIF), <b>BGP Authentication Key (MD5)</b>, serta aktifkan <b>BFD</b> pada router on-prem dan VIF agar failover link terjadi dalam hitungan sub-detik. Gabungkan port identik ke <b>LAG</b> bila butuh agregasi &amp; redundansi port.',
            '<b>Konfigurasi Routing Statis, BGP &amp; VPN Hybrid</b>: buat <b>Customer Gateway (CGW)</b> (isi IP publik router on-prem &amp; ASN), lalu pasang <b>Site-to-Site VPN</b> ke VGW atau <b>Transit Gateway</b> (aktifkan <b>ECMP</b> di TGW + routing dinamis BGP untuk melampaui 1,25 Gbps, atau aktifkan <b>Accelerated VPN</b> di TGW untuk mengurangi jitter internet). Pastikan route propagation aktif di route table VPC (untuk VGW) atau di TGW route table, dan tambahkan <b>static route di VPC route table menuju TGW</b> (ingat: VPC route table <b>tidak otomatis</b> menerima propagasi BGP dari TGW — wajib tambah rute statis/prefix list ke TGW!).',
            '<b>Traffic Management, SD-WAN, DNS &amp; Security Appliances</b>: untuk SD-WAN, bangun <b>Transit Gateway Connect</b>: siapkan <i>transport attachment</i> (VPC atau Direct Connect) lalu buat <b>Connect Peer</b> (tunnel <b>GRE</b> + sesi <b>BGP</b> memakai inner CIDR <code>169.254.x.x/29</code>). Integrasikan DNS on-prem dengan conditional forwarder ke Route 53 Resolver Inbound Endpoint, arahkan trafik inspeksi melalui <b>AWS Network Firewall</b> atau appliance pihak ketiga di belakang <b>GWLB</b>, serta pasang load balancer internal/eksternal (ALB/NLB/GWLB/reverse proxy) sesuai lapisan trafik.',
            '<b>Multi-Akun (Organizations &amp; RAM), Otomasi &amp; Validasi Konektivitas</b>: bagikan TGW, Hosted VIF, subnet VPC, dan Resolver rules lintas akun Organizations menggunakan <b>AWS RAM</b>, dan kelola konfigurasinya lewat IaC (CloudFormation/CDK). Sebelum cutover produksi, uji sesi BGP (status <code>UP</code> &amp; prefix diterima) lalu verifikasi jalur end-to-end memakai <b>TGW Network Manager Route Analyzer</b> (cek tabel rute TGW) dan <b>VPC Reachability Analyzer</b> (cek SG, NACL, dan route table VPC).'
          ],
          k: [
            ['VPC behind Transit Gateway cannot reach on-prem even though TGW learned BGP routes', '→ tambahkan static route ke TGW di VPC Subnet Route Table (TGW tidak auto-propagate ke VPC RT)'],
            ['order cross-connect at Direct Connect colocation facility', '→ unduh LOA-CFA dari AWS dan kirim ke provider colocation'],
            ['integrate third-party SD-WAN virtual appliance natively with TGW', '→ Transit Gateway Connect (transport attachment + GRE + BGP)'],
            ['enable multi-tunnel VPN load sharing (>1.25 Gbps) on TGW', '→ BGP dynamic routing + aktifkan VPN ECMP di TGW'],
            ['test routing path between DX/VPN and VPC inside Transit Gateway', '→ TGW Network Manager Route Analyzer'],
            ['validate SG, NACL, and VPC route path end-to-end without sending traffic', '→ VPC Reachability Analyzer']
          ],
          s: ['AWS Direct Connect', 'AWS Site-to-Site VPN', 'AWS Transit Gateway', 'Transit Gateway Connect', 'AWS Network Firewall', 'Gateway Load Balancer (GWLB)', 'Amazon Route 53', 'AWS Organizations', 'AWS RAM', 'AWS Transit Gateway Network Manager', 'VPC Reachability Analyzer']
        },
        {
          c: '2.2',
          t: 'Implementasi konektivitas multi-akun, multi-Region & multi-VPC',
          d: 'Konfigurasi VPC Peering, hub-and-spoke TGW, PrivateLink, DHCP Option Sets, Cloud Map (vs App Mesh discontinued), autentikasi SAML/AD, keamanan batas jaringan, dan validasi.',
          p: [
            '<b>Konfigurasi Single-VPC &amp; Multi-VPC (Peering, TGW, PrivateLink)</b>: untuk <b>VPC Peering</b>, requester mengirim permintaan, accepter menyetujui, tambahkan rute di <b>kedua VPC route table</b>, dan aktifkan opsi <b>DNS resolution over peering</b> agar DNS publik mengembalikan IP privat. Untuk <b>Hub-and-Spoke TGW</b>, bagikan TGW via <b>AWS RAM</b> (aktifkan auto-accept di Organizations), buat VPC attachment pada subnet khusus TGW (<code>/28</code>) di setiap AZ, atur <i>association</i> dan <i>propagation</i> di TGW route tables, serta tambahkan <i>static routes</i> jika memakai <b>TGW Inter-Region Peering</b> (pola hub-and-spoke TGW menggantikan desain legacy <i>transit VPC</i> berbasis EC2 VPN yang rumit). Untuk <b>PrivateLink</b>, buat NLB/GWLB → <b>VPC Endpoint Service</b> → izinkan principal akun konsumen → buat <b>Interface VPC Endpoint</b> di VPC konsumen dan aktifkan <b>Private DNS name</b> (verifikasi kepemilikan domain via TXT record).',
            '<b>DHCP Option Sets, Prefix Lists &amp; Service Discovery</b>: atur DNS server kustom atau domain name VPC memakai <b>DHCP Option Sets</b> — ingat bahwa DHCP Option Set bersifat <b>immutable</b> (tidak bisa diedit; buat set baru lalu asosiasikan ke VPC, berlaku saat DHCP lease diperbarui/reboot). Kelola daftar CIDR korporat terpusat menggunakan <b>Customer-Managed Prefix Lists</b> (bisa dibagikan via RAM untuk SG dan route table). Untuk service discovery microservice, gunakan <b>AWS Cloud Map</b> (terintegrasi dengan Route 53 &amp; ECS/EKS). <i>Catatan layanan dihentikan:</i> <b>AWS App Mesh sudah dihentikan (discontinued / end of support diumumkan)</b> — jangan pilih App Mesh untuk implementasi baru; gunakan <b>Amazon ECS Service Connect</b> atau <b>Amazon VPC Lattice</b>.',
            '<b>Hybrid Vendor/MPLS, Autentikasi (SAML/AD) &amp; Keamanan Batas Jaringan</b>: hubungkan jaringan MPLS atau appliance pihak ketiga melalui DX/VPN/TGW Connect. Untuk autentikasi akses jaringan seperti <b>AWS Client VPN</b>, integrasikan dengan <b>SAML 2.0 (IAM Identity Center / IdP)</b>, <b>Active Directory (AWS Managed Microsoft AD / AD Connector)</b>, atau <i>mutual TLS certificates</i> (AWS Private CA). Terapkan kontrol keamanan berlapis di batas jaringan: <b>Security Groups</b> (bisa mereferensikan SG di VPC yang di-peering sesama Region — <i>tidak</i> lintas TGW!), <b>Network ACLs</b>, <b>VPC Endpoint Policies</b>, dan <b>AWS Network Firewall</b> (inspeksi terpusat/terdistribusi).',
            '<b>Monitoring, Logging &amp; Validasi Konektivitas</b>: aktifkan <b>VPC Flow Logs</b>, <b>TGW Flow Logs</b>, dan <b>CloudWatch Alarms</b> di seluruh akun secara konsisten (mis. via StackSets/Control Tower), lalu verifikasi semua jalur inter-VPC dan multi-akun menggunakan <b>VPC Reachability Analyzer</b> dan <b>TGW Route Analyzer</b>.'
          ],
          k: [
            ['update DNS servers for EC2 instances in a VPC', '→ buat DHCP Option Set baru (immutable) + asosiasikan ke VPC'],
            ['reference a Security Group in another VPC', '→ hanya bisa lewat VPC Peering sesama Region (TIDAK lewat Transit Gateway)'],
            ['centralize corporate CIDR lists for SG and route tables across accounts', '→ Customer-Managed Prefix Lists + AWS RAM'],
            ['expose internal app with friendly DNS over PrivateLink', '→ Private DNS name di VPC Endpoint Service + verifikasi TXT record'],
            ['service discovery for ECS/EKS microservices', '→ AWS Cloud Map / Amazon ECS Service Connect / VPC Lattice (JANGAN App Mesh — discontinued)'],
            ['authenticate remote users on AWS Client VPN with corporate SSO', '→ SAML 2.0 / Active Directory (Managed Microsoft AD atau AD Connector)'],
            ['hub-and-spoke across many VPCs without managing EC2 VPN routers', '→ AWS Transit Gateway + AWS RAM (bukan legacy transit VPC)']
          ],
          s: ['Amazon VPC', 'VPC Peering', 'AWS Transit Gateway', 'AWS PrivateLink', 'AWS Organizations', 'AWS RAM', 'AWS Cloud Map', 'Amazon VPC Lattice', 'AWS Client VPN', 'AWS Network Firewall', 'VPC Reachability Analyzer', 'AWS Transit Gateway Network Manager']
        },
        {
          c: '2.3',
          t: 'Implementasi arsitektur DNS hybrid & multi-akun yang kompleks',
          d: 'Konfigurasi PHZ/Public HZ, traffic management, delegasi & conditional forwarding, tipe record, DNSSEC, arsitektur terpusat vs terdistribusi, serta logging Route 53.',
          p: [
            '<b>Konfigurasi Hosted Zones, Delegasi &amp; Tipe Record</b>: buat <b>Public Hosted Zone</b> untuk domain publik dan <b>Private Hosted Zone (PHZ)</b> untuk resolusi internal (aktifkan <code>enableDnsSupport</code> dan <code>enableDnsHostnames</code> pada VPC). Delegasikan subdomain (mis. <code>dev.example.com</code> di akun lain) dengan membuat Hosted Zone subdomain lalu menyalin 4 record <b><code>NS</code></b>-nya ke Hosted Zone induk. Pilih record tepat: <code>A</code> (IPv4), <code>AAAA</code> (IPv6), <code>Alias</code> (target AWS &amp; zone apex, gratis), <code>TXT</code> (SPF/DKIM/verifikasi domain), dan <code>PTR</code> (reverse DNS di zona <code>in-addr.arpa</code>).',
            '<b>Conditional Forwarding, Multi-Akun &amp; Arsitektur Terpusat vs Terdistribusi</b>: pasang <b>Route 53 Resolver Inbound Endpoint</b> (minimal 2 ENI di 2 AZ, SG izinkan UDP/TCP 53 dari DNS on-prem) agar on-prem bisa meresolve PHZ AWS. Pasang <b>Outbound Endpoint</b> + <b>Forwarding Rules (<code>FORWARD</code>)</b> agar VPC bisa meresolve domain on-prem; gunakan rule <b><code>SYSTEM</code></b> untuk mengecualikan subdomain tertentu agar tetap di-resolve di AWS (rule paling spesifik menang!). Dalam pola <b>terpusat (centralized DNS)</b>, satu akun Network memiliki Inbound/Outbound Endpoints dan PHZ, lalu membagikan Forwarding Rules lewat <b>AWS RAM</b> (atau memakai <b>Route 53 Profiles</b> untuk berbagi PHZ, rules, dan DNS Firewall lintas akun) serta mengasosiasikan PHZ ke VPC spoke lewat <b>CLI/API</b> (<code>create-vpc-association-authorization</code> → <code>associate-vpc-with-hosted-zone</code>). Pola <b>terdistribusi</b> menaruh PHZ/endpoint per akun saat isolasi ketat diperlukan namun biaya ENI lebih tinggi.',
            '<b>Traffic Management, DNSSEC &amp; DNS Logging</b>: implementasikan kebijakan routing (Latency, Geolocation, Geoproximity, Weighted, Failover, IP-based) dengan <b>Route 53 Health Checks</b> untuk failover lintas Region otomatis. Untuk <b>DNSSEC signing</b> di Public Hosted Zone: buat <b>Customer Managed Asymmetric KMS Key (<code>ECC_NIST_P256</code>) di <code>us-east-1</code></b> dengan key policy untuk <code>dnssec-route53.amazonaws.com</code>, daftarkan sebagai <b>KSK</b>, aktifkan signing, lalu pasang <b>DS record</b> di parent zone/registrar; aktifkan juga <b>Resolver DNSSEC validation</b> di VPC. Aktifkan <b>Public DNS query logging</b> (CloudWatch Logs <code>us-east-1</code>) dan <b>Route 53 Resolver query logging</b> (CW Logs, S3, atau Data Firehose) untuk audit dan troubleshooting.'
          ],
          k: [
            ['delegate dev.example.com to a separate AWS account hosted zone', '→ buat hosted zone subdomain + tambah record NS di parent hosted zone'],
            ['exclude aws.corp.local from forwarding rule for corp.local', '→ buat Route 53 Resolver SYSTEM rule untuk aws.corp.local (most specific wins)'],
            ['centralize hybrid DNS endpoints to minimize ENI cost across 50 accounts', '→ Shared Services VPC + Inbound/Outbound Endpoints + share rules via AWS RAM'],
            ['associate Private Hosted Zone across accounts', '→ CLI/API: create-vpc-association-authorization lalu associate-vpc-with-hosted-zone'],
            ['requirements for Route 53 Inbound/Outbound Resolver endpoints', '→ minimal 2 IP/ENI di 2 AZ berbeda + SG buka UDP & TCP port 53'],
            ['reverse DNS lookup (IP to hostname) in Route 53', '→ PTR record pada reverse hosted zone (in-addr.arpa)'],
            ['enable DNSSEC chain of trust on Route 53 public zone', '→ Asymmetric CMK KMS us-east-1 (KSK) + DS record di registrar/parent']
          ],
          s: ['Amazon Route 53', 'Route 53 Resolver', 'Route 53 Profiles', 'AWS RAM', 'AWS KMS', 'Amazon CloudWatch', 'Amazon S3', 'Amazon Kinesis']
        },
        {
          c: '2.4',
          t: 'Otomasi dan konfigurasi infrastruktur jaringan',
          d: 'IaC (CloudFormation, CDK, CLI/SDK), bahaya hardcode di template, otomasi jaringan berbasis event (EventBridge/Lambda), integrasi hybrid, dan optimasi biaya via IaC.',
          p: [
            '<b>Infrastructure as Code (IaC) &amp; Multi-Akun</b>: bangun VPC, subnet, route table, TGW, Network Firewall, dan Route 53 secara repeatable menggunakan <b>AWS CloudFormation</b> (termasuk <b>CloudFormation StackSets</b> untuk deployment otomatis ke seluruh akun/OU &amp; Region di Organizations), <b>AWS CDK</b> (kode Python/TypeScript/Java dengan construct reusable), serta <b>AWS CLI/SDK/API</b>. Simpan template di Git dengan CI/CD agar perubahan jaringan melalui review, drift detection (<b>CloudFormation Drift Detection</b>), dan pengujian otomatis sebelum masuk produksi.',
            '<b>Bahaya Hardcoding di Template IaC &amp; Cara Menghindarinya</b>: menuliskan langsung CIDR statis, Subnet ID, AZ name (mis. <code>us-east-1a</code> yang pemetaan fisiknya berbeda antar akun!), AMI ID, atau IP statis akan memicu <b>CIDR overlap</b>, gagal deploy di Region/akun lain, dan rawan human error. Solusinya: gunakan <b>Parameters</b>, <b>Mappings</b>, fungsi intrinsik seperti <b><code>Fn::GetAZs</code></b> dan <b><code>Fn::Cidr</code></b>, <b><code>Export</code> / <code>Fn::ImportValue</code></b> (atau simpan ID/CIDR di <b>SSM Parameter Store</b> untuk menghindari tight coupling antar stack), serta <b>Amazon VPC IP Address Manager (IPAM)</b> untuk mengalokasikan CIDR unik non-overlap secara otomatis lintas akun &amp; Region.',
            '<b>Otomasi Jaringan Berbasis Event (Event-Driven)</b>: padukan <b>Amazon EventBridge</b> (menangkap event CloudTrail, AWS Config, TGW Network Manager, atau Direct Connect/VPN state change) dengan <b>AWS Lambda</b>, <b>Amazon SNS</b>, dan <b>Amazon SQS</b>. Contoh nyata ujian: (1) akun baru dibuat di Control Tower → otomatis buat VPC dengan IPAM, pasang ke TGW, dan asosiasikan PHZ; (2) AWS Config mendeteksi Security Group membuka port 22 ke <code>0.0.0.0/0</code> → EventBridge memicu Lambda/SSM Automation untuk mencabut rule secara instan; (3) tunnel VPN/DX down → kirim alert SNS + jalankan skrip pembaruan konfigurasi router hybrid via API/SSM.',
            '<b>Efisiensi Biaya &amp; Pengurangan Risiko lewat IaC</b>: otomatis nonaktifkan/hapus resource jaringan menganggur di lingkungan non-prod (NAT Gateway, Interface Endpoint, Elastic IP tak terpakai, TGW attachment yatim), standarisasi <b>Gateway VPC Endpoint (gratis)</b> untuk S3/DynamoDB di setiap template VPC, dan jalankan validasi otomatis <b>VPC Reachability Analyzer</b> di pipeline CI/CD setiap kali route table atau SG berubah.'
          ],
          k: [
            ['avoid CIDR overlap when provisioning VPCs across many accounts via IaC', '→ Amazon VPC IPAM + CloudFormation StackSets'],
            ['hardcoded Availability Zone names or subnet IDs fail across accounts/Regions', '→ gunakan Fn::GetAZs, Fn::Cidr, Parameters, atau SSM Parameter Store'],
            ['automatically remediate overly permissive Security Group (0.0.0.0/0)', '→ AWS Config Rule + EventBridge / SSM Automation + AWS Lambda'],
            ['automatically associate new spoke VPCs with central Private Hosted Zone', '→ EventBridge (CloudTrail CreateVpc) → AWS Lambda (authorize + associate)'],
            ['deploy baseline VPC/TGW/Flow Logs to all member accounts consistently', '→ AWS CloudFormation StackSets / AWS Control Tower'],
            ['detect manual out-of-band changes made to CloudFormation network resources', '→ CloudFormation Drift Detection']
          ],
          s: ['AWS CloudFormation', 'AWS CDK', 'AWS CLI', 'AWS SDK', 'Amazon EventBridge', 'AWS Lambda', 'Amazon SNS', 'Amazon SQS', 'AWS Config', 'AWS Control Tower', 'Amazon VPC']
        }
      ]
    },
    {
      id: 'ans-d3',
      n: 3,
      name: 'Network Management and Operation',
      idn: 'Operasi & Optimasi Jaringan',
      weight: '20%',
      one: 'Jaga kesehatan BGP & kuota rute hybrid, bedah VPC Flow Logs/Traffic Mirroring/Reachability Analyzer/MTU, lalu optimalkan throughput (ENA/EFA), IP subnet, dan biaya transfer.',
      to: 'Setelah operasi harian stabil dan performa optimal, kunci perimeter, audit keamanan, dan enkripsi data in transit di Domain 4.',
      intro: 'Domain ketiga (20%) adalah arena troubleshooting dan tuning tingkat Specialty. Soal sering menyodorkan potongan VPC Flow Logs, isi route table, status BGP, atau gejala koneksi macet di paket besar — lalu memintamu menemukan akar masalah sekaligus cara paling efisien dari sisi performa dan biaya.',
      from: '<b>Domain 2:</b> jaringan hybrid, TGW, DNS, dan template IaC yang baru diimplementasikan harus dipelihara, diuji, dan dioptimalkan operasionalnya setiap hari.',
      next: '<b>Domain 4:</b> alat visibilitas yang sama (Flow Logs, Traffic Mirroring, CloudWatch, Reachability Analyzer) dipakai lebih lanjut untuk audit keamanan, kepatuhan, dan deteksi ancaman.',
      flows: [
        {
          t: 'Alur troubleshooting konektivitas & paket di AWS',
          s: [
            ['1. Cek Jalur Statis', 'VPC Reachability Analyzer (SG/NACL/RT) · TGW Route Analyzer (route domain & blackhole)'],
            ['2. Cek Aliran & Log', 'VPC Flow Logs (ACCEPT/REJECT, tcp-flags, pkt-srcaddr/dstaddr, ephemeral ports)'],
            ['3. Cek Hybrid & BGP', 'Status BGP/BFD · batas 100 prefix (summarization) · LPM · asymmetric routing'],
            ['4. Cek Paket & MTU', 'VPC Traffic Mirroring (VXLAN UDP 4789) · cek MTU path & ICMP Fragmentation Needed (PMTUD)']
          ],
          lp: '<b>Petunjuk klasik ujian:</b> ping kecil lolos tapi transfer data besar/TLS handshake macet → <b>MTU mismatch / PMTUD blackhole</b> (ICMP Type 3 Code 4 diblokir firewall/NACL!).'
        },
        {
          t: 'Checklist optimasi performa & biaya jaringan',
          s: [
            ['Interface & Compute', 'Cluster Placement Group + ENA (high PPS/throughput) vs EFA (OS-bypass HPC/MPI)'],
            ['Frame & IP Subnet', 'Jumbo frames sesuai path MTU · Secondary CIDR / IPv6 cegah kehabisan IP ASG/EKS'],
            ['Pola Konektivitas', 'VPC Peering (2 VPC volume besar) vs TGW (banyak VPC) · TGW Multicast (1-to-many)'],
            ['Pangkas Egress', 'Gateway Endpoint S3/DDB (gratis) · CloudFront (cache) · DX (egress murah) · Keep Same-AZ']
          ],
          lp: '<b>Penghemat cepat:</b> trafik sesama AZ via IP privat itu <b>gratis</b>; trafik lintas AZ dan lewat NAT Gateway <b>berbayar per GB</b>.'
        }
      ],
      tasks: [
        {
          c: '3.1',
          t: 'Memelihara routing & konektivitas AWS serta hybrid',
          d: 'Operasional BGP di DX/VPN, batas & kuota jaringan (rute/bandwidth), akses privat vs publik layanan kustom, pola intra/inter-Region, summarization, dan route table.',
          p: [
            '<b>Operasional BGP &amp; Kuota Rute Hybrid</b>: pantau sesi BGP pada Direct Connect dan Site-to-Site VPN. <b>Jebakan kuota paling sering di ujian:</b> AWS menerapkan batas <b>100 prefix BGP</b> pada <b>Private VIF, Transit VIF, dan VGW</b> (serta 1.000 prefix pada Public VIF). Jika router on-prem mengiklankan lebih dari 100 rute, <b>sesi BGP otomatis terputus (reset/idle)</b>! Solusinya: lakukan <b>route summarization</b> (agregasi subnet menjadi supernet/summary route, mis. <code>10.0.0.0/16</code> atau <code>0.0.0.0/0</code>) sebelum diiklankan ke AWS. Perhatikan juga batas bandwidth (~1,25 Gbps per tunnel VPN → aktifkan ECMP di TGW) dan kuota entri VPC route table.',
            '<b>Pengelolaan Route Table &amp; Pemecahan Konflik Rute</b>: ingat prioritas evaluasi rute di VPC dan hybrid: <b>Longest Prefix Match (LPM)</b> selalu menang lebih dulu; di VPC route table, <b>static route mengalahkan BGP propagated route</b> (berguna untuk memaksa trafik ke firewall/GWLB); dan untuk prefix identik, <b>DX mengalahkan VPN</b>. Gunakan <b>blackhole route</b> di TGW route table untuk memblokir komunikasi antar environment (mis. Dev tidak boleh ke Prod). Jika dua jaringan memakai CIDR yang tumpang tindih (overlap), selesaikan dengan <b>PrivateLink</b>, <b>Private NAT Gateway + secondary CIDR</b>, atau <b>VPC Lattice</b>.',
            '<b>Akses Privat vs Publik untuk Layanan Kustom &amp; AWS</b>: pelihara akses privat antar layanan kustom lewat <b>AWS PrivateLink</b> (NLB + Endpoint Service, satu arah, aman terhadap CIDR overlap) atau <b>VPC Peering</b> (dua arah, tanpa biaya per jam). Untuk akses ke layanan publik AWS dari on-prem, bedakan: <b>Public VIF</b> (lewat DX dengan IP publik + scope community <code>7224:9100/9200/9300</code>) vs <b>Private/Transit VIF + Interface VPC Endpoint</b> (jika kebijakan melarang IP publik sama sekali — ingat <b>Gateway Endpoint S3/DynamoDB TIDAK bisa diakses langsung dari on-prem</b>, jadi on-prem wajib lewat <b>Interface Endpoint S3</b> atau proxy!).',
            '<b>Pola Intra-Region &amp; Inter-Region</b>: dalam satu Region gunakan TGW, VPC Peering, atau PrivateLink. Lintas Region gunakan <b>TGW Inter-Region Peering</b> (wajib tambah <b>static routes</b> di TGW route table tiap Region), <b>Inter-Region VPC Peering</b> (terenkripsi otomatis, MTU 1500), atau <b>Direct Connect Gateway</b> (1 koneksi DX bisa menjangkau banyak VGW/TGW di berbagai Region tanpa sewa DX baru).'
          ],
          k: [
            ['BGP session on DX Private/Transit VIF drops after adding on-prem subnets', '→ melebihi batas 100 BGP routes → lakukan Route Summarization'],
            ['on-prem servers cannot reach S3 via Gateway VPC Endpoint over DX/VPN', '→ Gateway Endpoint hanya untuk VPC; ganti ke Interface VPC Endpoint (PrivateLink) untuk S3'],
            ['VPN backup unexpectedly carries traffic even though Direct Connect is UP', '→ cek Longest Prefix Match (VPN mungkin mengiklankan prefix lebih spesifik daripada DX)'],
            ['block Dev VPC from reaching Prod VPC on the same Transit Gateway', '→ pisahkan TGW Route Tables atau tambahkan Blackhole Route'],
            ['static routes required after peering two Transit Gateways across Regions', '→ TGW Inter-Region Peering hanya mendukung static routes (bukan propagasi dinamis)']
          ],
          s: ['AWS Direct Connect', 'Direct Connect Gateway', 'AWS Transit Gateway', 'AWS Site-to-Site VPN', 'AWS PrivateLink', 'VPC Peering', 'VPC Endpoints', 'Amazon VPC']
        },
        {
          c: '3.2',
          t: 'Memantau & menganalisis trafik untuk troubleshooting jaringan',
          d: 'Analisis VPC Flow Logs, CloudWatch, TGW Network Manager, VPC Traffic Mirroring, VPC Reachability Analyzer (verifikasi otomatis), dan troubleshooting MTU/packet shaping.',
          p: [
            '<b>Membedah VPC Flow Logs &amp; CloudWatch</b>: pahami clue khas di Flow Logs: jika koneksi TCP masuk menunjukkan <code>ACCEPT</code> (<code>tcp-flags</code> = <code>2</code> / SYN) namun balasan keluar ke port acak tinggi (<code>1024–65535</code>) menunjukkan <code>REJECT</code>, pelakunya adalah <b>Network ACL stateless</b> yang lupa membuka <i>ephemeral ports</i>! (Security Group bersifat stateful sehingga return traffic otomatis lolos). Aktifkan custom fields <code>pkt-srcaddr</code>, <code>pkt-dstaddr</code>, <code>flow-direction</code>, dan <code>traffic-path</code> untuk melacak IP asli di balik NAT Gateway/NLB. Di CloudWatch, cek <code>ErrorPortAllocation</code> pada NAT Gateway (SNAT port exhaustion → tambah IP sekunder di NAT GW atau sebar NAT GW), <code>PacketDropCountBlackhole</code> di TGW, serta metrik <code>ethtool</code> ENA di EC2 (<code>conntrack_allowance_exceeded</code>, <code>pps_allowance_exceeded</code>).',
            '<b>TGW Network Manager &amp; VPC Reachability Analyzer</b>: petakan seluruh topologi jaringan global (TGW, VPN, DX, SD-WAN) di <b>AWS Transit Gateway Network Manager</b> dan pakai <b>Route Analyzer</b> untuk mengecek asymmetric routing atau rute hilang antar attachment TGW. Gunakan <b>VPC Reachability Analyzer</b> untuk mendiagnosis misconfig (SG, NACL, route table, peering, firewall) sekaligus memverifikasi bahwa jaringan sesuai desain; integrasikan ke pipeline CI/CD atau EventBridge agar <b>verifikasi connectivity intent berjalan otomatis</b> setiap ada perubahan jaringan.',
            '<b>VPC Traffic Mirroring (Analisis Paket &amp; Packet Shaping)</b>: saat Flow Logs saja tidak cukup (misalnya mendeteksi <i>packet shaping</i>, retransmisi TCP, payload korup, fragmentasi, atau investigasi IDS mendalam), aktifkan <b>VPC Traffic Mirroring</b> pada ENI instance <b>berbasis Nitro</b>. Paket disalin dalam enkapsulasi <b>VXLAN (UDP port 4789)</b> menuju target <b>ENI, NLB, atau GWLB Endpoint</b> (pastikan SG target membuka <b>UDP 4789</b>!).',
            '<b>Troubleshooting Ketidakcocokan Ukuran Paket (MTU &amp; PMTUD)</b>: jika koneksi SSH/ping kecil berjalan lancar tetapi transfer file besar, query DB besar, atau TLS handshake menggantung/timeout, curigai <b>MTU mismatch</b> (mis. EC2 mengirim paket jumbo 9001 byte melewati jalur TGW 8500, inter-Region peering 1500, atau VPN 1446). Agar <b>Path MTU Discovery (PMTUD)</b> bekerja, SG, NACL, dan firewall on-prem <b>WAJIB mengizinkan ICMP "Fragmentation Needed" (Type 3, Code 4)</b> (atau ICMPv6 Packet Too Big); untuk Site-to-Site VPN terapkan juga <b>TCP MSS Clamping (1406 byte)</b> pada router on-prem.'
          ],
          k: [
            ['VPC Flow Logs show inbound ACCEPT on port 443 but outbound REJECT on ephemeral ports', '→ Network ACL (stateless) belum mengizinkan outbound ephemeral ports 1024-65535'],
            ['small pings work over VPN/inter-Region peering but large payloads or TLS hang', '→ MTU mismatch / PMTUD blackhole → izinkan ICMP Type 3 Code 4 (Fragmentation Needed) & MSS clamp 1406'],
            ['inspect packet payloads / TCP retransmissions / packet shaping in a VPC', '→ VPC Traffic Mirroring (Nitro ENI → VXLAN UDP 4789 → ENI/NLB/GWLBE)'],
            ['automate verification of network connectivity intent after IaC changes', '→ VPC Reachability Analyzer via API/CLI di CI/CD atau EventBridge'],
            ['NAT Gateway drops connections with ErrorPortAllocation CloudWatch metric', '→ SNAT port exhaustion → asosiasikan secondary Elastic IP ke NAT GW atau tambah NAT GW'],
            ['EC2 drops packets despite low CPU utilization', '→ cek metrik CloudWatch Agent ENA ethtool (conntrack_allowance_exceeded / pps_allowance_exceeded)']
          ],
          s: ['VPC Flow Logs', 'Amazon CloudWatch', 'VPC Reachability Analyzer', 'AWS Transit Gateway Network Manager', 'VPC Traffic Mirroring', 'NAT Gateways', 'Amazon VPC']
        },
        {
          c: '3.3',
          t: 'Optimasi performa, reliabilitas & efisiensi biaya jaringan',
          d: 'Peering vs TGW vs proxy, reduksi bandwidth (Multicast, CloudFront), efisiensi transfer on-prem, ENA vs EFA, HA Route 53, optimasi subnet/CIDR, Global Accelerator, dan MTU.',
          p: [
            '<b>Optimasi Throughput &amp; Memilih Network Interface (ENI vs ENA vs EFA)</b>: setiap EC2 memakai <b>ENI</b> virtual, namun untuk throughput tinggi (hingga 100+ Gbps), PPS tinggi, dan latensi rendah pastikan driver <b>Elastic Network Adapter (ENA)</b> (Enhanced Networking) aktif (plus <b>ENA Express</b> berbasis SRD untuk memangkas tail latency). Untuk beban kerja <b>HPC, MPI, atau distributed ML</b> yang menuntut latensi mikrodetik super konsisten, gunakan <b>Elastic Fabric Adapter (EFA)</b> yang menyediakan <i>OS-bypass</i> langsung ke hardware jaringan — padukan dengan <b>EC2 Cluster Placement Group</b> agar node berada dekat secara fisik di AZ yang sama.',
            '<b>VPC Peering vs Transit Gateway vs Proxy &amp; Penghematan Biaya Data Transfer</b>: jika 2 VPC bertukar ratusan TB/bulan, <b>VPC Peering</b> jauh lebih hemat daripada Transit Gateway (bebas biaya attachment per jam &amp; biaya pemrosesan per GB TGW; atau gunakan VPC Peering pintas/shortcut di samping TGW khusus pasangan VPC bertrafik raksasa). Untuk data besar antara VPC dan on-prem, <b>AWS Direct Connect</b> menawarkan tarif egress per GB jauh lebih murah dibanding internet/VPN. Kurangi biaya transfer dengan: memasang <b>Gateway VPC Endpoint (gratis)</b> untuk S3/DynamoDB, menaruh <b>Amazon CloudFront</b> di depan origin (menurunkan egress origin &amp; memangkas bandwidth), serta menjaga trafik tetap <b>sesama AZ</b> (gratis via IP privat; gunakan <b>zonal private DNS entries</b> atau NAT GW/Interface Endpoint per AZ).',
            '<b>Multicast, Route 53 HA &amp; Global Accelerator</b>: saat satu sumber harus mengirim stream data identik ke ratusan penerima (mis. data pasar saham real-time atau video broadcast), ganti <i>unicast</i> yang boros bandwidth dengan <b>Transit Gateway Multicast</b> (mendukung pendaftaran grup dinamis IGMPv2 maupun statis, serta bisa diperluas ke on-prem lewat GRE/TGW Connect). Untuk reliabilitas &amp; ketersediaan tinggi, kombinasikan <b>Route 53 Health Checks</b> dengan <b>Latency / Weighted / Failover routing</b>, atau gunakan <b>AWS Global Accelerator</b> agar trafik TCP/UDP masuk lewat AWS global backbone dengan failover instan.',
            '<b>Optimasi Subnet (Auto Scaling &amp; IP Depletion) &amp; Jumbo Frames</b>: saat Auto Scaling Group atau cluster EKS kehabisan IP privat di subnet yang terlalu kecil, jangan bangun ulang seluruh VPC — tambahkan <b>Secondary IPv4 CIDR block</b> ke VPC (bisa RFC 1918 tambahan atau <code>100.64.0.0/10</code> untuk pod EKS), buat subnet baru yang lebih lega, tambahkan ke ASG/EKS, atau migrasi ke <b>dual-stack IPv6</b> (serta <i>ENI Prefix Delegation</i> di EKS). Maksimalkan throughput per paket memakai <b>Jumbo Frames</b> sesuai batas MTU tiap jalur di bawah (ingat: <b>PMTUD membutuhkan ICMP "Fragmentation Needed" tetap diizinkan</b>).',
            '<b>Tabel Keputusan MTU &amp; Jumbo Frames per Jalur AWS:</b><div class="scroll"><table class="stack"><thead><tr><th>Jalur Jaringan (Path)</th><th>MTU Maksimum</th><th>Catatan Penting Ujian</th></tr></thead><tbody><tr><td data-l="Jalur Jaringan (Path)">Di dalam 1 VPC (Same/Cross-AZ)</td><td data-l="MTU Maksimum"><b>9001</b></td><td data-l="Catatan Penting Ujian">Jumbo frames aktif default di instance EC2 modern</td></tr><tr><td data-l="Jalur Jaringan (Path)">Intra-Region VPC Peering</td><td data-l="MTU Maksimum"><b>9001</b></td><td data-l="Catatan Penting Ujian">Mendukung jumbo frames penuh dalam Region yang sama</td></tr><tr><td data-l="Jalur Jaringan (Path)">Inter-Region VPC Peering</td><td data-l="MTU Maksimum"><b>1500</b></td><td data-l="Catatan Penting Ujian">Paket &gt; 1500 akan difragmentasi/drop jika PMTUD diblokir</td></tr><tr><td data-l="Jalur Jaringan (Path)">Internet Gateway (IGW) / Internet</td><td data-l="MTU Maksimum"><b>1500</b></td><td data-l="Catatan Penting Ujian">Standar Ethernet internet publik</td></tr><tr><td data-l="Jalur Jaringan (Path)">AWS Transit Gateway (TGW)</td><td data-l="MTU Maksimum"><b>8500</b></td><td data-l="Catatan Penting Ujian">Lebih kecil dari VPC 9001 — penting untuk PMTUD!</td></tr><tr><td data-l="Jalur Jaringan (Path)">Direct Connect Private VIF</td><td data-l="MTU Maksimum">Hingga <b>9001</b></td><td data-l="Catatan Penting Ujian">Wajib aktifkan jumbo frames di VIF &amp; router on-prem (default 1500)</td></tr><tr><td data-l="Jalur Jaringan (Path)">Direct Connect Transit VIF</td><td data-l="MTU Maksimum">Hingga <b>8500</b></td><td data-l="Catatan Penting Ujian">Mengikuti batas MTU Transit Gateway (8500)</td></tr><tr><td data-l="Jalur Jaringan (Path)">AWS Site-to-Site VPN (IPsec)</td><td data-l="MTU Maksimum"><b>1446</b> (MSS <b>1406</b>)</td><td data-l="Catatan Penting Ujian">Overhead header IPsec; atur TCP MSS clamping 1406 di CGW</td></tr></tbody></table></div>'
          ],
          k: [
            ['OS-bypass ultra-low-latency networking for HPC / MPI cluster', '→ Elastic Fabric Adapter (EFA) + Cluster Placement Group'],
            ['high-PPS enhanced networking for general EC2 workloads', '→ Elastic Network Adapter (ENA)'],
            ['reduce bandwidth for 1-to-many financial market data feeds in VPC', '→ AWS Transit Gateway Multicast (ganti unicast)'],
            ['Auto Scaling / EKS cluster running out of private IP addresses', '→ tambahkan Secondary CIDR block ke VPC + buat subnet baru (atau IPv6)'],
            ['cut Transit Gateway per-GB charges between two high-volume VPCs', '→ tambahkan shortcut VPC Peering antara kedua VPC tersebut'],
            ['MTU for Transit Gateway and DX Transit VIF vs DX Private VIF', '→ TGW & DX Transit VIF = 8500 · DX Private VIF & Intra-Region Peering = 9001'],
            ['MTU and MSS values for AWS Site-to-Site VPN', '→ MTU 1446 byte · TCP MSS 1406 byte'],
            ['keep multi-AZ app traffic local to the same AZ to avoid cross-AZ fees', '→ Private zonal DNS entries / NLB cross-zone OFF / NAT GW per AZ']
          ],
          s: ['Amazon EC2', 'Amazon VPC', 'VPC Peering', 'AWS Transit Gateway', 'AWS Direct Connect', 'AWS Site-to-Site VPN', 'Amazon Route 53', 'Amazon CloudFront', 'AWS Global Accelerator', 'Amazon EC2 Auto Scaling', 'AWS Cost Explorer']
        }
      ]
    },
    {
      id: 'ans-d4',
      n: 4,
      name: 'Network Security, Compliance, and Governance',
      idn: 'Keamanan, Kepatuhan & Tata Kelola',
      weight: '24%',
      one: 'Kunci inbound/outbound/inter-VPC (WAF, Shield, Network Firewall, GWLB, VPC Endpoint Policy), audit log lintas akun (Firewall Manager, Flow Logs, Config), dan enkripsi data in transit (IPsec/MACsec, ACM/Private CA, DNSSEC).',
      to: 'Temuan audit log, kebutuhan kepatuhan, dan insiden keamanan di Domain 4 memberi umpan balik langsung untuk menyempurnakan topologi & segmentasi di Domain 1.',
      intro: 'Domain keempat (24%) menggabungkan arsitektur pertahanan berlapis (defense-in-depth), visibilitas audit lintas akun di AWS Organizations, dan kerahasiaan trafik in transit dari edge hingga jalur fiber Direct Connect.',
      from: '<b>Domain 3:</b> stabilitas BGP, Flow Logs, Traffic Mirroring, dan Reachability Analyzer dari Domain 3 kini diangkat ke level keamanan, kepatuhan regulasi, dan audit organisasi.',
      next: '<b>↺ Kembali ke Domain 1:</b> perubahan kebijakan kepatuhan, temuan inspeksi, atau standar enkripsi baru memicu revisi desain segmentasi, TGW route domains, dan koneksi hybrid.',
      flows: [
        {
          t: 'Model deployment AWS Network Firewall & GWLB Inspection',
          s: [
            ['Distributed', 'Firewall endpoint di tiap VPC · isolasi & skala maks · cocok ingress/egress mandiri'],
            ['Centralized (TGW)', '1 Inspection VPC khusus terhubung TGW + WAJIB aktifkan Appliance Mode (simetri lintas AZ)'],
            ['Combined', 'Ingress terdistribusi di VPC aplikasi + East-West & Egress terpusat lewat Inspection VPC'],
            ['IGW Ingress Routing', 'Edge Association route table pada IGW arahkan paket masuk ke Firewall/GWLBE sebelum ALB/EC2']
          ],
          lp: '<b>Kesalahan fatal inspeksi terpusat:</b> lupa mengaktifkan <b>Appliance Mode</b> pada TGW attachment Inspection VPC → trafik pergi masuk AZ-a, trafik pulang masuk AZ-b → firewall stateful langsung drop paket!'
        },
        {
          t: 'Enkripsi data in transit end-to-end (Edge → VPC → Hybrid)',
          s: [
            ['Edge & App TLS', 'CloudFront (ACM us-east-1, Field-Level Enc) · ALB (TLS term + re-encrypt) · NLB (TLS / passthrough)'],
            ['Internal & Data', 'AWS Private CA (mTLS internal) · S3 (aws:SecureTransport) · RDS/Aurora (force SSL) · DNSSEC'],
            ['Hybrid DX + VPN', 'DX tidak terenkripsi default → IPsec VPN over DX (Public/Private IP VIF) atau L2 MACsec'],
            ['Tata Kelola', 'AWS Firewall Manager (WAF/Shield/SG/NFW lintas Organizations) · Config · CloudTrail']
          ],
          lp: '<b>Pembeda penting:</b> <b>MACsec</b> mengenkripsi hop fisik Layer 2 antara router on-prem dan port Dedicated DX; <b>IPsec VPN over DX</b> mengenkripsi Layer 3 sampai ke VGW/TGW.'
        }
      ],
      tasks: [
        {
          c: '4.1',
          t: 'Menerapkan fitur keamanan & kepatuhan jaringan AWS',
          d: 'Threat modeling, proteksi inbound (WAF, Shield, Network Firewall), outbound (proxy, GWLB, DNS Firewall), inter-VPC (SG, NACL, VPC Endpoint Policies), dan pengujian kepatuhan.',
          p: [
            '<b>Threat Modeling &amp; Proteksi Inbound</b>: petakan ancaman (DDoS L3/L4/L7, SQLi/XSS, bot, C2, exfiltration, lateral movement) untuk arsitektur tiga lapis, perimeter VPC, maupun untrusted network. Amankan trafik masuk dengan <b>AWS WAF</b> (filter L7 di CloudFront/ALB/API GW), <b>AWS Shield Standard</b> (gratis otomatis L3/L4) atau <b>AWS Shield Advanced</b> (proteksi DDoS lanjutan, akses 24/7 SRT, mitigasi L7 otomatis + proteksi biaya scaling), serta <b>IGW Ingress Routing</b> yang membelokkan paket dari Internet Gateway menuju <b>AWS Network Firewall</b> atau appliance pihak ketiga di belakang <b>GWLB</b> sebelum menyentuh ALB/EC2.',
            '<b>AWS Network Firewall &amp; GWLB Appliances (Inbound, Outbound &amp; East-West)</b>: <b>AWS Network Firewall</b> adalah firewall terkelola berkinerja tinggi dengan <b>stateless rules</b> (evaluasi cepat 5-tuple) dan <b>stateful rules kompatibel Suricata</b> (IDS/IPS, inspeksi domain HTTP Host / HTTPS SNI, filter protokol). Pahami 3 model deployment-nya: <b>Distributed</b> (per VPC), <b>Centralized</b> (Inspection VPC via TGW + <b>Appliance Mode</b> aktif agar simetris lintas AZ), dan <b>Combined</b>. Jika organisasi wajib memakai vendor firewall pihak ketiga (Palo Alto, Fortinet, Check Point), pasang di belakang <b>Gateway Load Balancer (GENEVE UDP 6081)</b>. Untuk kontrol outbound tambahan, gunakan <b>Route 53 Resolver DNS Firewall</b> (blokir domain C2/exfiltration di layer DNS) atau proxy eksplisit.',
            '<b>Keamanan Inter-VPC, VPC Endpoint Policies &amp; Pengujian Kepatuhan</b>: lapis pertahanan dalam VPC memakai <b>Security Groups</b> (stateful, ENI, Allow-only) dan <b>Network ACLs</b> (stateless, subnet, Allow/Deny). Cegah kebocoran data ke akun S3 eksternal lewat <b>VPC Endpoint Policies</b> (mis. izinkan hanya bucket milik <code>aws:ResourceOrgID</code> perusahaan!). Lakukan pengujian kepatuhan secara berkala (<i>failover test</i>, <i>resiliency test</i>) dan otomatiskan pelaporan serta alerting insiden keamanan memakai <b>EventBridge + SNS + GuardDuty + Security Hub + Lambda</b>.',
            '<b>Tabel Keputusan Opsi Inspeksi &amp; Proteksi Jaringan AWS:</b><div class="scroll"><table class="stack"><thead><tr><th>Layanan / Kontrol</th><th>Layer &amp; Sifat</th><th>Cakupan Utama</th><th>Kapan Dipilih</th></tr></thead><tbody><tr><td data-l="Layanan / Kontrol">Security Groups (SG)</td><td data-l="Layer &amp; Sifat">L3/L4 · <b>Stateful</b> · Allow-only</td><td data-l="Cakupan Utama">Level ENI / instance; bisa referensi SG lain (termasuk peering intra-Region)</td><td data-l="Kapan Dipilih">Kontrol akses utama antar-tier aplikasi dan micro-segmentation</td></tr><tr><td data-l="Layanan / Kontrol">Network ACLs (NACL)</td><td data-l="Layer &amp; Sifat">L3/L4 · <b>Stateless</b> · Allow &amp; Deny bernomor</td><td data-l="Cakupan Utama">Level subnet; wajib izinkan ephemeral ports untuk return traffic</td><td data-l="Kapan Dipilih">Blokir cepat (explicit Deny) alamat IP/CIDR berbahaya di batas subnet</td></tr><tr><td data-l="Layanan / Kontrol">AWS Network Firewall</td><td data-l="Layer &amp; Sifat">L3–L7 · Stateless + <b>Stateful (Suricata)</b></td><td data-l="Cakupan Utama">VPC (Distributed / Centralized TGW + Appliance Mode / Combined); FQDN/SNI &amp; IDS/IPS</td><td data-l="Kapan Dipilih">Inspeksi paket dalam VPC, egress domain filtering, dan IDS/IPS terkelola native AWS</td></tr><tr><td data-l="Layanan / Kontrol">GWLB + 3rd-Party Appliances</td><td data-l="Layer &amp; Sifat">L3 transparan (<b>GENEVE UDP 6081</b>) → NGFW</td><td data-l="Cakupan Utama">Armada firewall/IDS/DPI pihak ketiga skala elastis lintas VPC via GWLBE</td><td data-l="Kapan Dipilih">Kepatuhan mewajibkan vendor firewall/IPS tertentu (Palo Alto, Fortinet, dll.)</td></tr><tr><td data-l="Layanan / Kontrol">AWS WAF</td><td data-l="Layer &amp; Sifat"><b>Layer 7</b> (HTTP/HTTPS)</td><td data-l="Cakupan Utama">CloudFront, ALB, API Gateway, AppSync, Cognito; SQLi, XSS, bot, rate-limiting</td><td data-l="Kapan Dipilih">Melindungi aplikasi web/API dari eksploitasi HTTP, scraping, dan HTTP flood</td></tr><tr><td data-l="Layanan / Kontrol">AWS Shield (Std / Adv)</td><td data-l="Layer &amp; Sifat">DDoS L3/L4 (+ integrasi L7 WAF di Adv)</td><td data-l="Cakupan Utama">Standard gratis otomatis; Advanced tambah <b>24/7 SRT</b> &amp; proteksi biaya scaling</td><td data-l="Kapan Dipilih">Mitigasi DDoS volumetrik/protokol dan jaminan respons 24/7 untuk sistem kritis</td></tr></tbody></table></div>'
          ],
          k: [
            ['asymmetric routing drops packets in centralized TGW Inspection VPC', '→ aktifkan Appliance Mode pada TGW attachment Inspection VPC'],
            ['managed stateful IDS/IPS with Suricata rules & HTTPS SNI domain filtering', '→ AWS Network Firewall'],
            ['prevent EC2 instances from uploading company data to external S3 buckets', '→ VPC Endpoint Policy (kondisi aws:ResourceOrgID / daftar bucket diizinkan)'],
            ['inspect traffic from IGW before it reaches an internet-facing ALB', '→ VPC Ingress Routing (route table diasosiasikan ke IGW → Firewall/GWLBE)'],
            ['deploy third-party virtual NGFW fleet with autoscaling across VPCs', '→ Gateway Load Balancer (GENEVE UDP 6081) + GWLB Endpoints'],
            ['block DNS queries to known malware / C2 domains inside VPC', '→ Route 53 Resolver DNS Firewall'],
            ['DDoS protection with 24/7 SRT response and scaling cost protection', '→ AWS Shield Advanced']
          ],
          s: ['AWS Network Firewall', 'Gateway Load Balancer (GWLB)', 'AWS WAF', 'AWS Shield', 'AWS Firewall Manager', 'Security Groups', 'Network ACLs', 'VPC Endpoint Policies', 'Route 53 Resolver DNS Firewall', 'Amazon EventBridge', 'Amazon SNS']
        },
        {
          c: '4.2',
          t: 'Validasi & audit keamanan lewat monitoring dan logging jaringan',
          d: 'Audit lintas akun (Firewall Manager, Config, Trusted Advisor), VPC Flow Logs (base/extended), Traffic Mirroring, access logs, log delivery (Kinesis/S3/CW), dan korelasi log.',
          p: [
            '<b>Penciptaan &amp; Pengiriman Log Multi-Layanan</b>: gabungkan beragam sumber log jaringan: <b>VPC Flow Logs</b> (metadata base &amp; custom/extended fields seperti <code>pkt-srcaddr</code>, <code>pkt-dstaddr</code>, <code>tcp-flags</code>, <code>flow-direction</code>, <code>traffic-path</code> — ingat tidak menangkap DNS .2, DHCP, IMDS <code>169.254.169.254</code>, aktivasi Windows), <b>ALB/NLB Access Logs</b> (ke S3), <b>CloudFront Access Logs</b> (Standard ke S3 / Real-Time ke Kinesis Data Streams), <b>Route 53 Public &amp; Resolver Query Logs</b>, <b>AWS WAF Logs</b>, <b>Network Firewall Alert/Flow Logs</b>, serta <b>AWS CloudTrail</b> (audit siapa yang mengubah SG/route table/NACL). Salurkan log secara terpusat ke akun Security/Log Archive memakai <b>Amazon CloudWatch Logs</b>, <b>Amazon S3</b>, atau <b>Amazon Kinesis (Data Streams / Data Firehose)</b>.',
            '<b>Analisis, Korelasi &amp; Alerting Otomatis</b>: korelasikan beberapa sumber log sekaligus memakai <b>Amazon Athena</b> (query SQL di S3, pakai format <b>Apache Parquet</b> + partisi Hive untuk Flow Logs agar cepat &amp; murah) atau <b>CloudWatch Logs Insights</b> untuk melacak serangan dari Edge (CloudFront/WAF) → ALB → VPC Flow Logs → CloudTrail. Buat <b>CloudWatch Metric Filters</b> dari pola log (mis. lonjakan <code>REJECT</code> atau perubahan SG di CloudTrail) menjadi <b>custom metrics</b>, pasang <b>CloudWatch Alarms</b>, dan kirim alert otomatis via SNS/EventBridge. Untuk bukti paket penuh (forensik/IDS), aktifkan <b>VPC Traffic Mirroring</b> (Nitro ENI → VXLAN UDP 4789 → ENI/NLB/GWLBE).',
            '<b>Strategi Audit Konfigurasi Keamanan Lintas Akun</b>: gunakan <b>AWS Firewall Manager</b> (terintegrasi AWS Organizations) untuk menstandarkan, memantau, dan men-deploy kebijakan keamanan jaringan lintas seluruh akun secara otomatis — mencakup <b>AWS WAF, AWS Shield Advanced, VPC Security Groups (audit &amp; remediasi), AWS Network Firewall, dan Route 53 Resolver DNS Firewall</b>. Padukan dengan <b>AWS Config</b> (Config Rules + Conformance Packs + auto-remediation), <b>AWS Trusted Advisor</b> (cek port terbuka sensitif), <b>VPC Network Access Analyzer</b> (verifikasi tidak ada jalur tak sengaja dari internet), dan <b>Transit Gateway Network Manager</b> untuk tata kelola jaringan global.'
          ],
          k: [
            ['centrally enforce and audit WAF, Shield, SG, and Network Firewall across Organizations', '→ AWS Firewall Manager'],
            ['correlate VPC Flow Logs, ALB access logs, and CloudFront logs cost-effectively', '→ kirim terpusat ke Amazon S3 (Parquet) + query dengan Amazon Athena'],
            ['stream WAF / Resolver / CloudFront real-time logs to SIEM', '→ Amazon Kinesis Data Streams / Amazon Data Firehose'],
            ['trigger alarm when Flow Logs show spike in rejected SSH attempts', '→ CloudWatch Logs Metric Filter → Custom Metric → CloudWatch Alarm + SNS'],
            ['audit who modified a Security Group or VPC Route Table', '→ AWS CloudTrail (+ AWS Config untuk riwayat konfigurasi & kepatuhan)'],
            ['capture full payload packets for compliance forensic audit in VPC', '→ VPC Traffic Mirroring (Nitro source, VXLAN UDP 4789)'],
            ['flag overly permissive 0.0.0.0/0 Security Groups across an account', '→ AWS Trusted Advisor / AWS Config / AWS Firewall Manager']
          ],
          s: ['AWS Firewall Manager', 'VPC Flow Logs', 'VPC Traffic Mirroring', 'Amazon CloudWatch', 'AWS CloudTrail', 'AWS Config', 'AWS Trusted Advisor', 'Amazon Kinesis', 'Amazon S3', 'AWS Transit Gateway Network Manager', 'Amazon Route 53']
        },
        {
          c: '4.3',
          t: 'Menjaga kerahasiaan data dan komunikasi jaringan (Enkripsi)',
          d: 'Enkripsi in transit (TLS, IPsec, MACsec), VPN over Direct Connect, shared responsibility enkripsi, ACM vs AWS Private CA, serta komunikasi DNS aman (DNSSEC).',
          p: [
            '<b>Shared Responsibility Model &amp; Enkripsi Data in Transit di AWS</b>: AWS otomatis mengenkripsi trafik jaringan fisik lintas data center/Region dan trafik antar-instance Nitro tertentu (mis. <b>TGW Inter-Region Peering</b> dan <b>Inter-Region VPC Peering</b> terenkripsi di backbone AWS), tetapi pelanggan tetap bertanggung jawab atas enkripsi level aplikasi/kepatuhan. Terapkan enkripsi in transit di semua lapisan: <b>CloudFront</b> (HTTPS viewer-to-edge + edge-to-origin + <b>Field-Level Encryption</b> untuk field sensitif seperti kartu kredit), <b>ALB</b> (TLS termination + HTTPS re-encrypt ke backend), <b>NLB</b> (TLS listener atau TCP passthrough untuk end-to-end mTLS), <b>Amazon S3</b> (bucket policy <code>Deny</code> bila <code>aws:SecureTransport: false</code>), <b>RDS/Aurora</b> (paksa TLS via parameter <code>rds.force_ssl</code> / <code>require_secure_transport</code>), dan solusi kustom di EC2 (TLS/mTLS/IPsec).',
            '<b>Enkripsi Hybrid: VPN over Direct Connect vs MACsec</b>: ingat selalu bahwa <b>AWS Direct Connect TIDAK mengenkripsi trafik secara default</b>! Ada 3 opsi enkripsi untuk kepatuhan hybrid: (1) <b>IPsec Site-to-Site VPN di atas DX Public VIF</b> (menggunakan IP publik peer — bisa ke VGW atau TGW); (2) <b>Private IP Site-to-Site VPN di atas DX Transit VIF (di Transit Gateway)</b> — mengenkripsi trafik dengan IPsec end-to-end memakai <b>IP privat sepenuhnya</b> tanpa IP publik; (3) <b>MACsec (IEEE 802.1AE)</b> — enkripsi Layer 2 kecepatan line-rate langsung pada port <b>Dedicated Direct Connect</b> yang mendukung (melindungi segmen colocation antara router pelanggan dan port AWS DX; bukan end-to-end sampai ke dalam VPC).',
            '<b>Manajemen Sertifikat (ACM vs AWS Private CA)</b>: gunakan <b>AWS Certificate Manager (ACM)</b> untuk menerbitkan dan memperpanjang otomatis sertifikat TLS publik bagi CloudFront (<b>wajib di <code>us-east-1</code></b>), ALB, NLB (TLS listener), dan API Gateway — pakai validasi DNS agar auto-renewal lancar. Untuk sertifikat internal/privat (domain internal <code>.corp.local</code>, <b>mTLS</b> antar microservice, sertifikat klien <b>AWS Client VPN</b>, atau perangkat IoT), gunakan <b>AWS Private CA</b> (dulu bernama <i>ACM PCA</i>) yang terintegrasi dengan ACM dan dapat dibagikan lintas akun lewat <b>AWS RAM</b>.',
            '<b>Komunikasi DNS yang Aman (DNSSEC)</b>: cegah serangan DNS cache poisoning dan spoofing dengan mengaktifkan <b>DNSSEC signing</b> di Route 53 Public Hosted Zone (buat <b>Customer Managed Asymmetric KMS Key di <code>us-east-1</code></b> untuk KSK → aktifkan signing → tambahkan <b>DS record</b> di parent zone/registrar untuk membangun <i>chain of trust</i>) dan aktifkan <b>Route 53 Resolver DNSSEC validation</b> pada VPC agar setiap resolusi eksternal terverifikasi kriptografis.'
          ],
          k: [
            ['encrypt Direct Connect traffic with IPsec without using public IP addresses', '→ Private IP Site-to-Site VPN over Direct Connect Transit VIF (di TGW)'],
            ['line-rate Layer 2 encryption on a 10 Gbps / 100 Gbps Dedicated DX port', '→ MACsec (hanya Dedicated DX yang mendukung, enkripsi hop colocation)'],
            ['encrypt traffic over Direct Connect to a single VPC via VGW', '→ Site-to-Site VPN over Direct Connect Public VIF'],
            ['manage internal private PKI and mTLS certificates across AWS accounts', '→ AWS Private CA (dulu ACM PCA) + AWS RAM'],
            ['provision auto-renewing public TLS cert for CloudFront vs ALB', '→ ACM di us-east-1 (CloudFront) · ACM di Region ALB (ALB/NLB)'],
            ['enforce encrypted HTTPS-only connections to Amazon S3', '→ S3 Bucket Policy Deny dengan kondisi aws:SecureTransport = false'],
            ['protect public DNS records from spoofing / cache poisoning', '→ Route 53 DNSSEC signing (KSK KMS us-east-1 + DS record) + Resolver DNSSEC validation']
          ],
          s: ['AWS Direct Connect', 'AWS Site-to-Site VPN', 'AWS Transit Gateway', 'AWS Certificate Manager (ACM)', 'AWS Private CA', 'Amazon CloudFront', 'Elastic Load Balancing (ELB)', 'Amazon Route 53', 'Amazon S3', 'AWS KMS']
        }
      ]
    }
  ],
  services: [
    ['Edge & DNS'],
    ['Amazon CloudFront', 'CDN Layer 7 global untuk caching HTTP/HTTPS di Edge + Origin Shield; dukung OAC (S3), Signed URL/Cookie, Field-Level Encryption, CF Functions & Lambda@Edge; ACM wajib di us-east-1', 'CDN caching, OAC, Signed URL/Cookie, Field-Level Encryption, ACM us-east-1', '1, 3, 4'],
    ['AWS Global Accelerator', 'Menyediakan 2 IP Anycast statis global di jaringan backbone AWS untuk TCP/UDP non-HTTP/HTTP, endpoint weights, client affinity, custom routing, dan failover instan tanpa TTL DNS', '2 static anycast IPs, TCP/UDP global backbone, instant failover, client affinity', '1, 3'],
    ['Amazon Route 53', 'DNS global terkelola: Public/Private Hosted Zones, Alias (gratis di apex), 8 routing policies, Health Checks, Traffic Policies, DNSSEC signing (KSK KMS us-east-1 + DS), dan domain registration', 'Alias apex, routing policies, health checks, DNSSEC, split-horizon, registrar', '1, 2, 3, 4'],
    ['Route 53 Resolver & Profiles', 'Resolver Inbound/Outbound Endpoints untuk DNS hybrid + Forwarding Rules (share via RAM, SYSTEM rule pengecualian), Resolver Query Logging, DNSSEC validation, dan Route 53 Profiles lintas akun', 'hybrid DNS endpoints, conditional forwarding, RAM share, SYSTEM rule, Profiles', '1, 2, 4'],
    ['Route 53 Resolver DNS Firewall', 'Memfilter dan memblokir query DNS keluar dari VPC ke domain berbahaya/C2 atau eksfiltrasi data; bisa dikelola terpusat via AWS Firewall Manager', 'block malicious DNS queries, egress DNS filtering, C2 exfiltration', '4'],
    ['DNS (Protocol & Records)', 'Protokol resolusi nama: A, AAAA, CNAME, NS (delegasi), SOA, TXT, PTR (reverse DNS), Alias, TTL, DNSSEC chain of trust (KSK/DS), serta resolusi privat vs publik', 'DNS delegation NS, PTR reverse DNS, TTL, DNSSEC DS record, CNAME vs Alias', '1, 2, 3, 4'],

    ['VPC & konektivitas'],
    ['Amazon VPC', 'Jaringan virtual terisolasi di AWS: subnet publik/privat, route tables, Secondary CIDRs, DHCP Option Sets (immutable), Prefix Lists, VPC Sharing (RAM), NAT Gateway, dan IGW Ingress Routing', 'VPC subnets, Secondary CIDR, Prefix Lists, DHCP Option Sets, VPC Sharing RAM', '1, 2, 3, 4'],
    ['VPC Peering', 'Koneksi privat 1-ke-1 non-transitif antar 2 VPC (CIDR tidak boleh overlap), tanpa biaya per jam & tanpa batas bandwidth; intra-Region MTU 9001, inter-Region MTU 1500', '1-to-1 non-transitive, lowest cost high-volume 2 VPCs, SG reference intra-Region', '1, 2, 3'],
    ['AWS Transit Gateway (TGW)', 'Hub regional transitif untuk ratusan/ribuan VPC + DX + VPN; dukung route table segmentation, Appliance Mode, Inter-Region Peering (static routes), Multicast, dan TGW Connect (MTU 8500)', 'hub-and-spoke transitive, route domains, Appliance Mode, Multicast, MTU 8500', '1, 2, 3, 4'],
    ['Transit Gateway Connect', 'Integrasi native SD-WAN ke Transit Gateway memakai tunnel GRE + BGP dinamis di atas transport attachment VPC atau Direct Connect untuk throughput lebih tinggi dari IPsec biasa', 'SD-WAN integration, GRE + BGP on TGW, overlay network', '1, 2'],
    ['AWS Transit Gateway Network Manager', 'Dasbor topologi global terpusat untuk memantau TGW, DX, VPN, dan SD-WAN lintas Region lengkap dengan event BGP/status serta Route Analyzer untuk uji jalur TGW', 'global network map, TGW monitoring, Route Analyzer', '1, 2, 3, 4'],
    ['VPC Reachability Analyzer', 'Analisis jalur konfigurasi statis (SG, NACL, route table, peering, TGW, GWLB) tanpa mengirim paket asli; cocok untuk troubleshooting dan verifikasi otomatis connectivity intent di CI/CD', 'static path analysis, no live packets, verify connectivity intent', '1, 2, 3'],
    ['AWS Direct Connect (DX)', 'Jalur fiber optik privat on-prem ke AWS: Dedicated (1/10/100/400 Gbps, LAG, MACsec) vs Hosted (via partner), Private/Public/Transit VIF, DX Gateway (global, SiteLink), LOA-CFA, dan BFD', 'dedicated fiber, LOA-CFA, Private/Public/Transit VIF, DXGW, SiteLink, MACsec, BFD', '1, 2, 3, 4'],
    ['AWS Site-to-Site VPN', 'Tunnel IPsec terenkripsi (2 tunnel, masing-masing ~1,25 Gbps, MTU 1446 / MSS 1406); dukung ECMP & Accelerated VPN (khusus TGW) serta Private IP VPN over Direct Connect', 'IPsec hybrid tunnel, 1.25 Gbps, ECMP & Accelerated on TGW only, MTU 1446', '1, 2, 3, 4'],
    ['AWS Client VPN', 'Layanan VPN terkelola berbasis OpenVPN untuk pekerja remote mengakses VPC dan on-prem dengan autentikasi SAML, Active Directory, atau mutual TLS certificate', 'remote user VPN, OpenVPN, SAML/AD/certificate auth', '1, 2, 4'],
    ['AWS PrivateLink', 'Koneksi privat satu arah (unidirectional) dari Interface Endpoint konsumen ke NLB/GWLB Endpoint Service penyedia; bekerja mulus meski CIDR overlap tanpa buka rute VPC penuh', 'overlapping CIDRs, unidirectional private service, NLB + Interface Endpoint', '1, 2, 3'],
    ['Amazon VPC Lattice', 'Layanan application networking Layer 7 (HTTP/HTTPS/gRPC) lintas VPC dan akun dengan service discovery, IAM auth, dan dukungan penuh untuk overlapping CIDRs (opsi terkait PrivateLink/TGW)', 'L7 service network, overlapping CIDRs, HTTP/gRPC IAM auth', '1, 2'],
    ['AWS Cloud Map', 'Service discovery terkelola untuk microservice (ECS, EKS, EC2, Lambda) dengan registrasi nama kustom berbasis DNS Route 53 atau panggilan API + health checking', 'service discovery, microservice registry, dynamic backend endpoints', '2'],
    ['AWS App Mesh', 'Service mesh Envoy lama. [Status: DIHENTIKAN / end of support diumumkan — JANGAN pilih untuk desain baru; migrasi ke Amazon ECS Service Connect atau Amazon VPC Lattice]', 'discontinued service mesh, migrate to ECS Service Connect or VPC Lattice', '2'],
    ['Amazon VPC IPAM', 'Perencanaan, pelacakan, dan alokasi blok IP CIDR otomatis lintas akun dan Region agar deployment IaC bebas CIDR overlap', 'automated CIDR allocation, prevent IP overlap across Organizations', '2, 3'],

    ['Load balancing & compute'],
    ['Elastic Load Balancing (ELB)', 'Keluarga LB AWS: ALB (L7 HTTP/S/gRPC, WAF, cross-zone ON), NLB (L4 TCP/UDP/TLS, static IP, preserve client IP, SG, Proxy Protocol v2, cross-zone OFF), dan GWLB (L3 GENEVE UDP 6081)', 'ALB vs NLB vs GWLB, cross-zone default, TLS passthrough, Proxy Protocol v2', '1, 2, 3, 4'],
    ['AWS Load Balancer Controller', 'Controller Kubernetes di Amazon EKS yang menerjemahkan resource Ingress menjadi ALB dan Service tipe LoadBalancer menjadi NLB (utamakan IP target mode langsung ke pod)', 'EKS Ingress → ALB, Service LoadBalancer → NLB, IP target mode', '1, 2'],
    ['Amazon API Gateway', 'Endpoint REST, HTTP, dan WebSocket API serverless (Edge-optimized, Regional, atau Private via VPC Endpoint) yang terintegrasi dengan CloudFront, WAF, dan ACM', 'Edge/Regional/Private API, CloudFront & WAF integration', '1, 4'],
    ['Amazon EC2', 'Compute virtual dengan dukungan ENI, ENA (Enhanced Networking), EFA (HPC OS-bypass), Cluster Placement Groups, serta instance Nitro (syarat Traffic Mirroring & enkripsi jaringan)', 'Cluster Placement Group, Nitro instances, ENA/EFA networking', '1, 2, 3, 4'],
    ['Amazon EC2 Auto Scaling', 'Skala horizontal armada EC2 lintas AZ dengan integrasi ELB health check; perhatikan ukuran subnet/Secondary CIDR agar tidak kehabisan IP saat scale-out', 'ELB health check, multi-AZ scaling, subnet IP depletion', '1, 3'],
    ['AWS Lambda', 'Komputasi serverless event-driven untuk otomasi jaringan (EventBridge → Lambda: auto-attach TGW, auto-associate PHZ, auto-remediate SG) serta integrasi Lambda@Edge', 'event-driven network automation, auto-remediation, Lambda@Edge', '1, 2, 4'],
    ['Amazon ECR', 'Container image registry privat/publik terkelola (dapat diakses privat lewat Interface VPC Endpoint + Gateway Endpoint S3)', 'private container registry, Interface Endpoint ECR + S3 Gateway Endpoint', '2'],
    ['Amazon ECS', 'Orkestrasi container AWS (awsvpc mode memberi ENI & SG khusus tiap task); dukung Amazon ECS Service Connect sebagai penerus modern pengganti App Mesh', 'awsvpc ENI per task, ECS Service Connect', '1, 2'],
    ['Amazon EKS', 'Kubernetes terkelola di AWS memakai VPC CNI (IP pod dari subnet VPC; pakai Secondary CIDR / Prefix Delegation cegah IP habis) dan AWS Load Balancer Controller', 'VPC CNI pod IP exhaustion, Secondary CIDR, Prefix Delegation, LB Controller', '1, 2, 3'],
    ['AWS Fargate', 'Compute serverless untuk task ECS dan pod EKS dalam mode jaringan awsvpc dengan ENI, Security Group, dan dukungan ALB/NLB IP target mode', 'serverless container networking, awsvpc ENI, IP target mode', '1, 2'],

    ['Otomasi'],
    ['AWS CloudFormation', 'IaC deklaratif native AWS untuk VPC/TGW/Route 53; gunakan Parameters, Fn::Cidr, Fn::GetAZs (hindari hardcode), StackSets multi-akun, dan Drift Detection', 'IaC StackSets, Fn::Cidr, Fn::GetAZs, Drift Detection, avoid hardcoding', '2'],
    ['AWS CDK', 'IaC memakai bahasa pemrograman (TypeScript, Python, Java, Go) untuk membuat construct jaringan reusable dan di-synthesize menjadi CloudFormation', 'programmatic IaC, reusable VPC/TGW constructs', '2'],
    ['AWS CLI & AWS SDK', 'Otomasi skrip dan pemanggilan API AWS (termasuk operasi yang tidak tersedia di console seperti cross-account PHZ authorize/associate dan automasi Reachability Analyzer)', 'CLI/API cross-account PHZ association, scripted network validation', '2, 3'],
    ['AWS Management Console', 'Antarmuka web AWS untuk konfigurasi interaktif, unduh LOA-CFA, inspeksi visual TGW Network Manager, dan pemantauan cepat', 'visual network management, download LOA-CFA', '2'],
    ['Amazon EventBridge', 'Event bus serverless pemicu otomasi jaringan saat ada perubahan CloudTrail, AWS Config, atau status BGP/VPN/DX di TGW Network Manager', 'event-driven network automation, CloudTrail/Config/TGW state events', '2, 4'],
    ['Amazon SNS', 'Notifikasi pub/sub instan untuk alert gangguan BGP/VPN/DX, alarm CloudWatch, dan laporan insiden keamanan jaringan', 'network outage alerts, security incident notifications', '2, 4'],
    ['Amazon SQS', 'Antrean decoupling untuk memproses tugas otomasi jaringan, remediasi massal, atau ingest event log secara andal tanpa kehilangan pesan', 'decouple network automation & security remediation tasks', '2'],

    ['Tata kelola & biaya'],
    ['AWS Organizations', 'Manajemen multi-akun terpusat: OU, SCP, integrasi AWS RAM (auto-accept TGW/VPC sharing), AWS Firewall Manager, dan CloudFormation StackSets', 'multi-account networking, SCP guardrails, RAM/Firewall Manager integration', '1, 2, 4'],
    ['AWS RAM (Resource Access Manager)', 'Berbagi Transit Gateway, subnet (VPC Sharing), Route 53 Resolver forwarding rules, Prefix Lists, dan AWS Private CA lintas akun secara aman', 'share TGW, VPC Sharing, share Resolver rules & Prefix Lists', '1, 2, 4'],
    ['AWS Control Tower', 'Landing zone multi-akun otomatis dengan guardrails jaringan/keamanan dan Account Factory untuk standarisasi VPC/TGW/Flow Logs', 'multi-account landing zone, automated network baseline', '2, 4'],
    ['AWS Config', 'Merekam riwayat perubahan konfigurasi jaringan (SG, NACL, VPC, route table), mengevaluasi kepatuhan dengan Config Rules, dan memicu auto-remediation', 'network compliance audit, detect open SG, auto-remediation', '2, 4'],
    ['AWS CloudTrail', 'Log audit API control-plane untuk melacak siapa yang mengubah route table, Security Group, NACL, VPN, atau Hosted Zone', 'API audit trail, who changed SG or route table', '2, 4'],
    ['AWS Trusted Advisor', 'Pemeriksaan best practice otomatis termasuk port Security Group terbuka ke 0.0.0.0/0, pemanfaatan resource, dan batas kuota layanan jaringan', 'open SG ports check, service quota limits, best practices', '3, 4'],
    ['AWS Health Dashboard', 'Notifikasi status operasional AWS, jadwal maintenance port Direct Connect / VPN, dan gangguan jaringan yang berdampak ke akunmu', 'DX/VPN scheduled maintenance, AWS network health alerts', '3'],
    ['AWS Well-Architected Tool', 'Peninjauan desain arsitektur jaringan dan workload terhadap pilar Security, Reliability, Performance Efficiency, dan Cost Optimization', 'architecture review, reliability & cost best practices', '1, 3'],
    ['AWS Cost Explorer', 'Analisis tren biaya jaringan (NAT Gateway, data transfer lintas AZ/Region, TGW per-GB, Direct Connect egress) untuk menemukan peluang penghematan', 'analyze data transfer, NAT GW, TGW & DX costs', '3'],
    ['AWS IAM', 'Kontrol akses least privilege untuk operasi jaringan, kondisi aws:SourceVpce/aws:ResourceOrgID pada VPC Endpoint Policy, serta IAM roles untuk otomasi', 'least privilege network ops, VPC Endpoint Policy conditions', '2, 4'],

    ['Keamanan jaringan'],
    ['AWS Network Firewall', 'Firewall VPC terkelola dengan aturan stateless + stateful kompatibel Suricata (IDS/IPS, filter domain FQDN/SNI); model Distributed, Centralized (TGW Appliance Mode), dan Combined', 'Suricata stateful rules, SNI/FQDN egress filtering, TGW Appliance Mode', '2, 4'],
    ['AWS WAF', 'Firewall aplikasi web Layer 7 untuk CloudFront, ALB, dan API Gateway; memblokir SQLi, XSS, bot, geo-match, dan HTTP flood rate-limiting', 'Layer 7 HTTP/HTTPS inspection, SQLi/XSS, rate limit, bot control', '1, 4'],
    ['AWS Shield (Standard & Advanced)', 'Proteksi DDoS L3/L4 gratis otomatis (Standard); Shield Advanced menambah mitigasi L7 otomatis + WAF, akses 24/7 SRT, dan proteksi biaya scaling DDoS', 'DDoS protection, 24/7 SRT, DDoS cost protection', '1, 4'],
    ['AWS Firewall Manager', 'Pengelolaan & audit kebijakan keamanan terpusat lintas AWS Organizations untuk WAF, Shield Advanced, Security Groups, Network Firewall, dan DNS Firewall', 'centralized multi-account WAF/Shield/SG/NFW/DNS Firewall governance', '4'],
    ['AWS Certificate Manager (ACM)', 'Penerbitan & perpanjangan otomatis sertifikat TLS publik untuk CloudFront (wajib us-east-1), ALB, NLB TLS listener, dan API Gateway', 'auto-renew public TLS certs, CloudFront cert in us-east-1', '1, 4'],
    ['AWS Private CA (dulu ACM PCA)', 'Certificate Authority privat terkelola untuk menerbitkan sertifikat internal organisasi, mTLS antar layanan, dan Client VPN (bisa dibagikan via RAM)', 'private PKI, internal mTLS certs, Client VPN certs (formerly ACM PCA)', '2, 4'],
    ['Security Groups', 'Firewall stateful level ENI (Allow-only, return traffic otomatis lolos); mendukung referensi SG lain (termasuk peering intra-Region, tidak lewat TGW) dan NLB', 'stateful ENI firewall, allow-only, SG referencing', '1, 2, 3, 4'],
    ['Network ACLs (NACLs)', 'Firewall stateless level subnet bernomor (Allow & Deny); wajib izinkan ephemeral ports (1024-65535) untuk return traffic; cocok blokir IP berbahaya spesifik', 'stateless subnet firewall, explicit Deny IP, ephemeral ports trap', '1, 2, 3, 4'],
    ['VPC Endpoint Policies', 'Resource policy pada Gateway/Interface VPC Endpoint untuk membatasi principal, bucket S3, atau aws:ResourceOrgID agar mencegah data exfiltration', 'prevent S3 exfiltration, restrict VPC endpoint principals & buckets', '4'],
    ['AWS KMS', 'Manajemen kunci enkripsi; wajib memakai Customer Managed Asymmetric KMS Key di us-east-1 sebagai KSK untuk DNSSEC signing di Route 53', 'DNSSEC KSK asymmetric CMK in us-east-1, key policies', '1, 2, 4'],

    ['Monitoring & logging'],
    ['Amazon CloudWatch', 'Metrik jaringan (DX optical light level, VPN TunnelState, NAT ErrorPortAllocation, TGW drops), CloudWatch Agent ENA ethtool metrics, Logs Insights, Metric Filters, dan Alarms', 'network metrics, ENA ethtool allowance exceeded, Metric Filters & Alarms', '1, 3, 4'],
    ['VPC Flow Logs', 'Log metadata aliran IP (VPC/Subnet/ENI) dengan custom fields (pkt-srcaddr, pkt-dstaddr, tcp-flags, flow-direction, traffic-path); tidak menangkap DNS .2, DHCP, IMDS 169.254.169.254, Windows activation', 'IP flow metadata, pkt-srcaddr/dstaddr, NACL REJECT clues, exclusions', '1, 3, 4'],
    ['VPC Traffic Mirroring', 'Menyalin isi paket penuh dari ENI instance Nitro dalam enkapsulasi VXLAN (UDP 4789) ke target ENI, NLB, atau GWLB Endpoint untuk DPI, IDS, dan analisis packet shaping', 'full packet capture pcap, Nitro ENI, VXLAN UDP 4789, ENI/NLB/GWLBE target', '1, 3, 4'],
    ['Amazon Kinesis', 'Pengiriman streaming log real-time: Kinesis Data Streams (CloudFront Real-Time Logs) dan Amazon Data Firehose (Flow Logs, WAF, Resolver logs ke S3/SIEM)', 'real-time log streaming, SIEM delivery, CloudFront Real-Time Logs', '1, 4'],
    ['Amazon S3', 'Tujuan penyimpanan jangka panjang yang hemat untuk VPC Flow Logs (Parquet), ALB/NLB/CloudFront Access Logs, dan korelasi audit memakai Amazon Athena', 'central log archive, Parquet Flow Logs + Athena, ELB/CF access logs', '1, 3, 4'],

    ['Protokol & konsep jaringan'],
    ['BGP (Border Gateway Protocol)', 'Protokol routing dinamis hybrid di DX & VPN: LPM menang pertama, DX > VPN, Local Pref (7224:7100/7200/7300), Public VIF scope (7224:9100/9200/9300), AS_PATH prepending, batas 100 prefix (summarization), dan BFD', 'LPM, Local Pref 7224:7100-7300, scope 9100-9300, AS_PATH, 100-route limit, BFD', '1, 2, 3'],
    ['IPsec', 'Protokol enkripsi Layer 3 (IKE/ESP) yang digunakan Site-to-Site VPN dan Private IP VPN over Direct Connect; MTU efektif 1446 byte (TCP MSS 1406)', 'encrypted VPN tunnel, VPN over DX, MTU 1446 / MSS 1406', '1, 2, 3, 4'],
    ['GRE (Generic Routing Encapsulation)', 'Protokol tunneling ringan tanpa enkripsi bawaan yang dipakai Transit Gateway Connect (GRE + BGP) untuk integrasi appliance SD-WAN berthroughput tinggi', 'TGW Connect SD-WAN tunnel, GRE + BGP', '1, 2'],
    ['GENEVE', 'Protokol enkapsulasi (UDP port 6081) yang dipakai Gateway Load Balancer untuk mengirim paket IP asli beserta metadata secara transparan ke appliance firewall/IDS', 'GWLB encapsulation, UDP port 6081, transparent firewall inspection', '1, 2, 4'],
    ['VXLAN', 'Protokol overlay (UDP port 4789) yang dipakai VPC Traffic Mirroring untuk mengirim salinan paket dari sumber Nitro ENI ke target analisis', 'Traffic Mirroring encapsulation, UDP port 4789', '1, 3, 4'],
    ['VLAN (IEEE 802.1Q)', 'Tagging Layer 2 pada koneksi fisik Direct Connect untuk memisahkan beberapa Virtual Interface (Private, Public, Transit VIF) di satu port fiber yang sama', '802.1Q VLAN tagging, separate VIFs on Dedicated DX', '1, 2'],
    ['LAG (Link Aggregation Group)', 'Menggabungkan beberapa port Dedicated Direct Connect sebagai satu antarmuka logis untuk bandwidth & ketahanan; wajib kecepatan sama, semua Dedicated, di perangkat DX yang sama', 'same speed, all dedicated, same DX device, port aggregation', '1, 2'],
    ['MACsec (IEEE 802.1AE)', 'Enkripsi Layer 2 kecepatan line-rate pada port Dedicated Direct Connect yang mendukung (10/100/400 Gbps) antara router pelanggan dan port AWS DX', 'Layer 2 Dedicated DX encryption, line-rate colocation security', '1, 4'],
    ['SD-WAN', 'Jaringan WAN berbasis software/overlay untuk cabang global; terintegrasi native ke AWS lewat Transit Gateway Connect (GRE + BGP) dan dipantau di TGW Network Manager', 'branch overlay network, Transit Gateway Connect, SD-WAN appliances', '1, 2, 3'],
    ['MPLS', 'Jaringan WAN privat tradisional antar cabang; biasanya dihubungkan ke AWS lewat Direct Connect colocation atau digantikan/dipadukan dengan SD-WAN + DX SiteLink', 'private enterprise WAN, connect to AWS via DX colocation', '1, 2'],
    ['Infrastructure as Code (IaC)', 'Mendefinisikan VPC, subnet, TGW, DNS, dan firewall sebagai kode (CloudFormation/CDK) tanpa nilai hardcode agar repeatable, teraudit, dan bebas drift', 'repeatable network templates, no hardcoding, CI/CD + Drift Detection', '2'],
    ['OSI Model (Layer 1–7)', 'Model 7 lapis jaringan: L1/L2 (fiber DX, VLAN, LAG, MACsec), L3 (IP, routing, GWLB, ICMP), L4 (TCP/UDP, NLB, Global Accelerator, SG/NACL), L7 (HTTP/HTTPS, ALB, CloudFront, WAF)', 'L1/L2 DX, L3 GWLB/IP, L4 NLB/AGA, L7 ALB/CloudFront/WAF', '1, 2, 4'],
    ['TLS (Termination, Passthrough & mTLS)', 'Enkripsi data in transit; ALB melakukan TLS termination (+ re-encrypt), NLB dukung TLS listener atau TCP passthrough (end-to-end mTLS), dengan sertifikat ACM / AWS Private CA', 'TLS termination vs passthrough, mTLS, ACM vs Private CA', '1, 4'],
    ['DHCP & DHCP Option Sets', 'Pemberian konfigurasi IP/DNS/NTP pada VPC; DHCP Option Sets bersifat immutable (buat baru lalu asosiasikan ke VPC) untuk mengganti DNS server atau domain name default', 'immutable DHCP Option Set, custom DNS servers in VPC', '2'],
    ['SAML & Active Directory', 'Standar federasi identitas (SAML 2.0) dan direktori korporat (AWS Managed Microsoft AD / AD Connector) untuk autentikasi user pada AWS Client VPN dan akses hybrid', 'Client VPN SAML SSO, Active Directory auth, AD Connector vs Managed AD', '2'],
    ['Jumbo Frames, MTU & PMTUD', 'Ukuran paket maks per jalur: VPC & Intra-Region Peering 9001, TGW & DX Transit VIF 8500, DX Private VIF hingga 9001, IGW & Inter-Region Peering 1500, VPN 1446 (MSS 1406); PMTUD butuh ICMP Fragmentation Needed', 'MTU 9001/8500/1500/1446, MSS 1406, ICMP Type 3 Code 4 PMTUD', '1, 3'],
    ['Elastic Network Adapter (ENA)', 'Driver Enhanced Networking untuk EC2 yang menyediakan throughput tinggi, PPS tinggi, dan latensi rendah (pantau metrik ethtool allowance di CloudWatch Agent)', 'enhanced networking, high PPS/throughput, ethtool CloudWatch metrics', '3'],
    ['Elastic Fabric Adapter (EFA)', 'Antarmuka jaringan dengan OS-bypass khusus beban kerja HPC, MPI, dan distributed ML berlatensi mikrodetik di dalam EC2 Cluster Placement Group', 'OS-bypass, HPC/MPI ultra-low latency, Cluster Placement Group', '3']
  ],
  questions: []
};
