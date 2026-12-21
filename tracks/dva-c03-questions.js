/* AWS Certified Developer - Associate (DVA-C03) - Original Bilingual Practice Question Bank */
window.DVA_QUESTIONS = [
  {
    id: "dva-d1-01",
    domain: 1,
    task: "1.1",
    source: "https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-vs-rest.html",
    q: {"en": "A developer is building a lightweight serverless API backed by AWS Lambda that only needs JWT authentication via an OIDC identity provider and low latency at the lowest cost. It does not require VTL mapping templates, response caching, or usage plans. Which Amazon API Gateway type should the developer choose?", "id": "Seorang developer membangun API serverless ringan dengan backend AWS Lambda yang hanya membutuhkan autentikasi JWT dari identity provider OIDC dan latensi rendah dengan biaya termurah. Aplikasi tidak membutuhkan VTL mapping templates, response caching, atau usage plans. Tipe Amazon API Gateway mana yang harus dipilih developer?"},
    options: [
      {"en": "HTTP API", "id": "HTTP API"},
      {"en": "Edge-optimized REST API", "id": "Edge-optimized REST API"},
      {"en": "Private REST API", "id": "Private REST API"},
      {"en": "WebSocket API", "id": "WebSocket API"}
    ],
    answer: 0,
    why: {"en": "Both REST and HTTP APIs support JWT authorizers. The smaller HTTP feature set costs less here.", "id": "REST dan HTTP sama-sama mendukung JWT authorizer. Fitur HTTP yang lebih ringkas lebih murah di sini."},
    wrong: [
      {"en": "", "id": ""},
      {"en": "Edge routing still incurs REST pricing.", "id": "Rute edge tetap kena tarif REST."},
      {"en": "Private access adds a VPC requirement.", "id": "Akses privat perlu VPC."},
      {"en": "Persistent connections suit two-way messaging.", "id": "Koneksi persisten cocok untuk pesan dua arah."}
    ],
    keywords: [
      ["JWT authentication", "autentikasi JWT", "Cek dukungan token"],
      ["lowest cost", "biaya termurah", "Bandingkan harga"]
    ],
    tip: {"en": "Cost breaks the JWT tie.", "id": "Biaya jadi pembeda untuk JWT."}
  },
  {
    id: "dva-d1-02",
    domain: 1,
    task: "1.1",
    source: "https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-vs-rest.html",
    q: {"en": "A legacy client sends JSON with nested fields to an Amazon API Gateway endpoint. The backend needs a flat JSON body. The gateway must also reject requests that violate the schema before calling the backend. Which configuration meets both requirements without custom function code?", "id": "Klien lama mengirim JSON bertingkat ke endpoint Amazon API Gateway. Backend perlu isi JSON datar. Gateway juga harus menolak permintaan yang melanggar skema sebelum memanggil backend. Konfigurasi mana yang memenuhi keduanya tanpa kode fungsi tambahan?"},
    options: [
      {"en": "HTTP API with parameter mapping", "id": "HTTP API dengan pemetaan parameter"},
      {"en": "REST API with validation and body mapping", "id": "REST API dengan validasi dan pemetaan isi"},
      {"en": "REST API with validation and proxy integration", "id": "REST API dengan validasi dan integrasi proxy"},
      {"en": "HTTP API with a JWT authorizer", "id": "HTTP API dengan JWT authorizer"}
    ],
    answer: 1,
    why: {"en": "REST can validate against a model and reshape the body with a mapping template.", "id": "REST bisa memvalidasi model lalu mengubah isi dengan mapping template."},
    wrong: [
      {"en": "This changes parameters, not the body.", "id": "Yang berubah parameter saja."},
      {"en": "", "id": ""},
      {"en": "Proxy input retains the original body.", "id": "Isi asli tetap masuk ke proxy."},
      {"en": "Token checks skip payload schema validation.", "id": "Cek token tidak memvalidasi skema isi."}
    ],
    keywords: [
      ["flat JSON", "JSON datar", "Ubah isi"],
      ["violate the schema", "melanggar skema", "Validasi model"]
    ],
    tip: {"en": "Check body support separately from headers.", "id": "Bedakan dukungan isi dan header."}
  },
  {
    id: "dva-d1-03",
    domain: 1,
    task: "1.1",
    source: "https://docs.aws.amazon.com/apigateway/latest/developerguide/how-to-cors.html",
    q: {"en": "A single-page web app hosted on https://app.example.com calls an Amazon API Gateway REST API at https://api.example.com using a custom X-Client-Version header. The browser blocks the request before it reaches the Lambda integration. What must the developer configure on API Gateway?", "id": "Aplikasi web SPA di https://app.example.com memanggil Amazon API Gateway REST API di https://api.example.com memakai header kustom X-Client-Version. Browser memblokir request sebelum mencapai integrasi Lambda. Apa yang harus dikonfigurasi developer di API Gateway?"},
    options: [
      {"en": "Expose X-Client-Version on the actual response", "id": "Ekspos X-Client-Version pada respons asli"},
      {"en": "Allow the origin only on integration responses", "id": "Izinkan origin hanya pada respons integrasi"},
      {"en": "Allow preflight and return CORS headers on responses", "id": "Izinkan preflight dan kirim header CORS pada respons"},
      {"en": "Add X-Client-Version to the integration request mapping", "id": "Tambahkan X-Client-Version ke pemetaan permintaan integrasi"}
    ],
    answer: 2,
    why: {"en": "The browser checks permission for the origin, method and custom header first. The actual response needs the allowed origin too.", "id": "Browser mengecek origin, metode dan header kustom dulu. Respons asli juga perlu izin origin."},
    wrong: [
      {"en": "Expose-Headers controls response access.", "id": "Expose-Headers mengatur akses ke header respons."},
      {"en": "The browser checks preflight first.", "id": "Browser mengecek preflight dulu."},
      {"en": "", "id": ""},
      {"en": "Mapping occurs after preflight.", "id": "Pemetaan terjadi setelah preflight."}
    ],
    keywords: [
      ["X-Client-Version", "X-Client-Version", "Header tambahan"],
      ["browser blocks", "Browser memblokir", "Periksa preflight"]
    ],
    tip: {"en": "Inspect OPTIONS before debugging Lambda.", "id": "Periksa OPTIONS sebelum mencari bug Lambda."}
  },
  {
    id: "dva-d1-04",
    domain: 1,
    task: "1.1",
    source: "https://docs.aws.amazon.com/apigateway/latest/developerguide/api-gateway-api-usage-plans.html",
    q: {"en": "Partners share an Amazon API Gateway REST API. Each company needs a separate daily request target, with occasional overruns acceptable. Individual callers must also sign in with an existing Amazon Cognito user pool. Which configuration should the developer use?", "id": "Para mitra berbagi REST API Amazon API Gateway. Tiap perusahaan perlu target permintaan harian sendiri dan sesekali boleh terlampaui. Tiap pemanggil juga harus login lewat user pool Amazon Cognito yang ada. Konfigurasi mana yang tepat?"},
    options: [
      {"en": "A shared key and a Cognito authorizer", "id": "Satu key bersama dan Cognito authorizer"},
      {"en": "Per-company keys and usage plans alone", "id": "Key per perusahaan dan usage plan saja"},
      {"en": "Stage throttling and a Cognito authorizer", "id": "Throttling stage dan Cognito authorizer"},
      {"en": "Per-company plan keys and Cognito authorization", "id": "Key usage plan per perusahaan dan otorisasi Cognito"}
    ],
    answer: 3,
    why: {"en": "Usage plans meter each key on a best-effort basis. Cognito verifies users.", "id": "Usage plan menghitung pemakaian tiap key tanpa batas mutlak. Cognito memverifikasi pengguna."},
    wrong: [
      {"en": "Usage is pooled.", "id": "Pemakaian tergabung."},
      {"en": "Keys do not authenticate users.", "id": "Key tidak memverifikasi pengguna."},
      {"en": "Stage limits span clients.", "id": "Batas stage berlaku lintas klien."},
      {"en": "", "id": ""}
    ],
    keywords: [
      ["daily request target", "target permintaan harian", "Kuota lunak"],
      ["Individual callers", "Tiap pemanggil", "Autentikasi"]
    ],
    tip: {"en": "Separate company metering from sign-in.", "id": "Pisahkan pengukuran perusahaan dari login."}
  },
  {
    id: "dva-d1-05",
    domain: 1,
    task: "1.1",
    source: "https://docs.aws.amazon.com/sns/latest/dg/sns-sqs-as-subscriber.html",
    q: {"en": "A checkout microservice emits an OrderCreated event whenever a customer pays. Three independent downstream microservices (Inventory, Shipping, and Loyalty) must each receive a copy of every event and process it at their own pace without losing messages during outages. Which messaging pattern fits BEST?", "id": "Microservice checkout mengirim event OrderCreated setiap kali pelanggan membayar. Tiga microservice hilir independen (Inventory, Shipping, dan Loyalty) masing-masing harus menerima salinan setiap event dan memprosesnya sesuai kecepatan masing-masing tanpa kehilangan pesan saat terjadi gangguan. Pola messaging mana yang PALING cocok?"},
    options: [
      {"en": "Subscribe a separate SQS queue per service to SNS", "id": "Langgankan antrean SQS tiap layanan ke SNS"},
      {"en": "Have all services poll one shared SQS standard queue", "id": "Semua layanan membaca satu antrean SQS standar"},
      {"en": "Subscribe three synchronous HTTP endpoints to SNS", "id": "Langgankan tiga endpoint HTTP sinkron ke SNS"},
      {"en": "Use a single FIFO queue with groups by order ID", "id": "Pakai satu antrean FIFO dengan grup per ID pesanan"}
    ],
    answer: 0,
    why: {"en": "SNS copies the event to each queue. Each service drains its own queue within retention.", "id": "SNS menyalin event ke tiap antrean. Tiap layanan memproses antreannya selama masa retensi."},
    wrong: [
      {"en": "", "id": ""},
      {"en": "Workers compete for messages.", "id": "Worker berebut pesan."},
      {"en": "Delivery pushes work at the publisher’s pace.", "id": "Kiriman mengikuti laju penerbit."},
      {"en": "Groups order work without copying it.", "id": "Grup mengurutkan pekerjaan tanpa menyalinnya."}
    ],
    keywords: [
      ["each receive a copy", "masing-masing harus menerima salinan", "Fan-out"],
      ["own pace", "kecepatan masing-masing", "Antrean terpisah"]
    ],
    tip: {"en": "Count independent backlogs.", "id": "Hitung antrean kerja yang independen."}
  },
  {
    id: "dva-d1-06",
    domain: 1,
    task: "1.1",
    source: "https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-visibility-timeout.html",
    q: {"en": "An Amazon SQS worker takes up to 90 seconds to generate a PDF invoice from each message. Developers notice that the exact same invoice is being generated twice by different workers while the first worker is still processing it. What is the MOST likely cause and fix?", "id": "Sebuah worker Amazon SQS butuh waktu hingga 90 detik untuk membuat faktur PDF dari tiap pesan. Developer melihat faktur yang sama persis dibuat dua kali oleh worker berbeda saat worker pertama masih memprosesnya. Apa penyebab PALING mungkin dan perbaikannya?"},
    options: [
      {"en": "Extend the queue’s message retention period", "id": "Perpanjang masa retensi antrean"},
      {"en": "Extend visibility beyond processing time", "id": "Perpanjang visibilitas melebihi durasi proses"},
      {"en": "Increase the delay before initial delivery", "id": "Tambah jeda sebelum pengiriman pertama"},
      {"en": "Increase the receive wait time for workers", "id": "Tambah waktu tunggu penerimaan worker"}
    ],
    answer: 1,
    why: {"en": "After the default 30 seconds another worker can receive the message. Allow time for processing and deletion, and keep handling idempotent.", "id": "Setelah 30 detik bawaan, worker lain bisa menerima pesan. Beri waktu untuk proses dan hapus, lalu jaga operasi tetap idempoten."},
    wrong: [
      {"en": "Retention limits message lifetime.", "id": "Retensi membatasi umur pesan."},
      {"en": "", "id": ""},
      {"en": "Delay precedes receipt.", "id": "Jeda berlaku sebelum diterima."},
      {"en": "Polling waits for available work.", "id": "Polling menunggu pekerjaan tersedia."}
    ],
    keywords: [
      ["90 seconds", "90 detik", "Durasi kerja"],
      ["still processing", "masih memprosesnya", "Pesan muncul lagi"]
    ],
    tip: {"en": "Compare processing time with invisibility.", "id": "Bandingkan waktu proses dengan waktu tersembunyi."}
  },
  {
    id: "dva-d1-07",
    domain: 1,
    task: "1.1",
    source: "https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-short-and-long-polling.html",
    q: {"en": "A fleet of EC2 consumers continuously polls an Amazon SQS queue that has sparse traffic overnight. Billing shows a high number of empty ReceiveMessage API calls. What is the simplest, most cost-effective change to reduce empty receives?", "id": "Armada konsumer EC2 terus melakukan polling ke antrean Amazon SQS yang trafiknya sepi di malam hari. Tagihan menunjukkan banyak panggilan API ReceiveMessage yang kosong. Perubahan paling sederhana dan hemat biaya apa untuk mengurangi empty receives?"},
    options: [
      {"en": "Raise MaxNumberOfMessages to 10", "id": "Naikkan MaxNumberOfMessages ke 10"},
      {"en": "Set DelaySeconds to 20", "id": "Atur DelaySeconds ke 20"},
      {"en": "Set WaitTimeSeconds to 20", "id": "Atur WaitTimeSeconds ke 20"},
      {"en": "Raise VisibilityTimeout to 60", "id": "Naikkan VisibilityTimeout ke 60"}
    ],
    answer: 2,
    why: {"en": "Long polling waits up to 20 seconds for arrivals and can return earlier.", "id": "Long polling menunggu pesan hingga 20 detik dan bisa kembali lebih awal."},
    wrong: [
      {"en": "Batch size helps busy queues.", "id": "Batch besar membantu antrean sibuk."},
      {"en": "This hides new work.", "id": "Ini menyembunyikan pesan baru."},
      {"en": "", "id": ""},
      {"en": "This acts after receipt.", "id": "Ini berlaku setelah pesan diterima."}
    ],
    keywords: [
      ["sparse traffic", "trafiknya sepi", "Banyak jeda"],
      ["empty ReceiveMessage", "ReceiveMessage yang kosong", "Tunggu pesan"]
    ],
    tip: {"en": "Let the receive call wait.", "id": "Biarkan panggilan penerimaan menunggu."}
  },
  {
    id: "dva-d1-08",
    domain: 1,
    task: "1.1",
    source: "https://docs.aws.amazon.com/AWSSimpleQueueService/latest/APIReference/API_SendMessage.html",
    q: {"en": "A banking ledger service sends balance updates through Amazon SQS FIFO. Different accounts must progress in parallel, but each account needs strict ordering. Retries within three minutes reuse a unique transaction ID. Which values should the producer use for MessageGroupId and MessageDeduplicationId, respectively?", "id": "Layanan buku besar bank mengirim perubahan saldo lewat Amazon SQS FIFO. Rekening berbeda harus diproses paralel, tetapi tiap rekening perlu urutan ketat. Retry dalam tiga menit memakai ulang ID transaksi unik. Apa nilai MessageGroupId dan MessageDeduplicationId secara berurutan?"},
    options: [
      {"en": "transactionId, accountId", "id": "transactionId, accountId"},
      {"en": "accountId, accountId", "id": "accountId, accountId"},
      {"en": "transactionId, transactionId", "id": "transactionId, transactionId"},
      {"en": "accountId, transactionId", "id": "accountId, transactionId"}
    ],
    answer: 3,
    why: {"en": "An account forms one ordered lane. SQS suppresses repeat sends with the same deduplication ID within five minutes.", "id": "Satu rekening membentuk satu urutan. SQS menahan kiriman ulang dengan ID deduplikasi sama dalam lima menit."},
    wrong: [
      {"en": "Separate transactions lose ordering.", "id": "Transaksi terpisah kehilangan urutan."},
      {"en": "Distinct transactions can collapse.", "id": "Transaksi berbeda bisa dianggap sama."},
      {"en": "Ordering stops at transaction boundaries.", "id": "Urutan hanya berlaku dalam satu transaksi."},
      {"en": "", "id": ""}
    ],
    keywords: [
      ["each account", "tiap rekening", "Unit urutan"],
      ["transaction ID", "ID transaksi", "Unit duplikat"]
    ],
    tip: {"en": "Group by entity and deduplicate by operation.", "id": "Kelompokkan per entitas dan kenali duplikat per operasi."}
  },
  {
    id: "dva-d1-09",
    domain: 1,
    task: "1.1",
    source: "https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-event-patterns.html",
    q: {"en": "A SaaS partner sends billing events to an Amazon EventBridge event bus. Only events with detail.currency equal to EUR should reach a reconciliation queue. The partner cannot change its publisher. Which rule feature should a developer use to select events before delivery?", "id": "Mitra SaaS mengirim event tagihan ke event bus Amazon EventBridge. Hanya event dengan detail.currency bernilai EUR yang boleh sampai ke antrean rekonsiliasi. Mitra tidak bisa mengubah penerbit. Fitur aturan mana yang memilih event sebelum dikirim?"},
    options: [
      {"en": "An event pattern", "id": "Event pattern"},
      {"en": "An input transformer", "id": "Input transformer"},
      {"en": "A target input path", "id": "Input path target"},
      {"en": "A target retry policy", "id": "Kebijakan retry target"}
    ],
    answer: 0,
    why: {"en": "An event pattern matches nested fields and only forwards matches to the target.", "id": "Event pattern mencocokkan field bertingkat dan hanya meneruskan yang cocok ke target."},
    wrong: [
      {"en": "", "id": ""},
      {"en": "It reshapes selected data.", "id": "Ini mengubah bentuk data terpilih."},
      {"en": "It extracts part of each payload.", "id": "Ini mengambil sebagian isi tiap pesan."},
      {"en": "It handles delivery failures.", "id": "Ini menangani kegagalan kirim."}
    ],
    keywords: [
      ["detail.currency", "detail.currency", "Bidang bersarang"],
      ["before delivery", "sebelum dikirim", "Seleksi di bus"]
    ],
    tip: {"en": "Separate selection from transformation.", "id": "Bedakan seleksi dan transformasi."}
  },
  {
    id: "dva-d1-10",
    domain: 1,
    task: "1.1",
    source: "https://docs.aws.amazon.com/step-functions/latest/dg/concepts-error-handling.html",
    q: {"en": "A developer is migrating a monolithic order fulfillment flow (validate payment â†’ reserve stock â†’ call shipping carrier â†’ compensate/refund on failure) into serverless microservices and wants centralized visibility, automatic retries, and rollback orchestration without writing custom state tracking code. What should the developer use?", "id": "Seorang developer memigrasikan alur pemenuhan pesanan monolitik (validasi pembayaran â†’ reservasi stok â†’ panggil kurir â†’ kompensasi/refund jika gagal) ke microservice serverless dan menginginkan visibilitas terpusat, retry otomatis, dan orkestrasi rollback tanpa menulis kode pelacak state sendiri. Apa yang harus digunakan developer?"},
    options: [
      {"en": "EventBridge rules with target retries", "id": "Aturan EventBridge dengan retry target"},
      {"en": "Step Functions with Retry and Catch", "id": "Step Functions dengan Retry dan Catch"},
      {"en": "SQS queues with redrive policies", "id": "Antrean SQS dengan kebijakan redrive"},
      {"en": "Lambda asynchronous destinations", "id": "Destinasi asinkron Lambda"}
    ],
    answer: 1,
    why: {"en": "Step Functions records progress. Retry handles transient errors and Catch can route failures to explicit refund steps.", "id": "Step Functions mencatat progres. Retry menangani error sementara dan Catch bisa mengarahkan kegagalan ke langkah refund yang ditulis tim."},
    wrong: [
      {"en": "Rules track individual deliveries.", "id": "Aturan menangani kiriman terpisah."},
      {"en": "", "id": ""},
      {"en": "Redrive isolates failed messages.", "id": "Redrive memisahkan pesan gagal."},
      {"en": "Destinations report invocation outcomes.", "id": "Destinasi melaporkan hasil pemanggilan."}
    ],
    keywords: [
      ["centralized visibility", "visibilitas terpusat", "Status alur"],
      ["compensate", "kompensasi", "Jalur gagal"]
    ],
    tip: {"en": "Find the owner of workflow state.", "id": "Cari pengelola status alur."}
  },
  {
    id: "dva-d1-11",
    domain: 1,
    task: "1.3",
    source: "https://aws.amazon.com/caching/",
    q: {"en": "A web application behind an Application Load Balancer stores user shopping carts in local server memory. When Auto Scaling scales out or replaces an EC2 instance, users lose their carts. What is the BEST way to make the web tier stateless?", "id": "Sebuah aplikasi web di belakang Application Load Balancer menyimpan keranjang belanja pengguna di memori lokal server. Saat Auto Scaling melakukan scale out atau mengganti instance EC2, keranjang pengguna hilang. Apa cara TERBAIK untuk membuat web tier menjadi stateless?"},
    options: [
      {"en": "Enable ALB session stickiness", "id": "Aktifkan sesi lengket ALB"},
      {"en": "Store carts on each instance’s root volume", "id": "Simpan keranjang di volume root tiap instance"},
      {"en": "Store carts in a shared ElastiCache cluster", "id": "Simpan keranjang di klaster ElastiCache bersama"},
      {"en": "Extend Auto Scaling’s scale-in cooldown", "id": "Perpanjang cooldown scale-in Auto Scaling"}
    ],
    answer: 2,
    why: {"en": "A shared ElastiCache session store lets any instance retrieve the cart by session ID.", "id": "Penyimpanan sesi bersama di ElastiCache membuat semua instance bisa mengambil keranjang lewat ID sesi."},
    wrong: [
      {"en": "Affinity ends when the target disappears.", "id": "Ikatan hilang saat target hilang."},
      {"en": "Other hosts lack this disk.", "id": "Host lain tidak punya disk ini."},
      {"en": "", "id": ""},
      {"en": "Replacements still lose state.", "id": "State tetap hilang saat pergantian."}
    ],
    keywords: [
      ["local server memory", "memori lokal server", "State terikat host"],
      ["replaces", "mengganti", "Host lama hilang"]
    ],
    tip: {"en": "Imagine the next request on another host.", "id": "Bayangkan permintaan berikutnya masuk ke host lain."}
  },
  {
    id: "dva-d1-12",
    domain: 1,
    task: "1.1",
    source: "https://docs.aws.amazon.com/sdkref/latest/guide/feature-retry-behavior.html",
    q: {"en": "An application integrates with a third-party shipping rate API that occasionally returns HTTP 429 and 503 responses during brief spikes. Currently, hundreds of concurrent workers retry immediately in a tight loop, causing cascading failures. Which code pattern should the developer implement?", "id": "Sebuah aplikasi terintegrasi dengan API tarif pengiriman pihak ketiga yang sesekali mengembalikan HTTP 429 dan 503 saat lonjakan singkat. Saat ini, ratusan worker bersamaan langsung melakukan retry terus-menerus tanpa jeda sehingga memicu kegagalan berantai. Pola kode mana yang harus diterapkan developer?"},
    options: [
      {"en": "Use fixed intervals with a shared retry schedule", "id": "Gunakan jeda tetap dengan jadwal retry bersama"},
      {"en": "Increase the request timeout for every worker", "id": "Perpanjang timeout permintaan tiap worker"},
      {"en": "Retry immediately with a larger connection pool", "id": "Langsung ulangi dengan pool koneksi lebih besar"},
      {"en": "Use bounded exponential backoff with jitter", "id": "Gunakan backoff eksponensial terbatas dengan jitter"}
    ],
    answer: 3,
    why: {"en": "A growing delay eases pressure, jitter breaks synchronization and a retry budget bounds the work.", "id": "Jeda yang membesar mengurangi beban, jitter memecah keserentakan dan batas retry membatasi kerja."},
    wrong: [
      {"en": "Workers still retry together.", "id": "Worker tetap mengulang bersamaan."},
      {"en": "Explicit errors can return immediately.", "id": "Error eksplisit bisa langsung kembali."},
      {"en": "This can increase peak load.", "id": "Beban puncak bisa naik."},
      {"en": "", "id": ""}
    ],
    keywords: [
      ["hundreds", "ratusan", "Beban serentak"],
      ["retry immediately", "langsung melakukan retry", "Beri jeda"]
    ],
    tip: {"en": "Spread retries across time.", "id": "Sebar retry sepanjang waktu."}
  },
  {
    id: "dva-d1-13",
    domain: 1,
    task: "1.1",
    source: "https://docs.aws.amazon.com/streams/latest/dev/enhanced-consumers.html",
    q: {"en": "An IoT telemetry app ingests sensor readings into Amazon Kinesis Data Streams. Multiple independent real-time consumers (fraud detection, alerting, and dashboarding) read the same stream simultaneously and are hitting ReadProvisionedThroughputExceeded errors. How can the developer give each consumer dedicated read bandwidth with minimal latency?", "id": "Aplikasi telemetri IoT mengirim pembacaan sensor ke Amazon Kinesis Data Streams. Beberapa konsumer real-time independen (deteksi fraud, alerting, dan dashboard) membaca stream yang sama bersamaan dan terkena error ReadProvisionedThroughputExceeded. Bagaimana developer memberi tiap konsumer bandwidth baca khusus dengan latensi minimal?"},
    options: [
      {"en": "Register readers for enhanced fan-out", "id": "Daftarkan pembaca untuk enhanced fan-out"},
      {"en": "Add shards and keep shared readers", "id": "Tambah shard dan pertahankan pembaca bersama"},
      {"en": "Switch the stream to on-demand capacity", "id": "Alihkan stream ke kapasitas on-demand"},
      {"en": "Reduce the GetRecords polling frequency", "id": "Turunkan frekuensi polling GetRecords"}
    ],
    answer: 0,
    why: {"en": "Enhanced fan-out allocates separate read throughput per registered consumer per shard.", "id": "Enhanced fan-out memberi kapasitas baca terpisah bagi tiap konsumer terdaftar per shard."},
    wrong: [
      {"en": "", "id": ""},
      {"en": "Readers still share each shard.", "id": "Pembaca tetap berbagi tiap shard."},
      {"en": "Scaling alone does not isolate readers.", "id": "Scaling saja tidak memisahkan pembaca."},
      {"en": "This trades speed for fewer calls.", "id": "Panggilan berkurang dengan mengorbankan kecepatan."}
    ],
    keywords: [
      ["independent", "independen", "Konsumer terpisah"],
      ["dedicated read bandwidth", "bandwidth baca khusus", "Hindari berbagi kapasitas"]
    ],
    tip: {"en": "Look for isolation per reader.", "id": "Cari isolasi per pembaca."}
  },
  {
    id: "dva-d1-14",
    domain: 1,
    task: "1.1",
    source: "https://kiro.dev/docs/specs/",
    q: {"en": "A developer uses Kiro to add refunds to a checkout service. The product owner wants to review acceptance criteria and the technical approach before implementation. The developer wants a list of coding tasks linked to those decisions. Which Kiro workflow fits BEST?", "id": "Developer memakai Kiro untuk menambah refund ke layanan checkout. Pemilik produk ingin meninjau kriteria penerimaan dan pendekatan teknis sebelum implementasi. Developer perlu daftar tugas coding yang terkait keputusan itu. Alur Kiro mana yang PALING cocok?"},
    options: [
      {"en": "Write workspace steering rules", "id": "Tulis aturan steering workspace"},
      {"en": "Create a requirements-first feature spec", "id": "Buat feature spec mulai dari persyaratan"},
      {"en": "Configure an agent hook on file saves", "id": "Atur agent hook saat file disimpan"},
      {"en": "Use inline completions in the handler", "id": "Pakai pelengkapan inline di handler"}
    ],
    answer: 1,
    why: {"en": "A feature spec connects requirements, design and implementation tasks for review.", "id": "Feature spec menghubungkan persyaratan, desain dan tugas implementasi untuk ditinjau."},
    wrong: [
      {"en": "Steering supplies lasting project guidance.", "id": "Steering memberi panduan proyek berkelanjutan."},
      {"en": "", "id": ""},
      {"en": "Hooks trigger repetitive work.", "id": "Hook memicu pekerjaan berulang."},
      {"en": "Suggestions focus on nearby code.", "id": "Saran berfokus pada kode sekitar."}
    ],
    keywords: [
      ["acceptance criteria", "kriteria penerimaan", "Syarat fitur"],
      ["coding tasks", "tugas coding", "Rencana implementasi"]
    ],
    tip: {"en": "Trace a requirement to a task.", "id": "Telusuri syarat sampai ke tugas."}
  },
  {
    id: "dva-d1-15",
    domain: 1,
    task: "1.1",
    source: "https://docs.aws.amazon.com/boto3/latest/reference/services/s3/paginator/ListObjectsV2.html",
    q: {"en": "A developer's Python script uses boto3 to list all objects in an S3 bucket containing 5,000 objects via list_objects_v2, but the code only processes 1,000 objects and silently skips the rest. What is the clean SDK-native fix?", "id": "Skrip Python seorang developer memakai boto3 untuk mendaftar semua objek di bucket S3 berisi 5.000 objek lewat list_objects_v2, tetapi kode hanya memproses 1.000 objek dan melewatkan sisanya. Apa perbaikan native AWS SDK yang paling rapi?"},
    options: [
      {"en": "Increase the client’s maximum retry attempts", "id": "Tambah batas retry klien"},
      {"en": "Set a larger MaxKeys in one request", "id": "Naikkan MaxKeys untuk satu permintaan"},
      {"en": "Iterate the list_objects_v2 paginator", "id": "Telusuri paginator list_objects_v2"},
      {"en": "Include a delimiter in the listing request", "id": "Sertakan delimiter dalam permintaan daftar"}
    ],
    answer: 2,
    why: {"en": "The paginator follows continuation tokens and yields each page of keys.", "id": "Paginator mengikuti token lanjutan dan memberikan tiap halaman key."},
    wrong: [
      {"en": "A successful page needs no retry.", "id": "Halaman sukses tidak perlu retry."},
      {"en": "A page still has a service limit.", "id": "Halaman tetap punya batas layanan."},
      {"en": "", "id": ""},
      {"en": "A delimiter groups keys by prefix.", "id": "Delimiter mengelompokkan key menurut prefiks."}
    ],
    keywords: [
      ["5,000 objects", "5.000 objek", "Beberapa halaman"],
      ["1,000 objects", "1.000 objek", "Baru halaman awal"]
    ],
    tip: {"en": "Look for the next page.", "id": "Cari halaman berikutnya."}
  },
  {
    id: "dva-d1-16",
    domain: 1,
    task: "1.2",
    source: "https://docs.aws.amazon.com/lambda/latest/dg/configuration-vpc-internet.html",
    q: {"en": "A developer attaches an AWS Lambda function to private subnets in a VPC so it can query an Amazon RDS database. Immediately afterward, calls from the same Lambda function to a public third-party payment API time out. What is the correct fix?", "id": "Seorang developer menautkan fungsi AWS Lambda ke private subnet di dalam VPC agar bisa men-query database Amazon RDS. Segera setelah itu, panggilan dari fungsi Lambda yang sama ke API pembayaran pihak ketiga di internet mengalami timeout. Apa perbaikan yang benar?"},
    options: [
      {"en": "Route directly to an internet gateway", "id": "Arahkan langsung ke internet gateway"},
      {"en": "Select public subnets for the function", "id": "Pilih subnet publik untuk fungsi"},
      {"en": "Add a gateway endpoint for Amazon S3", "id": "Tambah gateway endpoint Amazon S3"},
      {"en": "Route outbound traffic via a public NAT gateway", "id": "Arahkan trafik keluar lewat NAT gateway publik"}
    ],
    answer: 3,
    why: {"en": "For IPv4 internet access, a public NAT gateway forwards private subnet traffic through an internet gateway.", "id": "Untuk akses internet IPv4, NAT gateway publik meneruskan trafik subnet privat lewat internet gateway."},
    wrong: [
      {"en": "Lambda lacks a public IPv4 address.", "id": "Lambda tidak punya IPv4 publik."},
      {"en": "Subnet choice alone gives no public IP.", "id": "Subnet saja tidak memberi IP publik."},
      {"en": "It routes S3 traffic only.", "id": "Hanya untuk trafik S3."},
      {"en": "", "id": ""}
    ],
    keywords: [
      ["private subnets", "private subnet", "Periksa rute"],
      ["public third-party", "pihak ketiga di internet", "Perlu jalur keluar"]
    ],
    tip: {"en": "Trace the outbound IPv4 route.", "id": "Telusuri rute IPv4 keluar."}
  },
  {
    id: "dva-d1-17",
    domain: 4,
    task: "4.3",
    source: "https://docs.aws.amazon.com/lambda/latest/dg/configuration-memory.html",
    q: {"en": "An AWS Lambda function processes images in a CPU-intensive loop and currently has 256 MB of memory configured. Execution takes 12 seconds per invocation, and the developer wants to reduce execution duration without changing the algorithm. What should the developer do?", "id": "Sebuah fungsi AWS Lambda memproses gambar dalam loop berat CPU dan saat ini dikonfigurasi dengan memori 256 MB. Eksekusi memakan waktu 12 detik per invokasi, dan developer ingin mempercepat durasi eksekusi tanpa mengubah algoritma. Apa yang harus dilakukan developer?"},
    options: [
      {"en": "Raise the function’s memory allocation", "id": "Naikkan alokasi memori fungsi"},
      {"en": "Increase ephemeral storage capacity", "id": "Perbesar kapasitas penyimpanan sementara"},
      {"en": "Raise the function’s execution timeout", "id": "Perpanjang timeout fungsi"},
      {"en": "Reserve more concurrent executions", "id": "Cadangkan lebih banyak eksekusi paralel"}
    ],
    answer: 0,
    why: {"en": "Lambda allocates more CPU as memory increases. Benchmark the loop again after changing it.", "id": "Lambda menambah CPU saat memori naik. Ukur lagi loop setelah perubahan."},
    wrong: [
      {"en": "", "id": ""},
      {"en": "Disk space does not speed up arithmetic.", "id": "Ruang disk tidak mempercepat hitungan."},
      {"en": "This allows longer runs.", "id": "Ini memberi waktu lebih lama."},
      {"en": "Concurrency helps separate requests.", "id": "Concurrency membantu permintaan terpisah."}
    ],
    keywords: [
      ["CPU-intensive", "berat CPU", "Butuh daya komputasi"],
      ["duration", "durasi", "Satu eksekusi"]
    ],
    tip: {"en": "Tune one execution before scaling out.", "id": "Optimalkan satu eksekusi sebelum menambah paralelisme."}
  },
  {
    id: "dva-d1-18",
    domain: 1,
    task: "1.2",
    source: "https://docs.aws.amazon.com/lambda/latest/dg/gettingstarted-limits.html",
    q: {"en": "A machine-learning inference Lambda function requires 3.5 GB of compiled native libraries and model weights packaged with the code. Trying to upload a .zip deployment package fails because it exceeds Lambda's unzipped limit. What is the BEST way to package and deploy this Lambda function?", "id": "Sebuah fungsi Lambda inferensi ML membutuhkan 3,5 GB pustaka native terkompilasi dan bobot model yang dikemas bersama kode. Mengunggah paket deployment .zip gagal karena melewati batas unzipped Lambda. Apa cara TERBAIK untuk mengemas dan men-deploy fungsi Lambda ini?"},
    options: [
      {"en": "Split dependencies into Lambda layers", "id": "Bagi dependensi ke layer Lambda"},
      {"en": "Deploy a container image from Amazon ECR", "id": "Deploy image kontainer dari Amazon ECR"},
      {"en": "Upload the deployment ZIP through Amazon S3", "id": "Unggah ZIP deployment lewat Amazon S3"},
      {"en": "Recompress the ZIP at maximum compression", "id": "Kompres ulang ZIP pada tingkat maksimum"}
    ],
    answer: 1,
    why: {"en": "A Lambda image can reach 10 GB uncompressed. ZIP contents including layers must fit within 250 MB.", "id": "Image Lambda bisa mencapai 10 GB setelah diekstrak. Isi ZIP termasuk layer harus muat dalam 250 MB."},
    wrong: [
      {"en": "Layers count toward the ZIP limit.", "id": "Layer ikut dihitung dalam batas ZIP."},
      {"en": "", "id": ""},
      {"en": "S3 changes the upload path only.", "id": "S3 hanya mengubah jalur unggah."},
      {"en": "Extracted size stays the same.", "id": "Ukuran hasil ekstrak tetap."}
    ],
    keywords: [
      ["3.5 GB", "3,5 GB", "Ukuran dependensi"],
      ["packaged with", "dikemas bersama", "Harus satu paket"]
    ],
    tip: {"en": "Compare uncompressed sizes.", "id": "Bandingkan ukuran setelah diekstrak."}
  },
  {
    id: "dva-d1-19",
    domain: 1,
    task: "1.2",
    source: "https://docs.aws.amazon.com/lambda/latest/dg/configuration-ephemeral-storage.html",
    q: {"en": "A video processing Lambda function downloads a 4 GB raw clip from S3, transcodes it locally in temporary disk space, and uploads the result back to S3 within 6 minutes. The function fails with a \"No space left on device\" error. What is the simplest fix?", "id": "Sebuah fungsi Lambda pemroses video mengunduh klip mentah 4 GB dari S3, melakukan transcoding lokal di ruang disk sementara, lalu mengunggah hasilnya ke S3 dalam 6 menit. Fungsi gagal dengan error \"No space left on device\". Apa perbaikan paling sederhana?"},
    options: [
      {"en": "Raise the function’s memory allocation", "id": "Naikkan alokasi memori fungsi"},
      {"en": "Use an ECR image for deployment", "id": "Gunakan image ECR untuk deployment"},
      {"en": "Increase ephemeral storage for /tmp", "id": "Perbesar penyimpanan sementara /tmp"},
      {"en": "Reduce the multipart upload part size", "id": "Perkecil bagian unggahan multipart"}
    ],
    answer: 2,
    why: {"en": "Lambda configures /tmp independently up to 10,240 MB. Size it for peak scratch usage.", "id": "Kapasitas /tmp bisa diatur terpisah hingga 10.240 MB. Sesuaikan dengan kebutuhan puncak."},
    wrong: [
      {"en": "Memory and disk have separate settings.", "id": "Memori dan disk diatur terpisah."},
      {"en": "Package space is separate.", "id": "Ruang paket terpisah."},
      {"en": "", "id": ""},
      {"en": "The original clip still needs disk space.", "id": "Klip asli tetap perlu ruang disk."}
    ],
    keywords: [
      ["4 GB", "4 GB", "Ukuran masukan"],
      ["No space left on device", "No space left on device", "Disk penuh"]
    ],
    tip: {"en": "Budget space for input and output together.", "id": "Hitung ruang masukan dan keluaran sekaligus."}
  },
  {
    id: "dva-d1-20",
    domain: 1,
    task: "1.2",
    source: "https://docs.aws.amazon.com/lambda/latest/dg/invocation-async-retain-records.html",
    q: {"en": "An S3 bucket triggers an AWS Lambda function asynchronously whenever an image is uploaded. The team wants to send successful event metadata to an EventBridge bus AND send failed events (after retries) with full error context to an SQS queue. Which Lambda feature should they configure?", "id": "Sebuah bucket S3 memicu fungsi AWS Lambda secara asinkron setiap kali gambar diunggah. Tim ingin mengirim metadata event yang berhasil ke EventBridge bus DAN mengirim event yang gagal (setelah retry) beserta konteks error lengkap ke antrean SQS. Fitur Lambda mana yang harus dikonfigurasi?"},
    options: [
      {"en": "An SQS dead-letter queue and S3 notifications", "id": "DLQ SQS dan notifikasi S3"},
      {"en": "An on-success destination and a Lambda DLQ", "id": "Destinasi sukses dan DLQ Lambda"},
      {"en": "An on-failure destination and S3 events", "id": "Destinasi gagal dan event S3"},
      {"en": "On-success and on-failure destinations", "id": "Destinasi sukses dan gagal"}
    ],
    answer: 3,
    why: {"en": "Async destinations carry invocation records. Send successes to EventBridge and exhausted failures to SQS.", "id": "Destinasi asinkron membawa catatan invokasi. Kirim sukses ke EventBridge dan gagal setelah retry ke SQS."},
    wrong: [
      {"en": "Uploads do not establish success.", "id": "Unggahan tidak membuktikan sukses."},
      {"en": "The DLQ lacks the full invocation record.", "id": "DLQ tidak membawa catatan invokasi lengkap."},
      {"en": "S3 events precede execution.", "id": "Event S3 mendahului eksekusi."},
      {"en": "", "id": ""}
    ],
    keywords: [
      ["asynchronously", "secara asinkron", "Hasil invokasi"],
      ["full error context", "konteks error lengkap", "Butuh rekaman hasil"]
    ],
    tip: {"en": "Look for records of both outcomes.", "id": "Cari rekaman kedua hasil."}
  },
  {
    id: "dva-d1-21",
    domain: 1,
    task: "1.2",
    source: "https://docs.aws.amazon.com/lambda/latest/dg/services-sqs-errorhandling.html",
    q: {"en": "An AWS Lambda function polls an Amazon SQS queue via an Event Source Mapping with a batch size of 10. When record #7 in the batch fails due to a transient error while the other 9 succeed, Lambda retries all 10 records, causing duplicate work. How should the developer fix this cleanly?", "id": "Fungsi AWS Lambda menarik pesan dari antrean Amazon SQS lewat Event Source Mapping dengan batch size 10. Ketika record ke-7 gagal karena error sementara sementara 9 lainnya sukses, Lambda mengulang seluruh 10 record sehingga terjadi kerja ganda. Bagaimana developer memperbaikinya secara bersih?"},
    options: [
      {"en": "Enable partial responses and report only message 7", "id": "Aktifkan respons parsial dan laporkan pesan 7 saja"},
      {"en": "Enable partial responses and report successful IDs", "id": "Aktifkan respons parsial dan laporkan ID sukses"},
      {"en": "Throw an exception after processing all messages", "id": "Lempar exception setelah memproses semua pesan"},
      {"en": "Configure a redrive policy and throw on failure", "id": "Atur kebijakan redrive dan lempar exception saat gagal"}
    ],
    answer: 0,
    why: {"en": "Enable ReportBatchItemFailures and list the failed message ID in batchItemFailures. Throwing fails the whole batch.", "id": "Aktifkan ReportBatchItemFailures dan masukkan ID pesan gagal ke batchItemFailures. Exception yang lolos menggagalkan seluruh batch."},
    wrong: [
      {"en": "", "id": ""},
      {"en": "Reported records are retried.", "id": "Record yang dilaporkan akan diulang."},
      {"en": "Lambda retries the batch.", "id": "Lambda mengulang batch."},
      {"en": "Redrive cannot identify individual successes.", "id": "Redrive tidak mengenali sukses per pesan."}
    ],
    keywords: [
      ["record #7", "record ke-7", "Satu kegagalan"],
      ["other 9 succeed", "9 lainnya sukses", "Jangan ulangi sukses"]
    ],
    tip: {"en": "Return IDs instead of throwing.", "id": "Kembalikan ID tanpa melempar error."}
  },
  {
    id: "dva-d1-22",
    domain: 1,
    task: "1.2",
    source: "https://docs.aws.amazon.com/lambda/latest/dg/kinesis-on-failure-destination.html",
    q: {"en": "A Lambda function consuming an Amazon Kinesis Data Streams shard encounters a single malformed \"poison-pill\" record inside a batch of 100 records. The function keeps failing and retrying the whole batch, blocking the entire shard. Which Event Source Mapping settings isolate the bad record and keep the shard moving?", "id": "Fungsi Lambda yang membaca shard Amazon Kinesis Data Streams menemukan satu record rusak (\"poison-pill\") di dalam batch berisi 100 record. Fungsi terus gagal dan mengulang seluruh batch sehingga memblokir satu shard penuh. Pengaturan Event Source Mapping mana yang mengisolasi record rusak dan membuat shard tetap jalan?"},
    options: [
      {"en": "Increase batch size and shorten the batching window", "id": "Perbesar batch dan persingkat waktu pengumpulan"},
      {"en": "Bisect failed batches and cap retry attempts", "id": "Belah batch gagal dan batasi retry"},
      {"en": "Increase parallelization and keep unlimited retries", "id": "Tambah paralelisme dan pertahankan retry tanpa batas"},
      {"en": "Disable retries and discard each failed batch", "id": "Matikan retry dan buang tiap batch gagal"}
    ],
    answer: 1,
    why: {"en": "Bisection narrows failures to individual records. A retry limit lets processing advance. Retain failures with a destination.", "id": "Pembelahan mempersempit kegagalan ke tiap record. Batas retry membuat proses berlanjut. Simpan kegagalan lewat destinasi."},
    wrong: [
      {"en": "The bad record still fails the batch.", "id": "Record rusak tetap menggagalkan batch."},
      {"en": "", "id": ""},
      {"en": "The faulty record remains unresolved.", "id": "Record rusak tetap bermasalah."},
      {"en": "Good records are lost too.", "id": "Record baik ikut hilang."}
    ],
    keywords: [
      ["malformed", "rusak", "Gagal permanen"],
      ["blocking", "memblokir", "Batasi retry"]
    ],
    tip: {"en": "Split failures and bound retries.", "id": "Pecah batch gagal dan batasi retry."}
  },
  {
    id: "dva-d1-23",
    domain: 1,
    task: "1.2",
    source: "https://docs.aws.amazon.com/lambda/latest/dg/configuration-concurrency.html",
    q: {"en": "An account has 10 production Lambda functions sharing the default account concurrency quota of 1,000. One non-critical batch Lambda function suddenly spikes to 950 concurrent executions, starving a mission-critical checkout API Lambda and also overwhelming a downstream RDS database. What should the developer configure?", "id": "Sebuah akun memiliki 10 fungsi Lambda produksi yang berbagi kuota concurrency default akun sebesar 1.000. Satu fungsi Lambda batch non-kritis tiba-tiba melonjak ke 950 eksekusi paralel, membuat Lambda checkout API kritis kekurangan jatah sekaligus membanjiri database RDS hilir. Apa yang harus dikonfigurasi developer?"},
    options: [
      {"en": "Provision concurrency only for checkout", "id": "Siapkan provisioned concurrency untuk checkout saja"},
      {"en": "Raise the account concurrency quota", "id": "Naikkan kuota concurrency akun"},
      {"en": "Reserve concurrency separately for both functions", "id": "Cadangkan concurrency terpisah untuk kedua fungsi"},
      {"en": "Provision concurrency for both published versions", "id": "Siapkan provisioned concurrency bagi kedua versi"}
    ],
    answer: 2,
    why: {"en": "Reserved concurrency sets a ceiling for batch and dedicates a separate share to checkout when set on both functions.", "id": "Reserved concurrency pada kedua fungsi membatasi batch dan menyediakan jatah terpisah bagi checkout."},
    wrong: [
      {"en": "Batch can still overwhelm RDS.", "id": "Batch masih bisa membebani RDS."},
      {"en": "Batch could grow further.", "id": "Batch bisa makin besar."},
      {"en": "", "id": ""},
      {"en": "Preallocation alone permits spillover.", "id": "Praalokasi saja masih mengizinkan kelebihan trafik."}
    ],
    keywords: [
      ["950 concurrent", "950 eksekusi paralel", "Batasi batch"],
      ["starving", "kekurangan jatah", "Lindungi checkout"]
    ],
    tip: {"en": "Find a ceiling and a reservation.", "id": "Cari batas atas sekaligus jaminan."}
  },
  {
    id: "dva-d1-24",
    domain: 4,
    task: "4.3",
    source: "https://docs.aws.amazon.com/lambda/latest/dg/provisioned-concurrency.html",
    q: {"en": "A customer-facing API backed by AWS Lambda experiences cold starts during morning traffic ramps. The team can forecast demand by hour. It wants Lambda to initialize a specified number of environments for a production alias before each peak. Which configuration meets the requirement?", "id": "API pelanggan berbasis AWS Lambda mengalami cold start saat trafik pagi naik. Tim bisa memperkirakan beban per jam. Lambda perlu menyiapkan sejumlah environment tertentu untuk alias produksi sebelum tiap jam sibuk. Konfigurasi mana yang tepat?"},
    options: [
      {"en": "Increase reserved concurrency before peak hours", "id": "Naikkan reserved concurrency menjelang jam sibuk"},
      {"en": "Invoke the alias periodically with a timer", "id": "Panggil alias berkala lewat timer"},
      {"en": "Enable SnapStart on a supported version", "id": "Aktifkan SnapStart pada versi yang didukung"},
      {"en": "Schedule provisioned concurrency on the alias", "id": "Jadwalkan provisioned concurrency pada alias"}
    ],
    answer: 3,
    why: {"en": "Scheduled provisioned concurrency prepares environments in advance. Traffic above that allocation can still see cold starts.", "id": "Provisioned concurrency terjadwal menyiapkan environment lebih awal. Trafik di luar alokasi masih bisa mengalami cold start."},
    wrong: [
      {"en": "This protects quota.", "id": "Ini melindungi kuota."},
      {"en": "Pings cannot target a specific pool size.", "id": "Ping tidak menetapkan ukuran pool."},
      {"en": "Snapshots shorten initialization on demand.", "id": "Snapshot mempersingkat inisialisasi saat diminta."},
      {"en": "", "id": ""}
    ],
    keywords: [
      ["before each peak", "sebelum tiap jam sibuk", "Jadwal"],
      ["initialize", "menyiapkan", "Siap pakai"]
    ],
    tip: {"en": "Reservation alone does not initialize code.", "id": "Pencadangan saja tidak menjalankan inisialisasi."}
  },
  {
    id: "dva-d1-25",
    domain: 4,
    task: "4.3",
    source: "https://docs.aws.amazon.com/lambda/latest/dg/snapstart.html",
    q: {"en": "A developer wants to sharply reduce cold start latency on a supported AWS Lambda runtime that has a heavy framework initialization phase, without paying continuous hourly charges for Provisioned Concurrency. Which AWS Lambda feature is built specifically for this?", "id": "Seorang developer ingin memangkas latensi cold start secara tajam pada runtime AWS Lambda yang didukung yang memiliki fase inisialisasi framework berat, tanpa membayar biaya per jam terus-menerus untuk Provisioned Concurrency. Fitur AWS Lambda mana yang dirancang khusus untuk ini?"},
    options: [
      {"en": "Lambda SnapStart", "id": "Lambda SnapStart"},
      {"en": "Reserved concurrency", "id": "Reserved concurrency"},
      {"en": "Lambda layers", "id": "Layer Lambda"},
      {"en": "Weighted aliases", "id": "Alias berbobot"}
    ],
    answer: 0,
    why: {"en": "SnapStart snapshots initialized state at publication and restores it for new environments on supported versions.", "id": "SnapStart menyimpan snapshot state setelah inisialisasi saat publikasi dan memulihkannya di environment baru untuk versi yang didukung."},
    wrong: [
      {"en": "", "id": ""},
      {"en": "Quota is separate from initialization.", "id": "Kuota terpisah dari inisialisasi."},
      {"en": "Shared packaging still needs initialization.", "id": "Paket bersama tetap perlu inisialisasi."},
      {"en": "Weights distribute traffic.", "id": "Bobot membagi trafik."}
    ],
    keywords: [
      ["initialization phase", "fase inisialisasi", "Kerja awal berat"],
      ["continuous", "terus-menerus", "Hindari pool aktif"]
    ],
    tip: {"en": "Look for state captured at publication.", "id": "Cari state yang disimpan saat publikasi."}
  },
  {
    id: "dva-d1-26",
    domain: 3,
    task: "3.3",
    source: "https://docs.aws.amazon.com/lambda/latest/dg/configuring-alias-routing.html",
    q: {"en": "A team deploys a new release of an AWS Lambda function and wants to route 10% of production traffic to the new release while keeping 90% on the stable release, without changing the client invocation ARN. How should they configure Lambda?", "id": "Sebuah tim merilis pembaruan fungsi AWS Lambda dan ingin mengarahkan 10% trafik produksi ke rilis baru sambil mempertahankan 90% di rilis stabil, tanpa mengubah ARN pemanggilan di klien. Bagaimana mereka harus mengonfigurasi Lambda?"},
    options: [
      {"en": "Point the production alias entirely at the new version", "id": "Arahkan seluruh alias produksi ke versi baru"},
      {"en": "Weight two published versions on the production alias", "id": "Beri bobot dua versi terbit pada alias produksi"},
      {"en": "Have clients randomly choose between two alias ARNs", "id": "Minta klien memilih acak antara dua ARN alias"},
      {"en": "Assign different concurrency limits to two functions", "id": "Atur batas concurrency berbeda pada dua fungsi"}
    ],
    answer: 1,
    why: {"en": "The existing alias can weight two published versions. Routing is probabilistic, so small samples can vary.", "id": "Alias yang ada bisa membagi trafik dua versi terbit berdasarkan bobot. Hasil sampel kecil bisa berbeda karena peruteannya probabilistik."},
    wrong: [
      {"en": "All traffic changes at once.", "id": "Seluruh trafik langsung berpindah."},
      {"en": "", "id": ""},
      {"en": "Clients must change.", "id": "Klien harus berubah."},
      {"en": "Limits do not route calls.", "id": "Batas tidak mengarahkan panggilan."}
    ],
    keywords: [
      ["10%", "10%", "Rilis sebagian"],
      ["client invocation ARN", "ARN pemanggilan di klien", "Referensi tetap"]
    ],
    tip: {"en": "Use one stable alias ARN.", "id": "Gunakan satu ARN alias tetap."}
  },
  {
    id: "dva-d1-27",
    domain: 1,
    task: "1.2",
    source: "https://docs.aws.amazon.com/lambda/latest/dg/invocation-async-error-handling.html",
    q: {"en": "An asynchronous AWS Lambda invocation reaches the handler, which throws an exception while calling a partner webhook. The same error occurs on each attempt. With default error handling, no throttling and ample time before expiry, how many additional attempts will Lambda make?", "id": "Invokasi asinkron AWS Lambda mencapai handler yang melempar exception saat memanggil webhook mitra. Error yang sama muncul tiap percobaan. Dengan pengaturan bawaan, tanpa throttling dan waktu cukup sebelum kedaluwarsa, berapa percobaan tambahan oleh Lambda?"},
    options: [
      {"en": "Zero", "id": "Nol"},
      {"en": "One", "id": "Satu"},
      {"en": "Two", "id": "Dua"},
      {"en": "Three", "id": "Tiga"}
    ],
    answer: 2,
    why: {"en": "Lambda retries a function error twice by default. Throttling follows a different schedule.", "id": "Lambda mengulang error fungsi dua kali secara default. Throttling punya jadwal berbeda."},
    wrong: [
      {"en": "This overlooks asynchronous retries.", "id": "Retry asinkron terlewat."},
      {"en": "Another retry follows the first.", "id": "Masih ada retry kedua."},
      {"en": "", "id": ""},
      {"en": "Three includes the original attempt.", "id": "Tiga termasuk percobaan awal."}
    ],
    keywords: [
      ["throws", "melempar", "Error fungsi"],
      ["additional attempts", "percobaan tambahan", "Keluarkan percobaan awal"]
    ],
    tip: {"en": "Count retries separately.", "id": "Hitung retry terpisah."}
  },
  {
    id: "dva-d1-28",
    domain: 1,
    task: "1.2",
    source: "https://docs.aws.amazon.com/lambda/latest/dg/chapter-layers.html",
    q: {"en": "Fourteen AWS Lambda functions across a microservices team all bundle the same 18 MB internal validation and SDK helper library inside each deployment package, slowing CI builds and duplicating updates. What is the cleanest way to share this library across the functions?", "id": "Empat belas fungsi AWS Lambda dalam satu tim microservice semuanya membundel pustaka validasi dan helper SDK internal 18 MB yang sama di tiap paket deployment, sehingga memperlambat build CI dan menduplikasi pembaruan. Apa cara paling bersih untuk berbagi pustaka ini lintas fungsi?"},
    options: [
      {"en": "Vendor a copy in each repository", "id": "Salin pustaka ke tiap repositori"},
      {"en": "Install the package during each build", "id": "Pasang paket saat tiap build"},
      {"en": "Fetch the library from S3 per invocation", "id": "Ambil pustaka dari S3 tiap invokasi"},
      {"en": "Publish and attach a Lambda layer", "id": "Terbitkan dan pasang layer Lambda"}
    ],
    answer: 3,
    why: {"en": "A versioned layer supplies the library separately from each function ZIP. Update the layer reference when upgrading.", "id": "Layer berversi memasok pustaka terpisah dari ZIP tiap fungsi. Perbarui referensi layer saat upgrade."},
    wrong: [
      {"en": "Updates remain duplicated.", "id": "Pembaruan tetap berulang."},
      {"en": "Every artifact still bundles it.", "id": "Tiap artefak tetap memuat pustaka."},
      {"en": "This adds recurring network work.", "id": "Ini menambah akses jaringan berulang."},
      {"en": "", "id": ""}
    ],
    keywords: [
      ["same 18 MB", "18 MB yang sama", "Dependensi bersama"],
      ["duplicating updates", "menduplikasi pembaruan", "Pisahkan versi"]
    ],
    tip: {"en": "Share dependencies across ZIP functions.", "id": "Bagikan dependensi antar fungsi ZIP."}
  },
  {
    id: "dva-d1-29",
    domain: 4,
    task: "4.3",
    source: "https://docs.aws.amazon.com/lambda/latest/dg/best-practices.html",
    q: {"en": "A developer's Python Lambda function creates a new boto3 DynamoDB client and parses a 10 MB reference JSON file from S3 inside the handler function on every invocation, causing high p95 latency. What is the BEST code-level optimization?", "id": "Fungsi Lambda Python milik developer membuat klien boto3 DynamoDB baru dan mem-parsing file JSON referensi 10 MB dari S3 di dalam fungsi handler pada setiap invokasi, menyebabkan latensi p95 tinggi. Apa optimasi level kode TERBAIK?"},
    options: [
      {"en": "Initialize both at module scope", "id": "Inisialisasi keduanya di tingkat modul"},
      {"en": "Recreate both in parallel per call", "id": "Buat ulang keduanya paralel tiap panggilan"},
      {"en": "Reuse only the S3 connection", "id": "Pakai ulang koneksi S3 saja"},
      {"en": "Cache the raw file and parse per request", "id": "Cache file mentah dan uraikan tiap permintaan"}
    ],
    answer: 0,
    why: {"en": "Module initialization runs once per new environment. Reuse the client and parsed immutable reference data across warm calls.", "id": "Inisialisasi modul berjalan sekali tiap environment baru. Pakai ulang klien dan data referensi tetap yang sudah diurai saat warm."},
    wrong: [
      {"en": "", "id": ""},
      {"en": "Both costs recur.", "id": "Kedua biaya tetap berulang."},
      {"en": "Parsing and client setup recur.", "id": "Parsing dan pembuatan klien tetap berulang."},
      {"en": "This repeats parsing.", "id": "Parsing masih diulang."}
    ],
    keywords: [
      ["inside the handler", "di dalam fungsi handler", "Inisialisasi berulang"],
      ["every invocation", "setiap invokasi", "Peluang reuse"]
    ],
    tip: {"en": "Reuse static data on warm calls.", "id": "Pakai ulang data statis saat warm."}
  },
  {
    id: "dva-d1-30",
    domain: 1,
    task: "1.2",
    source: "https://docs.aws.amazon.com/lambda/latest/dg/lambda-extensions.html",
    q: {"en": "A team wants to run a monitoring agent alongside its ZIP-based Lambda function. The agent must run in its own process in the execution environment and receive lifecycle notifications such as Shutdown. Which Lambda integration should the developer use?", "id": "Tim ingin menjalankan agen pemantauan bersama fungsi Lambda berbasis ZIP. Agen harus berjalan dalam proses sendiri di environment eksekusi dan menerima notifikasi siklus hidup seperti Shutdown. Integrasi Lambda mana yang tepat?"},
    options: [
      {"en": "An internal extension", "id": "Ekstensi internal"},
      {"en": "An external extension", "id": "Ekstensi eksternal"},
      {"en": "A handler decorator", "id": "Dekorator handler"},
      {"en": "An asynchronous destination", "id": "Destinasi asinkron"}
    ],
    answer: 1,
    why: {"en": "An external extension runs separately and can subscribe to lifecycle events through the Extensions API.", "id": "Ekstensi eksternal berjalan terpisah dan bisa berlangganan event siklus hidup lewat Extensions API."},
    wrong: [
      {"en": "It runs in the runtime process.", "id": "Berjalan di proses runtime."},
      {"en": "", "id": ""},
      {"en": "It wraps the handler in process.", "id": "Membungkus handler dalam proses yang sama."},
      {"en": "It receives invocation results.", "id": "Menerima hasil invokasi."}
    ],
    keywords: [
      ["own process", "proses sendiri", "Pemisahan proses"],
      ["Shutdown", "Shutdown", "Siklus hidup"]
    ],
    tip: {"en": "Check the process boundary.", "id": "Cek batas proses."}
  },
  {
    id: "dva-d1-31",
    domain: 1,
    task: "1.3",
    source: "https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/read-write-operations.html",
    q: {"en": "An application performs 20 strongly consistent reads per second on an Amazon DynamoDB table in Provisioned capacity mode, where each item is 6 KB. What is the MINIMUM number of Read Capacity Units (RCUs) required?", "id": "Sebuah aplikasi melakukan 20 strongly consistent reads per detik pada tabel Amazon DynamoDB mode Provisioned, di mana tiap item berukuran 6 KB. Berapa jumlah MINIMUM Read Capacity Units (RCU) yang dibutuhkan?"},
    options: [
      {"en": "20 RCU", "id": "20 RCU"},
      {"en": "30 RCU", "id": "30 RCU"},
      {"en": "40 RCU", "id": "40 RCU"},
      {"en": "80 RCU", "id": "80 RCU"}
    ],
    answer: 2,
    why: {"en": "1 RCU = 1 strongly consistent read/s up to 4 KB. First round the 6 KB item UP to the next 4 KB multiple â†’ 8 KB = 2 RCU per read. Multiply by 20 reads/s â†’ 2 Ã— 20 = 40 RCU.", "id": "1 RCU = 1 strongly consistent read/dtk hingga 4 KB. Bulatkan ukuran 6 KB KE ATAS ke kelipatan 4 KB terdekat â†’ 8 KB = 2 RCU per baca. Kalikan 20 baca/dtk â†’ 2 Ã— 20 = 40 RCU."},
    wrong: [
      {"en": "20 RCU would only cover 20 eventually consistent reads/s of 6 KB items (or 20 strongly consistent reads/s of â‰¤ 4 KB items).", "id": "20 RCU hanya cukup untuk 20 eventually consistent reads/dtk item 6 KB (atau strongly consistent â‰¤ 4 KB)."},
      {"en": "30 RCU comes from dividing 6 by 4 without rounding up (1.5 Ã— 20), which violates DynamoDB's round-up-to-4-KB rule.", "id": "30 RCU berasal dari 6 Ã· 4 tanpa pembulatan ke atas (1,5 Ã— 20), padahal DynamoDB wajib membulatkan ke atas ke kelipatan 4 KB."},
      {"en": "", "id": ""},
      {"en": "80 RCU would be needed for 20 transactional reads/s of 6 KB items (2Ã— strongly consistent).", "id": "80 RCU adalah biaya untuk 20 transactional reads/dtk item 6 KB (2Ã— lipat strongly consistent)."}
    ],
    keywords: [
      ["strongly consistent", "strongly consistent", "Satu baca per unit"],
      ["6 KB", "6 KB", "Dua blok"]
    ],
    tip: {"en": "Strongly consistent RCU = ceil(itemKB / 4) Ã— reads/sec. Always round item size UP to 4 KB first!", "id": "RCU strongly consistent = ceil(itemKB / 4) Ã— baca/dtk. Selalu bulatkan ukuran item KE ATAS ke kelipatan 4 KB dulu!"}
  },
  {
    id: "dva-d1-32",
    domain: 1,
    task: "1.3",
    source: "https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Constraints.html",
    q: {"en": "A product catalog service performs 100 eventually consistent GetItem reads per second against an Amazon DynamoDB table in provisioned mode. Each item is exactly 5 KB and requests are evenly distributed. What minimum read capacity does the table need?", "id": "Layanan katalog produk melakukan 100 pembacaan GetItem eventually consistent per detik pada tabel Amazon DynamoDB mode provisioned. Tiap item tepat 5 KB dan permintaan tersebar merata. Berapa kapasitas baca minimum tabel?"},
    options: [
      {"en": "50 RCU", "id": "50 RCU"},
      {"en": "63 RCU", "id": "63 RCU"},
      {"en": "200 RCU", "id": "200 RCU"},
      {"en": "100 RCU", "id": "100 RCU"}
    ],
    answer: 3,
    why: {"en": "Round 5 KB UP to the nearest 4 KB multiple â†’ 8 KB (2 units of 4 KB). Because 1 RCU supports 2 eventually consistent reads/s of up to 4 KB, each 5 KB eventually consistent read costs 1 RCU â†’ 100 Ã— 1 = 100 RCU (formula: ceil(5/4) Ã— 100 Ã· 2 = 100).", "id": "Bulatkan 5 KB KE ATAS ke kelipatan 4 KB â†’ 8 KB (2 blok 4 KB). Karena 1 RCU mendukung 2 eventually consistent reads/dtk hingga 4 KB, maka: (2 Ã— 100) Ã· 2 = 100 RCU."},
    wrong: [
      {"en": "50 RCU would only cover items up to 4 KB (1 Ã— 100 Ã· 2).", "id": "50 RCU hanya cukup bila ukuran item â‰¤ 4 KB (1 Ã— 100 Ã· 2)."},
      {"en": "63 RCU forgets to round 5 KB up to 8 KB before dividing by 2.", "id": "63 RCU lupa membulatkan 5 KB ke atas menjadi 8 KB sebelum dibagi 2."},
      {"en": "200 RCU is the cost for strongly consistent reads (not eventually consistent reads).", "id": "200 RCU adalah kebutuhan untuk strongly consistent reads, bukan eventually consistent."},
      {"en": "", "id": ""}
    ],
    keywords: [
      ["eventually consistent", "eventually consistent", "Setengah biaya baca kuat"],
      ["5 KB", "5 KB", "Bulatkan per item"]
    ],
    tip: {"en": "Eventually consistent RCU = ceil(itemKB / 4) Ã— reads/sec Ã· 2 (half the cost of strongly consistent).", "id": "RCU eventually consistent = ceil(itemKB / 4) Ã— baca/dtk Ã· 2 (setengah dari strongly consistent)."}
  },
  {
    id: "dva-d1-33",
    domain: 1,
    task: "1.3",
    source: "https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/read-write-operations.html",
    q: {"en": "A telemetry app writes 15 items per second to Amazon DynamoDB (Provisioned mode) using standard PutItem calls, where each item is 2.3 KB. What is the MINIMUM number of Write Capacity Units (WCUs) needed?", "id": "Aplikasi telemetri menulis 15 item per detik ke Amazon DynamoDB (mode Provisioned) memakai PutItem standar, dengan ukuran tiap item 2,3 KB. Berapa jumlah MINIMUM Write Capacity Units (WCU) yang dibutuhkan?"},
    options: [
      {"en": "45 WCU", "id": "45 WCU"},
      {"en": "35 WCU", "id": "35 WCU"},
      {"en": "30 WCU", "id": "30 WCU"},
      {"en": "90 WCU", "id": "90 WCU"}
    ],
    answer: 0,
    why: {"en": "1 WCU = 1 standard write/s of up to 1 KB. Round 2.3 KB UP to the next 1 KB multiple â†’ 3 WCU per write. Multiply by 15 writes/s â†’ 3 Ã— 15 = 45 WCU.", "id": "1 WCU = 1 tulis standar/dtk hingga 1 KB. Bulatkan 2,3 KB KE ATAS ke kelipatan 1 KB terdekat â†’ 3 WCU per tulis. Kalikan 15 tulis/dtk â†’ 3 Ã— 15 = 45 WCU."},
    wrong: [
      {"en": "", "id": ""},
      {"en": "35 WCU comes from multiplying 2.3 Ã— 15 without rounding 2.3 KB up to 3 KB per item first.", "id": "35 WCU berasal dari 2,3 Ã— 15 tanpa membulatkan 2,3 KB ke atas menjadi 3 KB dulu."},
      {"en": "30 WCU rounds 2.3 KB down to 2 KB instead of rounding up.", "id": "30 WCU membulatkan 2,3 KB ke bawah menjadi 2 KB, padahal wajib dibulatkan ke atas."},
      {"en": "90 WCU is the requirement for transactional writes (2Ã— standard WCU), not standard PutItem.", "id": "90 WCU adalah kebutuhan untuk transactional writes (2Ã— WCU standar), bukan PutItem standar."}
    ],
    keywords: [
      ["15 items", "15 item", "Laju tulis"],
      ["2.3 KB", "2,3 KB", "Tiga blok"]
    ],
    tip: {"en": "Standard WCU = ceil(itemKB / 1) Ã— writes/sec. Always round item size UP to the nearest 1 KB!", "id": "WCU standar = ceil(itemKB / 1) Ã— tulis/dtk. Selalu bulatkan ukuran item KE ATAS ke kelipatan 1 KB!"}
  },
  {
    id: "dva-d1-34",
    domain: 1,
    task: "1.3",
    source: "https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Constraints.html",
    q: {"en": "A payment service executes 10 DynamoDB TransactWriteItems operations per second, and each transaction writes one 1.5 KB item. How many WCUs are consumed per second?", "id": "Layanan pembayaran menjalankan 10 operasi DynamoDB TransactWriteItems per detik, dan tiap transaksi menulis satu item berukuran 1,5 KB. Berapa WCU yang terpakai per detik?"},
    options: [
      {"en": "20 WCU", "id": "20 WCU"},
      {"en": "40 WCU", "id": "40 WCU"},
      {"en": "30 WCU", "id": "30 WCU"},
      {"en": "15 WCU", "id": "15 WCU"}
    ],
    answer: 1,
    why: {"en": "Round 1.5 KB UP to 2 KB (2 standard WCUs per item). Transactional writes cost 2Ã— standard writes (prepare + commit), so each write consumes 4 WCUs â†’ 4 Ã— 10 = 40 WCU.", "id": "Bulatkan 1,5 KB KE ATAS menjadi 2 KB (2 WCU standar per item). Transactional write memakan 2Ã— biaya standar, sehingga tiap tulis memakan 4 WCU â†’ 4 Ã— 10 = 40 WCU."},
    wrong: [
      {"en": "20 WCU is the cost for standard (non-transactional) writes of 1.5 KB items.", "id": "20 WCU hanya untuk tulis standar non-transaksional item 1,5 KB."},
      {"en": "", "id": ""},
      {"en": "30 WCU multiplies 1.5 Ã— 2 Ã— 10 without rounding 1.5 KB up to 2 KB first.", "id": "30 WCU mengalikan 1,5 Ã— 2 Ã— 10 tanpa membulatkan 1,5 KB ke atas menjadi 2 KB dulu."},
      {"en": "15 WCU omits both the 1 KB ceiling round-up and the 2Ã— transactional multiplier.", "id": "15 WCU melewatkan pembulatan 1 KB ke atas sekaligus pengali 2Ã— transaksi."}
    ],
    keywords: [
      ["TransactWriteItems", "TransactWriteItems", "Dua kali biaya"],
      ["1.5 KB", "1,5 KB", "Bulatkan dulu"]
    ],
    tip: {"en": "DynamoDB Transactional reads & writes ALWAYS cost 2Ã— standard RCU/WCU!", "id": "Transactional read & write di DynamoDB SELALU memakan 2Ã— lipat RCU/WCU standar!"}
  },
  {
    id: "dva-d1-35",
    domain: 1,
    task: "1.3",
    source: "https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/GSI.html",
    q: {"en": "An existing Amazon DynamoDB table already holds millions of order items with partition key orderId. Six months after launch, the team needs a new query pattern to look up all orders by customerEmail, and eventual consistency is acceptable. What should the developer create?", "id": "Tabel Amazon DynamoDB yang sudah berjalan berisi jutaan item pesanan dengan partition key orderId. Enam bulan setelah peluncuran, tim butuh pola query baru untuk mencari semua pesanan berdasarkan customerEmail, dan eventual consistency dapat diterima. Apa yang harus dibuat developer?"},
    options: [
      {"en": "A GSI on orderId sorted by customerEmail", "id": "GSI pada orderId terurut menurut customerEmail"},
      {"en": "A GSI on orderId projecting customerEmail", "id": "GSI pada orderId dengan proyeksi customerEmail"},
      {"en": "A GSI partitioned by customerEmail", "id": "GSI dengan partition key customerEmail"},
      {"en": "A GSI on orderDate sorted by customerEmail", "id": "GSI pada orderDate terurut menurut customerEmail"}
    ],
    answer: 2,
    why: {"en": "A GSI can use a different partition key and can be added to an existing table.", "id": "GSI bisa memakai partition key lain dan ditambahkan ke tabel yang ada."},
    wrong: [
      {"en": "Queries still need orderId.", "id": "Query tetap perlu orderId."},
      {"en": "Projection only copies the field.", "id": "Proyeksi hanya menyalin field."},
      {"en": "", "id": ""},
      {"en": "The caller would need a date.", "id": "Pemanggil perlu tanggal."}
    ],
    keywords: [
      ["existing", "sudah berjalan", "Tambah setelah pembuatan"],
      ["customerEmail", "customerEmail", "Kunci pencarian"]
    ],
    tip: {"en": "Start with the value known to the caller.", "id": "Mulai dari nilai yang diketahui pemanggil."}
  },
  {
    id: "dva-d1-36",
    domain: 1,
    task: "1.3",
    source: "https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/LSI.html",
    q: {"en": "A developer is designing a brand-new DynamoDB table with partition key userId and sort key createdAt. One query must fetch a user's orders sorted by status with STRONGLY consistent reads, and each user's total item collection will remain well under 2 GB. Which index fits BEST?", "id": "Seorang developer merancang tabel DynamoDB baru dengan partition key userId dan sort key createdAt. Satu query harus mengambil pesanan seorang user terurut berdasarkan status dengan STRONGLY consistent reads, dan total koleksi item tiap user selalu di bawah 2 GB. Indeks mana yang PALING pas?"},
    options: [
      {"en": "GSI on userId and status", "id": "GSI pada userId dan status"},
      {"en": "GSI on status and userId", "id": "GSI pada status dan userId"},
      {"en": "LSI on userId and orderId", "id": "LSI pada userId dan orderId"},
      {"en": "LSI on userId and status", "id": "LSI pada userId dan status"}
    ],
    answer: 3,
    why: {"en": "An LSI keeps userId, supplies a new sort key and supports strong reads. Define it when creating the table.", "id": "LSI mempertahankan userId, memberi sort key baru dan mendukung baca kuat. Tentukan saat membuat tabel."},
    wrong: [
      {"en": "GSI reads are eventual.", "id": "Baca GSI bersifat eventual."},
      {"en": "This partitions by status.", "id": "Partisinya berdasarkan status."},
      {"en": "Order IDs determine the sequence.", "id": "ID pesanan menentukan urutan."},
      {"en": "", "id": ""}
    ],
    keywords: [
      ["userId", "userId", "Partisi sama"],
      ["STRONGLY", "STRONGLY", "Butuh konsistensi kuat"]
    ],
    tip: {"en": "Check consistency before key order.", "id": "Periksa konsistensi sebelum urutan key."}
  },
  {
    id: "dva-d1-37",
    domain: 1,
    task: "1.3",
    source: "https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Query.Pagination.html",
    q: {"en": "A DynamoDB Query operation returns only the first 1 MB of matching items even though 3.5 MB of matching items exist in the partition. How should the application retrieve all matching items?", "id": "Operasi DynamoDB Query hanya mengembalikan 1 MB pertama dari item yang cocok meskipun ada 3,5 MB item cocok di dalam partisi. Bagaimana aplikasi harus mengambil seluruh item yang cocok?"},
    options: [
      {"en": "Pass LastEvaluatedKey as ExclusiveStartKey", "id": "Teruskan LastEvaluatedKey sebagai ExclusiveStartKey"},
      {"en": "Repeat the query with a higher item Limit", "id": "Ulangi query dengan Limit item lebih tinggi"},
      {"en": "Repeat the query with ConsistentRead enabled", "id": "Ulangi query dengan ConsistentRead aktif"},
      {"en": "Use the first item as ExclusiveStartKey", "id": "Pakai item pertama sebagai ExclusiveStartKey"}
    ],
    answer: 0,
    why: {"en": "Use LastEvaluatedKey as the next ExclusiveStartKey until the response omits the continuation key.", "id": "Gunakan LastEvaluatedKey sebagai ExclusiveStartKey berikutnya sampai key lanjutan tidak muncul."},
    wrong: [
      {"en": "", "id": ""},
      {"en": "The size cap still applies.", "id": "Batas ukuran tetap berlaku."},
      {"en": "Consistency leaves pagination unchanged.", "id": "Konsistensi tidak mengubah paginasi."},
      {"en": "This repeats most of the page.", "id": "Sebagian besar halaman akan terulang."}
    ],
    keywords: [
      ["first 1 MB", "1 MB pertama", "Batas halaman"],
      ["all matching", "seluruh item yang cocok", "Lanjut sampai akhir"]
    ],
    tip: {"en": "Look at the key returned with the page.", "id": "Lihat key bersama halaman."}
  },
  {
    id: "dva-d1-38",
    domain: 1,
    task: "1.3",
    source: "https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/BestPractices_ImplementingVersionControl.html",
    q: {"en": "Two concurrent users edit the same customer profile item in Amazon DynamoDB at the same time. The developer wants to prevent the second update from silently overwriting the first user's changes without using heavy distributed locks. Which pattern should be implemented?", "id": "Dua pengguna bersamaan mengedit item profil pelanggan yang sama di Amazon DynamoDB pada waktu yang sama. Developer ingin mencegah pembaruan kedua menimpa perubahan pengguna pertama secara diam-diam tanpa memakai lock terdistribusi berat. Pola mana yang harus diterapkan?"},
    options: [
      {"en": "Read consistently before an unconditional write", "id": "Baca kuat sebelum menulis tanpa syarat"},
      {"en": "Check and increment a version in a conditional write", "id": "Periksa dan naikkan versi dalam penulisan bersyarat"},
      {"en": "Write only if the profile key exists", "id": "Tulis hanya jika key profil ada"},
      {"en": "Capture old and new images in DynamoDB Streams", "id": "Rekam data lama dan baru di DynamoDB Streams"}
    ],
    answer: 1,
    why: {"en": "A conditional update compares the expected version and increments it atomically. A stale writer must reconcile changes.", "id": "Update bersyarat membandingkan lalu menaikkan versi secara atomik. Penulis dengan versi lama harus menyelaraskan perubahan."},
    wrong: [
      {"en": "Another write can intervene.", "id": "Tulisan lain bisa menyela."},
      {"en": "", "id": ""},
      {"en": "Existence says nothing about changes.", "id": "Keberadaan tidak menunjukkan perubahan."},
      {"en": "Capture follows the overwrite.", "id": "Perekaman terjadi setelah ditimpa."}
    ],
    keywords: [
      ["same customer profile", "profil pelanggan yang sama", "Konflik"],
      ["silently overwriting", "menimpa", "Cek versi"]
    ],
    tip: {"en": "Check freshness during the write.", "id": "Cek versi saat menulis."}
  },
  {
    id: "dva-d1-39",
    domain: 1,
    task: "1.3",
    source: "https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/DAX.consistency.html",
    q: {"en": "A gaming leaderboard app reads hot player profile items from Amazon DynamoDB at 50,000 requests/second and needs microsecond read latency with minimal changes to existing DynamoDB SDK code. Eventual consistency is acceptable. Which service is the BEST fit?", "id": "Aplikasi papan skor game membaca item profil pemain populer dari Amazon DynamoDB sebesar 50.000 request/detik dan butuh latensi baca mikrodetik dengan perubahan minimal pada kode SDK DynamoDB yang ada. Eventual consistency dapat diterima. Layanan mana yang PALING tepat?"},
    options: [
      {"en": "Amazon ElastiCache for Memcached", "id": "Amazon ElastiCache for Memcached"},
      {"en": "Amazon ElastiCache for Valkey", "id": "Amazon ElastiCache for Valkey"},
      {"en": "Amazon DynamoDB Accelerator", "id": "Amazon DynamoDB Accelerator"},
      {"en": "Amazon CloudFront", "id": "Amazon CloudFront"}
    ],
    answer: 2,
    why: {"en": "DAX caches eventually consistent reads through a DynamoDB-compatible client.", "id": "DAX menyimpan hasil baca eventual lewat klien yang kompatibel dengan DynamoDB."},
    wrong: [
      {"en": "The app must manage cache keys.", "id": "Aplikasi harus mengelola key cache."},
      {"en": "This requires separate cache calls.", "id": "Perlu panggilan cache terpisah."},
      {"en": "", "id": ""},
      {"en": "Edge caching needs an HTTP origin.", "id": "Cache edge perlu origin HTTP."}
    ],
    keywords: [
      ["microsecond", "mikrodetik", "Cache baca"],
      ["minimal changes", "perubahan minimal", "API kompatibel"]
    ],
    tip: {"en": "Check client compatibility.", "id": "Periksa kompatibilitas klien."}
  },
  {
    id: "dva-d1-40",
    domain: 1,
    task: "1.3",
    source: "https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/time-to-live-ttl-streams.html",
    q: {"en": "A single-Region DynamoDB table stores sessions. The application already rejects expired sessions immediately. Physical cleanup may lag by several days but must consume no write capacity. A developer must also archive the removed session images to S3. Which combination meets both requirements?", "id": "Tabel DynamoDB satu Region menyimpan sesi. Aplikasi langsung menolak sesi kedaluwarsa. Pembersihan fisik boleh tertunda beberapa hari tetapi tidak boleh memakai kapasitas tulis. Developer juga harus mengarsipkan isi sesi yang dihapus ke S3. Kombinasi mana yang sesuai?"},
    options: [
      {"en": "Scheduled DeleteItem and a stream with old images", "id": "DeleteItem terjadwal dan stream data lama"},
      {"en": "TTL and a keys-only stream consumer", "id": "TTL dan konsumer stream khusus key"},
      {"en": "Scheduled BatchWriteItem and daily exports", "id": "BatchWriteItem terjadwal dan ekspor harian"},
      {"en": "TTL and a stream consumer archiving old images", "id": "TTL dan konsumer stream yang mengarsipkan data lama"}
    ],
    answer: 3,
    why: {"en": "TTL deletes asynchronously without local write capacity. A Lambda consumer can archive old images from the stream.", "id": "TTL menghapus asinkron tanpa kapasitas tulis lokal. Lambda bisa mengarsipkan data lama dari stream."},
    wrong: [
      {"en": "Explicit deletes consume capacity.", "id": "Hapus eksplisit memakai kapasitas."},
      {"en": "The session contents are missing.", "id": "Isi sesi tidak tersedia."},
      {"en": "Batch deletes still consume writes.", "id": "Hapus batch tetap memakai kapasitas."},
      {"en": "", "id": ""}
    ],
    keywords: [
      ["several days", "beberapa hari", "Penghapusan asinkron"],
      ["removed session images", "isi sesi yang dihapus", "Butuh data lama"]
    ],
    tip: {"en": "Separate expiration from deletion.", "id": "Pisahkan kedaluwarsa dan penghapusan."}
  },
  {
    id: "dva-d1-41",
    domain: 1,
    task: "1.3",
    source: "https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/bp-use-s3-too.html",
    q: {"en": "A document management app stores metadata in Amazon DynamoDB, and users occasionally upload 1.5 MB PDF attachments that must be linked to each record. Attempting to store the PDF binary inside the DynamoDB item fails. What is the recommended AWS design?", "id": "Aplikasi manajemen dokumen menyimpan metadata di Amazon DynamoDB, dan pengguna sesekali mengunggah lampiran PDF 1,5 MB yang harus terhubung ke tiap record. Menyimpan biner PDF langsung di dalam item DynamoDB gagal. Apa desain AWS yang direkomendasikan?"},
    options: [
      {"en": "Store the PDF in S3 and retain its object key", "id": "Simpan PDF di S3 dan catat key objeknya"},
      {"en": "Encode the PDF as a Base64 string in the item", "id": "Simpan PDF sebagai string Base64 dalam item"},
      {"en": "Put the binary in a separate DynamoDB item", "id": "Simpan biner di item DynamoDB terpisah"},
      {"en": "Use a transaction to write the oversized item", "id": "Tulis item besar lewat transaksi"}
    ],
    answer: 0,
    why: {"en": "The item limit is 400 KB. Retain the S3 object key with the metadata.", "id": "Batas item 400 KB. Simpan key objek S3 bersama metadata."},
    wrong: [
      {"en": "", "id": ""},
      {"en": "Encoding expands the file.", "id": "Pengodean memperbesar file."},
      {"en": "That item has the same limit.", "id": "Batas item tetap sama."},
      {"en": "Individual item limits still apply.", "id": "Batas tiap item tetap berlaku."}
    ],
    keywords: [
      ["1.5 MB", "1,5 MB", "Melebihi ukuran item"],
      ["linked", "terhubung", "Simpan referensi"]
    ],
    tip: {"en": "Keep large blobs outside the item.", "id": "Pisahkan blob besar dari item."}
  },
  {
    id: "dva-d1-42",
    domain: 1,
    task: "1.3",
    source: "https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/bp-partition-key-uniform-load.html",
    q: {"en": "An IoT backend writes sensor events to Amazon DynamoDB using status (only 3 possible values: \"OK\", \"WARN\", \"ERR\") as the partition key. During peak ingestion, writes suffer severe throttling even though total table WCU utilization is below 40%. Why is this happening and how should it be fixed?", "id": "Backend IoT menulis event sensor ke Amazon DynamoDB memakai status (hanya 3 kemungkinan nilai: \"OK\", \"WARN\", \"ERR\") sebagai partition key. Saat puncak ingest, penulisan mengalami throttling parah meski pemakaian WCU total tabel di bawah 40%. Mengapa ini terjadi dan bagaimana memperbaikinya?"},
    options: [
      {"en": "Keep status and sort by device ID", "id": "Pertahankan status dan urutkan menurut ID perangkat"},
      {"en": "Partition by evenly active device IDs", "id": "Gunakan ID perangkat yang sama aktifnya sebagai partition key"},
      {"en": "Add a status index sorted by timestamp", "id": "Tambah indeks status terurut waktu"},
      {"en": "Batch writes by status before sending", "id": "Kelompokkan tulisan per status sebelum dikirim"}
    ],
    answer: 1,
    why: {"en": "A few busy status values concentrate writes. Distributing them across many active devices reduces hot spots.", "id": "Sedikit status sibuk memusatkan tulisan. Sebarkan ke banyak perangkat aktif agar beban lebih merata."},
    wrong: [
      {"en": "The partition key remains skewed.", "id": "Partition key tetap timpang."},
      {"en": "", "id": ""},
      {"en": "The base table still concentrates writes.", "id": "Tabel utama tetap memusatkan tulisan."},
      {"en": "Batching targets the same keys.", "id": "Batch tetap menuju key yang sama."}
    ],
    keywords: [
      ["3 possible values", "3 kemungkinan nilai", "Sedikit partisi logis"],
      ["below 40%", "di bawah 40%", "Beban tidak merata"]
    ],
    tip: {"en": "Check key distribution before total capacity.", "id": "Periksa sebaran key sebelum kapasitas total."}
  },
  {
    id: "dva-d1-43",
    domain: 1,
    task: "1.3",
    source: "https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Scan.html",
    q: {"en": "A developer runs a nightly job that must export all 50 million items from a large Amazon DynamoDB table as fast as possible. A single sequential Scan takes too long. Which DynamoDB feature speeds up reading the entire table?", "id": "Seorang developer menjalankan job malam hari yang harus mengekspor seluruh 50 juta item dari tabel Amazon DynamoDB besar secepat mungkin. Satu operasi Scan sekuensial memakan waktu terlalu lama. Fitur DynamoDB mana yang mempercepat pembacaan seluruh tabel?"},
    options: [
      {"en": "Scan repeatedly with different filter expressions", "id": "Ulangi Scan dengan ekspresi filter berbeda"},
      {"en": "Use strongly consistent sequential reads", "id": "Pakai baca kuat berurutan"},
      {"en": "Run concurrent scans on separate segments", "id": "Jalankan Scan paralel pada segmen berbeda"},
      {"en": "Send simultaneous scans from the same start key", "id": "Jalankan Scan bersamaan dari key awal yang sama"}
    ],
    answer: 2,
    why: {"en": "Parallel Scan divides the table into segments. Assign each worker a different Segment and the same TotalSegments.", "id": "Parallel Scan membagi tabel menjadi segmen. Beri tiap worker Segment berbeda dan TotalSegments sama."},
    wrong: [
      {"en": "Each pass still reads the table.", "id": "Tiap putaran tetap membaca tabel."},
      {"en": "These consume more read capacity.", "id": "Kapasitas baca yang dipakai bertambah."},
      {"en": "", "id": ""},
      {"en": "Workers duplicate reads.", "id": "Worker membaca ulang data yang sama."}
    ],
    keywords: [
      ["sequential Scan", "Scan sekuensial", "Satu pembaca"],
      ["entire table", "seluruh tabel", "Bagi segmen"]
    ],
    tip: {"en": "Use spare capacity across workers.", "id": "Bagi kapasitas tersisa ke beberapa worker."}
  },
  {
    id: "dva-d1-44",
    domain: 1,
    task: "1.3",
    source: "https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/OpenSearchIngestionForDynamoDB.html",
    q: {"en": "An e-commerce app stores product items in Amazon DynamoDB for fast key lookups, and now needs fuzzy full-text search, typo tolerance, autocomplete, and multi-facet filtering across product descriptions. Which AWS data store should the developer pair with DynamoDB?", "id": "Aplikasi e-commerce menyimpan item produk di Amazon DynamoDB untuk pencarian cepat berbasis key, dan kini membutuhkan pencarian full-text fuzzy, toleransi salah ketik, autocomplete, serta filter multi-facet pada deskripsi produk. Data store AWS mana yang harus dipadukan developer dengan DynamoDB?"},
    options: [
      {"en": "Amazon ElastiCache for Memcached", "id": "Amazon ElastiCache for Memcached"},
      {"en": "Amazon DynamoDB Accelerator", "id": "Amazon DynamoDB Accelerator"},
      {"en": "Amazon S3 with Amazon Athena", "id": "Amazon S3 with Amazon Athena"},
      {"en": "Amazon OpenSearch Service", "id": "Amazon OpenSearch Service"}
    ],
    answer: 3,
    why: {"en": "OpenSearch indexes descriptions for text queries and aggregations. DynamoDB can feed it through a managed integration.", "id": "OpenSearch mengindeks deskripsi untuk kueri teks dan agregasi. DynamoDB bisa memasok data lewat integrasi terkelola."},
    wrong: [
      {"en": "Exact cache keys cannot rank fuzzy results.", "id": "Key cache eksak tidak bisa memeringkat hasil fuzzy."},
      {"en": "DAX preserves key access patterns.", "id": "DAX tetap memakai pola akses key."},
      {"en": "SQL scans suit analytical queries.", "id": "Pemindaian SQL cocok untuk analitik."},
      {"en": "", "id": ""}
    ],
    keywords: [
      ["fuzzy full-text", "full-text fuzzy", "Indeks teks"],
      ["autocomplete", "autocomplete", "Saran pencarian"]
    ],
    tip: {"en": "Keep key lookups and text search separate.", "id": "Pisahkan pencarian key dan teks."}
  },
  {
    id: "dva-d2-01",
    domain: 2,
    task: "2.1",
    source: "https://docs.aws.amazon.com/cognito/latest/developerguide/cognito-user-pools.html",
    q: {"en": "A mobile app needs user registration, password reset, MFA and social login with Google or Apple. Its API accepts access tokens issued by a managed user directory. The developers want one issuer regardless of the identity provider. Which component should they configure?", "id": "Aplikasi mobile perlu pendaftaran, reset password, MFA dan login sosial lewat Google atau Apple. API menerima access token dari direktori pengguna terkelola. Developer ingin satu penerbit token untuk semua penyedia identitas. Komponen mana yang perlu diatur?"},
    options: [
      {"en": "Amazon Cognito user pool", "id": "Amazon Cognito user pool"},
      {"en": "Amazon Cognito identity pool", "id": "Amazon Cognito identity pool"},
      {"en": "API Gateway JWT authorizer", "id": "API Gateway JWT authorizer"},
      {"en": "IAM OIDC identity provider", "id": "IAM OIDC identity provider"}
    ],
    answer: 0,
    why: {"en": "A user pool manages accounts and issues app tokens even for federated sign-in.", "id": "User pool mengelola akun dan menerbitkan token aplikasi termasuk untuk login federasi."},
    wrong: [
      {"en": "", "id": ""},
      {"en": "This supplies AWS credentials.", "id": "Ini memasok kredensial AWS."},
      {"en": "It validates existing tokens.", "id": "Ini memvalidasi token yang ada."},
      {"en": "This establishes trust for roles.", "id": "Ini membangun kepercayaan untuk role."}
    ],
    keywords: [
      ["password reset", "reset password", "Direktori pengguna"],
      ["one issuer", "satu penerbit", "Federasi"]
    ],
    tip: {"en": "Look for a directory that issues tokens.", "id": "Cari direktori penerbit token."}
  },
  {
    id: "dva-d2-02",
    domain: 2,
    task: "2.1",
    source: "https://docs.aws.amazon.com/cognito/latest/developerguide/cognito-identity.html",
    q: {"en": "After signing in through a Cognito User Pool, users of a photo-sharing mobile app need to upload photos directly from the device to their own prefix in an Amazon S3 bucket without routing large files through a backend API server. Which service should provide temporary AWS credentials to the mobile app?", "id": "Setelah login melalui Cognito User Pool, pengguna aplikasi mobile berbagi foto perlu mengunggah foto langsung dari perangkat ke prefix milik mereka sendiri di bucket Amazon S3 tanpa melewati server API backend. Layanan mana yang harus memberikan kredensial AWS sementara ke aplikasi mobile?"},
    options: [
      {"en": "A second Cognito user pool", "id": "User pool Cognito kedua"},
      {"en": "A Cognito identity pool", "id": "Identity pool Cognito"},
      {"en": "An API Gateway JWT authorizer", "id": "JWT authorizer API Gateway"},
      {"en": "A presigned S3 upload URL", "id": "URL unggah S3 bertanda tangan"}
    ],
    answer: 1,
    why: {"en": "An identity pool exchanges sign-in tokens for temporary role credentials. Scope S3 access to the identity’s prefix.", "id": "Identity pool menukar token login dengan kredensial role sementara. Batasi akses S3 ke prefiks identitasnya."},
    wrong: [
      {"en": "It issues app tokens.", "id": "Ini menerbitkan token aplikasi."},
      {"en": "", "id": ""},
      {"en": "It protects API routes.", "id": "Ini melindungi rute API."},
      {"en": "It grants a request without issuing credentials.", "id": "Ini mengizinkan permintaan tanpa memberi kredensial."}
    ],
    keywords: [
      ["own prefix", "prefix milik mereka", "Batasi izin"],
      ["temporary AWS credentials", "kredensial AWS sementara", "Akses langsung"]
    ],
    tip: {"en": "Sign-in is already complete.", "id": "Login sudah selesai."}
  },
  {
    id: "dva-d2-03",
    domain: 2,
    task: "2.1",
    source: "https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-use-lambda-authorizer.html",
    q: {"en": "An Amazon API Gateway REST API must validate custom opaque bearer tokens issued by an external corporate OAuth 2.0 server and cache the resulting authorization decision for 5 minutes to avoid calling the external server on every request. Which API Gateway authorizer should the developer configure?", "id": "Amazon API Gateway REST API harus memvalidasi opaque bearer token kustom yang diterbitkan server OAuth 2.0 korporat eksternal dan meng-cache hasil keputusan otorisasi selama 5 menit agar tidak memanggil server eksternal di tiap request. Authorizer API Gateway mana yang harus dikonfigurasi developer?"},
    options: [
      {"en": "IAM authorization with signed requests", "id": "Otorisasi IAM dengan permintaan bertanda tangan"},
      {"en": "A Cognito user pool authorizer", "id": "Authorizer user pool Cognito"},
      {"en": "A cached TOKEN Lambda authorizer", "id": "Lambda authorizer TOKEN dengan cache"},
      {"en": "A JWT authorizer using the issuer URL", "id": "JWT authorizer dengan URL penerbit"}
    ],
    answer: 2,
    why: {"en": "A TOKEN Lambda authorizer can check the external issuer and return a policy cached by token. Scope it for every applicable route.", "id": "Lambda authorizer TOKEN bisa mengecek penerbit eksternal dan mengembalikan kebijakan yang di-cache per token. Sesuaikan cakupannya untuk semua rute terkait."},
    wrong: [
      {"en": "Requires AWS credentials.", "id": "Perlu kredensial AWS."},
      {"en": "This expects Cognito tokens.", "id": "Perlu token Cognito."},
      {"en": "", "id": ""},
      {"en": "Opaque tokens lack JWT claims.", "id": "Token opaque tidak punya klaim JWT."}
    ],
    keywords: [
      ["opaque bearer tokens", "opaque bearer token", "Validasi kustom"],
      ["cache", "cache", "Gunakan ulang kebijakan"]
    ],
    tip: {"en": "Opaque tokens need custom validation.", "id": "Token opaque perlu validasi kustom."}
  },
  {
    id: "dva-d2-04",
    domain: 2,
    task: "2.1",
    source: "https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles_use_switch-role-ec2.html",
    q: {"en": "An EC2-hosted application needs to read objects from an Amazon S3 bucket and write records to Amazon DynamoDB. A junior developer proposes placing an IAM User's access key and secret key in a config file inside the Git repository. What is the BEST AWS security practice instead?", "id": "Aplikasi yang berjalan di EC2 perlu membaca objek dari bucket Amazon S3 dan menulis record ke Amazon DynamoDB. Seorang junior developer mengusulkan menaruh access key dan secret key IAM User di file konfigurasi dalam repo Git. Apa praktik keamanan AWS TERBAIK sebagai gantinya?"},
    options: [
      {"en": "Store user keys in an encrypted parameter", "id": "Simpan key user dalam parameter terenkripsi"},
      {"en": "Load an IAM user profile from an EBS volume", "id": "Baca profil IAM user dari volume EBS"},
      {"en": "Copy temporary session keys into the AMI", "id": "Salin key sesi sementara ke AMI"},
      {"en": "Attach a scoped role via an instance profile", "id": "Pasang role terbatas lewat instance profile"}
    ],
    answer: 3,
    why: {"en": "The SDK can obtain temporary credentials through the instance profile. Limit its role to the required reads and writes.", "id": "SDK bisa mengambil kredensial sementara lewat instance profile. Batasi role pada baca dan tulis yang perlu."},
    wrong: [
      {"en": "Long-lived keys still need rotation.", "id": "Key jangka panjang tetap perlu rotasi."},
      {"en": "Persistent credentials remain on disk.", "id": "Kredensial tetap tersimpan di disk."},
      {"en": "Baked credentials expire.", "id": "Kredensial dalam image kedaluwarsa."},
      {"en": "", "id": ""}
    ],
    keywords: [
      ["EC2-hosted", "berjalan di EC2", "Identitas instance"],
      ["Git repository", "repo Git", "Hindari key statis"]
    ],
    tip: {"en": "Give the workload its own role.", "id": "Beri workload role sendiri."}
  },
  {
    id: "dva-d2-05",
    domain: 4,
    task: "4.1",
    source: "https://docs.aws.amazon.com/cli/latest/reference/sts/decode-authorization-message.html",
    q: {"en": "A developer calls an AWS API from a Lambda function and receives an encoded failure message in the AccessDenied response. The developer has permission to inspect the additional denial context. Which AWS CLI command accepts that encoded string and returns the details?", "id": "Developer memanggil API AWS dari fungsi Lambda dan menerima pesan kegagalan terenkode dalam respons AccessDenied. Developer punya izin memeriksa konteks tambahan penolakan. Perintah AWS CLI mana yang menerima string terenkode itu dan menampilkan detail?"},
    options: [
      {"en": "aws sts decode-authorization-message", "id": "aws sts decode-authorization-message"},
      {"en": "aws sts get-caller-identity", "id": "aws sts get-caller-identity"},
      {"en": "aws sts get-session-token", "id": "aws sts get-session-token"},
      {"en": "aws sts assume-role-with-web-identity", "id": "aws sts assume-role-with-web-identity"}
    ],
    answer: 0,
    why: {"en": "aws sts decode-authorization-message (STS DecodeAuthorizationMessage) decrypts the encoded IAM failure payload into readable JSON showing the principal, action, resource, and policy context.", "id": "aws sts decode-authorization-message (STS DecodeAuthorizationMessage) mendekode pesan error otorisasi IAM terenkripsi menjadi JSON yang mudah dibaca (principal, action, resource, dan alasan penolakan)."},
    wrong: [
      {"en": "", "id": ""},
      {"en": "get-caller-identity returns the ARN, account, and user ID of the current IAM caller, not decoded error messages.", "id": "get-caller-identity hanya menampilkan ARN, akun, dan user ID pemanggil aktif."},
      {"en": "get-session-token issues temporary credentials (commonly used with MFA) rather than decoding authorization errors.", "id": "get-session-token menerbitkan kredensial sementara (sering untuk MFA), bukan mendekode error."},
      {"en": "assume-role-with-web-identity exchanges OIDC/web identity tokens for temporary AWS credentials.", "id": "assume-role-with-web-identity menukar token OIDC/web identity menjadi kredensial sementara."}
    ],
    keywords: [
      ["encoded", "terenkode", "Pesan khusus"],
      ["denial context", "konteks tambahan penolakan", "Rincian izin"]
    ],
    tip: {"en": "Decode encoded AccessDenied error â†’ aws sts decode-authorization-message. Check who you are â†’ aws sts get-caller-identity.", "id": "Dekode pesan AccessDenied terenkripsi â†’ aws sts decode-authorization-message. Cek identitas aktif â†’ get-caller-identity."}
  },
  {
    id: "dva-d2-06",
    domain: 2,
    task: "2.1",
    source: "https://docs.aws.amazon.com/STS/latest/APIReference/API_GetSessionToken.html",
    q: {"en": "An IAM policy requires multi-factor authentication (aws:MultiFactorAuthPresent = true) before a developer's CLI script can delete sensitive production snapshots. Which AWS STS operation lets an IAM user exchange their long-term credentials plus a TOTP MFA code for temporary MFA-authenticated credentials?", "id": "Sebuah IAM policy mewajibkan multi-factor authentication (aws:MultiFactorAuthPresent = true) sebelum skrip CLI developer bisa menghapus snapshot produksi sensitif. Operasi AWS STS mana yang memungkinkan IAM user menukar kredensial jangka panjang ditambah kode MFA TOTP menjadi kredensial sementara ber-MFA?"},
    options: [
      {"en": "sts:AssumeRole", "id": "sts:AssumeRole"},
      {"en": "sts:GetSessionToken", "id": "sts:GetSessionToken"},
      {"en": "sts:AssumeRoleWithSAML", "id": "sts:AssumeRoleWithSAML"},
      {"en": "sts:GetFederationToken", "id": "sts:GetFederationToken"}
    ],
    answer: 1,
    why: {"en": "GetSessionToken accepts the user’s credentials, device serial and code to create an MFA session.", "id": "GetSessionToken menerima kredensial user, serial perangkat dan kode untuk membuat sesi MFA."},
    wrong: [
      {"en": "This switches identity to a role.", "id": "Ini beralih ke role."},
      {"en": "", "id": ""},
      {"en": "This requires a SAML assertion.", "id": "Perlu assertion SAML."},
      {"en": "It lacks MFA device parameters.", "id": "Tidak menerima parameter perangkat MFA."}
    ],
    keywords: [
      ["multi-factor authentication", "multi-factor authentication", "MFA"],
      ["long-term credentials", "kredensial jangka panjang", "IAM user"]
    ],
    tip: {"en": "Keep the user identity while adding MFA.", "id": "Pertahankan identitas user sambil menambah MFA."}
  },
  {
    id: "dva-d2-07",
    domain: 2,
    task: "2.1",
    source: "https://docs.aws.amazon.com/STS/latest/APIReference/API_AssumeRole.html",
    q: {"en": "A service in Account A needs to read an Amazon SQS queue in Account B. The queue policy cannot change. Account B already has a reader role that trusts the application role in A. Which action should the developer authorize in A and call to obtain the reader’s temporary credentials?", "id": "Layanan di Akun A perlu membaca antrean Amazon SQS di Akun B. Kebijakan antrean tidak boleh diubah. Akun B sudah punya role pembaca yang memercayai role aplikasi di A. Aksi mana yang perlu diizinkan di A dan dipanggil untuk mendapat kredensial sementara pembaca?"},
    options: [
      {"en": "sts:GetSessionToken", "id": "sts:GetSessionToken"},
      {"en": "iam:PassRole", "id": "iam:PassRole"},
      {"en": "sts:AssumeRole", "id": "sts:AssumeRole"},
      {"en": "sts:GetFederationToken", "id": "sts:GetFederationToken"}
    ],
    answer: 2,
    why: {"en": "AssumeRole issues credentials for B’s role once A allows the call and B trusts the caller.", "id": "AssumeRole menerbitkan kredensial role B saat A mengizinkan panggilan dan B memercayai pemanggil."},
    wrong: [
      {"en": "This targets user sessions.", "id": "Untuk sesi user."},
      {"en": "This delegates a role to a service.", "id": "Menyerahkan role ke layanan."},
      {"en": "", "id": ""},
      {"en": "This creates a federated user session.", "id": "Membuat sesi user federasi."}
    ],
    keywords: [
      ["trusts", "memercayai", "Trust sudah ada"],
      ["reader role", "role pembaca", "Lintas akun"]
    ],
    tip: {"en": "Follow the trusted role path.", "id": "Ikuti jalur role tepercaya."}
  },
  {
    id: "dva-d2-08",
    domain: 2,
    task: "2.1",
    source: "https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/specifying-conditions.html",
    q: {"en": "A fitness app lets authenticated users query and update their own workout records directly in a shared Amazon DynamoDB table (partition key = userId) using credentials from Cognito Identity Pools. How can the developer enforce fine-grained access control so each user can ONLY access items matching their own userId?", "id": "Aplikasi kebugaran mengizinkan pengguna terautentikasi men-query dan memperbarui catatan olahraga mereka sendiri langsung di tabel Amazon DynamoDB bersama (partition key = userId) memakai kredensial Cognito Identity Pools. Bagaimana developer menerapkan fine-grained access control agar tiap user HANYA bisa mengakses item dengan userId miliknya sendiri?"},
    options: [
      {"en": "Restrict dynamodb:Attributes", "id": "Batasi dynamodb:Attributes"},
      {"en": "Restrict dynamodb:Select", "id": "Batasi dynamodb:Select"},
      {"en": "Restrict dynamodb:ReturnValues", "id": "Batasi dynamodb:ReturnValues"},
      {"en": "Restrict dynamodb:LeadingKeys", "id": "Batasi dynamodb:LeadingKeys"}
    ],
    answer: 3,
    why: {"en": "Use the Cognito identity ID as userId and constrain all requested partition keys with ForAllValues:StringEquals on dynamodb:LeadingKeys.", "id": "Gunakan ID identitas Cognito sebagai userId lalu batasi semua partition key yang diminta dengan ForAllValues:StringEquals pada dynamodb:LeadingKeys."},
    wrong: [
      {"en": "This selects fields.", "id": "Ini memilih field."},
      {"en": "This limits result selection.", "id": "Ini membatasi jenis hasil."},
      {"en": "This limits returned write data.", "id": "Ini membatasi hasil operasi tulis."},
      {"en": "", "id": ""}
    ],
    keywords: [
      ["partition key", "partition key", "Batas baris"],
      ["Identity Pools", "Identity Pools", "ID identitas"]
    ],
    tip: {"en": "Match the identity ID to the partition.", "id": "Cocokkan ID identitas dengan partisi."}
  },
  {
    id: "dva-d2-09",
    domain: 2,
    task: "2.1",
    source: "https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_evaluation-logic.html",
    q: {"en": "An IAM user belongs to two groups. One grants s3:GetObject and s3:DeleteObject on all objects in a bucket. The other explicitly denies deletion there. The bucket policy grants that same user both operations. No other restrictions apply. Which requests succeed?", "id": "IAM user tergabung di dua grup. Satu mengizinkan s3:GetObject dan s3:DeleteObject pada semua objek di bucket. Grup lain secara eksplisit menolak penghapusan di sana. Bucket policy mengizinkan kedua operasi bagi user itu. Tidak ada batasan lain. Permintaan mana yang berhasil?"},
    options: [
      {"en": "GetObject only", "id": "GetObject saja"},
      {"en": "DeleteObject only", "id": "DeleteObject saja"},
      {"en": "Both operations", "id": "Kedua operasi"},
      {"en": "Neither operation", "id": "Keduanya gagal"}
    ],
    answer: 0,
    why: {"en": "The explicit deny overrides both grants for deletion. Read access remains.", "id": "Deny eksplisit mengalahkan dua izin hapus. Akses baca tetap ada."},
    wrong: [
      {"en": "", "id": ""},
      {"en": "Deletion hits the deny.", "id": "Penghapusan terkena deny."},
      {"en": "A bucket allow cannot cancel the deny.", "id": "Izin bucket tidak membatalkan deny."},
      {"en": "Reads are allowed.", "id": "Baca diizinkan."}
    ],
    keywords: [
      ["explicitly denies", "secara eksplisit menolak", "Prioritas deny"],
      ["deletion", "penghapusan", "Cakupan larangan"]
    ],
    tip: {"en": "Evaluate each action separately.", "id": "Nilai tiap aksi terpisah."}
  },
  {
    id: "dva-d2-10",
    domain: 2,
    task: "2.1",
    source: "https://docs.aws.amazon.com/apigateway/latest/developerguide/api-gateway-control-access-using-iam-policies-to-invoke-api.html",
    q: {"en": "Two internal microservices communicate over an Amazon API Gateway Private REST API inside a VPC. Service A runs on AWS Lambda and must make authenticated, cryptographically signed calls to Service B's API Gateway endpoint without managing custom JWT servers or static API keys. Which API Gateway authorizer fits BEST?", "id": "Dua microservice internal berkomunikasi melalui Amazon API Gateway Private REST API di dalam VPC. Layanan A berjalan di AWS Lambda dan harus memanggil endpoint API Gateway Layanan B secara terautentikasi dan bertanda tangan kriptografis tanpa mengelola server JWT kustom atau static API key. Authorizer API Gateway mana yang PALING cocok?"},
    options: [
      {"en": "A usage plan with client API keys", "id": "Usage plan dengan API key klien"},
      {"en": "IAM authorization with SigV4", "id": "Otorisasi IAM dengan SigV4"},
      {"en": "A Cognito access token authorizer", "id": "Authorizer access token Cognito"},
      {"en": "A VPC endpoint condition alone", "id": "Syarat endpoint VPC saja"}
    ],
    answer: 1,
    why: {"en": "AWS_IAM validates signed requests. Grant execute-api:Invoke to the execution role and sign with its credentials.", "id": "AWS_IAM memvalidasi permintaan bertanda tangan. Beri role eksekusi execute-api:Invoke dan tanda tangani dengan kredensialnya."},
    wrong: [
      {"en": "Keys meter usage.", "id": "Key mengukur pemakaian."},
      {"en": "", "id": ""},
      {"en": "This checks a bearer token.", "id": "Ini memeriksa bearer token."},
      {"en": "Network origin alone cannot verify a signature.", "id": "Asal jaringan saja tidak memverifikasi tanda tangan."}
    ],
    keywords: [
      ["signed calls", "bertanda tangan", "SigV4"],
      ["AWS Lambda", "AWS Lambda", "Role eksekusi"]
    ],
    tip: {"en": "Use the workload’s AWS identity.", "id": "Gunakan identitas AWS workload."}
  },
  {
    id: "dva-d2-11",
    domain: 4,
    task: "4.1",
    source: "https://docs.aws.amazon.com/cli/latest/reference/sts/get-caller-identity.html",
    q: {"en": "A developer switches between three AWS accounts (dev, staging, prod) from their laptop CLI and wants to verify which IAM role and account ID are currently active before running a destructive deployment script. Which AWS CLI command works reliably without requiring any extra IAM permissions?", "id": "Seorang developer sering berpindah antara tiga akun AWS (dev, staging, prod) dari CLI laptopnya dan ingin memastikan IAM role serta account ID mana yang sedang aktif sebelum menjalankan skrip deployment. Perintah AWS CLI mana yang berjalan andal tanpa membutuhkan izin IAM tambahan?"},
    options: [
      {"en": "aws iam get-user", "id": "aws iam get-user"},
      {"en": "aws configure list-profiles", "id": "aws configure list-profiles"},
      {"en": "aws sts get-caller-identity", "id": "aws sts get-caller-identity"},
      {"en": "aws iam list-account-aliases", "id": "aws iam list-account-aliases"}
    ],
    answer: 2,
    why: {"en": "GetCallerIdentity returns the active ARN, account and user ID without extra permissions.", "id": "GetCallerIdentity mengembalikan ARN aktif, akun dan ID user tanpa izin tambahan."},
    wrong: [
      {"en": "This looks up an IAM user.", "id": "Mencari IAM user."},
      {"en": "Profiles are local configuration.", "id": "Profil adalah konfigurasi lokal."},
      {"en": "", "id": ""},
      {"en": "Aliases omit the active role.", "id": "Alias tidak menunjukkan role aktif."}
    ],
    keywords: [
      ["account ID", "account ID", "Akun aktif"],
      ["extra IAM permissions", "izin IAM tambahan", "Identitas sendiri"]
    ],
    tip: {"en": "Ask STS who signed the call.", "id": "Tanyakan ke STS siapa penanda tangan."}
  },
  {
    id: "dva-d2-12",
    domain: 2,
    task: "2.1",
    source: "https://docs.aws.amazon.com/STS/latest/APIReference/API_AssumeRoleWithWebIdentity.html",
    q: {"en": "A web application allows external users authenticated by an external OIDC identity provider (outside Cognito) to assume an IAM role directly and receive temporary AWS credentials. Which AWS STS API is called to exchange the OIDC ID token for temporary AWS credentials?", "id": "Sebuah aplikasi web mengizinkan pengguna eksternal yang terautentikasi lewat OIDC identity provider eksternal (di luar Cognito) untuk mengasumsikan IAM role langsung dan memperoleh kredensial AWS sementara. API AWS STS mana yang dipanggil untuk menukar OIDC ID token menjadi kredensial AWS sementara?"},
    options: [
      {"en": "sts:GetSessionToken", "id": "sts:GetSessionToken"},
      {"en": "sts:AssumeRoleWithSAML", "id": "sts:AssumeRoleWithSAML"},
      {"en": "sts:AssumeRole", "id": "sts:AssumeRole"},
      {"en": "sts:AssumeRoleWithWebIdentity", "id": "sts:AssumeRoleWithWebIdentity"}
    ],
    answer: 3,
    why: {"en": "AssumeRoleWithWebIdentity exchanges an accepted OIDC token for credentials under the role’s trust policy.", "id": "AssumeRoleWithWebIdentity menukar token OIDC yang diterima dengan kredensial sesuai trust policy role."},
    wrong: [
      {"en": "Needs IAM user credentials.", "id": "Perlu kredensial IAM user."},
      {"en": "Expects SAML XML.", "id": "Memerlukan XML SAML."},
      {"en": "Uses an AWS-signed request.", "id": "Memakai permintaan bertanda tangan AWS."},
      {"en": "", "id": ""}
    ],
    keywords: [
      ["OIDC ID token", "OIDC ID token", "Token dari luar"],
      ["assume an IAM role", "mengasumsikan IAM role", "Federasi"]
    ],
    tip: {"en": "Identify the assertion format.", "id": "Kenali format bukti identitas."}
  },
  {
    id: "dva-d2-13",
    domain: 2,
    task: "2.1",
    source: "https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-use-lambda-authorizer.html",
    q: {"en": "An API Gateway REST API requires authorization logic that inspects BOTH a custom X-Tenant-Key HTTP header AND a query string parameter (region) before granting access to backend Lambda endpoints. Which authorizer type should the developer build?", "id": "API Gateway REST API membutuhkan logika otorisasi yang memeriksa header HTTP kustom X-Tenant-Key SEKALIGUS parameter query string (region) sebelum memberi izin ke endpoint Lambda backend. Tipe authorizer mana yang harus dibuat developer?"},
    options: [
      {"en": "REQUEST Lambda authorizer", "id": "Lambda authorizer REQUEST"},
      {"en": "TOKEN Lambda authorizer", "id": "Lambda authorizer TOKEN"},
      {"en": "Cognito user pool authorizer", "id": "Authorizer user pool Cognito"},
      {"en": "IAM authorization", "id": "Otorisasi IAM"}
    ],
    answer: 0,
    why: {"en": "A REQUEST authorizer receives headers and query parameters. Include both in the cache key when caching.", "id": "Authorizer REQUEST menerima header dan parameter query. Jika pakai cache, sertakan keduanya dalam key."},
    wrong: [
      {"en": "", "id": ""},
      {"en": "Receives one token source.", "id": "Menerima satu sumber token."},
      {"en": "Checks pool tokens.", "id": "Memeriksa token pool."},
      {"en": "Evaluates AWS signatures and permissions.", "id": "Memeriksa tanda tangan dan izin AWS."}
    ],
    keywords: [
      ["X-Tenant-Key", "X-Tenant-Key", "Header"],
      ["query string", "query string", "Sumber kedua"]
    ],
    tip: {"en": "Count the identity sources.", "id": "Hitung sumber identitas."}
  },
  {
    id: "dva-d2-14",
    domain: 2,
    task: "2.1",
    source: "https://docs.aws.amazon.com/sdkref/latest/guide/standardized-credentials.html",
    q: {"en": "A developer runs a Node.js app locally with AWS_PROFILE set to dev and a working shared profile. In Amazon ECS on Fargate the container has a task role and no profiles. No static keys are set. How can one SDK client use the appropriate credentials in both places?", "id": "Developer menjalankan aplikasi Node.js lokal dengan AWS_PROFILE bernilai dev dan profil bersama yang berfungsi. Di Amazon ECS pada Fargate, kontainer punya task role tanpa profil. Tidak ada key statis. Bagaimana satu klien SDK memakai kredensial yang tepat di kedua tempat?"},
    options: [
      {"en": "Force the shared file provider", "id": "Paksa penyedia file bersama"},
      {"en": "Use the default provider chain", "id": "Pakai rantai penyedia bawaan"},
      {"en": "Force the container provider", "id": "Paksa penyedia kontainer"},
      {"en": "Use only EC2 instance metadata", "id": "Hanya pakai metadata instance EC2"}
    ],
    answer: 1,
    why: {"en": "The default chain can resolve a local profile or container credentials according to the environment.", "id": "Rantai bawaan bisa memilih profil lokal atau kredensial kontainer sesuai lingkungan."},
    wrong: [
      {"en": "No file exists on Fargate.", "id": "File tidak ada di Fargate."},
      {"en": "", "id": ""},
      {"en": "It lacks a local endpoint.", "id": "Tidak ada endpoint lokal."},
      {"en": "Neither setup supplies that source.", "id": "Keduanya tidak menyediakan sumber itu."}
    ],
    keywords: [
      ["working shared profile", "profil bersama yang berfungsi", "Sumber lokal"],
      ["task role", "task role", "Sumber kontainer"]
    ],
    tip: {"en": "Let the SDK discover credentials.", "id": "Biarkan SDK mencari kredensial."}
  },
  {
    id: "dva-d2-15",
    domain: 2,
    task: "2.2",
    source: "https://docs.aws.amazon.com/kms/latest/APIReference/API_GenerateDataKey.html",
    q: {"en": "An application needs to encrypt 15 MB customer contract files using an AWS KMS symmetric key before storing them. Calling kms:Encrypt directly fails with a ValidationException. Why did it fail, and what is the proper KMS pattern?", "id": "Sebuah aplikasi perlu mengenkripsi file kontrak pelanggan berukuran 15 MB memakai symmetric key AWS KMS sebelum disimpan. Memanggil kms:Encrypt secara langsung gagal dengan ValidationException. Mengapa gagal, dan apa pola KMS yang tepat?"},
    options: [
      {"en": "Encode the file before calling Encrypt", "id": "Enkode file sebelum memanggil Encrypt"},
      {"en": "Use an asymmetric key for direct encryption", "id": "Pakai kunci asimetris untuk enkripsi langsung"},
      {"en": "Encrypt locally with a KMS-generated data key", "id": "Enkripsi lokal dengan data key buatan KMS"},
      {"en": "Enable automatic rotation and retry Encrypt", "id": "Aktifkan rotasi otomatis lalu ulangi Encrypt"}
    ],
    answer: 2,
    why: {"en": "Direct symmetric Encrypt accepts up to 4,096 bytes. GenerateDataKey returns a usable key and a wrapped copy. Discard plaintext key material after use.", "id": "Encrypt simetris langsung menerima hingga 4.096 byte. GenerateDataKey memberi kunci siap pakai dan salinan terbungkus. Buang kunci polos setelah dipakai."},
    wrong: [
      {"en": "Encoding increases size.", "id": "Ukuran justru bertambah."},
      {"en": "Its payload limits are smaller.", "id": "Batas pesannya lebih kecil."},
      {"en": "", "id": ""},
      {"en": "Rotation leaves size limits unchanged.", "id": "Rotasi tidak mengubah batas ukuran."}
    ],
    keywords: [
      ["15 MB", "15 MB", "Data besar"],
      ["symmetric", "symmetric", "Kunci pembungkus"]
    ],
    tip: {"en": "Let KMS protect the data key.", "id": "Biarkan KMS melindungi data key."}
  },
  {
    id: "dva-d2-16",
    domain: 2,
    task: "2.2",
    source: "https://docs.aws.amazon.com/kms/latest/developerguide/key-policy-modifying-external-accounts.html",
    q: {"en": "A Lambda function in Account B has an IAM execution role with s3:GetObject and kms:Decrypt permissions, and Account A's S3 bucket policy grants Account B's role s3:GetObject. However, reading an SSE-KMS encrypted object (encrypted with Account A's customer managed KMS key) still returns AccessDenied. What is missing?", "id": "Fungsi Lambda di Akun B memiliki IAM execution role dengan izin s3:GetObject dan kms:Decrypt, serta S3 bucket policy Akun A mengizinkan s3:GetObject untuk role Akun B. Namun membaca objek terenkripsi SSE-KMS (memakai customer managed KMS key Akun A) tetap mengembalikan AccessDenied. Apa yang masih kurang?"},
    options: [
      {"en": "Grant B s3:ListBucket in A’s bucket policy", "id": "Izinkan B s3:ListBucket di bucket policy A"},
      {"en": "Grant B kms:GenerateDataKey on A’s key", "id": "Izinkan B kms:GenerateDataKey pada kunci A"},
      {"en": "Allow A to assume B’s execution role", "id": "Izinkan A memakai role eksekusi B"},
      {"en": "Allow B’s role to decrypt in A’s key policy", "id": "Izinkan role B mendekripsi lewat key policy A"}
    ],
    answer: 3,
    why: {"en": "Without a separate grant, cross-account use needs permission in A’s key policy as well as B’s IAM policy.", "id": "Tanpa grant terpisah, akses lintas akun perlu izin key policy A serta kebijakan IAM B."},
    wrong: [
      {"en": "Listing does not decrypt.", "id": "Daftar objek tidak mendekripsi."},
      {"en": "Generation serves writes.", "id": "Pembuatan key untuk penulisan."},
      {"en": "The caller already has the role.", "id": "Pemanggil sudah memakai role itu."},
      {"en": "", "id": ""}
    ],
    keywords: [
      ["Account B", "Akun B", "Lintas akun"],
      ["kms:Decrypt", "kms:Decrypt", "Izin sisi pemanggil"]
    ],
    tip: {"en": "Check the key owner’s policy.", "id": "Cek kebijakan pemilik kunci."}
  },
  {
    id: "dva-d2-17",
    domain: 2,
    task: "2.2",
    source: "https://docs.aws.amazon.com/kms/latest/APIReference/API_EnableKeyRotation.html",
    q: {"en": "A compliance officer asks a developer to enable automatic key rotation every 180 days on a symmetric AWS KMS customer managed key (AWS-generated key material). Which statement about KMS automatic key rotation is accurate?", "id": "Seorang compliance officer meminta developer mengaktifkan rotasi kunci otomatis setiap 180 hari pada symmetric customer managed key AWS KMS (dengan key material buatan AWS). Pernyataan mana tentang rotasi kunci otomatis KMS yang akurat?"},
    options: [
      {"en": "Set RotationPeriodInDays to 180", "id": "Atur RotationPeriodInDays ke 180"},
      {"en": "Enable rotation with the default period", "id": "Aktifkan rotasi dengan periode bawaan"},
      {"en": "Request one on-demand rotation", "id": "Minta satu rotasi sesuai permintaan"},
      {"en": "Set a 180-day reminder on the alias", "id": "Pasang pengingat 180 hari untuk alias"}
    ],
    answer: 0,
    why: {"en": "A 180-day period falls within the supported 90–2,560 days for this key.", "id": "Periode 180 hari masuk rentang 90–2.560 hari untuk kunci ini."},
    wrong: [
      {"en": "", "id": ""},
      {"en": "The default is annual.", "id": "Bawaannya tahunan."},
      {"en": "That creates no schedule.", "id": "Tidak membuat jadwal."},
      {"en": "A reminder needs manual action.", "id": "Pengingat masih perlu aksi manual."}
    ],
    keywords: [
      ["180 days", "180 hari", "Interval khusus"],
      ["AWS-generated", "buatan AWS", "Asal material"]
    ],
    tip: {"en": "Check both key ownership and origin.", "id": "Periksa pemilik dan asal kunci."}
  },
  {
    id: "dva-d2-18",
    domain: 2,
    task: "2.2",
    source: "https://docs.aws.amazon.com/kms/latest/developerguide/rotate-keys.html",
    q: {"en": "A security team imports material into a symmetric encryption key in AWS KMS. It also creates an asymmetric RSA signing key. The team wants to rotate material on demand without changing key IDs. Which keys support that operation?", "id": "Tim keamanan mengimpor material ke kunci enkripsi simetris AWS KMS. Tim juga membuat kunci tanda tangan RSA asimetris. Tim ingin merotasi material sesuai permintaan tanpa mengganti ID kunci. Kunci mana yang mendukungnya?"},
    options: [
      {"en": "The RSA signing key alone", "id": "Hanya kunci tanda tangan RSA"},
      {"en": "The symmetric key alone", "id": "Hanya kunci simetris"},
      {"en": "Both customer managed keys", "id": "Kedua kunci kelolaan pelanggan"},
      {"en": "Neither of these two keys", "id": "Tidak satu pun"}
    ],
    answer: 1,
    why: {"en": "Imported symmetric encryption material supports on-demand rotation with new material. RSA signing keys require manual replacement.", "id": "Material enkripsi simetris impor mendukung rotasi sesuai permintaan dengan material baru. Kunci RSA perlu penggantian manual."},
    wrong: [
      {"en": "Asymmetric keys lack this operation.", "id": "Kunci asimetris tidak mendukungnya."},
      {"en": "", "id": ""},
      {"en": "Ownership alone is insufficient.", "id": "Kepemilikan saja tidak cukup."},
      {"en": "Imported symmetric material is eligible.", "id": "Material simetris impor memenuhi syarat."}
    ],
    keywords: [
      ["imports", "mengimpor", "Material eksternal"],
      ["on demand", "sesuai permintaan", "Mode rotasi"]
    ],
    tip: {"en": "Separate scheduled and on-demand rotation.", "id": "Bedakan rotasi terjadwal dan sesuai permintaan."}
  },
  {
    id: "dva-d2-19",
    domain: 2,
    task: "2.2",
    source: "https://docs.aws.amazon.com/AmazonS3/latest/userguide/UsingClientSideEncryption.html",
    q: {"en": "A healthcare regulator mandates that sensitive patient files must be encrypted inside the application BEFORE they leave the client server so that Amazon S3 never receives or handles plaintext bytes at any point. Which encryption approach is required?", "id": "Regulator kesehatan mewajibkan file pasien sensitif dienkripsi di dalam aplikasi SEBELUM meninggalkan server klien sehingga Amazon S3 tidak pernah menerima atau memproses byte plaintext sama sekali. Pendekatan enkripsi mana yang wajib dipakai?"},
    options: [
      {"en": "SSE-S3 with HTTPS", "id": "SSE-S3 dengan HTTPS"},
      {"en": "SSE-KMS with a customer managed key", "id": "SSE-KMS dengan kunci kelolaan pelanggan"},
      {"en": "Amazon S3 Encryption Client", "id": "Amazon S3 Encryption Client"},
      {"en": "Dual-layer server-side encryption", "id": "Enkripsi sisi server dua lapis"}
    ],
    answer: 2,
    why: {"en": "Client-side encryption sends ciphertext to S3. TLS alone ends at the service.", "id": "Enkripsi sisi klien mengirim ciphertext ke S3. TLS saja berakhir di layanan."},
    wrong: [
      {"en": "S3 encrypts after receipt.", "id": "S3 mengenkripsi setelah menerima."},
      {"en": "S3 still processes plaintext.", "id": "S3 tetap memproses data polos."},
      {"en": "", "id": ""},
      {"en": "Both layers run server-side.", "id": "Kedua lapisan berjalan di server."}
    ],
    keywords: [
      ["BEFORE", "SEBELUM", "Lokasi enkripsi"],
      ["plaintext", "plaintext", "Batas data polos"]
    ],
    tip: {"en": "Follow the bytes leaving the app.", "id": "Ikuti data yang keluar dari aplikasi."}
  },
  {
    id: "dva-d2-20",
    domain: 2,
    task: "2.2",
    source: "https://docs.aws.amazon.com/AmazonS3/latest/userguide/example-bucket-policies.html",
    q: {"en": "A security audit requires an Amazon S3 bucket to reject every unencrypted HTTP request so all data in transit is strictly protected by TLS/HTTPS. How should the developer enforce this?", "id": "Audit keamanan mewajibkan bucket Amazon S3 menolak setiap request HTTP tidak terenkripsi agar seluruh data in transit terlindungi ketat oleh TLS/HTTPS. Bagaimana developer menerapkannya?"},
    options: [
      {"en": "Require SSE-KMS headers on uploads", "id": "Wajibkan header SSE-KMS saat unggah"},
      {"en": "Allow requests when aws:SecureTransport is true", "id": "Izinkan saat aws:SecureTransport bernilai true"},
      {"en": "Deny requests when aws:PrincipalOrgID differs", "id": "Tolak jika aws:PrincipalOrgID berbeda"},
      {"en": "Deny requests when aws:SecureTransport is false", "id": "Tolak jika aws:SecureTransport bernilai false"}
    ],
    answer: 3,
    why: {"en": "A bucket policy can deny insecure transport on the bucket and its objects.", "id": "Bucket policy bisa menolak koneksi tidak aman pada bucket dan objeknya."},
    wrong: [
      {"en": "This covers storage encryption.", "id": "Ini mengatur enkripsi penyimpanan."},
      {"en": "Other allows may still apply.", "id": "Izin lain masih bisa berlaku."},
      {"en": "This tests membership.", "id": "Ini menguji keanggotaan."},
      {"en": "", "id": ""}
    ],
    keywords: [
      ["reject", "menolak", "Deny eksplisit"],
      ["in transit", "in transit", "Kondisi transport"]
    ],
    tip: {"en": "Check the connection, not the object.", "id": "Periksa koneksi saat permintaan masuk."}
  },
  {
    id: "dva-d2-21",
    domain: 2,
    task: "2.2",
    source: "https://docs.aws.amazon.com/acm/latest/userguide/acm-overview.html",
    q: {"en": "An enterprise builds an internal microservices mesh requiring private X.509 certificates for mutual TLS (mTLS) between internal non-public domains (e.g., payments.corp.internal). Meanwhile, its public API Gateway custom domain needs a publicly trusted TLS certificate with automatic renewal. Which services should be used?", "id": "Sebuah perusahaan membangun mesh microservice internal yang membutuhkan sertifikat X.509 privat untuk mutual TLS (mTLS) antar-domain internal non-publik (mis. payments.corp.internal). Sementara itu, custom domain API Gateway publiknya butuh sertifikat TLS terpercaya publik dengan perpanjangan otomatis. Layanan mana yang harus dipakai?"},
    options: [
      {"en": "AWS Private CA internally and ACM public certificates externally", "id": "AWS Private CA di dalam dan sertifikat publik ACM di luar"},
      {"en": "AWS Private CA internally and imported public certificates externally", "id": "AWS Private CA di dalam dan sertifikat publik impor di luar"},
      {"en": "Private certificates issued by AWS Private CA for both", "id": "Sertifikat privat AWS Private CA untuk keduanya"},
      {"en": "Public certificates issued by ACM for both domains", "id": "Sertifikat publik ACM untuk kedua domain"}
    ],
    answer: 0,
    why: {"en": "AWS Private CA issues internal certificates. An eligible ACM public certificate in use supports managed renewal.", "id": "AWS Private CA menerbitkan sertifikat internal. Sertifikat publik ACM yang memenuhi syarat dan dipakai mendukung perpanjangan terkelola."},
    wrong: [
      {"en": "", "id": ""},
      {"en": "Imported certificates require external renewal.", "id": "Sertifikat impor perlu diperpanjang dari luar."},
      {"en": "Public clients lack the private trust root.", "id": "Klien publik tidak memercayai root privat."},
      {"en": "The internal name lacks public validation.", "id": "Nama internal tidak bisa divalidasi publik."}
    ],
    keywords: [
      ["internal", "internal", "Kepercayaan privat"],
      ["publicly trusted", "terpercaya publik", "Kepercayaan browser"]
    ],
    tip: {"en": "Check the trust chain at each endpoint.", "id": "Periksa rantai kepercayaan tiap endpoint."}
  },
  {
    id: "dva-d2-22",
    domain: 2,
    task: "2.2",
    source: "https://docs.aws.amazon.com/apigateway/latest/developerguide/how-to-edge-optimized-custom-domain-name.html",
    q: {"en": "A developer creates a custom domain name for an Edge-Optimized Amazon API Gateway REST API (which uses an AWS-managed CloudFront distribution) in the ap-southeast-1 Region. However, the ACM TLS certificate created in ap-southeast-1 does not appear in the dropdown. Why?", "id": "Seorang developer membuat custom domain name untuk Edge-Optimized Amazon API Gateway REST API (yang memakai distribusi CloudFront terkelola AWS) di Region ap-southeast-1. Namun sertifikat TLS ACM yang dibuat di ap-southeast-1 tidak muncul di daftar pilihan. Mengapa?"},
    options: [
      {"en": "It must be in ap-northeast-1", "id": "Harus di ap-northeast-1"},
      {"en": "It must be in us-east-1", "id": "Harus di us-east-1"},
      {"en": "It must be in us-west-2", "id": "Harus di us-west-2"},
      {"en": "It must be imported into ap-southeast-1", "id": "Harus diimpor ke ap-southeast-1"}
    ],
    answer: 1,
    why: {"en": "The managed CloudFront distribution requires the viewer certificate in Northern Virginia even when the API runs elsewhere.", "id": "Distribusi CloudFront terkelola perlu sertifikat klien di Virginia Utara walau API berjalan di tempat lain."},
    wrong: [
      {"en": "Nearby Regions do not qualify.", "id": "Region terdekat tidak berlaku."},
      {"en": "", "id": ""},
      {"en": "Oregon is not the edge certificate Region.", "id": "Oregon bukan Region sertifikat edge."},
      {"en": "Importing locally changes no Region.", "id": "Impor lokal tidak mengubah Region."}
    ],
    keywords: [
      ["Edge-Optimized", "Edge-Optimized", "Distribusi global"],
      ["ap-southeast-1", "ap-southeast-1", "Region API"]
    ],
    tip: {"en": "Locate the certificate for the edge.", "id": "Cari lokasi sertifikat edge."}
  },
  {
    id: "dva-d2-23",
    domain: 2,
    task: "2.2",
    source: "https://docs.aws.amazon.com/kms/latest/developerguide/rotate-keys.html",
    q: {"en": "A team uses AWS managed keys (e.g., aws/s3, aws/dynamodb) for encrypting dev resources and asks how often AWS rotates them and whether developers can disable their rotation. What is correct?", "id": "Sebuah tim memakai AWS managed keys (mis. aws/s3, aws/dynamodb) untuk mengenkripsi resource dev dan bertanya seberapa sering AWS merotasinya serta apakah developer bisa mematikan rotasinya. Mana yang benar?"},
    options: [
      {"en": "Annual, with an opt-out", "id": "Tahunan, bisa dimatikan"},
      {"en": "On demand by the account owner", "id": "Sesuai permintaan pemilik akun"},
      {"en": "Annual, controlled by AWS", "id": "Tahunan, dikendalikan AWS"},
      {"en": "Configurable by the key user", "id": "Bisa diatur pengguna kunci"}
    ],
    answer: 2,
    why: {"en": "AWS rotates AWS managed keys approximately annually and controls the schedule.", "id": "AWS merotasi kunci kelolaan AWS sekitar setahun sekali dan mengatur jadwalnya."},
    wrong: [
      {"en": "Customers cannot disable it.", "id": "Pelanggan tidak bisa mematikannya."},
      {"en": "The account owner lacks this control.", "id": "Pemilik akun tidak punya kontrol itu."},
      {"en": "", "id": ""},
      {"en": "Users cannot choose the interval.", "id": "Pengguna tidak bisa memilih interval."}
    ],
    keywords: [
      ["AWS managed keys", "AWS managed keys", "Jadwal milik AWS"],
      ["disable", "mematikan", "Kontrol pelanggan"]
    ],
    tip: {"en": "Identify who manages rotation.", "id": "Kenali pengelola rotasi."}
  },
  {
    id: "dva-d2-24",
    domain: 2,
    task: "2.2",
    source: "https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/create-key-pairs.html",
    q: {"en": "A developer asks Amazon EC2 to generate an SSH key pair for a Linux development instance. The developer plans to connect from a local OpenSSH client and needs to retain the credential returned at creation. What should the developer save securely?", "id": "Developer meminta Amazon EC2 membuat pasangan kunci SSH untuk instance Linux development. Developer akan terhubung dari klien OpenSSH lokal dan perlu menyimpan kredensial yang dikembalikan saat pembuatan. Apa yang harus disimpan dengan aman?"},
    options: [
      {"en": "The key pair ID", "id": "ID pasangan kunci"},
      {"en": "The public key fingerprint", "id": "Sidik jari kunci publik"},
      {"en": "The public key material", "id": "Material kunci publik"},
      {"en": "The private key material", "id": "Material kunci privat"}
    ],
    answer: 3,
    why: {"en": "EC2 returns private material at creation. Keep it protected and restrict local file permissions.", "id": "EC2 memberi material privat saat pembuatan. Lindungi dan batasi izin file lokal."},
    wrong: [
      {"en": "It identifies the resource.", "id": "Hanya penanda resource."},
      {"en": "It verifies identity.", "id": "Untuk memeriksa identitas."},
      {"en": "The instance uses it to verify signatures.", "id": "Instance memakainya untuk verifikasi."},
      {"en": "", "id": ""}
    ],
    keywords: [
      ["generate", "membuat", "EC2 pembuat"],
      ["local OpenSSH", "OpenSSH lokal", "Kunci sisi klien"]
    ],
    tip: {"en": "Keep the private half on the client.", "id": "Simpan bagian privat di klien."}
  },
  {
    id: "dva-d2-25",
    domain: 2,
    task: "2.2",
    source: "https://docs.aws.amazon.com/kms/latest/APIReference/API_Decrypt.html",
    q: {"en": "A developer encrypts a 2 KB API token directly using kms:Encrypt with a KMS customer managed key and specifies an EncryptionContext of {\"service\":\"billing\",\"env\":\"prod\"}. Later, another function calls kms:Decrypt on the ciphertext WITHOUT passing that exact EncryptionContext. What happens?", "id": "Seorang developer mengenkripsi API token 2 KB secara langsung memakai kms:Encrypt dengan customer managed key KMS dan menyertakan EncryptionContext {\"service\":\"billing\",\"env\":\"prod\"}. Kemudian fungsi lain memanggil kms:Decrypt pada ciphertext TANPA menyertakan EncryptionContext yang persis sama. Apa yang terjadi?"},
    options: [
      {"en": "InvalidCiphertextException", "id": "InvalidCiphertextException"},
      {"en": "DisabledException", "id": "DisabledException"},
      {"en": "NotFoundException", "id": "NotFoundException"},
      {"en": "KeyUnavailableException", "id": "KeyUnavailableException"}
    ],
    answer: 0,
    why: {"en": "Symmetric decryption authenticates the original context. A mismatch fails even for authorized callers.", "id": "Dekripsi simetris memeriksa konteks asli. Ketidakcocokan tetap gagal meski pemanggil berizin."},
    wrong: [
      {"en": "", "id": ""},
      {"en": "This concerns key state.", "id": "Terkait status kunci."},
      {"en": "This concerns missing resources.", "id": "Terkait resource yang tidak ditemukan."},
      {"en": "This signals key unavailability.", "id": "Menandakan kunci tidak tersedia."}
    ],
    keywords: [
      ["EncryptionContext", "EncryptionContext", "Data terautentikasi"],
      ["WITHOUT", "TANPA", "Konteks hilang"]
    ],
    tip: {"en": "Replay the exact context.", "id": "Sertakan kembali konteks yang persis sama."}
  },
  {
    id: "dva-d2-26",
    domain: 2,
    task: "2.2",
    source: "https://docs.aws.amazon.com/kms/latest/developerguide/concepts.html",
    q: {"en": "A security policy requires that all data stored on Amazon EBS volumes, Amazon RDS instances, and Amazon DynamoDB tables be encrypted at rest using keys where the company controls key policies and audit logs in CloudTrail. Which AWS service provides this centralized key management?", "id": "Kebijakan keamanan mewajibkan semua data yang tersimpan di volume Amazon EBS, instance Amazon RDS, dan tabel Amazon DynamoDB dienkripsi at rest memakai kunci di mana perusahaan mengendalikan key policy serta jejak audit di CloudTrail. Layanan AWS mana yang menyediakan manajemen kunci terpusat ini?"},
    options: [
      {"en": "AWS managed KMS keys", "id": "Kunci KMS kelolaan AWS"},
      {"en": "Customer managed KMS keys", "id": "Kunci KMS kelolaan pelanggan"},
      {"en": "AWS owned encryption keys", "id": "Kunci enkripsi milik AWS"},
      {"en": "Application-managed data keys", "id": "Data key kelolaan aplikasi"}
    ],
    answer: 1,
    why: {"en": "Customer managed KMS keys let the company edit key policies and inspect usage through CloudTrail.", "id": "Kunci KMS kelolaan pelanggan memungkinkan perusahaan mengubah key policy dan memeriksa penggunaan lewat CloudTrail."},
    wrong: [
      {"en": "AWS sets their policies.", "id": "Kebijakannya ditentukan AWS."},
      {"en": "", "id": ""},
      {"en": "These sit outside the customer account.", "id": "Kunci berada di luar akun pelanggan."},
      {"en": "These lack independent KMS key policies.", "id": "Tidak punya key policy KMS sendiri."}
    ],
    keywords: [
      ["key policies", "key policy", "Kendali pelanggan"],
      ["CloudTrail", "CloudTrail", "Jejak audit"]
    ],
    tip: {"en": "Check who edits policy.", "id": "Periksa siapa yang mengubah kebijakan."}
  },
  {
    id: "dva-d2-27",
    domain: 2,
    task: "2.2",
    source: "https://docs.aws.amazon.com/secretsmanager/latest/userguide/rotate-secrets_managed.html",
    q: {"en": "A database administrator wants Amazon Aurora to manage its master user password. An operations tool must retrieve the current value through an AWS API. The password must change automatically on a schedule without a custom Lambda function. Which integration meets these requirements?", "id": "Admin database ingin Amazon Aurora mengelola password master. Alat operasional perlu mengambil nilai terkini lewat API AWS. Password harus berubah otomatis sesuai jadwal tanpa fungsi Lambda kustom. Integrasi mana yang sesuai?"},
    options: [
      {"en": "Parameter Store expiration policies", "id": "Kebijakan kedaluwarsa Parameter Store"},
      {"en": "KMS automatic key rotation", "id": "Rotasi kunci otomatis KMS"},
      {"en": "Secrets Manager managed rotation", "id": "Rotasi terkelola Secrets Manager"},
      {"en": "IAM database authentication", "id": "Autentikasi database IAM"}
    ],
    answer: 2,
    why: {"en": "Aurora integrates with Secrets Manager for managed master password rotation and retrieval.", "id": "Aurora terintegrasi dengan Secrets Manager untuk rotasi terkelola dan pengambilan password master."},
    wrong: [
      {"en": "Expiry does not update Aurora.", "id": "Kedaluwarsa tidak memperbarui Aurora."},
      {"en": "Key material changes, not passwords.", "id": "Material kunci berubah, password tetap."},
      {"en": "", "id": ""},
      {"en": "Tokens do not rotate master passwords.", "id": "Token tidak merotasi password master."}
    ],
    keywords: [
      ["master user", "master", "Kredensial utama"],
      ["automatically", "otomatis", "Rotasi terkelola"]
    ],
    tip: {"en": "Check which service updates the database.", "id": "Cari layanan yang memperbarui database."}
  },
  {
    id: "dva-d2-28",
    domain: 2,
    task: "2.2",
    source: "https://docs.aws.amazon.com/systems-manager/latest/userguide/secure-string-parameter-kms-encryption.html",
    q: {"en": "A startup stores configuration under hierarchical paths such as /prod/orders/timeout. The team also needs a small API token stored under the same hierarchy, protected by AWS KMS. It uses Systems Manager Parameter Store and needs no automatic rotation. Which parameter type should hold the token?", "id": "Startup menyimpan konfigurasi di jalur bertingkat seperti /prod/orders/timeout. Tim juga perlu menyimpan token API kecil dalam hierarki yang sama dengan perlindungan AWS KMS. Tim memakai Systems Manager Parameter Store tanpa rotasi otomatis. Jenis parameter mana untuk token?"},
    options: [
      {"en": "Standard String", "id": "Standard String"},
      {"en": "Advanced String", "id": "Advanced String"},
      {"en": "Standard StringList", "id": "Standard StringList"},
      {"en": "Standard SecureString", "id": "Standard SecureString"}
    ],
    answer: 3,
    why: {"en": "SecureString encrypts the parameter value with KMS at either tier.", "id": "SecureString mengenkripsi nilai parameter lewat KMS di kedua tier."},
    wrong: [
      {"en": "Plain string values lack this protection.", "id": "String biasa tidak punya perlindungan ini."},
      {"en": "Tier alone does not encrypt.", "id": "Tier saja tidak mengenkripsi."},
      {"en": "This stores a list of plaintext values.", "id": "Berisi daftar nilai polos."},
      {"en": "", "id": ""}
    ],
    keywords: [
      ["hierarchical", "bertingkat", "Jalur parameter"],
      ["AWS KMS", "AWS KMS", "Enkripsi"]
    ],
    tip: {"en": "Tier and type are separate.", "id": "Tier dan tipe berbeda."}
  },
  {
    id: "dva-d2-29",
    domain: 2,
    task: "2.2",
    source: "https://docs.aws.amazon.com/lambda/latest/dg/configuration-envvars-encryption.html",
    q: {"en": "A developer stores a third-party webhook secret in an AWS Lambda environment variable (total env vars well under 4 KB). By default AWS encrypts environment variables at rest, but the security team also requires that developers viewing the Lambda console cannot see the plaintext value before deployment or in configuration snapshots. What should the developer use?", "id": "Seorang developer menyimpan rahasia webhook pihak ketiga di environment variable AWS Lambda (total env vars jauh di bawah 4 KB). Secara default AWS mengenkripsi env vars at rest, tetapi tim keamanan juga mewajibkan agar orang yang melihat konsol Lambda tidak dapat melihat nilai plaintext-nya. Apa yang harus digunakan developer?"},
    options: [
      {"en": "Use Lambda’s client-side encryption helper", "id": "Pakai helper enkripsi sisi klien Lambda"},
      {"en": "Retain default encryption at rest alone", "id": "Pertahankan enkripsi bawaan saat tersimpan saja"},
      {"en": "Encode the variable with Base64 before upload", "id": "Enkode variabel dengan Base64 sebelum unggah"},
      {"en": "Use TLS when updating the configuration", "id": "Gunakan TLS saat memperbarui konfigurasi"}
    ],
    answer: 0,
    why: {"en": "The console helper encrypts the value client-side. Allow only the runtime role to decrypt it in code.", "id": "Helper konsol mengenkripsi nilai di sisi klien. Hanya izinkan role runtime mendekripsi lewat kode."},
    wrong: [
      {"en": "", "id": ""},
      {"en": "Authorized configuration readers see plaintext.", "id": "Pembaca konfigurasi bisa melihat teks polos."},
      {"en": "Readers can reverse the encoding.", "id": "Pembaca bisa membalik enkode."},
      {"en": "This protects only transport.", "id": "Hanya melindungi pengiriman."}
    ],
    keywords: [
      ["environment variable", "environment variable", "Lokasi tetap"],
      ["plaintext", "plaintext", "Lindungi dari pembaca"]
    ],
    tip: {"en": "Encrypt before saving configuration.", "id": "Enkripsi sebelum menyimpan konfigurasi."}
  },
  {
    id: "dva-d2-30",
    domain: 2,
    task: "2.2",
    source: "https://docs.aws.amazon.com/secretsmanager/latest/userguide/retrieving-secrets_lambda.html",
    q: {"en": "A high-traffic Lambda function retrieves a database password from AWS Secrets Manager inside the handler on every single invocation, causing rising Secrets Manager API costs and occasional throttling during spikes. What is the BEST optimization?", "id": "Fungsi Lambda bertrafik tinggi mengambil password database dari AWS Secrets Manager di dalam handler pada setiap invokasi, menyebabkan biaya API Secrets Manager melonjak dan sesekali kena throttling saat trafik ramai. Apa optimasi TERBAIK?"},
    options: [
      {"en": "Increase the SDK retry budget", "id": "Naikkan batas retry SDK"},
      {"en": "Cache through the Lambda extension", "id": "Pakai cache ekstensi Lambda"},
      {"en": "Request a higher API throughput quota", "id": "Minta kuota throughput API lebih tinggi"},
      {"en": "Rotate the database password less often", "id": "Kurangi frekuensi rotasi password database"}
    ],
    answer: 1,
    why: {"en": "The Parameters and Secrets Lambda Extension caches values locally. Choose a TTL compatible with rotation.", "id": "Parameters and Secrets Lambda Extension menyimpan nilai secara lokal. Sesuaikan TTL dengan rotasi."},
    wrong: [
      {"en": "Call volume may rise.", "id": "Volume panggilan bisa naik."},
      {"en": "", "id": ""},
      {"en": "Request costs continue.", "id": "Biaya permintaan tetap ada."},
      {"en": "Reads still happen per invocation.", "id": "Pembacaan tetap terjadi tiap invokasi."}
    ],
    keywords: [
      ["every single invocation", "setiap invokasi", "Pengambilan berulang"],
      ["throttling", "throttling", "Kurangi panggilan"]
    ],
    tip: {"en": "Reuse secrets briefly across warm calls.", "id": "Gunakan ulang rahasia sebentar saat warm."}
  },
  {
    id: "dva-d2-31",
    domain: 2,
    task: "2.3",
    source: "https://docs.aws.amazon.com/bedrock/latest/userguide/model-invocation-logging.html",
    q: {"en": "A team uses Amazon Bedrock Runtime for private customer chats. Model invocation logging is currently disabled. Operations needs aggregate latency and invocation counts in CloudWatch, but security prohibits copying prompt and response bodies to log storage. Which configuration meets both requirements?", "id": "Tim memakai Amazon Bedrock Runtime untuk chat privat pelanggan. Model invocation logging sedang nonaktif. Tim operasi perlu latensi agregat dan jumlah invokasi di CloudWatch, tetapi keamanan melarang penyalinan isi prompt dan respons ke penyimpanan log. Konfigurasi mana yang memenuhi keduanya?"},
    options: [
      {"en": "Log full invocations to an encrypted S3 bucket", "id": "Catat invokasi lengkap ke bucket S3 terenkripsi"},
      {"en": "Send text logs to a restricted log group", "id": "Kirim log teks ke log group terbatas"},
      {"en": "Use service metrics and leave invocation logging off", "id": "Gunakan metrik layanan dan biarkan invocation logging mati"},
      {"en": "Enable text logging with a short retention period", "id": "Aktifkan log teks dengan retensi singkat"}
    ],
    answer: 2,
    why: {"en": "Bedrock publishes service metrics separately. Leaving invocation logging off avoids creating payload logs through this feature.", "id": "Bedrock menerbitkan metrik terpisah. Jika invocation logging tetap mati, fitur ini tidak menyalin isi percakapan."},
    wrong: [
      {"en": "Encryption still leaves a copy.", "id": "Enkripsi tetap menyisakan salinan."},
      {"en": "Access restrictions still permit storage.", "id": "Pembatasan akses tetap menyimpan data."},
      {"en": "", "id": ""},
      {"en": "Short retention still stores content.", "id": "Retensi singkat tetap menyimpan isi."}
    ],
    keywords: [
      ["aggregate latency", "latensi agregat", "Metrik cukup"],
      ["response bodies", "isi prompt dan respons", "Hindari salinan"]
    ],
    tip: {"en": "Distinguish metrics from content logs.", "id": "Bedakan metrik dan log isi."}
  },
  {
    id: "dva-d2-32",
    domain: 2,
    task: "2.1",
    source: "https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies.html",
    q: {"en": "A multi-tenant SaaS platform stores records for hundreds of tenants inside one shared Amazon DynamoDB table (partition key = tenantId) and files inside one shared Amazon S3 bucket (prefix = <tenantId>/). How can backend microservices enforce strict tenant isolation at the IAM layer on every request?", "id": "Platform SaaS multi-tenant menyimpan record ratusan tenant di dalam satu tabel Amazon DynamoDB bersama (partition key = tenantId) dan file di satu bucket Amazon S3 bersama (prefix = <tenantId>/). Bagaimana microservice backend menegakkan isolasi tenant ketat di lapisan IAM pada setiap request?"},
    options: [
      {"en": "Set a unique role session name per tenant", "id": "Beri nama sesi role unik per tenant"},
      {"en": "Issue a shared role session for all tenants", "id": "Gunakan sesi role bersama untuk semua tenant"},
      {"en": "Apply a fixed boundary covering all tenant resources", "id": "Terapkan batas tetap untuk semua resource tenant"},
      {"en": "Assume a role with a tenant-scoped session policy", "id": "Ambil role dengan kebijakan sesi khusus tenant"}
    ],
    answer: 3,
    why: {"en": "A session policy intersects role permissions. Derive allowed partition keys and object paths from verified tenant claims.", "id": "Kebijakan sesi membatasi izin role. Turunkan partition key dan jalur objek dari klaim tenant terverifikasi."},
    wrong: [
      {"en": "A name alone helps auditing.", "id": "Nama saja membantu audit."},
      {"en": "All tenants share permissions.", "id": "Semua tenant berbagi izin."},
      {"en": "The ceiling still includes other tenants.", "id": "Batasnya tetap mencakup tenant lain."},
      {"en": "", "id": ""}
    ],
    keywords: [
      ["hundreds of tenants", "ratusan tenant", "Role bersama"],
      ["every request", "setiap request", "Persempit sesi"]
    ],
    tip: {"en": "Pass only verified tenant identity.", "id": "Gunakan identitas tenant terverifikasi."}
  },
  {
    id: "dva-d2-33",
    domain: 2,
    task: "2.3",
    source: "https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/mask-sensitive-log-data.html",
    q: {"en": "An AI assistant records diagnostic events in Amazon CloudWatch Logs. A new log group may receive email addresses in error messages. Regular support staff should see masked values, while a small investigation team needs access to the originals. Which control supports this distinction?", "id": "Asisten AI mencatat event diagnostik di Amazon CloudWatch Logs. Log group baru bisa menerima alamat email dalam pesan error. Staf dukungan biasa perlu melihat nilai tersamarkan, sedangkan tim investigasi kecil perlu akses ke nilai asli. Kontrol mana yang membedakannya?"},
    options: [
      {"en": "A log group data protection policy", "id": "Data protection policy log group"},
      {"en": "A customer managed KMS key policy", "id": "Kebijakan kunci KMS kelolaan pelanggan"},
      {"en": "A metric filter for email patterns", "id": "Filter metrik pola email"},
      {"en": "Permanent redaction before ingestion", "id": "Penghapusan permanen sebelum log masuk"}
    ],
    answer: 0,
    why: {"en": "A data protection policy masks detected fields at egress. Restrict logs:Unmask to investigators and minimize data at collection.", "id": "Data protection policy menyamarkan field terdeteksi saat dibaca. Batasi logs:Unmask ke penyelidik dan minimalkan data saat pengumpulan."},
    wrong: [
      {"en": "", "id": ""},
      {"en": "Encryption protects stored data, not individual fields on display.", "id": "Enkripsi melindungi penyimpanan, bukan tampilan field."},
      {"en": "Counting matches leaves text visible.", "id": "Menghitung kecocokan tetap menampilkan teks."},
      {"en": "Investigators lose the originals.", "id": "Penyelidik kehilangan nilai asli."}
    ],
    keywords: [
      ["masked values", "nilai tersamarkan", "Samarkan saat dibaca"],
      ["originals", "nilai asli", "Pengecualian terbatas"]
    ],
    tip: {"en": "Keep unmask permission narrow.", "id": "Batasi izin membuka samaran."}
  },
  {
    id: "dva-d2-34",
    domain: 1,
    task: "1.1",
    source: "https://docs.aws.amazon.com/waf/latest/developerguide/waf-rule-statement-type-sqli-match.html",
    q: {"en": "A public REST API on Amazon API Gateway is being probed with SQL injection strings, cross-site scripting (XSS) payloads, and rapid HTTP request floods from abusive IP addresses. Which AWS service should the developer associate with the API Gateway stage to block these Layer 7 attacks with minimal code changes?", "id": "Sebuah REST API publik di Amazon API Gateway sedang diserang dengan string SQL injection, payload cross-site scripting (XSS), dan banjir request HTTP cepat dari alamat IP mencurigakan. Layanan AWS mana yang harus dihubungkan developer ke stage API Gateway untuk memblokir serangan Layer 7 ini dengan perubahan kode minimal?"},
    options: [
      {"en": "API Gateway usage plans", "id": "Usage plan API Gateway"},
      {"en": "AWS WAF web ACL", "id": "Web ACL AWS WAF"},
      {"en": "API Gateway request models", "id": "Model permintaan API Gateway"},
      {"en": "API Gateway resource policies", "id": "Resource policy API Gateway"}
    ],
    answer: 1,
    why: {"en": "Associate a WAF web ACL with the REST stage. Combine SQL injection and XSS inspection with rate-based rules.", "id": "Pasang web ACL WAF pada stage REST. Gabungkan inspeksi SQL injection dan XSS dengan aturan berbasis laju."},
    wrong: [
      {"en": "Quotas skip payload inspection.", "id": "Kuota tidak memeriksa isi."},
      {"en": "", "id": ""},
      {"en": "Valid fields can carry malicious text.", "id": "Field valid bisa memuat teks berbahaya."},
      {"en": "These restrict callers and sources.", "id": "Ini membatasi pemanggil dan sumber."}
    ],
    keywords: [
      ["SQL injection", "SQL injection", "Inspeksi isi"],
      ["API Gateway stage", "stage API Gateway", "Proteksi di depan API"]
    ],
    tip: {"en": "Inspect web requests before integration.", "id": "Periksa permintaan web sebelum integrasi."}
  },
  {
    id: "dva-d2-35",
    domain: 2,
    task: "2.2",
    source: "https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Expressions.ProjectionExpressions.html",
    q: {"en": "A customer support API returns user profile JSON objects fetched from DynamoDB. Support agents should see only the last four digits of a customer's phone number and must never receive the internal passwordHash field. What is the BEST defense-in-depth practice in application code?", "id": "API layanan pelanggan mengembalikan objek JSON profil pengguna dari DynamoDB. Agen support hanya boleh melihat empat digit terakhir nomor telepon pelanggan dan tidak pernah boleh menerima field internal passwordHash. Apa praktik defense-in-depth TERBAIK di dalam kode aplikasi?"},
    options: [
      {"en": "Return the full profile and mask fields in the UI", "id": "Kirim profil lengkap dan samarkan field di UI"},
      {"en": "Project the phone field and return its full value", "id": "Proyeksikan field telepon dan kirim nilai lengkap"},
      {"en": "Project safe fields and mask the phone server-side", "id": "Proyeksikan field aman dan samarkan telepon di server"},
      {"en": "Mask the phone and serialize the entire profile", "id": "Samarkan telepon dan serialisasi seluruh profil"}
    ],
    answer: 2,
    why: {"en": "Projection omits the hash at read time. An explicit response schema exposes only the masked phone value.", "id": "Proyeksi menghilangkan hash saat dibaca. Skema respons eksplisit hanya menampilkan nilai telepon tersamarkan."},
    wrong: [
      {"en": "Raw data reaches the client.", "id": "Data mentah sampai ke klien."},
      {"en": "The number remains exposed.", "id": "Nomor masih terbuka."},
      {"en": "", "id": ""},
      {"en": "The hash still leaks.", "id": "Hash tetap bocor."}
    ],
    keywords: [
      ["last four digits", "empat digit terakhir", "Masking"],
      ["passwordHash", "passwordHash", "Keluarkan field"]
    ],
    tip: {"en": "Limit both reads and responses.", "id": "Batasi bacaan dan respons."}
  },
  {
    id: "dva-d2-36",
    domain: 3,
    task: "3.1",
    source: "https://docs.aws.amazon.com/lambda/latest/dg/configuration-envvars.html",
    q: {"en": "A developer is building an AWS Lambda function that needs 12 KB of structured JSON configuration and several sensitive API tokens. Attempting to put all of it into Lambda environment variables fails. Why did it fail and what is the recommended alternative?", "id": "Seorang developer membangun fungsi AWS Lambda yang membutuhkan 12 KB konfigurasi JSON terstruktur dan beberapa API token sensitif. Memasukkan semuanya ke dalam environment variables Lambda gagal. Mengapa gagal dan apa alternatif yang direkomendasikan?"},
    options: [
      {"en": "Split the JSON across several environment variables", "id": "Bagi JSON ke beberapa variabel lingkungan"},
      {"en": "Store tokens externally and keep the JSON inline", "id": "Simpan token di luar dan JSON di variabel"},
      {"en": "Base64-encode the JSON and tokens into a variable", "id": "Enkode JSON dan token ke variabel dengan Base64"},
      {"en": "Keep only configuration and secret references inline", "id": "Simpan hanya referensi konfigurasi dan rahasia di variabel"}
    ],
    answer: 3,
    why: {"en": "The combined limit is 4 KB. Store configuration in AppConfig and secrets in Secrets Manager, referencing them by ID.", "id": "Batas gabungan 4 KB. Simpan konfigurasi di AppConfig dan rahasia di Secrets Manager lalu rujuk lewat ID."},
    wrong: [
      {"en": "The total is unchanged.", "id": "Total tetap."},
      {"en": "JSON alone exceeds the limit.", "id": "JSON saja melebihi batas."},
      {"en": "Encoding adds bytes.", "id": "Enkode menambah byte."},
      {"en": "", "id": ""}
    ],
    keywords: [
      ["12 KB", "12 KB", "Melebihi batas"],
      ["sensitive API tokens", "API token sensitif", "Pisahkan rahasia"]
    ],
    tip: {"en": "Count all variables together.", "id": "Hitung semua variabel bersama."}
  },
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
    task: '3.3',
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
    task: '3.3',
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
    task: '3.3',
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
    task: '3.1',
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
    task: '3.2',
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
    task: '3.2',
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
    task: '3.2',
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
    task: '3.2',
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
    task: '3.2',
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
    task: '3.3',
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
    task: '3.3',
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
    task: '3.3',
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
    task: '3.3',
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
    task: '3.3',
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
    task: '3.1',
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
    task: '3.3',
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
    task: '3.3',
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
    task: '3.3',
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
    task: '3.1',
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
    task: '4.2',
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
    task: '4.1',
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
    domain: 1,
    task: '1.2',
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
