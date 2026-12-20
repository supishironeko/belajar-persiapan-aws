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
  }
];
