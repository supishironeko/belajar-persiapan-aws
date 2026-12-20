/* AWS Certified Advanced Networking - Specialty (ANS-C01) - Original Bilingual Practice Question Bank */
window.ANS_QUESTIONS = [
  // ===================== DOMAIN 1: Network Design (41 questions) =====================
  {
    id: 'ans-d1-01',
    domain: 1,
    task: '1.1',
    q: {
      en: 'A global gaming studio runs real-time UDP game servers behind Network Load Balancers in us-east-1, eu-central-1, and ap-northeast-1. Enterprise players require two static global IP addresses to add to strict outbound corporate firewall allowlists, and traffic must fail over across Regions in seconds without waiting for DNS TTL expiration. Which edge architecture meets these requirements?',
      id: 'Sebuah studio game global menjalankan server game UDP real-time di belakang Network Load Balancer di us-east-1, eu-central-1, dan ap-northeast-1. Pemain enterprise membutuhkan dua alamat IP statis global untuk allowlist firewall keluar korporat, dan trafik harus failover lintas Region dalam hitungan detik tanpa menunggu TTL DNS habis. Arsitektur edge mana yang memenuhi kebutuhan ini?'
    },
    options: [
      { en: 'Place AWS Global Accelerator in front of the Regional NLBs using a standard accelerator with health checks across all three endpoint groups.', id: 'Pasang AWS Global Accelerator di depan NLB Regional memakai standard accelerator dengan health checks di ketiga endpoint group.' },
      { en: 'Deploy an Amazon CloudFront distribution with custom TCP/UDP origins pointing to the three NLBs and assign two Elastic IPs to the distribution.', id: 'Deploy distribusi Amazon CloudFront dengan origin TCP/UDP kustom ke ketiga NLB lalu pasangkan dua Elastic IP ke distribusi tersebut.' },
      { en: 'Configure Amazon Route 53 latency-based routing with a 5-second TTL pointing to the NLB DNS names across the three Regions.', id: 'Konfigurasikan Amazon Route 53 latency-based routing dengan TTL 5 detik yang menunjuk ke nama DNS NLB di ketiga Region.' },
      { en: 'Use AWS Direct Connect Public VIFs in each Region and advertise a single /24 anycast prefix from an Amazon VPC Internet Gateway.', id: 'Gunakan AWS Direct Connect Public VIF di tiap Region lalu iklankan satu prefix anycast /24 dari Internet Gateway VPC.' }
    ],
    answer: 0,
    why: {
      en: 'AWS Global Accelerator provides two static global anycast IP addresses, accelerates non-HTTP TCP and UDP traffic over the AWS global backbone, and shifts traffic away from unhealthy Regional endpoints automatically without relying on client DNS TTL caches.',
      id: 'AWS Global Accelerator menyediakan dua alamat IP anycast statis global, mempercepat trafik TCP dan UDP non-HTTP lewat backbone global AWS, serta memindahkan trafik dari endpoint Regional yang tidak sehat secara instan tanpa bergantung pada cache TTL DNS klien.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'Amazon CloudFront only supports HTTP/HTTPS (and WebSocket), does not proxy raw UDP traffic, and does not provide two static Elastic IPs for firewall allowlisting.', id: 'Amazon CloudFront hanya mendukung HTTP/HTTPS (dan WebSocket), tidak meneruskan UDP mentah, dan tidak menyediakan dua Elastic IP statis.' },
      { en: 'Route 53 does not provide two static global IP addresses across multiple NLBs, and DNS resolvers frequently ignore very low TTLs.', id: 'Route 53 tidak memberikan dua IP statis global untuk banyak NLB, dan resolver DNS sering mengabaikan TTL yang terlalu pendek.' },
      { en: 'Direct Connect Public VIFs are for on-premises private connectivity to AWS public endpoints, not for internet game clients, and an IGW cannot advertise anycast prefixes globally.', id: 'Direct Connect Public VIF adalah koneksi privat dari on-premises, bukan untuk pemain internet global, dan IGW tidak bisa mengiklankan prefix anycast global.' }
    ],
    keywords: [
      ['real-time UDP', 'trafik non-HTTP UDP global', 'AWS Global Accelerator mendukung TCP & UDP'],
      ['two static global IP addresses', '2 IP statis untuk allowlist firewall', 'Anycast IP statis Global Accelerator'],
      ['without waiting for DNS TTL', 'failover instan tanpa tunggu TTL DNS', 'Global Accelerator mengatasi DNS caching lag']
    ],
    tip: {
      en: 'UDP/TCP + 2 static global IPs + instant multi-Region failover → AWS Global Accelerator.',
      id: 'UDP/TCP + 2 IP statis global + failover multi-Region instan → AWS Global Accelerator.'
    }
  },
  {
    id: 'ans-d1-02',
    domain: 1,
    task: '1.1',
    q: {
      en: 'A media streaming company delivers segmented HLS video files from Amazon S3 through Amazon CloudFront. Viewers must authenticate once and then download hundreds of video segments privately without changing URLs for every segment. The S3 bucket must block all direct public access, and a custom TLS certificate must be attached to the distribution. Which design should the network architect choose?',
      id: 'Sebuah perusahaan media streaming mengirim segmen video HLS dari Amazon S3 lewat Amazon CloudFront. Penonton cukup autentikasi sekali lalu mengunduh ratusan segmen video secara privat tanpa mengubah URL di tiap segmen. Bucket S3 harus memblokir semua akses publik langsung, dan sertifikat TLS kustom wajib terpasang di distribusi. Desain mana yang harus dipilih?'
    },
    options: [
      { en: 'Use CloudFront Signed URLs, configure S3 website hosting with a bucket policy checking Referer headers, and request the ACM certificate in the same Region as the S3 bucket.', id: 'Gunakan CloudFront Signed URLs, aktifkan S3 website hosting dengan bucket policy berbasis header Referer, dan buat sertifikat ACM di Region yang sama dengan bucket S3.' },
      { en: 'Use CloudFront Signed Cookies, restrict the S3 bucket using CloudFront Origin Access Control (OAC), and provision the ACM TLS certificate in us-east-1.', id: 'Gunakan CloudFront Signed Cookies, kunci bucket S3 memakai CloudFront Origin Access Control (OAC), dan buat sertifikat TLS ACM di us-east-1.' },
      { en: 'Use AWS Global Accelerator with client affinity enabled, attach an ACM certificate in us-east-1, and grant S3 bucket access via an IAM instance profile.', id: 'Gunakan AWS Global Accelerator dengan client affinity aktif, pasang sertifikat ACM di us-east-1, dan beri akses S3 lewat IAM instance profile.' },
      { en: 'Use CloudFront Field-Level Encryption with Origin Shield, restrict the bucket with an S3 Gateway Endpoint policy, and provision the ACM certificate in any Region.', id: 'Gunakan CloudFront Field-Level Encryption dengan Origin Shield, batasi bucket dengan S3 Gateway Endpoint policy, dan buat sertifikat ACM di Region mana saja.' }
    ],
    answer: 1,
    why: {
      en: 'CloudFront Signed Cookies authorize access to multiple private files (like HLS video segments) without rewriting every URL, Origin Access Control (OAC) securely locks S3 access exclusively to CloudFront, and ACM certificates for CloudFront must always be provisioned in us-east-1.',
      id: 'CloudFront Signed Cookies memberi akses ke banyak file privat sekaligus (seperti segmen HLS) tanpa mengubah tiap URL, Origin Access Control (OAC) mengunci S3 khusus untuk CloudFront, dan sertifikat ACM untuk CloudFront wajib berada di us-east-1.'
    },
    wrong: [
      { en: 'Signed URLs are meant for single-file access, Referer headers can be spoofed, and CloudFront rejects ACM certificates outside us-east-1.', id: 'Signed URL cocok untuk satu file, header Referer mudah dipalsukan, dan CloudFront menolak sertifikat ACM di luar us-east-1.' },
      { en: '', id: '' },
      { en: 'Global Accelerator does not cache S3 content, does not issue signed cookies, and does not attach ACM TLS certificates.', id: 'Global Accelerator tidak melakukan caching S3, tidak mendukung signed cookies, dan tidak memasang sertifikat TLS ACM.' },
      { en: 'Field-Level Encryption encrypts specific POST fields rather than authorizing video downloads, Gateway Endpoints only apply inside a VPC, and CloudFront requires ACM certificates in us-east-1.', id: 'Field-Level Encryption mengenkripsi field POST tertentu bukan mengotorisasi video, Gateway Endpoint hanya untuk VPC, dan CloudFront butuh ACM di us-east-1.' }
    ],
    keywords: [
      ['hundreds of video segments privately', 'banyak file privat tanpa ganti URL tiap segmen', 'Gunakan CloudFront Signed Cookies'],
      ['block all direct public access', 'kunci S3 hanya untuk CloudFront', 'Origin Access Control (OAC)'],
      ['custom TLS certificate', 'sertifikat TLS untuk CloudFront', 'ACM wajib di Region us-east-1']
    ],
    tip: {
      en: 'Multiple private files → Signed Cookies · Lock S3 to CloudFront → OAC · CloudFront ACM cert → us-east-1.',
      id: 'Banyak file privat → Signed Cookies · Kunci S3 ke CloudFront → OAC · Sertifikat ACM CloudFront → us-east-1.'
    }
  },
  {
    id: 'ans-d1-03',
    domain: 1,
    task: '1.1',
    q: {
      en: 'An e-commerce platform serves 2 million requests per second through Amazon CloudFront. The team needs to normalize query strings, redirect legacy paths, and inject strict HTTP security headers on every viewer request and response at the lowest possible latency and cost. No external network calls or request body inspection are required. Which edge compute option fits best?',
      id: 'Sebuah platform e-commerce melayani 2 juta request per detik melalui Amazon CloudFront. Tim perlu menormalisasi query string, mengalihkan path lama, dan menyisipkan header keamanan HTTP di setiap viewer request dan response dengan latensi serta biaya serendah mungkin. Tidak ada panggilan jaringan eksternal atau inspeksi body request. Opsi edge compute mana yang paling tepat?'
    },
    options: [
      { en: 'Lambda@Edge functions triggered on Origin Request and Origin Response events.', id: 'Fungsi Lambda@Edge yang dipicu pada event Origin Request dan Origin Response.' },
      { en: 'Amazon API Gateway REST API mapping templates deployed in every AWS Region.', id: 'Mapping template Amazon API Gateway REST API yang di-deploy di setiap Region AWS.' },
      { en: 'CloudFront Functions attached to Viewer Request and Viewer Response events.', id: 'CloudFront Functions yang dipasang pada event Viewer Request dan Viewer Response.' },
      { en: 'AWS WAF custom response rules combined with AWS Global Accelerator custom routing.', id: 'Aturan custom response AWS WAF yang dipadukan dengan custom routing AWS Global Accelerator.' }
    ],
    answer: 2,
    why: {
      en: 'CloudFront Functions run lightweight JavaScript directly at CloudFront Edge Locations with sub-millisecond startup and execution, scale to millions of requests per second at a fraction of Lambda@Edge cost, and are designed specifically for URL redirects, header manipulation, and cache-key normalization on Viewer Request and Viewer Response.',
      id: 'CloudFront Functions menjalankan JavaScript ringan langsung di CloudFront Edge Locations dengan eksekusi sub-milidetik, sanggup jutaan request per detik dengan biaya jauh lebih murah daripada Lambda@Edge, dan dirancang khusus untuk redirect URL, manipulasi header, serta normalisasi query string di Viewer Request/Response.'
    },
    wrong: [
      { en: 'Lambda@Edge runs at Regional Edge Caches with higher latency and higher per-request cost, and Origin events do not run on cache hits.', id: 'Lambda@Edge berjalan di Regional Edge Caches dengan latensi dan biaya lebih tinggi, serta event Origin tidak berjalan saat cache hit.' },
      { en: 'Deploying regional API Gateways adds unnecessary latency, operational overhead, and cost for simple header/URL rewrites.', id: 'Men-deploy API Gateway di semua Region menambah latensi, beban operasional, dan biaya untuk manipulasi header/URL sederhana.' },
      { en: '', id: '' },
      { en: 'AWS WAF is for L7 threat filtering rather than general URL normalization, and Global Accelerator custom routing maps TCP/UDP ports rather than HTTP headers.', id: 'AWS WAF fokus ke proteksi ancaman L7, bukan normalisasi URL, dan custom routing Global Accelerator memetakan port TCP/UDP bukan header HTTP.' }
    ],
    keywords: [
      ['normalize query strings', 'manipulasi URL/header ringan', 'CloudFront Functions (sub-ms, murah)'],
      ['lowest possible latency and cost', 'skala jutaan RPS berbiaya rendah', 'CloudFront Functions di Edge Location'],
      ['No external network calls or request body inspection', 'tidak butuh akses jaringan/body', 'Cocok dengan batasan CloudFront Functions']
    ],
    tip: {
      en: 'Sub-ms header/URL tweaks on Viewer Req/Resp without body/network access → CloudFront Functions; heavy logic/origin events/network calls → Lambda@Edge.',
      id: 'Ubah header/URL sub-ms di Viewer Req/Resp tanpa body/network → CloudFront Functions; logika berat/origin/network → Lambda@Edge.'
    }
  },
  {
    id: 'ans-d1-04',
    domain: 1,
    task: '1.1',
    q: {
      en: 'A global news site sits behind Amazon CloudFront with a custom origin running on an Application Load Balancer in eu-west-1. During breaking news events, Regional Edge Caches across multiple continents simultaneously experience cache misses and send redundant origin fetches that overload the ALB backend. How can the architect consolidate origin fetches and protect the origin with minimal architecture changes?',
      id: 'Sebuah situs berita global berada di belakang Amazon CloudFront dengan custom origin pada Application Load Balancer di eu-west-1. Saat berita besar muncul, Regional Edge Caches di berbagai benua bersamaan mengalami cache miss dan mengirim permintaan berulang yang membebani backend ALB. Bagaimana cara mengonsolidasikan fetch ke origin dengan perubahan arsitektur minimal?'
    },
    options: [
      { en: 'Replace CloudFront with AWS Global Accelerator configured with weighted endpoint groups.', id: 'Ganti CloudFront dengan AWS Global Accelerator yang dikonfigurasi dengan weighted endpoint groups.' },
      { en: 'Enable CloudFront Field-Level Encryption on the default cache behavior.', id: 'Aktifkan CloudFront Field-Level Encryption pada default cache behavior.' },
      { en: 'Create a second ALB in us-east-1 and add it to a Route 53 Multivalue Answer record.', id: 'Buat ALB kedua di us-east-1 lalu masukkan ke record Route 53 Multivalue Answer.' },
      { en: 'Enable Amazon CloudFront Origin Shield in eu-west-1 for the ALB origin.', id: 'Aktifkan Amazon CloudFront Origin Shield di eu-west-1 untuk origin ALB tersebut.' }
    ],
    answer: 3,
    why: {
      en: 'Amazon CloudFront Origin Shield adds a centralized caching layer in front of the origin (closest to eu-west-1) that collapses simultaneous cache-miss requests from all Regional Edge Caches into a single origin fetch, dramatically reducing origin load and improving cache hit ratio.',
      id: 'Amazon CloudFront Origin Shield menambahkan lapisan cache terpusat di depan origin (di eu-west-1) yang menggabungkan cache-miss serentak dari seluruh Regional Edge Caches menjadi satu fetch saja, sehingga meringankan beban origin dan menaikkan cache hit ratio.'
    },
    wrong: [
      { en: 'Global Accelerator does not cache HTTP content, so every single user request would hit the ALB directly and worsen the overload.', id: 'Global Accelerator tidak menyimpan cache HTTP, sehingga seluruh request pengguna langsung menghantam ALB dan memperparah beban.' },
      { en: 'Field-Level Encryption encrypts sensitive fields in viewer POST payloads and does not reduce origin fetches.', id: 'Field-Level Encryption mengenkripsi field sensitif pada POST request, bukan mengurangi jumlah fetch ke origin.' },
      { en: 'Adding a second Region increases architecture complexity and cost instead of collapsing cache misses at the CDN layer.', id: 'Menambah Region baru meningkatkan kompleksitas dan biaya, bukan mengonsolidasikan cache miss di lapisan CDN.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['Regional Edge Caches', 'banyak REC mem-fetch origin bersamaan', 'CloudFront Origin Shield mengonsolidasikan fetch'],
      ['consolidate origin fetches', 'lapisan cache terpusat tambahan', 'Origin Shield di Region terdekat dengan origin']
    ],
    tip: {
      en: 'Collapse redundant origin fetches from multiple Regional Edge Caches → CloudFront Origin Shield.',
      id: 'Gabungkan fetch origin berulang dari banyak Regional Edge Caches → CloudFront Origin Shield.'
    }
  },
  {
    id: 'ans-d1-05',
    domain: 1,
    task: '1.1',
    q: {
      en: 'A financial services application receives payment form submissions via Amazon CloudFront to an ALB origin. Compliance mandates that the credit card CVV field must be encrypted at the CloudFront edge using an application-owned public key so that only a dedicated payment processing microservice holding the matching private key can decrypt it—not even intermediate web servers or logs should ever see the plaintext CVV. What should the architect configure?',
      id: 'Sebuah aplikasi keuangan menerima formulir pembayaran lewat Amazon CloudFront menuju origin ALB. Kepatuhan mewajibkan field CVV kartu kredit dienkripsi di edge CloudFront memakai public key milik aplikasi sehingga hanya microservice pembayaran pemegang private key yang bisa mendekripsinya—server web perantara maupun log tidak boleh melihat plaintext CVV. Apa yang harus dikonfigurasi?'
    },
    options: [
      { en: 'Configure CloudFront Field-Level Encryption with an encryption profile specifying the CVV field and the payment service public key.', id: 'Konfigurasikan CloudFront Field-Level Encryption dengan encryption profile yang menentukan field CVV dan public key layanan pembayaran.' },
      { en: 'Set the CloudFront origin protocol policy to HTTPS Only with TLS 1.3 and enable ALB access logs.', id: 'Atur origin protocol policy CloudFront ke HTTPS Only dengan TLS 1.3 lalu aktifkan ALB access logs.' },
      { en: 'Attach an AWS WAF rule that masks the CVV field in HTTP POST requests before forwarding to the ALB.', id: 'Pasang aturan AWS WAF yang menyamarkan field CVV pada request HTTP POST sebelum diteruskan ke ALB.' },
      { en: 'Use CloudFront Origin Access Control (OAC) with an AWS KMS symmetric key attached to the ALB.', id: 'Gunakan CloudFront Origin Access Control (OAC) dengan symmetric key AWS KMS yang dipasang di ALB.' }
    ],
    answer: 0,
    why: {
      en: 'CloudFront Field-Level Encryption adds asymmetric encryption at the edge for specific POST fields (like CVV) using an uploaded public key so that intermediate application tiers and proxies cannot read the plaintext; only the downstream service holding the private key can decrypt it.',
      id: 'CloudFront Field-Level Encryption mengenkripsi field POST tertentu (seperti CVV) secara asimetris di edge memakai public key sehingga tier aplikasi perantara dan proxy tidak pernah melihat plaintext; hanya layanan pembayaran pemegang private key yang bisa mendekripsinya.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'HTTPS/TLS to the origin terminates at the ALB, meaning intermediate web servers would still receive the CVV in plaintext.', id: 'HTTPS/TLS ke origin dihentikan di ALB sehingga server web perantara tetap menerima CVV dalam bentuk plaintext.' },
      { en: 'AWS WAF can redact fields from WAF logs, not asymmetrically encrypt POST body fields for selective downstream decryption.', id: 'AWS WAF hanya bisa menyensor log WAF, bukan mengenkripsi field body POST secara asimetris untuk didekripsi microservice tertentu.' },
      { en: 'OAC signs requests to S3/MediaPackage/Lambda origins and does not encrypt specific HTTP form fields.', id: 'OAC digunakan untuk menandatangani permintaan ke origin S3/Lambda, bukan mengenkripsi field formulir HTTP.' }
    ],
    keywords: [
      ['credit card CVV field must be encrypted at the CloudFront edge', 'enkripsi field POST sensitif di edge', 'CloudFront Field-Level Encryption'],
      ['only a dedicated payment processing microservice holding the matching private key', 'enkripsi asimetris end-to-end hingga microservice tertentu', 'Field-Level Encryption dengan public/private key']
    ],
    tip: {
      en: 'Encrypt specific sensitive POST fields at CloudFront edge so intermediate servers cannot read them → Field-Level Encryption.',
      id: 'Enkripsi field POST sensitif di edge CloudFront agar server perantara tak bisa membacanya → Field-Level Encryption.'
    }
  },
  {
    id: 'ans-d1-06',
    domain: 1,
    task: '1.1',
    q: {
      en: 'A multiplayer voice-chat platform uses AWS Global Accelerator with a Custom Routing accelerator to direct players to specific stateful EC2 game instances across multiple VPC subnets. Which statement accurately describes how Custom Routing in Global Accelerator works compared to a Standard accelerator?',
      id: 'Sebuah platform voice-chat multiplayer memakai AWS Global Accelerator dengan Custom Routing accelerator untuk mengarahkan pemain ke instance EC2 game stateful tertentu di beberapa subnet VPC. Pernyataan mana yang akurat menjelaskan cara kerja Custom Routing dibanding Standard accelerator?'
    },
    options: [
      { en: 'Custom Routing automatically health-checks each EC2 instance and shifts active player sessions to the lowest-latency Region dynamically.', id: 'Custom Routing otomatis melakukan health check tiap EC2 dan memindahkan sesi pemain aktif ke Region berlatensi terendah secara dinamis.' },
      { en: 'Custom Routing deterministically maps listener port ranges on the two static anycast IPs to specific destination EC2 private IP addresses and ports inside VPC subnets.', id: 'Custom Routing secara deterministik memetakan rentang port listener pada dua IP anycast statis ke alamat IP privat dan port EC2 spesifik di dalam subnet VPC.' },
      { en: 'Custom Routing terminates TLS at the AWS edge and routes HTTP paths to ALB target groups using host-header rules.', id: 'Custom Routing menghentikan TLS di edge AWS dan merutekan path HTTP ke target group ALB memakai aturan host-header.' },
      { en: 'Custom Routing caches UDP media streams at CloudFront Regional Edge Caches to reduce EC2 egress charges.', id: 'Custom Routing menyimpan cache stream media UDP di Regional Edge Caches CloudFront untuk menekan biaya egress EC2.' }
    ],
    answer: 1,
    why: {
      en: 'A Global Accelerator Custom Routing accelerator deterministically maps static anycast IP + port combinations to specific private IP addresses and ports in VPC subnets (without automatic health-based rerouting), allowing matchmaking logic to send multiple players to the exact same stateful EC2 instance.',
      id: 'Custom Routing accelerator pada Global Accelerator memetakan kombinasi IP anycast statis + port secara deterministik ke alamat IP privat dan port spesifik di subnet VPC, sehingga logika matchmaking dapat mengirim beberapa pemain ke instance EC2 stateful yang tepat sama.'
    },
    wrong: [
      { en: 'Automatic health-check-driven latency routing is the behavior of a Standard accelerator, not Custom Routing.', id: 'Routing dinamis berbasis health check dan latensi adalah cara kerja Standard accelerator, bukan Custom Routing.' },
      { en: '', id: '' },
      { en: 'Global Accelerator operates at Layer 4 (TCP/UDP) and does not terminate TLS or inspect HTTP host headers.', id: 'Global Accelerator bekerja di Layer 4 (TCP/UDP) dan tidak menghentikan TLS maupun memeriksa HTTP host header.' },
      { en: 'Global Accelerator does not perform edge caching and does not store UDP media in CloudFront caches.', id: 'Global Accelerator tidak melakukan caching di edge dan tidak menyimpan stream UDP di cache CloudFront.' }
    ],
    keywords: [
      ['Custom Routing accelerator', 'routing deterministik ke EC2 spesifik', 'Peta port anycast ke IP privat & port EC2 di subnet VPC'],
      ['stateful EC2 game instances', 'banyak pemain wajib masuk ke instance yang sama', 'Global Accelerator Custom Routing']
    ],
    tip: {
      en: 'Standard Accelerator = automatic latency/health routing; Custom Routing = deterministic port-to-EC2-IP mapping for stateful sessions.',
      id: 'Standard Accelerator = routing otomatis berbasis latensi/kesehatan; Custom Routing = pemetaan port deterministik ke IP EC2 tertentu.'
    }
  },
  {
    id: 'ans-d1-07',
    domain: 1,
    task: '1.1',
    q: {
      en: 'An API platform hosts Amazon API Gateway REST APIs in us-west-2 and eu-central-1. Currently each API uses an Edge-optimized endpoint, but the security team wants full ownership of the CloudFront distribution to attach custom CloudFront Functions, configure Origin Failover between the two Regions, and enforce custom geo-restrictions. Which design satisfies this requirement?',
      id: 'Sebuah platform API menghosting Amazon API Gateway REST API di us-west-2 dan eu-central-1. Saat ini tiap API memakai endpoint Edge-optimized, tetapi tim keamanan ingin kendali penuh atas distribusi CloudFront untuk memasang CloudFront Functions, mengatur Origin Failover antar kedua Region, dan menerapkan geo-restriction kustom. Desain mana yang tepat?'
    },
    options: [
      { en: 'Keep Edge-optimized endpoints and edit the AWS-managed CloudFront distribution from the CloudFront console.', id: 'Pertahankan endpoint Edge-optimized lalu ubah distribusi CloudFront yang dikelola AWS lewat console CloudFront.' },
      { en: 'Switch API Gateway endpoints to Private endpoints and attach them directly to an AWS Global Accelerator standard accelerator.', id: 'Ubah endpoint API Gateway menjadi Private endpoint lalu pasang langsung ke standard accelerator AWS Global Accelerator.' },
      { en: 'Convert both APIs to Regional endpoints and front them with a customer-managed Amazon CloudFront distribution configured with an Origin Group for failover.', id: 'Ubah kedua API menjadi Regional endpoint lalu pasang distribusi Amazon CloudFront milik sendiri dengan Origin Group untuk failover.' },
      { en: 'Keep Edge-optimized endpoints and place a second customer-managed CloudFront distribution in front of them using Origin Shield.', id: 'Pertahankan endpoint Edge-optimized lalu taruh distribusi CloudFront milik sendiri di depannya memakai Origin Shield.' }
    ],
    answer: 2,
    why: {
      en: 'Edge-optimized API Gateway uses an AWS-managed CloudFront distribution that customers cannot directly customize. Converting to Regional endpoints and placing your own CloudFront distribution in front gives full control over CloudFront Functions, Origin Groups (failover), WAF, and geo-restrictions.',
      id: 'Endpoint Edge-optimized API Gateway memakai distribusi CloudFront terkelola AWS yang tidak bisa dikustomisasi langsung. Mengubahnya ke Regional endpoint dan memasang distribusi CloudFront milik sendiri memberi kendali penuh atas CloudFront Functions, Origin Group (failover), WAF, dan geo-restriction.'
    },
    wrong: [
      { en: 'Customers do not have access to view or modify the AWS-managed CloudFront distribution behind an Edge-optimized API.', id: 'Pelanggan tidak memiliki akses untuk melihat atau mengedit distribusi CloudFront terkelola AWS pada Edge-optimized API.' },
      { en: 'Private API Gateway endpoints are only reachable via Interface VPC Endpoints inside a VPC, not directly as Global Accelerator public endpoints.', id: 'Private API Gateway hanya bisa diakses lewat Interface VPC Endpoint di dalam VPC, bukan langsung dari Global Accelerator.' },
      { en: '', id: '' },
      { en: 'Chaining a customer CloudFront distribution in front of an Edge-optimized API creates redundant double-CDN hops and is an AWS anti-pattern.', id: 'Menumpuk CloudFront milik sendiri di depan Edge-optimized API menciptakan hop CDN ganda yang mubazir dan bukan best practice.' }
    ],
    keywords: [
      ['Edge-optimized endpoint', 'CloudFront dikelola AWS tidak bisa dikustomisasi', 'Ubah ke Regional API Gateway endpoint'],
      ['full ownership of the CloudFront distribution', 'kontrol penuh CF Functions, Origin Group, geo-restriction', 'Regional API Gateway + CloudFront milik pelanggan']
    ],
    tip: {
      en: 'Need full CloudFront control (CF Functions, Origin Groups, custom caching) in front of API Gateway → Regional API endpoint + your own CloudFront.',
      id: 'Butuh kontrol penuh CloudFront di depan API Gateway → pakai Regional endpoint + distribusi CloudFront sendiri.'
    }
  },
  {
    id: 'ans-d1-08',
    domain: 1,
    task: '1.2',
    q: {
      en: 'A regulated bank hosts its public domain in an Amazon Route 53 Public Hosted Zone and must enable DNSSEC signing so recursive resolvers can cryptographically verify DNS responses. What are the exact AWS requirements to establish a valid DNSSEC chain of trust?',
      id: 'Sebuah bank teregulasi menghosting domain publiknya di Amazon Route 53 Public Hosted Zone dan wajib mengaktifkan DNSSEC signing agar recursive resolver bisa memverifikasi respons DNS secara kriptografis. Apa persyaratan AWS yang tepat untuk membangun chain of trust DNSSEC yang valid?'
    },
    options: [
      { en: 'Create a symmetric KMS key in the Region closest to users, enable DNSSEC signing on the hosted zone, and publish an AAAA record at the registrar.', id: 'Buat symmetric KMS key di Region terdekat dengan pengguna, aktifkan DNSSEC signing di hosted zone, lalu publikasikan record AAAA di registrar.' },
      { en: 'Enable Route 53 Resolver DNSSEC validation on the VPC; Route 53 automatically signs the public hosted zone without requiring KMS keys or parent records.', id: 'Aktifkan Route 53 Resolver DNSSEC validation di VPC; Route 53 otomatis menandatangani public hosted zone tanpa butuh KMS key atau parent record.' },
      { en: 'Request an ACM certificate in us-east-1, attach it to the hosted zone as a Key-Signing Key, and add a CNAME record to the parent zone.', id: 'Buat sertifikat ACM di us-east-1, pasang ke hosted zone sebagai Key-Signing Key, lalu tambahkan CNAME record di parent zone.' },
      { en: 'Create a customer managed asymmetric KMS key in us-east-1 for the Key-Signing Key (KSK), enable DNSSEC signing on the hosted zone, and add the DS record to the parent zone or registrar.', id: 'Buat customer managed asymmetric KMS key di us-east-1 untuk Key-Signing Key (KSK), aktifkan DNSSEC signing di hosted zone, lalu tambahkan DS record di parent zone atau registrar.' }
    ],
    answer: 3,
    why: {
      en: 'Route 53 DNSSEC signing requires a customer managed asymmetric KMS key (ECC_NIST_P256) in us-east-1 to act as the Key-Signing Key (KSK), and a Delegation Signer (DS) record must be added at the parent zone/registrar to complete the cryptographic chain of trust.',
      id: 'DNSSEC signing di Route 53 mewajibkan customer managed asymmetric KMS key (ECC_NIST_P256) di Region us-east-1 sebagai Key-Signing Key (KSK), lalu menambahkan Delegation Signer (DS) record di parent zone/registrar untuk melengkapi chain of trust.'
    },
    wrong: [
      { en: 'Symmetric KMS keys cannot sign DNSSEC records, the KSK must be in us-east-1, and AAAA records are IPv6 address records rather than DNSSEC delegation records.', id: 'Symmetric KMS key tidak bisa dipakai untuk DNSSEC, KSK wajib di us-east-1, dan AAAA adalah record IPv6 bukan record DNSSEC.' },
      { en: 'Resolver DNSSEC validation only validates outbound DNS responses for VPC clients; it does not sign your own public hosted zone.', id: 'Resolver DNSSEC validation hanya memvalidasi query keluar dari VPC, bukan menandatangani public hosted zone milikmu.' },
      { en: 'ACM issues TLS certificates and cannot act as a DNSSEC KSK, and CNAME records do not establish DNSSEC chain of trust.', id: 'ACM menerbitkan sertifikat TLS bukan KSK DNSSEC, dan CNAME tidak membentuk chain of trust DNSSEC.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['DNSSEC signing', 'penandatanganan DNS publik di Route 53', 'Wajib asymmetric CMK KMS di us-east-1 (KSK)'],
      ['chain of trust', 'rantai kepercayaan ke parent domain/registrar', 'Tambahkan DS record di parent zone/registrar']
    ],
    tip: {
      en: 'Route 53 DNSSEC signing = Asymmetric CMK in us-east-1 (KSK) + DS record at parent/registrar.',
      id: 'DNSSEC signing Route 53 = Asymmetric CMK di us-east-1 (KSK) + DS record di parent/registrar.'
    }
  },
  {
    id: 'ans-d1-09',
    domain: 1,
    task: '1.2',
    q: {
      en: 'A security auditor asks for two distinct DNS logs: (1) all external public queries hitting the company Route 53 Public Hosted Zone, and (2) all internal DNS queries made by EC2 instances inside VPCs in ap-southeast-1. Where and how must these two logging configurations be set up?',
      id: 'Seorang auditor keamanan meminta dua log DNS berbeda: (1) semua query publik eksternal ke Route 53 Public Hosted Zone perusahaan, dan (2) semua query DNS internal dari instance EC2 di dalam VPC di ap-southeast-1. Di mana dan bagaimana kedua logging ini harus dikonfigurasi?'
    },
    options: [
      { en: 'Configure Route 53 Public DNS query logging to a CloudWatch Logs log group in us-east-1, and configure Route 53 Resolver query logging in ap-southeast-1 delivering to CloudWatch Logs, S3, or Data Firehose.', id: 'Konfigurasikan Route 53 Public DNS query logging ke log group CloudWatch Logs di us-east-1, serta Route 53 Resolver query logging di ap-southeast-1 ke CloudWatch Logs, S3, atau Data Firehose.' },
      { en: 'Enable VPC Flow Logs on all VPCs in ap-southeast-1 to capture both internal Amazon DNS queries and external Route 53 Public Hosted Zone queries.', id: 'Aktifkan VPC Flow Logs di seluruh VPC ap-southeast-1 untuk merekam query DNS internal Amazon sekaligus query Public Hosted Zone.' },
      { en: 'Configure Route 53 Public DNS query logging directly to an Amazon S3 bucket in ap-southeast-1 and use AWS CloudTrail data events for internal VPC DNS queries.', id: 'Konfigurasikan Public DNS query logging langsung ke bucket S3 di ap-southeast-1 dan pakai CloudTrail data events untuk query DNS internal VPC.' },
      { en: 'Enable Route 53 Resolver query logging in us-east-1; it automatically logs both Public Hosted Zone queries and VPC queries across all Regions.', id: 'Aktifkan Route 53 Resolver query logging di us-east-1; fitur ini otomatis mencatat query Public Hosted Zone dan VPC di semua Region.' }
    ],
    answer: 0,
    why: {
      en: 'Route 53 Public DNS query logging requires a CloudWatch Logs log group in us-east-1 (because Route 53 public DNS is a global service managed from us-east-1). Route 53 Resolver query logging is Regional (ap-southeast-1) and logs VPC DNS queries to CloudWatch Logs, S3, or Amazon Data Firehose.',
      id: 'Route 53 Public DNS query logging wajib dikirim ke log group CloudWatch Logs di us-east-1, sedangkan Route 53 Resolver query logging bersifat Regional (ap-southeast-1) untuk mencatat query DNS VPC ke CloudWatch Logs, S3, atau Data Firehose.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'VPC Flow Logs explicitly do NOT capture traffic to the Amazon VPC DNS resolver (.2) and never capture external public DNS queries.', id: 'VPC Flow Logs secara eksplisit TIDAK merekam trafik ke Amazon DNS resolver (.2) dan tidak mencatat query DNS publik eksternal.' },
      { en: 'Public DNS query logging only delivers to CloudWatch Logs in us-east-1 (not directly to S3), and CloudTrail logs API calls rather than DNS queries.', id: 'Public DNS query logging hanya mendukung CloudWatch Logs di us-east-1, dan CloudTrail mencatat panggilan API bukan query DNS.' },
      { en: 'Resolver query logging is Regional per VPC and does not log internet queries against Public Hosted Zones.', id: 'Resolver query logging bersifat Regional per VPC dan tidak mencatat query internet ke Public Hosted Zone.' }
    ],
    keywords: [
      ['Route 53 Public Hosted Zone', 'log query DNS publik global', 'CloudWatch Logs log group wajib di us-east-1'],
      ['internal DNS queries made by EC2 instances', 'log query DNS internal VPC', 'Route 53 Resolver query logging (CW Logs / S3 / Firehose)']
    ],
    tip: {
      en: 'Public DNS query logs → CloudWatch Logs in us-east-1 · VPC internal DNS logs → Route 53 Resolver query logging (NOT Flow Logs!).',
      id: 'Public DNS query logs → CW Logs us-east-1 · Internal VPC DNS logs → Route 53 Resolver query logging (BUKAN Flow Logs!).'
    }
  },
  {
    id: 'ans-d1-10',
    domain: 1,
    task: '1.2',
    q: {
      en: 'An enterprise operates 60 AWS accounts in AWS Organizations. A central Networking account owns a Route 53 Private Hosted Zone (corp.internal) and wants to associate it with VPCs residing in the 59 member accounts. A junior engineer cannot find a cross-account VPC selector in the Route 53 console. What is the correct mechanism to associate a Private Hosted Zone across AWS accounts?',
      id: 'Sebuah perusahaan mengelola 60 akun AWS di AWS Organizations. Akun Networking pusat memiliki Route 53 Private Hosted Zone (corp.internal) dan ingin mengasosiasikannya dengan VPC di 59 member account. Seorang engineer junior tidak menemukan pilihan VPC lintas akun di console Route 53. Apa mekanisme yang benar untuk mengasosiasikan Private Hosted Zone lintas akun?'
    },
    options: [
      { en: 'Share the Private Hosted Zone directly using AWS Resource Access Manager (AWS RAM) without any Route 53 API calls.', id: 'Bagikan Private Hosted Zone langsung memakai AWS Resource Access Manager (AWS RAM) tanpa panggilan API Route 53.' },
      { en: 'From the owner account, authorize the member VPC via CLI/API (CreateVPCAssociationAuthorization), then from the member account call AssociateVPCWithHostedZone via CLI/API (or use Route 53 Profiles shared via RAM).', id: 'Dari akun pemilik, otorisasi VPC member via CLI/API (CreateVPCAssociationAuthorization), lalu dari akun member panggil AssociateVPCWithHostedZone via CLI/API (atau gunakan Route 53 Profiles yang dibagikan via RAM).' },
      { en: 'Create a VPC Peering connection between every member VPC and the Networking VPC so Route 53 automatically shares the Private Hosted Zone.', id: 'Buat koneksi VPC Peering antara tiap member VPC dan Networking VPC agar Route 53 otomatis membagikan Private Hosted Zone.' },
      { en: 'Convert corp.internal into a Public Hosted Zone and restrict access using a VPC Endpoint Policy.', id: 'Ubah corp.internal menjadi Public Hosted Zone lalu batasi aksesnya memakai VPC Endpoint Policy.' }
    ],
    answer: 1,
    why: {
      en: 'Cross-account Private Hosted Zone association is not supported directly in the console: the PHZ owner authorizes the target VPC via CLI/API/SDK and the target VPC account calls AssociateVPCWithHostedZone. At scale, Route 53 Profiles also allow sharing DNS configurations (including PHZs) across accounts via RAM.',
      id: 'Asosiasi Private Hosted Zone lintas akun tidak tersedia langsung di console: akun pemilik harus menjalankan authorize via CLI/API lalu akun VPC menjalankan associate via CLI/API. Dalam skala besar, Route 53 Profiles juga dapat dipakai untuk berbagi konfigurasi DNS lintas akun.'
    },
    wrong: [
      { en: 'AWS RAM shares Route 53 Resolver forwarding rules and Route 53 Profiles, not standalone Private Hosted Zones directly.', id: 'AWS RAM membagikan Resolver forwarding rules dan Route 53 Profiles, bukan standalone Private Hosted Zone secara langsung.' },
      { en: '', id: '' },
      { en: 'VPC Peering does not automatically associate or share Route 53 Private Hosted Zones across accounts.', id: 'VPC Peering tidak otomatis mengasosiasikan atau membagikan Route 53 Private Hosted Zone lintas akun.' },
      { en: 'Publishing internal hostnames in a Public Hosted Zone exposes private topology on the internet, and VPC Endpoint Policies do not apply to Public Hosted Zones.', id: 'Membuat Public Hosted Zone membocorkan nama host internal ke internet, dan VPC Endpoint Policy tidak berlaku untuk Public Hosted Zone.' }
    ],
    keywords: [
      ['Private Hosted Zone', 'asosiasi PHZ lintas akun AWS', 'Authorize + Associate via CLI/API (atau Route 53 Profiles)'],
      ['cannot find a cross-account VPC selector in the Route 53 console', 'tidak ada tombol cross-account PHZ di console', 'Wajib via AWS CLI / API / SDK']
    ],
    tip: {
      en: 'Cross-account PHZ association = Authorize (owner) + Associate (VPC account) via CLI/API (or Route 53 Profiles).',
      id: 'Asosiasi PHZ lintas akun = Authorize (pemilik) + Associate (akun VPC) lewat CLI/API (atau Route 53 Profiles).'
    }
  },
  {
    id: 'ans-d1-11',
    domain: 1,
    task: '1.2',
    q: {
      en: 'A company wants to route its apex domain (example.com) to an internet-facing Application Load Balancer while minimizing Route 53 query costs. Additionally, the team wants to route users from a specific partner ISP CIDR block (198.51.100.0/24) to a dedicated staging ALB while all other users reach the production ALB. Which Route 53 features should be combined?',
      id: 'Sebuah perusahaan ingin mengarahkan apex domain (example.com) ke Application Load Balancer internet-facing sekaligus meminimalkan biaya query Route 53. Selain itu, tim ingin mengarahkan pengguna dari blok CIDR ISP mitra tertentu (198.51.100.0/24) ke ALB staging khusus sementara pengguna lain menuju ALB produksi. Fitur Route 53 mana yang harus dikombinasikan?'
    },
    options: [
      { en: 'CNAME records at the zone apex combined with Geolocation routing.', id: 'CNAME record di zone apex yang dipadukan dengan Geolocation routing.' },
      { en: 'A records with hard-coded ALB IP addresses combined with Geoproximity routing.', id: 'A record berisi IP ALB yang di-hardcode dipadukan dengan Geoproximity routing.' },
      { en: 'Route 53 Alias records at the zone apex combined with IP-based routing.', id: 'Route 53 Alias record di zone apex yang dipadukan dengan IP-based routing.' },
      { en: 'PTR records at the zone apex combined with Weighted routing.', id: 'PTR record di zone apex yang dipadukan dengan Weighted routing.' }
    ],
    answer: 2,
    why: {
      en: 'Route 53 Alias records work at the zone apex (root domain), track dynamic ALB IP changes automatically, and incur zero query charges for AWS targets. IP-based routing lets Route 53 steer DNS responses based on specific client/ISP CIDR blocks.',
      id: 'Route 53 Alias record dapat dipasang di zone apex, otomatis mengikuti perubahan IP ALB, dan gratis untuk query ke target AWS. IP-based routing memungkinkan Route 53 mengarahkan respons DNS berdasarkan blok CIDR klien/ISP spesifik.'
    },
    wrong: [
      { en: 'DNS specifications forbid CNAME records at the zone apex, and Geolocation routes by country/continent rather than ISP CIDR.', id: 'Standar DNS melarang CNAME di zone apex, dan Geolocation merutekan berdasarkan negara/benua bukan CIDR ISP.' },
      { en: 'ALB IP addresses change dynamically during scaling/maintenance, and Geoproximity routes by geographic coordinates and bias rather than CIDR.', id: 'IP ALB berubah dinamis saat scaling/maintenance, dan Geoproximity memakai koordinat geografis + bias bukan CIDR.' },
      { en: '', id: '' },
      { en: 'PTR records are for reverse DNS (IP to hostname), and Weighted routing splits traffic by percentage rather than client IP CIDR.', id: 'PTR record digunakan untuk reverse DNS (IP ke hostname), dan Weighted routing membagi trafik berdasarkan persentase bukan CIDR.' }
    ],
    keywords: [
      ['apex domain', 'root domain (example.com) ke ALB gratis', 'Route 53 Alias record'],
      ['specific partner ISP CIDR block', 'routing berdasar rentang IP klien/ISP', 'Route 53 IP-based routing']
    ],
    tip: {
      en: 'Zone apex + free AWS target queries → Alias record · Client/ISP CIDR steering → IP-based routing.',
      id: 'Zone apex + query target AWS gratis → Alias record · Routing berdasar CIDR klien/ISP → IP-based routing.'
    }
  },
  {
    id: 'ans-d1-12',
    domain: 1,
    task: '1.2',
    q: {
      en: 'A hybrid enterprise runs Active Directory DNS servers on-premises for corp.local and a Route 53 Private Hosted Zone for aws.corp.local in a central Shared Services VPC. Workloads in 30 spoke VPCs across multiple accounts need to resolve corp.local on-premises, and on-premises users need to resolve aws.corp.local in AWS. Which design meets both directions with minimal endpoints?',
      id: 'Sebuah perusahaan hybrid menjalankan DNS server Active Directory on-premises untuk corp.local dan Route 53 Private Hosted Zone untuk aws.corp.local di Shared Services VPC pusat. Workload di 30 spoke VPC lintas akun harus bisa meresolve corp.local di on-premises, dan user on-premises harus bisa meresolve aws.corp.local di AWS. Desain mana yang memenuhi kedua arah dengan endpoint minimal?'
    },
    options: [
      { en: 'Deploy Inbound and Outbound Route 53 Resolver Endpoints in all 30 spoke VPCs and peer every spoke VPC to on-premises.', id: 'Deploy Inbound dan Outbound Route 53 Resolver Endpoints di seluruh 30 spoke VPC lalu peer tiap spoke VPC ke on-premises.' },
      { en: 'Use only a Route 53 Resolver Inbound Endpoint in the Shared Services VPC and configure DHCP Option Sets in every spoke VPC to point directly to on-premises DNS.', id: 'Gunakan hanya Route 53 Resolver Inbound Endpoint di Shared Services VPC lalu arahkan DHCP Option Sets semua spoke VPC langsung ke DNS on-premises.' },
      { en: 'Create a Public Hosted Zone for aws.corp.local so on-premises servers resolve it over the internet, and attach an Outbound Endpoint to a Public VIF.', id: 'Buat Public Hosted Zone untuk aws.corp.local agar server on-premises meresolve lewat internet, dan pasang Outbound Endpoint di Public VIF.' },
      { en: 'Deploy one Route 53 Resolver Inbound Endpoint and one Outbound Endpoint (each across 2+ AZs) in the Shared Services VPC, associate aws.corp.local with the Shared Services VPC, create a forwarding rule for corp.local, and share the forwarding rule with the 30 spoke accounts via AWS RAM.', id: 'Deploy satu Route 53 Resolver Inbound Endpoint dan satu Outbound Endpoint (masing-masing ≥2 AZ) di Shared Services VPC, asosiasikan aws.corp.local ke Shared Services VPC, buat forwarding rule corp.local, lalu bagikan forwarding rule itu ke 30 akun spoke lewat AWS RAM.' }
    ],
    answer: 3,
    why: {
      en: 'A centralized DNS design places a single HA pair of Inbound and Outbound Resolver Endpoints in the Shared Services VPC. On-premises conditional forwarders query the Inbound Endpoint to resolve aws.corp.local, while Outbound forwarding rules for corp.local are shared to all spoke accounts via AWS RAM so spoke VPCs need no Resolver Endpoints of their own.',
      id: 'Desain DNS terpusat menaruh satu pasang HA Inbound & Outbound Resolver Endpoint di Shared Services VPC. Conditional forwarder on-premises mengarah ke Inbound Endpoint untuk aws.corp.local, sedangkan Outbound forwarding rule corp.local dibagikan ke seluruh akun spoke lewat AWS RAM sehingga spoke VPC tidak butuh endpoint sendiri.'
    },
    wrong: [
      { en: 'Deploying endpoints in all 30 VPCs wastes ENI hourly fees and adds massive operational overhead.', id: 'Memasang endpoint di 30 VPC memboroskan biaya ENI per jam dan menambah beban operasional besar.' },
      { en: 'Pointing VPC DHCP Option Sets directly to on-premises DNS bypasses the VPC .2 resolver, breaking AWS Private Hosted Zones and Interface VPC Endpoint Private DNS.', id: 'Mengarahkan DHCP Option Sets langsung ke DNS on-premises melewati resolver .2 VPC sehingga merusak Private Hosted Zone dan Private DNS Interface Endpoint.' },
      { en: 'Internal corp domains should not be exposed in Public Hosted Zones, and Outbound Endpoints reside in VPC subnets rather than on Public VIFs.', id: 'Domain internal tidak seharusnya diekspos di Public Hosted Zone, dan Outbound Endpoint berada di subnet VPC bukan di Public VIF.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['30 spoke VPCs across multiple accounts', 'skala multi-akun dengan endpoint minimal', 'Share Resolver forwarding rules via AWS RAM'],
      ['on-premises users need to resolve aws.corp.local', 'arah On-Prem → AWS', 'Route 53 Resolver Inbound Endpoint'],
      ['resolve corp.local on-premises', 'arah AWS → On-Prem', 'Route 53 Resolver Outbound Endpoint + Forwarding Rule']
    ],
    tip: {
      en: 'On-Prem → AWS = Inbound Endpoint · AWS → On-Prem = Outbound Endpoint + Forwarding Rule shared via RAM.',
      id: 'On-Prem → AWS = Inbound Endpoint · AWS → On-Prem = Outbound Endpoint + Forwarding Rule dibagikan via RAM.'
    }
  },
  {
    id: 'ans-d1-13',
    domain: 1,
    task: '1.2',
    q: {
      en: 'An internal application runs across two AWS Regions inside private subnets with no public endpoints. The network architect wants Amazon Route 53 to automatically fail over a private hosted zone record from Region A to Region B if the internal ALB in Region A becomes unhealthy. How can Route 53 health-check an endpoint that is unreachable from the public internet?',
      id: 'Sebuah aplikasi internal berjalan di dua Region AWS di dalam private subnet tanpa endpoint publik. Arsitek jaringan ingin Amazon Route 53 otomatis melakukan failover record private hosted zone dari Region A ke Region B jika ALB internal di Region A tidak sehat. Bagaimana Route 53 melakukan health check terhadap endpoint yang tidak bisa diakses dari internet publik?'
    },
    options: [
      { en: 'Create a CloudWatch Alarm monitoring the internal ALB UnHealthyHostCount or HealthyHostCount metric, then associate a CloudWatch-alarm-backed Route 53 Health Check with the failover records.', id: 'Buat CloudWatch Alarm yang memantau metrik UnHealthyHostCount atau HealthyHostCount ALB internal, lalu pasang Route 53 Health Check berbasis CloudWatch Alarm pada failover record.' },
      { en: 'Deploy Route 53 public health checkers inside the private subnet by assigning them private ENIs.', id: 'Deploy public health checker Route 53 ke dalam private subnet dengan memberikan ENI privat.' },
      { en: 'Use a Route 53 Resolver Inbound Endpoint to proxy public Route 53 HTTP health checks into the private subnet.', id: 'Gunakan Route 53 Resolver Inbound Endpoint untuk mem-proxy HTTP health check publik Route 53 ke dalam private subnet.' },
      { en: 'Enable Evaluate Target Health on a CNAME record pointing to the internal ALB DNS name.', id: 'Aktifkan Evaluate Target Health pada CNAME record yang menunjuk ke nama DNS ALB internal.' }
    ],
    answer: 0,
    why: {
      en: 'Public Route 53 health checkers cannot probe private RFC 1918 endpoints. Creating a CloudWatch Alarm on internal metrics (such as HealthyHostCount) and linking a Route 53 Health Check to that alarm enables automated failover for private resources (and Alias records with Evaluate Target Health also work natively for ALB).',
      id: 'Public health checker Route 53 tidak bisa mengakses endpoint privat RFC 1918. Memantau metrik internal lewat CloudWatch Alarm lalu menautkan Route 53 Health Check berbasis CloudWatch Alarm memungkinkan failover otomatis untuk resource privat.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'Route 53 health checkers run on AWS public infrastructure and cannot be deployed as ENIs inside customer private subnets.', id: 'Health checker Route 53 berjalan di infrastruktur publik AWS dan tidak bisa dipasang sebagai ENI di private subnet pelanggan.' },
      { en: 'Route 53 Resolver Inbound Endpoints handle DNS queries (UDP/TCP 53), not HTTP/HTTPS health check proxying.', id: 'Route 53 Resolver Inbound Endpoint hanya menangani query DNS (UDP/TCP 53), bukan proxy HTTP health check.' },
      { en: 'Evaluate Target Health is supported on Route 53 Alias records, not standard CNAME records.', id: 'Evaluate Target Health hanya didukung pada Alias record Route 53, bukan CNAME biasa.' }
    ],
    keywords: [
      ['no public endpoints', 'endpoint privat tidak bisa diping health checker publik', 'Route 53 Health Check berbasis CloudWatch Alarm'],
      ['fail over a private hosted zone record', 'failover DNS internal otomatis', 'CloudWatch Alarm + Route 53 Failover routing']
    ],
    tip: {
      en: 'Route 53 Health Check for private VPC resources → monitor with CloudWatch Alarm + CloudWatch-backed Health Check.',
      id: 'Health Check Route 53 untuk resource privat VPC → pantau dengan CloudWatch Alarm + Health Check berbasis Alarm.'
    }
  },
  {
    id: 'ans-d1-14',
    domain: 1,
    task: '1.2',
    q: {
      en: 'A global SaaS company wants to serve European and North American users from Regional stacks in eu-west-1 and us-east-1, and gradually shift a percentage of users near the geographic midpoint (such as Atlantic regions) toward eu-west-1 to absorb extra capacity without changing physical locations. Which Route 53 routing policy supports geographic shifting with a bias value?',
      id: 'Sebuah perusahaan SaaS global melayani pengguna Eropa dan Amerika Utara dari stack di eu-west-1 dan us-east-1, dan ingin menggeser sebagian pengguna di wilayah perbatasan geografis (seperti Atlantik) secara bertahap ke eu-west-1 untuk memanfaatkan kapasitas ekstra tanpa mengubah lokasi fisik. Routing policy Route 53 mana yang mendukung pergeseran geografis dengan nilai bias?'
    },
    options: [
      { en: 'Geolocation routing policy.', id: 'Geolocation routing policy.' },
      { en: 'Geoproximity routing policy (configured via Route 53 Traffic Flow).', id: 'Geoproximity routing policy (dikonfigurasi lewat Route 53 Traffic Flow).' },
      { en: 'Multivalue Answer routing policy.', id: 'Multivalue Answer routing policy.' },
      { en: 'Latency-based routing policy.', id: 'Latency-based routing policy.' }
    ],
    answer: 1,
    why: {
      en: 'Geoproximity routing routes traffic based on geographic distance to AWS Regions or latitude/longitude coordinates and lets you adjust a positive or negative bias (-99 to +99) via Route 53 Traffic Flow to expand or shrink a Region geographic catchment area.',
      id: 'Geoproximity routing mengarahkan trafik berdasar jarak geografis ke Region AWS atau koordinat lintang/bujur serta menyediakan nilai bias (-99 hingga +99) lewat Route 53 Traffic Flow untuk memperluas atau memperkecil cakupan wilayah suatu Region.'
    },
    wrong: [
      { en: 'Geolocation routes strictly by continent/country/US state boundaries and has no bias slider.', id: 'Geolocation merutekan ketat berdasarkan batas benua/negara/negara bagian AS dan tidak memiliki nilai bias.' },
      { en: '', id: '' },
      { en: 'Multivalue Answer returns up to 8 random healthy IP addresses and does not consider geography or bias.', id: 'Multivalue Answer mengembalikan hingga 8 IP sehat acak tanpa memperhitungkan lokasi geografis atau bias.' },
      { en: 'Latency-based routing routes strictly by measured network RTT and does not offer a geographic bias value.', id: 'Latency-based routing merutekan murni berdasar RTT jaringan dan tidak memiliki pengaturan bias geografis.' }
    ],
    keywords: [
      ['geographic midpoint', 'routing berbasis jarak geografis', 'Geoproximity routing policy'],
      ['bias value', 'perluas/perkecil area Region dengan bias', 'Geoproximity via Route 53 Traffic Flow']
    ],
    tip: {
      en: 'Country/compliance boundaries → Geolocation · Geographic distance + bias shifting → Geoproximity (Traffic Flow).',
      id: 'Batas negara/kepatuhan → Geolocation · Jarak geografis + nilai bias → Geoproximity (Traffic Flow).'
    }
  },
  {
    id: 'ans-d1-15',
    domain: 1,
    task: '1.3',
    q: {
      en: 'A SaaS provider exposes an internal TCP banking service to enterprise customers using AWS PrivateLink (Network Load Balancer + VPC Endpoint Service). Because traffic arrives through the customer Interface VPC Endpoint, the backend application sees the NLB private IP or needs to identify which customer VPC Endpoint ID initiated each connection for per-tenant auditing. What should the architect enable?',
      id: 'Sebuah penyedia SaaS mengekspos layanan perbankan TCP internal ke pelanggan enterprise memakai AWS PrivateLink (Network Load Balancer + VPC Endpoint Service). Karena trafik masuk lewat Interface VPC Endpoint pelanggan, aplikasi backend perlu mengetahui VPC Endpoint ID pelanggan mana yang memulai setiap koneksi untuk audit per tenant. Apa yang harus diaktifkan?'
    },
    options: [
      { en: 'Enable X-Forwarded-For HTTP header injection on the Network Load Balancer listener.', id: 'Aktifkan penyisipan header HTTP X-Forwarded-For pada listener Network Load Balancer.' },
      { en: 'Replace the Network Load Balancer with a Gateway Load Balancer using GENEVE encapsulation.', id: 'Ganti Network Load Balancer dengan Gateway Load Balancer memakai enkapsulasi GENEVE.' },
      { en: 'Enable Proxy Protocol v2 on the NLB target group and parse the AWS PrivateLink TLV header containing the VPC Endpoint ID in the backend application.', id: 'Aktifkan Proxy Protocol v2 pada NLB target group lalu parsing header TLV AWS PrivateLink yang berisi VPC Endpoint ID di aplikasi backend.' },
      { en: 'Enable cross-zone load balancing on the Network Load Balancer so source tenant IDs are preserved in IP headers.', id: 'Aktifkan cross-zone load balancing pada Network Load Balancer agar ID tenant sumber tersimpan di header IP.' }
    ],
    answer: 2,
    why: {
      en: 'Enabling Proxy Protocol v2 on the NLB target group prepends connection metadata—including AWS PrivateLink Type-Length-Value (TLV) vectors carrying the consumer VPC Endpoint ID—so backend servers can reliably identify the exact PrivateLink tenant.',
      id: 'Mengaktifkan Proxy Protocol v2 pada NLB target group menambahkan metadata koneksi—termasuk vektor TLV AWS PrivateLink berisi VPC Endpoint ID konsumen—sehingga server backend dapat mengidentifikasi tenant PrivateLink dengan akurat.'
    },
    wrong: [
      { en: 'NLB operates at Layer 4 and cannot inspect or inject Layer 7 HTTP headers like X-Forwarded-For.', id: 'NLB bekerja di Layer 4 dan tidak bisa memeriksa atau menyisipkan header HTTP Layer 7 seperti X-Forwarded-For.' },
      { en: 'GWLB is designed for transparent bump-in-the-wire security appliances, not exposing TCP application APIs to customers.', id: 'GWLB dirancang untuk appliance keamanan transparan, bukan mengekspos aplikasi TCP ke pelanggan.' },
      { en: '', id: '' },
      { en: 'Cross-zone load balancing distributes traffic evenly across AZs and does not add VPC Endpoint ID metadata.', id: 'Cross-zone load balancing hanya meratakan trafik lintas AZ dan tidak menyertakan metadata VPC Endpoint ID.' }
    ],
    keywords: [
      ['AWS PrivateLink', 'layanan TCP di balik NLB + Endpoint Service', 'NLB target group mendukung Proxy Protocol v2'],
      ['identify which customer VPC Endpoint ID', 'metadata koneksi & ID endpoint konsumen', 'Proxy Protocol v2 (TLV header PrivateLink)']
    ],
    tip: {
      en: 'Identify consumer VPC Endpoint ID behind NLB + PrivateLink → enable Proxy Protocol v2 on the NLB target group.',
      id: 'Identifikasi VPC Endpoint ID konsumen di balik NLB + PrivateLink → aktifkan Proxy Protocol v2 di NLB target group.'
    }
  },
  {
    id: 'ans-d1-16',
    domain: 1,
    task: '1.3',
    q: {
      en: 'A healthcare compliance policy mandates strict end-to-end mutual TLS (mTLS) where encrypted sessions must terminate exclusively on backend EC2 instances—no intermediate load balancer may decrypt traffic. Clients also require static IP addresses per Availability Zone and Security Group filtering directly on the load balancer. Which Elastic Load Balancing configuration meets every requirement?',
      id: 'Kebijakan kepatuhan kesehatan mewajibkan mutual TLS (mTLS) end-to-end ketat di mana sesi terenkripsi hanya boleh dihentikan di instance EC2 backend—load balancer perantara tidak boleh mendekripsi trafik. Klien juga butuh alamat IP statis per Availability Zone dan filter Security Group langsung di load balancer. Konfigurasi Elastic Load Balancing mana yang memenuhi semua syarat?'
    },
    options: [
      { en: 'Application Load Balancer with an HTTPS listener and mutual TLS passthrough enabled.', id: 'Application Load Balancer dengan listener HTTPS dan mutual TLS passthrough aktif.' },
      { en: 'Network Load Balancer with a TLS listener configured with an ACM certificate.', id: 'Network Load Balancer dengan TLS listener yang dipasangi sertifikat ACM.' },
      { en: 'Classic Load Balancer with an SSL listener and Backend Authentication Policies.', id: 'Classic Load Balancer dengan SSL listener dan Backend Authentication Policies.' },
      { en: 'Network Load Balancer configured with a TCP listener (TLS passthrough), Elastic IPs per AZ, and attached Security Groups.', id: 'Network Load Balancer dengan TCP listener (TLS passthrough), Elastic IP per AZ, dan Security Groups yang terpasang.' }
    ],
    answer: 3,
    why: {
      en: 'A Network Load Balancer using a TCP listener passes TLS packets straight through without decrypting them (true end-to-end mTLS to EC2), supports static Elastic IPs per AZ, and supports Security Groups attached directly to the NLB.',
      id: 'Network Load Balancer dengan TCP listener meneruskan paket TLS apa adanya tanpa mendekripsinya (mTLS end-to-end sejati hingga EC2), mendukung Elastic IP statis per AZ, dan mendukung pemasangan Security Groups langsung di NLB.'
    },
    wrong: [
      { en: 'ALB always terminates TLS at Layer 7 (even when re-encrypting to targets or verifying client certs), so it violates the no-intermediate-decryption rule.', id: 'ALB selalu melakukan TLS termination di Layer 7 sehingga melanggar aturan tanpa dekripsi di load balancer perantara.' },
      { en: 'An NLB TLS listener decrypts traffic at the NLB before forwarding to targets, breaking the requirement that only EC2 instances decrypt traffic.', id: 'TLS listener pada NLB mendekripsi trafik di NLB sehingga melanggar syarat hanya EC2 yang boleh mendekripsi.' },
      { en: 'Classic Load Balancer does not provide static IPs per AZ and an SSL listener terminates TLS at the load balancer.', id: 'Classic Load Balancer tidak memiliki IP statis per AZ dan SSL listener-nya menghentikan TLS di load balancer.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['no intermediate load balancer may decrypt traffic', 'TLS passthrough murni tanpa dekripsi di LB', 'NLB dengan TCP listener'],
      ['static IP addresses per Availability Zone', 'IP statis per AZ', 'Network Load Balancer (Elastic IP per AZ)'],
      ['Security Group filtering directly on the load balancer', 'SG langsung di NLB', 'NLB mendukung Security Groups']
    ],
    tip: {
      en: 'No decryption at LB (TLS passthrough) + static IP + SG on LB → NLB with TCP listener + NLB Security Groups.',
      id: 'Tanpa dekripsi di LB (TLS passthrough) + IP statis + SG di LB → NLB TCP listener + NLB Security Groups.'
    }
  },
  {
    id: 'ans-d1-17',
    domain: 1,
    task: '1.3',
    q: {
      en: 'An engineering team runs microservices on Amazon EKS with the Amazon VPC CNI plugin and deploys the AWS Load Balancer Controller. They want external HTTP/HTTPS APIs with path-based routing to land directly on pod IP addresses without an extra kube-proxy node hop, while a separate gRPC/TCP service needs a Layer 4 load balancer. How does the AWS Load Balancer Controller provision these?',
      id: 'Sebuah tim engineering menjalankan microservice di Amazon EKS dengan plugin Amazon VPC CNI dan memasang AWS Load Balancer Controller. Mereka ingin API HTTP/HTTPS eksternal dengan path-based routing langsung menuju alamat IP pod tanpa hop tambahan lewat kube-proxy node, sementara layanan TCP terpisah butuh load balancer Layer 4. Bagaimana AWS Load Balancer Controller menyediakannya?'
    },
    options: [
      { en: 'Kubernetes Ingress resources provision an Application Load Balancer, Kubernetes Service type LoadBalancer resources provision a Network Load Balancer, and IP target mode routes traffic directly to pod IPs.', id: 'Resource Kubernetes Ingress membuat Application Load Balancer, resource Kubernetes Service tipe LoadBalancer membuat Network Load Balancer, dan IP target mode merutekan trafik langsung ke IP pod.' },
      { en: 'Kubernetes Ingress resources provision a Network Load Balancer, Service type LoadBalancer provisions a Gateway Load Balancer, and Instance target mode bypasses kube-proxy.', id: 'Resource Kubernetes Ingress membuat Network Load Balancer, Service tipe LoadBalancer membuat Gateway Load Balancer, dan Instance target mode melewati kube-proxy.' },
      { en: 'Both Ingress and Service type LoadBalancer provision an ALB, and Instance target mode is required whenever using the Amazon VPC CNI plugin.', id: 'Baik Ingress maupun Service tipe LoadBalancer membuat ALB, dan Instance target mode wajib dipakai saat menggunakan Amazon VPC CNI.' },
      { en: 'AWS App Mesh automatically replaces the AWS Load Balancer Controller to provision ALBs and NLBs for EKS clusters.', id: 'AWS App Mesh otomatis menggantikan AWS Load Balancer Controller untuk membuat ALB dan NLB bagi cluster EKS.' }
    ],
    answer: 0,
    why: {
      en: 'The AWS Load Balancer Controller maps Kubernetes Ingress objects to Application Load Balancers (L7) and Kubernetes Service type LoadBalancer objects to Network Load Balancers (L4). Using IP target mode routes directly to pod VPC IP addresses, eliminating extra NodePort/kube-proxy hops.',
      id: 'AWS Load Balancer Controller memetakan Kubernetes Ingress menjadi Application Load Balancer (L7) dan Service tipe LoadBalancer menjadi Network Load Balancer (L4). IP target mode mengirim trafik langsung ke IP pod di VPC tanpa hop ekstra melalui kube-proxy.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'Ingress maps to ALB (not NLB), Service type LoadBalancer maps to NLB (not GWLB), and Instance target mode goes through NodePort/kube-proxy.', id: 'Ingress memetakan ke ALB (bukan NLB), Service LoadBalancer ke NLB (bukan GWLB), dan Instance mode tetap melewati NodePort/kube-proxy.' },
      { en: 'Service type LoadBalancer provisions an NLB rather than an ALB, and IP target mode is specifically enabled by VPC CNI pod IPs.', id: 'Service tipe LoadBalancer membuat NLB bukan ALB, dan justru IP target mode yang memanfaatkan IP pod dari VPC CNI.' },
      { en: 'AWS App Mesh is discontinued (end of support announced) and never provisioned ELBs in place of the AWS Load Balancer Controller.', id: 'AWS App Mesh sudah dihentikan (end of support diumumkan) dan tidak pernah menggantikan AWS Load Balancer Controller.' }
    ],
    keywords: [
      ['AWS Load Balancer Controller', 'controller ELB native untuk EKS', 'Ingress → ALB · Service type LoadBalancer → NLB'],
      ['directly on pod IP addresses without an extra kube-proxy node hop', 'tanpa hop NodePort/kube-proxy', 'IP target mode']
    ],
    tip: {
      en: 'EKS AWS Load Balancer Controller: Ingress → ALB, Service (LoadBalancer) → NLB, direct-to-pod → IP target mode.',
      id: 'AWS Load Balancer Controller di EKS: Ingress → ALB, Service (LoadBalancer) → NLB, langsung ke pod → IP target mode.'
    }
  },
  {
    id: 'ans-d1-18',
    domain: 1,
    task: '1.3',
    q: {
      en: 'An enterprise security team must inspect all east-west and north-south IP traffic across 20 VPCs using an autoscaling fleet of third-party virtual firewall appliances that preserve original source and destination IP headers transparently. Which load balancer type and protocol enable this transparent bump-in-the-wire inspection architecture?',
      id: 'Tim keamanan enterprise harus menginspeksi semua trafik IP east-west dan north-south lintas 20 VPC memakai armada autoscaling firewall virtual pihak ketiga yang mempertahankan header IP sumber dan tujuan asli secara transparan. Tipe load balancer dan protokol mana yang memungkinkan arsitektur inspeksi bump-in-the-wire transparan ini?'
    },
    options: [
      { en: 'Network Load Balancer forwarding packets to firewall targets over VXLAN on UDP port 4789.', id: 'Network Load Balancer yang meneruskan paket ke target firewall lewat VXLAN di UDP port 4789.' },
      { en: 'Gateway Load Balancer exchanging unmodified IP packets with firewall appliances via GENEVE encapsulation on UDP port 6081, paired with GWLB Endpoints.', id: 'Gateway Load Balancer yang bertukar paket IP asli dengan appliance firewall lewat enkapsulasi GENEVE di UDP port 6081, dipadukan dengan GWLB Endpoints.' },
      { en: 'Application Load Balancer with a TCP_UDP listener forwarding packets via GRE tunnels on IP protocol 47.', id: 'Application Load Balancer dengan listener TCP_UDP yang meneruskan paket lewat tunnel GRE di protokol IP 47.' },
      { en: 'Transit Gateway Connect using IPSec tunnels on UDP port 4500 directly to firewall EC2 instances.', id: 'Transit Gateway Connect yang memakai tunnel IPsec di UDP port 4500 langsung ke instance EC2 firewall.' }
    ],
    answer: 1,
    why: {
      en: 'Gateway Load Balancer (Layer 3) operates as a transparent bump-in-the-wire gateway and load balancer, encapsulating full unmodified IP packets in GENEVE (UDP port 6081) to third-party security appliances and exposing inspection via PrivateLink GWLB Endpoints.',
      id: 'Gateway Load Balancer (Layer 3) bertindak sebagai gateway & load balancer transparan bump-in-the-wire dengan membungkus paket IP asli memakai GENEVE (UDP port 6081) ke appliance keamanan pihak ketiga dan menghadirkannya ke VPC melalui GWLB Endpoints.'
    },
    wrong: [
      { en: 'VXLAN UDP 4789 is used by VPC Traffic Mirroring (out-of-band copying), not inline NLB traffic forwarding.', id: 'VXLAN UDP 4789 digunakan oleh VPC Traffic Mirroring (salinan out-of-band), bukan penerusan inline NLB.' },
      { en: '', id: '' },
      { en: 'ALB only supports Layer 7 HTTP/HTTPS/gRPC and does not support TCP_UDP listeners or GRE encapsulation.', id: 'ALB hanya mendukung Layer 7 HTTP/HTTPS/gRPC dan tidak memiliki listener TCP_UDP maupun enkapsulasi GRE.' },
      { en: 'Transit Gateway Connect uses GRE + BGP (not IPsec) for SD-WAN connectivity rather than transparent GWLB bump-in-the-wire inspection.', id: 'Transit Gateway Connect menggunakan GRE + BGP untuk integrasi SD-WAN, bukan enkapsulasi inspeksi transparan GWLB.' }
    ],
    keywords: [
      ['third-party virtual firewall appliances', 'armada NGFW/IDS pihak ketiga', 'Gateway Load Balancer (GWLB)'],
      ['bump-in-the-wire', 'inspeksi transparan IP asli utuh', 'GENEVE di UDP port 6081 + GWLB Endpoints']
    ],
    tip: {
      en: 'GWLB = Layer 3 transparent appliances using GENEVE on UDP 6081 (vs Traffic Mirroring = VXLAN on UDP 4789).',
      id: 'GWLB = appliance transparan Layer 3 memakai GENEVE UDP 6081 (beda dengan Traffic Mirroring = VXLAN UDP 4789).'
    }
  },
  {
    id: 'ans-d1-19',
    domain: 1,
    task: '1.3',
    q: {
      en: 'A company deploys a Network Load Balancer across three Availability Zones (AZ-a, AZ-b, AZ-c). AZ-a has 8 backend instances, AZ-b has 2 instances, and AZ-c has 0 healthy instances. During peak hours, clients routed to the AZ-c NLB node fail, and the two instances in AZ-b become overloaded while AZ-a instances sit mostly idle. Why is this happening and what is the cost trade-off of the fix?',
      id: 'Sebuah perusahaan men-deploy Network Load Balancer di tiga Availability Zone (AZ-a, AZ-b, AZ-c). AZ-a punya 8 instance backend, AZ-b punya 2 instance, dan AZ-c punya 0 instance sehat. Saat jam sibuk, klien yang masuk ke node NLB AZ-c mengalami masalah, dan 2 instance di AZ-b overload sementara 8 instance di AZ-a santai. Mengapa ini terjadi dan apa trade-off biaya dari solusinya?'
    },
    options: [
      { en: 'Cross-zone load balancing is enabled by default on NLB and must be turned off to balance instances evenly across AZs.', id: 'Cross-zone load balancing aktif default di NLB dan harus dimatikan agar beban merata ke seluruh AZ.' },
      { en: 'NLB requires Proxy Protocol v2 to send traffic to targets in other Availability Zones.', id: 'NLB mewajibkan Proxy Protocol v2 untuk mengirim trafik ke target di Availability Zone lain.' },
      { en: 'Cross-zone load balancing is OFF by default on NLB, so each NLB node only distributes traffic to healthy targets in its own AZ; enabling cross-zone balances across all 10 instances but incurs cross-AZ data transfer charges.', id: 'Cross-zone load balancing mati (OFF) secara default di NLB sehingga tiap node hanya mengirim trafik ke target di AZ-nya sendiri; mengaktifkannya meratakan beban ke seluruh 10 instance namun menimbulkan biaya data transfer lintas AZ.' },
      { en: 'NLB only supports Round Robin routing within a single AZ unless replaced by an Application Load Balancer.', id: 'NLB hanya mendukung routing di satu AZ saja kecuali diganti dengan Application Load Balancer.' }
    ],
    answer: 2,
    why: {
      en: 'Unlike ALB (where cross-zone load balancing is ON by default at no cross-AZ charge), NLB has cross-zone load balancing OFF by default. Enabling cross-zone load balancing distributes connections evenly across all 10 healthy instances regardless of AZ, with the trade-off of cross-AZ data transfer fees (or alternatively, balancing instance counts across AZs).',
      id: 'Berbeda dengan ALB (cross-zone ON secara default dan gratis), NLB mematikan cross-zone load balancing secara default. Mengaktifkannya akan meratakan koneksi ke seluruh 10 instance sehat lintas AZ, dengan trade-off biaya data transfer lintas AZ.'
    },
    wrong: [
      { en: 'Cross-zone load balancing is OFF by default on NLB and GWLB; only ALB has it ON by default.', id: 'Cross-zone load balancing default-nya OFF di NLB dan GWLB; hanya ALB yang default-nya ON.' },
      { en: 'Proxy Protocol v2 carries client metadata and has nothing to do with cross-AZ target distribution.', id: 'Proxy Protocol v2 hanya mengirim metadata klien, tidak mengatur distribusi trafik lintas AZ.' },
      { en: '', id: '' },
      { en: 'NLB natively supports cross-AZ distribution once cross-zone load balancing is enabled.', id: 'NLB mendukung penuh distribusi lintas AZ begitu fitur cross-zone load balancing diaktifkan.' }
    ],
    keywords: [
      ['AZ-a has 8 backend instances, AZ-b has 2', 'distribusi target tidak merata antar AZ pada NLB', 'Cross-zone load balancing NLB OFF secara default'],
      ['cost trade-off', 'dampak biaya mengaktifkan cross-zone di NLB', 'Biaya data transfer lintas AZ']
    ],
    tip: {
      en: 'Cross-zone default: ALB = ON (no cross-AZ fee) · NLB & GWLB = OFF (enabling on NLB can add cross-AZ transfer fees).',
      id: 'Default cross-zone: ALB = ON (gratis lintas AZ) · NLB & GWLB = OFF (mengaktifkan di NLB bisa kena biaya transfer lintas AZ).'
    }
  },
  {
    id: 'ans-d1-20',
    domain: 1,
    task: '1.3',
    q: {
      en: 'An online retailer expects a sudden 100x traffic spike in under 60 seconds during a televised product launch served by an Application Load Balancer. Some backend requests take 50 ms while others take 3 seconds, causing uneven load under default Round Robin routing. Which combination of ALB preparations and settings best handles both the sudden flash spike and variable request processing times?',
      id: 'Sebuah ritel online memperkirakan lonjakan trafik 100x mendadak dalam waktu kurang dari 60 detik saat peluncuran produk di TV yang dilayani oleh Application Load Balancer. Sebagian request backend selesai 50 ms sementara yang lain 3 detik, sehingga beban tak merata pada Round Robin default. Kombinasi persiapan dan pengaturan ALB mana yang paling tepat?'
    },
    options: [
      { en: 'Enable sticky sessions on the ALB target group and switch from ALB to Gateway Load Balancer.', id: 'Aktifkan sticky sessions pada target group ALB lalu ganti ALB dengan Gateway Load Balancer.' },
      { en: 'Disable cross-zone load balancing on the ALB and increase the target group deregistration delay to 900 seconds.', id: 'Matikan cross-zone load balancing di ALB dan naikkan deregistration delay target group menjadi 900 detik.' },
      { en: 'Use Weighted Random routing with anomaly mitigation disabled and rely solely on EC2 Auto Scaling step policies.', id: 'Gunakan Weighted Random routing tanpa mitigasi anomali dan andalkan hanya step policy EC2 Auto Scaling.' },
      { en: 'Reserve minimum load balancer capacity (pre-warming via AWS Support or Capacity Reservation) ahead of the launch and switch the ALB target group routing algorithm to Least Outstanding Requests (LOR).', id: 'Siapkan kapasitas minimum load balancer (pre-warming lewat AWS Support atau Capacity Reservation) sebelum acara dan ubah algoritma target group ALB ke Least Outstanding Requests (LOR).' }
    ],
    answer: 3,
    why: {
      en: 'ALB scales automatically for organic growth, but an instantaneous 100x flash spike benefits from pre-warming / minimum capacity reservation so load balancer nodes are ready immediately. Switching the target group algorithm to Least Outstanding Requests (LOR) prevents slow 3-second requests from piling up on busy targets.',
      id: 'ALB memang scale otomatis, namun lonjakan 100x dalam hitungan detik memerlukan pre-warming / minimum capacity reservation agar node ALB siap seketika. Algoritma Least Outstanding Requests (LOR) mencegah request lambat 3 detik menumpuk di target yang sedang sibuk.'
    },
    wrong: [
      { en: 'Sticky sessions pin users to the same target (worsening uneven load), and GWLB is for L3 security appliances.', id: 'Sticky sessions justru mengunci user ke target yang sama (memperburuk ketimpangan beban), dan GWLB untuk appliance L3.' },
      { en: 'Disabling cross-zone reduces resiliency and longer deregistration delay only affects draining connections, not flash spikes.', id: 'Mematikan cross-zone mengurangi ketahanan dan deregistration delay hanya memengaruhi pengosongan koneksi saat scale-in.' },
      { en: 'Weighted Random does not account for in-flight request duration as directly as Least Outstanding Requests, and does not pre-warm ALB nodes.', id: 'Weighted Random tidak memperhitungkan antrean request berjalan seefektif LOR dan tidak menyiapkan kapasitas ALB.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['sudden 100x traffic spike in under 60 seconds', 'lonjakan flash spike instan di ALB', 'Pre-warming / minimum capacity reservation'],
      ['variable request processing times', 'durasi proses request sangat bervariasi', 'Algoritma Least Outstanding Requests (LOR)']
    ],
    tip: {
      en: 'Instant flash spike on ALB → pre-warm/reserve capacity · Uneven request durations → Least Outstanding Requests (LOR).',
      id: 'Lonjakan kilat ALB → pre-warm/kapasitas minimum · Durasi request tak merata → Least Outstanding Requests (LOR).'
    }
  },
  {
    id: 'ans-d1-21',
    domain: 1,
    task: '1.3',
    q: {
      en: 'A stateful legacy web application behind an Application Load Balancer cannot be refactored yet to externalize user sessions into ElastiCache, and it needs users to stay pinned to the same EC2 instance while also supporting corporate OIDC login before requests ever reach the application. Which ALB features satisfy both requirements?',
      id: 'Sebuah aplikasi web legacy stateful di belakang Application Load Balancer belum bisa di-refactor untuk memindahkan session ke ElastiCache, sehingga user harus tetap tertuju ke instance EC2 yang sama, sekaligus butuh login OIDC korporat sebelum request menyentuh aplikasi. Fitur ALB mana yang memenuhi keduanya?'
    },
    options: [
      { en: 'Configure ALB sticky sessions (duration-based or application-based cookies) on the target group and add an Authenticate (OIDC) listener rule action on the HTTPS listener.', id: 'Konfigurasikan ALB sticky sessions (cookie berbasis durasi atau aplikasi) pada target group dan tambahkan aksi listener rule Authenticate (OIDC) pada HTTPS listener.' },
      { en: 'Enable Proxy Protocol v2 on the ALB and attach a Cognito Identity Pool directly to the EC2 Auto Scaling group.', id: 'Aktifkan Proxy Protocol v2 pada ALB lalu pasang Cognito Identity Pool langsung ke EC2 Auto Scaling group.' },
      { en: 'Configure source IP client affinity on the ALB and use AWS WAF to execute OIDC token exchanges.', id: 'Konfigurasikan source IP client affinity di ALB dan pakai AWS WAF untuk melakukan pertukaran token OIDC.' },
      { en: 'Switch the ALB to an HTTP listener on port 80 and use Route 53 Weighted routing to pin users to individual EC2 instances.', id: 'Ubah ALB ke HTTP listener port 80 dan gunakan Route 53 Weighted routing untuk mengunci user ke EC2 tertentu.' }
    ],
    answer: 0,
    why: {
      en: 'ALB natively supports cookie-based sticky sessions (session affinity) at the target group level and supports built-in user authentication via OIDC or Amazon Cognito directly on HTTPS listener rules before forwarding requests to backend targets.',
      id: 'ALB secara native mendukung sticky sessions (session affinity berbasis cookie) di level target group serta autentikasi user bawaan via OIDC atau Amazon Cognito langsung pada aturan HTTPS listener sebelum meneruskan request ke backend.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'Proxy Protocol v2 is an NLB feature (not ALB), and Cognito Identity Pools cannot be attached directly to Auto Scaling groups.', id: 'Proxy Protocol v2 adalah fitur NLB (bukan ALB), dan Cognito Identity Pool tidak bisa dipasang langsung ke Auto Scaling group.' },
      { en: 'ALB uses HTTP cookies (not source IP affinity) for stickiness, and AWS WAF does not perform OIDC authentication flows.', id: 'ALB memakai cookie HTTP untuk stickiness (bukan source IP affinity), dan AWS WAF tidak menjalankan alur login OIDC.' },
      { en: 'ALB OIDC authentication requires an HTTPS listener, and Route 53 cannot pin sessions to individual EC2 instances behind an ALB.', id: 'Autentikasi OIDC di ALB mewajibkan HTTPS listener, dan Route 53 tidak bisa mengunci sesi ke EC2 spesifik di belakang ALB.' }
    ],
    keywords: [
      ['stay pinned to the same EC2 instance', 'session affinity pada ALB', 'ALB sticky sessions (cookie)'],
      ['corporate OIDC login before requests ever reach the application', 'autentikasi user di level ALB', 'ALB HTTPS listener Authenticate (OIDC) action']
    ],
    tip: {
      en: 'ALB supports cookie sticky sessions + native HTTPS listener OIDC/Cognito authentication.',
      id: 'ALB mendukung sticky sessions berbasis cookie + autentikasi native OIDC/Cognito di HTTPS listener.'
    }
  },
  {
    id: 'ans-d1-22',
    domain: 1,
    task: '1.4',
    q: {
      en: 'A network security architect is designing VPC Flow Logs for a production VPC that routes outbound traffic through a NAT Gateway and inbound traffic through a Network Load Balancer. Analysts must see the original client and target IP addresses before NAT/LB translation, TCP handshake flags, and whether each packet traversed an IGW or Transit Gateway. Which VPC Flow Logs configuration meets this design?',
      id: 'Seorang arsitek keamanan jaringan merancang VPC Flow Logs untuk VPC produksi yang memakai NAT Gateway untuk outbound dan Network Load Balancer untuk inbound. Analis harus bisa melihat alamat IP klien dan target asli sebelum translasi NAT/LB, flag handshake TCP, serta apakah paket melewati IGW atau Transit Gateway. Konfigurasi VPC Flow Logs mana yang memenuhi desain ini?'
    },
    options: [
      { en: 'Use the default VPC Flow Logs format because it already includes original post-NAT IPs, TCP flags, and gateway traffic paths.', id: 'Gunakan format default VPC Flow Logs karena sudah mencakup IP asli sebelum NAT, TCP flags, dan jalur gateway.' },
      { en: 'Configure a VPC Flow Logs custom format including pkt-srcaddr, pkt-dstaddr, tcp-flags, flow-direction, and traffic-path.', id: 'Konfigurasikan custom format VPC Flow Logs yang menyertakan field pkt-srcaddr, pkt-dstaddr, tcp-flags, flow-direction, dan traffic-path.' },
      { en: 'Enable VPC Flow Logs at the Route 53 Resolver level so NAT translations and DNS .2 queries appear in the same log stream.', id: 'Aktifkan VPC Flow Logs di level Route 53 Resolver agar translasi NAT dan query DNS .2 muncul dalam satu log stream.' },
      { en: 'Disable VPC Flow Logs and rely exclusively on CloudTrail Management Events to inspect TCP flags and packet addresses.', id: 'Matikan VPC Flow Logs dan andalkan CloudTrail Management Events untuk memeriksa TCP flags dan alamat paket.' }
    ],
    answer: 1,
    why: {
      en: 'Default VPC Flow Logs only record srcaddr/dstaddr (which can show the NAT GW or NLB intermediate IP). Using a custom log format with pkt-srcaddr, pkt-dstaddr, tcp-flags, flow-direction, and traffic-path reveals the true packet-level endpoints, TCP flags (SYN/ACK/RST), direction, and egress path.',
      id: 'Format default VPC Flow Logs hanya mencatat srcaddr/dstaddr (bisa berupa IP NAT GW atau NLB). Format kustom dengan pkt-srcaddr, pkt-dstaddr, tcp-flags, flow-direction, dan traffic-path menampilkan IP ujung-ke-ujung asli, TCP flags, arah aliran, dan jalur keluar.'
    },
    wrong: [
      { en: 'The default VPC Flow Logs format omits pkt-srcaddr, pkt-dstaddr, tcp-flags, flow-direction, and traffic-path.', id: 'Format default VPC Flow Logs tidak menyertakan pkt-srcaddr, pkt-dstaddr, tcp-flags, flow-direction, maupun traffic-path.' },
      { en: '', id: '' },
      { en: 'VPC Flow Logs cannot be enabled on Route 53 Resolver and never capture Amazon DNS .2 traffic.', id: 'VPC Flow Logs tidak bisa dipasang di Route 53 Resolver dan tidak menangkap trafik Amazon DNS .2.' },
      { en: 'CloudTrail records AWS API control-plane events, not network packet headers or TCP flags.', id: 'CloudTrail hanya mencatat panggilan API control-plane AWS, bukan header paket jaringan atau TCP flags.' }
    ],
    keywords: [
      ['original client and target IP addresses before NAT/LB translation', 'IP asli paket di balik NAT/NLB', 'Custom fields pkt-srcaddr & pkt-dstaddr'],
      ['TCP handshake flags', 'status SYN/ACK/RST', 'Custom field tcp-flags'],
      ['traversed an IGW or Transit Gateway', 'jalur egress spesifik', 'Custom field traffic-path (& flow-direction)']
    ],
    tip: {
      en: 'Need true pre-NAT/NLB IPs, TCP flags, direction, or gateway path in Flow Logs → Custom format: pkt-srcaddr, pkt-dstaddr, tcp-flags, flow-direction, traffic-path.',
      id: 'Butuh IP asli di balik NAT/NLB, TCP flags, arah, atau jalur gateway di Flow Logs → Custom format: pkt-srcaddr, pkt-dstaddr, tcp-flags, flow-direction, traffic-path.'
    }
  },
  {
    id: 'ans-d1-23',
    domain: 1,
    task: '1.4',
    q: {
      en: 'A compliance team turns on VPC Flow Logs for every VPC and expects to audit (a) EC2 calls to the instance metadata service (169.254.169.254), (b) DHCP renewals, (c) queries to the Amazon VPC DNS resolver, and (d) HTTPS connections to an RDS database. Which of these traffic flows will actually appear in VPC Flow Logs?',
      id: 'Sebuah tim kepatuhan mengaktifkan VPC Flow Logs di semua VPC dan berharap bisa mengaudit (a) panggilan EC2 ke instance metadata service (169.254.169.254), (b) pembaruan DHCP, (c) query ke Amazon VPC DNS resolver, dan (d) koneksi HTTPS ke database RDS. Aliran trafik mana yang benar-benar muncul di VPC Flow Logs?'
    },
    options: [
      { en: 'All four traffic flows appear once custom Flow Log fields are enabled.', id: 'Keempat aliran trafik muncul begitu custom field Flow Logs diaktifkan.' },
      { en: 'Only Amazon VPC DNS resolver queries and HTTPS connections to RDS appear.', id: 'Hanya query Amazon VPC DNS resolver dan koneksi HTTPS ke RDS yang muncul.' },
      { en: 'Only the HTTPS connections to the RDS database appear; VPC Flow Logs exclude Amazon DNS resolver traffic, DHCP traffic, instance metadata (169.254.169.254), and Windows license activation traffic.', id: 'Hanya koneksi HTTPS ke database RDS yang muncul; VPC Flow Logs mengecualikan trafik Amazon DNS resolver, DHCP, instance metadata (169.254.169.254), dan aktivasi lisensi Windows.' },
      { en: 'Only instance metadata (169.254.169.254) and HTTPS connections to RDS appear.', id: 'Hanya instance metadata (169.254.169.254) dan koneksi HTTPS ke RDS yang muncul.' }
    ],
    answer: 2,
    why: {
      en: 'By design, VPC Flow Logs do NOT capture traffic to the Amazon DNS server (.2), DHCP traffic, EC2 Instance Metadata Service (169.254.169.254), Amazon Time Sync (169.254.169.123), or Amazon Windows license activation traffic. Normal VPC IP traffic like HTTPS to RDS is captured.',
      id: 'Secara desain, VPC Flow Logs TIDAK merekam trafik ke Amazon DNS server (.2), DHCP, EC2 Instance Metadata Service (169.254.169.254), Amazon Time Sync, maupun aktivasi lisensi Windows. Trafik IP VPC normal seperti HTTPS ke RDS tetap terekam.'
    },
    wrong: [
      { en: 'Custom fields add metadata columns to captured flows; they do not remove Flow Logs exclusions.', id: 'Custom field hanya menambah kolom pada aliran yang terekam, bukan menghapus pengecualian Flow Logs.' },
      { en: 'Queries to the Amazon VPC DNS resolver (.2) are excluded from VPC Flow Logs (use Route 53 Resolver Query Logging instead).', id: 'Query ke Amazon VPC DNS resolver (.2) dikecualikan dari VPC Flow Logs (pakai Route 53 Resolver Query Logging).' },
      { en: '', id: '' },
      { en: 'Traffic to 169.254.169.254 (IMDS) is explicitly excluded from VPC Flow Logs.', id: 'Trafik ke 169.254.169.254 (IMDS) secara eksplisit dikecualikan dari VPC Flow Logs.' }
    ],
    keywords: [
      ['instance metadata service (169.254.169.254)', 'IMDS tidak terekam Flow Logs', 'Pengecualian bawaan VPC Flow Logs'],
      ['DHCP renewals', 'DHCP tidak terekam Flow Logs', 'Pengecualian bawaan VPC Flow Logs'],
      ['Amazon VPC DNS resolver', 'DNS .2 tidak terekam Flow Logs', 'Gunakan Route 53 Resolver Query Logging']
    ],
    tip: {
      en: 'VPC Flow Logs NEVER capture: Amazon DNS (.2), DHCP, IMDS (169.254.169.254), or Windows license activation.',
      id: 'VPC Flow Logs TIDAK PERNAH merekam: Amazon DNS (.2), DHCP, IMDS (169.254.169.254), atau aktivasi lisensi Windows.'
    }
  },
  {
    id: 'ans-d1-24',
    domain: 1,
    task: '1.4',
    q: {
      en: 'A security operations team requires full Layer 7 packet payload capture from Nitro-based EC2 web servers so an out-of-band open-source IDS cluster can analyze malware signatures without sitting inline in the production traffic path. Which AWS feature and target architecture should the network architect design?',
      id: 'Tim operasi keamanan membutuhkan tangkapan payload paket Layer 7 penuh dari server web EC2 berbasis Nitro agar cluster IDS open-source out-of-band bisa menganalisis signature malware tanpa berada inline di jalur trafik produksi. Fitur AWS dan arsitektur target mana yang harus dirancang?'
    },
    options: [
      { en: 'Enable VPC Flow Logs with all custom fields enabled and stream them to Amazon Data Firehose.', id: 'Aktifkan VPC Flow Logs dengan semua custom field lalu alirkan ke Amazon Data Firehose.' },
      { en: 'Deploy Gateway Load Balancer inline in front of the EC2 web servers using GENEVE on UDP port 6081.', id: 'Deploy Gateway Load Balancer secara inline di depan server web EC2 memakai GENEVE di UDP port 6081.' },
      { en: 'Enable Amazon CloudFront Real-Time Logs and forward them to an Amazon S3 bucket for IDS scanning.', id: 'Aktifkan Amazon CloudFront Real-Time Logs lalu kirim ke bucket Amazon S3 untuk pemindaian IDS.' },
      { en: 'Configure VPC Traffic Mirroring on the Nitro EC2 ENIs to copy packets encapsulated in VXLAN (UDP port 4789) to an NLB, GWLB Endpoint, or ENI fronting the IDS cluster.', id: 'Konfigurasikan VPC Traffic Mirroring pada ENI EC2 Nitro untuk menyalin paket dalam enkapsulasi VXLAN (UDP port 4789) menuju target NLB, GWLB Endpoint, atau ENI di depan cluster IDS.' }
    ],
    answer: 3,
    why: {
      en: 'VPC Traffic Mirroring copies full packet payloads out-of-band from Nitro-based EC2 ENIs, encapsulates them in VXLAN (UDP port 4789), and delivers them to a Traffic Mirror Target (ENI, NLB, or GWLB Endpoint) without adding inline latency or risk to production traffic.',
      id: 'VPC Traffic Mirroring menyalin payload paket penuh secara out-of-band dari ENI EC2 berbasis Nitro, membungkusnya dengan VXLAN (UDP port 4789), dan mengirimnya ke target ENI, NLB, atau GWLB Endpoint tanpa menambah latensi inline ke produksi.'
    },
    wrong: [
      { en: 'VPC Flow Logs capture IP flow metadata only—they never capture packet payloads.', id: 'VPC Flow Logs hanya menangkap metadata aliran IP, tidak pernah menangkap isi payload paket.' },
      { en: 'GWLB is an inline inspection architecture, whereas the requirement explicitly asks for out-of-band mirroring.', id: 'GWLB adalah arsitektur inspeksi inline, sedangkan kebutuhan soal jelas meminta mirroring out-of-band.' },
      { en: 'CloudFront Real-Time Logs only log HTTP edge access metadata and stream to Kinesis Data Streams, not full VPC packet captures.', id: 'CloudFront Real-Time Logs hanya mencatat metadata akses HTTP di edge ke Kinesis Data Streams, bukan tangkapan paket penuh VPC.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['full Layer 7 packet payload capture', 'butuh isi payload paket (pcap/DPI)', 'VPC Traffic Mirroring'],
      ['Nitro-based EC2', 'syarat sumber Traffic Mirroring', 'ENI instance Nitro'],
      ['out-of-band', 'salinan paralel tanpa inline', 'VXLAN UDP 4789 → ENI / NLB / GWLB Endpoint']
    ],
    tip: {
      en: 'Out-of-band full packet capture → VPC Traffic Mirroring (Nitro ENI, VXLAN UDP 4789, target = ENI / NLB / GWLBE).',
      id: 'Tangkap paket penuh out-of-band → VPC Traffic Mirroring (Nitro ENI, VXLAN UDP 4789, target = ENI / NLB / GWLBE).'
    }
  },
  {
    id: 'ans-d1-25',
    domain: 1,
    task: '1.4',
    q: {
      en: 'A global enterprise operates 4 Transit Gateways across 4 Regions, 8 Direct Connect connections, and 40 branch SD-WAN sites. Operations engineers lack a single visual topology map showing global link status, BGP change events, and a built-in tool to test Transit Gateway routing paths before pushing changes. Which AWS service should be included in the monitoring design?',
      id: 'Sebuah perusahaan global mengoperasikan 4 Transit Gateway di 4 Region, 8 koneksi Direct Connect, dan 40 cabang SD-WAN. Engineer operasional tidak punya peta topologi visual tunggal yang menampilkan status link global, event perubahan BGP, dan alat uji jalur routing Transit Gateway sebelum perubahan diterapkan. Layanan AWS mana yang harus dimasukkan ke desain monitoring?'
    },
    options: [
      { en: 'AWS Transit Gateway Network Manager (including Topology Tree/Map, Events, Metrics, and Route Analyzer).', id: 'AWS Transit Gateway Network Manager (termasuk peta topologi, event, metrik, dan Route Analyzer).' },
      { en: 'AWS X-Ray Service Map integrated with Amazon Route 53 Health Checks.', id: 'AWS X-Ray Service Map yang diintegrasikan dengan Amazon Route 53 Health Checks.' },
      { en: 'VPC Traffic Mirroring sending mirrored VXLAN packets from every Transit Gateway to CloudWatch Logs.', id: 'VPC Traffic Mirroring yang mengirim salinan paket VXLAN dari setiap Transit Gateway ke CloudWatch Logs.' },
      { en: 'AWS Trusted Advisor combined with CloudFront Standard Logs.', id: 'AWS Trusted Advisor yang dipadukan dengan CloudFront Standard Logs.' }
    ],
    answer: 0,
    why: {
      en: 'AWS Transit Gateway Network Manager provides a centralized global network view of Transit Gateways, VPNs, Direct Connect links, and SD-WAN sites, emits operational/BGP state events to EventBridge/CloudWatch, and includes Route Analyzer to validate TGW route paths.',
      id: 'AWS Transit Gateway Network Manager memberikan visibilitas topologi global terpusat untuk Transit Gateway, VPN, Direct Connect, dan cabang SD-WAN, mengirim event status/BGP, serta menyertakan Route Analyzer untuk menguji jalur rute TGW.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'AWS X-Ray traces application-level HTTP/microservice calls, not global TGW/DX/SD-WAN network topologies.', id: 'AWS X-Ray melacak panggilan aplikasi/microservice, bukan topologi jaringan global TGW/DX/SD-WAN.' },
      { en: 'VPC Traffic Mirroring operates on Nitro EC2 ENIs (not Transit Gateways) and does not deliver packets to CloudWatch Logs.', id: 'VPC Traffic Mirroring bekerja di ENI EC2 Nitro (bukan TGW) dan tidak mengirim paket ke CloudWatch Logs.' },
      { en: 'Trusted Advisor checks account best practices and quotas, not live global BGP/SD-WAN topologies.', id: 'Trusted Advisor memeriksa best practice dan kuota akun, bukan topologi BGP/SD-WAN global.' }
    ],
    keywords: [
      ['single visual topology map', 'peta topologi global TGW/DX/VPN/SD-WAN', 'AWS Transit Gateway Network Manager'],
      ['test Transit Gateway routing paths', 'uji tabel rute & jalur di TGW', 'Route Analyzer di TGW Network Manager']
    ],
    tip: {
      en: 'Global TGW + DX + VPN + SD-WAN visibility & TGW route testing → AWS Transit Gateway Network Manager (+ Route Analyzer).',
      id: 'Visibilitas global TGW + DX + VPN + SD-WAN & uji rute TGW → AWS Transit Gateway Network Manager (+ Route Analyzer).'
    }
  },
  {
    id: 'ans-d1-26',
    domain: 1,
    task: '1.4',
    q: {
      en: 'An operations team wants to establish a network performance baseline on latency-sensitive EC2 Linux workloads to detect micro-burst packet drops caused by exceeding EC2 instance network bandwidth, PPS, or conntrack limits before users report issues. Which monitoring approach gives direct visibility into these ENA driver-level drops?',
      id: 'Sebuah tim operasional ingin menetapkan baseline performa jaringan pada workload Linux EC2 yang sensitif latensi guna mendeteksi drop paket micro-burst akibat melampaui batas bandwidth jaringan, PPS, atau conntrack instance EC2 sebelum pengguna melapor. Pendekatan monitoring mana yang memberi visibilitas langsung ke drop level driver ENA ini?'
    },
    options: [
      { en: 'Inspect AWS CloudTrail Insights for EC2 network throttling API errors.', id: 'Periksa AWS CloudTrail Insights untuk mencari error API throttling jaringan EC2.' },
      { en: 'Install and configure the Amazon CloudWatch Agent on the EC2 instances to collect ENA ethtool metrics (such as bw_in_allowance_exceeded, pps_allowance_exceeded, and conntrack_allowance_exceeded) and create baseline dashboards and alarms.', id: 'Pasang dan konfigurasikan Amazon CloudWatch Agent di instance EC2 untuk mengumpulkan metrik ENA ethtool (seperti bw_in_allowance_exceeded, pps_allowance_exceeded, dan conntrack_allowance_exceeded) lalu buat dashboard baseline dan alarm.' },
      { en: 'Rely only on default EC2 NetworkIn and NetworkOut 5-minute CloudWatch metrics.', id: 'Andalkan hanya metrik default EC2 NetworkIn dan NetworkOut 5-menitan di CloudWatch.' },
      { en: 'Run VPC Reachability Analyzer every hour between the EC2 instances.', id: 'Jalankan VPC Reachability Analyzer setiap jam di antara instance EC2 tersebut.' }
    ],
    answer: 1,
    why: {
      en: 'Standard EC2 CloudWatch metrics (NetworkIn/NetworkOut) average over 1 or 5 minutes and hide sub-second micro-burst drops. The CloudWatch Agent collects Linux ENA ethtool driver counters (bw_in/out_allowance_exceeded, pps_allowance_exceeded, conntrack_allowance_exceeded) directly showing hardware allowance drops.',
      id: 'Metrik standar EC2 NetworkIn/NetworkOut dirata-rata per 1 atau 5 menit sehingga menyembunyikan drop micro-burst. CloudWatch Agent mengambil counter driver ENA ethtool Linux (bw/pps/conntrack allowance exceeded) yang langsung menunjukkan drop batas kapasitas jaringan EC2.'
    },
    wrong: [
      { en: 'CloudTrail records AWS control-plane API calls, not data-plane packet drops on EC2 network interfaces.', id: 'CloudTrail hanya mencatat panggilan API control-plane, bukan drop paket data-plane pada antarmuka jaringan EC2.' },
      { en: '', id: '' },
      { en: 'Default 5-minute EC2 NetworkIn/NetworkOut averages miss short micro-bursts and do not expose conntrack or PPS allowance drops.', id: 'Rata-rata 5 menit NetworkIn/NetworkOut melewatkan micro-burst singkat dan tidak menampilkan drop conntrack atau PPS.' },
      { en: 'VPC Reachability Analyzer checks static configuration paths (SG/NACL/routes) and cannot measure live packet drops or performance baselines.', id: 'VPC Reachability Analyzer hanya mengecek jalur konfigurasi statis, tidak mengukur drop paket live atau baseline performa.' }
    ],
    keywords: [
      ['micro-burst packet drops', 'drop paket akibat batas bandwidth/PPS/conntrack EC2', 'CloudWatch Agent + metrik ENA ethtool'],
      ['ENA driver-level drops', 'metrik driver jaringan di dalam OS', 'bw/pps/conntrack_allowance_exceeded']
    ],
    tip: {
      en: 'Detect EC2 network micro-burst / PPS / conntrack drops → CloudWatch Agent collecting ENA ethtool allowance_exceeded metrics.',
      id: 'Deteksi drop micro-burst / PPS / conntrack EC2 → CloudWatch Agent kumpulkan metrik ENA ethtool allowance_exceeded.'
    }
  },
  {
    id: 'ans-d1-27',
    domain: 1,
    task: '1.4',
    q: {
      en: 'A security architect must validate that newly proposed VPC route tables, Security Groups, NACLs, and Transit Gateway attachments strictly allow application subnets to reach a database subnet while blocking direct internet access—without sending any live test packets across the production network. Which AWS tool is purpose-built for this?',
      id: 'Seorang arsitek keamanan harus memvalidasi bahwa rancangan route table VPC, Security Groups, NACL, dan attachment Transit Gateway benar-benar mengizinkan subnet aplikasi mengakses subnet database sekaligus memblokir akses internet langsung—tanpa mengirim paket uji live ke jaringan produksi. Alat AWS mana yang dirancang khusus untuk ini?'
    },
    options: [
      { en: 'VPC Traffic Mirroring.', id: 'VPC Traffic Mirroring.' },
      { en: 'AWS Direct Connect BFD.', id: 'AWS Direct Connect BFD.' },
      { en: 'VPC Reachability Analyzer.', id: 'VPC Reachability Analyzer.' },
      { en: 'Amazon CloudFront Origin Shield.', id: 'Amazon CloudFront Origin Shield.' }
    ],
    answer: 2,
    why: {
      en: 'VPC Reachability Analyzer performs static configuration analysis across route tables, Security Groups, NACLs, peering, Transit Gateways, and GWLB endpoints without injecting any live data-plane packets, reporting either the exact hop-by-hop reachable path or the specific blocking component.',
      id: 'VPC Reachability Analyzer menganalisis konfigurasi jaringan secara statis (route table, SG, NACL, peering, TGW, GWLBE) tanpa mengirim paket live sama sekali, lalu melaporkan jalur hop-by-hop lengkap atau komponen persis yang memblokir.'
    },
    wrong: [
      { en: 'VPC Traffic Mirroring copies live production packets to an analyzer target rather than statically evaluating configuration paths.', id: 'VPC Traffic Mirroring menyalin paket produksi yang sedang berjalan, bukan menganalisis konfigurasi secara statis.' },
      { en: 'BFD is a fast-failover liveness protocol on Direct Connect links, not a VPC path verification tool.', id: 'BFD adalah protokol deteksi kegagalan link cepat pada Direct Connect, bukan alat analisis jalur VPC.' },
      { en: '', id: '' },
      { en: 'Origin Shield is a CloudFront caching layer unrelated to VPC reachability verification.', id: 'Origin Shield adalah lapisan caching CloudFront dan tidak terkait dengan verifikasi jalur VPC.' }
    ],
    keywords: [
      ['without sending any live test packets', 'analisis jalur statis tanpa paket live', 'VPC Reachability Analyzer'],
      ['VPC route tables, Security Groups, NACLs, and Transit Gateway', 'evaluasi konfigurasi hop-by-hop', 'VPC Reachability Analyzer']
    ],
    tip: {
      en: 'Static hop-by-hop path check without sending live packets → VPC Reachability Analyzer.',
      id: 'Cek jalur hop-by-hop statis tanpa kirim paket live → VPC Reachability Analyzer.'
    }
  },
  {
    id: 'ans-d1-28',
    domain: 1,
    task: '1.5',
    q: {
      en: 'An enterprise connects its on-premises data center to an AWS Direct Connect Gateway over two 10 Gbps Dedicated Direct Connect connections (DX-Primary in Location A and DX-Backup in Location B), both advertising the exact same on-premises prefix 10.50.0.0/16 via Private VIFs. The network architect must ensure AWS sends all return traffic (AWS → on-premises) over DX-Primary unless DX-Primary fails. Which BGP configuration achieves this deterministically?',
      id: 'Sebuah perusahaan menyambungkan data center on-premises ke AWS Direct Connect Gateway lewat dua koneksi Dedicated Direct Connect 10 Gbps (DX-Primary di Lokasi A dan DX-Backup di Lokasi B), keduanya mengiklankan prefix on-premises yang sama persis 10.50.0.0/16 melalui Private VIF. Arsitek jaringan harus memastikan AWS mengirim semua trafik balik (AWS → on-premises) lewat DX-Primary kecuali DX-Primary gagal. Konfigurasi BGP mana yang paling deterministik?'
    },
    options: [
      { en: 'Tag 10.50.0.0/16 with BGP community 7224:9300 on DX-Primary and 7224:9100 on DX-Backup.', id: 'Tandai 10.50.0.0/16 dengan BGP community 7224:9300 di DX-Primary dan 7224:9100 di DX-Backup.' },
      { en: 'Advertise 10.50.0.0/16 with a longer AS_PATH on DX-Primary than on DX-Backup.', id: 'Iklankan 10.50.0.0/16 dengan AS_PATH lebih panjang di DX-Primary dibanding DX-Backup.' },
      { en: 'Combine DX-Primary (Location A) and DX-Backup (Location B) into a single Direct Connect LAG.', id: 'Gabungkan DX-Primary (Lokasi A) dan DX-Backup (Lokasi B) ke dalam satu Direct Connect LAG.' },
      { en: 'Tag 10.50.0.0/16 with BGP local preference community 7224:7300 (high) on DX-Primary and 7224:7100 (low) on DX-Backup.', id: 'Tandai 10.50.0.0/16 dengan BGP local preference community 7224:7300 (high) di DX-Primary dan 7224:7100 (low) di DX-Backup.' }
    ],
    answer: 3,
    why: {
      en: 'AWS Direct Connect evaluates BGP Local Preference communities before AS_PATH length for AWS → on-premises routing on Private/Transit VIFs: 7224:7300 (high) > 7224:7200 (medium) > 7224:7100 (low). Setting 7224:7300 on DX-Primary and 7224:7100 on DX-Backup guarantees active/passive steering.',
      id: 'AWS Direct Connect mengevaluasi BGP Local Preference communities sebelum panjang AS_PATH untuk arah AWS → on-premises pada Private/Transit VIF: 7224:7300 (high) > 7224:7200 (medium) > 7224:7100 (low). Memasang 7224:7300 di DX-Primary dan 7224:7100 di DX-Backup menjamin active/passive yang deterministik.'
    },
    wrong: [
      { en: '7224:9100/9200/9300 are Public VIF scope communities (local Region/continent/global), not local preference communities for Private VIFs.', id: '7224:9100/9200/9300 adalah scope community khusus Public VIF (local Region/benua/global), bukan local preference untuk Private VIF.' },
      { en: 'A longer AS_PATH makes a route LESS preferred, which would steer traffic to DX-Backup instead of DX-Primary.', id: 'AS_PATH yang lebih panjang justru membuat rute KURANG disukai, sehingga trafik malah lari ke DX-Backup.' },
      { en: 'A Direct Connect LAG requires all Dedicated ports to be on the exact same AWS Direct Connect device at the same location—it cannot span Location A and Location B.', id: 'Direct Connect LAG mewajibkan semua port Dedicated berada di perangkat DX dan lokasi yang sama, tidak bisa lintas Lokasi A dan B.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['AWS → on-premises', 'memengaruhi jalur keluar dari AWS ke on-prem', 'BGP Local Preference community'],
      ['exact same on-premises prefix', 'prefix sama persis untuk active/passive DX', '7224:7300 (high) > 7224:7200 (med) > 7224:7100 (low)']
    ],
    tip: {
      en: 'DX AWS→on-prem preference: 7224:7300 High > 7224:7200 Med > 7224:7100 Low (evaluated before AS_PATH!).',
      id: 'Preferensi DX AWS→on-prem: 7224:7300 High > 7224:7200 Med > 7224:7100 Low (dievaluasi sebelum AS_PATH!).'
    }
  },
  {
    id: 'ans-d1-29',
    domain: 1,
    task: '1.5',
    q: {
      en: 'A European organization connects to AWS over a Direct Connect Public VIF in Frankfurt (eu-central-1) to access Amazon S3 and DynamoDB in Europe. However, its on-premises edge router is overwhelmed by receiving thousands of global AWS public prefixes from North America and Asia. Which BGP community tag should the organization apply when advertising its public prefixes on the Public VIF?',
      id: 'Sebuah organisasi Eropa terhubung ke AWS lewat Direct Connect Public VIF di Frankfurt (eu-central-1) untuk mengakses Amazon S3 dan DynamoDB di Eropa. Namun, router edge on-premises kewalahan menerima ribuan prefix publik global AWS dari Amerika Utara dan Asia. Tag BGP community mana yang harus diterapkan saat mengiklankan prefix publiknya di Public VIF?'
    },
    options: [
      { en: 'Apply BGP scope community 7224:9200 (continent) to receive European Region prefixes only, or 7224:9100 (local Region) if only eu-central-1 is needed.', id: 'Terapkan BGP scope community 7224:9200 (benua) untuk menerima prefix Region Eropa saja, atau 7224:9100 (local Region) jika hanya butuh eu-central-1.' },
      { en: 'Apply BGP community 7224:7100 on the Public VIF so AWS stops sending non-European routes.', id: 'Terapkan BGP community 7224:7100 pada Public VIF agar AWS berhenti mengirim rute di luar Eropa.' },
      { en: 'Apply BGP scope community 7224:9300 to restrict AWS route advertisements to the local Frankfurt Region.', id: 'Terapkan BGP scope community 7224:9300 untuk membatasi iklan rute AWS hanya ke Region lokal Frankfurt.' },
      { en: 'Switch from a Public VIF to a Private VIF pointing to a Direct Connect Gateway to directly reach public S3 endpoints.', id: 'Ganti Public VIF menjadi Private VIF menuju Direct Connect Gateway untuk langsung mengakses endpoint publik S3.' }
    ],
    answer: 0,
    why: {
      en: 'Direct Connect Public VIF scope communities control how far AWS advertises your public routes and which AWS public routes you receive: 7224:9100 = local AWS Region only, 7224:9200 = all AWS Regions on the same continent, and 7224:9300 = global (all public AWS Regions).',
      id: 'BGP scope communities pada Direct Connect Public VIF mengatur cakupan rute publik AWS: 7224:9100 = local Region saja, 7224:9200 = seluruh Region di benua yang sama (Eropa), dan 7224:9300 = global.'
    },
    wrong: [
      { en: '', id: '' },
      { en: '7224:7100 is a local preference community for Private/Transit VIFs, not a Public VIF geographic scope community.', id: '7224:7100 adalah community local preference untuk Private/Transit VIF, bukan scope geografis Public VIF.' },
      { en: '7224:9300 selects GLOBAL scope (all public AWS Regions worldwide), which is the opposite of restricting to Europe.', id: '7224:9300 memilih cakupan GLOBAL (semua Region AWS sedunia), justru kebalikan dari membatasi ke Eropa.' },
      { en: 'A Private VIF connects to private VPC CIDRs (VGW/DXGW) and does not advertise AWS public S3/DynamoDB endpoints directly without an Interface Endpoint.', id: 'Private VIF terhubung ke CIDR privat VPC (VGW/DXGW) dan tidak mengiklankan endpoint publik S3/DynamoDB tanpa Interface Endpoint.' }
    ],
    keywords: [
      ['Direct Connect Public VIF', 'kendali cakupan prefix publik AWS', 'BGP scope communities 7224:9100/9200/9300'],
      ['in Europe', 'hanya Region satu benua atau lokal', '7224:9200 (continent) / 7224:9100 (local Region)']
    ],
    tip: {
      en: 'Public VIF BGP scope communities: 7224:9100 = local Region · 7224:9200 = continent · 7224:9300 = global.',
      id: 'BGP scope community Public VIF: 7224:9100 = local Region · 7224:9200 = benua · 7224:9300 = global.'
    }
  },
  {
    id: 'ans-d1-30',
    domain: 1,
    task: '1.5',
    q: {
      en: 'A company needs 3.5 Gbps of encrypted IPsec throughput over the internet from its headquarters to multiple VPCs in us-east-1 while minimizing jitter across congested ISP hops. The company does not have Direct Connect yet. Which AWS VPN architecture satisfies both the throughput and jitter requirements?',
      id: 'Sebuah perusahaan membutuhkan throughput IPsec terenkripsi sebesar 3,5 Gbps lewat internet dari kantor pusat ke beberapa VPC di us-east-1 sekaligus menekan jitter di hop ISP yang padat. Perusahaan belum memiliki Direct Connect. Arsitektur AWS VPN mana yang memenuhi kebutuhan throughput dan jitter tersebut?'
    },
    options: [
      { en: 'Attach multiple Site-to-Site VPN connections to a Virtual Private Gateway (VGW) with ECMP and Accelerated VPN enabled.', id: 'Pasang beberapa koneksi Site-to-Site VPN ke Virtual Private Gateway (VGW) dengan ECMP dan Accelerated VPN aktif.' },
      { en: 'Attach multiple Site-to-Site VPN connections to an AWS Transit Gateway with BGP dynamic routing, VPN ECMP support enabled (aggregating tunnels beyond ~1.25 Gbps each), and Accelerated Site-to-Site VPN enabled.', id: 'Pasang beberapa koneksi Site-to-Site VPN ke AWS Transit Gateway dengan routing dinamis BGP, VPN ECMP aktif (menggabungkan tunnel melampaui ~1,25 Gbps per tunnel), serta Accelerated Site-to-Site VPN aktif.' },
      { en: 'Deploy a single Site-to-Site VPN connection on a Transit Gateway and raise the tunnel MTU to 8500 bytes to triple throughput.', id: 'Deploy satu koneksi Site-to-Site VPN di Transit Gateway lalu naikkan MTU tunnel menjadi 8500 byte untuk melipatgandakan throughput.' },
      { en: 'Use AWS Client VPN with 4 OpenVPN endpoints connected in a Link Aggregation Group (LAG).', id: 'Gunakan AWS Client VPN dengan 4 endpoint OpenVPN yang digabung dalam Link Aggregation Group (LAG).' }
    ],
    answer: 1,
    why: {
      en: 'Each Site-to-Site VPN tunnel supports up to roughly 1.25 Gbps. Both VPN ECMP (to aggregate multiple tunnels past 1.25 Gbps) and Accelerated Site-to-Site VPN (which uses AWS Global Accelerator to minimize internet jitter) are supported ONLY on AWS Transit Gateway, not on a VGW.',
      id: 'Tiap tunnel Site-to-Site VPN mendukung hingga sekitar 1,25 Gbps. Baik VPN ECMP (untuk menggabungkan banyak tunnel melampaui 1,25 Gbps) maupun Accelerated Site-to-Site VPN (memakai Global Accelerator untuk menekan jitter internet) HANYA didukung di AWS Transit Gateway, bukan di VGW.'
    },
    wrong: [
      { en: 'Virtual Private Gateway (VGW) does NOT support ECMP across tunnels and does NOT support Accelerated Site-to-Site VPN.', id: 'Virtual Private Gateway (VGW) TIDAK mendukung ECMP antar tunnel dan TIDAK mendukung Accelerated Site-to-Site VPN.' },
      { en: '', id: '' },
      { en: 'Site-to-Site VPN MTU is 1446 bytes (MSS 1406) due to IPsec overhead and cannot use 8500-byte jumbo frames.', id: 'MTU Site-to-Site VPN adalah 1446 byte (MSS 1406) akibat overhead IPsec dan tidak mendukung jumbo frames 8500.' },
      { en: 'AWS Client VPN is for individual remote users, and LAG is a Direct Connect Layer 2 feature.', id: 'AWS Client VPN ditujukan untuk user remote perorangan, dan LAG adalah fitur Layer 2 Direct Connect.' }
    ],
    keywords: [
      ['3.5 Gbps of encrypted IPsec throughput', 'agregasi VPN melampaui 1,25 Gbps/tunnel', 'VPN ECMP (khusus Transit Gateway)'],
      ['minimizing jitter across congested ISP hops', 'kurangi jitter internet untuk VPN', 'Accelerated Site-to-Site VPN (khusus TGW)']
    ],
    tip: {
      en: 'VPN ECMP (>1.25 Gbps) and Accelerated VPN are BOTH Transit Gateway-only (never VGW)!',
      id: 'VPN ECMP (>1,25 Gbps) dan Accelerated VPN KEDUANYA hanya ada di Transit Gateway (bukan VGW)!'
    }
  },
  {
    id: 'ans-d1-31',
    domain: 1,
    task: '1.5',
    q: {
      en: 'A global logistics enterprise has branch offices in New York and Tokyo connected to AWS via separate AWS Direct Connect connections attached to the same Direct Connect Gateway. The company wants New York and Tokyo offices to communicate directly with each other over the AWS global backbone without routing through VPCs, while also keeping VPC-to-VPC traffic isolated. Which Direct Connect capability enables this?',
      id: 'Sebuah perusahaan logistik global memiliki kantor cabang di New York dan Tokyo yang masing-masing terhubung ke AWS lewat koneksi Direct Connect ke Direct Connect Gateway yang sama. Perusahaan ingin kantor New York dan Tokyo saling berkomunikasi langsung lewat backbone global AWS tanpa melewati VPC, sambil tetap memisahkan trafik antar-VPC. Fitur Direct Connect mana yang memungkinkan ini?'
    },
    options: [
      { en: 'Direct Connect Gateway natively routes both VPC-to-VPC and site-to-site traffic by default without extra configuration.', id: 'Direct Connect Gateway secara bawaan langsung merutekan trafik VPC-to-VPC maupun site-to-site tanpa konfigurasi tambahan.' },
      { en: 'Configure a Direct Connect LAG spanning New York and Tokyo colocation facilities.', id: 'Konfigurasikan Direct Connect LAG yang membentang antara fasilitas colocation New York dan Tokyo.' },
      { en: 'Enable AWS Direct Connect SiteLink on the Virtual Interfaces attached to the Direct Connect Gateway to allow direct site-to-site routing over the AWS backbone; DX Gateway still does not provide VPC-to-VPC transit.', id: 'Aktifkan AWS Direct Connect SiteLink pada Virtual Interfaces yang terpasang ke Direct Connect Gateway untuk routing site-to-site langsung lewat backbone AWS; DX Gateway tetap tidak menyediakan transit VPC-to-VPC.' },
      { en: 'Attach a VPC Peering connection directly between the New York Private VIF and the Tokyo Private VIF.', id: 'Pasang koneksi VPC Peering langsung antara Private VIF New York dan Private VIF Tokyo.' }
    ],
    answer: 2,
    why: {
      en: 'By default, a Direct Connect Gateway is global but provides neither VPC-to-VPC nor site-to-site transit. Enabling AWS Direct Connect SiteLink specifically enables shortest-path site-to-site routing between Direct Connect locations across the AWS global backbone while VPC-to-VPC remains non-transitive through DXGW.',
      id: 'Secara default, Direct Connect Gateway bersifat global namun tidak menyediakan transit VPC↔VPC maupun site↔site. Mengaktifkan AWS Direct Connect SiteLink membuka routing site-to-site langsung antar lokasi DX lewat backbone AWS sementara VPC↔VPC tetap tidak transitif lewat DXGW.'
    },
    wrong: [
      { en: 'Direct Connect Gateway does NOT route VPC-to-VPC traffic, and site-to-site routing requires explicitly enabling SiteLink.', id: 'Direct Connect Gateway TIDAK merutekan VPC-to-VPC, dan routing site-to-site mewajibkan fitur SiteLink diaktifkan.' },
      { en: 'A LAG can only bundle Dedicated ports on the exact same DX device in the same location, never across continents.', id: 'LAG hanya bisa menggabungkan port Dedicated pada perangkat dan lokasi DX yang sama, tidak bisa lintas benua.' },
      { en: '', id: '' },
      { en: 'VPC Peering connects two VPCs, not Direct Connect Virtual Interfaces.', id: 'VPC Peering hanya menyambungkan dua VPC, bukan Virtual Interface Direct Connect.' }
    ],
    keywords: [
      ['New York and Tokyo offices to communicate directly', 'routing site-to-site antar lokasi on-prem via DX', 'AWS Direct Connect SiteLink'],
      ['keeping VPC-to-VPC traffic isolated', 'DXGW tidak transitif antar-VPC', 'DXGW tidak memberikan VPC↔VPC transit']
    ],
    tip: {
      en: 'DX Gateway is global, NEVER provides VPC↔VPC transit, and only provides site↔site transit when SiteLink is enabled.',
      id: 'DX Gateway global, TIDAK pernah menyediakan transit VPC↔VPC, dan hanya menyediakan site↔site jika SiteLink aktif.'
    }
  },
  {
    id: 'ans-d1-32',
    domain: 1,
    task: '1.5',
    q: {
      en: 'A retail enterprise runs an SD-WAN overlay across 150 stores and deploys virtual SD-WAN hub appliances inside an AWS VPC. Previously, the appliances connected to AWS Transit Gateway using IPsec VPN attachments, which capped throughput at ~1.25 Gbps per tunnel and consumed heavy CPU on the appliances. How can the architect integrate the SD-WAN appliances natively with Transit Gateway for much higher throughput and dynamic routing?',
      id: 'Sebuah perusahaan ritel menjalankan overlay SD-WAN di 150 toko dan memasang appliance hub SD-WAN virtual di dalam VPC AWS. Sebelumnya appliance terhubung ke AWS Transit Gateway memakai IPsec VPN attachment yang mentok di ~1,25 Gbps per tunnel dan boros CPU. Bagaimana arsitek mengintegrasikan appliance SD-WAN secara native ke Transit Gateway untuk throughput jauh lebih tinggi dan routing dinamis?'
    },
    options: [
      { en: 'Create a Direct Connect Hosted VIF directly from the SD-WAN EC2 instances to the Transit Gateway.', id: 'Buat Direct Connect Hosted VIF langsung dari instance EC2 SD-WAN menuju Transit Gateway.' },
      { en: 'Replace the Transit Gateway with full-mesh VPC Peering between all 150 retail stores and the AWS VPCs.', id: 'Ganti Transit Gateway dengan full-mesh VPC Peering antara 150 toko ritel dan VPC AWS.' },
      { en: 'Enable AWS PrivateLink between the SD-WAN appliance ENIs and the Transit Gateway route table.', id: 'Aktifkan AWS PrivateLink antara ENI appliance SD-WAN dan route table Transit Gateway.' },
      { en: 'Use AWS Transit Gateway Connect with a VPC transport attachment and Connect peers running GRE tunnels with dynamic BGP routing.', id: 'Gunakan AWS Transit Gateway Connect dengan VPC transport attachment dan Connect peers memakai tunnel GRE serta routing BGP dinamis.' }
    ],
    answer: 3,
    why: {
      en: 'AWS Transit Gateway Connect provides native SD-WAN integration over a VPC (or Direct Connect) transport attachment using lightweight Generic Routing Encapsulation (GRE) tunnels and dynamic BGP routing, eliminating IPsec tunnel overhead inside the VPC and delivering much higher per-tunnel throughput.',
      id: 'AWS Transit Gateway Connect menyediakan integrasi native SD-WAN melalui transport attachment VPC (atau Direct Connect) memakai tunnel GRE yang ringan dan routing BGP dinamis, menghilangkan bottleneck IPsec di dalam VPC serta memberi throughput jauh lebih tinggi.'
    },
    wrong: [
      { en: 'Direct Connect Hosted VIFs are provisioned from physical colocation facilities by DX partners, not from EC2 instances inside a VPC.', id: 'Direct Connect Hosted VIF dibuat dari fasilitas colocation oleh partner DX, bukan dari instance EC2 di dalam VPC.' },
      { en: 'VPC Peering only connects AWS VPCs, not on-premises retail stores.', id: 'VPC Peering hanya menghubungkan VPC AWS, bukan toko fisik on-premises.' },
      { en: 'AWS PrivateLink exposes specific NLB/GWLB services one-way and does not carry dynamic BGP SD-WAN routing.', id: 'AWS PrivateLink hanya mengekspos layanan NLB/GWLB satu arah dan tidak membawa routing BGP SD-WAN.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['SD-WAN hub appliances', 'integrasi appliance SD-WAN ke TGW', 'AWS Transit Gateway Connect'],
      ['higher throughput and dynamic routing', 'pengganti IPsec VPN di dalam VPC', 'Tunnel GRE + BGP dinamis']
    ],
    tip: {
      en: 'Native SD-WAN integration on Transit Gateway (no 1.25 Gbps IPsec cap) → Transit Gateway Connect (GRE + BGP).',
      id: 'Integrasi native SD-WAN ke Transit Gateway (tanpa batas IPsec 1,25 Gbps) → Transit Gateway Connect (GRE + BGP).'
    }
  },
  {
    id: 'ans-d1-33',
    domain: 1,
    task: '1.5',
    q: {
      en: 'A mission-critical payment processor is designing AWS Direct Connect connectivity for a workload that cannot tolerate the outage of an entire Direct Connect colocation facility OR a single AWS Direct Connect router/device. Which Direct Connect resiliency model meets this strict SLA?',
      id: 'Sebuah pemroses pembayaran mission-critical merancang konektivitas AWS Direct Connect untuk workload yang tidak boleh tumbang jika seluruh fasilitas colocation Direct Connect mati ATAU jika satu perangkat router AWS Direct Connect gagal. Model resiliency Direct Connect mana yang memenuhi SLA ketat ini?'
    },
    options: [
      { en: 'Maximum Resiliency: four Direct Connect connections distributed across at least two Direct Connect locations, terminating on two separate AWS devices at each location (with BFD enabled for fast failover).', id: 'Maximum Resiliency: empat koneksi Direct Connect tersebar di minimal dua lokasi Direct Connect, masing-masing berakhir di dua perangkat AWS berbeda di tiap lokasi (dengan BFD aktif untuk failover cepat).' },
      { en: 'High Resiliency: two Direct Connect connections at two separate locations terminating on one device per location.', id: 'High Resiliency: dua koneksi Direct Connect di dua lokasi terpisah yang masing-masing berakhir di satu perangkat per lokasi.' },
      { en: 'A single 4-port LAG on one Dedicated Direct Connect device at the nearest colocation facility.', id: 'Satu LAG 4-port pada satu perangkat Dedicated Direct Connect di fasilitas colocation terdekat.' },
      { en: 'Development and Test Resiliency: two connections terminating on separate devices inside the same Direct Connect location.', id: 'Development and Test Resiliency: dua koneksi yang berakhir di perangkat terpisah di dalam satu lokasi Direct Connect yang sama.' }
    ],
    answer: 0,
    why: {
      en: 'AWS Direct Connect Maximum Resiliency uses 4 connections across at least 2 DX locations with 2 separate devices per location, protecting against both a full location failure AND a single device/connectivity failure simultaneously (satisfying the highest DX SLA).',
      id: 'Direct Connect Maximum Resiliency memakai 4 koneksi di minimal 2 lokasi DX dengan 2 perangkat berbeda per lokasi, melindungi dari kegagalan seluruh lokasi sekaligus kegagalan satu perangkat router (memenuhi SLA tertinggi).'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'High Resiliency (2 connections across 2 locations) protects against a single location/link outage, but leaves zero redundancy if one location fails and the remaining device drops.', id: 'High Resiliency (2 koneksi di 2 lokasi) melindungi 1 lokasi, namun tidak punya cadangan perangkat bila 1 lokasi sedang down.' },
      { en: 'A LAG resides on a single DX device at one location, creating a single point of failure for both device and location outages.', id: 'LAG berada di satu perangkat dan satu lokasi DX, sehingga menjadi single point of failure jika lokasi atau perangkat tumbang.' },
      { en: 'Terminating both connections in the same location leaves the workload completely exposed to a facility-wide outage.', id: 'Menaruh kedua koneksi di lokasi yang sama tidak melindungi dari gangguan seluruh fasilitas colocation.' }
    ],
    keywords: [
      ['mission-critical', 'ketahanan tertinggi Direct Connect', 'Maximum Resiliency (4 koneksi, ≥2 lokasi, 2 device/lokasi)'],
      ['entire Direct Connect colocation facility OR a single AWS Direct Connect router', 'tahan gagal lokasi DAN gagal perangkat', 'Maximum Resiliency + BFD']
    ],
    tip: {
      en: 'High Resiliency = 2 connections in 2 locations · Maximum Resiliency = 4 connections across ≥2 locations (2 devices per location).',
      id: 'High Resiliency = 2 koneksi di 2 lokasi · Maximum Resiliency = 4 koneksi di ≥2 lokasi (2 perangkat per lokasi).'
    }
  },
  {
    id: 'ans-d1-34',
    domain: 1,
    task: '1.5',
    q: {
      en: 'A company already has a 10 Gbps Dedicated Direct Connect connection on device DX-Dev1 in Location A and wants to expand to 20 Gbps using a Link Aggregation Group (LAG) to aggregate bandwidth on a single logical interface. Which new connection can be added to this LAG?',
      id: 'Sebuah perusahaan sudah memiliki koneksi Dedicated Direct Connect 10 Gbps di perangkat DX-Dev1 di Lokasi A dan ingin meningkatkan kapasitas menjadi 20 Gbps memakai Link Aggregation Group (LAG) pada satu antarmuka logis. Koneksi baru mana yang dapat digabungkan ke dalam LAG ini?'
    },
    options: [
      { en: 'A 10 Gbps Hosted connection from a Direct Connect Partner at Location A.', id: 'Koneksi Hosted 10 Gbps dari Direct Connect Partner di Lokasi A.' },
      { en: 'A 10 Gbps Dedicated connection provisioned on the exact same AWS Direct Connect device (DX-Dev1) at Location A.', id: 'Koneksi Dedicated 10 Gbps yang disediakan pada perangkat AWS Direct Connect yang persis sama (DX-Dev1) di Lokasi A.' },
      { en: 'A 1 Gbps Dedicated connection on device DX-Dev1 at Location A.', id: 'Koneksi Dedicated 1 Gbps di perangkat DX-Dev1 di Lokasi A.' },
      { en: 'A 10 Gbps Dedicated connection on a different device (DX-Dev2) at Location B for location diversity.', id: 'Koneksi Dedicated 10 Gbps di perangkat berbeda (DX-Dev2) di Lokasi B untuk keragaman lokasi.' }
    ],
    answer: 1,
    why: {
      en: 'AWS Direct Connect LAG rules are strict: all member connections must be Dedicated connections (never Hosted), must have the exact same port speed (e.g., all 10 Gbps), and must terminate on the exact same AWS Direct Connect endpoint device.',
      id: 'Aturan Direct Connect LAG sangat ketat: semua anggota harus berupa Dedicated connection (bukan Hosted), wajib memiliki kecepatan port yang sama persis (mis. sama-sama 10 Gbps), dan harus berada di perangkat AWS Direct Connect yang sama.'
    },
    wrong: [
      { en: 'Hosted connections cannot be added to a Direct Connect LAG.', id: 'Hosted connection tidak bisa digabungkan ke dalam Direct Connect LAG.' },
      { en: '', id: '' },
      { en: 'All ports in a LAG must share identical speed; mixing 10 Gbps and 1 Gbps is not permitted.', id: 'Semua port dalam LAG wajib berkecepatan sama; mencampur 10 Gbps dan 1 Gbps tidak diizinkan.' },
      { en: 'A LAG cannot span different DX devices or different colocation locations.', id: 'LAG tidak dapat membentang lintas perangkat DX atau lintas lokasi colocation.' }
    ],
    keywords: [
      ['Link Aggregation Group (LAG)', 'aturan syarat keanggotaan LAG Direct Connect', 'Kecepatan sama + semua Dedicated + perangkat DX yang sama'],
      ['10 Gbps Dedicated Direct Connect connection on device DX-Dev1', 'port awal 10 Gbps Dedicated di DX-Dev1', 'Harus 10 Gbps Dedicated di DX-Dev1 juga']
    ],
    tip: {
      en: 'DX LAG 3 rules: Same speed + All Dedicated + Same DX device.',
      id: '3 syarat DX LAG: Kecepatan sama + Semua Dedicated + Perangkat DX yang sama.'
    }
  },
  {
    id: 'ans-d1-35',
    domain: 1,
    task: '1.6',
    q: {
      en: 'Following an acquisition, Company A (VPC CIDR 10.20.0.0/16) needs to consume a private TCP billing API hosted on an internal NLB in Company B (VPC CIDR 10.20.0.0/16) in the same AWS Region. Neither company can re-IP its VPC right now, and Company B must never be able to initiate connections back into Company A VPC. Which connectivity pattern fits best?',
      id: 'Setelah akuisisi, Perusahaan A (CIDR VPC 10.20.0.0/16) perlu mengakses API billing TCP internal di balik NLB milik Perusahaan B (CIDR VPC 10.20.0.0/16) di Region AWS yang sama. Kedua perusahaan tidak bisa mengganti IP VPC saat ini, dan Perusahaan B tidak boleh bisa memulai koneksi balik ke VPC Perusahaan A. Pola konektivitas mana yang paling tepat?'
    },
    options: [
      { en: 'Establish a VPC Peering connection between Company A and Company B and add host-specific /32 routes.', id: 'Buat koneksi VPC Peering antara Perusahaan A dan Perusahaan B lalu tambahkan rute spesifik /32.' },
      { en: 'Attach both VPCs to an AWS Transit Gateway with separate route tables and propagate their CIDRs.', id: 'Pasang kedua VPC ke AWS Transit Gateway dengan route table terpisah lalu propagasikan CIDR keduanya.' },
      { en: 'Expose Company B NLB as an AWS PrivateLink VPC Endpoint Service and create an Interface VPC Endpoint inside Company A VPC.', id: 'Ekspos NLB Perusahaan B sebagai AWS PrivateLink VPC Endpoint Service lalu buat Interface VPC Endpoint di dalam VPC Perusahaan A.' },
      { en: 'Share Company B subnets with Company A using AWS RAM VPC Sharing.', id: 'Bagikan subnet Perusahaan B ke Perusahaan A memakai AWS RAM VPC Sharing.' }
    ],
    answer: 2,
    why: {
      en: 'AWS PrivateLink provides unidirectional (consumer-to-provider only) private connectivity to a specific NLB-backed service via an Interface VPC Endpoint, and works seamlessly even when consumer and provider VPCs have identical overlapping CIDRs.',
      id: 'AWS PrivateLink menyediakan konektivitas privat satu arah (hanya konsumen ke penyedia) menuju layanan di balik NLB lewat Interface VPC Endpoint, dan bekerja mulus meskipun CIDR kedua VPC identik/overlap.'
    },
    wrong: [
      { en: 'VPC Peering cannot be created between VPCs with overlapping CIDRs.', id: 'VPC Peering tidak dapat dibuat antara dua VPC dengan CIDR yang tumpang tindih (overlap).' },
      { en: 'Standard Transit Gateway routing cannot directly route overlapping 10.20.0.0/16 CIDRs without NAT translation, and exposes broader network-level reachability.', id: 'Routing standar Transit Gateway tidak bisa langsung merutekan CIDR 10.20.0.0/16 yang overlap tanpa NAT, serta membuka akses jaringan terlalu luas.' },
      { en: '', id: '' },
      { en: 'VPC Sharing puts new resources into a single shared VPC rather than connecting two existing VPCs with overlapping CIDRs.', id: 'VPC Sharing menempatkan resource baru ke dalam satu VPC bersama, bukan menyambungkan dua VPC lama yang CIDR-nya overlap.' }
    ],
    keywords: [
      ['10.20.0.0/16', 'CIDR VPC overlap identik', 'AWS PrivateLink aman untuk overlapping CIDRs'],
      ['never be able to initiate connections back', 'akses satu arah (unidirectional)', 'PrivateLink (NLB + Endpoint Service → Interface Endpoint)']
    ],
    tip: {
      en: 'Overlapping CIDRs + unidirectional private TCP service access → AWS PrivateLink.',
      id: 'CIDR overlap + akses layanan TCP privat satu arah → AWS PrivateLink.'
    }
  },
  {
    id: 'ans-d1-36',
    domain: 1,
    task: '1.6',
    q: {
      en: 'A multi-account organization uses AWS RAM VPC Sharing so a central Network account owns one large VPC (with shared subnets, NAT Gateways, and Transit Gateway attachments) while 15 application accounts deploy EC2 and RDS resources into those shared subnets. Which statement accurately describes permissions and boundaries in VPC Sharing?',
      id: 'Sebuah organisasi multi-akun memakai AWS RAM VPC Sharing sehingga akun Network pusat memiliki satu VPC besar (beserta shared subnets, NAT Gateways, dan TGW attachments) sementara 15 akun aplikasi men-deploy EC2 dan RDS ke subnet bersama tersebut. Pernyataan mana yang akurat tentang izin dan batasan di VPC Sharing?'
    },
    options: [
      { en: 'Participant accounts can modify the shared subnet route tables and NACLs to add custom static routes for their own workloads.', id: 'Akun Participant dapat memodifikasi route table dan NACL subnet bersama untuk menambah rute statis khusus workload mereka.' },
      { en: 'Participant accounts automatically have full IAM permissions to modify or terminate EC2 instances created by other participant accounts in the same subnet.', id: 'Akun Participant otomatis punya izin IAM penuh untuk mengubah atau menghentikan EC2 milik akun Participant lain di subnet yang sama.' },
      { en: 'Traffic between two participant accounts inside the same shared subnet incurs Transit Gateway per-GB data processing charges.', id: 'Trafik antar dua akun Participant di dalam subnet bersama yang sama dikenakan biaya pemrosesan per-GB Transit Gateway.' },
      { en: 'Participant accounts can launch and manage their own EC2/RDS/ALB resources and Security Groups in the shared subnets, but they cannot view or modify the owner subnets, route tables, NACLs, or gateways.', id: 'Akun Participant dapat meluncurkan dan mengelola EC2/RDS/ALB serta Security Groups milik mereka sendiri di subnet bersama, tetapi tidak dapat melihat atau mengubah subnet, route table, NACL, maupun gateway milik akun Owner.' }
    ],
    answer: 3,
    why: {
      en: 'In VPC Sharing (via AWS RAM), the VPC Owner retains exclusive control over subnets, route tables, NACLs, NAT Gateways, and TGW/IGW attachments. Participant accounts launch and manage only their own application resources and Security Groups inside the shared subnets—saving IPs and eliminating cross-VPC peering/TGW charges.',
      id: 'Pada VPC Sharing (lewat AWS RAM), akun Owner memegang kendali eksklusif atas subnet, route table, NACL, NAT Gateway, dan TGW/IGW. Akun Participant hanya membuat dan mengelola resource aplikasi & Security Group miliknya sendiri, tidak bisa mengubah subnet atau route table Owner.'
    },
    wrong: [
      { en: 'Participants can never modify the owner subnets, route tables, or NACLs.', id: 'Akun Participant tidak pernah bisa memodifikasi subnet, route table, atau NACL milik Owner.' },
      { en: 'Resource ownership and IAM isolation remain strictly per participant account; participants cannot control another account EC2 instances.', id: 'Kepemilikan resource dan isolasi IAM tetap terpisah ketat per akun Participant.' },
      { en: 'Same-VPC traffic stays inside the VPC (no TGW or peering hop), avoiding TGW per-GB processing charges.', id: 'Trafik di dalam satu VPC bersama tidak melewati TGW sehingga bebas biaya pemrosesan TGW.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['AWS RAM VPC Sharing', 'berbagi subnet lintas akun dari 1 Owner VPC', 'Participant tak bisa ubah subnet/route table Owner'],
      ['permissions and boundaries', 'pemisahan tanggung jawab jaringan vs aplikasi', 'Owner urus subnet/RT/NACL · Participant urus EC2/RDS/SG sendiri']
    ],
    tip: {
      en: 'VPC Sharing (RAM): saves IPs & TGW fees, and participants CANNOT modify the owner subnets or route tables.',
      id: 'VPC Sharing (RAM): hemat IP & biaya TGW, dan participant TIDAK bisa mengubah subnet atau route table milik owner.'
    }
  },
  {
    id: 'ans-d1-37',
    domain: 1,
    task: '1.6',
    q: {
      en: 'Two acquired business units have VPCs with overlapping IPv4 CIDRs (both 172.16.0.0/16) attached to an AWS Transit Gateway. Unlike a single-service PrivateLink scenario, servers in VPC-A must initiate arbitrary TCP/UDP connections (such as SSH, SFTP, and database replication) to servers in VPC-B using non-overlapping translated IP addresses. Which architecture resolves this IP overlap?',
      id: 'Dua unit bisnis hasil akuisisi memiliki VPC dengan CIDR IPv4 overlap (keduanya 172.16.0.0/16) yang terpasang ke AWS Transit Gateway. Berbeda dari skenario satu layanan PrivateLink, server di VPC-A harus memulai beragam koneksi TCP/UDP (SSH, SFTP, replikasi DB) ke server di VPC-B memakai alamat IP hasil translasi yang tidak overlap. Arsitektur mana yang menyelesaikan overlap IP ini?'
    },
    options: [
      { en: 'Add a unique non-overlapping secondary CIDR block to each VPC, deploy a Private NAT Gateway in a subnet from that secondary CIDR, and route cross-VPC traffic through the Private NAT Gateway and Transit Gateway.', id: 'Tambahkan secondary CIDR block unik yang tidak overlap ke tiap VPC, deploy Private NAT Gateway di subnet secondary CIDR tersebut, lalu arahkan trafik lintas-VPC melewati Private NAT Gateway dan Transit Gateway.' },
      { en: 'Create a VPC Peering connection between VPC-A and VPC-B and enable DNS resolution over peering.', id: 'Buat koneksi VPC Peering antara VPC-A dan VPC-B lalu aktifkan DNS resolution over peering.' },
      { en: 'Enable Appliance Mode on the Transit Gateway VPC attachments so Transit Gateway automatically performs NAT between overlapping CIDRs.', id: 'Aktifkan Appliance Mode pada TGW VPC attachment agar Transit Gateway otomatis melakukan NAT antar CIDR yang overlap.' },
      { en: 'Use Amazon VPC Lattice to proxy arbitrary raw UDP and SSH replication streams natively.', id: 'Gunakan Amazon VPC Lattice untuk mem-proxy stream UDP mentah dan SSH secara native.' }
    ],
    answer: 0,
    why: {
      en: 'Adding a non-overlapping secondary CIDR block and routing outbound traffic through a Private NAT Gateway (which translates overlapping source IPs into unique routable secondary CIDR IPs) allows arbitrary TCP/UDP communication across Transit Gateway despite primary CIDR overlap.',
      id: 'Menambahkan secondary CIDR yang tidak overlap dan merutekan trafik keluar melalui Private NAT Gateway (yang melakukan SNAT dari IP overlap ke IP secondary CIDR yang unik) memungkinkan beragam trafik TCP/UDP melintasi Transit Gateway meskipun CIDR utama overlap.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'VPC Peering strictly forbids overlapping CIDRs and cannot be established.', id: 'VPC Peering melarang keras CIDR overlap sehingga koneksi tidak bisa dibuat.' },
      { en: 'Appliance Mode preserves AZ symmetry for stateful inspection appliances; Transit Gateway itself does not perform NAT.', id: 'Appliance Mode hanya menjaga simetri AZ untuk appliance stateful; Transit Gateway sendiri tidak melakukan NAT.' },
      { en: 'Amazon VPC Lattice is an L7 application networking service for HTTP/HTTPS/gRPC, not arbitrary raw UDP/SSH/DB protocols.', id: 'Amazon VPC Lattice berfokus pada protokol L7 HTTP/HTTPS/gRPC, bukan beragam protokol UDP/SSH/DB mentah.' }
    ],
    keywords: [
      ['overlapping IPv4 CIDRs', 'CIDR overlap untuk beragam protokol TCP/UDP', 'Private NAT Gateway + Secondary non-overlapping CIDR'],
      ['translated IP addresses', 'translasi SNAT lintas TGW', 'Private NAT Gateway']
    ],
    tip: {
      en: 'Overlapping CIDRs: 1 service → PrivateLink · HTTP/gRPC L7 → VPC Lattice · General TCP/UDP over TGW → Private NAT Gateway + secondary CIDR.',
      id: 'CIDR overlap: 1 layanan → PrivateLink · HTTP/gRPC L7 → VPC Lattice · TCP/UDP umum via TGW → Private NAT Gateway + secondary CIDR.'
    }
  },
  {
    id: 'ans-d1-38',
    domain: 1,
    task: '1.6',
    q: {
      en: 'A company has three VPCs (VPC-A, VPC-B, VPC-C) in the same Region. VPC-A is peered to VPC-B, and VPC-B is peered to VPC-C. The company plans to grow to 45 VPCs next year, needs strict environment segmentation (Prod VPCs isolated from Dev VPCs, both accessing Shared Services), and wants transitive connectivity without managing hundreds of peering links. What should the architect recommend?',
      id: 'Sebuah perusahaan memiliki tiga VPC (VPC-A, VPC-B, VPC-C) di Region yang sama. VPC-A di-peering ke VPC-B, dan VPC-B di-peering ke VPC-C. Perusahaan berencana berkembang menjadi 45 VPC tahun depan, membutuhkan segmentasi ketat (Prod terisolasi dari Dev, keduanya bisa ke Shared Services), serta konektivitas transitif tanpa mengelola ratusan link peering. Apa yang harus direkomendasikan?'
    },
    options: [
      { en: 'Enable transitive routing on the existing VPC Peering connections between VPC-A, VPC-B, and VPC-C.', id: 'Aktifkan transitive routing pada koneksi VPC Peering yang sudah ada antara VPC-A, VPC-B, dan VPC-C.' },
      { en: 'Deploy an AWS Transit Gateway as a regional hub with separate TGW Route Tables (Prod, Dev, Shared Services) controlling association and propagation across the 45 VPCs.', id: 'Deploy AWS Transit Gateway sebagai hub regional dengan TGW Route Tables terpisah (Prod, Dev, Shared Services) untuk mengatur association dan propagation di seluruh 45 VPC.' },
      { en: 'Maintain full-mesh VPC Peering across all 45 VPCs because VPC Peering natively enforces Prod/Dev route domains.', id: 'Pertahankan full-mesh VPC Peering di seluruh 45 VPC karena VPC Peering secara native menegakkan route domain Prod/Dev.' },
      { en: 'Connect all 45 VPCs to a single Direct Connect Gateway so they can route traffic to one another.', id: 'Sambungkan seluruh 45 VPC ke satu Direct Connect Gateway agar saling bisa merutekan trafik.' }
    ],
    answer: 1,
    why: {
      en: 'VPC Peering is strictly non-transitive and scaling full-mesh peering to 45 VPCs would require 990 peering links. AWS Transit Gateway provides transitive hub-and-spoke routing with multiple TGW Route Tables (association & propagation) to isolate Prod from Dev while sharing Shared Services.',
      id: 'VPC Peering bersifat non-transitif dan full-mesh 45 VPC membutuhkan 990 koneksi peering. AWS Transit Gateway menyediakan routing hub-and-spoke transitif dengan beberapa TGW Route Tables (association & propagation) untuk mengisolasi Prod dari Dev sambil berbagi Shared Services.'
    },
    wrong: [
      { en: 'VPC Peering does not support transitive routing under any configuration.', id: 'VPC Peering tidak mendukung transitive routing dalam konfigurasi apa pun.' },
      { en: '', id: '' },
      { en: 'Managing 45×44/2 = 990 peering connections and route tables is an operational nightmare and exceeds VPC Peering practical scaling.', id: 'Mengelola 990 koneksi peering dan route table sangat rumit dan tidak skalabel untuk 45 VPC.' },
      { en: 'Direct Connect Gateway does NOT support VPC-to-VPC transitive routing.', id: 'Direct Connect Gateway TIDAK mendukung routing transitif antar-VPC.' }
    ],
    keywords: [
      ['45 VPCs', 'banyak VPC butuh hub transitif', 'AWS Transit Gateway'],
      ['strict environment segmentation', 'isolasi Prod vs Dev + Shared Services', 'TGW Route Tables (association & propagation)']
    ],
    tip: {
      en: 'VPC Peering = non-transitive (great for 2–3 VPCs) · Many VPCs + transitive + route segmentation → AWS Transit Gateway.',
      id: 'VPC Peering = non-transitif (cocok 2–3 VPC) · Banyak VPC + transitif + segmentasi rute → AWS Transit Gateway.'
    }
  },
  {
    id: 'ans-d1-39',
    domain: 1,
    task: '1.6',
    q: {
      en: 'A global company connects its Transit Gateway in us-east-1 with its Transit Gateway in eu-west-1 using Transit Gateway Inter-Region Peering. After the peering attachment reaches the Available state, workloads in us-east-1 still cannot reach eu-west-1 even though route propagation is enabled on all VPC attachments. What is required in the design to pass traffic across the inter-Region TGW peering?',
      id: 'Sebuah perusahaan global menyambungkan Transit Gateway di us-east-1 dengan Transit Gateway di eu-west-1 memakai Transit Gateway Inter-Region Peering. Setelah peering attachment berstatus Available, workload di us-east-1 tetap tidak bisa mencapai eu-west-1 meskipun route propagation aktif di semua VPC attachment. Apa yang wajib ditambahkan agar trafik melintas?'
    },
    options: [
      { en: 'Enable BGP route propagation directly on the TGW Inter-Region Peering attachment.', id: 'Aktifkan propagasi rute BGP langsung pada TGW Inter-Region Peering attachment.' },
      { en: 'Attach an IPsec Site-to-Site VPN tunnel over the internet between the two Transit Gateways.', id: 'Pasang tunnel IPsec Site-to-Site VPN lewat internet di antara kedua Transit Gateway.' },
      { en: 'Add static routes in the TGW Route Tables in BOTH Regions pointing the remote Region CIDRs to the TGW Inter-Region Peering attachment (plus ensure VPC subnet route tables route those remote CIDRs to the local TGW).', id: 'Tambahkan static routes di TGW Route Tables di KEDUA Region yang mengarahkan CIDR Region tujuan ke TGW Inter-Region Peering attachment (serta pastikan VPC subnet route table mengarahkan CIDR remote ke TGW lokal).' },
      { en: 'Enable Appliance Mode on the TGW Inter-Region Peering attachment.', id: 'Aktifkan Appliance Mode pada TGW Inter-Region Peering attachment.' }
    ],
    answer: 2,
    why: {
      en: 'Transit Gateway Inter-Region Peering attachments do NOT support dynamic route propagation—you must explicitly configure static routes in the Transit Gateway route tables on both sides (and ensure VPC route tables send remote prefixes to the TGW).',
      id: 'TGW Inter-Region Peering attachment TIDAK mendukung propagasi rute dinamis—kamu wajib menambahkan static routes di TGW route table di kedua Region (dan memastikan route table VPC mengirim prefix remote ke TGW lokal).'
    },
    wrong: [
      { en: 'TGW Inter-Region Peering does not support BGP or automatic route propagation.', id: 'TGW Inter-Region Peering tidak mendukung BGP atau propagasi rute otomatis.' },
      { en: 'TGW Inter-Region Peering already encrypts traffic over the private AWS backbone; an internet VPN is unnecessary.', id: 'TGW Inter-Region Peering sudah terenkripsi otomatis di backbone privat AWS sehingga tidak butuh VPN internet.' },
      { en: '', id: '' },
      { en: 'Appliance Mode is for stateful inspection VPC attachments, not for enabling inter-Region route learning.', id: 'Appliance Mode dipakai pada attachment Inspection VPC stateful, bukan untuk mempelajari rute antar-Region.' }
    ],
    keywords: [
      ['Transit Gateway Inter-Region Peering', 'peering TGW lintas Region', 'Wajib menggunakan Static Routes (tanpa propagasi dinamis)'],
      ['route propagation is enabled', 'propagasi tidak berlaku untuk peering attachment', 'Tambahkan static route di TGW Route Tables kedua Region']
    ],
    tip: {
      en: 'TGW Inter-Region Peering ALWAYS uses static routes (no dynamic propagation)!',
      id: 'TGW Inter-Region Peering SELALU memakai static routes (tidak ada propagasi dinamis)!'
    }
  },
  {
    id: 'ans-d1-40',
    domain: 1,
    task: '1.6',
    q: {
      en: 'An organization has 12 microservices built on EKS, ECS, and Lambda distributed across 8 AWS accounts whose VPCs have overlapping IPv4 CIDRs. All microservices communicate exclusively over HTTP/HTTPS and gRPC, and teams want built-in service discovery, weighted blue/green L7 traffic shifting, and IAM-based authentication without deploying NLBs, PrivateLink endpoints, or NAT gateways for every service. Which related AWS networking option best fits?',
      id: 'Sebuah organisasi memiliki 12 microservice di EKS, ECS, dan Lambda tersebar di 8 akun AWS yang VPC-nya memiliki CIDR IPv4 overlap. Semua microservice berkomunikasi eksklusif lewat HTTP/HTTPS dan gRPC, dan tim menginginkan service discovery bawaan, weighted blue/green L7 traffic shifting, serta autentikasi IAM tanpa mengelola NLB, PrivateLink, atau NAT Gateway untuk tiap layanan. Opsi jaringan AWS terkait mana yang paling cocok?'
    },
    options: [
      { en: 'AWS App Mesh configured across a Transit Gateway hub.', id: 'AWS App Mesh yang dikonfigurasi melewati hub Transit Gateway.' },
      { en: 'Full-mesh VPC Peering combined with Route 53 Weighted routing.', id: 'Full-mesh VPC Peering yang dipadukan dengan Route 53 Weighted routing.' },
      { en: 'AWS Direct Connect SiteLink connecting the 8 AWS accounts.', id: 'AWS Direct Connect SiteLink yang menyambungkan 8 akun AWS tersebut.' },
      { en: 'Amazon VPC Lattice service network shared across the 8 accounts via AWS RAM.', id: 'Service network Amazon VPC Lattice yang dibagikan lintas 8 akun lewat AWS RAM.' }
    ],
    answer: 3,
    why: {
      en: 'Amazon VPC Lattice is an application-layer (L7 HTTP/HTTPS/gRPC) networking service that connects EC2, EKS, ECS, and Lambda across VPCs and accounts—even with overlapping CIDRs—providing built-in service discovery, weighted routing, and IAM auth policies without managing per-service NLBs or NAT.',
      id: 'Amazon VPC Lattice adalah layanan jaringan aplikasi Layer 7 (HTTP/HTTPS/gRPC) yang menyambungkan EC2, EKS, ECS, dan Lambda lintas VPC & akun—bahkan saat CIDR overlap—lengkap dengan service discovery, weighted routing, dan kebijakan autentikasi IAM tanpa repot NLB/NAT per layanan.'
    },
    wrong: [
      { en: 'AWS App Mesh is discontinued (end of support announced) and should not be chosen for new designs; AWS recommends ECS Service Connect or VPC Lattice instead.', id: 'AWS App Mesh sudah dihentikan (end of support diumumkan) dan jangan dipilih untuk desain baru; AWS merekomendasikan ECS Service Connect atau VPC Lattice.' },
      { en: 'VPC Peering cannot connect VPCs with overlapping IPv4 CIDRs.', id: 'VPC Peering tidak dapat menghubungkan VPC dengan CIDR IPv4 yang overlap.' },
      { en: 'Direct Connect SiteLink routes between on-premises DX sites, not between AWS VPCs.', id: 'Direct Connect SiteLink hanya merutekan antar lokasi on-prem DX, bukan antar VPC AWS.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['overlapping IPv4 CIDRs', 'CIDR overlap untuk layanan HTTP/gRPC', 'Amazon VPC Lattice mendukung overlapping CIDRs'],
      ['HTTP/HTTPS and gRPC', 'komunikasi Layer 7 lintas EKS/ECS/Lambda', 'Amazon VPC Lattice service network'],
      ['IAM-based authentication', 'otentikasi L7 terintegrasi IAM tanpa NLB per layanan', 'Amazon VPC Lattice']
    ],
    tip: {
      en: 'L7 HTTP/HTTPS/gRPC across accounts + overlapping CIDRs + IAM auth + weighted routing → Amazon VPC Lattice (never App Mesh).',
      id: 'L7 HTTP/HTTPS/gRPC lintas akun + CIDR overlap + IAM auth + weighted routing → Amazon VPC Lattice (jangan App Mesh).'
    }
  },
  {
    id: 'ans-d1-41',
    domain: 1,
    task: '1.6',
    q: {
      en: 'A machine learning platform consists of just two VPCs in us-west-2 (Data Lake VPC and Training VPC) that continuously exchange 400 TB of training datasets per month. Neither VPC has overlapping CIDRs, and no transitive routing to other VPCs is needed. Which connectivity option delivers the highest throughput at the lowest cost?',
      id: 'Sebuah platform machine learning hanya terdiri dari dua VPC di us-west-2 (Data Lake VPC dan Training VPC) yang rutin bertukar 400 TB dataset per bulan. Kedua VPC tidak punya CIDR overlap dan tidak butuh routing transitif ke VPC lain. Opsi konektivitas mana yang memberi throughput tertinggi dengan biaya terendah?'
    },
    options: [
      { en: 'Intra-Region VPC Peering between the Data Lake VPC and the Training VPC.', id: 'Intra-Region VPC Peering antara Data Lake VPC dan Training VPC.' },
      { en: 'AWS Transit Gateway with both VPCs attached to the same TGW Route Table.', id: 'AWS Transit Gateway dengan kedua VPC dipasang ke TGW Route Table yang sama.' },
      { en: 'AWS PrivateLink exposing the Data Lake VPC through an NLB and Interface VPC Endpoints.', id: 'AWS PrivateLink yang mengekspos Data Lake VPC lewat NLB dan Interface VPC Endpoints.' },
      { en: 'An IPsec Site-to-Site VPN running between two EC2 routers across Internet Gateways.', id: 'IPsec Site-to-Site VPN yang berjalan antara dua router EC2 melewati Internet Gateway.' }
    ],
    answer: 0,
    why: {
      en: 'Intra-Region VPC Peering has no hourly charge, no per-GB processing fee, no aggregate bandwidth bottleneck, supports 9001-byte jumbo frames, and incurs zero data transfer charge for traffic staying within the same AZ—making it dramatically cheaper and faster than TGW or PrivateLink for 400 TB/month between two VPCs.',
      id: 'Intra-Region VPC Peering bebas biaya per jam, bebas biaya pemrosesan per GB, tanpa batas bandwidth agregat, mendukung jumbo frame 9001 byte, dan gratis untuk trafik sesama AZ—jauh lebih hemat dan kencang dibanding TGW atau PrivateLink untuk 400 TB/bulan antar dua VPC.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'Transit Gateway charges an hourly attachment fee plus per-GB data processing fees, which adds thousands of dollars per month at 400 TB.', id: 'Transit Gateway mengenakan biaya attachment per jam plus biaya pemrosesan per GB yang membengkak ribuan dolar di volume 400 TB.' },
      { en: 'PrivateLink adds NLB LCU charges, Interface Endpoint hourly fees, and per-GB data processing charges.', id: 'PrivateLink menambah biaya LCU NLB, biaya per jam Interface Endpoint, dan biaya pemrosesan per GB.' },
      { en: 'Routing 400 TB through EC2 VPN routers over IGWs bottlenecks throughput, adds SPOF, and incurs public internet/NAT transfer costs.', id: 'Melewatkan 400 TB lewat router VPN EC2 via IGW membatasi throughput, menciptakan SPOF, dan menimbulkan biaya transfer publik.' }
    ],
    keywords: [
      ['just two VPCs', 'hanya 2 VPC tanpa butuh transitif', 'Intra-Region VPC Peering'],
      ['400 TB', 'volume data sangat besar', 'VPC Peering bebas biaya per-GB processing & tanpa batas bandwidth']
    ],
    tip: {
      en: 'Only 2 VPCs + massive monthly data volume + no overlap → Intra-Region VPC Peering (0 hourly/processing fee, 9001 MTU).',
      id: 'Hanya 2 VPC + volume data raksasa + tanpa overlap → Intra-Region VPC Peering (bebas biaya pemrosesan, MTU 9001).'
    }
  }
];
