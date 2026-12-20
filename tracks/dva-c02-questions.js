/* AWS Certified Developer - Associate (DVA-C02) - Original Bilingual Practice Question Bank */
window.DVA_QUESTIONS = [
  // ===================== DOMAIN 1: Development with AWS Services (44 questions) =====================
  {
    id: 'dva-d1-01',
    domain: 1,
    task: '1.1',
    q: {
      en: 'A developer is building a lightweight serverless API backed by AWS Lambda that only needs JWT authentication via an OIDC identity provider and low latency at the lowest cost. It does not require VTL mapping templates, response caching, or usage plans. Which Amazon API Gateway type should the developer choose?',
      id: 'Seorang developer membangun API serverless ringan dengan backend AWS Lambda yang hanya membutuhkan autentikasi JWT dari identity provider OIDC dan latensi rendah dengan biaya termurah. Aplikasi tidak membutuhkan VTL mapping templates, response caching, atau usage plans. Tipe Amazon API Gateway mana yang harus dipilih developer?'
    },
    options: [
      { en: 'HTTP API', id: 'HTTP API' },
      { en: 'REST API (Edge-Optimized)', id: 'REST API (Edge-Optimized)' },
      { en: 'REST API (Private)', id: 'REST API (Private)' },
      { en: 'WebSocket API', id: 'WebSocket API' }
    ],
    answer: 0,
    why: {
      en: 'API Gateway HTTP APIs are designed for low-latency, cost-effective Lambda and HTTP proxies and support native JWT/OIDC authorizers when REST-only features like VTL mapping templates, caching, and usage plans are not needed.',
      id: 'API Gateway HTTP API dirancang untuk proxy Lambda/HTTP berlatensi rendah dan lebih hemat biaya, serta mendukung authorizer JWT/OIDC bawaan saat fitur khusus REST seperti VTL, caching, dan usage plans tidak diperlukan.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'Edge-Optimized REST APIs cost more and add latency compared to HTTP APIs when REST-specific features are unused.', id: 'REST API Edge-Optimized lebih mahal dan latensinya lebih tinggi dibanding HTTP API bila fitur khusus REST tidak dipakai.' },
      { en: 'Private REST APIs are only accessible inside a VPC via Interface VPC Endpoints and still carry REST API pricing.', id: 'Private REST API hanya bisa diakses dari dalam VPC lewat Interface VPC Endpoint dan tetap bertarif REST API.' },
      { en: 'WebSocket APIs are for stateful bidirectional connections (such as live chat), not standard request-response JWT APIs.', id: 'WebSocket API ditujukan untuk koneksi dua arah stateful seperti chat live, bukan API request-response JWT biasa.' }
    ],
    keywords: [
      ['JWT authentication', 'validasi token JWT/OIDC bawaan', 'HTTP API mendukung JWT authorizer native'],
      ['lowest cost', 'biaya paling hemat tanpa VTL/cache/usage plans', 'Pilih API Gateway HTTP API']
    ],
    tip: {
      en: 'Simple Lambda proxy + JWT + lowest cost + no VTL/cache/usage plans → API Gateway HTTP API.',
      id: 'Proxy Lambda sederhana + JWT + termurah + tanpa VTL/cache/usage plans → API Gateway HTTP API.'
    }
  },
  {
    id: 'dva-d1-02',
    domain: 1,
    task: '1.1',
    q: {
      en: 'A legacy client sends XML payloads to an Amazon API Gateway endpoint, and the backend AWS Lambda function expects transformed JSON and custom HTTP status code overrides on validation errors. Which API Gateway configuration meets these requirements?',
      id: 'Sebuah klien legacy mengirim payload XML ke endpoint Amazon API Gateway, sedangkan fungsi AWS Lambda backend mengharapkan JSON hasil transformasi serta override HTTP status code kustom saat error validasi. Konfigurasi API Gateway mana yang memenuhi kebutuhan ini?'
    },
    options: [
      { en: 'HTTP API with a Lambda authorizer', id: 'HTTP API dengan Lambda authorizer' },
      { en: 'REST API with Velocity Template Language (VTL) mapping templates and request validation', id: 'REST API dengan Velocity Template Language (VTL) mapping templates dan request validation' },
      { en: 'WebSocket API with a $default route selection expression', id: 'WebSocket API dengan ekspresi pemilihan route $default' },
      { en: 'HTTP API with stage variables enabled', id: 'HTTP API dengan stage variables aktif' }
    ],
    answer: 1,
    why: {
      en: 'Only API Gateway REST APIs support VTL mapping templates for transforming request/response payloads (such as XML to JSON), enforcing request validation, and overriding response status codes.',
      id: 'Hanya API Gateway REST API yang mendukung VTL mapping templates untuk mentransformasi payload request/response (seperti XML ke JSON), menerapkan request validation, serta melakukan override status code.'
    },
    wrong: [
      { en: 'HTTP APIs do not support VTL mapping templates, and Lambda authorizers handle access control rather than payload transformation.', id: 'HTTP API tidak mendukung VTL mapping templates, dan Lambda authorizer berfungsi untuk otorisasi bukan transformasi payload.' },
      { en: '', id: '' },
      { en: 'WebSocket APIs handle persistent bidirectional sockets rather than RESTful XML-to-JSON request validation.', id: 'WebSocket API untuk koneksi dua arah persisten, bukan transformasi XML-ke-JSON dan validasi request REST.' },
      { en: 'Stage variables supply environment-specific values, not payload transformation or status code overrides.', id: 'Stage variables hanya menyimpan nilai konfigurasi per stage, bukan untuk transformasi XML atau override status code.' }
    ],
    keywords: [
      ['transformed JSON', 'ubah format payload di API Gateway', 'Gunakan VTL mapping templates (khusus REST API)'],
      ['status code overrides', 'mengubah kode status respons', 'Didukung REST API mapping templates']
    ],
    tip: {
      en: 'Need VTL mapping templates, request validation, response caching, or usage plans → REST API.',
      id: 'Butuh VTL mapping templates, request validation, caching, atau usage plans → REST API.'
    }
  },
  {
    id: 'dva-d1-03',
    domain: 1,
    task: '1.1',
    q: {
      en: 'A single-page web app hosted on https://app.example.com calls an Amazon API Gateway REST API at https://api.example.com using a custom X-Client-Version header. The browser blocks the request before it reaches the Lambda integration. What must the developer configure on API Gateway?',
      id: 'Aplikasi web SPA di https://app.example.com memanggil Amazon API Gateway REST API di https://api.example.com memakai header kustom X-Client-Version. Browser memblokir request sebelum mencapai integrasi Lambda. Apa yang harus dikonfigurasi developer di API Gateway?'
    },
    options: [
      { en: 'Attach an API key and usage plan to the production stage.', id: 'Pasang API key dan usage plan pada stage produksi.' },
      { en: 'Switch the REST API endpoint type from Regional to Private.', id: 'Ubah tipe endpoint REST API dari Regional menjadi Private.' },
      { en: 'Enable CORS on the resource with an OPTIONS preflight method returning Access-Control-Allow-Origin and Access-Control-Allow-Headers including X-Client-Version, and include CORS headers in Lambda proxy responses.', id: 'Aktifkan CORS pada resource dengan metode preflight OPTIONS yang mengembalikan Access-Control-Allow-Origin dan Access-Control-Allow-Headers termasuk X-Client-Version, serta sertakan header CORS pada respons Lambda proxy.' },
      { en: 'Increase the API Gateway stage cache TTL to 3,600 seconds.', id: 'Naikkan stage cache TTL API Gateway menjadi 3.600 detik.' }
    ],
    answer: 2,
    why: {
      en: 'Cross-origin requests with custom headers trigger a browser OPTIONS preflight check. API Gateway must handle OPTIONS with the appropriate Access-Control-Allow-* headers, and Lambda proxy integrations must also return Access-Control-Allow-Origin in their response headers.',
      id: 'Request lintas origin dengan header kustom memicu preflight OPTIONS dari browser. API Gateway wajib merespons OPTIONS dengan header Access-Control-Allow-* yang tepat, dan integrasi Lambda proxy juga harus menyertakan Access-Control-Allow-Origin di responsnya.'
    },
    wrong: [
      { en: 'API keys and usage plans throttle clients and do not satisfy browser CORS preflight checks.', id: 'API key dan usage plan mengatur throttling klien, bukan aturan CORS browser.' },
      { en: 'A Private REST API cannot be reached from a public browser on the internet.', id: 'Private REST API tidak dapat diakses dari browser publik di internet.' },
      { en: '', id: '' },
      { en: 'Caching responses does not fix missing CORS preflight headers.', id: 'Mengubah TTL cache tidak memperbaiki header preflight CORS yang hilang.' }
    ],
    keywords: [
      ['browser blocks the request', 'blokir lintas domain oleh browser', 'Masalah CORS'],
      ['custom X-Client-Version header', 'memicu preflight OPTIONS', 'Tambahkan ke Access-Control-Allow-Headers & header respons Lambda']
    ],
    tip: {
      en: 'Browser blocks cross-origin API call → enable CORS (OPTIONS + Access-Control-Allow-Origin/Headers, including inside Lambda proxy output).',
      id: 'Browser memblokir panggilan API lintas domain → aktifkan CORS (OPTIONS + header Access-Control-Allow-* termasuk dari respons Lambda proxy).'
    }
  },
  {
    id: 'dva-d1-04',
    domain: 1,
    task: '1.1',
    q: {
      en: 'A partner company needs to enforce a quota of 10,000 requests per day per external client on an Amazon API Gateway REST API while also authenticating each caller securely. Which statement about API Gateway API keys and usage plans is correct?',
      id: 'Sebuah perusahaan mitra perlu menerapkan kuota 10.000 request per hari per klien eksternal di Amazon API Gateway REST API sekaligus mengautentikasi setiap pemanggil secara aman. Pernyataan mana tentang API keys dan usage plans API Gateway yang benar?'
    },
    options: [
      { en: 'API keys replace IAM or Cognito authorizers and provide full cryptographic user authentication.', id: 'API keys menggantikan IAM atau Cognito authorizer dan menyediakan autentikasi kriptografis penuh.' },
      { en: 'Usage plans work automatically on HTTP APIs without needing REST APIs.', id: 'Usage plans otomatis bekerja di HTTP API tanpa perlu memakai REST API.' },
      { en: 'API keys automatically rotate every 30 days via AWS Secrets Manager.', id: 'API keys otomatis berotasi setiap 30 hari melalui AWS Secrets Manager.' },
      { en: 'Use Usage Plans with API keys to enforce per-client throttling and quotas, and combine them with a real authorizer (IAM, Cognito, or Lambda Authorizer) because API keys are not an authentication mechanism.', id: 'Gunakan Usage Plans dengan API keys untuk throttling dan kuota per klien, lalu kombinasikan dengan authorizer sungguhan (IAM, Cognito, atau Lambda Authorizer) karena API keys bukan mekanisme autentikasi.' }
    ],
    answer: 3,
    why: {
      en: 'Usage plans paired with API keys meter, throttle, and enforce daily/monthly quotas per client on REST APIs, but AWS explicitly states API keys should NOT be used for authentication or authorization—use IAM, Cognito, or Lambda authorizers alongside them.',
      id: 'Usage plans + API keys dipakai untuk metering, throttling, dan kuota per klien pada REST API, tetapi AWS menegaskan API key BUKAN mekanisme autentikasi/otorisasi—tetap gunakan IAM, Cognito, atau Lambda authorizer.'
    },
    wrong: [
      { en: 'API keys are only client identifiers for metering and throttling, not a security authentication mechanism.', id: 'API key hanyalah penanda klien untuk kuota/throttling, bukan mekanisme autentikasi keamanan.' },
      { en: 'Usage plans and API keys are REST API features and are not supported on HTTP APIs.', id: 'Usage plans dan API keys adalah fitur REST API dan tidak didukung di HTTP API.' },
      { en: 'API Gateway API keys do not automatically rotate via Secrets Manager by default.', id: 'API key API Gateway tidak otomatis berotasi lewat Secrets Manager secara default.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['quota of 10,000 requests per day', 'batas kuota per klien di REST API', 'Usage Plans + API keys'],
      ['authenticating each caller securely', 'API key bukan autentikasi', 'Kombinasikan dengan IAM / Cognito / Lambda Authorizer']
    ],
    tip: {
      en: 'Usage plans + API keys = throttling/quotas only (REST API). Never rely on API keys for auth!',
      id: 'Usage plans + API keys = kuota & throttling saja (REST API). Jangan jadikan API key sebagai auth!'
    }
  },
  {
    id: 'dva-d1-05',
    domain: 1,
    task: '1.1',
    q: {
      en: 'A checkout microservice emits an OrderCreated event whenever a customer pays. Three independent downstream microservices (Inventory, Shipping, and Loyalty) must each receive a copy of every event and process it at their own pace without losing messages during outages. Which messaging pattern fits BEST?',
      id: 'Microservice checkout mengirim event OrderCreated setiap kali pelanggan membayar. Tiga microservice hilir independen (Inventory, Shipping, dan Loyalty) masing-masing harus menerima salinan setiap event dan memprosesnya sesuai kecepatan masing-masing tanpa kehilangan pesan saat terjadi gangguan. Pola messaging mana yang PALING cocok?'
    },
    options: [
      { en: 'Publish OrderCreated to an Amazon SNS topic with three subscribed Amazon SQS queues (fan-out pattern), one per microservice.', id: 'Publikasikan OrderCreated ke satu topik Amazon SNS dengan tiga antrean Amazon SQS berlangganan (pola fan-out), satu per microservice.' },
      { en: 'Send OrderCreated into a single Amazon SQS Standard queue shared by all three microservices.', id: 'Kirim OrderCreated ke satu antrean Amazon SQS Standard yang dibaca bersama oleh ketiga microservice.' },
      { en: 'Have the checkout microservice call all three microservices synchronously in a loop over REST APIs.', id: 'Minta microservice checkout memanggil ketiga microservice secara sinkron berurutan lewat REST API.' },
      { en: 'Store OrderCreated in an Amazon ElastiCache Memcached cluster and let each service poll it.', id: 'Simpan OrderCreated di cluster Amazon ElastiCache Memcached agar tiap layanan melakukan polling.' }
    ],
    answer: 0,
    why: {
      en: 'The SNS-to-SQS fan-out pattern delivers a full copy of every published event to each independent SQS queue, giving every microservice durable buffering, independent scaling, and fault isolation.',
      id: 'Pola fan-out SNS → beberapa SQS mengirimkan salinan penuh setiap event ke masing-masing antrean SQS independen sehingga tiap microservice punya buffer tahan lama, skala terpisah, dan isolasi kegagalan.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'In a single SQS queue, once one consumer processes and deletes a message, the other two microservices will never receive it.', id: 'Pada satu antrean SQS tunggal, begitu satu konsumer memproses dan menghapus pesan, dua layanan lain tidak akan menerimanya.' },
      { en: 'Synchronous chaining tightly couples the checkout flow so an outage in Loyalty or Shipping could break checkout.', id: 'Panggilan sinkron mengikat layanan secara ketat sehingga gangguan di Loyalty atau Shipping bisa menggagalkan checkout.' },
      { en: 'Memcached is a volatile cache without durable message queuing or guaranteed delivery.', id: 'Memcached adalah cache volatil tanpa durabilitas antrean atau jaminan pengiriman pesan.' }
    ],
    keywords: [
      ['Three independent downstream microservices', 'satu event harus diterima banyak layanan secara terpisah', 'Pola SNS fan-out ke banyak SQS'],
      ['at their own pace without losing messages', 'butuh buffer antrean tahan lama per layanan', 'Amazon SQS di belakang SNS']
    ],
    tip: {
      en: 'One event → multiple independent durable consumers → SNS fan-out to separate SQS queues.',
      id: 'Satu event → banyak konsumer independen tahan gagal → SNS fan-out ke beberapa antrean SQS.'
    }
  },
  {
    id: 'dva-d1-06',
    domain: 1,
    task: '1.1',
    q: {
      en: 'An Amazon SQS worker takes up to 90 seconds to generate a PDF invoice from each message. Developers notice that the exact same invoice is being generated twice by different workers while the first worker is still processing it. What is the MOST likely cause and fix?',
      id: 'Sebuah worker Amazon SQS butuh waktu hingga 90 detik untuk membuat faktur PDF dari tiap pesan. Developer melihat faktur yang sama persis dibuat dua kali oleh worker berbeda saat worker pertama masih memprosesnya. Apa penyebab PALING mungkin dan perbaikannya?'
    },
    options: [
      { en: 'Message retention is set to 4 days; lower retention to 2 minutes.', id: 'Retensi pesan disetel 4 hari; turunkan retensi menjadi 2 menit.' },
      { en: 'The queue Visibility Timeout is still at its 30-second default; increase Visibility Timeout to exceed the maximum processing time (or extend it with ChangeMessageVisibility).', id: 'Visibility Timeout antrean masih di nilai default 30 detik; naikkan Visibility Timeout melebihi waktu proses maksimum (atau perpanjang dengan ChangeMessageVisibility).' },
      { en: 'SQS Long Polling WaitTimeSeconds is set to 20 seconds; change it to 0 seconds.', id: 'SQS Long Polling WaitTimeSeconds disetel 20 detik; ubah menjadi 0 detik.' },
      { en: 'The queue Delivery Delay is 0 seconds; increase Delivery Delay to 15 minutes.', id: 'Delivery Delay antrean bernilai 0 detik; naikkan Delivery Delay menjadi 15 menit.' }
    ],
    answer: 1,
    why: {
      en: 'SQS Visibility Timeout defaults to 30 seconds (max 12 hours). If a worker takes 90 seconds without deleting the message, the message becomes visible again after 30 seconds and another worker picks it up. Raising Visibility Timeout above 90 seconds (or calling ChangeMessageVisibility) fixes this.',
      id: 'Visibility Timeout SQS default-nya 30 detik (maks 12 jam). Jika worker butuh 90 detik, setelah 30 detik pesan terlihat lagi dan diambil worker lain. Menaikkan Visibility Timeout di atas 90 detik (atau memakai ChangeMessageVisibility) menyelesaikan masalah ini.'
    },
    wrong: [
      { en: 'Message retention (default 4 days, max 14 days) controls how long unprocessed messages stay in the queue before expiring, not in-flight visibility.', id: 'Retensi pesan (default 4 hari, maks 14 hari) hanya mengatur umur pesan sebelum kadaluwarsa, bukan visibilitas pesan yang sedang diproses.' },
      { en: '', id: '' },
      { en: 'Long Polling WaitTimeSeconds only controls how long ReceiveMessage waits for a message to arrive, not how long it stays hidden from other workers.', id: 'WaitTimeSeconds pada Long Polling hanya mengatur lama tunggu saat antrean kosong, bukan menyembunyikan pesan yang sedang diproses.' },
      { en: 'Delivery Delay postpones initial visibility of new messages (up to 15 minutes) and does not affect in-flight processing.', id: 'Delivery Delay hanya menunda pesan baru sebelum pertama kali terlihat (maks 15 menit), bukan saat sedang diproses.' }
    ],
    keywords: [
      ['takes up to 90 seconds', 'durasi kerja lebih lama dari default 30 detik', 'Naikkan SQS Visibility Timeout'],
      ['generated twice by different workers while the first worker is still processing', 'pesan muncul kembali sebelum selesai', 'Visibility Timeout terlalu singkat']
    ],
    tip: {
      en: 'SQS Visibility Timeout default = 30 s (max 12 h). Always set it greater than worker processing time!',
      id: 'Visibility Timeout SQS default = 30 dtk (maks 12 jam). Selalu set lebih besar dari waktu proses worker!'
    }
  },
  {
    id: 'dva-d1-07',
    domain: 1,
    task: '1.1',
    q: {
      en: 'A fleet of EC2 consumers continuously polls an Amazon SQS queue that has sparse traffic overnight. Billing shows a high number of empty ReceiveMessage API calls. What is the simplest, most cost-effective change to reduce empty receives?',
      id: 'Armada konsumer EC2 terus melakukan polling ke antrean Amazon SQS yang trafiknya sepi di malam hari. Tagihan menunjukkan banyak panggilan API ReceiveMessage yang kosong. Perubahan paling sederhana dan hemat biaya apa untuk mengurangi empty receives?'
    },
    options: [
      { en: 'Migrate the queue to Amazon Kinesis Data Streams.', id: 'Pindahkan antrean ke Amazon Kinesis Data Streams.' },
      { en: 'Enable SQS Delivery Delay of 15 minutes on the queue.', id: 'Aktifkan SQS Delivery Delay 15 menit pada antrean.' },
      { en: 'Enable SQS Long Polling by setting ReceiveMessageWaitTimeSeconds (or WaitTimeSeconds) up to 20 seconds.', id: 'Aktifkan SQS Long Polling dengan mengatur ReceiveMessageWaitTimeSeconds (atau WaitTimeSeconds) hingga 20 detik.' },
      { en: 'Attach a Dead-Letter Queue with maxReceiveCount set to 1.', id: 'Pasang Dead-Letter Queue dengan maxReceiveCount bernilai 1.' }
    ],
    answer: 2,
    why: {
      en: 'SQS Long Polling (WaitTimeSeconds > 0, up to 20 seconds) holds the ReceiveMessage connection open until a message arrives or the wait time expires, drastically reducing empty responses and API request charges.',
      id: 'SQS Long Polling (WaitTimeSeconds > 0, hingga 20 detik) menahan koneksi ReceiveMessage sampai pesan datang atau waktu habis sehingga memangkas empty receives dan biaya panggilan API secara drastis.'
    },
    wrong: [
      { en: 'Switching to Kinesis Data Streams requires shard charges and major architecture changes just to fix polling.', id: 'Pindah ke Kinesis Data Streams menimbulkan biaya shard dan perubahan besar hanya untuk masalah polling.' },
      { en: 'Delivery Delay delays new messages from becoming visible; consumers still issue empty short-poll calls.', id: 'Delivery Delay hanya menunda pesan baru terlihat; konsumer tetap mengirim short-poll kosong.' },
      { en: '', id: '' },
      { en: 'A Dead-Letter Queue isolates failing messages after repeated retries and does not reduce empty polls.', id: 'DLQ hanya memisahkan pesan yang gagal berulang kali, tidak mengurangi polling kosong.' }
    ],
    keywords: [
      ['empty ReceiveMessage API calls', 'short polling boros saat antrean kosong', 'Aktifkan SQS Long Polling'],
      ['reduce empty receives', 'tahan koneksi hingga pesan tiba', 'WaitTimeSeconds hingga 20 detik']
    ],
    tip: {
      en: 'High empty SQS ReceiveMessage calls → SQS Long Polling (WaitTimeSeconds up to 20 s).',
      id: 'Banyak panggilan SQS ReceiveMessage kosong → SQS Long Polling (WaitTimeSeconds maks 20 dtk).'
    }
  },
  {
    id: 'dva-d1-08',
    domain: 1,
    task: '1.1',
    q: {
      en: 'A banking ledger service sends balance updates per account through Amazon SQS. Transactions for the SAME bank account must be processed strictly in order, and accidental duplicate submissions within 3 minutes must be ignored automatically. Which SQS configuration is required?',
      id: 'Layanan buku besar perbankan mengirim pembaruan saldo per rekening lewat Amazon SQS. Transaksi untuk rekening bank yang SAMA harus diproses berurutan secara ketat, dan pengiriman duplikat tak sengaja dalam rentang 3 menit harus diabaikan otomatis. Konfigurasi SQS mana yang dibutuhkan?'
    },
    options: [
      { en: 'SQS Standard queue with Delivery Delay set to 5 minutes', id: 'Antrean SQS Standard dengan Delivery Delay 5 menit' },
      { en: 'SQS Standard queue with a Dead-Letter Queue and maxReceiveCount = 1', id: 'Antrean SQS Standard dengan Dead-Letter Queue dan maxReceiveCount = 1' },
      { en: 'SQS Standard queue with Visibility Timeout set to 5 minutes', id: 'Antrean SQS Standard dengan Visibility Timeout 5 menit' },
      { en: 'SQS FIFO queue using accountId as MessageGroupId and deduplication enabled (MessageDeduplicationId or content-based deduplication, 5-minute window)', id: 'Antrean SQS FIFO memakai accountId sebagai MessageGroupId dan deduplikasi aktif (MessageDeduplicationId atau content-based deduplication, jendela 5 menit)' }
    ],
    answer: 3,
    why: {
      en: 'SQS FIFO queues preserve strict order within each MessageGroupId (here accountId) and automatically drop duplicate messages sent within the built-in 5-minute deduplication window.',
      id: 'Antrean SQS FIFO menjaga urutan ketat di dalam tiap MessageGroupId (di sini accountId) dan otomatis membuang pesan duplikat yang masuk dalam jendela deduplikasi 5 menit bawaan.'
    },
    wrong: [
      { en: 'SQS Standard queues provide only best-effort ordering and at-least-once delivery; Delivery Delay does not guarantee order or deduplication.', id: 'SQS Standard hanya menyediakan urutan best-effort dan at-least-once; Delivery Delay tidak menjamin urutan atau deduplikasi.' },
      { en: 'A DLQ handles failed messages, not ordering or duplicate prevention.', id: 'DLQ menangani pesan gagal, bukan urutan ketat atau deduplikasi.' },
      { en: 'Visibility Timeout hides in-flight messages temporarily and does not enforce ordering or deduplication.', id: 'Visibility Timeout hanya menyembunyikan pesan sementara saat diproses, bukan menjaga urutan atau deduplikasi.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['strictly in order', 'urutan ketat per kelompok pesan', 'SQS FIFO + MessageGroupId'],
      ['duplicate submissions within 3 minutes', 'jendela deduplikasi otomatis 5 menit', 'SQS FIFO MessageDeduplicationId / content-based dedup']
    ],
    tip: {
      en: 'Strict order per entity + 5-min dedup → SQS FIFO (MessageGroupId + MessageDeduplicationId/content-based).',
      id: 'Urutan ketat per entitas + dedup 5 menit → SQS FIFO (MessageGroupId + deduplikasi).'
    }
  },
  {
    id: 'dva-d1-09',
    domain: 1,
    task: '1.1',
    q: {
      en: 'A SaaS partner pushes billing webhooks into an AWS account, and a developer wants to route events by JSON field rules to different microservices, enrich some events before delivery, and be able to replay last week\'s events after deploying a bug fix. Which service provides all of these capabilities natively?',
      id: 'Mitra SaaS mendorong webhook tagihan ke akun AWS, dan developer ingin merutekan event berdasarkan aturan field JSON ke microservice berbeda, memperkaya beberapa event sebelum dikirim, serta bisa memutar ulang event minggu lalu setelah merilis perbaikan bug. Layanan mana yang menyediakan semua fitur ini secara native?'
    },
    options: [
      { en: 'Amazon EventBridge (Event Bus rules, EventBridge Pipes, and Archive & Replay)', id: 'Amazon EventBridge (Event Bus rules, EventBridge Pipes, dan Archive & Replay)' },
      { en: 'Amazon SQS Standard with a Dead-Letter Queue', id: 'Amazon SQS Standard dengan Dead-Letter Queue' },
      { en: 'Amazon SNS with raw message delivery enabled', id: 'Amazon SNS dengan raw message delivery aktif' },
      { en: 'AWS AppSync subscriptions', id: 'AWS AppSync subscriptions' }
    ],
    answer: 0,
    why: {
      en: 'Amazon EventBridge natively supports SaaS partner event sources, content-based JSON event patterns, EventBridge Pipes for point-to-point filtering/enrichment, and Archive & Replay to re-run historical events.',
      id: 'Amazon EventBridge secara native mendukung sumber event SaaS, routing berbasis pola JSON, EventBridge Pipes untuk filter/enrichment, serta Archive & Replay untuk memutar ulang event historis.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'SQS does not provide native SaaS partner integration, content-based multi-target routing, or historical event archive and replay.', id: 'SQS tidak menyediakan integrasi SaaS native, routing multi-target berbasis isi JSON, maupun archive & replay historis.' },
      { en: 'SNS does not provide built-in historical event archiving and replay or Pipes-style enrichment.', id: 'SNS tidak memiliki fitur bawaan archive & replay historis maupun enrichment ala Pipes.' },
      { en: 'AppSync is a managed GraphQL API service, not an event bus with archive and replay.', id: 'AppSync adalah layanan API GraphQL terkelola, bukan event bus dengan archive dan replay.' }
    ],
    keywords: [
      ['route events by JSON field rules', 'routing berbasis event pattern', 'Amazon EventBridge'],
      ['replay last week\'s events', 'arsip dan putar ulang event', 'EventBridge Archive & Replay']
    ],
    tip: {
      en: 'SaaS events + JSON routing rules + Pipes enrichment + Archive & Replay → Amazon EventBridge.',
      id: 'Event SaaS + aturan routing JSON + Pipes enrichment + Archive & Replay → Amazon EventBridge.'
    }
  },
  {
    id: 'dva-d1-10',
    domain: 1,
    task: '1.1',
    q: {
      en: 'A developer is migrating a monolithic order fulfillment flow (validate payment → reserve stock → call shipping carrier → compensate/refund on failure) into serverless microservices and wants centralized visibility, automatic retries, and rollback orchestration without writing custom state tracking code. What should the developer use?',
      id: 'Seorang developer memigrasikan alur pemenuhan pesanan monolitik (validasi pembayaran → reservasi stok → panggil kurir → kompensasi/refund jika gagal) ke microservice serverless dan menginginkan visibilitas terpusat, retry otomatis, dan orkestrasi rollback tanpa menulis kode pelacak state sendiri. Apa yang harus digunakan developer?'
    },
    options: [
      { en: 'Choreography using a single Amazon SNS topic only', id: 'Koreografi memakai satu topik Amazon SNS saja' },
      { en: 'Orchestration using AWS Step Functions with Retry and Catch blocks (Saga pattern)', id: 'Orkestrasi memakai AWS Step Functions dengan blok Retry dan Catch (pola Saga)' },
      { en: 'Amazon API Gateway WebSocket routes', id: 'Route WebSocket Amazon API Gateway' },
      { en: 'Amazon CloudFront Functions', id: 'Amazon CloudFront Functions' }
    ],
    answer: 1,
    why: {
      en: 'AWS Step Functions provides centralized workflow orchestration with visual state tracking, declarative Retry/Catch error handling, and clean support for compensating transactions (Saga pattern) across distributed services.',
      id: 'AWS Step Functions menyediakan orkestrasi workflow terpusat dengan pelacakan state visual, penanganan error deklaratif Retry/Catch, serta dukungan rapi untuk transaksi kompensasi (pola Saga) lintas layanan.'
    },
    wrong: [
      { en: 'SNS alone implements choreography without centralized state visibility or multi-step rollback coordination.', id: 'SNS saja menerapkan koreografi tanpa visibilitas state terpusat atau koordinasi rollback multi-langkah.' },
      { en: '', id: '' },
      { en: 'API Gateway WebSocket routes manage client connections, not backend multi-step workflow orchestration.', id: 'Route WebSocket API Gateway mengelola koneksi klien, bukan orkestrasi workflow backend multi-langkah.' },
      { en: 'CloudFront Functions run brief sub-millisecond HTTP header manipulations at the edge and cannot orchestrate multi-service workflows.', id: 'CloudFront Functions hanya untuk manipulasi header HTTP super singkat di edge, bukan orkestrasi microservice.' }
    ],
    keywords: [
      ['centralized visibility', 'kendali alur terpusat (orchestration)', 'AWS Step Functions'],
      ['compensate/refund on failure', 'pola Saga + Retry/Catch deklaratif', 'AWS Step Functions']
    ],
    tip: {
      en: 'Centralized multi-step workflow + Retry/Catch/Saga compensation → AWS Step Functions (orchestration).',
      id: 'Workflow multi-langkah terpusat + Retry/Catch/Saga → AWS Step Functions (orchestration).'
    }
  },
  {
    id: 'dva-d1-11',
    domain: 1,
    task: '1.1',
    q: {
      en: 'A web application behind an Application Load Balancer stores user shopping carts in local server memory. When Auto Scaling scales out or replaces an EC2 instance, users lose their carts. What is the BEST way to make the web tier stateless?',
      id: 'Sebuah aplikasi web di belakang Application Load Balancer menyimpan keranjang belanja pengguna di memori lokal server. Saat Auto Scaling melakukan scale out atau mengganti instance EC2, keranjang pengguna hilang. Apa cara TERBAIK untuk membuat web tier menjadi stateless?'
    },
    options: [
      { en: 'Enable ALB sticky sessions forever and disable Auto Scaling scale-in.', id: 'Aktifkan sticky sessions ALB selamanya dan matikan scale-in Auto Scaling.' },
      { en: 'Store shopping carts on each EC2 instance\'s attached Amazon EBS volume.', id: 'Simpan keranjang belanja di volume Amazon EBS masing-masing instance EC2.' },
      { en: 'Externalize session and shopping cart state into Amazon ElastiCache (Redis/Valkey) or Amazon DynamoDB.', id: 'Pindahkan state sesi dan keranjang belanja ke penyimpanan eksternal seperti Amazon ElastiCache (Redis/Valkey) atau Amazon DynamoDB.' },
      { en: 'Replicate local server memory across EC2 instances using cron scripts over SSH.', id: 'Replikasi memori lokal server antar-instance EC2 memakai skrip cron lewat SSH.' }
    ],
    answer: 2,
    why: {
      en: 'Moving session state out of EC2 memory into a shared external data store like ElastiCache or DynamoDB makes every web server stateless so any instance can serve any request and instances can scale or terminate safely.',
      id: 'Memindahkan state sesi dari memori EC2 ke data store bersama seperti ElastiCache atau DynamoDB membuat semua server web stateless sehingga instance mana pun bisa melayani request dan aman saat scale in/out.'
    },
    wrong: [
      { en: 'Sticky sessions still lose state when an instance fails or is replaced, and disabling scale-in breaks elasticity.', id: 'Sticky sessions tetap kehilangan data saat instance mati/diganti, dan mematikan scale-in merusak elastisitas.' },
      { en: 'EBS volumes are attached per instance (single-AZ) and do not share session state across an Auto Scaling fleet.', id: 'Volume EBS menempel pada satu instance sehingga tidak membagi state sesi ke seluruh armada Auto Scaling.' },
      { en: '', id: '' },
      { en: 'Replicating memory via SSH cron scripts is fragile, slow, and loses real-time updates.', id: 'Mereplikasi memori lewat skrip cron SSH rapuh, lambat, dan kehilangan pembaruan real-time.' }
    ],
    keywords: [
      ['local server memory', 'aplikasi masih stateful', 'Pindahkan state keluar dari server'],
      ['make the web tier stateless', 'simpan session di store terpusat cepat', 'Amazon ElastiCache atau DynamoDB']
    ],
    tip: {
      en: 'Stateless web tier → offload sessions/carts to ElastiCache or DynamoDB.',
      id: 'Web tier stateless → simpan sesi/keranjang di ElastiCache atau DynamoDB.'
    }
  },
  {
    id: 'dva-d1-12',
    domain: 1,
    task: '1.1',
    q: {
      en: 'An application integrates with a third-party shipping rate API that occasionally returns HTTP 429 and 503 responses during brief spikes. Currently, hundreds of concurrent workers retry immediately in a tight loop, causing cascading failures. Which code pattern should the developer implement?',
      id: 'Sebuah aplikasi terintegrasi dengan API tarif pengiriman pihak ketiga yang sesekali mengembalikan HTTP 429 dan 503 saat lonjakan singkat. Saat ini, ratusan worker bersamaan langsung melakukan retry terus-menerus tanpa jeda sehingga memicu kegagalan berantai. Pola kode mana yang harus diterapkan developer?'
    },
    options: [
      { en: 'Disable all retries so any transient 503 permanently fails the customer order.', id: 'Matikan semua retry sehingga setiap 503 sementara langsung menggagalkan pesanan pelanggan secara permanen.' },
      { en: 'Double the number of worker threads to push requests through faster.', id: 'Gandakan jumlah thread worker agar request lebih cepat tembus.' },
      { en: 'Hardcode a fixed 1-second sleep on every worker so all workers retry at the exact same second.', id: 'Pasang jeda tetap 1 detik di setiap worker agar semua worker mencoba ulang di detik yang sama persis.' },
      { en: 'Implement retries with exponential backoff and randomized jitter, bounded timeouts, and a circuit breaker to stop hammering an unhealthy downstream dependency.', id: 'Terapkan retry dengan exponential backoff dan jitter acak, timeout terbatas, serta circuit breaker agar tidak terus menggempur layanan hilir yang sedang terganggu.' }
    ],
    answer: 3,
    why: {
      en: 'Exponential backoff increases wait time between retries, randomized jitter spreads out concurrent callers to prevent a thundering herd, and a circuit breaker fails fast when the third-party API is down so resources are protected.',
      id: 'Exponential backoff memperbesar jeda antar-retry, jitter acak menyebar waktu coba ulang agar tidak terjadi thundering herd, dan circuit breaker mencegah aplikasi terus menggempur API pihak ketiga yang sedang tumbang.'
    },
    wrong: [
      { en: 'Disabling retries completely turns recoverable transient glitches into user-facing failures.', id: 'Mematikan retry sama sekali membuat gangguan sementara yang bisa pulih menjadi kegagalan permanen.' },
      { en: 'Adding more threads increases load on the struggling API and worsens throttling.', id: 'Menambah thread justru memperparah beban dan throttling pada API yang sedang kewalahan.' },
      { en: 'A fixed identical delay causes synchronized retry bursts (thundering herd) every second.', id: 'Jeda tetap yang sama memicu gelombang retry serentak (thundering herd) di tiap detik.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['HTTP 429 and 503', 'error throttling / transient sementara', 'Retry dengan exponential backoff + jitter'],
      ['cascading failures', 'cegah beban berantai ke layanan down', 'Circuit breaker + bounded timeouts']
    ],
    tip: {
      en: 'Intermittent 429/503 from AWS or 3rd-party API → Exponential backoff + jitter + circuit breaker.',
      id: 'Error sementara 429/503 dari AWS/pihak ketiga → Exponential backoff + jitter + circuit breaker.'
    }
  },
  {
    id: 'dva-d1-13',
    domain: 1,
    task: '1.1',
    q: {
      en: 'An IoT telemetry app ingests sensor readings into Amazon Kinesis Data Streams. Multiple independent real-time consumers (fraud detection, alerting, and dashboarding) read the same stream simultaneously and are hitting ReadProvisionedThroughputExceeded errors. How can the developer give each consumer dedicated read bandwidth with minimal latency?',
      id: 'Aplikasi telemetri IoT mengirim pembacaan sensor ke Amazon Kinesis Data Streams. Beberapa konsumer real-time independen (deteksi fraud, alerting, dan dashboard) membaca stream yang sama bersamaan dan terkena error ReadProvisionedThroughputExceeded. Bagaimana developer memberi tiap konsumer bandwidth baca khusus dengan latensi minimal?'
    },
    options: [
      { en: 'Register each consumer with Kinesis Enhanced Fan-Out so each consumer receives dedicated 2 MB/s read throughput per shard.', id: 'Daftarkan tiap konsumer dengan Kinesis Enhanced Fan-Out sehingga tiap konsumer mendapat throughput baca khusus 2 MB/s per shard.' },
      { en: 'Increase the Kinesis stream retention period from 24 hours to 365 days.', id: 'Naikkan masa retensi Kinesis stream dari 24 jam menjadi 365 hari.' },
      { en: 'Switch from Kinesis Data Streams to Amazon SQS Standard queues.', id: 'Ganti Kinesis Data Streams menjadi antrean Amazon SQS Standard.' },
      { en: 'Reduce the number of shards to consolidate consumer reads.', id: 'Kurangi jumlah shard agar pembacaan konsumer terpusat.' }
    ],
    answer: 0,
    why: {
      en: 'Standard Kinesis consumers share 2 MB/s per shard. Enhanced Fan-Out gives each registered consumer its own dedicated 2 MB/s per shard pipe over HTTP/2 with lower propagation latency.',
      id: 'Konsumer standar Kinesis berbagi jatah 2 MB/s per shard. Enhanced Fan-Out memberi setiap konsumer terdaftar jalur khusus 2 MB/s per shard lewat HTTP/2 dengan latensi lebih rendah.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'Increasing retention allows longer replay but does not raise per-shard read throughput.', id: 'Menambah retensi hanya memperpanjang replay, tidak menaikkan throughput baca per shard.' },
      { en: 'A single SQS queue delivers each message to only one consumer rather than multiple independent stream consumers with replay.', id: 'Satu antrean SQS hanya mengirim tiap pesan ke satu konsumer, bukan banyak konsumer paralel dengan replay.' },
      { en: 'Reducing shards decreases total throughput and makes throttling worse.', id: 'Mengurangi shard justru menurunkan total kapasitas dan memperparah throttling.' }
    ],
    keywords: [
      ['Multiple independent real-time consumers', 'banyak konsumer baca 1 Kinesis stream', 'Kinesis Enhanced Fan-Out'],
      ['ReadProvisionedThroughputExceeded', 'berebut jatah baca 2 MB/s per shard', 'Dedicated 2 MB/s per konsumer/shard']
    ],
    tip: {
      en: 'Multiple Kinesis consumers competing for read throughput → Enhanced Fan-Out (dedicated 2 MB/s per consumer/shard).',
      id: 'Banyak konsumer Kinesis berebut bandwidth baca → Enhanced Fan-Out (2 MB/s khusus per konsumer/shard).'
    }
  },
  {
    id: 'dva-d1-14',
    domain: 1,
    task: '1.1',
    q: {
      en: 'A developer writes Python code in VS Code to interact with Amazon S3 and DynamoDB and wants inline code completion, explanations of unfamiliar legacy code, and security vulnerability scanning directly inside the IDE. Which AWS service should the developer use?',
      id: 'Seorang developer menulis kode Python di VS Code untuk berinteraksi dengan Amazon S3 dan DynamoDB, dan menginginkan saran kode inline, penjelasan kode legacy yang asing, serta pemindaian celah keamanan langsung di dalam IDE. Layanan AWS mana yang harus digunakan developer?'
    },
    options: [
      { en: 'AWS CloudShell', id: 'AWS CloudShell' },
      { en: 'Amazon Q Developer', id: 'Amazon Q Developer' },
      { en: 'AWS CodeArtifact', id: 'AWS CodeArtifact' },
      { en: 'AWS X-Ray', id: 'AWS X-Ray' }
    ],
    answer: 1,
    why: {
      en: 'Amazon Q Developer integrates into IDEs like VS Code to provide inline code suggestions, code explanations, refactoring assistance, and code security scans.',
      id: 'Amazon Q Developer terintegrasi langsung di IDE seperti VS Code untuk saran kode inline, penjelasan kode, bantuan refactoring, serta pemindaian kerentanan keamanan kode.'
    },
    wrong: [
      { en: 'AWS CloudShell is a browser-based terminal for running AWS CLI commands, not an IDE AI coding assistant.', id: 'AWS CloudShell adalah terminal berbasis browser untuk AWS CLI, bukan asisten AI coding di IDE.' },
      { en: '', id: '' },
      { en: 'AWS CodeArtifact is a managed package repository for libraries like PyPI and npm.', id: 'AWS CodeArtifact adalah repositori paket/dependensi seperti PyPI dan npm.' },
      { en: 'AWS X-Ray traces distributed runtime requests rather than assisting with IDE code authoring.', id: 'AWS X-Ray melacak request runtime terdistribusi, bukan asisten penulisan kode di IDE.' }
    ],
    keywords: [
      ['inline code completion', 'asisten AI coding di IDE', 'Amazon Q Developer'],
      ['security vulnerability scanning directly inside the IDE', 'pemindaian keamanan kode di IDE', 'Amazon Q Developer']
    ],
    tip: {
      en: 'IDE inline code suggestions, explanations, test generation, and security scans → Amazon Q Developer.',
      id: 'Saran kode inline di IDE, penjelasan kode, buat tes, dan scan keamanan → Amazon Q Developer.'
    }
  },
  {
    id: 'dva-d1-15',
    domain: 1,
    task: '1.1',
    q: {
      en: 'A developer\'s Python script uses boto3 to list all objects in an S3 bucket containing 5,000 objects via list_objects_v2, but the code only processes 1,000 objects and silently skips the rest. What is the clean SDK-native fix?',
      id: 'Skrip Python seorang developer memakai boto3 untuk mendaftar semua objek di bucket S3 berisi 5.000 objek lewat list_objects_v2, tetapi kode hanya memproses 1.000 objek dan melewatkan sisanya. Apa perbaikan native AWS SDK yang paling rapi?'
    },
    options: [
      { en: 'Increase the Lambda timeout to 900 seconds so list_objects_v2 returns all 5,000 keys in one call.', id: 'Naikkan timeout Lambda menjadi 900 detik agar list_objects_v2 mengembalikan seluruh 5.000 key dalam satu panggilan.' },
      { en: 'Switch from list_objects_v2 to head_object in a single call.', id: 'Ganti list_objects_v2 menjadi head_object dalam satu panggilan.' },
      { en: 'Use the AWS SDK Paginator (get_paginator("list_objects_v2")) or loop using NextContinuationToken until IsTruncated is false.', id: 'Gunakan AWS SDK Paginator (get_paginator("list_objects_v2")) atau loop memakai NextContinuationToken sampai IsTruncated bernilai false.' },
      { en: 'Set MaxKeys to 10,000 in list_objects_v2.', id: 'Set parameter MaxKeys menjadi 10.000 pada list_objects_v2.' }
    ],
    answer: 2,
    why: {
      en: 'S3 list_objects_v2 returns at most 1,000 keys per response page. Using the AWS SDK Paginator (or looping on NextContinuationToken while IsTruncated is true) retrieves all objects reliably.',
      id: 'S3 list_objects_v2 mengembalikan maksimal 1.000 objek per halaman respons. Memakai AWS SDK Paginator (atau loop NextContinuationToken selama IsTruncated bernilai true) mengambil semua objek dengan rapi.'
    },
    wrong: [
      { en: 'Timeout does not change the 1,000-key API page limit of list_objects_v2.', id: 'Timeout tidak mengubah batas 1.000 objek per halaman dari API list_objects_v2.' },
      { en: 'head_object fetches metadata for one known object key, not a bucket listing.', id: 'head_object hanya mengambil metadata satu objek tertentu, bukan daftar isi bucket.' },
      { en: '', id: '' },
      { en: 'S3 caps MaxKeys at 1,000 per request even if a higher number is requested.', id: 'S3 tetap membatasi MaxKeys maksimal 1.000 per request meski diisi angka lebih besar.' }
    ],
    keywords: [
      ['only processes 1,000 objects', 'batas halaman API S3 list_objects_v2', 'Gunakan paginasi SDK'],
      ['SDK-native fix', 'iterasi halaman otomatis di AWS SDK', 'SDK Paginator / NextContinuationToken']
    ],
    tip: {
      en: 'AWS list APIs truncate results per page (e.g. S3 = 1,000) → use AWS SDK Paginators.',
      id: 'API daftar AWS memotong hasil per halaman (mis. S3 = 1.000) → gunakan AWS SDK Paginators.'
    }
  },
  {
    id: 'dva-d1-16',
    domain: 1,
    task: '1.2',
    q: {
      en: 'A developer attaches an AWS Lambda function to private subnets in a VPC so it can query an Amazon RDS database. Immediately afterward, calls from the same Lambda function to a public third-party payment API time out. What is the correct fix?',
      id: 'Seorang developer menautkan fungsi AWS Lambda ke private subnet di dalam VPC agar bisa men-query database Amazon RDS. Segera setelah itu, panggilan dari fungsi Lambda yang sama ke API pembayaran pihak ketiga di internet mengalami timeout. Apa perbaikan yang benar?'
    },
    options: [
      { en: 'Attach a public IP address directly to the Lambda function\'s ENI in the private subnet.', id: 'Pasang alamat IP publik langsung ke ENI fungsi Lambda di private subnet.' },
      { en: 'Move the Lambda function into a public subnet without a NAT Gateway.', id: 'Pindahkan fungsi Lambda ke public subnet tanpa NAT Gateway.' },
      { en: 'Create a Gateway VPC Endpoint for external third-party internet APIs.', id: 'Buat Gateway VPC Endpoint untuk API internet pihak ketiga.' },
      { en: 'Place a NAT Gateway in a public subnet and add a 0.0.0.0/0 route from the Lambda private subnets\' route table to the NAT Gateway.', id: 'Pasang NAT Gateway di public subnet dan tambahkan rute 0.0.0.0/0 dari route table private subnet Lambda menuju NAT Gateway.' }
    ],
    answer: 3,
    why: {
      en: 'VPC-attached Lambda functions use ENIs without public IPs. To reach external internet endpoints while accessing private VPC resources, place the function in private subnets that route 0.0.0.0/0 to a NAT Gateway in a public subnet.',
      id: 'Lambda yang terhubung ke VPC memakai ENI tanpa IP publik. Agar tetap bisa mengakses internet sekaligus resource privat VPC, taruh Lambda di private subnet yang merutekan 0.0.0.0/0 ke NAT Gateway di public subnet.'
    },
    wrong: [
      { en: 'AWS does not assign public IP addresses to Lambda VPC ENIs.', id: 'AWS tidak memberikan alamat IP publik ke ENI VPC milik Lambda.' },
      { en: 'Placing Lambda in a public subnet still does not grant internet access because Lambda ENIs do not get public IP addresses.', id: 'Menaruh Lambda di public subnet tetap tidak memberinya akses internet karena ENI Lambda tidak punya IP publik.' },
      { en: 'Gateway VPC Endpoints only exist for Amazon S3 and Amazon DynamoDB, not arbitrary third-party APIs.', id: 'Gateway VPC Endpoint hanya tersedia untuk Amazon S3 dan DynamoDB, bukan API internet pihak ketiga.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['attaches an AWS Lambda function to private subnets', 'Lambda di VPC pakai ENI tanpa IP publik', 'Tidak ada akses internet default'],
      ['public third-party payment API time out', 'butuh jalur keluar internet dari VPC', 'NAT Gateway di public subnet']
    ],
    tip: {
      en: 'Lambda inside VPC needs internet → Private subnet → NAT Gateway in public subnet → Internet Gateway.',
      id: 'Lambda di dalam VPC butuh internet → Private subnet → NAT Gateway di public subnet → Internet Gateway.'
    }
  },
  {
    id: 'dva-d1-17',
    domain: 1,
    task: '1.2',
    q: {
      en: 'An AWS Lambda function processes images in a CPU-intensive loop and currently has 256 MB of memory configured. Execution takes 12 seconds per invocation, and the developer wants to reduce execution duration without changing the algorithm. What should the developer do?',
      id: 'Sebuah fungsi AWS Lambda memproses gambar dalam loop berat CPU dan saat ini dikonfigurasi dengan memori 256 MB. Eksekusi memakan waktu 12 detik per invokasi, dan developer ingin mempercepat durasi eksekusi tanpa mengubah algoritma. Apa yang harus dilakukan developer?'
    },
    options: [
      { en: 'Increase the Lambda function\'s memory allocation (between 128 MB and 10,240 MB) because vCPU power scales proportionally with memory.', id: 'Naikkan alokasi memori fungsi Lambda (antara 128 MB hingga 10.240 MB) karena tenaga vCPU ikut naik proporsional bersama memori.' },
      { en: 'Increase the /tmp ephemeral storage size from 512 MB to 10 GB to get more vCPUs.', id: 'Naikkan ukuran storage sementara /tmp dari 512 MB menjadi 10 GB agar mendapat lebih banyak vCPU.' },
      { en: 'Raise the function timeout from 30 seconds to 900 seconds to accelerate execution.', id: 'Naikkan timeout fungsi dari 30 detik menjadi 900 detik untuk mempercepat eksekusi.' },
      { en: 'Enable Reserved Concurrency of 100 to give a single invocation more CPU cores.', id: 'Aktifkan Reserved Concurrency sebesar 100 agar satu invokasi mendapat lebih banyak core CPU.' }
    ],
    answer: 0,
    why: {
      en: 'In AWS Lambda, CPU power and network bandwidth scale linearly with configured memory (128 MB to 10,240 MB). Raising memory gives CPU-bound functions more vCPU and dramatically lowers duration.',
      id: 'Di AWS Lambda, tenaga vCPU dan bandwidth jaringan naik sebanding dengan memori yang diatur (128 MB–10.240 MB). Menaikkan memori memberi vCPU lebih besar sehingga durasi fungsi CPU-bound turun drastis.'
    },
    wrong: [
      { en: '', id: '' },
      { en: '/tmp storage controls temporary disk capacity (512 MB–10 GB) and does not increase CPU allocation.', id: 'Storage /tmp hanya mengatur kapasitas disk sementara (512 MB–10 GB), bukan menambah vCPU.' },
      { en: 'Timeout only extends how long a function is allowed to run before being terminated; it does not speed up execution.', id: 'Timeout hanya memperpanjang batas waktu sebelum dihentikan, tidak mempercepat proses.' },
      { en: 'Reserved Concurrency caps/reserves parallel executions across requests; it does not add CPU cores to a single invocation.', id: 'Reserved Concurrency mengatur batas jumlah eksekusi paralel, bukan menambah core CPU untuk satu eksekusi.' }
    ],
    keywords: [
      ['CPU-intensive', 'bottleneck CPU di Lambda', 'Naikkan alokasi Memory'],
      ['reduce execution duration', 'CPU skala proporsional dengan RAM (128–10.240 MB)', 'Naikkan memori Lambda']
    ],
    tip: {
      en: 'Lambda CPU scales with Memory (128–10,240 MB). CPU-bound & slow → increase Memory!',
      id: 'CPU Lambda ikut naik bersama Memory (128–10.240 MB). Fungsi CPU-bound lambat → naikkan Memory!'
    }
  },
  {
    id: 'dva-d1-18',
    domain: 1,
    task: '1.2',
    q: {
      en: 'A machine-learning inference Lambda function requires 3.5 GB of compiled native libraries and model weights packaged with the code. Trying to upload a .zip deployment package fails because it exceeds Lambda\'s unzipped limit. What is the BEST way to package and deploy this Lambda function?',
      id: 'Sebuah fungsi Lambda inferensi ML membutuhkan 3,5 GB pustaka native terkompilasi dan bobot model yang dikemas bersama kode. Mengunggah paket deployment .zip gagal karena melewati batas unzipped Lambda. Apa cara TERBAIK untuk mengemas dan men-deploy fungsi Lambda ini?'
    },
    options: [
      { en: 'Split the 3.5 GB libraries across 10 Lambda Layers.', id: 'Pecah pustaka 3,5 GB tersebut ke dalam 10 Lambda Layers.' },
      { en: 'Package the function and its 3.5 GB dependencies as a Lambda container image (up to 10 GB) stored in Amazon ECR.', id: 'Kemas fungsi beserta dependensi 3,5 GB sebagai Lambda container image (hingga 10 GB) yang disimpan di Amazon ECR.' },
      { en: 'Store the 3.5 GB libraries inside Lambda environment variables.', id: 'Simpan pustaka 3,5 GB tersebut di dalam environment variables Lambda.' },
      { en: 'Upload the 3.5 GB .zip file directly through the Lambda console using S3.', id: 'Unggah file .zip 3,5 GB langsung lewat konsol Lambda memakai S3.' }
    ],
    answer: 1,
    why: {
      en: 'Zip packages (including up to 5 layers) are limited to 50 MB zipped direct upload and 250 MB unzipped. Lambda container images stored in Amazon ECR support up to 10 GB, easily accommodating 3.5 GB of dependencies.',
      id: 'Paket .zip (termasuk maks 5 layers) dibatasi 50 MB zipped upload langsung dan 250 MB unzipped. Lambda container image di Amazon ECR mendukung hingga 10 GB sehingga mudah menampung 3,5 GB dependensi.'
    },
    wrong: [
      { en: 'A Lambda function supports at most 5 layers, and the combined unzipped total of code plus layers still cannot exceed 250 MB.', id: 'Lambda hanya mendukung maksimal 5 layers, dan total unzipped kode + layers tetap tidak boleh melebihi 250 MB.' },
      { en: '', id: '' },
      { en: 'Lambda environment variables are limited to 4 KB total.', id: 'Environment variables Lambda dibatasi total hanya 4 KB.' },
      { en: 'Even when uploaded via S3, a .zip deployment package still cannot exceed 250 MB unzipped.', id: 'Meski diunggah lewat S3, paket .zip tetap tidak boleh melebihi 250 MB saat diekstrak.' }
    ],
    keywords: [
      ['3.5 GB', 'melebihi batas 250 MB unzipped zip/layers', 'Lambda container image (maks 10 GB)'],
      ['exceeds Lambda\'s unzipped limit', 'batas zip 50/250 MB (≤5 layers)', 'Gunakan container image di Amazon ECR']
    ],
    tip: {
      en: 'Lambda zip limits: 50 MB direct / 250 MB unzipped (max 5 layers). Container image in ECR: up to 10 GB.',
      id: 'Batas zip Lambda: 50 MB langsung / 250 MB unzipped (maks 5 layers). Container image di ECR: hingga 10 GB.'
    }
  },
  {
    id: 'dva-d1-19',
    domain: 1,
    task: '1.2',
    q: {
      en: 'A video processing Lambda function downloads a 4 GB raw clip from S3, transcodes it locally in temporary disk space, and uploads the result back to S3 within 6 minutes. The function fails with a "No space left on device" error. What is the simplest fix?',
      id: 'Sebuah fungsi Lambda pemroses video mengunduh klip mentah 4 GB dari S3, melakukan transcoding lokal di ruang disk sementara, lalu mengunggah hasilnya ke S3 dalam 6 menit. Fungsi gagal dengan error "No space left on device". Apa perbaikan paling sederhana?'
    },
    options: [
      { en: 'Increase Lambda memory to 10,240 MB so /tmp automatically grows to 10 GB.', id: 'Naikkan memori Lambda menjadi 10.240 MB agar /tmp otomatis membesar ke 10 GB.' },
      { en: 'Attach an Amazon EBS gp3 volume directly to the Lambda function.', id: 'Pasang volume Amazon EBS gp3 langsung ke fungsi Lambda.' },
      { en: 'Increase the Lambda function\'s ephemeral /tmp storage configuration (configurable from 512 MB up to 10 GB) to at least 8–10 GB.', id: 'Naikkan konfigurasi ephemeral storage /tmp fungsi Lambda (dapat diatur dari 512 MB hingga 10 GB) menjadi minimal 8–10 GB.' },
      { en: 'Move the temporary files into Lambda environment variables.', id: 'Pindahkan file sementara ke dalam environment variables Lambda.' }
    ],
    answer: 2,
    why: {
      en: 'Lambda /tmp ephemeral storage defaults to 512 MB and can be independently configured up to 10 GB—enough for the 4 GB input plus transcoded output without needing external storage.',
      id: 'Ephemeral storage /tmp di Lambda default-nya 512 MB dan bisa diatur secara independen hingga 10 GB—cukup untuk file input 4 GB plus output transcoding tanpa storage tambahan.'
    },
    wrong: [
      { en: 'Increasing memory scales CPU and RAM, not /tmp disk size, which is configured separately.', id: 'Menaikkan memori menambah RAM dan CPU, bukan memperbesar disk /tmp yang punya pengaturan terpisah.' },
      { en: 'Amazon EBS volumes cannot be attached directly to AWS Lambda functions (Amazon EFS is used when shared/persistent storage > 10 GB is needed).', id: 'Volume EBS tidak bisa dipasang langsung ke Lambda (Amazon EFS yang digunakan bila butuh storage > 10 GB atau bersama).' },
      { en: '', id: '' },
      { en: 'Environment variables are capped at 4 KB total and are not for binary media files.', id: 'Environment variables maksimal hanya 4 KB dan bukan untuk file video.' }
    ],
    keywords: [
      ['4 GB raw clip', 'butuh ruang sementara > 512 MB namun ≤ 10 GB', 'Naikkan konfigurasi /tmp (512 MB–10 GB)'],
      ['No space left on device', 'disk /tmp default 512 MB penuh', 'Konfigurasi ephemeral storage /tmp']
    ],
    tip: {
      en: 'Lambda /tmp = 512 MB (default) up to 10 GB. Need > 10 GB or shared persistent files → mount Amazon EFS.',
      id: 'Lambda /tmp = 512 MB (default) hingga 10 GB. Butuh > 10 GB atau file bersama → mount Amazon EFS.'
    }
  },
  {
    id: 'dva-d1-20',
    domain: 1,
    task: '1.2',
    q: {
      en: 'An S3 bucket triggers an AWS Lambda function asynchronously whenever an image is uploaded. The team wants to send successful event metadata to an EventBridge bus AND send failed events (after retries) with full error context to an SQS queue. Which Lambda feature should they configure?',
      id: 'Sebuah bucket S3 memicu fungsi AWS Lambda secara asinkron setiap kali gambar diunggah. Tim ingin mengirim metadata event yang berhasil ke EventBridge bus DAN mengirim event yang gagal (setelah retry) beserta konteks error lengkap ke antrean SQS. Fitur Lambda mana yang harus dikonfigurasi?'
    },
    options: [
      { en: 'A Lambda Dead-Letter Queue (DLQ) for both success and failure events', id: 'Lambda Dead-Letter Queue (DLQ) untuk event sukses maupun gagal' },
      { en: 'API Gateway Gateway Responses', id: 'API Gateway Gateway Responses' },
      { en: 'Event Source Mapping Bisect Batch on Function Error', id: 'Event Source Mapping Bisect Batch on Function Error' },
      { en: 'AWS Lambda Destinations configured for both On-Success (EventBridge) and On-Failure (SQS)', id: 'AWS Lambda Destinations yang dikonfigurasi untuk On-Success (EventBridge) dan On-Failure (SQS)' }
    ],
    answer: 3,
    why: {
      en: 'Lambda Destinations work with asynchronous invocations and let you route both on-success and on-failure records—complete with request/response and error metadata—to targets including EventBridge, SQS, SNS, or another Lambda.',
      id: 'Lambda Destinations bekerja pada invokasi asinkron dan memungkinkan pengiriman hasil on-success maupun on-failure—lengkap dengan konteks payload dan error—ke target seperti EventBridge, SQS, SNS, atau Lambda lain.'
    },
    wrong: [
      { en: 'A Lambda DLQ only supports failure routing (to SQS or SNS) and does not support on-success routing or rich execution context.', id: 'Lambda DLQ hanya mendukung routing kegagalan (ke SQS/SNS) tanpa on-success dan tanpa konteks lengkap.' },
      { en: 'API Gateway is not involved in an S3 asynchronous trigger.', id: 'API Gateway tidak terlibat dalam pemicu asinkron S3.' },
      { en: 'Bisect Batch on Function Error is for Kinesis/DynamoDB Streams Event Source Mappings, not S3 asynchronous invocations.', id: 'Bisect Batch on Function Error khusus Event Source Mapping stream (Kinesis/DynamoDB Streams), bukan invokasi asinkron S3.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['triggers an AWS Lambda function asynchronously', 'invokasi asinkron S3', 'Lambda Destinations'],
      ['successful event metadata', 'routing on-success DAN on-failure', 'Lambda Destinations (bukan DLQ biasa)']
    ],
    tip: {
      en: 'Async Lambda needing on-success AND/OR rich on-failure routing → Lambda Destinations (DLQ is async failure-only).',
      id: 'Lambda async butuh on-success DAN/ATAU konteks lengkap on-failure → Lambda Destinations (DLQ hanya failure).'
    }
  },
  {
    id: 'dva-d1-21',
    domain: 1,
    task: '1.2',
    q: {
      en: 'An AWS Lambda function polls an Amazon SQS queue via an Event Source Mapping with a batch size of 10. When record #7 in the batch fails due to a transient error while the other 9 succeed, Lambda retries all 10 records, causing duplicate work. How should the developer fix this cleanly?',
      id: 'Fungsi AWS Lambda menarik pesan dari antrean Amazon SQS lewat Event Source Mapping dengan batch size 10. Ketika record ke-7 gagal karena error sementara sementara 9 lainnya sukses, Lambda mengulang seluruh 10 record sehingga terjadi kerja ganda. Bagaimana developer memperbaikinya secara bersih?'
    },
    options: [
      { en: 'Enable ReportBatchItemFailures on the Event Source Mapping and return {"batchItemFailures": [{"itemIdentifier": "<messageId>"}]} for only the failed item.', id: 'Aktifkan ReportBatchItemFailures pada Event Source Mapping dan kembalikan {"batchItemFailures": [{"itemIdentifier": "<messageId>"}]} hanya untuk item yang gagal.' },
      { en: 'Attach a Lambda Dead-Letter Queue (DLQ) to the Lambda function.', id: 'Pasang Lambda Dead-Letter Queue (DLQ) pada fungsi Lambda.' },
      { en: 'Enable Bisect Batch on Function Error on the SQS Event Source Mapping.', id: 'Aktifkan Bisect Batch on Function Error pada SQS Event Source Mapping.' },
      { en: 'Set the SQS queue Retention Period to 60 seconds.', id: 'Setel Retention Period antrean SQS menjadi 60 detik.' }
    ],
    answer: 0,
    why: {
      en: 'Enabling FunctionResponseTypes: ReportBatchItemFailures lets the Lambda handler report only the failed message IDs in batchItemFailures so SQS deletes the 9 succeeded messages and retries only the failed record.',
      id: 'Mengaktifkan ReportBatchItemFailures memungkinkan handler Lambda melaporkan hanya ID pesan yang gagal di batchItemFailures sehingga 9 pesan sukses dihapus dan hanya pesan gagal yang diulang.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'A Lambda function DLQ only applies to asynchronous invocations, not SQS Event Source Mappings (SQS uses its own queue DLQ).', id: 'DLQ pada fungsi Lambda hanya berlaku untuk invokasi asinkron, bukan Event Source Mapping SQS (SQS memakai DLQ antreannya sendiri).' },
      { en: 'Bisect Batch on Function Error applies to stream Event Source Mappings (Kinesis and DynamoDB Streams), not SQS.', id: 'Bisect Batch on Function Error hanya untuk Event Source Mapping stream (Kinesis/DynamoDB Streams), bukan SQS.' },
      { en: 'Lowering retention causes data loss rather than partial batch error handling.', id: 'Menurunkan retensi justru menghilangkan data, bukan menangani error parsial batch.' }
    ],
    keywords: [
      ['polls an Amazon SQS queue', 'SQS Event Source Mapping', 'Gunakan ReportBatchItemFailures'],
      ['retries all 10 records', 'hindari proses ulang item yang sudah sukses', 'Partial batch response (batchItemFailures)']
    ],
    tip: {
      en: 'Avoid reprocessing succeeded items in an SQS/stream batch → enable ReportBatchItemFailures.',
      id: 'Cegah proses ulang item yang sudah sukses dalam batch SQS/stream → aktifkan ReportBatchItemFailures.'
    }
  },
  {
    id: 'dva-d1-22',
    domain: 1,
    task: '1.2',
    q: {
      en: 'A Lambda function consuming an Amazon Kinesis Data Streams shard encounters a single malformed "poison-pill" record inside a batch of 100 records. The function keeps failing and retrying the whole batch, blocking the entire shard. Which Event Source Mapping settings isolate the bad record and keep the shard moving?',
      id: 'Fungsi Lambda yang membaca shard Amazon Kinesis Data Streams menemukan satu record rusak ("poison-pill") di dalam batch berisi 100 record. Fungsi terus gagal dan mengulang seluruh batch sehingga memblokir satu shard penuh. Pengaturan Event Source Mapping mana yang mengisolasi record rusak dan membuat shard tetap jalan?'
    },
    options: [
      { en: 'Attach a Lambda function DLQ and disable Event Source Mapping retries.', id: 'Pasang Lambda function DLQ dan matikan retry Event Source Mapping.' },
      { en: 'Enable Bisect Batch on Function Error, set MaximumRetryAttempts (or MaximumRecordAgeInSeconds), and configure an On-Failure Destination (SQS/SNS) on the Event Source Mapping.', id: 'Aktifkan Bisect Batch on Function Error, atur MaximumRetryAttempts (atau MaximumRecordAgeInSeconds), dan konfigurasikan On-Failure Destination (SQS/SNS) pada Event Source Mapping.' },
      { en: 'Set the Lambda timeout to 900 seconds and increase Batching Window to 300 seconds.', id: 'Atur timeout Lambda menjadi 900 detik dan naikkan Batching Window menjadi 300 detik.' },
      { en: 'Switch the Kinesis stream to On-Demand capacity mode.', id: 'Ubah Kinesis stream ke mode kapasitas On-Demand.' }
    ],
    answer: 1,
    why: {
      en: 'Bisect Batch on Function Error splits a failing stream batch in half recursively until the single poison-pill record is isolated; once it exceeds MaximumRetryAttempts (or record age), the Event Source Mapping sends its metadata to the On-Failure Destination so the shard advances.',
      id: 'Bisect Batch on Function Error memecah batch stream yang gagal menjadi dua secara berulang sampai record rusak terisolasi; setelah melewati batas retry/umur, Event Source Mapping mengirimnya ke On-Failure Destination agar shard lanjut berjalan.'
    },
    wrong: [
      { en: 'A Lambda function DLQ is for asynchronous invocations only, not Kinesis Event Source Mappings.', id: 'DLQ di fungsi Lambda hanya untuk invokasi asinkron, bukan Event Source Mapping Kinesis.' },
      { en: '', id: '' },
      { en: 'Raising timeout and batching window does not skip or isolate a malformed record.', id: 'Menaikkan timeout dan batching window tidak mengisolasi record yang rusak.' },
      { en: 'Kinesis On-Demand scales throughput capacity but does not resolve application errors on malformed records.', id: 'Mode On-Demand hanya menskalakan throughput, tidak mengatasi error kode pada record rusak.' }
    ],
    keywords: [
      ['poison-pill', 'satu record rusak memblokir shard stream', 'Bisect Batch on Function Error'],
      ['blocking the entire shard', 'keluarkan record gagal agar shard jalan lagi', 'MaximumRetryAttempts + On-Failure Destination']
    ],
    tip: {
      en: 'Kinesis / DynamoDB Streams poison-pill blocking shard → Bisect on error + retry limit + On-Failure Destination.',
      id: 'Poison-pill memblokir shard Kinesis / DynamoDB Streams → Bisect on error + batas retry + On-Failure Destination.'
    }
  },
  {
    id: 'dva-d1-23',
    domain: 1,
    task: '1.2',
    q: {
      en: 'An account has 10 production Lambda functions sharing the default account concurrency quota of 1,000. One non-critical batch Lambda function suddenly spikes to 950 concurrent executions, starving a mission-critical checkout API Lambda and also overwhelming a downstream RDS database. What should the developer configure?',
      id: 'Sebuah akun memiliki 10 fungsi Lambda produksi yang berbagi kuota concurrency default akun sebesar 1.000. Satu fungsi Lambda batch non-kritis tiba-tiba melonjak ke 950 eksekusi paralel, membuat Lambda checkout API kritis kekurangan jatah sekaligus membanjiri database RDS hilir. Apa yang harus dikonfigurasi developer?'
    },
    options: [
      { en: 'Enable Lambda SnapStart on the non-critical batch function.', id: 'Aktifkan Lambda SnapStart pada fungsi batch non-kritis.' },
      { en: 'Configure Provisioned Concurrency of 1,000 on the batch function.', id: 'Konfigurasikan Provisioned Concurrency sebesar 1.000 pada fungsi batch.' },
      { en: 'Set Reserved Concurrency on the batch function (to cap its max executions and protect RDS) and on the checkout Lambda (to guarantee its dedicated concurrency slice).', id: 'Atur Reserved Concurrency pada fungsi batch (untuk membatasi maks eksekusi dan melindungi RDS) serta pada Lambda checkout (untuk menjamin jatah concurrency khususnya).' },
      { en: 'Move the checkout Lambda into a different VPC subnet.', id: 'Pindahkan Lambda checkout ke subnet VPC yang berbeda.' }
    ],
    answer: 2,
    why: {
      en: 'Reserved Concurrency simultaneously caps a function\'s maximum concurrency (protecting downstream RDS and preventing it from consuming the shared 1,000-execution account pool) and guarantees dedicated capacity for critical functions.',
      id: 'Reserved Concurrency sekaligus membatasi maks concurrency sebuah fungsi (melindungi RDS dan mencegahnya menghabiskan jatah 1.000 akun) serta menjamin kapasitas khusus bagi fungsi kritis.'
    },
    wrong: [
      { en: 'SnapStart reduces cold start latency; it does not cap concurrency or protect account quotas.', id: 'SnapStart mengurangi cold start, bukan membatasi concurrency atau melindungi kuota.' },
      { en: 'Provisioned Concurrency pre-warms execution environments (and would consume the whole quota if set to 1,000 on the batch function).', id: 'Provisioned Concurrency hanya menghangatkan instans (dan menyetelnya 1.000 di batch justru makin menghabiskan kuota).' },
      { en: '', id: '' },
      { en: 'VPC subnets do not isolate the account-level Lambda concurrency pool.', id: 'Subnet VPC tidak memisahkan kuota concurrency Lambda tingkat akun.' }
    ],
    keywords: [
      ['default account concurrency quota of 1,000', 'jatah concurrency akun terbagi', 'Reserved Concurrency'],
      ['overwhelming a downstream RDS', 'batasi maks eksekusi paralel fungsi', 'Reserved Concurrency']
    ],
    tip: {
      en: 'Cap max concurrency / guarantee dedicated slice / protect DB → Reserved Concurrency. Eliminate cold starts → Provisioned Concurrency.',
      id: 'Batasi maks / jamin jatah / lindungi DB → Reserved Concurrency. Hilangkan cold start → Provisioned Concurrency.'
    }
  },
  {
    id: 'dva-d1-24',
    domain: 1,
    task: '1.2',
    q: {
      en: 'A customer-facing API backed by AWS Lambda experiences occasional 2-second cold starts during morning traffic ramps. The team wants predictable sub-100ms response times on EVERY request during business hours, with zero cold starts. Which feature should they enable?',
      id: 'Sebuah API pelanggan dengan backend AWS Lambda sesekali mengalami cold start 2 detik saat trafik pagi naik. Tim menginginkan waktu respons stabil di bawah 100 ms pada SETIAP request selama jam kerja, tanpa cold start. Fitur mana yang harus mereka aktifkan?'
    },
    options: [
      { en: 'Reserved Concurrency only', id: 'Reserved Concurrency saja' },
      { en: 'Lambda Dead-Letter Queue (DLQ)', id: 'Lambda Dead-Letter Queue (DLQ)' },
      { en: 'EventBridge Scheduler pinging the function every 15 minutes', id: 'EventBridge Scheduler yang melakukan ping ke fungsi tiap 15 menit' },
      { en: 'Provisioned Concurrency (scaled on a schedule via Application Auto Scaling) on a published Lambda alias/version', id: 'Provisioned Concurrency (diskalakan terjadwal lewat Application Auto Scaling) pada alias/versi Lambda yang dipublikasikan' }
    ],
    answer: 3,
    why: {
      en: 'Provisioned Concurrency keeps the specified number of Lambda execution environments pre-initialized and warm on a published version or alias, eliminating cold starts, and Application Auto Scaling can scale it up before business hours and down at night.',
      id: 'Provisioned Concurrency menjaga sejumlah execution environment Lambda tetap terinisialisasi dan hangat pada versi/alias terpublikasi sehingga menghilangkan cold start, serta bisa dijadwalkan dengan Application Auto Scaling.'
    },
    wrong: [
      { en: 'Reserved Concurrency guarantees capacity limits but does not keep execution environments pre-initialized.', id: 'Reserved Concurrency hanya menjamin kuota batas atas, bukan menghangatkan environment.' },
      { en: 'A DLQ handles failed async events and has no effect on cold start latency.', id: 'DLQ menangani kegagalan event asinkron dan tidak memengaruhi cold start.' },
      { en: 'A periodic ping only warms one container and fails to keep concurrent containers warm during sudden ramps.', id: 'Ping berkala hanya menghangatkan satu kontainer dan gagal mencegah cold start saat trafik paralel naik.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['zero cold starts', 'hilangkan cold start secara konsisten', 'Provisioned Concurrency'],
      ['during business hours', 'skala terjadwal sesuai jam ramai', 'Provisioned Concurrency + Application Auto Scaling']
    ],
    tip: {
      en: 'Eliminate Lambda cold starts strictly → Provisioned Concurrency (on a version/alias). Reduce cold starts cheaply on supported runtimes → Lambda SnapStart.',
      id: 'Hilangkan cold start secara ketat → Provisioned Concurrency. Pangkas cold start hemat → Lambda SnapStart.'
    }
  },
  {
    id: 'dva-d1-25',
    domain: 1,
    task: '1.2',
    q: {
      en: 'A developer wants to sharply reduce cold start latency on a supported AWS Lambda runtime that has a heavy framework initialization phase, without paying continuous hourly charges for Provisioned Concurrency. Which AWS Lambda feature is built specifically for this?',
      id: 'Seorang developer ingin memangkas latensi cold start secara tajam pada runtime AWS Lambda yang didukung yang memiliki fase inisialisasi framework berat, tanpa membayar biaya per jam terus-menerus untuk Provisioned Concurrency. Fitur AWS Lambda mana yang dirancang khusus untuk ini?'
    },
    options: [
      { en: 'AWS Lambda SnapStart', id: 'AWS Lambda SnapStart' },
      { en: 'AWS Lambda Extensions', id: 'AWS Lambda Extensions' },
      { en: 'AWS Lambda Function URLs', id: 'AWS Lambda Function URLs' },
      { en: 'Amazon S3 Transfer Acceleration', id: 'Amazon S3 Transfer Acceleration' }
    ],
    answer: 0,
    why: {
      en: 'AWS Lambda SnapStart takes an encrypted Firecracker microVM snapshot after the initialization phase when you publish a version and resumes new execution environments from that snapshot, sharply cutting cold start times.',
      id: 'AWS Lambda SnapStart mengambil snapshot terenkripsi setelah fase inisialisasi saat versi dipublikasikan lalu melanjutkan execution environment baru dari snapshot tersebut sehingga memangkas cold start secara drastis.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'Lambda Extensions integrate observability/security agents into the execution lifecycle; they do not snapshot initialization state.', id: 'Lambda Extensions menyisipkan agen observabilitas/keamanan ke siklus hidup eksekusi, bukan membuat snapshot init.' },
      { en: 'Function URLs expose an HTTPS endpoint directly on Lambda and do not eliminate heavy framework init times.', id: 'Function URLs hanya menyediakan endpoint HTTPS langsung untuk Lambda, bukan memangkas waktu init framework.' },
      { en: 'S3 Transfer Acceleration speeds up object uploads over the internet via CloudFront edge locations.', id: 'S3 Transfer Acceleration mempercepat upload objek ke S3 lewat edge CloudFront.' }
    ],
    keywords: [
      ['heavy framework initialization phase', 'cold start lambat di fase init', 'AWS Lambda SnapStart'],
      ['without paying continuous hourly charges for Provisioned Concurrency', 'alternatif hemat untuk pangkas cold start', 'AWS Lambda SnapStart']
    ],
    tip: {
      en: 'Snapshot post-init state to slash cold starts on published Lambda versions → AWS Lambda SnapStart.',
      id: 'Snapshot kondisi pasca-init untuk memangkas cold start versi Lambda → AWS Lambda SnapStart.'
    }
  },
  {
    id: 'dva-d1-26',
    domain: 1,
    task: '1.2',
    q: {
      en: 'A team deploys a new release of an AWS Lambda function and wants to route 10% of production traffic to the new release while keeping 90% on the stable release, without changing the client invocation ARN. How should they configure Lambda?',
      id: 'Sebuah tim merilis pembaruan fungsi AWS Lambda dan ingin mengarahkan 10% trafik produksi ke rilis baru sambil mempertahankan 90% di rilis stabil, tanpa mengubah ARN pemanggilan di klien. Bagaimana mereka harus mengonfigurasi Lambda?'
    },
    options: [
      { en: 'Edit the $LATEST code in place and pass a random header from clients.', id: 'Edit kode $LATEST langsung di tempat dan kirim header acak dari klien.' },
      { en: 'Publish immutable Lambda versions (e.g., v1 and v2) and configure a Lambda Alias (e.g., prod) with weighted traffic shifting (90% v1, 10% v2).', id: 'Publikasikan versi Lambda yang immutable (mis. v1 dan v2) dan konfigurasikan Lambda Alias (mis. prod) dengan weighted traffic shifting (90% v1, 10% v2).' },
      { en: 'Create two separate Lambda functions and duplicate the API Gateway resource path.', id: 'Buat dua fungsi Lambda terpisah dan gandakan resource path API Gateway.' },
      { en: 'Use Lambda Layers to split traffic between two Python files.', id: 'Gunakan Lambda Layers untuk membagi trafik antara dua file Python.' }
    ],
    answer: 1,
    why: {
      en: 'Published Lambda versions are immutable snapshots of code and configuration. A Lambda alias provides a stable ARN pointer and natively supports weighted traffic shifting across two published versions.',
      id: 'Versi Lambda yang dipublikasikan bersifat immutable (kode + konfigurasi terkunci). Lambda alias memberi ARN tetap sekaligus mendukung weighted traffic shifting antara dua versi terpublikasi.'
    },
    wrong: [
      { en: '$LATEST is mutable and cannot split traffic between old and new releases.', id: '$LATEST dapat berubah-ubah dan tidak mendukung pembagian trafik antar versi.' },
      { en: '', id: '' },
      { en: 'Creating separate functions and paths forces clients to change invocation endpoints.', id: 'Membuat dua fungsi dan path berbeda memaksa klien mengubah endpoint pemanggilan.' },
      { en: 'Lambda Layers share common libraries and do not perform traffic shifting.', id: 'Lambda Layers hanya berbagi pustaka bersama, bukan membagi trafik.' }
    ],
    keywords: [
      ['route 10% of production traffic', 'pembagian bobot trafik antar rilis', 'Lambda Alias weighted traffic shifting'],
      ['without changing the client invocation ARN', 'pointer stabil ke versi immutable', 'Lambda Versions + Alias']
    ],
    tip: {
      en: 'Lambda Versions = immutable. Lambda Aliases = stable pointer + weighted traffic shifting.',
      id: 'Lambda Versions = immutable. Lambda Aliases = pointer stabil + weighted traffic shifting.'
    }
  },
  {
    id: 'dva-d1-27',
    domain: 1,
    task: '1.2',
    q: {
      en: 'An asynchronous AWS Lambda function fails intermittently while calling a partner webhook. By default, how many times will AWS Lambda automatically retry the failed asynchronous event, and what is the maximum configurable event age in the internal async queue?',
      id: 'Fungsi AWS Lambda asinkron gagal sesekali saat memanggil webhook mitra. Secara default, berapa kali AWS Lambda otomatis mencoba ulang event asinkron yang gagal, dan berapa batas maksimum event age yang dapat dikonfigurasi di antrean asinkron internal?'
    },
    options: [
      { en: '0 retries by default; maximum event age 15 minutes', id: '0 kali retry secara default; maks event age 15 menit' },
      { en: '5 retries by default; maximum event age 14 days', id: '5 kali retry secara default; maks event age 14 hari' },
      { en: '2 retries by default; maximum event age up to 6 hours', id: '2 kali retry secara default; maks event age hingga 6 jam' },
      { en: '3 retries by default; maximum event age 24 hours', id: '3 kali retry secara default; maks event age 24 jam' }
    ],
    answer: 2,
    why: {
      en: 'For asynchronous invocations, AWS Lambda retries failed events twice by default (configurable from 0 to 2) and retains events in the internal queue for a maximum event age of up to 6 hours (60 seconds to 21,600 seconds).',
      id: 'Untuk invokasi asinkron, AWS Lambda mencoba ulang event gagal sebanyak 2 kali secara default (dapat diatur 0–2) dengan batas maksimum event age hingga 6 jam.'
    },
    wrong: [
      { en: 'Zero retries applies to synchronous invocations, not asynchronous invocations; 15 minutes (900 s) is the Lambda execution timeout.', id: '0 retry berlaku untuk invokasi sinkron, bukan asinkron; 15 menit (900 dtk) adalah batas timeout eksekusi.' },
      { en: '14 days is the maximum SQS message retention period, not Lambda async event age.', id: '14 hari adalah batas retensi maksimum SQS, bukan event age asinkron Lambda.' },
      { en: '', id: '' },
      { en: '24 hours is the default Kinesis/DynamoDB Streams retention, not Lambda async event age.', id: '24 jam adalah retensi default Kinesis/DynamoDB Streams, bukan event age asinkron Lambda.' }
    ],
    keywords: [
      ['asynchronous AWS Lambda', 'aturan retry invokasi asinkron', 'Default 2 kali retry'],
      ['maximum configurable event age', 'batas umur event di antrean async internal', 'Hingga 6 jam']
    ],
    tip: {
      en: 'Lambda async invocation: 2 retries by default, max event age up to 6 hours, Destinations / DLQ.',
      id: 'Lambda async: 2× retry default, max event age hingga 6 jam, Destinations / DLQ.'
    }
  },
  {
    id: 'dva-d1-28',
    domain: 1,
    task: '1.2',
    q: {
      en: 'Fourteen AWS Lambda functions across a microservices team all bundle the same 18 MB internal validation and SDK helper library inside each deployment package, slowing CI builds and duplicating updates. What is the cleanest way to share this library across the functions?',
      id: 'Empat belas fungsi AWS Lambda dalam satu tim microservice semuanya membundel pustaka validasi dan helper SDK internal 18 MB yang sama di tiap paket deployment, sehingga memperlambat build CI dan menduplikasi pembaruan. Apa cara paling bersih untuk berbagi pustaka ini lintas fungsi?'
    },
    options: [
      { en: 'Store the 18 MB library in Lambda environment variables.', id: 'Simpan pustaka 18 MB tersebut di dalam environment variables Lambda.' },
      { en: 'Download the 18 MB library from S3 inside the handler on every single invocation.', id: 'Unduh pustaka 18 MB dari S3 di dalam handler pada setiap invokasi.' },
      { en: 'Merge all 14 microservices into a single monolithic Lambda function.', id: 'Gabungkan ke-14 microservice ke dalam satu fungsi Lambda monolitik.' },
      { en: 'Package the shared library as an AWS Lambda Layer (up to 5 layers per function, staying within the 250 MB total unzipped limit) and attach it to all 14 functions.', id: 'Kemas pustaka bersama sebagai AWS Lambda Layer (maks 5 layers per fungsi, tetap dalam batas total 250 MB unzipped) lalu tautkan ke ke-14 fungsi.' }
    ],
    answer: 3,
    why: {
      en: 'Lambda Layers package common libraries or custom runtimes once and mount them into /opt across multiple functions, keeping individual deployment packages small and updates centralized (max 5 layers, 250 MB total unzipped).',
      id: 'Lambda Layers mengemas pustaka bersama sekali saja dan me-mount-nya ke /opt di banyak fungsi sehingga paket tiap fungsi tetap kecil dan pembaruan terpusat (maks 5 layers, total 250 MB unzipped).'
    },
    wrong: [
      { en: 'Environment variables are capped at 4 KB total.', id: 'Environment variables maksimal hanya 4 KB.' },
      { en: 'Downloading 18 MB on every invocation adds significant latency and S3 request overhead.', id: 'Mengunduh 18 MB di setiap invokasi menambah latensi tinggi dan biaya request S3.' },
      { en: 'Merging independent microservices breaks isolation and least-privilege IAM roles.', id: 'Menggabungkan microservice merusak isolasi dan prinsip least-privilege IAM.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['share this library across the functions', 'berbagi dependensi lintas fungsi Lambda', 'AWS Lambda Layer'],
      ['18 MB internal validation', 'masih jauh di bawah batas 250 MB unzipped', 'Lambda Layer (maks 5 layers)']
    ],
    tip: {
      en: 'Share common code/dependencies across Lambda functions → Lambda Layers (max 5 layers, 250 MB unzipped total).',
      id: 'Berbagi pustaka/dependensi antar fungsi Lambda → Lambda Layers (maks 5 layers, total 250 MB unzipped).'
    }
  },
  {
    id: 'dva-d1-29',
    domain: 1,
    task: '1.2',
    q: {
      en: 'A developer\'s Python Lambda function creates a new boto3 DynamoDB client and parses a 10 MB reference JSON file from S3 inside the handler function on every invocation, causing high p95 latency. What is the BEST code-level optimization?',
      id: 'Fungsi Lambda Python milik developer membuat klien boto3 DynamoDB baru dan mem-parsing file JSON referensi 10 MB dari S3 di dalam fungsi handler pada setiap invokasi, menyebabkan latensi p95 tinggi. Apa optimasi level kode TERBAIK?'
    },
    options: [
      { en: 'Initialize the boto3 client and load/cache the static reference JSON outside the handler (global scope) or into /tmp so warm invocations reuse them.', id: 'Inisialisasi klien boto3 dan muat/cache file JSON referensi statis di luar handler (scope global) atau ke /tmp agar dipakai ulang oleh warm invocations.' },
      { en: 'Increase the Lambda function timeout from 10 seconds to 900 seconds.', id: 'Naikkan timeout fungsi Lambda dari 10 detik menjadi 900 detik.' },
      { en: 'Attach a Lambda Dead-Letter Queue to cache the JSON file.', id: 'Pasang Lambda Dead-Letter Queue untuk meng-cache file JSON.' },
      { en: 'Convert the invocation from synchronous to asynchronous.', id: 'Ubah invokasi dari sinkron menjadi asinkron.' }
    ],
    answer: 0,
    why: {
      en: 'AWS Lambda reuses execution environments across warm invocations. Moving SDK client initialization and static reference loading outside the handler (or caching to /tmp) executes them once per cold start instead of every request.',
      id: 'AWS Lambda memakai ulang execution environment pada warm invocations. Memindahkan inisialisasi SDK dan pemuatan data statis ke luar handler (atau cache di /tmp) membuatnya hanya berjalan sekali saat cold start.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'Raising timeout does not reduce latency or avoid redundant initialization work.', id: 'Menaikkan timeout tidak mengurangi latensi maupun kerja inisialisasi berulang.' },
      { en: 'A DLQ stores failed async events and is not a cache.', id: 'DLQ menampung event gagal asinkron, bukan cache.' },
      { en: 'Changing invocation type does not eliminate redundant client creation and S3 downloads inside the handler.', id: 'Mengubah tipe invokasi tidak menghilangkan pembuatan klien dan unduhan S3 berulang di dalam handler.' }
    ],
    keywords: [
      ['inside the handler function on every invocation', 'anti-pattern inisialisasi berulang di handler', 'Pindahkan ke luar handler (global scope)'],
      ['high p95 latency', 'manfaatkan execution environment reuse', 'Init SDK & cache data di luar handler / /tmp']
    ],
    tip: {
      en: 'Always initialize SDK clients, DB pools, and static lookups OUTSIDE the Lambda handler for warm reuse.',
      id: 'Selalu inisialisasi klien SDK, koneksi DB, dan data statis DI LUAR handler Lambda agar dipakai ulang.'
    }
  },
  {
    id: 'dva-d1-30',
    domain: 1,
    task: '1.2',
    q: {
      en: 'A team wants all of its new Python and TypeScript Lambda functions to adopt consistent JSON structured logging, CloudWatch Embedded Metric Format (EMF) metrics, X-Ray tracing decorators, and idempotency checks with minimal boilerplate code. Which AWS-maintained library should they use?',
      id: 'Sebuah tim ingin seluruh fungsi Lambda Python dan TypeScript barunya menerapkan structured logging JSON yang konsisten, metrik CloudWatch Embedded Metric Format (EMF), dekorator tracing X-Ray, dan pengecekan idempotency dengan kode boilerplate minimal. Pustaka resmi AWS mana yang harus mereka pakai?'
    },
    options: [
      { en: 'AWS Schema Conversion Tool', id: 'AWS Schema Conversion Tool' },
      { en: 'Powertools for AWS Lambda', id: 'Powertools for AWS Lambda' },
      { en: 'AWS Amplify CLI', id: 'AWS Amplify CLI' },
      { en: 'Amazon Elastic Transcoder', id: 'Amazon Elastic Transcoder' }
    ],
    answer: 1,
    why: {
      en: 'Powertools for AWS Lambda provides developer-friendly utilities for structured logging, EMF custom metrics, X-Ray tracing, parameters caching, and idempotency across runtimes like Python, TypeScript, Java, and .NET.',
      id: 'Powertools for AWS Lambda menyediakan utilitas siap pakai untuk structured logging, metrik EMF, tracing X-Ray, caching parameter, dan idempotency di berbagai runtime seperti Python, TypeScript, Java, dan .NET.'
    },
    wrong: [
      { en: 'AWS SCT converts database schemas during migrations, not Lambda observability.', id: 'AWS SCT untuk konversi skema database saat migrasi, bukan observabilitas Lambda.' },
      { en: '', id: '' },
      { en: 'Amplify CLI scaffolds web/mobile full-stack apps rather than acting as a Lambda observability helper library.', id: 'Amplify CLI untuk membangun aplikasi web/mobile, bukan pustaka helper observabilitas Lambda.' },
      { en: 'Elastic Transcoder is a legacy media transcoding service unrelated to Lambda telemetry.', id: 'Elastic Transcoder adalah layanan konversi media lama yang tidak terkait telemetri Lambda.' }
    ],
    keywords: [
      ['JSON structured logging', 'logging terstruktur + metrik EMF + tracing', 'Powertools for AWS Lambda'],
      ['minimal boilerplate code', 'helper resmi observabilitas Lambda', 'Powertools for AWS Lambda']
    ],
    tip: {
      en: 'Lambda structured logs + EMF metrics + tracing + idempotency with minimal code → Powertools for AWS Lambda.',
      id: 'Structured logs + metrik EMF + tracing + idempotency di Lambda → Powertools for AWS Lambda.'
    }
  },
  {
    id: 'dva-d1-31',
    domain: 1,
    task: '1.3',
    q: {
      en: 'An application performs 20 strongly consistent reads per second on an Amazon DynamoDB table in Provisioned capacity mode, where each item is 6 KB. What is the MINIMUM number of Read Capacity Units (RCUs) required?',
      id: 'Sebuah aplikasi melakukan 20 strongly consistent reads per detik pada tabel Amazon DynamoDB mode Provisioned, di mana tiap item berukuran 6 KB. Berapa jumlah MINIMUM Read Capacity Units (RCU) yang dibutuhkan?'
    },
    options: [
      { en: '20 RCU', id: '20 RCU' },
      { en: '30 RCU', id: '30 RCU' },
      { en: '40 RCU', id: '40 RCU' },
      { en: '80 RCU', id: '80 RCU' }
    ],
    answer: 2,
    why: {
      en: '1 RCU = 1 strongly consistent read/s up to 4 KB. First round the 6 KB item UP to the next 4 KB multiple → 8 KB = 2 RCU per read. Multiply by 20 reads/s → 2 × 20 = 40 RCU.',
      id: '1 RCU = 1 strongly consistent read/dtk hingga 4 KB. Bulatkan ukuran 6 KB KE ATAS ke kelipatan 4 KB terdekat → 8 KB = 2 RCU per baca. Kalikan 20 baca/dtk → 2 × 20 = 40 RCU.'
    },
    wrong: [
      { en: '20 RCU would only cover 20 eventually consistent reads/s of 6 KB items (or 20 strongly consistent reads/s of ≤ 4 KB items).', id: '20 RCU hanya cukup untuk 20 eventually consistent reads/dtk item 6 KB (atau strongly consistent ≤ 4 KB).' },
      { en: '30 RCU comes from dividing 6 by 4 without rounding up (1.5 × 20), which violates DynamoDB\'s round-up-to-4-KB rule.', id: '30 RCU berasal dari 6 ÷ 4 tanpa pembulatan ke atas (1,5 × 20), padahal DynamoDB wajib membulatkan ke atas ke kelipatan 4 KB.' },
      { en: '', id: '' },
      { en: '80 RCU would be needed for 20 transactional reads/s of 6 KB items (2× strongly consistent).', id: '80 RCU adalah biaya untuk 20 transactional reads/dtk item 6 KB (2× lipat strongly consistent).' }
    ],
    keywords: [
      ['20 strongly consistent reads per second', '1 RCU = 1 strong read/dtk ≤ 4 KB', 'ceil(6/4) × 20 = 40 RCU'],
      ['each item is 6 KB', 'bulatkan ke atas ke kelipatan 4 KB (jadi 8 KB = 2)', '2 × 20 = 40 RCU']
    ],
    tip: {
      en: 'Strongly consistent RCU = ceil(itemKB / 4) × reads/sec. Always round item size UP to 4 KB first!',
      id: 'RCU strongly consistent = ceil(itemKB / 4) × baca/dtk. Selalu bulatkan ukuran item KE ATAS ke kelipatan 4 KB dulu!'
    }
  },
  {
    id: 'dva-d1-32',
    domain: 1,
    task: '1.3',
    q: {
      en: 'A product catalog service performs 100 eventually consistent reads per second against an Amazon DynamoDB table in Provisioned mode, with an average item size of 5 KB. How many RCUs must be provisioned?',
      id: 'Layanan katalog produk melakukan 100 eventually consistent reads per detik pada tabel Amazon DynamoDB mode Provisioned, dengan ukuran item 5 KB. Berapa RCU yang harus disediakan?'
    },
    options: [
      { en: '50 RCU', id: '50 RCU' },
      { en: '63 RCU', id: '63 RCU' },
      { en: '200 RCU', id: '200 RCU' },
      { en: '100 RCU', id: '100 RCU' }
    ],
    answer: 3,
    why: {
      en: 'Round 5 KB UP to the nearest 4 KB multiple → 8 KB (2 units of 4 KB). Because 1 RCU supports 2 eventually consistent reads/s of up to 4 KB, each 5 KB eventually consistent read costs 1 RCU → 100 × 1 = 100 RCU (formula: ceil(5/4) × 100 ÷ 2 = 100).',
      id: 'Bulatkan 5 KB KE ATAS ke kelipatan 4 KB → 8 KB (2 blok 4 KB). Karena 1 RCU mendukung 2 eventually consistent reads/dtk hingga 4 KB, maka: (2 × 100) ÷ 2 = 100 RCU.'
    },
    wrong: [
      { en: '50 RCU would only cover items up to 4 KB (1 × 100 ÷ 2).', id: '50 RCU hanya cukup bila ukuran item ≤ 4 KB (1 × 100 ÷ 2).' },
      { en: '63 RCU forgets to round 5 KB up to 8 KB before dividing by 2.', id: '63 RCU lupa membulatkan 5 KB ke atas menjadi 8 KB sebelum dibagi 2.' },
      { en: '200 RCU is the cost for strongly consistent reads (not eventually consistent reads).', id: '200 RCU adalah kebutuhan untuk strongly consistent reads, bukan eventually consistent.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['100 eventually consistent reads per second', '1 RCU = 2 eventual reads/dtk ≤ 4 KB', 'Bagi 2 dari hitungan strong'],
      ['item size of 5 KB', 'bulatkan 5 KB ke atas → 8 KB (2 blok)', '(2 × 100) ÷ 2 = 100 RCU']
    ],
    tip: {
      en: 'Eventually consistent RCU = ceil(itemKB / 4) × reads/sec ÷ 2 (half the cost of strongly consistent).',
      id: 'RCU eventually consistent = ceil(itemKB / 4) × baca/dtk ÷ 2 (setengah dari strongly consistent).'
    }
  },
  {
    id: 'dva-d1-33',
    domain: 1,
    task: '1.3',
    q: {
      en: 'A telemetry app writes 15 items per second to Amazon DynamoDB (Provisioned mode) using standard PutItem calls, where each item is 2.3 KB. What is the MINIMUM number of Write Capacity Units (WCUs) needed?',
      id: 'Aplikasi telemetri menulis 15 item per detik ke Amazon DynamoDB (mode Provisioned) memakai PutItem standar, dengan ukuran tiap item 2,3 KB. Berapa jumlah MINIMUM Write Capacity Units (WCU) yang dibutuhkan?'
    },
    options: [
      { en: '45 WCU', id: '45 WCU' },
      { en: '35 WCU', id: '35 WCU' },
      { en: '30 WCU', id: '30 WCU' },
      { en: '90 WCU', id: '90 WCU' }
    ],
    answer: 0,
    why: {
      en: '1 WCU = 1 standard write/s of up to 1 KB. Round 2.3 KB UP to the next 1 KB multiple → 3 WCU per write. Multiply by 15 writes/s → 3 × 15 = 45 WCU.',
      id: '1 WCU = 1 tulis standar/dtk hingga 1 KB. Bulatkan 2,3 KB KE ATAS ke kelipatan 1 KB terdekat → 3 WCU per tulis. Kalikan 15 tulis/dtk → 3 × 15 = 45 WCU.'
    },
    wrong: [
      { en: '', id: '' },
      { en: '35 WCU comes from multiplying 2.3 × 15 without rounding 2.3 KB up to 3 KB per item first.', id: '35 WCU berasal dari 2,3 × 15 tanpa membulatkan 2,3 KB ke atas menjadi 3 KB dulu.' },
      { en: '30 WCU rounds 2.3 KB down to 2 KB instead of rounding up.', id: '30 WCU membulatkan 2,3 KB ke bawah menjadi 2 KB, padahal wajib dibulatkan ke atas.' },
      { en: '90 WCU is the requirement for transactional writes (2× standard WCU), not standard PutItem.', id: '90 WCU adalah kebutuhan untuk transactional writes (2× WCU standar), bukan PutItem standar.' }
    ],
    keywords: [
      ['15 items per second', '1 WCU = 1 tulis/dtk ≤ 1 KB', 'ceil(2.3) × 15 = 45 WCU'],
      ['2.3 KB', 'bulatkan ke atas ke kelipatan 1 KB → 3 KB', '3 × 15 = 45 WCU']
    ],
    tip: {
      en: 'Standard WCU = ceil(itemKB / 1) × writes/sec. Always round item size UP to the nearest 1 KB!',
      id: 'WCU standar = ceil(itemKB / 1) × tulis/dtk. Selalu bulatkan ukuran item KE ATAS ke kelipatan 1 KB!'
    }
  },
  {
    id: 'dva-d1-34',
    domain: 1,
    task: '1.3',
    q: {
      en: 'A payment service executes 10 DynamoDB TransactWriteItems operations per second, and each transaction writes one 1.5 KB item. How many WCUs are consumed per second?',
      id: 'Layanan pembayaran menjalankan 10 operasi DynamoDB TransactWriteItems per detik, dan tiap transaksi menulis satu item berukuran 1,5 KB. Berapa WCU yang terpakai per detik?'
    },
    options: [
      { en: '20 WCU', id: '20 WCU' },
      { en: '40 WCU', id: '40 WCU' },
      { en: '30 WCU', id: '30 WCU' },
      { en: '15 WCU', id: '15 WCU' }
    ],
    answer: 1,
    why: {
      en: 'Round 1.5 KB UP to 2 KB (2 standard WCUs per item). Transactional writes cost 2× standard writes (prepare + commit), so each write consumes 4 WCUs → 4 × 10 = 40 WCU.',
      id: 'Bulatkan 1,5 KB KE ATAS menjadi 2 KB (2 WCU standar per item). Transactional write memakan 2× biaya standar, sehingga tiap tulis memakan 4 WCU → 4 × 10 = 40 WCU.'
    },
    wrong: [
      { en: '20 WCU is the cost for standard (non-transactional) writes of 1.5 KB items.', id: '20 WCU hanya untuk tulis standar non-transaksional item 1,5 KB.' },
      { en: '', id: '' },
      { en: '30 WCU multiplies 1.5 × 2 × 10 without rounding 1.5 KB up to 2 KB first.', id: '30 WCU mengalikan 1,5 × 2 × 10 tanpa membulatkan 1,5 KB ke atas menjadi 2 KB dulu.' },
      { en: '15 WCU omits both the 1 KB ceiling round-up and the 2× transactional multiplier.', id: '15 WCU melewatkan pembulatan 1 KB ke atas sekaligus pengali 2× transaksi.' }
    ],
    keywords: [
      ['TransactWriteItems', 'operasi transaksional DynamoDB', 'Biaya 2× WCU standar'],
      ['1.5 KB', 'bulatkan ke atas ke 2 KB lalu kali 2× transaksi', '2 × 2 × 10 = 40 WCU']
    ],
    tip: {
      en: 'DynamoDB Transactional reads & writes ALWAYS cost 2× standard RCU/WCU!',
      id: 'Transactional read & write di DynamoDB SELALU memakan 2× lipat RCU/WCU standar!'
    }
  },
  {
    id: 'dva-d1-35',
    domain: 1,
    task: '1.3',
    q: {
      en: 'An existing Amazon DynamoDB table already holds millions of order items with partition key orderId. Six months after launch, the team needs a new query pattern to look up all orders by customerEmail, and eventual consistency is acceptable. What should the developer create?',
      id: 'Tabel Amazon DynamoDB yang sudah berjalan berisi jutaan item pesanan dengan partition key orderId. Enam bulan setelah peluncuran, tim butuh pola query baru untuk mencari semua pesanan berdasarkan customerEmail, dan eventual consistency dapat diterima. Apa yang harus dibuat developer?'
    },
    options: [
      { en: 'A Local Secondary Index (LSI) with customerEmail as partition key', id: 'Local Secondary Index (LSI) dengan customerEmail sebagai partition key' },
      { en: 'A DynamoDB Scan with FilterExpression on customerEmail', id: 'DynamoDB Scan dengan FilterExpression pada customerEmail' },
      { en: 'A Global Secondary Index (GSI) with customerEmail as the partition key', id: 'Global Secondary Index (GSI) dengan customerEmail sebagai partition key' },
      { en: 'A DynamoDB DAX cluster to index customerEmail', id: 'Cluster DynamoDB DAX untuk mengindeks customerEmail' }
    ],
    answer: 2,
    why: {
      en: 'A Global Secondary Index (GSI) can be added to an existing DynamoDB table at any time, supports a different partition key (customerEmail), has its own capacity, and uses eventual consistency.',
      id: 'Global Secondary Index (GSI) bisa ditambahkan kapan saja pada tabel DynamoDB yang sudah ada, memakai partition key berbeda (customerEmail), punya kapasitas sendiri, dan menggunakan eventual consistency.'
    },
    wrong: [
      { en: 'An LSI can ONLY be created at table creation time and MUST share the base table\'s partition key (orderId).', id: 'LSI HANYA bisa dibuat saat tabel pertama kali dibuat dan WAJIB memakai partition key yang sama dengan tabel utama.' },
      { en: 'Scanning millions of items with a FilterExpression reads the entire table and consumes massive RCUs.', id: 'Scan jutaan item dengan FilterExpression memindai seluruh tabel dan menghabiskan RCU sangat besar.' },
      { en: '', id: '' },
      { en: 'DAX is a read-through/write-through cache, not a secondary index for querying by a new attribute.', id: 'DAX adalah cache in-memory, bukan secondary index untuk query berdasarkan atribut baru.' }
    ],
    keywords: [
      ['existing Amazon DynamoDB table', 'tabel sudah ada (tidak bisa tambah LSI)', 'Global Secondary Index (GSI)'],
      ['look up all orders by customerEmail', 'partition key baru & eventual consistency', 'Gunakan GSI']
    ],
    tip: {
      en: 'GSI = add anytime, new PK/SK, own capacity, eventual only. LSI = create-time only, same PK, strong consistency, 10 GB/PK.',
      id: 'GSI = tambah kapan saja, PK/SK bebas, eventual. LSI = hanya saat buat tabel, PK sama, bisa strong, maks 10 GB/PK.'
    }
  },
  {
    id: 'dva-d1-36',
    domain: 1,
    task: '1.3',
    q: {
      en: 'A developer is designing a brand-new DynamoDB table with partition key userId and sort key createdAt. One query must fetch a user\'s orders sorted by status with STRONGLY consistent reads, and each user\'s total item collection will remain well under 2 GB. Which index fits BEST?',
      id: 'Seorang developer merancang tabel DynamoDB baru dengan partition key userId dan sort key createdAt. Satu query harus mengambil pesanan seorang user terurut berdasarkan status dengan STRONGLY consistent reads, dan total koleksi item tiap user selalu di bawah 2 GB. Indeks mana yang PALING pas?'
    },
    options: [
      { en: 'A Global Secondary Index (GSI) with strongly consistent reads enabled', id: 'Global Secondary Index (GSI) dengan strongly consistent reads aktif' },
      { en: 'A DynamoDB Accelerator (DAX) cluster', id: 'Cluster DynamoDB Accelerator (DAX)' },
      { en: 'Amazon Athena federated query over DynamoDB', id: 'Amazon Athena federated query ke DynamoDB' },
      { en: 'A Local Secondary Index (LSI) defined at table creation time with partition key userId and sort key status', id: 'Local Secondary Index (LSI) yang didefinisikan saat pembuatan tabel dengan partition key userId dan sort key status' }
    ],
    answer: 3,
    why: {
      en: 'Only a Local Secondary Index (LSI) supports strongly consistent reads on an alternate sort key for the same partition key, provided it is defined at table creation and each partition key item collection stays within 10 GB.',
      id: 'Hanya Local Secondary Index (LSI) yang mendukung strongly consistent reads pada sort key alternatif untuk partition key yang sama, selama dibuat saat penciptaan tabel dan koleksi tiap partition key ≤ 10 GB.'
    },
    wrong: [
      { en: 'GSIs only support eventually consistent reads; strongly consistent reads are not supported on GSIs.', id: 'GSI hanya mendukung eventually consistent reads; strongly consistent tidak didukung pada GSI.' },
      { en: 'DAX returns eventually consistent cached reads and bypasses cache for strongly consistent reads.', id: 'DAX menyajikan baca eventually consistent dan melewatkan cache untuk strongly consistent reads.' },
      { en: 'Athena federated queries are for analytical SQL, not low-latency strongly consistent application reads.', id: 'Athena federated query untuk analitik SQL, bukan pembacaan aplikasi strongly consistent latensi rendah.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['brand-new DynamoDB table', 'bisa buat LSI saat pembuatan tabel', 'Local Secondary Index (LSI)'],
      ['STRONGLY consistent reads', 'GSI tidak mendukung strong consistency', 'Gunakan LSI (batas 10 GB/PK)']
    ],
    tip: {
      en: 'Need strongly consistent reads on a secondary index + same PK + <10 GB/PK → LSI (at table creation).',
      id: 'Butuh strongly consistent pada secondary index + PK sama + <10 GB/PK → LSI (saat create table).'
    }
  },
  {
    id: 'dva-d1-37',
    domain: 1,
    task: '1.3',
    q: {
      en: 'A DynamoDB Query operation returns only the first 1 MB of matching items even though 3.5 MB of matching items exist in the partition. How should the application retrieve all matching items?',
      id: 'Operasi DynamoDB Query hanya mengembalikan 1 MB pertama dari item yang cocok meskipun ada 3,5 MB item cocok di dalam partisi. Bagaimana aplikasi harus mengambil seluruh item yang cocok?'
    },
    options: [
      { en: 'Loop the Query request, passing the returned LastEvaluatedKey as ExclusiveStartKey on each subsequent call until LastEvaluatedKey is absent.', id: 'Lakukan loop Query dengan mengirimkan LastEvaluatedKey yang dikembalikan sebagai ExclusiveStartKey pada panggilan berikutnya sampai LastEvaluatedKey tidak ada lagi.' },
      { en: 'Add a ProjectionExpression to increase the 1 MB Query response limit to 10 MB.', id: 'Tambahkan ProjectionExpression untuk menaikkan batas respons Query dari 1 MB menjadi 10 MB.' },
      { en: 'Switch from Query to Scan so DynamoDB returns all 3.5 MB in one response.', id: 'Ganti Query menjadi Scan agar DynamoDB mengembalikan seluruh 3,5 MB dalam satu respons.' },
      { en: 'Enable Strongly Consistent reads to remove the 1 MB pagination cap.', id: 'Aktifkan Strongly Consistent reads untuk menghapus batas paginasi 1 MB.' }
    ],
    answer: 0,
    why: {
      en: 'DynamoDB caps every Query and Scan response at 1 MB of evaluated data. When more items remain, DynamoDB returns LastEvaluatedKey, which you pass as ExclusiveStartKey to fetch the next page.',
      id: 'DynamoDB membatasi setiap respons Query dan Scan pada 1 MB data yang dievaluasi. Jika masih ada sisa, DynamoDB mengembalikan LastEvaluatedKey untuk dikirim balik sebagai ExclusiveStartKey di halaman berikutnya.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'ProjectionExpression reduces payload bytes over the wire by selecting fewer attributes, but it does not raise the 1 MB evaluation cap.', id: 'ProjectionExpression hanya memilih atribut tertentu agar transfer jaringan lebih kecil, tidak menaikkan batas evaluasi 1 MB.' },
      { en: 'Scan has the exact same 1 MB response page limit and is far less efficient than Query.', id: 'Scan punya batas 1 MB yang sama persis dan jauh kurang efisien dibanding Query.' },
      { en: 'Read consistency does not remove the 1 MB pagination limit.', id: 'Konsistensi baca tidak menghapus batas paginasi 1 MB.' }
    ],
    keywords: [
      ['first 1 MB of matching items', 'batas paginasi 1 MB Query/Scan DynamoDB', 'Paginasi dengan LastEvaluatedKey'],
      ['retrieve all matching items', 'lanjutkan halaman berikutnya', 'Kirim LastEvaluatedKey sebagai ExclusiveStartKey']
    ],
    tip: {
      en: 'DynamoDB Query/Scan 1 MB cap → paginate using LastEvaluatedKey → ExclusiveStartKey.',
      id: 'Batas 1 MB Query/Scan DynamoDB → paginasi memakai LastEvaluatedKey → ExclusiveStartKey.'
    }
  },
  {
    id: 'dva-d1-38',
    domain: 1,
    task: '1.3',
    q: {
      en: 'Two concurrent users edit the same customer profile item in Amazon DynamoDB at the same time. The developer wants to prevent the second update from silently overwriting the first user\'s changes without using heavy distributed locks. Which pattern should be implemented?',
      id: 'Dua pengguna bersamaan mengedit item profil pelanggan yang sama di Amazon DynamoDB pada waktu yang sama. Developer ingin mencegah pembaruan kedua menimpa perubahan pengguna pertama secara diam-diam tanpa memakai lock terdistribusi berat. Pola mana yang harus diterapkan?'
    },
    options: [
      { en: 'Switch the table from Provisioned mode to On-Demand mode.', id: 'Ubah tabel dari mode Provisioned menjadi On-Demand.' },
      { en: 'Implement optimistic locking by storing a version attribute on each item and using a Conditional Write (ConditionExpression: version = :expected) that increments version on update.', id: 'Terapkan optimistic locking dengan menyimpan atribut version di tiap item dan memakai Conditional Write (ConditionExpression: version = :expected) yang menaikkan version saat update.' },
      { en: 'Enable DynamoDB Streams with NEW_AND_OLD_IMAGES.', id: 'Aktifkan DynamoDB Streams dengan mode NEW_AND_OLD_IMAGES.' },
      { en: 'Place DynamoDB Accelerator (DAX) in front of the table.', id: 'Pasang DynamoDB Accelerator (DAX) di depan tabel.' }
    ],
    answer: 1,
    why: {
      en: 'Optimistic locking with a version attribute and a DynamoDB ConditionExpression ensures an update succeeds only if the item has not been modified since it was read; conflicting writes fail with ConditionalCheckFailedException so the app can re-read and retry.',
      id: 'Optimistic locking dengan atribut version dan ConditionExpression memastikan update hanya berhasil bila item belum berubah sejak dibaca; tulis yang bentrok gagal dengan ConditionalCheckFailedException agar aplikasi bisa baca ulang.'
    },
    wrong: [
      { en: 'Capacity mode controls scaling and billing, not concurrent write conflict detection.', id: 'Mode kapasitas hanya mengatur scaling dan tagihan, bukan deteksi konflik penulisan.' },
      { en: '', id: '' },
      { en: 'DynamoDB Streams reacts to changes after they have already been committed.', id: 'DynamoDB Streams hanya bereaksi setelah perubahan sudah terlanjur ditulis.' },
      { en: 'DAX caches reads and passes writes through; it does not prevent lost updates.', id: 'DAX adalah cache baca/write-through dan tidak mencegah penimpaan data bersamaan.' }
    ],
    keywords: [
      ['prevent the second update from silently overwriting', 'cegah lost update / race condition di DynamoDB', 'Optimistic locking + Conditional Write'],
      ['without using heavy distributed locks', 'gunakan atribut version', 'ConditionExpression: version = :expected']
    ],
    tip: {
      en: 'Prevent concurrent DynamoDB overwrites → Conditional Writes / Optimistic Locking with a version attribute.',
      id: 'Cegah penimpaan bersamaan di DynamoDB → Conditional Writes / Optimistic Locking dengan atribut version.'
    }
  },
  {
    id: 'dva-d1-39',
    domain: 1,
    task: '1.3',
    q: {
      en: 'A gaming leaderboard app reads hot player profile items from Amazon DynamoDB at 50,000 requests/second and needs microsecond read latency with minimal changes to existing DynamoDB SDK code. Eventual consistency is acceptable. Which service is the BEST fit?',
      id: 'Aplikasi papan skor game membaca item profil pemain populer dari Amazon DynamoDB sebesar 50.000 request/detik dan butuh latensi baca mikrodetik dengan perubahan minimal pada kode SDK DynamoDB yang ada. Eventual consistency dapat diterima. Layanan mana yang PALING tepat?'
    },
    options: [
      { en: 'Amazon ElastiCache for Memcached', id: 'Amazon ElastiCache for Memcached' },
      { en: 'Amazon RDS Read Replicas', id: 'Amazon RDS Read Replicas' },
      { en: 'Amazon DynamoDB Accelerator (DAX)', id: 'Amazon DynamoDB Accelerator (DAX)' },
      { en: 'Amazon CloudFront', id: 'Amazon CloudFront' }
    ],
    answer: 2,
    why: {
      en: 'DynamoDB Accelerator (DAX) is a fully managed, DynamoDB API-compatible, write-through in-memory cache that delivers microsecond read latency for eventually consistent workloads with minimal SDK client changes.',
      id: 'DynamoDB Accelerator (DAX) adalah cache in-memory write-through terkelola yang kompatibel API DynamoDB, memberi latensi baca mikrodetik untuk beban baca eventual dengan perubahan kode SDK minimal.'
    },
    wrong: [
      { en: 'ElastiCache for Memcached requires rewriting cache-aside logic and serialization because it is not DynamoDB API-compatible.', id: 'ElastiCache Memcached mengharuskan penulisan ulang logika cache-aside karena tidak kompatibel API DynamoDB.' },
      { en: 'RDS Read Replicas are for relational databases, not DynamoDB.', id: 'RDS Read Replicas untuk database relasional, bukan DynamoDB.' },
      { en: '', id: '' },
      { en: 'CloudFront caches HTTP responses at edge locations rather than serving microsecond DynamoDB SDK calls inside a VPC.', id: 'CloudFront meng-cache respons HTTP di edge, bukan mempercepat panggilan SDK DynamoDB hingga mikrodetik.' }
    ],
    keywords: [
      ['microsecond read latency', 'latensi baca mikrodetik untuk DynamoDB', 'DynamoDB Accelerator (DAX)'],
      ['minimal changes to existing DynamoDB SDK code', 'kompatibel API DynamoDB + write-through', 'DynamoDB DAX']
    ],
    tip: {
      en: 'DynamoDB + microsecond reads + API-compatible + eventual consistency → DynamoDB Accelerator (DAX).',
      id: 'DynamoDB + baca mikrodetik + kompatibel API + eventual consistency → DynamoDB Accelerator (DAX).'
    }
  },
  {
    id: 'dva-d1-40',
    domain: 1,
    task: '1.3',
    q: {
      en: 'An application stores temporary user session records in Amazon DynamoDB and must automatically delete expired sessions after 24 hours without consuming Write Capacity Units (WCUs), while archiving each deleted session to Amazon S3 for analytics. Which architecture achieves this?',
      id: 'Sebuah aplikasi menyimpan record sesi pengguna sementara di Amazon DynamoDB dan harus menghapus sesi kadaluwarsa secara otomatis setelah 24 jam tanpa memakan Write Capacity Units (WCU), sambil mengarsipkan setiap sesi yang dihapus ke Amazon S3 untuk analitik. Arsitektur mana yang mencapainya?'
    },
    options: [
      { en: 'Schedule a Lambda cron job every hour to Scan the table and call DeleteItem.', id: 'Jadwalkan cron job Lambda tiap jam untuk melakukan Scan tabel dan memanggil DeleteItem.' },
      { en: 'Move the table to DynamoDB On-Demand mode so DeleteItem calls are free.', id: 'Pindahkan tabel ke mode DynamoDB On-Demand agar panggilan DeleteItem gratis.' },
      { en: 'Configure S3 Lifecycle Expiration on the DynamoDB table.', id: 'Konfigurasikan S3 Lifecycle Expiration pada tabel DynamoDB.' },
      { en: 'Enable DynamoDB Time to Live (TTL) on a Unix epoch timestamp attribute and attach DynamoDB Streams → Lambda (or EventBridge Pipes/Firehose) to archive REMOVE events to S3.', id: 'Aktifkan DynamoDB Time to Live (TTL) pada atribut Unix epoch timestamp lalu hubungkan DynamoDB Streams → Lambda (atau EventBridge Pipes/Firehose) untuk mengarsipkan event REMOVE ke S3.' }
    ],
    answer: 3,
    why: {
      en: 'DynamoDB TTL deletes expired items automatically in the background without consuming WCUs, and TTL deletions emit REMOVE records to DynamoDB Streams that can be archived to S3.',
      id: 'DynamoDB TTL menghapus item kadaluwarsa otomatis di latar belakang tanpa memakan WCU, dan penghapusan TTL memancarkan event REMOVE ke DynamoDB Streams yang bisa diarsipkan ke S3.'
    },
    wrong: [
      { en: 'Scanning and calling DeleteItem consumes both RCUs and WCUs and adds unnecessary compute cost.', id: 'Scan dan DeleteItem memakan RCU serta WCU sekaligus menambah biaya komputasi.' },
      { en: 'On-Demand mode still charges per write request unit for every DeleteItem call.', id: 'Mode On-Demand tetap menagih setiap panggilan DeleteItem.' },
      { en: 'S3 Lifecycle rules apply to S3 buckets, not DynamoDB tables.', id: 'Aturan S3 Lifecycle berlaku untuk bucket S3, bukan tabel DynamoDB.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['automatically delete expired sessions', 'hapus otomatis item kadaluwarsa tanpa biaya WCU', 'DynamoDB TTL'],
      ['archiving each deleted session to Amazon S3', 'tangkap event REMOVE hasil TTL', 'DynamoDB Streams → Lambda/Firehose → S3']
    ],
    tip: {
      en: 'Free background expiry in DynamoDB → TTL. Archive expired items to S3 → TTL + DynamoDB Streams.',
      id: 'Hapus otomatis gratis WCU di DynamoDB → TTL. Arsipkan item terhapus ke S3 → TTL + DynamoDB Streams.'
    }
  },
  {
    id: 'dva-d1-41',
    domain: 1,
    task: '1.3',
    q: {
      en: 'A document management app stores metadata in Amazon DynamoDB, and users occasionally upload 1.5 MB PDF attachments that must be linked to each record. Attempting to store the PDF binary inside the DynamoDB item fails. What is the recommended AWS design?',
      id: 'Aplikasi manajemen dokumen menyimpan metadata di Amazon DynamoDB, dan pengguna sesekali mengunggah lampiran PDF 1,5 MB yang harus terhubung ke tiap record. Menyimpan biner PDF langsung di dalam item DynamoDB gagal. Apa desain AWS yang direkomendasikan?'
    },
    options: [
      { en: 'Store the 1.5 MB PDF in Amazon S3 and save only the S3 object key/URL pointer in the DynamoDB item (since DynamoDB max item size is 400 KB).', id: 'Simpan PDF 1,5 MB di Amazon S3 dan simpan hanya pointer S3 object key/URL di dalam item DynamoDB (karena batas maks item DynamoDB adalah 400 KB).' },
      { en: 'Increase DynamoDB table WCU capacity to raise the item size limit to 2 MB.', id: 'Naikkan kapasitas WCU tabel DynamoDB untuk memperbesar batas ukuran item menjadi 2 MB.' },
      { en: 'Store the PDF inside a DynamoDB Local Secondary Index.', id: 'Simpan PDF di dalam Local Secondary Index DynamoDB.' },
      { en: 'Enable DynamoDB DAX to bypass the 400 KB item limit.', id: 'Aktifkan DynamoDB DAX untuk melewati batas item 400 KB.' }
    ],
    answer: 0,
    why: {
      en: 'Amazon DynamoDB enforces a hard 400 KB maximum item size (attribute names plus values). Large blobs like 1.5 MB PDFs should be stored in Amazon S3 with a pointer/key stored in the DynamoDB item.',
      id: 'Amazon DynamoDB memiliki batas keras ukuran item maksimal 400 KB. File besar seperti PDF 1,5 MB wajib disimpan di Amazon S3, sedangkan item DynamoDB hanya menyimpan pointer/key-nya.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'Provisioning more WCUs increases throughput, not the 400 KB maximum item size.', id: 'Menambah WCU hanya meningkatkan throughput, bukan batas ukuran item 400 KB.' },
      { en: 'LSI items still obey the 400 KB item size limit.', id: 'Item pada LSI tetap terikat batas ukuran 400 KB.' },
      { en: 'DAX is a cache in front of DynamoDB and cannot store items larger than DynamoDB\'s 400 KB limit.', id: 'DAX adalah cache di depan DynamoDB dan tidak bisa melewati batas 400 KB.' }
    ],
    keywords: [
      ['1.5 MB PDF', 'melebihi batas keras item DynamoDB 400 KB', 'Simpan di Amazon S3 + simpan pointer di DynamoDB'],
      ['inside the DynamoDB item fails', 'batas maks 1 item DynamoDB = 400 KB', 'Pola claim-check / pointer S3']
    ],
    tip: {
      en: 'DynamoDB max item size = 400 KB. Larger payloads → store in S3 and save S3 URI/key in DynamoDB.',
      id: 'Batas maks item DynamoDB = 400 KB. Payload lebih besar → simpan di S3 dan taruh pointer-nya di DynamoDB.'
    }
  },
  {
    id: 'dva-d1-42',
    domain: 1,
    task: '1.3',
    q: {
      en: 'An IoT backend writes sensor events to Amazon DynamoDB using status (only 3 possible values: "OK", "WARN", "ERR") as the partition key. During peak ingestion, writes suffer severe throttling even though total table WCU utilization is below 40%. Why is this happening and how should it be fixed?',
      id: 'Backend IoT menulis event sensor ke Amazon DynamoDB memakai status (hanya 3 kemungkinan nilai: "OK", "WARN", "ERR") sebagai partition key. Saat puncak ingest, penulisan mengalami throttling parah meski pemakaian WCU total tabel di bawah 40%. Mengapa ini terjadi dan bagaimana memperbaikinya?'
    },
    options: [
      { en: 'DynamoDB cannot store string partition keys; change status to an integer 1, 2, or 3.', id: 'DynamoDB tidak bisa memakai partition key bertipe string; ubah status menjadi angka 1, 2, atau 3.' },
      { en: 'The low-cardinality partition key creates a hot partition ("OK" receives most traffic); switch to a high-cardinality partition key (such as deviceId or a write-sharded composite key) to distribute writes evenly.', id: 'Partition key berkardinalitas rendah memicu hot partition ("OK" menerima hampir semua trafik); ganti ke partition key berkardinalitas tinggi (seperti deviceId atau composite key dengan write sharding) agar beban tulis merata.' },
      { en: 'Enable Strongly Consistent writes on the table.', id: 'Aktifkan Strongly Consistent writes pada tabel.' },
      { en: 'Add a ProjectionExpression to every PutItem request.', id: 'Tambahkan ProjectionExpression ke setiap request PutItem.' }
    ],
    answer: 1,
    why: {
      en: 'A partition key with only 3 distinct values concentrates almost all writes ("OK") onto one partition (hot partition). Using a high-cardinality partition key like deviceId (or adding a random suffix / write sharding) spreads traffic evenly across partitions.',
      id: 'Partition key yang hanya punya 3 nilai unik menumpuk hampir semua penulisan ("OK") ke satu partisi (hot partition). Memakai partition key berkardinalitas tinggi seperti deviceId (atau write sharding) meratakan trafik lintas partisi.'
    },
    wrong: [
      { en: 'Changing 3 strings to 3 integers keeps the exact same low cardinality of 3 distinct values.', id: 'Mengubah 3 string menjadi 3 angka tetap menghasilkan kardinalitas rendah (3 nilai).' },
      { en: '', id: '' },
      { en: 'All DynamoDB writes are durable/consistent by default; there is no "strongly consistent write" toggle that fixes hot partitions.', id: 'Penulisan DynamoDB tidak punya pengaturan yang menghilangkan hot partition dari partition key yang buruk.' },
      { en: 'ProjectionExpression applies to read operations, not PutItem.', id: 'ProjectionExpression hanya untuk operasi baca, bukan PutItem.' }
    ],
    keywords: [
      ['only 3 possible values', 'kardinalitas partition key terlalu rendah', 'Memicu hot partition'],
      ['throttling even though total table WCU utilization is below 40%', 'beban menumpuk di satu partisi', 'Gunakan high-cardinality partition key / write sharding']
    ],
    tip: {
      en: 'DynamoDB throttling below total capacity → hot partition! Use a high-cardinality partition key (or write sharding).',
      id: 'Throttling DynamoDB padahal total kapasitas masih longgar → hot partition! Pakai high-cardinality partition key.'
    }
  },
  {
    id: 'dva-d1-43',
    domain: 1,
    task: '1.3',
    q: {
      en: 'A developer runs a nightly job that must export all 50 million items from a large Amazon DynamoDB table as fast as possible. A single sequential Scan takes too long. Which DynamoDB feature speeds up reading the entire table?',
      id: 'Seorang developer menjalankan job malam hari yang harus mengekspor seluruh 50 juta item dari tabel Amazon DynamoDB besar secepat mungkin. Satu operasi Scan sekuensial memakan waktu terlalu lama. Fitur DynamoDB mana yang mempercepat pembacaan seluruh tabel?'
    },
    options: [
      { en: 'Add a FilterExpression to the single Scan call so DynamoDB skips reading items.', id: 'Tambahkan FilterExpression pada panggilan Scan tunggal agar DynamoDB melewatkan pembacaan item.' },
      { en: 'Reduce Limit to 10 on the single Scan thread.', id: 'Turunkan Limit menjadi 10 pada thread Scan tunggal.' },
      { en: 'Use DynamoDB Parallel Scan by spawning multiple workers, each passing its own Segment and TotalSegments parameters.', id: 'Gunakan DynamoDB Parallel Scan dengan menjalankan banyak worker paralel, masing-masing mengirim parameter Segment dan TotalSegments.' },
      { en: 'Replace Scan with GetItem called sequentially one key at a time.', id: 'Ganti Scan dengan GetItem yang dipanggil berurutan satu key per satu.' }
    ],
    answer: 2,
    why: {
      en: 'Parallel Scan divides the table logically into TotalSegments and lets multiple worker threads/processes scan distinct Segment values concurrently, significantly reducing total scan wall-clock time.',
      id: 'Parallel Scan membagi tabel secara logis menjadi TotalSegments sehingga banyak worker bisa memindai masing-masing Segment secara paralel dan memangkas waktu total secara signifikan.'
    },
    wrong: [
      { en: 'FilterExpression is applied AFTER DynamoDB reads the items, so it does not reduce the amount of table scanned or RCUs consumed.', id: 'FilterExpression diterapkan SETELAH DynamoDB membaca item sehingga tidak mengurangi data yang dipindai maupun RCU.' },
      { en: 'Lowering Limit on a single sequential thread increases round trips and slows down the full export.', id: 'Menurunkan Limit pada satu thread justru memperbanyak round-trip dan memperlambat proses.' },
      { en: '', id: '' },
      { en: 'Sequential single GetItem calls over 50 million records would be far slower and require knowing every key upfront.', id: 'Memanggil GetItem satu per satu untuk 50 juta item jauh lebih lambat dan harus tahu semua key di awal.' }
    ],
    keywords: [
      ['export all 50 million items', 'harus baca seluruh tabel secepat mungkin', 'DynamoDB Parallel Scan'],
      ['single sequential Scan takes too long', 'bagi menjadi beberapa segmen paralel', 'Parameter Segment & TotalSegments']
    ],
    tip: {
      en: 'Unavoidable full-table DynamoDB Scan too slow → Parallel Scan (Segment + TotalSegments).',
      id: 'Full-table Scan DynamoDB yang tak terhindarkan terlalu lambat → Parallel Scan (Segment + TotalSegments).'
    }
  },
  {
    id: 'dva-d1-44',
    domain: 1,
    task: '1.3',
    q: {
      en: 'An e-commerce app stores product items in Amazon DynamoDB for fast key lookups, and now needs fuzzy full-text search, typo tolerance, autocomplete, and multi-facet filtering across product descriptions. Which AWS data store should the developer pair with DynamoDB?',
      id: 'Aplikasi e-commerce menyimpan item produk di Amazon DynamoDB untuk pencarian cepat berbasis key, dan kini membutuhkan pencarian full-text fuzzy, toleransi salah ketik, autocomplete, serta filter multi-facet pada deskripsi produk. Data store AWS mana yang harus dipadukan developer dengan DynamoDB?'
    },
    options: [
      { en: 'Amazon ElastiCache for Memcached', id: 'Amazon ElastiCache for Memcached' },
      { en: 'Amazon DynamoDB Accelerator (DAX)', id: 'Amazon DynamoDB Accelerator (DAX)' },
      { en: 'Amazon S3 Glacier Instant Retrieval', id: 'Amazon S3 Glacier Instant Retrieval' },
      { en: 'Amazon OpenSearch Service (synced from DynamoDB Streams via Lambda or OpenSearch Ingestion)', id: 'Amazon OpenSearch Service (disinkronkan dari DynamoDB Streams lewat Lambda atau OpenSearch Ingestion)' }
    ],
    answer: 3,
    why: {
      en: 'Amazon OpenSearch Service is purpose-built for full-text search, fuzzy matching, autocomplete, and faceted filtering, and integrates cleanly with DynamoDB via DynamoDB Streams.',
      id: 'Amazon OpenSearch Service dirancang khusus untuk full-text search, fuzzy matching, autocomplete, dan filter multi-facet, serta mudah disinkronkan dari DynamoDB melalui DynamoDB Streams.'
    },
    wrong: [
      { en: 'Memcached is a simple key-value cache without full-text indexing or fuzzy search.', id: 'Memcached hanyalah cache key-value sederhana tanpa indeks full-text atau pencarian fuzzy.' },
      { en: 'DAX caches DynamoDB key lookups and does not add full-text search capabilities.', id: 'DAX hanya meng-cache lookup key DynamoDB dan tidak menambahkan fitur full-text search.' },
      { en: 'S3 Glacier is archival object storage, not an interactive search engine.', id: 'S3 Glacier adalah penyimpanan arsip objek, bukan mesin pencari interaktif.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['fuzzy full-text search', 'pencarian teks bebas & toleransi typo', 'Amazon OpenSearch Service'],
      ['multi-facet filtering', 'indeks pencarian terbalik khusus', 'Sync DynamoDB Streams → OpenSearch']
    ],
    tip: {
      en: 'Full-text / fuzzy / autocomplete / faceted search alongside DynamoDB → Amazon OpenSearch Service.',
      id: 'Full-text / fuzzy / autocomplete / filter facet di samping DynamoDB → Amazon OpenSearch Service.'
    }
  },
  // ===================== DOMAIN 2: Security (36 questions) =====================
  {
    id: 'dva-d2-01',
    domain: 2,
    task: '2.1',
    q: {
      en: 'A mobile app needs user registration, password reset, MFA, social login with Google/Apple, and JWT tokens (ID, access, and refresh tokens) to authenticate requests against an Amazon API Gateway endpoint. Which Amazon Cognito component provides this?',
      id: 'Aplikasi mobile membutuhkan pendaftaran user, reset password, MFA, login sosial Google/Apple, serta token JWT (ID, access, dan refresh token) untuk mengautentikasi request ke endpoint Amazon API Gateway. Komponen Amazon Cognito mana yang menyediakan fitur ini?'
    },
    options: [
      { en: 'Amazon Cognito User Pools', id: 'Amazon Cognito User Pools' },
      { en: 'Amazon Cognito Identity Pools', id: 'Amazon Cognito Identity Pools' },
      { en: 'AWS IAM Access Analyzer', id: 'AWS IAM Access Analyzer' },
      { en: 'AWS Secrets Manager', id: 'AWS Secrets Manager' }
    ],
    answer: 0,
    why: {
      en: 'Amazon Cognito User Pools act as a managed user directory for sign-up, sign-in, MFA, and social/OIDC/SAML federation, issuing standard JWTs (ID, access, and refresh tokens) that API Gateway can validate directly.',
      id: 'Amazon Cognito User Pools berfungsi sebagai direktori pengguna terkelola untuk sign-up, sign-in, MFA, dan federasi sosial/OIDC/SAML, serta menerbitkan JWT (ID, access, dan refresh token) yang bisa divalidasi langsung oleh API Gateway.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'Cognito Identity Pools exchange identity tokens for temporary AWS IAM credentials (via STS) rather than acting as a user directory issuing JWTs.', id: 'Cognito Identity Pools menukar token identitas menjadi kredensial IAM sementara lewat STS, bukan direktori user yang menerbitkan JWT.' },
      { en: 'IAM Access Analyzer inspects resource policies for unintended external access and does not manage app user logins.', id: 'IAM Access Analyzer memeriksa kebijakan akses eksternal, bukan mengelola login user aplikasi.' },
      { en: 'Secrets Manager stores backend credentials and API keys rather than handling consumer user sign-up and JWT issuance.', id: 'Secrets Manager menyimpan rahasia/password backend, bukan pendaftaran user atau penerbitan JWT.' }
    ],
    keywords: [
      ['user registration', 'direktori pengguna sign-up/sign-in & MFA', 'Amazon Cognito User Pools'],
      ['JWT tokens', 'menerbitkan ID/access/refresh JWT', 'Cognito User Pools']
    ],
    tip: {
      en: 'User sign-up/login + JWTs (ID/access/refresh) → Cognito User Pools. Temporary AWS credentials → Cognito Identity Pools.',
      id: 'Sign-up/login user + JWT (ID/access/refresh) → Cognito User Pools. Kredensial AWS sementara → Cognito Identity Pools.'
    }
  },
  {
    id: 'dva-d2-02',
    domain: 2,
    task: '2.1',
    q: {
      en: 'After signing in through a Cognito User Pool, users of a photo-sharing mobile app need to upload photos directly from the device to their own prefix in an Amazon S3 bucket without routing large files through a backend API server. Which service should provide temporary AWS credentials to the mobile app?',
      id: 'Setelah login melalui Cognito User Pool, pengguna aplikasi mobile berbagi foto perlu mengunggah foto langsung dari perangkat ke prefix milik mereka sendiri di bucket Amazon S3 tanpa melewati server API backend. Layanan mana yang harus memberikan kredensial AWS sementara ke aplikasi mobile?'
    },
    options: [
      { en: 'Create an IAM User with permanent access keys for each mobile user.', id: 'Buat IAM User dengan access key permanen untuk setiap pengguna mobile.' },
      { en: 'Amazon Cognito Identity Pools (exchanging the JWT for temporary AWS credentials via STS AssumeRoleWithWebIdentity).', id: 'Amazon Cognito Identity Pools (menukar JWT menjadi kredensial AWS sementara lewat STS AssumeRoleWithWebIdentity).' },
      { en: 'API Gateway API keys stored inside the mobile app bundle.', id: 'API Gateway API keys yang disimpan di dalam bundle aplikasi mobile.' },
      { en: 'AWS Certificate Manager (ACM) public certificates.', id: 'Sertifikat publik AWS Certificate Manager (ACM).' }
    ],
    answer: 1,
    why: {
      en: 'Amazon Cognito Identity Pools map authenticated (or guest) identities to an IAM role and issue short-lived AWS credentials via STS so the mobile app can upload directly to S3 safely.',
      id: 'Amazon Cognito Identity Pools memetakan identitas terautentikasi (atau tamu) ke IAM role lalu mengeluarkan kredensial AWS sementara lewat STS sehingga aplikasi mobile bisa mengunggah langsung ke S3 dengan aman.'
    },
    wrong: [
      { en: 'Creating IAM users for consumer mobile users does not scale and embeds long-lived secrets on untrusted devices.', id: 'Membuat IAM user untuk tiap pengguna aplikasi tidak skalabel dan menyimpan key permanen di perangkat klien.' },
      { en: '', id: '' },
      { en: 'API Gateway API keys cannot authenticate direct S3 uploads and are not an authentication mechanism.', id: 'API key API Gateway tidak bisa mengautentikasi upload langsung ke S3 dan bukan mekanisme autentikasi.' },
      { en: 'ACM manages TLS certificates for HTTPS endpoints, not IAM credentials for S3 uploads.', id: 'ACM mengelola sertifikat TLS untuk HTTPS, bukan kredensial IAM untuk upload S3.' }
    ],
    keywords: [
      ['upload photos directly from the device to their own prefix in an Amazon S3 bucket', 'akses langsung ke layanan AWS dari klien mobile', 'Amazon Cognito Identity Pools'],
      ['temporary AWS credentials', 'tukar token menjadi kredensial STS sementara', 'Cognito Identity Pools']
    ],
    tip: {
      en: 'Direct browser/mobile access to S3 or DynamoDB using temporary AWS credentials → Cognito Identity Pools.',
      id: 'Akses langsung browser/mobile ke S3 atau DynamoDB dengan kredensial AWS sementara → Cognito Identity Pools.'
    }
  },
  {
    id: 'dva-d2-03',
    domain: 2,
    task: '2.1',
    q: {
      en: 'An Amazon API Gateway REST API must validate custom opaque bearer tokens issued by an external corporate OAuth 2.0 server and cache the resulting authorization decision for 5 minutes to avoid calling the external server on every request. Which API Gateway authorizer should the developer configure?',
      id: 'Amazon API Gateway REST API harus memvalidasi opaque bearer token kustom yang diterbitkan server OAuth 2.0 korporat eksternal dan meng-cache hasil keputusan otorisasi selama 5 menit agar tidak memanggil server eksternal di tiap request. Authorizer API Gateway mana yang harus dikonfigurasi developer?'
    },
    options: [
      { en: 'IAM SigV4 Authorizer', id: 'IAM SigV4 Authorizer' },
      { en: 'Cognito User Pool Authorizer', id: 'Cognito User Pool Authorizer' },
      { en: 'Lambda Authorizer (token-based) returning an IAM policy document with authorization caching enabled (TTL 300 seconds)', id: 'Lambda Authorizer (token-based) yang mengembalikan dokumen IAM policy dengan authorization caching aktif (TTL 300 detik)' },
      { en: 'API Gateway Usage Plan with an API key', id: 'API Gateway Usage Plan dengan API key' }
    ],
    answer: 2,
    why: {
      en: 'A token-based Lambda Authorizer inspects the Authorization bearer token header, calls the external OAuth introspection endpoint, returns an IAM policy document (Allow/Deny), and supports caching the policy per token for a configurable TTL (e.g., 300 s).',
      id: 'Lambda Authorizer berbasis token memeriksa header Authorization bearer token, memvalidasi ke server OAuth eksternal, mengembalikan dokumen IAM policy (Allow/Deny), serta mendukung caching keputusan otorisasi selama TTL tertentu (mis. 300 detik).'
    },
    wrong: [
      { en: 'IAM SigV4 authorizers validate AWS IAM credentials signed with SigV4, not external corporate OAuth bearer tokens.', id: 'IAM SigV4 authorizer memvalidasi kredensial AWS IAM, bukan token OAuth eksternal.' },
      { en: 'Cognito User Pool authorizers only validate JWTs issued by a Cognito User Pool.', id: 'Cognito User Pool authorizer hanya memvalidasi JWT yang diterbitkan oleh Cognito User Pool.' },
      { en: '', id: '' },
      { en: 'Usage plans and API keys throttle usage and cannot validate bearer tokens.', id: 'Usage plans dan API keys hanya untuk throttling/kuota, tidak bisa memvalidasi bearer token.' }
    ],
    keywords: [
      ['custom opaque bearer tokens', 'validasi token kustom di luar Cognito/IAM', 'API Gateway Lambda Authorizer (token-based)'],
      ['cache the resulting authorization decision', 'cache dokumen IAM policy dari authorizer', 'Lambda Authorizer caching TTL']
    ],
    tip: {
      en: 'Custom bearer/OAuth token + cached IAM policy on API Gateway → Lambda Authorizer (token-based). Need headers/query params too → request-based Lambda Authorizer.',
      id: 'Bearer/OAuth token kustom + cache IAM policy di API Gateway → Lambda Authorizer (token-based).'
    }
  },
  {
    id: 'dva-d2-04',
    domain: 2,
    task: '2.1',
    q: {
      en: 'An EC2-hosted application needs to read objects from an Amazon S3 bucket and write records to Amazon DynamoDB. A junior developer proposes placing an IAM User\'s access key and secret key in a config file inside the Git repository. What is the BEST AWS security practice instead?',
      id: 'Aplikasi yang berjalan di EC2 perlu membaca objek dari bucket Amazon S3 dan menulis record ke Amazon DynamoDB. Seorang junior developer mengusulkan menaruh access key dan secret key IAM User di file konfigurasi dalam repo Git. Apa praktik keamanan AWS TERBAIK sebagai gantinya?'
    },
    options: [
      { en: 'Encrypt the IAM User access keys with Base64 before committing them to Git.', id: 'Enkode access key IAM User dengan Base64 sebelum di-commit ke Git.' },
      { en: 'Store the IAM User\'s permanent keys in a public S3 bucket that the EC2 instance downloads at boot.', id: 'Simpan access key permanen IAM User di bucket S3 publik agar diunduh EC2 saat boot.' },
      { en: 'Use the root user\'s access keys stored as EC2 user data.', id: 'Gunakan access key milik root user yang disimpan di EC2 user data.' },
      { en: 'Attach a least-privilege IAM Role (via an EC2 instance profile) to the EC2 instance so the AWS SDK automatically obtains and rotates temporary STS credentials from IMDSv2.', id: 'Pasang IAM Role least-privilege (melalui EC2 instance profile) pada instance EC2 agar AWS SDK otomatis mengambil dan merotasi kredensial STS sementara dari IMDSv2.' }
    ],
    answer: 3,
    why: {
      en: 'Attaching an IAM Role via an EC2 instance profile eliminates long-lived credentials completely; the AWS SDK default credential provider chain automatically retrieves and refreshes temporary STS credentials from instance metadata (IMDSv2).',
      id: 'Memasang IAM Role melalui EC2 instance profile menghilangkan kebutuhan kredensial permanen sama sekali; default credential provider chain AWS SDK otomatis mengambil dan memperbarui kredensial STS sementara dari IMDSv2.'
    },
    wrong: [
      { en: 'Base64 is trivial encoding, not encryption, and committing static IAM keys to Git is a severe security violation.', id: 'Base64 hanyalah encoding bukan enkripsi, dan menyimpan static key di Git adalah celah keamanan serius.' },
      { en: 'Placing IAM keys in a public S3 bucket exposes the entire AWS account immediately.', id: 'Menaruh IAM key di bucket S3 publik langsung membocorkan akses akun AWS.' },
      { en: 'Never create or embed root user access keys, and EC2 user data is readable via instance metadata.', id: 'Jangan pernah membuat/memakai access key root user, apalagi di EC2 user data.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['EC2-hosted application', 'komputasi AWS yang memanggil S3/DynamoDB', 'IAM Role (EC2 instance profile)'],
      ['access key and secret key in a config file inside the Git repository', 'hindari kredensial permanen hardcode', 'Kredensial sementara otomatis lewat IMDSv2']
    ],
    tip: {
      en: 'Never hardcode IAM access keys! Use IAM Roles (EC2 instance profile, Lambda execution role, ECS task role).',
      id: 'Jangan pernah hardcode IAM access keys! Selalu pakai IAM Roles (instance profile / execution role / task role).'
    }
  },
  {
    id: 'dva-d2-05',
    domain: 2,
    task: '2.1',
    q: {
      en: 'A developer calls an AWS API from a Lambda function and receives an encoded authorization failure message in the AccessDenied exception. Which AWS STS API or CLI command decodes this message so the developer can see which policy caused the denial?',
      id: 'Seorang developer memanggil API AWS dari fungsi Lambda dan menerima pesan kegagalan otorisasi terenkripsi (encoded) pada exception AccessDenied. API atau perintah CLI AWS STS mana yang mendekode pesan tersebut agar developer bisa melihat policy mana yang menolak?'
    },
    options: [
      { en: 'aws sts decode-authorization-message', id: 'aws sts decode-authorization-message' },
      { en: 'aws sts get-caller-identity', id: 'aws sts get-caller-identity' },
      { en: 'aws sts get-session-token', id: 'aws sts get-session-token' },
      { en: 'aws sts assume-role-with-web-identity', id: 'aws sts assume-role-with-web-identity' }
    ],
    answer: 0,
    why: {
      en: 'aws sts decode-authorization-message (STS DecodeAuthorizationMessage) decrypts the encoded IAM failure payload into readable JSON showing the principal, action, resource, and policy context.',
      id: 'aws sts decode-authorization-message (STS DecodeAuthorizationMessage) mendekode pesan error otorisasi IAM terenkripsi menjadi JSON yang mudah dibaca (principal, action, resource, dan alasan penolakan).'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'get-caller-identity returns the ARN, account, and user ID of the current IAM caller, not decoded error messages.', id: 'get-caller-identity hanya menampilkan ARN, akun, dan user ID pemanggil aktif.' },
      { en: 'get-session-token issues temporary credentials (commonly used with MFA) rather than decoding authorization errors.', id: 'get-session-token menerbitkan kredensial sementara (sering untuk MFA), bukan mendekode error.' },
      { en: 'assume-role-with-web-identity exchanges OIDC/web identity tokens for temporary AWS credentials.', id: 'assume-role-with-web-identity menukar token OIDC/web identity menjadi kredensial sementara.' }
    ],
    keywords: [
      ['encoded authorization failure message', 'pesan error IAM AccessDenied terenkripsi', 'aws sts decode-authorization-message'],
      ['which policy caused the denial', 'urai detail penolakan izin', 'STS DecodeAuthorizationMessage']
    ],
    tip: {
      en: 'Decode encoded AccessDenied error → aws sts decode-authorization-message. Check who you are → aws sts get-caller-identity.',
      id: 'Dekode pesan AccessDenied terenkripsi → aws sts decode-authorization-message. Cek identitas aktif → get-caller-identity.'
    }
  },
  {
    id: 'dva-d2-06',
    domain: 2,
    task: '2.1',
    q: {
      en: 'An IAM policy requires multi-factor authentication (aws:MultiFactorAuthPresent = true) before a developer\'s CLI script can delete sensitive production snapshots. Which AWS STS operation lets an IAM user exchange their long-term credentials plus a TOTP MFA code for temporary MFA-authenticated credentials?',
      id: 'Sebuah IAM policy mewajibkan multi-factor authentication (aws:MultiFactorAuthPresent = true) sebelum skrip CLI developer bisa menghapus snapshot produksi sensitif. Operasi AWS STS mana yang memungkinkan IAM user menukar kredensial jangka panjang ditambah kode MFA TOTP menjadi kredensial sementara ber-MFA?'
    },
    options: [
      { en: 'sts:GetCallerIdentity', id: 'sts:GetCallerIdentity' },
      { en: 'sts:GetSessionToken', id: 'sts:GetSessionToken' },
      { en: 'sts:DecodeAuthorizationMessage', id: 'sts:DecodeAuthorizationMessage' },
      { en: 'sts:GetFederationToken', id: 'sts:GetFederationToken' }
    ],
    answer: 1,
    why: {
      en: 'AWS STS GetSessionToken accepts the SerialNumber (MFA device ARN) and TokenCode (MFA one-time code) and returns temporary credentials whose session context satisfies aws:MultiFactorAuthPresent.',
      id: 'AWS STS GetSessionToken menerima SerialNumber (ARN perangkat MFA) dan TokenCode (kode MFA) lalu mengembalikan kredensial sementara yang memenuhi syarat aws:MultiFactorAuthPresent.'
    },
    wrong: [
      { en: 'GetCallerIdentity only inspects the caller\'s identity and does not issue temporary credentials.', id: 'GetCallerIdentity hanya memeriksa identitas pemanggil tanpa menerbitkan kredensial.' },
      { en: '', id: '' },
      { en: 'DecodeAuthorizationMessage decodes encoded IAM failure messages.', id: 'DecodeAuthorizationMessage hanya untuk mendekode pesan error IAM terenkripsi.' },
      { en: 'GetFederationToken is for legacy custom identity brokers and does not support MFA parameters the way GetSessionToken does.', id: 'GetFederationToken ditujukan untuk identity broker kustom lama dan bukan API standar MFA CLI IAM user.' }
    ],
    keywords: [
      ['aws:MultiFactorAuthPresent = true', 'syarat MFA untuk perintah CLI/API sensitif', 'AWS STS GetSessionToken'],
      ['TOTP MFA code for temporary MFA-authenticated credentials', 'kirim SerialNumber + TokenCode', 'sts:GetSessionToken']
    ],
    tip: {
      en: 'Temporary CLI/SDK credentials with MFA → STS GetSessionToken. Cross-account role → STS AssumeRole.',
      id: 'Kredensial CLI/SDK sementara dengan MFA → STS GetSessionToken. Akses role lintas akun → STS AssumeRole.'
    }
  },
  {
    id: 'dva-d2-07',
    domain: 2,
    task: '2.1',
    q: {
      en: 'A microservice running in Account A needs to read messages from an Amazon SQS queue in Account B using temporary credentials without creating any IAM Users in Account B. Which mechanism should the developer implement?',
      id: 'Sebuah microservice di Akun A perlu membaca pesan dari antrean Amazon SQS di Akun B memakai kredensial sementara tanpa membuat IAM User apa pun di Akun B. Mekanisme mana yang harus diterapkan developer?'
    },
    options: [
      { en: 'Generate an IAM User access key in Account B and store it as plain text in Account A.', id: 'Buat access key IAM User di Akun B dan simpan sebagai teks biasa di Akun A.' },
      { en: 'Make the SQS queue in Account B completely public to Principal: "*".', id: 'Buat antrean SQS di Akun B sepenuhnya publik dengan Principal: "*".' },
      { en: 'Create an IAM Role in Account B with a trust policy allowing Account A, grant Account A\'s role sts:AssumeRole, and call STS AssumeRole (or configure an SQS cross-account resource-based policy).', id: 'Buat IAM Role di Akun B dengan trust policy yang mengizinkan Akun A, beri role Akun A izin sts:AssumeRole, lalu panggil STS AssumeRole (atau atur cross-account resource-based policy pada SQS).' },
      { en: 'Call aws sts get-caller-identity from Account A to switch accounts.', id: 'Panggil aws sts get-caller-identity dari Akun A untuk berpindah akun.' }
    ],
    answer: 2,
    why: {
      en: 'Cross-account access uses either an IAM Role in Account B trusted by Account A assumed via STS AssumeRole (issuing temporary credentials) or a least-privilege resource-based policy on the SQS queue granting Account A\'s role ARN.',
      id: 'Akses lintas akun dilakukan lewat IAM Role di Akun B yang memercayai Akun A via STS AssumeRole (kredensial sementara) atau lewat resource-based policy SQS yang mengizinkan ARN role Akun A.'
    },
    wrong: [
      { en: 'Sharing static IAM User keys across accounts violates least-privilege and temporary-credential best practices.', id: 'Berbagi static IAM User key lintas akun melanggar prinsip keamanan dan kredensial sementara.' },
      { en: 'Opening an SQS queue to "*" exposes sensitive messages to the entire internet.', id: 'Membuka antrean SQS ke "*" mengekspos pesan sensitif ke siapa saja.' },
      { en: '', id: '' },
      { en: 'get-caller-identity is read-only and never switches accounts or grants access.', id: 'get-caller-identity hanya membaca identitas aktif, tidak bisa berpindah akun.' }
    ],
    keywords: [
      ['Account A needs to read messages from an Amazon SQS queue in Account B', 'akses lintas akun tanpa IAM User statis', 'STS AssumeRole / resource-based policy'],
      ['temporary credentials', 'kredensial sementara lintas akun', 'IAM Role + trust policy + STS AssumeRole']
    ],
    tip: {
      en: 'Cross-account access with temporary credentials → IAM Role + Trust Policy + STS AssumeRole (or resource-based policy).',
      id: 'Akses lintas akun dengan kredensial sementara → IAM Role + Trust Policy + STS AssumeRole.'
    }
  },
  {
    id: 'dva-d2-08',
    domain: 2,
    task: '2.1',
    q: {
      en: 'A fitness app lets authenticated users query and update their own workout records directly in a shared Amazon DynamoDB table (partition key = userId) using credentials from Cognito Identity Pools. How can the developer enforce fine-grained access control so each user can ONLY access items matching their own userId?',
      id: 'Aplikasi kebugaran mengizinkan pengguna terautentikasi men-query dan memperbarui catatan olahraga mereka sendiri langsung di tabel Amazon DynamoDB bersama (partition key = userId) memakai kredensial Cognito Identity Pools. Bagaimana developer menerapkan fine-grained access control agar tiap user HANYA bisa mengakses item dengan userId miliknya sendiri?'
    },
    options: [
      { en: 'Create a separate DynamoDB table for every registered user.', id: 'Buat tabel DynamoDB terpisah untuk setiap pengguna terdaftar.' },
      { en: 'Rely on the mobile app\'s frontend code to filter out other users\' userId values.', id: 'Andalkan kode frontend aplikasi mobile untuk menyaring userId milik pengguna lain.' },
      { en: 'Attach a CloudFront Origin Access Control to the DynamoDB table.', id: 'Pasang CloudFront Origin Access Control pada tabel DynamoDB.' },
      { en: 'Add an IAM Policy Condition using dynamodb:LeadingKeys set to ${cognito-identity.amazonaws.com:sub} on the Cognito authenticated IAM role.', id: 'Tambahkan IAM Policy Condition memakai dynamodb:LeadingKeys bernilai ${cognito-identity.amazonaws.com:sub} pada IAM role terautentikasi Cognito.' }
    ],
    answer: 3,
    why: {
      en: 'The IAM condition key dynamodb:LeadingKeys paired with the Cognito policy variable ${cognito-identity.amazonaws.com:sub} restricts DynamoDB operations strictly to items whose partition key equals the caller\'s Cognito identity ID.',
      id: 'Condition key IAM dynamodb:LeadingKeys dipadukan dengan variabel ${cognito-identity.amazonaws.com:sub} membatasi operasi DynamoDB secara ketat hanya pada item yang partition key-nya sama dengan ID Cognito pemanggil.'
    },
    wrong: [
      { en: 'Creating one DynamoDB table per user violates scalability and AWS account table limits.', id: 'Membuat satu tabel per user tidak skalabel dan menabrak batas kuota tabel.' },
      { en: 'Client-side filtering can be trivially bypassed by modifying API requests.', id: 'Filter di sisi klien mudah dibobol dengan memodifikasi request.' },
      { en: 'CloudFront OAC restricts access to S3 origins, not DynamoDB item partitions.', id: 'CloudFront OAC untuk mengunci origin S3, bukan partisi item DynamoDB.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['ONLY access items matching their own userId', 'isolasi level item per user di DynamoDB', 'Condition dynamodb:LeadingKeys'],
      ['Cognito Identity Pools', 'variabel identitas Cognito di IAM policy', '${cognito-identity.amazonaws.com:sub}']
    ],
    tip: {
      en: 'Per-user row/item isolation in DynamoDB → IAM Condition dynamodb:LeadingKeys = ${cognito-identity.amazonaws.com:sub}.',
      id: 'Isolasi item per user di DynamoDB → IAM Condition dynamodb:LeadingKeys = ${cognito-identity.amazonaws.com:sub}.'
    }
  },
  {
    id: 'dva-d2-09',
    domain: 2,
    task: '2.1',
    q: {
      en: 'An IAM user belongs to two groups: Group A has an Allow policy for s3:DeleteObject on bucket-prod, while Group B has an Explicit Deny for s3:DeleteObject on bucket-prod. In addition, the S3 bucket policy explicitly Allows s3:DeleteObject for that user. What happens when the user tries to delete an object in bucket-prod?',
      id: 'Seorang IAM user tergabung di dua grup: Grup A memiliki Allow untuk s3:DeleteObject pada bucket-prod, sedangkan Grup B memiliki Explicit Deny untuk s3:DeleteObject pada bucket-prod. Selain itu, S3 bucket policy secara eksplisit meng-Allow s3:DeleteObject untuk user tersebut. Apa yang terjadi saat user mencoba menghapus objek di bucket-prod?'
    },
    options: [
      { en: 'The request is DENIED because an Explicit Deny in any applicable policy always overrides all Allows.', id: 'Request DITOLAK karena Explicit Deny di policy mana pun yang berlaku selalu mengalahkan semua Allow.' },
      { en: 'The request is ALLOWED because the S3 resource-based bucket policy overrides identity-based policies.', id: 'Request DIIZINKAN karena resource-based bucket policy S3 mengalahkan identity-based policy.' },
      { en: 'The request is ALLOWED because two Allows outweigh one Deny.', id: 'Request DIIZINKAN karena dua Allow mengalahkan satu Deny.' },
      { en: 'The result is random depending on which group policy IAM evaluates last.', id: 'Hasilnya acak tergantung policy grup mana yang dievaluasi IAM terakhir.' }
    ],
    answer: 0,
    why: {
      en: 'In AWS IAM policy evaluation, all requests start with implicit deny, and any Explicit Deny anywhere in the applicable policies ALWAYS overrides every Explicit Allow (whether identity-based or resource-based).',
      id: 'Dalam evaluasi policy AWS IAM, Explicit Deny di policy mana pun yang berlaku SELALU menang atas seluruh Allow (baik dari identity-based maupun resource-based policy).'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'A resource-based Allow cannot override an Explicit Deny in an identity-based policy.', id: 'Allow di resource-based policy tidak bisa mengalahkan Explicit Deny di identity-based policy.' },
      { en: 'IAM evaluation is not a majority vote; a single Explicit Deny always wins.', id: 'Evaluasi IAM bukan voting mayoritas; satu Explicit Deny selalu menang.' },
      { en: 'IAM evaluation order is deterministic and never random.', id: 'Evaluasi IAM bersifat deterministik, tidak pernah acak.' }
    ],
    keywords: [
      ['Explicit Deny', 'aturan evaluasi IAM paling utama', 'Explicit Deny selalu menang atas semua Allow'],
      ['bucket policy explicitly Allows', 'tetap kalah dari Explicit Deny', 'Request ditolak (DENIED)']
    ],
    tip: {
      en: 'IAM evaluation golden rule: Explicit Deny ALWAYS wins over any Allow!',
      id: 'Aturan emas IAM: Explicit Deny SELALU menang melawan Allow apa pun!'
    }
  },
  {
    id: 'dva-d2-10',
    domain: 2,
    task: '2.1',
    q: {
      en: 'Two internal microservices communicate over an Amazon API Gateway Private REST API inside a VPC. Service A runs on AWS Lambda and must make authenticated, cryptographically signed calls to Service B\'s API Gateway endpoint without managing custom JWT servers or static API keys. Which API Gateway authorizer fits BEST?',
      id: 'Dua microservice internal berkomunikasi melalui Amazon API Gateway Private REST API di dalam VPC. Layanan A berjalan di AWS Lambda dan harus memanggil endpoint API Gateway Layanan B secara terautentikasi dan bertanda tangan kriptografis tanpa mengelola server JWT kustom atau static API key. Authorizer API Gateway mana yang PALING cocok?'
    },
    options: [
      { en: 'API Gateway Usage Plan API key only', id: 'API Gateway Usage Plan API key saja' },
      { en: 'IAM Authorizer (AWS Signature Version 4 / SigV4) using Service A\'s Lambda execution role with execute-api:Invoke permission', id: 'IAM Authorizer (AWS Signature Version 4 / SigV4) memakai execution role Lambda Layanan A dengan izin execute-api:Invoke' },
      { en: 'Cognito User Pool Authorizer with manual username/password login', id: 'Cognito User Pool Authorizer dengan login username/password manual' },
      { en: 'Disable authentication because the API is inside a VPC', id: 'Matikan autentikasi karena API berada di dalam VPC' }
    ],
    answer: 1,
    why: {
      en: 'API Gateway\'s IAM Authorizer validates SigV4-signed requests generated with Service A\'s temporary Lambda execution role credentials, providing zero-secret cross-service authentication governed by least-privilege IAM policies (execute-api:Invoke).',
      id: 'IAM Authorizer di API Gateway memvalidasi request bertanda tangan SigV4 memakai kredensial sementara execution role Lambda Layanan A, memberi autentikasi antar-microservice tanpa rahasia statis lewat izin execute-api:Invoke.'
    },
    wrong: [
      { en: 'API keys are static identifiers for throttling and are not an authentication mechanism.', id: 'API key adalah penanda statis untuk throttling dan bukan mekanisme autentikasi.' },
      { en: '', id: '' },
      { en: 'Cognito User Pools are designed for human end users, not backend-to-backend AWS microservice authentication.', id: 'Cognito User Pools dirancang untuk pengguna manusia, bukan autentikasi antar-microservice internal AWS.' },
      { en: 'Network isolation alone does not provide zero-trust service-to-service authentication and authorization.', id: 'Isolasi jaringan saja tidak menyediakan autentikasi dan otorisasi antar-layanan.' }
    ],
    keywords: [
      ['Two internal microservices', 'autentikasi lintas layanan internal AWS', 'IAM Authorizer (SigV4)'],
      ['without managing custom JWT servers or static API keys', 'pakai execution role + tanda tangan SigV4', 'execute-api:Invoke']
    ],
    tip: {
      en: 'Internal AWS microservice-to-microservice API Gateway auth → IAM Authorizer (SigV4 + execute-api:Invoke).',
      id: 'Autentikasi antar-microservice internal AWS di API Gateway → IAM Authorizer (SigV4 + execute-api:Invoke).'
    }
  },
  {
    id: 'dva-d2-11',
    domain: 2,
    task: '2.1',
    q: {
      en: 'A developer switches between three AWS accounts (dev, staging, prod) from their laptop CLI and wants to verify which IAM role and account ID are currently active before running a destructive deployment script. Which AWS CLI command works reliably without requiring any extra IAM permissions?',
      id: 'Seorang developer sering berpindah antara tiga akun AWS (dev, staging, prod) dari CLI laptopnya dan ingin memastikan IAM role serta account ID mana yang sedang aktif sebelum menjalankan skrip deployment. Perintah AWS CLI mana yang berjalan andal tanpa membutuhkan izin IAM tambahan?'
    },
    options: [
      { en: 'aws iam list-users', id: 'aws iam list-users' },
      { en: 'aws organizations describe-account', id: 'aws organizations describe-account' },
      { en: 'aws sts get-caller-identity', id: 'aws sts get-caller-identity' },
      { en: 'aws configure list-secrets', id: 'aws configure list-secrets' }
    ],
    answer: 2,
    why: {
      en: 'aws sts get-caller-identity returns the UserId, Account, and Arn of the active IAM principal and is always allowed (cannot be denied by IAM policy) with no extra permissions needed.',
      id: 'aws sts get-caller-identity mengembalikan UserId, Account, dan Arn dari principal IAM yang sedang aktif serta selalu diizinkan tanpa butuh izin IAM tambahan.'
    },
    wrong: [
      { en: 'iam:ListUsers requires explicit IAM permissions and lists all account users rather than showing the active caller.', id: 'iam:ListUsers memerlukan izin IAM khusus dan mendaftar semua user, bukan identitas pemanggil aktif.' },
      { en: 'organizations:DescribeAccount requires Organizations permissions available only to management/delegated accounts.', id: 'organizations:DescribeAccount membutuhkan izin AWS Organizations khusus.' },
      { en: '', id: '' },
      { en: 'list-secrets is not a valid aws configure subcommand for checking caller identity.', id: 'list-secrets bukan subperintah aws configure untuk mengecek identitas aktif.' }
    ],
    keywords: [
      ['verify which IAM role and account ID are currently active', 'cek identitas & akun AWS yang aktif', 'aws sts get-caller-identity'],
      ['without requiring any extra IAM permissions', 'selalu diizinkan & gratis', 'STS GetCallerIdentity']
    ],
    tip: {
      en: 'Check active AWS account & IAM ARN → aws sts get-caller-identity (always allowed, no extra IAM permission needed).',
      id: 'Cek akun AWS & ARN IAM aktif → aws sts get-caller-identity (selalu diizinkan tanpa izin tambahan).'
    }
  },
  {
    id: 'dva-d2-12',
    domain: 2,
    task: '2.1',
    q: {
      en: 'A web application allows external users authenticated by an external OIDC identity provider (outside Cognito) to assume an IAM role directly and receive temporary AWS credentials. Which AWS STS API is called to exchange the OIDC ID token for temporary AWS credentials?',
      id: 'Sebuah aplikasi web mengizinkan pengguna eksternal yang terautentikasi lewat OIDC identity provider eksternal (di luar Cognito) untuk mengasumsikan IAM role langsung dan memperoleh kredensial AWS sementara. API AWS STS mana yang dipanggil untuk menukar OIDC ID token menjadi kredensial AWS sementara?'
    },
    options: [
      { en: 'sts:GetSessionToken', id: 'sts:GetSessionToken' },
      { en: 'sts:AssumeRoleWithSAML', id: 'sts:AssumeRoleWithSAML' },
      { en: 'sts:DecodeAuthorizationMessage', id: 'sts:DecodeAuthorizationMessage' },
      { en: 'sts:AssumeRoleWithWebIdentity', id: 'sts:AssumeRoleWithWebIdentity' }
    ],
    answer: 3,
    why: {
      en: 'STS AssumeRoleWithWebIdentity exchanges an OIDC / web identity provider token (such as Google, GitHub Actions OIDC, or Cognito) for temporary AWS credentials scoped to a trusted IAM role.',
      id: 'STS AssumeRoleWithWebIdentity menukar token dari OIDC / web identity provider (seperti Google, GitHub Actions OIDC, atau Cognito) menjadi kredensial AWS sementara sesuai IAM role yang dipercaya.'
    },
    wrong: [
      { en: 'GetSessionToken is used by existing IAM users (e.g., for MFA), not OIDC web identity federation.', id: 'GetSessionToken dipakai oleh IAM user yang sudah ada (mis. untuk MFA), bukan federasi OIDC.' },
      { en: 'AssumeRoleWithSAML expects a SAML 2.0 XML assertion, not an OIDC JWT token.', id: 'AssumeRoleWithSAML khusus untuk SAML 2.0 assertion, bukan token OIDC.' },
      { en: 'DecodeAuthorizationMessage decrypts IAM denial error payloads.', id: 'DecodeAuthorizationMessage hanya mendekode pesan error penolakan IAM.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['external OIDC identity provider', 'federasi identitas web / OIDC', 'sts:AssumeRoleWithWebIdentity'],
      ['exchange the OIDC ID token for temporary AWS credentials', 'tukar token OIDC ke kredensial STS', 'AssumeRoleWithWebIdentity']
    ],
    tip: {
      en: 'OIDC / web identity token → temporary AWS credentials = STS AssumeRoleWithWebIdentity.',
      id: 'Token OIDC / web identity → kredensial AWS sementara = STS AssumeRoleWithWebIdentity.'
    }
  },
  {
    id: 'dva-d2-13',
    domain: 2,
    task: '2.1',
    q: {
      en: 'An API Gateway REST API requires authorization logic that inspects BOTH a custom X-Tenant-Key HTTP header AND a query string parameter (region) before granting access to backend Lambda endpoints. Which authorizer type should the developer build?',
      id: 'API Gateway REST API membutuhkan logika otorisasi yang memeriksa header HTTP kustom X-Tenant-Key SEKALIGUS parameter query string (region) sebelum memberi izin ke endpoint Lambda backend. Tipe authorizer mana yang harus dibuat developer?'
    },
    options: [
      { en: 'A request-based Lambda Authorizer (REQUEST type)', id: 'Request-based Lambda Authorizer (tipe REQUEST)' },
      { en: 'A token-based Lambda Authorizer (TOKEN type)', id: 'Token-based Lambda Authorizer (tipe TOKEN)' },
      { en: 'A Cognito User Pool Authorizer', id: 'Cognito User Pool Authorizer' },
      { en: 'An API Gateway Mock Integration', id: 'API Gateway Mock Integration' }
    ],
    answer: 0,
    why: {
      en: 'A REQUEST-based Lambda Authorizer receives headers, query string parameters, stage variables, and context variables as input (and can key its cache on multiple identity sources), whereas a TOKEN authorizer only inspects a single bearer token header.',
      id: 'REQUEST-based Lambda Authorizer menerima headers, query string parameters, stage variables, dan context sebagai input (serta bisa meng-cache berdasarkan multi-sumber), sedangkan tipe TOKEN hanya menerima satu header bearer token.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'A TOKEN Lambda Authorizer only receives a single token from one designated header (e.g., Authorization) and cannot inspect query string parameters.', id: 'TOKEN Lambda Authorizer hanya menerima satu token dari satu header dan tidak membaca query string.' },
      { en: 'Cognito User Pool Authorizers only validate Cognito JWTs and do not run custom multi-header/query authorization logic.', id: 'Cognito User Pool Authorizer hanya memvalidasi JWT Cognito, bukan logika header + query kustom.' },
      { en: 'Mock Integration returns static stub responses and is not an authorizer.', id: 'Mock Integration hanya mengembalikan respons tiruan, bukan authorizer.' }
    ],
    keywords: [
      ['BOTH a custom X-Tenant-Key HTTP header AND a query string parameter', 'perlu baca banyak header & query parameter', 'REQUEST-based Lambda Authorizer'],
      ['authorization logic', 'mengembalikan dokumen IAM policy', 'Lambda Authorizer tipe REQUEST']
    ],
    tip: {
      en: 'Lambda Authorizer: single bearer header → TOKEN type; multiple headers / query params / stage vars → REQUEST type.',
      id: 'Lambda Authorizer: 1 header bearer → tipe TOKEN; banyak header / query params / stage vars → tipe REQUEST.'
    }
  },
  {
    id: 'dva-d2-14',
    domain: 2,
    task: '2.1',
    q: {
      en: 'A developer runs a Node.js app locally using an AWS CLI named profile (--profile dev) and deploys the same code to Amazon ECS Fargate with a Task IAM Role. The code instantiates `new S3Client({})` without passing explicit credentials. How does the AWS SDK resolve credentials across both environments?',
      id: 'Seorang developer menjalankan aplikasi Node.js secara lokal memakai AWS CLI named profile (--profile dev) lalu men-deploy kode yang sama ke Amazon ECS Fargate dengan Task IAM Role. Kode membuat `new S3Client({})` tanpa kredensial eksplisit. Bagaimana AWS SDK menentukan kredensial di kedua lingkungan tersebut?'
    },
    options: [
      { en: 'The code will fail in ECS Fargate unless AWS_ACCESS_KEY_ID is hardcoded in the Dockerfile.', id: 'Kode akan gagal di ECS Fargate kecuali AWS_ACCESS_KEY_ID di-hardcode di dalam Dockerfile.' },
      { en: 'The AWS SDK automatically follows the default credential provider chain (env vars → shared credentials/SSO profiles → ECS task role / EC2 IMDSv2) without code changes.', id: 'AWS SDK otomatis mengikuti default credential provider chain (env vars → shared credentials/SSO profile → ECS task role / EC2 IMDSv2) tanpa mengubah kode.' },
      { en: 'The developer must write separate if/else blocks to read ~/.aws/credentials manually in production.', id: 'Developer harus menulis blok if/else terpisah untuk membaca ~/.aws/credentials secara manual di produksi.' },
      { en: 'The AWS SDK automatically falls back to the AWS account root credentials when no key is passed.', id: 'AWS SDK otomatis menggunakan kredensial root akun AWS bila tidak ada key yang diberikan.' }
    ],
    answer: 1,
    why: {
      en: 'Every AWS SDK implements the default credential provider chain, checking environment variables, shared config/credentials/SSO profiles locally, and container/ECS task role or EC2 IMDSv2 metadata in AWS—so the exact same code works seamlessly everywhere.',
      id: 'Setiap AWS SDK menerapkan default credential provider chain: mengecek env vars, profil shared credentials/SSO saat lokal, lalu ECS task role atau metadata EC2 IMDSv2 di AWS—sehingga kode yang sama berjalan mulus tanpa diubah.'
    },
    wrong: [
      { en: 'Hardcoding keys in a Dockerfile is a major security risk and completely unnecessary with ECS Task Roles.', id: 'Menyimpan key di Dockerfile sangat berbahaya dan tidak perlu karena ada ECS Task Role.' },
      { en: '', id: '' },
      { en: 'Manually parsing ~/.aws/credentials defeats the SDK provider chain and breaks inside containers.', id: 'Membaca ~/.aws/credentials manual merusak portabilitas di dalam container.' },
      { en: 'The SDK never uses root credentials implicitly.', id: 'AWS SDK tidak pernah otomatis memakai kredensial root.' }
    ],
    keywords: [
      ['without passing explicit credentials', 'rantai pencarian kredensial bawaan SDK', 'Default credential provider chain'],
      ['both environments', 'lokal pakai profil CLI/SSO, di AWS pakai Task/Execution Role', 'Zero code changes']
    ],
    tip: {
      en: 'Initialize SDK clients without hardcoded keys → AWS SDK default credential provider chain handles local profiles & AWS roles automatically.',
      id: 'Inisialisasi klien SDK tanpa hardcode key → default credential provider chain otomatis pakai profil lokal & IAM role di AWS.'
    }
  },
  {
    id: 'dva-d2-15',
    domain: 2,
    task: '2.2',
    q: {
      en: 'An application needs to encrypt 15 MB customer contract files using an AWS KMS symmetric key before storing them. Calling kms:Encrypt directly fails with a ValidationException. Why did it fail, and what is the proper KMS pattern?',
      id: 'Sebuah aplikasi perlu mengenkripsi file kontrak pelanggan berukuran 15 MB memakai symmetric key AWS KMS sebelum disimpan. Memanggil kms:Encrypt secara langsung gagal dengan ValidationException. Mengapa gagal, dan apa pola KMS yang tepat?'
    },
    options: [
      { en: 'AWS KMS cannot encrypt binary files; convert the 15 MB file to Base64 and call kms:Encrypt again.', id: 'AWS KMS tidak bisa mengenkripsi file biner; konversi file 15 MB ke Base64 lalu panggil kms:Encrypt lagi.' },
      { en: 'Enable automatic key rotation on the KMS key to raise the payload limit to 50 MB.', id: 'Aktifkan rotasi kunci otomatis pada KMS key untuk menaikkan batas payload menjadi 50 MB.' },
      { en: 'Direct kms:Encrypt is limited to 4 KB; use Envelope Encryption by calling kms:GenerateDataKey to obtain a plaintext + encrypted data key, encrypt the 15 MB file locally, discard the plaintext key, and store the ciphertext with the encrypted data key.', id: 'Panggilan langsung kms:Encrypt dibatasi maksimal 4 KB; gunakan Envelope Encryption dengan memanggil kms:GenerateDataKey untuk mendapat plaintext + encrypted data key, enkripsi file 15 MB lokal, hapus plaintext key dari RAM, lalu simpan ciphertext bersama encrypted data key.' },
      { en: 'Switch from a symmetric KMS key to an asymmetric RSA KMS key, which supports encrypting 15 MB directly.', id: 'Ganti dari symmetric KMS key menjadi asymmetric RSA KMS key yang mendukung enkripsi langsung 15 MB.' }
    ],
    answer: 2,
    why: {
      en: 'AWS KMS direct Encrypt accepts at most 4 KB (4,096 bytes). For anything larger, use Envelope Encryption via kms:GenerateDataKey (or the AWS Encryption SDK) to encrypt the payload locally with the plaintext data key and store the encrypted data key alongside the ciphertext.',
      id: 'kms:Encrypt langsung dibatasi maksimal 4 KB. Untuk data > 4 KB, wajib pakai Envelope Encryption lewat kms:GenerateDataKey (atau AWS Encryption SDK) untuk mengenkripsi data secara lokal dan menyimpan encrypted data key bersama ciphertext.'
    },
    wrong: [
      { en: 'Base64 encoding makes the 15 MB payload even larger and still exceeds the 4 KB direct Encrypt limit.', id: 'Encoding Base64 justru memperbesar ukuran file dan tetap menabrak batas 4 KB kms:Encrypt.' },
      { en: 'Key rotation does not increase the 4 KB direct Encrypt limit.', id: 'Rotasi kunci tidak mengubah batas 4 KB kms:Encrypt.' },
      { en: '', id: '' },
      { en: 'Asymmetric KMS keys have an even smaller direct plaintext size limit than 4 KB.', id: 'Asymmetric KMS key justru punya batas ukuran enkripsi langsung jauh lebih kecil dari 4 KB.' }
    ],
    keywords: [
      ['15 MB', 'jauh melebihi batas langsung kms:Encrypt (4 KB)', 'Envelope Encryption'],
      ['kms:Encrypt directly fails', 'batas direct Encrypt ≤ 4 KB', 'Panggil kms:GenerateDataKey']
    ],
    tip: {
      en: 'KMS direct Encrypt ≤ 4 KB. Data > 4 KB → Envelope Encryption with kms:GenerateDataKey (decrypt DEK via kms:Decrypt).',
      id: 'KMS direct Encrypt ≤ 4 KB. Data > 4 KB → Envelope Encryption dengan kms:GenerateDataKey.'
    }
  },
  {
    id: 'dva-d2-16',
    domain: 2,
    task: '2.2',
    q: {
      en: 'A Lambda function in Account B has an IAM execution role with s3:GetObject and kms:Decrypt permissions, and Account A\'s S3 bucket policy grants Account B\'s role s3:GetObject. However, reading an SSE-KMS encrypted object (encrypted with Account A\'s customer managed KMS key) still returns AccessDenied. What is missing?',
      id: 'Fungsi Lambda di Akun B memiliki IAM execution role dengan izin s3:GetObject dan kms:Decrypt, serta S3 bucket policy Akun A mengizinkan s3:GetObject untuk role Akun B. Namun membaca objek terenkripsi SSE-KMS (memakai customer managed KMS key Akun A) tetap mengembalikan AccessDenied. Apa yang masih kurang?'
    },
    options: [
      { en: 'Account B must also enable S3 Versioning on the bucket in Account A.', id: 'Akun B juga harus mengaktifkan S3 Versioning pada bucket di Akun A.' },
      { en: 'Account A must disable automatic key rotation on the KMS key.', id: 'Akun A harus mematikan rotasi kunci otomatis pada KMS key.' },
      { en: 'Account B\'s Lambda must switch from kms:Decrypt to kms:GenerateDataKey.', id: 'Lambda Akun B harus mengganti kms:Decrypt menjadi kms:GenerateDataKey.' },
      { en: 'Account A\'s KMS Key Policy must also explicitly grant kms:Decrypt permission to Account B (or Account B\'s IAM role), because cross-account KMS access requires BOTH the KMS Key Policy and the calling IAM Policy.', id: 'KMS Key Policy di Akun A juga wajib secara eksplisit memberi izin kms:Decrypt ke Akun B (atau IAM role Akun B), karena akses KMS lintas akun membutuhkan KEDUANYA: KMS Key Policy DAN IAM Policy pemanggil.' }
    ],
    answer: 3,
    why: {
      en: 'For cross-account KMS key usage, IAM policies in Account B alone are never sufficient. Account A\'s KMS Key Policy MUST explicitly allow Account B (or the specific role ARN) to perform kms:Decrypt in addition to Account B\'s IAM policy.',
      id: 'Untuk pemakaian KMS key lintas akun, IAM policy di Akun B saja tidak cukup. KMS Key Policy di Akun A WAJIB secara eksplisit mengizinkan Akun B (atau ARN role-nya) melakukan kms:Decrypt, selain IAM policy di Akun B.'
    },
    wrong: [
      { en: 'S3 Versioning has nothing to do with KMS decryption permissions.', id: 'S3 Versioning tidak berhubungan dengan izin dekripsi KMS.' },
      { en: 'Key rotation does not break decryption of previously encrypted objects or cross-account access.', id: 'Rotasi kunci tidak mengganggu dekripsi objek lama maupun akses lintas akun.' },
      { en: 'Reading/decrypting an existing SSE-KMS object requires kms:Decrypt, not kms:GenerateDataKey.', id: 'Membaca/mendekripsi objek SSE-KMS membutuhkan kms:Decrypt, bukan kms:GenerateDataKey.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['Account B', 'akses KMS key lintas akun (cross-account)', 'Butuh KMS Key Policy + IAM Policy'],
      ['SSE-KMS encrypted object', 'izin dekripsi lintas akun kurang di pemilik kunci', 'Tambahkan izin di KMS Key Policy Akun A']
    ],
    tip: {
      en: 'Cross-account AWS KMS access ALWAYS requires BOTH the KMS Key Policy (owner account) AND the IAM Policy (caller account).',
      id: 'Akses AWS KMS lintas akun SELALU wajib ada di KMS Key Policy (akun pemilik) DAN IAM Policy (akun pemanggil).'
    }
  },
  {
    id: 'dva-d2-17',
    domain: 2,
    task: '2.2',
    q: {
      en: 'A compliance officer asks a developer to enable automatic key rotation every 180 days on a symmetric AWS KMS customer managed key (AWS-generated key material). Which statement about KMS automatic key rotation is accurate?',
      id: 'Seorang compliance officer meminta developer mengaktifkan rotasi kunci otomatis setiap 180 hari pada symmetric customer managed key AWS KMS (dengan key material buatan AWS). Pernyataan mana tentang rotasi kunci otomatis KMS yang akurat?'
    },
    options: [
      { en: 'Symmetric customer managed keys with AWS-generated key material support optional automatic rotation with a configurable period between 90 and 2,560 days, and previous key material is retained to decrypt older ciphertext.', id: 'Symmetric customer managed keys dengan key material buatan AWS mendukung rotasi otomatis opsional dengan periode yang dapat diatur antara 90 hingga 2.560 hari, dan material kunci lama tetap disimpan untuk mendekripsi data lama.' },
      { en: 'Automatic rotation is fixed at 365 days and cannot be configured to 180 days.', id: 'Rotasi otomatis terkunci di 365 hari dan tidak bisa diatur menjadi 180 hari.' },
      { en: 'Enabling automatic rotation re-encrypts every S3 object in the account immediately and deletes old key material.', id: 'Mengaktifkan rotasi otomatis langsung mengenkripsi ulang semua objek S3 di akun dan menghapus material kunci lama.' },
      { en: 'Automatic rotation only works on asymmetric keys and imported key material.', id: 'Rotasi otomatis hanya bekerja pada asymmetric keys dan imported key material.' }
    ],
    answer: 0,
    why: {
      en: 'AWS KMS supports configurable automatic key rotation from 90 to 2,560 days on symmetric customer managed keys with KMS-generated key material, while keeping prior backing key material so previously encrypted data still decrypts seamlessly.',
      id: 'AWS KMS mendukung rotasi otomatis yang bisa diatur antara 90 hingga 2.560 hari pada symmetric customer managed key (material buatan AWS), dan tetap menyimpan material lama agar data lama tetap bisa didekripsi.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'AWS KMS now allows configuring the rotation period for symmetric customer managed keys anywhere from 90 to 2,560 days.', id: 'AWS KMS kini mengizinkan pengaturan periode rotasi symmetric customer managed key antara 90 sampai 2.560 hari.' },
      { en: 'KMS never deletes older backing key material during rotation and does not automatically re-encrypt existing S3 objects.', id: 'KMS tidak pernah menghapus material kunci lama saat rotasi dan tidak otomatis mengenkripsi ulang objek S3 yang sudah ada.' },
      { en: 'The exact opposite is true: asymmetric keys and imported key material CANNOT auto-rotate.', id: 'Justru sebaliknya: asymmetric keys dan imported key material TIDAK bisa auto-rotate.' }
    ],
    keywords: [
      ['every 180 days', 'periode rotasi kustom symmetric CMK', 'Configurable 90–2.560 hari'],
      ['symmetric AWS KMS customer managed key', 'mendukung rotasi otomatis opsional', 'Material lama disimpan untuk dekripsi']
    ],
    tip: {
      en: 'KMS auto-rotation: symmetric CMK = configurable 90–2,560 days; AWS managed = yearly; asymmetric & imported key material = CANNOT auto-rotate.',
      id: 'Rotasi otomatis KMS: symmetric CMK = 90–2.560 hari; AWS managed = tahunan; asymmetric & imported = TIDAK bisa auto-rotate.'
    }
  },
  {
    id: 'dva-d2-18',
    domain: 2,
    task: '2.2',
    q: {
      en: 'A security team imported their own external key material (BYOK) into an AWS KMS key and also created an asymmetric RSA KMS key for signing JWTs. They try to turn on KMS automatic key rotation for both keys. What will happen?',
      id: 'Tim keamanan mengimpor key material eksternal mereka sendiri (BYOK) ke AWS KMS key dan juga membuat asymmetric RSA KMS key untuk menandatangani JWT. Mereka mencoba menyalakan rotasi kunci otomatis KMS untuk kedua kunci tersebut. Apa yang akan terjadi?'
    },
    options: [
      { en: 'Both keys automatically rotate every 365 days.', id: 'Kedua kunci otomatis berotasi setiap 365 hari.' },
      { en: 'Automatic rotation is NOT supported for imported key material or asymmetric KMS keys; they must be rotated manually by creating a new KMS key and updating the key alias.', id: 'Rotasi otomatis TIDAK didukung untuk imported key material maupun asymmetric KMS keys; keduanya harus dirotasi manual dengan membuat KMS key baru dan memperbarui key alias.' },
      { en: 'Only the asymmetric key auto-rotates; imported key material rotates every 90 days.', id: 'Hanya asymmetric key yang berotasi otomatis; imported key material berotasi tiap 90 hari.' },
      { en: 'AWS automatically converts both keys into AWS managed keys so they can rotate.', id: 'AWS otomatis mengubah kedua kunci menjadi AWS managed keys agar bisa berotasi.' }
    ],
    answer: 1,
    why: {
      en: 'AWS KMS automatic rotation does not apply to asymmetric keys or keys with imported key material. To rotate them, create a new KMS key and point the existing KMS alias to the new key ID.',
      id: 'Rotasi otomatis AWS KMS tidak berlaku untuk asymmetric keys maupun imported key material. Rotasinya harus manual dengan membuat KMS key baru lalu mengarahkan KMS alias ke key baru tersebut.'
    },
    wrong: [
      { en: 'Yearly automatic rotation applies to AWS managed keys, not imported key material or asymmetric keys.', id: 'Rotasi otomatis tahunan berlaku untuk AWS managed keys, bukan imported key material atau asymmetric keys.' },
      { en: '', id: '' },
      { en: 'Neither asymmetric keys nor imported key material support KMS automatic key rotation.', id: 'Baik asymmetric keys maupun imported key material sama-sama tidak mendukung rotasi otomatis.' },
      { en: 'AWS KMS never silently converts customer managed keys into AWS managed keys.', id: 'AWS KMS tidak pernah mengubah customer managed key menjadi AWS managed key secara diam-diam.' }
    ],
    keywords: [
      ['imported their own external key material', 'tidak mendukung auto-rotate KMS', 'Rotasi manual + update KMS alias'],
      ['asymmetric RSA KMS key', 'tidak mendukung auto-rotate KMS', 'Buat key baru + pindahkan alias']
    ],
    tip: {
      en: 'Asymmetric KMS keys & imported key material cannot auto-rotate → manual rotation by creating a new key and updating the alias.',
      id: 'Asymmetric KMS key & imported key material tidak bisa auto-rotate → rotasi manual lewat key baru + pindah alias.'
    }
  },
  {
    id: 'dva-d2-19',
    domain: 2,
    task: '2.2',
    q: {
      en: 'A healthcare regulator mandates that sensitive patient files must be encrypted inside the application BEFORE they leave the client server so that Amazon S3 never receives or handles plaintext bytes at any point. Which encryption approach is required?',
      id: 'Regulator kesehatan mewajibkan file pasien sensitif dienkripsi di dalam aplikasi SEBELUM meninggalkan server klien sehingga Amazon S3 tidak pernah menerima atau memproses byte plaintext sama sekali. Pendekatan enkripsi mana yang wajib dipakai?'
    },
    options: [
      { en: 'Server-Side Encryption with Amazon S3 managed keys (SSE-S3)', id: 'Server-Side Encryption dengan kunci terkelola S3 (SSE-S3)' },
      { en: 'Server-Side Encryption with AWS KMS (SSE-KMS)', id: 'Server-Side Encryption dengan AWS KMS (SSE-KMS)' },
      { en: 'Client-Side Encryption (e.g., using the AWS Encryption SDK or S3 Encryption Client with KMS) before uploading to S3', id: 'Client-Side Encryption (mis. memakai AWS Encryption SDK atau S3 Encryption Client dengan KMS) sebelum mengunggah ke S3' },
      { en: 'Enabling S3 Bucket Keys only', id: 'Mengaktifkan S3 Bucket Keys saja' }
    ],
    answer: 2,
    why: {
      en: 'With Client-Side Encryption, the application encrypts data locally before sending it over the network so S3 stores only pre-encrypted ciphertext and never sees plaintext.',
      id: 'Dengan Client-Side Encryption, aplikasi mengenkripsi data secara lokal sebelum dikirim lewat jaringan sehingga S3 hanya menyimpan ciphertext dan tidak pernah melihat plaintext.'
    },
    wrong: [
      { en: 'With SSE-S3, S3 receives the plaintext over TLS and encrypts it on the server side.', id: 'Pada SSE-S3, S3 menerima plaintext (via TLS) lalu mengenkripsinya di sisi server.' },
      { en: 'With SSE-KMS, encryption happens server-side inside S3 after receiving the payload.', id: 'Pada SSE-KMS, enkripsi tetap terjadi di sisi server S3 setelah payload tiba.' },
      { en: '', id: '' },
      { en: 'S3 Bucket Keys reduce KMS API call costs for SSE-KMS and are still server-side encryption.', id: 'S3 Bucket Keys hanya menghemat biaya panggilan API KMS pada SSE-KMS (tetap server-side).' }
    ],
    keywords: [
      ['encrypted inside the application BEFORE they leave', 'enkripsi di sisi klien sebelum kirim ke AWS', 'Client-Side Encryption'],
      ['S3 never receives or handles plaintext', 'bedakan Client-Side vs Server-Side', 'AWS Encryption SDK / Client-Side Encryption']
    ],
    tip: {
      en: 'AWS must never see plaintext → Client-Side Encryption (encrypt locally before upload).',
      id: 'AWS tidak boleh melihat plaintext → Client-Side Encryption (enkripsi lokal sebelum upload).'
    }
  },
  {
    id: 'dva-d2-20',
    domain: 2,
    task: '2.2',
    q: {
      en: 'A security audit requires an Amazon S3 bucket to reject every unencrypted HTTP request so all data in transit is strictly protected by TLS/HTTPS. How should the developer enforce this?',
      id: 'Audit keamanan mewajibkan bucket Amazon S3 menolak setiap request HTTP tidak terenkripsi agar seluruh data in transit terlindungi ketat oleh TLS/HTTPS. Bagaimana developer menerapkannya?'
    },
    options: [
      { en: 'Enable SSE-KMS default encryption on the S3 bucket.', id: 'Aktifkan enkripsi default SSE-KMS pada bucket S3.' },
      { en: 'Enable S3 Object Lock in Compliance mode.', id: 'Aktifkan S3 Object Lock dalam mode Compliance.' },
      { en: 'Attach a KMS Key Policy requiring HTTPS.', id: 'Pasang KMS Key Policy yang mewajibkan HTTPS.' },
      { en: 'Add an S3 bucket policy statement with Effect: Deny for s3:* when the Condition Bool aws:SecureTransport is false.', id: 'Tambahkan pernyataan S3 bucket policy dengan Effect: Deny untuk s3:* ketika Condition Bool aws:SecureTransport bernilai false.' }
    ],
    answer: 3,
    why: {
      en: 'An S3 bucket policy explicitly denying all S3 actions when aws:SecureTransport is false enforces TLS/HTTPS in transit for every caller, overriding any Allow.',
      id: 'S3 bucket policy dengan Explicit Deny untuk semua aksi S3 saat kondisi aws:SecureTransport bernilai false memaksa seluruh request memakai TLS/HTTPS dan mengalahkan Allow mana pun.'
    },
    wrong: [
      { en: 'SSE-KMS encrypts data at rest on disk, not HTTP traffic in transit.', id: 'SSE-KMS mengenkripsi data at rest di penyimpanan, bukan trafik HTTP in transit.' },
      { en: 'S3 Object Lock prevents object deletion/overwrite (WORM), not unencrypted HTTP transport.', id: 'S3 Object Lock mencegah penghapusan/penimpaan (WORM), bukan memblokir HTTP.' },
      { en: 'KMS Key Policies control key API calls, not S3 bucket HTTP requests.', id: 'KMS Key Policy mengatur akses kunci KMS, bukan protokol HTTP ke bucket S3.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['reject every unencrypted HTTP request', 'paksa enkripsi in transit HTTPS saja di S3', 'Deny aws:SecureTransport = false'],
      ['data in transit', 'enkripsi saat perjalanan lewat TLS', 'S3 bucket policy Condition aws:SecureTransport']
    ],
    tip: {
      en: 'Enforce HTTPS-only on S3 → Bucket Policy: Effect Deny + Condition {"Bool": {"aws:SecureTransport": "false"}}.',
      id: 'Wajibkan HTTPS-only di S3 → Bucket Policy: Effect Deny + Condition aws:SecureTransport = false.'
    }
  },
  {
    id: 'dva-d2-21',
    domain: 2,
    task: '2.2',
    q: {
      en: 'An enterprise builds an internal microservices mesh requiring private X.509 certificates for mutual TLS (mTLS) between internal non-public domains (e.g., payments.corp.internal). Meanwhile, its public API Gateway custom domain needs a publicly trusted TLS certificate with automatic renewal. Which services should be used?',
      id: 'Sebuah perusahaan membangun mesh microservice internal yang membutuhkan sertifikat X.509 privat untuk mutual TLS (mTLS) antar-domain internal non-publik (mis. payments.corp.internal). Sementara itu, custom domain API Gateway publiknya butuh sertifikat TLS terpercaya publik dengan perpanjangan otomatis. Layanan mana yang harus dipakai?'
    },
    options: [
      { en: 'AWS Private CA for internal private/mTLS certificates, and AWS Certificate Manager (ACM) for the publicly trusted auto-renewed TLS certificate.', id: 'AWS Private CA untuk sertifikat internal/mTLS privat, dan AWS Certificate Manager (ACM) untuk sertifikat TLS publik yang diperpanjang otomatis.' },
      { en: 'AWS Certificate Manager (ACM) public certificates for both payments.corp.internal and the public domain.', id: 'Sertifikat publik AWS Certificate Manager (ACM) untuk payments.corp.internal maupun domain publik.' },
      { en: 'AWS KMS asymmetric keys to issue public browser-trusted TLS certificates.', id: 'Asymmetric key AWS KMS untuk menerbitkan sertifikat TLS terpercaya browser publik.' },
      { en: 'AWS Secrets Manager to act as a public Certificate Authority.', id: 'AWS Secrets Manager sebagai Certificate Authority publik.' }
    ],
    answer: 0,
    why: {
      en: 'AWS Private CA acts as a managed private PKI for internal/non-public domains and mTLS client/server certificates, while ACM provisions and auto-renews free publicly trusted TLS certificates for public domains on ALB, CloudFront, and API Gateway.',
      id: 'AWS Private CA berperan sebagai PKI privat terkelola untuk domain internal dan sertifikat mTLS, sedangkan ACM menerbitkan dan memperpanjang otomatis sertifikat TLS publik untuk ALB, CloudFront, dan API Gateway.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'Public ACM certificates cannot be issued for non-public internal domains like .internal.', id: 'Sertifikat publik ACM tidak dapat diterbitkan untuk domain internal non-publik seperti .internal.' },
      { en: 'AWS KMS manages cryptographic keys and does not act as a public X.509 Certificate Authority.', id: 'AWS KMS mengelola kunci kriptografi, bukan Certificate Authority X.509 publik.' },
      { en: 'Secrets Manager stores secrets and is not a Certificate Authority.', id: 'Secrets Manager menyimpan rahasia dan bukan Certificate Authority.' }
    ],
    keywords: [
      ['private X.509 certificates for mutual TLS (mTLS)', 'PKI internal / domain non-publik', 'AWS Private CA'],
      ['publicly trusted TLS certificate with automatic renewal', 'sertifikat TLS publik auto-renew', 'AWS Certificate Manager (ACM)']
    ],
    tip: {
      en: 'Public TLS auto-renew → ACM. Internal private PKI / mTLS / .internal domains → AWS Private CA.',
      id: 'TLS publik auto-renew → ACM. PKI privat internal / mTLS / domain .internal → AWS Private CA.'
    }
  },
  {
    id: 'dva-d2-22',
    domain: 2,
    task: '2.2',
    q: {
      en: 'A developer creates a custom domain name for an Edge-Optimized Amazon API Gateway REST API (which uses an AWS-managed CloudFront distribution) in the ap-southeast-1 Region. However, the ACM TLS certificate created in ap-southeast-1 does not appear in the dropdown. Why?',
      id: 'Seorang developer membuat custom domain name untuk Edge-Optimized Amazon API Gateway REST API (yang memakai distribusi CloudFront terkelola AWS) di Region ap-southeast-1. Namun sertifikat TLS ACM yang dibuat di ap-southeast-1 tidak muncul di daftar pilihan. Mengapa?'
    },
    options: [
      { en: 'API Gateway custom domains require AWS Private CA certificates instead of ACM.', id: 'Custom domain API Gateway wajib memakai sertifikat AWS Private CA, bukan ACM.' },
      { en: 'ACM certificates for Edge-Optimized API Gateway endpoints (and Amazon CloudFront) MUST be requested or imported in the us-east-1 (N. Virginia) Region (whereas Regional endpoints use the same Region).', id: 'Sertifikat ACM untuk Edge-Optimized API Gateway (dan Amazon CloudFront) WAJIB dibuat atau diimpor di Region us-east-1 (N. Virginia), sedangkan Regional endpoint memakai Region yang sama.' },
      { en: 'ACM certificates only work after waiting 7 days from DNS validation.', id: 'Sertifikat ACM baru bisa dipakai setelah menunggu 7 hari sejak DNS validation.' },
      { en: 'API Gateway does not support HTTPS on custom domain names.', id: 'API Gateway tidak mendukung HTTPS pada custom domain names.' }
    ],
    answer: 1,
    why: {
      en: 'Because Edge-Optimized API Gateway endpoints sit behind CloudFront, their ACM TLS certificates MUST reside in us-east-1. For Regional API Gateway endpoints, the ACM certificate must be in the same Region as the API.',
      id: 'Karena Edge-Optimized API Gateway menggunakan CloudFront, sertifikat ACM-nya WAJIB berada di Region us-east-1. Untuk Regional API Gateway, sertifikat ACM harus di Region yang sama dengan API.'
    },
    wrong: [
      { en: 'Public custom domains use standard public ACM certificates, not AWS Private CA.', id: 'Custom domain publik memakai sertifikat ACM publik standar, bukan AWS Private CA.' },
      { en: '', id: '' },
      { en: 'DNS-validated ACM certificates usually issue within minutes, not 7 days.', id: 'Sertifikat ACM dengan DNS validation biasanya terbit dalam hitungan menit.' },
      { en: 'API Gateway requires HTTPS on custom domains.', id: 'API Gateway justru mewajibkan HTTPS pada custom domains.' }
    ],
    keywords: [
      ['Edge-Optimized Amazon API Gateway', 'menggunakan CloudFront di balik layar', 'Sertifikat ACM wajib di us-east-1'],
      ['does not appear in the dropdown', 'Region sertifikat salah', 'Buat/impor sertifikat ACM di us-east-1']
    ],
    tip: {
      en: 'ACM cert for CloudFront or Edge-Optimized API Gateway → MUST be in us-east-1. Regional API GW → same Region.',
      id: 'Sertifikat ACM untuk CloudFront / Edge-Optimized API GW → WAJIB di us-east-1. Regional API GW → Region sama.'
    }
  },
  {
    id: 'dva-d2-23',
    domain: 2,
    task: '2.2',
    q: {
      en: 'A team uses AWS managed keys (e.g., aws/s3, aws/dynamodb) for encrypting dev resources and asks how often AWS rotates them and whether developers can disable their rotation. What is correct?',
      id: 'Sebuah tim memakai AWS managed keys (mis. aws/s3, aws/dynamodb) untuk mengenkripsi resource dev dan bertanya seberapa sering AWS merotasinya serta apakah developer bisa mematikan rotasinya. Mana yang benar?'
    },
    options: [
      { en: 'AWS managed keys rotate every 30 days and developers can disable rotation in the console.', id: 'AWS managed keys berotasi tiap 30 hari dan developer bisa mematikan rotasinya di konsol.' },
      { en: 'AWS managed keys never rotate unless manually replaced.', id: 'AWS managed keys tidak pernah berotasi kecuali diganti manual.' },
      { en: 'AWS managed keys automatically rotate once every year, and their rotation schedule cannot be disabled or modified.', id: 'AWS managed keys otomatis berotasi setiap tahun, dan jadwal rotasinya tidak dapat dimatikan maupun diubah.' },
      { en: 'AWS managed keys support custom rotation between 90 and 2,560 days.', id: 'AWS managed keys mendukung rotasi kustom antara 90 hingga 2.560 hari.' }
    ],
    answer: 2,
    why: {
      en: 'AWS managed keys are rotated automatically by AWS once every year (365 days), and customers cannot disable or customize that rotation period (custom 90–2,560 day rotation is for symmetric customer managed keys).',
      id: 'AWS managed keys dirotasi otomatis oleh AWS setiap tahun, dan pengguna tidak bisa mematikan maupun mengubah periodenya (rotasi kustom 90–2.560 hari hanya untuk symmetric customer managed keys).'
    },
    wrong: [
      { en: 'AWS managed keys rotate yearly and cannot have rotation disabled.', id: 'AWS managed keys berotasi tahunan dan rotasinya tidak dapat dimatikan.' },
      { en: 'AWS managed keys do rotate automatically every year.', id: 'AWS managed keys selalu berotasi otomatis setiap tahun.' },
      { en: '', id: '' },
      { en: 'Configurable 90–2,560 day rotation applies to symmetric customer managed keys, not AWS managed keys.', id: 'Periode kustom 90–2.560 hari berlaku untuk symmetric customer managed keys, bukan AWS managed keys.' }
    ],
    keywords: [
      ['AWS managed keys', 'kunci bawaan layanan (aws/s3, aws/dynamodb)', 'Rotasi otomatis tiap tahun'],
      ['whether developers can disable', 'tidak dapat dimatikan/diubah', 'Kontrol rotasi penuh hanya di customer managed keys']
    ],
    tip: {
      en: 'AWS managed KMS keys = automatic yearly rotation (cannot disable/change). Symmetric CMK = optional 90–2,560 days.',
      id: 'AWS managed KMS keys = rotasi otomatis tahunan (tidak bisa diubah). Symmetric CMK = opsional 90–2.560 hari.'
    }
  },
  {
    id: 'dva-d2-24',
    domain: 2,
    task: '2.2',
    q: {
      en: 'Developers frequently need interactive shell access to private EC2 development instances for debugging. Management wants to eliminate managing SSH keys, bastion hosts, and inbound TCP port 22 rules altogether while logging every session command. Which AWS capability solves this?',
      id: 'Developer sering butuh akses shell interaktif ke instance EC2 development privat untuk debugging. Manajemen ingin menghilangkan pengelolaan kunci SSH, bastion host, dan aturan inbound port 22 sepenuhnya sekaligus mencatat setiap perintah sesi. Kemampuan AWS mana yang menyelesaikan ini?'
    },
    options: [
      { en: 'Generate shared SSH key pairs with ssh-keygen and commit the private key to Git.', id: 'Buat pasangan kunci SSH bersama dengan ssh-keygen dan commit private key ke Git.' },
      { en: 'Open TCP port 22 to 0.0.0.0/0 in the EC2 Security Group.', id: 'Buka port TCP 22 ke 0.0.0.0/0 di Security Group EC2.' },
      { en: 'Assign Elastic IP addresses to all private EC2 instances.', id: 'Pasang alamat Elastic IP ke semua instance EC2 privat.' },
      { en: 'Use AWS Systems Manager Session Manager with an IAM instance profile (AmazonSSMManagedInstanceCore) and CloudWatch/S3 session logging.', id: 'Gunakan AWS Systems Manager Session Manager dengan IAM instance profile (AmazonSSMManagedInstanceCore) dan pencatatan sesi ke CloudWatch/S3.' }
    ],
    answer: 3,
    why: {
      en: 'AWS Systems Manager Session Manager provides browser/CLI interactive shell access to private EC2 instances controlled by IAM, with zero SSH keys, zero bastion hosts, zero open port 22, and built-in session audit logging to CloudWatch Logs or S3.',
      id: 'AWS Systems Manager Session Manager memberi akses shell interaktif ke EC2 privat yang diatur IAM tanpa SSH key, tanpa bastion host, tanpa membuka port 22, serta lengkap dengan log sesi ke CloudWatch/S3.'
    },
    wrong: [
      { en: 'Sharing and committing SSH private keys to Git is a critical security flaw.', id: 'Membagikan dan meng-commit private key SSH ke Git adalah celah keamanan fatal.' },
      { en: 'Opening port 22 to the entire internet exposes instances to brute-force attacks and keeps SSH key management.', id: 'Membuka port 22 ke seluruh internet mengundang serangan brute-force.' },
      { en: 'Assigning Elastic IPs exposes private instances publicly and still requires SSH keys.', id: 'Memberi Elastic IP mengekspos instance privat ke publik dan tetap butuh kunci SSH.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['eliminate managing SSH keys, bastion hosts, and inbound TCP port 22', 'akses shell aman tanpa SSH/port 22', 'AWS Systems Manager Session Manager'],
      ['logging every session command', 'audit sesi ke CloudWatch Logs / S3', 'SSM Session Manager']
    ],
    tip: {
      en: 'Shell access to private EC2 without SSH keys, bastion hosts, or port 22 → SSM Session Manager.',
      id: 'Akses shell ke EC2 privat tanpa SSH key, bastion, atau port 22 → SSM Session Manager.'
    }
  },
  {
    id: 'dva-d2-25',
    domain: 2,
    task: '2.2',
    q: {
      en: 'A developer encrypts a 2 KB API token directly using kms:Encrypt with a KMS customer managed key and specifies an EncryptionContext of {"service":"billing","env":"prod"}. Later, another function calls kms:Decrypt on the ciphertext WITHOUT passing that exact EncryptionContext. What happens?',
      id: 'Seorang developer mengenkripsi API token 2 KB secara langsung memakai kms:Encrypt dengan customer managed key KMS dan menyertakan EncryptionContext {"service":"billing","env":"prod"}. Kemudian fungsi lain memanggil kms:Decrypt pada ciphertext TANPA menyertakan EncryptionContext yang persis sama. Apa yang terjadi?'
    },
    options: [
      { en: 'kms:Decrypt fails with InvalidCiphertextException because the exact same EncryptionContext (additional authenticated data) must be provided to decrypt.', id: 'kms:Decrypt gagal dengan InvalidCiphertextException karena EncryptionContext (additional authenticated data) yang persis sama wajib diberikan saat dekripsi.' },
      { en: 'kms:Decrypt succeeds because EncryptionContext is purely an optional log tag.', id: 'kms:Decrypt berhasil karena EncryptionContext hanyalah tag log opsional.' },
      { en: 'kms:Decrypt returns the plaintext masked with asterisks.', id: 'kms:Decrypt mengembalikan plaintext yang disamarkan dengan tanda bintang.' },
      { en: 'AWS KMS automatically rotates the key and retries decryption.', id: 'AWS KMS otomatis merotasi kunci dan mencoba dekripsi ulang.' }
    ],
    answer: 0,
    why: {
      en: 'In AWS KMS, EncryptionContext is cryptographically bound as Additional Authenticated Data (AAD). If kms:Decrypt does not supply the exact same key-value pairs (order-independent), decryption fails with InvalidCiphertextException.',
      id: 'Di AWS KMS, EncryptionContext terikat secara kriptografis sebagai Additional Authenticated Data (AAD). Jika kms:Decrypt tidak mengirim pasangan key-value yang sama persis, dekripsi gagal dengan InvalidCiphertextException.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'Although EncryptionContext appears in CloudTrail logs, it is cryptographically checked during Decrypt, not just a passive label.', id: 'Meski muncul di log CloudTrail, EncryptionContext benar-benar diverifikasi kriptografis saat dekripsi.' },
      { en: 'KMS does not return masked plaintext on context mismatch; it fails the call.', id: 'KMS tidak mengembalikan teks tersamar; panggilan langsung gagal.' },
      { en: 'Key rotation has nothing to do with an EncryptionContext mismatch.', id: 'Rotasi kunci tidak ada kaitannya dengan ketidakcocokan EncryptionContext.' }
    ],
    keywords: [
      ['EncryptionContext', 'Additional Authenticated Data (AAD) di KMS', 'Wajib sama persis saat Decrypt'],
      ['WITHOUT passing that exact EncryptionContext', 'dekripsi pasti gagal', 'InvalidCiphertextException']
    ],
    tip: {
      en: 'KMS EncryptionContext = Additional Authenticated Data (AAD): exact same key-value map MUST be passed to kms:Decrypt (also great for multi-tenant checks!).',
      id: 'KMS EncryptionContext = AAD: pasangan key-value yang sama persis WAJIB dikirim saat kms:Decrypt!'
    }
  },
  {
    id: 'dva-d2-26',
    domain: 2,
    task: '2.2',
    q: {
      en: 'A security policy requires that all data stored on Amazon EBS volumes, Amazon RDS instances, and Amazon DynamoDB tables be encrypted at rest using keys where the company controls key policies and audit logs in CloudTrail. Which AWS service provides this centralized key management?',
      id: 'Kebijakan keamanan mewajibkan semua data yang tersimpan di volume Amazon EBS, instance Amazon RDS, dan tabel Amazon DynamoDB dienkripsi at rest memakai kunci di mana perusahaan mengendalikan key policy serta jejak audit di CloudTrail. Layanan AWS mana yang menyediakan manajemen kunci terpusat ini?'
    },
    options: [
      { en: 'AWS WAF', id: 'AWS WAF' },
      { en: 'AWS Key Management Service (AWS KMS) with Customer Managed Keys (CMKs)', id: 'AWS Key Management Service (AWS KMS) dengan Customer Managed Keys (CMKs)' },
      { en: 'AWS Certificate Manager (ACM)', id: 'AWS Certificate Manager (ACM)' },
      { en: 'Amazon Cognito', id: 'Amazon Cognito' }
    ],
    answer: 1,
    why: {
      en: 'AWS KMS Customer Managed Keys integrate natively across EBS, RDS, DynamoDB, S3, SQS, and Lambda while giving the organization full control over Key Policies, rotation, and CloudTrail usage audit logs.',
      id: 'AWS KMS Customer Managed Keys terintegrasi native ke EBS, RDS, DynamoDB, S3, SQS, dan Lambda sekaligus memberi kendali penuh atas Key Policy, rotasi, dan audit pemakaian di CloudTrail.'
    },
    wrong: [
      { en: 'AWS WAF is a Layer 7 web firewall, not an encryption key management service.', id: 'AWS WAF adalah firewall web Layer 7, bukan layanan manajemen kunci enkripsi.' },
      { en: '', id: '' },
      { en: 'ACM manages TLS certificates for data in transit, not encryption at rest for EBS/RDS/DynamoDB.', id: 'ACM mengelola sertifikat TLS in transit, bukan enkripsi at rest EBS/RDS/DynamoDB.' },
      { en: 'Cognito handles user authentication and federation, not encryption at rest key management.', id: 'Cognito menangani autentikasi user, bukan manajemen kunci enkripsi at rest.' }
    ],
    keywords: [
      ['encrypted at rest', 'enkripsi EBS/RDS/DynamoDB di penyimpanan', 'AWS KMS'],
      ['controls key policies and audit logs in CloudTrail', 'kendali penuh kebijakan & audit kunci', 'KMS Customer Managed Keys (CMKs)']
    ],
    tip: {
      en: 'Control key policies, rotation, and CloudTrail audit for at-rest encryption → AWS KMS Customer Managed Keys.',
      id: 'Kontrol key policy, rotasi, dan audit CloudTrail untuk enkripsi at rest → AWS KMS Customer Managed Keys.'
    }
  },
  {
    id: 'dva-d2-27',
    domain: 2,
    task: '2.3',
    q: {
      en: 'An application connects to an Amazon Aurora PostgreSQL database and must store database credentials securely with built-in automatic password rotation every 30 days without downtime or manual scripting. Which AWS service should the developer choose?',
      id: 'Sebuah aplikasi terhubung ke database Amazon Aurora PostgreSQL dan harus menyimpan kredensial database dengan aman dilengkapi rotasi password otomatis bawaan setiap 30 hari tanpa downtime atau skrip manual. Layanan AWS mana yang harus dipilih developer?'
    },
    options: [
      { en: 'AWS Systems Manager Parameter Store (Standard String)', id: 'AWS Systems Manager Parameter Store (Standard String)' },
      { en: 'AWS Lambda environment variables in plain text', id: 'AWS Lambda environment variables dalam bentuk teks biasa' },
      { en: 'AWS Secrets Manager with automatic rotation enabled', id: 'AWS Secrets Manager dengan rotasi otomatis aktif' },
      { en: 'Amazon S3 with SSE-S3 encryption', id: 'Amazon S3 dengan enkripsi SSE-S3' }
    ],
    answer: 2,
    why: {
      en: 'AWS Secrets Manager provides native, built-in automatic credential rotation for Amazon Aurora, RDS, Redshift, and DocumentDB using managed Lambda rotation functions.',
      id: 'AWS Secrets Manager menyediakan rotasi kredensial otomatis bawaan secara native untuk Amazon Aurora, RDS, Redshift, dan DocumentDB memakai fungsi Lambda rotasi terkelola.'
    },
    wrong: [
      { en: 'SSM Parameter Store does not have native built-in automatic DB credential rotation (and Standard String is unencrypted).', id: 'SSM Parameter Store tidak memiliki rotasi otomatis bawaan untuk password DB (dan Standard String tidak terenkripsi).' },
      { en: 'Plain-text Lambda environment variables have no rotation and expose secrets in console/deployment configs.', id: 'Environment variables teks biasa tidak punya rotasi dan membocorkan password di konsol.' },
      { en: '', id: '' },
      { en: 'Amazon S3 does not provide automatic database password rotation.', id: 'Amazon S3 tidak menyediakan fitur rotasi password database otomatis.' }
    ],
    keywords: [
      ['Amazon Aurora PostgreSQL', 'integrasi rotasi DB native', 'AWS Secrets Manager'],
      ['built-in automatic password rotation every 30 days', 'rotasi rahasia otomatis bawaan', 'AWS Secrets Manager']
    ],
    tip: {
      en: 'Need automatic secret rotation (especially RDS/Aurora/Redshift) → AWS Secrets Manager. Low-cost config/secrets without built-in rotation → Parameter Store SecureString.',
      id: 'Butuh rotasi secret otomatis (terutama RDS/Aurora) → AWS Secrets Manager. Config/secret hemat tanpa rotasi bawaan → Parameter Store SecureString.'
    }
  },
  {
    id: 'dva-d2-28',
    domain: 2,
    task: '2.3',
    q: {
      en: 'A startup wants to store 40 hierarchical application configuration values (such as /prod/orders/timeout and encrypted API keys) encrypted with KMS at the LOWEST possible cost. Automatic credential rotation is NOT required. Which AWS service is the BEST choice?',
      id: 'Sebuah startup ingin menyimpan 40 nilai konfigurasi aplikasi hierarkis (seperti /prod/orders/timeout dan API key terenkripsi) yang dienkripsi KMS dengan biaya SERENDAH mungkin. Rotasi kredensial otomatis TIDAK dibutuhkan. Layanan AWS mana yang menjadi pilihan TERBAIK?'
    },
    options: [
      { en: 'AWS Secrets Manager for all 40 parameters', id: 'AWS Secrets Manager untuk seluruh 40 parameter' },
      { en: 'Amazon DynamoDB Global Tables', id: 'Amazon DynamoDB Global Tables' },
      { en: 'AWS CloudHSM dedicated cluster', id: 'Cluster dedicated AWS CloudHSM' },
      { en: 'AWS Systems Manager Parameter Store using SecureString parameters (with KMS)', id: 'AWS Systems Manager Parameter Store memakai parameter SecureString (dengan KMS)' }
    ],
    answer: 3,
    why: {
      en: 'SSM Parameter Store Standard tier supports hierarchical paths (/prod/orders/...) and KMS-encrypted SecureString parameters with no per-secret monthly fee, making it much cheaper than Secrets Manager when built-in rotation is unnecessary.',
      id: 'SSM Parameter Store Standard tier mendukung path hierarkis (/prod/orders/...) dan parameter SecureString terenkripsi KMS tanpa biaya bulanan per secret, jauh lebih hemat daripada Secrets Manager saat rotasi otomatis tidak diperlukan.'
    },
    wrong: [
      { en: 'Secrets Manager charges a monthly fee per secret, making it significantly more expensive for 40 simple config parameters without rotation.', id: 'Secrets Manager menarik biaya bulanan per secret sehingga jauh lebih mahal untuk 40 konfigurasi sederhana tanpa rotasi.' },
      { en: 'DynamoDB Global Tables add database management and replication cost where Parameter Store is purpose-built and free at standard tier.', id: 'DynamoDB Global Tables menambah biaya dan pengelolaan yang tidak perlu untuk konfigurasi aplikasi.' },
      { en: 'CloudHSM is an expensive dedicated hardware appliance, overkill for app config parameters.', id: 'CloudHSM adalah perangkat keras HSM mahal yang jauh berlebihan untuk parameter konfigurasi.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['hierarchical application configuration', 'path /prod/orders/timeout', 'SSM Parameter Store'],
      ['LOWEST possible cost', 'tanpa biaya bulanan per secret + tanpa rotasi otomatis', 'Parameter Store SecureString (KMS)']
    ],
    tip: {
      en: 'Hierarchical config + KMS SecureString + lowest cost + no rotation → SSM Parameter Store.',
      id: 'Config hierarkis + KMS SecureString + termurah + tanpa rotasi → SSM Parameter Store.'
    }
  },
  {
    id: 'dva-d2-29',
    domain: 2,
    task: '2.3',
    q: {
      en: 'A developer stores a third-party webhook secret in an AWS Lambda environment variable (total env vars well under 4 KB). By default AWS encrypts environment variables at rest, but the security team also requires that developers viewing the Lambda console cannot see the plaintext value before deployment or in configuration snapshots. What should the developer use?',
      id: 'Seorang developer menyimpan rahasia webhook pihak ketiga di environment variable AWS Lambda (total env vars jauh di bawah 4 KB). Secara default AWS mengenkripsi env vars at rest, tetapi tim keamanan juga mewajibkan agar orang yang melihat konsol Lambda tidak dapat melihat nilai plaintext-nya. Apa yang harus digunakan developer?'
    },
    options: [
      { en: 'Use Lambda KMS encryption helpers (encrypt the value client-side with a KMS CMK before storing it in the env var) and decrypt it in code via kms:Decrypt (cached globally).', id: 'Gunakan Lambda KMS encryption helpers (enkripsi nilai di sisi klien memakai KMS CMK sebelum disimpan di env var) lalu dekripsi di kode lewat kms:Decrypt (di-cache di scope global).' },
      { en: 'Switch the Lambda memory from 256 MB to 1,024 MB to hide environment variables.', id: 'Ubah memori Lambda dari 256 MB menjadi 1.024 MB untuk menyembunyikan environment variables.' },
      { en: 'Rename the environment variable to start with an underscore so Lambda masks it.', id: 'Ubah nama environment variable diawali garis bawah agar Lambda menyamarkannya.' },
      { en: 'Store the secret inside a public Lambda Layer.', id: 'Simpan rahasia tersebut di dalam Lambda Layer publik.' }
    ],
    answer: 0,
    why: {
      en: 'Lambda\'s KMS encryption helpers encrypt sensitive environment variable values before they are stored in function configuration so console viewers only see ciphertext, and the function decrypts them at runtime using kms:Decrypt.',
      id: 'KMS encryption helpers di Lambda mengenkripsi nilai env var sensitif sebelum disimpan di konfigurasi fungsi sehingga yang terlihat di konsol hanyalah ciphertext, lalu fungsi mendekripsinya saat runtime dengan kms:Decrypt.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'Memory settings have no effect on environment variable encryption or visibility.', id: 'Pengaturan memori tidak berpengaruh pada enkripsi atau visibilitas environment variables.' },
      { en: 'Prefixing an env var name with an underscore does not encrypt or mask it in Lambda.', id: 'Menambah garis bawah di nama env var tidak mengenkripsi atau menyamarkannya.' },
      { en: 'Placing a secret in a public Lambda Layer exposes it to everyone.', id: 'Menaruh rahasia di Lambda Layer publik justru membocorkannya ke publik.' }
    ],
    keywords: [
      ['Lambda environment variable', 'batas 4 KB total + lindungi nilai sensitif', 'KMS encryption helpers'],
      ['viewing the Lambda console cannot see the plaintext', 'enkripsi in-transit sebelum simpan + kms:Decrypt', 'KMS encryption helpers']
    ],
    tip: {
      en: 'Sensitive Lambda env vars (4 KB total max) → KMS encryption helpers (+ decrypt & cache in code) or Secrets Manager / Parameter Store.',
      id: 'Env var sensitif Lambda (total maks 4 KB) → KMS encryption helpers (+ dekripsi & cache di kode) atau Secrets Manager.'
    }
  },
  {
    id: 'dva-d2-30',
    domain: 2,
    task: '2.3',
    q: {
      en: 'A high-traffic Lambda function retrieves a database password from AWS Secrets Manager inside the handler on every single invocation, causing rising Secrets Manager API costs and occasional throttling during spikes. What is the BEST optimization?',
      id: 'Fungsi Lambda bertrafik tinggi mengambil password database dari AWS Secrets Manager di dalam handler pada setiap invokasi, menyebabkan biaya API Secrets Manager melonjak dan sesekali kena throttling saat trafik ramai. Apa optimasi TERBAIK?'
    },
    options: [
      { en: 'Hardcode the database password directly inside the Lambda source code.', id: 'Hardcode password database langsung di dalam kode sumber Lambda.' },
      { en: 'Cache the secret in memory outside the handler (or use the AWS Parameters and Secrets Lambda Extension) with a sensible TTL and refresh on auth error.', id: 'Cache secret di memori di luar handler (atau gunakan AWS Parameters and Secrets Lambda Extension) dengan TTL wajar dan muat ulang bila terjadi auth error.' },
      { en: 'Disable Secrets Manager encryption so API calls become faster.', id: 'Matikan enkripsi Secrets Manager agar panggilan API lebih cepat.' },
      { en: 'Increase Lambda /tmp storage to 10 GB.', id: 'Naikkan storage /tmp Lambda menjadi 10 GB.' }
    ],
    answer: 1,
    why: {
      en: 'Caching secrets across warm Lambda invocations—in global memory (with a TTL / cache refresh on DB auth failure) or via the AWS Parameters and Secrets Lambda Extension—drastically reduces Secrets Manager API calls, latency, and throttling.',
      id: 'Meng-cache secret lintas warm invocations—di memori global (dengan TTL & refresh jika auth gagal) atau memakai AWS Parameters and Secrets Lambda Extension—secara drastis menekan panggilan API, latensi, dan throttling.'
    },
    wrong: [
      { en: 'Hardcoding passwords violates basic security practices and breaks automatic rotation.', id: 'Hardcode password melanggar keamanan dasar dan merusak rotasi otomatis.' },
      { en: '', id: '' },
      { en: 'Secrets Manager always encrypts secrets with KMS; encryption cannot be turned off.', id: 'Secrets Manager selalu mengenkripsi rahasia dengan KMS dan tidak bisa dimatikan.' },
      { en: 'Raising /tmp size alone does not stop the handler from calling GetSecretValue on every invoke.', id: 'Membesarkan /tmp saja tidak menghentikan handler memanggil GetSecretValue di tiap invokasi.' }
    ],
    keywords: [
      ['inside the handler on every single invocation', 'panggilan GetSecretValue berulang boros & throttling', 'Cache di luar handler / Lambda Extension'],
      ['AWS Secrets Manager', 'hemat API call & latensi', 'AWS Parameters and Secrets Lambda Extension']
    ],
    tip: {
      en: 'Avoid Secrets Manager / Parameter Store throttling in Lambda → cache outside handler or use AWS Parameters and Secrets Lambda Extension.',
      id: 'Hindari throttling Secrets Manager / Parameter Store di Lambda → cache di luar handler atau pakai Parameters & Secrets Lambda Extension.'
    }
  },
  {
    id: 'dva-d2-31',
    domain: 2,
    task: '2.3',
    q: {
      en: 'A compliance review discovers that developers accidentally logged full customer credit card numbers and Social Security Numbers (PII) into Amazon CloudWatch Logs from a checkout microservice. What should the team do to prevent sensitive data from appearing in logs going forward?',
      id: 'Tinjauan kepatuhan menemukan bahwa developer tidak sengaja mencatat nomor kartu kredit lengkap dan data identitas (PII) pelanggan ke Amazon CloudWatch Logs dari microservice checkout. Apa yang harus dilakukan tim agar data sensitif tidak muncul di log ke depannya?'
    },
    options: [
      { en: 'Turn off all CloudWatch Logs for the checkout microservice completely.', id: 'Matikan seluruh CloudWatch Logs untuk microservice checkout secara total.' },
      { en: 'Move the raw logs into a public Amazon S3 bucket.', id: 'Pindahkan log mentah tersebut ke bucket Amazon S3 publik.' },
      { en: 'Sanitize and mask sensitive PII fields in application logging code before emitting logs, and enable CloudWatch Logs Data Protection policies as an extra guardrail to mask/audit PII.', id: 'Lakukan sanitasi dan masking field PII sensitif di kode logging aplikasi sebelum dikirim, lalu aktifkan kebijakan CloudWatch Logs Data Protection sebagai guardrail tambahan untuk menyamarkan/mengaudit PII.' },
      { en: 'Set the CloudWatch Log Group retention to Never Expire.', id: 'Setel retensi CloudWatch Log Group menjadi Never Expire.' }
    ],
    answer: 2,
    why: {
      en: 'Defense in depth: scrub/mask PII fields (credit card numbers, SSNs, tokens) in application code before logging, and add CloudWatch Logs Data Protection policies to detect and mask sensitive data automatically.',
      id: 'Pertahanan berlapis: sanitasi dan samarkan field PII di kode logging sebelum ditulis, lalu tambahkan CloudWatch Logs Data Protection policies untuk mendeteksi dan menyamarkan data sensitif otomatis.'
    },
    wrong: [
      { en: 'Disabling all logging blinds the team during outages and root cause analysis.', id: 'Mematikan seluruh logging membuat tim buta saat terjadi gangguan produksi.' },
      { en: 'Moving raw PII logs to a public S3 bucket causes a massive data breach.', id: 'Memindahkan log berisi PII ke bucket S3 publik menimbulkan kebocoran data parah.' },
      { en: '', id: '' },
      { en: 'Keeping PII logs forever increases compliance exposure instead of removing sensitive data.', id: 'Menyimpan log PII selamanya justru memperbesar risiko pelanggaran regulasi.' }
    ],
    keywords: [
      ['logged full customer credit card numbers and Social Security Numbers (PII)', 'kebocoran PII di log aplikasi', 'Sanitasi & masking di kode'],
      ['Amazon CloudWatch Logs', 'guardrail masking otomatis di CloudWatch', 'CloudWatch Logs Data Protection']
    ],
    tip: {
      en: 'PII leaking into logs → sanitize/mask in application code + CloudWatch Logs Data Protection.',
      id: 'PII bocor ke log → sanitasi/masking di kode aplikasi + CloudWatch Logs Data Protection.'
    }
  },
  {
    id: 'dva-d2-32',
    domain: 2,
    task: '2.3',
    q: {
      en: 'A multi-tenant SaaS platform stores records for hundreds of tenants inside one shared Amazon DynamoDB table (partition key = tenantId) and files inside one shared Amazon S3 bucket (prefix = <tenantId>/). How can backend microservices enforce strict tenant isolation at the IAM layer on every request?',
      id: 'Platform SaaS multi-tenant menyimpan record ratusan tenant di dalam satu tabel Amazon DynamoDB bersama (partition key = tenantId) dan file di satu bucket Amazon S3 bersama (prefix = <tenantId>/). Bagaimana microservice backend menegakkan isolasi tenant ketat di lapisan IAM pada setiap request?'
    },
    options: [
      { en: 'Grant the backend role s3:* and dynamodb:* on "*" and rely solely on developer code reviews.', id: 'Berikan role backend izin s3:* dan dynamodb:* pada "*" lalu andalkan code review developer saja.' },
      { en: 'Store all tenants\' data in one shared S3 object and filter lines in memory.', id: 'Simpan data semua tenant dalam satu objek S3 dan saring barisnya di memori.' },
      { en: 'Assign every tenant an AWS Root User login.', id: 'Berikan login AWS Root User kepada setiap tenant.' },
      { en: 'Extract the verified tenantId from the user\'s JWT and call STS AssumeRole with a dynamically generated inline session policy restricting dynamodb:LeadingKeys and S3 prefix to that tenantId (and optionally pass tenantId in KMS EncryptionContext).', id: 'Ekstrak tenantId terverifikasi dari JWT user lalu panggil STS AssumeRole dengan inline session policy dinamis yang membatasi dynamodb:LeadingKeys dan prefix S3 hanya ke tenantId tersebut (serta opsional sertakan tenantId di KMS EncryptionContext).' }
    ],
    answer: 3,
    why: {
      en: 'Passing a scoped inline session policy to STS AssumeRole dynamically narrows temporary credentials to only the authenticated tenant\'s DynamoDB LeadingKeys and S3 prefix—preventing accidental cross-tenant data leaks even if a bug exists in application code.',
      id: 'Mengirim inline session policy terbatasi saat STS AssumeRole mempersempit kredensial sementara secara dinamis hanya ke DynamoDB LeadingKeys dan prefix S3 milik tenant aktif—mencegah kebocoran antar-tenant meski ada bug kode.'
    },
    wrong: [
      { en: 'Wildcard "*" permissions allow any code bug to read or corrupt another tenant\'s data.', id: 'Izin wildcard "*" memungkinkan bug kecil di kode membaca atau merusak data tenant lain.' },
      { en: 'Mixing all tenants into a single S3 object eliminates IAM-level isolation completely.', id: 'Mencampur semua tenant dalam satu objek S3 menghapus isolasi level IAM sepenuhnya.' },
      { en: 'Tenants should never be given AWS root user access.', id: 'Tenant tidak pernah boleh diberi akses root user AWS.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['multi-tenant SaaS', 'isolasi data antar tenant di tabel/bucket bersama', 'STS AssumeRole inline session policy'],
      ['strict tenant isolation at the IAM layer', 'kunci LeadingKeys & S3 prefix per tenant', 'dynamodb:LeadingKeys + S3 prefix + KMS EncryptionContext']
    ],
    tip: {
      en: 'Multi-tenant pool isolation at IAM layer → STS AssumeRole + inline session policy scoping dynamodb:LeadingKeys, S3 prefix, and KMS EncryptionContext.',
      id: 'Isolasi multi-tenant di lapisan IAM → STS AssumeRole + inline session policy (dynamodb:LeadingKeys + prefix S3 + KMS EncryptionContext).'
    }
  },
  {
    id: 'dva-d2-33',
    domain: 2,
    task: '2.3',
    q: {
      en: 'A healthcare company stores both public marketing brochures and sensitive patient PHI/PII documents across dozens of Amazon S3 buckets and needs automated discovery and classification of buckets that unexpectedly contain PII or PHI. Which AWS service should they enable?',
      id: 'Sebuah perusahaan kesehatan menyimpan brosur pemasaran publik sekaligus dokumen PHI/PII pasien sensitif di puluhan bucket Amazon S3, dan membutuhkan penemuan serta klasifikasi otomatis terhadap bucket yang tak terduga berisi PII atau PHI. Layanan AWS mana yang harus mereka aktifkan?'
    },
    options: [
      { en: 'Amazon Macie', id: 'Amazon Macie' },
      { en: 'AWS CodeArtifact', id: 'AWS CodeArtifact' },
      { en: 'Amazon CloudFront', id: 'Amazon CloudFront' },
      { en: 'AWS AppConfig', id: 'AWS AppConfig' }
    ],
    answer: 0,
    why: {
      en: 'Amazon Macie uses machine learning and pattern matching to automatically discover, classify, and alert on sensitive data such as PII, PHI, and financial identifiers inside Amazon S3 buckets.',
      id: 'Amazon Macie memakai machine learning dan pencocokan pola untuk secara otomatis menemukan, mengklasifikasikan, dan memberi peringatan terkait data sensitif seperti PII/PHI di dalam bucket Amazon S3.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'AWS CodeArtifact is a managed package repository for software dependencies.', id: 'AWS CodeArtifact adalah repositori paket dependensi perangkat lunak.' },
      { en: 'CloudFront is a CDN and does not scan S3 buckets for PII/PHI classification.', id: 'CloudFront adalah CDN dan tidak memindai bucket S3 untuk klasifikasi PII/PHI.' },
      { en: 'AppConfig manages application feature flags and runtime configurations.', id: 'AppConfig mengelola feature flags dan konfigurasi runtime aplikasi.' }
    ],
    keywords: [
      ['PHI/PII documents across dozens of Amazon S3 buckets', 'deteksi otomatis PII/PHI di S3', 'Amazon Macie'],
      ['automated discovery and classification', 'klasifikasi data sensitif berbasis ML', 'Amazon Macie']
    ],
    tip: {
      en: 'Automatically discover & classify PII / PHI in Amazon S3 → Amazon Macie.',
      id: 'Temukan & klasifikasikan PII / PHI di Amazon S3 secara otomatis → Amazon Macie.'
    }
  },
  {
    id: 'dva-d2-34',
    domain: 2,
    task: '2.3',
    q: {
      en: 'A public REST API on Amazon API Gateway is being probed with SQL injection strings, cross-site scripting (XSS) payloads, and rapid HTTP request floods from abusive IP addresses. Which AWS service should the developer associate with the API Gateway stage to block these Layer 7 attacks with minimal code changes?',
      id: 'Sebuah REST API publik di Amazon API Gateway sedang diserang dengan string SQL injection, payload cross-site scripting (XSS), dan banjir request HTTP cepat dari alamat IP mencurigakan. Layanan AWS mana yang harus dihubungkan developer ke stage API Gateway untuk memblokir serangan Layer 7 ini dengan perubahan kode minimal?'
    },
    options: [
      { en: 'Amazon VPC Network ACLs', id: 'Amazon VPC Network ACLs' },
      { en: 'AWS WAF (with managed SQLi/XSS rule groups and rate-based rules)', id: 'AWS WAF (dengan managed SQLi/XSS rule groups dan rate-based rules)' },
      { en: 'AWS Secrets Manager', id: 'AWS Secrets Manager' },
      { en: 'AWS X-Ray Sampling Rules', id: 'AWS X-Ray Sampling Rules' }
    ],
    answer: 1,
    why: {
      en: 'AWS WAF integrates directly with API Gateway REST API stages (as well as CloudFront and ALB) to inspect Layer 7 HTTP payloads and block SQL injection, XSS, and high-rate IP floods using managed and rate-based rules.',
      id: 'AWS WAF terintegrasi langsung ke stage API Gateway REST API (juga CloudFront & ALB) untuk memeriksa payload HTTP Layer 7 serta memblokir SQL injection, XSS, dan banjir request IP lewat managed & rate-based rules.'
    },
    wrong: [
      { en: 'VPC NACLs operate at Layer 3/4 on VPC subnets and cannot inspect HTTP SQLi/XSS payloads on public API Gateway endpoints.', id: 'VPC NACL bekerja di Layer 3/4 pada subnet VPC dan tidak bisa memeriksa payload SQLi/XSS di API Gateway.' },
      { en: '', id: '' },
      { en: 'Secrets Manager stores credentials and does not filter web attacks.', id: 'Secrets Manager menyimpan rahasia dan tidak memfilter serangan web.' },
      { en: 'X-Ray sampling controls distributed tracing rates, not web attack blocking.', id: 'X-Ray sampling mengatur laju tracing, bukan memblokir serangan web.' }
    ],
    keywords: [
      ['SQL injection', 'serangan aplikasi web Layer 7', 'AWS WAF'],
      ['rapid HTTP request floods', 'aturan batas laju per IP', 'AWS WAF rate-based rules']
    ],
    tip: {
      en: 'Block SQLi, XSS, bots, or HTTP rate floods on API Gateway / CloudFront / ALB → AWS WAF (plus parameterized SQL in code!).',
      id: 'Blokir SQLi, XSS, bot, atau HTTP flood di API Gateway / CloudFront / ALB → AWS WAF (+ parameterized SQL di kode!).'
    }
  },
  {
    id: 'dva-d2-35',
    domain: 2,
    task: '2.3',
    q: {
      en: 'A customer support API returns user profile JSON objects fetched from DynamoDB. Support agents should see only the last four digits of a customer\'s phone number and must never receive the internal passwordHash field. What is the BEST defense-in-depth practice in application code?',
      id: 'API layanan pelanggan mengembalikan objek JSON profil pengguna dari DynamoDB. Agen support hanya boleh melihat empat digit terakhir nomor telepon pelanggan dan tidak pernah boleh menerima field internal passwordHash. Apa praktik defense-in-depth TERBAIK di dalam kode aplikasi?'
    },
    options: [
      { en: 'Return the entire DynamoDB item to the browser and hide passwordHash using CSS.', id: 'Kembalikan seluruh item DynamoDB ke browser lalu sembunyikan passwordHash memakai CSS.' },
      { en: 'Base64-encode passwordHash in the API response so agents cannot read it easily.', id: 'Enkode passwordHash dengan Base64 di respons API agar agen tidak mudah membacanya.' },
      { en: 'Use DynamoDB ProjectionExpression to fetch only needed attributes and apply explicit server-side DTO allowlisting and data masking (e.g., ***-***-1234) before serializing the HTTP response.', id: 'Gunakan DynamoDB ProjectionExpression untuk mengambil atribut yang diperlukan saja, lalu terapkan allowlist DTO dan data masking di sisi server (mis. ***-***-1234) sebelum serialisasi respons HTTP.' },
      { en: 'Store passwordHash in Lambda environment variables instead of DynamoDB.', id: 'Simpan passwordHash di environment variables Lambda alih-alih di DynamoDB.' }
    ],
    answer: 2,
    why: {
      en: 'Combining ProjectionExpression (never fetching unnecessary sensitive attributes) with explicit server-side allowlist serialization and masking guarantees sensitive fields never leave the backend.',
      id: 'Memadukan ProjectionExpression (tidak mengambil atribut sensitif yang tak perlu) dengan allowlist DTO dan masking di sisi server memastikan data sensitif tidak pernah keluar dari backend.'
    },
    wrong: [
      { en: 'Hiding fields in CSS still exposes the full secret in browser developer tools and network traffic.', id: 'Menyembunyikan di CSS tetap membocorkan data penuh di network tab browser.' },
      { en: 'Base64 is trivially reversible and exposes passwordHash to any client.', id: 'Base64 mudah sekali di-decode kembali oleh siapa saja.' },
      { en: '', id: '' },
      { en: 'Lambda environment variables (4 KB max) are for service configuration, not per-user database records.', id: 'Environment variables Lambda (maks 4 KB) untuk konfigurasi layanan, bukan menyimpan record jutaan user.' }
    ],
    keywords: [
      ['last four digits', 'penyamaran data sensitif di respons API', 'Server-side data masking'],
      ['never receive the internal passwordHash', 'hindari kirim atribut sensitif keluar backend', 'ProjectionExpression + server-side DTO allowlist']
    ],
    tip: {
      en: 'Never strip/mask sensitive data on the client—always project only needed fields and mask/sanitize on the server.',
      id: 'Jangan pernah menyaring/masking data sensitif di sisi klien—selalu lakukan ProjectionExpression & masking di sisi server.'
    }
  },
  {
    id: 'dva-d2-36',
    domain: 2,
    task: '2.3',
    q: {
      en: 'A developer is building an AWS Lambda function that needs 12 KB of structured JSON configuration and several sensitive API tokens. Attempting to put all of it into Lambda environment variables fails. Why did it fail and what is the recommended alternative?',
      id: 'Seorang developer membangun fungsi AWS Lambda yang membutuhkan 12 KB konfigurasi JSON terstruktur dan beberapa API token sensitif. Memasukkan semuanya ke dalam environment variables Lambda gagal. Mengapa gagal dan apa alternatif yang direkomendasikan?'
    },
    options: [
      { en: 'Lambda environment variables cannot contain JSON characters.', id: 'Environment variables Lambda tidak boleh berisi karakter JSON.' },
      { en: 'Lambda environment variables are only allowed when the function is inside a VPC.', id: 'Environment variables Lambda hanya diizinkan bila fungsi berada di dalam VPC.' },
      { en: 'Lambda allows at most 3 environment variable keys.', id: 'Lambda hanya mengizinkan maksimal 3 key environment variable.' },
      { en: 'Lambda environment variables have a hard total size limit of 4 KB; move the configuration and secrets to AWS AppConfig, SSM Parameter Store (SecureString), or AWS Secrets Manager and cache them in memory.', id: 'Environment variables Lambda punya batas ukuran total 4 KB; pindahkan konfigurasi dan rahasia ke AWS AppConfig, SSM Parameter Store (SecureString), atau AWS Secrets Manager lalu cache di memori.' }
    ],
    answer: 3,
    why: {
      en: 'AWS Lambda enforces a 4 KB aggregate size limit across all environment variables of a function. Larger configuration and secrets belong in AWS AppConfig, SSM Parameter Store (SecureString), or AWS Secrets Manager.',
      id: 'AWS Lambda membatasi total ukuran seluruh environment variables sebesar 4 KB. Konfigurasi dan rahasia yang lebih besar harus disimpan di AWS AppConfig, SSM Parameter Store (SecureString), atau AWS Secrets Manager.'
    },
    wrong: [
      { en: 'Stringified JSON is allowed in env vars as long as the total size stays within 4 KB.', id: 'JSON dalam bentuk string boleh disimpan di env vars selama totalnya tidak lewat 4 KB.' },
      { en: 'Lambda environment variables work both inside and outside a VPC.', id: 'Environment variables Lambda bekerja baik di dalam maupun di luar VPC.' },
      { en: 'There is no 3-key limit; the constraint is the 4 KB combined size limit.', id: 'Tidak ada batas 3 key; batasnya adalah ukuran gabungan 4 KB.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['12 KB of structured JSON configuration', 'melebihi batas total env vars Lambda (4 KB)', 'AppConfig / Parameter Store / Secrets Manager'],
      ['Lambda environment variables fails', 'batas keras 4 KB total', 'Pindahkan ke Secrets Manager / Parameter Store / AppConfig']
    ],
    tip: {
      en: 'Lambda env vars max = 4 KB total. Larger config or secrets → AppConfig, Parameter Store SecureString, or Secrets Manager.',
      id: 'Maks env vars Lambda = 4 KB total. Lebih besar → AppConfig, Parameter Store SecureString, atau Secrets Manager.'
    }
  },
  // ===================== DOMAIN 3: Deployment (32 questions) =====================
  {
    id: 'dva-d3-01',
    domain: 3,
    task: '3.1',
    q: {
      en: 'A product team wants to roll out a new checkout UI using feature flags that can be toggled gradually (10% over 10 minutes) without redeploying application code, validate every config update against a JSON Schema before release, and roll back automatically if a CloudWatch Alarm fires. Which AWS service should they use?',
      id: 'Sebuah tim produk ingin meluncurkan UI checkout baru memakai feature flags yang dapat diaktifkan bertahap (10% selama 10 menit) tanpa redeploy kode aplikasi, memvalidasi tiap pembaruan konfigurasi terhadap JSON Schema sebelum rilis, dan otomatis rollback jika CloudWatch Alarm menyala. Layanan AWS mana yang harus mereka gunakan?'
    },
    options: [
      { en: 'AWS AppConfig', id: 'AWS AppConfig' },
      { en: 'AWS CodeArtifact', id: 'AWS CodeArtifact' },
      { en: 'Amazon S3 Static Website Hosting', id: 'Amazon S3 Static Website Hosting' },
      { en: 'AWS CloudFormation StackSets', id: 'AWS CloudFormation StackSets' }
    ],
    answer: 0,
    why: {
      en: 'AWS AppConfig is purpose-built for feature flags and dynamic runtime configurations without redeploying code, supporting JSON Schema / Lambda validators, gradual deployment strategies, and automatic rollback triggered by CloudWatch Alarms.',
      id: 'AWS AppConfig dirancang khusus untuk feature flags dan konfigurasi runtime dinamis tanpa redeploy kode, mendukung validator JSON Schema / Lambda, strategi deploy bertahap, serta rollback otomatis jika CloudWatch Alarm menyala.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'CodeArtifact is a package repository for build dependencies (npm, PyPI, Maven), not dynamic runtime feature flags.', id: 'CodeArtifact adalah repositori paket dependensi build (npm, PyPI, Maven), bukan feature flags runtime.' },
      { en: 'S3 static hosting does not provide JSON Schema validators, gradual config rollout strategies, or alarm-triggered rollbacks.', id: 'S3 tidak menyediakan validator JSON Schema, strategi rilis konfigurasi bertahap, maupun rollback berbasis alarm.' },
      { en: 'CloudFormation StackSets deploy infrastructure templates across accounts/Regions, not runtime feature flags without redeployment.', id: 'CloudFormation StackSets men-deploy infrastruktur lintas akun/Region, bukan feature flags runtime.' }
    ],
    keywords: [
      ['feature flags', 'konfigurasi dinamis tanpa redeploy kode', 'AWS AppConfig'],
      ['validate every config update against a JSON Schema', 'AppConfig Validators + rollback on CloudWatch Alarm', 'AWS AppConfig']
    ],
    tip: {
      en: 'Feature flags + JSON Schema/Lambda validators + gradual rollout + CloudWatch alarm rollback without code deploy → AWS AppConfig.',
      id: 'Feature flags + validator + rilis bertahap + rollback otomatis alarm tanpa deploy kode → AWS AppConfig.'
    }
  },
  {
    id: 'dva-d3-02',
    domain: 3,
    task: '3.1',
    q: {
      en: 'Several Node.js and Python microservices depend on shared internal packages as well as public npm and PyPI libraries. Builds occasionally fail when public registries have outages, and security wants all internal packages hosted privately in AWS with IAM access control. Which service should the team adopt?',
      id: 'Beberapa microservice Node.js dan Python bergantung pada paket internal bersama sekaligus pustaka publik npm dan PyPI. Build sesekali gagal saat registri publik mengalami gangguan, dan tim keamanan ingin semua paket internal di-host privat di AWS dengan kontrol akses IAM. Layanan mana yang harus diadopsi tim?'
    },
    options: [
      { en: 'Amazon ECR', id: 'Amazon ECR' },
      { en: 'AWS CodeArtifact', id: 'AWS CodeArtifact' },
      { en: 'AWS Secrets Manager', id: 'AWS Secrets Manager' },
      { en: 'Amazon EFS', id: 'Amazon EFS' }
    ],
    answer: 1,
    why: {
      en: 'AWS CodeArtifact is a fully managed private artifact repository for npm, PyPI, Maven, NuGet, and more; it caches packages from external public registries and secures internal libraries with IAM policies.',
      id: 'AWS CodeArtifact adalah repositori artefak privat terkelola untuk npm, PyPI, Maven, NuGet, dll.; ia bisa meng-cache paket dari registri publik sekaligus mengamankan paket internal dengan IAM.'
    },
    wrong: [
      { en: 'Amazon ECR stores Docker/OCI container images, not npm or PyPI language package registries.', id: 'Amazon ECR menyimpan container image Docker/OCI, bukan paket npm atau PyPI.' },
      { en: '', id: '' },
      { en: 'Secrets Manager stores credentials and tokens, not software package libraries.', id: 'Secrets Manager menyimpan kredensial, bukan pustaka paket kode.' },
      { en: 'EFS is an NFS file system and does not implement npm/PyPI package manager protocols or upstream caching.', id: 'EFS adalah file system NFS dan bukan repositori paket npm/PyPI.' }
    ],
    keywords: [
      ['shared internal packages as well as public npm and PyPI libraries', 'repositori paket dependensi privat & upstream cache', 'AWS CodeArtifact'],
      ['hosted privately in AWS with IAM access control', 'manajemen dependensi terkelola', 'AWS CodeArtifact']
    ],
    tip: {
      en: 'Managed private npm / PyPI / Maven / NuGet artifact repository → AWS CodeArtifact.',
      id: 'Repositori paket privat terkelola untuk npm / PyPI / Maven / NuGet → AWS CodeArtifact.'
    }
  },
  {
    id: 'dva-d3-03',
    domain: 3,
    task: '3.1',
    q: {
      en: 'A developer is deploying a web app to AWS Elastic Beanstalk and wants to automatically install an extra Linux package and customize an environment setting every time new EC2 instances launch, packaged right inside the application source bundle. Where should these configuration files be placed?',
      id: 'Seorang developer men-deploy aplikasi web ke AWS Elastic Beanstalk dan ingin secara otomatis memasang paket Linux tambahan serta menyesuaikan konfigurasi environment setiap kali instance EC2 baru diluncurkan, dikemas langsung di dalam source bundle aplikasi. Di mana file konfigurasi ini harus diletakkan?'
    },
    options: [
      { en: 'Inside a buildspec.yml file in the /tmp directory of the instance', id: 'Di dalam file buildspec.yml pada direktori /tmp instance' },
      { en: 'Inside an appspec.yml file in Amazon S3', id: 'Di dalam file appspec.yml di Amazon S3' },
      { en: 'Inside a .ebextensions/ directory at the root of the application source bundle as YAML/JSON .config files', id: 'Di dalam direktori .ebextensions/ di root source bundle aplikasi sebagai file .config berformat YAML/JSON' },
      { en: 'Inside Lambda environment variables', id: 'Di dalam environment variables Lambda' }
    ],
    answer: 2,
    why: {
      en: 'Elastic Beanstalk automatically reads YAML/JSON .config files located in the .ebextensions/ folder at the root of the source bundle to install packages, run setup commands, and customize AWS resources.',
      id: 'Elastic Beanstalk secara otomatis membaca file .config (YAML/JSON) di dalam folder .ebextensions/ di root source bundle aplikasi untuk memasang paket, perintah setup, dan konfigurasi resource.'
    },
    wrong: [
      { en: 'buildspec.yml is used by AWS CodeBuild, not Elastic Beanstalk instance customization.', id: 'buildspec.yml dipakai oleh AWS CodeBuild, bukan kustomisasi instance Elastic Beanstalk.' },
      { en: 'appspec.yml is used by AWS CodeDeploy, not Elastic Beanstalk.', id: 'appspec.yml dipakai oleh AWS CodeDeploy, bukan Elastic Beanstalk.' },
      { en: '', id: '' },
      { en: 'Lambda environment variables are unrelated to Elastic Beanstalk EC2 bundles.', id: 'Environment variables Lambda tidak berkaitan dengan bundle Elastic Beanstalk.' }
    ],
    keywords: [
      ['AWS Elastic Beanstalk', 'kustomisasi paket & environment di bundle aplikasi', '.ebextensions/*.config'],
      ['inside the application source bundle', 'struktur direktori standar Beanstalk', '.ebextensions/']
    ],
    tip: {
      en: 'Customize Elastic Beanstalk packages/resources in the source bundle → .ebextensions/*.config at repo root.',
      id: 'Kustomisasi paket/resource di source bundle Elastic Beanstalk → .ebextensions/*.config di root bundle.'
    }
  },
  {
    id: 'dva-d3-04',
    domain: 3,
    task: '3.1',
    q: {
      en: 'A team hosts its application source code in a Git repository (such as GitHub) and wants every push to the main branch to automatically trigger an AWS CodePipeline workflow without storing long-lived personal access tokens in CodePipeline. How should they connect the repository?',
      id: 'Sebuah tim menyimpan kode sumber aplikasinya di repositori Git (seperti GitHub) dan ingin setiap push ke branch main otomatis memicu workflow AWS CodePipeline tanpa menyimpan personal access token permanen di CodePipeline. Bagaimana mereka harus menghubungkan repositori tersebut?'
    },
    options: [
      { en: 'Embed a GitHub personal access token in plaintext inside buildspec.yml.', id: 'Tanam personal access token GitHub dalam teks biasa di dalam buildspec.yml.' },
      { en: 'Upload a .zip snapshot manually to Amazon S3 after every commit.', id: 'Unggah snapshot .zip secara manual ke Amazon S3 setelah setiap commit.' },
      { en: 'Run a cron job on EC2 to clone the Git repository every minute.', id: 'Jalankan cron job di EC2 untuk melakukan clone repositori Git setiap menit.' },
      { en: 'Configure an AWS CodeConnections connection to the Git repository (e.g., GitHub) as the CodePipeline Source action.', id: 'Konfigurasikan koneksi AWS CodeConnections ke repositori Git (mis. GitHub) sebagai Source action di CodePipeline.' }
    ],
    answer: 3,
    why: {
      en: 'AWS CodeConnections securely links external Git repositories (such as GitHub, GitLab, or Bitbucket) to CodePipeline and CodeBuild using OAuth/app authorization without static personal access tokens, triggering pipelines automatically on commits.',
      id: 'AWS CodeConnections menghubungkan repositori Git eksternal (seperti GitHub, GitLab, Bitbucket) secara aman ke CodePipeline dan CodeBuild tanpa personal access token statis, dan memicu pipeline otomatis saat push.'
    },
    wrong: [
      { en: 'Committing personal access tokens in plaintext inside buildspec.yml leaks repository credentials.', id: 'Menyimpan personal access token di buildspec.yml membocorkan kredensial repositori.' },
      { en: 'Manually uploading .zip files to S3 breaks automated commit-triggered CI/CD.', id: 'Mengunggah .zip manual ke S3 merusak otomasi CI/CD berbasis commit.' },
      { en: 'Polling with a cron job on EC2 adds unnecessary infrastructure and latency.', id: 'Polling cron di EC2 menambah server tak perlu dan latensi.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['Git repository (such as GitHub)', 'hubungkan repo Git ke CodePipeline', 'AWS CodeConnections'],
      ['without storing long-lived personal access tokens', 'integrasi aman berbasis koneksi terkelola', 'AWS CodeConnections']
    ],
    tip: {
      en: 'Connect external Git repositories (e.g., GitHub/GitLab/Bitbucket) to CodePipeline/CodeBuild → AWS CodeConnections.',
      id: 'Hubungkan repositori Git (mis. GitHub/GitLab/Bitbucket) ke CodePipeline/CodeBuild → AWS CodeConnections.'
    }
  },
  {
    id: 'dva-d3-05',
    domain: 3,
    task: '3.1',
    q: {
      en: 'A developer containerizes a Python API for Amazon ECS on AWS Fargate. During load testing, the container is repeatedly killed with Exit Code 137 (OutOfMemoryError) because it peaks at 1.4 GB RAM while currently assigned 512 MB. Where must the developer adjust the CPU and memory requirements?',
      id: 'Seorang developer mengemas API Python dalam container untuk Amazon ECS di AWS Fargate. Saat load testing, container berulang kali dihentikan dengan Exit Code 137 (OutOfMemoryError) karena puncak RAM-nya 1,4 GB sementara saat ini hanya diberi 512 MB. Di mana developer harus menyesuaikan kebutuhan CPU dan memori?'
    },
    options: [
      { en: 'Update the task-level cpu and memory values in the Amazon ECS Task Definition (e.g., 2 GB memory with a valid Fargate CPU combination) and register a new revision.', id: 'Perbarui nilai cpu dan memory level task pada Amazon ECS Task Definition (mis. memori 2 GB dengan kombinasi CPU Fargate yang valid) lalu daftarkan revisi baru.' },
      { en: 'Edit the Dockerfile to allocate 2 GB of RAM at build time.', id: 'Edit Dockerfile untuk mengalokasikan RAM 2 GB pada saat build.' },
      { en: 'Increase the Amazon ECR repository storage quota.', id: 'Naikkan kuota penyimpanan repositori Amazon ECR.' },
      { en: 'Change the API Gateway integration timeout.', id: 'Ubah integration timeout Amazon API Gateway.' }
    ],
    answer: 0,
    why: {
      en: 'In Amazon ECS on Fargate, compute resources are defined by the cpu and memory fields in the ECS Task Definition. Registering a new task definition revision with sufficient memory (e.g., 2,048 MiB) and updating the service resolves OOM kills.',
      id: 'Pada Amazon ECS di Fargate, alokasi komputasi diatur di field cpu dan memory dalam ECS Task Definition. Mendaftarkan revisi baru dengan memori cukup (mis. 2.048 MiB) lalu update service menyelesaikan error OOM.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'A Dockerfile builds the container image filesystem and cannot control Fargate runtime RAM allocation.', id: 'Dockerfile hanya membangun image dan tidak mengatur alokasi RAM runtime Fargate.' },
      { en: 'ECR stores container images and does not control runtime memory in ECS.', id: 'ECR hanya menyimpan image container, bukan memori runtime di ECS.' },
      { en: 'API Gateway timeout does not resolve an ECS container OutOfMemoryError.', id: 'Timeout API Gateway tidak memperbaiki OutOfMemoryError pada container ECS.' }
    ],
    keywords: [
      ['Amazon ECS on AWS Fargate', 'atur resource CPU & RAM container', 'ECS Task Definition'],
      ['OutOfMemoryError', 'naikkan alokasi memory & cpu valid', 'Revisi baru ECS Task Definition']
    ],
    tip: {
      en: 'Container CPU/memory limits on ECS/Fargate → configured in the ECS Task Definition.',
      id: 'Batas CPU/memori container di ECS/Fargate → diatur pada ECS Task Definition.'
    }
  },
  {
    id: 'dva-d3-06',
    domain: 3,
    task: '3.1',
    q: {
      en: 'A developer sets up an AWS CodeBuild project and an AWS CodeDeploy application for an EC2 deployment pipeline. Where should buildspec.yml and appspec.yml live by default inside the repository/artifact structure so both services locate them automatically?',
      id: 'Seorang developer menyiapkan proyek AWS CodeBuild dan aplikasi AWS CodeDeploy untuk pipeline deployment EC2. Di mana file buildspec.yml dan appspec.yml harus diletakkan secara default di dalam struktur repositori/artefak agar kedua layanan otomatis menemukannya?'
    },
    options: [
      { en: 'Both files must be stored inside /etc/aws/ on the developer\'s laptop.', id: 'Kedua file harus disimpan di dalam /etc/aws/ di laptop developer.' },
      { en: 'Place buildspec.yml at the root of the source repository for CodeBuild, and include appspec.yml at the root of the deployment artifact bundle packaged for CodeDeploy.', id: 'Letakkan buildspec.yml di root repositori sumber untuk CodeBuild, dan sertakan appspec.yml di root bundel artefak deployment yang dikemas untuk CodeDeploy.' },
      { en: 'Combine both into a single .ebextensions/pipeline.config file.', id: 'Gabungkan keduanya ke dalam satu file .ebextensions/pipeline.config.' },
      { en: 'Store both as Lambda environment variables.', id: 'Simpan keduanya sebagai environment variables Lambda.' }
    ],
    answer: 1,
    why: {
      en: 'By default, CodeBuild looks for buildspec.yml in the root of the source repo, and CodeDeploy expects appspec.yml (or appspec.json for Lambda/ECS) at the root of the deployment revision bundle.',
      id: 'Secara default, CodeBuild mencari buildspec.yml di root source repo, dan CodeDeploy mencari appspec.yml (atau appspec.json untuk Lambda/ECS) di root bundel artefak deployment.'
    },
    wrong: [
      { en: 'Local laptop directories are not accessible to cloud CI/CD services.', id: 'Direktori lokal laptop tidak bisa dibaca layanan CI/CD di cloud.' },
      { en: '', id: '' },
      { en: '.ebextensions is for Elastic Beanstalk, not CodeBuild or CodeDeploy.', id: '.ebextensions khusus untuk Elastic Beanstalk, bukan CodeBuild atau CodeDeploy.' },
      { en: 'Build and deployment specifications belong in source control/artifacts, not Lambda environment variables.', id: 'File buildspec dan appspec berada di source repo/artefak, bukan environment variables Lambda.' }
    ],
    keywords: [
      ['buildspec.yml and appspec.yml', 'posisi standar file konfigurasi CI/CD AWS', 'Root source repo (buildspec) & root deployment bundle (appspec)'],
      ['locate them automatically', 'konvensi default CodeBuild & CodeDeploy', 'Root directory']
    ],
    tip: {
      en: 'Default locations: buildspec.yml → root of source repo; appspec.yml → root of CodeDeploy artifact; .ebextensions/ → root of Beanstalk bundle.',
      id: 'Lokasi default: buildspec.yml → root repo; appspec.yml → root artefak CodeDeploy; .ebextensions/ → root bundle Beanstalk.'
    }
  },
  {
    id: 'dva-d3-07',
    domain: 3,
    task: '3.1',
    q: {
      en: 'A security team requires that container images pushed for production releases in Amazon ECR cannot be accidentally overwritten by reusing the same tag (such as v2.1.0), and that every pushed image is checked for OS vulnerabilities. Which ECR settings should the developer enable?',
      id: 'Tim keamanan mewajibkan agar container image yang di-push untuk rilis produksi di Amazon ECR tidak bisa tertimpa secara tidak sengaja saat tag yang sama (seperti v2.1.0) dipakai ulang, serta setiap image yang di-push diperiksa kerentanan OS-nya. Pengaturan ECR mana yang harus diaktifkan developer?'
    },
    options: [
      { en: 'Switch ECR to public repositories so anyone can verify image hashes.', id: 'Ubah ECR menjadi repositori publik agar siapa saja bisa mengecek hash image.' },
      { en: 'Disable image tagging completely and push untagged layers only.', id: 'Matikan penandaan tag image sepenuhnya dan hanya push layer tanpa tag.' },
      { en: 'Enable Immutable Image Tags on the ECR repository and turn on ECR image scanning (scan on push / Amazon Inspector integration).', id: 'Aktifkan Immutable Image Tags pada repositori ECR dan nyalakan pemindaian image ECR (scan on push / integrasi Amazon Inspector).' },
      { en: 'Move container images from ECR into DynamoDB items.', id: 'Pindahkan container image dari ECR ke dalam item DynamoDB.' }
    ],
    answer: 2,
    why: {
      en: 'ECR Immutable Image Tags block overwriting any existing tag (like v2.1.0), guaranteeing repeatable builds/rollbacks, while ECR image scanning detects known CVEs automatically when images are pushed.',
      id: 'ECR Immutable Image Tags memblokir penimpaan tag yang sudah ada (seperti v2.1.0) sehingga rilis & rollback konsisten, sementara ECR image scanning otomatis memeriksa CVE saat image di-push.'
    },
    wrong: [
      { en: 'Making private production images public exposes proprietary application code.', id: 'Membuat image produksi menjadi publik membocorkan kode aplikasi perusahaan.' },
      { en: 'Untagged images make release tracking harder rather than enforcing immutable release tags.', id: 'Image tanpa tag menyulitkan pelacakan versi rilis.' },
      { en: '', id: '' },
      { en: 'DynamoDB has a 400 KB item limit and cannot act as a Docker registry.', id: 'DynamoDB dibatasi 400 KB per item dan bukan Docker registry.' }
    ],
    keywords: [
      ['cannot be accidentally overwritten by reusing the same tag', 'kunci tag rilis container di ECR', 'Immutable Image Tags'],
      ['checked for OS vulnerabilities', 'scan CVE otomatis saat push', 'ECR image scanning']
    ],
    tip: {
      en: 'Prevent overwriting release container tags in ECR → Immutable Image Tags + image scanning.',
      id: 'Cegah penimpaan tag container rilis di ECR → Immutable Image Tags + image scanning.'
    }
  },
  {
    id: 'dva-d3-08',
    domain: 3,
    task: '3.2',
    q: {
      en: 'A developer is iterating on a serverless app defined with AWS SAM (API Gateway + Lambda) and wants to run and step-debug both a single Lambda event and local HTTP endpoints on their laptop before deploying to AWS. Which AWS SAM CLI commands should they use?',
      id: 'Seorang developer sedang mengembangkan aplikasi serverless dengan AWS SAM (API Gateway + Lambda) dan ingin menjalankan serta men-debug baik satu event Lambda maupun endpoint HTTP lokal di laptopnya sebelum deploy ke AWS. Perintah AWS SAM CLI mana yang harus mereka pakai?'
    },
    options: [
      { en: 'sam deploy --guided and sam delete', id: 'sam deploy --guided dan sam delete' },
      { en: 'cdk bootstrap and cdk synth', id: 'cdk bootstrap dan cdk synth' },
      { en: 'aws cloudformation create-change-set and execute-change-set', id: 'aws cloudformation create-change-set dan execute-change-set' },
      { en: 'sam build followed by sam local invoke (for single events) and sam local start-api (for a local HTTP API server)', id: 'sam build dilanjutkan dengan sam local invoke (untuk satu event) dan sam local start-api (untuk server HTTP API lokal)' }
    ],
    answer: 3,
    why: {
      en: 'AWS SAM CLI uses Docker locally: sam build compiles dependencies, sam local invoke executes one Lambda function with a test event payload, and sam local start-api spins up a local HTTP endpoint mirroring API Gateway.',
      id: 'AWS SAM CLI memanfaatkan Docker lokal: sam build mengompilasi dependensi, sam local invoke menjalankan satu fungsi Lambda dengan payload event, dan sam local start-api menyalakan server HTTP lokal mirip API Gateway.'
    },
    wrong: [
      { en: 'sam deploy deploys to AWS in the cloud rather than running locally on the developer\'s laptop.', id: 'sam deploy men-deploy ke cloud AWS, bukan menjalankan lokal di laptop.' },
      { en: 'cdk bootstrap and cdk synth are AWS CDK commands, not SAM local test runners.', id: 'cdk bootstrap dan cdk synth adalah perintah AWS CDK, bukan runner tes lokal SAM.' },
      { en: 'CloudFormation Change Sets preview cloud stack updates and do not execute Lambda locally.', id: 'CloudFormation Change Sets meninjau perubahan stack di cloud, tidak menjalankan Lambda lokal.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['single Lambda event and local HTTP endpoints on their laptop', 'uji lokal Lambda & API Gateway dengan SAM', 'sam local invoke & sam local start-api'],
      ['AWS SAM', 'siklus build & tes lokal', 'sam build → sam local invoke / sam local start-api']
    ],
    tip: {
      en: 'SAM CLI cheatsheet: sam build → sam local invoke / sam local start-api → sam sync (fast dev cloud) → sam deploy.',
      id: 'Ringkasan SAM CLI: sam build → sam local invoke / sam local start-api → sam sync (dev cepat) → sam deploy.'
    }
  },
  {
    id: 'dva-d3-09',
    domain: 3,
    task: '3.2',
    q: {
      en: 'A frontend team needs to start integration testing against a new Amazon API Gateway REST API immediately, even though the backend Lambda team has not finished implementing the business logic yet. Which API Gateway feature lets the API return static JSON responses directly from API Gateway with zero backend compute?',
      id: 'Tim frontend perlu segera memulai integration testing terhadap Amazon API Gateway REST API baru meskipun tim backend Lambda belum selesai menulis logika bisnisnya. Fitur API Gateway mana yang memungkinkan API mengembalikan respons JSON statis langsung dari API Gateway tanpa compute backend?'
    },
    options: [
      { en: 'API Gateway Mock Integration', id: 'API Gateway Mock Integration' },
      { en: 'API Gateway Canary Release', id: 'API Gateway Canary Release' },
      { en: 'API Gateway VPC Link', id: 'API Gateway VPC Link' },
      { en: 'API Gateway Usage Plans', id: 'API Gateway Usage Plans' }
    ],
    answer: 0,
    why: {
      en: 'API Gateway Mock Integration returns static/templated JSON responses directly from API Gateway without invoking any Lambda or HTTP backend—ideal for parallel frontend development and integration tests.',
      id: 'API Gateway Mock Integration langsung mengembalikan respons JSON statis/template dari API Gateway tanpa memanggil Lambda atau backend HTTP—ideal untuk pengembangan frontend paralel dan tes integrasi.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'Canary releases split live traffic between two deployed stage versions rather than returning stubbed mock responses.', id: 'Canary release membagi trafik antar versi stage, bukan mengembalikan respons mock statis.' },
      { en: 'VPC Link connects API Gateway to private VPC resources like an NLB/ALB.', id: 'VPC Link menghubungkan API Gateway ke resource privat VPC seperti NLB/ALB.' },
      { en: 'Usage Plans control throttling and quotas per API key.', id: 'Usage Plans mengatur throttling dan kuota per API key.' }
    ],
    keywords: [
      ['backend Lambda team has not finished implementing', 'butuh respons dummy/stub sementara', 'API Gateway Mock Integration'],
      ['return static JSON responses directly from API Gateway', 'tanpa compute backend', 'Mock Integration']
    ],
    tip: {
      en: 'Return stub API responses before the backend exists → API Gateway Mock Integration.',
      id: 'Kembalikan respons API dummy sebelum backend jadi → API Gateway Mock Integration.'
    }
  },
  {
    id: 'dva-d3-10',
    domain: 3,
    task: '3.2',
    q: {
      en: 'A developer is modifying an existing AWS CloudFormation template for a staging environment that contains an Amazon RDS database and DynamoDB tables. Before applying the update, the developer wants to preview whether any database resource will be replaced or deleted. Which feature should they use?',
      id: 'Seorang developer memodifikasi template AWS CloudFormation yang sudah ada untuk environment staging yang berisi database Amazon RDS dan tabel DynamoDB. Sebelum menerapkan pembaruan, developer ingin melihat pratinjau apakah ada resource database yang akan diganti atau dihapus. Fitur mana yang harus digunakan?'
    },
    options: [
      { en: 'CloudFormation Drift Detection', id: 'CloudFormation Drift Detection' },
      { en: 'CloudFormation Change Sets', id: 'CloudFormation Change Sets' },
      { en: 'CloudFormation Nested Stacks', id: 'CloudFormation Nested Stacks' },
      { en: 'CloudFormation Outputs and Exports', id: 'CloudFormation Outputs and Exports' }
    ],
    answer: 1,
    why: {
      en: 'CloudFormation Change Sets generate a preview of proposed additions, modifications, and replacements (including Replacement: True on stateful resources like RDS) before executing the stack update.',
      id: 'CloudFormation Change Sets menampilkan pratinjau penambahan, modifikasi, dan penggantian resource (termasuk apakah DB akan di-replace) sebelum pembaruan stack benar-benar dieksekusi.'
    },
    wrong: [
      { en: 'Drift Detection checks whether live resources were manually changed outside CloudFormation after deployment, rather than previewing a new template update.', id: 'Drift Detection mengecek perubahan manual di luar CloudFormation, bukan mempratinjau update template baru.' },
      { en: '', id: '' },
      { en: 'Nested Stacks organize reusable sub-templates and do not preview replacements by themselves.', id: 'Nested Stacks hanya memecah template besar menjadi sub-template.' },
      { en: 'Outputs/Exports share values across stacks and do not preview stack modifications.', id: 'Outputs/Exports hanya membagikan nilai antar-stack.' }
    ],
    keywords: [
      ['preview whether any database resource will be replaced or deleted', 'tinjau dampak perubahan sebelum eksekusi stack', 'CloudFormation Change Sets'],
      ['Before applying the update', 'pratinjau aman update IaC', 'CloudFormation Change Sets']
    ],
    tip: {
      en: 'Preview impact of a CloudFormation update before executing → Change Sets. Check manual console edits → Drift Detection.',
      id: 'Pratinjau dampak update CloudFormation sebelum eksekusi → Change Sets. Cek edit manual → Drift Detection.'
    }
  },
  {
    id: 'dva-d3-11',
    domain: 3,
    task: '3.2',
    q: {
      en: 'During active development of an AWS SAM application in a personal AWS dev account, running a full CloudFormation deployment takes several minutes on every small Lambda code tweak. Which SAM CLI command speeds up dev iterations by rapidly syncing local code changes directly to the cloud dev stack?',
      id: 'Selama pengembangan aktif aplikasi AWS SAM di akun dev pribadi, menjalankan deployment CloudFormation penuh memakan waktu beberapa menit setiap kali ada perubahan kecil kode Lambda. Perintah SAM CLI mana yang mempercepat iterasi dev dengan menyinkronkan perubahan kode lokal secara cepat langsung ke stack dev cloud?'
    },
    options: [
      { en: 'sam init', id: 'sam init' },
      { en: 'sam package', id: 'sam package' },
      { en: 'sam sync (e.g., sam sync --watch for dev environments)', id: 'sam sync (mis. sam sync --watch untuk lingkungan dev)' },
      { en: 'sam validate', id: 'sam validate' }
    ],
    answer: 2,
    why: {
      en: 'sam sync (especially with --watch or --code) rapidly syncs code-only changes directly to Lambda/API Gateway in a development stack bypassing slow full CloudFormation runs (intended for dev environments, while sam deploy is for production CI/CD).',
      id: 'sam sync (terutama dengan --watch atau --code) menyinkronkan perubahan kode dengan cepat langsung ke Lambda/API Gateway di stack dev tanpa menunggu deploy CloudFormation penuh (khusus dev; produksi tetap memakai sam deploy).'
    },
    wrong: [
      { en: 'sam init scaffolds a brand-new SAM starter project.', id: 'sam init hanya membuat kerangka proyek SAM baru.' },
      { en: 'sam package uploads artifacts to S3 and outputs a packaged template without deploying.', id: 'sam package hanya mengunggah artefak ke S3 tanpa men-deploy perubahan.' },
      { en: '', id: '' },
      { en: 'sam validate only checks the syntax of template.yaml.', id: 'sam validate hanya memeriksa sintaks template.yaml.' }
    ],
    keywords: [
      ['rapidly syncing local code changes directly to the cloud dev stack', 'iterasi cepat dev cloud di AWS SAM', 'sam sync (--watch)'],
      ['small Lambda code tweak', 'lewati siklus CFN penuh saat dev', 'sam sync']
    ],
    tip: {
      en: 'Fast cloud dev iteration in AWS SAM → sam sync (--watch). Production/CI/CD deployment → sam deploy.',
      id: 'Iterasi dev cloud super cepat di AWS SAM → sam sync (--watch). Rilis produksi/CI/CD → sam deploy.'
    }
  },
  {
    id: 'dva-d3-12',
    domain: 3,
    task: '3.2',
    q: {
      en: 'A developer fixed a subtle parsing bug in an event-driven microservice subscribed to an Amazon EventBridge custom bus. Before deploying to production, they want to test the fix in staging using the exact historical events from yesterday\'s outage window. Which EventBridge feature supports this?',
      id: 'Seorang developer memperbaiki bug parsing halus pada microservice event-driven yang berlangganan custom bus Amazon EventBridge. Sebelum rilis ke produksi, mereka ingin menguji perbaikan di staging memakai event historis persis dari rentang gangguan kemarin. Fitur EventBridge mana yang mendukung ini?'
    },
    options: [
      { en: 'EventBridge Scheduler', id: 'EventBridge Scheduler' },
      { en: 'EventBridge Schema Registry', id: 'EventBridge Schema Registry' },
      { en: 'Amazon SNS Message Filtering', id: 'Amazon SNS Message Filtering' },
      { en: 'EventBridge Archive and Replay', id: 'EventBridge Archive and Replay' }
    ],
    answer: 3,
    why: {
      en: 'EventBridge Archive stores matching events on an event bus, and Replay re-emits events from any chosen time window to targeted rules—making it ideal for regression testing event-driven bug fixes.',
      id: 'EventBridge Archive menyimpan event di event bus, dan Replay memancarkan ulang event dari rentang waktu tertentu ke rule target—sangat ideal untuk menguji perbaikan bug pada aplikasi event-driven.'
    },
    wrong: [
      { en: 'EventBridge Scheduler triggers future timed/cron schedules rather than replaying historical events.', id: 'EventBridge Scheduler untuk jadwal waktu ke depan, bukan memutar ulang event masa lalu.' },
      { en: 'Schema Registry discovers event schemas and generates typed code bindings, not historical event replay.', id: 'Schema Registry menemukan skema event dan membuat binding kode, bukan replay event historis.' },
      { en: 'SNS does not archive or replay historical event streams.', id: 'SNS tidak mengarsipkan atau memutar ulang event historis.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['historical events from yesterday\'s outage window', 'putar ulang event lampau untuk testing', 'EventBridge Archive and Replay'],
      ['event-driven microservice', 'uji ulang event di EventBridge', 'Archive & Replay']
    ],
    tip: {
      en: 'Re-run historical EventBridge events to test a fix or recover → EventBridge Archive and Replay.',
      id: 'Putar ulang event EventBridge lampau untuk uji bug fix / pemulihan → EventBridge Archive and Replay.'
    }
  },
  {
    id: 'dva-d3-13',
    domain: 3,
    task: '3.2',
    q: {
      en: 'A developer needs to quickly run a few AWS CLI test commands and inspect a staging DynamoDB table from a locked-down corporate laptop where installing local CLI tools is prohibited. Which browser-based AWS developer tool provides a pre-authenticated shell with AWS CLI and common dev tools ready to use?',
      id: 'Seorang developer perlu menjalankan beberapa perintah tes AWS CLI secara cepat dan memeriksa tabel DynamoDB staging dari laptop perusahaan terkunci yang melarang instalasi alat CLI lokal. Alat developer AWS berbasis browser mana yang menyediakan shell terautentikasi lengkap dengan AWS CLI dan alat dev siap pakai?'
    },
    options: [
      { en: 'AWS CloudShell', id: 'AWS CloudShell' },
      { en: 'AWS CodeDeploy', id: 'AWS CodeDeploy' },
      { en: 'AWS AppConfig', id: 'AWS AppConfig' },
      { en: 'Amazon AppSync', id: 'Amazon AppSync' }
    ],
    answer: 0,
    why: {
      en: 'AWS CloudShell launches a free, browser-based shell directly in the AWS Console, automatically inheriting the user\'s console IAM credentials with AWS CLI, Python, Node.js, and Git preinstalled.',
      id: 'AWS CloudShell membuka shell berbasis browser langsung di Konsol AWS yang otomatis mewarisi kredensial konsol user lengkap dengan AWS CLI, Python, Node.js, dan Git siap pakai.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'CodeDeploy automates application deployments and is not an interactive browser CLI shell.', id: 'CodeDeploy untuk otomasi deployment, bukan terminal CLI interaktif di browser.' },
      { en: 'AppConfig manages feature flags and dynamic configurations.', id: 'AppConfig untuk feature flags dan konfigurasi dinamis.' },
      { en: 'AppSync is a managed GraphQL API service.', id: 'AppSync adalah layanan API GraphQL terkelola.' }
    ],
    keywords: [
      ['browser-based AWS developer tool', 'terminal langsung di konsol AWS', 'AWS CloudShell'],
      ['pre-authenticated shell with AWS CLI', 'mewarisi kredensial konsol tanpa install lokal', 'AWS CloudShell']
    ],
    tip: {
      en: 'Browser-based pre-authenticated shell with AWS CLI preinstalled → AWS CloudShell.',
      id: 'Terminal berbasis browser sudah terautentikasi + AWS CLI siap pakai → AWS CloudShell.'
    }
  },
  {
    id: 'dva-d3-14',
    domain: 3,
    task: '3.2',
    q: {
      en: 'A team wants to test new endpoints of an Amazon API Gateway REST API in an isolated development endpoint (https://api.example.com/dev) with debug logging enabled, without impacting the live production endpoint (https://api.example.com/prod) that enforces stricter throttling and response caching. How should they structure API Gateway?',
      id: 'Sebuah tim ingin menguji endpoint baru pada Amazon API Gateway REST API di endpoint development terisolasi (https://api.example.com/dev) dengan debug logging aktif, tanpa mengganggu endpoint produksi live (https://api.example.com/prod) yang memakai throttling ketat dan response caching. Bagaimana mereka harus menata API Gateway?'
    },
    options: [
      { en: 'Disable throttling and caching on prod whenever developers run tests.', id: 'Matikan throttling dan caching di prod setiap kali developer menjalankan tes.' },
      { en: 'Deploy the API to separate API Gateway Stages (e.g., dev and prod), each with its own stage settings (logging, throttling, caching) and stage variables.', id: 'Deploy API ke API Gateway Stages terpisah (mis. dev dan prod), masing-masing dengan pengaturan stage sendiri (logging, throttling, caching) dan stage variables.' },
      { en: 'Attach two different API keys to the same single stage to change logging levels.', id: 'Pasang dua API key berbeda pada satu stage yang sama untuk mengubah level logging.' },
      { en: 'Use Amazon Route 53 latency routing between two Lambda versions without stages.', id: 'Gunakan Route 53 latency routing antara dua versi Lambda tanpa stages.' }
    ],
    answer: 1,
    why: {
      en: 'API Gateway Stages represent independent lifecycle deployments (dev, test, prod), each supporting its own execution logging level, throttling rates, response cache settings, and stage variables.',
      id: 'API Gateway Stages merepresentasikan deployment lingkungan terpisah (dev, test, prod), di mana tiap stage memiliki pengaturan logging, throttling, cache, dan stage variables masing-masing.'
    },
    wrong: [
      { en: 'Changing prod settings during dev testing puts live users at risk.', id: 'Mengubah pengaturan prod saat testing membahayakan trafik produksi.' },
      { en: '', id: '' },
      { en: 'API keys only control client quotas/throttling via usage plans, not per-environment deployment isolation or logging.', id: 'API key hanya mengatur kuota klien, bukan isolasi deployment atau level logging.' },
      { en: 'API Gateway always requires deploying to a stage; Route 53 does not replace API Gateway stage configuration.', id: 'API Gateway selalu di-deploy ke stage; Route 53 tidak menggantikan konfigurasi stage.' }
    ],
    keywords: [
      ['isolated development endpoint', 'pisahkan lingkungan dev/staging/prod di API Gateway', 'API Gateway Stages'],
      ['stricter throttling and response caching', 'pengaturan logging/throttling/cache per lingkungan', 'API Gateway Stages']
    ],
    tip: {
      en: 'Isolate dev / test / prod API environments with separate logging, caching, throttling & variables → API Gateway Stages.',
      id: 'Pisahkan lingkungan dev / test / prod API dengan logging, cache, throttling & variabel sendiri → API Gateway Stages.'
    }
  },
  {
    id: 'dva-d3-15',
    domain: 3,
    task: '3.3',
    q: {
      en: 'A developer writes an AWS SAM template containing an AWS::Serverless::Function resource and tries to deploy it with CloudFormation, which rejects the resource type as unrecognized. Which required header line is missing from the SAM template?',
      id: 'Seorang developer menulis template AWS SAM yang berisi resource AWS::Serverless::Function lalu mencoba men-deploy lewat CloudFormation, tetapi ditolak karena tipe resource tidak dikenali. Baris header wajib apa yang hilang dari template SAM tersebut?'
    },
    options: [
      { en: 'AWSTemplateFormatVersion: "2024-01-01"', id: 'AWSTemplateFormatVersion: "2024-01-01"' },
      { en: 'Metadata: AWS::SAM::Enabled', id: 'Metadata: AWS::SAM::Enabled' },
      { en: 'Transform: AWS::Serverless-2016-10-31', id: 'Transform: AWS::Serverless-2016-10-31' },
      { en: 'Resources: AWS::Lambda::Transform', id: 'Resources: AWS::Lambda::Transform' }
    ],
    answer: 2,
    why: {
      en: 'Every AWS SAM template MUST include `Transform: AWS::Serverless-2016-10-31` so CloudFormation expands shorthand AWS::Serverless::* resources into standard CloudFormation resources.',
      id: 'Setiap template AWS SAM WAJIB menyertakan `Transform: AWS::Serverless-2016-10-31` agar CloudFormation menerjemahkan resource ringkas AWS::Serverless::* menjadi resource CloudFormation standar.'
    },
    wrong: [
      { en: 'CloudFormation\'s template format version is always "2010-09-09", and it alone does not enable SAM transforms.', id: 'Versi format template CloudFormation selalu "2010-09-09" dan tidak mengaktifkan transformasi SAM.' },
      { en: 'Metadata: AWS::SAM::Enabled is not a valid CloudFormation SAM directive.', id: 'Metadata: AWS::SAM::Enabled bukan direktif valid di CloudFormation.' },
      { en: '', id: '' },
      { en: 'AWS::Lambda::Transform is not a valid CloudFormation resource type.', id: 'AWS::Lambda::Transform bukan tipe resource CloudFormation yang valid.' }
    ],
    keywords: [
      ['AWS::Serverless::Function', 'tipe resource ringkas AWS SAM', 'Wajib header Transform'],
      ['required header line is missing', 'deklarasi wajib di bagian atas template SAM', 'Transform: AWS::Serverless-2016-10-31']
    ],
    tip: {
      en: 'Mandatory AWS SAM template declaration: Transform: AWS::Serverless-2016-10-31.',
      id: 'Header wajib di setiap template AWS SAM: Transform: AWS::Serverless-2016-10-31.'
    }
  },
  {
    id: 'dva-d3-16',
    domain: 3,
    task: '3.3',
    q: {
      en: 'A TypeScript engineering team wants to define its AWS Lambda functions, DynamoDB tables, and API Gateways using familiar TypeScript classes and loops instead of writing raw YAML, and deploy them into a brand-new AWS account/Region. What is the correct AWS CDK command sequence?',
      id: 'Tim engineer TypeScript ingin mendefinisikan fungsi AWS Lambda, tabel DynamoDB, dan API Gateway memakai class dan loop TypeScript daripada menulis YAML mentah, lalu men-deploy ke akun/Region AWS yang masih baru. Apa urutan perintah AWS CDK yang benar?'
    },
    options: [
      { en: 'cdk init → cdk push → cdk run', id: 'cdk init → cdk push → cdk run' },
      { en: 'sam build → sam local invoke → cdk upload', id: 'sam build → sam local invoke → cdk upload' },
      { en: 'cdk deploy first, then cdk bootstrap afterward', id: 'cdk deploy dulu, baru cdk bootstrap setelahnya' },
      { en: 'cdk bootstrap (once per account/Region) → cdk synth (generate CloudFormation template) → cdk deploy', id: 'cdk bootstrap (sekali per akun/Region) → cdk synth (menghasilkan template CloudFormation) → cdk deploy' }
    ],
    answer: 3,
    why: {
      en: 'AWS CDK requires `cdk bootstrap` once per target account/Region to create deployment assets (S3 bucket, ECR repo, IAM roles), `cdk synth` to synthesize the CloudFormation template, and `cdk deploy` to provision the stack.',
      id: 'AWS CDK membutuhkan `cdk bootstrap` sekali per akun/Region untuk menyiapkan S3 bucket/role deployment, `cdk synth` untuk menghasilkan template CloudFormation, dan `cdk deploy` untuk membuat/update stack.'
    },
    wrong: [
      { en: 'cdk push and cdk run are not standard AWS CDK deployment commands.', id: 'cdk push dan cdk run bukan perintah standar AWS CDK.' },
      { en: 'sam local invoke is a SAM command, and cdk upload does not exist.', id: 'sam local invoke adalah perintah SAM, dan cdk upload tidak ada.' },
      { en: 'Deploying a CDK app with assets into an unbootstrapped account/Region fails until cdk bootstrap has been run first.', id: 'Menjalankan cdk deploy pada akun/Region baru akan gagal jika belum di-bootstrap lebih dulu.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['TypeScript classes and loops instead of writing raw YAML', 'IaC dengan bahasa pemrograman', 'AWS CDK'],
      ['brand-new AWS account/Region', 'siapkan bucket & role CDK dulu sekali', 'cdk bootstrap → cdk synth → cdk deploy']
    ],
    tip: {
      en: 'AWS CDK workflow for a new account/Region: cdk bootstrap → cdk synth → cdk deploy.',
      id: 'Alur AWS CDK di akun/Region baru: cdk bootstrap → cdk synth → cdk deploy.'
    }
  },
  {
    id: 'dva-d3-17',
    domain: 3,
    task: '3.3',
    q: {
      en: 'A web team hosts a React frontend on AWS Amplify Hosting and wants every pull request / feature branch pushed to their Git repository to automatically spin up an isolated preview URL for QA integration testing, then tear it down when merged. Which feature provides this out of the box?',
      id: 'Tim web meng-host frontend React di AWS Amplify Hosting dan ingin setiap pull request / feature branch yang di-push ke repositori Git otomatis membuat URL preview terisolasi untuk integration testing QA, lalu menghapusnya saat di-merge. Fitur mana yang menyediakan ini langsung siap pakai?'
    },
    options: [
      { en: 'AWS Amplify Hosting branch-based deployments and pull request previews', id: 'Deployment berbasis branch AWS Amplify Hosting (Amplify Hosting branches) dan pull request previews' },
      { en: 'Amazon S3 Bucket Versioning', id: 'Amazon S3 Bucket Versioning' },
      { en: 'AWS CodeDeploy EC2 In-Place deployments', id: 'Deployment In-Place EC2 AWS CodeDeploy' },
      { en: 'Amazon CloudFront Origin Shield', id: 'Amazon CloudFront Origin Shield' }
    ],
    answer: 0,
    why: {
      en: 'AWS Amplify Hosting connects directly to Git branches and automatically builds, deploys, and serves isolated preview URLs per branch or pull request, tearing down previews when PRs close.',
      id: 'AWS Amplify Hosting terhubung langsung ke branch Git dan otomatis membangun serta menyajikan URL preview terisolasi untuk tiap branch atau pull request, lalu membersihkannya saat PR ditutup.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'S3 Versioning keeps older versions of objects; it does not provision per-branch preview environments.', id: 'S3 Versioning hanya menyimpan versi lama objek, bukan membuat environment preview per branch.' },
      { en: 'CodeDeploy EC2 In-Place updates existing EC2 instances rather than creating ephemeral frontend branch previews.', id: 'CodeDeploy EC2 In-Place memperbarui instance EC2 yang ada, bukan membuat preview branch frontend.' },
      { en: 'CloudFront Origin Shield is an extra caching layer, not a branch preview CI/CD workflow.', id: 'CloudFront Origin Shield adalah lapisan cache tambahan, bukan sistem preview per branch.' }
    ],
    keywords: [
      ['AWS Amplify Hosting', 'lingkungan preview otomatis per branch Git', 'Amplify Hosting branches'],
      ['isolated preview URL for QA integration testing', 'branch & PR preview otomatis', 'AWS Amplify Hosting branches']
    ],
    tip: {
      en: 'Automatic isolated preview URLs per Git branch/PR for web apps → AWS Amplify Hosting branches.',
      id: 'URL preview terisolasi otomatis per branch/PR Git untuk aplikasi web → AWS Amplify Hosting branches.'
    }
  },
  {
    id: 'dva-d3-18',
    domain: 3,
    task: '3.3',
    q: {
      en: 'A QA team runs automated integration tests against a staging environment and insists that the staging Lambda functions must ALWAYS point to a fixed, approved release snapshot so developers pushing experimental code to $LATEST cannot break QA tests. How should the team configure Lambda?',
      id: 'Tim QA menjalankan integration tests otomatis pada environment staging dan mewajibkan fungsi Lambda staging SELALU menunjuk ke snapshot rilis tetap yang sudah disetujui agar kode eksperimen developer di $LATEST tidak merusak tes QA. Bagaimana tim harus mengonfigurasi Lambda?'
    },
    options: [
      { en: 'Point the staging API Gateway directly to $LATEST and ask developers not to deploy during QA hours.', id: 'Arahkan API Gateway staging langsung ke $LATEST dan minta developer tidak deploy saat jam QA.' },
      { en: 'Publish an immutable Lambda Version for each approved release and point a staging Lambda Alias to that approved version number.', id: 'Publikasikan Lambda Version yang immutable untuk setiap rilis terverifikasi lalu arahkan Lambda Alias staging ke nomor versi yang disetujui tersebut.' },
      { en: 'Set Reserved Concurrency to 0 on the staging function.', id: 'Atur Reserved Concurrency menjadi 0 pada fungsi staging.' },
      { en: 'Store the approved code inside a CloudWatch Log Group.', id: 'Simpan kode yang disetujui di dalam CloudWatch Log Group.' }
    ],
    answer: 1,
    why: {
      en: 'Published Lambda versions are immutable (code and config cannot change). Pointing a `staging` Lambda alias to an approved numbered version isolates QA completely from ongoing edits to $LATEST.',
      id: 'Lambda Version yang dipublikasikan bersifat immutable (kode & konfigurasi terkunci). Mengarahkan alias `staging` ke nomor versi yang disetujui mengisolasi QA sepenuhnya dari eksperimen di $LATEST.'
    },
    wrong: [
      { en: '$LATEST is mutable and immediately overwritten on any code push, breaking QA stability.', id: '$LATEST selalu berubah setiap kali ada push kode sehingga merusak stabilitas QA.' },
      { en: '', id: '' },
      { en: 'Setting Reserved Concurrency to 0 throttles and blocks ALL invocations of the function.', id: 'Menyetel Reserved Concurrency ke 0 justru memblokir SEMUA pemanggilan fungsi.' },
      { en: 'CloudWatch Log Groups store logs, not executable Lambda releases.', id: 'CloudWatch Log Group menyimpan log, bukan rilis kode Lambda.' }
    ],
    keywords: [
      ['fixed, approved release snapshot', 'snapshot kode + konfigurasi terkunci', 'Immutable Lambda Version'],
      ['pushing experimental code to $LATEST cannot break QA', 'isolasi staging dari $LATEST', 'Lambda Alias menunjuk nomor versi terverifikasi']
    ],
    tip: {
      en: 'Pin staging/QA/prod to approved releases isolated from $LATEST → Immutable Lambda Versions + Aliases.',
      id: 'Kunci staging/QA/prod ke rilis terverifikasi terpisah dari $LATEST → Immutable Lambda Versions + Aliases.'
    }
  },
  {
    id: 'dva-d3-19',
    domain: 3,
    task: '3.3',
    q: {
      en: 'A developer wants to generate sample JSON test event payloads for Amazon S3, SQS, and API Gateway triggers automatically so they can be committed to Git and run in automated CI tests with AWS SAM. Which SAM CLI command generates these realistic test event JSON payloads?',
      id: 'Seorang developer ingin menghasilkan contoh payload JSON test event untuk pemicu Amazon S3, SQS, dan API Gateway secara otomatis agar dapat di-commit ke Git dan dijalankan pada tes CI otomatis dengan AWS SAM. Perintah SAM CLI mana yang menghasilkan payload JSON test event realistis tersebut?'
    },
    options: [
      { en: 'sam deploy --generate-events', id: 'sam deploy --generate-events' },
      { en: 'sam logs --tail', id: 'sam logs --tail' },
      { en: 'sam local generate-event (e.g., sam local generate-event s3 put / apigateway aws-proxy)', id: 'sam local generate-event (mis. sam local generate-event s3 put / apigateway aws-proxy)' },
      { en: 'sam delete --event-file', id: 'sam delete --event-file' }
    ],
    answer: 2,
    why: {
      en: 'The `sam local generate-event` command produces realistic sample JSON payloads for AWS event sources (S3, SQS, SNS, API Gateway, DynamoDB Streams, etc.) that can be piped directly into `sam local invoke`.',
      id: 'Perintah `sam local generate-event` menghasilkan contoh payload JSON realistis untuk berbagai sumber event AWS (S3, SQS, SNS, API Gateway, DynamoDB Streams, dll.) yang siap dipakai oleh `sam local invoke`.'
    },
    wrong: [
      { en: 'sam deploy deploys stacks to AWS and does not have a --generate-events payload generator.', id: 'sam deploy untuk deploy stack ke AWS, tidak menghasilkan payload event tes.' },
      { en: 'sam logs --tail streams CloudWatch Logs from deployed functions.', id: 'sam logs --tail hanya menampilkan aliran CloudWatch Logs.' },
      { en: '', id: '' },
      { en: 'sam delete removes a deployed stack from AWS.', id: 'sam delete menghapus stack yang sudah di-deploy di AWS.' }
    ],
    keywords: [
      ['sample JSON test event payloads', 'buat contoh payload JSON S3/SQS/API GW', 'sam local generate-event'],
      ['AWS SAM', 'input siap pakai untuk sam local invoke', 'sam local generate-event']
    ],
    tip: {
      en: 'Generate sample AWS JSON event payloads for Lambda/SAM testing → sam local generate-event.',
      id: 'Buat contoh payload JSON event AWS untuk tes Lambda/SAM → sam local generate-event.'
    }
  },
  {
    id: 'dva-d3-20',
    domain: 3,
    task: '3.3',
    q: {
      en: 'A small team building containerized microservices wants a streamlined AWS CLI workflow to create and manage isolated test and production container environments without hand-authoring hundreds of lines of raw CloudFormation VPC, ALB, and ECS boilerplate. Which AWS developer CLI tool helps set up containerized environments generically?',
      id: 'Sebuah tim kecil yang membangun microservice containerized menginginkan alur CLI AWS yang ringkas untuk membuat dan mengelola environment container test dan produksi terisolasi tanpa menulis ratusan baris boilerplate CloudFormation VPC, ALB, dan ECS secara manual. Alat CLI developer AWS mana yang membantu menyiapkan environment container secara praktis?'
    },
    options: [
      { en: 'AWS CloudTrail CLI', id: 'AWS CloudTrail CLI' },
      { en: 'AWS Schema Conversion Tool', id: 'AWS Schema Conversion Tool' },
      { en: 'Amazon Athena CLI', id: 'Amazon Athena CLI' },
      { en: 'AWS Copilot CLI', id: 'AWS Copilot CLI' }
    ],
    answer: 3,
    why: {
      en: 'AWS Copilot is a developer-oriented CLI tool that streamlines creating, configuring, and deploying containerized application environments on AWS with generated infrastructure templates.',
      id: 'AWS Copilot adalah alat CLI developer yang menyederhanakan pembuatan, konfigurasi, dan deployment environment aplikasi containerized di AWS tanpa menulis boilerplate infrastruktur manual.'
    },
    wrong: [
      { en: 'CloudTrail records AWS API audit logs rather than provisioning container environments.', id: 'CloudTrail merekam log audit API AWS, bukan menyiapkan environment container.' },
      { en: 'AWS SCT converts database schemas for migrations.', id: 'AWS SCT digunakan untuk konversi skema database saat migrasi.' },
      { en: 'Athena runs SQL queries against S3 data, not container environment deployments.', id: 'Athena untuk query SQL di S3, bukan deployment environment container.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['isolated test and production container environments', 'CLI untuk setup environment container cepat', 'AWS Copilot CLI'],
      ['without hand-authoring hundreds of lines of raw CloudFormation', 'otomatiskan infrastruktur container', 'AWS Copilot']
    ],
    tip: {
      en: 'Developer CLI for spinning up isolated containerized test/prod environments → AWS Copilot.',
      id: 'CLI developer untuk menyiapkan environment container test/prod terisolasi → AWS Copilot.'
    }
  },
  {
    id: 'dva-d3-21',
    domain: 3,
    task: '3.3',
    q: {
      en: 'A developer has written a new payment calculation module in Java and wants to accelerate unit and integration test coverage by automatically generating test cases and edge-case assertions inside their IDE before opening a pull request. Which AWS service provides AI-powered automated test generation?',
      id: 'Seorang developer baru selesai menulis modul kalkulasi pembayaran di Java dan ingin mempercepat cakupan unit test serta integration test dengan men-generate test case dan edge-case assertions secara otomatis di IDE sebelum membuka pull request. Layanan AWS mana yang menyediakan pembuatan tes otomatis berbasis AI?'
    },
    options: [
      { en: 'Amazon Q Developer', id: 'Amazon Q Developer' },
      { en: 'AWS CodeDeploy', id: 'AWS CodeDeploy' },
      { en: 'AWS Config', id: 'AWS Config' },
      { en: 'Amazon EventBridge Pipes', id: 'Amazon EventBridge Pipes' }
    ],
    answer: 0,
    why: {
      en: 'Amazon Q Developer can analyze existing application code in the IDE and automatically generate unit and edge-case tests to improve deployment test automation.',
      id: 'Amazon Q Developer dapat menganalisis kode aplikasi di IDE dan secara otomatis men-generate unit test beserta skenario edge-case untuk mempercepat otomasi pengujian deployment.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'CodeDeploy deploys packaged code to compute targets; it does not generate unit test code.', id: 'CodeDeploy hanya men-deploy artefak kode, tidak men-generate unit test.' },
      { en: 'AWS Config evaluates AWS resource configuration compliance, not Java unit test generation.', id: 'AWS Config menilai kepatuhan konfigurasi resource AWS, bukan membuat unit test.' },
      { en: 'EventBridge Pipes connects event sources to targets with filtering/enrichment.', id: 'EventBridge Pipes menghubungkan sumber event ke target, bukan membuat unit test.' }
    ],
    keywords: [
      ['automatically generating test cases', 'buat unit test otomatis di IDE', 'Amazon Q Developer'],
      ['AI-powered automated test generation', 'asisten AI developer AWS', 'Amazon Q Developer']
    ],
    tip: {
      en: 'Generate automated unit/integration tests from code → Amazon Q Developer.',
      id: 'Generate automated unit/integration tests dari kode → Amazon Q Developer.'
    }
  },
  {
    id: 'dva-d3-22',
    domain: 3,
    task: '3.3',
    q: {
      en: 'A team deploys an identical serverless application across dev, test, and prod using one shared AWS CloudFormation template, where prod needs larger RDS instances and different DynamoDB throughput than dev. Which CloudFormation template features allow one template to adapt cleanly per environment?',
      id: 'Sebuah tim men-deploy aplikasi serverless identik ke dev, test, dan prod memakai satu template AWS CloudFormation bersama, di mana prod membutuhkan instance RDS lebih besar dan kapasitas DynamoDB berbeda dari dev. Fitur template CloudFormation mana yang memungkinkan satu template beradaptasi rapi per environment?'
    },
    options: [
      { en: 'Hardcode three separate duplicate templates with copy-pasted passwords.', id: 'Hardcode tiga template terpisah terduplikasi lengkap dengan password.' },
      { en: 'Use Parameters (e.g., Env = dev/test/prod), Mappings (lookup tables per Env/Region via Fn::FindInMap), and Conditions (create prod-only alarms/replicas).', id: 'Gunakan Parameters (mis. Env = dev/test/prod), Mappings (tabel lookup per Env/Region via Fn::FindInMap), dan Conditions (buat alarm/replika khusus prod).' },
      { en: 'Run aws cloudformation detect-stack-drift to change instance sizes.', id: 'Jalankan aws cloudformation detect-stack-drift untuk mengubah ukuran instance.' },
      { en: 'Use only the Outputs section to resize RDS instances dynamically.', id: 'Gunakan bagian Outputs saja untuk mengubah ukuran instance RDS secara dinamis.' }
    ],
    answer: 1,
    why: {
      en: 'CloudFormation Parameters accept per-environment inputs, Mappings look up environment-specific values (like instance class) with Fn::FindInMap, and Conditions conditionally create prod-only resources.',
      id: 'Parameters menerima input lingkungan, Mappings mencari nilai khusus lingkungan (seperti kelas instance) lewat Fn::FindInMap, dan Conditions membuat resource tertentu hanya di prod.'
    },
    wrong: [
      { en: 'Copy-pasting templates causes configuration drift and embedding passwords is insecure.', id: 'Menyalin template menimbulkan drift dan menanam password tidak aman.' },
      { en: '', id: '' },
      { en: 'Drift detection only reports manual out-of-band modifications; it does not parameterize templates.', id: 'Drift detection hanya melaporkan perubahan manual, bukan memparameterisasi template.' },
      { en: 'Outputs export stack values after creation and cannot drive resource sizing.', id: 'Outputs hanya mengekspor nilai setelah stack dibuat.' }
    ],
    keywords: [
      ['one shared AWS CloudFormation template', 'satu template IaC lintas dev/test/prod', 'Parameters + Mappings + Conditions'],
      ['adapt cleanly per environment', 'lookup ukuran per environment & resource kondisional', 'Fn::FindInMap + Conditions']
    ],
    tip: {
      en: 'Reusable multi-environment CloudFormation template → Parameters + Mappings (Fn::FindInMap) + Conditions.',
      id: 'Template CloudFormation reusable lintas environment → Parameters + Mappings (Fn::FindInMap) + Conditions.'
    }
  },
  {
    id: 'dva-d3-23',
    domain: 3,
    task: '3.4',
    q: {
      en: 'A developer is authoring a buildspec.yml file for AWS CodeBuild. In what exact order do CodeBuild\'s four build phases execute, and how should the build retrieve a database test password securely from AWS Secrets Manager?',
      id: 'Seorang developer sedang menulis file buildspec.yml untuk AWS CodeBuild. Dalam urutan persis apa keempat fase build CodeBuild dijalankan, dan bagaimana build mengambil password tes database secara aman dari AWS Secrets Manager?'
    },
    options: [
      { en: 'pre_build → install → build → post_build; paste the password directly under env.variables.', id: 'pre_build → install → build → post_build; tempel password langsung di bawah env.variables.' },
      { en: 'build → install → pre_build → post_build; read the password from a public S3 bucket.', id: 'build → install → pre_build → post_build; baca password dari bucket S3 publik.' },
      { en: 'install → pre_build → build → post_build; reference the secret under env.secrets-manager (or env.parameter-store for SSM) with IAM permissions on the CodeBuild service role.', id: 'install → pre_build → build → post_build; referensikan secret di bawah env.secrets-manager (atau env.parameter-store untuk SSM) dengan izin IAM pada service role CodeBuild.' },
      { en: 'install → build → pre_build → post_build; store the secret inside the artifacts section.', id: 'install → build → pre_build → post_build; simpan secret di dalam bagian artifacts.' }
    ],
    answer: 2,
    why: {
      en: 'AWS CodeBuild executes phases strictly in the order `install` → `pre_build` → `build` → `post_build`, and natively injects secrets into the build environment via `env.secrets-manager` and `env.parameter-store` without hardcoding values.',
      id: 'AWS CodeBuild menjalankan fase secara berurutan `install` → `pre_build` → `build` → `post_build`, serta mendukung pengambilan rahasia native lewat `env.secrets-manager` dan `env.parameter-store` tanpa hardcode.'
    },
    wrong: [
      { en: 'install always runs before pre_build, and plaintext secrets should never be placed in env.variables.', id: 'install selalu berjalan sebelum pre_build, dan rahasia tidak boleh ditaruh di env.variables teks biasa.' },
      { en: 'install and pre_build run before build, and public S3 buckets expose credentials.', id: 'install dan pre_build berjalan sebelum build, dan bucket S3 publik membocorkan kredensial.' },
      { en: '', id: '' },
      { en: 'pre_build runs before build, and the artifacts section declares output files to upload, not secrets.', id: 'pre_build berjalan sebelum build, dan bagian artifacts hanya mendeklarasikan file output build.' }
    ],
    keywords: [
      ['four build phases execute', 'urutan fase buildspec.yml CodeBuild', 'install → pre_build → build → post_build'],
      ['retrieve a database test password securely', 'referensi secret native di buildspec.yml', 'env.secrets-manager / env.parameter-store']
    ],
    tip: {
      en: 'CodeBuild buildspec.yml phases: install → pre_build → build → post_build (+ env.parameter-store / env.secrets-manager, artifacts, cache).',
      id: 'Fase buildspec.yml CodeBuild: install → pre_build → build → post_build (+ env.parameter-store / secrets-manager, artifacts, cache).'
    }
  },
  {
    id: 'dva-d3-24',
    domain: 3,
    task: '3.4',
    q: {
      en: 'An AWS CodeBuild job takes 8 minutes on every commit mostly because it re-downloads 600 MB of npm node_modules dependencies from scratch on each run. What is the simplest buildspec.yml optimization to speed up repeat builds?',
      id: 'Sebuah job AWS CodeBuild memakan waktu 8 menit di setiap commit terutama karena mengunduh ulang 600 MB dependensi npm node_modules dari nol di tiap eksekusi. Apa optimasi buildspec.yml paling sederhana untuk mempercepat build berulang?'
    },
    options: [
      { en: 'Commit the entire 600 MB node_modules folder into the Git repository.', id: 'Commit seluruh folder node_modules 600 MB ke dalam repositori Git.' },
      { en: 'Move npm install from the install phase into the post_build phase.', id: 'Pindahkan npm install dari fase install ke fase post_build.' },
      { en: 'Replace CodeBuild with AWS Lambda.', id: 'Ganti CodeBuild dengan AWS Lambda.' },
      { en: 'Configure CodeBuild caching (S3 or local cache) and declare the dependency paths (e.g., node_modules/**/*) in the cache.paths section of buildspec.yml.', id: 'Konfigurasikan caching CodeBuild (S3 atau local cache) dan deklarasikan path dependensi (mis. node_modules/**/*) di bagian cache.paths pada buildspec.yml.' }
    ],
    answer: 3,
    why: {
      en: 'CodeBuild caching (local or S3 cache) combined with `cache.paths` in buildspec.yml preserves dependency directories across build runs so unchanged packages are reused instead of downloaded from scratch.',
      id: 'CodeBuild caching (local atau S3) yang dipadukan dengan `cache.paths` di buildspec.yml menyimpan direktori dependensi lintas build sehingga paket tidak perlu diunduh ulang dari nol.'
    },
    wrong: [
      { en: 'Committing huge binary/node_modules trees bloats Git history and causes platform mismatches.', id: 'Meng-commit folder node_modules membengkakkan repo Git dan menimbulkan ketidaksesuaian platform.' },
      { en: 'Running npm install in post_build breaks the build phase that needs dependencies first.', id: 'Menaruh npm install di post_build justru membuat fase build gagal karena dependensi belum terpasang.' },
      { en: 'Lambda is not a replacement for managed CI/CD build environments with Docker/dependency caching.', id: 'Lambda bukan pengganti layanan CI/CD build terkelola.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['re-downloads 600 MB of npm node_modules', 'build lambat karena unduh dependensi ulang', 'CodeBuild cache + cache.paths'],
      ['buildspec.yml optimization', 'simpan folder dependensi antar build', 'cache: paths: ["node_modules/**/*"]']
    ],
    tip: {
      en: 'Slow CodeBuild re-downloading dependencies → enable CodeBuild cache + specify cache.paths in buildspec.yml.',
      id: 'CodeBuild lambat karena unduh ulang dependensi → aktifkan CodeBuild cache + tulis cache.paths di buildspec.yml.'
    }
  },
  {
    id: 'dva-d3-25',
    domain: 3,
    task: '3.4',
    q: {
      en: 'A developer is configuring an AWS CodeDeploy appspec.yml file for an EC2 in-place deployment. Which lifecycle hook execution order is CORRECT?',
      id: 'Seorang developer sedang mengonfigurasi file appspec.yml AWS CodeDeploy untuk deployment EC2 in-place. Urutan eksekusi lifecycle hook mana yang BENAR?'
    },
    options: [
      { en: 'ApplicationStop → DownloadBundle → BeforeInstall → Install → AfterInstall → ApplicationStart → ValidateService', id: 'ApplicationStop → DownloadBundle → BeforeInstall → Install → AfterInstall → ApplicationStart → ValidateService' },
      { en: 'DownloadBundle → ApplicationStop → Install → BeforeInstall → AfterInstall → ValidateService → ApplicationStart', id: 'DownloadBundle → ApplicationStop → Install → BeforeInstall → AfterInstall → ValidateService → ApplicationStart' },
      { en: 'BeforeInstall → ApplicationStop → DownloadBundle → Install → ApplicationStart → AfterInstall → ValidateService', id: 'BeforeInstall → ApplicationStop → DownloadBundle → Install → ApplicationStart → AfterInstall → ValidateService' },
      { en: 'BeforeAllowTraffic → DownloadBundle → Install → AfterAllowTraffic → ValidateService', id: 'BeforeAllowTraffic → DownloadBundle → Install → AfterAllowTraffic → ValidateService' }
    ],
    answer: 0,
    why: {
      en: 'The standard CodeDeploy EC2/On-Premises lifecycle event order is ApplicationStop → DownloadBundle → BeforeInstall → Install → AfterInstall → ApplicationStart → ValidateService (note: DownloadBundle and Install are reserved by CodeDeploy and cannot run custom scripts).',
      id: 'Urutan standar lifecycle hooks CodeDeploy EC2/On-Premises adalah ApplicationStop → DownloadBundle → BeforeInstall → Install → AfterInstall → ApplicationStart → ValidateService.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'ApplicationStop runs before DownloadBundle, BeforeInstall runs before Install, and ApplicationStart runs before ValidateService.', id: 'ApplicationStop berjalan sebelum DownloadBundle, BeforeInstall sebelum Install, dan ApplicationStart sebelum ValidateService.' },
      { en: 'BeforeInstall runs AFTER DownloadBundle, and AfterInstall runs BEFORE ApplicationStart.', id: 'BeforeInstall berjalan SETELAH DownloadBundle, dan AfterInstall berjalan SEBELUM ApplicationStart.' },
      { en: 'BeforeAllowTraffic and AfterAllowTraffic are Lambda/ECS traffic-shifting hooks, not the core EC2 in-place install order.', id: 'BeforeAllowTraffic dan AfterAllowTraffic adalah hook untuk Lambda/ECS, bukan urutan install EC2 in-place.' }
    ],
    keywords: [
      ['EC2 in-place deployment', 'urutan lifecycle hook appspec.yml EC2', 'ApplicationStop → DownloadBundle → BeforeInstall → Install → AfterInstall → ApplicationStart → ValidateService'],
      ['lifecycle hook execution order', 'hafalan wajib CodeDeploy EC2', 'Start di ApplicationStop, akhiri di ValidateService']
    ],
    tip: {
      en: 'CodeDeploy EC2 hooks order: ApplicationStop → DownloadBundle → BeforeInstall → Install → AfterInstall → ApplicationStart → ValidateService.',
      id: 'Urutan hooks CodeDeploy EC2: ApplicationStop → DownloadBundle → BeforeInstall → Install → AfterInstall → ApplicationStart → ValidateService.'
    }
  },
  {
    id: 'dva-d3-26',
    domain: 3,
    task: '3.4',
    q: {
      en: 'A serverless team uses AWS SAM and CodeDeploy to shift production traffic to a new AWS Lambda version using Canary10Percent5Minutes. They want to run an automated smoke-test Lambda function BEFORE any live user traffic shifts to the new version, run another verification check AFTER traffic shifts, and roll back automatically if a CloudWatch Error Alarm triggers. What should they configure?',
      id: 'Tim serverless memakai AWS SAM dan CodeDeploy untuk menggeser trafik produksi ke versi AWS Lambda baru memakai Canary10Percent5Minutes. Mereka ingin menjalankan fungsi Lambda smoke-test otomatis SEBELUM trafik live masuk ke versi baru, verifikasi lagi SETELAH trafik berpindah, dan otomatis rollback bila CloudWatch Error Alarm menyala. Apa yang harus mereka konfigurasikan?'
    },
    options: [
      { en: 'EC2 ApplicationStop and ValidateService shell scripts in appspec.yml', id: 'Skrip shell EC2 ApplicationStop dan ValidateService di appspec.yml' },
      { en: 'SAM AutoPublishAlias + DeploymentPreference (Type: Canary10Percent5Minutes, Alarms pointing to the CloudWatch Alarm, and PreTraffic / PostTraffic hooks mapped to CodeDeploy BeforeAllowTraffic / AfterAllowTraffic)', id: 'SAM AutoPublishAlias + DeploymentPreference (Type: Canary10Percent5Minutes, Alarms menunjuk CloudWatch Alarm, serta hooks PreTraffic / PostTraffic yang memetakan ke CodeDeploy BeforeAllowTraffic / AfterAllowTraffic)' },
      { en: 'Elastic Beanstalk Swap Environment URLs', id: 'Elastic Beanstalk Swap Environment URLs' },
      { en: 'CloudFormation Drift Detection scheduled every 5 minutes', id: 'CloudFormation Drift Detection terjadwal tiap 5 menit' }
    ],
    answer: 1,
    why: {
      en: 'In AWS SAM, setting AutoPublishAlias and DeploymentPreference wires up CodeDeploy for Lambda with Canary/Linear/AllAtOnce traffic shifting, BeforeAllowTraffic (PreTraffic) and AfterAllowTraffic (PostTraffic) validation hooks, and automatic rollback on CloudWatch Alarms.',
      id: 'Di AWS SAM, AutoPublishAlias + DeploymentPreference otomatis menyiapkan CodeDeploy untuk Lambda dengan strategi Canary/Linear/AllAtOnce, hook BeforeAllowTraffic (PreTraffic) & AfterAllowTraffic (PostTraffic), serta automatic rollback saat CloudWatch Alarm menyala.'
    },
    wrong: [
      { en: 'ApplicationStop and ValidateService are EC2/On-Premises hooks, not Lambda CodeDeploy hooks.', id: 'ApplicationStop dan ValidateService adalah hook EC2, bukan hook Lambda.' },
      { en: '', id: '' },
      { en: 'Swap Environment URLs is an Elastic Beanstalk Blue/Green feature, not Lambda SAM deployment.', id: 'Swap Environment URLs adalah fitur Blue/Green Elastic Beanstalk, bukan Lambda SAM.' },
      { en: 'Drift Detection does not perform canary traffic shifting or automatic Lambda rollbacks.', id: 'Drift Detection tidak melakukan canary traffic shifting maupun rollback Lambda otomatis.' }
    ],
    keywords: [
      ['Canary10Percent5Minutes', 'strategi traffic shifting CodeDeploy Lambda via SAM', 'AutoPublishAlias + DeploymentPreference'],
      ['BEFORE any live user traffic shifts', 'hook validasi CodeDeploy Lambda', 'BeforeAllowTraffic / AfterAllowTraffic + Alarms rollback']
    ],
    tip: {
      en: 'SAM + CodeDeploy for Lambda: AutoPublishAlias + DeploymentPreference (Canary/Linear/AllAtOnce, Alarms, PreTraffic=BeforeAllowTraffic, PostTraffic=AfterAllowTraffic).',
      id: 'SAM + CodeDeploy Lambda: AutoPublishAlias + DeploymentPreference (Canary/Linear/AllAtOnce, Alarms, BeforeAllowTraffic / AfterAllowTraffic).'
    }
  },
  {
    id: 'dva-d3-27',
    domain: 3,
    task: '3.4',
    q: {
      en: 'An enterprise CI/CD pipeline in AWS CodePipeline automatically builds, runs unit tests, and deploys to staging, but compliance policy requires a release manager to explicitly review and click Approve (after receiving an email notification) before deploying to production. How should this be configured in CodePipeline?',
      id: 'Pipeline CI/CD perusahaan di AWS CodePipeline otomatis melakukan build, unit test, dan deploy ke staging, tetapi aturan kepatuhan mewajibkan release manager meninjau dan klik Approve secara eksplisit (setelah mendapat email notifikasi) sebelum deploy ke produksi. Bagaimana ini dikonfigurasi di CodePipeline?'
    },
    options: [
      { en: 'Add a sleep 86400 command inside CodeBuild post_build.', id: 'Tambahkan perintah sleep 86400 di dalam post_build CodeBuild.' },
      { en: 'Delete the Deploy stage and require manual zip uploads to S3.', id: 'Hapus stage Deploy dan wajibkan upload zip manual ke S3.' },
      { en: 'Add a Manual Approval action in a stage before the Production Deploy stage, configured with an Amazon SNS topic to notify the release manager.', id: 'Tambahkan Manual Approval action pada stage sebelum Production Deploy, yang dikonfigurasi dengan topik Amazon SNS untuk memberi tahu release manager.' },
      { en: 'Enable CloudFormation Stack Policies to send approval emails.', id: 'Aktifkan CloudFormation Stack Policies untuk mengirim email persetujuan.' }
    ],
    answer: 2,
    why: {
      en: 'AWS CodePipeline natively supports a Manual Approval action that pauses execution until an authorized reviewer approves or rejects it, optionally sending notifications via an Amazon SNS topic.',
      id: 'AWS CodePipeline secara native menyediakan Manual Approval action yang menjeda eksekusi hingga peninjau berwenang menekan Approve atau Reject, dan dapat mengirim notifikasi lewat topik Amazon SNS.'
    },
    wrong: [
      { en: 'Sleeping inside CodeBuild wastes build minutes, hits timeouts, and does not provide an approval gate.', id: 'Menjalankan sleep di CodeBuild memboroskan menit build dan bukan gerbang persetujuan.' },
      { en: 'Removing the Deploy stage destroys CD automation.', id: 'Menghapus stage Deploy merusak otomasi CI/CD.' },
      { en: '', id: '' },
      { en: 'CloudFormation Stack Policies protect specific stack resources from updates/deletes; they are not pipeline approval gates.', id: 'Stack Policies melindungi resource dari modifikasi/hapus, bukan gerbang persetujuan pipeline.' }
    ],
    keywords: [
      ['review and click Approve', 'gerbang persetujuan manual di CodePipeline', 'Manual Approval action'],
      ['receiving an email notification', 'notifikasi ke release manager', 'Amazon SNS topic pada Manual Approval']
    ],
    tip: {
      en: 'Pause CodePipeline for human sign-off before prod → Manual Approval action + Amazon SNS topic.',
      id: 'Jeda CodePipeline untuk persetujuan manusia sebelum prod → Manual Approval action + topik Amazon SNS.'
    }
  },
  {
    id: 'dva-d3-28',
    domain: 3,
    task: '3.4',
    q: {
      en: 'A developer maintains a single Amazon API Gateway REST API with three stages (dev, staging, prod) and wants each stage to invoke its corresponding AWS Lambda alias (dev, staging, prod) dynamically without maintaining three duplicate API definitions. How can this be wired up?',
      id: 'Seorang developer mengelola satu Amazon API Gateway REST API dengan tiga stage (dev, staging, prod) dan ingin tiap stage memanggil alias AWS Lambda pasangannya (dev, staging, prod) secara dinamis tanpa memelihara tiga definisi API terduplikasi. Bagaimana cara menghubungkannya?'
    },
    options: [
      { en: 'Store the alias name inside a browser cookie sent by end users.', id: 'Simpan nama alias di dalam cookie browser yang dikirim oleh pengguna.' },
      { en: 'Use three separate Route 53 hosted zones pointing to $LATEST.', id: 'Gunakan tiga hosted zone Route 53 terpisah yang mengarah ke $LATEST.' },
      { en: 'Configure a VTL mapping template to change the Lambda execution role.', id: 'Konfigurasikan VTL mapping template untuk mengganti execution role Lambda.' },
      { en: 'Define an API Gateway Stage Variable (e.g., lambdaAlias) on each stage, reference myFunction:${stageVariables.lambdaAlias} as the Lambda integration target, and grant API Gateway invoke permission on each Lambda alias.', id: 'Definisikan API Gateway Stage Variable (mis. lambdaAlias) di tiap stage, referensikan myFunction:${stageVariables.lambdaAlias} sebagai target integrasi Lambda, dan beri izin invoke API Gateway pada masing-masing alias Lambda.' }
    ],
    answer: 3,
    why: {
      en: 'API Gateway Stage Variables let a single API definition dynamically target different Lambda aliases per stage (`myFunction:${stageVariables.lambdaAlias}`). Because dynamic variable targets aren\'t auto-permitted by the console, you must add Lambda resource-based invoke permissions for each alias.',
      id: 'API Gateway Stage Variables memungkinkan satu definisi API menunjuk alias Lambda berbeda per stage (`myFunction:${stageVariables.lambdaAlias}`). Jangan lupa tambahkan resource-based permission agar API Gateway boleh memanggil tiap alias.'
    },
    wrong: [
      { en: 'Trusting client-supplied cookies to select prod vs dev backend aliases is insecure and unreliable.', id: 'Memercayai cookie klien untuk memilih alias prod vs dev sangat tidak aman.' },
      { en: 'Pointing to $LATEST defeats stage-to-alias isolation.', id: 'Mengarah ke $LATEST merusak pemisahan versi antar-stage.' },
      { en: 'VTL mapping templates transform payloads and cannot alter Lambda execution roles or stage routing targets.', id: 'VTL hanya mengubah payload, tidak bisa mengubah execution role atau target alias.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['three stages (dev, staging, prod)', 'mapping dinamis stage API GW ke alias Lambda', 'API Gateway Stage Variables'],
      ['invoke its corresponding AWS Lambda alias', 'sintaks dinamis + izin invoke per alias', 'myFunction:${stageVariables.lambdaAlias}']
    ],
    tip: {
      en: 'Dynamic API Gateway stage → Lambda alias routing: Stage Variables (${stageVariables.lambdaAlias}) + Lambda resource permission per alias!',
      id: 'Routing dinamis stage API Gateway → alias Lambda: Stage Variables (${stageVariables.lambdaAlias}) + izin invoke tiap alias!'
    }
  },
  {
    id: 'dva-d3-29',
    domain: 3,
    task: '3.4',
    q: {
      en: 'A production web app runs on AWS Elastic Beanstalk. During deployments, the application MUST suffer ZERO downtime, MUST maintain 100% of its serving capacity throughout the update, MUST deploy onto fresh instances (never modifying running instances in place), and MUST support fast rollback if health checks fail—without maintaining a second permanent environment. Which Elastic Beanstalk deployment policy matches BEST?',
      id: 'Aplikasi web produksi berjalan di AWS Elastic Beanstalk. Saat deployment, aplikasi WAJIB ZERO downtime, WAJIB menjaga 100% kapasitas penuh selama update, WAJIB men-deploy ke instance baru (tidak pernah mengubah instance lama di tempat), dan WAJIB mendukung rollback cepat jika health check gagal—tanpa memelihara environment permanen kedua. Kebijakan deployment Elastic Beanstalk mana yang PALING cocok?'
    },
    options: [
      { en: 'Immutable', id: 'Immutable' },
      { en: 'All at once', id: 'All at once' },
      { en: 'Rolling', id: 'Rolling' },
      { en: 'Rolling with additional batch', id: 'Rolling with additional batch' }
    ],
    answer: 0,
    why: {
      en: 'Elastic Beanstalk\'s Immutable policy launches a temporary second Auto Scaling Group of fresh instances with the new version, verifies health, moves them into the primary ASG, and terminates the old instances—giving zero downtime, 100% capacity, clean isolation, and instant rollback by deleting the temporary ASG.',
      id: 'Kebijakan Immutable Elastic Beanstalk meluncurkan ASG sementara berisi instance baru dengan versi baru, memverifikasi kesehatannya, memindahkannya ke ASG utama, lalu mematikan instance lama—memberi zero downtime, kapasitas 100%, tanpa ubah instance lama, dan rollback super cepat.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'All at once updates all existing instances simultaneously and causes downtime.', id: 'All at once memperbarui semua instance serentak dan menyebabkan downtime.' },
      { en: 'Rolling modifies existing instances in place and temporarily reduces capacity during the update.', id: 'Rolling memodifikasi instance lama di tempat dan menurunkan kapasitas sementara.' },
      { en: 'Rolling with additional batch preserves 100% capacity, but still updates the original existing instances in place and has a slower rollback than Immutable.', id: 'Rolling with additional batch menjaga kapasitas 100%, tetapi tetap memodifikasi instance lama di tempat dan rollback-nya lebih lambat daripada Immutable.' }
    ],
    keywords: [
      ['ZERO downtime', 'tanpa gangguan + kapasitas 100% + instance baru', 'Elastic Beanstalk Immutable'],
      ['fresh instances (never modifying running instances in place)', 'ASG baru sementara & rollback cepat', 'Immutable deployment policy']
    ],
    tip: {
      en: 'Beanstalk policies: All at once (downtime) · Rolling (reduced cap) · Rolling+batch (100% cap, in-place) · Immutable (fresh ASG, fast rollback) · Traffic splitting (canary) · Blue/Green (Swap URLs).',
      id: 'Beanstalk: All at once (downtime) · Rolling (cap turun) · Rolling+batch (100% cap) · Immutable (ASG baru, rollback cepat) · Traffic splitting (canary) · Blue/Green (Swap URLs).'
    }
  },
  {
    id: 'dva-d3-30',
    domain: 3,
    task: '3.4',
    q: {
      en: 'A team running on AWS Elastic Beanstalk wants to test a new release by sending 10% of live user traffic to the newly provisioned instances for 15 minutes while 90% remains on the current version, and automatically shift 100% only if the new instances remain healthy. Which Elastic Beanstalk deployment policy is built for this?',
      id: 'Sebuah tim di AWS Elastic Beanstalk ingin menguji rilis baru dengan mengirim 10% trafik live ke instance baru selama 15 menit sementara 90% tetap di versi lama, dan otomatis mengalihkan 100% hanya jika instance baru tetap sehat. Kebijakan deployment Elastic Beanstalk mana yang dibuat untuk ini?'
    },
    options: [
      { en: 'All at once', id: 'All at once' },
      { en: 'Traffic splitting', id: 'Traffic splitting' },
      { en: 'Rolling', id: 'Rolling' },
      { en: 'In-place OneAtATime', id: 'In-place OneAtATime' }
    ],
    answer: 1,
    why: {
      en: 'Elastic Beanstalk\'s Traffic splitting policy launches fresh instances (like Immutable) and routes a configured percentage (e.g., 10%) of live traffic to them for an evaluation period (e.g., 15 minutes) before completing or rolling back.',
      id: 'Kebijakan Traffic splitting di Elastic Beanstalk meluncurkan instance baru (mirip Immutable) lalu mengarahkan persentase trafik tertentu (mis. 10%) selama durasi uji (mis. 15 menit) sebelum menyelesaikan rilis atau rollback.'
    },
    wrong: [
      { en: 'All at once cuts over 100% immediately with downtime.', id: 'All at once langsung mengganti 100% dengan downtime.' },
      { en: '', id: '' },
      { en: 'Rolling updates batches in place without canary percentage traffic evaluation.', id: 'Rolling memperbarui per batch tanpa pengujian persentase trafik canary.' },
      { en: 'OneAtATime is a CodeDeploy EC2 config, not an Elastic Beanstalk canary policy.', id: 'OneAtATime adalah konfigurasi CodeDeploy EC2, bukan kebijakan canary Elastic Beanstalk.' }
    ],
    keywords: [
      ['sending 10% of live user traffic', 'pengujian canary persentase di Beanstalk', 'Traffic splitting'],
      ['Elastic Beanstalk deployment policy', 'uji % trafik selama periode evaluasi', 'Traffic splitting']
    ],
    tip: {
      en: 'Canary percentage test on Elastic Beanstalk → Traffic splitting policy.',
      id: 'Pengujian canary berbasis persentase di Elastic Beanstalk → kebijakan Traffic splitting.'
    }
  },
  {
    id: 'dva-d3-31',
    domain: 3,
    task: '3.4',
    q: {
      en: 'A company wants true zero-downtime Blue/Green releases on AWS Elastic Beanstalk where the new release runs in a completely separate cloned environment for full verification, and cutover (or instant rollback) happens in seconds without recreating instances. How is Blue/Green performed in Elastic Beanstalk?',
      id: 'Sebuah perusahaan menginginkan rilis Blue/Green zero-downtime sejati di AWS Elastic Beanstalk di mana rilis baru berjalan di environment kloning yang benar-benar terpisah untuk verifikasi penuh, dan cutover (atau rollback instan) terjadi dalam hitungan detik tanpa membuat ulang instance. Bagaimana Blue/Green dilakukan di Elastic Beanstalk?'
    },
    options: [
      { en: 'Use the All at once policy with health checks disabled.', id: 'Gunakan kebijakan All at once dengan health check dimatikan.' },
      { en: 'Manually terminate all Blue EC2 instances and launch Green instances.', id: 'Hentikan semua instance EC2 Blue secara manual lalu luncurkan instance Green.' },
      { en: 'Deploy the new version to a separate cloned Green environment, verify it, and execute Swap Environment URLs to swap the Route 53 CNAMEs between Blue and Green.', id: 'Deploy versi baru ke environment Green kloning terpisah, verifikasi kesehatannya, lalu jalankan Swap Environment URLs untuk menukar CNAME Route 53 antara Blue dan Green.' },
      { en: 'Edit .ebextensions to rename the VPC.', id: 'Edit .ebextensions untuk mengganti nama VPC.' }
    ],
    answer: 2,
    why: {
      en: 'Elastic Beanstalk implements Blue/Green deployments by deploying to a separate cloned environment and running Swap Environment URLs (swapping the environment CNAMEs), enabling instant cutover and instant rollback by swapping back.',
      id: 'Elastic Beanstalk menerapkan Blue/Green dengan men-deploy ke environment kloning terpisah lalu menjalankan Swap Environment URLs (menukar CNAME environment), memungkinkan cutover dan rollback instan.'
    },
    wrong: [
      { en: 'All at once causes downtime on the existing environment.', id: 'All at once menyebabkan downtime pada environment eksisting.' },
      { en: 'Terminating Blue instances manually causes downtime and eliminates instant rollback.', id: 'Mematikan instance Blue secara manual memicu downtime dan menghilangkan rollback instan.' },
      { en: '', id: '' },
      { en: 'Renaming a VPC does not shift production traffic between Elastic Beanstalk environments.', id: 'Mengganti nama VPC tidak memindahkan trafik antar environment Elastic Beanstalk.' }
    ],
    keywords: [
      ['Blue/Green releases on AWS Elastic Beanstalk', 'dua environment terpisah + cutover instan', 'Swap Environment URLs'],
      ['completely separate cloned environment', 'tukar CNAME antar Blue & Green', 'Swap Environment URLs']
    ],
    tip: {
      en: 'Elastic Beanstalk Blue/Green = clone Green environment → verify → Swap Environment URLs.',
      id: 'Blue/Green di Elastic Beanstalk = kloning environment Green → verifikasi → Swap Environment URLs.'
    }
  },
  {
    id: 'dva-d3-32',
    domain: 3,
    task: '3.4',
    q: {
      en: 'A company exposes two separate Amazon API Gateway APIs—Orders API and Billing API—and wants external clients to call them through clean branded URLs (https://api.company.com/orders and https://api.company.com/billing) using a single TLS certificate. What should the developer configure?',
      id: 'Sebuah perusahaan mengekspos dua Amazon API Gateway API terpisah—Orders API dan Billing API—dan ingin klien eksternal memanggilnya lewat URL bermerek rapi (https://api.company.com/orders dan https://api.company.com/billing) memakai satu sertifikat TLS. Apa yang harus dikonfigurasi developer?'
    },
    options: [
      { en: 'Merge all Lambda functions into a single S3 bucket with static website redirects.', id: 'Gabungkan semua fungsi Lambda ke satu bucket S3 dengan redirect situs statis.' },
      { en: 'Assign public Elastic IP addresses directly to each API Gateway stage.', id: 'Pasang alamat Elastic IP publik langsung ke setiap stage API Gateway.' },
      { en: 'Use API Gateway Stage Variables to rewrite the domain name in the client browser.', id: 'Gunakan API Gateway Stage Variables untuk menulis ulang nama domain di browser klien.' },
      { en: 'Create an API Gateway Custom Domain Name (api.company.com) with an ACM TLS certificate, add Base Path Mappings (/orders → Orders API stage, /billing → Billing API stage), and point Route 53 Alias record to the custom domain target.', id: 'Buat API Gateway Custom Domain Name (api.company.com) dengan sertifikat TLS ACM, tambahkan Base Path Mappings (/orders → stage Orders API, /billing → stage Billing API), lalu arahkan Route 53 Alias record ke target custom domain tersebut.' }
    ],
    answer: 3,
    why: {
      en: 'API Gateway Custom Domain Names pair an ACM TLS certificate with Base Path Mappings (mapping /orders and /billing to distinct APIs and stages) and a Route 53 Alias record to expose clean, unified URLs.',
      id: 'API Gateway Custom Domain Names memadukan sertifikat TLS ACM dengan Base Path Mappings (memetakan /orders dan /billing ke API & stage berbeda) serta Route 53 Alias record untuk URL rapi terpadu.'
    },
    wrong: [
      { en: 'S3 static website redirects cannot act as a unified HTTPS API Gateway router.', id: 'Redirect situs statis S3 tidak bisa menjadi router HTTPS API Gateway terpadu.' },
      { en: 'API Gateway stages do not take Elastic IP addresses.', id: 'Stage API Gateway tidak menggunakan alamat Elastic IP.' },
      { en: 'Stage Variables configure backend integration targets, not client DNS custom domain mappings.', id: 'Stage Variables mengatur target integrasi backend, bukan pemetaan custom domain DNS.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['clean branded URLs (https://api.company.com/orders and https://api.company.com/billing)', 'satu domain untuk beberapa API Gateway', 'Custom Domain Name + Base Path Mappings'],
      ['single TLS certificate', 'ACM + Route 53 Alias', 'API Gateway Custom Domain Name']
    ],
    tip: {
      en: 'Branded API Gateway URLs routing different paths to multiple APIs/stages → Custom Domain Name + Base Path Mappings + ACM + Route 53 Alias.',
      id: 'URL API Gateway bermerek yang memetakan path ke beberapa API/stage → Custom Domain Name + Base Path Mappings + ACM + Route 53 Alias.'
    }
  },
  // ===================== DOMAIN 4: Troubleshooting and Optimization (24 questions) =====================
  {
    id: 'dva-d4-01',
    domain: 4,
    task: '4.1',
    q: {
      en: 'An Amazon API Gateway REST API with Lambda Proxy Integration returns HTTP 502 Bad Gateway to clients, even though Amazon CloudWatch Logs show the Lambda function executed cleanly without throwing any exceptions. What is the MOST likely root cause?',
      id: 'Amazon API Gateway REST API dengan Lambda Proxy Integration mengembalikan HTTP 502 Bad Gateway ke klien, meskipun Amazon CloudWatch Logs menunjukkan fungsi Lambda berjalan mulus tanpa melempar exception apa pun. Apa akar masalah yang PALING mungkin?'
    },
    options: [
      { en: 'The Lambda function returned a response object that does not match the required Lambda Proxy Integration JSON format (missing statusCode, non-string body, or malformed headers).', id: 'Fungsi Lambda mengembalikan objek respons yang tidak sesuai format JSON wajib Lambda Proxy Integration (tidak ada statusCode, body bukan string, atau headers salah format).' },
      { en: 'The Lambda function exceeded the 29-second default API Gateway integration timeout.', id: 'Fungsi Lambda melewati integration timeout default API Gateway sebesar 29 detik.' },
      { en: 'The client exceeded the API Gateway Usage Plan rate limit.', id: 'Klien melewati batas laju Usage Plan API Gateway.' },
      { en: 'CORS is not enabled on the OPTIONS method.', id: 'CORS belum diaktifkan pada metode OPTIONS.' }
    ],
    answer: 0,
    why: {
      en: 'When Lambda succeeds without errors yet API Gateway returns 502 Bad Gateway in a Lambda Proxy Integration, the Lambda return payload does not conform to the required proxy schema ({statusCode: number, headers: {...}, body: string}).',
      id: 'Saat Lambda sukses tanpa exception namun API Gateway mengembalikan 502 Bad Gateway pada Lambda Proxy Integration, penyebab klasiknya adalah format output JSON Lambda tidak sesuai skema wajib ({statusCode, headers, body berupa string}).'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'Exceeding the 29-second default API Gateway integration timeout returns HTTP 504 Gateway Timeout, not 502.', id: 'Melewati integration timeout default 29 detik mengembalikan HTTP 504 Gateway Timeout, bukan 502.' },
      { en: 'Exceeding API Gateway throttling/usage plan limits returns HTTP 429 Too Many Requests, not 502.', id: 'Melewati batas throttling/usage plan mengembalikan HTTP 429 Too Many Requests, bukan 502.' },
      { en: 'Missing CORS headers cause a browser CORS failure rather than an API Gateway 502 Bad Gateway.', id: 'CORS yang belum disetel menyebabkan blokir di browser, bukan HTTP 502 Bad Gateway.' }
    ],
    keywords: [
      ['HTTP 502 Bad Gateway', 'format respons Lambda Proxy Integration salah', 'Cek statusCode, headers, dan body string'],
      ['Lambda Proxy Integration', 'wajib format JSON proxy', 'HTTP 502 Bad Gateway']
    ],
    tip: {
      en: 'API Gateway errors: 502 = malformed Lambda proxy output · 504 = integration timeout (29 s default) · 429 = throttling.',
      id: 'Error API Gateway: 502 = format output Lambda proxy salah · 504 = timeout (29 dtk default) · 429 = throttling.'
    }
  },
  {
    id: 'dva-d4-02',
    domain: 4,
    task: '4.1',
    q: {
      en: 'A report generation endpoint behind Amazon API Gateway invokes a Lambda function that takes 45 seconds to build a PDF synchronously. Callers consistently receive HTTP 504 Gateway Timeout after about half a minute even though the Lambda timeout is 120 seconds. What is causing the 504 error and how should the developer redesign it?',
      id: 'Endpoint pembuat laporan di belakang Amazon API Gateway memanggil fungsi Lambda yang butuh 45 detik untuk menyusun PDF secara sinkron. Pemanggil selalu menerima HTTP 504 Gateway Timeout setelah sekitar setengah menit meski timeout Lambda adalah 120 detik. Apa penyebab error 504 ini dan bagaimana developer mendesain ulangnya?'
    },
    options: [
      { en: 'Lambda cannot run longer than 29 seconds; move the PDF generator to EC2.', id: 'Lambda tidak bisa berjalan lebih dari 29 detik; pindahkan generator PDF ke EC2.' },
      { en: 'The synchronous call exceeds API Gateway\'s 29-second default integration timeout; switch to an asynchronous pattern (API Gateway → SQS/Step Functions/async Lambda returning 202 Accepted + polling/WebSocket/S3 presigned URL when ready).', id: 'Panggilan sinkron melewati integration timeout default API Gateway 29 detik; ubah ke pola asinkron (API Gateway → SQS/Step Functions/async Lambda mengembalikan 202 Accepted + polling/WebSocket/S3 presigned URL saat selesai).' },
      { en: 'Enable API Gateway caching with a 3,600-second TTL so the 45-second call finishes faster.', id: 'Aktifkan caching API Gateway dengan TTL 3.600 detik agar panggilan 45 detik selesai lebih cepat.' },
      { en: 'Attach an API key and Usage Plan to remove the integration timeout.', id: 'Pasang API key dan Usage Plan untuk menghapus integration timeout.' }
    ],
    answer: 1,
    why: {
      en: 'API Gateway has an integration timeout of 29 seconds by default, so synchronous 45-second PDF generation triggers HTTP 504 Gateway Timeout. Decoupling with SQS/Step Functions/async Lambda and returning 202 Accepted immediately is the resilient cloud-native fix.',
      id: 'API Gateway memiliki integration timeout 29 detik secara default, sehingga proses sinkron 45 detik memicu HTTP 504 Gateway Timeout. Mengubahnya ke pola asinkron (SQS/Step Functions/async Lambda + 202 Accepted) adalah solusi cloud-native terbaik.'
    },
    wrong: [
      { en: 'Lambda supports execution timeouts up to 900 seconds (15 minutes); the timeout occurs at API Gateway.', id: 'Lambda mendukung timeout hingga 900 detik (15 menit); timeout terjadi di sisi API Gateway.' },
      { en: '', id: '' },
      { en: 'Caching does not help an uncached 45-second PDF generation request beat the 29-second default timeout.', id: 'Caching tidak mempercepat proses pembuatan PDF baru yang butuh 45 detik.' },
      { en: 'Usage plans govern throttling/quotas, not integration timeout behavior.', id: 'Usage plans mengatur throttling/kuota, bukan integration timeout.' }
    ],
    keywords: [
      ['45 seconds to build a PDF synchronously', 'melewati integration timeout default API GW 29 detik', 'HTTP 504 Gateway Timeout'],
      ['HTTP 504 Gateway Timeout', 'ubah alur panjang menjadi asinkron', 'API GW → SQS/Step Functions/async Lambda (202 Accepted)']
    ],
    tip: {
      en: 'API Gateway 504 Gateway Timeout (29 s default integration timeout) → decouple long jobs asynchronously (202 Accepted).',
      id: 'API Gateway 504 Gateway Timeout (integration timeout 29 dtk default) → ubah pekerjaan panjang menjadi asinkron (202 Accepted).'
    }
  },
  {
    id: 'dva-d4-03',
    domain: 4,
    task: '4.1',
    q: {
      en: 'A production Lambda function emits 5,000 invocations per second and needs to publish a custom business metric (OrdersProcessed and CheckoutLatencyMs) to Amazon CloudWatch WITHOUT adding synchronous PutMetricData network latency or risking API throttling on every invocation. Which approach should the developer implement?',
      id: 'Fungsi Lambda produksi menerima 5.000 invokasi per detik dan perlu mengirim metrik bisnis kustom (OrdersProcessed dan CheckoutLatencyMs) ke Amazon CloudWatch TANPA menambah latensi jaringan panggilan PutMetricData sinkron maupun risiko throttling API di tiap invokasi. Pendekatan mana yang harus diterapkan developer?'
    },
    options: [
      { en: 'Call cloudwatch:PutMetricData synchronously inside the handler on every single invocation.', id: 'Panggil cloudwatch:PutMetricData secara sinkron di dalam handler pada setiap invokasi.' },
      { en: 'Write metrics to a local file in /tmp and email it hourly.', id: 'Tulis metrik ke file lokal di /tmp lalu kirim lewat email tiap jam.' },
      { en: 'Emit structured JSON logs using Amazon CloudWatch Embedded Metric Format (EMF) to stdout (e.g., via Powertools for AWS Lambda) so CloudWatch extracts custom metrics asynchronously.', id: 'Kirim log JSON terstruktur memakai Amazon CloudWatch Embedded Metric Format (EMF) ke stdout (mis. via Powertools for AWS Lambda) agar CloudWatch mengekstrak custom metrics secara asinkron.' },
      { en: 'Use AWS CloudTrail Management Events to track OrdersProcessed.', id: 'Gunakan AWS CloudTrail Management Events untuk melacak OrdersProcessed.' }
    ],
    answer: 2,
    why: {
      en: 'CloudWatch Embedded Metric Format (EMF) embeds metric directives inside structured JSON log lines written to stdout. CloudWatch parses and publishes the custom metrics asynchronously with zero extra network call overhead in Lambda.',
      id: 'CloudWatch Embedded Metric Format (EMF) menyisipkan definisi metrik di dalam log JSON terstruktur ke stdout sehingga CloudWatch mengekstrak custom metrics secara asinkron tanpa menambah latensi panggilan API di Lambda.'
    },
    wrong: [
      { en: 'Calling PutMetricData synchronously on 5,000 invocations/second adds network latency, increases billed Lambda duration, and risks throttling.', id: 'Memanggil PutMetricData sinkron di 5.000 invokasi/detik menambah latensi, durasi tagihan Lambda, dan risiko throttling.' },
      { en: '/tmp is ephemeral per container and is not collected by CloudWatch as metrics.', id: '/tmp bersifat sementara per kontainer dan tidak otomatis dikumpulkan menjadi metrik CloudWatch.' },
      { en: '', id: '' },
      { en: 'CloudTrail records AWS control-plane/data API audit calls, not custom application business metrics.', id: 'CloudTrail mencatat jejak audit API AWS, bukan custom business metrics aplikasi.' }
    ],
    keywords: [
      ['custom business metric', 'kirim custom metric asinkron lewat log JSON', 'CloudWatch Embedded Metric Format (EMF)'],
      ['WITHOUT adding synchronous PutMetricData network latency', 'ekstraksi metrik asinkron tanpa API call tambahan', 'CloudWatch EMF']
    ],
    tip: {
      en: 'Custom metrics from high-throughput Lambda with zero extra API latency → CloudWatch Embedded Metric Format (EMF).',
      id: 'Custom metrics dari Lambda trafik tinggi tanpa latensi API ekstra → CloudWatch Embedded Metric Format (EMF).'
    }
  },
  {
    id: 'dva-d4-04',
    domain: 4,
    task: '4.1',
    q: {
      en: 'During an incident, a developer needs to search across 10 different CloudWatch Log Groups simultaneously, filter JSON log lines where statusCode >= 500, and aggregate the error count by serviceName in 5-minute buckets. Which CloudWatch feature handles this interactive query natively?',
      id: 'Saat terjadi insiden, seorang developer perlu mencari lintas 10 CloudWatch Log Groups secara bersamaan, menyaring baris log JSON dengan statusCode >= 500, dan mengagregasi jumlah error per serviceName dalam interval 5 menit. Fitur CloudWatch mana yang menangani query interaktif ini secara native?'
    },
    options: [
      { en: 'CloudWatch Synthetics Canaries', id: 'CloudWatch Synthetics Canaries' },
      { en: 'AWS CloudTrail Event History', id: 'AWS CloudTrail Event History' },
      { en: 'CloudWatch Metric Math', id: 'CloudWatch Metric Math' },
      { en: 'Amazon CloudWatch Logs Insights', id: 'Amazon CloudWatch Logs Insights' }
    ],
    answer: 3,
    why: {
      en: 'CloudWatch Logs Insights natively queries multiple CloudWatch Log Groups simultaneously, automatically parses JSON log fields, and supports filter, stats, sort, and bin() aggregations for fast root cause analysis.',
      id: 'CloudWatch Logs Insights secara native melakukan query lintas banyak CloudWatch Log Groups sekaligus, mem-parsing field JSON otomatis, serta mendukung filter, stats, sort, dan bin() untuk root cause analysis cepat.'
    },
    wrong: [
      { en: 'CloudWatch Synthetics runs scripted browser/API availability checks rather than querying log groups.', id: 'CloudWatch Synthetics menjalankan uji ketersediaan endpoint terjadwal, bukan query log.' },
      { en: 'CloudTrail Event History shows AWS account API audit events, not application JSON logs in CloudWatch.', id: 'CloudTrail Event History hanya menampilkan event audit API AWS, bukan log aplikasi di CloudWatch.' },
      { en: 'Metric Math performs arithmetic across existing CloudWatch metrics, not ad-hoc JSON log searching.', id: 'Metric Math melakukan perhitungan atas metrik yang sudah ada, bukan pencarian teks/JSON di log.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['search across 10 different CloudWatch Log Groups', 'query interaktif lintas log group', 'CloudWatch Logs Insights'],
      ['filter JSON log lines where statusCode >= 500', 'auto-parse JSON + filter + stats by bin(5m)', 'CloudWatch Logs Insights']
    ],
    tip: {
      en: 'Interactive ad-hoc filtering, parsing & aggregating across CloudWatch Log Groups → CloudWatch Logs Insights.',
      id: 'Filter, parsing JSON, dan agregasi cepat lintas CloudWatch Log Groups → CloudWatch Logs Insights.'
    }
  },
  {
    id: 'dva-d4-05',
    domain: 4,
    task: '4.1',
    q: {
      en: 'A DynamoDB table is experiencing intermittent ProvisionedThroughputExceededException throttling spikes, and the developer suspects a handful of hot partition keys are receiving disproportionate traffic. Which CloudWatch feature reveals the most frequently accessed and most throttled DynamoDB keys?',
      id: 'Sebuah tabel DynamoDB mengalami lonjakan throttling ProvisionedThroughputExceededException sesekali, dan developer mencurigai segelintir hot partition keys menerima trafik tidak proporsional. Fitur CloudWatch mana yang menampilkan key DynamoDB yang paling sering diakses dan paling sering terkena throttling?'
    },
    options: [
      { en: 'Amazon CloudWatch Contributor Insights for DynamoDB', id: 'Amazon CloudWatch Contributor Insights for DynamoDB' },
      { en: 'Amazon CloudWatch Synthetics', id: 'Amazon CloudWatch Synthetics' },
      { en: 'AWS CodeBuild Test Reports', id: 'AWS CodeBuild Test Reports' },
      { en: 'AWS Config Conformance Packs', id: 'AWS Config Conformance Packs' }
    ],
    answer: 0,
    why: {
      en: 'CloudWatch Contributor Insights for DynamoDB automatically surfaces the top-N most accessed and most throttled partition and sort keys in real time, making hot-key root cause analysis straightforward.',
      id: 'CloudWatch Contributor Insights for DynamoDB otomatis menampilkan top-N partition key dan sort key yang paling sering diakses dan terkena throttling secara real-time, memudahkan identifikasi hot key.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'CloudWatch Synthetics monitors external URLs/APIs with canary scripts and cannot inspect DynamoDB partition key distribution.', id: 'CloudWatch Synthetics memantau endpoint eksternal, bukan distribusi key DynamoDB.' },
      { en: 'CodeBuild Test Reports display CI unit test results.', id: 'CodeBuild Test Reports hanya menampilkan hasil unit test CI.' },
      { en: 'AWS Config Conformance Packs audit compliance rules, not DynamoDB hot partition keys.', id: 'AWS Config Conformance Packs mengevaluasi kepatuhan konfigurasi, bukan hot key DynamoDB.' }
    ],
    keywords: [
      ['hot partition keys', 'temukan key DynamoDB paling panas / sering di-throttle', 'CloudWatch Contributor Insights'],
      ['most frequently accessed and most throttled DynamoDB keys', 'analisis top-N kontributor trafik', 'CloudWatch Contributor Insights for DynamoDB']
    ],
    tip: {
      en: 'Identify top-N DynamoDB hot / throttled partition keys → CloudWatch Contributor Insights for DynamoDB.',
      id: 'Temukan top-N hot / throttled partition keys di DynamoDB → CloudWatch Contributor Insights for DynamoDB.'
    }
  },
  {
    id: 'dva-d4-06',
    domain: 4,
    task: '4.1',
    q: {
      en: 'An operations team wants out-of-the-box application performance monitoring (APM) dashboards in Amazon CloudWatch showing service-level latency, fault/error rates, dependency maps, and Service Level Objectives (SLOs) across its microservices without building custom dashboards from scratch. Which CloudWatch capability provides this?',
      id: 'Tim operasi menginginkan dashboard application performance monitoring (APM) siap pakai di Amazon CloudWatch yang menampilkan latensi level layanan, tingkat fault/error, peta dependensi, dan Service Level Objectives (SLO) lintas microservice tanpa membangun dashboard kustom dari nol. Kapabilitas CloudWatch mana yang menyediakan ini?'
    },
    options: [
      { en: 'CloudWatch Billing Alarms', id: 'CloudWatch Billing Alarms' },
      { en: 'Amazon CloudWatch Application Signals', id: 'Amazon CloudWatch Application Signals' },
      { en: 'Amazon S3 Storage Lens', id: 'Amazon S3 Storage Lens' },
      { en: 'AWS Trusted Advisor', id: 'AWS Trusted Advisor' }
    ],
    answer: 1,
    why: {
      en: 'Amazon CloudWatch Application Signals provides managed APM for AWS applications, automatically correlating standardized application metrics, traces, dependency maps, and SLO monitoring.',
      id: 'Amazon CloudWatch Application Signals menyediakan APM terkelola untuk aplikasi AWS yang otomatis menampilkan metrik latensi/fault standar, trace, peta dependensi, dan pemantauan SLO.'
    },
    wrong: [
      { en: 'Billing Alarms track estimated monthly AWS charges, not microservice APM/SLOs.', id: 'Billing Alarms hanya memantau estimasi biaya bulanan AWS, bukan APM/SLO.' },
      { en: '', id: '' },
      { en: 'S3 Storage Lens analyzes S3 storage usage and cost trends, not microservice APM.', id: 'S3 Storage Lens menganalisis pemakaian penyimpanan S3, bukan APM aplikasi.' },
      { en: 'Trusted Advisor provides account best-practice checks rather than real-time APM SLO dashboards.', id: 'Trusted Advisor memberi rekomendasi best practice akun, bukan dashboard APM/SLO real-time.' }
    ],
    keywords: [
      ['application performance monitoring (APM)', 'APM & SLO siap pakai di CloudWatch', 'CloudWatch Application Signals'],
      ['Service Level Objectives (SLOs)', 'pantau kesehatan layanan, latensi & dependensi', 'CloudWatch Application Signals']
    ],
    tip: {
      en: 'Managed CloudWatch APM with prebuilt latency/fault views, service maps, and SLOs → CloudWatch Application Signals.',
      id: 'APM terkelola di CloudWatch dengan tampilan latensi/fault, peta layanan, dan SLO → CloudWatch Application Signals.'
    }
  },
  {
    id: 'dva-d4-07',
    domain: 4,
    task: '4.1',
    q: {
      en: 'An AWS CodeDeploy EC2 deployment fails during the ApplicationStart lifecycle hook on one EC2 instance in an Auto Scaling Group. Where should the developer look FIRST to inspect the exact lifecycle script stdout/stderr failure message?',
      id: 'Sebuah deployment EC2 AWS CodeDeploy gagal pada lifecycle hook ApplicationStart di satu instance EC2 dalam Auto Scaling Group. Di mana developer harus memeriksa PERTAMA KALI untuk melihat pesan error stdout/stderr skrip lifecycle yang tepat?'
    },
    options: [
      { en: 'AWS CloudTrail Management Events', id: 'AWS CloudTrail Management Events' },
      { en: 'Amazon Route 53 Resolver Query Logs', id: 'Amazon Route 53 Resolver Query Logs' },
      { en: 'The CodeDeploy Deployment Details console (View Events for that instance) and the CodeDeploy agent/deployment logs on the instance (or streamed to CloudWatch Logs)', id: 'Konsol CodeDeploy Deployment Details (View Events pada instance tersebut) serta log CodeDeploy agent/deployment di instance (atau yang dialirkan ke CloudWatch Logs)' },
      { en: 'Amazon S3 Access Analyzer', id: 'Amazon S3 Access Analyzer' }
    ],
    answer: 2,
    why: {
      en: 'CodeDeploy Deployment Details (View Events) reports the exact failing lifecycle hook and error snippet, while the CodeDeploy agent logs (/var/log/aws/codedeploy-agent/ and deployment-logs/codedeploy-agent-deployments.log, ideally shipped to CloudWatch Logs) contain the full script stdout/stderr.',
      id: 'CodeDeploy Deployment Details (View Events) menampilkan hook yang gagal dan ringkasan error, sedangkan log CodeDeploy agent di instance (atau yang dikirim ke CloudWatch Logs) berisi stdout/stderr lengkap skripnya.'
    },
    wrong: [
      { en: 'CloudTrail logs AWS API calls (like CreateDeployment), not EC2 shell script stdout/stderr.', id: 'CloudTrail hanya mencatat panggilan API AWS, bukan stdout/stderr skrip di dalam EC2.' },
      { en: 'Route 53 query logs record DNS lookups, not CodeDeploy script failures.', id: 'Log query Route 53 mencatat lookup DNS, bukan kegagalan skrip CodeDeploy.' },
      { en: '', id: '' },
      { en: 'S3 Access Analyzer checks bucket permissions, not EC2 deployment hook scripts.', id: 'S3 Access Analyzer memeriksa izin bucket S3, bukan skrip deployment EC2.' }
    ],
    keywords: [
      ['CodeDeploy EC2 deployment fails during the ApplicationStart', 'troubleshooting kegagalan hook deployment', 'CodeDeploy View Events + agent/deployment logs'],
      ['exact lifecycle script stdout/stderr failure message', 'log output layanan deployment', 'CodeDeploy agent logs / CloudWatch Logs']
    ],
    tip: {
      en: 'Troubleshoot deployment failures via service output logs: CFN Events, CodeBuild logs, CodeDeploy View Events + agent logs.',
      id: 'Debug kegagalan deploy lewat log output layanannya: CFN Events, CodeBuild logs, CodeDeploy View Events + agent logs.'
    }
  },
  {
    id: 'dva-d4-08',
    domain: 4,
    task: '4.1',
    q: {
      en: 'An AWS CloudFormation stack update fails and rolls back with ROLLBACK_COMPLETE. A developer opens the CloudFormation Events tab and sees 25 events. How should the developer identify the true root cause of the failure?',
      id: 'Update stack AWS CloudFormation gagal dan melakukan rollback dengan status ROLLBACK_COMPLETE. Seorang developer membuka tab CloudFormation Events dan melihat 25 event. Bagaimana developer menemukan akar masalah sebenarnya dari kegagalan tersebut?'
    },
    options: [
      { en: 'Read only the very latest event at the top (ROLLBACK_COMPLETE).', id: 'Baca hanya event paling baru di paling atas (ROLLBACK_COMPLETE).' },
      { en: 'Delete the stack immediately so CloudFormation prints the root cause afterward.', id: 'Hapus stack segera agar CloudFormation mencetak akar masalah setelahnya.' },
      { en: 'Run aws sts get-caller-identity to view stack resource errors.', id: 'Jalankan aws sts get-caller-identity untuk melihat error resource stack.' },
      { en: 'Scroll down in the CloudFormation Events tab to locate the FIRST resource event marked CREATE_FAILED or UPDATE_FAILED (chronologically earliest failure) and read its Status Reason.', id: 'Gulir ke bawah di tab CloudFormation Events untuk mencari event resource PERTAMA berstatus CREATE_FAILED atau UPDATE_FAILED (kegagalan paling awal secara kronologis) lalu baca kolom Status Reason-nya.' }
    ],
    answer: 3,
    why: {
      en: 'CloudFormation Events are listed newest-first. Because one failing resource triggers cascading cancellations and rollback events above it, the true root cause is the earliest (first chronologically) CREATE_FAILED or UPDATE_FAILED event and its Status Reason.',
      id: 'Tab CloudFormation Events diurutkan dari yang terbaru. Karena satu kegagalan memicu rentetan pembatalan dan rollback di atasnya, akar masalah sejatinya adalah event CREATE_FAILED atau UPDATE_FAILED yang paling awal secara kronologis beserta Status Reason-nya.'
    },
    wrong: [
      { en: 'The top ROLLBACK_COMPLETE event only confirms rollback finished and hides the original resource error.', id: 'Event paling atas ROLLBACK_COMPLETE hanya menandakan rollback selesai, bukan penyebab awalnya.' },
      { en: 'Deleting a stack removes it rather than revealing a clearer error than the Events tab already has.', id: 'Menghapus stack tidak memberi info lebih jelas daripada membaca tab Events.' },
      { en: 'sts get-caller-identity returns caller ARN/account and does not show CloudFormation stack errors.', id: 'sts get-caller-identity hanya menampilkan identitas pemanggil, bukan error CloudFormation.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['CloudFormation stack update fails', 'troubleshoot error deployment IaC', 'Tab CloudFormation Events'],
      ['true root cause of the failure', 'cari kegagalan pertama secara kronologis', 'Event pertama CREATE_FAILED / UPDATE_FAILED + Status Reason']
    ],
    tip: {
      en: 'CloudFormation failure root cause → find the EARLIEST CREATE_FAILED / UPDATE_FAILED event in the Events tab.',
      id: 'Akar masalah kegagalan CloudFormation → cari event CREATE_FAILED / UPDATE_FAILED PALING AWAL di tab Events.'
    }
  },
  {
    id: 'dva-d4-09',
    domain: 4,
    task: '4.2',
    q: {
      en: 'An order-processing API instrumented with AWS X-Ray needs to let engineers filter and search traces in the X-Ray console by customerId and orderTier, while also attaching a large nested shopping-cart debug JSON payload that does NOT need to be searchable. How should these two pieces of data be recorded in X-Ray?',
      id: 'API pemrosesan pesanan yang diinstrumentasi dengan AWS X-Ray perlu memungkinkan engineer memfilter dan mencari trace di konsol X-Ray berdasarkan customerId dan orderTier, sekaligus menyertakan payload JSON debug keranjang belanja bersarang yang TIDAK perlu dicari. Bagaimana kedua data ini harus dicatat di X-Ray?'
    },
    options: [
      { en: 'Record customerId and orderTier as X-Ray Annotations (indexed and filterable), and record the large nested cart JSON as X-Ray Metadata (not indexed).', id: 'Catat customerId dan orderTier sebagai X-Ray Annotations (diindeks dan bisa difilter), lalu catat JSON keranjang besar tersebut sebagai X-Ray Metadata (tidak diindeks).' },
      { en: 'Record customerId and orderTier as X-Ray Metadata, and record the nested cart JSON as X-Ray Annotations.', id: 'Catat customerId dan orderTier sebagai X-Ray Metadata, lalu catat JSON keranjang sebagai X-Ray Annotations.' },
      { en: 'Store both inside X-Ray Sampling Rules.', id: 'Simpan keduanya di dalam X-Ray Sampling Rules.' },
      { en: 'Write both only to /tmp on the server because X-Ray cannot attach custom key-value data.', id: 'Tulis keduanya hanya ke /tmp di server karena X-Ray tidak bisa menampung data key-value kustom.' }
    ],
    answer: 0,
    why: {
      en: 'In AWS X-Ray, Annotations are simple key-value pairs that ARE indexed for filter expressions (e.g., annotation.customerId = "c-42"), whereas Metadata holds arbitrary nested JSON for inspection when viewing a trace and is NOT indexed.',
      id: 'Di AWS X-Ray, Annotations adalah pasangan key-value yang DIINDEKS sehingga bisa difilter/dicari, sedangkan Metadata menyimpan JSON bebas untuk dilihat saat membuka trace dan TIDAK diindeks.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'Metadata is NOT indexed and cannot be used in X-Ray trace filter queries, and Annotations only accept primitive values (string/number/boolean), not large nested JSON.', id: 'Metadata TIDAK diindeks sehingga tidak bisa dicari di filter trace, dan Annotations hanya menerima nilai sederhana bukan JSON bersarang besar.' },
      { en: 'Sampling Rules decide what percentage of requests get traced, not per-request attributes.', id: 'Sampling Rules hanya menentukan persentase request yang di-trace.' },
      { en: 'X-Ray explicitly supports custom Annotations and Metadata on segments and subsegments.', id: 'X-Ray secara native mendukung Annotations dan Metadata pada segments/subsegments.' }
    ],
    keywords: [
      ['filter and search traces in the X-Ray console', 'diindeks & bisa difilter di X-Ray', 'X-Ray Annotations'],
      ['large nested shopping-cart debug JSON payload that does NOT need to be searchable', 'tidak diindeks, hanya info debug', 'X-Ray Metadata']
    ],
    tip: {
      en: 'X-Ray: Annotations = indexed & searchable/filterable. Metadata = NOT indexed (arbitrary debug JSON).',
      id: 'X-Ray: Annotations = diindeks & bisa difilter. Metadata = TIDAK diindeks (JSON debug tambahan).'
    }
  },
  {
    id: 'dva-d4-10',
    domain: 4,
    task: '4.2',
    q: {
      en: 'A developer is starting a brand-new set of distributed microservices on AWS (Lambda + ECS) and wants to instrument traces and metrics using the vendor-neutral open standard currently recommended by AWS for new instrumentation, while still exporting traces to AWS X-Ray and metrics to Amazon CloudWatch. What should they use?',
      id: 'Seorang developer memulai serangkaian microservice terdistribusi baru di AWS (Lambda + ECS) dan ingin menginstrumentasi traces dan metrik memakai standar terbuka vendor-neutral yang saat ini direkomendasikan AWS untuk instrumentasi baru, sambil tetap mengirim trace ke AWS X-Ray dan metrik ke Amazon CloudWatch. Apa yang harus mereka gunakan?'
    },
    options: [
      { en: 'Proprietary custom UDP log scripts writing to Amazon S3', id: 'Skrip log UDP kustom proprietary yang menulis ke Amazon S3' },
      { en: 'OpenTelemetry with AWS Distro for OpenTelemetry (ADOT) SDKs/collectors', id: 'OpenTelemetry dengan SDK/collector AWS Distro for OpenTelemetry (ADOT)' },
      { en: 'AWS CloudTrail Data Events only', id: 'AWS CloudTrail Data Events saja' },
      { en: 'Amazon EventBridge Schema Registry', id: 'Amazon EventBridge Schema Registry' }
    ],
    answer: 1,
    why: {
      en: 'AWS recommends OpenTelemetry—and provides the AWS-supported AWS Distro for OpenTelemetry (ADOT)—for new application instrumentation, seamlessly exporting traces to X-Ray and metrics to CloudWatch or Prometheus.',
      id: 'AWS merekomendasikan OpenTelemetry (melalui AWS Distro for OpenTelemetry / ADOT) untuk instrumentasi aplikasi baru karena standar, vendor-neutral, dan bisa mengirim trace ke X-Ray serta metrik ke CloudWatch.'
    },
    wrong: [
      { en: 'Custom UDP scripts to S3 do not provide distributed trace correlation or standardized observability.', id: 'Skrip UDP kustom ke S3 tidak memberi korelasi trace terdistribusi atau standar observabilitas.' },
      { en: '', id: '' },
      { en: 'CloudTrail Data Events audit AWS API calls and do not instrument application code spans/metrics.', id: 'CloudTrail Data Events mengaudit panggilan API AWS, bukan instrumentasi span/metrik kode.' },
      { en: 'EventBridge Schema Registry manages event payload schemas, not distributed tracing/metrics.', id: 'EventBridge Schema Registry mengelola skema event, bukan tracing/metrik.' }
    ],
    keywords: [
      ['vendor-neutral open standard currently recommended by AWS for new instrumentation', 'rekomendasi resmi AWS untuk instrumentasi baru', 'OpenTelemetry (ADOT)'],
      ['exporting traces to AWS X-Ray and metrics to Amazon CloudWatch', 'collector & SDK standar', 'AWS Distro for OpenTelemetry (ADOT)']
    ],
    tip: {
      en: 'AWS recommends OpenTelemetry (AWS Distro for OpenTelemetry / ADOT) for new distributed tracing & metrics instrumentation.',
      id: 'AWS merekomendasikan OpenTelemetry (ADOT) untuk instrumentasi trace & metrik aplikasi baru.'
    }
  },
  {
    id: 'dva-d4-11',
    domain: 4,
    task: '4.2',
    q: {
      en: 'A high-volume API on Amazon ECS traces 100% of incoming requests with AWS X-Ray, causing unexpectedly high X-Ray ingestion costs. Engineers want to capture 1 trace per second plus 5% of remaining traffic on normal routes, while still tracing 100% of requests to /checkout. How should they configure X-Ray?',
      id: 'API bervolume tinggi di Amazon ECS melacak 100% request masuk dengan AWS X-Ray sehingga biaya X-Ray membengkak tak terduga. Engineer ingin merekam 1 trace per detik plus 5% sisa trafik pada route normal, sementara tetap melacak 100% request ke /checkout. Bagaimana mereka harus mengonfigurasi X-Ray?'
    },
    options: [
      { en: 'Uninstall the X-Ray daemon from 95% of ECS tasks.', id: 'Copot X-Ray daemon dari 95% task ECS.' },
      { en: 'Convert all X-Ray Segments into X-Ray Metadata.', id: 'Ubah semua X-Ray Segments menjadi X-Ray Metadata.' },
      { en: 'Configure AWS X-Ray Sampling Rules (a high-priority rule matching URL path /checkout with 100% rate, and a lower-priority default rule with reservoir 1/s and fixed rate 5%).', id: 'Konfigurasikan AWS X-Ray Sampling Rules (aturan prioritas tinggi untuk URL path /checkout dengan rate 100%, dan aturan default prioritas lebih rendah dengan reservoir 1/dtk dan fixed rate 5%).' },
      { en: 'Lower CloudWatch Logs retention to 1 day.', id: 'Turunkan retensi CloudWatch Logs menjadi 1 hari.' }
    ],
    answer: 2,
    why: {
      en: 'AWS X-Ray Sampling Rules control how many requests are recorded using a reservoir (minimum traces/second) and fixed percentage rate, and can match specific URL paths (like /checkout at 100%) without changing code.',
      id: 'AWS X-Ray Sampling Rules mengatur jumlah request yang direkam lewat reservoir (minimal trace/detik) dan persentase tetap, serta dapat dibedakan per URL path (mis. /checkout 100%) tanpa ubah kode.'
    },
    wrong: [
      { en: 'Removing the daemon from most tasks would drop 95% of /checkout traces as well.', id: 'Mencopot daemon dari sebagian besar task ikut menghilangkan 95% trace /checkout.' },
      { en: 'Segments are fundamental trace units and cannot be converted into Metadata to save sampling costs.', id: 'Segment adalah unit dasar trace dan tidak bisa diubah menjadi Metadata untuk menghemat sampling.' },
      { en: '', id: '' },
      { en: 'CloudWatch Logs retention does not affect X-Ray trace ingestion volume or cost.', id: 'Retensi CloudWatch Logs tidak memengaruhi volume maupun biaya X-Ray.' }
    ],
    keywords: [
      ['1 trace per second plus 5% of remaining traffic', 'reservoir + fixed rate di X-Ray', 'X-Ray Sampling Rules'],
      ['100% of requests to /checkout', 'aturan sampling per URL path', 'AWS X-Ray Sampling Rules']
    ],
    tip: {
      en: 'Control X-Ray trace volume/cost or trace critical paths at 100% → X-Ray Sampling Rules (reservoir + fixed rate).',
      id: 'Atur biaya/volume trace X-Ray atau trace path kritis 100% → X-Ray Sampling Rules.'
    }
  },
  {
    id: 'dva-d4-12',
    domain: 4,
    task: '4.2',
    q: {
      en: 'A financial trading service needs to emit a custom latency metric every 1 second so operations can detect micro-bursts and trigger alarms within seconds instead of waiting for standard 1-minute metric intervals. How should the developer publish this metric to CloudWatch?',
      id: 'Layanan trading keuangan perlu mengirim custom metric latensi setiap 1 detik agar tim operasi bisa mendeteksi lonjakan singkat dan memicu alarm dalam hitungan detik alih-alih menunggu interval standar 1 menit. Bagaimana developer harus mengirim metrik ini ke CloudWatch?'
    },
    options: [
      { en: 'Standard CloudWatch PutMetricData with StorageResolution set to 60.', id: 'CloudWatch PutMetricData standar dengan StorageResolution bernilai 60.' },
      { en: 'AWS CloudTrail Insights.', id: 'AWS CloudTrail Insights.' },
      { en: 'Amazon S3 Server Access Logging.', id: 'Amazon S3 Server Access Logging.' },
      { en: 'CloudWatch High-Resolution Custom Metrics by calling PutMetricData with StorageResolution set to 1 (1-second granularity) and creating a high-resolution CloudWatch Alarm.', id: 'CloudWatch High-Resolution Custom Metrics dengan memanggil PutMetricData berparameter StorageResolution = 1 (granularitas 1 detik) lalu membuat CloudWatch Alarm beresolusi tinggi.' }
    ],
    answer: 3,
    why: {
      en: 'CloudWatch supports High-Resolution Custom Metrics down to 1-second granularity by specifying StorageResolution=1 in PutMetricData, allowing sub-minute alarms (e.g., 10-second or 30-second periods).',
      id: 'CloudWatch mendukung High-Resolution Custom Metrics hingga granularitas 1 detik lewat StorageResolution=1 pada PutMetricData, memungkinkan alarm sub-menit (mis. evaluasi tiap 10 atau 30 detik).'
    },
    wrong: [
      { en: 'StorageResolution=60 is standard 1-minute resolution and cannot track 1-second micro-bursts.', id: 'StorageResolution=60 adalah resolusi standar 1 menit, bukan 1 detik.' },
      { en: 'CloudTrail Insights detects unusual AWS API call rates, not 1-second custom trading latency metrics.', id: 'CloudTrail Insights mendeteksi anomali panggilan API AWS, bukan metrik latensi 1 detik.' },
      { en: 'S3 Server Access Logs are best-effort delayed logs, not 1-second metrics.', id: 'S3 Server Access Logs dikirim dengan jeda best-effort, bukan metrik 1 detik.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['custom latency metric every 1 second', 'metrik kustom beresolusi tinggi (1 detik)', 'PutMetricData StorageResolution=1'],
      ['trigger alarms within seconds', 'alarm sub-menit', 'High-Resolution Custom Metrics']
    ],
    tip: {
      en: 'Sub-minute / 1-second custom metrics → CloudWatch PutMetricData with StorageResolution=1.',
      id: 'Custom metrics sub-menit / 1 detik → CloudWatch PutMetricData dengan StorageResolution=1.'
    }
  },
  {
    id: 'dva-d4-13',
    domain: 4,
    task: '4.2',
    q: {
      en: 'A legacy Java service writes unstructured plain-text lines containing "PAYMENT_DECLINED" to a CloudWatch Log Group and cannot be modified immediately. The team wants to track the rate of "PAYMENT_DECLINED" occurrences on a dashboard and send an alert email whenever more than 20 occur in 5 minutes. What is the FASTEST no-code-change solution?',
      id: 'Layanan Java legacy menulis baris teks polos berisi "PAYMENT_DECLINED" ke CloudWatch Log Group dan belum bisa diubah kodenya sekarang. Tim ingin memantau laju kemunculan "PAYMENT_DECLINED" di dashboard dan mengirim email alert jika terjadi lebih dari 20 kali dalam 5 menit. Apa solusi TERCEPAT tanpa ubah kode?'
    },
    options: [
      { en: 'Create a CloudWatch Logs Metric Filter matching "PAYMENT_DECLINED" to publish a custom CloudWatch Metric, then attach a CloudWatch Alarm (> 20 in 5 min) that notifies an Amazon SNS topic.', id: 'Buat CloudWatch Logs Metric Filter yang mencocokkan "PAYMENT_DECLINED" untuk menerbitkan custom CloudWatch Metric, lalu pasang CloudWatch Alarm (> 20 dalam 5 menit) yang mengirim notifikasi ke topik Amazon SNS.' },
      { en: 'Export the Log Group to Amazon S3 once a day and query it in Athena.', id: 'Ekspor Log Group ke Amazon S3 sekali sehari lalu query dengan Athena.' },
      { en: 'Instrument the Java service with AWS X-Ray Annotations.', id: 'Instrumentasi layanan Java tersebut dengan AWS X-Ray Annotations.' },
      { en: 'Enable CloudFormation Drift Detection on the EC2 instance.', id: 'Aktifkan CloudFormation Drift Detection pada instance EC2.' }
    ],
    answer: 0,
    why: {
      en: 'CloudWatch Logs Metric Filters extract numeric metrics directly from incoming log patterns in real time with zero code changes, which can immediately be graphed and wired to a CloudWatch Alarm → Amazon SNS.',
      id: 'CloudWatch Logs Metric Filters langsung mengubah pola teks di log menjadi metrik CloudWatch secara real-time tanpa ubah kode, lalu bisa langsung digrafikkan dan dihubungkan ke CloudWatch Alarm → Amazon SNS.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'Exporting to S3 once daily cannot alert within 5 minutes.', id: 'Ekspor ke S3 sekali sehari tidak bisa memberi alert dalam 5 menit.' },
      { en: 'Instrumenting the legacy service requires code changes, which the scenario rules out.', id: 'Instrumentasi X-Ray mengharuskan perubahan kode, padahal kode belum bisa diubah.' },
      { en: 'CloudFormation Drift Detection checks IaC drift, not application log patterns.', id: 'CloudFormation Drift Detection hanya memeriksa drift IaC, bukan teks log aplikasi.' }
    ],
    keywords: [
      ['cannot be modified immediately', 'tanpa ubah kode aplikasi legacy', 'CloudWatch Logs Metric Filter'],
      ['more than 20 occur in 5 minutes', 'ubah teks log jadi metrik lalu pasang alarm', 'Metric Filter + CloudWatch Alarm → SNS']
    ],
    tip: {
      en: 'Turn existing log text patterns into real-time metrics/alarms with zero code changes → CloudWatch Logs Metric Filter + Alarm → SNS.',
      id: 'Ubah pola teks log eksisting jadi metrik & alarm real-time tanpa ubah kode → CloudWatch Logs Metric Filter + Alarm → SNS.'
    }
  },
  {
    id: 'dva-d4-14',
    domain: 4,
    task: '4.2',
    q: {
      en: 'A developer enables Active Tracing on an AWS Lambda function and instruments downstream DynamoDB calls using the X-Ray SDK / ADOT, yet NO traces appear in the AWS X-Ray console. What is the MOST likely missing configuration?',
      id: 'Seorang developer mengaktifkan Active Tracing pada fungsi AWS Lambda dan menginstrumentasi panggilan DynamoDB hilir memakai X-Ray SDK / ADOT, tetapi TIDAK ADA trace yang muncul di konsol AWS X-Ray. Konfigurasi apa yang PALING mungkin masih kurang?'
    },
    options: [
      { en: 'The developer forgot to install and run an EC2 X-Ray daemon manually inside the Lambda zip package.', id: 'Developer lupa memasang dan menjalankan X-Ray daemon EC2 secara manual di dalam file zip Lambda.' },
      { en: 'The Lambda execution role is missing X-Ray write permissions (such as xray:PutTraceSegments and xray:PutTelemetryRecords, e.g. AWSXRayDaemonWriteAccess).', id: 'IAM execution role Lambda belum memiliki izin tulis X-Ray (seperti xray:PutTraceSegments dan xray:PutTelemetryRecords, mis. AWSXRayDaemonWriteAccess).' },
      { en: 'Lambda Active Tracing only works when the function is attached to a VPC.', id: 'Lambda Active Tracing hanya bekerja jika fungsi terhubung ke VPC.' },
      { en: 'X-Ray requires DynamoDB Accelerator (DAX) to be enabled.', id: 'X-Ray mewajibkan DynamoDB Accelerator (DAX) aktif.' }
    ],
    answer: 1,
    why: {
      en: 'AWS Lambda automatically runs the X-Ray daemon when Active Tracing is turned on, but the Lambda IAM execution role MUST have xray:PutTraceSegments and xray:PutTelemetryRecords permissions to send trace segments to X-Ray.',
      id: 'AWS Lambda otomatis menjalankan X-Ray daemon saat Active Tracing dinyalakan, tetapi IAM execution role Lambda WAJIB memiliki izin xray:PutTraceSegments dan xray:PutTelemetryRecords agar trace bisa dikirim.'
    },
    wrong: [
      { en: 'Unlike EC2/ECS (where you run the X-Ray daemon / ADOT collector), Lambda manages the X-Ray daemon automatically.', id: 'Berbeda dari EC2/ECS, Lambda menjalankan X-Ray daemon secara otomatis.' },
      { en: '', id: '' },
      { en: 'Lambda Active Tracing works both inside and outside a VPC.', id: 'Lambda Active Tracing bekerja baik di dalam maupun di luar VPC.' },
      { en: 'X-Ray has no dependency on DynamoDB DAX.', id: 'X-Ray tidak bergantung pada DynamoDB DAX.' }
    ],
    keywords: [
      ['enables Active Tracing on an AWS Lambda function', 'daemon otomatis di Lambda, cek izin IAM', 'xray:PutTraceSegments & xray:PutTelemetryRecords'],
      ['NO traces appear in the AWS X-Ray console', 'izin IAM execution role kurang', 'AWSXRayDaemonWriteAccess']
    ],
    tip: {
      en: 'X-Ray traces missing: on Lambda check execution role (xray:PutTraceSegments / PutTelemetryRecords); on EC2/ECS also check X-Ray Daemon / ADOT sidecar.',
      id: 'Trace X-Ray tidak muncul: di Lambda cek izin role (PutTraceSegments/PutTelemetryRecords); di EC2/ECS cek juga X-Ray Daemon / ADOT.'
    }
  },
  {
    id: 'dva-d4-15',
    domain: 4,
    task: '4.2',
    q: {
      en: 'A microservice running on Amazon EKS takes 15 seconds after container startup to load an in-memory pricing cache and connect to RDS. Without extra configuration, Kubernetes immediately routes live traffic to newly started pods, causing HTTP 500 errors for the first 15 seconds. Which Kubernetes/EKS probe fixes this?',
      id: 'Sebuah microservice di Amazon EKS membutuhkan 15 detik setelah startup container untuk memuat cache harga ke memori dan terhubung ke RDS. Tanpa konfigurasi tambahan, Kubernetes langsung mengarahkan trafik live ke pod baru sehingga terjadi error HTTP 500 selama 15 detik pertama. Probe Kubernetes/EKS mana yang memperbaiki ini?'
    },
    options: [
      { en: 'Disable all health checks so pods stay online immediately.', id: 'Matikan semua health check agar pod langsung online.' },
      { en: 'Use only a liveness probe set to fail at 5 seconds so Kubernetes restarts the pod in a loop.', id: 'Gunakan hanya liveness probe yang gagal di detik ke-5 agar Kubernetes me-restart pod berulang kali.' },
      { en: 'Configure a readiness probe (on a /ready endpoint that returns 200 only after cache and DB connections initialize) so traffic is withheld until the pod is truly ready.', id: 'Konfigurasikan readiness probe (pada endpoint /ready yang mengembalikan 200 hanya setelah cache dan koneksi DB siap) sehingga trafik ditahan sampai pod benar-benar siap.' },
      { en: 'Enable X-Ray Sampling Rules on the pod.', id: 'Aktifkan X-Ray Sampling Rules pada pod.' }
    ],
    answer: 2,
    why: {
      en: 'A Kubernetes readiness probe signals when a container is ready to receive traffic; until the readiness probe succeeds, the Service/ALB excludes the pod from endpoints without restarting it (unlike a liveness probe, which restarts unhealthy containers).',
      id: 'Readiness probe memberi tahu kapan container siap menerima trafik; selama readiness probe belum 200, trafik ditahan tanpa me-restart pod (berbeda dengan liveness probe yang me-restart container yang macet).'
    },
    wrong: [
      { en: 'Disabling health checks sends traffic immediately to uninitialized pods and worsens 500 errors.', id: 'Mematikan health check langsung mengirim trafik ke pod yang belum siap dan memperparah error 500.' },
      { en: 'A failing liveness probe kills and restarts the pod before its 15-second warmup finishes (CrashLoopBackOff).', id: 'Liveness probe yang gagal di detik ke-5 akan terus membunuh dan me-restart pod sebelum selesai warmup.' },
      { en: '', id: '' },
      { en: 'X-Ray Sampling Rules control tracing, not pod traffic readiness.', id: 'X-Ray Sampling Rules hanya mengatur tracing, bukan kesiapan trafik pod.' }
    ],
    keywords: [
      ['15 seconds after container startup', 'tahan trafik sampai inisialisasi selesai', 'Readiness probe'],
      ['routes live traffic to newly started pods', 'bedakan readiness probe vs liveness probe', 'EKS / Kubernetes readiness probe']
    ],
    tip: {
      en: 'Hold traffic until warmup/DB init completes → Readiness probe. Restart hung/deadlocked container → Liveness probe.',
      id: 'Tahan trafik sampai warmup selesai → Readiness probe. Restart container yang macet/hang → Liveness probe.'
    }
  },
  {
    id: 'dva-d4-16',
    domain: 4,
    task: '4.2',
    q: {
      en: 'An engineering lead explains to new developers why the team invests in structured JSON logging with correlation IDs, custom metrics, AND distributed tracing together, rather than only setting CPU alarms. How do logging, monitoring, and observability differ?',
      id: 'Seorang engineering lead menjelaskan kepada developer baru mengapa tim berinvestasi pada structured JSON logging dengan correlation ID, custom metrics, DAN distributed tracing bersamaan, bukan sekadar memasang alarm CPU. Apa perbedaan antara logging, monitoring, dan observability?'
    },
    options: [
      { en: 'Logging, monitoring, and observability are identical synonyms for CloudWatch Alarms.', id: 'Logging, monitoring, dan observability adalah sinonim identik untuk CloudWatch Alarms.' },
      { en: 'Monitoring replaces the need for application logs and distributed traces.', id: 'Monitoring menggantikan kebutuhan akan log aplikasi dan distributed traces.' },
      { en: 'Observability only applies to monolithic EC2 servers, whereas logging only applies to Lambda.', id: 'Observability hanya berlaku untuk server EC2 monolitik, sedangkan logging hanya untuk Lambda.' },
      { en: 'Logging records discrete application events; monitoring tracks predefined metrics and alarms for known failure modes; observability combines logs, metrics, and traces so engineers can diagnose novel, unknown failure modes from system outputs.', id: 'Logging mencatat event aplikasi diskret; monitoring memantau metrik & alarm untuk kondisi gagal yang sudah diketahui; observability menggabungkan logs, metrics, dan traces agar engineer bisa mendiagnosis kegagalan baru yang tak terduga.' }
    ],
    answer: 3,
    why: {
      en: 'Logging captures discrete events, monitoring tracks known thresholds/dashboards/alarms, and observability unifies logs + metrics + traces (the three pillars) so teams can ask arbitrary questions to diagnose unknown-unknown production failures.',
      id: 'Logging mencatat event diskret, monitoring memantau metrik & alarm kondisi yang sudah diketahui, dan observability menyatukan tiga pilar (logs + metrics + traces) agar tim bisa melacak akar kegagalan tak terduga.'
    },
    wrong: [
      { en: 'Each term represents a distinct layer of operational visibility rather than being identical to CloudWatch Alarms.', id: 'Ketiganya punya peran berbeda dan bukan sekadar sinonim CloudWatch Alarms.' },
      { en: 'Monitoring alone tells you WHAT broke on known metrics, not WHY across distributed microservices without logs and traces.', id: 'Monitoring saja hanya menunjukkan APA yang melewati ambang batas, bukan MENGAPA tanpa logs dan traces.' },
      { en: 'Observability is especially vital for distributed serverless and microservice architectures, not only monolithic EC2.', id: 'Observability justru sangat krusial bagi arsitektur microservice & serverless terdistribusi.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['How do logging, monitoring, and observability differ', 'tiga pilar observabilitas', 'Logs (event) · Monitoring (known metrics/alarms) · Observability (logs+metrics+traces untuk unknown issues)'],
      ['structured JSON logging with correlation IDs', 'mudahkan korelasi antar microservice', 'Observability']
    ],
    tip: {
      en: 'Logging = events; Monitoring = known metrics & alarms; Observability = logs + metrics + traces to explain unknown failures.',
      id: 'Logging = event; Monitoring = metrik & alarm kondisi diketahui; Observability = logs + metrics + traces untuk melacak masalah tak terduga.'
    }
  },
  {
    id: 'dva-d4-17',
    domain: 4,
    task: '4.3',
    q: {
      en: 'An Amazon SNS topic receives 50,000 order events per minute of many types ("created", "shipped", "cancelled", "refunded"). A subscribed Lambda function only needs to process "refunded" events (2% of traffic), yet currently it is invoked 50,000 times/minute and discards 98% inside code, inflating Lambda costs. What is the BEST optimization?',
      id: 'Sebuah topik Amazon SNS menerima 50.000 event pesanan per menit dari berbagai tipe ("created", "shipped", "cancelled", "refunded"). Fungsi Lambda berlangganan hanya perlu memproses event "refunded" (2% trafik), namun saat ini tetap dipanggil 50.000 kali/menit dan membuang 98% di dalam kode sehingga biaya Lambda membengkak. Apa optimasi TERBAIK?'
    },
    options: [
      { en: 'Attach an Amazon SNS Subscription Filter Policy (attribute-based or payload-based) matching only eventType = "refunded" so SNS drops the other 98% before invoking Lambda.', id: 'Pasang Amazon SNS Subscription Filter Policy (berbasis atribut atau payload) yang hanya mencocokkan eventType = "refunded" sehingga SNS membuang 98% sisanya sebelum memanggil Lambda.' },
      { en: 'Increase the Lambda memory to 10,240 MB so it discards the 98% faster.', id: 'Naikkan memori Lambda menjadi 10.240 MB agar membuang 98% pesan lebih cepat.' },
      { en: 'Switch SNS to SQS Short Polling.', id: 'Ganti SNS menjadi SQS Short Polling.' },
      { en: 'Enable X-Ray Active Tracing to filter out non-refunded messages.', id: 'Aktifkan X-Ray Active Tracing untuk menyaring pesan non-refunded.' }
    ],
    answer: 0,
    why: {
      en: 'SNS Subscription Filter Policies (filtering on message attributes or JSON message body/payload) filter messages at the SNS subscription layer so Lambda is invoked ONLY for matching "refunded" messages, cutting invocations and costs by 98%.',
      id: 'SNS Subscription Filter Policies (berbasis atribut pesan atau payload JSON) menyaring pesan di sisi SNS sehingga Lambda HANYA dipanggil untuk pesan "refunded", memangkas invokasi dan biaya hingga 98%.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'Raising Lambda memory still pays for 50,000 invocations/minute instead of eliminating the unneeded 98%.', id: 'Menaikkan memori Lambda tetap membayar 50.000 invokasi/menit alih-alih menghilangkan 98% panggilan sia-sia.' },
      { en: 'SQS Short Polling increases polling cost and still delivers all messages unless filtered.', id: 'SQS Short Polling justru menambah biaya polling.' },
      { en: 'X-Ray traces requests; it does not filter SNS deliveries.', id: 'X-Ray hanya melacak request, tidak menyaring pengiriman SNS.' }
    ],
    keywords: [
      ['only needs to process "refunded" events (2% of traffic)', 'buang 98% event tak relevan sebelum memanggil Lambda', 'SNS Subscription Filter Policy'],
      ['Amazon SNS topic', 'filter berbasis atribut atau payload', 'SNS Subscription Filter Policy']
    ],
    tip: {
      en: 'Stop Lambda from being invoked for irrelevant SNS messages → SNS Subscription Filter Policy (attribute- or payload-based).',
      id: 'Cegah Lambda dipanggil untuk pesan SNS tak relevan → SNS Subscription Filter Policy (atribut atau payload).'
    }
  },
  {
    id: 'dva-d4-18',
    domain: 4,
    task: '4.3',
    q: {
      en: 'An AWS Lambda function reads records from a DynamoDB Stream via an Event Source Mapping, but it only cares about INSERT events where status = "PRIORITY". Currently Lambda gets invoked for every MODIFY and normal INSERT event, causing unnecessary execution costs. How can the developer filter events BEFORE Lambda is invoked?',
      id: 'Fungsi AWS Lambda membaca record dari DynamoDB Stream lewat Event Source Mapping, tetapi hanya peduli pada event INSERT dengan status = "PRIORITY". Saat ini Lambda dipanggil untuk setiap event MODIFY dan INSERT biasa sehingga menimbulkan biaya eksekusi tak perlu. Bagaimana developer menyaring event SEBELUM Lambda dipanggil?'
    },
    options: [
      { en: 'Write an if-statement at the top of the Lambda handler to return early.', id: 'Tulis pernyataan if di baris awal handler Lambda untuk segera return.' },
      { en: 'Configure Lambda Event Source Mapping Event Filtering (FilterCriteria) matching eventName = INSERT and status = PRIORITY so non-matching records are discarded before invocation.', id: 'Konfigurasikan Lambda Event Source Mapping Event Filtering (FilterCriteria) yang mencocokkan eventName = INSERT dan status = PRIORITY agar record tak cocok dibuang sebelum invokasi.' },
      { en: 'Enable Bisect Batch on Function Error on the Event Source Mapping.', id: 'Aktifkan Bisect Batch on Function Error pada Event Source Mapping.' },
      { en: 'Lower the DynamoDB table RCU to drop unwanted stream records.', id: 'Turunkan RCU tabel DynamoDB untuk membuang record stream tak diinginkan.' }
    ],
    answer: 1,
    why: {
      en: 'Lambda Event Source Mapping Event Filtering (FilterCriteria) evaluates JSON filter patterns on SQS, Kinesis, and DynamoDB Streams records BEFORE invoking your Lambda function—saving invocations and compute cost.',
      id: 'Lambda Event Source Mapping Event Filtering (FilterCriteria) mengevaluasi pola JSON pada record SQS, Kinesis, dan DynamoDB Streams SEBELUM memanggil fungsi Lambda—menghemat invokasi dan biaya compute.'
    },
    wrong: [
      { en: 'Returning early in the handler still invokes and bills Lambda for every irrelevant stream record.', id: 'Return dini di handler tetap memicu dan menagih invokasi Lambda untuk setiap record tak relevan.' },
      { en: '', id: '' },
      { en: 'Bisect Batch on Function Error handles failing batches, not pre-invocation event filtering.', id: 'Bisect Batch on Function Error menangani kegagalan batch, bukan filter sebelum invokasi.' },
      { en: 'Lowering table RCUs causes table read throttling and does not selectively filter DynamoDB Stream events.', id: 'Menurunkan RCU tabel memicu throttling baca, bukan menyaring event DynamoDB Stream.' }
    ],
    keywords: [
      ['DynamoDB Stream via an Event Source Mapping', 'filter record SQS/Kinesis/DDB Streams sebelum invoke', 'Lambda ESM Event Filtering (FilterCriteria)'],
      ['BEFORE Lambda is invoked', 'hemat invokasi & biaya compute', 'Event Source Mapping Event Filtering']
    ],
    tip: {
      en: 'Filter SQS / Kinesis / DynamoDB Streams records BEFORE invoking Lambda → Event Source Mapping Event Filtering (FilterCriteria).',
      id: 'Saring record SQS / Kinesis / DynamoDB Streams SEBELUM memanggil Lambda → Event Source Mapping Event Filtering.'
    }
  },
  {
    id: 'dva-d4-19',
    domain: 4,
    task: '4.3',
    q: {
      en: 'A global product API sits behind Amazon CloudFront and returns localized responses depending on the incoming Accept-Language HTTP header (e.g., en-US, id-ID, ja-JP). Currently, users in Japan occasionally receive cached Indonesian responses. How should the developer fix caching while keeping a high cache hit ratio?',
      id: 'API produk global berada di belakang Amazon CloudFront dan mengembalikan respons terlokalisasi tergantung header HTTP Accept-Language (mis. en-US, id-ID, ja-JP). Saat ini pengguna di Jepang sesekali menerima respons bahasa Indonesia dari cache. Bagaimana developer memperbaiki caching sambil menjaga cache hit ratio tetap tinggi?'
    },
    options: [
      { en: 'Disable CloudFront caching completely on all routes.', id: 'Matikan caching CloudFront sepenuhnya di semua route.' },
      { en: 'Configure CloudFront to include ALL incoming HTTP headers (including User-Agent and Cookie) in the cache key.', id: 'Konfigurasikan CloudFront untuk memasukkan SEMUA header HTTP (termasuk User-Agent dan Cookie) ke dalam cache key.' },
      { en: 'Configure a CloudFront Cache Policy that includes ONLY the Accept-Language header in the cache key (and normalizes/whitelists supported values as needed).', id: 'Konfigurasikan CloudFront Cache Policy yang memasukkan HANYA header Accept-Language ke dalam cache key (dan batasi/normalisasi nilainya sesuai kebutuhan).' },
      { en: 'Switch CloudFront to use Amazon S3 Glacier as the origin.', id: 'Ganti origin CloudFront ke Amazon S3 Glacier.' }
    ],
    answer: 2,
    why: {
      en: 'Adding ONLY the specific Accept-Language header to the CloudFront Cache Policy cache key caches distinct localized versions per language while preventing cache fragmentation from unrelated headers.',
      id: 'Memasukkan HANYA header Accept-Language pada CloudFront Cache Policy membuat tiap bahasa punya entri cache terpisah tanpa memecah cache hit ratio akibat header lain yang tak relevan.'
    },
    wrong: [
      { en: 'Disabling caching sends every request to the origin and destroys latency/cost benefits.', id: 'Mematikan cache mengirim semua request ke origin dan menghilangkan manfaat CDN.' },
      { en: 'Including ALL headers (like unique User-Agent/Cookie values) causes severe cache fragmentation and collapses the cache hit ratio.', id: 'Memasukkan SEMUA header (seperti User-Agent/Cookie) menghancurkan cache hit ratio.' },
      { en: '', id: '' },
      { en: 'S3 Glacier is archival storage and cannot serve live localized API responses.', id: 'S3 Glacier adalah penyimpanan arsip, bukan origin API live.' }
    ],
    keywords: [
      ['depending on the incoming Accept-Language HTTP header', 'cache terpisah berdasarkan header request tertentu', 'CloudFront Cache Policy'],
      ['keeping a high cache hit ratio', 'masukkan HANYA header spesifik ke cache key', 'Cache key hanya menyertakan Accept-Language']
    ],
    tip: {
      en: 'Cache per specific header/query string with high hit ratio → CloudFront Cache Policy including ONLY that header (never all headers).',
      id: 'Cache per header/query spesifik dengan hit ratio tinggi → CloudFront Cache Policy hanya menyertakan header tersebut.'
    }
  },
  {
    id: 'dva-d4-20',
    domain: 4,
    task: '4.3',
    q: {
      en: 'An Amazon API Gateway REST API serves mostly read-only product pricing endpoints (GET /prices?currency=USD) that change at most once every 10 minutes. Backend Lambda invocations and DynamoDB reads are high. How can the developer offload repeated identical GET requests directly inside API Gateway?',
      id: 'Amazon API Gateway REST API melayani endpoint harga produk yang sebagian besar read-only (GET /prices?currency=USD) dan berubah paling cepat sekali setiap 10 menit. Invokasi Lambda backend dan baca DynamoDB sangat tinggi. Bagaimana developer mengurangi beban request GET berulang langsung di dalam API Gateway?'
    },
    options: [
      { en: 'Enable API Gateway Usage Plans with a 600-second burst limit.', id: 'Aktifkan API Gateway Usage Plans dengan batas burst 600 detik.' },
      { en: 'Switch from REST API to WebSocket API.', id: 'Ubah dari REST API menjadi WebSocket API.' },
      { en: 'Increase the Lambda timeout to 600 seconds.', id: 'Naikkan timeout Lambda menjadi 600 detik.' },
      { en: 'Enable API Gateway stage caching (TTL configurable up to 3,600 s; default 300 s, e.g., set TTL to 600 s) and add the currency query string parameter as a cache key parameter.', id: 'Aktifkan API Gateway stage caching (TTL dapat diatur hingga 3.600 dtk; default 300 dtk, mis. setel 600 dtk) dan tambahkan query string parameter currency sebagai cache key parameter.' }
    ],
    answer: 3,
    why: {
      en: 'API Gateway REST API stage caching (default TTL 300 s, max 3,600 s) serves cached responses directly without invoking Lambda or DynamoDB, and marking `currency` as a cache key parameter ensures USD and IDR are cached separately.',
      id: 'API Gateway REST API stage caching (TTL default 300 dtk, maks 3.600 dtk) melayani respons langsung dari cache tanpa memanggil Lambda/DynamoDB, dan menjadikan `currency` sebagai cache key parameter memisahkan cache per mata uang.'
    },
    wrong: [
      { en: 'Usage Plans throttle clients (returning 429) rather than caching responses.', id: 'Usage Plans hanya melakukan throttling (429), bukan caching respons.' },
      { en: 'WebSocket APIs do not provide HTTP GET response caching.', id: 'WebSocket API tidak menyediakan response caching HTTP GET.' },
      { en: 'Increasing Lambda timeout does not reduce invocation count or cache responses.', id: 'Menaikkan timeout Lambda tidak mengurangi jumlah invokasi maupun meng-cache respons.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['offload repeated identical GET requests directly inside API Gateway', 'caching bawaan REST API Gateway', 'API Gateway stage caching (300–3.600 dtk)'],
      ['currency=USD', 'bedakan cache berdasarkan query parameter', 'Tambahkan currency sebagai cache key parameter']
    ],
    tip: {
      en: 'API Gateway REST stage cache: default TTL 300 s, max 3,600 s; configure header/query cache key parameters.',
      id: 'API Gateway REST stage cache: default TTL 300 dtk, maks 3.600 dtk; tambahkan parameter cache key untuk header/query.'
    }
  },
  {
    id: 'dva-d4-21',
    domain: 4,
    task: '4.3',
    q: {
      en: 'A serverless Lambda function performs heavy JSON encryption/compression and currently runs at 256 MB memory taking 2,400 ms per invoke. The developer wants to systematically benchmark memory settings (256 MB, 512 MB, 1,024 MB, 2,048 MB) to find the optimal memory size that minimizes latency and total cost. What is the BEST approach?',
      id: 'Sebuah fungsi Lambda serverless menjalankan enkripsi/kompresi JSON berat dan saat ini berjalan di memori 256 MB dengan waktu 2.400 ms per invokasi. Developer ingin menguji secara sistematis pengaturan memori (256 MB, 512 MB, 1.024 MB, 2.048 MB) untuk menemukan ukuran memori optimal yang meminimalkan latensi sekaligus total biaya. Apa pendekatan TERBAIK?'
    },
    options: [
      { en: 'Profile the function across multiple memory tiers (e.g., using AWS Lambda Power Tuning) because CPU scales with memory—often making higher memory finish much faster at equal or lower total cost.', id: 'Lakukan profiling fungsi lintas beberapa tingkat memori (mis. memakai AWS Lambda Power Tuning) karena CPU ikut naik bersama memori—sering membuat memori lebih besar selesai jauh lebih cepat dengan biaya total sama atau lebih murah.' },
      { en: 'Always lock every Lambda function to 128 MB because minimum memory always guarantees the lowest total bill.', id: 'Selalu kunci setiap fungsi Lambda di 128 MB karena memori terkecil selalu menjamin tagihan termurah.' },
      { en: 'Increase /tmp storage to 10 GB to benchmark CPU speed.', id: 'Naikkan storage /tmp menjadi 10 GB untuk menguji kecepatan CPU.' },
      { en: 'Set Reserved Concurrency to 1 to measure single-request memory efficiency.', id: 'Setel Reserved Concurrency ke 1 untuk mengukur efisiensi memori satu request.' }
    ],
    answer: 0,
    why: {
      en: 'Because Lambda bills by GB-seconds and allocates proportional vCPU with memory, a CPU-bound function at 1,024 MB can run 4×+ faster than at 256 MB—yielding dramatically lower latency for the same or lower total price. Tools like AWS Lambda Power Tuning automate this profiling.',
      id: 'Karena Lambda menagih per GB-detik dan vCPU naik proporsional dengan memori, fungsi CPU-bound di 1.024 MB bisa selesai 4× lebih cepat daripada 256 MB sehingga latensi turun tajam dengan biaya sama atau lebih rendah. AWS Lambda Power Tuning mengotomasi pengujian ini.'
    },
    wrong: [
      { en: '', id: '' },
      { en: '128 MB gives the smallest vCPU fraction and often costs MORE overall for CPU-bound work because execution takes much longer.', id: '128 MB memberi vCPU paling kecil dan sering kali justru lebih MAHAL untuk beban CPU-bound karena durasinya membengkak.' },
      { en: '/tmp disk size has no effect on vCPU allocation.', id: 'Ukuran disk /tmp tidak memengaruhi alokasi vCPU.' },
      { en: 'Reserved Concurrency caps parallel invocations and does not tune single-invocation memory/CPU balance.', id: 'Reserved Concurrency membatasi jumlah invokasi paralel, bukan men-tuning rasio memori/CPU.' }
    ],
    keywords: [
      ['heavy JSON encryption/compression', 'beban CPU-bound di Lambda', 'Profil memori (CPU ikut naik dengan RAM)'],
      ['optimal memory size that minimizes latency and total cost', 'uji otomatis lintas tingkat memori', 'AWS Lambda Power Tuning']
    ],
    tip: {
      en: 'Optimize Lambda memory/CPU cost & latency → profile across memory sizes (AWS Lambda Power Tuning); 128 MB is NOT always cheapest!',
      id: 'Optimasi memori/CPU Lambda → profiling lintas ukuran memori (AWS Lambda Power Tuning); 128 MB TIDAK selalu termurah!'
    }
  },
  {
    id: 'dva-d4-22',
    domain: 4,
    task: '4.3',
    q: {
      en: 'Hundreds of concurrent AWS Lambda invocations connect to an Amazon RDS PostgreSQL database during flash sales, exhausting max_connections on RDS and causing connection timeout errors. What AWS-native service should the developer place between Lambda and RDS to pool and multiplex connections with minimal code changes?',
      id: 'Ratusan invokasi AWS Lambda bersamaan terhubung ke database Amazon RDS PostgreSQL saat flash sale, menghabiskan max_connections pada RDS dan menyebabkan error connection timeout. Layanan native AWS mana yang harus dipasang developer di antara Lambda dan RDS untuk melakukan connection pooling dan multiplexing dengan perubahan kode minimal?'
    },
    options: [
      { en: 'Amazon DynamoDB Accelerator (DAX)', id: 'Amazon DynamoDB Accelerator (DAX)' },
      { en: 'Amazon RDS Proxy', id: 'Amazon RDS Proxy' },
      { en: 'AWS Private CA', id: 'AWS Private CA' },
      { en: 'Amazon SQS FIFO', id: 'Amazon SQS FIFO' }
    ],
    answer: 1,
    why: {
      en: 'Amazon RDS Proxy is a fully managed database proxy for RDS and Aurora that pools and shares database connections across thousands of concurrent Lambda executions, preventing connection exhaustion and speeding up Multi-AZ failover.',
      id: 'Amazon RDS Proxy adalah proxy database terkelola untuk RDS dan Aurora yang menggabungkan dan membagikan koneksi DB lintas ribuan eksekusi Lambda bersamaan, mencegah kehabisan koneksi dan mempercepat failover.'
    },
    wrong: [
      { en: 'DAX is an in-memory cache exclusively for DynamoDB, not RDS PostgreSQL.', id: 'DAX adalah cache khusus DynamoDB, bukan untuk RDS PostgreSQL.' },
      { en: '', id: '' },
      { en: 'AWS Private CA issues private TLS certificates and does not pool database connections.', id: 'AWS Private CA menerbitkan sertifikat TLS privat, bukan connection pooling database.' },
      { en: 'SQS FIFO decouples async jobs rather than pooling synchronous SQL database connections.', id: 'SQS FIFO adalah antrean asinkron, bukan connection pooler database SQL.' }
    ],
    keywords: [
      ['Hundreds of concurrent AWS Lambda invocations connect to an Amazon RDS', 'Lambda menghabiskan koneksi database RDS', 'Amazon RDS Proxy'],
      ['pool and multiplex connections', 'connection pooling terkelola untuk RDS/Aurora', 'Amazon RDS Proxy']
    ],
    tip: {
      en: 'Serverless Lambda exhausting RDS / Aurora database connections → Amazon RDS Proxy (plus initialize connections outside handler).',
      id: 'Lambda menghabiskan batas koneksi RDS / Aurora → Amazon RDS Proxy (+ init koneksi di luar handler).'
    }
  },
  {
    id: 'dva-d4-23',
    domain: 4,
    task: '4.3',
    q: {
      en: 'A developer suspects that intermittent p99 latency spikes on a Python Lambda function are caused by cold starts rather than slow business logic. How can the developer verify cold start frequency and p99 duration directly from existing Lambda CloudWatch Logs?',
      id: 'Seorang developer mencurigai lonjakan latensi p99 sesekali pada fungsi Lambda Python disebabkan oleh cold starts, bukan logika bisnis yang lambat. Bagaimana developer memverifikasi frekuensi cold start dan durasi p99 langsung dari CloudWatch Logs Lambda yang sudah ada?'
    },
    options: [
      { en: 'Inspect AWS CloudTrail Management Events for coldStart entries.', id: 'Periksa AWS CloudTrail Management Events untuk entri coldStart.' },
      { en: 'Download every log stream manually to Excel.', id: 'Unduh setiap log stream secara manual ke Excel.' },
      { en: 'Run a CloudWatch Logs Insights query filtering @type = "REPORT" to inspect @initDuration (present on cold starts) alongside pct(@duration, 99) and @maxMemoryUsed.', id: 'Jalankan query CloudWatch Logs Insights menyaring @type = "REPORT" untuk memeriksa @initDuration (muncul saat cold start) bersama pct(@duration, 99) dan @maxMemoryUsed.' },
      { en: 'Check the S3 Lifecycle policy on the deployment bucket.', id: 'Periksa kebijakan S3 Lifecycle pada bucket deployment.' }
    ],
    answer: 2,
    why: {
      en: 'Lambda automatically writes a REPORT line to CloudWatch Logs for every invocation containing @duration, @billedDuration, @maxMemoryUsed, and—specifically on cold starts—@initDuration (INIT_DURATION). CloudWatch Logs Insights aggregates percentiles and cold-start counts in seconds.',
      id: 'Lambda otomatis mencatat baris REPORT di CloudWatch Logs berisi @duration, @billedDuration, @maxMemoryUsed, dan—khusus saat cold start—@initDuration (INIT_DURATION). CloudWatch Logs Insights langsung menghitung p99 dan jumlah cold start dalam hitungan detik.'
    },
    wrong: [
      { en: 'CloudTrail does not log individual Lambda execution durations or cold start INIT_DURATION metrics.', id: 'CloudTrail tidak mencatat durasi eksekusi maupun INIT_DURATION cold start Lambda.' },
      { en: 'Manually downloading log streams to Excel is slow and unnecessary when Logs Insights queries them natively.', id: 'Mengunduh log manual ke Excel lambat dan tidak perlu karena ada Logs Insights.' },
      { en: '', id: '' },
      { en: 'S3 Lifecycle policies have no information about Lambda runtime cold starts.', id: 'S3 Lifecycle policy tidak berisi data cold start Lambda.' }
    ],
    keywords: [
      ['p99 latency spikes on a Python Lambda function are caused by cold starts', 'cek @initDuration & pct(@duration, 99) di baris REPORT', 'CloudWatch Logs Insights'],
      ['existing Lambda CloudWatch Logs', 'analisis bottleneck performa dari log', 'CloudWatch Logs Insights (@type="REPORT", @initDuration)']
    ],
    tip: {
      en: 'Diagnose Lambda cold starts & p99 latency in logs → CloudWatch Logs Insights on @type="REPORT" (@initDuration, pct(@duration, 99)).',
      id: 'Analisis cold start & latensi p99 Lambda dari log → CloudWatch Logs Insights pada @type="REPORT" (@initDuration, pct(@duration, 99)).'
    }
  },
  {
    id: 'dva-d4-24',
    domain: 4,
    task: '4.3',
    q: {
      en: 'A read-heavy web application caches product detail records in Amazon ElastiCache (Redis/Valkey). Most catalog items are rarely viewed, so the team wants ONLY requested items cached (avoiding wasted cache memory on never-read items) while handling cache misses gracefully and limiting stale data with a TTL. Which caching strategy fits BEST?',
      id: 'Aplikasi web yang didominasi baca meng-cache detail produk di Amazon ElastiCache (Redis/Valkey). Sebagian besar item katalog jarang dilihat, sehingga tim ingin HANYA item yang benar-benar diminta yang masuk cache (menghindari pemborosan memori cache pada item yang tak pernah dibaca) sambil menangani cache miss dengan baik dan membatasi data basi memakai TTL. Strategi caching mana yang PALING cocok?'
    },
    options: [
      { en: 'Write-Through without any TTL so every single database write stays in cache forever.', id: 'Write-Through tanpa TTL sama sekali agar setiap penulisan database tinggal di cache selamanya.' },
      { en: 'Disable ElastiCache and run DynamoDB Scan on every page load.', id: 'Matikan ElastiCache dan jalankan DynamoDB Scan di setiap muatan halaman.' },
      { en: 'Store product details inside Lambda environment variables.', id: 'Simpan detail produk di dalam environment variables Lambda.' },
      { en: 'Lazy Loading (cache-aside): read from ElastiCache first; on a cache miss, query the database, write the item to ElastiCache with a TTL, and return it.', id: 'Lazy Loading (cache-aside): baca dari ElastiCache dulu; saat cache miss, query database, simpan item ke ElastiCache dengan TTL, lalu kembalikan ke pengguna.' }
    ],
    answer: 3,
    why: {
      en: 'Lazy Loading (cache-aside) caches only data that is actually requested (avoiding cache churn from unread catalog items), tolerates node failures cleanly (fallback to DB), and pairs with a TTL to bound staleness.',
      id: 'Lazy Loading (cache-aside) hanya meng-cache data yang benar-benar diminta (tidak memboroskan RAM untuk item tak pernah dibaca), tahan terhadap kegagalan node cache, dan dipadukan dengan TTL untuk membatasi data basi.'
    },
    wrong: [
      { en: 'Write-Through without TTL fills cache RAM with rarely-read items written to the DB and adds write latency to every write.', id: 'Write-Through tanpa TTL memenuhi RAM cache dengan item yang jarang dibaca dan menambah penalti latensi di setiap tulis.' },
      { en: 'Running DynamoDB Scan on every page load destroys latency and consumes massive RCUs.', id: 'Menjalankan DynamoDB Scan di tiap page load merusak latensi dan memboroskan RCU.' },
      { en: 'Lambda environment variables (4 KB max) cannot cache a product catalog.', id: 'Environment variables Lambda (maks 4 KB) tidak bisa meng-cache katalog produk.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['ONLY requested items cached', 'isi cache hanya saat diminta (cache miss)', 'Lazy Loading (cache-aside)'],
      ['limiting stale data with a TTL', 'kombinasikan Lazy Loading + TTL', 'Amazon ElastiCache Lazy Loading + TTL']
    ],
    tip: {
      en: 'Cache only requested items (avoid unused churn) + TTL → Lazy Loading (cache-aside). Always fresh on write → Write-Through.',
      id: 'Cache hanya item yang diminta + TTL → Lazy Loading (cache-aside). Selalu segar saat tulis → Write-Through.'
    }
  }
];
