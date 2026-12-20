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
  },

  // ===================== DOMAIN 2: Network Implementation (35 questions) =====================
  {
    id: 'ans-d2-01',
    domain: 2,
    task: '2.1',
    q: {
      en: 'An engineer attaches a spoke VPC (10.10.0.0/16) and a Direct Connect Gateway (learning on-premises prefix 192.168.0.0/16 via BGP) to an AWS Transit Gateway. The TGW Route Table shows 192.168.0.0/16 propagated and active via the DXGW attachment, and the spoke VPC Security Groups and NACLs allow all traffic. However, EC2 instances in the spoke VPC still time out when pinging 192.168.10.5. Looking at the spoke VPC subnet route table, only 10.10.0.0/16 -> local and 0.0.0.0/0 -> nat-12345 exist. What implementation step was missed?',
      id: 'Seorang engineer memasang spoke VPC (10.10.0.0/16) dan Direct Connect Gateway (mempelajari prefix on-premises 192.168.0.0/16 via BGP) ke AWS Transit Gateway. TGW Route Table sudah menampilkan 192.168.0.0/16 berstatus active lewat DXGW attachment, dan SG serta NACL spoke VPC mengizinkan semua trafik. Namun EC2 di spoke VPC tetap timeout saat ping 192.168.10.5. Route table subnet spoke VPC hanya berisi 10.10.0.0/16 -> local dan 0.0.0.0/0 -> nat-12345. Langkah implementasi apa yang terlewat?'
    },
    options: [
      { en: 'Enable BGP route propagation directly on the spoke VPC subnet route table so it automatically learns 192.168.0.0/16 from the Transit Gateway.', id: 'Aktifkan propagasi rute BGP langsung pada route table subnet spoke VPC agar otomatis mempelajari 192.168.0.0/16 dari Transit Gateway.' },
      { en: 'Add a static route in the spoke VPC subnet route table for 192.168.0.0/16 (or a prefix list) targeting the Transit Gateway ID, because VPC route tables do not dynamically learn routes from a Transit Gateway.', id: 'Tambahkan static route di route table subnet spoke VPC untuk 192.168.0.0/16 (atau prefix list) menuju ID Transit Gateway, karena VPC route table tidak otomatis mempelajari rute dari Transit Gateway.' },
      { en: 'Attach an Internet Gateway to the Transit Gateway so NAT Gateway packets can reach the Direct Connect Gateway.', id: 'Pasang Internet Gateway ke Transit Gateway agar paket dari NAT Gateway dapat mencapai Direct Connect Gateway.' },
      { en: 'Change the Direct Connect Private VIF into a Public VIF so BGP prefixes propagate into the VPC route table.', id: 'Ubah Direct Connect Private VIF menjadi Public VIF agar prefix BGP terpropagasi ke VPC route table.' }
    ],
    answer: 1,
    why: {
      en: 'Unlike a Virtual Private Gateway (VGW), an AWS Transit Gateway does NOT propagate BGP routes into VPC subnet route tables. You must explicitly add a static route (or customer-managed prefix list route) in the VPC subnet route table pointing 192.168.0.0/16 to the Transit Gateway; otherwise traffic matches 0.0.0.0/0 and goes to the NAT Gateway.',
      id: 'Berbeda dengan VGW, AWS Transit Gateway TIDAK mempropagasi rute BGP ke route table subnet VPC. Kamu wajib menambahkan static route (atau prefix list) di route table subnet VPC yang mengarahkan 192.168.0.0/16 ke Transit Gateway; jika tidak, trafik jatuh ke rute 0.0.0.0/0 menuju NAT Gateway.'
    },
    wrong: [
      { en: 'VPC route table propagation works only for Virtual Private Gateways (VGW), never for Transit Gateways.', id: 'Route propagation di VPC route table hanya berlaku untuk VGW, tidak pernah untuk Transit Gateway.' },
      { en: '', id: '' },
      { en: 'Internet Gateways cannot be attached directly to Transit Gateways, and private DX traffic should never go through a NAT Gateway.', id: 'Internet Gateway tidak bisa dipasang langsung ke Transit Gateway, dan trafik DX privat tidak boleh lewat NAT Gateway.' },
      { en: 'Transit Gateway uses a Transit VIF via DXGW (not a Public VIF), and Public VIFs do not populate VPC route tables.', id: 'Transit Gateway memakai Transit VIF via DXGW (bukan Public VIF), dan Public VIF tidak mengisi VPC route table.' }
    ],
    keywords: [
      ['only 10.10.0.0/16 -> local and 0.0.0.0/0 -> nat-12345', 'rute subnet VPC belum menunjuk ke TGW', 'Tambahkan static route 192.168.0.0/16 -> tgw-id di VPC RT'],
      ['Transit Gateway', 'TGW tidak auto-propagate ke VPC route table', 'Wajib static route / prefix list di VPC subnet route table']
    ],
    tip: {
      en: 'VGW supports VPC route table propagation; Transit Gateway does NOT—always add static routes in VPC subnet route tables pointing to the TGW!',
      id: 'VGW mendukung propagasi ke VPC route table; Transit Gateway TIDAK—selalu tambahkan static route ke TGW di VPC route table!'
    }
  },
  {
    id: 'ans-d2-02',
    domain: 2,
    task: '2.1',
    q: {
      en: 'A network engineer orders a new 10 Gbps Dedicated AWS Direct Connect connection at a colocation facility. After the AWS console confirms the port order, what document must the engineer download from AWS and provide to the colocation provider to complete the physical Layer 1 fiber cross-connect?',
      id: 'Seorang engineer jaringan memesan koneksi Dedicated AWS Direct Connect 10 Gbps baru di sebuah fasilitas colocation. Setelah console AWS mengonfirmasi pesanan port, dokumen apa yang harus diunduh dari AWS dan diberikan ke penyedia colocation untuk menyelesaikan penarikan cross-connect fiber Layer 1 fisik?'
    },
    options: [
      { en: 'An AWS Artifact SOC 2 compliance certificate.', id: 'Sertifikat kepatuhan SOC 2 dari AWS Artifact.' },
      { en: 'A BGP MD5 authentication key manifest.', id: 'Manifes BGP MD5 authentication key.' },
      { en: 'The Letter of Authorization and Connecting Facility Assignment (LOA-CFA) specifying the exact AWS patch panel and port details.', id: 'Letter of Authorization and Connecting Facility Assignment (LOA-CFA) yang memuat detail patch panel dan port AWS secara tepat.' },
      { en: 'A Route 53 DNSSEC Delegation Signer (DS) record.', id: 'Record Route 53 DNSSEC Delegation Signer (DS).' }
    ],
    answer: 2,
    why: {
      en: 'For Dedicated Direct Connect connections, AWS issues an LOA-CFA (Letter of Authorization and Connecting Facility Assignment) identifying the exact colocation cage, patch panel, and port. The customer sends the LOA-CFA to the colocation provider to pull the single-mode fiber cross-connect.',
      id: 'Untuk Dedicated Direct Connect, AWS menerbitkan dokumen LOA-CFA (Letter of Authorization and Connecting Facility Assignment) yang berisi detail lokasi cage, patch panel, dan port. Pelanggan menyerahkan LOA-CFA ke operator colocation untuk menarik cross-connect fiber single-mode.'
    },
    wrong: [
      { en: 'AWS Artifact provides audit/compliance reports, not physical colocation cabling authorization.', id: 'AWS Artifact menyediakan laporan audit/kepatuhan, bukan otorisasi penarikan kabel fisik colocation.' },
      { en: 'BGP MD5 authentication keys secure Layer 3/4 BGP peering sessions after the physical Layer 1 fiber is already up.', id: 'BGP MD5 key dipakai mengamankan sesi BGP setelah kabel fiber fisik Layer 1 sudah tersambung.' },
      { en: '', id: '' },
      { en: 'DS records are used for DNSSEC chain of trust in DNS, completely unrelated to Direct Connect Layer 1 cabling.', id: 'DS record dipakai untuk chain of trust DNSSEC pada DNS, tidak terkait dengan kabel fisik Direct Connect.' }
    ],
    keywords: [
      ['10 Gbps Dedicated AWS Direct Connect connection', 'pesanan port fisik Dedicated DX', 'Unduh LOA-CFA dari console AWS'],
      ['physical Layer 1 fiber cross-connect', 'otorisasi penarikan kabel cross-connect di colocation', 'LOA-CFA (Letter of Authorization and Connecting Facility Assignment)']
    ],
    tip: {
      en: 'Dedicated DX physical cross-connect authorization → LOA-CFA.',
      id: 'Dokumen otorisasi cross-connect fisik Dedicated DX → LOA-CFA.'
    }
  },
  {
    id: 'ans-d2-03',
    domain: 2,
    task: '2.1',
    q: {
      en: 'An enterprise connects its on-premises router to AWS over a 10 Gbps Dedicated Direct Connect link and notices that when a Layer 2 fiber fault occurs in the colocation provider path, BGP takes up to 90 seconds to detect the dead neighbor and fail over to the secondary link. How can the engineer reduce link failure detection to under one second without redesigning the physical topology?',
      id: 'Sebuah perusahaan menyambungkan router on-premises ke AWS melalui Dedicated Direct Connect 10 Gbps dan mendapati saat gangguan fiber Layer 2 terjadi di jalur colocation, BGP butuh hingga 90 detik untuk mendeteksi neighbor mati dan failover ke link cadangan. Bagaimana engineer mempercepat deteksi kegagalan link menjadi di bawah satu detik tanpa merombak topologi fisik?'
    },
    options: [
      { en: 'Lower the Route 53 TTL on the Private Hosted Zone to 1 second.', id: 'Turunkan TTL Route 53 pada Private Hosted Zone menjadi 1 detik.' },
      { en: 'Enable MACsec on the Dedicated Direct Connect port.', id: 'Aktifkan MACsec pada port Dedicated Direct Connect.' },
      { en: 'Increase the VPC MTU to 9001 bytes on the Private VIF.', id: 'Naikkan MTU VPC menjadi 9001 byte pada Private VIF.' },
      { en: 'Enable Bidirectional Forwarding Detection (BFD) on the on-premises router BGP session (AWS enables asynchronous BFD automatically on Direct Connect VIFs).', id: 'Aktifkan Bidirectional Forwarding Detection (BFD) pada sesi BGP router on-premises (AWS otomatis mengaktifkan asynchronous BFD pada VIF Direct Connect).' }
    ],
    answer: 3,
    why: {
      en: 'Default BGP hold time is 90 seconds, causing slow convergence if Layer 2 stays up across intermediate gear during a fiber cut. Enabling BFD on the customer router pairs with AWS asynchronous BFD on Direct Connect VIFs (300 ms interval × multiplier 3 ≈ 900 ms) for sub-second failover.',
      id: 'BGP hold timer default adalah 90 detik sehingga konvergensi lambat saat link Layer 2 tampak aktif meski fiber putus. Mengaktifkan BFD di router on-premises yang berpasangan dengan BFD asinkron di VIF Direct Connect memangkas deteksi failover menjadi sub-detik (~900 ms).'
    },
    wrong: [
      { en: 'Route 53 TTL controls DNS caching, not BGP neighbor liveness on Direct Connect.', id: 'TTL Route 53 hanya mengatur cache DNS, bukan deteksi kegagalan neighbor BGP di Direct Connect.' },
      { en: 'MACsec provides Layer 2 encryption on Dedicated DX ports, not sub-second routing failover detection.', id: 'MACsec memberi enkripsi Layer 2 di port Dedicated DX, bukan deteksi kegagalan routing sub-detik.' },
      { en: 'Jumbo frames (MTU 9001) improve packet throughput efficiency and do not accelerate BGP failure detection.', id: 'Jumbo frames (MTU 9001) meningkatkan efisiensi throughput paket dan tidak mempercepat deteksi kegagalan BGP.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['BGP takes up to 90 seconds to detect the dead neighbor', 'BGP hold timer default terlalu lambat', 'Bidirectional Forwarding Detection (BFD)'],
      ['under one second', 'deteksi kegagalan link sub-detik di DX', 'Aktifkan BFD pada router on-premises']
    ],
    tip: {
      en: 'BGP 90s hold-timer too slow on Direct Connect → enable BFD on customer router for sub-second failover.',
      id: 'BGP hold-timer 90 detik terlalu lama di Direct Connect → aktifkan BFD di router on-premises untuk failover sub-detik.'
    }
  },
  {
    id: 'ans-d2-04',
    domain: 2,
    task: '2.1',
    q: {
      en: 'A network engineer is implementing AWS Transit Gateway Connect to integrate two virtual SD-WAN appliances running in an Edge VPC with an AWS Transit Gateway. Which combination of attachment, encapsulation protocol, and routing configuration must be configured on the Transit Gateway and SD-WAN appliances?',
      id: 'Seorang engineer jaringan sedang mengimplementasikan AWS Transit Gateway Connect untuk mengintegrasikan dua appliance SD-WAN virtual di Edge VPC ke AWS Transit Gateway. Kombinasi attachment, protokol enkapsulasi, dan konfigurasi routing mana yang harus diatur pada Transit Gateway dan appliance SD-WAN?'
    },
    options: [
      { en: 'Create a VPC transport attachment on the TGW, create a TGW Connect attachment over it, configure Connect peers using GRE encapsulation and a /29 inner BGP CIDR (169.254.x.x/29), and establish eBGP peering between the SD-WAN appliance and TGW peer IPs.', id: 'Buat VPC transport attachment di TGW, buat TGW Connect attachment di atasnya, konfigurasikan Connect peers memakai enkapsulasi GRE dan inner BGP CIDR /29 (169.254.x.x/29), lalu bangun eBGP peering antara appliance SD-WAN dan IP peer TGW.' },
      { en: 'Create a VPN attachment on the TGW, configure GENEVE encapsulation on UDP port 6081, and use static routes without BGP.', id: 'Buat VPN attachment di TGW, konfigurasikan enkapsulasi GENEVE di UDP port 6081, lalu pakai static routes tanpa BGP.' },
      { en: 'Create a Direct Connect Public VIF directly to the Edge VPC and configure VXLAN on UDP port 4789 to the TGW.', id: 'Buat Direct Connect Public VIF langsung ke Edge VPC lalu konfigurasikan VXLAN di UDP port 4789 ke TGW.' },
      { en: 'Create a VPC Peering connection between the SD-WAN appliances and the Transit Gateway using OSPF dynamic routing.', id: 'Buat koneksi VPC Peering antara appliance SD-WAN dan Transit Gateway memakai routing dinamis OSPF.' }
    ],
    answer: 0,
    why: {
      en: 'Transit Gateway Connect requires an underlying transport attachment (VPC or Direct Connect), a TGW Connect attachment on top of it, and Connect peers that establish GRE tunnels with dynamic BGP peering over link-local /29 inner CIDR blocks (169.254.x.x/29).',
      id: 'Transit Gateway Connect membutuhkan transport attachment (VPC atau Direct Connect), TGW Connect attachment di atasnya, dan Connect peers yang membangun tunnel GRE dengan peering BGP dinamis memakai inner CIDR /29 (169.254.x.x/29).'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'GENEVE UDP 6081 is for Gateway Load Balancer, and TGW Connect specifically uses GRE + BGP rather than static VPN attachments.', id: 'GENEVE UDP 6081 adalah protokol Gateway Load Balancer, dan TGW Connect khusus memakai GRE + BGP bukan VPN statis.' },
      { en: 'VXLAN UDP 4789 is for VPC Traffic Mirroring, and Public VIFs do not connect directly to TGW Connect.', id: 'VXLAN UDP 4789 adalah protokol VPC Traffic Mirroring, dan Public VIF tidak terhubung ke TGW Connect.' },
      { en: 'VPC Peering cannot peer with a Transit Gateway, and AWS Transit Gateway does not support OSPF.', id: 'VPC Peering tidak bisa di-peer ke Transit Gateway, dan AWS Transit Gateway tidak mendukung OSPF.' }
    ],
    keywords: [
      ['AWS Transit Gateway Connect', 'implementasi integrasi SD-WAN native di TGW', 'Transport attachment + GRE + BGP (/29 inner CIDR)'],
      ['virtual SD-WAN appliances running in an Edge VPC', 'appliance berjalan di VPC', 'VPC transport attachment + Connect peers']
    ],
    tip: {
      en: 'TGW Connect implementation = Transport attachment (VPC or DX) + Connect attachment + Connect peers (GRE + BGP over 169.254.x.x/29).',
      id: 'Implementasi TGW Connect = Transport attachment (VPC/DX) + Connect attachment + Connect peers (GRE + BGP di 169.254.x.x/29).'
    }
  },
  {
    id: 'ans-d2-05',
    domain: 2,
    task: '2.1',
    q: {
      en: 'A VPC has a Virtual Private Gateway (VGW) with both an AWS Direct Connect Private VIF and a Site-to-Site VPN backup attached. The on-premises data center owns 10.100.0.0/16. On the Direct Connect Private VIF, the on-premises router advertises the summary prefix 10.100.0.0/16. On the Site-to-Site VPN, a misconfigured router advertises 10.100.10.0/24 and 10.100.20.0/24. Which path will AWS choose for traffic destined to 10.100.10.50?',
      id: 'Sebuah VPC memiliki Virtual Private Gateway (VGW) yang terpasang ke AWS Direct Connect Private VIF dan backup Site-to-Site VPN. Data center on-premises memiliki 10.100.0.0/16. Di Direct Connect Private VIF, router mengiklankan summary prefix 10.100.0.0/16. Di Site-to-Site VPN, router yang salah konfigurasi mengiklankan 10.100.10.0/24 dan 10.100.20.0/24. Jalur mana yang akan dipilih AWS untuk trafik tujuan 10.100.10.50?'
    },
    options: [
      { en: 'AWS will send the traffic over the Direct Connect Private VIF because AWS always prefers Direct Connect over Site-to-Site VPN regardless of prefix length.', id: 'AWS akan mengirim trafik lewat Direct Connect Private VIF karena AWS selalu memilih Direct Connect di atas Site-to-Site VPN tanpa peduli panjang prefix.' },
      { en: 'AWS will send the traffic over the Site-to-Site VPN because 10.100.10.0/24 is a more specific match (Longest Prefix Match) than 10.100.0.0/16.', id: 'AWS akan mengirim trafik lewat Site-to-Site VPN karena 10.100.10.0/24 lebih spesifik (Longest Prefix Match) dibandingkan 10.100.0.0/16.' },
      { en: 'AWS will load-balance traffic 50/50 across Direct Connect and VPN using ECMP on the VGW.', id: 'AWS akan membagi trafik 50/50 di Direct Connect dan VPN memakai ECMP pada VGW.' },
      { en: 'AWS will drop the packets into a blackhole because overlapping prefixes across DX and VPN are invalid.', id: 'AWS akan menjatuhkan paket ke blackhole karena prefix tumpang tindih antara DX dan VPN tidak valid.' }
    ],
    answer: 1,
    why: {
      en: 'Longest Prefix Match (LPM) ALWAYS takes precedence first in IP routing! AWS only prefers Direct Connect over Site-to-Site VPN when both paths advertise the exact same prefix length. Because /24 is more specific than /16, traffic to 10.100.10.50 routes over the VPN until identical prefixes are advertised.',
      id: 'Longest Prefix Match (LPM) SELALU menang pertama dalam IP routing! AWS hanya memprioritaskan Direct Connect di atas Site-to-Site VPN jika panjang prefix keduanya sama persis. Karena /24 lebih spesifik daripada /16, trafik ke 10.100.10.50 akan melewati VPN.'
    },
    wrong: [
      { en: 'Direct Connect beats VPN ONLY for identical prefixes; Longest Prefix Match always wins first.', id: 'Direct Connect mengalahkan VPN HANYA untuk prefix yang sama persis; Longest Prefix Match selalu menang pertama.' },
      { en: '', id: '' },
      { en: 'VGW does not support ECMP, and ECMP never occurs across unequal prefix lengths or across DX and VPN.', id: 'VGW tidak mendukung ECMP, dan ECMP tidak pernah terjadi pada panjang prefix berbeda atau antar DX dan VPN.' },
      { en: 'Having a summary /16 and a specific /24 is completely valid in BGP; the router simply picks the most specific /24.', id: 'Memiliki summary /16 dan rute spesifik /24 sah di BGP; router cukup memilih prefix paling spesifik /24.' }
    ],
    keywords: [
      ['10.100.0.0/16', 'summary prefix di Direct Connect', 'Kalah terhadap prefix lebih spesifik /24'],
      ['10.100.10.0/24', 'prefix lebih spesifik di VPN', 'Longest Prefix Match selalu menang pertama (bahkan mengalahkan DX!)']
    ],
    tip: {
      en: 'Routing rule #1: Longest Prefix Match beats EVERYTHING—even a VPN /24 beats a Direct Connect /16!',
      id: 'Aturan routing #1: Longest Prefix Match mengalahkan SEGALANYA—bahkan /24 lewat VPN mengalahkan /16 lewat Direct Connect!'
    }
  },
  {
    id: 'ans-d2-06',
    domain: 2,
    task: '2.1',
    q: {
      en: 'A VPC subnet route table has VGW route propagation enabled and learns the on-premises prefix 10.200.0.0/16 dynamically via BGP from a Direct Connect Private VIF. A security engineer now adds a static route in that exact same VPC subnet route table: 10.200.0.0/16 -> eni-firewall-01 (an inspection appliance). Which route wins in the VPC route table for 10.200.5.10?',
      id: 'Sebuah route table subnet VPC mengaktifkan propagasi rute VGW dan mempelajari prefix on-premises 10.200.0.0/16 secara dinamis via BGP dari Direct Connect Private VIF. Engineer keamanan kini menambahkan static route di route table subnet VPC yang sama: 10.200.0.0/16 -> eni-firewall-01 (appliance inspeksi). Rute mana yang menang di VPC route table untuk tujuan 10.200.5.10?'
    },
    options: [
      { en: 'The BGP propagated route via Direct Connect wins because dynamic Direct Connect routes always override static VPC routes.', id: 'Rute propagasi BGP lewat Direct Connect menang karena rute dinamis Direct Connect selalu mengalahkan static route VPC.' },
      { en: 'Both routes are used simultaneously via ECMP across the VGW and the firewall ENI.', id: 'Kedua rute dipakai bersamaan lewat ECMP antara VGW dan ENI firewall.' },
      { en: 'The static route pointing to eni-firewall-01 wins because in a VPC route table, static routes take precedence over propagated routes for the same prefix.', id: 'Static route menuju eni-firewall-01 menang karena di dalam VPC route table, static route mengalahkan propagated route untuk prefix yang sama.' },
      { en: 'Adding the static route fails with an API error because a propagated route for 10.200.0.0/16 already exists.', id: 'Penambahan static route gagal dengan error API karena propagated route 10.200.0.0/16 sudah ada.' }
    ],
    answer: 2,
    why: {
      en: 'In an Amazon VPC route table, when a static route and a VGW-propagated route share the exact same destination prefix (10.200.0.0/16), the static route ALWAYS takes precedence over the propagated route (only the VPC local route cannot be overridden).',
      id: 'Di dalam VPC route table, jika static route dan VGW propagated route memiliki prefix tujuan yang sama persis (10.200.0.0/16), static route SELALU menang atas propagated route.'
    },
    wrong: [
      { en: 'In VPC route tables, static routes override BGP propagated routes for the same prefix, not the other way around.', id: 'Di VPC route table, justru static route yang mengalahkan BGP propagated route untuk prefix sama.' },
      { en: 'VPC route tables do not ECMP across a static ENI target and a propagated VGW target.', id: 'VPC route table tidak melakukan ECMP antara target ENI statis dan VGW terpropagasi.' },
      { en: '', id: '' },
      { en: 'AWS allows adding a static route matching a propagated prefix specifically so you can steer traffic through firewalls or override propagated paths.', id: 'AWS mengizinkan penambahan static route dengan prefix sama justru agar kita bisa membelokkan trafik lewat firewall atau menimpa rute propagasi.' }
    ],
    keywords: [
      ['static route in that exact same VPC subnet route table', 'static vs propagated dengan prefix sama persis', 'Static route mengalahkan propagated route di VPC RT'],
      ['10.200.0.0/16', 'prefix identik di VPC route table', 'Static > Propagated (DX > VPN hanya di antara sesama propagated)']
    ],
    tip: {
      en: 'VPC Route Table precedence for identical prefixes: Static route > BGP Propagated route (DX > VPN).',
      id: 'Prioritas VPC Route Table untuk prefix sama: Static route > BGP Propagated route (DX > VPN).'
    }
  },
  {
    id: 'ans-d2-07',
    domain: 2,
    task: '2.1',
    q: {
      en: 'An engineer configures a Direct Connect connection with two Virtual Interfaces on the same 10 Gbps Dedicated port: a Private VIF for corporate VPC traffic and a Public VIF for S3 access. What Layer 2 mechanism separates these two VIFs over the single physical fiber cross-connect, and what ASN rule applies to the Public VIF?',
      id: 'Seorang engineer mengonfigurasi koneksi Direct Connect dengan dua Virtual Interface pada port Dedicated 10 Gbps yang sama: satu Private VIF untuk trafik VPC korporat dan satu Public VIF untuk akses S3. Mekanisme Layer 2 apa yang memisahkan kedua VIF ini di satu kabel fiber fisik yang sama, dan aturan ASN apa yang berlaku untuk Public VIF?'
    },
    options: [
      { en: 'VXLAN tunnel IDs separate the VIFs, and both VIFs can use any private RFC 6996 ASN.', id: 'VXLAN tunnel ID memisahkan kedua VIF, dan kedua VIF boleh memakai ASN privat RFC 6996.' },
      { en: 'GENEVE header tags separate the VIFs, and the Public VIF requires AWS ASN 7224 on the customer router.', id: 'Tag header GENEVE memisahkan kedua VIF, dan Public VIF mewajibkan ASN AWS 7224 di router pelanggan.' },
      { en: 'MPLS label stacking separates the VIFs, and no BGP session is needed for the Public VIF.', id: 'MPLS label stacking memisahkan kedua VIF, dan tidak perlu sesi BGP untuk Public VIF.' },
      { en: 'IEEE 802.1Q VLAN tags (unique VLAN ID per VIF) separate the VIFs over the single fiber, and the Public VIF requires a public BGP ASN (or owned public IP prefixes) rather than unroutable RFC 1918 prefixes.', id: 'IEEE 802.1Q VLAN tags (VLAN ID unik per VIF) memisahkan kedua VIF di satu fiber, dan Public VIF membutuhkan prefix IP publik milik sendiri (dengan ASN BGP publik atau privat yang diizinkan AWS sesuai verifikasi kepemilikan prefix publik).' }
    ],
    answer: 3,
    why: {
      en: 'Multiple Direct Connect VIFs share one physical Dedicated port using distinct IEEE 802.1Q VLAN tags configured as sub-interfaces on the customer router. A Public VIF connects to AWS public endpoints and requires public IP peer/advertised prefixes verified by AWS (whereas Private/Transit VIFs use private RFC 1918 addressing).',
      id: 'Beberapa VIF Direct Connect berbagi satu port Dedicated fisik memakai IEEE 802.1Q VLAN tag unik per VIF pada sub-interface router pelanggan. Public VIF terhubung ke endpoint publik AWS dan wajib menggunakan prefix IP publik terverifikasi (bukan RFC 1918).'
    },
    wrong: [
      { en: 'Direct Connect uses IEEE 802.1Q VLAN tagging at Layer 2 (not VXLAN), and Public VIFs require public prefixes rather than RFC 1918.', id: 'Direct Connect memakai IEEE 802.1Q VLAN tagging di Layer 2 (bukan VXLAN), dan Public VIF wajib memakai prefix IP publik.' },
      { en: 'GENEVE is used by Gateway Load Balancer, and ASN 7224 is the Amazon side ASN (customers cannot configure AWS ASN 7224 as their own local ASN).', id: 'GENEVE dipakai oleh GWLB, dan ASN 7224 adalah ASN milik Amazon (bukan ASN lokal router pelanggan).' },
      { en: 'Direct Connect uses 802.1Q VLANs and strictly requires BGP on all VIF types (Private, Public, and Transit).', id: 'Direct Connect memakai 802.1Q VLAN dan mewajibkan BGP pada seluruh tipe VIF.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['two Virtual Interfaces on the same 10 Gbps Dedicated port', 'banyak VIF pada satu port fiber fisik', 'IEEE 802.1Q VLAN tags unik per VIF'],
      ['Public VIF for S3 access', 'syarat pengalamatan Public VIF', 'Wajib memakai prefix IP publik (bukan RFC 1918)']
    ],
    tip: {
      en: 'Multiple VIFs on 1 Dedicated DX port → 802.1Q VLAN tags (unique VLAN ID per VIF) + BGP required on every VIF.',
      id: 'Banyak VIF di 1 port Dedicated DX → IEEE 802.1Q VLAN tags (VLAN ID unik per VIF) + BGP wajib di semua VIF.'
    }
  },
  {
    id: 'ans-d2-08',
    domain: 2,
    task: '2.1',
    q: {
      en: 'An engineer wants to implement a centralized hybrid architecture where a single Transit Gateway and Direct Connect Gateway owned by the Network account connect to 25 member accounts in AWS Organizations without manually accepting every attachment. How should the engineer share the Transit Gateway and configure attachments?',
      id: 'Seorang engineer ingin mengimplementasikan arsitektur hybrid terpusat di mana satu Transit Gateway dan Direct Connect Gateway milik akun Network terhubung ke 25 member account di AWS Organizations tanpa harus menyetujui tiap attachment secara manual. Bagaimana cara membagikan Transit Gateway dan mengonfigurasi attachment-nya?'
    },
    options: [
      { en: 'Enable resource sharing with AWS Organizations in AWS RAM, share the Transit Gateway with the Organization/OU, enable Auto-accept shared attachments on the TGW, and attach each member VPC using dedicated /28 TGW subnets in each AZ.', id: 'Aktifkan resource sharing dengan AWS Organizations di AWS RAM, bagikan Transit Gateway ke Organization/OU, aktifkan Auto-accept shared attachments pada TGW, lalu pasang tiap member VPC memakai subnet khusus TGW /28 di setiap AZ.' },
      { en: 'Create 25 separate Transit Gateways—one in each member account—and peer them all to the Network account Direct Connect Gateway.', id: 'Buat 25 Transit Gateway terpisah di tiap member account lalu hubungkan semuanya ke Direct Connect Gateway akun Network.' },
      { en: 'Share the Direct Connect physical port directly via IAM cross-account roles and attach every member VPC to the physical port without a TGW.', id: 'Bagikan port fisik Direct Connect langsung lewat IAM cross-account role lalu pasang tiap member VPC ke port fisik tanpa TGW.' },
      { en: 'Export the Transit Gateway ID using a public S3 bucket policy so member accounts can attach automatically without AWS RAM.', id: 'Ekspor ID Transit Gateway lewat bucket policy S3 publik agar member account bisa attach otomatis tanpa AWS RAM.' }
    ],
    answer: 0,
    why: {
      en: 'AWS RAM integrated with AWS Organizations shares a single Transit Gateway across member accounts seamlessly; enabling Auto-accept shared attachments eliminates manual approval, and using dedicated /28 subnets per AZ for TGW ENIs follows AWS best practice for clean route table isolation.',
      id: 'AWS RAM yang terintegrasi dengan AWS Organizations membagikan satu Transit Gateway ke seluruh member account dengan mulus; Auto-accept shared attachments menghilangkan persetujuan manual, dan memakai subnet khusus /28 per AZ untuk ENI TGW memudahkan isolasi route table.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'Creating 25 separate TGWs wastes hourly attachment/peering costs and complicates routing instead of using a single shared TGW via RAM.', id: 'Membuat 25 TGW terpisah memboroskan biaya dan merumitkan routing dibandingkan berbagi satu TGW lewat AWS RAM.' },
      { en: 'IAM roles alone cannot attach member VPCs directly to a physical DX port; DX uses Hosted VIFs or a shared TGW via RAM.', id: 'IAM role saja tidak bisa memasang VPC ke port fisik DX; akses multi-akun memakai shared TGW via RAM atau Hosted VIF.' },
      { en: 'Member accounts cannot attach VPCs to another account TGW without an explicit AWS RAM resource share.', id: 'Member account tidak dapat menempelkan VPC ke TGW akun lain tanpa share eksplisit di AWS RAM.' }
    ],
    keywords: [
      ['25 member accounts in AWS Organizations', 'berbagi TGW lintas akun terpusat', 'AWS RAM + AWS Organizations'],
      ['without manually accepting every attachment', 'otomatis terima attachment baru', 'Auto-accept shared attachments + dedicated /28 TGW subnets']
    ],
    tip: {
      en: 'Multi-account TGW best practice: AWS RAM + Organizations + Auto-accept shared attachments + dedicated /28 TGW subnets per AZ.',
      id: 'Best practice TGW multi-akun: AWS RAM + Organizations + Auto-accept shared attachments + subnet khusus /28 per AZ.'
    }
  },
  {
    id: 'ans-d2-09',
    domain: 2,
    task: '2.1',
    q: {
      en: 'Before cutting over production hybrid traffic from an on-premises data center through a Direct Connect Gateway and Transit Gateway to a newly attached Production VPC, the network engineer wants to verify whether the Transit Gateway route tables contain a valid symmetric path (and no unintended blackhole routes) between the DXGW attachment and the Production VPC attachment. Which tool directly validates the TGW routing tables?',
      id: 'Sebelum memindahkan trafik produksi hybrid dari data center on-premises lewat Direct Connect Gateway dan Transit Gateway ke Production VPC yang baru dipasang, engineer jaringan ingin memastikan TGW route table memiliki jalur simetris yang valid (tanpa blackhole route tak sengaja) antara attachment DXGW dan attachment Production VPC. Alat mana yang langsung memvalidasi tabel rute TGW?'
    },
    options: [
      { en: 'Amazon GuardDuty Network Runtime Monitoring.', id: 'Amazon GuardDuty Network Runtime Monitoring.' },
      { en: 'AWS Transit Gateway Network Manager Route Analyzer.', id: 'AWS Transit Gateway Network Manager Route Analyzer.' },
      { en: 'Amazon CloudFront Origin Access Control diagnostics.', id: 'Diagnostik Amazon CloudFront Origin Access Control.' },
      { en: 'AWS Cost Explorer Data Transfer Analyzer.', id: 'AWS Cost Explorer Data Transfer Analyzer.' }
    ],
    answer: 1,
    why: {
      en: 'Transit Gateway Network Manager Route Analyzer specifically analyzes Transit Gateway route tables across attachments (VPC, DXGW, VPN, Peering, Connect) to verify both forward and return routing symmetry and pinpoint missing or blackhole routes before cutover.',
      id: 'Route Analyzer di AWS Transit Gateway Network Manager secara khusus menganalisis tabel rute TGW antar attachment (VPC, DXGW, VPN, Peering, Connect) untuk memverifikasi jalur pergi-pulang simetris serta menemukan rute hilang atau blackhole sebelum cutover.'
    },
    wrong: [
      { en: 'GuardDuty detects security threats rather than validating TGW route table symmetry.', id: 'GuardDuty mendeteksi ancaman keamanan, bukan memvalidasi simetri tabel rute TGW.' },
      { en: '', id: '' },
      { en: 'CloudFront OAC secures S3 origins and has no connection to Transit Gateway route tables.', id: 'CloudFront OAC mengamankan origin S3 dan tidak berhubungan dengan tabel rute Transit Gateway.' },
      { en: 'Cost Explorer analyzes billing and spending trends, not live TGW routing paths.', id: 'Cost Explorer menganalisis tagihan dan tren biaya, bukan jalur routing TGW.' }
    ],
    keywords: [
      ['Transit Gateway route tables', 'validasi jalur antar attachment di TGW', 'TGW Network Manager Route Analyzer'],
      ['valid symmetric path', 'cek rute pergi-pulang & blackhole di TGW', 'Route Analyzer']
    ],
    tip: {
      en: 'Validate TGW route table symmetry & blackholes → TGW Network Manager Route Analyzer (pair with VPC Reachability Analyzer for SG/NACL/VPC RT).',
      id: 'Validasi simetri tabel rute TGW & blackhole → TGW Network Manager Route Analyzer (padukan dengan VPC Reachability Analyzer untuk SG/NACL/VPC RT).'
    }
  },
  {
    id: 'ans-d2-10',
    domain: 2,
    task: '2.2',
    q: {
      en: 'An engineer creates an intra-Region VPC Peering connection between VPC-App (10.1.0.0/16) and VPC-DB (10.2.0.0/16) and updates both VPC route tables. Security architects want the RDS Security Group in VPC-DB to reference the App Server Security Group ID in VPC-App instead of hardcoding CIDR ranges, AND want public DNS hostnames of RDS to resolve to private IP addresses across the peering link. Which two requirements apply?',
      id: 'Seorang engineer membuat koneksi intra-Region VPC Peering antara VPC-App (10.1.0.0/16) dan VPC-DB (10.2.0.0/16) serta memperbarui route table kedua VPC. Arsitek keamanan ingin Security Group RDS di VPC-DB mereferensikan ID Security Group server aplikasi di VPC-App daripada mengetik CIDR, DAN ingin nama DNS publik RDS ter-resolve menjadi IP privat melintasi link peering. Dua syarat mana yang berlaku?'
    },
    options: [
      { en: 'Replace VPC Peering with AWS Transit Gateway because cross-VPC Security Group referencing only works over Transit Gateway.', id: 'Ganti VPC Peering dengan AWS Transit Gateway karena referensi Security Group lintas-VPC hanya bekerja di Transit Gateway.' },
      { en: 'Cross-VPC Security Group referencing is impossible across any AWS peering link; use Network ACLs instead.', id: 'Referensi Security Group lintas-VPC mustahil dilakukan di link peering AWS mana pun; gunakan Network ACL.' },
      { en: 'Intra-Region VPC Peering natively supports referencing peer Security Group IDs, and you must enable "DNS resolution from requester/accepter VPC" on the VPC Peering connection (with VPC enableDnsSupport and enableDnsHostnames enabled).', id: 'Intra-Region VPC Peering secara native mendukung referensi ID Security Group peer, dan kamu wajib mengaktifkan opsi "DNS resolution" pada koneksi VPC Peering (beserta enableDnsSupport & enableDnsHostnames di VPC).' },
      { en: 'Create a Route 53 Public Hosted Zone containing private 10.2.x.x A records so both VPCs can resolve private IPs.', id: 'Buat Route 53 Public Hosted Zone berisi A record privat 10.2.x.x agar kedua VPC bisa meresolve IP privat.' }
    ],
    answer: 2,
    why: {
      en: 'Security Group referencing across VPCs IS supported on intra-Region VPC Peering (note: NOT supported across Transit Gateway or inter-Region VPC Peering). Enabling DNS resolution on the peering connection makes public DNS hostnames resolve to private RFC 1918 IP addresses across the peer.',
      id: 'Referensi Security Group lintas VPC DIDUKUNG pada intra-Region VPC Peering (catatan: TIDAK didukung lewat Transit Gateway). Mengaktifkan opsi DNS resolution pada peering membuat hostname DNS publik ter-resolve menjadi IP privat di lintas peering.'
    },
    wrong: [
      { en: 'It is the exact opposite: cross-VPC Security Group referencing works over intra-Region VPC Peering, NOT over Transit Gateway.', id: 'Justru kebalikannya: referensi Security Group lintas VPC bekerja di intra-Region VPC Peering, BUKAN di Transit Gateway.' },
      { en: 'Intra-Region VPC Peering explicitly supports cross-VPC Security Group referencing (even across different AWS accounts).', id: 'Intra-Region VPC Peering secara resmi mendukung referensi Security Group lintas VPC (termasuk lintas akun AWS).' },
      { en: '', id: '' },
      { en: 'You should not publish private RDS IPs in a Public Hosted Zone when native peering DNS resolution handles it cleanly.', id: 'Tidak perlu mempublikasikan IP privat RDS di Public Hosted Zone karena fitur DNS resolution di VPC Peering sudah menanganinya.' }
    ],
    keywords: [
      ['reference the App Server Security Group ID in VPC-App', 'referensi SG lintas VPC', 'Hanya didukung pada intra-Region VPC Peering (BUKAN TGW)'],
      ['public DNS hostnames of RDS to resolve to private IP addresses', 'DNS publik resolve jadi IP privat di peering', 'Aktifkan DNS resolution pada koneksi VPC Peering']
    ],
    tip: {
      en: 'Cross-VPC SG referencing works ONLY on intra-Region VPC Peering (never TGW) · Enable Peering DNS resolution for private IP answers.',
      id: 'Referensi SG lintas VPC HANYA bekerja di intra-Region VPC Peering (tidak di TGW) · Aktifkan Peering DNS resolution untuk IP privat.'
    }
  },
  {
    id: 'ans-d2-11',
    domain: 2,
    task: '2.2',
    q: {
      en: 'An engineer needs to change the custom NTP and domain-name settings distributed via DHCP to all EC2 instances inside a production VPC. When opening the existing DHCP Option Set in the console, there is no Edit button. How must the engineer implement this change?',
      id: 'Seorang engineer perlu mengubah pengaturan NTP dan domain-name kustom yang dibagikan lewat DHCP ke seluruh instance EC2 di dalam VPC produksi. Saat membuka DHCP Option Set yang ada di console, tidak ada tombol Edit. Bagaimana engineer harus mengimplementasikan perubahan ini?'
    },
    options: [
      { en: 'Modify the existing DHCP Option Set using the AWS CLI modify-vpc-dhcp-options command.', id: 'Modifikasi DHCP Option Set yang ada menggunakan perintah AWS CLI modify-vpc-dhcp-options.' },
      { en: 'Delete the existing VPC and recreate all subnets with the updated DHCP parameters.', id: 'Hapus VPC yang ada lalu buat ulang seluruh subnet dengan parameter DHCP terbaru.' },
      { en: 'Restart the Amazon VPC Internet Gateway to force a refresh of the DHCP Option Set.', id: 'Restart Internet Gateway VPC untuk memaksa pembaruan DHCP Option Set.' },
      { en: 'Create a new DHCP Option Set with the updated settings, associate the new set with the VPC, and wait for instances to renew their DHCP leases (or explicitly renew/reboot) because DHCP Option Sets are immutable.', id: 'Buat DHCP Option Set baru dengan konfigurasi terbaru, asosiasikan set baru ke VPC, lalu tunggu instance memperbarui DHCP lease-nya (atau renew/reboot) karena DHCP Option Set bersifat immutable.' }
    ],
    answer: 3,
    why: {
      en: 'AWS VPC DHCP Option Sets are immutable once created. To change any option, you create a new DHCP Option Set, associate it with the VPC, and existing instances pick up the new settings within hours upon DHCP lease renewal (or immediately after forcing a lease renewal/reboot).',
      id: 'DHCP Option Set di Amazon VPC bersifat immutable (tidak bisa diedit setelah dibuat). Untuk mengubah pengaturan, buat DHCP Option Set baru lalu asosiasikan ke VPC; instance lama akan menerimanya saat DHCP lease diperbarui (atau setelah renew/reboot).'
    },
    wrong: [
      { en: 'No modify API exists for DHCP Option Sets because they are strictly immutable.', id: 'Tidak ada API modify untuk DHCP Option Set karena sifatnya immutable.' },
      { en: 'Recreating the entire VPC is unnecessary and destructive when you can simply associate a new DHCP Option Set.', id: 'Membuat ulang seluruh VPC tidak perlu dan merusak karena cukup mengasosiasikan DHCP Option Set baru.' },
      { en: 'Internet Gateways cannot be restarted by users and do not manage VPC DHCP options.', id: 'Internet Gateway tidak bisa di-restart oleh pengguna dan tidak mengelola opsi DHCP VPC.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['DHCP Option Set', 'konfigurasi DHCP di VPC tidak punya tombol Edit', 'DHCP Option Set bersifat immutable'],
      ['no Edit button', 'cara mengubah opsi DHCP VPC', 'Buat DHCP Option Set baru + asosiasikan ke VPC + renew lease']
    ],
    tip: {
      en: 'DHCP Option Sets are IMMUTABLE → Create a new one → Associate with VPC → Renew DHCP lease.',
      id: 'DHCP Option Sets bersifat IMMUTABLE → Buat baru → Asosiasikan ke VPC → Perbarui DHCP lease.'
    }
  },
  {
    id: 'ans-d2-12',
    domain: 2,
    task: '2.2',
    q: {
      en: 'A SaaS provider exposes its internal analytics API to customer VPCs via AWS PrivateLink (NLB + VPC Endpoint Service). Customers currently have to connect using ugly auto-generated endpoint DNS names like vpce-0123abcd.us-east-1.vpce.amazonaws.com, but want to call analytics.saasvendor.com seamlessly so TLS certificates match without code changes. What must the provider configure?',
      id: 'Sebuah penyedia SaaS mengekspos API analitik internalnya ke VPC pelanggan via AWS PrivateLink (NLB + VPC Endpoint Service). Pelanggan saat ini harus memakai nama DNS endpoint acak seperti vpce-0123abcd.us-east-1.vpce.amazonaws.com, padahal mereka ingin memanggil analytics.saasvendor.com agar sertifikat TLS cocok tanpa ubah kode. Apa yang harus dikonfigurasi penyedia?'
    },
    options: [
      { en: 'Configure a Private DNS name (analytics.saasvendor.com) on the VPC Endpoint Service, prove domain ownership by adding the AWS-provided TXT record to the public DNS zone, and have customers enable Private DNS on their Interface VPC Endpoint.', id: 'Konfigurasikan Private DNS name (analytics.saasvendor.com) pada VPC Endpoint Service, buktikan kepemilikan domain dengan menambahkan TXT record dari AWS ke zona DNS publik, dan minta pelanggan mengaktifkan Private DNS pada Interface VPC Endpoint mereka.' },
      { en: 'Create a VPC Peering connection with every customer VPC so customers can share the provider Private Hosted Zone.', id: 'Buat koneksi VPC Peering ke semua VPC pelanggan agar pelanggan bisa berbagi Private Hosted Zone penyedia.' },
      { en: 'Add a CNAME record in the provider Public Hosted Zone pointing analytics.saasvendor.com to the private RFC 1918 IP of the provider NLB.', id: 'Tambahkan CNAME record di Public Hosted Zone penyedia yang mengarahkan analytics.saasvendor.com ke IP privat RFC 1918 NLB penyedia.' },
      { en: 'Enable Proxy Protocol v2 on the NLB so the consumer VPC automatically rewrites DNS queries to analytics.saasvendor.com.', id: 'Aktifkan Proxy Protocol v2 pada NLB agar VPC konsumen otomatis menulis ulang query DNS menjadi analytics.saasvendor.com.' }
    ],
    answer: 0,
    why: {
      en: 'AWS PrivateLink supports custom Private DNS names on a VPC Endpoint Service. Once the provider verifies domain ownership via a DNS TXT record and consumers enable Private DNS on their Interface VPC Endpoint, Route 53 automatically creates a hidden AWS-managed private hosted zone in the consumer VPC resolving analytics.saasvendor.com to the consumer Interface Endpoint ENI IPs.',
      id: 'AWS PrivateLink mendukung Private DNS name kustom pada VPC Endpoint Service. Setelah penyedia memverifikasi kepemilikan domain lewat TXT record dan konsumen mengaktifkan Private DNS pada Interface VPC Endpoint, AWS otomatis meresolve analytics.saasvendor.com ke IP ENI Interface Endpoint konsumen.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'VPC Peering defeats the isolation and overlap-handling benefits of PrivateLink and does not share Private Hosted Zones automatically.', id: 'VPC Peering menghilangkan manfaat isolasi dan CIDR overlap PrivateLink serta tidak otomatis membagikan PHZ.' },
      { en: 'Pointing a public record to the provider private NLB IP does not work because consumer traffic must hit the consumer local Interface Endpoint ENI IP.', id: 'Mengarahkan record publik ke IP privat NLB penyedia gagal karena trafik konsumen harus menuju IP ENI Interface Endpoint di VPC konsumen.' },
      { en: 'Proxy Protocol v2 adds client connection metadata to TCP payloads; it has nothing to do with DNS resolution.', id: 'Proxy Protocol v2 hanya menambahkan metadata koneksi ke payload TCP, bukan mengatur resolusi DNS.' }
    ],
    keywords: [
      ['AWS PrivateLink', 'nama domain ramah di PrivateLink', 'Private DNS name di VPC Endpoint Service'],
      ['analytics.saasvendor.com seamlessly so TLS certificates match', 'verifikasi kepemilikan domain', 'TXT record di DNS publik + aktifkan Private DNS di Interface Endpoint']
    ],
    tip: {
      en: 'Friendly domain name over PrivateLink → VPC Endpoint Service Private DNS + TXT domain verification + enable Private DNS on consumer Interface Endpoint.',
      id: 'Nama domain ramah di PrivateLink → Private DNS di Endpoint Service + verifikasi TXT + aktifkan Private DNS di Interface Endpoint konsumen.'
    }
  },
  {
    id: 'ans-d2-13',
    domain: 2,
    task: '2.2',
    q: {
      en: 'A security team maintains a list of 18 corporate branch office public CIDR blocks that must be allowed in 40 Security Groups and routed across 15 VPC route tables spanning 12 AWS accounts. Whenever a branch office IP changes, engineers currently edit dozens of Security Groups and route tables manually. Which AWS networking feature centralizes and simplifies this across all 12 accounts?',
      id: 'Tim keamanan memelihara daftar 18 blok CIDR publik kantor cabang yang harus diizinkan di 40 Security Groups dan dirutekan di 15 VPC route table lintas 12 akun AWS. Setiap kali IP cabang berubah, engineer harus mengedit puluhan SG dan route table secara manual. Fitur jaringan AWS mana yang memusatkan dan menyederhanakan ini lintas 12 akun?'
    },
    options: [
      { en: 'AWS-Managed Prefix Lists for Amazon S3 and DynamoDB.', id: 'AWS-Managed Prefix Lists untuk Amazon S3 dan DynamoDB.' },
      { en: 'A Customer-Managed Prefix List created in a central Network account, shared across the 12 accounts via AWS RAM, and referenced in both Security Groups and VPC route tables.', id: 'Customer-Managed Prefix List yang dibuat di akun Network pusat, dibagikan ke 12 akun lewat AWS RAM, lalu direferensikan di Security Groups dan VPC route tables.' },
      { en: 'A single shared Network ACL distributed across accounts via AWS RAM.', id: 'Satu Network ACL bersama yang dibagikan lintas akun via AWS RAM.' },
      { en: 'A Route 53 IP-based routing CIDR collection attached directly to VPC Security Groups.', id: 'CIDR collection Route 53 IP-based routing yang dipasang langsung ke VPC Security Groups.' }
    ],
    answer: 1,
    why: {
      en: 'Customer-Managed Prefix Lists group multiple CIDR blocks into a single versioned object that can be shared across AWS accounts via AWS RAM and referenced directly inside both Security Group rules and VPC route tables—so updating one prefix list updates all 12 accounts at once.',
      id: 'Customer-Managed Prefix Lists mengelompokkan banyak blok CIDR menjadi satu objek berversi yang dapat dibagikan lintas akun lewat AWS RAM dan direferensikan langsung di Security Group maupun VPC route table—cukup ubah satu tempat, semua akun ikut terbarui.'
    },
    wrong: [
      { en: 'AWS-Managed Prefix Lists only contain AWS service IP ranges (like S3, DynamoDB, CloudFront), not customer corporate branch CIDRs.', id: 'AWS-Managed Prefix Lists hanya berisi rentang IP layanan AWS, bukan CIDR kantor cabang pelanggan.' },
      { en: '', id: '' },
      { en: 'Network ACLs cannot be shared independently across accounts via AWS RAM (only subnets in VPC Sharing) and cannot be referenced in route tables.', id: 'Network ACL tidak bisa dibagikan mandiri lewat AWS RAM dan tidak bisa dipakai di route table.' },
      { en: 'Route 53 CIDR collections are strictly for Route 53 IP-based DNS routing and cannot be attached to Security Groups or VPC route tables.', id: 'CIDR collection Route 53 hanya untuk routing DNS berbasis IP di Route 53, bukan untuk SG atau VPC route table.' }
    ],
    keywords: [
      ['18 corporate branch office public CIDR blocks', 'daftar CIDR korporat kustom', 'Customer-Managed Prefix List'],
      ['40 Security Groups and routed across 15 VPC route tables spanning 12 AWS accounts', 'referensi di SG & route table lintas akun', 'Share Customer-Managed Prefix List via AWS RAM']
    ],
    tip: {
      en: 'Reusable corporate CIDRs across SG + route tables + multiple accounts → Customer-Managed Prefix List shared via AWS RAM.',
      id: 'Daftar CIDR korporat reusable di SG + route table + lintas akun → Customer-Managed Prefix List dibagikan via AWS RAM.'
    }
  },
  {
    id: 'ans-d2-14',
    domain: 2,
    task: '2.2',
    q: {
      en: 'A development team is implementing microservice discovery and service-to-service traffic routing for a new greenfield Amazon ECS on Fargate deployment. A legacy architecture document mentions AWS App Mesh, while a colleague suggests Amazon ECS Service Connect, AWS Cloud Map, or Amazon VPC Lattice. What is the right current AWS recommendation?',
      id: 'Sebuah tim developer sedang mengimplementasikan service discovery dan routing antar-microservice untuk deployment baru Amazon ECS on Fargate. Dokumen arsitektur lama menyebut AWS App Mesh, sementara rekan kerja menyarankan Amazon ECS Service Connect, AWS Cloud Map, atau Amazon VPC Lattice. Apa rekomendasi AWS terkini yang tepat?'
    },
    options: [
      { en: 'Deploy AWS App Mesh because it is the newest AWS-recommended service mesh for greenfield ECS workloads.', id: 'Deploy AWS App Mesh karena merupakan service mesh terbaru yang direkomendasikan AWS untuk workload ECS baru.' },
      { en: 'Deploy AWS App Mesh sidecars only on EC2 launch types and disable AWS Cloud Map.', id: 'Deploy sidecar AWS App Mesh hanya pada EC2 launch type lalu nonaktifkan AWS Cloud Map.' },
      { en: 'Do NOT use AWS App Mesh for new designs because AWS App Mesh is discontinued (end of support announced); use Amazon ECS Service Connect (backed by AWS Cloud Map) or Amazon VPC Lattice instead.', id: 'JANGAN gunakan AWS App Mesh untuk desain baru karena AWS App Mesh sudah dihentikan (end of support diumumkan); gunakan Amazon ECS Service Connect (didukung AWS Cloud Map) atau Amazon VPC Lattice.' },
      { en: 'Use VPC Flow Logs and DHCP Option Sets to provide L7 service discovery between ECS Fargate tasks.', id: 'Gunakan VPC Flow Logs dan DHCP Option Sets untuk menyediakan service discovery L7 antar task ECS Fargate.' }
    ],
    answer: 2,
    why: {
      en: 'AWS App Mesh is discontinued (end of support announced) and must never be chosen for new architectures. For modern ECS microservice discovery and networking, use Amazon ECS Service Connect (which integrates with AWS Cloud Map) or Amazon VPC Lattice for cross-VPC/cross-compute L7 networking.',
      id: 'AWS App Mesh sudah dihentikan (end of support diumumkan) sehingga jangan pernah dipilih untuk desain baru. Gunakan Amazon ECS Service Connect (berbasis AWS Cloud Map) untuk microservice ECS, atau Amazon VPC Lattice untuk networking L7 lintas VPC/compute.'
    },
    wrong: [
      { en: 'AWS App Mesh is discontinued and AWS directs customers to migrate to ECS Service Connect or Amazon VPC Lattice.', id: 'AWS App Mesh sudah dihentikan dan AWS mengarahkan migrasi ke ECS Service Connect atau Amazon VPC Lattice.' },
      { en: 'Using discontinued App Mesh on EC2 still violates current AWS guidance for new architectures.', id: 'Tetap memakai App Mesh yang sudah dihentikan di EC2 bertentangan dengan panduan AWS terkini.' },
      { en: '', id: '' },
      { en: 'VPC Flow Logs are for traffic logging and DHCP Option Sets configure DNS/NTP—neither provides microservice discovery.', id: 'VPC Flow Logs untuk logging trafik dan DHCP Option Sets untuk DNS/NTP—keduanya bukan service discovery.' }
    ],
    keywords: [
      ['new greenfield Amazon ECS on Fargate', 'desain baru microservice ECS', 'Amazon ECS Service Connect (+ Cloud Map) / VPC Lattice'],
      ['AWS App Mesh', 'layanan lama yang sudah dihentikan', 'App Mesh discontinued — jangan pilih untuk desain baru']
    ],
    tip: {
      en: 'AWS App Mesh is DISCONTINUED → never pick it for new designs; use Amazon ECS Service Connect (with Cloud Map) or Amazon VPC Lattice.',
      id: 'AWS App Mesh SUDAH DIHENTIKAN → jangan pilih untuk desain baru; gunakan Amazon ECS Service Connect (dengan Cloud Map) atau Amazon VPC Lattice.'
    }
  },
  {
    id: 'ans-d2-15',
    domain: 2,
    task: '2.2',
    q: {
      en: 'Remote engineers need encrypted access to private VPC resources and on-premises systems reachable via Transit Gateway. Security requires integrating user login with the company Okta SAML 2.0 Identity Provider and enforcing per-group network authorization rules (so DB admins can reach the DB subnet while developers can only reach the App subnet). Which service and authentication setup should be implemented?',
      id: 'Engineer remote membutuhkan akses terenkripsi ke resource VPC privat dan sistem on-premises lewat Transit Gateway. Tim keamanan mewajibkan login terintegrasi dengan Identity Provider SAML 2.0 Okta perusahaan serta aturan otorisasi jaringan per grup (admin DB bisa ke subnet DB, developer hanya ke subnet App). Layanan dan pengaturan autentikasi mana yang harus diimplementasikan?'
    },
    options: [
      { en: 'AWS Site-to-Site VPN with static BGP routes per developer laptop.', id: 'AWS Site-to-Site VPN dengan rute BGP statis untuk setiap laptop developer.' },
      { en: 'Amazon Cognito Identity Pools attached directly to a Network Load Balancer.', id: 'Amazon Cognito Identity Pools yang dipasang langsung ke Network Load Balancer.' },
      { en: 'AWS Direct Connect Hosted Connection terminated on each remote employee home router.', id: 'AWS Direct Connect Hosted Connection yang dipasang di router rumah setiap karyawan remote.' },
      { en: 'AWS Client VPN endpoint configured with Federated Authentication (SAML 2.0 with Okta), split-tunnel or full-tunnel routing to VPC/TGW, and Client VPN Authorization Rules scoped by IdP group ID.', id: 'Endpoint AWS Client VPN dengan Federated Authentication (SAML 2.0 dengan Okta), routing ke VPC/TGW, serta Client VPN Authorization Rules berbasis ID grup IdP.' }
    ],
    answer: 3,
    why: {
      en: 'AWS Client VPN is a managed OpenVPN-based remote access service that natively supports SAML 2.0 federated authentication (e.g., Okta or IAM Identity Center), Active Directory, or mutual certificates, and enforces fine-grained Authorization Rules per user group for target VPC and on-premises CIDRs.',
      id: 'AWS Client VPN adalah layanan VPN remote terkelola berbasis OpenVPN yang mendukung autentikasi federasi SAML 2.0 (Okta/IAM Identity Center), Active Directory, atau mutual certificate, serta menerapkan Authorization Rules per grup user untuk CIDR VPC dan on-premises.'
    },
    wrong: [
      { en: 'Site-to-Site VPN connects fixed corporate network gateways, not roaming individual laptops with SAML login.', id: 'Site-to-Site VPN menghubungkan gateway jaringan kantor tetap, bukan laptop karyawan remote dengan login SAML.' },
      { en: 'NLB does not support Cognito authentication and is not a remote access VPN solution.', id: 'NLB tidak mendukung autentikasi Cognito dan bukan solusi VPN akses remote.' },
      { en: 'Direct Connect is for data center/colocation fiber circuits, not home routers of remote employees.', id: 'Direct Connect ditujukan untuk fiber data center/colocation, bukan router rumah karyawan.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['Remote engineers', 'akses VPN karyawan remote ke VPC & on-prem', 'AWS Client VPN'],
      ['Okta SAML 2.0 Identity Provider', 'autentikasi federasi SAML 2.0', 'Client VPN Federated Authentication (SAML 2.0)'],
      ['per-group network authorization rules', 'izin akses subnet berbeda per grup', 'Client VPN Authorization Rules berbasis grup']
    ],
    tip: {
      en: 'Remote users + SAML 2.0 / AD / Mutual Cert + group-based subnet authorization → AWS Client VPN.',
      id: 'Pengguna remote + SAML 2.0 / AD / Mutual Cert + otorisasi subnet per grup → AWS Client VPN.'
    }
  },
  {
    id: 'ans-d2-16',
    domain: 2,
    task: '2.2',
    q: {
      en: 'An enterprise replaces a legacy Transit VPC (which ran third-party EC2 virtual routers with IPsec VPNs to every spoke VPC) with an AWS Transit Gateway hub-and-spoke topology. Spoke VPCs belong to three isolation zones (Prod, Staging, Dev) and must inspect all traffic between zones through a central Inspection VPC running stateful firewalls. How should the Transit Gateway route tables be structured?',
      id: 'Sebuah perusahaan mengganti Transit VPC lama (yang menjalankan router virtual EC2 + VPN IPsec ke tiap spoke VPC) dengan topologi hub-and-spoke AWS Transit Gateway. Spoke VPC terbagi ke tiga zona isolasi (Prod, Staging, Dev) dan semua trafik antar-zona wajib melewati Inspection VPC pusat berfirewall stateful. Bagaimana struktur TGW route tables yang tepat?'
    },
    options: [
      { en: 'Associate Prod, Staging, and Dev VPC attachments with a Spoke TGW Route Table containing a static 0.0.0.0/0 route to the Inspection VPC attachment; associate the Inspection VPC attachment (with Appliance Mode enabled) with an Inspection TGW Route Table that propagates all spoke VPC CIDRs.', id: 'Asosiasikan attachment VPC Prod, Staging, dan Dev ke Spoke TGW Route Table yang berisi static route 0.0.0.0/0 ke attachment Inspection VPC; asosiasikan attachment Inspection VPC (dengan Appliance Mode aktif) ke Inspection TGW Route Table yang mempropagasi semua CIDR spoke VPC.' },
      { en: 'Put every VPC attachment (Prod, Staging, Dev, and Inspection) into the single default TGW Route Table with full propagation enabled so packets automatically visit the firewall first.', id: 'Masukkan seluruh attachment VPC (Prod, Staging, Dev, Inspection) ke satu default TGW Route Table dengan propagasi penuh agar paket otomatis mampir ke firewall dulu.' },
      { en: 'Disable Appliance Mode on the Inspection VPC attachment so Transit Gateway sprays return packets across all AZs for better firewall utilization.', id: 'Matikan Appliance Mode pada attachment Inspection VPC agar Transit Gateway menyebar paket balik ke semua AZ demi utilisasi firewall lebih baik.' },
      { en: 'Create VPC Peering links between Prod, Staging, and Dev so traffic bypasses the Transit Gateway and goes straight to the Inspection VPC.', id: 'Buat VPC Peering antara Prod, Staging, dan Dev agar trafik melewati TGW dan langsung masuk Inspection VPC.' }
    ],
    answer: 0,
    why: {
      en: 'Separating a Spoke TGW Route Table (with 0.0.0.0/0 static → Inspection VPC, no direct spoke-to-spoke propagation) from an Inspection TGW Route Table (which propagates all spoke CIDRs) forces every inter-VPC flow through the Inspection VPC. Enabling Appliance Mode on the Inspection VPC TGW attachment guarantees forward and return flows hit the exact same AZ firewall.',
      id: 'Memisahkan Spoke TGW Route Table (static 0.0.0.0/0 → Inspection VPC tanpa propagasi antar-spoke) dari Inspection TGW Route Table (mempropagasi semua CIDR spoke) memaksa seluruh trafik antar-VPC melewati Inspection VPC. Appliance Mode pada attachment Inspection VPC memastikan trafik pergi dan pulang selalu masuk firewall di AZ yang sama.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'Full propagation in a single default TGW Route Table lets Prod, Staging, and Dev route directly to each other, completely bypassing the Inspection VPC.', id: 'Propagasi penuh di satu TGW Route Table membuat Prod, Staging, dan Dev langsung terhubung satu sama lain dan melewati Inspection VPC.' },
      { en: 'Disabling Appliance Mode causes cross-AZ asymmetric routing on stateful firewalls, resulting in dropped return packets.', id: 'Mematikan Appliance Mode memicu asymmetric routing lintas AZ pada firewall stateful sehingga paket balik di-drop.' },
      { en: 'Direct VPC Peering between spokes would bypass the Inspection VPC completely.', id: 'VPC Peering langsung antar spoke justru melewati Inspection VPC sepenuhnya.' }
    ],
    keywords: [
      ['central Inspection VPC running stateful firewalls', 'inspeksi terpusat lewat TGW', 'Spoke RT (0.0.0.0/0 → Inspection) + Inspection RT (propagate spokes)'],
      ['stateful firewalls', 'mencegah asymmetric drop lintas AZ', 'Wajib aktifkan Appliance Mode di TGW attachment Inspection VPC']
    ],
    tip: {
      en: 'Centralized TGW Inspection: Spoke RT (0.0.0.0/0 → Inspection VPC) + Inspection RT (propagates spokes) + Appliance Mode ON!',
      id: 'Inspeksi TGW Terpusat: Spoke RT (0.0.0.0/0 → Inspection VPC) + Inspection RT (propagate spokes) + Appliance Mode ON!'
    }
  },
  {
    id: 'ans-d2-17',
    domain: 2,
    task: '2.2',
    q: {
      en: 'A company integrates its on-premises MPLS WAN with AWS across two Regions (us-east-1 and us-west-2) by connecting MPLS provider edge routers to Direct Connect colocation ports attached to a Direct Connect Gateway, which connects to Transit Gateways in both Regions. A spoke VPC in us-east-1 needs to reach both MPLS branch offices and a spoke VPC in us-west-2. What must be configured to allow us-east-1 and us-west-2 VPCs to communicate?',
      id: 'Sebuah perusahaan mengintegrasikan WAN MPLS on-premises ke AWS di dua Region (us-east-1 dan us-west-2) lewat port Direct Connect yang terpasang ke Direct Connect Gateway lalu ke Transit Gateway di kedua Region. Spoke VPC di us-east-1 perlu mengakses kantor cabang MPLS sekaligus spoke VPC di us-west-2. Apa yang wajib dikonfigurasi agar VPC us-east-1 dan us-west-2 bisa berkomunikasi?'
    },
    options: [
      { en: 'Nothing extra—the Direct Connect Gateway automatically routes traffic between the us-east-1 Transit Gateway and the us-west-2 Transit Gateway.', id: 'Tidak perlu apa pun—Direct Connect Gateway otomatis merutekan trafik antara Transit Gateway us-east-1 dan us-west-2.' },
      { en: 'Establish a Transit Gateway Inter-Region Peering attachment between the us-east-1 TGW and us-west-2 TGW and configure static routes on both TGW route tables, because Direct Connect Gateway does not route traffic between two TGWs/VPCs.', id: 'Buat TGW Inter-Region Peering attachment antara TGW us-east-1 dan TGW us-west-2 lalu tambahkan static routes di kedua TGW route table, karena Direct Connect Gateway tidak merutekan trafik antar dua TGW/VPC.' },
      { en: 'Enable Direct Connect SiteLink on the Transit VIFs so the two Transit Gateways route VPC-to-VPC traffic through the DX Gateway.', id: 'Aktifkan Direct Connect SiteLink pada Transit VIF agar kedua Transit Gateway bisa merutekan trafik VPC-to-VPC lewat DX Gateway.' },
      { en: 'Enable BGP route propagation between the two Transit Gateways via a Route 53 Private Hosted Zone.', id: 'Aktifkan propagasi rute BGP antara kedua Transit Gateway melalui Route 53 Private Hosted Zone.' }
    ],
    answer: 1,
    why: {
      en: 'A Direct Connect Gateway NEVER provides VPC-to-VPC or TGW-to-TGW transit (and SiteLink only provides on-prem site-to-site routing). To connect the us-east-1 and us-west-2 Transit Gateways, create a TGW Inter-Region Peering attachment with static routes in both TGW route tables.',
      id: 'Direct Connect Gateway TIDAK PERNAH menyediakan transit VPC↔VPC atau TGW↔TGW (dan SiteLink hanya untuk site-to-site on-prem). Untuk menghubungkan TGW us-east-1 dan us-west-2, buat TGW Inter-Region Peering beserta static routes di kedua TGW route table.'
    },
    wrong: [
      { en: 'Direct Connect Gateway strictly blocks transit routing between associated VGWs or Transit Gateways.', id: 'Direct Connect Gateway secara ketat tidak menyediakan transit routing antar VGW atau Transit Gateway.' },
      { en: '', id: '' },
      { en: 'Direct Connect SiteLink enables site-to-site routing between on-premises DX locations, NOT VPC-to-VPC or TGW-to-TGW routing.', id: 'Direct Connect SiteLink hanya mengaktifkan routing site-to-site antar lokasi on-prem DX, BUKAN antar VPC/TGW.' },
      { en: 'Route 53 Private Hosted Zones handle DNS name resolution, not IP routing or BGP propagation.', id: 'Route 53 Private Hosted Zone menangani resolusi DNS, bukan IP routing atau propagasi BGP.' }
    ],
    keywords: [
      ['Direct Connect Gateway', 'DXGW tidak mendukung TGW↔TGW / VPC↔VPC', 'Buat TGW Inter-Region Peering + static routes'],
      ['us-east-1 and us-west-2 VPCs to communicate', 'konektivitas antar-Region TGW', 'TGW Inter-Region Peering (static routes)']
    ],
    tip: {
      en: 'DXGW = on-prem ↔ multi-Region VPCs (never VPC↔VPC/TGW↔TGW). For Region-to-Region TGW traffic → TGW Inter-Region Peering + static routes.',
      id: 'DXGW = on-prem ↔ VPC multi-Region (tidak pernah VPC↔VPC/TGW↔TGW). Untuk TGW lintas Region → TGW Inter-Region Peering + static routes.'
    }
  },
  {
    id: 'ans-d2-18',
    domain: 2,
    task: '2.2',
    q: {
      en: 'An enterprise runs containerized workloads in private subnets with no internet access (no NAT Gateway, no IGW) that must pull Docker images from Amazon ECR. After creating Interface VPC Endpoints for com.amazonaws.<region>.ecr.api and com.amazonaws.<region>.ecr.dkr, image pulls still time out while fetching image layers. What missing endpoint must be implemented?',
      id: 'Sebuah perusahaan menjalankan container di private subnet tanpa akses internet (tanpa NAT Gateway, tanpa IGW) yang harus menarik image Docker dari Amazon ECR. Setelah membuat Interface VPC Endpoints untuk ecr.api dan ecr.dkr, proses pull image tetap timeout saat mengunduh layer image. Endpoint apa yang masih kurang?'
    },
    options: [
      { en: 'An Interface VPC Endpoint for Amazon ECS Telemetry.', id: 'Interface VPC Endpoint untuk Amazon ECS Telemetry.' },
      { en: 'A Transit Gateway Connect attachment to Docker Hub.', id: 'Transit Gateway Connect attachment menuju Docker Hub.' },
      { en: 'A Gateway VPC Endpoint (free) for Amazon S3 attached to the private subnet route table, because Amazon ECR stores container image layers in Amazon S3.', id: 'Gateway VPC Endpoint (gratis) untuk Amazon S3 yang dipasang ke route table private subnet, karena Amazon ECR menyimpan layer image container di Amazon S3.' },
      { en: 'A Route 53 Resolver Outbound Endpoint pointing to public DNS 8.8.8.8.', id: 'Route 53 Resolver Outbound Endpoint yang mengarah ke DNS publik 8.8.8.8.' }
    ],
    answer: 2,
    why: {
      en: 'Private Amazon ECR image pulls require THREE VPC Endpoints: Interface endpoints for ecr.api (authentication/API) and ecr.dkr (Docker registry), PLUS a Gateway VPC Endpoint for Amazon S3 because ECR stores the actual image layers in S3.',
      id: 'Pull image Amazon ECR di subnet privat murni membutuhkan TIGA VPC Endpoint: Interface endpoint ecr.api dan ecr.dkr, DITAMBAH Gateway VPC Endpoint untuk Amazon S3 karena layer image ECR disimpan di S3.'
    },
    wrong: [
      { en: 'ECS telemetry endpoints do not serve container image layer downloads from S3.', id: 'Endpoint telemetri ECS tidak melayani unduhan layer image container dari S3.' },
      { en: 'TGW Connect is for SD-WAN GRE+BGP integration and cannot pull private ECR layers from S3.', id: 'TGW Connect untuk integrasi SD-WAN GRE+BGP, bukan untuk mengunduh layer ECR dari S3.' },
      { en: '', id: '' },
      { en: 'DNS resolution is not the bottleneck; without an S3 Gateway Endpoint (or NAT), the private subnet has no route to fetch S3 image layer objects.', id: 'Masalahnya bukan DNS; tanpa S3 Gateway Endpoint, private subnet tidak punya rute untuk mengunduh layer image di S3.' }
    ],
    keywords: [
      ['Amazon ECR', 'pull image container di subnet privat tanpa NAT/IGW', 'Butuh ecr.api + ecr.dkr + S3 Gateway VPC Endpoint'],
      ['fetching image layers', 'layer image ECR disimpan di S3', 'Tambahkan Gateway VPC Endpoint untuk Amazon S3 (gratis)']
    ],
    tip: {
      en: 'Private ECR pulls without NAT/IGW require: ecr.api (Interface) + ecr.dkr (Interface) + S3 (Gateway Endpoint)!',
      id: 'Pull ECR privat tanpa NAT/IGW wajib punya: ecr.api (Interface) + ecr.dkr (Interface) + S3 (Gateway Endpoint)!'
    }
  },
  {
    id: 'ans-d2-19',
    domain: 2,
    task: '2.3',
    q: {
      en: 'A company manages its root domain example.com in a central Route 53 Public Hosted Zone (Account A). The Payments team owns Account B and wants full autonomous control to create and update DNS records under payments.example.com without getting IAM access to Account A. How should the engineer implement subdomain delegation?',
      id: 'Sebuah perusahaan mengelola root domain example.com di Route 53 Public Hosted Zone pusat (Akun A). Tim Payments memiliki Akun B dan ingin kendali mandiri penuh untuk membuat dan memperbarui record DNS di bawah payments.example.com tanpa diberi akses IAM ke Akun A. Bagaimana engineer mengimplementasikan delegasi subdomain?'
    },
    options: [
      { en: 'Create a CNAME record for payments.example.com in Account A pointing to Account B AWS account ID.', id: 'Buat CNAME record untuk payments.example.com di Akun A yang menunjuk ke ID akun AWS Akun B.' },
      { en: 'Share the example.com Public Hosted Zone to Account B using AWS RAM.', id: 'Bagikan Public Hosted Zone example.com ke Akun B memakai AWS RAM.' },
      { en: 'Create a PTR record in Account B and link it to Account A using a Route 53 Resolver Inbound Endpoint.', id: 'Buat PTR record di Akun B lalu hubungkan ke Akun A memakai Route 53 Resolver Inbound Endpoint.' },
      { en: 'Create a Public Hosted Zone for payments.example.com in Account B, copy its four assigned NS (Name Server) values, and create an NS record set for payments.example.com inside the parent example.com hosted zone in Account A.', id: 'Buat Public Hosted Zone untuk payments.example.com di Akun B, salin keempat nilai NS (Name Server)-nya, lalu buat record set NS untuk payments.example.com di dalam parent hosted zone example.com di Akun A.' }
    ],
    answer: 3,
    why: {
      en: 'Standard DNS subdomain delegation across accounts works by creating a dedicated hosted zone for the subdomain (payments.example.com) in Account B and adding an NS record in the parent hosted zone (example.com in Account A) containing Account B four authoritative name servers.',
      id: 'Delegasi subdomain DNS lintas akun dilakukan dengan membuat hosted zone khusus subdomain (payments.example.com) di Akun B, lalu menambahkan record NS di parent hosted zone (example.com di Akun A) berisi 4 authoritative name servers milik Akun B.'
    },
    wrong: [
      { en: 'CNAME records cannot delegate a zone to another account authoritative name servers.', id: 'CNAME record tidak dapat mendelegasikan zona ke authoritative name server akun lain.' },
      { en: 'Public Hosted Zones cannot be shared via AWS RAM for delegated record ownership.', id: 'Public Hosted Zone tidak dapat dibagikan lewat AWS RAM untuk kepemilikan record terpisah.' },
      { en: 'PTR records are for reverse IP-to-hostname lookups, and Resolver Inbound Endpoints are for hybrid private VPC DNS.', id: 'PTR record untuk reverse DNS IP ke hostname, dan Resolver Inbound Endpoint untuk DNS privat hybrid VPC.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['subdomain delegation', 'delegasi subdomain ke akun AWS lain', 'Hosted zone baru + NS record di parent zone'],
      ['payments.example.com', 'kendali mandiri subdomain tanpa IAM ke Akun A', 'Salin 4 NS record subdomain ke example.com']
    ],
    tip: {
      en: 'Subdomain delegation across accounts = New Hosted Zone in child account + NS record in parent Hosted Zone.',
      id: 'Delegasi subdomain lintas akun = Hosted Zone baru di akun anak + NS record di Hosted Zone induk.'
    }
  },
  {
    id: 'ans-d2-20',
    domain: 2,
    task: '2.3',
    q: {
      en: 'A hybrid enterprise creates a Route 53 Resolver Outbound Forwarding Rule (type FORWARD) for corp.example to send queries to on-premises DNS servers. Later, the cloud team builds a Route 53 Private Hosted Zone for cloud.corp.example inside AWS. However, VPC instances querying app.cloud.corp.example are forwarded to on-premises DNS (which returns NXDOMAIN) instead of resolving via the AWS Private Hosted Zone! What is the cleanest fix?',
      id: 'Sebuah perusahaan hybrid membuat Route 53 Resolver Outbound Forwarding Rule (tipe FORWARD) untuk corp.example agar query diteruskan ke DNS on-premises. Belakangan, tim cloud membuat Route 53 Private Hosted Zone untuk cloud.corp.example di AWS. Namun instance VPC yang melakukan query app.cloud.corp.example malah diteruskan ke DNS on-premises (hasil NXDOMAIN), bukan ke Private Hosted Zone AWS! Apa perbaikan paling bersih?'
    },
    options: [
      { en: 'Create a more specific Route 53 Resolver rule of type SYSTEM for cloud.corp.example and associate it with the VPCs, so the most specific rule match bypasses forwarding and resolves locally against the AWS Private Hosted Zone.', id: 'Buat Route 53 Resolver rule yang lebih spesifik bertipe SYSTEM untuk cloud.corp.example dan asosiasikan ke VPC, sehingga pencocokan rule paling spesifik melewati forwarding dan meresolve lokal ke Private Hosted Zone AWS.' },
      { en: 'Delete the Outbound Forwarding Rule for corp.example and add static /etc/hosts entries on every EC2 instance.', id: 'Hapus Outbound Forwarding Rule untuk corp.example lalu tambahkan entri /etc/hosts statis di setiap instance EC2.' },
      { en: 'Change the VPC DHCP Option Set to point directly to the Route 53 Resolver Outbound Endpoint IP addresses.', id: 'Ubah VPC DHCP Option Set agar mengarah langsung ke alamat IP Route 53 Resolver Outbound Endpoint.' },
      { en: 'Create a second FORWARD rule for cloud.corp.example pointing to the VPC .2 IP address.', id: 'Buat FORWARD rule kedua untuk cloud.corp.example yang menunjuk ke alamat IP .2 VPC.' }
    ],
    answer: 0,
    why: {
      en: 'Route 53 Resolver evaluates rules using most-specific domain match, and a FORWARD rule for a parent domain overrides a Private Hosted Zone unless a more specific SYSTEM rule exists. Adding a SYSTEM rule for cloud.corp.example instructs Resolver to override the parent FORWARD rule and resolve cloud.corp.example natively in AWS (hitting the PHZ).',
      id: 'Route 53 Resolver mengevaluasi rule berdasarkan kecocokan domain paling spesifik, dan FORWARD rule domain induk menimpa Private Hosted Zone kecuali ada SYSTEM rule yang lebih spesifik. Menambahkan SYSTEM rule untuk cloud.corp.example mengembalikan resolusi subdomain tersebut ke resolver AWS/PHZ.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'Deleting the parent forwarding rule breaks on-premises corp.example resolution, and /etc/hosts does not scale.', id: 'Menghapus rule induk merusak resolusi corp.example on-premises, dan /etc/hosts tidak skalabel.' },
      { en: 'Outbound Endpoints send queries out; you cannot point EC2 DHCP DNS directly to Outbound Endpoint IPs.', id: 'Outbound Endpoint hanya mengirim query keluar, tidak menerima query langsung dari EC2 via DHCP.' },
      { en: 'You cannot set a VPC .2 resolver IP as the target of an Outbound FORWARD rule; AWS provides the SYSTEM rule type specifically for this override.', id: 'IP resolver .2 VPC tidak boleh dijadikan target FORWARD rule; AWS menyediakan tipe rule SYSTEM khusus untuk pengecualian ini.' }
    ],
    keywords: [
      ['FORWARD) for corp.example', 'rule forwarding induk menimpa subdomain AWS', 'Buat Resolver rule tipe SYSTEM untuk cloud.corp.example'],
      ['returns NXDOMAIN', 'subdomain AWS malah ikut diteruskan ke on-prem', 'Most specific rule match + tipe SYSTEM']
    ],
    tip: {
      en: 'Need to exempt an AWS subdomain (cloud.corp.example) from a parent FORWARD rule (corp.example) → create a SYSTEM Resolver rule!',
      id: 'Mengecualikan subdomain AWS dari FORWARD rule domain induk → buat Route 53 Resolver rule tipe SYSTEM!'
    }
  },
  {
    id: 'ans-d2-21',
    domain: 2,
    task: '2.3',
    q: {
      en: 'An engineer deploys a Route 53 Resolver Inbound Endpoint in a Shared Services VPC so on-premises DNS servers can resolve internal AWS Private Hosted Zones. After configuring conditional forwarders on-premises pointing to the Inbound Endpoint IPs, all DNS queries time out even though BGP routes over Direct Connect are healthy. What two VPC implementation details must be verified on the Inbound Endpoint?',
      id: 'Seorang engineer men-deploy Route 53 Resolver Inbound Endpoint di Shared Services VPC agar DNS server on-premises bisa meresolve Private Hosted Zone internal AWS. Setelah memasang conditional forwarder on-premises ke IP Inbound Endpoint, semua query DNS timeout padahal rute BGP Direct Connect sehat. Dua detail implementasi VPC apa yang harus diperiksa pada Inbound Endpoint?'
    },
    options: [
      { en: 'Ensure the Inbound Endpoint is placed inside a public subnet with an Elastic IP and has HTTP port 80 open.', id: 'Pastikan Inbound Endpoint ditaruh di public subnet dengan Elastic IP dan membuka HTTP port 80.' },
      { en: 'Ensure the Inbound Endpoint Security Group allows inbound UDP and TCP port 53 from the on-premises DNS server CIDRs (and NACL allows port 53 + ephemeral return ports), and verify it has at least two ENI IP addresses across two different AZs for HA.', id: 'Pastikan Security Group Inbound Endpoint mengizinkan inbound UDP dan TCP port 53 dari CIDR DNS server on-premises (serta NACL mengizinkan port 53 + ephemeral return ports), dan pastikan memiliki minimal dua alamat IP ENI di dua AZ berbeda untuk HA.' },
      { en: 'Ensure the Inbound Endpoint is attached to an Internet Gateway and uses DNSSEC KSK in the local Region.', id: 'Pastikan Inbound Endpoint terpasang ke Internet Gateway dan memakai DNSSEC KSK di Region lokal.' },
      { en: 'Ensure the Shared Services VPC has enableDnsSupport set to false so the Inbound Endpoint takes over port 53.', id: 'Pastikan Shared Services VPC mengatur enableDnsSupport menjadi false agar Inbound Endpoint mengambil alih port 53.' }
    ],
    answer: 1,
    why: {
      en: 'Route 53 Resolver Inbound Endpoints use ENIs inside VPC subnets (requiring at least 2 IP addresses in 2 AZs for high availability) and are protected by Security Groups and subnet NACLs. Both UDP and TCP port 53 must be permitted inbound from on-premises DNS forwarders (TCP 53 is vital for large DNS/DNSSEC responses).',
      id: 'Route 53 Resolver Inbound Endpoint memakai ENI di subnet VPC (wajib minimal 2 IP di 2 AZ berbeda untuk HA) dan dilindungi Security Group serta NACL. Baik UDP maupun TCP port 53 wajib diizinkan masuk dari DNS forwarder on-premises (TCP 53 penting untuk respons besar/DNSSEC).'
    },
    wrong: [
      { en: 'Inbound Endpoints are private ENIs reachable over DX/VPN, not public Elastic IPs on port 80.', id: 'Inbound Endpoint memakai ENI privat lewat DX/VPN, bukan Elastic IP publik di port 80.' },
      { en: '', id: '' },
      { en: 'Inbound Endpoints do not require an IGW, and DNSSEC KSKs for public hosted zones are always in us-east-1.', id: 'Inbound Endpoint tidak butuh IGW, dan KSK DNSSEC untuk public hosted zone selalu di us-east-1.' },
      { en: 'Disabling enableDnsSupport breaks the Amazon VPC DNS resolver (.2) and prevents Private Hosted Zone resolution.', id: 'Mematikan enableDnsSupport justru merusak VPC DNS resolver (.2) dan mematikan resolusi Private Hosted Zone.' }
    ],
    keywords: [
      ['Route 53 Resolver Inbound Endpoint', 'syarat ENI & firewall Inbound Endpoint', 'Minimal 2 IP di 2 AZ + SG buka UDP & TCP port 53'],
      ['DNS queries time out even though BGP routes over Direct Connect are healthy', 'rute sehat tapi DNS timeout', 'Cek Security Group (UDP/TCP 53) dan NACL ephemeral ports']
    ],
    tip: {
      en: 'Route 53 Resolver Endpoints: ≥2 IPs in 2 AZs + Security Group allowing BOTH UDP & TCP port 53!',
      id: 'Route 53 Resolver Endpoints: minimal 2 IP di 2 AZ + Security Group buka UDP DAN TCP port 53!'
    }
  },
  {
    id: 'ans-d2-22',
    domain: 2,
    task: '2.3',
    q: {
      en: 'A security application running on-premises performs reverse DNS lookups (resolving private IP 10.42.15.8 back to its hostname app01.prod.internal) against AWS Private Hosted Zones. Which DNS record type and reverse zone format must be configured in Amazon Route 53?',
      id: 'Sebuah aplikasi keamanan di on-premises melakukan reverse DNS lookup (menerjemahkan IP privat 10.42.15.8 kembali menjadi hostname app01.prod.internal) terhadap Route 53 Private Hosted Zone. Tipe DNS record dan format reverse zone mana yang harus dikonfigurasi di Amazon Route 53?'
    },
    options: [
      { en: 'An A record inside the forward zone prod.internal mapping 10.42.15.8 to app01.prod.internal.', id: 'A record di dalam forward zone prod.internal yang memetakan 10.42.15.8 ke app01.prod.internal.' },
      { en: 'A TXT record inside 10.42.in-addr.arpa containing the hostname.', id: 'TXT record di dalam 10.42.in-addr.arpa yang berisi hostname.' },
      { en: 'A PTR record (8.15.42.10.in-addr.arpa -> app01.prod.internal) inside a Private Hosted Zone for the reverse domain (such as 42.10.in-addr.arpa).', id: 'PTR record (8.15.42.10.in-addr.arpa -> app01.prod.internal) di dalam Private Hosted Zone untuk reverse domain (seperti 42.10.in-addr.arpa).' },
      { en: 'A CNAME Alias record mapping 10.42.15.8 directly to app01.prod.internal.', id: 'CNAME Alias record yang memetakan 10.42.15.8 langsung ke app01.prod.internal.' }
    ],
    answer: 2,
    why: {
      en: 'Reverse DNS (IP-to-hostname) uses PTR (Pointer) records placed in a reverse DNS hosted zone with octets reversed under in-addr.arpa (e.g., 8.15.42.10.in-addr.arpa inside 42.10.in-addr.arpa).',
      id: 'Reverse DNS (IP ke hostname) memakai PTR (Pointer) record di dalam reverse hosted zone dengan urutan oktet IP dibalik di bawah in-addr.arpa (mis. 8.15.42.10.in-addr.arpa di dalam 42.10.in-addr.arpa).'
    },
    wrong: [
      { en: 'A records perform forward DNS (hostname to IPv4), not reverse IP-to-hostname lookups.', id: 'A record hanya untuk forward DNS (hostname ke IPv4), bukan reverse lookup IP ke hostname.' },
      { en: 'TXT records hold arbitrary text (SPF/DKIM/verification), not standard reverse DNS pointer mappings.', id: 'TXT record untuk teks bebas (SPF/DKIM/verifikasi), bukan pemetaan pointer reverse DNS.' },
      { en: '', id: '' },
      { en: 'CNAME/Alias records map hostnames to hostnames/AWS targets, not reverse IPv4 PTR lookups.', id: 'CNAME/Alias memetakan hostname ke hostname/target AWS, bukan reverse lookup IPv4 PTR.' }
    ],
    keywords: [
      ['reverse DNS lookups', 'translasi IP ke hostname', 'PTR (Pointer) record'],
      ['10.42.15.8', 'format oktet terbalik IPv4', '8.15.42.10.in-addr.arpa pada reverse Private Hosted Zone']
    ],
    tip: {
      en: 'Reverse DNS (IP → hostname) = PTR record with reversed IP octets under in-addr.arpa.',
      id: 'Reverse DNS (IP → hostname) = PTR record dengan oktet IP dibalik di bawah in-addr.arpa.'
    }
  },
  {
    id: 'ans-d2-23',
    domain: 2,
    task: '2.3',
    q: {
      en: 'A company needs the exact same domain name (portal.example.com) to resolve to a public CloudFront distribution IP for internet users, while resolving to a private internal ALB IP (10.10.5.20) for employees inside AWS VPCs and on-premises offices. How should the network engineer implement this split-horizon DNS design in Route 53?',
      id: 'Sebuah perusahaan ingin nama domain yang persis sama (portal.example.com) ter-resolve menjadi IP publik CloudFront untuk pengguna internet, namun ter-resolve menjadi IP internal ALB privat (10.10.5.20) untuk karyawan di dalam VPC AWS dan kantor on-premises. Bagaimana engineer mengimplementasikan split-horizon DNS ini di Route 53?'
    },
    options: [
      { en: 'Use a single Public Hosted Zone with Geolocation routing separating AWS VPCs from internet users.', id: 'Gunakan satu Public Hosted Zone dengan Geolocation routing yang memisahkan VPC AWS dan pengguna internet.' },
      { en: 'Use a single Private Hosted Zone and attach an Internet Gateway to it for public users.', id: 'Gunakan satu Private Hosted Zone lalu pasangkan Internet Gateway untuk pengguna publik.' },
      { en: 'Configure Route 53 Failover routing with the internal ALB as Primary and CloudFront as Secondary in one Public Hosted Zone.', id: 'Konfigurasikan Route 53 Failover routing dengan ALB internal sebagai Primary dan CloudFront sebagai Secondary di satu Public Hosted Zone.' },
      { en: 'Create both a Public Hosted Zone for example.com (pointing portal.example.com to CloudFront) AND a Private Hosted Zone for example.com associated with the VPCs (pointing portal.example.com to the internal ALB, plus an Inbound Resolver Endpoint for on-premises).', id: 'Buat Public Hosted Zone untuk example.com (mengarahkan portal.example.com ke CloudFront) DAN Private Hosted Zone untuk example.com yang diasosiasikan ke VPC (mengarahkan portal.example.com ke ALB internal, plus Inbound Resolver Endpoint untuk on-premises).' }
    ],
    answer: 3,
    why: {
      en: 'Split-horizon (split-view) DNS in Route 53 uses two hosted zones with the exact same domain name: a Public Hosted Zone serving internet queries (CloudFront) and a Private Hosted Zone associated with internal VPCs (and reachable from on-premises via an Inbound Endpoint) serving private answers (internal ALB). Note: ensure any other public records needed internally also exist in the PHZ or use more specific subdomain PHZ to avoid NXDOMAIN.',
      id: 'Split-horizon DNS di Route 53 menggunakan dua hosted zone bernama sama: Public Hosted Zone untuk pengguna internet (CloudFront) dan Private Hosted Zone yang diasosiasikan ke VPC (plus Inbound Endpoint untuk on-prem) guna mengembalikan IP ALB internal.'
    },
    wrong: [
      { en: 'Geolocation routes by country/continent, not by private VPC vs public internet origin.', id: 'Geolocation merutekan berdasarkan negara/benua, bukan asal VPC privat vs internet publik.' },
      { en: 'Private Hosted Zones cannot be queried directly from the public internet even if a VPC has an Internet Gateway.', id: 'Private Hosted Zone tidak bisa di-query dari internet publik walaupun VPC punya Internet Gateway.' },
      { en: 'Failover routing in a Public Hosted Zone would serve a private 10.10.5.20 IP to internet users whenever the primary is healthy.', id: 'Failover di Public Hosted Zone justru mengembalikan IP privat 10.10.5.20 ke pengguna internet saat primary sehat.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['split-horizon DNS', 'domain sama, jawaban beda untuk publik vs internal', 'Public Hosted Zone + Private Hosted Zone bernama sama'],
      ['on-premises offices', 'on-prem meresolve jawaban internal PHZ', 'Route 53 Resolver Inbound Endpoint']
    ],
    tip: {
      en: 'Split-horizon DNS = Public Hosted Zone (external answers) + Private Hosted Zone with same name (internal answers).',
      id: 'Split-horizon DNS = Public Hosted Zone (jawaban eksternal) + Private Hosted Zone bernama sama (jawaban internal).'
    }
  },
  {
    id: 'ans-d2-24',
    domain: 2,
    task: '2.3',
    q: {
      en: 'An enterprise with 80 AWS accounts wants to standardize a bundle of DNS configurations—including Private Hosted Zones, Route 53 Resolver forwarding rules, and Route 53 Resolver DNS Firewall rule groups—and apply that exact DNS bundle consistently to new and existing VPCs across accounts with minimal custom scripting. Which Route 53 capability is designed for sharing a unified DNS configuration across accounts?',
      id: 'Sebuah perusahaan dengan 80 akun AWS ingin menstandarkan satu paket konfigurasi DNS—meliputi Private Hosted Zones, Route 53 Resolver forwarding rules, dan Route 53 Resolver DNS Firewall rule groups—lalu menerapkannya secara konsisten ke VPC lama maupun baru lintas akun dengan skrip kustom minimal. Fitur Route 53 mana yang dirancang untuk berbagi konfigurasi DNS terpadu lintas akun?'
    },
    options: [
      { en: 'Amazon Route 53 Profiles shared across accounts via AWS RAM and associated with member VPCs.', id: 'Amazon Route 53 Profiles yang dibagikan lintas akun lewat AWS RAM dan diasosiasikan ke VPC member.' },
      { en: 'Route 53 Traffic Flow policies exported as JSON into every member account S3 bucket.', id: 'Route 53 Traffic Flow policies yang diekspor sebagai JSON ke bucket S3 tiap akun member.' },
      { en: 'Route 53 Domain Registration transfer locks across all 80 accounts.', id: 'Route 53 Domain Registration transfer locks di seluruh 80 akun.' },
      { en: 'VPC DHCP Option Sets pointing to 80 separate EC2 BIND servers.', id: 'VPC DHCP Option Sets yang mengarah ke 80 server BIND EC2 terpisah.' }
    ],
    answer: 0,
    why: {
      en: 'Amazon Route 53 Profiles lets you bundle standard VPC DNS configurations (such as Private Hosted Zones, Resolver forwarding rules, and DNS Firewall rule groups) into a single profile, share it across accounts using AWS RAM, and associate VPCs cleanly without managing separate individual associations for every component.',
      id: 'Amazon Route 53 Profiles memungkinkan pengemasan konfigurasi DNS VPC standar (seperti PHZ, Resolver rules, dan DNS Firewall rule groups) ke dalam satu profil, dibagikan lintas akun lewat AWS RAM, lalu diasosiasikan langsung ke VPC.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'Route 53 Traffic Flow designs public/private routing record trees, not multi-account VPC DNS bundles (PHZ + Resolver rules + DNS Firewall).', id: 'Route 53 Traffic Flow digunakan untuk pohon routing record DNS, bukan paket berbagi PHZ + Resolver rules + DNS Firewall lintas akun.' },
      { en: 'Transfer locks prevent unauthorized domain registrar transfers and have nothing to do with VPC DNS configuration.', id: 'Transfer lock hanya mencegah transfer domain registrar ilegal, bukan konfigurasi DNS VPC.' },
      { en: 'Managing 80 EC2 BIND servers adds massive operational overhead compared to managed Route 53 Profiles.', id: 'Mengelola 80 server BIND di EC2 menambah beban operasional berat dibanding Route 53 Profiles terkelola.' }
    ],
    keywords: [
      ['bundle of DNS configurations', 'paket PHZ + Resolver rules + DNS Firewall lintas akun', 'Amazon Route 53 Profiles'],
      ['80 AWS accounts', 'berbagi konfigurasi DNS terpusat lintas akun', 'Route 53 Profiles + AWS RAM']
    ],
    tip: {
      en: 'Share unified VPC DNS config (PHZ + Resolver rules + DNS Firewall) across accounts → Route 53 Profiles (+ AWS RAM).',
      id: 'Berbagi konfigurasi DNS VPC terpadu (PHZ + Resolver rules + DNS Firewall) lintas akun → Route 53 Profiles (+ AWS RAM).'
    }
  },
  {
    id: 'ans-d2-25',
    domain: 2,
    task: '2.3',
    q: {
      en: 'A network engineer tries to enable DNSSEC signing on a Route 53 Public Hosted Zone in an account whose main workloads live in eu-west-1. The engineer creates an asymmetric ECC_NIST_P256 KMS key in eu-west-1 with a key policy allowing dnssec-route53.amazonaws.com, but Route 53 refuses to accept the key when creating the Key-Signing Key (KSK). Why did this fail?',
      id: 'Seorang engineer mencoba mengaktifkan DNSSEC signing pada Route 53 Public Hosted Zone di akun yang workload utamanya berada di eu-west-1. Engineer membuat asymmetric KMS key ECC_NIST_P256 di eu-west-1 dengan key policy yang mengizinkan dnssec-route53.amazonaws.com, tetapi Route 53 menolak key tersebut saat membuat Key-Signing Key (KSK). Mengapa gagal?'
    },
    options: [
      { en: 'Route 53 DNSSEC signing only supports symmetric AES-256 KMS keys.', id: 'Route 53 DNSSEC signing hanya mendukung symmetric AES-256 KMS key.' },
      { en: 'The customer managed asymmetric KMS key used as a Route 53 DNSSEC KSK MUST be created in the us-east-1 Region regardless of where workloads run.', id: 'Customer managed asymmetric KMS key yang dipakai sebagai KSK DNSSEC Route 53 WAJIB dibuat di Region us-east-1 tanpa peduli lokasi Region workload.' },
      { en: 'DNSSEC signing can only be enabled on Private Hosted Zones, not Public Hosted Zones.', id: 'DNSSEC signing hanya bisa diaktifkan pada Private Hosted Zones, bukan Public Hosted Zones.' },
      { en: 'The DS record must be deleted from the parent registrar before creating a KSK.', id: 'DS record harus dihapus dari parent registrar sebelum membuat KSK.' }
    ],
    answer: 1,
    why: {
      en: 'Route 53 public DNS is a global service whose control plane and DNSSEC signing require the customer managed asymmetric KMS key (ECC_NIST_P256) for the KSK to reside specifically in us-east-1.',
      id: 'DNS publik Route 53 adalah layanan global yang mewajibkan customer managed asymmetric KMS key (ECC_NIST_P256) untuk KSK DNSSEC dibuat khusus di Region us-east-1.'
    },
    wrong: [
      { en: 'Route 53 DNSSEC strictly requires an asymmetric ECC_NIST_P256 KMS key, never symmetric AES-256.', id: 'DNSSEC Route 53 mewajibkan asymmetric KMS key (ECC_NIST_P256), bukan symmetric AES-256.' },
      { en: '', id: '' },
      { en: 'DNSSEC signing applies to Public Hosted Zones (while VPCs use Resolver DNSSEC validation).', id: 'DNSSEC signing berlaku untuk Public Hosted Zones (sedangkan VPC memakai Resolver DNSSEC validation).' },
      { en: 'You create the KSK and enable signing first, and then add the DS record to the parent zone/registrar.', id: 'Urutannya adalah buat KSK dan aktifkan signing terlebih dahulu, baru tambahkan DS record di parent/registrar.' }
    ],
    keywords: [
      ['asymmetric ECC_NIST_P256 KMS key in eu-west-1', 'KMS key salah Region untuk DNSSEC KSK', 'KSK KMS key wajib di us-east-1'],
      ['Key-Signing Key (KSK)', 'persyaratan Region KSK Route 53', 'Harus di us-east-1']
    ],
    tip: {
      en: 'Three Route 53 / Edge things locked to us-east-1: CloudFront ACM certs, Route 53 Public DNS query log groups, and Route 53 DNSSEC KSK KMS keys!',
      id: 'Tiga hal yang wajib di us-east-1: Sertifikat ACM CloudFront, CW Logs Public DNS query logging, dan KMS Key KSK DNSSEC Route 53!'
    }
  },
  {
    id: 'ans-d2-26',
    domain: 2,
    task: '2.3',
    q: {
      en: 'An operations team wants to prevent VPC workloads from trusting spoofed or tampered external DNS answers from the public internet while also capturing every VPC DNS query into an Amazon S3 bucket in ap-southeast-2 for security analytics. Which two Route 53 Resolver features should be enabled on the VPCs?',
      id: 'Tim operasional ingin mencegah workload VPC memercayai jawaban DNS eksternal yang dipalsukan dari internet publik sekaligus menyimpan seluruh query DNS VPC ke bucket Amazon S3 di ap-southeast-2 untuk analitik keamanan. Dua fitur Route 53 Resolver mana yang harus diaktifkan pada VPC?'
    },
    options: [
      { en: 'Route 53 Public Hosted Zone DNSSEC signing and Public DNS query logging in us-east-1.', id: 'DNSSEC signing Public Hosted Zone Route 53 dan Public DNS query logging di us-east-1.' },
      { en: 'VPC Flow Logs to S3 and Route 53 Alias Evaluate Target Health.', id: 'VPC Flow Logs ke S3 dan Route 53 Alias Evaluate Target Health.' },
      { en: 'Route 53 Resolver DNSSEC validation (to cryptographically validate external DNS responses) and Route 53 Resolver Query Logging configured with an Amazon S3 destination in ap-southeast-2.', id: 'Route 53 Resolver DNSSEC validation (memvalidasi respons DNS eksternal secara kriptografis) dan Route 53 Resolver Query Logging dengan tujuan bucket Amazon S3 di ap-southeast-2.' },
      { en: 'Route 53 Traffic Flow and Route 53 Health Checks.', id: 'Route 53 Traffic Flow dan Route 53 Health Checks.' }
    ],
    answer: 2,
    why: {
      en: 'Route 53 Resolver DNSSEC validation instructs the VPC .2 resolver to verify DNSSEC signatures on outbound responses (returning SERVFAIL for invalid/spoofed signatures), and Route 53 Resolver Query Logging records all VPC DNS queries directly to S3, CloudWatch Logs, or Data Firehose in the local Region.',
      id: 'Route 53 Resolver DNSSEC validation memerintahkan resolver .2 VPC memvalidasi tanda tangan DNSSEC untuk respons keluar, dan Route 53 Resolver Query Logging mengirim seluruh catatan query DNS VPC ke S3, CloudWatch Logs, atau Data Firehose di Region lokal.'
    },
    wrong: [
      { en: 'Public Hosted Zone signing signs YOUR outgoing domain answers; it does not validate external domains queried by VPC EC2 instances.', id: 'DNSSEC signing Public Hosted Zone hanya menandatangani domain milikmu sendiri, bukan memvalidasi domain eksternal yang di-query oleh VPC.' },
      { en: 'VPC Flow Logs explicitly exclude Amazon DNS .2 resolver traffic.', id: 'VPC Flow Logs secara eksplisit tidak merekam trafik ke Amazon DNS resolver (.2).' },
      { en: '', id: '' },
      { en: 'Traffic Flow and Health Checks manage routing decisions, not DNSSEC validation or VPC query logging.', id: 'Traffic Flow dan Health Checks mengatur kebijakan routing, bukan validasi DNSSEC atau logging query VPC.' }
    ],
    keywords: [
      ['prevent VPC workloads from trusting spoofed or tampered external DNS answers', 'validasi kriptografis query keluar dari VPC', 'Route 53 Resolver DNSSEC validation'],
      ['capturing every VPC DNS query into an Amazon S3 bucket', 'log semua query DNS VPC ke S3', 'Route 53 Resolver Query Logging']
    ],
    tip: {
      en: 'Protect VPC clients from spoofed external DNS → Resolver DNSSEC validation · Log VPC DNS queries to S3/CW/Firehose → Resolver Query Logging.',
      id: 'Lindungi klien VPC dari spoofing DNS eksternal → Resolver DNSSEC validation · Log query DNS VPC → Resolver Query Logging.'
    }
  },
  {
    id: 'ans-d2-27',
    domain: 2,
    task: '2.3',
    q: {
      en: 'An architect sets up a Route 53 Public Hosted Zone with Weighted routing across two Regions (80% us-east-1, 20% us-west-2) and associates a Route 53 Health Check with each record. If the us-east-1 endpoint fails its health check, what happens to user traffic?',
      id: 'Seorang arsitek mengatur Route 53 Public Hosted Zone dengan Weighted routing lintas dua Region (80% us-east-1, 20% us-west-2) dan memasang Route 53 Health Check pada masing-masing record. Jika endpoint us-east-1 gagal health check, apa yang terjadi pada trafik pengguna?'
    },
    options: [
      { en: '80% of users receive NXDOMAIN errors while 20% reach us-west-2.', id: '80% pengguna menerima error NXDOMAIN sementara 20% menuju us-west-2.' },
      { en: 'Route 53 continues returning us-east-1 80% of the time because Weighted routing ignores Health Checks.', id: 'Route 53 tetap mengembalikan us-east-1 80% karena Weighted routing mengabaikan Health Checks.' },
      { en: 'Route 53 pauses DNS resolution for the entire domain until an operator manually sets the us-east-1 weight to 0.', id: 'Route 53 menghentikan resolusi DNS seluruh domain sampai operator mengubah bobot us-east-1 ke 0 secara manual.' },
      { en: 'Route 53 automatically excludes the unhealthy us-east-1 record from DNS responses and directs 100% of new DNS queries to the healthy us-west-2 record.', id: 'Route 53 otomatis mengeluarkan record us-east-1 yang tidak sehat dari respons DNS dan mengarahkan 100% query DNS baru ke record us-west-2 yang sehat.' }
    ],
    answer: 3,
    why: {
      en: 'When Route 53 Health Checks are attached to Weighted (or Latency/Geolocation) records, Route 53 stops returning any unhealthy record and redistributes 100% of queries among the remaining healthy records automatically (and if ALL records are unhealthy, Route 53 fails open and returns all records as a last resort).',
      id: 'Saat Health Check dipasang pada record Weighted, Route 53 otomatis mengecualikan record yang tidak sehat sehingga 100% query DNS baru langsung diarahkan ke record sehat yang tersisa (us-west-2).'
    },
    wrong: [
      { en: 'Route 53 removes unhealthy weighted records rather than serving NXDOMAIN for their weight slice.', id: 'Route 53 mengecualikan record tak sehat dari jawaban, bukan mengembalikan NXDOMAIN.' },
      { en: 'Weighted routing fully honors attached Route 53 Health Checks (and Alias Evaluate Target Health).', id: 'Weighted routing sepenuhnya menghormati Health Check yang dipasang (maupun Evaluate Target Health pada Alias).' },
      { en: 'No manual weight change is required when Health Checks are attached.', id: 'Tidak perlu ubah bobot manual selama Health Check terpasang pada record.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['Weighted routing', 'pembagian trafik 80/20 + Health Check', 'Record tak sehat dikeluarkan otomatis → 100% ke yang sehat'],
      ['fails its health check', 'failover otomatis di Weighted routing', 'Route 53 mengarahkan 100% ke us-west-2']
    ],
    tip: {
      en: 'Weighted/Latency/Geolocation + Health Check → unhealthy endpoints are automatically excluded so healthy endpoints receive 100%.',
      id: 'Weighted/Latency/Geolocation + Health Check → endpoint tak sehat otomatis dikeluarkan sehingga yang sehat menerima 100%.'
    }
  },
  {
    id: 'ans-d2-28',
    domain: 2,
    task: '2.4',
    q: {
      en: 'An infrastructure team reuses the same AWS CloudFormation VPC template across 35 AWS accounts in AWS Organizations. Currently the template hardcodes `CidrBlock: 10.0.0.0/16` and `AvailabilityZone: us-east-1a`, causing severe IP address overlaps when attaching VPCs to a central Transit Gateway and failing deployments in other Regions. Which IaC improvements eliminate these hardcoding flaws?',
      id: 'Sebuah tim infrastruktur memakai template AWS CloudFormation VPC yang sama di 35 akun AWS dalam AWS Organizations. Saat ini template meng-hardcode `CidrBlock: 10.0.0.0/16` dan `AvailabilityZone: us-east-1a`, memicu tabrakan IP parah saat dipasang ke Transit Gateway pusat dan gagal deploy di Region lain. Perbaikan IaC mana yang menghilangkan kelemahan hardcode ini?'
    },
    options: [
      { en: 'Allocate non-overlapping VPC CIDRs dynamically from an Amazon VPC IPAM pool (or CloudFormation Parameters), calculate subnet CIDRs with Fn::Cidr, select AZs dynamically with Fn::GetAZs, and deploy consistently via CloudFormation StackSets.', id: 'Alokasikan CIDR VPC non-overlap secara dinamis dari pool Amazon VPC IPAM (atau Parameters), hitung subnet CIDR memakai Fn::Cidr, pilih AZ secara dinamis dengan Fn::GetAZs, lalu deploy konsisten via CloudFormation StackSets.' },
      { en: 'Keep 10.0.0.0/16 hardcoded in every account and enable AWS Config Drift Detection to automatically re-IP all VPCs after creation.', id: 'Pertahankan hardcode 10.0.0.0/16 di tiap akun lalu aktifkan AWS Config Drift Detection agar otomatis mengganti IP semua VPC setelah dibuat.' },
      { en: 'Hardcode all 35 separate CIDR blocks inside a single giant Mappings section and manually run aws cloudformation create-stack in each account.', id: 'Hardcode seluruh 35 blok CIDR terpisah di satu bagian Mappings raksasa lalu jalankan aws cloudformation create-stack manual di tiap akun.' },
      { en: 'Replace AvailabilityZone names with hardcoded Subnet IDs from Account 1 so every account uses identical IDs.', id: 'Ganti nama AvailabilityZone dengan Subnet ID yang di-hardcode dari Akun 1 agar semua akun memakai ID sama.' }
    ],
    answer: 0,
    why: {
      en: 'Hardcoding CIDRs and AZ names breaks multi-account/multi-Region portability and causes IP overlap. Using Amazon VPC IPAM pools (automatically handing out non-overlapping CIDRs via CloudFormation Ipv4IpamPoolId), Fn::Cidr for dynamic subnet slicing, Fn::GetAZs for Region-agnostic AZ selection, and CloudFormation StackSets solves every flaw cleanly.',
      id: 'Hardcode CIDR dan nama AZ merusak portabilitas multi-akun/Region serta memicu CIDR overlap. Menggunakan Amazon VPC IPAM pool untuk alokasi CIDR unik otomatis, Fn::Cidr untuk memecah subnet, Fn::GetAZs untuk memilih AZ secara dinamis, dan CloudFormation StackSets menyelesaikan seluruh masalah.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'Drift Detection only detects out-of-band changes; it cannot re-IP an existing VPC CIDR.', id: 'Drift Detection hanya mendeteksi perubahan di luar template dan tidak bisa mengganti CIDR utama VPC.' },
      { en: 'Hardcoding 35 CIDRs in Mappings and running manual CLI commands does not scale for new accounts and stays error-prone.', id: 'Hardcode 35 CIDR di Mappings dan eksekusi CLI manual tidak skalabel dan rawan kesalahan.' },
      { en: 'Subnet IDs are globally unique per VPC/account and cannot be reused across accounts.', id: 'Subnet ID bersifat unik per VPC/akun dan tidak bisa dipakai ulang di akun lain.' }
    ],
    keywords: [
      ['hardcodes `CidrBlock: 10.0.0.0/16` and `AvailabilityZone: us-east-1a`', 'bahaya hardcoding CIDR & nama AZ di IaC', 'VPC IPAM + Fn::Cidr + Fn::GetAZs'],
      ['35 AWS accounts in AWS Organizations', 'deployment IaC konsisten lintas akun', 'AWS CloudFormation StackSets']
    ],
    tip: {
      en: 'Never hardcode CIDRs or AZ names in network IaC → VPC IPAM + Fn::Cidr + Fn::GetAZs + CloudFormation StackSets.',
      id: 'Jangan hardcode CIDR atau nama AZ di IaC jaringan → VPC IPAM + Fn::Cidr + Fn::GetAZs + CloudFormation StackSets.'
    }
  },
  {
    id: 'ans-d2-29',
    domain: 2,
    task: '2.4',
    q: {
      en: 'Whenever a developer launches a new spoke VPC in any member account, the Networking team wants it to be automatically associated with the central Route 53 Private Hosted Zone (owned by the Network account) within seconds, without manual CLI commands. Which event-driven automation architecture achieves this?',
      id: 'Setiap kali developer membuat spoke VPC baru di member account mana pun, tim Networking ingin VPC tersebut otomatis diasosiasikan ke Route 53 Private Hosted Zone pusat (milik akun Network) dalam hitungan detik tanpa perintah CLI manual. Arsitektur otomasi event-driven mana yang mewujudkan hal ini?'
    },
    options: [
      { en: 'Run a daily AWS Cost Explorer report to discover new VPCs and email the network admin.', id: 'Jalankan laporan AWS Cost Explorer harian untuk menemukan VPC baru lalu kirim email ke admin jaringan.' },
      { en: 'Capture the CreateVpc API event via AWS CloudTrail and Amazon EventBridge (forwarded to the Network account event bus), triggering an AWS Lambda function that calls CreateVPCAssociationAuthorization and assumes a member role to run AssociateVPCWithHostedZone.', id: 'Tangkap event API CreateVpc lewat AWS CloudTrail dan Amazon EventBridge (diteruskan ke event bus akun Network), lalu picu AWS Lambda yang memanggil CreateVPCAssociationAuthorization dan meng-assume role member untuk menjalankan AssociateVPCWithHostedZone.' },
      { en: 'Configure a VPC Flow Log metric filter that invokes Route 53 directly whenever a new subnet is created.', id: 'Konfigurasikan metric filter VPC Flow Logs yang langsung memanggil Route 53 setiap subnet baru dibuat.' },
      { en: 'Enable AWS Direct Connect BFD to automatically associate new VPCs with Private Hosted Zones.', id: 'Aktifkan AWS Direct Connect BFD agar otomatis mengasosiasikan VPC baru dengan Private Hosted Zone.' }
    ],
    answer: 1,
    why: {
      en: 'Combining CloudTrail API events with Amazon EventBridge cross-account event buses and an AWS Lambda function automates the two-step cross-account PHZ API workflow (CreateVPCAssociationAuthorization in the Network account + AssociateVPCWithHostedZone via STS AssumeRole in the member account) in near real time.',
      id: 'Memadukan event API CloudTrail dengan Amazon EventBridge lintas akun dan AWS Lambda mengotomatiskan dua langkah API asosiasi PHZ lintas akun (authorize di akun Network + associate lewat AssumeRole di akun member) dalam hitungan detik.'
    },
    wrong: [
      { en: 'Cost Explorer is delayed by hours/days and does not automate DNS associations.', id: 'Cost Explorer tertunda berjam-jam dan tidak menjalankan otomasi asosiasi DNS.' },
      { en: '', id: '' },
      { en: 'VPC Flow Logs capture IP packet flow metadata, not control-plane CreateVpc API events.', id: 'VPC Flow Logs hanya menangkap metadata paket IP, bukan event API control-plane CreateVpc.' },
      { en: 'Direct Connect BFD detects physical/link failures on DX, completely unrelated to Route 53 PHZ associations.', id: 'BFD Direct Connect mendeteksi kegagalan link DX, tidak terkait dengan asosiasi PHZ Route 53.' }
    ],
    keywords: [
      ['automatically associated with the central Route 53 Private Hosted Zone', 'otomasi event-driven asosiasi PHZ lintas akun', 'CloudTrail + EventBridge + Lambda'],
      ['within seconds', 'reaksi near real-time saat CreateVpc', 'EventBridge → Lambda (Authorize + Associate)']
    ],
    tip: {
      en: 'Event-driven network provisioning (auto-PHZ, auto-TGW, auto-SG fix) → CloudTrail / Config → Amazon EventBridge → AWS Lambda.',
      id: 'Otomasi jaringan berbasis event (auto-PHZ, auto-TGW, auto-remediate SG) → CloudTrail / Config → EventBridge → Lambda.'
    }
  },
  {
    id: 'ans-d2-30',
    domain: 2,
    task: '2.4',
    q: {
      en: 'A security policy strictly forbids any VPC Security Group from allowing inbound TCP port 22 (SSH) from 0.0.0.0/0. If an engineer accidentally adds such a rule in the console, it must be detected and revoked automatically within minutes while notifying the security team. Which event-driven remediation pipeline meets this requirement?',
      id: 'Kebijakan keamanan melarang keras Security Group VPC mana pun membuka inbound TCP port 22 (SSH) dari 0.0.0.0/0. Jika seorang engineer tak sengaja menambahkan aturan tersebut di console, pelanggaran harus terdeteksi dan dicabut otomatis dalam beberapa menit sekaligus mengirim notifikasi ke tim keamanan. Pipeline remediasi event-driven mana yang memenuhi kebutuhan ini?'
    },
    options: [
      { en: 'Enable AWS Trusted Advisor weekly email digests so engineers manually remove open SSH rules each Monday.', id: 'Aktifkan ringkasan email mingguan AWS Trusted Advisor agar engineer menghapus rule SSH terbuka secara manual tiap Senin.' },
      { en: 'Use VPC Traffic Mirroring to inspect SSH packets and block them at the VXLAN target.', id: 'Gunakan VPC Traffic Mirroring untuk menginspeksi paket SSH dan memblokirnya di target VXLAN.' },
      { en: 'Configure the AWS Config managed rule restricted-ssh (or EventBridge matching AuthorizeSecurityGroupIngress in CloudTrail) to trigger automatic remediation via AWS Systems Manager Automation / AWS Lambda to revoke the 0.0.0.0/0 rule and publish an alert to Amazon SNS.', id: 'Konfigurasikan AWS Config managed rule restricted-ssh (atau EventBridge menangkap AuthorizeSecurityGroupIngress di CloudTrail) untuk memicu remediasi otomatis lewat SSM Automation / AWS Lambda guna mencabut rule 0.0.0.0/0 serta mengirim alert ke Amazon SNS.' },
      { en: 'Attach an AWS WAF Web ACL to the VPC route table to drop inbound SSH connections on port 22.', id: 'Pasang AWS WAF Web ACL ke VPC route table untuk membuang koneksi SSH masuk di port 22.' }
    ],
    answer: 2,
    why: {
      en: 'AWS Config (managed rule restricted-ssh with auto-remediation via SSM Automation) or EventBridge capturing CloudTrail AuthorizeSecurityGroupIngress → Lambda + SNS automatically detects and revokes non-compliant 0.0.0.0/0 SSH rules within seconds to minutes.',
      id: 'AWS Config (rule restricted-ssh dengan auto-remediation SSM Automation) atau EventBridge menangkap event CloudTrail AuthorizeSecurityGroupIngress → Lambda + SNS otomatis mendeteksi dan mencabut rule SSH 0.0.0.0/0 dalam hitungan detik/menit serta mengirim alert SNS.'
    },
    wrong: [
      { en: 'Weekly manual email digests do not automatically revoke non-compliant rules within minutes.', id: 'Ringkasan email mingguan manual tidak mencabut rule melanggar secara otomatis dalam hitungan menit.' },
      { en: 'VPC Traffic Mirroring is passive out-of-band copying and cannot block traffic or revoke Security Group rules.', id: 'VPC Traffic Mirroring hanya menyalin paket pasif out-of-band dan tidak bisa memblokir trafik atau mengubah SG.' },
      { en: '', id: '' },
      { en: 'AWS WAF inspects Layer 7 HTTP/HTTPS traffic on CloudFront/ALB/API GW—it cannot attach to VPC route tables or filter TCP port 22.', id: 'AWS WAF hanya menginspeksi Layer 7 HTTP/HTTPS di CloudFront/ALB/API GW, tidak bisa dipasang ke VPC route table atau port 22.' }
    ],
    keywords: [
      ['inbound TCP port 22 (SSH) from 0.0.0.0/0', 'deteksi & cabut otomatis SG terbuka', 'AWS Config (restricted-ssh) / EventBridge + Lambda/SSM'],
      ['notifying the security team', 'notifikasi alert instan', 'Amazon SNS']
    ],
    tip: {
      en: 'Auto-remediate open Security Groups (0.0.0.0/0) → AWS Config (restricted-ssh) + SSM Automation OR CloudTrail + EventBridge → Lambda + SNS.',
      id: 'Auto-remediate SG terbuka (0.0.0.0/0) → AWS Config (restricted-ssh) + SSM Automation ATAU CloudTrail + EventBridge → Lambda + SNS.'
    }
  },
  {
    id: 'ans-d2-31',
    domain: 2,
    task: '2.4',
    q: {
      en: 'A network engineering team builds reusable VPC, Transit Gateway, and Network Firewall patterns in TypeScript so application teams can instantiate compliant, standardized networks using strongly typed constructs and automated unit tests before synthesizing CloudFormation templates. Which AWS IaC tool best matches this workflow?',
      id: 'Tim engineering jaringan membangun pola reusable VPC, Transit Gateway, dan Network Firewall dalam TypeScript agar tim aplikasi bisa membuat jaringan yang patuh standar memakai construct bertipe ketat serta unit test otomatis sebelum di-synthesize menjadi template CloudFormation. Alat IaC AWS mana yang paling cocok?'
    },
    options: [
      { en: 'AWS Management Console click-ops wizards.', id: 'Wizard klik manual di AWS Management Console.' },
      { en: 'Amazon VPC Reachability Analyzer.', id: 'Amazon VPC Reachability Analyzer.' },
      { en: 'AWS Direct Connect SiteLink.', id: 'AWS Direct Connect SiteLink.' },
      { en: 'AWS Cloud Development Kit (AWS CDK).', id: 'AWS Cloud Development Kit (AWS CDK).' }
    ],
    answer: 3,
    why: {
      en: 'AWS CDK lets teams define cloud network infrastructure in familiar programming languages (TypeScript, Python, Java, Go, C#), package compliant reusable Constructs, run unit assertions on generated resources, and synthesize standard AWS CloudFormation templates.',
      id: 'AWS CDK memungkinkan tim mendefinisikan infrastruktur jaringan memakai bahasa pemrograman (TypeScript, Python, Java, Go), membungkus Construct reusable yang patuh standar, menjalankan unit test, lalu melakukan synthesize menjadi template CloudFormation.'
    },
    wrong: [
      { en: 'Manual console wizards are neither repeatable IaC nor unit-testable in TypeScript.', id: 'Wizard console manual bukan IaC yang repeatable dan tidak bisa diuji dengan unit test TypeScript.' },
      { en: 'Reachability Analyzer verifies connectivity paths rather than defining IaC in TypeScript.', id: 'Reachability Analyzer hanya memverifikasi jalur konektivitas, bukan alat pembuat IaC.' },
      { en: 'Direct Connect SiteLink is a hybrid routing feature, not an IaC framework.', id: 'Direct Connect SiteLink adalah fitur routing hybrid, bukan framework IaC.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['TypeScript', 'IaC memakai bahasa pemrograman & construct reusable', 'AWS CDK (Cloud Development Kit)'],
      ['synthesizing CloudFormation templates', 'menghasilkan template CloudFormation dari kode', 'AWS CDK']
    ],
    tip: {
      en: 'Reusable network IaC constructs in TypeScript/Python + unit tests → synthesize to CloudFormation = AWS CDK.',
      id: 'Construct IaC jaringan reusable dalam TypeScript/Python + unit test → synthesize ke CloudFormation = AWS CDK.'
    }
  },
  {
    id: 'ans-d2-32',
    domain: 2,
    task: '2.4',
    q: {
      en: 'During an incident, an on-call engineer manually edits a VPC route table and Security Group in the AWS Management Console, bypassing the CloudFormation CI/CD pipeline. Weeks later, the network architect wants to identify every network resource whose live AWS configuration no longer matches its CloudFormation stack template. Which native capability detects this?',
      id: 'Saat insiden, seorang engineer on-call mengedit VPC route table dan Security Group secara manual di AWS Management Console tanpa melewati pipeline CI/CD CloudFormation. Beberapa minggu kemudian, arsitek jaringan ingin mengidentifikasi semua resource jaringan yang konfigurasi live-nya tidak lagi cocok dengan template stack CloudFormation. Fitur native mana yang mendeteksi ini?'
    },
    options: [
      { en: 'AWS CloudFormation Drift Detection.', id: 'AWS CloudFormation Drift Detection.' },
      { en: 'Amazon CloudWatch Logs Insights.', id: 'Amazon CloudWatch Logs Insights.' },
      { en: 'Route 53 Resolver Query Logging.', id: 'Route 53 Resolver Query Logging.' },
      { en: 'AWS Transit Gateway Multicast.', id: 'AWS Transit Gateway Multicast.' }
    ],
    answer: 0,
    why: {
      en: 'AWS CloudFormation Drift Detection compares the current live state of stack-managed resources (such as VPC route tables, Security Groups, and subnets) against the expected template definitions and flags exact property-level deviations.',
      id: 'AWS CloudFormation Drift Detection membandingkan kondisi live resource yang dikelola stack (seperti route table, Security Group, subnet) dengan definisi template aslinya lalu melaporkan perbedaan hingga tingkat properti.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'CloudWatch Logs Insights queries log files and does not compare live resource states against CloudFormation templates.', id: 'CloudWatch Logs Insights melakukan query pada file log, bukan membandingkan state live dengan template CloudFormation.' },
      { en: 'Resolver Query Logging logs VPC DNS queries and does not detect IaC drift.', id: 'Resolver Query Logging hanya mencatat query DNS VPC dan tidak mendeteksi drift IaC.' },
      { en: 'TGW Multicast distributes 1-to-many network streams and has nothing to do with CloudFormation drift.', id: 'TGW Multicast untuk distribusi stream 1-ke-banyak, tidak terkait dengan CloudFormation drift.' }
    ],
    keywords: [
      ['manually edits a VPC route table and Security Group', 'perubahan manual di luar pipeline IaC (out-of-band)', 'AWS CloudFormation Drift Detection'],
      ['no longer matches its CloudFormation stack template', 'deteksi penyimpangan konfigurasi stack', 'CloudFormation Drift Detection']
    ],
    tip: {
      en: 'Detect manual out-of-band console edits vs CloudFormation template → CloudFormation Drift Detection.',
      id: 'Deteksi perubahan manual di luar template CloudFormation → CloudFormation Drift Detection.'
    }
  },
  {
    id: 'ans-d2-33',
    domain: 2,
    task: '2.4',
    q: {
      en: 'A network team maintains a shared CloudFormation BaseNetwork stack exporting a VPC ID and Subnet IDs using CloudFormation `Outputs`/`Export`, and 20 application stacks reference them via `Fn::ImportValue`. When the network team tries to replace a subnet in BaseNetwork, CloudFormation blocks the update because another stack imports that value. How can the team decouple network IaC updates while keeping zero hardcoded IDs?',
      id: 'Tim jaringan memelihara stack CloudFormation BaseNetwork yang mengekspor VPC ID dan Subnet ID memakai `Outputs`/`Export`, dan 20 stack aplikasi mereferensikannya lewat `Fn::ImportValue`. Saat tim jaringan ingin mengganti subnet di BaseNetwork, CloudFormation memblokir update karena stack lain mengimpor nilai tersebut. Bagaimana cara melepaskan ketergantungan ketat ini tanpa kembali ke hardcode ID?'
    },
    options: [
      { en: 'Hardcode the Subnet IDs as plain text inside all 20 application templates.', id: 'Hardcode Subnet ID sebagai teks biasa di seluruh 20 template aplikasi.' },
      { en: 'Publish the VPC ID, Subnet IDs, and TGW ID to AWS Systems Manager (SSM) Parameter Store from the BaseNetwork stack and have application stacks resolve dynamic SSM parameter references.', id: 'Publikasikan VPC ID, Subnet ID, dan TGW ID ke AWS Systems Manager (SSM) Parameter Store dari stack BaseNetwork lalu biarkan stack aplikasi membaca referensi parameter SSM secara dinamis.' },
      { en: 'Disable IAM permissions on the 20 application stacks so BaseNetwork ignores their imports.', id: 'Matikan izin IAM pada 20 stack aplikasi agar BaseNetwork mengabaikan impor mereka.' },
      { en: 'Use AWS PrivateLink to synchronize CloudFormation stack exports across accounts.', id: 'Gunakan AWS PrivateLink untuk menyinkronkan ekspor stack CloudFormation lintas akun.' }
    ],
    answer: 1,
    why: {
      en: 'CloudFormation Export/Fn::ImportValue creates a hard lock preventing modification or deletion of exported values while any consumer stack references them. Writing network identifiers to SSM Parameter Store (and reading them via dynamic references) decouples stack lifecycles cleanly while avoiding hardcoded IDs.',
      id: 'CloudFormation Export/Fn::ImportValue menciptakan kunci keras yang memblokir perubahan nilai selama masih diimpor stack lain. Menyimpan ID jaringan ke SSM Parameter Store melepaskan ketergantungan antar-stack tanpa hardcode ID.'
    },
    wrong: [
      { en: 'Hardcoding Subnet IDs reintroduces brittle manual edits and violates IaC best practices.', id: 'Hardcode Subnet ID mengembalikan kesalahan manual dan melanggar best practice IaC.' },
      { en: '', id: '' },
      { en: 'Changing IAM permissions does not remove CloudFormation cross-stack export locks.', id: 'Mengubah izin IAM tidak menghapus kunci cross-stack export CloudFormation.' },
      { en: 'PrivateLink is a data-plane networking service and does not manage CloudFormation stack parameters.', id: 'PrivateLink adalah layanan jaringan data-plane, bukan pengelola parameter CloudFormation.' }
    ],
    keywords: [
      ['CloudFormation blocks the update because another stack imports that value', 'tight coupling Export / Fn::ImportValue', 'Pindahkan ke AWS SSM Parameter Store'],
      ['decouple network IaC updates while keeping zero hardcoded IDs', 'lepas ketergantungan antar-stack tanpa hardcode', 'SSM Parameter Store dynamic references']
    ],
    tip: {
      en: 'CloudFormation Export/ImportValue lock blocking network updates → decouple with AWS SSM Parameter Store!',
      id: 'Kunci CloudFormation Export/ImportValue memblokir update jaringan → lepaskan ketergantungan dengan AWS SSM Parameter Store!'
    }
  },
  {
    id: 'ans-d2-34',
    domain: 2,
    task: '2.4',
    q: {
      en: 'A company wants to automate hybrid failover notifications and trigger on-premises SD-WAN router configuration updates whenever a Site-to-Site VPN tunnel or Direct Connect BGP session goes DOWN, while ensuring bursts of transient events are buffered reliably without losing automation jobs. Which AWS automation combination fits best?',
      id: 'Sebuah perusahaan ingin mengotomatiskan notifikasi failover hybrid dan memicu pembaruan konfigurasi router SD-WAN on-premises setiap kali tunnel Site-to-Site VPN atau sesi BGP Direct Connect berstatus DOWN, sekaligus memastikan lonjakan event sementara tertampung andal tanpa ada pekerjaan otomasi yang hilang. Kombinasi otomasi AWS mana yang paling cocok?'
    },
    options: [
      { en: 'Amazon S3 Lifecycle rules invoking an EC2 Auto Scaling group.', id: 'Aturan S3 Lifecycle yang memicu EC2 Auto Scaling group.' },
      { en: 'Route 53 Domain Registration notifications forwarded to AWS Trusted Advisor.', id: 'Notifikasi Route 53 Domain Registration yang diteruskan ke AWS Trusted Advisor.' },
      { en: 'Transit Gateway Network Manager / Direct Connect / CloudWatch events routed through Amazon EventBridge to Amazon SNS (for alerts) and an Amazon SQS queue consumed by AWS Lambda (for reliable decoupled hybrid router API automation).', id: 'Event Transit Gateway Network Manager / Direct Connect / CloudWatch diarahkan lewat Amazon EventBridge ke Amazon SNS (untuk alert) dan antrean Amazon SQS yang diproses AWS Lambda (untuk otomasi API router hybrid yang andal dan decoupled).' },
      { en: 'AWS WAF rate-based rules sending HTTP redirects to the on-premises router.', id: 'Aturan rate-based AWS WAF yang mengirim HTTP redirect ke router on-premises.' }
    ],
    answer: 2,
    why: {
      en: 'AWS Direct Connect, TGW Network Manager, and CloudWatch publish state-change events natively to Amazon EventBridge. Routing EventBridge rules to Amazon SNS provides immediate operator alerts, while buffering automation tasks through Amazon SQS → AWS Lambda guarantees reliable, decoupled execution even during event bursts.',
      id: 'AWS Direct Connect, TGW Network Manager, dan CloudWatch menerbitkan event perubahan status secara native ke Amazon EventBridge. Menyalurkan EventBridge ke SNS memberi alert instan, sementara antrean SQS → Lambda menjamin eksekusi otomasi router hybrid tetap andal dan decoupled saat lonjakan event.'
    },
    wrong: [
      { en: 'S3 Lifecycle manages storage tiering/expiration, not live VPN/BGP state-change automation.', id: 'S3 Lifecycle mengatur tiering/penghapusan objek S3, bukan otomasi status VPN/BGP.' },
      { en: 'Domain registration notifications and Trusted Advisor do not handle live BGP/VPN outage automation.', id: 'Notifikasi registrasi domain dan Trusted Advisor tidak menangani otomasi gangguan BGP/VPN.' },
      { en: '', id: '' },
      { en: 'AWS WAF filters Layer 7 web requests and cannot respond to BGP/VPN tunnel state changes.', id: 'AWS WAF hanya memfilter request web Layer 7, bukan event status tunnel BGP/VPN.' }
    ],
    keywords: [
      ['Site-to-Site VPN tunnel or Direct Connect BGP session goes DOWN', 'event status jaringan hybrid real-time', 'Amazon EventBridge (dari DX / TGW Network Manager / CloudWatch)'],
      ['buffered reliably without losing automation jobs', 'decouple & antrekan tugas otomasi', 'Amazon SQS → AWS Lambda (+ Amazon SNS untuk alert)']
    ],
    tip: {
      en: 'Hybrid outage automation with reliable buffering → EventBridge → SNS (alerts) + SQS → Lambda (buffered automation).',
      id: 'Otomasi gangguan hybrid dengan buffering andal → EventBridge → SNS (alert) + SQS → Lambda (otomasi terantre).'
    }
  },
  {
    id: 'ans-d2-35',
    domain: 2,
    task: '2.4',
    q: {
      en: 'A FinOps review reveals that 40 non-production VPCs each deploy 3 NAT Gateways and 12 Interface VPC Endpoints 24/7, generating high idle hourly charges while developer accounts also accidentally leave unattached Elastic IPs behind. How can the network team automate cost optimization in IaC without sacrificing production resilience?',
      id: 'Tinjauan FinOps menemukan bahwa 40 VPC non-produksi masing-masing menjalankan 3 NAT Gateway dan 12 Interface VPC Endpoint 24/7 sehingga menimbulkan biaya per jam yang tinggi, sementara akun developer juga sering meninggalkan Elastic IP tak terpakai. Bagaimana tim jaringan mengotomatiskan optimasi biaya di IaC tanpa mengorbankan ketahanan produksi?'
    },
    options: [
      { en: 'Remove all NAT Gateways and Interface Endpoints from production VPCs first to maximize savings.', id: 'Hapus seluruh NAT Gateway dan Interface Endpoint dari VPC produksi terlebih dahulu agar penghematan maksimal.' },
      { en: 'Replace all Gateway VPC Endpoints for S3 with Interface VPC Endpoints across every VPC.', id: 'Ganti seluruh Gateway VPC Endpoint untuk S3 menjadi Interface VPC Endpoint di semua VPC.' },
      { en: 'Disable CloudFormation StackSets and let developers click-configure VPCs manually.', id: 'Matikan CloudFormation StackSets dan biarkan developer membuat VPC secara manual.' },
      { en: 'Use CloudFormation Conditions/Parameters by environment (deploying multi-AZ NAT/endpoints in prod, centralized shared egress/Interface Endpoints via TGW + free Gateway Endpoints for S3/DynamoDB in non-prod) and run an EventBridge-scheduled Lambda cleanup for unassociated Elastic IPs.', id: 'Gunakan Conditions/Parameters CloudFormation berbasis environment (NAT/endpoint multi-AZ di prod, shared egress & Interface Endpoints terpusat via TGW + Gateway Endpoints gratis untuk S3/DynamoDB di non-prod) serta Lambda terjadwal EventBridge untuk membersihkan Elastic IP tak terpakai.' }
    ],
    answer: 3,
    why: {
      en: 'Environment-aware IaC (CloudFormation Conditions/Parameters) lets production keep full multi-AZ redundancy while non-prod centralizes Interface Endpoints and NAT Gateways in a shared egress VPC (eliminating 40× duplicate hourly fees) and uses free Gateway Endpoints for S3/DynamoDB. Scheduled EventBridge + Lambda automatically reclaims idle unassociated Elastic IPs.',
      id: 'IaC berbasis environment (Conditions/Parameters CloudFormation) mempertahankan redundansi multi-AZ penuh di produksi sembari memusatkan Interface Endpoints dan NAT Gateway untuk non-prod di shared VPC (+ Gateway Endpoint gratis untuk S3/DynamoDB). EventBridge + Lambda otomatis membersihkan Elastic IP menganggur.'
    },
    wrong: [
      { en: 'Removing NAT Gateways and endpoints from production breaks resilience and application connectivity.', id: 'Menghapus NAT Gateway dan endpoint di produksi merusak ketahanan dan konektivitas aplikasi.' },
      { en: 'Gateway VPC Endpoints for S3 are FREE, whereas Interface Endpoints charge hourly + per-GB fees, so replacing them increases cost.', id: 'Gateway VPC Endpoint S3 GRATIS sedangkan Interface Endpoint berbayar per jam + per GB, jadi justru menaikkan biaya.' },
      { en: 'Disabling StackSets destroys standardization and governance across the 40 accounts.', id: 'Mematikan StackSets menghancurkan standarisasi dan tata kelola lintas 40 akun.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['40 non-production VPCs each deploy 3 NAT Gateways and 12 Interface VPC Endpoints', 'biaya per jam duplikat di non-prod', 'Conditions IaC + shared egress/endpoints via TGW + Gateway Endpoint gratis'],
      ['unattached Elastic IPs', 'pembersihan resource jaringan menganggur', 'EventBridge scheduled Lambda cleanup']
    ],
    tip: {
      en: 'Network IaC cost optimization: Environment Conditions + centralized Interface Endpoints/NAT for spokes + free S3/DDB Gateway Endpoints + automated EIP cleanup.',
      id: 'Optimasi biaya IaC jaringan: Environment Conditions + sentralisasi Interface Endpoints/NAT + Gateway Endpoint S3/DDB gratis + cleanup EIP otomatis.'
    }
  },

  // ===================== DOMAIN 3: Network Management and Operation (28 questions) =====================
  {
    id: 'ans-d3-01',
    domain: 3,
    task: '3.1',
    q: {
      en: 'An on-premises network team adds 15 new branch /24 subnets and advertises them over BGP across an AWS Direct Connect Private VIF, bringing the total advertised prefixes from 92 to 107. Immediately afterward, the BGP session drops into an Idle state and all hybrid connectivity fails. What caused the outage and what is the fastest operational fix?',
      id: 'Tim jaringan on-premises menambahkan 15 subnet cabang /24 baru dan mengiklankannya lewat BGP di AWS Direct Connect Private VIF sehingga total prefix yang diiklankan naik dari 92 menjadi 107. Seketika itu juga sesi BGP jatuh ke status Idle dan seluruh koneksi hybrid putus. Apa penyebab gangguan ini dan perbaikan operasional tercepatnya?'
    },
    options: [
      { en: 'The Private VIF exceeded the AWS hard limit of 100 BGP routes per Private/Transit VIF, causing AWS to drop the BGP session; apply BGP route summarization on the on-premises router (or advertise a default 0.0.0.0/0 summary) to stay at or below 100 prefixes.', id: 'Private VIF melampaui batas keras AWS 100 rute BGP per Private/Transit VIF sehingga AWS memutus sesi BGP; terapkan BGP route summarization di router on-premises (atau iklankan summary 0.0.0.0/0) agar tetap ≤ 100 prefix.' },
      { en: 'Direct Connect Private VIFs only support /16 prefixes and reject any /24 subnet advertisements.', id: 'Direct Connect Private VIF hanya mendukung prefix /16 dan menolak iklan subnet /24.' },
      { en: 'The 107 prefixes exceeded the 1,500-byte Ethernet MTU on the fiber cross-connect; enable 9001 jumbo frames to restore BGP.', id: '107 prefix melebihi MTU Ethernet 1500 byte pada kabel fiber; aktifkan jumbo frames 9001 untuk memulihkan BGP.' },
      { en: 'Switch the Private VIF to a Hosted Connection because Hosted Connections allow unlimited BGP routes.', id: 'Ganti Private VIF menjadi Hosted Connection karena Hosted Connection mengizinkan rute BGP tanpa batas.' }
    ],
    answer: 0,
    why: {
      en: 'AWS enforces a 100-route BGP limit on Direct Connect Private VIFs, Transit VIFs, and VGWs. Advertising 107 prefixes triggers BGP session teardown into Idle state. Summarizing branch /24 routes into fewer supernet summaries (or advertising 0.0.0.0/0) immediately restores the session below the 100-prefix limit.',
      id: 'AWS menerapkan batas 100 rute BGP pada Private VIF, Transit VIF, dan VGW. Mengiklankan 107 prefix membuat sesi BGP langsung diputus ke status Idle. Meringkas rute /24 menjadi supernet summary (route summarization) langsung memulihkan sesi di bawah 100 prefix.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'Private VIFs accept /24 (and up to /32) prefixes; the issue is total prefix count exceeding 100, not mask length.', id: 'Private VIF mendukung prefix /24; masalahnya adalah jumlah total prefix melebihi 100, bukan panjang subnet mask.' },
      { en: 'BGP spreads route updates across multiple TCP segments automatically; MTU 9001 does not change the 100-route quota.', id: 'BGP memecah update ke beberapa segmen TCP otomatis; MTU 9001 tidak mengubah kuota 100 rute.' },
      { en: 'Hosted Connections share the exact same 100-route BGP limit on Private and Transit VIFs.', id: 'Hosted Connection memiliki batas 100 rute BGP yang sama persis untuk Private/Transit VIF.' }
    ],
    keywords: [
      ['total advertised prefixes from 92 to 107', 'melampaui kuota 100 rute BGP di Private/Transit VIF', 'Sesi BGP drop ke Idle'],
      ['BGP session drops into an Idle state', 'cara memperbaiki pelanggaran batas 100 prefix', 'BGP route summarization (agregasi supernet)']
    ],
    tip: {
      en: 'BGP drops to Idle right after exceeding 100 prefixes on Private/Transit VIF or VGW → apply BGP Route Summarization!',
      id: 'Sesi BGP langsung Idle begitu melampaui 100 prefix di Private/Transit VIF atau VGW → lakukan BGP Route Summarization!'
    }
  },
  {
    id: 'ans-d3-02',
    domain: 3,
    task: '3.1',
    q: {
      en: 'An on-premises data center connects to a VPC via Direct Connect Private VIF. Inside the VPC, EC2 instances reach Amazon S3 privately using a free Gateway VPC Endpoint. Now on-premises batch servers also want to reach Amazon S3 over the existing Private VIF without traversing the public internet or adding a Public VIF. When on-premises servers try to route through the VPC Gateway VPC Endpoint, traffic fails. Why, and how should the engineer enable private on-premises S3 access?',
      id: 'Sebuah data center on-premises terhubung ke VPC lewat Direct Connect Private VIF. Di dalam VPC, instance EC2 mengakses Amazon S3 secara privat lewat Gateway VPC Endpoint gratis. Kini server batch on-premises juga ingin mengakses S3 lewat Private VIF yang ada tanpa lewat internet publik atau membuat Public VIF. Saat mencoba melewati Gateway VPC Endpoint VPC, trafik gagal. Mengapa, dan bagaimana solusinya?'
    },
    options: [
      { en: 'Enable transitive routing on the Gateway VPC Endpoint route table so on-premises BGP peers can use it.', id: 'Aktifkan transitive routing pada route table Gateway VPC Endpoint agar peer BGP on-premises dapat menggunakannya.' },
      { en: 'Gateway VPC Endpoints cannot be accessed directly from on-premises networks over Direct Connect or VPN; deploy an Interface VPC Endpoint (AWS PrivateLink) for Amazon S3 inside the VPC so on-premises servers reach S3 via private RFC 1918 endpoint ENI IPs.', id: 'Gateway VPC Endpoint tidak dapat diakses langsung dari jaringan on-premises lewat Direct Connect atau VPN; deploy Interface VPC Endpoint (AWS PrivateLink) untuk Amazon S3 di dalam VPC agar server on-premises mengakses S3 lewat IP ENI privat RFC 1918.' },
      { en: 'Attach the S3 Gateway VPC Endpoint directly to the Direct Connect Gateway.', id: 'Pasang S3 Gateway VPC Endpoint langsung ke Direct Connect Gateway.' },
      { en: 'Change the S3 bucket policy to allow 0.0.0.0/0 so on-premises servers can route through the Gateway Endpoint.', id: 'Ubah bucket policy S3 agar mengizinkan 0.0.0.0/0 sehingga server on-premises bisa melewati Gateway Endpoint.' }
    ],
    answer: 1,
    why: {
      en: 'Gateway VPC Endpoints (S3 and DynamoDB) are strictly local to the VPC and cannot be extended over VPN, Direct Connect, VPC Peering, or Transit Gateway. Deploying an Interface VPC Endpoint (AWS PrivateLink) for Amazon S3 assigns private ENI IPs inside the VPC CIDR that on-premises servers can reach directly over a Private/Transit VIF.',
      id: 'Gateway VPC Endpoint (S3/DynamoDB) hanya berlaku di dalam VPC dan tidak bisa diakses langsung dari on-premises lewat DX/VPN/TGW. Memasang Interface VPC Endpoint (PrivateLink) untuk S3 memberikan alamat IP ENI privat di dalam CIDR VPC yang bisa dijangkau langsung oleh server on-premises.'
    },
    wrong: [
      { en: 'Gateway VPC Endpoints do not support transitive routing from on-premises networks.', id: 'Gateway VPC Endpoint tidak mendukung transitive routing dari jaringan on-premises.' },
      { en: '', id: '' },
      { en: 'Gateway VPC Endpoints can only attach to VPC route tables, never to a Direct Connect Gateway.', id: 'Gateway VPC Endpoint hanya bisa dipasang di VPC route table, tidak pernah ke Direct Connect Gateway.' },
      { en: 'Opening the S3 bucket policy does not solve the Layer 3 routing restriction of Gateway VPC Endpoints.', id: 'Membuka bucket policy S3 tidak mengatasi batasan routing Layer 3 dari Gateway VPC Endpoint.' }
    ],
    keywords: [
      ['on-premises batch servers also want to reach Amazon S3 over the existing Private VIF', 'akses S3 privat dari on-prem tanpa Public VIF', 'Interface VPC Endpoint (AWS PrivateLink) untuk S3'],
      ['route through the VPC Gateway VPC Endpoint, traffic fails', 'Gateway Endpoint tidak bisa diakses dari on-prem', 'Gunakan Interface VPC Endpoint untuk S3']
    ],
    tip: {
      en: 'Gateway VPC Endpoint = VPC-local only (FREE). On-prem private access to S3 over Private/Transit VIF → Interface VPC Endpoint for S3!',
      id: 'Gateway VPC Endpoint = hanya internal VPC (GRATIS). Akses S3 privat dari on-prem via Private/Transit VIF → Interface VPC Endpoint S3!'
    }
  },
  {
    id: 'ans-d3-03',
    domain: 3,
    task: '3.1',
    q: {
      en: 'An engineer inspects a Transit Gateway Route Table named Prod-RT (associated with Prod-VPC 10.1.0.0/16) and sees the following routes: 10.2.0.0/16 -> Dev-VPC (propagated, Active), 10.2.0.0/16 -> Blackhole (static, Blackhole), and 0.0.0.0/0 -> Inspection-VPC (static, Active). A security auditor asks whether EC2 instances in Prod-VPC can currently reach Dev-VPC (10.2.5.10). What is the actual forwarding behavior?',
      id: 'Seorang engineer memeriksa Transit Gateway Route Table bernama Prod-RT (diasosiasikan ke Prod-VPC 10.1.0.0/16) dan melihat rute berikut: 10.2.0.0/16 -> Dev-VPC (propagated, Active), 10.2.0.0/16 -> Blackhole (static, Blackhole), dan 0.0.0.0/0 -> Inspection-VPC (static, Active). Auditor keamanan bertanya apakah EC2 di Prod-VPC saat ini bisa menjangkau Dev-VPC (10.2.5.10). Bagaimana perilaku penerusan paket yang sebenarnya?'
    },
    options: [
      { en: 'Traffic succeeds directly to Dev-VPC because the propagated Active route beats the static Blackhole route.', id: 'Trafik berhasil langsung ke Dev-VPC karena rute propagated Active mengalahkan static Blackhole route.' },
      { en: 'Traffic goes through Inspection-VPC via 0.0.0.0/0 and reaches Dev-VPC safely.', id: 'Trafik melewati Inspection-VPC lewat 0.0.0.0/0 dan sampai ke Dev-VPC dengan aman.' },
      { en: 'Traffic to 10.2.5.10 is dropped because 10.2.0.0/16 is more specific than 0.0.0.0/0, and for the same prefix a static route (including a static Blackhole route) takes precedence over a propagated route.', id: 'Trafik ke 10.2.5.10 di-drop karena 10.2.0.0/16 lebih spesifik daripada 0.0.0.0/0, dan untuk prefix sama static route (termasuk static Blackhole route) mengalahkan propagated route.' },
      { en: 'Transit Gateway load-balances 50% of packets to Dev-VPC and drops 50% into the Blackhole.', id: 'Transit Gateway membagi 50% paket ke Dev-VPC dan membuang 50% ke Blackhole.' }
    ],
    answer: 2,
    why: {
      en: 'In AWS Transit Gateway route tables, Longest Prefix Match picks 10.2.0.0/16 over 0.0.0.0/0, and for identical prefixes a static route ALWAYS overrides a propagated route—so the static Blackhole route silently drops all packets destined for Dev-VPC (10.2.0.0/16).',
      id: 'Pada TGW route table, Longest Prefix Match memilih 10.2.0.0/16 daripada 0.0.0.0/0, dan untuk prefix identik static route SELALU mengalahkan propagated route—sehingga static Blackhole route menjatuhkan semua paket menuju Dev-VPC.'
    },
    wrong: [
      { en: 'Static routes always take precedence over propagated routes for the same prefix in TGW route tables.', id: 'Static route selalu menang atas propagated route untuk prefix yang sama di TGW route table.' },
      { en: '0.0.0.0/0 is less specific than 10.2.0.0/16, so packets never fall back to 0.0.0.0/0.', id: '0.0.0.0/0 kurang spesifik dibanding 10.2.0.0/16 sehingga paket tidak pernah jatuh ke 0.0.0.0/0.' },
      { en: '', id: '' },
      { en: 'TGW never ECMP load-balances between a propagated route and a static Blackhole route.', id: 'TGW tidak pernah membagi beban antara rute propagated dan static Blackhole.' }
    ],
    keywords: [
      ['10.2.0.0/16 -> Blackhole (static, Blackhole)', 'rute static Blackhole vs propagated untuk prefix sama', 'Static route mengalahkan propagated route'],
      ['0.0.0.0/0 -> Inspection-VPC', 'LPM memilih /16 dibanding /0', 'Paket di-drop oleh static Blackhole 10.2.0.0/16']
    ],
    tip: {
      en: 'TGW Route Table rules: LPM first, then Static (including Blackhole) ALWAYS beats Propagated for the same prefix!',
      id: 'Aturan TGW Route Table: LPM pertama, lalu Static (termasuk Blackhole) SELALU mengalahkan Propagated untuk prefix sama!'
    }
  },
  {
    id: 'ans-d3-04',
    domain: 3,
    task: '3.1',
    q: {
      en: 'A company uses two 10 Gbps Direct Connect Private VIFs (DX-A and DX-B) connected to a single Direct Connect Gateway in an active/passive failover setup. Both advertise 10.80.0.0/16 with identical BGP Local Preference community 7224:7200. To prefer DX-A over DX-B for AWS → on-premises traffic without changing BGP communities, how should the engineer configure BGP attributes on the on-premises routers?',
      id: 'Sebuah perusahaan memakai dua Direct Connect Private VIF 10 Gbps (DX-A dan DX-B) yang terhubung ke satu Direct Connect Gateway dalam skenario failover active/passive. Keduanya mengiklankan 10.80.0.0/16 dengan BGP Local Preference community sama 7224:7200. Untuk memprioritaskan DX-A di atas DX-B untuk arah AWS → on-premises tanpa mengubah BGP community, bagaimana pengaturan atribut BGP di router on-premises?'
    },
    options: [
      { en: 'Configure AS_PATH prepending on DX-A so DX-A advertises a longer AS_PATH than DX-B.', id: 'Konfigurasikan AS_PATH prepending di DX-A agar DX-A mengiklankan AS_PATH lebih panjang dari DX-B.' },
      { en: 'Advertise 10.80.0.0/16 with a higher BGP MED value on DX-A and a lower MED value on DX-B.', id: 'Iklankan 10.80.0.0/16 dengan nilai BGP MED lebih tinggi di DX-A dan lebih rendah di DX-B.' },
      { en: 'Change DX-B to a Public VIF so AWS routes private 10.80.0.0/16 traffic through DX-A.', id: 'Ubah DX-B menjadi Public VIF agar AWS merutekan trafik privat 10.80.0.0/16 melalui DX-A.' },
      { en: 'Configure AS_PATH prepending on DX-B (making DX-B AS_PATH longer than DX-A) so AWS selects the shorter AS_PATH via DX-A as primary and fails over to DX-B only if DX-A goes down.', id: 'Konfigurasikan AS_PATH prepending di DX-B (membuat AS_PATH DX-B lebih panjang daripada DX-A) sehingga AWS memilih AS_PATH terpendek lewat DX-A sebagai primary dan failover ke DX-B hanya jika DX-A down.' }
    ],
    answer: 3,
    why: {
      en: 'When prefix length and BGP Local Preference communities are tied, AWS BGP path selection prefers the shorter AS_PATH. Prepending the customer ASN multiple times on the backup link (DX-B) makes DX-A strictly preferred while keeping DX-B ready for automatic failover.',
      id: 'Saat panjang prefix dan BGP Local Preference community imbang, pemilihan jalur BGP AWS memilih AS_PATH terpendek. Menambahkan AS_PATH prepending pada link cadangan (DX-B) menjadikan DX-A jalur utama secara otomatis.'
    },
    wrong: [
      { en: 'Prepending AS_PATH on DX-A makes DX-A LESS preferred, sending primary traffic over DX-B instead.', id: 'AS_PATH prepending di DX-A justru membuat DX-A KURANG disukai sehingga trafik utama lari ke DX-B.' },
      { en: 'In BGP, LOWER MED is preferred (not higher), and MED is only evaluated after AS_PATH length when paths share the same neighboring ASN.', id: 'Di BGP nilai MED lebih RENDAH yang lebih disukai (bukan lebih tinggi), dan MED baru dicek setelah panjang AS_PATH.' },
      { en: 'Public VIFs cannot carry private RFC 1918 prefix 10.80.0.0/16 and would remove backup redundancy for private VPC traffic.', id: 'Public VIF tidak bisa membawa prefix privat 10.80.0.0/16 dan menghilangkan redundansi cadangan.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['identical BGP Local Preference community 7224:7200', 'Local Preference imbang → evaluasi berikutnya AS_PATH', 'Shorter AS_PATH menang'],
      ['prefer DX-A over DX-B', 'active/passive tanpa ubah community', 'AS_PATH prepending di link backup DX-B']
    ],
    tip: {
      en: 'BGP tie-breaker order on DX (AWS → on-prem): LPM → Local Pref community (7300>7200>7100) → Shortest AS_PATH (prepend on BACKUP link!).',
      id: 'Urutan tie-breaker BGP di DX (AWS → on-prem): LPM → Local Pref (7300>7200>7100) → AS_PATH terpendek (prepend di link BACKUP!).'
    }
  },
  {
    id: 'ans-d3-05',
    domain: 3,
    task: '3.1',
    q: {
      en: 'An on-premises data center connects to AWS via a single Site-to-Site VPN attached to a Transit Gateway (VPN ECMP enabled, BGP dynamic routing). The company notices that traffic from on-premises to AWS flows over Tunnel 1, while return traffic from AWS to on-premises flows over Tunnel 2, causing an on-premises stateful firewall to drop asymmetric packets. Looking at the BGP configuration, both tunnels advertise 10.90.0.0/16 with identical AS_PATH lengths. How can the engineer force symmetric active/passive routing on the VPN?',
      id: 'Data center on-premises terhubung ke AWS lewat satu Site-to-Site VPN di Transit Gateway (VPN ECMP aktif, routing BGP dinamis). Perusahaan melihat trafik dari on-premises ke AWS lewat Tunnel 1, sementara trafik balik dari AWS ke on-premises lewat Tunnel 2 sehingga firewall stateful on-premises membuang paket asimetris. Di BGP, kedua tunnel mengiklankan 10.90.0.0/16 dengan panjang AS_PATH sama. Bagaimana cara memaksa routing active/passive simetris di VPN?'
    },
    options: [
      { en: 'Configure higher Local Preference on Tunnel 1 on the on-premises router (controlling on-prem → AWS) AND prepend AS_PATH on Tunnel 2 toward AWS (controlling AWS → on-prem), so both directions deterministically prefer Tunnel 1.', id: 'Atur Local Preference lebih tinggi di Tunnel 1 pada router on-premises (arah on-prem → AWS) DAN lakukan AS_PATH prepending di Tunnel 2 ke arah AWS (arah AWS → on-prem), sehingga kedua arah deterministik memilih Tunnel 1.' },
      { en: 'Tag Tunnel 1 with Direct Connect community 7224:7300 because Site-to-Site VPN honors Direct Connect Local Preference communities.', id: 'Tandai Tunnel 1 dengan Direct Connect community 7224:7300 karena Site-to-Site VPN mematuhi Direct Connect Local Preference communities.' },
      { en: 'Enable Appliance Mode on the Site-to-Site VPN attachment to force both VPN tunnels onto one IP.', id: 'Aktifkan Appliance Mode pada Site-to-Site VPN attachment agar kedua tunnel VPN memakai satu IP.' },
      { en: 'Advertise 10.90.0.0/16 only on Tunnel 1 and shut down BGP completely on Tunnel 2 permanently.', id: 'Iklankan 10.90.0.0/16 hanya di Tunnel 1 lalu matikan BGP di Tunnel 2 secara permanen.' }
    ],
    answer: 0,
    why: {
      en: 'Symmetric active/passive VPN routing requires steering BOTH directions onto Tunnel 1: set higher Local Preference for Tunnel 1 locally on the customer router (steering on-prem → AWS), and prepend AS_PATH on Tunnel 2 advertisements sent to AWS (steering AWS → on-prem onto Tunnel 1, while keeping Tunnel 2 alive for automatic failover).',
      id: 'Routing VPN active/passive yang simetris perlu mengarahkan KEDUA arah ke Tunnel 1: naikkan Local Preference Tunnel 1 di router on-premises (untuk on-prem → AWS) dan lakukan AS_PATH prepending pada Tunnel 2 ke arah AWS (untuk AWS → on-prem), sambil tetap menjaga Tunnel 2 siap failover.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'BGP communities 7224:7100/7200/7300 apply specifically to AWS Direct Connect, not Site-to-Site VPN (VPN uses AS_PATH prepending and MED).', id: 'BGP community 7224:7100/7200/7300 khusus untuk AWS Direct Connect, bukan Site-to-Site VPN.' },
      { en: 'Appliance Mode is a VPC attachment option for cross-AZ inspection firewalls, not a VPN tunnel selection mechanism.', id: 'Appliance Mode adalah fitur VPC attachment untuk firewall lintas AZ, bukan pengatur pemilihan tunnel VPN.' },
      { en: 'Permanently disabling BGP on Tunnel 2 destroys high availability during AWS tunnel maintenance.', id: 'Mematikan BGP di Tunnel 2 secara permanen menghilangkan high availability saat AWS melakukan maintenance tunnel.' }
    ],
    keywords: [
      ['flows over Tunnel 1, while return traffic from AWS to on-premises flows over Tunnel 2', 'asymmetric routing antar tunnel VPN', 'Samakan arah on-prem→AWS & AWS→on-prem'],
      ['symmetric active/passive routing on the VPN', 'kendali BGP di Site-to-Site VPN', 'Local Pref lokal (Tunnel 1) + AS_PATH prepend ke AWS (Tunnel 2)']
    ],
    tip: {
      en: 'Symmetric active/passive VPN: Local Preference on customer router (on-prem→AWS) + AS_PATH prepending on backup tunnel (AWS→on-prem).',
      id: 'VPN active/passive simetris: Local Preference di router on-prem (on-prem→AWS) + AS_PATH prepending di tunnel backup (AWS→on-prem).'
    }
  },
  {
    id: 'ans-d3-06',
    domain: 3,
    task: '3.1',
    q: {
      en: 'An enterprise operates an AWS Direct Connect Gateway linked to a Transit Gateway in us-east-1. A network engineer adds a new spoke VPC (10.55.0.0/16) to the Transit Gateway and verifies that the TGW route table has 10.55.0.0/16 active. However, on-premises routers never learn 10.55.0.0/16 over the Transit VIF BGP session, even though existing spoke VPCs (10.50.0.0/16 through 10.54.0.0/16) are reachable. What Direct Connect Gateway setting was overlooked?',
      id: 'Sebuah perusahaan mengoperasikan AWS Direct Connect Gateway yang terhubung ke Transit Gateway di us-east-1. Engineer jaringan memasang spoke VPC baru (10.55.0.0/16) ke Transit Gateway dan memastikan TGW route table sudah aktif memiliki 10.55.0.0/16. Namun router on-premises tidak pernah menerima 10.55.0.0/16 di sesi BGP Transit VIF, padahal spoke VPC lama (10.50.0.0/16–10.54.0.0/16) bisa dijangkau. Pengaturan Direct Connect Gateway apa yang terlewat?'
    },
    options: [
      { en: 'The new spoke VPC CIDR was not added to a Route 53 Public Hosted Zone.', id: 'CIDR spoke VPC baru belum ditambahkan ke Route 53 Public Hosted Zone.' },
      { en: 'The Direct Connect Gateway association Allowed Prefixes list for the Transit Gateway was not updated to include 10.55.0.0/16 (or a summary CIDR covering it).', id: 'Daftar Allowed Prefixes pada asosiasi Direct Connect Gateway ke Transit Gateway belum diperbarui untuk menyertakan 10.55.0.0/16 (atau summary CIDR yang mencakupnya).' },
      { en: 'Direct Connect SiteLink must be enabled every time a new VPC is attached to a Transit Gateway.', id: 'Direct Connect SiteLink harus diaktifkan ulang setiap kali VPC baru dipasang ke Transit Gateway.' },
      { en: 'The spoke VPC must be configured with an Internet Gateway before DXGW advertises its CIDR.', id: 'Spoke VPC wajib memiliki Internet Gateway sebelum DXGW mengiklankan CIDR-nya.' }
    ],
    answer: 1,
    why: {
      en: 'When associating a Transit Gateway with a Direct Connect Gateway, AWS ONLY advertises CIDRs explicitly listed in the DXGW association "Allowed Prefixes" (up to 200 prefixes per association). Adding 10.55.0.0/16—or better yet, summarizing to 10.48.0.0/12—immediately advertises the new VPC to on-premises.',
      id: 'Saat mengasosiasikan Transit Gateway dengan Direct Connect Gateway, AWS HANYA mengiklankan CIDR yang tercantum di daftar "Allowed Prefixes" asosiasi DXGW. Menambahkan 10.55.0.0/16 (atau meringkas ke supernet yang mencakupnya) langsung mengiklankan VPC baru ke on-premises.'
    },
    wrong: [
      { en: 'Route 53 Public Hosted Zones handle DNS, not BGP prefix advertisement on Direct Connect Gateway.', id: 'Route 53 Public Hosted Zone menangani DNS, bukan iklan prefix BGP di Direct Connect Gateway.' },
      { en: '', id: '' },
      { en: 'SiteLink is strictly for on-premises site-to-site routing, unrelated to advertising new VPC CIDRs.', id: 'SiteLink hanya untuk routing site-to-site on-prem, tidak terkait dengan iklan CIDR VPC baru.' },
      { en: 'Private VPCs do not need an Internet Gateway to be advertised over a Direct Connect Transit VIF.', id: 'VPC privat tidak membutuhkan Internet Gateway agar CIDR-nya diiklankan lewat Transit VIF.' }
    ],
    keywords: [
      ['on-premises routers never learn 10.55.0.0/16 over the Transit VIF', 'VPC baru di TGW tidak diiklankan oleh DXGW ke on-prem', 'Periksa Allowed Prefixes di asosiasi DXGW ↔ TGW'],
      ['Direct Connect Gateway linked to a Transit Gateway', 'filter iklan prefix DXGW', 'Update Allowed Prefixes (atau pakai supernet summary)']
    ],
    tip: {
      en: 'New spoke VPC attached to TGW is invisible to on-prem over DX → update DXGW-to-TGW association "Allowed Prefixes"!',
      id: 'Spoke VPC baru di TGW tidak kelihatan dari on-prem via DX → perbarui daftar "Allowed Prefixes" pada asosiasi DXGW ↔ TGW!'
    }
  },
  {
    id: 'ans-d3-07',
    domain: 3,
    task: '3.1',
    q: {
      en: 'A network team notices that their AWS Direct Connect 10 Gbps link has intermittent packet errors and a rising error counter in CloudWatch. Reviewing AWS Direct Connect metrics, ConnectionLightLevelRx has dropped well below the normal optical threshold while BGP has not yet dropped completely. What does this operational clue indicate?',
      id: 'Tim jaringan melihat link AWS Direct Connect 10 Gbps mengalami error paket sporadis dan kenaikan error counter di CloudWatch. Saat mengecek metrik AWS Direct Connect, ConnectionLightLevelRx turun jauh di bawah ambang batas optik normal sementara sesi BGP belum sepenuhnya putus. Apa arti petunjuk operasional ini?'
    },
    options: [
      { en: 'The on-premises router is advertising more than 100 BGP prefixes.', id: 'Router on-premises mengiklankan lebih dari 100 prefix BGP.' },
      { en: 'The AWS Transit Gateway MTU is misconfigured to 1500 bytes.', id: 'MTU AWS Transit Gateway salah dikonfigurasi menjadi 1500 byte.' },
      { en: 'A Layer 1 physical fiber/optical degradation (such as a dirty fiber connector, bent patch cord, or failing SFP/QSFP transceiver) exists on the cross-connect path and should be investigated with the colocation provider.', id: 'Terjadi degradasi fisik fiber/optik Layer 1 (seperti konektor fiber kotor, kabel tertekuk, atau transceiver SFP/QSFP melemah) pada jalur cross-connect yang harus segera dicek bersama operator colocation.' },
      { en: 'MACsec key rotation failed at Layer 3 on the Direct Connect Gateway.', id: 'Rotasi kunci MACsec gagal di Layer 3 pada Direct Connect Gateway.' }
    ],
    answer: 2,
    why: {
      en: 'ConnectionLightLevelRx and ConnectionLightLevelTx measure the Layer 1 optical power (dBm) received and transmitted on the Direct Connect fiber port. Dropping optical light levels indicate a physical fiber/connector/transceiver fault on the cross-connect before a full outage happens.',
      id: 'ConnectionLightLevelRx dan ConnectionLightLevelTx mengukur kekuatan sinyal cahaya optik Layer 1 (dBm) pada port fiber Direct Connect. Penurunan level cahaya menandakan gangguan fisik fiber, konektor kotor, atau transceiver bermasalah di cross-connect.'
    },
    wrong: [
      { en: 'Exceeding 100 BGP routes tears down the Layer 4/7 BGP session cleanly; it never reduces physical optical light levels.', id: 'Melampaui 100 rute BGP memutus sesi BGP, tidak pernah menurunkan sinyal cahaya optik fisik.' },
      { en: 'MTU mismatches drop oversized IP packets and have zero effect on Layer 1 optical transceiver power.', id: 'Ketidakcocokan MTU menyebabkan drop paket besar, bukan menurunkan daya sinyal optik Layer 1.' },
      { en: '', id: '' },
      { en: 'MACsec operates at Layer 2 on the DX port and does not lower physical optical receive light levels.', id: 'MACsec bekerja di Layer 2 dan tidak menurunkan intensitas cahaya optik yang diterima port fiber.' }
    ],
    keywords: [
      ['ConnectionLightLevelRx', 'metrik optik Layer 1 Direct Connect di CloudWatch', 'Degradasi fisik fiber / konektor / transceiver SFP'],
      ['dropped well below the normal optical threshold', 'sinyal cahaya fiber melemah', 'Koordinasi cek cross-connect dengan colocation provider']
    ],
    tip: {
      en: 'CloudWatch DX ConnectionLightLevelRx / Tx drop → Layer 1 fiber/connector/transceiver fault at colocation!',
      id: 'Metrik CloudWatch DX ConnectionLightLevelRx / Tx turun → masalah fisik fiber/konektor/transceiver Layer 1 di colocation!'
    }
  },
  {
    id: 'ans-d3-08',
    domain: 3,
    task: '3.1',
    q: {
      en: 'A company connects its on-premises network to AWS via a Direct Connect Private VIF (advertising 10.0.0.0/16) and maintains an internet Site-to-Site VPN backup (also advertising 10.0.0.0/16) on the same VGW. When both links are healthy, AWS routes traffic over Direct Connect. During a scheduled Direct Connect maintenance window, traffic seamlessly fails over to the VPN. Afterward, Direct Connect comes back UP, and AWS automatically shifts traffic back to Direct Connect. Why does AWS prefer Direct Connect over VPN without manual intervention?',
      id: 'Sebuah perusahaan menghubungkan jaringan on-premises ke AWS lewat Direct Connect Private VIF (mengiklankan 10.0.0.0/16) dan backup Site-to-Site VPN (juga mengiklankan 10.0.0.0/16) di VGW yang sama. Saat keduanya sehat, AWS memilih Direct Connect; saat DX maintenance, trafik pindah ke VPN; begitu DX kembali UP, AWS otomatis kembali ke DX. Mengapa AWS memprioritaskan Direct Connect di atas VPN tanpa intervensi manual?'
    },
    options: [
      { en: 'Because Site-to-Site VPN uses static routing only, whereas Direct Connect uses BGP.', id: 'Karena Site-to-Site VPN hanya memakai routing statis sedangkan Direct Connect memakai BGP.' },
      { en: 'Because Direct Connect always has a shorter IPv4 prefix length than Site-to-Site VPN.', id: 'Karena Direct Connect selalu memiliki panjang prefix IPv4 lebih pendek daripada Site-to-Site VPN.' },
      { en: 'Because Route 53 Health Checks automatically deactivate VPN tunnels whenever a Direct Connect port is UP.', id: 'Karena Route 53 Health Checks otomatis menonaktifkan tunnel VPN setiap port Direct Connect berstatus UP.' },
      { en: 'Because in AWS route selection, when the exact same prefix (10.0.0.0/16) is learned via BGP from both Direct Connect and Site-to-Site VPN, AWS natively prioritizes Direct Connect over Site-to-Site VPN.', id: 'Karena dalam aturan pemilihan rute AWS, bila prefix yang sama persis (10.0.0.0/16) dipelajari lewat BGP dari Direct Connect dan Site-to-Site VPN, AWS secara native memprioritaskan Direct Connect di atas Site-to-Site VPN.' }
    ],
    answer: 3,
    why: {
      en: 'For identical destination prefixes, AWS BGP route selection always prefers Direct Connect connections over Site-to-Site VPN connections—providing automatic primary-over-DX and failover-to-VPN behavior as long as both advertise identical prefix lengths.',
      id: 'Untuk prefix tujuan yang identik, pemilihan rute BGP AWS selalu memprioritaskan Direct Connect di atas Site-to-Site VPN, sehingga failover dan failback terjadi otomatis selama panjang prefix yang diiklankan sama persis.'
    },
    wrong: [
      { en: 'Site-to-Site VPN fully supports dynamic BGP routing; the preference is built into AWS route evaluation.', id: 'Site-to-Site VPN mendukung BGP dinamis penuh; prioritas DX > VPN memang aturan bawaan evaluasi rute AWS.' },
      { en: 'Here both links advertise the exact same /16 prefix length (and remember a shorter prefix like /15 would actually lose to /16 under LPM).', id: 'Di sini keduanya mengiklankan /16 yang sama persis (dan prefix lebih pendek justru kalah oleh LPM).' },
      { en: 'Route 53 Health Checks do not control BGP tunnel states on VGW/TGW.', id: 'Route 53 Health Checks tidak mengontrol status tunnel BGP pada VGW/TGW.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['also advertising 10.0.0.0/16', 'DX vs VPN untuk prefix identik', 'AWS selalu memprioritaskan Direct Connect di atas Site-to-Site VPN'],
      ['automatically shifts traffic back to Direct Connect', 'failback otomatis DX > VPN', 'Prioritas bawaan BGP AWS: LPM → DX > VPN']
    ],
    tip: {
      en: 'For identical prefixes: AWS always prefers Direct Connect over Site-to-Site VPN automatically.',
      id: 'Untuk prefix yang sama persis: AWS selalu otomatis memprioritaskan Direct Connect di atas Site-to-Site VPN.'
    }
  },
  {
    id: 'ans-d3-09',
    domain: 3,
    task: '3.1',
    q: {
      en: 'A large enterprise is approaching the default VPC route table quota of 50 routes per route table because dozens of spoke VPCs and branch office subnets are listed as individual static routes pointing to a Transit Gateway. How can the network engineer sustainably reduce route table entries and avoid hitting the hard quota?',
      id: 'Sebuah perusahaan besar hampir menyentuh kuota default 50 rute per VPC route table karena puluhan spoke VPC dan subnet cabang ditulis sebagai static route individual menuju Transit Gateway. Bagaimana engineer mengurangi jumlah entri route table secara berkelanjutan dan menghindari batas kuota?'
    },
    options: [
      { en: 'Summarize contiguous VPC and on-premises CIDRs into aggregated supernet routes (such as 10.0.0.0/8 -> tgw-id) or request a VPC route table quota increase where needed while consolidating overlapping management via Prefix Lists (keeping in mind a Prefix List consumes entries equal to its max-entries value).', id: 'Lakukan route summarization CIDR VPC dan on-premises yang berurutan menjadi supernet (mis. 10.0.0.0/8 -> tgw-id) atau minta kenaikan kuota VPC route table bila perlu (sambil ingat bahwa Prefix List tetap memakan kuota sesuai nilai max-entries-nya).' },
      { en: 'Move all 60 individual routes into a Customer-Managed Prefix List with max-entries set to 60 because a Prefix List always counts as only 1 route against the VPC route table quota.', id: 'Pindahkan semua 60 rute individual ke Customer-Managed Prefix List dengan max-entries 60 karena Prefix List selalu dihitung hanya sebagai 1 rute pada kuota VPC route table.' },
      { en: 'Attach a second Transit Gateway to the same subnet so each TGW adds another 50 route slots.', id: 'Pasang Transit Gateway kedua ke subnet yang sama agar tiap TGW menambah 50 slot rute baru.' },
      { en: 'Move the static routes into Security Group outbound rules instead of the VPC route table.', id: 'Pindahkan static route ke aturan outbound Security Group sebagai pengganti VPC route table.' }
    ],
    answer: 0,
    why: {
      en: 'Route summarization (e.g., summarizing 10.1.0.0/16 through 10.60.0.0/16 into a single 10.0.0.0/8 route toward the Transit Gateway) collapses dozens of routes into one entry. Critically, note the classic exam trap: a Customer-Managed Prefix List referenced in a VPC route table counts as its max-entries value toward the route table quota, NOT as 1 route!',
      id: 'Route summarization (meringkas puluhan /16 menjadi satu supernet seperti 10.0.0.0/8 ke TGW) memangkas puluhan entri menjadi satu rute. Jebakan ujian klasik: Customer-Managed Prefix List di VPC route table dihitung sesuai nilai max-entries-nya terhadap kuota route table, BUKAN dihitung 1 rute!'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'Classic AWS trap! A Prefix List in a VPC route table (or Security Group) consumes quota equal to its configured max-entries—a 60-entry Prefix List exceeds a 50-route table quota.', id: 'Jebakan klasik AWS! Prefix List di route table (atau SG) memakan kuota sebanyak nilai max-entries-nya, jadi max-entries 60 justru langsung melanggar kuota 50 rute.' },
      { en: 'Adding a second TGW does not expand a VPC route table quota.', id: 'Menambah TGW kedua tidak menambah kuota entri VPC route table.' },
      { en: 'Security Groups perform stateful packet filtering, not IP routing.', id: 'Security Group berfungsi untuk filtering paket stateful, bukan IP routing.' }
    ],
    keywords: [
      ['approaching the default VPC route table quota', 'hampir menyentuh batas kuota entri route table', 'Route summarization ke supernet (mis. 10.0.0.0/8 → tgw-id)'],
      ['individual static routes pointing to a Transit Gateway', 'jebakan kuota Prefix List vs summarization', 'Prefix List tetap dihitung sebesar max-entries (bukan 1 entri!)']
    ],
    tip: {
      en: 'Cut VPC route table entries → Route Summarization! Exam trap: a Prefix List counts as its max-entries value toward quotas, NOT 1.',
      id: 'Pangkas entri VPC route table → Route Summarization! Jebakan ujian: Prefix List memakan kuota sebesar max-entries, BUKAN 1.'
    }
  },
  {
    id: 'ans-d3-10',
    domain: 3,
    task: '3.1',
    q: {
      en: 'A company has AWS Health Dashboard notifications enabled and receives an upcoming maintenance alert for a single Direct Connect connection in Location A. The company currently has only that single Direct Connect link and zero VPN backup, and cannot tolerate downtime during the maintenance window. What operational action should the team take before maintenance begins?',
      id: 'Sebuah perusahaan mengaktifkan notifikasi AWS Health Dashboard dan menerima peringatan jadwal maintenance untuk satu-satunya koneksi Direct Connect di Lokasi A. Saat ini perusahaan belum punya link cadangan atau VPN backup, dan tidak bisa menerima downtime selama maintenance. Tindakan operasional apa yang harus dilakukan tim sebelum maintenance dimulai?'
    },
    options: [
      { en: 'Enable Direct Connect BFD on the single link so packets stay up during the physical port reboot.', id: 'Aktifkan Direct Connect BFD pada link tunggal tersebut agar paket tetap mengalir saat port fisik di-reboot.' },
      { en: 'Provision a redundant path ahead of the maintenance window—either a backup Site-to-Site VPN (fastest to deploy, advertising the same prefix via BGP) or a second Direct Connect connection at a separate location/device—and test failover beforehand.', id: 'Siapkan jalur redundan sebelum jadwal maintenance—baik backup Site-to-Site VPN (tercepat dipasang, mengiklankan prefix sama via BGP) maupun koneksi Direct Connect kedua di lokasi/perangkat berbeda—lalu uji failover sebelumnya.' },
      { en: 'Increase the BGP hold timer from 90 seconds to 3,600 seconds so the BGP session survives the maintenance.', id: 'Naikkan BGP hold timer dari 90 detik menjadi 3.600 detik agar sesi BGP bertahan melewati maintenance.' },
      { en: 'Add a Gateway VPC Endpoint for Direct Connect to buffer traffic during the port outage.', id: 'Tambahkan Gateway VPC Endpoint untuk Direct Connect guna menampung trafik selama port mati.' }
    ],
    answer: 1,
    why: {
      en: 'A single Direct Connect port is a single point of failure during AWS router maintenance. Provisioning an encrypted Site-to-Site VPN backup (fast, minutes to set up) or a second diverse Direct Connect link advertising identical BGP prefixes ensures traffic fails over automatically when the primary DX port drops for maintenance.',
      id: 'Satu port Direct Connect adalah single point of failure saat maintenance router AWS. Menyiapkan backup Site-to-Site VPN (cepat dipasang) atau link DX kedua di perangkat/lokasi terpisah dengan prefix BGP identik memastikan failover otomatis tanpa downtime.'
    },
    wrong: [
      { en: 'BFD speeds up failure detection to fail over to a backup path—it cannot keep a single rebooting physical port passing traffic.', id: 'BFD hanya mempercepat deteksi kegagalan untuk pindah ke jalur cadangan, tidak bisa menjaga satu port fisik yang sedang reboot tetap mengalirkan trafik.' },
      { en: '', id: '' },
      { en: 'Increasing the BGP hold timer only delays detecting the dead link and blackholes traffic longer.', id: 'Menaikkan BGP hold timer justru memperlambat deteksi link mati dan memperpanjang blackhole.' },
      { en: 'No Gateway VPC Endpoint exists for Direct Connect, and endpoints do not buffer hybrid traffic.', id: 'Tidak ada Gateway VPC Endpoint untuk Direct Connect, dan endpoint tidak menampung trafik hybrid.' }
    ],
    keywords: [
      ['AWS Health Dashboard', 'notifikasi jadwal maintenance port Direct Connect', 'Siapkan jalur cadangan (Site-to-Site VPN / DX kedua) + uji failover'],
      ['single Direct Connect link and zero VPN backup', 'SPOF saat maintenance DX', 'Pasang backup Site-to-Site VPN dengan prefix BGP sama']
    ],
    tip: {
      en: 'Single DX + AWS Health Dashboard maintenance alert → provision diverse backup (Site-to-Site VPN or second DX) and test failover.',
      id: 'DX tunggal + alert maintenance AWS Health Dashboard → pasang jalur cadangan (Site-to-Site VPN atau DX kedua) lalu uji failover.'
    }
  },
  {
    id: 'ans-d3-11',
    domain: 3,
    task: '3.2',
    q: {
      en: 'Users report timeouts connecting to a web server (10.0.1.50:443) inside a public subnet. An engineer checks VPC Flow Logs on the web server ENI and finds these paired entries:\n`2 123456789012 eni-abc 203.0.113.10 10.0.1.50 54321 443 6 3 180 ... ACCEPT OK`\n`2 123456789012 eni-abc 10.0.1.50 203.0.113.10 443 54321 6 3 180 ... REJECT OK`\nWhat is the exact root cause revealed by these VPC Flow Log records?',
      id: 'Pengguna melaporkan timeout saat mengakses web server (10.0.1.50:443) di public subnet. Engineer mengecek VPC Flow Logs pada ENI web server dan menemukan pasangan entri berikut:\n`2 123456789012 eni-abc 203.0.113.10 10.0.1.50 54321 443 6 3 180 ... ACCEPT OK`\n`2 123456789012 eni-abc 10.0.1.50 203.0.113.10 443 54321 6 3 180 ... REJECT OK`\nApa akar masalah persis yang ditunjukkan oleh catatan VPC Flow Logs ini?'
    },
    options: [
      { en: 'The EC2 instance Security Group is missing an outbound rule allowing TCP port 54321 back to 203.0.113.10.', id: 'Security Group instance EC2 tidak memiliki aturan outbound untuk TCP port 54321 kembali ke 203.0.113.10.' },
      { en: 'The VPC Internet Gateway route 0.0.0.0/0 is missing from the public subnet route table.', id: 'Rute 0.0.0.0/0 ke Internet Gateway VPC tidak ada di route table public subnet.' },
      { en: 'A stateless Network ACL attached to the public subnet allows inbound port 443, but is missing an outbound rule allowing return traffic to ephemeral TCP ports (1024–65535).', id: 'Network ACL stateless pada public subnet mengizinkan inbound port 443, tetapi belum memiliki aturan outbound yang mengizinkan trafik balasan ke ephemeral TCP ports (1024–65535).' },
      { en: 'An MTU mismatch between the client and the VPC Internet Gateway is causing 180-byte packets to be rejected.', id: 'Ketidakcocokan MTU antara klien dan Internet Gateway VPC menyebabkan paket 180 byte ditolak.' }
    ],
    answer: 2,
    why: {
      en: 'Inbound TCP traffic on port 443 is ACCEPTED (meaning both SG and NACL inbound allowed it), while return traffic from port 443 to client ephemeral port 54321 is REJECTED. Because Security Groups are stateful (return traffic is always automatically allowed), an outbound REJECT on an ephemeral port is the signature clue of a stateless Network ACL missing its outbound ephemeral port range (1024–65535).',
      id: 'Trafik masuk port 443 berstatus ACCEPT, namun balasan keluar ke ephemeral port 54321 berstatus REJECT. Karena Security Group bersifat stateful (return traffic selalu otomatis diizinkan), REJECT keluar di ephemeral port adalah petunjuk klasik Network ACL stateless yang lupa membuka outbound ephemeral ports (1024–65535).'
    },
    wrong: [
      { en: 'Security Groups are stateful: once inbound port 443 is allowed, return traffic to port 54321 is automatically permitted regardless of SG outbound rules.', id: 'Security Group bersifat stateful: begitu inbound 443 lolos, balasan ke port 54321 otomatis diizinkan tanpa perlu aturan outbound SG.' },
      { en: 'A missing IGW route causes blackholed packets (not a REJECT entry in Flow Logs for the return flow).', id: 'Rute IGW yang hilang menyebabkan blackhole, bukan entri REJECT untuk trafik balasan di Flow Logs.' },
      { en: '', id: '' },
      { en: '180-byte packets are well below the 1500-byte Ethernet MTU, and MTU drops do not generate NACL REJECT records.', id: 'Paket 180 byte jauh di bawah MTU 1500 byte, dan drop MTU tidak menghasilkan status REJECT.' }
    ],
    keywords: [
      ['54321 443 6 3 180 ... ACCEPT OK', 'inbound port 443 lolos', 'SG & NACL inbound mengizinkan'],
      ['443 54321 6 3 180 ... REJECT OK', 'balasan keluar ke ephemeral port 54321 di-REJECT', 'Network ACL stateless lupa buka outbound ephemeral ports 1024–65535']
    ],
    tip: {
      en: 'Flow Log clue: Inbound port 443 ACCEPT + Outbound ephemeral port (e.g., 54321) REJECT = Stateless NACL missing outbound ephemeral ports!',
      id: 'Petunjuk Flow Log: Inbound 443 ACCEPT + Outbound ephemeral port (mis. 54321) REJECT = NACL stateless lupa buka outbound ephemeral ports!'
    }
  },
  {
    id: 'ans-d3-12',
    domain: 3,
    task: '3.2',
    q: {
      en: 'After migrating an on-premises database client to connect to an AWS VPC over an AWS Site-to-Site VPN, small ICMP pings and SSH logins work immediately, yet large SQL result sets and TLS handshakes with large certificates hang and time out. Packet captures show the EC2 server sending 1500+ byte TCP packets with the DF (Don\'t Fragment) bit set, and no ICMP error messages ever return. What is causing the hang and how should the engineer fix it?',
      id: 'Setelah memigrasikan klien database on-premises agar terhubung ke VPC AWS lewat AWS Site-to-Site VPN, ping ICMP kecil dan login SSH langsung berjalan, tetapi hasil query SQL besar dan handshake TLS bersertifikat besar selalu macet dan timeout. Tangkapan paket menunjukkan server EC2 mengirim paket TCP ≥1500 byte dengan bit DF (Don\'t Fragment) aktif, tanpa ada pesan error ICMP yang kembali. Apa penyebabnya dan bagaimana memperbaikinya?'
    },
    options: [
      { en: 'The Site-to-Site VPN tunnel has exceeded 1.25 Gbps throughput; upgrade the EC2 instance to EFA.', id: 'Tunnel Site-to-Site VPN telah melampaui 1,25 Gbps; upgrade instance EC2 ke EFA.' },
      { en: 'The EC2 instance Security Group is blocking outbound TCP port 443.', id: 'Security Group instance EC2 memblokir outbound TCP port 443.' },
      { en: 'Route 53 Resolver DNSSEC validation is truncating large SQL packets.', id: 'Route 53 Resolver DNSSEC validation memotong paket SQL yang besar.' },
      { en: 'Path MTU Discovery (PMTUD) is blackholed because Site-to-Site VPN effective MTU is 1446 bytes (MSS 1406) and ICMP "Fragmentation Needed" (Type 3, Code 4) is blocked along the path; allow ICMP Type 3 Code 4 in firewalls/SG/NACL and configure TCP MSS clamping to 1406 bytes on the Customer Gateway.', id: 'Path MTU Discovery (PMTUD) mengalami blackhole karena MTU efektif Site-to-Site VPN adalah 1446 byte (MSS 1406) dan ICMP "Fragmentation Needed" (Type 3, Code 4) diblokir di sepanjang jalur; izinkan ICMP Type 3 Code 4 di firewall/SG/NACL dan atur TCP MSS clamping 1406 byte di Customer Gateway.' }
    ],
    answer: 3,
    why: {
      en: '"Small pings/SSH work, large payloads/TLS handshakes hang" is the classic PMTUD blackhole symptom! Site-to-Site VPN supports an MTU of 1446 bytes (TCP MSS 1406). Allowing ICMP "Fragmentation Needed" (Type 3, Code 4) restores PMTUD, and configuring TCP MSS clamping to 1406 bytes on the on-premises VPN router prevents oversized TCP segments from being generated in the first place.',
      id: '"Ping/SSH kecil lolos, payload besar/TLS handshake macet" adalah gejala klasik PMTUD blackhole! Site-to-Site VPN punya MTU 1446 byte (TCP MSS 1406). Mengizinkan ICMP "Fragmentation Needed" (Type 3, Code 4) memulihkan PMTUD, dan memasang TCP MSS clamping 1406 byte di router VPN mencegah segmen kebesaran.'
    },
    wrong: [
      { en: 'Small SSH working while large TLS handshakes hang is a packet-size/MTU issue, not 1.25 Gbps bandwidth exhaustion or EFA.', id: 'SSH kecil lolos sedangkan handshake TLS macet adalah masalah ukuran paket/MTU, bukan penuhnya bandwidth 1,25 Gbps.' },
      { en: 'If port 443 were blocked by SG, the initial TCP SYN itself would fail immediately rather than hanging on large payloads.', id: 'Jika port 443 diblokir SG, TCP SYN awal langsung gagal, bukan baru macet saat payload besar.' },
      { en: 'Route 53 Resolver only processes DNS lookups and does not touch established SQL/TLS data streams.', id: 'Route 53 Resolver hanya mengurus resolusi DNS dan tidak menyentuh aliran data SQL/TLS.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['small ICMP pings and SSH logins work immediately, yet large SQL result sets and TLS handshakes', 'gejala klasik MTU mismatch / PMTUD blackhole', 'Site-to-Site VPN MTU 1446 / MSS 1406'],
      ['DF (Don\'t Fragment) bit set, and no ICMP error messages ever return', 'ICMP Fragmentation Needed diblokir', 'Izinkan ICMP Type 3 Code 4 + TCP MSS clamping 1406']
    ],
    tip: {
      en: 'Small pings work + large transfers/TLS hang over VPN → PMTUD blackhole! Allow ICMP Fragmentation Needed (Type 3 Code 4) + clamp MSS to 1406 (MTU 1446).',
      id: 'Ping kecil lancar + transfer besar/TLS macet di VPN → PMTUD blackhole! Izinkan ICMP Fragmentation Needed (Type 3 Code 4) + MSS clamp 1406 (MTU 1446).'
    }
  },
  {
    id: 'ans-d3-13',
    domain: 3,
    task: '3.2',
    q: {
      en: 'A production private subnet sends heavy bursts of HTTPS API calls to a single external payment gateway IP through one AWS NAT Gateway. During peak hours, developers observe sporadic connection failures and CloudWatch reports rising `ErrorPortAllocation` counts on the NAT Gateway while CPU and bandwidth are well within limits. What is the root cause and fix?',
      id: 'Sebuah private subnet produksi mengirim lonjakan panggilan API HTTPS ke satu alamat IP payment gateway eksternal melalui satu AWS NAT Gateway. Saat jam sibuk, developer mengalami kegagalan koneksi sporadis dan CloudWatch mencatat kenaikan metrik `ErrorPortAllocation` pada NAT Gateway meskipun CPU dan bandwidth masih longgar. Apa akar masalah dan solusinya?'
    },
    options: [
      { en: 'SNAT port exhaustion: a single NAT Gateway IP supports up to 55,000 simultaneous connections to a single destination IP/port; associate secondary Elastic IP addresses with the NAT Gateway (or deploy additional NAT Gateways across subnets/AZs) to expand available ephemeral SNAT ports.', id: 'Kehabisan port SNAT (port exhaustion): satu IP NAT Gateway mendukung maks ~55.000 koneksi simultan ke satu IP/port tujuan yang sama; asosiasikan secondary Elastic IP ke NAT Gateway tersebut (atau tambah NAT Gateway di subnet/AZ lain) untuk memperluas kapasitas port SNAT.' },
      { en: 'The NAT Gateway ran out of private IP addresses in its public subnet; enable IPv6 on the NAT Gateway.', id: 'NAT Gateway kehabisan IP privat di public subnet-nya; aktifkan IPv6 pada NAT Gateway.' },
      { en: 'The external payment gateway blocked ICMP Fragmentation Needed packets; lower NAT Gateway MTU to 1406.', id: 'Payment gateway eksternal memblokir paket ICMP Fragmentation Needed; turunkan MTU NAT Gateway ke 1406.' },
      { en: 'VPC Flow Logs are throttling the NAT Gateway; disable Flow Logs on the NAT Gateway ENI.', id: 'VPC Flow Logs melakukan throttling pada NAT Gateway; matikan Flow Logs di ENI NAT Gateway.' }
    ],
    answer: 0,
    why: {
      en: 'CloudWatch metric ErrorPortAllocation on a NAT Gateway directly signals SNAT port exhaustion (each Elastic IP on a NAT Gateway provides ~55,000 concurrent connections to the same destination IP:port tuple). Associating up to 8 Elastic IPs (1 primary + 7 secondary) on the NAT Gateway or spreading clients across multiple NAT Gateways immediately increases port capacity.',
      id: 'Metrik CloudWatch ErrorPortAllocation pada NAT Gateway langsung menandakan SNAT port exhaustion (tiap Elastic IP menyediakan ~55.000 koneksi bersamaan ke satu tuple IP:port tujuan). Menambahkan secondary Elastic IP ke NAT Gateway atau menyebar ke beberapa NAT Gateway langsung menyelesaikan masalah.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'NAT Gateway handles IPv4 SNAT (outbound IPv6 uses an Egress-Only Internet Gateway), and ErrorPortAllocation is about ephemeral port exhaustion, not subnet IPs.', id: 'NAT Gateway mengurus IPv4 SNAT (IPv6 keluar memakai Egress-Only IGW), dan ErrorPortAllocation adalah kehabisan port SNAT.' },
      { en: 'MTU issues do not increment the NAT Gateway ErrorPortAllocation CloudWatch metric.', id: 'Masalah MTU tidak menaikkan metrik CloudWatch ErrorPortAllocation pada NAT Gateway.' },
      { en: 'VPC Flow Logs are collected out-of-band by the VPC fabric and never throttle NAT Gateway SNAT port allocation.', id: 'VPC Flow Logs direkam di luar jalur data-plane dan tidak pernah membatasi alokasi port NAT Gateway.' }
    ],
    keywords: [
      ['ErrorPortAllocation', 'metrik CloudWatch kehabisan port SNAT NAT Gateway', 'SNAT port exhaustion (~55.000 koneksi ke 1 tujuan)'],
      ['single external payment gateway IP', 'banyak koneksi ke 1 IP:port tujuan sama', 'Tambahkan secondary Elastic IP ke NAT Gateway / tambah NAT GW']
    ],
    tip: {
      en: 'NAT Gateway CloudWatch ErrorPortAllocation > 0 → SNAT port exhaustion → add secondary Elastic IPs to the NAT Gateway (or more NAT Gateways).',
      id: 'Metrik CloudWatch NAT Gateway ErrorPortAllocation > 0 → SNAT port exhaustion → tambahkan secondary Elastic IP ke NAT Gateway (atau tambah NAT GW).'
    }
  },
  {
    id: 'ans-d3-14',
    domain: 3,
    task: '3.2',
    q: {
      en: 'A network engineering team suspects an ISP or intermediate security device is performing TCP packet shaping (corrupting or throttling payload bursts and injecting TCP RSTs) on application traffic entering a Nitro-based EC2 fleet. VPC Flow Logs show `ACCEPT OK` for the connections and cannot inspect payload timing or TCP options. Which AWS capability lets engineers capture raw packets for Wireshark/Zeek analysis?',
      id: 'Tim jaringan mencurigai ISP atau perangkat keamanan perantara melakukan TCP packet shaping (memotong burst payload atau menyuntikkan TCP RST) pada trafik aplikasi yang masuk ke armada EC2 berbasis Nitro. VPC Flow Logs hanya menampilkan `ACCEPT OK` dan tidak bisa melihat isi payload atau opsi TCP. Fitur AWS mana yang memungkinkan engineer menangkap paket mentah untuk dianalisis dengan Wireshark/Zeek?'
    },
    options: [
      { en: 'Enable VPC Flow Logs with `traffic-path` and `flow-direction` custom fields.', id: 'Aktifkan VPC Flow Logs dengan custom field `traffic-path` dan `flow-direction`.' },
      { en: 'Configure VPC Traffic Mirroring (Source = Nitro EC2 ENI, Filter = relevant TCP ports, Target = ENI / NLB / GWLB Endpoint running Wireshark/Zeek with Security Group allowing inbound VXLAN UDP port 4789).', id: 'Konfigurasikan VPC Traffic Mirroring (Source = ENI EC2 Nitro, Filter = port TCP terkait, Target = ENI / NLB / GWLB Endpoint yang menjalankan Wireshark/Zeek dengan Security Group mengizinkan inbound VXLAN UDP port 4789).' },
      { en: 'Run AWS Transit Gateway Network Manager Route Analyzer to inspect TCP window scaling options.', id: 'Jalankan AWS Transit Gateway Network Manager Route Analyzer untuk memeriksa opsi TCP window scaling.' },
      { en: 'Enable ALB Access Logs and inspect the raw Ethernet frames inside the S3 log files.', id: 'Aktifkan ALB Access Logs lalu periksa frame Ethernet mentah di dalam file log S3.' }
    ],
    answer: 1,
    why: {
      en: 'VPC Traffic Mirroring captures full raw packets (including TCP options, window sizes, RST flags, and payloads) from Nitro EC2 ENIs, encapsulates them in VXLAN (UDP port 4789), and forwards them to an ENI, NLB, or GWLB Endpoint running packet analysis tools like Wireshark or Zeek.',
      id: 'VPC Traffic Mirroring menangkap paket mentah lengkap (termasuk opsi TCP, window size, RST, dan payload) dari ENI EC2 Nitro, membungkusnya dengan VXLAN (UDP port 4789), lalu mengirimnya ke target ENI, NLB, atau GWLB Endpoint (pastikan SG target membuka UDP 4789).'
    },
    wrong: [
      { en: 'Custom VPC Flow Log fields still capture only aggregated flow metadata, never raw packet headers/payloads or TCP options.', id: 'Custom field VPC Flow Logs tetap hanya mencatat metadata agregat aliran, bukan paket mentah atau opsi TCP.' },
      { en: '', id: '' },
      { en: 'TGW Route Analyzer checks static/propagated route tables and never inspects live TCP packets.', id: 'TGW Route Analyzer hanya memeriksa tabel rute TGW dan tidak pernah menginspeksi paket TCP live.' },
      { en: 'ALB Access Logs record HTTP request summaries, not raw Ethernet frames or TCP options.', id: 'ALB Access Logs hanya mencatat ringkasan request HTTP, bukan frame Ethernet mentah atau opsi TCP.' }
    ],
    keywords: [
      ['TCP packet shaping', 'analisis paket mentah, opsi TCP, dan packet shaping', 'VPC Traffic Mirroring'],
      ['Nitro-based EC2', 'sumber Nitro ENI → VXLAN UDP 4789', 'Target ENI / NLB / GWLB Endpoint + SG buka UDP 4789']
    ],
    tip: {
      en: 'Packet shaping / deep payload / TCP options analysis → VPC Traffic Mirroring (Nitro ENI → VXLAN UDP 4789 → ENI/NLB/GWLBE).',
      id: 'Analisis packet shaping / payload penuh / opsi TCP → VPC Traffic Mirroring (Nitro ENI → VXLAN UDP 4789 → ENI/NLB/GWLBE).'
    }
  },
  {
    id: 'ans-d3-15',
    domain: 3,
    task: '3.2',
    q: {
      en: 'A compliance officer wants to guarantee that every pull request modifying VPC route tables, Security Groups, NACLs, or Transit Gateway route tables in CI/CD automatically verifies two connectivity intents before merging to production: (1) App subnet MUST reach DB subnet on TCP 5432, and (2) Internet Gateway MUST NOT reach DB subnet. How can the team automate this connectivity intent verification natively on AWS?',
      id: 'Seorang compliance officer ingin memastikan setiap pull request yang mengubah VPC route table, Security Group, NACL, atau TGW route table di CI/CD otomatis memverifikasi dua niat konektivitas (connectivity intent) sebelum merge ke produksi: (1) Subnet App WAJIB bisa menjangkau subnet DB di TCP 5432, dan (2) Internet Gateway TIDAK BOLEH bisa menjangkau subnet DB. Bagaimana tim mengotomatiskan verifikasi ini secara native di AWS?'
    },
    options: [
      { en: 'Deploy temporary EC2 instances running nmap port scans from the internet against the DB subnet on every commit.', id: 'Deploy instance EC2 sementara yang menjalankan port scan nmap dari internet ke subnet DB di setiap commit.' },
      { en: 'Wait for VPC Flow Logs to show REJECT entries after production traffic fails.', id: 'Tunggu VPC Flow Logs menampilkan entri REJECT setelah trafik produksi gagal.' },
      { en: 'Automate VPC Reachability Analyzer API calls (CreateNetworkInsightsPath + StartNetworkInsightsAnalysis) inside the CI/CD pipeline or via EventBridge + Lambda after network changes to assert expected Reachable and Unreachable outcomes.', id: 'Otomatiskan panggilan API VPC Reachability Analyzer (CreateNetworkInsightsPath + StartNetworkInsightsAnalysis) di dalam pipeline CI/CD atau lewat EventBridge + Lambda setelah perubahan jaringan untuk memvalidasi status Reachable dan Unreachable sesuai desain.' },
      { en: 'Use Amazon Route 53 Traffic Flow to validate Security Group rules during deployment.', id: 'Gunakan Amazon Route 53 Traffic Flow untuk memvalidasi aturan Security Group selama deployment.' }
    ],
    answer: 2,
    why: {
      en: 'VPC Reachability Analyzer exposes full AWS CLI/SDK APIs (CreateNetworkInsightsPath and StartNetworkInsightsAnalysis) so teams can programmatically assert both positive intent (App → DB Reachable on TCP 5432) and negative intent (IGW → DB Unreachable) automatically on every network change without sending live traffic.',
      id: 'VPC Reachability Analyzer memiliki API CLI/SDK lengkap (CreateNetworkInsightsPath & StartNetworkInsightsAnalysis) sehingga tim dapat menguji secara otomatis di CI/CD atau EventBridge bahwa App → DB Reachable dan IGW → DB Unreachable setiap kali jaringan berubah.'
    },
    wrong: [
      { en: 'Spinning up live nmap scanners from the internet adds cost, latency, and security risk compared to static Reachability Analyzer checks.', id: 'Menjalankan scanner nmap live dari internet menambah biaya, risiko keamanan, dan waktu tunggu dibanding analisis statis Reachability Analyzer.' },
      { en: 'Waiting for production outages to appear in Flow Logs is reactive rather than automated pre-merge verification.', id: 'Menunggu gangguan produksi muncul di Flow Logs bersifat reaktif, bukan verifikasi otomatis sebelum rilis.' },
      { en: '', id: '' },
      { en: 'Route 53 Traffic Flow manages DNS routing trees and cannot inspect Security Groups, NACLs, or VPC route tables.', id: 'Route 53 Traffic Flow hanya mengatur pohon routing DNS, bukan validasi SG/NACL/VPC route table.' }
    ],
    keywords: [
      ['automatically verifies two connectivity intents', 'verifikasi otomatis connectivity intent saat jaringan berubah', 'VPC Reachability Analyzer API (CreateNetworkInsightsPath / StartNetworkInsightsAnalysis)'],
      ['CI/CD', 'integrasi verifikasi jalur di pipeline/EventBridge', 'Assert Reachable & Unreachable secara terprogram']
    ],
    tip: {
      en: 'Automate connectivity intent verification on network changes → VPC Reachability Analyzer APIs in CI/CD or EventBridge + Lambda.',
      id: 'Otomatiskan verifikasi connectivity intent saat jaringan berubah → API VPC Reachability Analyzer di CI/CD atau EventBridge + Lambda.'
    }
  },
  {
    id: 'ans-d3-16',
    domain: 3,
    task: '3.2',
    q: {
      en: 'An operations engineer investigates why an application behind a Network Load Balancer (in AZ-a) cannot receive return traffic from an on-premises server across a Transit Gateway. Custom VPC Flow Logs show `pkt-srcaddr=192.168.50.10`, `pkt-dstaddr=10.10.2.40`, `tcp-flags=2` (SYN only), `action=ACCEPT`, and zero return packets with `tcp-flags=18` (SYN-ACK). A CloudWatch metric on the Transit Gateway shows `PacketDropCountBlackhole` rising sharply at the exact same timestamp. What does this correlation pinpoint?',
      id: 'Engineer operasional menyelidiki mengapa aplikasi di belakang NLB tidak menerima respons dari server on-premises melewati Transit Gateway. Custom VPC Flow Logs menampilkan `pkt-srcaddr=192.168.50.10`, `pkt-dstaddr=10.10.2.40`, `tcp-flags=2` (hanya SYN), `action=ACCEPT`, tanpa paket balik `tcp-flags=18` (SYN-ACK). Di waktu bersamaan metrik CloudWatch Transit Gateway `PacketDropCountBlackhole` melonjak tajam. Korelasi ini menunjuk ke masalah apa?'
    },
    options: [
      { en: 'The target EC2 Security Group is rejecting inbound TCP SYN packets.', id: 'Security Group target EC2 menolak paket inbound TCP SYN.' },
      { en: 'The NLB has cross-zone load balancing disabled and is dropping SYN packets.', id: 'NLB menonaktifkan cross-zone load balancing sehingga membuang paket SYN.' },
      { en: 'The EC2 instance has exceeded its ENA conntrack allowance.', id: 'Instance EC2 telah melampaui batas ENA conntrack allowance.' },
      { en: 'The forward SYN reached the EC2 instance, but the return path back to 192.168.50.10 is hitting a Blackhole route in the Transit Gateway route table (verify and fix using TGW Network Manager Route Analyzer).', id: 'Paket SYN maju berhasil mencapai EC2, tetapi jalur balik menuju 192.168.50.10 menabrak Blackhole route di TGW route table (verifikasi dan perbaiki memakai TGW Network Manager Route Analyzer).' }
    ],
    answer: 3,
    why: {
      en: 'Flow Logs showing tcp-flags=2 (SYN) with ACCEPT proves the forward packet passed SG/NACL and reached the EC2 instance. Simultaneously rising TGW PacketDropCountBlackhole proves that when the EC2 tries to send the return SYN-ACK toward 192.168.50.10 via the Transit Gateway, the TGW route table drops it on a Blackhole route.',
      id: 'Flow Logs dengan tcp-flags=2 (SYN) berstatus ACCEPT membuktikan paket masuk lolos SG/NACL sampai EC2. Lonjakan metrik TGW PacketDropCountBlackhole di waktu yang sama membuktikan paket balasan menuju 192.168.50.10 dibuang oleh Blackhole route di TGW route table.'
    },
    wrong: [
      { en: 'The Flow Log explicitly shows ACCEPT on the inbound SYN packet, ruling out an inbound SG rejection.', id: 'Flow Log jelas menampilkan ACCEPT untuk paket SYN masuk, sehingga bukan penolakan SG inbound.' },
      { en: 'If the NLB dropped the SYN, it would not arrive with ACCEPT on the target ENI and would not increment TGW PacketDropCountBlackhole.', id: 'Jika NLB membuang SYN, paket tidak akan sampai ACCEPT di ENI target dan tidak menaikkan PacketDropCountBlackhole di TGW.' },
      { en: 'ENA conntrack drops appear in EC2 ethtool CloudWatch metrics, not TGW PacketDropCountBlackhole.', id: 'Drop conntrack ENA muncul di metrik ethtool EC2, bukan metrik PacketDropCountBlackhole di Transit Gateway.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['tcp-flags=2', 'hanya SYN masuk ACCEPT tanpa SYN-ACK kembali', 'Jalur return bermasalah'],
      ['PacketDropCountBlackhole', 'metrik CloudWatch TGW paket jatuh ke Blackhole', 'Return path menabrak Blackhole route di TGW route table']
    ],
    tip: {
      en: 'Inbound SYN ACCEPT + rising TGW PacketDropCountBlackhole → return traffic is hitting a Blackhole route in the TGW route table!',
      id: 'SYN masuk ACCEPT + TGW PacketDropCountBlackhole naik → trafik balasan menabrak Blackhole route di tabel rute TGW!'
    }
  },
  {
    id: 'ans-d3-17',
    domain: 3,
    task: '3.2',
    q: {
      en: 'A company inspects VPC Flow Logs on an ENI and notices several 1-minute capture windows showing `SKIPDATA` instead of `OK` in the log-status field. What does `SKIPDATA` mean during a troubleshooting investigation?',
      id: 'Sebuah perusahaan memeriksa VPC Flow Logs pada sebuah ENI dan melihat beberapa jendela tangkapan 1 menit menampilkan `SKIPDATA` alih-alih `OK` pada kolom log-status. Apa arti `SKIPDATA` saat melakukan troubleshooting?'
    },
    options: [
      { en: 'Some flow log records were skipped during that capture window due to an internal AWS capacity constraint or error—meaning missing flows in that window do NOT prove packets were dropped.', id: 'Sebagian catatan flow log terlewat pada jendela tangkapan tersebut karena kendala kapasitas internal atau error—artinya catatan yang tidak muncul di jendela itu BUKAN bukti bahwa paket di-drop.' },
      { en: 'No network traffic passed through the ENI during that capture window.', id: 'Tidak ada trafik jaringan yang melewati ENI selama jendela tangkapan tersebut.' },
      { en: 'A Network ACL explicitly dropped all traffic during that capture window.', id: 'Network ACL secara eksplisit membuang seluruh trafik selama jendela tangkapan tersebut.' },
      { en: 'The traffic was encrypted with TLS 1.3 so Flow Logs skipped logging the IP headers.', id: 'Trafik terenkripsi TLS 1.3 sehingga Flow Logs melewati pencatatan header IP.' }
    ],
    answer: 0,
    why: {
      en: 'VPC Flow Logs log-status has three values: OK (normal logging), NODATA (no traffic during the aggregation interval), and SKIPDATA (some records were skipped during the interval due to internal capacity/error—never confuse SKIPDATA with dropped packets or zero traffic).',
      id: 'Kolom log-status pada VPC Flow Logs memiliki 3 nilai: OK (normal), NODATA (tidak ada trafik di jendela waktu itu), dan SKIPDATA (sebagian log terlewat karena kendala kapasitas/error internal—bukan berarti paket di-drop atau trafik kosong).'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'Zero traffic during a capture window is reported as NODATA, not SKIPDATA.', id: 'Tidak ada trafik pada jendela tangkapan dilaporkan sebagai NODATA, bukan SKIPDATA.' },
      { en: 'NACL drops are recorded with action=REJECT and log-status=OK.', id: 'Drop oleh NACL dicatat dengan action=REJECT dan log-status=OK.' },
      { en: 'VPC Flow Logs inspect Layer 3/4 IP headers regardless of TLS payload encryption.', id: 'VPC Flow Logs hanya membaca header IP Layer 3/4 sehingga tidak terpengaruh enkripsi TLS.' }
    ],
    keywords: [
      ['SKIPDATA', 'arti log-status SKIPDATA di VPC Flow Logs', 'Sebagian record log terlewat (internal error/kapasitas), bukan bukti packet drop'],
      ['log-status', 'beda OK, NODATA, SKIPDATA', 'OK = normal · NODATA = tak ada trafik · SKIPDATA = record terlewat']
    ],
    tip: {
      en: 'VPC Flow Logs log-status: OK (normal) · NODATA (no traffic) · SKIPDATA (some log records skipped—not necessarily packet loss).',
      id: 'log-status VPC Flow Logs: OK (normal) · NODATA (tanpa trafik) · SKIPDATA (sebagian record log terlewat—bukan berarti paket hilang).'
    }
  },
  {
    id: 'ans-d3-18',
    domain: 3,
    task: '3.2',
    q: {
      en: 'An application hosted on EC2 in us-east-1 communicates with a partner API inside another VPC in eu-west-1 across an Inter-Region VPC Peering connection. Local VPC transfers inside us-east-1 happily use 9001-byte jumbo frames, but large payload transfers across the Inter-Region peering connection suffer severe fragmentation and intermittent timeouts when ICMP is filtered. Why did the behavior change across the peering link?',
      id: 'Sebuah aplikasi di EC2 us-east-1 berkomunikasi dengan API mitra di VPC lain di eu-west-1 lewat koneksi Inter-Region VPC Peering. Transfer lokal di dalam us-east-1 lancar memakai jumbo frame 9001 byte, tetapi transfer payload besar melintasi Inter-Region peering mengalami fragmentasi parah dan timeout sporadis saat ICMP difilter. Mengapa perilakunya berubah di link peering tersebut?'
    },
    options: [
      { en: 'Inter-Region VPC Peering supports 8500 MTU, while Intra-Region VPC Peering supports 1500 MTU.', id: 'Inter-Region VPC Peering mendukung MTU 8500, sedangkan Intra-Region VPC Peering mendukung MTU 1500.' },
      { en: 'While Intra-Region VPC Peering supports 9001-byte jumbo frames, Inter-Region VPC Peering has a maximum MTU of 1500 bytes; filtering ICMP Fragmentation Needed breaks PMTUD when EC2 sends 9001-byte packets across Regions.', id: 'Sementara Intra-Region VPC Peering mendukung jumbo frame 9001 byte, Inter-Region VPC Peering memiliki MTU maksimum 1500 byte; memblokir ICMP Fragmentation Needed merusak PMTUD saat EC2 mengirim paket 9001 byte lintas Region.' },
      { en: 'Inter-Region VPC Peering has a maximum MTU of 1446 bytes because it uses customer-managed IPsec VPN tunnels.', id: 'Inter-Region VPC Peering memiliki MTU maksimum 1446 byte karena memakai tunnel IPsec VPN yang dikelola pelanggan.' },
      { en: 'EC2 instances automatically lower their local VPC MTU to 576 bytes whenever peered with another Region.', id: 'Instance EC2 otomatis menurunkan MTU lokal VPC ke 576 byte setiap kali di-peering dengan Region lain.' }
    ],
    answer: 1,
    why: {
      en: 'Intra-Region VPC Peering supports 9001-byte jumbo frames, but Inter-Region VPC Peering drops to a maximum MTU of 1500 bytes (just like IGW/internet). Allowing ICMP "Fragmentation Needed" (Type 3, Code 4) enables PMTUD to negotiate 1500 bytes cleanly across Regions.',
      id: 'Intra-Region VPC Peering mendukung jumbo frame 9001 byte, tetapi Inter-Region VPC Peering turun ke MTU maksimum 1500 byte. Mengizinkan ICMP "Fragmentation Needed" (Type 3, Code 4) memungkinkan PMTUD menyesuaikan ukuran paket ke 1500 byte dengan mulus.'
    },
    wrong: [
      { en: '8500 MTU is for Transit Gateway and DX Transit VIF; Intra-Region peering is 9001 and Inter-Region peering is 1500.', id: 'MTU 8500 adalah milik Transit Gateway dan DX Transit VIF; Intra-Region peering 9001 dan Inter-Region peering 1500.' },
      { en: '', id: '' },
      { en: '1446 MTU applies to AWS Site-to-Site VPN (MSS 1406), whereas Inter-Region VPC Peering uses 1500 MTU.', id: 'MTU 1446 berlaku untuk AWS Site-to-Site VPN (MSS 1406), sedangkan Inter-Region VPC Peering adalah 1500 MTU.' },
      { en: 'EC2 instances do not shrink their interface MTU to 576 bytes when peering.', id: 'Instance EC2 tidak menurunkan MTU antarmukanya menjadi 576 byte saat di-peering.' }
    ],
    keywords: [
      ['Inter-Region VPC Peering', 'batas MTU peering lintas Region vs satu Region', 'Intra-Region Peering = 9001 · Inter-Region Peering = 1500'],
      ['ICMP is filtered', 'PMTUD gagal karena ICMP diblokir', 'Izinkan ICMP Fragmentation Needed (Type 3, Code 4)']
    ],
    tip: {
      en: 'MTU trap: Intra-Region Peering = 9001, Inter-Region Peering = 1500! Always allow ICMP Fragmentation Needed for PMTUD.',
      id: 'Jebakan MTU: Intra-Region Peering = 9001, Inter-Region Peering = 1500! Selalu izinkan ICMP Fragmentation Needed untuk PMTUD.'
    }
  },
  {
    id: 'ans-d3-19',
    domain: 3,
    task: '3.2',
    q: {
      en: 'A security engineer notices that an internal VPC application talking to an on-premises server through a Direct Connect Transit VIF (attached to a Transit Gateway) drops packets whenever the on-premises router sends 9001-byte jumbo frames, even though both the EC2 instance (9001 MTU) and the on-premises router (9001 MTU) have jumbo frames enabled. Why are 9001-byte packets failing over the Transit VIF?',
      id: 'Seorang engineer melihat aplikasi VPC internal yang berbicara ke server on-premises lewat Direct Connect Transit VIF (terpasang ke Transit Gateway) mengalami drop paket setiap kali router on-premises mengirim jumbo frame 9001 byte, meskipun EC2 (MTU 9001) dan router on-premises (MTU 9001) sama-sama mengaktifkan jumbo frames. Mengapa paket 9001 byte gagal di Transit VIF?'
    },
    options: [
      { en: 'Direct Connect Transit VIFs only support 1500-byte frames and never support jumbo frames.', id: 'Direct Connect Transit VIF hanya mendukung frame 1500 byte dan tidak pernah mendukung jumbo frames.' },
      { en: 'Jumbo frames only work over Site-to-Site VPN and are disabled on Direct Connect.', id: 'Jumbo frames hanya bekerja di Site-to-Site VPN dan dimatikan di Direct Connect.' },
      { en: 'AWS Transit Gateway and Direct Connect Transit VIFs support a maximum MTU of 8500 bytes (not 9001); set the Transit VIF and on-premises path MTU to 8500 bytes and allow ICMP Fragmentation Needed for PMTUD.', id: 'AWS Transit Gateway dan Direct Connect Transit VIF mendukung MTU maksimum 8500 byte (bukan 9001); atur MTU Transit VIF dan jalur on-premises ke 8500 byte serta izinkan ICMP Fragmentation Needed untuk PMTUD.' },
      { en: 'Direct Connect Private VIFs have an MTU of 8500 bytes while Transit VIFs have an MTU of 9001 bytes.', id: 'Direct Connect Private VIF memiliki MTU 8500 byte sedangkan Transit VIF memiliki MTU 9001 byte.' }
    ],
    answer: 2,
    why: {
      en: 'While intra-VPC and Direct Connect Private VIFs support up to 9001 MTU, AWS Transit Gateway and Direct Connect Transit VIFs cap out at 8500 MTU. Sending 9001-byte frames across a Transit VIF/TGW exceeds the 8500-byte limit.',
      id: 'Meskipun intra-VPC dan DX Private VIF mendukung hingga 9001 MTU, AWS Transit Gateway dan DX Transit VIF memiliki batas maksimum 8500 MTU. Mengirim frame 9001 byte lewat Transit VIF/TGW akan melebihi batas 8500 byte.'
    },
    wrong: [
      { en: 'Direct Connect Transit VIFs DO support jumbo frames—specifically up to 8500 MTU.', id: 'Direct Connect Transit VIF mendukung jumbo frames hingga 8500 MTU, bukan terbatas di 1500.' },
      { en: 'It is the opposite: Site-to-Site VPN is limited to 1446 MTU, while Direct Connect supports jumbo frames (up to 9001 Private VIF / 8500 Transit VIF).', id: 'Justru kebalikannya: Site-to-Site VPN mentok di 1446 MTU, sedangkan Direct Connect mendukung jumbo frames.' },
      { en: '', id: '' },
      { en: 'That reverses the limits: Private VIF goes up to 9001 MTU, whereas Transit VIF (matching TGW) goes up to 8500 MTU.', id: 'Itu terbalik: Private VIF hingga 9001 MTU, sedangkan Transit VIF (mengikuti TGW) hingga 8500 MTU.' }
    ],
    keywords: [
      ['Direct Connect Transit VIF', 'batas MTU maksimum Transit VIF & TGW', 'Maksimum 8500 MTU (bukan 9001)'],
      ['9001-byte jumbo frames', 'paket 9001 melebihi batas TGW 8500', 'Sesuaikan MTU ke 8500 + izinkan PMTUD']
    ],
    tip: {
      en: 'DX Private VIF = up to 9001 MTU · DX Transit VIF & Transit Gateway = up to 8500 MTU!',
      id: 'DX Private VIF = hingga 9001 MTU · DX Transit VIF & Transit Gateway = hingga 8500 MTU!'
    }
  },
  {
    id: 'ans-d3-20',
    domain: 3,
    task: '3.3',
    q: {
      en: 'A computational fluid dynamics (CFD) research team runs tightly coupled MPI simulations across 64 Amazon EC2 compute nodes that require ultra-low, consistent inter-node latency and direct OS-bypass access to the network hardware. Which EC2 network interface and placement strategy should the architect choose?',
      id: 'Tim riset dinamika fluida komputasional (CFD) menjalankan simulasi MPI yang erat terhubung di 64 node compute Amazon EC2 yang menuntut latensi antar-node mikrodetik yang konsisten dan akses OS-bypass langsung ke hardware jaringan. Antarmuka jaringan EC2 dan strategi penempatan mana yang harus dipilih?'
    },
    options: [
      { en: 'Standard Elastic Network Interfaces (ENIs) distributed across a Spread Placement Group in 3 AZs.', id: 'Elastic Network Interfaces (ENI) standar yang disebar pada Spread Placement Group di 3 AZ.' },
      { en: 'Elastic Network Adapter (ENA) distributed across a Partition Placement Group.', id: 'Elastic Network Adapter (ENA) yang disebar pada Partition Placement Group.' },
      { en: 'AWS Transit Gateway Multicast connecting EC2 instances in separate VPCs.', id: 'AWS Transit Gateway Multicast yang menyambungkan instance EC2 di VPC terpisah.' },
      { en: 'Elastic Fabric Adapter (EFA) attached to supported EC2 instances launched inside a single-AZ Cluster Placement Group.', id: 'Elastic Fabric Adapter (EFA) yang dipasang ke instance EC2 yang didukung di dalam Cluster Placement Group dalam satu AZ.' }
    ],
    answer: 3,
    why: {
      en: 'Elastic Fabric Adapter (EFA) provides OS-bypass networking designed specifically for HPC, MPI, and distributed ML workloads, delivering lower and more consistent latency than standard TCP/ENA. Pairing EFA with a Cluster Placement Group places instances physically close together on a non-blocking bisection bandwidth fabric within one AZ.',
      id: 'Elastic Fabric Adapter (EFA) menyediakan networking OS-bypass khusus beban kerja HPC, MPI, dan distributed ML dengan latensi jauh lebih rendah dan konsisten dibanding ENA biasa. Memadukannya dengan Cluster Placement Group menaruh seluruh node berdekatan secara fisik di satu AZ.'
    },
    wrong: [
      { en: 'Spread Placement Groups limit 7 instances per AZ and physically separate nodes onto different racks, increasing network latency.', id: 'Spread Placement Group dibatasi 7 instance/AZ dan memisahkan node ke rak berbeda sehingga menambah latensi jaringan.' },
      { en: 'ENA uses the OS kernel TCP/IP stack (no OS-bypass for MPI) and Partition Placement Groups are for HDFS/Kafka/Cassandra fault isolation.', id: 'ENA masih melewati kernel OS (tanpa OS-bypass MPI), dan Partition Placement Group ditujukan untuk isolasi rak HDFS/Kafka.' },
      { en: 'Transit Gateway adds extra hops and 8500 MTU, unsuitable for tightly coupled MPI HPC.', id: 'Transit Gateway menambah hop ekstra dan tidak cocok untuk komunikasi HPC MPI yang super sensitif latensi.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['MPI simulations', 'HPC / MPI butuh OS-bypass', 'Elastic Fabric Adapter (EFA)'],
      ['direct OS-bypass access', 'beda EFA vs ENA', 'EFA (OS-bypass HPC) + Cluster Placement Group']
    ],
    tip: {
      en: 'General high-PPS/throughput EC2 → ENA · HPC / MPI / OS-bypass ultra-low latency → EFA + Cluster Placement Group.',
      id: 'EC2 PPS/throughput tinggi umum → ENA · HPC / MPI / OS-bypass latensi mikrodetik → EFA + Cluster Placement Group.'
    }
  },
  {
    id: 'ans-d3-21',
    domain: 3,
    task: '3.3',
    q: {
      en: 'A financial trading platform publishes a 200 Mbps real-time market data feed from one publisher EC2 instance to 120 subscriber EC2 instances distributed across 6 VPCs. Currently, sending 120 separate unicast streams consumes 24 Gbps of outbound bandwidth on the publisher and generates huge Transit Gateway data processing costs. How can the architect dramatically reduce publisher bandwidth and Transit Gateway utilization?',
      id: 'Sebuah platform trading finansial mempublikasikan feed data pasar real-time 200 Mbps dari satu instance EC2 penerbit ke 120 instance EC2 pelanggan yang tersebar di 6 VPC. Saat ini mengirim 120 stream unicast terpisah memakan 24 Gbps bandwidth keluar di penerbit dan memicu biaya pemrosesan Transit Gateway yang besar. Bagaimana cara memangkas bandwidth penerbit dan beban TGW secara drastis?'
    },
    options: [
      { en: 'Enable AWS Transit Gateway Multicast (with a multicast domain, IGMPv2 or static group registration) so the publisher sends a single 200 Mbps stream once and Transit Gateway replicates it to all 120 subscribers.', id: 'Aktifkan AWS Transit Gateway Multicast (dengan multicast domain, pendaftaran grup IGMPv2 atau statis) sehingga penerbit cukup mengirim satu stream 200 Mbps sekali dan Transit Gateway mereplikasinya ke seluruh 120 pelanggan.' },
      { en: 'Place Amazon CloudFront in front of the EC2 publisher to cache the UDP market data feed at Edge Locations.', id: 'Pasang Amazon CloudFront di depan EC2 penerbit untuk menyimpan cache feed data pasar UDP di Edge Locations.' },
      { en: 'Attach a Gateway VPC Endpoint to each of the 6 VPCs to duplicate the market data stream for free.', id: 'Pasang Gateway VPC Endpoint di masing-masing dari 6 VPC untuk menggandakan stream data pasar secara gratis.' },
      { en: 'Enable VPC Peering across all 6 VPCs because VPC Peering natively supports Layer 2 multicast broadcasting.', id: 'Aktifkan VPC Peering di seluruh 6 VPC karena VPC Peering secara native mendukung broadcast multicast Layer 2.' }
    ],
    answer: 0,
    why: {
      en: 'AWS Transit Gateway Multicast eliminates N× unicast duplication: the publisher transmits a single 200 Mbps multicast stream to the TGW multicast domain, which replicates it efficiently to all registered subscriber ENIs across attached VPCs (supporting both static group membership and dynamic IGMPv2).',
      id: 'AWS Transit Gateway Multicast menghilangkan duplikasi N× unicast: penerbit cukup mengirim satu stream 200 Mbps ke multicast domain TGW, lalu TGW mereplikasinya secara efisien ke seluruh ENI subscriber lintas VPC (mendukung grup statis maupun IGMPv2).'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'CloudFront is an HTTP/HTTPS internet CDN and does not support private VPC UDP multicast.', id: 'CloudFront adalah CDN HTTP/HTTPS internet dan tidak mendukung multicast UDP privat di VPC.' },
      { en: 'Gateway VPC Endpoints only exist for Amazon S3 and DynamoDB, not for EC2 multicast streams.', id: 'Gateway VPC Endpoint hanya ada untuk Amazon S3 dan DynamoDB, bukan untuk replikasi stream EC2.' },
      { en: 'Standard Amazon VPC and VPC Peering do NOT natively support IP multicast; multicast in AWS is delivered through AWS Transit Gateway Multicast.', id: 'VPC standar dan VPC Peering TIDAK mendukung IP multicast native; multicast di AWS disediakan lewat Transit Gateway Multicast.' }
    ],
    keywords: [
      ['120 separate unicast streams', 'boros bandwidth unicast 1-ke-banyak', 'Ganti ke AWS Transit Gateway Multicast'],
      ['one publisher EC2 instance to 120 subscriber EC2 instances distributed across 6 VPCs', 'distribusi 1-ke-banyak lintas VPC', 'TGW Multicast (IGMPv2 / static group)']
    ],
    tip: {
      en: '1-to-many high-bandwidth internal feed across VPCs (replace wasteful unicast) → AWS Transit Gateway Multicast!',
      id: 'Feed internal 1-ke-banyak berbandwidth besar lintas VPC (ganti unicast boros) → AWS Transit Gateway Multicast!'
    }
  },
  {
    id: 'ans-d3-22',
    domain: 3,
    task: '3.3',
    q: {
      en: 'A rapidly scaling Amazon EKS cluster and EC2 Auto Scaling Group live inside a VPC with primary CIDR 10.20.0.0/22. During peak sales, new pods and EC2 instances fail to launch with `InsufficientFreeAddressesInSubnet` errors, and the team cannot recreate the production VPC or change its primary CIDR. How can the architect resolve IP depletion with zero downtime?',
      id: 'Cluster Amazon EKS dan EC2 Auto Scaling Group yang berkembang cepat berada di VPC ber-CIDR utama 10.20.0.0/22. Saat puncak penjualan, pod dan EC2 baru gagal diluncurkan dengan error `InsufficientFreeAddressesInSubnet`, sementara tim tidak boleh membuat ulang VPC produksi atau mengganti CIDR utamanya. Bagaimana cara mengatasi kehabisan IP tanpa downtime?'
    },
    options: [
      { en: 'Expand the primary VPC CIDR block in place from 10.20.0.0/22 to 10.20.0.0/16.', id: 'Perluas blok CIDR utama VPC secara langsung di tempat dari 10.20.0.0/22 menjadi 10.20.0.0/16.' },
      { en: 'Associate a non-overlapping Secondary IPv4 CIDR block (such as an additional RFC 1918 block or RFC 6598 100.64.0.0/10 for EKS pods) with the existing VPC, create larger new subnets across AZs, and add them to the ASG/EKS (plus optionally enable EKS Prefix Delegation or dual-stack IPv6).', id: 'Tambahkan Secondary IPv4 CIDR block non-overlap (seperti blok RFC 1918 tambahan atau RFC 6598 100.64.0.0/10 untuk pod EKS) ke VPC yang ada, buat subnet baru yang lebih lega di tiap AZ, lalu tambahkan ke ASG/EKS (plus opsional EKS Prefix Delegation atau dual-stack IPv6).' },
      { en: 'Enable AWS PrivateLink on the Auto Scaling Group so instances do not consume VPC private IPs.', id: 'Aktifkan AWS PrivateLink pada Auto Scaling Group agar instance tidak memakai IP privat VPC.' },
      { en: 'Shrink the subnet mask of the existing active subnets from /24 to /20 without replacing them.', id: 'Kecilkan subnet mask pada subnet aktif yang sudah ada dari /24 menjadi /20 tanpa menggantinya.' }
    ],
    answer: 1,
    why: {
      en: 'Neither a VPC primary CIDR nor an existing subnet CIDR can be resized in place. Associating a Secondary IPv4 CIDR block to the VPC (e.g., an extra RFC 1918 block or CG-NAT 100.64.0.0/10 for EKS VPC CNI custom networking), creating new larger subnets, and adding them to the ASG/EKS resolves IP depletion cleanly with zero downtime.',
      id: 'CIDR utama VPC maupun CIDR subnet yang sudah dibuat tidak bisa diperbesar di tempat. Menambahkan Secondary IPv4 CIDR block ke VPC (mis. blok RFC 1918 tambahan atau 100.64.0.0/10 untuk pod EKS), membuat subnet baru yang lebih besar, dan menambahkannya ke ASG/EKS mengatasi kehabisan IP tanpa downtime.'
    },
    wrong: [
      { en: 'A VPC primary CIDR block cannot be modified or expanded in place after creation.', id: 'CIDR utama VPC tidak dapat diubah atau diperluas di tempat setelah VPC dibuat.' },
      { en: '', id: '' },
      { en: 'PrivateLink consumes ENI IP addresses rather than eliminating instance IP requirements.', id: 'PrivateLink justru memakai alamat IP ENI, bukan menghilangkan kebutuhan IP privat instance.' },
      { en: 'Existing VPC subnet CIDRs are immutable and cannot be resized in place.', id: 'CIDR subnet VPC yang sudah ada bersifat immutable dan tidak bisa diperbesar di tempat.' }
    ],
    keywords: [
      ['InsufficientFreeAddressesInSubnet', 'kehabisan alamat IP privat saat Auto Scaling / EKS', 'Tambahkan Secondary IPv4 CIDR block ke VPC'],
      ['cannot recreate the production VPC', 'primary CIDR tidak bisa diperbesar di tempat', 'Secondary CIDR (+ buat subnet baru / Prefix Delegation / IPv6)']
    ],
    tip: {
      en: 'VPC/subnet running out of IPs (ASG/EKS) → Primary CIDR & subnets cannot resize in place; add a Secondary CIDR block + new subnets!',
      id: 'VPC/subnet kehabisan IP (ASG/EKS) → Primary CIDR & subnet tak bisa di-resize; tambahkan Secondary CIDR block + subnet baru!'
    }
  },
  {
    id: 'ans-d3-23',
    domain: 3,
    task: '3.3',
    q: {
      en: 'A company runs a 3-tier application across 3 Availability Zones in us-east-1. Cost Explorer shows surprisingly high Regional Data Transfer (cross-AZ) charges every month. Investigation reveals that web servers in AZ-a frequently call internal API endpoints hosted in AZ-b and AZ-c through a single internal NLB with cross-zone load balancing turned ON, and all 3 AZs route internet egress through one NAT Gateway in AZ-a. Which two changes will slash cross-AZ data transfer costs?',
      id: 'Sebuah perusahaan menjalankan aplikasi 3-tier di 3 Availability Zone di us-east-1. Cost Explorer menunjukkan biaya Regional Data Transfer (cross-AZ) yang sangat tinggi tiap bulan. Investigasi menemukan web server di AZ-a sering memanggil API internal di AZ-b dan AZ-c melalui satu NLB internal dengan cross-zone load balancing ON, dan ketiga AZ keluar internet lewat satu NAT Gateway di AZ-a. Dua perubahan mana yang paling memangkas biaya transfer lintas AZ?'
    },
    options: [
      { en: 'Replace the NAT Gateway with an AWS Transit Gateway in AZ-a and keep NLB cross-zone load balancing ON.', id: 'Ganti NAT Gateway dengan AWS Transit Gateway di AZ-a dan pertahankan NLB cross-zone load balancing tetap ON.' },
      { en: 'Enable AWS Global Accelerator in front of the internal NLB to eliminate intra-Region cross-AZ fees.', id: 'Aktifkan AWS Global Accelerator di depan NLB internal untuk menghapus biaya cross-AZ dalam satu Region.' },
      { en: 'Deploy a NAT Gateway in each AZ (with each AZ private route table pointing to its local NAT Gateway), AND keep internal API traffic in-AZ by disabling NLB cross-zone load balancing or using Route 53 private zonal DNS entries with health-checked failover to other AZs.', id: 'Deploy NAT Gateway di setiap AZ (route table tiap AZ mengarah ke NAT Gateway lokalnya), DAN jaga trafik API internal tetap dalam AZ sama dengan mematikan NLB cross-zone atau memakai private zonal DNS entries Route 53 dengan failover health check ke AZ lain.' },
      { en: 'Move all 3 tiers into a single Availability Zone and disable Multi-AZ completely.', id: 'Pindahkan ketiga tier ke satu Availability Zone saja dan matikan Multi-AZ sepenuhnya.' }
    ],
    answer: 2,
    why: {
      en: 'Same-AZ private IP traffic in AWS is FREE, whereas cross-AZ traffic is billed per GB on both sides. Putting one NAT Gateway per AZ eliminates cross-AZ egress hops, and disabling NLB cross-zone (or using zonal private DNS entries with health-check failover) keeps tier-to-tier traffic local within each AZ while preserving Multi-AZ resilience.',
      id: 'Trafik IP privat sesama AZ itu GRATIS, sedangkan trafik lintas AZ berbayar per GB. Memasang NAT Gateway per AZ menghilangkan hop lintas AZ, dan mematikan cross-zone NLB (atau memakai private zonal DNS entries dengan failover) menjaga komunikasi antar-tier tetap dalam AZ yang sama tanpa mengorbankan Multi-AZ.'
    },
    wrong: [
      { en: 'Transit Gateway adds hourly + per-GB processing charges and does not provide public IPv4 NAT.', id: 'Transit Gateway menambah biaya per jam + per GB dan tidak melakukan NAT IPv4 publik.' },
      { en: 'Global Accelerator is for global internet clients, not reducing internal VPC cross-AZ charges.', id: 'Global Accelerator untuk klien internet global, bukan mengurangi biaya cross-AZ internal VPC.' },
      { en: '', id: '' },
      { en: 'Collapsing to a single AZ destroys high availability and creates a single point of failure.', id: 'Memindahkan semua ke satu AZ menghancurkan high availability dan menciptakan single point of failure.' }
    ],
    keywords: [
      ['Regional Data Transfer (cross-AZ) charges', 'biaya tinggi akibat trafik lintas AZ', 'Keep traffic same-AZ (gratis via IP privat)'],
      ['one NAT Gateway in AZ-a', 'AZ-b & AZ-c memanggil NAT di AZ-a', 'Pasang NAT Gateway per AZ + NLB cross-zone OFF / private zonal DNS']
    ],
    tip: {
      en: 'Cut cross-AZ charges without losing HA → NAT GW per AZ + NLB cross-zone OFF or private zonal DNS entries with health checks.',
      id: 'Pangkas biaya cross-AZ tanpa korbankan HA → NAT GW per AZ + NLB cross-zone OFF atau private zonal DNS entries dengan health check.'
    }
  },
  {
    id: 'ans-d3-24',
    domain: 3,
    task: '3.3',
    q: {
      en: 'An enterprise moves 150 TB per month of analytics outputs from Amazon VPCs in us-east-1 back to its on-premises data center. Currently the transfers go over an Accelerated Site-to-Site VPN over the public internet, resulting in steep internet data transfer out fees ($0.09/GB tier) and variable throughput. What is the most cost-effective and consistent connectivity optimization for this high-volume egress to on-premises?',
      id: 'Sebuah perusahaan memindahkan 150 TB per bulan hasil analitik dari Amazon VPC di us-east-1 kembali ke data center on-premises. Saat ini transfer melewati Accelerated Site-to-Site VPN lewat internet publik sehingga biaya egress internet sangat mahal dan throughput tidak stabil. Optimasi konektivitas mana yang paling hemat biaya dan konsisten untuk egress bervolume besar ke on-premises ini?'
    },
    options: [
      { en: 'Switch from Accelerated Site-to-Site VPN to standard Site-to-Site VPN on a VGW.', id: 'Ganti Accelerated Site-to-Site VPN menjadi Site-to-Site VPN standar di VGW.' },
      { en: 'Route the 150 TB through Amazon CloudFront back to the on-premises data center.', id: 'Arahkan 150 TB melewati Amazon CloudFront kembali ke data center on-premises.' },
      { en: 'Replace the VPC NAT Gateways with EC2 NAT instances to reduce AWS internet egress per-GB rates.', id: 'Ganti NAT Gateway VPC dengan EC2 NAT instance untuk menurunkan tarif per-GB egress internet AWS.' },
      { en: 'Migrate the high-volume hybrid transfer to AWS Direct Connect (Private or Transit VIF), which delivers consistent dedicated bandwidth and significantly lower Direct Connect data transfer out per-GB rates than internet/VPN egress.', id: 'Migrasikan transfer hybrid bervolume besar ke AWS Direct Connect (Private atau Transit VIF), yang memberi bandwidth konsisten serta tarif data transfer out per GB jauh lebih murah dibanding egress internet/VPN.' }
    ],
    answer: 3,
    why: {
      en: 'AWS Direct Connect data transfer out rates are substantially lower per GB than public internet/VPN data transfer out rates—at 150 TB/month, the egress savings alone typically far outweigh the Direct Connect port fee while also providing predictable low-latency throughput (and supporting jumbo frames).',
      id: 'Tarif data transfer out per GB pada AWS Direct Connect jauh lebih rendah dibanding egress internet/VPN publik—pada volume 150 TB/bulan, penghematan egress jauh melampaui biaya port DX sekaligus memberikan throughput stabil dan dukungan jumbo frames.'
    },
    wrong: [
      { en: 'Standard Site-to-Site VPN over the internet still pays full internet data transfer out rates and caps at ~1.25 Gbps on VGW.', id: 'Site-to-Site VPN standar lewat internet tetap membayar tarif egress internet penuh dan mentok di ~1,25 Gbps di VGW.' },
      { en: 'CloudFront is designed for caching public web content to global viewers, not private 150 TB VPC-to-on-prem analytics egress.', id: 'CloudFront ditujukan untuk caching konten web publik ke pengguna global, bukan egress analitik privat 150 TB ke on-prem.' },
      { en: 'NAT instances remove NAT Gateway hourly/processing fees, not the AWS internet data transfer out rate.', id: 'NAT instance hanya menghapus biaya pemrosesan NAT Gateway, bukan tarif egress internet AWS.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['150 TB per month', 'egress data bervolume sangat besar ke on-premises', 'AWS Direct Connect jauh lebih murah per-GB dibanding internet/VPN'],
      ['cost-effective and consistent connectivity', 'tarif egress murah + bandwidth stabil', 'AWS Direct Connect (Private / Transit VIF)']
    ],
    tip: {
      en: 'High-volume VPC → on-premises data transfer out → AWS Direct Connect cuts per-GB egress cost drastically vs internet/VPN.',
      id: 'Egress volume besar VPC → on-premises → AWS Direct Connect memangkas biaya transfer keluar per-GB jauh di bawah internet/VPN.'
    }
  },
  {
    id: 'ans-d3-25',
    domain: 3,
    task: '3.3',
    q: {
      en: 'An enterprise operates 30 VPCs connected through a central AWS Transit Gateway. Cost Explorer reveals that 85% of the monthly Transit Gateway per-GB data processing bill comes from just two VPCs—the Ingestion VPC and the Data Warehouse VPC—exchanging 250 TB/month directly with each other, while all other 28 VPCs have light traffic. How can the architect cut Transit Gateway costs dramatically while keeping the hub-and-spoke topology for all 30 VPCs?',
      id: 'Sebuah perusahaan mengoperasikan 30 VPC yang terhubung lewat AWS Transit Gateway pusat. Cost Explorer mengungkap 85% tagihan pemrosesan per-GB Transit Gateway berasal hanya dari dua VPC—Ingestion VPC dan Data Warehouse VPC—yang bertukar 250 TB/bulan secara langsung, sementara 28 VPC lainnya bertrafik ringan. Bagaimana cara memangkas biaya TGW drastis sambil tetap mempertahankan hub-and-spoke untuk seluruh 30 VPC?'
    },
    options: [
      { en: 'Add a direct Intra-Region VPC Peering shortcut between the Ingestion VPC and Data Warehouse VPC and add more specific routes in their VPC route tables pointing each other CIDRs to the peering connection (which has zero per-GB processing fee and supports 9001 MTU), while leaving all other routes on the Transit Gateway.', id: 'Tambahkan shortcut Intra-Region VPC Peering langsung antara Ingestion VPC dan Data Warehouse VPC lalu tambahkan rute lebih spesifik di VPC route table keduanya menuju koneksi peering (bebas biaya pemrosesan per-GB & mendukung MTU 9001), sementara rute lain tetap lewat Transit Gateway.' },
      { en: 'Remove the Transit Gateway completely and create a 30-VPC full-mesh VPC Peering topology (435 peering links).', id: 'Hapus Transit Gateway sepenuhnya lalu buat full-mesh VPC Peering untuk seluruh 30 VPC (435 koneksi peering).' },
      { en: 'Move the 250 TB/month traffic onto AWS PrivateLink between the Ingestion VPC and Data Warehouse VPC.', id: 'Pindahkan trafik 250 TB/bulan tersebut ke AWS PrivateLink antara Ingestion VPC dan Data Warehouse VPC.' },
      { en: 'Enable Appliance Mode on the Ingestion VPC and Data Warehouse VPC attachments to waive TGW data processing fees.', id: 'Aktifkan Appliance Mode pada attachment Ingestion VPC dan Data Warehouse VPC untuk membebaskan biaya pemrosesan TGW.' }
    ],
    answer: 0,
    why: {
      en: 'Adding a targeted VPC Peering shortcut solely between the two heavy-talking VPCs offloads 250 TB/month off Transit Gateway per-GB data processing charges (while Longest Prefix Match automatically sends their mutual traffic over the peering link at 9001 MTU and keeps the other 28 VPCs simple on TGW).',
      id: 'Menambahkan shortcut VPC Peering khusus antara dua VPC bertrafik raksasa langsung menghilangkan biaya pemrosesan per-GB TGW untuk 250 TB/bulan (dengan LPM dan MTU 9001), sementara 28 VPC lainnya tetap rapi di Transit Gateway.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'Full-mesh peering across 30 VPCs (435 links) creates massive operational overhead when only one VPC pair drives 85% of the cost.', id: 'Full-mesh peering untuk 30 VPC (435 link) menciptakan kerumitan operasional besar padahal hanya 1 pasangan VPC yang dominan.' },
      { en: 'AWS PrivateLink also charges per-GB data processing fees plus NLB and Interface Endpoint hourly fees.', id: 'AWS PrivateLink juga mengenakan biaya pemrosesan per-GB serta biaya per jam NLB dan Interface Endpoint.' },
      { en: 'Appliance Mode maintains AZ symmetry for firewalls and never waives TGW per-GB data processing charges.', id: 'Appliance Mode hanya menjaga simetri AZ untuk firewall dan tidak pernah membebaskan biaya pemrosesan per-GB TGW.' }
    ],
    keywords: [
      ['85% of the monthly Transit Gateway per-GB data processing bill comes from just two VPCs', '2 VPC mendominasi biaya per-GB TGW', 'Tambahkan shortcut VPC Peering khusus 2 VPC tersebut'],
      ['keeping the hub-and-spoke topology for all 30 VPCs', 'pola hybrid TGW + Peering shortcut', 'LPM di VPC RT arahkan pasangan VPC ke peering, sisanya tetap ke TGW']
    ],
    tip: {
      en: '2 heavy-talking VPCs driving TGW per-GB bill inside a 30-VPC hub → add a targeted VPC Peering shortcut between just those 2 VPCs!',
      id: '2 VPC bertrafik raksasa bikin tagihan per-GB TGW membengkak → pasang shortcut VPC Peering khusus antara 2 VPC itu saja!'
    }
  },
  {
    id: 'ans-d3-26',
    domain: 3,
    task: '3.3',
    q: {
      en: 'A media platform serves 500 TB/month of downloadable software updates and images directly from an Amazon S3 bucket in us-east-1 to global customers. Bandwidth utilization at the origin and S3 internet data transfer out bills are climbing rapidly. Which architecture both cuts egress cost and boosts global download speed with minimal operational effort?',
      id: 'Sebuah platform media menyajikan 500 TB/bulan file pembaruan software dan gambar langsung dari bucket Amazon S3 di us-east-1 ke pelanggan global. Utilisasi bandwidth origin dan tagihan egress internet S3 melonjak cepat. Arsitektur mana yang sekaligus memangkas biaya egress dan mempercepat unduhan global dengan usaha operasional minimal?'
    },
    options: [
      { en: 'Put AWS Global Accelerator in front of the Amazon S3 bucket to cache downloads at Edge Locations.', id: 'Pasang AWS Global Accelerator di depan bucket Amazon S3 untuk menyimpan cache unduhan di Edge Locations.' },
      { en: 'Place Amazon CloudFront in front of the Amazon S3 bucket using Origin Access Control (OAC) with high cache TTLs, taking advantage of free S3-to-CloudFront data transfer and lower CloudFront edge egress pricing.', id: 'Pasang Amazon CloudFront di depan bucket Amazon S3 memakai Origin Access Control (OAC) dengan cache TTL tinggi, memanfaatkan transfer S3-ke-CloudFront yang gratis serta tarif egress CloudFront yang lebih rendah.' },
      { en: 'Enable Amazon S3 Transfer Acceleration for all outbound downloads from S3 to global users.', id: 'Aktifkan Amazon S3 Transfer Acceleration untuk seluruh unduhan keluar dari S3 ke pengguna global.' },
      { en: 'Attach a Gateway VPC Endpoint to the S3 bucket so internet customers download files for free.', id: 'Pasang Gateway VPC Endpoint pada bucket S3 agar pelanggan internet mengunduh file secara gratis.' }
    ],
    answer: 1,
    why: {
      en: 'Data transfer from Amazon S3 to Amazon CloudFront is FREE, CloudFront caches objects at Edge Locations close to global users (cutting origin bandwidth and latency), and CloudFront data transfer out includes a generous free tier and lower per-GB egress rates than direct S3 internet egress.',
      id: 'Transfer data dari Amazon S3 ke Amazon CloudFront GRATIS, CloudFront menyimpan cache objek di Edge dekat pengguna global (menekan bandwidth origin & latensi), dan tarif egress CloudFront lebih hemat dibanding egress langsung dari S3.'
    },
    wrong: [
      { en: 'Global Accelerator does not cache objects and does not natively front S3 buckets directly.', id: 'Global Accelerator tidak melakukan caching objek dan tidak langsung membungkus bucket S3.' },
      { en: '', id: '' },
      { en: 'S3 Transfer Acceleration adds an extra per-GB surcharge rather than reducing bandwidth/egress cost, and does not cache files at Edge Locations.', id: 'S3 Transfer Acceleration justru menambah biaya per GB (lebih cocok untuk upload global) dan tidak menyimpan cache di Edge.' },
      { en: 'Gateway VPC Endpoints only serve EC2/resources inside a VPC, never public internet customers.', id: 'Gateway VPC Endpoint hanya melayani resource di dalam VPC, bukan pelanggan internet publik.' }
    ],
    keywords: [
      ['500 TB/month of downloadable software updates and images directly from an Amazon S3 bucket', 'egress internet S3 besar untuk file cacheable', 'Amazon CloudFront + OAC'],
      ['cuts egress cost and boosts global download speed', 'S3 → CloudFront gratis + cache Edge', 'Amazon CloudFront']
    ],
    tip: {
      en: 'High global S3 download egress → Amazon CloudFront + OAC (S3→CloudFront transfer is free + edge caching cuts latency & cost).',
      id: 'Egress unduhan S3 global tinggi → Amazon CloudFront + OAC (transfer S3→CloudFront gratis + caching edge pangkas latensi & biaya).'
    }
  },
  {
    id: 'ans-d3-27',
    domain: 3,
    task: '3.3',
    q: {
      en: 'A network architect runs a high-packet-rate (millions of PPS) real-time bidding service on general-purpose Nitro EC2 instances where every millisecond of P99 tail latency matters, though the application uses standard TCP/UDP sockets (not MPI/libfabric). Which EC2 networking capability improves PPS, throughput, and tail latency without requiring MPI code rewrites?',
      id: 'Seorang arsitek jaringan menjalankan layanan real-time bidding ber-packet-rate tinggi (jutaan PPS) pada instance EC2 Nitro di mana setiap milidetik P99 tail latency sangat krusial, namun aplikasi memakai socket TCP/UDP standar (bukan MPI/libfabric). Fitur jaringan EC2 mana yang meningkatkan PPS, throughput, dan memangkas tail latency tanpa menulis ulang kode ke MPI?'
    },
    options: [
      { en: 'Elastic Fabric Adapter (EFA) with standard TCP sockets across multiple Regions.', id: 'Elastic Fabric Adapter (EFA) dengan socket TCP standar lintas beberapa Region.' },
      { en: 'Classic EC2-Classic virtualized Intel 82599 VF drivers.', id: 'Driver virtualisasi Intel 82599 VF lama.' },
      { en: 'Elastic Network Adapter (ENA) Enhanced Networking—and where supported on compatible Nitro instances, enabling ENA Express (which uses AWS Scalable Reliable Datagram [SRD] transparently for TCP/UDP to cut P99 tail latency).', id: 'Enhanced Networking dengan Elastic Network Adapter (ENA)—dan pada instance Nitro yang mendukung, aktifkan ENA Express (memakai AWS Scalable Reliable Datagram [SRD] secara transparan untuk TCP/UDP guna memangkas P99 tail latency).' },
      { en: 'Disable Jumbo Frames inside the VPC and force MTU 576 bytes on all EC2 ENIs.', id: 'Matikan Jumbo Frames di dalam VPC dan paksa MTU 576 byte pada seluruh ENI EC2.' }
    ],
    answer: 2,
    why: {
      en: 'Elastic Network Adapter (ENA) provides SR-IOV Enhanced Networking for high PPS and low latency with standard TCP/UDP sockets, and ENA Express transparently rides AWS SRD multipath transport on supported Nitro instances to boost single-flow bandwidth and slash P99 tail latency without any application changes.',
      id: 'Elastic Network Adapter (ENA) menyediakan Enhanced Networking (SR-IOV) untuk PPS tinggi dan latensi rendah dengan socket TCP/UDP standar, dan ENA Express memakai SRD secara transparan di instance Nitro yang mendukung untuk menekan P99 tail latency tanpa ubah kode aplikasi.'
    },
    wrong: [
      { en: 'EFA OS-bypass requires libfabric/MPI (standard TCP sockets do not get EFA OS-bypass) and is single-AZ/subnet scoped.', id: 'OS-bypass EFA membutuhkan libfabric/MPI (socket TCP standar tidak otomatis memakai OS-bypass EFA) dan terbatas dalam satu AZ.' },
      { en: 'Legacy Intel 82599 VF drivers are for older pre-Nitro instances and lack modern ENA/SRD capabilities.', id: 'Driver Intel 82599 VF adalah generasi lama pre-Nitro tanpa kapabilitas ENA/SRD modern.' },
      { en: '', id: '' },
      { en: 'Forcing MTU 576 drastically increases packet count/PPS overhead and worsens CPU and latency.', id: 'Memaksa MTU 576 justru melipatgandakan jumlah paket/PPS dan memperburuk CPU serta latensi.' }
    ],
    keywords: [
      ['millions of PPS', 'Enhanced Networking untuk PPS tinggi & latensi rendah', 'Elastic Network Adapter (ENA)'],
      ['standard TCP/UDP sockets (not MPI/libfabric)', 'tanpa ubah kode ke MPI', 'ENA (+ ENA Express SRD untuk P99 tail latency)']
    ],
    tip: {
      en: 'Standard TCP/UDP high PPS & low P99 tail latency → ENA (+ ENA Express) · MPI/HPC OS-bypass → EFA.',
      id: 'TCP/UDP standar PPS tinggi & P99 tail latency rendah → ENA (+ ENA Express) · MPI/HPC OS-bypass → EFA.'
    }
  },
  {
    id: 'ans-d3-28',
    domain: 3,
    task: '3.3',
    q: {
      en: 'An enterprise operates an active-active API across us-east-1, eu-west-1, and ap-southeast-1. Currently it uses Route 53 Latency-based routing with a 300-second TTL, but global mobile users over congested ISP networks experience high TCP handshake latency and up to 5 minutes of outage when a Region fails. Which optimization improves both global TCP performance and Regional failover speed?',
      id: 'Sebuah perusahaan menjalankan API active-active di us-east-1, eu-west-1, dan ap-southeast-1. Saat ini memakai Route 53 Latency-based routing dengan TTL 300 detik, namun pengguna mobile global di jaringan ISP padat mengalami latensi handshake TCP tinggi dan hingga 5 menit gangguan saat satu Region gagal. Optimasi mana yang sekaligus meningkatkan performa TCP global dan kecepatan failover lintas Region?'
    },
    options: [
      { en: 'Increase the Route 53 DNS TTL from 300 seconds to 3,600 seconds to speed up client DNS lookups.', id: 'Naikkan TTL DNS Route 53 dari 300 detik menjadi 3.600 detik untuk mempercepat DNS lookup klien.' },
      { en: 'Replace Route 53 Latency-based routing with Route 53 Simple routing.', id: 'Ganti Route 53 Latency-based routing dengan Route 53 Simple routing.' },
      { en: 'Enable VPC Traffic Mirroring across all three Regions to optimize TCP handshakes.', id: 'Aktifkan VPC Traffic Mirroring di ketiga Region untuk mengoptimalkan handshake TCP.' },
      { en: 'Front the Regional ALBs/NLBs with AWS Global Accelerator so client TCP handshakes terminate at the nearest AWS Edge Location (TCP termination at edge) over the AWS global backbone, with sub-minute automatic Regional failover unaffected by client DNS TTL caches.', id: 'Pasang AWS Global Accelerator di depan ALB/NLB Regional sehingga handshake TCP klien berakhir di AWS Edge Location terdekat (TCP termination at edge) melewati backbone global AWS, dengan failover lintas Region instan tanpa tertahan cache TTL DNS klien.' }
    ],
    answer: 3,
    why: {
      en: 'AWS Global Accelerator terminates TCP connections at the nearest AWS Edge Location (dramatically cutting TCP handshake RTT over congested public ISPs), routes packets over the congestion-free AWS global backbone, and shifts traffic to healthy Regions in seconds without waiting for stale client DNS TTL caches.',
      id: 'AWS Global Accelerator melakukan TCP termination di AWS Edge Location terdekat (memangkas RTT handshake TCP di jaringan ISP padat), membawa trafik lewat backbone global AWS, dan mengalihkan trafik ke Region sehat secara instan tanpa menunggu TTL DNS klien kedaluwarsa.'
    },
    wrong: [
      { en: 'Increasing DNS TTL to 3,600 seconds makes Regional failover 12× slower (up to 1 hour) instead of faster.', id: 'Menaikkan TTL DNS ke 3.600 detik justru memperlambat failover menjadi hingga 1 jam.' },
      { en: 'Simple routing does not support latency optimization or health-checked failover.', id: 'Simple routing tidak mendukung optimasi latensi maupun failover berbasis health check.' },
      { en: 'VPC Traffic Mirroring is for packet capture/IDS and does not accelerate global TCP connections.', id: 'VPC Traffic Mirroring untuk penangkapan paket/IDS dan tidak mempercepat koneksi TCP global.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['high TCP handshake latency', 'percepat TCP global lewat Edge terdekat', 'AWS Global Accelerator (TCP termination at edge + AWS backbone)'],
      ['up to 5 minutes of outage when a Region fails', 'failover instan tanpa tertahan DNS TTL 300 dtk', 'AWS Global Accelerator']
    ],
    tip: {
      en: 'Cut global TCP handshake latency + eliminate DNS TTL failover lag → AWS Global Accelerator.',
      id: 'Pangkas latensi handshake TCP global + hilangkan jeda failover TTL DNS → AWS Global Accelerator.'
    }
  },

  // ===================== DOMAIN 4: Network Security, Compliance, and Governance (32 questions) =====================
  {
    id: 'ans-d4-01',
    domain: 4,
    task: '4.1',
    q: {
      en: 'An enterprise runs 25 spoke VPCs behind a central AWS Transit Gateway and routes all inter-VPC and internet egress traffic through a centralized Inspection VPC hosting AWS Network Firewall endpoints in AZ-a and AZ-b. Shortly after cutover, engineers notice that roughly half of all cross-AZ TCP connections time out after the initial SYN packet, even though the Network Firewall Suricata stateful rules explicitly allow the traffic. What critical configuration was missed?',
      id: 'Sebuah perusahaan menjalankan 25 spoke VPC di belakang AWS Transit Gateway pusat dan mengarahkan seluruh trafik inter-VPC serta egress internet melalui Inspection VPC terpusat yang menjalankan endpoint AWS Network Firewall di AZ-a dan AZ-b. Sesaat setelah cutover, separuh koneksi TCP lintas AZ timeout setelah paket SYN pertama meskipun aturan stateful Suricata Network Firewall mengizinkannya. Konfigurasi krusial apa yang terlewat?'
    },
    options: [
      { en: 'Enable Appliance Mode on the Transit Gateway VPC attachment for the Inspection VPC so both forward and return flows consistently route through the same AZ firewall endpoint.', id: 'Aktifkan Appliance Mode pada Transit Gateway VPC attachment untuk Inspection VPC agar aliran paket pergi dan pulang selalu melewati endpoint firewall di AZ yang sama.' },
      { en: 'Disable stateful inspection in AWS Network Firewall and use stateless rules only.', id: 'Matikan stateful inspection di AWS Network Firewall dan gunakan stateless rules saja.' },
      { en: 'Enable cross-zone load balancing on the Transit Gateway route table.', id: 'Aktifkan cross-zone load balancing pada Transit Gateway route table.' },
      { en: 'Replace the Transit Gateway with a Direct Connect Gateway to guarantee symmetric routing.', id: 'Ganti Transit Gateway dengan Direct Connect Gateway untuk menjamin routing simetris.' }
    ],
    answer: 0,
    why: {
      en: 'By default, Transit Gateway preserves AZ affinity independently per direction—meaning a packet from Spoke AZ-a goes to Inspection AZ-a, while the reply from Spoke AZ-b enters Inspection AZ-b, causing the stateful firewall in AZ-b to drop the unknown session. Enabling Appliance Mode on the Inspection VPC TGW attachment hashes the flow so both directions hit the exact same AZ firewall.',
      id: 'Secara default, Transit Gateway menjaga afinitas AZ terpisah tiap arah—paket dari Spoke AZ-a masuk Inspection AZ-a, tapi balasan dari Spoke AZ-b masuk Inspection AZ-b sehingga firewall stateful AZ-b langsung membuangnya. Mengaktifkan Appliance Mode pada attachment TGW Inspection VPC menjamin aliran bolak-balik selalu masuk firewall di AZ yang sama.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'Disabling stateful inspection breaks Suricata IDS/IPS and HTTPS SNI filtering; Appliance Mode fixes cross-AZ symmetry cleanly.', id: 'Mematikan stateful inspection merusak fitur IDS/IPS Suricata dan filter SNI; Appliance Mode menyelesaikan masalah simetri lintas AZ dengan bersih.' },
      { en: 'Transit Gateway route tables do not have a "cross-zone load balancing" toggle—the exact feature is Appliance Mode on the VPC attachment.', id: 'TGW route table tidak punya opsi cross-zone load balancing—fitur resminya adalah Appliance Mode pada TGW VPC attachment.' },
      { en: 'Direct Connect Gateway does not route VPC-to-VPC traffic at all.', id: 'Direct Connect Gateway sama sekali tidak merutekan trafik VPC-to-VPC.' }
    ],
    keywords: [
      ['centralized Inspection VPC hosting AWS Network Firewall', 'inspeksi terpusat lewat TGW + firewall stateful', 'Aktifkan Appliance Mode pada TGW VPC attachment Inspection VPC'],
      ['half of all cross-AZ TCP connections time out', 'asymmetric routing lintas AZ di-drop firewall stateful', 'TGW Appliance Mode menjaga simetri AZ']
    ],
    tip: {
      en: 'Centralized Inspection VPC (Network Firewall or GWLB) behind TGW dropping cross-AZ flows → Enable Appliance Mode on the Inspection VPC TGW attachment!',
      id: 'Inspection VPC terpusat di belakang TGW membuang koneksi lintas AZ → Aktifkan Appliance Mode pada TGW attachment Inspection VPC!'
    }
  },
  {
    id: 'ans-d4-02',
    domain: 4,
    task: '4.1',
    q: {
      en: 'A security architect must filter outbound HTTPS traffic from private VPC subnets so EC2 workloads can only connect to an approved allowlist of partner FQDNs (for example, `api.trustedpartner.com`) and must run Suricata-compatible IPS signatures to drop command-and-control (C2) traffic—all using a fully managed AWS-native firewall without managing EC2 proxy servers. Which AWS service should be implemented?',
      id: 'Seorang arsitek keamanan harus memfilter trafik HTTPS keluar dari private subnet VPC agar workload EC2 hanya bisa mengakses daftar FQDN mitra yang disetujui (mis. `api.trustedpartner.com`) sekaligus menjalankan signature IPS kompatibel Suricata untuk memblokir trafik C2—semuanya memakai firewall terkelola native AWS tanpa mengelola server proxy EC2. Layanan AWS mana yang harus diimplementasikan?'
    },
    options: [
      { en: 'Amazon VPC Security Groups with FQDN outbound rules.', id: 'Amazon VPC Security Groups dengan aturan outbound berbasis FQDN.' },
      { en: 'AWS Network Firewall configured with stateful domain list filtering (inspecting HTTP Host and HTTPS SNI) and Suricata-compatible IPS rule groups.', id: 'AWS Network Firewall yang dikonfigurasi dengan stateful domain list filtering (memeriksa HTTP Host & HTTPS SNI) serta Suricata-compatible IPS rule groups.' },
      { en: 'AWS WAF attached to the VPC NAT Gateway.', id: 'AWS WAF yang dipasang ke NAT Gateway VPC.' },
      { en: 'Network ACLs configured with Suricata signature deny rules.', id: 'Network ACL yang dikonfigurasi dengan aturan deny signature Suricata.' }
    ],
    answer: 1,
    why: {
      en: 'AWS Network Firewall is a managed VPC firewall supporting both stateless 5-tuple rules and stateful Suricata-compatible IPS/domain-list rules (filtering outbound HTTP Host headers and HTTPS TLS SNI domain names) without managing third-party EC2 proxy instances.',
      id: 'AWS Network Firewall adalah firewall VPC terkelola yang mendukung aturan stateless 5-tuple sekaligus stateful kompatibel Suricata untuk IDS/IPS dan filter domain keluar (HTTP Host / HTTPS SNI) tanpa mengelola server proxy EC2.'
    },
    wrong: [
      { en: 'Security Groups only filter by IP CIDR, Prefix List, or SG ID—they do not support FQDN/SNI domain filtering or Suricata IPS signatures.', id: 'Security Group hanya memfilter berdasarkan IP CIDR, Prefix List, atau ID SG—tidak mendukung filter FQDN/SNI atau Suricata IPS.' },
      { en: '', id: '' },
      { en: 'AWS WAF inspects inbound Layer 7 web requests on CloudFront, ALB, API Gateway, AppSync, or Cognito—it cannot attach to a NAT Gateway for VPC egress.', id: 'AWS WAF hanya untuk trafik inbound L7 di CloudFront/ALB/API GW dan tidak bisa dipasang di NAT Gateway.' },
      { en: 'Network ACLs are stateless L3/L4 IP/port filters and do not support Suricata IPS or domain inspection.', id: 'Network ACL adalah filter L3/L4 stateless berbasis IP/port dan tidak mendukung Suricata IPS atau inspeksi domain.' }
    ],
    keywords: [
      ['approved allowlist of partner FQDNs', 'egress domain filtering HTTP Host / HTTPS SNI', 'AWS Network Firewall stateful domain list'],
      ['Suricata-compatible IPS signatures', 'IDS/IPS stateful native AWS', 'AWS Network Firewall']
    ],
    tip: {
      en: 'Managed AWS-native VPC egress FQDN/SNI filtering + Suricata IPS → AWS Network Firewall.',
      id: 'Filter egress FQDN/SNI + Suricata IPS terkelola native AWS di VPC → AWS Network Firewall.'
    }
  },
  {
    id: 'ans-d4-03',
    domain: 4,
    task: '4.1',
    q: {
      en: 'A security policy requires that every inbound internet packet arriving at a VPC Internet Gateway (IGW) must pass through an AWS Network Firewall (or GWLB endpoint) BEFORE reaching an internet-facing Application Load Balancer in the public subnet. How do you steer traffic arriving from an IGW through the firewall subnet before it reaches the ALB subnet?',
      id: 'Kebijakan keamanan mewajibkan setiap paket internet masuk yang tiba di Internet Gateway (IGW) VPC harus melewati AWS Network Firewall (atau GWLB endpoint) SEBELUM menyentuh Application Load Balancer internet-facing di public subnet. Bagaimana cara membelokkan trafik dari IGW melewati subnet firewall sebelum masuk ke subnet ALB?'
    },
    options: [
      { en: 'Attach a Security Group directly to the Internet Gateway pointing to the Network Firewall endpoint.', id: 'Pasang Security Group langsung ke Internet Gateway yang mengarah ke endpoint Network Firewall.' },
      { en: 'Enable Appliance Mode on the Internet Gateway.', id: 'Aktifkan Appliance Mode pada Internet Gateway.' },
      { en: 'Configure VPC Ingress Routing by creating a route table with an Edge Association attached to the Internet Gateway, adding a more specific route for the ALB subnet CIDR targeting the Network Firewall / GWLB endpoint (and routing return traffic from the ALB subnet back through the same firewall endpoint before the IGW).', id: 'Konfigurasikan VPC Ingress Routing dengan membuat route table ber-Edge Association pada Internet Gateway, menambahkan rute lebih spesifik untuk CIDR subnet ALB menuju endpoint Network Firewall / GWLB (serta mengarahkan trafik balik dari subnet ALB melewati endpoint firewall yang sama sebelum ke IGW).' },
      { en: 'Move the ALB into a private subnet with a Private NAT Gateway.', id: 'Pindahkan ALB ke private subnet dengan Private NAT Gateway.' }
    ],
    answer: 2,
    why: {
      en: 'VPC Ingress Routing lets you associate a route table directly with an Internet Gateway (Edge Association) and override the VPC local destination for specific subnet CIDRs (e.g., ALB public subnet → Network Firewall/GWLB endpoint), ensuring symmetric inline inspection of all inbound internet traffic.',
      id: 'VPC Ingress Routing memungkinkan pemasangan route table langsung pada Internet Gateway (Edge Association) untuk mengarahkan CIDR subnet ALB ke endpoint Network Firewall / GWLB sebelum masuk ke ALB, dan trafik balik dari subnet ALB juga lewat firewall yang sama menuju IGW.'
    },
    wrong: [
      { en: 'Internet Gateways do not support attaching Security Groups.', id: 'Internet Gateway tidak mendukung pemasangan Security Group.' },
      { en: 'Appliance Mode is a Transit Gateway VPC attachment setting, not an Internet Gateway feature.', id: 'Appliance Mode adalah fitur Transit Gateway VPC attachment, bukan fitur Internet Gateway.' },
      { en: '', id: '' },
      { en: 'An internet-facing ALB requires public subnets with an IGW route, and a Private NAT Gateway has no internet connectivity.', id: 'ALB internet-facing membutuhkan public subnet dengan rute IGW, dan Private NAT Gateway tidak terhubung ke internet.' }
    ],
    keywords: [
      ['arriving at a VPC Internet Gateway (IGW) must pass through an AWS Network Firewall', 'belokkan trafik masuk dari IGW ke firewall sebelum ALB', 'VPC Ingress Routing (IGW Edge Association route table)'],
      ['BEFORE reaching an internet-facing Application Load Balancer', 'rute spesifik CIDR subnet ALB → Firewall/GWLBE', 'Edge Association pada IGW + rute balik simetris']
    ],
    tip: {
      en: 'Inspect inbound IGW traffic BEFORE it reaches an ALB/EC2 → VPC Ingress Routing (Edge Association route table on the IGW)!',
      id: 'Inspeksi trafik masuk dari IGW SEBELUM mencapai ALB/EC2 → VPC Ingress Routing (Edge Association route table di IGW)!'
    }
  },
  {
    id: 'ans-d4-04',
    domain: 4,
    task: '4.1',
    q: {
      en: 'A company uses an Amazon S3 Gateway VPC Endpoint in its private data-processing subnets so EC2 workloads can upload sensitive datasets to corporate S3 buckets without touching the internet. However, a red-team test reveals that a compromised EC2 instance with an attacker IAM key can still exfiltrate sensitive files through the Gateway VPC Endpoint to an external attacker-owned S3 bucket in another AWS account. Which control blocks this exfiltration at the network boundary?',
      id: 'Sebuah perusahaan memakai Amazon S3 Gateway VPC Endpoint di private subnet pemrosesan data agar EC2 dapat mengunggah dataset sensitif ke bucket S3 korporat tanpa menyentuh internet. Namun tes red-team menemukan instance EC2 yang terkompromi dengan access key penyerang tetap bisa membocorkan file sensitif lewat Gateway VPC Endpoint ke bucket S3 milik penyerang di akun AWS lain. Kontrol mana yang memblokir eksfiltrasi ini di batas jaringan?'
    },
    options: [
      { en: 'Add a Network ACL deny rule blocking outbound port 443 to the attacker S3 bucket name.', id: 'Tambahkan aturan deny Network ACL yang memblokir outbound port 443 ke nama bucket S3 penyerang.' },
      { en: 'Replace the Gateway VPC Endpoint with a NAT Gateway so S3 traffic leaves over the public internet.', id: 'Ganti Gateway VPC Endpoint dengan NAT Gateway agar trafik S3 keluar lewat internet publik.' },
      { en: 'Enable AWS Shield Advanced on the S3 Gateway VPC Endpoint.', id: 'Aktifkan AWS Shield Advanced pada S3 Gateway VPC Endpoint.' },
      { en: 'Attach a restrictive VPC Endpoint Policy on the S3 Gateway VPC Endpoint that allows s3:* ONLY when aws:ResourceOrgID matches the company AWS Organization ID (or explicitly lists approved corporate bucket ARNs) and aws:PrincipalOrgID matches the company Organization.', id: 'Pasang VPC Endpoint Policy ketat pada S3 Gateway VPC Endpoint yang hanya mengizinkan akses S3 jika aws:ResourceOrgID cocok dengan ID AWS Organization perusahaan (atau daftar ARN bucket korporat resmi) dan aws:PrincipalOrgID cocok dengan organisasi perusahaan.' }
    ],
    answer: 3,
    why: {
      en: 'By default, a VPC Endpoint Policy allows full access (`*`) to any S3 bucket in any AWS account! Tightening the VPC Endpoint Policy with `aws:ResourceOrgID` (and `aws:PrincipalOrgID`) blocks data exfiltration to external attacker S3 buckets even if the attacker brings their own external IAM credentials.',
      id: 'Secara default, VPC Endpoint Policy mengizinkan akses penuh (`*`) ke bucket S3 akun mana pun! Memperketat VPC Endpoint Policy dengan kondisi `aws:ResourceOrgID` (dan `aws:PrincipalOrgID`) langsung memblokir eksfiltrasi data ke bucket S3 eksternal milik penyerang meskipun penyerang memakai IAM key miliknya sendiri.'
    },
    wrong: [
      { en: 'Network ACLs filter IP addresses and ports only—they cannot inspect S3 bucket names or AWS account IDs.', id: 'Network ACL hanya memfilter alamat IP dan port—tidak bisa memeriksa nama bucket S3 atau ID akun AWS.' },
      { en: 'Using a NAT Gateway removes the VPC Endpoint Policy control point and still allows exfiltration to external S3 buckets.', id: 'Memakai NAT Gateway justru menghilangkan kontrol VPC Endpoint Policy dan tetap meloloskan eksfiltrasi ke S3 luar.' },
      { en: 'AWS Shield Advanced mitigates DDoS attacks and does not enforce S3 bucket organization boundaries on VPC Endpoints.', id: 'AWS Shield Advanced memitigasi serangan DDoS, bukan membatasi akses akun/bucket S3 pada VPC Endpoint.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['exfiltrate sensitive files through the Gateway VPC Endpoint to an external attacker-owned S3 bucket', 'cegah data exfiltration lewat VPC Endpoint', 'VPC Endpoint Policy ketat'],
      ['blocks this exfiltration at the network boundary', 'batasi bucket & principal milik organisasi sendiri', 'Kondisi aws:ResourceOrgID & aws:PrincipalOrgID']
    ],
    tip: {
      en: 'Stop data exfiltration to external S3 buckets via VPC Endpoint → restrictive VPC Endpoint Policy with aws:ResourceOrgID / aws:PrincipalOrgID!',
      id: 'Cegah eksfiltrasi data ke bucket S3 eksternal lewat VPC Endpoint → VPC Endpoint Policy dengan aws:ResourceOrgID / aws:PrincipalOrgID!'
    }
  },
  {
    id: 'ans-d4-05',
    domain: 4,
    task: '4.1',
    q: {
      en: 'A security team wants to prevent compromised EC2 instances inside VPCs from resolving known ransomware and command-and-control (C2) domains or exfiltrating encoded data via DNS tunneling—strictly at the DNS resolution layer before any TCP/UDP connection is even attempted. Which AWS service provides managed threat-intelligence domain blocklists directly inside the VPC DNS resolver?',
      id: 'Tim keamanan ingin mencegah instance EC2 yang terkompromi di dalam VPC meresolve domain ransomware dan C2 atau melakukan eksfiltrasi data lewat DNS tunneling—langsung di lapisan resolusi DNS sebelum koneksi TCP/UDP sempat dibuat. Layanan AWS mana yang menyediakan daftar blokir domain threat-intelligence terkelola langsung di VPC DNS resolver?'
    },
    options: [
      { en: 'Amazon Route 53 Resolver DNS Firewall with AWS Managed Domain Lists (malware/botnet/C2) and custom allow/block rule groups (deployable across accounts via AWS Firewall Manager or Route 53 Profiles).', id: 'Amazon Route 53 Resolver DNS Firewall dengan AWS Managed Domain Lists (malware/botnet/C2) dan rule group allow/block kustom (bisa di-deploy lintas akun via AWS Firewall Manager atau Route 53 Profiles).' },
      { en: 'Route 53 Public Hosted Zone DNSSEC signing.', id: 'Route 53 Public Hosted Zone DNSSEC signing.' },
      { en: 'AWS Shield Standard on the Route 53 Resolver.', id: 'AWS Shield Standard pada Route 53 Resolver.' },
      { en: 'Amazon CloudFront geo-restriction rules.', id: 'Aturan geo-restriction Amazon CloudFront.' }
    ],
    answer: 0,
    why: {
      en: 'Route 53 Resolver DNS Firewall inspects outbound VPC DNS queries inside the Amazon VPC .2 resolver, blocking known malicious/C2 domains using AWS Managed Domain Lists or enforcing strict walled-garden domain allowlists before any IP connection starts.',
      id: 'Route 53 Resolver DNS Firewall memfilter query DNS keluar dari VPC langsung di resolver .2 Amazon VPC, memblokir domain malware/C2 memakai AWS Managed Domain Lists atau menegakkan allowlist domain ketat sebelum koneksi IP sempat terjadi.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'DNSSEC signing signs your own public DNS zone to prevent spoofing; it does not block VPC instances from querying malicious C2 domains.', id: 'DNSSEC signing hanya menandatangani zona publik milikmu, bukan memblokir query VPC ke domain C2.' },
      { en: 'Shield Standard mitigates volumetric L3/L4 DDoS attacks rather than filtering outbound VPC DNS domain queries.', id: 'Shield Standard memitigasi DDoS L3/L4, bukan memfilter query domain DNS keluar dari VPC.' },
      { en: 'CloudFront geo-restriction blocks inbound internet web viewers by country, unrelated to outbound VPC DNS queries.', id: 'Geo-restriction CloudFront memblokir pengguna web masuk berdasarkan negara, tidak terkait dengan DNS keluar VPC.' }
    ],
    keywords: [
      ['resolving known ransomware and command-and-control (C2) domains', 'blokir domain berbahaya di lapisan DNS VPC', 'Route 53 Resolver DNS Firewall'],
      ['at the DNS resolution layer before any TCP/UDP connection', 'AWS Managed Domain Lists di resolver VPC', 'Route 53 Resolver DNS Firewall']
    ],
    tip: {
      en: 'Block C2/malware/exfiltration domains at the VPC DNS layer → Route 53 Resolver DNS Firewall.',
      id: 'Blokir domain C2/malware/eksfiltrasi di layer DNS VPC → Route 53 Resolver DNS Firewall.'
    }
  },
  {
    id: 'ans-d4-06',
    domain: 4,
    task: '4.1',
    q: {
      en: 'A financial trading portal runs behind Amazon CloudFront and an Application Load Balancer. The security team needs automated Layer 7 HTTP flood mitigation, 24/7 direct access to the AWS Shield Response Team (SRT) during active DDoS attacks, and financial cost protection against Auto Scaling/CloudFront usage spikes caused by a DDoS event. Which service tier is required?',
      id: 'Sebuah portal trading finansial berjalan di belakang Amazon CloudFront dan Application Load Balancer. Tim keamanan membutuhkan mitigasi otomatis HTTP flood Layer 7, akses langsung 24/7 ke AWS Shield Response Team (SRT) saat serangan DDoS aktif, serta proteksi biaya terhadap lonjakan scaling Auto Scaling/CloudFront akibat serangan DDoS. Layanan mana yang dibutuhkan?'
    },
    options: [
      { en: 'AWS Shield Standard alone, because it includes 24/7 SRT access and DDoS cost protection at no extra charge.', id: 'AWS Shield Standard saja, karena sudah mencakup akses SRT 24/7 dan proteksi biaya DDoS tanpa biaya tambahan.' },
      { en: 'AWS Shield Advanced (with AWS WAF automatic application-layer DDoS mitigation enabled and protected resources registered).', id: 'AWS Shield Advanced (dengan mitigasi otomatis DDoS Layer 7 AWS WAF aktif dan resource dilindungi terdaftar).' },
      { en: 'AWS Network Firewall deployed in Distributed mode without WAF or Shield.', id: 'AWS Network Firewall dalam mode Distributed tanpa WAF atau Shield.' },
      { en: 'Amazon GuardDuty S3 Protection with VPC Flow Logs.', id: 'Amazon GuardDuty S3 Protection dengan VPC Flow Logs.' }
    ],
    answer: 1,
    why: {
      en: 'AWS Shield Standard provides free baseline L3/L4 DDoS mitigation only. AWS Shield Advanced adds automated L7 DDoS mitigation (integrated with AWS WAF at no extra standard WAF charge for protected resources), 24/7 access to the AWS Shield Response Team (SRT), and DDoS Cost Protection for CloudFront/ELB/Route 53/Global Accelerator/EIP scaling bills.',
      id: 'AWS Shield Standard hanya memberi proteksi dasar L3/L4 gratis. AWS Shield Advanced menambahkan mitigasi otomatis L7 (terintegrasi AWS WAF), akses 24/7 ke AWS Shield Response Team (SRT), dan DDoS Cost Protection terhadap lonjakan tagihan scaling akibat DDoS.'
    },
    wrong: [
      { en: 'Shield Standard does NOT include 24/7 SRT access, automated L7 mitigation, or DDoS cost protection.', id: 'Shield Standard TIDAK mencakup akses SRT 24/7, mitigasi otomatis L7, maupun proteksi biaya DDoS.' },
      { en: '', id: '' },
      { en: 'Network Firewall does not provide 24/7 SRT DDoS response or AWS DDoS bill cost protection.', id: 'Network Firewall tidak menyediakan tim SRT 24/7 maupun proteksi biaya tagihan akibat DDoS.' },
      { en: 'GuardDuty is a threat detection service and does not mitigate DDoS attacks or provide DDoS cost protection.', id: 'GuardDuty hanya mendeteksi ancaman, tidak memitigasi serangan DDoS atau memberi proteksi biaya DDoS.' }
    ],
    keywords: [
      ['24/7 direct access to the AWS Shield Response Team (SRT)', 'akses 24/7 SRT untuk insiden DDoS', 'AWS Shield Advanced'],
      ['financial cost protection against Auto Scaling/CloudFront usage spikes', 'proteksi biaya lonjakan scaling akibat DDoS', 'AWS Shield Advanced (+ AWS WAF L7 auto mitigation)']
    ],
    tip: {
      en: 'DDoS + 24/7 SRT + DDoS Cost Protection + automated L7 mitigation → AWS Shield Advanced (+ AWS WAF).',
      id: 'DDoS + akses SRT 24/7 + DDoS Cost Protection + mitigasi L7 otomatis → AWS Shield Advanced (+ AWS WAF).'
    }
  },
  {
    id: 'ans-d4-07',
    domain: 4,
    task: '4.1',
    q: {
      en: 'A web application is served through Amazon CloudFront (protected by AWS WAF) to an internet-facing Application Load Balancer origin. During a penetration test, testers discover they can send HTTP requests directly to the ALB public DNS name and completely bypass CloudFront and its AWS WAF rules. What two-part network control locks the ALB so ONLY requests coming through the company CloudFront distribution are accepted?',
      id: 'Sebuah aplikasi web dilayani lewat Amazon CloudFront (dilindungi AWS WAF) menuju origin Application Load Balancer internet-facing. Saat uji penetrasi, penguji menemukan mereka bisa mengirim request HTTP langsung ke nama DNS publik ALB dan melewati CloudFront serta aturan AWS WAF sepenuhnya. Kontrol jaringan dua bagian mana yang mengunci ALB agar HANYA menerima request dari distribusi CloudFront perusahaan?'
    },
    options: [
      { en: 'Configure CloudFront Origin Access Control (OAC) on the ALB origin because OAC locks ALB origins just like S3 buckets.', id: 'Konfigurasikan CloudFront Origin Access Control (OAC) pada origin ALB karena OAC mengunci ALB sama seperti bucket S3.' },
      { en: 'Add a Security Group deny rule on the ALB blocking every IP address except 127.0.0.1.', id: 'Tambahkan aturan deny di Security Group ALB yang memblokir semua IP kecuali 127.0.0.1.' },
      { en: 'Restrict the ALB Security Group inbound rule to the AWS-managed Prefix List for CloudFront (com.amazonaws.global.cloudfront.origin-facing) AND inject a secret custom HTTP header from CloudFront verified by an ALB listener rule (returning 403 if missing).', id: 'Batasi inbound Security Group ALB hanya dari AWS-managed Prefix List CloudFront (com.amazonaws.global.cloudfront.origin-facing) DAN sisipkan custom HTTP header rahasia dari CloudFront yang diverifikasi oleh listener rule ALB (kembalikan 403 jika tidak cocok).' },
      { en: 'Move the ALB into an isolated subnet with no Internet Gateway and connect CloudFront via VPC Peering.', id: 'Pindahkan ALB ke subnet terisolasi tanpa Internet Gateway lalu hubungkan CloudFront lewat VPC Peering.' }
    ],
    answer: 2,
    why: {
      en: 'Restricting the ALB Security Group to the AWS-managed CloudFront Prefix List stops direct internet connections from arbitrary IPs, AND validating a secret custom HTTP header (rotated via Secrets Manager) in an ALB listener rule prevents other AWS customers CloudFront distributions from targeting your ALB.',
      id: 'Membatasi inbound Security Group ALB ke AWS-managed Prefix List CloudFront menghentikan koneksi langsung dari internet, DAN memeriksa custom HTTP header rahasia di listener rule ALB mencegah distribusi CloudFront milik akun AWS lain menembak ALB-mu.'
    },
    wrong: [
      { en: 'CloudFront OAC signs AWS SigV4 requests for S3, MediaPackage, and Lambda Function URLs—not generic ALB origins.', id: 'CloudFront OAC digunakan untuk origin S3, MediaPackage, dan Lambda Function URL, bukan origin ALB biasa.' },
      { en: 'Security Groups are Allow-only (no Deny rules) and allowing 127.0.0.1 would block CloudFront too.', id: 'Security Group bersifat Allow-only (tidak ada aturan Deny) dan 127.0.0.1 akan memblokir CloudFront juga.' },
      { en: '', id: '' },
      { en: 'CloudFront cannot connect to an ALB via standard VPC Peering (for private origins AWS provides CloudFront VPC Origins, whereas here the ALB is internet-facing).', id: 'CloudFront tidak tersambung ke ALB lewat VPC Peering standar.' }
    ],
    keywords: [
      ['bypass CloudFront and its AWS WAF rules', 'cegah akses langsung ke ALB melewati CloudFront', 'AWS-managed CloudFront Prefix List di SG ALB + custom HTTP header rahasia'],
      ['ONLY requests coming through the company CloudFront distribution', 'cegah distribusi CloudFront akun lain juga', 'Custom HTTP header di CloudFront + cek di ALB listener rule']
    ],
    tip: {
      en: 'Prevent CloudFront/WAF bypass to an internet-facing ALB → CloudFront AWS-managed Prefix List in ALB SG + secret custom HTTP header checked by ALB.',
      id: 'Cegah bypass CloudFront/WAF ke ALB publik → AWS-managed Prefix List CloudFront di SG ALB + custom HTTP header rahasia dicek di ALB.'
    }
  },
  {
    id: 'ans-d4-08',
    domain: 4,
    task: '4.1',
    q: {
      en: 'An operations engineer notices a single abusive external IPv4 address (198.51.100.77) flooding an EC2 application hosted in a public subnet on raw TCP port 8443 (not behind CloudFront or ALB). The engineer needs to immediately block ONLY 198.51.100.77 at the VPC boundary while continuing to allow all other legitimate global IPs. Which VPC control supports an explicit IP deny rule?',
      id: 'Seorang engineer operasional melihat satu alamat IPv4 eksternal jahat (198.51.100.77) membanjiri aplikasi EC2 di public subnet pada port TCP mentah 8443 (tidak di belakang CloudFront atau ALB). Engineer perlu segera memblokir HANYA 198.51.100.77 di batas VPC sambil tetap mengizinkan seluruh IP global sah lainnya. Kontrol VPC mana yang mendukung aturan explicit IP deny?'
    },
    options: [
      { en: 'Add a Security Group inbound Deny rule for 198.51.100.77/32 at priority 1.', id: 'Tambahkan aturan inbound Deny di Security Group untuk 198.51.100.77/32 pada prioritas 1.' },
      { en: 'Attach an AWS WAF IP Set directly to the EC2 ENI.', id: 'Pasang AWS WAF IP Set langsung ke ENI EC2 tersebut.' },
      { en: 'Create a Route 53 Geolocation record blocking 198.51.100.77/32.', id: 'Buat record Route 53 Geolocation yang memblokir 198.51.100.77/32.' },
      { en: 'Add a low-numbered explicit DENY rule for 198.51.100.77/32 (above the broader ALLOW rule) in the subnet Network ACL (NACL).', id: 'Tambahkan aturan explicit DENY bernomor rendah untuk 198.51.100.77/32 (di atas aturan ALLOW yang lebih luas) pada Network ACL (NACL) subnet.' }
    ],
    answer: 3,
    why: {
      en: 'Security Groups are strictly Allow-only and cannot block a single bad IP while keeping 0.0.0.0/0 open. Network ACLs evaluate numbered rules in order (lowest number first) and support explicit DENY rules, letting you immediately drop 198.51.100.77/32 before the broader allow rule.',
      id: 'Security Group bersifat Allow-only sehingga tidak bisa memblokir 1 IP tertentu sambil membuka 0.0.0.0/0. Network ACL mengevaluasi aturan bernomor dari yang terkecil dan mendukung explicit DENY untuk langsung memblokir 198.51.100.77/32 di atas aturan ALLOW.'
    },
    wrong: [
      { en: 'Security Groups do NOT support Deny rules or rule priority numbers.', id: 'Security Group TIDAK mendukung aturan Deny maupun nomor prioritas.' },
      { en: 'AWS WAF cannot be attached directly to an EC2 ENI and only inspects HTTP/HTTPS (L7), not raw TCP.', id: 'AWS WAF tidak bisa dipasang langsung ke ENI EC2 dan hanya memeriksa HTTP/HTTPS.' },
      { en: 'An attacker targeting the IP directly bypasses DNS, and Geolocation does not block individual /32 IPs.', id: 'Penyerang yang menembak IP langsung melewati DNS, dan Geolocation tidak memblokir satu IP /32.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['block ONLY 198.51.100.77', 'blokir eksplisit satu IP spesifik di VPC', 'Network ACL (NACL) explicit DENY bernomor lebih rendah'],
      ['explicit IP deny rule', 'SG hanya Allow-only', 'Gunakan Network ACL (Allow & Deny bernomor)']
    ],
    tip: {
      en: 'Block a specific abusive IP/CIDR at VPC subnet boundary → Network ACL (low-numbered explicit DENY rule); Security Groups are Allow-only.',
      id: 'Blokir IP/CIDR berbahaya spesifik di batas subnet VPC → Network ACL (explicit DENY bernomor rendah); Security Group hanya Allow-only.'
    }
  },
  {
    id: 'ans-d4-09',
    domain: 4,
    task: '4.1',
    q: {
      en: 'An enterprise with strict compliance rules runs a multi-VPC environment where (1) internet-facing web VPCs must have ultra-low-latency isolated ingress inspection with independent scaling per VPC, AND (2) east-west traffic between all internal VPCs plus outbound internet egress must be inspected centrally through one shared Inspection VPC behind Transit Gateway. Which AWS Network Firewall deployment model matches this architecture?',
      id: 'Sebuah perusahaan dengan kepatuhan ketat menjalankan lingkungan multi-VPC di mana (1) VPC web internet-facing harus punya inspeksi ingress terisolasi berlatensi sangat rendah dengan skala independen per VPC, DAN (2) trafik east-west antar seluruh VPC internal serta egress internet keluar harus diinspeksi terpusat lewat satu Inspection VPC di belakang Transit Gateway. Model deployment AWS Network Firewall mana yang sesuai?'
    },
    options: [
      { en: 'The Combined deployment model: distributed Network Firewall endpoints in the internet-facing ingress VPCs plus a centralized Inspection VPC attached to Transit Gateway (with Appliance Mode enabled) for east-west and egress traffic.', id: 'Model deployment Combined: endpoint Network Firewall terdistribusi di VPC ingress internet-facing ditambah satu Inspection VPC terpusat di Transit Gateway (dengan Appliance Mode aktif) untuk trafik east-west dan egress.' },
      { en: 'The purely Distributed deployment model with zero Transit Gateway inspection.', id: 'Model deployment Distributed murni tanpa inspeksi Transit Gateway.' },
      { en: 'The purely Centralized deployment model routing every public web ingress packet through Transit Gateway first.', id: 'Model deployment Centralized murni yang mengarahkan semua ingress web publik lewat Transit Gateway terlebih dahulu.' },
      { en: 'Replacing Network Firewall with Security Groups only, because Security Groups inspect L7 east-west and ingress payloads.', id: 'Mengganti Network Firewall hanya dengan Security Groups karena SG menginspeksi payload L7 east-west dan ingress.' }
    ],
    answer: 0,
    why: {
      en: 'AWS defines three Network Firewall deployment models: Distributed (firewall in every VPC), Centralized (one Inspection VPC via TGW with Appliance Mode), and Combined (distributed ingress firewalls in public-facing VPCs for isolation/scale + centralized east-west/egress Inspection VPC via TGW).',
      id: 'AWS mendefinisikan 3 model deployment Network Firewall: Distributed (tiap VPC punya firewall), Centralized (1 Inspection VPC via TGW + Appliance Mode), dan Combined (ingress terdistribusi di VPC web publik + east-west dan egress terpusat lewat Inspection VPC di TGW).'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'Purely Distributed does not satisfy the requirement for centralized east-west and egress inspection.', id: 'Distributed murni tidak memenuhi syarat inspeksi east-west dan egress terpusat.' },
      { en: 'Purely Centralized funnels public web ingress through TGW, failing the isolated per-VPC ingress scaling requirement.', id: 'Centralized murni menyalurkan ingress web lewat TGW sehingga tidak memenuhi isolasi & skala independen per VPC ingress.' },
      { en: 'Security Groups operate at L3/L4 only and cannot perform stateful Suricata IDS/IPS or SNI filtering.', id: 'Security Group hanya L3/L4 dan tidak bisa melakukan IDS/IPS Suricata atau filter SNI.' }
    ],
    keywords: [
      ['isolated ingress inspection with independent scaling per VPC', 'ingress terdistribusi per VPC', 'Model Combined AWS Network Firewall'],
      ['east-west traffic between all internal VPCs plus outbound internet egress must be inspected centrally', 'east-west & egress terpusat via TGW', 'Distributed ingress + Centralized Inspection VPC (+ Appliance Mode)']
    ],
    tip: {
      en: 'Network Firewall models: Distributed (each VPC) · Centralized (1 TGW Inspection VPC + Appliance Mode) · Combined (Distributed ingress + Centralized east-west/egress).',
      id: 'Model Network Firewall: Distributed (tiap VPC) · Centralized (1 TGW Inspection VPC + Appliance Mode) · Combined (Ingress terdistribusi + East-West/Egress terpusat).'
    }
  },
  {
    id: 'ans-d4-10',
    domain: 4,
    task: '4.1',
    q: {
      en: 'A regulated defense contractor must deploy an existing third-party Next-Generation Firewall (NGFW) vendor appliance (certified to FIPS/Common Criteria) to inspect all outbound and east-west traffic across 15 VPCs with automatic horizontal scaling and zero manual EC2 route-table failover scripting. Which AWS architecture supports autoscaling third-party NGFW appliances transparently?',
      id: 'Sebuah kontraktor pertahanan teregulasi wajib men-deploy appliance Next-Generation Firewall (NGFW) vendor pihak ketiga tertentu untuk menginspeksi semua trafik outbound dan east-west lintas 15 VPC dengan horizontal scaling otomatis dan tanpa skrip failover route table EC2 manual. Arsitektur AWS mana yang mendukung autoscaling appliance NGFW pihak ketiga secara transparan?'
    },
    options: [
      { en: 'Deploy two NGFW EC2 instances in active/standby mode and run a custom Lambda script to rewrite VPC ENI routes on failover.', id: 'Deploy dua EC2 NGFW dalam mode active/standby lalu jalankan skrip Lambda kustom untuk menulis ulang rute ENI VPC saat failover.' },
      { en: 'Deploy the third-party NGFW fleet in an Auto Scaling Group behind a Gateway Load Balancer (GWLB using GENEVE on UDP 6081) inside a centralized Inspection VPC attached to Transit Gateway (with Appliance Mode enabled), exposing GWLB Endpoints to the Inspection VPC route tables.', id: 'Deploy armada NGFW pihak ketiga dalam Auto Scaling Group di belakang Gateway Load Balancer (GWLB memakai GENEVE di UDP 6081) di Inspection VPC terpusat yang terpasang ke Transit Gateway (dengan Appliance Mode aktif), serta arahkan route table Inspection VPC ke GWLB Endpoints.' },
      { en: 'Place the third-party NGFW appliances behind an Application Load Balancer with HTTP health checks.', id: 'Taruh appliance NGFW pihak ketiga di belakang Application Load Balancer dengan HTTP health checks.' },
      { en: 'Import the third-party vendor NGFW binary directly into AWS Network Firewall.', id: 'Impor binary NGFW vendor pihak ketiga langsung ke dalam AWS Network Firewall.' }
    ],
    answer: 1,
    why: {
      en: 'Gateway Load Balancer (Layer 3, GENEVE UDP 6081) natively health-checks and horizontally scales third-party virtual security appliances in an Auto Scaling Group transparently via GWLB Endpoints—eliminating fragile active/standby EC2 ENI route-rewriting scripts.',
      id: 'Gateway Load Balancer (Layer 3, GENEVE UDP 6081) otomatis melakukan health check dan scaling horizontal armada appliance keamanan pihak ketiga dalam Auto Scaling Group secara transparan lewat GWLB Endpoints tanpa skrip penulisan ulang ENI yang rapuh.'
    },
    wrong: [
      { en: 'Active/standby EC2 ENI route-rewriting scripts do not horizontally scale and violate the zero-manual-failover-scripting requirement.', id: 'Skrip penulisan ulang ENI active/standby tidak mendukung horizontal scaling dan melanggar syarat tanpa skrip failover manual.' },
      { en: '', id: '' },
      { en: 'ALB only handles Layer 7 HTTP/HTTPS and terminates connections rather than passing unmodified Layer 3 IP flows to NGFW appliances.', id: 'ALB hanya menangani HTTP/HTTPS Layer 7 dan memutus koneksi, bukan meneruskan paket IP Layer 3 secara transparan ke NGFW.' },
      { en: 'AWS Network Firewall runs Suricata rules, not third-party vendor virtual appliance binaries.', id: 'AWS Network Firewall menjalankan aturan Suricata, bukan binary appliance virtual vendor pihak ketiga.' }
    ],
    keywords: [
      ['third-party Next-Generation Firewall (NGFW) vendor appliance', 'wajib appliance firewall pihak ketiga + autoscaling', 'Gateway Load Balancer (GWLB) + ASG'],
      ['zero manual EC2 route-table failover scripting', 'tanpa skrip failover ENI manual', 'GWLB (GENEVE UDP 6081) + GWLB Endpoints + TGW Appliance Mode']
    ],
    tip: {
      en: 'Autoscaling third-party NGFW/IDS appliances transparently across VPCs → Gateway Load Balancer (GENEVE UDP 6081) + GWLBE + TGW Appliance Mode.',
      id: 'Autoscaling appliance NGFW/IDS pihak ketiga secara transparan → Gateway Load Balancer (GENEVE UDP 6081) + GWLBE + TGW Appliance Mode.'
    }
  },
  {
    id: 'ans-d4-11',
    domain: 4,
    task: '4.1',
    q: {
      en: 'After completing an enterprise three-tier network architecture with a perimeter VPC, Network Firewall, and multi-Region Direct Connect + VPN failover, the compliance auditor requires regular verification that failover actually works under outage conditions and that any critical security incident triggers automated alerting to the SOC within seconds. Which combination fulfills both operational compliance skills?',
      id: 'Setelah menyelesaikan arsitektur jaringan 3-tier enterprise dengan perimeter VPC, Network Firewall, dan failover multi-Region Direct Connect + VPN, auditor kepatuhan mewajibkan pengujian rutin bahwa failover benar-benar berfungsi saat gangguan sekaligus memastikan insiden keamanan kritis memicu alert otomatis ke SOC dalam hitungan detik. Kombinasi mana yang memenuhi keduanya?'
    },
    options: [
      { en: 'Rely solely on theoretical architecture diagrams for failover compliance and review CloudTrail CSV files manually once a quarter.', id: 'Andalkan diagram arsitektur teoretis saja untuk kepatuhan failover dan tinjau file CSV CloudTrail manual tiap kuartal.' },
      { en: 'Disable BGP on the backup VPN permanently so only Direct Connect is tested.', id: 'Matikan BGP di VPN cadangan secara permanen agar hanya Direct Connect yang diuji.' },
      { en: 'Execute scheduled AWS Direct Connect Failover Tests (simulating BGP down to verify VPN/secondary DX failover) and route Amazon GuardDuty / Security Hub / Network Firewall alert findings via Amazon EventBridge to Amazon SNS / SOC ticketing automation.', id: 'Jalankan AWS Direct Connect Failover Tests terjadwal (mensimulasikan BGP down untuk memverifikasi failover ke VPN/DX sekunder) serta arahkan temuan alert Amazon GuardDuty / Security Hub / Network Firewall lewat Amazon EventBridge ke Amazon SNS / otomasi tiket SOC.' },
      { en: 'Turn off VPC Flow Logs during failover tests to avoid generating alert noise.', id: 'Matikan VPC Flow Logs selama uji failover agar tidak menimbulkan keramaian alert.' }
    ],
    answer: 2,
    why: {
      en: 'AWS Direct Connect provides built-in Resiliency Toolkit Failover Testing (which safely brings a VIF BGP session down for a chosen duration to prove failover works), while routing GuardDuty, Security Hub, and Network Firewall alerts through EventBridge → SNS/Lambda automates real-time SOC incident reporting.',
      id: 'AWS Direct Connect menyediakan fitur Failover Testing bawaan (menurunkan sesi BGP VIF sementara untuk membuktikan failover berjalan mulus), sementara EventBridge → SNS/Lambda mengotomatiskan pelaporan insiden dari GuardDuty, Security Hub, dan Network Firewall ke SOC secara instan.'
    },
    wrong: [
      { en: 'Untested diagrams do not prove failover resiliency, and quarterly manual log checks fail sub-minute automated SOC alerting.', id: 'Diagram tanpa uji coba tidak membuktikan ketahanan failover, dan pemeriksaan manual kuartalan gagal memenuhi alert otomatis SOC.' },
      { en: 'Permanently disabling backup VPN BGP breaks failover resiliency.', id: 'Mematikan BGP VPN cadangan justru merusak kemampuan failover.' },
      { en: '', id: '' },
      { en: 'Disabling Flow Logs during testing removes critical audit and troubleshooting evidence.', id: 'Mematikan Flow Logs saat pengujian menghilangkan bukti audit dan troubleshooting penting.' }
    ],
    keywords: [
      ['verification that failover actually works', 'uji ketahanan failover hybrid DX/VPN', 'AWS Direct Connect Failover Tests'],
      ['automated alerting to the SOC within seconds', 'otomasi pelaporan insiden keamanan', 'GuardDuty / Security Hub → EventBridge → SNS']
    ],
    tip: {
      en: 'Test hybrid DX failover safely → Direct Connect Resiliency Toolkit Failover Test · Automated SOC alerting → GuardDuty/Security Hub → EventBridge → SNS.',
      id: 'Uji failover DX aman → Direct Connect Failover Test · Alerting SOC otomatis → GuardDuty/Security Hub → EventBridge → SNS.'
    }
  },
  {
    id: 'ans-d4-12',
    domain: 4,
    task: '4.2',
    q: {
      en: 'A CISO manages 75 member accounts inside AWS Organizations and needs a single delegated Security account to centrally deploy, enforce, and audit consistent AWS WAF Web ACLs, AWS Shield Advanced protections, VPC Security Group baseline audits, AWS Network Firewall policies, and Route 53 Resolver DNS Firewall rules—automatically applying them to every newly created account and resource. Which AWS service provides this centralized multi-account network security governance?',
      id: 'Seorang CISO mengelola 75 member account di dalam AWS Organizations dan butuh satu akun Security terdelegasi untuk secara terpusat men-deploy, menegakkan, dan mengaudit AWS WAF Web ACL, proteksi AWS Shield Advanced, audit Security Group VPC, kebijakan AWS Network Firewall, serta aturan Route 53 Resolver DNS Firewall—termasuk otomatis berlaku ke setiap akun dan resource baru. Layanan AWS mana yang menyediakan tata kelola keamanan jaringan terpusat ini?'
    },
    options: [
      { en: 'AWS Trusted Advisor Organizational View.', id: 'AWS Trusted Advisor Organizational View.' },
      { en: 'Amazon VPC Reachability Analyzer.', id: 'Amazon VPC Reachability Analyzer.' },
      { en: 'AWS Resource Access Manager (AWS RAM).', id: 'AWS Resource Access Manager (AWS RAM).' },
      { en: 'AWS Firewall Manager integrated with AWS Organizations (and AWS Config enabled in member accounts).', id: 'AWS Firewall Manager yang terintegrasi dengan AWS Organizations (dengan AWS Config aktif di member accounts).' }
    ],
    answer: 3,
    why: {
      en: 'AWS Firewall Manager is purpose-built for centralized multi-account governance across AWS Organizations: a delegated administrator enforces and audits AWS WAF, Shield Advanced, VPC Security Groups, AWS Network Firewall, and Route 53 Resolver DNS Firewall automatically across existing and newly created accounts/resources.',
      id: 'AWS Firewall Manager dirancang khusus untuk tata kelola keamanan jaringan multi-akun lintas AWS Organizations: satu admin terdelegasi menegakkan dan mengaudit WAF, Shield Advanced, Security Groups, AWS Network Firewall, dan Route 53 Resolver DNS Firewall secara otomatis ke seluruh akun lama maupun baru.'
    },
    wrong: [
      { en: 'Trusted Advisor provides read-only best-practice checks and cannot deploy or enforce WAF, Network Firewall, or DNS Firewall policies.', id: 'Trusted Advisor hanya memberi laporan rekomendasi read-only, tidak bisa men-deploy atau menegakkan kebijakan WAF/Network Firewall.' },
      { en: 'Reachability Analyzer validates static network paths and does not deploy security policies across Organizations.', id: 'Reachability Analyzer hanya mengecek jalur jaringan statis, bukan men-deploy kebijakan keamanan lintas Organizations.' },
      { en: 'AWS RAM shares networking resources (like TGW, subnets, Resolver rules) but does not centrally enforce/audit WAF, Shield Advanced, or Security Group compliance.', id: 'AWS RAM hanya berbagi resource jaringan, bukan menegakkan dan mengaudit kepatuhan WAF/Shield/SG lintas organisasi.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['75 member accounts inside AWS Organizations', 'tata kelola keamanan jaringan lintas akun terpusat', 'AWS Firewall Manager'],
      ['AWS WAF Web ACLs, AWS Shield Advanced protections, VPC Security Group baseline audits, AWS Network Firewall', 'cakupan 5 layanan Firewall Manager', 'AWS Firewall Manager (+ AWS Config di member accounts)']
    ],
    tip: {
      en: 'Central multi-account enforcement & audit of WAF + Shield Advanced + SG + Network Firewall + DNS Firewall → AWS Firewall Manager!',
      id: 'Penegakan & audit terpusat multi-akun untuk WAF + Shield Advanced + SG + Network Firewall + DNS Firewall → AWS Firewall Manager!'
    }
  },
  {
    id: 'ans-d4-13',
    domain: 4,
    task: '4.2',
    q: {
      en: 'A security analyst needs to correlate a multi-stage web attack across three massive log sources stored in a central Log Archive Amazon S3 bucket: CloudFront Standard Access Logs, ALB Access Logs, and VPC Flow Logs (delivering tens of terabytes per month). The team wants fast, serverless SQL queries across all three log sources at the lowest storage and query cost. Which storage format and analytics setup should be implemented?',
      id: 'Seorang analis keamanan perlu mengorelasikan serangan web multi-tahap lintas tiga sumber log raksasa di bucket Amazon S3 Log Archive terpusat: CloudFront Standard Access Logs, ALB Access Logs, dan VPC Flow Logs (puluhan TB per bulan). Tim menginginkan query SQL serverless yang cepat lintas ketiga log dengan biaya penyimpanan dan query paling rendah. Format penyimpanan dan analitik mana yang paling tepat?'
    },
    options: [
      { en: 'Deliver VPC Flow Logs in Apache Parquet format with Hive-compatible hourly partitioning into S3, store CloudFront and ALB access logs partitioned in S3, and run serverless SQL joins across all three sources using Amazon Athena.', id: 'Kirim VPC Flow Logs dalam format Apache Parquet dengan partisi per jam kompatibel Hive ke S3, simpan CloudFront dan ALB access logs terpartisi di S3, lalu jalankan query SQL serverless lintas ketiganya memakai Amazon Athena.' },
      { en: 'Download all 30 TB of uncompressed plaintext log files onto a single EC2 instance and run grep scripts.', id: 'Unduh seluruh 30 TB file log teks tak terkompresi ke satu instance EC2 lalu jalankan skrip grep.' },
      { en: 'Send all three log sources directly to AWS CloudTrail Management Events for SQL querying.', id: 'Kirim ketiga sumber log langsung ke AWS CloudTrail Management Events untuk query SQL.' },
      { en: 'Use VPC Reachability Analyzer to join CloudFront HTTP logs with VPC Flow Logs.', id: 'Gunakan VPC Reachability Analyzer untuk menggabungkan log HTTP CloudFront dengan VPC Flow Logs.' }
    ],
    answer: 0,
    why: {
      en: 'VPC Flow Logs natively support delivery to S3 in compressed columnar Apache Parquet format with Hive-compatible partitions. Querying partitioned S3 logs with Amazon Athena (pay-per-TB scanned) drastically cuts data scanned, query latency, and storage costs while allowing SQL correlation across CloudFront, ALB, and VPC Flow Logs.',
      id: 'VPC Flow Logs mendukung pengiriman langsung ke S3 dalam format kolumnar Apache Parquet terkompresi dengan partisi Hive. Menjalankan query SQL serverless dengan Amazon Athena lintas CloudFront, ALB, dan Flow Logs memangkas data yang dipindai, waktu query, dan biaya secara drastis.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'Downloading tens of terabytes onto one EC2 instance for grep is slow, costly, and operationally unscalable.', id: 'Mengunduh puluhan TB ke satu EC2 untuk di-grep lambat, mahal, dan tidak skalabel.' },
      { en: 'CloudTrail records AWS control-plane API activity and cannot ingest CloudFront, ALB, or VPC Flow Logs.', id: 'CloudTrail hanya mencatat aktivitas API control-plane AWS, bukan menampung log CloudFront/ALB/Flow Logs.' },
      { en: 'Reachability Analyzer checks static network configuration paths and does not query or correlate S3 log archives.', id: 'Reachability Analyzer mengecek konfigurasi jalur statis, bukan alat korelasi log di S3.' }
    ],
    keywords: [
      ['correlate a multi-stage web attack across three massive log sources', 'korelasi multi-log di S3', 'Amazon Athena (SQL serverless)'],
      ['lowest storage and query cost', 'format optimal untuk VPC Flow Logs di S3', 'Apache Parquet + partisi Hive']
    ],
    tip: {
      en: 'Correlate multi-TB Flow Logs + ALB + CloudFront logs in S3 cheaply → VPC Flow Logs in Parquet + Hive partitions + Amazon Athena.',
      id: 'Korelasi multi-TB Flow Logs + ALB + CloudFront logs di S3 paling hemat → Flow Logs format Parquet + partisi Hive + Amazon Athena.'
    }
  },
  {
    id: 'ans-d4-14',
    domain: 4,
    task: '4.2',
    q: {
      en: 'A security operations center (SOC) wants near-real-time delivery (within seconds) of Amazon CloudFront viewer request logs AND AWS WAF / Route 53 Resolver Query Logs into a third-party SIEM platform (Splunk/Datadog) for instant attack detection. Which log delivery pipeline satisfies both low-latency requirements?',
      id: 'Sebuah Security Operations Center (SOC) menginginkan pengiriman log near-real-time (dalam hitungan detik) untuk Amazon CloudFront viewer request logs DAN AWS WAF / Route 53 Resolver Query Logs menuju platform SIEM pihak ketiga (Splunk/Datadog) untuk deteksi serangan instan. Pipeline pengiriman log mana yang memenuhi keduanya?'
    },
    options: [
      { en: 'Use CloudFront Standard Logs to S3 (hourly batching) and download files manually to the SIEM.', id: 'Gunakan CloudFront Standard Logs ke S3 (batch per jam) lalu unduh file secara manual ke SIEM.' },
      { en: 'Enable CloudFront Real-Time Logs streaming to Amazon Kinesis Data Streams (feeding Amazon Data Firehose to the SIEM) AND configure AWS WAF and Route 53 Resolver Query Logging to deliver via Amazon Data Firehose directly to the SIEM.', id: 'Aktifkan CloudFront Real-Time Logs ke Amazon Kinesis Data Streams (diteruskan lewat Amazon Data Firehose ke SIEM) DAN konfigurasikan AWS WAF serta Route 53 Resolver Query Logging untuk dikirim lewat Amazon Data Firehose langsung ke SIEM.' },
      { en: 'Route CloudFront logs through AWS Direct Connect Public VIF directly into VPC Flow Logs.', id: 'Arahkan log CloudFront melewati Direct Connect Public VIF langsung ke VPC Flow Logs.' },
      { en: 'Enable AWS Trusted Advisor real-time log streaming to Splunk.', id: 'Aktifkan streaming log real-time AWS Trusted Advisor ke Splunk.' }
    ],
    answer: 1,
    why: {
      en: 'CloudFront Real-Time Logs stream edge requests within seconds to Amazon Kinesis Data Streams (which can feed Amazon Data Firehose to SIEMs like Splunk/Datadog), and both AWS WAF and Route 53 Resolver Query Logging natively integrate with Amazon Data Firehose for near-real-time SIEM ingestion.',
      id: 'CloudFront Real-Time Logs mengalirkan request edge dalam hitungan detik ke Amazon Kinesis Data Streams (lalu Firehose ke SIEM), dan AWS WAF serta Route 53 Resolver Query Logging mendukung integrasi langsung ke Amazon Data Firehose untuk pengiriman near-real-time ke SIEM.'
    },
    wrong: [
      { en: 'CloudFront Standard Logs deliver to S3 on a best-effort delayed schedule (minutes to hours), missing the real-time requirement.', id: 'CloudFront Standard Logs ke S3 bersifat tertunda (menit hingga jam) sehingga tidak memenuhi syarat real-time.' },
      { en: '', id: '' },
      { en: 'CloudFront logs cannot be injected into VPC Flow Logs via Direct Connect.', id: 'Log CloudFront tidak bisa dimasukkan ke VPC Flow Logs lewat Direct Connect.' },
      { en: 'Trusted Advisor does not stream edge or DNS logs to SIEMs.', id: 'Trusted Advisor tidak mengalirkan log edge atau DNS ke SIEM.' }
    ],
    keywords: [
      ['near-real-time delivery (within seconds) of Amazon CloudFront viewer request logs', 'log CloudFront dalam hitungan detik', 'CloudFront Real-Time Logs → Kinesis Data Streams'],
      ['third-party SIEM platform', 'pengiriman log WAF/Resolver/Kinesis ke SIEM', 'Amazon Data Firehose']
    ],
    tip: {
      en: 'CloudFront logs in seconds → Real-Time Logs (Kinesis Data Streams) · Streaming WAF/Resolver/Flow logs to SIEM → Amazon Data Firehose.',
      id: 'Log CloudFront dalam hitungan detik → Real-Time Logs (Kinesis Data Streams) · Kirim log WAF/Resolver/Flow ke SIEM → Amazon Data Firehose.'
    }
  },
  {
    id: 'ans-d4-15',
    domain: 4,
    task: '4.2',
    q: {
      en: 'A security team streams VPC Flow Logs to Amazon CloudWatch Logs and wants to trigger an immediate automated alert whenever more than 100 rejected inbound SSH (port 22) connection attempts occur within any 5-minute window. How should the team build this automated alerting mechanism using native CloudWatch features?',
      id: 'Tim keamanan mengalirkan VPC Flow Logs ke Amazon CloudWatch Logs dan ingin memicu alert otomatis instan setiap kali terjadi lebih dari 100 percobaan koneksi SSH inbound (port 22) yang berstatus REJECT dalam jendela 5 menit. Bagaimana cara membangun mekanisme alert otomatis ini memakai fitur native CloudWatch?'
    },
    options: [
      { en: 'Run manual CloudWatch Logs Insights queries every 5 minutes and copy results to email.', id: 'Jalankan query CloudWatch Logs Insights manual setiap 5 menit lalu salin hasilnya ke email.' },
      { en: 'Enable CloudWatch Agent ENA ethtool metrics on the EC2 instances to count SSH REJECT logs.', id: 'Aktifkan metrik ENA ethtool CloudWatch Agent pada instance EC2 untuk menghitung log SSH REJECT.' },
      { en: 'Create a CloudWatch Logs Metric Filter on the VPC Flow Logs log group matching `dstport=22` and `action=REJECT`, publish it as a Custom CloudWatch Metric, and attach a CloudWatch Alarm (>100 in 5 minutes) sending notifications to Amazon SNS.', id: 'Buat CloudWatch Logs Metric Filter pada log group VPC Flow Logs yang mencocokkan `dstport=22` dan `action=REJECT`, publikasikan sebagai Custom CloudWatch Metric, lalu pasang CloudWatch Alarm (>100 dalam 5 menit) yang mengirim notifikasi ke Amazon SNS.' },
      { en: 'Configure a Route 53 Health Check to inspect the CloudWatch Logs group for SSH rejections.', id: 'Konfigurasikan Route 53 Health Check untuk memeriksa log group CloudWatch atas penolakan SSH.' }
    ],
    answer: 2,
    why: {
      en: 'CloudWatch Logs Metric Filters turn matching text/field patterns inside VPC Flow Logs (such as dstport=22 and action=REJECT) into numerical Custom CloudWatch Metrics in real time, which directly drive CloudWatch Alarms and Amazon SNS / EventBridge notifications.',
      id: 'CloudWatch Logs Metric Filters mengubah pola log pada VPC Flow Logs (mis. dstport=22 dan action=REJECT) menjadi Custom CloudWatch Metric secara real-time, yang langsung memicu CloudWatch Alarm dan notifikasi Amazon SNS.'
    },
    wrong: [
      { en: 'Manual Logs Insights queries are not automated alerting.', id: 'Query Logs Insights manual bukan mekanisme alerting otomatis.' },
      { en: 'ENA ethtool metrics count hardware bandwidth/PPS/conntrack drops, not SG/NACL port-22 REJECT flow log lines.', id: 'Metrik ethtool ENA menghitung drop hardware bandwidth/PPS/conntrack, bukan baris REJECT port 22 di Flow Logs.' },
      { en: '', id: '' },
      { en: 'Route 53 Health Checks can monitor an existing CloudWatch Alarm, not parse raw CloudWatch Logs directly.', id: 'Route 53 Health Check hanya membaca status CloudWatch Alarm, bukan mem-parsing isi CloudWatch Logs.' }
    ],
    keywords: [
      ['VPC Flow Logs to Amazon CloudWatch Logs', 'ubah pola log Flow Logs jadi angka metrik', 'CloudWatch Logs Metric Filter → Custom Metric'],
      ['more than 100 rejected inbound SSH (port 22) connection attempts', 'alert otomatis ambang batas', 'CloudWatch Alarm + Amazon SNS']
    ],
    tip: {
      en: 'Alert on patterns inside CloudWatch Logs (Flow Logs / CloudTrail) → Metric Filter → Custom Metric → CloudWatch Alarm → SNS.',
      id: 'Alert dari pola di CloudWatch Logs (Flow Logs / CloudTrail) → Metric Filter → Custom Metric → CloudWatch Alarm → SNS.'
    }
  },
  {
    id: 'ans-d4-16',
    domain: 4,
    task: '4.2',
    q: {
      en: 'During a post-incident audit, security investigators discover that a sensitive database Security Group was temporarily opened to `0.0.0.0/0` on port 3306 for 18 minutes last Tuesday and then closed again. Investigators need to prove WHO opened it, from what source IP, and see the exact historical before-and-after Security Group JSON configuration. Which two AWS services provide this complete audit evidence?',
      id: 'Saat audit pasca-insiden, tim investigasi menemukan sebuah Security Group database sensitif sempat dibuka ke `0.0.0.0/0` di port 3306 selama 18 menit Selasa lalu lalu ditutup kembali. Investigator perlu membuktikan SIAPA yang membukanya, dari IP sumber mana, serta melihat riwayat konfigurasi JSON Security Group sebelum dan sesudahnya. Dua layanan AWS mana yang menyediakan bukti audit lengkap ini?'
    },
    options: [
      { en: 'VPC Flow Logs and VPC Traffic Mirroring.', id: 'VPC Flow Logs dan VPC Traffic Mirroring.' },
      { en: 'AWS Trusted Advisor and Amazon CloudFront Access Logs.', id: 'AWS Trusted Advisor dan Amazon CloudFront Access Logs.' },
      { en: 'AWS Transit Gateway Network Manager and VPC Reachability Analyzer.', id: 'AWS Transit Gateway Network Manager dan VPC Reachability Analyzer.' },
      { en: 'AWS CloudTrail (logging the AuthorizeSecurityGroupIngress / RevokeSecurityGroupIngress API calls, IAM principal, timestamp, and caller IP) and AWS Config (recording the historical configuration timeline and before/after Security Group snapshots).', id: 'AWS CloudTrail (mencatat panggilan API AuthorizeSecurityGroupIngress / RevokeSecurityGroupIngress, IAM principal, waktu, dan IP pemanggil) serta AWS Config (merekam linimasa riwayat konfigurasi dan snapshot Security Group sebelum/sesudah).' }
    ],
    answer: 3,
    why: {
      en: 'AWS CloudTrail answers "WHO did WHAT API action, WHEN, and from WHICH IP" (AuthorizeSecurityGroupIngress), while AWS Config records the full point-in-time configuration history and resource relationships so auditors can inspect the exact Security Group state during those 18 minutes.',
      id: 'AWS CloudTrail menjawab "SIAPA melakukan aksi API APA, KAPAN, dan dari IP MANA", sedangkan AWS Config menyimpan linimasa riwayat konfigurasi resource sehingga auditor bisa melihat bentuk persis Security Group selama 18 menit tersebut.'
    },
    wrong: [
      { en: 'VPC Flow Logs and Traffic Mirroring record data-plane packets, not control-plane IAM API changes or Security Group config history.', id: 'VPC Flow Logs dan Traffic Mirroring hanya mencatat paket data-plane, bukan panggilan API IAM atau riwayat konfigurasi SG.' },
      { en: 'Trusted Advisor checks current live state (it would miss an already-closed 18-minute window) and CloudFront logs web hits.', id: 'Trusted Advisor hanya mengecek kondisi saat ini (melewatkan celah 18 menit yang sudah ditutup), dan CloudFront mencatat akses web.' },
      { en: 'Network Manager and Reachability Analyzer do not record IAM caller identities or historical Security Group configuration snapshots.', id: 'Network Manager dan Reachability Analyzer tidak mencatat identitas IAM pemanggil atau snapshot riwayat Security Group.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['WHO opened it, from what source IP', 'audit siapa melakukan panggilan API control-plane', 'AWS CloudTrail'],
      ['exact historical before-and-after Security Group JSON configuration', 'riwayat perubahan konfigurasi resource', 'AWS Config']
    ],
    tip: {
      en: 'WHO changed a network setting (API audit) → AWS CloudTrail · Historical before/after config state & compliance timeline → AWS Config.',
      id: 'SIAPA yang mengubah konfigurasi jaringan → AWS CloudTrail · Riwayat state konfigurasi sebelum/sesudah → AWS Config.'
    }
  },
  {
    id: 'ans-d4-17',
    domain: 4,
    task: '4.2',
    q: {
      en: 'An auditor reviews VPC Flow Logs for a private subnet whose EC2 instances connect to external partners through a NAT Gateway. With the default Flow Logs format, every outbound log line on the NAT Gateway ENI shows the NAT Gateway private IP as `srcaddr`, making it impossible to identify which specific backend EC2 instance initiated a suspicious outbound connection. How should the engineer upgrade the Flow Logs configuration?',
      id: 'Seorang auditor meninjau VPC Flow Logs untuk private subnet yang instance EC2-nya mengakses mitra eksternal lewat NAT Gateway. Dengan format default Flow Logs, setiap baris log keluar pada ENI NAT Gateway menampilkan IP privat NAT Gateway sebagai `srcaddr`, sehingga tidak ketahuan EC2 backend mana yang memulai koneksi mencurigakan. Bagaimana engineer harus memperbarui konfigurasi Flow Logs?'
    },
    options: [
      { en: 'Configure a custom VPC Flow Logs format that includes `pkt-srcaddr` and `pkt-dstaddr` (alongside `srcaddr`, `dstaddr`, `flow-direction`, and `traffic-path`) so both the pre-NAT source EC2 IP and final destination IP appear in the audit logs.', id: 'Konfigurasikan custom format VPC Flow Logs yang menyertakan `pkt-srcaddr` dan `pkt-dstaddr` (bersama `srcaddr`, `dstaddr`, `flow-direction`, dan `traffic-path`) agar IP EC2 sumber sebelum NAT dan IP tujuan akhir sama-sama tampil di log audit.' },
      { en: 'Switch the NAT Gateway to a Public VIF on Direct Connect so Flow Logs show private IPs.', id: 'Ganti NAT Gateway dengan Public VIF di Direct Connect agar Flow Logs menampilkan IP privat.' },
      { en: 'Disable NAT Gateway SNAT translation so private RFC 1918 EC2 IPs route directly across the public internet.', id: 'Matikan translasi SNAT NAT Gateway agar IP privat RFC 1918 EC2 langsung merutekan ke internet publik.' },
      { en: 'Enable Route 53 Public DNS query logging in us-east-1 to map NAT Gateway flows back to EC2 instances.', id: 'Aktifkan Route 53 Public DNS query logging di us-east-1 untuk memetakan aliran NAT Gateway ke EC2.' }
    ],
    answer: 0,
    why: {
      en: 'When traffic passes through an intermediate translation/balancing ENI (NAT Gateway, Transit Gateway, or NLB), default `srcaddr`/`dstaddr` reflect the intermediate hop IP. Extended VPC Flow Logs fields `pkt-srcaddr` and `pkt-dstaddr` reveal the original packet-level source EC2 IP and destination IP for accurate security auditing.',
      id: 'Saat trafik melewati ENI perantara (NAT Gateway, TGW, NLB), `srcaddr`/`dstaddr` default menampilkan IP hop perantara. Extended fields `pkt-srcaddr` dan `pkt-dstaddr` mengungkap IP asli EC2 sumber sebelum NAT dan IP tujuan sebenarnya untuk audit forensik.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'Direct Connect Public VIF is for on-premises access to AWS public endpoints, not auditing VPC NAT Gateway flows.', id: 'Direct Connect Public VIF untuk akses on-prem ke endpoint publik AWS, bukan audit aliran NAT Gateway VPC.' },
      { en: 'RFC 1918 private IPs are unroutable on the public internet and NAT Gateway SNAT cannot be disabled.', id: 'IP privat RFC 1918 tidak bisa dirutekan di internet publik dan SNAT pada NAT Gateway tidak bisa dimatikan.' },
      { en: 'Public DNS query logging records external queries to your Public Hosted Zone, not outbound VPC NAT flows.', id: 'Public DNS query logging hanya mencatat query eksternal ke Public Hosted Zone, bukan aliran NAT VPC.' }
    ],
    keywords: [
      ['shows the NAT Gateway private IP as `srcaddr`', 'IP asli EC2 tertutup oleh IP NAT Gateway di format default', 'Extended fields pkt-srcaddr & pkt-dstaddr'],
      ['identify which specific backend EC2 instance initiated a suspicious outbound connection', 'audit sumber asli di balik NAT/NLB', 'Custom VPC Flow Logs format (pkt-srcaddr, pkt-dstaddr)']
    ],
    tip: {
      en: 'See original EC2 IP behind a NAT Gateway or NLB in Flow Logs → Extended/custom fields `pkt-srcaddr` and `pkt-dstaddr`!',
      id: 'Lihat IP EC2 asli di balik NAT Gateway atau NLB di Flow Logs → Extended/custom fields `pkt-srcaddr` dan `pkt-dstaddr`!'
    }
  },
  {
    id: 'ans-d4-18',
    domain: 4,
    task: '4.2',
    q: {
      en: 'A security architect configures VPC Traffic Mirroring to send mirrored packets from 200 Nitro EC2 instances to a central forensic appliance behind a Network Load Balancer. To keep the forensic appliance storage and bandwidth costs under control, analysts only need the first 128 bytes of each TCP/HTTPS packet header (not the full encrypted 1500-byte payload) and want to ignore noisy health-check traffic on port 8080. Which Traffic Mirroring features handle this?',
      id: 'Seorang arsitek keamanan mengonfigurasi VPC Traffic Mirroring untuk mengirim salinan paket dari 200 instance EC2 Nitro ke appliance forensik pusat di belakang NLB. Agar biaya storage dan bandwidth tetap hemat, analis hanya butuh 128 byte pertama header setiap paket TCP/HTTPS (bukan seluruh payload terenkripsi 1500 byte) dan ingin mengabaikan trafik health check di port 8080. Fitur Traffic Mirroring mana yang menanganinya?'
    },
    options: [
      { en: 'Configure a Network ACL to truncate packets to 128 bytes before mirroring.', id: 'Konfigurasikan Network ACL untuk memotong paket menjadi 128 byte sebelum di-mirror.' },
      { en: 'Configure the Traffic Mirror Filter with specific inbound/outbound accept/reject rules (excluding port 8080) AND set the Packet Length (truncation) parameter on the Traffic Mirror Session to 128 bytes.', id: 'Konfigurasikan Traffic Mirror Filter dengan aturan accept/reject spesifik (mengecualikan port 8080) DAN atur parameter Packet Length (truncation) pada Traffic Mirror Session menjadi 128 byte.' },
      { en: 'Set the production EC2 ENI MTU down to 128 bytes so only small packets cross the VPC.', id: 'Turunkan MTU ENI EC2 produksi menjadi 128 byte agar hanya paket kecil yang melintasi VPC.' },
      { en: 'Replace VPC Traffic Mirroring with VPC Flow Logs because Flow Logs capture the first 128 bytes of payload.', id: 'Ganti VPC Traffic Mirroring dengan VPC Flow Logs karena Flow Logs menangkap 128 byte pertama payload.' }
    ],
    answer: 1,
    why: {
      en: 'VPC Traffic Mirroring includes Traffic Mirror Filters (allowing/rejecting specific protocols, CIDRs, and port ranges like excluding port 8080) AND a Traffic Mirror Session Packet Length parameter that truncates mirrored copies (e.g., to 128 bytes) without affecting production packets at all.',
      id: 'VPC Traffic Mirroring menyediakan Traffic Mirror Filter (memfilter protokol/port tertentu termasuk mengecualikan port 8080) DAN parameter Packet Length pada Traffic Mirror Session untuk memotong (truncate) panjang salinan paket ke 128 byte tanpa memengaruhi trafik produksi.'
    },
    wrong: [
      { en: 'Network ACLs can only allow or drop entire packets; they cannot truncate packets.', id: 'Network ACL hanya mengizinkan atau membuang paket utuh, tidak bisa memotong (truncate) isi paket.' },
      { en: '', id: '' },
      { en: 'Lowering production ENI MTU to 128 bytes is invalid/destructive and would cripple live application traffic.', id: 'Menurunkan MTU ENI produksi ke 128 byte merusak trafik produksi.' },
      { en: 'VPC Flow Logs never capture raw packet bytes or payload headers—only aggregated IP flow metadata.', id: 'VPC Flow Logs tidak pernah menangkap byte header/payload paket mentah—hanya metadata aliran IP.' }
    ],
    keywords: [
      ['first 128 bytes of each TCP/HTTPS packet header', 'potong panjang salinan paket Traffic Mirroring', 'Traffic Mirror Session Packet Length (truncation)'],
      ['ignore noisy health-check traffic on port 8080', 'filter port/protokol sebelum di-mirror', 'Traffic Mirror Filter']
    ],
    tip: {
      en: 'Optimize VPC Traffic Mirroring volume → Traffic Mirror Filter (port/CIDR rules) + Session Packet Length (truncation).',
      id: 'Optimalkan volume VPC Traffic Mirroring → Traffic Mirror Filter (aturan port/CIDR) + Session Packet Length (truncation).'
    }
  },
  {
    id: 'ans-d4-19',
    domain: 4,
    task: '4.2',
    q: {
      en: 'A security team operates AWS Network Firewall in a centralized Inspection VPC and needs separate visibility into (a) every packet that triggered an IDS/IPS Suricata alert or drop rule, (b) summary records of all network flows traversing the firewall, and (c) TLS handshake metadata such as SNI hostnames. Which AWS Network Firewall logging configuration provides all three?',
      id: 'Tim keamanan mengoperasikan AWS Network Firewall di Inspection VPC terpusat dan membutuhkan visibilitas terpisah untuk (a) setiap paket yang memicu aturan alert/drop Suricata IDS/IPS, (b) ringkasan semua aliran jaringan yang melewati firewall, dan (c) metadata handshake TLS seperti hostname SNI. Konfigurasi logging AWS Network Firewall mana yang menyediakan ketiganya?'
    },
    options: [
      { en: 'Enable VPC Flow Logs on the Network Firewall subnet only, because Flow Logs automatically include Suricata alerts and TLS SNI.', id: 'Aktifkan VPC Flow Logs di subnet Network Firewall saja, karena Flow Logs otomatis menyertakan alert Suricata dan TLS SNI.' },
      { en: 'Enable CloudTrail Data Events on the Network Firewall ARN to capture every packet flow and TLS SNI.', id: 'Aktifkan CloudTrail Data Events pada ARN Network Firewall untuk menangkap setiap aliran paket dan TLS SNI.' },
      { en: 'Configure AWS Network Firewall Logging with all three log types enabled—Alert logs, Flow logs, and TLS logs—delivering to Amazon S3, CloudWatch Logs, or Amazon Data Firehose.', id: 'Konfigurasikan AWS Network Firewall Logging dengan ketiga tipe log aktif—Alert logs, Flow logs, dan TLS logs—dikirim ke Amazon S3, CloudWatch Logs, atau Amazon Data Firehose.' },
      { en: 'Enable ALB Access Logs on the Inspection VPC Transit Gateway attachment.', id: 'Aktifkan ALB Access Logs pada attachment Transit Gateway Inspection VPC.' }
    ],
    answer: 2,
    why: {
      en: 'AWS Network Firewall natively provides three distinct data-plane log streams—Alert logs (Suricata rule matches/drops), Flow logs (all stateful network flows), and TLS logs (TLS handshake/SNI inspection events)—each deliverable independently to S3, CloudWatch Logs, or Amazon Data Firehose.',
      id: 'AWS Network Firewall secara native menyediakan tiga jenis log data-plane: Alert logs (kecocokan/drop aturan Suricata), Flow logs (semua aliran stateful), dan TLS logs (metadata handshake/SNI)—masing-masing dapat dikirim ke S3, CloudWatch Logs, atau Data Firehose.'
    },
    wrong: [
      { en: 'VPC Flow Logs do not contain Suricata alert signatures or TLS SNI hostnames.', id: 'VPC Flow Logs tidak memuat signature alert Suricata maupun hostname TLS SNI.' },
      { en: 'CloudTrail records management API calls (like updating a firewall policy), not data-plane packets or TLS SNI.', id: 'CloudTrail hanya mencatat panggilan API manajemen, bukan paket data-plane atau TLS SNI.' },
      { en: '', id: '' },
      { en: 'ALB Access Logs apply only to Application Load Balancers, not Transit Gateway attachments or Network Firewall.', id: 'ALB Access Logs hanya untuk Application Load Balancer, bukan attachment TGW atau Network Firewall.' }
    ],
    keywords: [
      ['Suricata alert or drop rule', 'log kecocokan aturan IDS/IPS Network Firewall', 'Network Firewall Alert logs'],
      ['TLS handshake metadata such as SNI hostnames', 'log inspeksi TLS/SNI', 'Network Firewall TLS logs (+ Flow logs ke S3/CW/Firehose)']
    ],
    tip: {
      en: 'AWS Network Firewall has 3 native log types: Alert logs (Suricata), Flow logs, and TLS logs → S3 / CloudWatch Logs / Data Firehose.',
      id: 'AWS Network Firewall punya 3 tipe log native: Alert logs (Suricata), Flow logs, dan TLS logs → S3 / CloudWatch Logs / Data Firehose.'
    }
  },
  {
    id: 'ans-d4-20',
    domain: 4,
    task: '4.2',
    q: {
      en: 'A compliance auditor asks the network team to prove that ZERO unintended network paths exist anywhere across 20 VPCs from an Internet Gateway directly to sensitive PCI-DSS database subnets—and wants to catch any future misconfiguration across the whole VPC fleet rather than manually testing one source-destination pair at a time. Which AWS VPC auditing tool evaluates broad network-wide access scope against compliance boundaries?',
      id: 'Seorang auditor kepatuhan meminta tim jaringan membuktikan bahwa TIDAK ADA satu pun jalur jaringan tak sengaja di seluruh 20 VPC dari Internet Gateway langsung menuju subnet database PCI-DSS—dan ingin mendeteksi misconfig di seluruh armada VPC sekaligus daripada menguji satu per satu pasangan sumber-tujuan secara manual. Alat audit VPC AWS mana yang mengevaluasi cakupan akses skala luas terhadap batas kepatuhan?'
    },
    options: [
      { en: 'Amazon VPC Traffic Mirroring running Wireshark on every database ENI.', id: 'Amazon VPC Traffic Mirroring yang menjalankan Wireshark di setiap ENI database.' },
      { en: 'AWS Cost Explorer network utilization reports.', id: 'Laporan utilisasi jaringan AWS Cost Explorer.' },
      { en: 'Route 53 Public DNS query logging in us-east-1.', id: 'Route 53 Public DNS query logging di us-east-1.' },
      { en: 'Amazon VPC Network Access Analyzer (using Network Access Scopes to detect unintended paths from Internet Gateways to PCI-tagged database resources across VPCs).', id: 'Amazon VPC Network Access Analyzer (memakai Network Access Scopes untuk mendeteksi jalur tak sengaja dari Internet Gateway ke resource database bertag PCI lintas VPC).' }
    ],
    answer: 3,
    why: {
      en: 'While VPC Reachability Analyzer tests a single specific source-to-destination path, Amazon VPC Network Access Analyzer evaluates broad declarative compliance scopes across entire VPCs/accounts (e.g., "find any path from any IGW to any resource tagged PCI=true") to prove zero unintended exposure.',
      id: 'Sementara VPC Reachability Analyzer menguji satu pasangan sumber-tujuan spesifik, Amazon VPC Network Access Analyzer mengevaluasi cakupan kepatuhan deklaratif skala luas lintas VPC/akun (mis. "temukan jalur apa pun dari IGW mana pun ke resource bertag PCI=true") untuk membuktikan nol eksposur tak sengaja.'
    },
    wrong: [
      { en: 'Traffic Mirroring observes live packets only; it cannot prove the absence of dormant misconfigured paths.', id: 'Traffic Mirroring hanya mengamati paket live, tidak bisa membuktikan ketiadaan jalur misconfig yang belum dilewati trafik.' },
      { en: 'Cost Explorer analyzes billing costs, not network security reachability compliance.', id: 'Cost Explorer menganalisis biaya tagihan, bukan kepatuhan keterjangkauan keamanan jaringan.' },
      { en: 'Public DNS query logging logs external DNS queries and does not audit VPC route tables, SG, or IGW paths.', id: 'Public DNS query logging hanya mencatat query DNS eksternal, bukan mengaudit jalur IGW/route table/SG VPC.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['ZERO unintended network paths exist anywhere across 20 VPCs', 'audit kepatuhan jalur tak sengaja skala luas', 'Amazon VPC Network Access Analyzer'],
      ['rather than manually testing one source-destination pair at a time', 'beda Network Access Analyzer vs Reachability Analyzer', 'Network Access Scopes (deklaratif lintas VPC)']
    ],
    tip: {
      en: 'Test 1 specific path (A → B) → VPC Reachability Analyzer · Audit ALL unintended paths across VPCs for compliance → VPC Network Access Analyzer.',
      id: 'Uji 1 jalur spesifik (A → B) → VPC Reachability Analyzer · Audit SEMUA jalur tak sengaja lintas VPC untuk kepatuhan → VPC Network Access Analyzer.'
    }
  },
  {
    id: 'ans-d4-21',
    domain: 4,
    task: '4.2',
    q: {
      en: 'A small startup on AWS Business Support wants quick, out-of-the-box automated security checks flagging VPC Security Groups with unrestricted ports (0.0.0.0/0 on SSH/RDP/DB ports), public S3 buckets, and approaching VPC/EIP service quota limits without writing custom Lambda scripts. Which AWS service provides these built-in checks?',
      id: 'Sebuah startup kecil pada AWS Business Support menginginkan pemeriksaan keamanan otomatis siap pakai untuk menandai VPC Security Group dengan port terbuka bebas (0.0.0.0/0 pada port SSH/RDP/DB), bucket S3 publik, serta kuota VPC/EIP yang hampir penuh tanpa menulis skrip Lambda kustom. Layanan AWS mana yang menyediakan pemeriksaan bawaan ini?'
    },
    options: [
      { en: 'AWS Trusted Advisor.', id: 'AWS Trusted Advisor.' },
      { en: 'AWS Direct Connect SiteLink.', id: 'AWS Direct Connect SiteLink.' },
      { en: 'Amazon CloudFront Origin Shield.', id: 'Amazon CloudFront Origin Shield.' },
      { en: 'AWS Global Accelerator Custom Routing.', id: 'AWS Global Accelerator Custom Routing.' }
    ],
    answer: 0,
    why: {
      en: 'AWS Trusted Advisor provides out-of-the-box automated checks across Security (unrestricted Security Group ports 0.0.0.0/0, open S3 buckets), Service Limits (VPCs, EIPs, Security Groups), Cost Optimization, Performance, and Fault Tolerance (full check set included with Business/Enterprise Support).',
      id: 'AWS Trusted Advisor menyediakan pemeriksaan best-practice otomatis siap pakai untuk Keamanan (port SG terbuka 0.0.0.0/0, S3 publik), Service Limits (kuota VPC/EIP), Biaya, Performa, dan Fault Tolerance.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'Direct Connect SiteLink routes between on-premises DX sites and performs no account security checks.', id: 'Direct Connect SiteLink untuk routing antar lokasi on-prem DX, bukan audit keamanan akun.' },
      { en: 'CloudFront Origin Shield is a centralized CDN caching layer, not a security audit tool.', id: 'CloudFront Origin Shield adalah lapisan cache CDN terpusat, bukan alat audit keamanan.' },
      { en: 'Global Accelerator Custom Routing maps edge ports to EC2 IPs and does not audit Security Groups or quotas.', id: 'Global Accelerator Custom Routing memetakan port edge ke IP EC2, bukan mengaudit SG atau kuota.' }
    ],
    keywords: [
      ['unrestricted ports (0.0.0.0/0 on SSH/RDP/DB ports)', 'cek otomatis port SG terbuka & best practice', 'AWS Trusted Advisor'],
      ['approaching VPC/EIP service quota limits', 'cek batas kuota layanan bawaan', 'AWS Trusted Advisor (Business/Enterprise Support)']
    ],
    tip: {
      en: 'Built-in best-practice audit for open 0.0.0.0/0 SG ports + service quota alerts → AWS Trusted Advisor.',
      id: 'Audit best-practice bawaan untuk port SG 0.0.0.0/0 terbuka + peringatan kuota layanan → AWS Trusted Advisor.'
    }
  },
  {
    id: 'ans-d4-22',
    domain: 4,
    task: '4.2',
    q: {
      en: 'An operations team runs a Transit Gateway connecting 30 VPCs, 4 Site-to-Site VPNs, and 2 Direct Connect links across 2 Regions. Security auditors want automated alerts whenever a VPN tunnel goes down, a Direct Connect BGP session changes state, or a new VPC attachment is added to the global network. Where do these global network topology and status events natively surface for alerting?',
      id: 'Tim operasional menjalankan Transit Gateway yang menyambungkan 30 VPC, 4 Site-to-Site VPN, dan 2 link Direct Connect di 2 Region. Auditor keamanan menginginkan alert otomatis setiap kali tunnel VPN down, sesi BGP Direct Connect berubah status, atau VPC attachment baru ditambahkan ke jaringan global. Di mana event topologi dan status jaringan global ini muncul secara native untuk alerting?'
    },
    options: [
      { en: 'Inside Amazon S3 Server Access Logs only.', id: 'Hanya di dalam Amazon S3 Server Access Logs.' },
      { en: 'In AWS Transit Gateway Network Manager Events (published natively to Amazon EventBridge, which can trigger CloudWatch Alarms, Amazon SNS, or Lambda incident workflows).', id: 'Di AWS Transit Gateway Network Manager Events (diterbitkan secara native ke Amazon EventBridge, yang bisa memicu CloudWatch, Amazon SNS, atau workflow insiden Lambda).' },
      { en: 'Inside Route 53 Public DNS query logs in us-east-1.', id: 'Di dalam Route 53 Public DNS query logs di us-east-1.' },
      { en: 'Inside ALB Access Logs stored in Amazon S3.', id: 'Di dalam ALB Access Logs yang disimpan di Amazon S3.' }
    ],
    answer: 1,
    why: {
      en: 'AWS Transit Gateway Network Manager aggregates topology changes, BGP status updates, IPsec tunnel status changes, and attachment events across Regions and emits them directly to Amazon EventBridge for real-time alerting and audit logging.',
      id: 'AWS Transit Gateway Network Manager mengumpulkan perubahan topologi, status BGP, status tunnel IPsec, dan event attachment lintas Region lalu menerbitkannya langsung ke Amazon EventBridge untuk alerting dan log audit real-time.'
    },
    wrong: [
      { en: 'S3 Server Access Logs record HTTP object requests to S3 buckets, not global TGW/VPN/BGP state events.', id: 'S3 Server Access Logs hanya mencatat akses objek S3, bukan event status global TGW/VPN/BGP.' },
      { en: '', id: '' },
      { en: 'Route 53 Public DNS query logs capture internet DNS queries, not BGP or VPN tunnel events.', id: 'Route 53 Public DNS query logs mencatat query DNS internet, bukan event BGP atau tunnel VPN.' },
      { en: 'ALB Access Logs record HTTP/HTTPS web requests to an ALB, not hybrid TGW/VPN/DX topology events.', id: 'ALB Access Logs hanya mencatat request web ke ALB, bukan event topologi TGW/VPN/DX.' }
    ],
    keywords: [
      ['VPN tunnel goes down, a Direct Connect BGP session changes state, or a new VPC attachment is added', 'event status & topologi jaringan global', 'AWS Transit Gateway Network Manager Events'],
      ['automated alerts', 'routing event jaringan ke SNS/Lambda', 'Amazon EventBridge']
    ],
    tip: {
      en: 'Global TGW + VPN + DX topology & BGP state change alerting → TGW Network Manager Events → Amazon EventBridge → SNS.',
      id: 'Alerting perubahan topologi & status BGP global TGW + VPN + DX → TGW Network Manager Events → Amazon EventBridge → SNS.'
    }
  },
  {
    id: 'ans-d4-23',
    domain: 4,
    task: '4.3',
    q: {
      en: 'A banking regulator audits a hybrid architecture using an AWS Direct Connect Transit VIF connected to an AWS Transit Gateway. The auditor points out that AWS Direct Connect does NOT encrypt traffic by default and mandates end-to-end IPsec encryption over the Direct Connect link—while company security policy strictly forbids using any public IP addresses or Public VIFs. Which encryption architecture satisfies every constraint?',
      id: 'Seorang regulator perbankan mengaudit arsitektur hybrid yang memakai AWS Direct Connect Transit VIF ke AWS Transit Gateway. Auditor menegaskan bahwa AWS Direct Connect TIDAK mengenkripsi trafik secara default dan mewajibkan enkripsi IPsec end-to-end di atas link Direct Connect—sementara kebijakan keamanan melarang penggunaan alamat IP publik atau Public VIF sama sekali. Arsitektur enkripsi mana yang memenuhi semua syarat?'
    },
    options: [
      { en: 'Create a Direct Connect Public VIF and run a public IP Site-to-Site VPN over it.', id: 'Buat Direct Connect Public VIF lalu jalankan Site-to-Site VPN ber-IP publik di atasnya.' },
      { en: 'Enable TLS 1.3 directly on the Direct Connect Gateway console toggle.', id: 'Aktifkan TLS 1.3 langsung pada tombol pengaturan console Direct Connect Gateway.' },
      { en: 'Configure Private IP AWS Site-to-Site VPN over the Direct Connect Transit VIF attached to the AWS Transit Gateway, establishing IPsec tunnels using strictly private RFC 1918 IP addresses.', id: 'Konfigurasikan Private IP AWS Site-to-Site VPN di atas Direct Connect Transit VIF yang terpasang ke AWS Transit Gateway, membangun tunnel IPsec sepenuhnya memakai alamat IP privat RFC 1918.' },
      { en: 'Use AWS Direct Connect SiteLink because SiteLink automatically enables Layer 3 IPsec encryption into VPCs.', id: 'Gunakan AWS Direct Connect SiteLink karena SiteLink otomatis mengaktifkan enkripsi IPsec Layer 3 hingga ke VPC.' }
    ],
    answer: 2,
    why: {
      en: 'AWS Direct Connect is NOT encrypted by default. Private IP Site-to-Site VPN (supported on AWS Transit Gateway over a Direct Connect Transit VIF) runs end-to-end Layer 3 IPsec tunnels using completely private RFC 1918 outer tunnel IPs—eliminating the need for public IPs or Public VIFs.',
      id: 'AWS Direct Connect TIDAK terenkripsi secara default. Private IP Site-to-Site VPN (didukung di AWS Transit Gateway lewat DX Transit VIF) menjalankan tunnel IPsec Layer 3 end-to-end memakai alamat IP privat RFC 1918 sepenuhnya tanpa membutuhkan IP publik atau Public VIF.'
    },
    wrong: [
      { en: 'A Public VIF + public IP VPN violates the strict rule forbidding public IP addresses and Public VIFs.', id: 'Public VIF + VPN IP publik melanggar larangan penggunaan IP publik dan Public VIF.' },
      { en: 'Direct Connect Gateway has no TLS 1.3 encryption toggle.', id: 'Direct Connect Gateway tidak memiliki tombol enkripsi TLS 1.3.' },
      { en: '', id: '' },
      { en: 'Direct Connect SiteLink provides site-to-site routing across AWS backbone; it does not provide end-to-end IPsec encryption into VPCs.', id: 'Direct Connect SiteLink untuk routing site-to-site di backbone AWS, bukan enkripsi IPsec ke VPC.' }
    ],
    keywords: [
      ['AWS Direct Connect does NOT encrypt traffic by default', 'wajib enkripsi IPsec di atas DX', 'Private IP Site-to-Site VPN over Direct Connect'],
      ['strictly forbids using any public IP addresses or Public VIFs', 'tanpa IP publik / tanpa Public VIF', 'Private IP VPN di atas Transit VIF pada Transit Gateway']
    ],
    tip: {
      en: 'IPsec over Direct Connect WITHOUT public IPs or Public VIF → Private IP Site-to-Site VPN over Transit VIF (on Transit Gateway)!',
      id: 'IPsec di atas Direct Connect TANPA IP publik / Public VIF → Private IP Site-to-Site VPN di atas Transit VIF (di Transit Gateway)!'
    }
  },
  {
    id: 'ans-d4-24',
    domain: 4,
    task: '4.3',
    q: {
      en: 'A capital markets firm operates a 100 Gbps Dedicated Direct Connect link at a colocation facility and wants wire-speed Layer 2 encryption protecting the physical cross-connect hop between its on-premises router and the AWS Direct Connect router—without suffering the ~1.25 Gbps per-tunnel bottleneck and MTU reduction of IPsec VPN. What technology meets this requirement, and what is its exact scope?',
      id: 'Sebuah perusahaan pasar modal mengoperasikan koneksi Dedicated Direct Connect 100 Gbps di fasilitas colocation dan menginginkan enkripsi Layer 2 kecepatan line-rate untuk melindungi hop fisik cross-connect antara router on-premises dan router AWS Direct Connect—tanpa terkena bottleneck ~1,25 Gbps per tunnel dan penurunan MTU IPsec VPN. Teknologi mana yang tepat, dan apa batasan cakupannya?'
    },
    options: [
      { en: 'Enable MACsec on a Hosted Direct Connect connection; it encrypts traffic end-to-end all the way to EC2 instances.', id: 'Aktifkan MACsec pada koneksi Hosted Direct Connect; fitur ini mengenkripsi trafik end-to-end sampai ke instance EC2.' },
      { en: 'Enable AWS Private CA directly on the 802.1Q VLAN tag.', id: 'Aktifkan AWS Private CA langsung pada tag VLAN 802.1Q.' },
      { en: 'Use Transit Gateway Connect GRE tunnels because GRE natively performs AES-256 wire-speed encryption.', id: 'Gunakan tunnel GRE Transit Gateway Connect karena GRE secara native melakukan enkripsi AES-256 kecepatan line-rate.' },
      { en: 'Enable IEEE 802.1AE MACsec on the supported 100 Gbps Dedicated Direct Connect port (using a Connection Key Name/CKN and Connectivity Association Key/CAK); note that MACsec provides line-rate Layer 2 encryption on the hop between customer router and AWS DX router (not end-to-end into the VPC).', id: 'Aktifkan IEEE 802.1AE MACsec pada port Dedicated Direct Connect 100 Gbps yang mendukung (memakai CKN/CAK); catat bahwa MACsec memberi enkripsi Layer 2 line-rate pada hop antara router pelanggan dan router AWS DX (bukan end-to-end sampai ke dalam VPC).' }
    ],
    answer: 3,
    why: {
      en: 'MACsec (IEEE 802.1AE) provides line-rate Layer 2 encryption on supported Dedicated Direct Connect ports (10/100/400 Gbps) without IPsec tunnel throughput caps. Crucially, MACsec encrypts the physical hop between the customer router and the AWS Direct Connect router—combine with TLS/IPsec if end-to-end encryption all the way to EC2 is also required.',
      id: 'MACsec (IEEE 802.1AE) memberi enkripsi Layer 2 kecepatan penuh (line-rate) pada port Dedicated Direct Connect yang mendukung (10/100/400 Gbps) tanpa batas throughput IPsec. Catatan penting: MACsec mengenkripsi hop fisik colocation antara router pelanggan dan router AWS DX (bukan end-to-end hingga EC2).'
    },
    wrong: [
      { en: 'MACsec is only supported on compatible Dedicated Direct Connect ports (not Hosted connections) and encrypts the L2 colocation hop, not end-to-end to EC2.', id: 'MACsec hanya didukung pada port Dedicated DX tertentu (bukan Hosted) dan hanya mengenkripsi hop L2 colocation, bukan end-to-end ke EC2.' },
      { en: 'AWS Private CA issues X.509 certificates and does not encrypt 802.1Q VLAN frames.', id: 'AWS Private CA menerbitkan sertifikat X.509 dan tidak mengenkripsi frame VLAN 802.1Q.' },
      { en: 'GRE provides encapsulation only and has ZERO built-in encryption.', id: 'GRE hanya menyediakan enkapsulasi dan TIDAK memiliki enkripsi bawaan sama sekali.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['100 Gbps Dedicated Direct Connect', 'enkripsi L2 kecepatan penuh di port Dedicated DX', 'MACsec (IEEE 802.1AE)'],
      ['physical cross-connect hop', 'cakupan MACsec (hop colocation)', 'Router pelanggan ↔ router AWS DX (bukan end-to-end VPC)']
    ],
    tip: {
      en: 'MACsec = line-rate Layer 2 encryption on supported Dedicated DX ports (10/100/400 Gbps) for the customer-router ↔ AWS-DX-router hop.',
      id: 'MACsec = enkripsi L2 line-rate di port Dedicated DX yang mendukung (10/100/400 Gbps) untuk hop router pelanggan ↔ router AWS DX.'
    }
  },
  {
    id: 'ans-d4-25',
    domain: 4,
    task: '4.3',
    q: {
      en: 'A single-VPC company connects its on-premises office to a Virtual Private Gateway (VGW) via an existing Direct Connect connection (no Transit Gateway) and must add IPsec encryption over Direct Connect quickly to satisfy an auditor. Which Direct Connect Virtual Interface and VPN combination works with a VGW?',
      id: 'Sebuah perusahaan dengan satu VPC menghubungkan kantor on-premises ke Virtual Private Gateway (VGW) lewat koneksi Direct Connect (tanpa Transit Gateway) dan harus cepat menambahkan enkripsi IPsec di atas Direct Connect demi memenuhi auditor. Kombinasi Direct Connect Virtual Interface dan VPN mana yang bekerja dengan VGW?'
    },
    options: [
      { en: 'Create a Direct Connect Public VIF to reach the AWS Site-to-Site VPN public endpoint IP addresses privately over the Direct Connect fiber, and terminate the IPsec Site-to-Site VPN tunnels on the VGW.', id: 'Buat Direct Connect Public VIF untuk menjangkau alamat IP publik endpoint AWS Site-to-Site VPN secara privat lewat fiber Direct Connect, lalu terminasi tunnel IPsec Site-to-Site VPN pada VGW.' },
      { en: 'Run Private IP Site-to-Site VPN directly on the VGW over a Private VIF.', id: 'Jalankan Private IP Site-to-Site VPN langsung pada VGW di atas Private VIF.' },
      { en: 'Create a Direct Connect Transit VIF attached directly to the VGW.', id: 'Buat Direct Connect Transit VIF yang dipasang langsung ke VGW.' },
      { en: 'Attach AWS Shield Advanced to the Private VIF to enable IPsec encryption.', id: 'Pasang AWS Shield Advanced ke Private VIF untuk mengaktifkan enkripsi IPsec.' }
    ],
    answer: 0,
    why: {
      en: 'Private IP VPN over Direct Connect is only supported on AWS Transit Gateway (via Transit VIF). When terminating on a VGW (single VPC without TGW), the classic AWS pattern is running AWS Site-to-Site VPN over a Direct Connect Public VIF (so the public VPN endpoint IPs traverse the private DX fiber instead of the public internet).',
      id: 'Private IP VPN over DX hanya didukung di Transit Gateway (Transit VIF). Jika hanya memakai VGW tanpa TGW, pola standarnya adalah menjalankan AWS Site-to-Site VPN di atas Direct Connect Public VIF agar endpoint IPsec VPN melewati fiber privat DX.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'Private IP VPN over Direct Connect is supported only on AWS Transit Gateway (via Transit VIF), not on VGW/Private VIF.', id: 'Private IP VPN over Direct Connect hanya didukung di Transit Gateway (lewat Transit VIF), bukan di VGW/Private VIF.' },
      { en: 'A Direct Connect Transit VIF can only attach to a Transit Gateway via a Direct Connect Gateway—never to a VGW.', id: 'Transit VIF hanya bisa menuju Transit Gateway lewat Direct Connect Gateway—tidak pernah ke VGW.' },
      { en: 'Shield Advanced protects against DDoS attacks and does not provide IPsec VPN encryption.', id: 'Shield Advanced melindungi dari DDoS, bukan menyediakan enkripsi IPsec VPN.' }
    ],
    keywords: [
      ['Virtual Private Gateway (VGW)', 'IPsec over DX tanpa Transit Gateway', 'Direct Connect Public VIF + Site-to-Site VPN ke VGW'],
      ['add IPsec encryption over Direct Connect', 'beda VGW (Public VIF) vs TGW (Private IP VPN / Transit VIF)', 'Public VIF → endpoint VPN VGW']
    ],
    tip: {
      en: 'IPsec over DX: Single VPC / VGW → Public VIF + Site-to-Site VPN · Transit Gateway (no public IP) → Transit VIF + Private IP VPN.',
      id: 'IPsec di atas DX: 1 VPC / VGW → Public VIF + Site-to-Site VPN · Transit Gateway (tanpa IP publik) → Transit VIF + Private IP VPN.'
    }
  },
  {
    id: 'ans-d4-26',
    domain: 4,
    task: '4.3',
    q: {
      en: 'An enterprise with 40 AWS accounts wants to enforce mutual TLS (mTLS) across internal microservices using non-public `.corp.internal` domain names and issue client TLS certificates for AWS Client VPN users, without running self-managed OpenSSL/ADCS CA servers on EC2. Which AWS service should be centrally deployed and shared across the 40 accounts?',
      id: 'Sebuah perusahaan dengan 40 akun AWS ingin menegakkan mutual TLS (mTLS) antar microservice internal memakai domain non-publik `.corp.internal` dan menerbitkan sertifikat TLS klien untuk pengguna AWS Client VPN, tanpa mengelola server CA OpenSSL/ADCS sendiri di EC2. Layanan AWS mana yang harus di-deploy terpusat dan dibagikan ke 40 akun tersebut?'
    },
    options: [
      { en: 'Public certificates issued by AWS Certificate Manager (ACM) for `.corp.internal`.', id: 'Sertifikat publik yang diterbitkan AWS Certificate Manager (ACM) untuk `.corp.internal`.' },
      { en: 'AWS Private Certificate Authority (AWS Private CA, formerly ACM PCA) created in a central Security account, shared across AWS Organizations via AWS RAM, and integrated with ACM for automated private certificate issuance and renewal.', id: 'AWS Private Certificate Authority (AWS Private CA, dulu ACM PCA) yang dibuat di akun Security pusat, dibagikan lintas AWS Organizations lewat AWS RAM, dan terintegrasi dengan ACM untuk penerbitan serta pembaruan sertifikat privat otomatis.' },
      { en: 'AWS KMS symmetric customer managed keys attached directly to ALB listeners.', id: 'Symmetric customer managed key AWS KMS yang dipasang langsung ke listener ALB.' },
      { en: 'Amazon Route 53 DNSSEC Key-Signing Keys distributed to EC2 instances.', id: 'Key-Signing Key DNSSEC Amazon Route 53 yang didistribusikan ke instance EC2.' }
    ],
    answer: 1,
    why: {
      en: 'Public ACM certificates cannot be issued for private non-public domains like `.corp.internal` or for user Client VPN certificates. AWS Private CA (formerly ACM PCA) provides a managed private PKI that can be shared across AWS accounts via AWS RAM to issue private mTLS and Client VPN certificates without managing CA servers.',
      id: 'Sertifikat publik ACM tidak bisa diterbitkan untuk domain privat seperti `.corp.internal` atau sertifikat klien Client VPN. AWS Private CA (dulu ACM PCA) menyediakan PKI privat terkelola yang bisa dibagikan lintas akun via AWS RAM untuk mTLS internal dan Client VPN.'
    },
    wrong: [
      { en: 'Public CAs (including ACM public certs) are prohibited from issuing certificates for non-public internal domains like `.corp.internal`.', id: 'CA publik (termasuk ACM publik) dilarang menerbitkan sertifikat untuk domain privat seperti `.corp.internal`.' },
      { en: '', id: '' },
      { en: 'KMS symmetric keys encrypt data at rest; they are not X.509 TLS certificates for ALB/mTLS.', id: 'KMS symmetric key dipakai untuk enkripsi data at rest, bukan sertifikat X.509 TLS untuk ALB/mTLS.' },
      { en: 'DNSSEC KSKs sign public DNS records and cannot issue X.509 mTLS or Client VPN certificates.', id: 'KSK DNSSEC menandatangani record DNS publik, bukan menerbitkan sertifikat X.509 mTLS atau Client VPN.' }
    ],
    keywords: [
      ['non-public `.corp.internal` domain names', 'sertifikat TLS privat / mTLS internal / Client VPN', 'AWS Private CA (dulu ACM PCA)'],
      ['shared across the 40 accounts', 'PKI privat terpusat lintas akun', 'AWS Private CA + AWS RAM']
    ],
    tip: {
      en: 'Public TLS certs (auto-renew) → ACM · Internal `.internal` domains / mTLS / Client VPN PKI → AWS Private CA (formerly ACM PCA) + AWS RAM.',
      id: 'Sertifikat TLS publik → ACM · Domain internal / mTLS / Client VPN PKI → AWS Private CA (dulu ACM PCA) + AWS RAM.'
    }
  },
  {
    id: 'ans-d4-27',
    domain: 4,
    task: '4.3',
    q: {
      en: 'A compliance mandate requires that EVERY connection to an Amazon S3 bucket storing customer financial statements and EVERY connection to an Amazon RDS for PostgreSQL database MUST be encrypted in transit using TLS—rejecting any accidental plaintext HTTP or non-SSL database connections. Which two native controls enforce encryption in transit strictly?',
      id: 'Aturan kepatuhan mewajibkan SETIAP koneksi ke bucket Amazon S3 penyimpan laporan keuangan pelanggan dan SETIAP koneksi ke database Amazon RDS for PostgreSQL WAJIB terenkripsi in transit memakai TLS—menolak koneksi HTTP plaintext atau koneksi DB non-SSL yang tak sengaja terjadi. Dua kontrol native mana yang menegakkan enkripsi in transit secara ketat?'
    },
    options: [
      { en: 'Enable S3 Default Encryption (SSE-S3) and enable EBS/RDS KMS storage encryption.', id: 'Aktifkan S3 Default Encryption (SSE-S3) dan aktifkan enkripsi storage KMS EBS/RDS.' },
      { en: 'Attach a Security Group allowing TCP port 80 on S3 and TCP port 5432 on RDS.', id: 'Pasang Security Group yang mengizinkan TCP port 80 di S3 dan TCP port 5432 di RDS.' },
      { en: 'Add an S3 bucket policy with an explicit `Deny` whenever `aws:SecureTransport` is `false`, AND set the RDS PostgreSQL parameter group parameter `rds.force_ssl` to `1` (requiring clients to connect over SSL/TLS).', id: 'Tambahkan bucket policy S3 dengan `Deny` eksplisit saat `aws:SecureTransport` bernilai `false`, DAN atur parameter RDS PostgreSQL parameter group `rds.force_ssl` menjadi `1` (mewajibkan klien memakai SSL/TLS).' },
      { en: 'Enable S3 Object Lock Compliance mode and RDS Multi-AZ deployment.', id: 'Aktifkan mode S3 Object Lock Compliance dan deployment RDS Multi-AZ.' }
    ],
    answer: 2,
    why: {
      en: 'An S3 bucket policy denying any request where `aws:SecureTransport` is `false` strictly rejects plaintext HTTP calls to S3, while setting `rds.force_ssl = 1` in the RDS PostgreSQL DB parameter group (or `require_secure_transport = ON` in MySQL) strictly rejects non-TLS database connections.',
      id: 'Bucket policy S3 dengan `Deny` pada `aws:SecureTransport = false` menolak seluruh request HTTP plaintext ke S3, sementara parameter `rds.force_ssl = 1` di DB parameter group RDS PostgreSQL menolak semua koneksi database tanpa SSL/TLS.'
    },
    wrong: [
      { en: 'SSE-S3 and RDS KMS storage encryption protect data AT REST, not data IN TRANSIT.', id: 'SSE-S3 dan enkripsi storage KMS RDS hanya melindungi data AT REST, bukan data IN TRANSIT.' },
      { en: 'Security Groups do not apply to S3 buckets, and allowing port 5432 alone still permits unencrypted PostgreSQL sessions unless `rds.force_ssl=1` is enforced.', id: 'Security Group tidak menempel di S3, dan membuka port 5432 saja tetap meloloskan koneksi PostgreSQL tanpa TLS jika `rds.force_ssl` tidak aktif.' },
      { en: '', id: '' },
      { en: 'Object Lock enforces WORM immutability and Multi-AZ provides high availability—neither enforces TLS in transit.', id: 'Object Lock untuk retensi WORM dan Multi-AZ untuk ketersediaan tinggi—keduanya tidak memaksa TLS in transit.' }
    ],
    keywords: [
      ['rejecting any accidental plaintext HTTP', 'paksa HTTPS-only di Amazon S3', 'S3 Bucket Policy Deny aws:SecureTransport = false'],
      ['non-SSL database connections', 'paksa TLS in transit di RDS PostgreSQL', 'Parameter rds.force_ssl = 1']
    ],
    tip: {
      en: 'Enforce encryption in transit: S3 → Bucket Policy Deny `aws:SecureTransport: false` · RDS PostgreSQL → `rds.force_ssl = 1` (MySQL: `require_secure_transport = ON`).',
      id: 'Paksa enkripsi in transit: S3 → Bucket Policy Deny `aws:SecureTransport: false` · RDS PostgreSQL → `rds.force_ssl = 1`.'
    }
  },
  {
    id: 'ans-d4-28',
    domain: 4,
    task: '4.3',
    q: {
      en: 'A security architect reviews the AWS Shared Responsibility Model for network encryption in transit across an organization that uses (a) Transit Gateway Inter-Region Peering between us-east-1 and eu-west-1, (b) Inter-Region VPC Peering, and (c) HTTP applications running on EC2 talking over Direct Connect. Which statement accurately separates AWS automatic network encryption from customer responsibility?',
      id: 'Seorang arsitek keamanan meninjau AWS Shared Responsibility Model untuk enkripsi jaringan in transit di organisasi yang memakai (a) Transit Gateway Inter-Region Peering antara us-east-1 dan eu-west-1, (b) Inter-Region VPC Peering, dan (c) aplikasi HTTP di EC2 yang melintasi Direct Connect. Pernyataan mana yang akurat memisahkan enkripsi otomatis AWS dari tanggung jawab pelanggan?'
    },
    options: [
      { en: 'AWS automatically encrypts Direct Connect traffic end-to-end, while customers must manually deploy IPsec VPNs over Inter-Region VPC Peering.', id: 'AWS otomatis mengenkripsi trafik Direct Connect end-to-end, sementara pelanggan harus memasang IPsec VPN manual di atas Inter-Region VPC Peering.' },
      { en: 'AWS does not encrypt any inter-Region AWS backbone traffic; customers must build manual GRE tunnels between Regions.', id: 'AWS tidak mengenkripsi trafik backbone antar-Region sama sekali; pelanggan wajib membuat tunnel GRE manual antar Region.' },
      { en: 'Enabling VPC Flow Logs automatically encrypts all EC2 HTTP traffic over Direct Connect.', id: 'Mengaktifkan VPC Flow Logs otomatis mengenkripsi seluruh trafik HTTP EC2 di atas Direct Connect.' },
      { en: 'AWS automatically encrypts Transit Gateway Inter-Region Peering and Inter-Region VPC Peering traffic traversing the AWS global network, whereas Direct Connect is NOT encrypted by default—so the customer is responsible for adding TLS, IPsec VPN over DX, or MACsec.', id: 'AWS otomatis mengenkripsi trafik Transit Gateway Inter-Region Peering dan Inter-Region VPC Peering di jaringan global AWS, sedangkan Direct Connect TIDAK terenkripsi secara default—sehingga pelanggan bertanggung jawab menambahkan TLS, IPsec VPN over DX, atau MACsec.' }
    ],
    answer: 3,
    why: {
      en: 'Under the AWS Shared Responsibility Model, AWS automatically encrypts traffic on Inter-Region VPC Peering and Transit Gateway Inter-Region Peering over the AWS global backbone (and modern Nitro intra-Region traffic at the physical layer), whereas Direct Connect has NO default encryption and application-layer TLS/IPsec remains the customer responsibility.',
      id: 'Dalam AWS Shared Responsibility Model, AWS otomatis mengenkripsi trafik pada Inter-Region VPC Peering dan TGW Inter-Region Peering di backbone global AWS, sedangkan Direct Connect TIDAK terenkripsi default sehingga enkripsi TLS/IPsec/MACsec menjadi tanggung jawab pelanggan.'
    },
    wrong: [
      { en: 'That is completely backwards: Inter-Region VPC Peering is automatically encrypted by AWS, whereas Direct Connect is NOT encrypted by default.', id: 'Itu terbalik sepenuhnya: Inter-Region VPC Peering otomatis terenkripsi oleh AWS, sedangkan Direct Connect TIDAK terenkripsi default.' },
      { en: 'AWS automatically encrypts inter-Region peering traffic across its backbone, and GRE has no encryption.', id: 'AWS otomatis mengenkripsi trafik peering antar-Region di backbone-nya, dan GRE tidak mengenkripsi trafik.' },
      { en: 'VPC Flow Logs only log IP metadata and never encrypt application traffic.', id: 'VPC Flow Logs hanya mencatat metadata IP dan tidak pernah mengenkripsi trafik aplikasi.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['Shared Responsibility Model for network encryption in transit', 'enkripsi otomatis backbone AWS vs tanggung jawab pelanggan', 'TGW/VPC Inter-Region Peering terenkripsi otomatis · DX TIDAK terenkripsi default'],
      ['HTTP applications running on EC2 talking over Direct Connect', 'tanggung jawab pelanggan di DX & lapisan aplikasi', 'Tambahkan TLS / IPsec VPN over DX / MACsec']
    ],
    tip: {
      en: 'AWS auto-encrypts Inter-Region VPC Peering & TGW Inter-Region Peering; Direct Connect is NEVER encrypted by default (customer adds TLS / VPN over DX / MACsec).',
      id: 'AWS otomatis mengenkripsi Inter-Region VPC Peering & TGW Inter-Region Peering; Direct Connect TIDAK terenkripsi default (pelanggan tambah TLS / VPN over DX / MACsec).'
    }
  },
  {
    id: 'ans-d4-29',
    domain: 4,
    task: '4.3',
    q: {
      en: 'A public e-commerce platform uses an Application Load Balancer in ap-southeast-1 fronted by Amazon CloudFront. Compliance requires (1) automated public TLS certificate renewal with zero manual email approval, (2) HTTPS encryption between viewers and CloudFront, (3) HTTPS encryption between CloudFront and the ALB, and (4) HTTPS re-encryption between the ALB and backend EC2 targets. Where must the ACM certificates reside and which validation method supports seamless auto-renewal?',
      id: 'Sebuah platform e-commerce publik memakai Application Load Balancer di ap-southeast-1 di belakang Amazon CloudFront. Kepatuhan mewajibkan (1) pembaruan otomatis sertifikat TLS publik tanpa klik email manual, (2) HTTPS viewer ke CloudFront, (3) HTTPS CloudFront ke ALB, dan (4) re-enkripsi HTTPS dari ALB ke target EC2 backend. Di mana sertifikat ACM harus berada dan metode validasi mana yang mendukung auto-renewal mulus?'
    },
    options: [
      { en: 'Provision the CloudFront ACM certificate in us-east-1 and the ALB ACM certificate in ap-southeast-1—both using DNS validation (CNAME in Route 53) for automatic renewal—and configure an HTTPS target group on the ALB for backend re-encryption.', id: 'Buat sertifikat ACM CloudFront di us-east-1 dan sertifikat ACM ALB di ap-southeast-1—keduanya memakai DNS validation (CNAME di Route 53) untuk auto-renewal otomatis—serta konfigurasikan target group HTTPS pada ALB untuk re-enkripsi ke backend.' },
      { en: 'Provision a single ACM certificate in ap-southeast-1 and attach it to both CloudFront and the ALB using email validation.', id: 'Buat satu sertifikat ACM di ap-southeast-1 lalu pasang ke CloudFront dan ALB sekaligus memakai email validation.' },
      { en: 'Provision a single ACM certificate in us-east-1 and attach it to both CloudFront and the ALB in ap-southeast-1.', id: 'Buat satu sertifikat ACM di us-east-1 lalu pasang ke CloudFront sekaligus ALB di ap-southeast-1.' },
      { en: 'Disable HTTPS between the ALB and EC2 targets because ACM cannot validate HTTPS target groups.', id: 'Matikan HTTPS antara ALB dan target EC2 karena ALB tidak mendukung target group HTTPS.' }
    ],
    answer: 0,
    why: {
      en: 'CloudFront strictly requires its ACM certificate in us-east-1, while a Regional ALB requires its ACM certificate in the ALB own Region (ap-southeast-1). DNS validation enables completely hands-free automated renewal (unlike email validation), and configuring the ALB target group protocol as HTTPS re-encrypts traffic all the way to backend EC2 instances.',
      id: 'CloudFront wajib memakai sertifikat ACM di us-east-1, sedangkan ALB wajib memakai sertifikat ACM di Region ALB itu sendiri (ap-southeast-1). DNS validation memungkinkan auto-renewal tanpa klik email manual, dan target group protokol HTTPS pada ALB melakukan re-enkripsi hingga EC2.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'CloudFront cannot use an ACM certificate in ap-southeast-1, and email validation requires manual renewal clicks.', id: 'CloudFront menolak sertifikat ACM di ap-southeast-1, dan email validation butuh persetujuan manual saat perpanjangan.' },
      { en: 'An ALB in ap-southeast-1 cannot attach an ACM certificate stored in us-east-1—ACM certificates are Regional.', id: 'ALB di ap-southeast-1 tidak dapat memakai sertifikat ACM di us-east-1 karena sertifikat ACM bersifat Regional.' },
      { en: 'ALB fully supports HTTPS target groups for end-to-end re-encryption to backend targets.', id: 'ALB mendukung penuh target group HTTPS untuk re-enkripsi sampai ke target backend.' }
    ],
    keywords: [
      ['Application Load Balancer in ap-southeast-1 fronted by Amazon CloudFront', 'beda Region sertifikat ACM CloudFront vs ALB', 'CloudFront ACM di us-east-1 · ALB ACM di ap-southeast-1'],
      ['zero manual email approval', 'auto-renewal sertifikat ACM tanpa klik manual', 'ACM DNS validation (+ HTTPS target group di ALB)']
    ],
    tip: {
      en: 'ACM Regions: CloudFront = ALWAYS us-east-1 · ALB/NLB = local Region · Auto-renewal without email clicks = DNS validation!',
      id: 'Region ACM: CloudFront = SELALU us-east-1 · ALB/NLB = Region lokal · Auto-renewal tanpa klik email = DNS validation!'
    }
  },
  {
    id: 'ans-d4-30',
    domain: 4,
    task: '4.3',
    q: {
      en: 'A security team wants to protect both (1) external customers resolving the company public domain `bank.example.com` from DNS cache-poisoning/spoofing attacks, AND (2) internal VPC workloads resolving external partner domains from accepting tampered DNS responses. Which paired Route 53 security configuration secures both directions of DNS communication?',
      id: 'Tim keamanan ingin melindungi (1) pelanggan eksternal yang meresolve domain publik `bank.example.com` dari serangan DNS cache-poisoning/spoofing, DAN (2) workload VPC internal yang meresolve domain mitra eksternal agar tidak menerima respons DNS yang dipalsukan. Konfigurasi pasangan Route 53 mana yang mengamankan kedua arah komunikasi DNS ini?'
    },
    options: [
      { en: 'Enable DNSSEC signing on the Private Hosted Zone only and disable Resolver validation.', id: 'Aktifkan DNSSEC signing pada Private Hosted Zone saja lalu matikan Resolver validation.' },
      { en: 'Enable DNSSEC signing on the Route 53 Public Hosted Zone (using a customer managed asymmetric KMS key in us-east-1 as the KSK + adding the DS record at the parent/registrar) AND enable Route 53 Resolver DNSSEC validation on the VPCs.', id: 'Aktifkan DNSSEC signing pada Route 53 Public Hosted Zone (memakai customer managed asymmetric KMS key di us-east-1 sebagai KSK + menambah DS record di parent/registrar) DAN aktifkan Route 53 Resolver DNSSEC validation pada VPC.' },
      { en: 'Switch all public A records to TXT records encrypted with AWS KMS.', id: 'Ubah semua A record publik menjadi TXT record yang dienkripsi memakai AWS KMS.' },
      { en: 'Attach an AWS WAF Web ACL to the Route 53 Public Hosted Zone.', id: 'Pasang AWS WAF Web ACL ke Route 53 Public Hosted Zone.' }
    ],
    answer: 1,
    why: {
      en: 'DNSSEC signing on the Public Hosted Zone (asymmetric CMK in us-east-1 + DS record at parent) protects external resolvers querying your domain, while Route 53 Resolver DNSSEC validation on your VPCs protects internal EC2/ECS/Lambda workloads from accepting spoofed external DNS responses.',
      id: 'DNSSEC signing di Public Hosted Zone (asymmetric CMK di us-east-1 + DS record di parent) melindungi pengguna eksternal yang meresolve domainmu, sedangkan Route 53 Resolver DNSSEC validation di VPC melindungi workload internal dari jawaban DNS eksternal palsu.'
    },
    wrong: [
      { en: 'DNSSEC signing is for Public Hosted Zones (not Private Hosted Zones), and disabling Resolver validation leaves VPC clients unprotected.', id: 'DNSSEC signing berlaku untuk Public Hosted Zones (bukan PHZ), dan mematikan Resolver validation membiarkan VPC rentan spoofing.' },
      { en: '', id: '' },
      { en: 'Browsers and standard DNS resolvers cannot resolve IP addresses from KMS-encrypted TXT records.', id: 'Browser dan resolver DNS standar tidak bisa meresolve alamat IP dari TXT record terenkripsi KMS.' },
      { en: 'AWS WAF protects Layer 7 HTTP/HTTPS endpoints (CloudFront/ALB/API GW), not Route 53 DNS zones.', id: 'AWS WAF melindungi endpoint HTTP/HTTPS Layer 7, bukan zona DNS Route 53.' }
    ],
    keywords: [
      ['external customers resolving the company public domain', 'lindungi domain publik dari spoofing', 'Route 53 Public Hosted Zone DNSSEC signing (KSK KMS us-east-1 + DS)'],
      ['internal VPC workloads resolving external partner domains', 'validasi tanda tangan DNS keluar dari VPC', 'Route 53 Resolver DNSSEC validation']
    ],
    tip: {
      en: 'Secure DNS both ways: Public Hosted Zone DNSSEC signing (KSK in us-east-1 + DS) + VPC Resolver DNSSEC validation.',
      id: 'Amankan DNS dua arah: DNSSEC signing Public Hosted Zone (KSK us-east-1 + DS) + VPC Resolver DNSSEC validation.'
    }
  },
  {
    id: 'ans-d4-31',
    domain: 4,
    task: '4.3',
    q: {
      en: 'A security policy requires that all hybrid DNS queries sent between on-premises resolvers and AWS Route 53 Resolver Endpoints over Direct Connect or VPN must be encrypted in transit using DNS-over-HTTPS (DoH) rather than plaintext UDP/TCP port 53. How can the engineer meet this DNS transport encryption requirement natively with Route 53 Resolver?',
      id: 'Kebijakan keamanan mewajibkan semua query DNS hybrid yang dikirim antara resolver on-premises dan AWS Route 53 Resolver Endpoints lewat Direct Connect atau VPN harus terenkripsi in transit memakai DNS-over-HTTPS (DoH), bukan UDP/TCP port 53 plaintext. Bagaimana engineer memenuhi syarat enkripsi transport DNS ini secara native di Route 53 Resolver?'
    },
    options: [
      { en: 'Route port 53 UDP queries through an Application Load Balancer HTTPS listener.', id: 'Arahkan query UDP port 53 melalui HTTPS listener Application Load Balancer.' },
      { en: 'Enable Route 53 DNSSEC signing on the Private Hosted Zone because DNSSEC encrypts DNS packets.', id: 'Aktifkan Route 53 DNSSEC signing pada Private Hosted Zone karena DNSSEC mengenkripsi paket DNS.' },
      { en: 'Attach an ACM certificate directly to the VPC .2 DNS resolver IP address.', id: 'Pasang sertifikat ACM langsung pada alamat IP resolver DNS .2 VPC.' },
      { en: 'Configure Route 53 Resolver Inbound and Outbound Endpoints with the DoH protocol (UDP/TCP 443 HTTPS) enabled alongside compatible DoH forwarders on-premises.', id: 'Konfigurasikan Route 53 Resolver Inbound dan Outbound Endpoints dengan protokol DoH (HTTPS port 443) aktif berpasangan dengan forwarder DoH yang kompatibel di on-premises.' }
    ],
    answer: 3,
    why: {
      en: 'DNSSEC provides cryptographic authenticity/integrity (preventing spoofing), NOT confidentiality/encryption! To encrypt DNS queries in transit natively, Route 53 Resolver Inbound and Outbound Endpoints support DNS-over-HTTPS (DoH) over TLS/HTTPS (port 443).',
      id: 'DNSSEC hanya memberi integritas/keaslian kriptografis (anti-spoofing), BUKAN kerahasiaan/enkripsi! Untuk mengenkripsi query DNS in transit secara native, Route 53 Resolver Inbound & Outbound Endpoints mendukung protokol DNS-over-HTTPS (DoH).'
    },
    wrong: [
      { en: 'ALB cannot accept raw UDP port 53 DNS packets.', id: 'ALB tidak dapat menerima paket DNS UDP port 53 mentah.' },
      { en: 'Classic DNS security distinction: DNSSEC signs DNS records for integrity/authenticity, NOT encryption (and does not apply to Private Hosted Zones).', id: 'Perbedaan klasik keamanan DNS: DNSSEC menandatangani record untuk integritas, BUKAN mengenkripsi isi paket DNS.' },
      { en: 'You cannot attach an ACM certificate directly to the AWS-managed VPC .2 IP address.', id: 'Sertifikat ACM tidak dapat dipasang langsung pada IP resolver .2 bawaan VPC.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['DNS-over-HTTPS (DoH)', 'enkripsi kerahasiaan query DNS in transit', 'Route 53 Resolver Endpoints dengan protokol DoH'],
      ['rather than plaintext UDP/TCP port 53', 'DNSSEC = integritas · DoH = enkripsi', 'Aktifkan DoH pada Route 53 Resolver Inbound/Outbound Endpoints']
    ],
    tip: {
      en: 'DNSSEC = authenticity/anti-spoofing (NOT encrypted) · Encrypted DNS queries in transit → Route 53 Resolver Endpoints with DoH (DNS-over-HTTPS)!',
      id: 'DNSSEC = autentisitas/anti-spoofing (TIDAK mengenkripsi) · Enkripsi query DNS in transit → Route 53 Resolver Endpoints dengan DoH!'
    }
  },
  {
    id: 'ans-d4-32',
    domain: 4,
    task: '4.3',
    q: {
      en: 'A security team wants to enforce strict TLS 1.3 cipher suites on an internet-facing Network Load Balancer serving a legacy financial TCP protocol wrapped in TLS, offloading TLS certificate management to AWS Certificate Manager (ACM) with automatic renewal while preserving backend performance. Which NLB listener configuration achieves this?',
      id: 'Tim keamanan ingin menegakkan cipher suite TLS 1.3 ketat pada Network Load Balancer internet-facing yang melayani protokol TCP keuangan terbungkus TLS, sekaligus mengalihkan manajemen dan pembaruan sertifikat TLS otomatis ke AWS Certificate Manager (ACM) demi menjaga performa backend. Konfigurasi listener NLB mana yang tepat?'
    },
    options: [
      { en: 'Configure a TCP listener on port 443 (TLS passthrough) and attach an ACM certificate to the TCP listener.', id: 'Konfigurasikan TCP listener pada port 443 (TLS passthrough) lalu pasang sertifikat ACM pada TCP listener tersebut.' },
      { en: 'Replace the NLB with a Gateway Load Balancer configured with an ACM TLS 1.3 policy.', id: 'Ganti NLB dengan Gateway Load Balancer yang dikonfigurasi dengan policy ACM TLS 1.3.' },
      { en: 'Configure an NLB TLS listener on port 443 with a TLS 1.3 security policy and an ACM certificate (in the NLB Region), forwarding to targets over TLS (for end-to-end re-encryption) or TCP as required by compliance.', id: 'Konfigurasikan TLS listener NLB pada port 443 dengan security policy TLS 1.3 dan sertifikat ACM (di Region NLB), lalu teruskan ke target lewat TLS (untuk re-enkripsi end-to-end) atau TCP sesuai kepatuhan.' },
      { en: 'Configure a UDP listener on port 443 with AWS Private CA.', id: 'Konfigurasikan UDP listener pada port 443 dengan AWS Private CA.' }
    ],
    answer: 2,
    why: {
      en: 'Network Load Balancer supports dedicated TLS listeners that offload TLS handshakes using ACM certificates (auto-renewed) and enforce strict TLS 1.3 security policies (supporting SNI for multiple certificates), with optional TLS re-encryption to target groups—unlike TCP listeners which pass packets through untouched without ACM.',
      id: 'Network Load Balancer mendukung TLS listener khusus yang meng-offload handshake TLS memakai sertifikat ACM (auto-renew) serta menegakkan security policy TLS 1.3 ketat (mendukung SNI), dengan opsi re-enkripsi TLS ke target group.'
    },
    wrong: [
      { en: 'An NLB TCP listener performs raw TCP passthrough and cannot attach an ACM certificate or enforce TLS 1.3 cipher policies.', id: 'TCP listener pada NLB melakukan passthrough mentah dan tidak bisa dipasangi sertifikat ACM atau policy TLS 1.3.' },
      { en: 'Gateway Load Balancer operates transparently at Layer 3 (GENEVE) and does not terminate TLS or attach ACM certificates.', id: 'Gateway Load Balancer bekerja transparan di Layer 3 (GENEVE) dan tidak menghentikan TLS atau memasang sertifikat ACM.' },
      { en: '', id: '' },
      { en: 'Standard TLS over TCP runs on a TLS listener, not a UDP listener.', id: 'TLS di atas protokol TCP berjalan pada TLS listener, bukan UDP listener.' }
    ],
    keywords: [
      ['offloading TLS certificate management to AWS Certificate Manager (ACM)', 'TLS termination di NLB + auto-renew ACM', 'NLB TLS listener'],
      ['strict TLS 1.3 cipher suites', 'kendali cipher policy TLS 1.3 di NLB', 'NLB TLS listener + TLS 1.3 security policy']
    ],
    tip: {
      en: 'NLB has TWO encryption modes: TLS listener (offload/terminate with ACM + TLS 1.3 policy) vs TCP listener (pure end-to-end TLS passthrough).',
      id: 'NLB punya DUA mode enkripsi: TLS listener (offload/terminate dengan ACM + policy TLS 1.3) vs TCP listener (TLS passthrough end-to-end murni).'
    }
  }
];
