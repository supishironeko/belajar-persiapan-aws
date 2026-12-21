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
    q: {"en": "An Amazon SQS worker takes up to 90 seconds to generate a PDF invoice from each message. Developers notice that the exact same invoice is being generated twice by different workers while the first worker is still generating it. What is the MOST likely cause and fix?", "id": "Sebuah worker Amazon SQS butuh waktu hingga 90 detik untuk membuat faktur PDF dari tiap pesan. Developer melihat faktur yang sama persis dibuat dua kali oleh worker berbeda saat worker pertama masih membuatnya. Apa penyebab PALING mungkin dan perbaikannya?"},
    options: [
      {"en": "Extend the queue’s message retention period", "id": "Perpanjang masa retensi antrean"},
      {"en": "Extend visibility beyond job runtime", "id": "Perpanjang visibilitas melebihi durasi tugas"},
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
      ["still generating", "masih membuatnya", "Pesan muncul lagi"]
    ],
    tip: {"en": "Compare processing time with invisibility.", "id": "Bandingkan waktu proses dengan waktu tersembunyi."}
  },
  {
    id: "dva-d1-07",
    domain: 1,
    task: "1.1",
    source: "https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-short-and-long-polling.html",
    q: {"en": "A fleet of 12 EC2 consumers continuously polls an Amazon SQS standard queue that receives sparse traffic overnight. Consumers must still pick up newly arrived messages within seconds without adding EventBridge schedules or stopping instances. Billing shows millions of empty ReceiveMessage API calls. What is the simplest, most cost-effective change to reduce empty receives?", "id": "Armada 12 konsumer EC2 terus melakukan polling ke antrean standar Amazon SQS yang trafiknya sepi di malam hari. Konsumer tetap harus mengambil pesan baru dalam hitungan detik tanpa menambah jadwal EventBridge atau menghentikan instance. Tagihan menunjukkan jutaan panggilan API ReceiveMessage yang kosong. Perubahan paling sederhana dan hemat biaya apa untuk mengurangi empty receives?"},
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
    q: {"en": "A developer is migrating a monolithic order fulfillment flow (validate payment → reserve stock → call shipping carrier → compensate/refund on failure) into serverless microservices and wants centralized visibility, automatic retries, and rollback orchestration without writing custom state tracking code. What should the developer use?", "id": "Seorang developer memigrasikan alur pemenuhan pesanan monolitik (validasi pembayaran → reservasi stok → panggil kurir → kompensasi/refund jika gagal) ke microservice serverless dan menginginkan visibilitas terpusat, retry otomatis, dan orkestrasi rollback tanpa menulis kode pelacak state sendiri. Apa yang harus digunakan developer?"},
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
    q: {"en": "A developer's nightly Python audit script uses boto3 to list all objects in an Amazon S3 bucket containing 5,000 objects via list_objects_v2, but the code only processes 1,000 objects and silently skips the rest without raising an error. The script must retrieve every key reliably as the bucket grows. What is the clean SDK-native fix?", "id": "Skrip audit Python malam hari milik developer memakai boto3 untuk mendaftar semua objek di bucket Amazon S3 berisi 5.000 objek lewat list_objects_v2, tetapi kode hanya memproses 1.000 objek dan melewatkan sisanya tanpa error. Skrip harus mengambil setiap key secara andal saat bucket makin besar. Apa perbaikan native AWS SDK yang paling rapi?"},
    options: [
      {"en": "Increase the client’s maximum retry attempts", "id": "Tambah batas retry klien"},
      {"en": "Set a larger MaxKeys in one request", "id": "Naikkan MaxKeys untuk satu permintaan"},
      {"en": "Iterate through the boto3 paginator", "id": "Telusuri paginator bawaan boto3"},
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
    q: {"en": "An AWS Lambda function processes images in a CPU-intensive loop and currently runs at 256 MB. Each invocation takes 12 seconds under normal load, and the team wants to shorten single-invocation runtime without rewriting the image-processing algorithm or moving off Lambda. What should the developer do?", "id": "Sebuah fungsi AWS Lambda memproses gambar dalam loop berat CPU dan saat ini berjalan di 256 MB. Tiap invokasi memakan waktu 12 detik pada beban normal, dan tim ingin mempersingkat durasi eksekusi tunggal tanpa menulis ulang algoritma pemrosesan gambar atau pindah dari Lambda. Apa yang harus dilakukan developer?"},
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
      ["single-invocation runtime", "durasi eksekusi tunggal", "Satu eksekusi"]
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
      {"en": "Build a container image in Amazon ECR", "id": "Bangun image kontainer di Amazon ECR"},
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
      {"en": "Reserve concurrency separately for both workloads", "id": "Cadangkan concurrency terpisah untuk kedua workload"},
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
      {"en": "Publish and attach a shared layer", "id": "Terbitkan dan pasang layer bersama"}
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
    q: {"en": "A developer's Python Lambda function serves steady traffic behind an API Gateway endpoint. Inside the handler function, it creates a new boto3 DynamoDB client and downloads and parses a 10 MB immutable reference JSON file from Amazon S3 on every invocation, causing high p95 latency. What is the BEST code-level optimization?", "id": "Fungsi Lambda Python milik developer melayani trafik stabil di belakang endpoint API Gateway. Di dalam fungsi handler, kode membuat klien boto3 DynamoDB baru serta mengunduh dan mem-parsing file JSON referensi tetap 10 MB dari Amazon S3 pada setiap invokasi, menyebabkan latensi p95 tinggi. Apa optimasi level kode TERBAIK?"},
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
    q: {"en": "A financial ledger application performs 20 strongly consistent GetItem reads per second on an Amazon DynamoDB table configured in Provisioned capacity mode, where each item is 6 KB and traffic is evenly distributed across partitions. The table uses standard non-transactional reads. What is the MINIMUM number of Read Capacity Units (RCUs) required?", "id": "Aplikasi buku besar keuangan melakukan 20 pembacaan GetItem strongly consistent per detik pada tabel Amazon DynamoDB mode Provisioned, di mana tiap item berukuran 6 KB dan trafik tersebar merata lintas partisi. Tabel memakai pembacaan standar non-transaksional. Berapa jumlah MINIMUM Read Capacity Units (RCU) yang dibutuhkan?"},
    options: [
      {"en": "20 RCU", "id": "20 RCU"},
      {"en": "30 RCU", "id": "30 RCU"},
      {"en": "40 RCU", "id": "40 RCU"},
      {"en": "80 RCU", "id": "80 RCU"}
    ],
    answer: 2,
    why: {"en": "1 RCU = 1 strongly consistent read/s up to 4 KB. First round the 6 KB item UP to the next 4 KB multiple → 8 KB = 2 RCU per read. Multiply by 20 reads/s → 2 × 20 = 40 RCU.", "id": "1 RCU = 1 strongly consistent read/dtk hingga 4 KB. Bulatkan ukuran 6 KB KE ATAS ke kelipatan 4 KB terdekat → 8 KB = 2 RCU per baca. Kalikan 20 baca/dtk → 2 × 20 = 40 RCU."},
    wrong: [
      {"en": "20 RCU would only cover 20 eventually consistent reads/s of 6 KB items (or 20 strongly consistent reads/s of ≤ 4 KB items).", "id": "20 RCU hanya cukup untuk 20 eventually consistent reads/dtk item 6 KB (atau strongly consistent ≤ 4 KB)."},
      {"en": "30 RCU comes from dividing 6 by 4 without rounding up (1.5 × 20), which violates DynamoDB's round-up-to-4-KB rule.", "id": "30 RCU berasal dari 6 ÷ 4 tanpa pembulatan ke atas (1,5 × 20), padahal DynamoDB wajib membulatkan ke atas ke kelipatan 4 KB."},
      {"en": "", "id": ""},
      {"en": "80 RCU would be needed for 20 transactional reads/s of 6 KB items (2× strongly consistent).", "id": "80 RCU adalah biaya untuk 20 transactional reads/dtk item 6 KB (2× lipat strongly consistent)."}
    ],
    keywords: [
      ["strongly consistent", "strongly consistent", "Satu baca per unit"],
      ["6 KB", "6 KB", "Dua blok"]
    ],
    tip: {"en": "Strongly consistent RCU = ceil(itemKB / 4) × reads/sec. Always round item size UP to 4 KB first!", "id": "RCU strongly consistent = ceil(itemKB / 4) × baca/dtk. Selalu bulatkan ukuran item KE ATAS ke kelipatan 4 KB dulu!"}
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
    why: {"en": "Round 5 KB UP to the nearest 4 KB multiple → 8 KB (2 units of 4 KB). Because 1 RCU supports 2 eventually consistent reads/s of up to 4 KB, each 5 KB eventually consistent read costs 1 RCU → 100 × 1 = 100 RCU (formula: ceil(5/4) × 100 ÷ 2 = 100).", "id": "Bulatkan 5 KB KE ATAS ke kelipatan 4 KB → 8 KB (2 blok 4 KB). Karena 1 RCU mendukung 2 eventually consistent reads/dtk hingga 4 KB, maka: (2 × 100) ÷ 2 = 100 RCU."},
    wrong: [
      {"en": "50 RCU would only cover items up to 4 KB (1 × 100 ÷ 2).", "id": "50 RCU hanya cukup bila ukuran item ≤ 4 KB (1 × 100 ÷ 2)."},
      {"en": "63 RCU forgets to round 5 KB up to 8 KB before dividing by 2.", "id": "63 RCU lupa membulatkan 5 KB ke atas menjadi 8 KB sebelum dibagi 2."},
      {"en": "200 RCU is the cost for strongly consistent reads (not eventually consistent reads).", "id": "200 RCU adalah kebutuhan untuk strongly consistent reads, bukan eventually consistent."},
      {"en": "", "id": ""}
    ],
    keywords: [
      ["eventually consistent", "eventually consistent", "Setengah biaya baca kuat"],
      ["5 KB", "5 KB", "Bulatkan per item"]
    ],
    tip: {"en": "Eventually consistent RCU = ceil(itemKB / 4) × reads/sec ÷ 2 (half the cost of strongly consistent).", "id": "RCU eventually consistent = ceil(itemKB / 4) × baca/dtk ÷ 2 (setengah dari strongly consistent)."}
  },
  {
    id: "dva-d1-33",
    domain: 1,
    task: "1.3",
    source: "https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/read-write-operations.html",
    q: {"en": "An IoT telemetry application writes a steady stream of 15 items per second to an Amazon DynamoDB table in Provisioned mode using standard non-transactional PutItem calls, where each item is 2.3 KB and evenly distributed across partitions. No secondary indexes are defined on the table. What is the MINIMUM number of Write Capacity Units (WCUs) needed?", "id": "Aplikasi telemetri IoT menulis aliran stabil 15 item per detik ke tabel Amazon DynamoDB mode Provisioned memakai panggilan PutItem standar non-transaksional, dengan ukuran tiap item 2,3 KB yang tersebar merata lintas partisi. Tidak ada indeks sekunder pada tabel. Berapa jumlah MINIMUM Write Capacity Units (WCU) yang dibutuhkan?"},
    options: [
      {"en": "45 WCU", "id": "45 WCU"},
      {"en": "35 WCU", "id": "35 WCU"},
      {"en": "30 WCU", "id": "30 WCU"},
      {"en": "90 WCU", "id": "90 WCU"}
    ],
    answer: 0,
    why: {"en": "1 WCU = 1 standard write/s of up to 1 KB. Round 2.3 KB UP to the next 1 KB multiple → 3 WCU per write. Multiply by 15 writes/s → 3 × 15 = 45 WCU.", "id": "1 WCU = 1 tulis standar/dtk hingga 1 KB. Bulatkan 2,3 KB KE ATAS ke kelipatan 1 KB terdekat → 3 WCU per tulis. Kalikan 15 tulis/dtk → 3 × 15 = 45 WCU."},
    wrong: [
      {"en": "", "id": ""},
      {"en": "35 WCU comes from multiplying 2.3 × 15 without rounding 2.3 KB up to 3 KB per item first.", "id": "35 WCU berasal dari 2,3 × 15 tanpa membulatkan 2,3 KB ke atas menjadi 3 KB dulu."},
      {"en": "30 WCU rounds 2.3 KB down to 2 KB instead of rounding up.", "id": "30 WCU membulatkan 2,3 KB ke bawah menjadi 2 KB, padahal wajib dibulatkan ke atas."},
      {"en": "90 WCU is the requirement for transactional writes (2× standard WCU), not standard PutItem.", "id": "90 WCU adalah kebutuhan untuk transactional writes (2× WCU standar), bukan PutItem standar."}
    ],
    keywords: [
      ["15 items", "15 item", "Laju tulis"],
      ["2.3 KB", "2,3 KB", "Tiga blok"]
    ],
    tip: {"en": "Standard WCU = ceil(itemKB / 1) × writes/sec. Always round item size UP to the nearest 1 KB!", "id": "WCU standar = ceil(itemKB / 1) × tulis/dtk. Selalu bulatkan ukuran item KE ATAS ke kelipatan 1 KB!"}
  },
  {
    id: "dva-d1-34",
    domain: 1,
    task: "1.3",
    source: "https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Constraints.html",
    q: {"en": "A payment service uses a Provisioned Amazon DynamoDB table with no secondary indexes and evenly distributed keys. It executes 10 DynamoDB TransactWriteItems operations per second to record settlement updates atomically, and each transaction writes one 1.5 KB item. How many WCUs are consumed per second?", "id": "Layanan pembayaran memakai tabel Amazon DynamoDB Provisioned tanpa indeks sekunder dengan key tersebar merata. Layanan menjalankan 10 operasi DynamoDB TransactWriteItems per detik untuk mencatat pembaruan penyelesaian secara atomik, dan tiap transaksi menulis satu item berukuran 1,5 KB. Berapa WCU yang terpakai per detik?"},
    options: [
      {"en": "20 WCU", "id": "20 WCU"},
      {"en": "40 WCU", "id": "40 WCU"},
      {"en": "30 WCU", "id": "30 WCU"},
      {"en": "15 WCU", "id": "15 WCU"}
    ],
    answer: 1,
    why: {"en": "Round 1.5 KB UP to 2 KB (2 standard WCUs per item). Transactional writes cost 2× standard writes (prepare + commit), so each write consumes 4 WCUs → 4 × 10 = 40 WCU.", "id": "Bulatkan 1,5 KB KE ATAS menjadi 2 KB (2 WCU standar per item). Transactional write memakan 2× biaya standar, sehingga tiap tulis memakan 4 WCU → 4 × 10 = 40 WCU."},
    wrong: [
      {"en": "20 WCU is the cost for standard (non-transactional) writes of 1.5 KB items.", "id": "20 WCU hanya untuk tulis standar non-transaksional item 1,5 KB."},
      {"en": "", "id": ""},
      {"en": "30 WCU multiplies 1.5 × 2 × 10 without rounding 1.5 KB up to 2 KB first.", "id": "30 WCU mengalikan 1,5 × 2 × 10 tanpa membulatkan 1,5 KB ke atas menjadi 2 KB dulu."},
      {"en": "15 WCU omits both the 1 KB ceiling round-up and the 2× transactional multiplier.", "id": "15 WCU melewatkan pembulatan 1 KB ke atas sekaligus pengali 2× transaksi."}
    ],
    keywords: [
      ["TransactWriteItems", "TransactWriteItems", "Dua kali biaya"],
      ["1.5 KB", "1,5 KB", "Bulatkan dulu"]
    ],
    tip: {"en": "DynamoDB Transactional reads & writes ALWAYS cost 2× standard RCU/WCU!", "id": "Transactional read & write di DynamoDB SELALU memakan 2× lipat RCU/WCU standar!"}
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
    q: {"en": "An analytics worker issues an Amazon DynamoDB Query against a customer partition that holds 3.5 MB of matching order records. The first response returns only the first 1 MB of matching items and stops, leaving the remaining records unreturned without raising an exception. How should the application retrieve all matching items?", "id": "Worker analitik menjalankan Query Amazon DynamoDB pada partisi pelanggan yang menyimpan 3,5 MB record pesanan yang cocok. Respons pertama hanya mengembalikan 1 MB pertama dari item yang cocok lalu berhenti, meninggalkan sisa record tanpa melempar exception. Bagaimana aplikasi harus mengambil seluruh item yang cocok?"},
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
    q: {"en": "A gaming leaderboard application reads hot player profile items from an Amazon DynamoDB table at 50,000 requests per second during tournaments. The backend needs microsecond read latency with minimal changes to existing DynamoDB SDK code, and eventual consistency is acceptable for profile views. Which caching approach is the BEST fit?", "id": "Aplikasi papan skor game membaca item profil pemain populer dari tabel Amazon DynamoDB sebesar 50.000 request per detik saat turnamen. Backend butuh latensi baca mikrodetik dengan perubahan minimal pada kode SDK DynamoDB yang ada, dan eventual consistency dapat diterima untuk tampilan profil. Pendekatan caching mana yang PALING tepat?"},
    options: [
      {"en": "Cache DynamoDB items in ElastiCache for Memcached", "id": "Cache item DynamoDB di ElastiCache for Memcached"},
      {"en": "Cache DynamoDB items in ElastiCache for Valkey", "id": "Cache item DynamoDB di ElastiCache for Valkey"},
      {"en": "Place Amazon DynamoDB Accelerator in front of the table", "id": "Pasang Amazon DynamoDB Accelerator di depan tabel"},
      {"en": "Cache DynamoDB API responses in Amazon CloudFront", "id": "Cache respons API DynamoDB di Amazon CloudFront"}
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
      {"en": "Key items by evenly active device IDs", "id": "Gunakan ID perangkat yang sama aktifnya sebagai key"},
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
    q: {"en": "An e-commerce application stores millions of product catalog items in Amazon DynamoDB for predictable single-digit-millisecond key lookups. Product managers now want shoppers to search descriptions with fuzzy full-text search, typo tolerance, autocomplete, and multi-facet filtering without scanning the table. Which AWS data store should the developer pair with DynamoDB?", "id": "Aplikasi e-commerce menyimpan jutaan item katalog produk di Amazon DynamoDB untuk pencarian key dalam milidetik satu digit. Manajer produk kini ingin pembeli mencari deskripsi dengan pencarian full-text fuzzy, toleransi salah ketik, autocomplete, serta filter multi-facet tanpa melakukan scan tabel. Data store AWS mana yang harus dipadukan developer dengan DynamoDB?"},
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
    q: {"en": "A developer calls an AWS API from a Lambda function and receives an encoded access failure string in the AccessDenied response. The developer has permission to inspect the additional denial context from STS. Which AWS CLI command accepts that encoded string and returns the details?", "id": "Developer memanggil API AWS dari fungsi Lambda dan menerima string kegagalan akses terenkode dalam respons AccessDenied. Developer punya izin memeriksa konteks tambahan penolakan dari STS. Perintah AWS CLI mana yang menerima string terenkode itu dan menampilkan detail?"},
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
    tip: {"en": "Decode encoded AccessDenied error → aws sts decode-authorization-message. Check who you are → aws sts get-caller-identity.", "id": "Dekode pesan AccessDenied terenkripsi → aws sts decode-authorization-message. Cek identitas aktif → get-caller-identity."}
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
      {"en": "Read objects only", "id": "Baca objek saja"},
      {"en": "Delete objects only", "id": "Hapus objek saja"},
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
      {"en": "Request temporary keys with sts:GetSessionToken", "id": "Minta key sementara dengan sts:GetSessionToken"},
      {"en": "Exchange an assertion with sts:AssumeRoleWithSAML", "id": "Tukar assertion dengan sts:AssumeRoleWithSAML"},
      {"en": "Assume the target role with sts:AssumeRole", "id": "Ambil role tujuan dengan sts:AssumeRole"},
      {"en": "Exchange the token with sts:AssumeRoleWithWebIdentity", "id": "Tukar token dengan sts:AssumeRoleWithWebIdentity"}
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
    q: {"en": "A multi-tenant Amazon API Gateway REST API serves partner backends hosted on AWS Lambda. Authorization logic must inspect BOTH a custom X-Tenant-Key HTTP header AND a region query string parameter, and cache decisions per header and parameter combination before invoking Lambda. Which authorizer type should the developer build?", "id": "REST API Amazon API Gateway multi-tenant melayani backend mitra di AWS Lambda. Logika otorisasi harus memeriksa header HTTP kustom X-Tenant-Key SEKALIGUS parameter query string region, serta meng-cache keputusan per kombinasi header dan parameter sebelum memanggil Lambda. Tipe authorizer mana yang harus dibuat developer?"},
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
      {"en": "Authorize B’s role in A’s KMS key policy", "id": "Izinkan role B di key policy KMS Akun A"}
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
    q: {"en": "A compliance officer asks a developer to enable automatic key rotation every 180 days on a symmetric AWS KMS customer managed key with AWS-generated key material. The team wants to keep the existing key ID and avoid manually recreating aliases or updating application references. Which action meets this requirement?", "id": "Seorang compliance officer meminta developer mengaktifkan rotasi kunci otomatis setiap 180 hari pada symmetric customer managed key AWS KMS dengan key material buatan AWS. Tim ingin mempertahankan ID kunci yang ada tanpa membuat ulang alias atau memperbarui referensi aplikasi secara manual. Tindakan mana yang sesuai?"},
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
    q: {"en": "A security team imports external key material into a symmetric encryption key in AWS KMS and also creates an asymmetric RSA signing key in the same account. Compliance requires rotating key material on demand without changing key IDs or updating IAM policies. Which keys support that operation?", "id": "Tim keamanan mengimpor key material eksternal ke kunci enkripsi simetris AWS KMS dan juga membuat kunci tanda tangan RSA asimetris di akun yang sama. Kepatuhan mewajibkan rotasi key material sesuai permintaan tanpa mengganti ID kunci atau mengubah kebijakan IAM. Kunci mana yang mendukungnya?"},
    options: [
      {"en": "The asymmetric signing key alone", "id": "Hanya kunci tanda tangan asimetris"},
      {"en": "The symmetric key alone", "id": "Hanya kunci simetris"},
      {"en": "Both symmetric and RSA keys", "id": "Kedua kunci simetris dan RSA"},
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
    q: {"en": "A healthcare regulator mandates that sensitive patient records must be encrypted inside the application BEFORE they leave the application server so that Amazon S3 never receives, inspects, or handles plaintext bytes at any stage of upload or storage. Which encryption approach is required?", "id": "Regulator kesehatan mewajibkan rekam pasien sensitif dienkripsi di dalam aplikasi SEBELUM meninggalkan server aplikasi sehingga Amazon S3 tidak pernah menerima, memeriksa, atau memproses byte plaintext pada tahap unggah maupun penyimpanan mana pun. Pendekatan enkripsi mana yang wajib dipakai?"},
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
    q: {"en": "A security audit finds that several internal scripts can still send plain HTTP requests to an Amazon S3 bucket holding customer statements. The company requires the bucket to reject every unencrypted HTTP request regardless of IAM permissions so all data in transit uses TLS/HTTPS. How should the developer enforce this?", "id": "Audit keamanan menemukan beberapa skrip internal masih bisa mengirim request HTTP biasa ke bucket Amazon S3 yang menyimpan laporan pelanggan. Perusahaan mewajibkan bucket menolak setiap request HTTP tidak terenkripsi terlepas dari izin IAM agar seluruh data in transit memakai TLS/HTTPS. Bagaimana developer menerapkannya?"},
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
    q: {"en": "A development team relies on AWS managed keys such as aws/s3 and aws/dynamodb to encrypt storage in non-production accounts. Before an annual audit, the team asks how often AWS rotates those keys and whether account administrators can disable rotation or change the schedule. Which statement is correct?", "id": "Tim pengembang memakai AWS managed keys seperti aws/s3 dan aws/dynamodb untuk mengenkripsi penyimpanan di akun non-produksi. Menjelang audit tahunan, tim bertanya seberapa sering AWS merotasinya serta apakah admin akun bisa mematikan rotasi atau mengubah jadwalnya. Pernyataan mana yang benar?"},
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
    q: {"en": "A billing microservice encrypts a 2 KB API token directly using kms:Encrypt with a symmetric KMS customer managed key and specifies an EncryptionContext of {\"service\":\"billing\",\"env\":\"prod\"}. Later, an authorized worker with kms:Decrypt permission calls kms:Decrypt on the ciphertext WITHOUT passing that exact EncryptionContext. What happens?", "id": "Microservice penagihan mengenkripsi API token 2 KB secara langsung memakai kms:Encrypt dengan symmetric customer managed key KMS dan menyertakan EncryptionContext {\"service\":\"billing\",\"env\":\"prod\"}. Kemudian worker berizin kms:Decrypt memanggil kms:Decrypt pada ciphertext TANPA menyertakan EncryptionContext yang persis sama. Apa yang terjadi?"},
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
      {"en": "Enable encryption helpers for the variable", "id": "Aktifkan helper enkripsi untuk variabel"},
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
    q: {"en": "A high-traffic AWS Lambda function retrieves a database password from AWS Secrets Manager inside the handler on every single invocation. During peak traffic, API costs spike and Secrets Manager occasionally causes throttling, while security still requires automatic rotation to stay enabled. What is the BEST optimization?", "id": "Fungsi AWS Lambda bertrafik tinggi mengambil password database dari AWS Secrets Manager di dalam handler pada setiap invokasi. Saat puncak trafik, biaya API melonjak dan Secrets Manager sesekali mengalami throttling, sementara keamanan mewajibkan rotasi otomatis tetap aktif. Apa optimasi TERBAIK?"},
    options: [
      {"en": "Increase the SDK retry budget", "id": "Naikkan batas retry SDK"},
      {"en": "Cache values via the managed extension", "id": "Cache nilai lewat ekstensi terkelola"},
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
      {"en": "Log full payloads to an encrypted S3 bucket", "id": "Catat isi lengkap ke bucket S3 terenkripsi"},
      {"en": "Send text logs to a restricted log group", "id": "Kirim log teks ke log group terbatas"},
      {"en": "Use service metrics and keep payload logging off", "id": "Gunakan metrik layanan dan biarkan log isi mati"},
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
      {"en": "Store only parameter and secret references inline", "id": "Simpan hanya referensi parameter dan rahasia di variabel"}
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
    id: "dva-d3-01",
    domain: 3,
    task: "3.1",
    source: "https://docs.aws.amazon.com/appconfig/latest/userguide/what-is-appconfig.html",
    q: {"en": "A product team wants to roll out a new checkout UI using feature flags that can be toggled gradually (10% over 10 minutes) without redeploying application code, validate every config update against a JSON Schema before release, and roll back automatically if a CloudWatch Alarm fires. Which AWS service should they use?", "id": "Sebuah tim produk ingin meluncurkan UI checkout baru memakai feature flags yang dapat diaktifkan bertahap (10% selama 10 menit) tanpa redeploy kode aplikasi, memvalidasi tiap pembaruan konfigurasi terhadap JSON Schema sebelum rilis, dan otomatis rollback jika CloudWatch Alarm menyala. Layanan AWS mana yang harus mereka gunakan?"},
    options: [
      {"en": "AWS AppConfig", "id": "AWS AppConfig"},
      {"en": "Parameter Store", "id": "Parameter Store"},
      {"en": "AWS CodeDeploy", "id": "AWS CodeDeploy"},
      {"en": "AWS Secrets Manager", "id": "AWS Secrets Manager"}
    ],
    answer: 0,
    why: {"en": "AppConfig validates configuration, releases it gradually and can revert on alarms.", "id": "AppConfig memvalidasi konfigurasi, merilis bertahap dan bisa memulihkan versi lama saat alarm aktif."},
    wrong: [
      {"en": "", "id": ""},
      {"en": "Parameters alone lack progressive rollout.", "id": "Parameter saja tidak mengatur rilis bertahap."},
      {"en": "It shifts application revisions.", "id": "Ini mengalihkan revisi aplikasi."},
      {"en": "Rotation manages credentials.", "id": "Rotasi mengelola kredensial."}
    ],
    keywords: [
      ["feature flags", "feature flags", "Konfigurasi dinamis"],
      ["roll back", "rollback", "Alarm"]
    ],
    tip: {"en": "Check for validation and controlled rollout.", "id": "Cari validasi dan peluncuran terkendali."}
  },
  {
    id: "dva-d3-02",
    domain: 3,
    task: "3.1",
    source: "https://docs.aws.amazon.com/codeartifact/latest/ug/welcome.html",
    q: {"en": "Several Node.js and Python microservices depend on shared internal packages as well as public npm and PyPI libraries. Builds occasionally fail when public registries have outages, and security wants all internal packages hosted privately in AWS with IAM access control. Which service should the team adopt?", "id": "Beberapa microservice Node.js dan Python bergantung pada paket internal bersama sekaligus pustaka publik npm dan PyPI. Build sesekali gagal saat registri publik mengalami gangguan, dan tim keamanan ingin semua paket internal di-host privat di AWS dengan kontrol akses IAM. Layanan mana yang harus diadopsi tim?"},
    options: [
      {"en": "Amazon ECR", "id": "Amazon ECR"},
      {"en": "AWS CodeArtifact", "id": "AWS CodeArtifact"},
      {"en": "CodeBuild S3 cache", "id": "Cache S3 CodeBuild"},
      {"en": "Amazon EFS", "id": "Amazon EFS"}
    ],
    answer: 1,
    why: {"en": "CodeArtifact hosts private packages and retains previously fetched upstream versions for reuse.", "id": "CodeArtifact menampung paket privat dan menyimpan versi upstream yang sudah diambil untuk dipakai lagi."},
    wrong: [
      {"en": "It hosts container artifacts.", "id": "Untuk artefak kontainer."},
      {"en": "", "id": ""},
      {"en": "Build caches lack a package registry interface.", "id": "Cache build tidak punya antarmuka registri paket."},
      {"en": "A shared file system still needs a registry.", "id": "Sistem file bersama tetap perlu registri."}
    ],
    keywords: [
      ["npm", "npm", "Paket JavaScript"],
      ["PyPI", "PyPI", "Paket Python"]
    ],
    tip: {"en": "Match both package managers.", "id": "Cocokkan kedua pengelola paket."}
  },
  {
    id: "dva-d3-03",
    domain: 3,
    task: "3.1",
    source: "https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/ebextensions.html",
    q: {"en": "A developer is deploying a web app to AWS Elastic Beanstalk and wants to automatically install an extra Linux package and customize an environment setting every time new EC2 instances launch, packaged right inside the application source bundle. Where should these configuration files be placed?", "id": "Seorang developer men-deploy aplikasi web ke AWS Elastic Beanstalk dan ingin secara otomatis memasang paket Linux tambahan serta menyesuaikan konfigurasi environment setiap kali instance EC2 baru diluncurkan, dikemas langsung di dalam source bundle aplikasi. Di mana file konfigurasi ini harus diletakkan?"},
    options: [
      {"en": ".platform/nginx/conf.d/", "id": ".platform/nginx/conf.d/"},
      {"en": ".elasticbeanstalk/config.yml", "id": ".elasticbeanstalk/config.yml"},
      {"en": ".ebextensions/setup.config", "id": ".ebextensions/setup.config"},
      {"en": ".platform/hooks/postdeploy/", "id": ".platform/hooks/postdeploy/"}
    ],
    answer: 2,
    why: {"en": "Put YAML or JSON .config files in .ebextensions at the bundle root for packages and option settings.", "id": "Taruh file .config YAML atau JSON di .ebextensions pada root bundle untuk paket dan pengaturan."},
    wrong: [
      {"en": "For proxy configuration.", "id": "Untuk konfigurasi proxy."},
      {"en": "For local EB CLI settings.", "id": "Untuk pengaturan EB CLI lokal."},
      {"en": "", "id": ""},
      {"en": "Runs scripts after deployment.", "id": "Menjalankan skrip setelah deploy."}
    ],
    keywords: [
      ["Linux package", "paket Linux", "Konfigurasi instance"],
      ["source bundle", "source bundle", "Lokasi file"]
    ],
    tip: {"en": "Find the Beanstalk configuration directory.", "id": "Cari direktori konfigurasi Beanstalk."}
  },
  {
    id: "dva-d3-04",
    domain: 3,
    task: "3.3",
    source: "https://docs.aws.amazon.com/codepipeline/latest/userguide/action-reference-CodestarConnectionSource.html",
    q: {"en": "A team hosts its application source code in a Git repository (such as GitHub) and wants every push to the main branch to automatically trigger an AWS CodePipeline workflow without storing long-lived personal access tokens in CodePipeline. How should they connect the repository?", "id": "Sebuah tim menyimpan kode sumber aplikasinya di repositori Git (seperti GitHub) dan ingin setiap push ke branch main otomatis memicu workflow AWS CodePipeline tanpa menyimpan personal access token permanen di CodePipeline. Bagaimana mereka harus menghubungkan repositori tersebut?"},
    options: [
      {"en": "Use a scheduled pipeline with an S3 source", "id": "Pakai pipeline terjadwal dengan sumber S3"},
      {"en": "Use GitHub as a standalone CodeBuild source", "id": "Pakai GitHub sebagai sumber CodeBuild mandiri"},
      {"en": "Use an ECR source action tracking a release tag", "id": "Pakai aksi sumber ECR yang mengikuti tag rilis"},
      {"en": "Use a GitHub connection in the source action", "id": "Pakai koneksi GitHub di aksi sumber"}
    ],
    answer: 3,
    why: {"en": "A GitHub connection uses an installed app. Select the repository and main branch and enable change detection.", "id": "Koneksi GitHub memakai aplikasi terpasang. Pilih repositori dan branch main lalu aktifkan deteksi perubahan."},
    wrong: [
      {"en": "No direct push trigger.", "id": "Tidak dipicu langsung oleh push."},
      {"en": "This starts builds outside the pipeline.", "id": "Build berjalan di luar pipeline."},
      {"en": "This watches image changes.", "id": "Ini memantau perubahan image."},
      {"en": "", "id": ""}
    ],
    keywords: [
      ["every push", "setiap push", "Pemicu sumber"],
      ["personal access tokens", "personal access token", "Koneksi terkelola"]
    ],
    tip: {"en": "Check the source action’s provider.", "id": "Cek penyedia aksi sumber."}
  },
  {
    id: "dva-d3-05",
    domain: 3,
    task: "3.3",
    source: "https://docs.aws.amazon.com/AmazonECS/latest/developerguide/task_definition_parameters.html",
    q: {"en": "A developer containerizes a Python API for Amazon ECS on AWS Fargate. During load testing, the container is repeatedly killed with Exit Code 137 (OutOfMemoryError) because it peaks at 1.4 GB RAM while currently assigned 512 MB. Where must the developer adjust the CPU and memory requirements?", "id": "Seorang developer mengemas API Python dalam container untuk Amazon ECS di AWS Fargate. Saat load testing, container berulang kali dihentikan dengan Exit Code 137 (OutOfMemoryError) karena puncak RAM-nya 1,4 GB sementara saat ini hanya diberi 512 MB. Di mana developer harus menyesuaikan kebutuhan CPU dan memori?"},
    options: [
      {"en": "In the ECS task definition", "id": "Di task definition ECS"},
      {"en": "In the service desired count", "id": "Di desired count layanan"},
      {"en": "In the capacity provider strategy", "id": "Di strategi capacity provider"},
      {"en": "In the scaling target metric", "id": "Di metrik target scaling"}
    ],
    answer: 0,
    why: {"en": "Register a task definition revision with a supported CPU and memory pair. Check container limits too and update the service.", "id": "Daftarkan revisi task definition dengan kombinasi CPU dan memori valid. Periksa juga batas kontainer dan perbarui layanan."},
    wrong: [
      {"en": "", "id": ""},
      {"en": "This sets replica count.", "id": "Ini mengatur jumlah replika."},
      {"en": "This controls placement.", "id": "Ini mengatur penempatan."},
      {"en": "Scaling adds tasks.", "id": "Scaling menambah task."}
    ],
    keywords: [
      ["Fargate", "Fargate", "Resource tingkat task"],
      ["OutOfMemoryError", "OutOfMemoryError", "Periksa batas RAM"]
    ],
    tip: {"en": "Revise the task’s resource envelope.", "id": "Perbarui alokasi resource task."}
  },
  {
    id: "dva-d3-06",
    domain: 3,
    task: "3.1",
    source: "https://docs.aws.amazon.com/codedeploy/latest/userguide/reference-appspec-file.html",
    q: {"en": "A developer sets up AWS CodeBuild and AWS CodeDeploy for an EC2 deployment pipeline. The default buildspec.yml at the repository root runs successfully. The build packages a nested directory as the complete revision. Where must appspec.yml appear for the deployment agent to find it?", "id": "Developer menyiapkan AWS CodeBuild dan AWS CodeDeploy untuk pipeline EC2. buildspec.yml bawaan di root repositori berjalan sukses. Build mengemas subdirektori sebagai seluruh revisi. Di mana appspec.yml harus muncul agar ditemukan agen deployment?"},
    options: [
      {"en": "Only beside the original buildspec.yml", "id": "Hanya di sebelah buildspec.yml asli"},
      {"en": "At the root of the deployment bundle", "id": "Di root bundle deployment"},
      {"en": "In the revision’s scripts directory", "id": "Di direktori skrip revisi"},
      {"en": "In the deployment agent’s config directory", "id": "Di direktori konfigurasi agen deployment"}
    ],
    answer: 1,
    why: {"en": "For EC2, CodeDeploy looks at the root of the delivered bundle regardless of repository layout.", "id": "Untuk EC2, CodeDeploy mencari di root bundle kiriman apa pun struktur repositorinya."},
    wrong: [
      {"en": "That file stays outside the bundle.", "id": "File itu di luar bundle."},
      {"en": "", "id": ""},
      {"en": "Scripts may live there separately.", "id": "Skrip bisa disimpan terpisah di sana."},
      {"en": "Agent settings are host-specific.", "id": "Pengaturan agen khusus host."}
    ],
    keywords: [
      ["nested directory", "subdirektori", "Root bisa berubah"],
      ["complete revision", "seluruh revisi", "Cek hasil paket"]
    ],
    tip: {"en": "Inspect the extracted revision.", "id": "Periksa revisi setelah diekstrak."}
  },
  {
    id: "dva-d3-07",
    domain: 3,
    task: "3.1",
    source: "https://docs.aws.amazon.com/AmazonECR/latest/userguide/image-tag-mutability.html",
    q: {"en": "A team uses Amazon ECR tags such as v2.1.0 to identify production releases. A second push using an existing tag must fail, even if it points to a patched image. New tags should still work. Which repository setting enforces this for every tag?", "id": "Tim memakai tag Amazon ECR seperti v2.1.0 untuk rilis produksi. Push kedua dengan tag yang ada harus gagal walau imagenya sudah ditambal. Tag baru tetap boleh dipakai. Pengaturan repositori mana yang menerapkannya ke semua tag?"},
    options: [
      {"en": "Scan on push", "id": "Pindai saat push"},
      {"en": "Expire untagged images", "id": "Hapus image tanpa tag"},
      {"en": "Immutable image tags", "id": "Tag image immutable"},
      {"en": "Cross-Region replication", "id": "Replikasi lintas Region"}
    ],
    answer: 2,
    why: {"en": "Immutable tags reject pushes that reuse an existing tag. Publish a new tag for the patch.", "id": "Tag immutable menolak push yang memakai ulang tag yang ada. Terbitkan tag baru untuk patch."},
    wrong: [
      {"en": "Checks vulnerabilities.", "id": "Memeriksa kerentanan."},
      {"en": "Cleans old artifacts.", "id": "Membersihkan artefak lama."},
      {"en": "", "id": ""},
      {"en": "Copies images elsewhere.", "id": "Menyalin image ke tempat lain."}
    ],
    keywords: [
      ["second push", "Push kedua", "Cegah penimpaan"],
      ["every tag", "semua tag", "Tanpa pengecualian"]
    ],
    tip: {"en": "Protect the tag-to-image association.", "id": "Lindungi hubungan tag dan image."}
  },
  {
    id: "dva-d3-08",
    domain: 3,
    task: "3.2",
    source: "https://docs.aws.amazon.com/serverless-application-model/latest/developerguide/using-sam-cli-local-start-api.html",
    q: {"en": "A developer is iterating on a serverless app defined with AWS SAM (API Gateway + Lambda) and wants to run and step-debug both a single Lambda event and local HTTP endpoints on their laptop before deploying to AWS. Which AWS SAM CLI commands should they use?", "id": "Seorang developer sedang mengembangkan aplikasi serverless dengan AWS SAM (API Gateway + Lambda) dan ingin menjalankan serta men-debug baik satu event Lambda maupun endpoint HTTP lokal di laptopnya sebelum deploy ke AWS. Perintah AWS SAM CLI mana yang harus mereka pakai?"},
    options: [
      {"en": "sam build + sam local start-lambda", "id": "sam build + sam local start-lambda"},
      {"en": "sam validate + sam local invoke", "id": "sam validate + sam local invoke"},
      {"en": "sam local generate-event + sam local start-api", "id": "sam local generate-event + sam local start-api"},
      {"en": "sam local invoke + sam local start-api", "id": "sam local invoke + sam local start-api"}
    ],
    answer: 3,
    why: {"en": "After building, local invoke accepts a test event and local start-api serves API routes. Use debug options as needed.", "id": "Setelah build, local invoke menerima event uji dan local start-api melayani rute API. Pakai opsi debug sesuai kebutuhan."},
    wrong: [
      {"en": "The listener exposes the Lambda API.", "id": "Server ini membuka API Lambda."},
      {"en": "No HTTP route listener starts.", "id": "Tidak membuka rute HTTP."},
      {"en": "Generating a payload does not invoke it.", "id": "Membuat payload tidak menjalankannya."},
      {"en": "", "id": ""}
    ],
    keywords: [
      ["single Lambda event", "satu event Lambda", "Invokasi tunggal"],
      ["local HTTP", "HTTP lokal", "Server lokal"]
    ],
    tip: {"en": "Distinguish one invocation from an HTTP listener.", "id": "Bedakan satu invokasi dari server HTTP."}
  },
  {
    id: "dva-d3-09",
    domain: 3,
    task: "3.2",
    source: "https://docs.aws.amazon.com/apigateway/latest/developerguide/how-to-mock-integration.html",
    q: {"en": "A frontend team needs to start integration testing against a new Amazon API Gateway REST API immediately, even though the backend Lambda team has not finished implementing the business logic yet. Which API Gateway feature lets the API return static JSON responses directly from API Gateway with zero backend compute?", "id": "Tim frontend perlu segera memulai integration testing terhadap Amazon API Gateway REST API baru meskipun tim backend Lambda belum selesai menulis logika bisnisnya. Fitur API Gateway mana yang memungkinkan API mengembalikan respons JSON statis langsung dari API Gateway tanpa compute backend?"},
    options: [
      {"en": "Mock integration", "id": "Integrasi mock"},
      {"en": "HTTP proxy integration", "id": "Integrasi proxy HTTP"},
      {"en": "Lambda proxy integration", "id": "Integrasi proxy Lambda"},
      {"en": "AWS service integration", "id": "Integrasi layanan AWS"}
    ],
    answer: 0,
    why: {"en": "A mock integration can return a mapped status and payload without calling a backend.", "id": "Integrasi mock bisa memberi status dan isi terpetakan tanpa memanggil backend."},
    wrong: [
      {"en": "", "id": ""},
      {"en": "Requires an endpoint.", "id": "Perlu endpoint."},
      {"en": "Invokes a function.", "id": "Memanggil fungsi."},
      {"en": "Calls another AWS service.", "id": "Memanggil layanan AWS lain."}
    ],
    keywords: [
      ["static JSON", "JSON statis", "Respons tetap"],
      ["zero backend", "tanpa compute backend", "Tanpa target"]
    ],
    tip: {"en": "Let the gateway supply the response.", "id": "Biarkan gateway memberi respons."}
  },
  {
    id: "dva-d3-10",
    domain: 3,
    task: "3.3",
    source: "https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-updating-stacks-changesets.html",
    q: {"en": "A developer is modifying an existing AWS CloudFormation template for a staging environment that contains an Amazon RDS database and DynamoDB tables. Before applying the update, the developer wants to preview whether any database resource will be replaced or deleted. Which feature should they use?", "id": "Seorang developer memodifikasi template AWS CloudFormation yang sudah ada untuk environment staging yang berisi database Amazon RDS dan tabel DynamoDB. Sebelum menerapkan pembaruan, developer ingin melihat pratinjau apakah ada resource database yang akan diganti atau dihapus. Fitur mana yang harus digunakan?"},
    options: [
      {"en": "CloudFormation Drift Detection", "id": "CloudFormation Drift Detection"},
      {"en": "CloudFormation Change Sets", "id": "CloudFormation Change Sets"},
      {"en": "CloudFormation Nested Stacks", "id": "CloudFormation Nested Stacks"},
      {"en": "CloudFormation Outputs and Exports", "id": "CloudFormation Outputs and Exports"}
    ],
    answer: 1,
    why: {"en": "CloudFormation Change Sets generate a preview of proposed additions, modifications, and replacements (including Replacement: True on stateful resources like RDS) before executing the stack update.", "id": "CloudFormation Change Sets menampilkan pratinjau penambahan, modifikasi, dan penggantian resource (termasuk apakah DB akan di-replace) sebelum pembaruan stack benar-benar dieksekusi."},
    wrong: [
      {"en": "Drift Detection checks whether live resources were manually changed outside CloudFormation after deployment, rather than previewing a new template update.", "id": "Drift Detection mengecek perubahan manual di luar CloudFormation, bukan mempratinjau update template baru."},
      {"en": "", "id": ""},
      {"en": "Nested Stacks organize reusable sub-templates and do not preview replacements by themselves.", "id": "Nested Stacks hanya memecah template besar menjadi sub-template."},
      {"en": "Outputs/Exports share values across stacks and do not preview stack modifications.", "id": "Outputs/Exports hanya membagikan nilai antar-stack."}
    ],
    keywords: [
      ["preview", "pratinjau", "Sebelum eksekusi"],
      ["replaced", "diganti", "Dampak perubahan"]
    ],
    tip: {"en": "Preview impact of a CloudFormation update before executing → Change Sets. Check manual console edits → Drift Detection.", "id": "Pratinjau dampak update CloudFormation sebelum eksekusi → Change Sets. Cek edit manual → Drift Detection."}
  },
  {
    id: "dva-d3-11",
    domain: 3,
    task: "3.2",
    source: "https://docs.aws.amazon.com/serverless-application-model/latest/developerguide/using-sam-cli-sync.html",
    q: {"en": "During active development of an AWS SAM application in a personal AWS dev account, running a full CloudFormation deployment takes several minutes on every small Lambda code tweak. Which SAM CLI command speeds up dev iterations by rapidly syncing local code changes directly to the cloud dev stack?", "id": "Selama pengembangan aktif aplikasi AWS SAM di akun dev pribadi, menjalankan deployment CloudFormation penuh memakan waktu beberapa menit setiap kali ada perubahan kecil kode Lambda. Perintah SAM CLI mana yang mempercepat iterasi dev dengan menyinkronkan perubahan kode lokal secara cepat langsung ke stack dev cloud?"},
    options: [
      {"en": "sam build --cached", "id": "sam build --cached"},
      {"en": "sam deploy --guided", "id": "sam deploy --guided"},
      {"en": "sam sync --watch", "id": "sam sync --watch"},
      {"en": "sam local start-api", "id": "sam local start-api"}
    ],
    answer: 2,
    why: {"en": "SAM sync watches files and can update supported code resources through service APIs between deployments.", "id": "SAM sync memantau file dan bisa memperbarui kode yang didukung lewat API layanan di antara deployment."},
    wrong: [
      {"en": "Builds locally.", "id": "Build lokal."},
      {"en": "Prompts for deployment settings.", "id": "Meminta pengaturan deploy."},
      {"en": "", "id": ""},
      {"en": "Runs a local endpoint.", "id": "Menjalankan endpoint lokal."}
    ],
    keywords: [
      ["personal AWS dev account", "akun dev pribadi", "Khusus pengembangan"],
      ["local code changes", "perubahan kode lokal", "Pantau perubahan"]
    ],
    tip: {"en": "Watch a development stack.", "id": "Pantau stack development."}
  },
  {
    id: "dva-d3-12",
    domain: 3,
    task: "3.2",
    source: "https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-replay-archived-event.html",
    q: {"en": "A developer fixes a parsing bug in an event consumer on a staging Amazon EventBridge bus. An archive on this bus captured every incoming event during yesterday’s incident. The developer needs to deliver those same events again to the corrected rule on that bus. Which feature should be used?", "id": "Developer memperbaiki bug parsing pada konsumer di bus staging Amazon EventBridge. Arsip bus ini merekam semua event masuk saat insiden kemarin. Developer perlu mengirim lagi event yang sama ke aturan yang diperbaiki di bus itu. Fitur mana yang tepat?"},
    options: [
      {"en": "EventBridge Scheduler", "id": "EventBridge Scheduler"},
      {"en": "EventBridge Pipes", "id": "EventBridge Pipes"},
      {"en": "Schema discovery", "id": "Penemuan skema"},
      {"en": "EventBridge replay", "id": "Replay EventBridge"}
    ],
    answer: 3,
    why: {"en": "Replay sends archived events from the selected interval back to their source bus and can target selected rules.", "id": "Replay mengirim event arsip dari interval pilihan ke bus asal dan bisa memilih aturan tujuan."},
    wrong: [
      {"en": "Schedules target calls.", "id": "Menjadwalkan panggilan target."},
      {"en": "Moves data from a supported source.", "id": "Memindahkan data dari sumber yang didukung."},
      {"en": "Infers event structure.", "id": "Menyimpulkan struktur event."},
      {"en": "", "id": ""}
    ],
    keywords: [
      ["archive", "Arsip", "Data historis"],
      ["same events", "event yang sama", "Kirim ulang"]
    ],
    tip: {"en": "The original bus matters.", "id": "Perhatikan bus asal."}
  },
  {
    id: "dva-d3-13",
    domain: 3,
    task: "3.2",
    source: "https://docs.aws.amazon.com/cloudshell/latest/userguide/welcome.html",
    q: {"en": "A developer needs to quickly run a few AWS CLI test commands and inspect a staging DynamoDB table from a locked-down corporate laptop where installing local CLI tools is prohibited. Which browser-based AWS developer tool provides a pre-authenticated shell with AWS CLI and common dev tools ready to use?", "id": "Seorang developer perlu menjalankan beberapa perintah tes AWS CLI secara cepat dan memeriksa tabel DynamoDB staging dari laptop perusahaan terkunci yang melarang instalasi alat CLI lokal. Alat developer AWS berbasis browser mana yang menyediakan shell terautentikasi lengkap dengan AWS CLI dan alat dev siap pakai?"},
    options: [
      {"en": "AWS CloudShell", "id": "AWS CloudShell"},
      {"en": "EC2 Instance Connect", "id": "EC2 Instance Connect"},
      {"en": "Session Manager", "id": "Session Manager"},
      {"en": "AWS CloudFormation", "id": "AWS CloudFormation"}
    ],
    answer: 0,
    why: {"en": "CloudShell includes the CLI and uses the signed-in console identity.", "id": "CloudShell menyertakan CLI dan memakai identitas konsol."},
    wrong: [
      {"en": "", "id": ""},
      {"en": "Requires an instance.", "id": "Perlu instance."},
      {"en": "Requires a managed node.", "id": "Perlu node terkelola."},
      {"en": "Executes stack operations.", "id": "Menjalankan operasi stack."}
    ],
    keywords: [
      ["locked-down", "terkunci", "Tanpa instalasi"],
      ["pre-authenticated", "terautentikasi", "Identitas konsol"]
    ],
    tip: {"en": "Reuse the console session.", "id": "Gunakan sesi konsol."}
  },
  {
    id: "dva-d3-14",
    domain: 3,
    task: "3.1",
    source: "https://docs.aws.amazon.com/apigateway/latest/developerguide/set-up-stages.html",
    q: {"en": "A team wants to test new endpoints of an Amazon API Gateway REST API with debug logging enabled. Production must stay on an earlier deployment with stricter throttling and caching. Both endpoints must use the same REST API ID. What should the team configure?", "id": "Tim ingin menguji endpoint baru REST API Amazon API Gateway dengan log debug aktif. Produksi harus tetap memakai deployment sebelumnya dengan throttling lebih ketat dan cache. Kedua endpoint harus memakai ID REST API yang sama. Apa yang perlu diatur?"},
    options: [
      {"en": "Two usage plans on one stage", "id": "Dua usage plan pada satu stage"},
      {"en": "Two stages on the same REST API", "id": "Dua stage pada REST API yang sama"},
      {"en": "Two domain mappings to one stage", "id": "Dua pemetaan domain ke satu stage"},
      {"en": "Two independently cloned REST APIs", "id": "Dua klon REST API terpisah"}
    ],
    answer: 1,
    why: {"en": "Each stage can reference its own deployment with independent logging, throttling and cache settings.", "id": "Tiap stage bisa merujuk deployment sendiri dengan log, throttling dan cache terpisah."},
    wrong: [
      {"en": "Plans share that deployment.", "id": "Deployment tetap sama."},
      {"en": "", "id": ""},
      {"en": "Both reach the same settings.", "id": "Keduanya memakai pengaturan sama."},
      {"en": "Cloning changes the ID.", "id": "Klon punya ID lain."}
    ],
    keywords: [
      ["earlier deployment", "deployment sebelumnya", "Versi berbeda"],
      ["same REST API ID", "ID REST API yang sama", "Satu API"]
    ],
    tip: {"en": "Bind deployments to named endpoints.", "id": "Ikat deployment ke endpoint bernama."}
  },
  {
    id: "dva-d3-15",
    domain: 3,
    task: "3.3",
    source: "https://docs.aws.amazon.com/AWSCloudFormation/latest/TemplateReference/transform-aws-serverless.html",
    q: {"en": "A developer submits an AWS SAM template containing an AWS::Serverless::Function resource directly to AWS CloudFormation through the console. Stack creation fails because the template lacks the top-level declaration that expands SAM shorthand resources into standard CloudFormation resources before provisioning. Which top-level template section should contain this declaration?", "id": "Developer mengirim template AWS SAM berisi resource AWS::Serverless::Function langsung ke AWS CloudFormation lewat konsol. Pembuatan stack gagal karena template belum punya deklarasi tingkat atas yang mengubah resource ringkas SAM menjadi resource CloudFormation standar sebelum penyediaan. Bagian tingkat atas mana yang memuat deklarasi ini?"},
    options: [
      {"en": "Metadata", "id": "Metadata"},
      {"en": "Parameters", "id": "Parameters"},
      {"en": "Transform", "id": "Transform"},
      {"en": "Mappings", "id": "Mappings"}
    ],
    answer: 2,
    why: {"en": "Transform: AWS::Serverless-2016-10-31 selects the SAM transform before provisioning.", "id": "Transform: AWS::Serverless-2016-10-31 memilih transformasi SAM sebelum penyediaan."},
    wrong: [
      {"en": "Stores supplementary information.", "id": "Menyimpan informasi tambahan."},
      {"en": "Defines stack inputs.", "id": "Menentukan masukan stack."},
      {"en": "", "id": ""},
      {"en": "Provides lookup tables.", "id": "Menyediakan tabel pencarian."}
    ],
    keywords: [
      ["SAM template", "template AWS SAM", "Sintaks ringkas"],
      ["expands", "mengubah", "Proses awal"]
    ],
    tip: {"en": "Look for preprocessing.", "id": "Cari langkah praproses."}
  },
  {
    id: "dva-d3-16",
    domain: 3,
    task: "3.3",
    source: "https://docs.aws.amazon.com/cdk/v2/guide/ref-cli-cmd-synth.html",
    q: {"en": "A TypeScript team defines Lambda functions and DynamoDB tables with AWS CDK. Before any deployment, an auditor needs to review the actual CloudFormation template produced by the app without contacting a target stack for a comparison. Which command should the developer run?", "id": "Tim TypeScript mendefinisikan fungsi Lambda dan tabel DynamoDB lewat AWS CDK. Sebelum deploy, auditor perlu meninjau template CloudFormation hasil aplikasi tanpa menghubungi stack tujuan untuk perbandingan. Perintah mana yang harus dijalankan?"},
    options: [
      {"en": "cdk bootstrap", "id": "cdk bootstrap"},
      {"en": "cdk deploy", "id": "cdk deploy"},
      {"en": "cdk diff", "id": "cdk diff"},
      {"en": "cdk synth", "id": "cdk synth"}
    ],
    answer: 3,
    why: {"en": "Synthesis translates constructs into a cloud assembly containing the stack template.", "id": "Sintesis menerjemahkan construct menjadi cloud assembly berisi template stack."},
    wrong: [
      {"en": "Prepares an environment.", "id": "Menyiapkan environment."},
      {"en": "Applies a stack.", "id": "Menerapkan stack."},
      {"en": "Reports changes.", "id": "Melaporkan perubahan."},
      {"en": "", "id": ""}
    ],
    keywords: [
      ["actual CloudFormation template", "template CloudFormation hasil aplikasi", "Keluaran IaC"],
      ["Before any deployment", "Sebelum deploy", "Hanya buat template"]
    ],
    tip: {"en": "Generate the template locally.", "id": "Hasilkan template lokal."}
  },
  {
    id: "dva-d3-17",
    domain: 3,
    task: "3.2",
    source: "https://docs.aws.amazon.com/amplify/latest/userguide/pr-previews.html",
    q: {"en": "A web team hosts a React frontend on AWS Amplify Hosting and wants every pull request / feature branch pushed to their Git repository to automatically spin up an isolated preview URL for QA integration testing, then tear it down when merged. Which feature provides this out of the box?", "id": "Tim web meng-host frontend React di AWS Amplify Hosting dan ingin setiap pull request / feature branch yang di-push ke repositori Git otomatis membuat URL preview terisolasi untuk integration testing QA, lalu menghapusnya saat di-merge. Fitur mana yang menyediakan ini langsung siap pakai?"},
    options: [
      {"en": "Amplify pull request previews", "id": "Preview pull request Amplify"},
      {"en": "Manual builds per pull request", "id": "Build manual tiap pull request"},
      {"en": "A permanent staging branch", "id": "Branch staging permanen"},
      {"en": "Amplify redirect rules", "id": "Aturan redirect Amplify"}
    ],
    answer: 0,
    why: {"en": "Amplify builds a temporary preview for a pull request and removes it when closed.", "id": "Amplify membuat preview sementara untuk pull request dan menghapusnya saat ditutup."},
    wrong: [
      {"en": "", "id": ""},
      {"en": "Someone must upload each revision.", "id": "Tiap revisi perlu diunggah manual."},
      {"en": "Reviews share a URL.", "id": "Review berbagi URL."},
      {"en": "Routing rules do not build revisions.", "id": "Aturan rute tidak membangun revisi."}
    ],
    keywords: [
      ["pull request", "pull request", "Perubahan usulan"],
      ["when merged", "saat di-merge", "Lingkungan sementara"]
    ],
    tip: {"en": "Tie the URL to the review lifecycle.", "id": "Ikat URL pada siklus review."}
  },
  {
    id: "dva-d3-18",
    domain: 3,
    task: "3.2",
    source: "https://docs.aws.amazon.com/lambda/latest/dg/configuration-aliases.html",
    q: {"en": "A QA team runs automated integration tests against a staging environment and insists that the staging Lambda functions must ALWAYS point to a fixed, approved release snapshot so developers pushing experimental code to $LATEST cannot break QA tests. How should the team configure Lambda?", "id": "Tim QA menjalankan integration tests otomatis pada environment staging dan mewajibkan fungsi Lambda staging SELALU menunjuk ke snapshot rilis tetap yang sudah disetujui agar kode eksperimen developer di $LATEST tidak merusak tes QA. Bagaimana tim harus mengonfigurasi Lambda?"},
    options: [
      {"en": "Invoke the unqualified function ARN", "id": "Panggil ARN fungsi tanpa kualifikasi"},
      {"en": "Point a staging alias to one published version", "id": "Arahkan alias staging ke satu versi terbit"},
      {"en": "Split staging traffic across two versions", "id": "Bagi trafik staging ke dua versi"},
      {"en": "Invoke the latest published number after each build", "id": "Panggil nomor terbit terbaru tiap build"}
    ],
    answer: 1,
    why: {"en": "A staging alias points to a published version until deliberately updated.", "id": "Alias staging menunjuk versi terbit sampai sengaja diperbarui."},
    wrong: [
      {"en": "This resolves to $LATEST.", "id": "Ini menuju $LATEST."},
      {"en": "", "id": ""},
      {"en": "Results can vary by version.", "id": "Hasil bisa berbeda per versi."},
      {"en": "Publication alone does not indicate approval.", "id": "Terbit belum tentu disetujui."}
    ],
    keywords: [
      ["fixed", "tetap", "Versi tertentu"],
      ["$LATEST", "$LATEST", "Kode berubah"]
    ],
    tip: {"en": "Pin the approved release.", "id": "Kunci rilis yang disetujui."}
  },
  {
    id: "dva-d3-19",
    domain: 3,
    task: "3.2",
    source: "https://docs.aws.amazon.com/serverless-application-model/latest/developerguide/using-sam-cli-local-generate-event.html",
    q: {"en": "A developer wants to create sample JSON test event payloads for Amazon S3, SQS, and API Gateway triggers automatically so they can be committed to Git and run in automated CI tests with AWS SAM. Which SAM CLI command produces these realistic test event JSON payloads?", "id": "Seorang developer ingin membuat contoh payload JSON test event untuk pemicu Amazon S3, SQS, dan API Gateway secara otomatis agar dapat di-commit ke Git dan dijalankan pada tes CI otomatis dengan AWS SAM. Perintah SAM CLI mana yang menghasilkan payload JSON test event realistis tersebut?"},
    options: [
      {"en": "sam local start-lambda", "id": "sam local start-lambda"},
      {"en": "sam local invoke", "id": "sam local invoke"},
      {"en": "sam local generate-event", "id": "sam local generate-event"},
      {"en": "sam local start-api", "id": "sam local start-api"}
    ],
    answer: 2,
    why: {"en": "SAM generates representative service events. Save the output and adjust identifiers for the test.", "id": "SAM menghasilkan contoh event layanan. Simpan hasilnya dan sesuaikan ID untuk pengujian."},
    wrong: [
      {"en": "Serves invocation requests.", "id": "Melayani permintaan invokasi."},
      {"en": "Consumes test events.", "id": "Menggunakan event uji."},
      {"en": "", "id": ""},
      {"en": "Serves local HTTP routes.", "id": "Melayani rute HTTP lokal."}
    ],
    keywords: [
      ["sample JSON", "contoh payload JSON", "Fixture"],
      ["Git", "Git", "Simpan untuk CI"]
    ],
    tip: {"en": "Create data before invoking code.", "id": "Buat data sebelum memanggil kode."}
  },
  {
    id: "dva-d3-20",
    domain: 3,
    task: "3.1",
    source: "https://docs.aws.amazon.com/AmazonECR/latest/userguide/LifecyclePolicies.html",
    q: {"en": "A team pushes container builds to an Amazon ECR private repository several times a day. It must automatically remove untagged images older than a week and retain tagged releases. Which repository feature can the developer preview before enabling cleanup?", "id": "Tim mengirim build kontainer ke repositori privat Amazon ECR beberapa kali sehari. Tim harus otomatis menghapus image tanpa tag berumur lebih dari seminggu dan mempertahankan rilis bertag. Fitur repositori mana yang bisa ditinjau sebelum pembersihan diaktifkan?"},
    options: [
      {"en": "Repository permissions", "id": "Izin repositori"},
      {"en": "Tag immutability", "id": "Tag immutable"},
      {"en": "Replication rules", "id": "Aturan replikasi"},
      {"en": "Lifecycle policy", "id": "Kebijakan lifecycle"}
    ],
    answer: 3,
    why: {"en": "A lifecycle rule can select untagged images by time since push and expire matches.", "id": "Aturan lifecycle bisa memilih image tanpa tag berdasarkan waktu sejak push dan menghapus yang cocok."},
    wrong: [
      {"en": "Control access.", "id": "Mengatur akses."},
      {"en": "Prevents replacement.", "id": "Mencegah penimpaan."},
      {"en": "Copy artifacts.", "id": "Menyalin artefak."},
      {"en": "", "id": ""}
    ],
    keywords: [
      ["untagged", "tanpa tag", "Seleksi image"],
      ["older than", "berumur lebih dari", "Batas umur"]
    ],
    tip: {"en": "Preview which digests expire.", "id": "Tinjau digest yang akan dihapus."}
  },
  {
    id: "dva-d3-21",
    domain: 3,
    task: "3.2",
    source: "https://kiro.dev/docs/hooks/",
    q: {"en": "A developer uses Kiro in a payments project. Whenever the developer creates a new source file, the team wants the agent to draft a corresponding unit test file for review without a separate chat request. Which Kiro feature can trigger this workflow?", "id": "Developer memakai Kiro di proyek pembayaran. Tiap kali developer membuat file sumber baru, tim ingin agen menyusun file unit test terkait untuk ditinjau tanpa permintaan chat terpisah. Fitur Kiro mana yang bisa memicu alur ini?"},
    options: [
      {"en": "A file creation hook", "id": "Hook pembuatan file"},
      {"en": "Workspace steering", "id": "Steering workspace"},
      {"en": "A feature spec", "id": "Feature spec"},
      {"en": "Inline code completion", "id": "Pelengkapan kode inline"}
    ],
    answer: 0,
    why: {"en": "A file creation hook can ask the agent to generate companion tests. Review expected results before accepting them.", "id": "Hook pembuatan file bisa meminta agen membuat tes pendamping. Periksa hasil yang diharapkan sebelum menerima."},
    wrong: [
      {"en": "", "id": ""},
      {"en": "Supplies guidance, not a trigger.", "id": "Memberi panduan tanpa pemicu."},
      {"en": "Plans implementation.", "id": "Merencanakan implementasi."},
      {"en": "Suggests edits while typing.", "id": "Menyarankan edit saat mengetik."}
    ],
    keywords: [
      ["new source file", "file sumber baru", "Pemicu file"],
      ["without a separate chat", "tanpa permintaan chat", "Otomasi"]
    ],
    tip: {"en": "Identify the trigger event.", "id": "Kenali event pemicu."}
  },
  {
    id: "dva-d3-22",
    domain: 3,
    task: "3.3",
    source: "https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/conditions-section-structure.html",
    q: {"en": "A team deploys an identical serverless application across dev, test, and prod using one shared AWS CloudFormation template, where prod needs larger RDS instances and different DynamoDB throughput than dev. Which CloudFormation template features allow one template to adapt cleanly per environment?", "id": "Sebuah tim men-deploy aplikasi serverless identik ke dev, test, dan prod memakai satu template AWS CloudFormation bersama, di mana prod membutuhkan instance RDS lebih besar dan kapasitas DynamoDB berbeda dari dev. Fitur template CloudFormation mana yang memungkinkan satu template beradaptasi rapi per environment?"},
    options: [
      {"en": "Outputs and exports", "id": "Output dan ekspor"},
      {"en": "Parameters and conditions", "id": "Parameter dan kondisi"},
      {"en": "Metadata and descriptions", "id": "Metadata dan deskripsi"},
      {"en": "Deletion and update replacement policies", "id": "Kebijakan hapus dan penggantian update"}
    ],
    answer: 1,
    why: {"en": "An environment parameter drives a condition. Fn::If can select each property value for production or development.", "id": "Parameter lingkungan menentukan kondisi. Fn::If bisa memilih nilai properti untuk produksi atau development."},
    wrong: [
      {"en": "Publish results after provisioning.", "id": "Menerbitkan hasil setelah penyediaan."},
      {"en": "", "id": ""},
      {"en": "Document the stack.", "id": "Mendokumentasikan stack."},
      {"en": "Handle resource retirement.", "id": "Mengatur penghentian resource."}
    ],
    keywords: [
      ["one shared", "satu template", "Gunakan ulang"],
      ["prod needs", "prod membutuhkan", "Variasi lingkungan"]
    ],
    tip: {"en": "Distinguish input from branching.", "id": "Pisahkan input dan percabangan."}
  },
  {
    id: "dva-d3-23",
    domain: 3,
    task: "3.3",
    source: "https://docs.aws.amazon.com/codebuild/latest/userguide/build-spec-ref.html",
    q: {"en": "A CodeBuild project uses a buildspec.yml file and its service role can read a database password from AWS Secrets Manager. Integration tests run during the build phase. Which buildspec section should supply the password as an environment variable without a custom retrieval command?", "id": "Proyek CodeBuild memakai buildspec.yml dan role layanan bisa membaca password database dari AWS Secrets Manager. Tes integrasi berjalan di fase build. Bagian buildspec mana yang memasok password sebagai variabel lingkungan tanpa perintah pengambilan kustom?"},
    options: [
      {"en": "env.variables", "id": "env.variables"},
      {"en": "env.parameter-store", "id": "env.parameter-store"},
      {"en": "env.secrets-manager", "id": "env.secrets-manager"},
      {"en": "env.exported-variables", "id": "env.exported-variables"}
    ],
    answer: 2,
    why: {"en": "The secrets-manager mapping resolves a secret reference and can select a JSON field.", "id": "Pemetaan secrets-manager mengambil nilai referensi rahasia dan bisa memilih field JSON."},
    wrong: [
      {"en": "Defines literal values.", "id": "Menentukan nilai literal."},
      {"en": "Reads Systems Manager parameters.", "id": "Membaca parameter Systems Manager."},
      {"en": "", "id": ""},
      {"en": "Exposes variables to later actions.", "id": "Meneruskan variabel ke aksi berikutnya."}
    ],
    keywords: [
      ["Secrets Manager", "Secrets Manager", "Penyimpanan asal"],
      ["without a custom", "tanpa perintah", "Referensi bawaan"]
    ],
    tip: {"en": "Match the source to the env mapping.", "id": "Cocokkan sumber dengan pemetaan env."}
  },
  {
    id: "dva-d3-24",
    domain: 3,
    task: "3.3",
    source: "https://docs.aws.amazon.com/codebuild/latest/userguide/caching-s3.html",
    q: {"en": "An AWS CodeBuild job builds a Node.js microservice in a fresh managed container on every commit. Each build takes 8 minutes mostly because it re-downloads 600 MB of npm node_modules dependencies from scratch on every run. What is the simplest buildspec.yml optimization to speed up repeat builds?", "id": "Sebuah job AWS CodeBuild membangun microservice Node.js dalam kontainer terkelola baru di tiap commit. Tiap build memakan waktu 8 menit terutama karena mengunduh ulang 600 MB dependensi npm node_modules dari nol di tiap eksekusi. Apa optimasi buildspec.yml paling sederhana untuk mempercepat build berulang?"},
    options: [
      {"en": "Include dependencies only in output artifacts", "id": "Masukkan dependensi hanya ke artefak keluaran"},
      {"en": "Move installation to the pre_build phase", "id": "Pindahkan instalasi ke fase pre_build"},
      {"en": "Increase the build compute class", "id": "Naikkan kelas komputasi build"},
      {"en": "Enable S3 caching for npm dependency paths", "id": "Aktifkan cache S3 untuk jalur dependensi npm"}
    ],
    answer: 3,
    why: {"en": "Enable S3 caching on the project and list npm cache paths in the buildspec. Even clean installs can reuse downloads.", "id": "Aktifkan cache S3 di proyek dan cantumkan jalur cache npm di buildspec. Instalasi bersih pun bisa memakai ulang unduhan."},
    wrong: [
      {"en": "Next builds do not automatically restore them.", "id": "Build berikutnya tidak otomatis memulihkannya."},
      {"en": "Downloads still repeat.", "id": "Unduhan tetap berulang."},
      {"en": "Network transfers remain.", "id": "Transfer jaringan tetap ada."},
      {"en": "", "id": ""}
    ],
    keywords: [
      ["re-downloads", "mengunduh ulang", "Simpan antar build"],
      ["dependencies", "dependensi", "Direktori npm"]
    ],
    tip: {"en": "Reuse downloads across build hosts.", "id": "Pakai ulang unduhan lintas host build."}
  },
  {
    id: "dva-d3-25",
    domain: 3,
    task: "3.3",
    source: "https://docs.aws.amazon.com/codedeploy/latest/userguide/reference-appspec-file-structure-hooks.html",
    q: {"en": "A developer is configuring an AWS CodeDeploy appspec.yml file for an EC2 in-place deployment. The application starts successfully but can return incorrect results. Which hook should run a final functional check after the service starts and fail the deployment on a bad response?", "id": "Developer mengatur appspec.yml AWS CodeDeploy untuk deployment EC2 in-place. Aplikasi berhasil berjalan tetapi bisa memberi hasil salah. Hook mana yang harus menjalankan tes fungsi terakhir setelah layanan berjalan dan menggagalkan deployment jika respons salah?"},
    options: [
      {"en": "ValidateService", "id": "ValidateService"},
      {"en": "AfterInstall", "id": "AfterInstall"},
      {"en": "BeforeInstall", "id": "BeforeInstall"},
      {"en": "ApplicationStop", "id": "ApplicationStop"}
    ],
    answer: 0,
    why: {"en": "ValidateService runs after ApplicationStart. A failing script signals an unsuccessful deployment.", "id": "ValidateService berjalan setelah ApplicationStart. Skrip gagal menandakan deployment tidak berhasil."},
    wrong: [
      {"en": "", "id": ""},
      {"en": "Precedes service start.", "id": "Sebelum layanan dimulai."},
      {"en": "Precedes file installation.", "id": "Sebelum instalasi file."},
      {"en": "Stops the previous revision.", "id": "Menghentikan revisi sebelumnya."}
    ],
    keywords: [
      ["final functional check", "tes fungsi terakhir", "Validasi akhir"],
      ["after the service starts", "setelah layanan berjalan", "Sesudah ApplicationStart"]
    ],
    tip: {"en": "Test the running revision.", "id": "Uji revisi yang berjalan."}
  },
  {
    id: "dva-d3-26",
    domain: 3,
    task: "3.3",
    source: "https://docs.aws.amazon.com/serverless-application-model/latest/developerguide/automating-updates-to-serverless-apps.html",
    q: {"en": "A serverless team uses AWS SAM and CodeDeploy to shift production traffic to a new AWS Lambda version using Canary10Percent5Minutes. They want to run an automated smoke-test Lambda function BEFORE any live user traffic shifts to the new version, run another verification check AFTER traffic shifts, and roll back automatically if a CloudWatch Error Alarm triggers. What should they configure?", "id": "Tim serverless memakai AWS SAM dan CodeDeploy untuk menggeser trafik produksi ke versi AWS Lambda baru memakai Canary10Percent5Minutes. Mereka ingin menjalankan fungsi Lambda smoke-test otomatis SEBELUM trafik live masuk ke versi baru, verifikasi lagi SETELAH trafik berpindah, dan otomatis rollback bila CloudWatch Error Alarm menyala. Apa yang harus mereka konfigurasikan?"},
    options: [
      {"en": "Configure both hooks and omit alarms", "id": "Atur kedua hook tanpa alarm"},
      {"en": "Configure both hooks and deployment alarms", "id": "Atur kedua hook dan alarm deployment"},
      {"en": "Configure PreTraffic and deployment alarms", "id": "Atur PreTraffic dan alarm deployment"},
      {"en": "Configure PostTraffic and deployment alarms", "id": "Atur PostTraffic dan alarm deployment"}
    ],
    answer: 1,
    why: {"en": "DeploymentPreference supports PreTraffic and PostTraffic functions and alarm monitoring for rollback on a published alias.", "id": "DeploymentPreference mendukung fungsi PreTraffic dan PostTraffic serta alarm untuk rollback pada alias versi terbit."},
    wrong: [
      {"en": "Runtime alarms cannot trigger rollback.", "id": "Alarm runtime tidak memicu rollback."},
      {"en": "", "id": ""},
      {"en": "Final verification is missing.", "id": "Verifikasi akhir hilang."},
      {"en": "Live traffic arrives before verification.", "id": "Trafik masuk sebelum verifikasi."}
    ],
    keywords: [
      ["BEFORE", "SEBELUM", "Uji awal"],
      ["AFTER", "SETELAH", "Uji akhir"]
    ],
    tip: {"en": "Cover both sides of traffic shifting.", "id": "Periksa kedua sisi perpindahan trafik."}
  },
  {
    id: "dva-d3-27",
    domain: 3,
    task: "3.3",
    source: "https://docs.aws.amazon.com/codepipeline/latest/userguide/approvals.html",
    q: {"en": "An enterprise CI/CD pipeline in AWS CodePipeline automatically builds, runs unit tests, and deploys to staging, but compliance policy requires a release manager to explicitly review and click Approve (after receiving an email notification) before deploying to production. How should this be configured in CodePipeline?", "id": "Pipeline CI/CD perusahaan di AWS CodePipeline otomatis melakukan build, unit test, dan deploy ke staging, tetapi aturan kepatuhan mewajibkan release manager meninjau dan klik Approve secara eksplisit (setelah mendapat email notifikasi) sebelum deploy ke produksi. Bagaimana ini dikonfigurasi di CodePipeline?"},
    options: [
      {"en": "Notify through SNS when staging completes", "id": "Kirim SNS saat staging selesai"},
      {"en": "Run approval alongside production deployment", "id": "Jalankan persetujuan paralel dengan deploy produksi"},
      {"en": "Require manual approval with SNS before production", "id": "Wajibkan persetujuan manual dengan SNS sebelum produksi"},
      {"en": "Require approval after production validation", "id": "Minta persetujuan setelah validasi produksi"}
    ],
    answer: 2,
    why: {"en": "A manual approval blocks progression. Configure its SNS topic with a confirmed email subscription.", "id": "Persetujuan manual menahan progres. Atur topik SNS dengan langganan email terkonfirmasi."},
    wrong: [
      {"en": "No approval gate.", "id": "Tidak menunggu persetujuan."},
      {"en": "Deployment can start immediately.", "id": "Deployment bisa langsung mulai."},
      {"en": "", "id": ""},
      {"en": "Production already changed.", "id": "Produksi sudah berubah."}
    ],
    keywords: [
      ["email notification", "email notifikasi", "SNS"],
      ["before deploying", "sebelum deploy", "Blokir progres"]
    ],
    tip: {"en": "Notification alone cannot pause a release.", "id": "Notifikasi saja tidak menghentikan rilis."}
  },
  {
    id: "dva-d3-28",
    domain: 3,
    task: "3.1",
    source: "https://docs.aws.amazon.com/apigateway/latest/developerguide/aws-api-gateway-stage-variables-reference.html",
    q: {"en": "A developer maintains a single Amazon API Gateway REST API with three stages (dev, staging, prod) and wants each stage to invoke its corresponding AWS Lambda alias (dev, staging, prod) dynamically without maintaining three duplicate API definitions. How can this be wired up?", "id": "Seorang developer mengelola satu Amazon API Gateway REST API dengan tiga stage (dev, staging, prod) dan ingin tiap stage memanggil alias AWS Lambda pasangannya (dev, staging, prod) secara dinamis tanpa memelihara tiga definisi API terduplikasi. Bagaimana cara menghubungkannya?"},
    options: [
      {"en": "Map a client header into the request body", "id": "Petakan header klien ke isi permintaan"},
      {"en": "Configure one weighted alias for every stage", "id": "Atur satu alias berbobot untuk semua stage"},
      {"en": "Use a separate usage plan for each stage", "id": "Gunakan usage plan terpisah tiap stage"},
      {"en": "Reference a stage variable in the integration URI", "id": "Rujuk variabel stage di URI integrasi"}
    ],
    answer: 3,
    why: {"en": "A stage variable can supply the alias suffix in the function ARN. Grant invocation permission on each target.", "id": "Variabel stage bisa mengisi akhiran alias pada ARN fungsi. Beri izin invokasi pada tiap target."},
    wrong: [
      {"en": "The function target stays fixed.", "id": "Target fungsi tetap."},
      {"en": "Random routing ignores environment.", "id": "Rute acak mengabaikan lingkungan."},
      {"en": "Plans control usage.", "id": "Plan mengatur pemakaian."},
      {"en": "", "id": ""}
    ],
    keywords: [
      ["three stages", "tiga stage", "Nilai berbeda"],
      ["single", "satu", "Integrasi bersama"]
    ],
    tip: {"en": "Vary the integration URI by stage.", "id": "Variasikan URI integrasi per stage."}
  },
  {
    id: "dva-d3-29",
    domain: 3,
    task: "3.3",
    source: "https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/using-features.deploy-existing-version.html",
    q: {"en": "A production web app runs on AWS Elastic Beanstalk with a Classic Load Balancer. During deployment the team must keep the old fleet running while a complete set of fresh instances passes health checks. It wants an automatic cutover within the current environment. Which policy fits?", "id": "Aplikasi produksi berjalan di AWS Elastic Beanstalk dengan Classic Load Balancer. Saat deployment armada lama harus tetap berjalan selama seluruh armada baru melewati pemeriksaan kesehatan. Tim ingin peralihan otomatis dalam environment saat ini. Kebijakan mana yang sesuai?"},
    options: [
      {"en": "Immutable", "id": "Immutable"},
      {"en": "All at once", "id": "All at once"},
      {"en": "Rolling", "id": "Rolling"},
      {"en": "Rolling with additional batch", "id": "Rolling with additional batch"}
    ],
    answer: 0,
    why: {"en": "Immutable deployment validates a replacement fleet in a temporary Auto Scaling group before removing old instances.", "id": "Deployment immutable memvalidasi armada pengganti di grup Auto Scaling sementara sebelum menghapus instance lama."},
    wrong: [
      {"en": "", "id": ""},
      {"en": "All at once updates all existing instances simultaneously and causes downtime.", "id": "All at once memperbarui semua instance serentak dan menyebabkan downtime."},
      {"en": "Rolling modifies existing instances in place and temporarily reduces capacity during the update.", "id": "Rolling memodifikasi instance lama di tempat dan menurunkan kapasitas sementara."},
      {"en": "Rolling with additional batch preserves 100% capacity, but still updates the original existing instances in place and has a slower rollback than Immutable.", "id": "Rolling with additional batch menjaga kapasitas 100%, tetapi tetap memodifikasi instance lama di tempat dan rollback-nya lebih lambat daripada Immutable."}
    ],
    keywords: [
      ["complete set", "seluruh armada", "Penggantian penuh"],
      ["current environment", "environment saat ini", "Tanpa klon"]
    ],
    tip: {"en": "Check whether old instances are updated.", "id": "Cek apakah instance lama ikut diperbarui."}
  },
  {
    id: "dva-d3-30",
    domain: 3,
    task: "3.3",
    source: "https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/using-features.deploy-existing-version.html",
    q: {"en": "A team running on AWS Elastic Beanstalk with an Application Load Balancer wants to test a new release by sending 10% of live user requests to the newly provisioned instances for 15 minutes while 90% remains on the current version, and automatically shift 100% only if the new instances remain healthy. Which Elastic Beanstalk deployment policy is built for this?", "id": "Sebuah tim di AWS Elastic Beanstalk dengan Application Load Balancer ingin menguji rilis baru dengan mengirim 10% permintaan live ke instance baru selama 15 menit sementara 90% tetap di versi lama, dan otomatis mengalihkan 100% hanya jika instance baru tetap sehat. Kebijakan deployment Elastic Beanstalk mana yang dibuat untuk ini?"},
    options: [
      {"en": "All at once", "id": "All at once"},
      {"en": "Traffic splitting", "id": "Traffic splitting"},
      {"en": "Rolling", "id": "Rolling"},
      {"en": "Rolling with additional batch", "id": "Rolling with additional batch"}
    ],
    answer: 1,
    why: {"en": "With an Application Load Balancer, traffic splitting directs a fraction to the new fleet and evaluates health before promotion.", "id": "Dengan Application Load Balancer, traffic splitting mengarahkan sebagian trafik ke armada baru dan mengecek kesehatan sebelum promosi."},
    wrong: [
      {"en": "Updates the fleet together.", "id": "Memperbarui armada sekaligus."},
      {"en": "", "id": ""},
      {"en": "Updates instance batches.", "id": "Memperbarui batch instance."},
      {"en": "Adds capacity without a weighted test window.", "id": "Menambah kapasitas tanpa interval uji berbobot."}
    ],
    keywords: [
      ["10%", "10%", "Porsi trafik"],
      ["15 minutes", "15 menit", "Waktu evaluasi"]
    ],
    tip: {"en": "Look for a live evaluation interval.", "id": "Cari interval evaluasi trafik nyata."}
  },
  {
    id: "dva-d3-31",
    domain: 3,
    task: "3.3",
    source: "https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/using-features.CNAMESwap.html",
    q: {"en": "A company runs two independent Elastic Beanstalk environments for blue/green releases. QA has verified green at its own environment URL. Clients currently use the blue environment’s Beanstalk hostname. Which built-in operation moves that hostname to green while keeping blue available during DNS propagation?", "id": "Perusahaan menjalankan dua environment Elastic Beanstalk independen untuk rilis blue/green. QA sudah memverifikasi green lewat URL sendiri. Klien memakai hostname Beanstalk milik blue. Operasi bawaan mana yang memindahkan hostname ke green sambil mempertahankan blue selama propagasi DNS?"},
    options: [
      {"en": "Rebuild the blue environment", "id": "Bangun ulang environment blue"},
      {"en": "Clone the green environment", "id": "Klon environment green"},
      {"en": "Swap the environment URLs", "id": "Tukar URL environment"},
      {"en": "Restart both application servers", "id": "Mulai ulang kedua server aplikasi"}
    ],
    answer: 2,
    why: {"en": "Swapping environment URLs exchanges CNAMEs. Keep both environments running until clients resolve the new target.", "id": "Menukar URL environment menukar CNAME. Pertahankan keduanya sampai klien mendapatkan target baru."},
    wrong: [
      {"en": "Recreates resources.", "id": "Membuat ulang resource."},
      {"en": "Creates another hostname.", "id": "Membuat hostname lain."},
      {"en": "", "id": ""},
      {"en": "DNS remains unchanged.", "id": "DNS tetap."}
    ],
    keywords: [
      ["independent", "independen", "Dua environment"],
      ["hostname", "hostname", "Nama DNS"]
    ],
    tip: {"en": "Allow cached DNS answers to expire.", "id": "Tunggu cache DNS kedaluwarsa."}
  },
  {
    id: "dva-d3-32",
    domain: 3,
    task: "3.1",
    source: "https://docs.aws.amazon.com/apigateway/latest/developerguide/rest-api-mappings.html",
    q: {"en": "A company exposes two separate Amazon API Gateway REST APIs—Orders API and Billing API—deployed in the same Region. External clients must call both through clean branded URLs (https://api.company.com/orders and https://api.company.com/billing) using a single TLS certificate and one hostname. What should the developer configure?", "id": "Sebuah perusahaan mengekspos dua REST API Amazon API Gateway terpisah—Orders API dan Billing API—di Region yang sama. Klien eksternal harus memanggil keduanya lewat URL bermerek rapi (https://api.company.com/orders dan https://api.company.com/billing) memakai satu sertifikat TLS dan satu hostname. Apa yang harus dikonfigurasi developer?"},
    options: [
      {"en": "Use weighted Route 53 records for the two APIs", "id": "Gunakan record Route 53 berbobot untuk kedua API"},
      {"en": "Create separate custom hostnames for each API", "id": "Buat hostname kustom berbeda tiap API"},
      {"en": "Map both paths to the same Orders stage", "id": "Petakan kedua jalur ke stage Orders yang sama"},
      {"en": "Map each base path under one custom domain name", "id": "Petakan tiap base path di satu custom domain name"}
    ],
    answer: 3,
    why: {"en": "Attach a certificate to a custom domain, map each path to its API stage and direct DNS to the domain target.", "id": "Pasang sertifikat di domain kustom, petakan tiap jalur ke stage API lalu arahkan DNS ke target domain."},
    wrong: [
      {"en": "DNS cannot select by path.", "id": "DNS tidak memilih berdasarkan jalur."},
      {"en": "Clients need one hostname.", "id": "Klien perlu satu hostname."},
      {"en": "Billing requests reach Orders.", "id": "Permintaan Billing masuk ke Orders."},
      {"en": "", "id": ""}
    ],
    keywords: [
      ["/orders", "/orders", "Jalur pertama"],
      ["/billing", "/billing", "Jalur kedua"]
    ],
    tip: {"en": "One hostname can map multiple paths.", "id": "Satu hostname bisa memetakan beberapa jalur."}
  },
  {
    id: "dva-d4-01",
    domain: 4,
    task: "4.1",
    source: "https://docs.aws.amazon.com/apigateway/latest/developerguide/set-up-lambda-proxy-integrations.html",
    q: {"en": "An Amazon API Gateway REST API with Lambda Proxy Integration returns HTTP 502 Bad Gateway to clients, even though Amazon CloudWatch Logs show the Lambda function executed cleanly without throwing any exceptions. What is the MOST likely root cause?", "id": "Amazon API Gateway REST API dengan Lambda Proxy Integration mengembalikan HTTP 502 Bad Gateway ke klien, meskipun Amazon CloudWatch Logs menunjukkan fungsi Lambda berjalan mulus tanpa melempar exception apa pun. Apa akar masalah yang PALING mungkin?"},
    options: [
      {"en": "The proxy response body is a JSON object", "id": "Body respons proxy berupa objek JSON"},
      {"en": "The request failed gateway authorization", "id": "Permintaan gagal otorisasi gateway"},
      {"en": "The caller exceeded a usage plan rate limit", "id": "Pemanggil melebihi batas laju usage plan"},
      {"en": "The integration exceeded its timeout", "id": "Integrasi melewati timeout"}
    ],
    answer: 0,
    why: {"en": "A successful handler can return malformed proxy output. Check statusCode and a string body.", "id": "Handler bisa sukses tetapi salah format keluaran proxy. Cek statusCode dan body berupa string."},
    wrong: [
      {"en": "", "id": ""},
      {"en": "The handler would not run.", "id": "Handler tidak akan berjalan."},
      {"en": "Throttling typically returns 429.", "id": "Throttling biasanya memberi 429."},
      {"en": "That suggests a 504.", "id": "Itu mengarah ke 504."}
    ],
    keywords: [
      ["502 Bad Gateway", "502 Bad Gateway", "Format respons"],
      ["without throwing", "tanpa melempar", "Eksekusi berhasil"]
    ],
    tip: {"en": "Inspect the proxy response schema.", "id": "Periksa skema respons proxy."}
  },
  {
    id: "dva-d4-02",
    domain: 4,
    task: "4.1",
    source: "https://docs.aws.amazon.com/apigateway/latest/developerguide/api-gateway-execution-service-limits-table.html",
    q: {"en": "A PDF endpoint uses a buffered API Gateway REST integration configured to wait 29 seconds. Its Lambda function consistently completes successfully in 45 seconds with a timeout of 120 seconds. Callers receive HTTP 504. The client can poll for completion. Which change avoids exceeding the current gateway deadline?", "id": "Endpoint PDF memakai integrasi REST API Gateway dengan buffer dan batas tunggu 29 detik. Lambda selalu selesai sukses dalam 45 detik dengan timeout 120 detik. Pemanggil menerima HTTP 504. Klien bisa polling hasil. Perubahan mana yang menghindari batas tunggu gateway saat ini?"},
    options: [
      {"en": "Extend Lambda’s timeout and keep waiting", "id": "Perpanjang timeout Lambda dan tetap tunggu"},
      {"en": "Enqueue the job and return a status URL", "id": "Antrekan job dan kirim URL status"},
      {"en": "Extend the client’s HTTP timeout to two minutes", "id": "Perpanjang timeout HTTP klien ke dua menit"},
      {"en": "Retry the synchronous call after a backoff", "id": "Ulangi panggilan sinkron setelah jeda"}
    ],
    answer: 1,
    why: {"en": "The gateway stops waiting first. Queue the work and return a job ID before the integration expires.", "id": "Gateway berhenti menunggu lebih dulu. Antrekan pekerjaan dan kembalikan ID job sebelum batas integrasi."},
    wrong: [
      {"en": "Lambda already finishes.", "id": "Lambda sudah selesai tepat waktu."},
      {"en": "", "id": ""},
      {"en": "The gateway deadline remains.", "id": "Batas gateway tetap."},
      {"en": "Every attempt exceeds the deadline.", "id": "Tiap percobaan melewati batas."}
    ],
    keywords: [
      ["29 seconds", "29 detik", "Batas integrasi"],
      ["can poll", "bisa polling", "Asinkron"]
    ],
    tip: {"en": "Compare each deadline in the call chain.", "id": "Bandingkan tiap batas waktu di rantai panggilan."}
  },
  {
    id: "dva-d4-03",
    domain: 4,
    task: "4.2",
    source: "https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch_Embedded_Metric_Format.html",
    q: {"en": "A production Lambda function emits 5,000 invocations per second and needs to publish custom business metrics (OrdersProcessed and CheckoutLatencyMs) to Amazon CloudWatch WITHOUT adding synchronous PutMetricData network latency or risking API throttling on every invocation. Which approach should the developer implement?", "id": "Fungsi Lambda produksi menerima 5.000 invokasi per detik dan perlu mengirim metrik bisnis kustom (OrdersProcessed dan CheckoutLatencyMs) ke Amazon CloudWatch TANPA menambah latensi jaringan panggilan PutMetricData sinkron maupun risiko throttling API di tiap invokasi. Pendekatan mana yang harus diterapkan developer?"},
    options: [
      {"en": "Call PutMetricData once per invocation", "id": "Panggil PutMetricData tiap invokasi"},
      {"en": "Record both values as X-Ray annotations", "id": "Catat keduanya sebagai anotasi X-Ray"},
      {"en": "Emit Embedded Metric Format logs", "id": "Keluarkan log Embedded Metric Format"},
      {"en": "Add both values to trace metadata", "id": "Tambahkan keduanya ke metadata trace"}
    ],
    answer: 2,
    why: {"en": "CloudWatch extracts embedded metrics asynchronously from structured logs, avoiding a separate API call in the handler.", "id": "CloudWatch mengambil metrik tertanam secara asinkron dari log terstruktur tanpa panggilan API terpisah di handler."},
    wrong: [
      {"en": "Adds a network call.", "id": "Menambah panggilan jaringan."},
      {"en": "Trace fields are not custom metrics.", "id": "Field trace bukan metrik kustom."},
      {"en": "", "id": ""},
      {"en": "Metadata stays in sampled traces.", "id": "Metadata tetap di sampel trace."}
    ],
    keywords: [
      ["5,000", "5.000", "Frekuensi tinggi"],
      ["synchronous", "sinkron", "Hindari panggilan langsung"]
    ],
    tip: {"en": "Publish through the log path.", "id": "Terbitkan lewat jalur log."}
  },
  {
    id: "dva-d4-04",
    domain: 4,
    task: "4.1",
    source: "https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/AnalyzingLogData.html",
    q: {"en": "During an incident, a developer needs to search across 10 different CloudWatch Log Groups simultaneously, filter JSON log lines where statusCode >= 500, and aggregate the error count by serviceName in 5-minute buckets. Which CloudWatch feature handles this interactive query natively?", "id": "Saat terjadi insiden, seorang developer perlu mencari lintas 10 CloudWatch Log Groups secara bersamaan, menyaring baris log JSON dengan statusCode >= 500, dan mengagregasi jumlah error per serviceName dalam interval 5 menit. Fitur CloudWatch mana yang menangani query interaktif ini secara native?"},
    options: [
      {"en": "CloudWatch Metric Math", "id": "CloudWatch Metric Math"},
      {"en": "CloudWatch Live Tail", "id": "CloudWatch Live Tail"},
      {"en": "CloudWatch Logs metric filters", "id": "Filter metrik CloudWatch Logs"},
      {"en": "CloudWatch Logs Insights", "id": "CloudWatch Logs Insights"}
    ],
    answer: 3,
    why: {"en": "Logs Insights can query selected groups, filter status codes and group counts by service and time.", "id": "Logs Insights bisa mengueri grup pilihan, menyaring kode status dan mengelompokkan jumlah per layanan dan waktu."},
    wrong: [
      {"en": "Combines published metrics.", "id": "Menggabungkan metrik terbit."},
      {"en": "Streams recent events.", "id": "Menampilkan event terkini."},
      {"en": "Generate metrics on ingestion.", "id": "Membuat metrik saat log masuk."},
      {"en": "", "id": ""}
    ],
    keywords: [
      ["JSON", "JSON", "Field terstruktur"],
      ["5-minute buckets", "interval 5 menit", "Agregasi waktu"]
    ],
    tip: {"en": "Use filter and stats with bin.", "id": "Gunakan filter dan stats dengan bin."}
  },
  {
    id: "dva-d4-05",
    domain: 4,
    task: "4.1",
    source: "https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/contributorinsights_HowItWorks.html",
    q: {"en": "A production Amazon DynamoDB table is experiencing intermittent ProvisionedThroughputExceededException throttling spikes during peak hours even though total consumed capacity stays well below table limits. The developer suspects a handful of hot partition keys are receiving disproportionate traffic. Which CloudWatch feature reveals the most frequently accessed and most throttled DynamoDB keys?", "id": "Tabel Amazon DynamoDB produksi mengalami lonjakan throttling ProvisionedThroughputExceededException sesekali pada jam sibuk meskipun total kapasitas terpakai jauh di bawah batas tabel. Developer mencurigai segelintir hot partition keys menerima trafik tidak proporsional. Fitur CloudWatch mana yang menampilkan key DynamoDB yang paling sering diakses dan paling sering terkena throttling?"},
    options: [
      {"en": "CloudWatch Contributor Insights", "id": "CloudWatch Contributor Insights"},
      {"en": "CloudWatch Application Signals", "id": "CloudWatch Application Signals"},
      {"en": "CloudWatch anomaly detection", "id": "Deteksi anomali CloudWatch"},
      {"en": "CloudWatch Database Insights", "id": "CloudWatch Database Insights"}
    ],
    answer: 0,
    why: {"en": "Contributor Insights identifies frequently accessed or throttled keys on the monitored table or index.", "id": "Contributor Insights mengenali key yang sering diakses atau terkena throttling pada tabel atau indeks yang dipantau."},
    wrong: [
      {"en": "", "id": ""},
      {"en": "Shows service dependencies.", "id": "Menampilkan dependensi layanan."},
      {"en": "Finds deviations in metric series.", "id": "Mencari penyimpangan deret metrik."},
      {"en": "Profiles supported database engines.", "id": "Menganalisis mesin database yang didukung."}
    ],
    keywords: [
      ["hot partition keys", "hot partition keys", "Distribusi akses"],
      ["most throttled", "paling sering terkena throttling", "Peringkat"]
    ],
    tip: {"en": "Look for rankings by key.", "id": "Cari peringkat menurut key."}
  },
  {
    id: "dva-d4-06",
    domain: 4,
    task: "4.1",
    source: "https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/Services.html",
    q: {"en": "An operations team wants out-of-the-box application performance monitoring (APM) dashboards in Amazon CloudWatch showing service-level latency, fault/error rates, dependency maps, and Service Level Objectives (SLOs) across its microservices without building custom dashboards from scratch. Which CloudWatch capability provides this?", "id": "Tim operasi menginginkan dashboard application performance monitoring (APM) siap pakai di Amazon CloudWatch yang menampilkan latensi level layanan, tingkat fault/error, peta dependensi, dan Service Level Objectives (SLO) lintas microservice tanpa membangun dashboard kustom dari nol. Kapabilitas CloudWatch mana yang menyediakan ini?"},
    options: [
      {"en": "CloudWatch Container Insights", "id": "CloudWatch Container Insights"},
      {"en": "CloudWatch Application Signals", "id": "CloudWatch Application Signals"},
      {"en": "CloudWatch Contributor Insights", "id": "CloudWatch Contributor Insights"},
      {"en": "CloudWatch Synthetics canaries", "id": "Canary CloudWatch Synthetics"}
    ],
    answer: 1,
    why: {"en": "Application Signals discovers instrumented services, displays dependency health and tracks configured service objectives.", "id": "Application Signals menemukan layanan terinstrumentasi, menampilkan kesehatan dependensi dan memantau sasaran layanan."},
    wrong: [
      {"en": "Focuses on container workloads.", "id": "Fokus pada workload kontainer."},
      {"en": "", "id": ""},
      {"en": "Ranks contributors to patterns.", "id": "Memeringkat kontributor pola."},
      {"en": "Probe selected user journeys.", "id": "Menguji alur pengguna pilihan."}
    ],
    keywords: [
      ["dependency maps", "peta dependensi", "Keterkaitan layanan"],
      ["SLOs", "SLO", "Target layanan"]
    ],
    tip: {"en": "Look for automatic service discovery.", "id": "Cari penemuan layanan otomatis."}
  },
  {
    id: "dva-d4-07",
    domain: 4,
    task: "4.1",
    source: "https://docs.aws.amazon.com/codedeploy/latest/userguide/deployments-view-logs.html",
    q: {"en": "An AWS CodeDeploy EC2 in-place deployment fails during the ApplicationStart lifecycle hook on one EC2 instance in an Auto Scaling Group. The deployment summary shows only a generic script-failed error, and the host is still running. Where should the developer look FIRST to inspect the exact lifecycle script stdout/stderr failure message?", "id": "Sebuah deployment EC2 in-place AWS CodeDeploy gagal pada lifecycle hook ApplicationStart di satu instance EC2 dalam Auto Scaling Group. Ringkasan deployment hanya menampilkan error umum skrip gagal, dan host masih berjalan. Di mana developer harus memeriksa PERTAMA KALI untuk melihat pesan error stdout/stderr skrip lifecycle yang tepat?"},
    options: [
      {"en": "CodePipeline execution history", "id": "Riwayat eksekusi CodePipeline"},
      {"en": "CloudTrail CreateDeployment events", "id": "Event CreateDeployment CloudTrail"},
      {"en": "The host’s scripts.log file on disk", "id": "File scripts.log milik host di disk"},
      {"en": "Auto Scaling activity history", "id": "Riwayat aktivitas Auto Scaling"}
    ],
    answer: 2,
    why: {"en": "The deployment’s scripts.log records lifecycle script output on the affected host.", "id": "scripts.log deployment mencatat keluaran skrip siklus hidup pada host terdampak."},
    wrong: [
      {"en": "Shows action progress.", "id": "Menampilkan progres aksi."},
      {"en": "Record the API request.", "id": "Mencatat permintaan API."},
      {"en": "", "id": ""},
      {"en": "Tracks capacity changes.", "id": "Melacak perubahan kapasitas."}
    ],
    keywords: [
      ["ApplicationStart", "ApplicationStart", "Hook di host"],
      ["stdout/stderr", "stdout/stderr", "Keluaran skrip"]
    ],
    tip: {"en": "Follow the deployment ID to the instance.", "id": "Telusuri ID deployment ke instance."}
  },
  {
    id: "dva-d4-08",
    domain: 4,
    task: "4.1",
    source: "https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/troubleshooting.html",
    q: {"en": "A CloudFormation stack update rolls back. The Events tab shows several resource updates marked as cancelled and one failure with a service error. The developer wants to identify the resource that triggered rollback and the underlying error. Which information should the developer examine first?", "id": "Update stack CloudFormation mengalami rollback. Tab Events menunjukkan beberapa update resource dibatalkan dan satu kegagalan dengan error layanan. Developer ingin menemukan resource pemicu rollback beserta error dasarnya. Informasi mana yang perlu diperiksa lebih dulu?"},
    options: [
      {"en": "The final stack rollback completion timestamp", "id": "Waktu selesai rollback stack"},
      {"en": "The cancellation reasons for dependent resources", "id": "Alasan pembatalan resource dependen"},
      {"en": "The last successful stack output values", "id": "Nilai output stack sukses terakhir"},
      {"en": "The earliest failed event status reason", "id": "Alasan status event gagal paling awal"}
    ],
    answer: 3,
    why: {"en": "Trace the update events to the failed resource and read its status reason before examining cleanup.", "id": "Telusuri event update ke resource gagal dan baca alasan statusnya sebelum memeriksa pembersihan."},
    wrong: [
      {"en": "Only reports completion.", "id": "Hanya melaporkan selesai."},
      {"en": "These follow the initial failure.", "id": "Ini mengikuti kegagalan awal."},
      {"en": "Outputs describe the prior state.", "id": "Output menggambarkan keadaan lama."},
      {"en": "", "id": ""}
    ],
    keywords: [
      ["cancelled", "dibatalkan", "Efek lanjutan"],
      ["service error", "error layanan", "Penyebab awal"]
    ],
    tip: {"en": "Distinguish failure from cancellation.", "id": "Bedakan kegagalan dari pembatalan."}
  },
  {
    id: "dva-d4-09",
    domain: 4,
    task: "4.2",
    source: "https://docs.aws.amazon.com/xray/latest/devguide/xray-concepts.html",
    q: {"en": "An order API uses X-Ray. Engineers must filter traces by an opaque order ID and a service tier. They also want to attach a small sanitized nested JSON object for debugging that needs no indexing. How should the fields be stored, respectively?", "id": "API pesanan memakai X-Ray. Engineer harus menyaring trace menurut ID pesanan anonim dan tingkat layanan. Mereka juga ingin melampirkan objek JSON kecil bertingkat yang sudah dibersihkan untuk debug tanpa indeks. Bagaimana menyimpan kedua kelompok field secara berurutan?"},
    options: [
      {"en": "Annotations, then metadata", "id": "Anotasi lalu metadata"},
      {"en": "Metadata, then annotations", "id": "Metadata lalu anotasi"},
      {"en": "Metadata for both groups", "id": "Metadata untuk keduanya"},
      {"en": "Annotations for both groups", "id": "Anotasi untuk keduanya"}
    ],
    answer: 0,
    why: {"en": "Annotations index scalar values. Metadata can hold nested objects without indexing.", "id": "Anotasi mengindeks nilai skalar. Metadata bisa memuat objek bertingkat tanpa indeks."},
    wrong: [
      {"en": "", "id": ""},
      {"en": "The searchable fields lose indexing.", "id": "Field pencarian tidak diindeks."},
      {"en": "Neither is indexed.", "id": "Keduanya tidak diindeks."},
      {"en": "Nested objects are unsuitable.", "id": "Objek bertingkat tidak cocok."}
    ],
    keywords: [
      ["filter traces", "menyaring trace", "Field berindeks"],
      ["nested JSON", "JSON kecil bertingkat", "Data tambahan"]
    ],
    tip: {"en": "Index only searchable values.", "id": "Indeks nilai yang dicari saja."}
  },
  {
    id: "dva-d4-10",
    domain: 4,
    task: "4.2",
    source: "https://docs.aws.amazon.com/xray/latest/devguide/xray-sdk-migration.html",
    q: {"en": "A developer is starting a brand-new set of distributed microservices on AWS (Lambda + ECS) and wants to instrument traces and metrics using the vendor-neutral open standard currently recommended by AWS for new instrumentation, while still exporting traces to AWS X-Ray and metrics to Amazon CloudWatch. What should they use?", "id": "Seorang developer memulai serangkaian microservice terdistribusi baru di AWS (Lambda + ECS) dan ingin menginstrumentasi traces dan metrik memakai standar terbuka vendor-neutral yang saat ini direkomendasikan AWS untuk instrumentasi baru, sambil tetap mengirim trace ke AWS X-Ray dan metrik ke Amazon CloudWatch. Apa yang harus mereka gunakan?"},
    options: [
      {"en": "CloudWatch agent with StatsD", "id": "Agen CloudWatch dengan StatsD"},
      {"en": "OpenTelemetry with an ADOT collector", "id": "OpenTelemetry dengan kolektor ADOT"},
      {"en": "X-Ray SDK and CloudWatch PutMetricData", "id": "SDK X-Ray dan PutMetricData CloudWatch"},
      {"en": "Embedded metrics and JSON access logs", "id": "Metrik tertanam dan log akses JSON"}
    ],
    answer: 1,
    why: {"en": "OpenTelemetry provides common APIs for metrics and traces. Configure exporters for CloudWatch and X-Ray.", "id": "OpenTelemetry memberi API umum metrik dan trace. Atur eksportir ke CloudWatch dan X-Ray."},
    wrong: [
      {"en": "StatsD carries metrics.", "id": "StatsD membawa metrik."},
      {"en": "", "id": ""},
      {"en": "Both tie code to AWS interfaces.", "id": "Keduanya mengikat kode ke antarmuka AWS."},
      {"en": "These omit distributed spans.", "id": "Tidak membentuk span terdistribusi."}
    ],
    keywords: [
      ["vendor-neutral", "vendor-neutral", "Standar terbuka"],
      ["traces and metrics", "traces dan metrik", "Dua sinyal"]
    ],
    tip: {"en": "Choose portable instrumentation.", "id": "Pilih instrumentasi portabel."}
  },
  {
    id: "dva-d4-11",
    domain: 4,
    task: "4.2",
    source: "https://docs.aws.amazon.com/xray/latest/devguide/xray-console-sampling.html",
    q: {"en": "A high-volume API on Amazon ECS traces 100% of incoming requests with AWS X-Ray, causing unexpectedly high X-Ray ingestion costs. Engineers want to capture 1 trace per second plus 5% of remaining traffic on normal routes, while still tracing 100% of requests to /checkout. How should they configure X-Ray?", "id": "API bervolume tinggi di Amazon ECS melacak 100% request masuk dengan AWS X-Ray sehingga biaya X-Ray membengkak tak terduga. Engineer ingin merekam 1 trace per detik plus 5% sisa trafik pada route normal, sementara tetap melacak 100% request ke /checkout. Bagaimana mereka harus mengonfigurasi X-Ray?"},
    options: [
      {"en": "Apply a single 5% rule with a reservoir of one", "id": "Pakai satu aturan 5% dengan reservoir satu"},
      {"en": "Match all paths before a full checkout rule", "id": "Cocokkan semua jalur sebelum aturan checkout penuh"},
      {"en": "Match checkout at 100% before the default rule", "id": "Cocokkan checkout 100% sebelum aturan bawaan"},
      {"en": "Set a larger reservoir globally with a 5% rate", "id": "Perbesar reservoir global dengan laju 5%"}
    ],
    answer: 2,
    why: {"en": "The first matching rule wins. Use a full fixed rate for checkout and a default reservoir of one per second plus 5% sampling beyond it.", "id": "Aturan pertama yang cocok berlaku. Gunakan laju penuh untuk checkout dan reservoir bawaan satu per detik ditambah sampel 5% sisanya."},
    wrong: [
      {"en": "Checkout is sampled too.", "id": "Checkout ikut disampel."},
      {"en": "The catch-all wins.", "id": "Aturan umum menang dulu."},
      {"en": "", "id": ""},
      {"en": "No route gets guaranteed selection.", "id": "Tidak ada jalur yang selalu dipilih."}
    ],
    keywords: [
      ["/checkout", "/checkout", "Pengecualian"],
      ["remaining", "sisa", "Laju setelah reservoir"]
    ],
    tip: {"en": "Evaluate specific paths first.", "id": "Evaluasi jalur spesifik lebih dulu."}
  },
  {
    id: "dva-d4-12",
    domain: 4,
    task: "4.2",
    source: "https://docs.aws.amazon.com/AmazonCloudWatch/latest/APIReference/API_MetricDatum.html",
    q: {"en": "A financial trading service needs to emit a custom latency metric every 1 second so operations can detect micro-bursts and trigger alarms within seconds instead of waiting for standard 1-minute metric intervals. How should the developer publish this metric to CloudWatch?", "id": "Layanan trading keuangan perlu mengirim custom metric latensi setiap 1 detik agar tim operasi bisa mendeteksi lonjakan singkat dan memicu alarm dalam hitungan detik alih-alih menunggu interval standar 1 menit. Bagaimana developer harus mengirim metrik ini ke CloudWatch?"},
    options: [
      {"en": "Publish minute averages with StorageResolution 1", "id": "Kirim rata-rata per menit dengan StorageResolution 1"},
      {"en": "Send individual samples with StorageResolution 60", "id": "Kirim tiap sampel dengan StorageResolution 60"},
      {"en": "Send minute totals as a standard metric", "id": "Kirim total menit sebagai metrik standar"},
      {"en": "Send each sample with StorageResolution 1", "id": "Kirim tiap sampel dengan StorageResolution 1"}
    ],
    answer: 3,
    why: {"en": "StorageResolution 1 preserves second-level data. Pair it with a high-resolution alarm.", "id": "StorageResolution 1 menjaga detail per detik. Pasangkan dengan alarm resolusi tinggi."},
    wrong: [
      {"en": "Averages hide brief spikes.", "id": "Rata-rata menutupi lonjakan."},
      {"en": "Storage remains minute-level.", "id": "Penyimpanan tetap per menit."},
      {"en": "Totals lose timing detail.", "id": "Total kehilangan detail waktu."},
      {"en": "", "id": ""}
    ],
    keywords: [
      ["every 1 second", "setiap 1 detik", "Resolusi tinggi"],
      ["micro-bursts", "lonjakan singkat", "Jangan hilangkan detail"]
    ],
    tip: {"en": "Publication frequency differs from storage resolution.", "id": "Frekuensi kirim berbeda dari resolusi simpan."}
  },
  {
    id: "dva-d4-13",
    domain: 4,
    task: "4.2",
    source: "https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/MonitoringLogData.html",
    q: {"en": "A legacy Java service writes unstructured plain-text lines containing \"PAYMENT_DECLINED\" to a CloudWatch Log Group and cannot be modified immediately. The team wants to track the rate of \"PAYMENT_DECLINED\" occurrences on a dashboard and send an alert email whenever more than 20 occur in 5 minutes. What is the FASTEST no-code-change solution?", "id": "Layanan Java legacy menulis baris teks polos berisi \"PAYMENT_DECLINED\" ke CloudWatch Log Group dan belum bisa diubah kodenya sekarang. Tim ingin memantau laju kemunculan \"PAYMENT_DECLINED\" di dashboard dan mengirim email alert jika terjadi lebih dari 20 kali dalam 5 menit. Apa solusi TERCEPAT tanpa ubah kode?"},
    options: [
      {"en": "Use a metric filter and an alarm with SNS", "id": "Pakai filter metrik dan alarm dengan SNS"},
      {"en": "Run a Logs Insights query on a dashboard", "id": "Jalankan kueri Logs Insights di dashboard"},
      {"en": "Monitor the log group’s incoming event count", "id": "Pantau jumlah event masuk log group"},
      {"en": "Use Live Tail with a matching filter", "id": "Pakai Live Tail dengan filter sesuai"}
    ],
    answer: 0,
    why: {"en": "A metric filter emits one per match. Alarm on the five-minute sum and notify a subscribed SNS email endpoint.", "id": "Filter metrik memberi satu per kecocokan. Pasang alarm jumlah lima menit dan beri tahu pelanggan email SNS."},
    wrong: [
      {"en": "", "id": ""},
      {"en": "A dashboard alone sends no alert.", "id": "Dashboard saja tidak memberi peringatan."},
      {"en": "This counts unrelated messages.", "id": "Pesan lain ikut dihitung."},
      {"en": "Live viewing lacks threshold alarms.", "id": "Tampilan langsung tidak memberi alarm ambang."}
    ],
    keywords: [
      ["cannot be modified", "belum bisa diubah", "Pakai log lama"],
      ["more than 20", "lebih dari 20", "Alarm jumlah"]
    ],
    tip: {"en": "Convert matches into a metric.", "id": "Ubah kecocokan jadi metrik."}
  },
  {
    id: "dva-d4-14",
    domain: 4,
    task: "4.1",
    source: "https://docs.aws.amazon.com/lambda/latest/dg/services-xray.html",
    q: {"en": "A Lambda function has active tracing enabled. Requests are sampled, but diagnostic logs show an access denial when the function sends segments to X-Ray. Which permissions should a developer check on the function’s execution role to restore trace delivery?", "id": "Fungsi Lambda mengaktifkan tracing aktif. Permintaan sudah disampel, tetapi log diagnostik menunjukkan akses ditolak saat fungsi mengirim segmen ke X-Ray. Izin mana yang harus diperiksa pada role eksekusi fungsi untuk memulihkan pengiriman trace?"},
    options: [
      {"en": "xray:GetSamplingRules and xray:GetSamplingTargets", "id": "xray:GetSamplingRules dan xray:GetSamplingTargets"},
      {"en": "xray:PutTraceSegments and xray:PutTelemetryRecords", "id": "xray:PutTraceSegments dan xray:PutTelemetryRecords"},
      {"en": "xray:BatchGetTraces and xray:GetTraceSummaries", "id": "xray:BatchGetTraces dan xray:GetTraceSummaries"},
      {"en": "logs:CreateLogStream and logs:PutLogEvents", "id": "logs:CreateLogStream dan logs:PutLogEvents"}
    ],
    answer: 1,
    why: {"en": "The execution role needs X-Ray write permissions for trace segments and telemetry.", "id": "Role eksekusi perlu izin tulis X-Ray untuk segmen trace dan telemetri."},
    wrong: [
      {"en": "Reads sampling decisions.", "id": "Membaca pengaturan sampel."},
      {"en": "", "id": ""},
      {"en": "Retrieves stored traces.", "id": "Mengambil trace tersimpan."},
      {"en": "Writes CloudWatch logs.", "id": "Menulis log CloudWatch."}
    ],
    keywords: [
      ["access denial", "akses ditolak", "Izin IAM"],
      ["sends segments", "mengirim segmen", "Operasi tulis"]
    ],
    tip: {"en": "Check the producer’s permissions.", "id": "Cek izin pengirim."}
  },
  {
    id: "dva-d4-15",
    domain: 4,
    task: "4.2",
    source: "https://docs.aws.amazon.com/prescriptive-guidance/latest/ha-resiliency-amazon-eks-apps/probes-checks.html",
    q: {"en": "An Amazon EKS service routes requests to new pods before their pricing cache is populated. A running pod can also temporarily lose its database connection. Traffic must pause for that pod during either condition and resume on recovery without restarting the container. Which check fits?", "id": "Layanan Amazon EKS mengirim permintaan ke pod baru sebelum cache harga terisi. Pod aktif juga bisa sementara kehilangan koneksi database. Trafik ke pod itu harus berhenti selama salah satu kondisi lalu berlanjut saat pulih tanpa restart kontainer. Pemeriksaan mana yang sesuai?"},
    options: [
      {"en": "A startup probe", "id": "Startup probe"},
      {"en": "A liveness probe", "id": "Liveness probe"},
      {"en": "A readiness probe", "id": "Readiness probe"},
      {"en": "A node health check", "id": "Cek kesehatan node"}
    ],
    answer: 2,
    why: {"en": "Readiness failure removes a pod from ready service endpoints until recovery.", "id": "Kegagalan readiness mengeluarkan pod dari endpoint layanan siap pakai hingga pulih."},
    wrong: [
      {"en": "Stops checking after startup succeeds.", "id": "Berhenti setelah startup sukses."},
      {"en": "Repeated failures restart the container.", "id": "Kegagalan berulang memicu restart."},
      {"en": "", "id": ""},
      {"en": "The node may remain healthy.", "id": "Node bisa tetap sehat."}
    ],
    keywords: [
      ["Traffic must pause", "Trafik ke pod itu harus berhenti", "Keluarkan dari tujuan"],
      ["without restarting", "tanpa restart", "Proses tetap hidup"]
    ],
    tip: {"en": "Separate readiness from process health.", "id": "Bedakan kesiapan dan kesehatan proses."}
  },
  {
    id: "dva-d4-16",
    domain: 4,
    task: "4.2",
    source: "https://docs.aws.amazon.com/lambda/latest/dg/monitoring-cloudwatchlogs-logformat.html",
    q: {"en": "A Python Lambda function uses the standard logging library. Engineers need application messages in CloudWatch Logs with separate timestamp, level and request ID fields. They want to avoid writing a formatter or parsing text after ingestion. Which function setting meets this requirement?", "id": "Fungsi Lambda Python memakai pustaka logging standar. Engineer perlu pesan aplikasi di CloudWatch Logs dengan field waktu, level dan ID permintaan terpisah. Mereka ingin menghindari formatter kustom atau parsing teks setelah log masuk. Pengaturan fungsi mana yang tepat?"},
    options: [
      {"en": "Set the application log level to INFO", "id": "Atur level log aplikasi ke INFO"},
      {"en": "Select a dedicated log group", "id": "Pilih log group khusus"},
      {"en": "Enable active tracing on the function", "id": "Aktifkan tracing pada fungsi"},
      {"en": "Select JSON as the function log format", "id": "Pilih JSON sebagai format log fungsi"}
    ],
    answer: 3,
    why: {"en": "Lambda can emit structured JSON application logs from supported Python logging calls with request context.", "id": "Lambda bisa mengeluarkan log aplikasi JSON terstruktur dari panggilan logging Python yang didukung beserta konteks permintaan."},
    wrong: [
      {"en": "Filters severity only.", "id": "Hanya menyaring tingkat keparahan."},
      {"en": "Changes the destination.", "id": "Mengubah tujuan."},
      {"en": "Produces traces, not log fields.", "id": "Menghasilkan trace terpisah."},
      {"en": "", "id": ""}
    ],
    keywords: [
      ["standard logging", "logging standar", "Runtime didukung"],
      ["separate", "terpisah", "Field terstruktur"]
    ],
    tip: {"en": "Choose a format before filtering severity.", "id": "Pilih format sebelum menyaring tingkat keparahan."}
  },
  {
    id: "dva-d4-17",
    domain: 4,
    task: "4.3",
    source: "https://docs.aws.amazon.com/sns/latest/dg/sns-message-filtering.html",
    q: {"en": "An Amazon SNS topic receives 50,000 order events per minute of many types (\"created\", \"shipped\", \"cancelled\", \"refunded\"). A subscribed Lambda function only needs to process \"refunded\" events (2% of traffic), yet currently it is invoked 50,000 times/minute and discards 98% inside code, inflating Lambda costs. What is the BEST optimization?", "id": "Sebuah topik Amazon SNS menerima 50.000 event pesanan per menit dari berbagai tipe (\"created\", \"shipped\", \"cancelled\", \"refunded\"). Fungsi Lambda berlangganan hanya perlu memproses event \"refunded\" (2% trafik), namun saat ini tetap dipanggil 50.000 kali/menit dan membuang 98% di dalam kode sehingga biaya Lambda membengkak. Apa optimasi TERBAIK?"},
    options: [
      {"en": "Apply a filter policy to the subscription", "id": "Terapkan kebijakan filter pada langganan"},
      {"en": "Reduce reserved concurrency on the function", "id": "Turunkan reserved concurrency fungsi"},
      {"en": "Shorten the function timeout for other events", "id": "Persingkat timeout fungsi untuk event lain"},
      {"en": "Apply a redrive policy to the subscription", "id": "Terapkan redrive policy pada langganan"}
    ],
    answer: 0,
    why: {"en": "Set an SNS subscription filter matching the refund type in attributes or the JSON body, according to the publisher’s format.", "id": "Atur filter langganan SNS untuk tipe refund di atribut atau isi JSON sesuai format penerbit."},
    wrong: [
      {"en": "", "id": ""},
      {"en": "Throttles wanted events too.", "id": "Event yang dibutuhkan ikut terhambat."},
      {"en": "Calls still occur.", "id": "Panggilan tetap terjadi."},
      {"en": "Handles failed delivery.", "id": "Menangani pengiriman gagal."}
    ],
    keywords: [
      ["only needs", "hanya perlu", "Seleksi pelanggan"],
      ["inside code", "di dalam kode", "Terlambat"]
    ],
    tip: {"en": "Filter before delivery.", "id": "Saring sebelum pengiriman."}
  },
  {
    id: "dva-d4-18",
    domain: 1,
    task: "1.2",
    source: "https://docs.aws.amazon.com/lambda/latest/dg/with-ddb-filtering.html",
    q: {"en": "A Lambda function reads a DynamoDB stream configured with new images. It should process both inserts and updates whenever the new status string equals PRIORITY. The team wants other records discarded before invocation without adding another service. Which configuration meets the requirement?", "id": "Fungsi Lambda membaca stream DynamoDB dengan image baru. Fungsi perlu memproses penambahan dan perubahan jika string status baru bernilai PRIORITY. Tim ingin membuang record lain sebelum invokasi tanpa menambah layanan. Konfigurasi mana yang sesuai?"},
    options: [
      {"en": "Check the new status in the handler", "id": "Periksa status baru dalam handler"},
      {"en": "Filter on NewImage in the event source mapping", "id": "Saring NewImage di event source mapping"},
      {"en": "Filter on OldImage in the event source mapping", "id": "Saring OldImage di event source mapping"},
      {"en": "Reduce the mapping’s batch size to one", "id": "Kurangi ukuran batch mapping menjadi satu"}
    ],
    answer: 1,
    why: {"en": "Use FilterCriteria under the mapping with a pattern on dynamodb.NewImage.status.S. DynamoDB stream filters support the dynamodb key.", "id": "Gunakan FilterCriteria di mapping dengan pola dynamodb.NewImage.status.S. Filter stream DynamoDB mendukung key dynamodb."},
    wrong: [
      {"en": "Invocation already happened.", "id": "Invokasi sudah terjadi."},
      {"en": "", "id": ""},
      {"en": "That represents a previous value.", "id": "Itu nilai sebelumnya."},
      {"en": "Smaller batches still invoke the function.", "id": "Batch kecil tetap memanggil fungsi."}
    ],
    keywords: [
      ["new status", "status baru", "Nilai sesudah perubahan"],
      ["before invocation", "sebelum invokasi", "Filter di mapping"]
    ],
    tip: {"en": "Check which image contains the value.", "id": "Periksa image yang berisi nilainya."}
  },
  {
    id: "dva-d4-19",
    domain: 4,
    task: "4.3",
    source: "https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/controlling-the-cache-key.html",
    q: {"en": "A global product API sits behind Amazon CloudFront and returns localized responses depending on the incoming Accept-Language HTTP header (e.g., en-US, id-ID, ja-JP). Currently, users in Japan occasionally receive cached Indonesian responses. How should the developer fix caching while keeping a high cache hit ratio?", "id": "API produk global berada di belakang Amazon CloudFront dan mengembalikan respons terlokalisasi tergantung header HTTP Accept-Language (mis. en-US, id-ID, ja-JP). Saat ini pengguna di Jepang sesekali menerima respons bahasa Indonesia dari cache. Bagaimana developer memperbaiki caching sambil menjaga cache hit ratio tetap tinggi?"},
    options: [
      {"en": "Forward Accept-Language only through an origin request policy", "id": "Teruskan Accept-Language hanya lewat origin request policy"},
      {"en": "Include every cookie and omit language headers", "id": "Sertakan semua cookie dan abaikan header bahasa"},
      {"en": "Include only Accept-Language in the cache policy headers", "id": "Sertakan hanya Accept-Language di daftar header cache policy"},
      {"en": "Shorten the cache lifetime and keep the current key", "id": "Persingkat umur cache dan pertahankan key saat ini"}
    ],
    answer: 2,
    why: {"en": "Include the locale header in the key. Normalize supported values when possible to limit fragmentation.", "id": "Sertakan header bahasa dalam key. Normalisasi nilai yang didukung bila memungkinkan agar cache tidak terpecah."},
    wrong: [
      {"en": "Cached variants still share a key.", "id": "Varian cache tetap berbagi key."},
      {"en": "Cookies do not identify the requested language.", "id": "Cookie tidak menentukan bahasa permintaan."},
      {"en": "", "id": ""},
      {"en": "Wrong-language hits remain possible.", "id": "Cache salah bahasa masih mungkin."}
    ],
    keywords: [
      ["Accept-Language", "Accept-Language", "Pembeda respons"],
      ["cache hit ratio", "cache hit ratio", "Hindari variasi lain"]
    ],
    tip: {"en": "Cache by response-changing inputs.", "id": "Gunakan input pengubah respons sebagai key."}
  },
  {
    id: "dva-d4-20",
    domain: 4,
    task: "4.3",
    source: "https://docs.aws.amazon.com/apigateway/latest/developerguide/api-gateway-caching.html",
    q: {"en": "An Amazon API Gateway REST API serves mostly read-only product pricing endpoints (GET /prices?currency=USD) that change at most once every 10 minutes. Backend Lambda invocations and DynamoDB reads are high. How can the developer offload repeated identical GET requests directly inside API Gateway?", "id": "Amazon API Gateway REST API melayani endpoint harga produk yang sebagian besar read-only (GET /prices?currency=USD) dan berubah paling cepat sekali setiap 10 menit. Invokasi Lambda backend dan baca DynamoDB sangat tinggi. Bagaimana developer mengurangi beban request GET berulang langsung di dalam API Gateway?"},
    options: [
      {"en": "Cache GET responses by resource path alone", "id": "Cache respons GET berdasarkan jalur saja"},
      {"en": "Cache authorizer results by client token", "id": "Cache hasil authorizer menurut token klien"},
      {"en": "Apply per-client throttling through usage plans", "id": "Batasi laju tiap klien lewat usage plan"},
      {"en": "Cache GET responses by path and query parameter", "id": "Cache respons GET menurut jalur dan parameter query"}
    ],
    answer: 3,
    why: {"en": "Enable stage caching for GET and include the currency parameter in the cache key. Choose a TTL within the freshness budget.", "id": "Aktifkan cache stage untuk GET dan sertakan parameter currency dalam key. Pilih TTL sesuai toleransi data lama."},
    wrong: [
      {"en": "Different currencies collide.", "id": "Mata uang berbeda bercampur."},
      {"en": "Authorization caching skips only identity work.", "id": "Hanya pekerjaan otorisasi yang berkurang."},
      {"en": "Limits requests without reusing responses.", "id": "Membatasi tanpa memakai ulang respons."},
      {"en": "", "id": ""}
    ],
    keywords: [
      ["currency", "currency", "Varian harga"],
      ["inside API Gateway", "di dalam API Gateway", "Cache stage"]
    ],
    tip: {"en": "Preserve currency boundaries.", "id": "Pisahkan mata uang."}
  },
  {
    id: "dva-d4-21",
    domain: 4,
    task: "4.3",
    source: "https://docs.aws.amazon.com/lambda/latest/dg/configuration-memory.html",
    q: {"en": "A serverless Lambda function performs heavy JSON encryption/compression and currently runs at 256 MB memory taking 2,400 ms per invoke. The developer wants to systematically benchmark memory settings (256 MB, 512 MB, 1,024 MB, 2,048 MB) to find the optimal memory size that minimizes latency and total cost. What is the BEST approach?", "id": "Sebuah fungsi Lambda serverless menjalankan enkripsi/kompresi JSON berat dan saat ini berjalan di memori 256 MB dengan waktu 2.400 ms per invokasi. Developer ingin menguji secara sistematis pengaturan memori (256 MB, 512 MB, 1.024 MB, 2.048 MB) untuk menemukan ukuran memori optimal yang meminimalkan latensi sekaligus total biaya. Apa pendekatan TERBAIK?"},
    options: [
      {"en": "Run Lambda Power Tuning on representative inputs", "id": "Jalankan Lambda Power Tuning dengan masukan representatif"},
      {"en": "Choose memory from peak heap usage alone", "id": "Pilih memori dari puncak penggunaan heap saja"},
      {"en": "Compare only the billed duration at each size", "id": "Bandingkan hanya durasi tagihan tiap ukuran"},
      {"en": "Load test Lambda concurrency limits at one size", "id": "Uji batas concurrency Lambda di satu ukuran"}
    ],
    answer: 0,
    why: {"en": "Lambda Power Tuning runs comparable invocations across memory settings and reports cost and duration tradeoffs.", "id": "Lambda Power Tuning menjalankan invokasi sebanding di beberapa alokasi memori dan menunjukkan perbandingan biaya dan durasi."},
    wrong: [
      {"en": "", "id": ""},
      {"en": "Misses changes in CPU speed.", "id": "Mengabaikan perubahan kecepatan CPU."},
      {"en": "Memory affects the rate.", "id": "Memori memengaruhi tarif."},
      {"en": "Memory stays fixed.", "id": "Memori tetap."}
    ],
    keywords: [
      ["systematically benchmark", "menguji secara sistematis", "Uji beberapa konfigurasi"],
      ["total cost", "total biaya", "Bandingkan durasi dan daya"]
    ],
    tip: {"en": "Measure the same payload across sizes.", "id": "Ukur payload yang sama di beberapa ukuran."}
  },
  {
    id: "dva-d4-22",
    domain: 4,
    task: "4.3",
    source: "https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/rds-proxy.html",
    q: {"en": "Hundreds of concurrent AWS Lambda invocations connect to an Amazon RDS PostgreSQL database during flash sales, exhausting max_connections on RDS and causing connection timeout errors. What AWS-native service should the developer place between Lambda and RDS to pool and multiplex connections with minimal code changes?", "id": "Ratusan invokasi AWS Lambda bersamaan terhubung ke database Amazon RDS PostgreSQL saat flash sale, menghabiskan max_connections pada RDS dan menyebabkan error connection timeout. Layanan native AWS mana yang harus dipasang developer di antara Lambda dan RDS untuk melakukan connection pooling dan multiplexing dengan perubahan kode minimal?"},
    options: [
      {"en": "RDS read replica", "id": "Replika baca RDS"},
      {"en": "Amazon RDS Proxy", "id": "Amazon RDS Proxy"},
      {"en": "RDS Multi-AZ deployment", "id": "Deployment RDS Multi-AZ"},
      {"en": "Amazon ElastiCache", "id": "Amazon ElastiCache"}
    ],
    answer: 1,
    why: {"en": "RDS Proxy pools database connections across clients and reuses available sessions when safe.", "id": "RDS Proxy mengelola pool koneksi database lintas klien dan memakai ulang sesi jika aman."},
    wrong: [
      {"en": "Distributes reads without pooling.", "id": "Membagi baca tanpa pool."},
      {"en": "", "id": ""},
      {"en": "Targets availability.", "id": "Berfokus pada ketersediaan."},
      {"en": "Requires application caching logic.", "id": "Perlu logika cache aplikasi."}
    ],
    keywords: [
      ["max_connections", "max_connections", "Koneksi habis"],
      ["multiplex", "multiplex", "Gunakan ulang koneksi"]
    ],
    tip: {"en": "Look for a managed database intermediary.", "id": "Cari perantara database terkelola."}
  },
  {
    id: "dva-d4-23",
    domain: 4,
    task: "4.3",
    source: "https://docs.aws.amazon.com/lambda/latest/dg/monitoring-cloudwatchlogs-view.html",
    q: {"en": "A developer suspects that intermittent p99 latency spikes on a Python Lambda function using standard plain-text logging are caused by cold starts rather than slow business logic. How can the developer verify cold start frequency and p99 execution time directly from existing Lambda CloudWatch Logs?", "id": "Seorang developer mencurigai lonjakan latensi p99 sesekali pada fungsi Lambda Python yang memakai log teks standar disebabkan oleh cold starts, bukan logika bisnis yang lambat. Bagaimana developer memverifikasi frekuensi cold start dan waktu eksekusi p99 langsung dari CloudWatch Logs Lambda yang sudah ada?"},
    options: [
      {"en": "Count START lines by function version", "id": "Hitung baris START per versi fungsi"},
      {"en": "Compare maximum memory with configured memory", "id": "Bandingkan memori puncak dan alokasi"},
      {"en": "Query REPORT Init Duration and execution percentiles", "id": "Kueri Init Duration REPORT dan persentil eksekusi"},
      {"en": "Group timeout messages by execution environment", "id": "Kelompokkan pesan timeout menurut environment eksekusi"}
    ],
    answer: 2,
    why: {"en": "In standard text REPORT logs, count lines with Init Duration relative to all reports and calculate the duration percentile in Logs Insights.", "id": "Pada log teks REPORT standar, bandingkan jumlah baris berisi Init Duration dengan semua laporan dan hitung persentil durasi di Logs Insights."},
    wrong: [
      {"en": "Warm calls have START lines too.", "id": "Panggilan warm juga punya START."},
      {"en": "Memory use does not identify initialization.", "id": "Penggunaan memori tidak menandai inisialisasi."},
      {"en": "", "id": ""},
      {"en": "Slow successes disappear.", "id": "Eksekusi sukses lambat terlewat."}
    ],
    keywords: [
      ["cold start", "cold start", "Init Duration"],
      ["existing", "sudah ada", "Gunakan REPORT"]
    ],
    tip: {"en": "Inspect initialization separately from duration.", "id": "Periksa inisialisasi terpisah dari durasi."}
  },
  {
    id: "dva-d4-24",
    domain: 4,
    task: "4.3",
    source: "https://docs.aws.amazon.com/AmazonElastiCache/latest/dg/Strategies.html",
    q: {"en": "A read-heavy web application caches product detail records in Amazon ElastiCache (Redis/Valkey). Most catalog items are rarely viewed, so the team wants ONLY requested items cached (avoiding wasted cache memory on never-read items) while handling cache misses gracefully and limiting stale data with a TTL. Which caching strategy fits BEST?", "id": "Aplikasi web yang didominasi baca meng-cache detail produk di Amazon ElastiCache (Redis/Valkey). Sebagian besar item katalog jarang dilihat, sehingga tim ingin HANYA item yang benar-benar diminta yang masuk cache (menghindari pemborosan memori cache pada item yang tak pernah dibaca) sambil menangani cache miss dengan baik dan membatasi data basi memakai TTL. Strategi caching mana yang PALING cocok?"},
    options: [
      {"en": "Preload the catalog at startup", "id": "Muat katalog saat startup"},
      {"en": "Populate cache on every database write", "id": "Isi cache tiap penulisan database"},
      {"en": "Refresh the entire catalog periodically", "id": "Segarkan seluruh katalog berkala"},
      {"en": "Lazy-load entries with a TTL", "id": "Muat saat dibutuhkan dengan TTL"}
    ],
    answer: 3,
    why: {"en": "Cache-aside reads from the database on a miss and caches the result with a TTL.", "id": "Cache-aside membaca database saat miss dan menyimpan hasil dengan TTL."},
    wrong: [
      {"en": "Caches unrequested products.", "id": "Produk yang tidak diminta ikut masuk."},
      {"en": "Unpopular updates occupy space.", "id": "Update sepi ikut memakai ruang."},
      {"en": "Cold items still use memory.", "id": "Item sepi tetap memakai memori."},
      {"en": "", "id": ""}
    ],
    keywords: [
      ["rarely viewed", "jarang dilihat", "Isi sesuai kebutuhan"],
      ["TTL", "TTL", "Batas umur"]
    ],
    tip: {"en": "Ask what populates an empty entry.", "id": "Cari pemicu pengisian entri kosong."}
  },
  {
    id: "dva-g01",
    domain: 1,
    task: "1.1",
    source: "https://docs.aws.amazon.com/bedrock/latest/userguide/conversation-inference.html",
    q: {"en": "A customer support backend invokes multiple text foundation models on Amazon Bedrock depending on account tier. Developers currently maintain different JSON request and response body parsers for each model provider and want a single consistent API that also supports multi-turn messages, system prompts, and tool definitions. Which Amazon Bedrock Runtime operation should the team adopt?", "id": "Backend layanan pelanggan memanggil beberapa foundation model teks di Amazon Bedrock sesuai paket akun. Developer saat ini memelihara parser body JSON permintaan dan respons yang berbeda untuk tiap penyedia model dan menginginkan satu API konsisten yang juga mendukung pesan multi-giliran, system prompt, serta definisi tool. Operasi Amazon Bedrock Runtime mana yang harus diadopsi tim?"},
    options: [
      {"en": "Converse", "id": "Converse"},
      {"en": "InvokeModel", "id": "InvokeModel"},
      {"en": "CreateModelInvocationJob", "id": "CreateModelInvocationJob"},
      {"en": "ApplyGuardrail", "id": "ApplyGuardrail"}
    ],
    answer: 0,
    why: {"en": "Converse provides a unified message schema across supported Bedrock models, including system instructions and tool use. Use ConverseStream when tokens must stream back.", "id": "Converse menyediakan skema pesan seragam untuk model Bedrock yang didukung, termasuk instruksi sistem dan pemakaian tool. Pakai ConverseStream jika token perlu mengalir bertahap."},
    wrong: [
      {"en": "", "id": ""},
      {"en": "InvokeModel requires provider-specific request and response payload formats.", "id": "InvokeModel membutuhkan format payload permintaan dan respons khusus tiap penyedia."},
      {"en": "CreateModelInvocationJob submits asynchronous batch inference jobs from S3.", "id": "CreateModelInvocationJob menjalankan inferensi batch asinkron dari S3."},
      {"en": "ApplyGuardrail evaluates text against safety rules without invoking a model.", "id": "ApplyGuardrail mengevaluasi teks terhadap aturan keamanan tanpa memanggil model."}
    ],
    keywords: [
      ["different JSON request", "permintaan dan respons yang berbeda", "Skema seragam"],
      ["multi-turn messages", "pesan multi-giliran", "API percakapan"]
    ],
    tip: {"en": "Look for one schema across different model providers.", "id": "Cari satu skema untuk berbagai penyedia model."}
  },
  {
    id: "dva-g02",
    domain: 1,
    task: "1.1",
    source: "https://docs.aws.amazon.com/powertools/python/latest/utilities/idempotency/",
    q: {"en": "A checkout Lambda function charges customer cards through a payment processor behind Amazon API Gateway. Mobile clients frequently retry timed-out POST requests with the same client-generated request key. To prevent duplicate charges while returning the original receipt on retries, what should the developer implement?", "id": "Fungsi Lambda checkout menagih kartu pelanggan lewat pemroses pembayaran di belakang Amazon API Gateway. Klien mobile sering mengulang permintaan POST yang timeout dengan kunci permintaan buatan klien yang sama. Untuk mencegah penagihan ganda sekaligus mengembalikan bukti transaksi asli saat retry, apa yang harus diterapkan developer?"},
    options: [
      {"en": "Shorten the API Gateway integration timeout", "id": "Persingkat timeout integrasi API Gateway"},
      {"en": "Record each key conditionally in DynamoDB", "id": "Catat tiap kunci secara bersyarat di DynamoDB"},
      {"en": "Disable retries in the mobile HTTP client", "id": "Matikan retry pada klien HTTP mobile"},
      {"en": "Cache completed receipts in Lambda memory", "id": "Simpan bukti selesai di memori Lambda"}
    ],
    answer: 1,
    why: {"en": "An idempotency store in DynamoDB (such as Powertools for AWS Lambda idempotency) uses a conditional write to lock the key, skip duplicate side effects, and return the saved result.", "id": "Penyimpanan idempotensi di DynamoDB (seperti utilitas idempotency Powertools for AWS Lambda) memakai tulis bersyarat untuk mengunci kunci, melewati efek ganda, dan mengembalikan hasil tersimpan."},
    wrong: [
      {"en": "Shorter timeouts trigger even more client retries.", "id": "Timeout lebih singkat justru memicu lebih banyak retry klien."},
      {"en": "", "id": ""},
      {"en": "Network drops still occur, and callers may still resend requests.", "id": "Gangguan jaringan tetap terjadi dan pemanggil masih bisa mengirim ulang."},
      {"en": "Lambda memory is local to one environment and lost across instances.", "id": "Memori Lambda lokal pada satu environment dan hilang lintas instance."}
    ],
    keywords: [
      ["same client-generated request key", "kunci permintaan buatan klien yang sama", "Kunci idempotensi"],
      ["original receipt", "bukti transaksi asli", "Simpan hasil"]
    ],
    tip: {"en": "Use shared durable state to guard side effects across retries.", "id": "Pakai state bersama yang tahan lama untuk menjaga efek samping saat retry."}
  },
  {
    id: "dva-g03",
    domain: 1,
    task: "1.1",
    source: "https://docs.aws.amazon.com/bedrock/latest/userguide/kb-how-it-works.html",
    q: {"en": "An internal engineering portal must answer developer questions using Markdown runbooks stored in Amazon S3 and return citations to the source files. The team wants AWS to manage document chunking, embedding generation, vector indexing, retrieval, and grounded response generation with minimal custom glue code. Which Amazon Bedrock capability should the application call?", "id": "Portal engineering internal harus menjawab pertanyaan developer memakai runbook Markdown di Amazon S3 dan menyertakan sitasi ke file sumber. Tim ingin AWS mengelola pemecahan dokumen, pembuatan embedding, pengindeksan vektor, pencarian, dan pembuatan jawaban berlandaskan sumber dengan kode tambahan minimal. Kapabilitas Amazon Bedrock mana yang harus dipanggil aplikasi?"},
    options: [
      {"en": "Amazon Bedrock batch inference jobs", "id": "Job inferensi batch Amazon Bedrock"},
      {"en": "Amazon Bedrock model customization", "id": "Kustomisasi model Amazon Bedrock"},
      {"en": "Amazon Bedrock Knowledge Bases", "id": "Amazon Bedrock Knowledge Bases"},
      {"en": "Amazon Bedrock Prompt Management", "id": "Amazon Bedrock Prompt Management"}
    ],
    answer: 2,
    why: {"en": "Amazon Bedrock Knowledge Bases manages ingestion, chunking, embeddings, and retrieval from S3, and RetrieveAndGenerate returns grounded answers with source citations.", "id": "Amazon Bedrock Knowledge Bases mengelola ingest, chunking, embedding, dan pencarian dari S3, lalu RetrieveAndGenerate memberi jawaban berdasar sumber lengkap dengan sitasi."},
    wrong: [
      {"en": "Batch inference runs offline prompts from S3 without managing a retrieval pipeline.", "id": "Inferensi batch menjalankan prompt offline dari S3 tanpa mengelola pipeline pencarian."},
      {"en": "Fine-tuning changes model weights rather than retrieving live runbook citations.", "id": "Fine-tuning mengubah bobot model, bukan mengambil sitasi runbook terkini."},
      {"en": "", "id": ""},
      {"en": "Prompt Management versions reusable prompt templates without indexing documents.", "id": "Prompt Management mengelola versi template prompt tanpa mengindeks dokumen."}
    ],
    keywords: [
      ["citations to the source files", "sitasi ke file sumber", "RAG terkelola"],
      ["document chunking", "pemecahan dokumen", "Pipeline ingest otomatis"]
    ],
    tip: {"en": "Choose managed RAG when you need ingestion, vectors, and citations together.", "id": "Pilih RAG terkelola saat butuh ingest, vektor, dan sitasi sekaligus."}
  },
  {
    id: "dva-g04",
    domain: 1,
    task: "1.1",
    source: "https://kiro.dev/docs/steering/",
    q: {"en": "A backend team uses Kiro across several microservices. Developers keep repeating the same repository rules in every chat session—such as approved logging libraries, error-handling conventions, and API naming patterns. The team wants Kiro to apply these project standards automatically in every session without manual re-prompting. Which Kiro capability should the team configure?", "id": "Tim backend memakai Kiro di beberapa microservice. Developer terus mengulang aturan repositori yang sama di tiap sesi chat—seperti pustaka logging resmi, konvensi penanganan error, dan pola penamaan API. Tim ingin Kiro menerapkan standar proyek ini otomatis di tiap sesi tanpa mengetik ulang prompt. Kapabilitas Kiro mana yang harus dikonfigurasi tim?"},
    options: [
      {"en": "A requirements-first feature spec", "id": "Feature spec berbasis persyaratan"},
      {"en": "An event-driven agent hook", "id": "Agent hook berbasis event"},
      {"en": "Inline editor code completion", "id": "Pelengkapan kode inline di editor"},
      {"en": "Workspace steering markdown files", "id": "File markdown steering workspace"}
    ],
    answer: 3,
    why: {"en": "Workspace steering files store persistent project guidelines in Markdown so Kiro consistently follows team libraries, patterns, and conventions across sessions.", "id": "File steering workspace menyimpan panduan proyek persisten dalam Markdown agar Kiro konsisten mengikuti pustaka, pola, dan konvensi tim di setiap sesi."},
    wrong: [
      {"en": "Specs plan requirements, design, and tasks for a specific feature.", "id": "Spec merencanakan persyaratan, desain, dan tugas untuk satu fitur tertentu."},
      {"en": "Hooks trigger automated agent actions on events such as file creation or save.", "id": "Hook memicu aksi agen otomatis saat event seperti pembuatan atau penyimpanan file."},
      {"en": "Inline completion suggests nearby lines while typing without storing shared repo rules.", "id": "Pelengkapan inline menyarankan baris sekitar saat mengetik tanpa menyimpan aturan repo bersama."},
      {"en": "", "id": ""}
    ],
    keywords: [
      ["repeating the same repository rules", "mengulang aturan repositori yang sama", "Panduan persisten"],
      ["every session", "tiap sesi", "Konteks bersama"]
    ],
    tip: {"en": "Match persistent repo guidelines to steering, feature plans to specs, and triggers to hooks.", "id": "Cocokkan panduan repo persisten ke steering, rencana fitur ke spec, dan pemicu ke hook."}
  },
  {
    id: "dva-g05",
    domain: 1,
    task: "1.1",
    source: "https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Programming.LowLevelAPI.html",
    q: {"en": "A Node.js Lambda function calls the low-level AWS SDK v3 DynamoDBClient PutItem operation with a plain JavaScript object like { orderId: \"A1\", total: 42 }, and the request fails with a serialization error. The team wants to keep using standard JavaScript objects cleanly without manually writing type descriptors such as { S: \"A1\" } and { N: \"42\" }. What should the developer use?", "id": "Fungsi Lambda Node.js memanggil operasi PutItem tingkat rendah DynamoDBClient di AWS SDK v3 dengan objek JavaScript biasa seperti { orderId: \"A1\", total: 42 }, lalu permintaan gagal dengan error serialisasi. Tim ingin tetap memakai objek JavaScript standar secara rapi tanpa menulis deskriptor tipe manual seperti { S: \"A1\" } dan { N: \"42\" }. Apa yang harus digunakan developer?"},
    options: [
      {"en": "The DynamoDB Document Client marshalling layer", "id": "Lapisan marshalling DynamoDB Document Client"},
      {"en": "Base64 encoding on the entire item payload", "id": "Pengodean Base64 pada seluruh payload item"},
      {"en": "A DynamoDB Stream with NEW_IMAGE view type", "id": "DynamoDB Stream dengan tipe tampilan NEW_IMAGE"},
      {"en": "A JSON Schema model on Amazon API Gateway", "id": "Model JSON Schema pada Amazon API Gateway"}
    ],
    answer: 0,
    why: {"en": "The low-level DynamoDB API expects AttributeValue type descriptors ({ S, N, M }). DynamoDBDocumentClient (or SDK marshall/unmarshall utilities) converts native JavaScript objects to and from DynamoDB JSON automatically.", "id": "API tingkat rendah DynamoDB mengharapkan deskriptor tipe AttributeValue ({ S, N, M }). DynamoDBDocumentClient (atau utilitas marshall/unmarshall SDK) mengonversi objek JavaScript native ke dan dari JSON DynamoDB secara otomatis."},
    wrong: [
      {"en": "", "id": ""},
      {"en": "Base64 turns the whole object into one binary blob instead of typed DynamoDB attributes.", "id": "Base64 mengubah seluruh objek menjadi satu biner, bukan atribut DynamoDB bertipe."},
      {"en": "Streams emit change records after items are written and do not format requests.", "id": "Stream memancarkan catatan perubahan setelah tulis dan tidak memformat permintaan."},
      {"en": "API Gateway models validate HTTP input rather than producing DynamoDB AttributeValue syntax.", "id": "Model API Gateway memvalidasi input HTTP, bukan menghasilkan sintaks AttributeValue DynamoDB."}
    ],
    keywords: [
      ["low-level AWS SDK", "tingkat rendah", "Format AttributeValue"],
      ["type descriptors", "deskriptor tipe", "Konversi otomatis"]
    ],
    tip: {"en": "Low-level DynamoDB APIs need typed descriptors; use DocumentClient or marshall helpers for native JSON.", "id": "API tingkat rendah DynamoDB butuh deskriptor tipe; pakai DocumentClient atau helper marshall untuk JSON biasa."}
  },
  {
    id: "dva-g06",
    domain: 2,
    task: "2.1",
    source: "https://docs.aws.amazon.com/AmazonS3/latest/userguide/using-presigned-url.html",
    q: {"en": "A legal portal stores confidential client PDFs in a private Amazon S3 bucket. Unauthenticated external partners occasionally need 15-minute download access to one specific PDF without opening the bucket publicly, creating IAM users, or proxying large files through backend servers. Which mechanism meets these requirements?", "id": "Portal hukum menyimpan PDF klien rahasia di bucket Amazon S3 privat. Mitra eksternal tanpa akun kadang membutuhkan akses unduh 15 menit ke satu PDF tertentu tanpa membuka bucket ke publik, membuat IAM user, atau mengalirkan file besar lewat server backend. Mekanisme mana yang memenuhi syarat ini?"},
    options: [
      {"en": "A temporary S3 bucket policy allow rule", "id": "Aturan allow sementara di bucket policy S3"},
      {"en": "An Amazon S3 presigned GET URL", "id": "Presigned GET URL Amazon S3"},
      {"en": "An Amazon Cognito identity pool role", "id": "Role Amazon Cognito identity pool"},
      {"en": "An S3 access point for each partner", "id": "S3 access point untuk tiap mitra"}
    ],
    answer: 1,
    why: {"en": "A backend with s3:GetObject permission signs a time-limited S3 presigned URL for that single object key. Anyone holding the link can download directly from S3 until expiration without bucket policy changes.", "id": "Backend berizin s3:GetObject menandatangani S3 presigned URL berbatas waktu untuk satu key objek itu. Pemegang tautan bisa mengunduh langsung dari S3 sampai kedaluwarsa tanpa mengubah bucket policy."},
    wrong: [
      {"en": "Bucket policies do not automatically expire per-request links and risk broad exposure.", "id": "Bucket policy tidak otomatis kedaluwarsa per tautan dan berisiko membuka akses terlalu luas."},
      {"en": "", "id": ""},
      {"en": "Identity pools issue temporary AWS credentials for SDK calls rather than a single 15-minute browser download link.", "id": "Identity pool menerbitkan kredensial AWS sementara untuk SDK, bukan satu tautan unduh 15 menit."},
      {"en": "Access points still require IAM authorization for each caller.", "id": "Access point tetap membutuhkan otorisasi IAM bagi tiap pemanggil."}
    ],
    keywords: [
      ["15-minute download", "akses unduh 15 menit", "Akses berbatas waktu"],
      ["one specific PDF", "satu PDF tertentu", "Satu objek privat"]
    ],
    tip: {"en": "Grant direct time-limited object access without changing bucket policies.", "id": "Beri akses objek langsung berbatas waktu tanpa mengubah bucket policy."}
  },
  {
    id: "dva-g07",
    domain: 2,
    task: "2.3",
    source: "https://docs.aws.amazon.com/bedrock/latest/userguide/security_iam_id-based-policy-examples.html",
    q: {"en": "A developer is integrating a Lambda function with Amazon Bedrock to summarize support tickets. Security policy requires least privilege so the execution role can invoke only one approved foundation model in us-east-1 and cannot call other models or manage Bedrock control-plane resources. How should the IAM policy be scoped?", "id": "Developer mengintegrasikan fungsi Lambda dengan Amazon Bedrock untuk meringkas tiket dukungan. Kebijakan keamanan mewajibkan least privilege agar execution role hanya bisa memanggil satu foundation model yang disetujui di us-east-1 dan tidak bisa memanggil model lain atau mengelola resource control plane Bedrock. Bagaimana kebijakan IAM harus dibatasi?"},
    options: [
      {"en": "Allow bedrock:* on the function ARN", "id": "Izinkan bedrock:* pada ARN fungsi"},
      {"en": "Allow bedrock:InvokeModel on Resource *", "id": "Izinkan bedrock:InvokeModel pada Resource *"},
      {"en": "Allow bedrock:InvokeModel on that model ARN", "id": "Izinkan bedrock:InvokeModel pada ARN model itu"},
      {"en": "Attach AmazonBedrockFullAccess to the role", "id": "Pasang AmazonBedrockFullAccess ke role"}
    ],
    answer: 2,
    why: {"en": "Scoping bedrock:InvokeModel (or bedrock:InvokeModelWithResponseStream if streaming) to the specific foundation model or inference profile ARN enforces least privilege and blocks control-plane or unapproved model calls.", "id": "Membatasi bedrock:InvokeModel (atau InvokeModelWithResponseStream jika streaming) ke ARN foundation model atau inference profile tertentu menegakkan least privilege serta memblokir control plane dan model lain."},
    wrong: [
      {"en": "Wildcard actions grant control-plane operations, and the target resource is the model, not the Lambda ARN.", "id": "Aksi wildcard memberi izin control plane, dan resource target adalah model bukan ARN Lambda."},
      {"en": "Resource * allows invoking every model in the Region.", "id": "Resource * mengizinkan pemanggilan semua model di Region tersebut."},
      {"en": "", "id": ""},
      {"en": "Full access permits administrative and unrelated model actions.", "id": "Akses penuh mengizinkan tindakan administratif dan model yang tidak terkait."}
    ],
    keywords: [
      ["only one approved foundation model", "hanya bisa memanggil satu foundation model yang disetujui", "Batasi ARN resource"],
      ["least privilege", "least privilege", "Izin minimal"]
    ],
    tip: {"en": "Restrict both the Bedrock runtime action and the exact model ARN.", "id": "Batasi aksi runtime Bedrock sekaligus ARN model tepatnya."}
  },
  {
    id: "dva-g08",
    domain: 2,
    task: "2.3",
    source: "https://docs.aws.amazon.com/bedrock/latest/userguide/vpc-interface-endpoints.html",
    q: {"en": "A regulated healthcare application runs on Amazon ECS tasks inside isolated private VPC subnets with no internet gateway or NAT gateway. The tasks must send patient-summary prompts to Amazon Bedrock using the Converse API over private AWS networking without traversing the public internet. Which endpoint should the developer provision in the VPC?", "id": "Aplikasi kesehatan teregulasi berjalan di task Amazon ECS dalam subnet VPC privat terisolasi tanpa internet gateway atau NAT gateway. Task harus mengirim prompt ringkasan pasien ke Amazon Bedrock lewat Converse API melalui jaringan privat AWS tanpa melewati internet publik. Endpoint mana yang harus disediakan developer di VPC?"},
    options: [
      {"en": "A gateway endpoint for Amazon Bedrock", "id": "Gateway endpoint untuk Amazon Bedrock"},
      {"en": "An interface endpoint for bedrock control plane", "id": "Interface endpoint untuk control plane bedrock"},
      {"en": "A NAT gateway attached to an internet gateway", "id": "NAT gateway yang terhubung ke internet gateway"},
      {"en": "An interface endpoint for bedrock-runtime", "id": "Interface endpoint untuk bedrock-runtime"}
    ],
    answer: 3,
    why: {"en": "Converse and InvokeModel run on the bedrock-runtime data-plane endpoint. Creating an AWS PrivateLink interface VPC endpoint for com.amazonaws.<region>.bedrock-runtime keeps inference traffic private inside the AWS network.", "id": "Converse dan InvokeModel berjalan pada endpoint data plane bedrock-runtime. Membuat interface VPC endpoint AWS PrivateLink untuk com.amazonaws.<region>.bedrock-runtime menjaga trafik inferensi tetap privat di jaringan AWS."},
    wrong: [
      {"en": "Gateway VPC endpoints exist only for Amazon S3 and Amazon DynamoDB.", "id": "Gateway VPC endpoint hanya tersedia untuk Amazon S3 dan Amazon DynamoDB."},
      {"en": "The bedrock endpoint serves control-plane management APIs rather than runtime inference calls.", "id": "Endpoint bedrock melayani API manajemen control plane, bukan panggilan inferensi runtime."},
      {"en": "A NAT gateway routes traffic across the public internet.", "id": "NAT gateway merutekan trafik melalui internet publik."},
      {"en": "", "id": ""}
    ],
    keywords: [
      ["Converse API", "Converse API", "Data plane inferensi"],
      ["private AWS networking", "jaringan privat AWS", "PrivateLink"]
    ],
    tip: {"en": "Separate the bedrock control plane from the bedrock-runtime inference endpoint.", "id": "Pisahkan control plane bedrock dari endpoint inferensi bedrock-runtime."}
  },
  {
    id: "dva-g09",
    domain: 2,
    task: "2.3",
    source: "https://aws.amazon.com/bedrock/security-compliance/",
    q: {"en": "Before approving an Amazon Bedrock integration for internal contract review, a legal officer asks how AWS handles customer prompts and model responses sent to third-party foundation models hosted in Amazon Bedrock. The officer specifically wants to know whether customer prompts are shared with the model provider to improve base models. What is accurate?", "id": "Sebelum menyetujui integrasi Amazon Bedrock untuk peninjauan kontrak internal, pejabat hukum bertanya bagaimana AWS menangani prompt pelanggan dan respons model yang dikirim ke foundation model pihak ketiga yang di-host di Amazon Bedrock. Pejabat ingin memastikan apakah prompt pelanggan dibagikan ke penyedia model untuk meningkatkan base model. Mana yang akurat?"},
    options: [
      {"en": "Data is not shared with providers or used to train base models", "id": "Data tidak dibagikan ke penyedia atau dipakai melatih base model"},
      {"en": "Data trains base models unless the account enables an opt-out flag", "id": "Data melatih base model kecuali akun mengaktifkan flag opt-out"},
      {"en": "Data stays private only when customers buy Provisioned Throughput", "id": "Data hanya privat jika pelanggan membeli Provisioned Throughput"},
      {"en": "Providers receive anonymized prompts to calibrate shared safety filters", "id": "Penyedia menerima prompt anonim untuk kalibrasi filter keamanan"}
    ],
    answer: 0,
    why: {"en": "In Amazon Bedrock, customer inputs and outputs are not shared with third-party model providers and are not used to improve the base models, regardless of on-demand or provisioned billing.", "id": "Di Amazon Bedrock, input dan output pelanggan tidak dibagikan ke penyedia model pihak ketiga dan tidak digunakan untuk meningkatkan base model, baik pada on-demand maupun provisioned."},
    wrong: [
      {"en": "", "id": ""},
      {"en": "No separate opt-out flag is required to keep Bedrock prompts out of base-model training.", "id": "Tidak diperlukan flag opt-out terpisah agar prompt Bedrock tidak melatih base model."},
      {"en": "On-demand Bedrock invocations receive the same data privacy guarantees.", "id": "Invokasi Bedrock on-demand mendapat jaminan privasi data yang sama."},
      {"en": "Model providers do not receive customer prompts for calibration.", "id": "Penyedia model tidak menerima prompt pelanggan untuk kalibrasi."}
    ],
    keywords: [
      ["third-party foundation models", "foundation model pihak ketiga", "Privasi data Bedrock"],
      ["improve base models", "meningkatkan base model", "Tidak dipakai melatih"]
    ],
    tip: {"en": "Bedrock keeps prompts private by default without sharing them with model providers.", "id": "Bedrock menjaga privasi prompt secara default tanpa membagikannya ke penyedia model."}
  },
  {
    id: "dva-g10",
    domain: 2,
    task: "2.3",
    source: "https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails-denied-topics.html",
    q: {"en": "A retail bank builds an AI customer chat assistant on Amazon Bedrock that switches between two foundation models. Compliance requires blocking any conversation about personalized investment advice or cryptocurrency recommendations consistently across both models, returning a standard refusal message without retraining either model. Which Bedrock Guardrails policy should the developer configure?", "id": "Bank ritel membangun asisten chat AI pelanggan di Amazon Bedrock yang berpindah antara dua foundation model. Kepatuhan mewajibkan pemblokiran semua percakapan tentang saran investasi pribadi atau rekomendasi kripto secara konsisten di kedua model, dengan mengembalikan pesan penolakan standar tanpa melatih ulang model. Kebijakan Bedrock Guardrails mana yang harus dikonfigurasi developer?"},
    options: [
      {"en": "Contextual grounding checks", "id": "Pemeriksaan contextual grounding"},
      {"en": "Denied topics", "id": "Denied topics"},
      {"en": "Word filters for profanity", "id": "Filter kata untuk umpatan"},
      {"en": "Sensitive information filters", "id": "Filter informasi sensitif"}
    ],
    answer: 1,
    why: {"en": "Denied topics let you define undesirable business subjects (such as investment advice or cryptocurrency) with natural-language descriptions and sample phrases, blocking matching prompts or responses across models with a configured message.", "id": "Denied topics memungkinkan definisi subjek bisnis yang dilarang (seperti saran investasi atau kripto) dengan deskripsi dan contoh frasa, lalu memblokir prompt atau respons yang cocok lintas model dengan pesan standar."},
    wrong: [
      {"en": "Contextual grounding checks verify whether responses stick to provided source text.", "id": "Contextual grounding memeriksa apakah jawaban sesuai teks sumber yang diberikan."},
      {"en": "", "id": ""},
      {"en": "Word filters match exact keywords rather than semantic conversation topics.", "id": "Filter kata hanya mencocokkan kata tertentu, bukan topik percakapan semantik."},
      {"en": "Sensitive information filters detect or mask PII and regex patterns rather than business topics.", "id": "Filter informasi sensitif mendeteksi atau menyamarkan PII dan pola regex, bukan topik bisnis."}
    ],
    keywords: [
      ["personalized investment advice", "saran investasi pribadi", "Topik terlarang"],
      ["consistently across both models", "secara konsisten di kedua model", "Guardrail terpusat"]
    ],
    tip: {"en": "Use denied topics for off-limits business subjects rather than static word lists.", "id": "Pakai denied topics untuk subjek bisnis terlarang, bukan sekadar daftar kata statis."}
  },
  {
    id: "dva-g11",
    domain: 2,
    task: "2.3",
    source: "https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails-sensitive-filters.html",
    q: {"en": "A customer support workflow sends user-submitted chat messages to Amazon Bedrock for automated ticket categorization. Users occasionally type credit card numbers or government ID numbers into the message. Security requires automatically replacing those identifiers with anonymized placeholders before the model sees them or in model outputs, while allowing the rest of the message through. What should the developer configure?", "id": "Alur dukungan pelanggan mengirim pesan chat pengguna ke Amazon Bedrock untuk kategorisasi tiket otomatis. Pengguna kadang mengetik nomor kartu kredit atau nomor identitas pemerintah di dalam pesan. Keamanan mewajibkan penggantian otomatis pengenal tersebut dengan placeholder anonim sebelum diproses model atau pada output model, sambil tetap meloloskan sisa pesan. Apa yang harus dikonfigurasi developer?"},
    options: [
      {"en": "Guardrails denied topics set to block mode", "id": "Denied topics Guardrails dalam mode blokir"},
      {"en": "Guardrails content filters set to high strength", "id": "Content filters Guardrails pada kekuatan tinggi"},
      {"en": "Guardrails sensitive information filters set to mask", "id": "Sensitive information filters Guardrails pada mode mask"},
      {"en": "IAM resource tags on the Bedrock execution role", "id": "Tag resource IAM pada execution role Bedrock"}
    ],
    answer: 2,
    why: {"en": "Sensitive information filters in Amazon Bedrock Guardrails detect built-in PII entities and custom regex patterns, and the Mask action replaces detected values with anonymized placeholders while preserving the rest of the text.", "id": "Sensitive information filters di Amazon Bedrock Guardrails mendeteksi entitas PII bawaan dan pola regex kustom, lalu aksi Mask mengganti nilai terdeteksi dengan placeholder anonim tanpa memblokir seluruh pesan."},
    wrong: [
      {"en": "Denied topics block conversations by subject rather than redacting specific identifiers.", "id": "Denied topics memblokir percakapan berdasarkan subjek, bukan menyamarkan pengenal tertentu."},
      {"en": "Content filters target harmful categories such as hate, insults, or violence.", "id": "Content filters menyaring kategori berbahaya seperti ujaran kebencian atau kekerasan."},
      {"en": "", "id": ""},
      {"en": "IAM tags control permissions and metadata rather than inspecting prompt text.", "id": "Tag IAM mengatur izin dan metadata, bukan memeriksa teks prompt."}
    ],
    keywords: [
      ["anonymized placeholders", "placeholder anonim", "Aksi mask PII"],
      ["allowing the rest of the message", "tetap meloloskan sisa pesan", "Mask bukan block"]
    ],
    tip: {"en": "Pick mask mode in sensitive information filters when the rest of the text must still proceed.", "id": "Pilih mode mask pada sensitive information filters saat sisa teks tetap harus diproses."}
  },
  {
    id: "dva-g12",
    domain: 2,
    task: "2.3",
    source: "https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/runtime-sessions.html",
    q: {"en": "A SaaS company hosts a multi-tenant AI coding and analysis agent that executes tools and stores temporary working files during multi-step user conversations. Security requires strict compute, memory, and filesystem isolation per active user conversation so cached files or process state from one tenant can never leak into another tenant's turn. How does Amazon Bedrock AgentCore Runtime enforce this isolation?", "id": "Perusahaan SaaS menjalankan agen AI coding dan analisis multi-tenant yang mengeksekusi tool dan menyimpan file kerja sementara selama percakapan multi-langkah. Keamanan mewajibkan isolasi compute, memori, dan filesystem ketat per percakapan aktif agar file sementara atau state proses satu tenant tidak pernah bocor ke tenant lain. Bagaimana Amazon Bedrock AgentCore Runtime menegakkan isolasi ini?"},
    options: [
      {"en": "It separates tenants using shared-process memory namespaces", "id": "Memisahkan tenant memakai namespace memori dalam proses bersama"},
      {"en": "It stores temporary files under prefixed S3 keys per request", "id": "Menyimpan file sementara di key S3 berprefiks tiap permintaan"},
      {"en": "It applies IAM session tags inside one long-lived container", "id": "Menerapkan tag sesi IAM dalam satu kontainer jangka panjang"},
      {"en": "It runs each user session inside a dedicated microVM", "id": "Menjalankan tiap sesi pengguna di dalam microVM terdedikasi"}
    ],
    answer: 3,
    why: {"en": "Amazon Bedrock AgentCore Runtime assigns each session its own dedicated microVM with isolated CPU, memory, and filesystem resources, preventing cross-session data leakage while preserving context within the same session.", "id": "Amazon Bedrock AgentCore Runtime memberi tiap sesi microVM khusus dengan CPU, memori, dan filesystem terisolasi, mencegah kebocoran lintas sesi sambil menjaga konteks dalam sesi yang sama."},
    wrong: [
      {"en": "Sharing one process risks memory and filesystem crosstalk between tenants.", "id": "Berbagi satu proses berisiko menimbulkan kebocoran memori dan filesystem antar-tenant."},
      {"en": "S3 key prefixes organize object storage rather than isolating live runtime execution state.", "id": "Prefiks key S3 hanya mengatur penyimpanan objek, bukan mengisolasi state eksekusi runtime."},
      {"en": "IAM tags restrict AWS API calls without isolating local container memory or disk.", "id": "Tag IAM membatasi panggilan API AWS tanpa mengisolasi memori atau disk lokal kontainer."},
      {"en": "", "id": ""}
    ],
    keywords: [
      ["compute, memory, and filesystem isolation", "isolasi compute, memori, dan filesystem", "Isolasi penuh per sesi"],
      ["AgentCore Runtime", "AgentCore Runtime", "MicroVM khusus"]
    ],
    tip: {"en": "AgentCore Runtime isolates every user session in its own dedicated microVM.", "id": "AgentCore Runtime mengisolasi setiap sesi pengguna di dalam microVM tersendiri."}
  },
  {
    id: "dva-g13",
    domain: 3,
    task: "3.3",
    source: "https://docs.aws.amazon.com/AmazonECS/latest/developerguide/deployment-circuit-breaker.html",
    q: {"en": "A team runs an API service on Amazon ECS with AWS Fargate using the default rolling update deployment type. Occasionally, a faulty container image fails health checks repeatedly during rollout and leaves the deployment stuck retrying for a long time without restoring the prior stable revision. Which ECS deployment setting detects consecutive task failures and automatically reverts to the last completed revision?", "id": "Tim menjalankan layanan API di Amazon ECS dengan AWS Fargate memakai tipe deployment rolling update standar. Terkadang image kontainer bermasalah gagal health check berulang kali saat rilis sehingga deployment macet mencoba terus tanpa mengembalikan revisi stabil sebelumnya. Pengaturan deployment ECS mana yang mendeteksi kegagalan task beruntun dan otomatis mengembalikan revisi sukses terakhir?"},
    options: [
      {"en": "Circuit breaker with automatic rollback", "id": "Circuit breaker dengan rollback otomatis"},
      {"en": "Maximum healthy percent set to 200", "id": "Maximum healthy percent diatur ke 200"},
      {"en": "A higher service desired task count", "id": "Jumlah desired task layanan lebih tinggi"},
      {"en": "Fargate Spot capacity provider strategy", "id": "Strategi capacity provider Fargate Spot"}
    ],
    answer: 0,
    why: {"en": "Enabling the Amazon ECS deployment circuit breaker with rollback stops a failing rolling update once task launch failures cross the threshold and automatically rolls back to the last COMPLETED deployment.", "id": "Mengaktifkan deployment circuit breaker Amazon ECS dengan rollback menghentikan rolling update yang gagal saat kegagalan task melewati ambang dan otomatis mengembalikan deployment COMPLETED terakhir."},
    wrong: [
      {"en": "", "id": ""},
      {"en": "Maximum percent controls surge capacity during rollout without triggering automatic rollback.", "id": "Maximum percent mengatur batas lonjakan task saat rilis tanpa memicu rollback otomatis."},
      {"en": "Raising desired count launches more tasks of the same failing revision.", "id": "Menaikkan desired count hanya menjalankan lebih banyak task dari revisi yang gagal."},
      {"en": "Capacity providers choose compute pricing rather than verifying deployment stability.", "id": "Capacity provider memilih kapasitas komputasi, bukan memeriksa stabilitas deployment."}
    ],
    keywords: [
      ["rolling update", "rolling update", "Tipe deploy ECS"],
      ["automatically reverts", "otomatis mengembalikan", "Rollback otomatis"]
    ],
    tip: {"en": "Use the ECS deployment circuit breaker with rollback to recover failing rolling updates.", "id": "Pakai deployment circuit breaker ECS dengan rollback untuk memulihkan rolling update yang gagal."}
  },
  {
    id: "dva-g14",
    domain: 4,
    task: "4.2",
    source: "https://docs.aws.amazon.com/prescriptive-guidance/latest/ha-resiliency-amazon-eks-apps/probes-checks.html",
    q: {"en": "A Go microservice running on Amazon EKS occasionally enters an unrecoverable thread deadlock where the container process stays alive but stops responding to an internal /healthz endpoint. Simply removing the pod from Service endpoints never resolves the deadlock; Kubernetes must restart the stuck container automatically. Which Kubernetes probe should the developer configure in the pod specification?", "id": "Microservice Go di Amazon EKS sesekali mengalami deadlock thread yang tidak bisa pulih sendiri: proses kontainer tetap hidup tetapi berhenti merespons endpoint internal /healthz. Sekadar mengeluarkan pod dari endpoint Service tidak menyembuhkan deadlock; Kubernetes harus me-restart kontainer yang macet secara otomatis. Probe Kubernetes mana yang harus dikonfigurasi developer pada spesifikasi pod?"},
    options: [
      {"en": "A readiness probe", "id": "Readiness probe"},
      {"en": "A liveness probe", "id": "Liveness probe"},
      {"en": "A startup probe", "id": "Startup probe"},
      {"en": "An ALB target group check", "id": "Cek target group ALB"}
    ],
    answer: 1,
    why: {"en": "When a liveness probe fails repeatedly, kubelet terminates and restarts the stuck container according to the pod restartPolicy, recovering from deadlocks.", "id": "Saat liveness probe gagal berulang kali, kubelet menghentikan dan me-restart kontainer yang macet sesuai restartPolicy pod sehingga pulih dari deadlock."},
    wrong: [
      {"en": "Readiness probes stop routing traffic to the pod without restarting the container.", "id": "Readiness probe hanya menghentikan trafik ke pod tanpa me-restart kontainer."},
      {"en": "", "id": ""},
      {"en": "Startup probes only guard slow initial boot and stop running once the container starts.", "id": "Startup probe hanya menjaga proses startup lambat dan berhenti setelah kontainer mulai."},
      {"en": "Load balancer health checks stop forwarding traffic rather than restarting a Kubernetes container.", "id": "Health check load balancer menghentikan pengiriman trafik, bukan me-restart kontainer Kubernetes."}
    ],
    keywords: [
      ["unrecoverable thread deadlock", "deadlock thread yang tidak bisa pulih", "Butuh restart"],
      ["restart the stuck container", "me-restart kontainer yang macet", "Aksi pemulihan"]
    ],
    tip: {"en": "Readiness pauses traffic; liveness restarts a wedged container.", "id": "Readiness menahan trafik; liveness me-restart kontainer yang macet."}
  },
  {
    id: "dva-g15",
    domain: 4,
    task: "4.1",
    source: "https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/Investigations.html",
    q: {"en": "During a sudden production error spike across API Gateway, Lambda, and DynamoDB, an on-call developer triggers a CloudWatch alarm and wants an AWS generative AI assistant to automatically scan related metrics, logs, and recent deployment events and surface ranked root-cause hypotheses with resource relationships for the team to review. Which Amazon CloudWatch capability provides this?", "id": "Saat lonjakan error produksi mendadak melanda API Gateway, Lambda, dan DynamoDB, developer on-call melihat alarm CloudWatch menyala dan menginginkan asisten AI generatif AWS memindai metrik, log, serta event deployment terkait secara otomatis lalu menampilkan hipotesis akar masalah beserta hubungan resource untuk ditinjau tim. Kapabilitas Amazon CloudWatch mana yang menyediakan ini?"},
    options: [
      {"en": "CloudWatch Synthetics canaries", "id": "Canary CloudWatch Synthetics"},
      {"en": "CloudWatch Contributor Insights", "id": "CloudWatch Contributor Insights"},
      {"en": "CloudWatch investigations", "id": "CloudWatch investigations"},
      {"en": "CloudWatch Metric Streams", "id": "CloudWatch Metric Streams"}
    ],
    answer: 2,
    why: {"en": "CloudWatch investigations uses generative AI to correlate telemetry—metrics, logs, and deployment events—across related resources and suggest root-cause hypotheses for human engineers to verify.", "id": "CloudWatch investigations memakai AI generatif untuk mengorelasikan telemetri—metrik, log, dan event deployment—lintas resource terkait serta menyarankan hipotesis akar masalah untuk diverifikasi engineer."},
    wrong: [
      {"en": "Synthetics canaries run scheduled scripts to probe endpoints rather than synthesizing root-cause hypotheses.", "id": "Canary Synthetics menjalankan skrip terjadwal untuk menguji endpoint, bukan menyusun hipotesis akar masalah."},
      {"en": "Contributor Insights ranks top contributors in structured logs or DynamoDB keys.", "id": "Contributor Insights memeringkat kontributor terbesar pada log terstruktur atau key DynamoDB."},
      {"en": "", "id": ""},
      {"en": "Metric Streams exports CloudWatch metrics continuously to destinations such as Data Firehose.", "id": "Metric Streams mengekspor metrik CloudWatch terus-menerus ke tujuan seperti Data Firehose."}
    ],
    keywords: [
      ["generative AI assistant", "asisten AI generatif", "Bantuan AI insiden"],
      ["root-cause hypotheses", "hipotesis akar masalah", "Korelasi telemetri"]
    ],
    tip: {"en": "Match AI-guided telemetry correlation and root-cause hypotheses to CloudWatch investigations.", "id": "Cocokkan korelasi telemetri berbasis AI dan hipotesis akar masalah ke CloudWatch investigations."}
  },
  {
    id: "dva-g16",
    domain: 4,
    task: "4.3",
    source: "https://docs.aws.amazon.com/lambda/latest/dg/best-practices.html",
    q: {"en": "After analyzing traces and logs for a slow AWS Lambda order processor, an AI-assisted IDE proposes refactoring a DynamoDB table scan into a GSI query, hoisting SDK initialization to module scope, and increasing memory from 256 MB to 1,024 MB. Which validation approach BEST confirms both behavioral correctness and net cost-latency gains before a full production release?", "id": "Setelah menganalisis trace dan log prosesor pesanan AWS Lambda yang lambat, IDE berbantuan AI mengusulkan refactoring scan tabel DynamoDB menjadi query GSI, memindahkan inisialisasi SDK ke tingkat modul, dan menaikkan memori dari 256 MB ke 1.024 MB. Pendekatan validasi mana yang PALING tepat untuk memastikan kebenaran perilaku sekaligus efisiensi biaya-latensi sebelum rilis produksi penuh?"},
    options: [
      {"en": "Run local unit tests with mocked DynamoDB clients", "id": "Jalankan unit test lokal dengan klien DynamoDB mock"},
      {"en": "Check a single invocation duration in the dev console", "id": "Cek durasi satu invokasi di konsol dev"},
      {"en": "Monitor billed duration only after a full prod cutover", "id": "Pantau durasi tagihan hanya setelah cutover produksi penuh"},
      {"en": "Run regression tests and benchmark RAM tiers in staging", "id": "Jalankan tes regresi dan benchmark tingkat RAM di staging"}
    ],
    answer: 3,
    why: {"en": "AI-proposed refactors can alter query edge cases and memory-cost tradeoffs. Running regression tests verifies correctness against a real index, while benchmarking memory tiers in staging confirms net latency and cost savings before release.", "id": "Refactor saran AI bisa mengubah kasus tepi query dan kompromi biaya-memori. Tes regresi memverifikasi kebenaran terhadap indeks nyata, sedangkan benchmark tingkat memori di staging memastikan penghematan latensi dan biaya sebelum rilis."},
    wrong: [
      {"en": "Mocked unit tests cannot validate real GSI query results or actual Lambda memory-cost tradeoffs.", "id": "Unit test dengan mock tidak memvalidasi hasil query GSI nyata maupun kompromi biaya-memori Lambda."},
      {"en": "One test run misses warm-versus-cold latency variance and does not verify all query edge cases.", "id": "Satu kali pengujian melewatkan variasi warm/cold dan tidak memverifikasi semua kasus tepi query."},
      {"en": "Waiting until full production cutover exposes all users to potential logic bugs or cost spikes.", "id": "Menunggu sampai cutover produksi penuh memaparkan semua pengguna pada bug logika atau lonjakan biaya."},
      {"en": "", "id": ""}
    ],
    keywords: [
      ["behavioral correctness", "kebenaran perilaku", "Tes regresi"],
      ["cost-latency gains", "efisiensi biaya-latensi", "Benchmark memori"]
    ],
    tip: {"en": "Validate AI optimization suggestions with both regression tests and realistic staging benchmarks.", "id": "Validasi saran optimasi AI dengan tes regresi sekaligus benchmark staging yang realistis."}
  },
  // Pilih dua (15 soal)
  {
    id: "dva-m01",
    domain: 1,
    task: "1.1",
    source: "https://docs.aws.amazon.com/bedrock/latest/userguide/conversation-inference.html",
    select: 2,
    q: {"en": "A web chat backend calls Amazon Bedrock through AWS SDK v3. Users complain that long model replies appear only after several seconds of blank screen, and peak-hour traffic occasionally fails with ThrottlingException errors. The team wants users to see partial tokens as they arrive while handling transient throttling gracefully. Which actions meet both goals? (Select TWO.)", "id": "Backend chat web memanggil Amazon Bedrock lewat AWS SDK v3. Pengguna mengeluh jawaban model yang panjang baru muncul setelah layar kosong beberapa detik, dan trafik jam sibuk sesekali gagal dengan error ThrottlingException. Tim ingin pengguna melihat token parsial segera saat tiba sambil menangani throttling sementara dengan baik. Tindakan mana yang memenuhi kedua tujuan? (Pilih DUA.)"},
    options: [
      {"en": "Call the ConverseStream API operation", "id": "Panggil operasi API ConverseStream"},
      {"en": "Switch inference to batch jobs from S3", "id": "Alihkan inferensi ke job batch dari S3"},
      {"en": "Disable SDK retries to fail immediately", "id": "Matikan retry SDK agar langsung gagal"},
      {"en": "Configure exponential backoff with jitter", "id": "Atur backoff eksponensial dengan jitter"},
      {"en": "Buffer the complete reply before flushing", "id": "Tampung jawaban utuh sebelum mengirim"}
    ],
    answer: [0, 3],
    why: {"en": "ConverseStream delivers incremental response chunks to lower time-to-first-token, and exponential backoff with jitter absorbs transient Bedrock throttling without synchronizing client retries.", "id": "ConverseStream mengirim potongan respons bertahap untuk memangkas waktu tunggu awal, sedangkan backoff eksponensial dengan jitter meredam throttling Bedrock sementara tanpa memicu retry serentak."},
    wrong: [
      {"en": "", "id": ""},
      {"en": "Batch inference runs offline asynchronously rather than serving interactive chat.", "id": "Inferensi batch berjalan asinkron offline, bukan untuk chat interaktif."},
      {"en": "Disabling retries surfaces every brief throttling error directly to users.", "id": "Mematikan retry langsung memunculkan tiap error throttling sesaat ke pengguna."},
      {"en": "", "id": ""},
      {"en": "Buffering the entire reply recreates the blank-screen delay.", "id": "Menampung seluruh jawaban kembali menimbulkan jeda layar kosong."}
    ],
    keywords: [
      ["partial tokens as they arrive", "token parsial segera saat tiba", "Streaming respons"],
      ["transient throttling", "throttling sementara", "Backoff dan jitter"]
    ],
    tip: {"en": "Pair streaming inference for user latency with jittered backoff for transient throttling.", "id": "Pasangkan inferensi streaming untuk latensi awal dengan backoff ber-jitter untuk throttling sementara."}
  },
  {
    id: "dva-m02",
    domain: 1,
    task: "1.2",
    source: "https://docs.aws.amazon.com/vpc/latest/privatelink/concepts.html",
    select: 2,
    q: {"en": "An AWS Lambda function runs inside isolated private VPC subnets with no NAT gateway or internet gateway. The function must read items from Amazon DynamoDB and retrieve an API key from AWS Secrets Manager in the same Region without sending traffic over the public internet, at the lowest endpoint cost. Which two VPC endpoints should the team create? (Select TWO.)", "id": "Fungsi AWS Lambda berjalan di subnet VPC privat terisolasi tanpa NAT gateway maupun internet gateway. Fungsi harus membaca item dari Amazon DynamoDB dan mengambil API key dari AWS Secrets Manager di Region yang sama tanpa melewatkan trafik lewat internet publik, dengan biaya endpoint terendah. Dua VPC endpoint mana yang harus dibuat tim? (Pilih DUA.)"},
    options: [
      {"en": "A gateway endpoint for Secrets Manager", "id": "Gateway endpoint untuk Secrets Manager"},
      {"en": "A gateway endpoint for DynamoDB", "id": "Gateway endpoint untuk DynamoDB"},
      {"en": "An interface endpoint for DynamoDB", "id": "Interface endpoint untuk DynamoDB"},
      {"en": "A VPC peering link to the AWS Region", "id": "VPC peering ke Region AWS"},
      {"en": "An interface endpoint for Secrets Manager", "id": "Interface endpoint untuk Secrets Manager"}
    ],
    answer: [1, 4],
    why: {"en": "DynamoDB uses a free gateway VPC endpoint configured via subnet route tables, while Secrets Manager requires an AWS PrivateLink interface VPC endpoint backed by ENIs in the VPC.", "id": "DynamoDB memakai gateway VPC endpoint gratis lewat route table subnet, sedangkan Secrets Manager membutuhkan interface VPC endpoint AWS PrivateLink berbasis ENI di dalam VPC."},
    wrong: [
      {"en": "Gateway VPC endpoints are supported only for Amazon S3 and Amazon DynamoDB.", "id": "Gateway VPC endpoint hanya didukung untuk Amazon S3 dan Amazon DynamoDB."},
      {"en": "", "id": ""},
      {"en": "An interface endpoint for DynamoDB is billed per hour and per GB, whereas a gateway endpoint is free for same-VPC access.", "id": "Interface endpoint untuk DynamoDB berbayar per jam dan per GB, padahal gateway endpoint gratis untuk akses dalam VPC yang sama."},
      {"en": "VPC peering connects two VPCs rather than exposing regional AWS APIs privately.", "id": "VPC peering menghubungkan dua VPC, bukan menyediakan akses privat ke API regional AWS."},
      {"en": "", "id": ""}
    ],
    keywords: [
      ["no NAT gateway", "tanpa NAT gateway", "Akses privat VPC"],
      ["DynamoDB", "DynamoDB", "Gateway endpoint"]
    ],
    tip: {"en": "Gateway endpoints cover S3 and DynamoDB; other regional AWS APIs use interface endpoints.", "id": "Gateway endpoint hanya untuk S3 dan DynamoDB; API regional AWS lainnya memakai interface endpoint."}
  },
  {
    id: "dva-m03",
    domain: 1,
    task: "1.3",
    source: "https://docs.aws.amazon.com/AmazonS3/latest/userguide/mpuoverview.html",
    select: 2,
    q: {"en": "A media ingestion service uploads 2 GB video files to Amazon S3 over an unstable branch network. Single-request PUT uploads frequently fail halfway and restart from byte zero, and canceled transfers leave hidden partial storage charges in the bucket. Which practices solve both reliability and orphaned-part billing? (Select TWO.)", "id": "Layanan ingest media mengunggah file video 2 GB ke Amazon S3 lewat jaringan cabang yang kurang stabil. Unggahan PUT tunggal sering gagal di tengah jalan dan mengulang dari nol, serta transfer yang batal menyisakan biaya penyimpanan parsial tersembunyi di bucket. Praktik mana yang mengatasi keandalan sekaligus tagihan bagian yatim? (Pilih DUA.)"},
    options: [
      {"en": "Upload parts in parallel via S3 multipart upload", "id": "Unggah bagian paralel lewat S3 multipart upload"},
      {"en": "Increase the single PutObject HTTP timeout", "id": "Perpanjang timeout HTTP PutObject tunggal"},
      {"en": "Add an AbortIncompleteMultipartUpload lifecycle rule", "id": "Pasang aturan lifecycle AbortIncompleteMultipartUpload"},
      {"en": "Enable S3 Versioning to clean partial parts", "id": "Aktifkan S3 Versioning untuk menghapus bagian parsial"},
      {"en": "Move objects immediately to Glacier Deep Archive", "id": "Pindahkan objek langsung ke Glacier Deep Archive"}
    ],
    answer: [0, 2],
    why: {"en": "S3 multipart upload splits large files into independently retryable parts for resilience and speed, and an S3 Lifecycle AbortIncompleteMultipartUpload rule automatically deletes unfinished parts after a set number of days.", "id": "S3 multipart upload memecah file besar menjadi bagian yang bisa diulang terpisah untuk keandalan dan kecepatan, sedangkan aturan lifecycle AbortIncompleteMultipartUpload menghapus otomatis bagian tak selesai setelah beberapa hari."},
    wrong: [
      {"en": "", "id": ""},
      {"en": "A longer single PUT still restarts from zero on dropped connections.", "id": "PUT tunggal lebih lama tetap mengulang dari nol saat koneksi putus."},
      {"en": "", "id": ""},
      {"en": "Versioning preserves completed object versions rather than aborting incomplete uploads.", "id": "Versioning menyimpan versi objek selesai, bukan membatalkan unggahan tak lengkap."},
      {"en": "Glacier Deep Archive changes storage class for completed objects and adds restore latency.", "id": "Glacier Deep Archive mengubah kelas objek selesai dan menambah jeda pemulihan."}
    ],
    keywords: [
      ["2 GB video files", "file video 2 GB", "Unggah terpecah"],
      ["hidden partial storage charges", "biaya penyimpanan parsial tersembunyi", "Bersihkan sisa multipart"]
    ],
    tip: {"en": "Always pair S3 multipart uploads with an AbortIncompleteMultipartUpload lifecycle rule.", "id": "Selalu pasangkan multipart upload S3 dengan aturan lifecycle AbortIncompleteMultipartUpload."}
  },
  {
    id: "dva-m04",
    domain: 2,
    task: "2.3",
    source: "https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails-tagging.html",
    select: 2,
    q: {"en": "A RAG assistant built on Amazon Bedrock retrieves external supplier PDFs and summarizes them for buyers. Security warns that a malicious PDF could embed hidden instructions telling the model to ignore system rules or invoke internal tools—an indirect prompt injection risk that no single filter fully eliminates. Which two layered defenses help reduce this risk? (Select TWO.)", "id": "Asisten RAG di Amazon Bedrock mengambil PDF pemasok eksternal dan meringkasnya untuk tim pembelian. Keamanan memperingatkan bahwa PDF berbahaya bisa menyisipkan instruksi tersembunyi agar model mengabaikan aturan sistem atau memanggil tool internal—risiko indirect prompt injection yang tidak bisa dituntaskan satu filter saja. Dua pertahanan berlapis mana yang membantu mengurangi risiko ini? (Pilih DUA.)"},
    options: [
      {"en": "Enable Amazon Bedrock prompt caching on retrieved PDFs", "id": "Aktifkan prompt caching Amazon Bedrock untuk PDF hasil ambil"},
      {"en": "Apply Guardrails attack checks with tagged untrusted input", "id": "Terapkan cek serangan Guardrails dengan input tak tepercaya bertag"},
      {"en": "Add a Guardrails word filter for static phrases alone", "id": "Pasang filter kata Guardrails untuk frasa statis saja"},
      {"en": "Enforce least-privilege authorization on every tool call", "id": "Terapkan otorisasi least privilege pada tiap panggilan tool"},
      {"en": "Expand the model context window for longer supplier files", "id": "Perbesar context window model untuk file pemasok yang panjang"}
    ],
    answer: [1, 3],
    why: {"en": "No single safeguard eliminates indirect prompt injection. Combining Bedrock Guardrails prompt attack filtering (using dynamic input tagging around untrusted retrieved content) with strict server-side least-privilege tool authorization reduces both injection success and blast radius.", "id": "Tidak ada satu kontrol yang menghilangkan indirect prompt injection sepenuhnya. Menggabungkan filter prompt attack Bedrock Guardrails (dengan input tagging dinamis pada teks eksternal) bersama otorisasi tool least privilege di sisi server menekan keberhasilan serangan sekaligus dampaknya."},
    wrong: [
      {"en": "Prompt caching lowers latency and token costs without mitigating injected instructions.", "id": "Prompt caching menurunkan latensi dan biaya token tanpa mencegah instruksi sisipan."},
      {"en": "", "id": ""},
      {"en": "Static word lists miss novel phrasing used in indirect prompt attacks.", "id": "Daftar kata statis mudah dilewati oleh variasi kalimat baru pada serangan prompt tidak langsung."},
      {"en": "", "id": ""},
      {"en": "A larger context window fits more document text without separating instructions from untrusted data.", "id": "Context window lebih besar hanya menampung teks lebih panjang tanpa memisahkan instruksi dari data tak tepercaya."}
    ],
    keywords: [
      ["indirect prompt injection", "indirect prompt injection", "Pertahanan berlapis"],
      ["invoke internal tools", "memanggil tool internal", "Batasi dampak tool"]
    ],
    tip: {"en": "Treat retrieved content as untrusted data and combine input filtering with least-privilege authorization.", "id": "Perlakukan konten hasil retrieval sebagai data tak tepercaya dan gabungkan filter input dengan otorisasi least privilege."}
  },
  {
    id: "dva-m05",
    domain: 2,
    task: "2.3",
    source: "https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/policy.html",
    select: 2,
    q: {"en": "A fintech team deploys an AI customer-operations agent on Amazon Bedrock AgentCore that can look up account balances, draft emails, and trigger wire refunds through internal APIs. Security requires deterministic enforcement of which tools and parameter limits the agent may call, plus mandatory human sign-off before any wire refund executes. Which controls should the team combine? (Select TWO.)", "id": "Tim fintech men-deploy agen AI operasional pelanggan di Amazon Bedrock AgentCore yang bisa mengecek saldo akun, menyusun email, dan memicu refund transfer lewat API internal. Keamanan mewajibkan penegakan deterministik atas tool serta batas parameter yang boleh dipanggil agen, ditambah persetujuan manusia wajib sebelum refund transfer dijalankan. Kontrol mana yang harus digabungkan tim? (Pilih DUA.)"},
    options: [
      {"en": "Define tool-call boundaries with Policy in AgentCore", "id": "Tetapkan batas panggilan tool lewat Policy di AgentCore"},
      {"en": "Rely solely on system prompt text to forbid refunds", "id": "Andalkan teks system prompt saja untuk melarang refund"},
      {"en": "Attach a read-only IAM policy to the AgentCore runtime", "id": "Pasang kebijakan IAM read-only ke runtime AgentCore"},
      {"en": "Use Guardrails denied topics to block all refund chats", "id": "Pakai denied topics Guardrails untuk memblokir semua chat refund"},
      {"en": "Require a human-in-the-loop approval step for refunds", "id": "Wajibkan langkah persetujuan human-in-the-loop untuk refund"}
    ],
    answer: [0, 4],
    why: {"en": "Policy in Amazon Bedrock AgentCore enforces deterministic security boundaries around agent-to-tool interactions outside the model, while a human-in-the-loop approval workflow gates high-impact actions such as wire refunds before execution.", "id": "Policy di Amazon Bedrock AgentCore menegakkan batas keamanan deterministik di sekitar interaksi agen dengan tool di luar model, sedangkan alur persetujuan human-in-the-loop menahan aksi berdampak tinggi seperti refund transfer sebelum dieksekusi."},
    wrong: [
      {"en": "", "id": ""},
      {"en": "Prompt instructions alone are probabilistic and can be bypassed or misinterpreted.", "id": "Instruksi prompt saja bersifat probabilistik dan bisa dilewati atau disalahartikan."},
      {"en": "Read-only permissions would prevent the agent from executing approved refunds or drafting actions.", "id": "Izin read-only justru menghalangi agen menjalankan refund yang sudah disetujui atau aksi tulis."},
      {"en": "Blocking all refund topics stops legitimate customer support conversations about refunds.", "id": "Memblokir seluruh topik refund menghentikan percakapan dukungan pelanggan yang sah tentang refund."},
      {"en": "", "id": ""}
    ],
    keywords: [
      ["deterministic enforcement", "penegakan deterministik", "Batas di luar model"],
      ["human sign-off", "persetujuan manusia wajib", "Approval aksi sensitif"]
    ],
    tip: {"en": "Enforce tool permissions deterministically outside the LLM and gate high-impact actions with human approval.", "id": "Tegakkan izin tool secara deterministik di luar LLM dan tahan aksi berisiko tinggi dengan persetujuan manusia."}
  },
  {
    id: "dva-m06",
    domain: 2,
    task: "2.3",
    source: "https://docs.aws.amazon.com/bedrock/latest/userguide/vpc-interface-endpoints.html",
    select: 2,
    q: {"en": "An insurance backend inside a private VPC calls Amazon Bedrock Runtime to summarize claims. Security requires all inference traffic to remain off the public internet AND wants network-level policy enforcement ensuring only callers from the company's AWS account can invoke two approved foundation model ARNs through that private path. Which two configurations are needed? (Select TWO.)", "id": "Backend asuransi di dalam VPC privat memanggil Amazon Bedrock Runtime untuk meringkas klaim. Keamanan mewajibkan seluruh trafik inferensi tetap di luar internet publik SEKALIGUS penegakan kebijakan tingkat jaringan agar hanya pemanggil dari akun AWS perusahaan yang bisa memanggil dua ARN foundation model resmi melalui jalur privat itu. Dua konfigurasi mana yang diperlukan? (Pilih DUA.)"},
    options: [
      {"en": "Route Bedrock calls through a public NAT gateway", "id": "Rutekan panggilan Bedrock lewat NAT gateway publik"},
      {"en": "Attach a gateway VPC endpoint with a bucket policy", "id": "Pasang gateway VPC endpoint dengan bucket policy"},
      {"en": "Create an AWS PrivateLink bedrock-runtime endpoint", "id": "Buat endpoint AWS PrivateLink bedrock-runtime"},
      {"en": "Create an AWS PrivateLink bedrock control-plane endpoint", "id": "Buat endpoint AWS PrivateLink control-plane bedrock"},
      {"en": "Restrict principals and model ARNs in the endpoint policy", "id": "Batasi principal dan ARN model di kebijakan endpoint"}
    ],
    answer: [2, 4],
    why: {"en": "An AWS PrivateLink interface endpoint for bedrock-runtime keeps inference traffic private within AWS, and attaching a VPC endpoint policy restricts which AWS principals and foundation model ARNs may be accessed through that endpoint.", "id": "Interface endpoint AWS PrivateLink untuk bedrock-runtime menjaga trafik inferensi tetap privat di AWS, dan VPC endpoint policy membatasi principal AWS serta ARN foundation model yang boleh diakses lewat endpoint tersebut."},
    wrong: [
      {"en": "A NAT gateway routes traffic across the public internet.", "id": "NAT gateway mengirim trafik keluar melalui internet publik."},
      {"en": "Gateway endpoints apply only to Amazon S3 and Amazon DynamoDB.", "id": "Gateway endpoint hanya berlaku untuk Amazon S3 dan Amazon DynamoDB."},
      {"en": "", "id": ""},
      {"en": "The bedrock control-plane endpoint manages configuration APIs rather than runtime inference calls.", "id": "Endpoint control-plane bedrock mengelola API konfigurasi, bukan panggilan inferensi runtime."},
      {"en": "", "id": ""}
    ],
    keywords: [
      ["off the public internet", "di luar internet publik", "PrivateLink"],
      ["network-level policy enforcement", "penegakan kebijakan tingkat jaringan", "VPC endpoint policy"]
    ],
    tip: {"en": "Combine the bedrock-runtime interface endpoint with a scoped VPC endpoint policy.", "id": "Gabungkan interface endpoint bedrock-runtime dengan VPC endpoint policy yang dibatasi."}
  },
  {
    id: "dva-m07",
    domain: 2,
    task: "2.3",
    source: "https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails.html",
    select: 2,
    q: {"en": "A consumer forum adds an Amazon Bedrock assistant to answer product questions. Before launch, trust-and-safety requires two runtime controls applied consistently to prompts and replies: blocking hate speech or violent instructions, and redacting personal email addresses and phone numbers before any text is displayed or stored. Which two Amazon Bedrock Guardrails policies address these needs? (Select TWO.)", "id": "Forum konsumen menambahkan asisten Amazon Bedrock untuk menjawab pertanyaan produk. Sebelum rilis, tim trust-and-safety mewajibkan dua kontrol runtime yang diterapkan konsisten pada prompt dan balasan: memblokir ujaran kebencian atau instruksi kekerasan, serta menyamarkan alamat email dan nomor telepon pribadi sebelum teks ditampilkan atau disimpan. Dua kebijakan Amazon Bedrock Guardrails mana yang memenuhi kebutuhan ini? (Pilih DUA.)"},
    options: [
      {"en": "Model invocation logging to Amazon S3", "id": "Model invocation logging ke Amazon S3"},
      {"en": "Content filters for harmful categories", "id": "Content filters untuk kategori berbahaya"},
      {"en": "Sensitive information filters with PII masking", "id": "Sensitive information filters dengan masking PII"},
      {"en": "Automated reasoning checks for math proofs", "id": "Automated reasoning checks untuk bukti logika"},
      {"en": "Provisioned Throughput commitment tiers", "id": "Komitmen kapasitas Provisioned Throughput"}
    ],
    answer: [1, 2],
    why: {"en": "Guardrails content filters block harmful categories such as hate, violence, and misconduct on inputs and outputs, while sensitive information filters detect and mask PII such as email addresses and phone numbers.", "id": "Content filters Guardrails memblokir kategori berbahaya seperti ujaran kebencian dan kekerasan pada input maupun output, sedangkan sensitive information filters mendeteksi dan menyamarkan PII seperti email dan nomor telepon."},
    wrong: [
      {"en": "Invocation logging records payloads rather than blocking or masking them.", "id": "Invocation logging mencatat payload alih-alih memblokir atau menyamarkannya."},
      {"en": "", "id": ""},
      {"en": "", "id": ""},
      {"en": "Automated reasoning checks validate formal logical rules rather than moderating hate speech or masking PII.", "id": "Automated reasoning checks memeriksa aturan logika formal, bukan moderasi kebencian atau masking PII."},
      {"en": "Provisioned Throughput reserves inference capacity rather than filtering content.", "id": "Provisioned Throughput memesan kapasitas inferensi, bukan menyaring konten."}
    ],
    keywords: [
      ["hate speech or violent instructions", "ujaran kebencian atau instruksi kekerasan", "Content filters"],
      ["email addresses and phone numbers", "alamat email dan nomor telepon", "Sensitive information filters"]
    ],
    tip: {"en": "Use content filters for harmful categories and sensitive information filters for PII masking.", "id": "Pakai content filters untuk kategori berbahaya dan sensitive information filters untuk masking PII."}
  },
  {
    id: "dva-m08",
    domain: 2,
    task: "2.3",
    source: "https://docs.aws.amazon.com/bedrock/latest/userguide/model-invocation-logging.html",
    select: 2,
    q: {"en": "A financial firm must enable Amazon Bedrock model invocation logging to Amazon CloudWatch Logs and Amazon S3 for regulatory audits, even though prompts occasionally contain customer account numbers. The security team wants stored logs encrypted under customer-controlled keys and wants sensitive fields masked for support engineers viewing CloudWatch Logs. Which two measures meet these requirements? (Select TWO.)", "id": "Perusahaan keuangan wajib mengaktifkan Amazon Bedrock model invocation logging ke Amazon CloudWatch Logs dan Amazon S3 untuk audit regulasi, meski prompt sesekali memuat nomor rekening pelanggan. Tim keamanan ingin log tersimpan dienkripsi dengan kunci kelolaan pelanggan dan field sensitif tersamarkan bagi staf dukungan yang membaca CloudWatch Logs. Dua langkah mana yang memenuhi syarat ini? (Pilih DUA.)"},
    options: [
      {"en": "Encrypt both log stores with customer managed KMS keys", "id": "Enkripsi kedua penyimpanan log dengan customer managed KMS key"},
      {"en": "Rely on SSE-S3 default encryption without key policies", "id": "Andalkan enkripsi default SSE-S3 tanpa key policy"},
      {"en": "Use CloudWatch Logs Live Tail for support engineers", "id": "Gunakan CloudWatch Logs Live Tail untuk staf dukungan"},
      {"en": "Attach a CloudWatch Logs data protection policy", "id": "Pasang data protection policy di CloudWatch Logs"},
      {"en": "Log text payloads with a short seven-day retention", "id": "Catat payload teks dengan retensi singkat tujuh hari"}
    ],
    answer: [0, 3],
    why: {"en": "Encrypting the S3 log destination and CloudWatch Log Group with customer managed KMS keys protects stored invocation logs with strict key policies, while a CloudWatch Logs data protection policy masks sensitive data in logs unless callers hold logs:Unmask.", "id": "Mengenkripsi tujuan log S3 dan CloudWatch Log Group dengan customer managed KMS key melindungi log tersimpan dengan key policy ketat, sedangkan data protection policy CloudWatch Logs menyamarkan data sensitif kecuali pemanggil punya logs:Unmask."},
    wrong: [
      {"en": "", "id": ""},
      {"en": "SSE-S3 does not provide customer-managed KMS key policies or apply to CloudWatch log groups.", "id": "SSE-S3 tidak menyediakan KMS key policy kelolaan pelanggan dan tidak berlaku untuk log group CloudWatch."},
      {"en": "Live Tail streams incoming log events without masking sensitive fields by itself.", "id": "Live Tail menampilkan aliran log langsung tanpa menyamarkan field sensitif dengan sendirinya."},
      {"en": "", "id": ""},
      {"en": "Short retention removes older records without encrypting under customer keys or masking fields.", "id": "Retensi singkat hanya menghapus log lama tanpa enkripsi kunci pelanggan atau masking field."}
    ],
    keywords: [
      ["customer-controlled keys", "kunci kelolaan pelanggan", "customer managed KMS keys"],
      ["masked for support engineers", "tersamarkan bagi staf dukungan", "Data protection policy"]
    ],
    tip: {"en": "Protect mandatory AI invocation logs with KMS encryption, narrow IAM access, and log masking.", "id": "Lindungi log invokasi AI yang wajib aktif dengan enkripsi KMS, IAM ketat, dan masking log."}
  },
  {
    id: "dva-m09",
    domain: 3,
    task: "3.3",
    source: "https://docs.aws.amazon.com/AmazonECS/latest/developerguide/deployment-type-bluegreen.html",
    select: 2,
    q: {"en": "A payments team is switching an Amazon ECS Fargate service behind an Application Load Balancer from rolling updates to blue/green deployments managed by AWS CodeDeploy. Engineers must run automated smoke tests against the green tasks BEFORE any live user traffic shifts, and abort with automatic rollback if error alarms fire during traffic shifting. Which two configurations are required? (Select TWO.)", "id": "Tim pembayaran memindahkan layanan Amazon ECS Fargate di belakang Application Load Balancer dari rolling update ke deployment blue/green yang dikelola AWS CodeDeploy. Engineer harus menjalankan smoke test otomatis ke task green SEBELUM trafik live berpindah, serta membatalkan dengan rollback otomatis jika alarm error menyala saat perpindahan trafik. Dua konfigurasi mana yang diperlukan? (Pilih DUA.)"},
    options: [
      {"en": "Share one ALB target group between blue and green", "id": "Bagikan satu target group ALB untuk blue dan green"},
      {"en": "Configure two target groups with a test listener", "id": "Atur dua target group dengan test listener"},
      {"en": "Use the ECS rolling update circuit breaker alone", "id": "Pakai circuit breaker rolling update ECS saja"},
      {"en": "Set zero termination wait time for blue tasks", "id": "Atur waktu tunggu henti nol untuk task blue"},
      {"en": "Monitor deployment health with CloudWatch alarms", "id": "Pantau kesehatan deployment dengan alarm CloudWatch"}
    ],
    answer: [1, 4],
    why: {"en": "CodeDeploy blue/green for ECS alternates between two ALB target groups and routes pre-cutover verification through an optional test listener, while attached CloudWatch alarms trigger automatic rollback if errors spike during traffic shifting.", "id": "Blue/green CodeDeploy untuk ECS bergantian memakai dua target group ALB dan mengarahkan verifikasi pra-cutover lewat test listener, sedangkan alarm CloudWatch memicu rollback otomatis saat error melonjak selama perpindahan trafik."},
    wrong: [
      {"en": "Blue and green task sets must register with separate target groups so traffic can shift cleanly.", "id": "Task blue dan green harus memakai target group terpisah agar trafik bisa berpindah bersih."},
      {"en": "", "id": ""},
      {"en": "The rolling update circuit breaker does not provide blue/green test-listener traffic validation.", "id": "Circuit breaker rolling update tidak menyediakan validasi trafik test listener blue/green."},
      {"en": "Terminating blue tasks immediately removes fast fallback while green is still shifting traffic.", "id": "Menghentikan task blue segera menghilangkan cadangan cepat saat green masih menggeser trafik."},
      {"en": "", "id": ""}
    ],
    keywords: [
      ["BEFORE any live user traffic shifts", "SEBELUM trafik live berpindah", "Test listener + 2 target group"],
      ["automatic rollback", "rollback otomatis", "Alarm CloudWatch"]
    ],
    tip: {"en": "ECS blue/green relies on paired target groups, a test listener for validation, and alarms for rollback.", "id": "Blue/green ECS mengandalkan sepasang target group, test listener untuk uji, dan alarm untuk rollback."}
  },
  {
    id: "dva-m10",
    domain: 3,
    task: "3.3",
    source: "https://docs.aws.amazon.com/AmazonECR/latest/userguide/image-tag-mutability.html",
    select: 2,
    q: {"en": "A CI/CD pipeline builds container images, pushes them to Amazon ECR using the mutable :latest tag, and deploys them to Amazon EKS. After a faulty release, rolling back the EKS Deployment still pulls the broken image because :latest was overwritten in ECR. Which two practices prevent tag overwrites and ensure deterministic rollbacks? (Select TWO.)", "id": "Pipeline CI/CD membangun image kontainer, mendorongnya ke Amazon ECR memakai tag :latest yang bisa ditimpa, lalu men-deploy ke Amazon EKS. Setelah rilis bermasalah, rollback Deployment EKS tetap menarik image rusak karena :latest sudah tertimpa di ECR. Dua praktik mana yang mencegah penimpaan tag dan menjamin rollback deterministik? (Pilih DUA.)"},
    options: [
      {"en": "Enable tag immutability on the ECR repository", "id": "Aktifkan tag immutability pada repositori ECR"},
      {"en": "Enable ECR enhanced image scanning on push", "id": "Aktifkan pemindaian image lanjutan ECR saat push"},
      {"en": "Tag builds by commit SHA and pin digests in manifests", "id": "Beri tag commit SHA dan kunci digest di manifest"},
      {"en": "Set imagePullPolicy to Always on every EKS pod", "id": "Atur imagePullPolicy ke Always di semua pod EKS"},
      {"en": "Add an ECR lifecycle rule expiring untagged images", "id": "Tambah aturan lifecycle ECR penghapus image tanpa tag"}
    ],
    answer: [0, 2],
    why: {"en": "Enabling ECR tag immutability blocks accidental overwrites of existing tags, and tagging builds with unique identifiers such as the Git commit SHA (or pinning the SHA-256 image digest in EKS manifests) guarantees rollbacks pull the exact previous artifact.", "id": "Mengaktifkan tag immutability ECR memblokir penimpaan tag yang sudah ada, dan menandai build dengan pengenal unik seperti commit SHA (atau mengunci digest SHA-256 di manifest EKS) menjamin rollback menarik artefak lama yang persis sama."},
    wrong: [
      {"en": "", "id": ""},
      {"en": "Vulnerability scanning checks CVEs without stopping mutable tag overwrites.", "id": "Pemindaian kerentanan memeriksa CVE tanpa menghentikan penimpaan tag mutable."},
      {"en": "", "id": ""},
      {"en": "Always pulling :latest still fetches the overwritten broken image during rollback.", "id": "Selalu menarik :latest tetap mengambil image rusak yang menimpanya saat rollback."},
      {"en": "Lifecycle rules clean untagged images rather than locking release tags or digests.", "id": "Aturan lifecycle membersihkan image tanpa tag, bukan mengunci tag rilis atau digest."}
    ],
    keywords: [
      ["prevent tag overwrites", "mencegah penimpaan tag", "Tag immutability"],
      ["deterministic rollbacks", "rollback deterministik", "Pin SHA / digest"]
    ],
    tip: {"en": "Combine ECR immutable tags with unique version tags or digests in manifests.", "id": "Gabungkan tag immutable ECR dengan tag versi unik atau digest di manifest."}
  },
  {
    id: "dva-m11",
    domain: 4,
    task: "4.1",
    source: "https://docs.aws.amazon.com/lambda/latest/dg/services-xray.html",
    select: 2,
    q: {"en": "An e-commerce API backed by Amazon API Gateway, AWS Lambda, and Amazon DynamoDB shows intermittent 5-second spikes for a small percentage of checkouts. Plain-text CloudWatch logs are hard to filter across services, and engineers cannot tell whether delays occur in Lambda code or DynamoDB calls. Which two observability changes expose per-call timings and link logs per request? (Select TWO.)", "id": "API e-commerce dengan Amazon API Gateway, AWS Lambda, dan Amazon DynamoDB mengalami lonjakan 5 detik sesekali pada sebagian kecil checkout. Log CloudWatch teks biasa sulit disaring lintas layanan, dan engineer tidak tahu apakah jeda terjadi di kode Lambda atau panggilan DynamoDB. Dua perubahan observabilitas mana yang mengungkap waktu tiap panggilan dan menautkan log per permintaan? (Pilih DUA.)"},
    options: [
      {"en": "Switch DynamoDB tables to On-Demand capacity", "id": "Ubah tabel DynamoDB ke kapasitas On-Demand"},
      {"en": "Enable X-Ray tracing across the API and Lambda", "id": "Aktifkan tracing X-Ray di API dan Lambda"},
      {"en": "Increase CloudWatch Log Group retention to one year", "id": "Perpanjang retensi CloudWatch Log Group jadi setahun"},
      {"en": "Emit structured JSON logs with a correlation ID", "id": "Keluarkan log JSON terstruktur dengan correlation ID"},
      {"en": "Raise the Lambda timeout to thirty minutes", "id": "Naikkan timeout Lambda menjadi tiga puluh menit"}
    ],
    answer: [1, 3],
    why: {"en": "Enabling AWS X-Ray active tracing across API Gateway and Lambda (with instrumented AWS SDK calls) breaks down latency by downstream DynamoDB subsegment, while structured JSON logs carrying a correlation or request ID allow fast cross-service filtering in Logs Insights.", "id": "Mengaktifkan tracing aktif AWS X-Ray di API Gateway dan Lambda (dengan SDK terinstrumentasi) memecah latensi per subsegment DynamoDB, sedangkan log JSON terstruktur berisi correlation/request ID memudahkan filter lintas layanan di Logs Insights."},
    wrong: [
      {"en": "Changing billing mode does not instrument latency breakdowns or correlate logs.", "id": "Mengubah mode kapasitas tidak memberi rincian latensi maupun korelasi log."},
      {"en": "", "id": ""},
      {"en": "Longer retention stores older logs without making fields searchable or adding traces.", "id": "Retensi lebih lama hanya menyimpan log lebih awet tanpa menambah struktur atau trace."},
      {"en": "", "id": ""},
      {"en": "Raising timeout lets slow calls run longer without revealing why they are slow.", "id": "Menaikkan timeout membiarkan panggilan lambat berjalan lebih lama tanpa mengungkap penyebabnya."}
    ],
    keywords: [
      ["per-call timings", "waktu tiap panggilan", "Distributed tracing"],
      ["link logs per request", "menautkan log per permintaan", "Log JSON + correlation ID"]
    ],
    tip: {"en": "Combine distributed tracing for downstream timings with structured JSON logs for cross-service correlation.", "id": "Gabungkan distributed tracing untuk waktu panggilan hilir dengan log JSON terstruktur untuk korelasi lintas layanan."}
  },
  {
    id: "dva-m12",
    domain: 4,
    task: "4.2",
    source: "https://docs.aws.amazon.com/servicequotas/latest/userguide/configure-cloudwatch.html",
    select: 2,
    q: {"en": "A platform team wants proactive alerts before an account approaches its AWS Lambda regional concurrency quota, and also wants immediate email notifications whenever an AWS CodeDeploy deployment fails in production. Which two AWS monitoring configurations deliver both alerts without custom polling scripts? (Select TWO.)", "id": "Tim platform menginginkan peringatan proaktif sebelum akun mendekati kuota concurrency regional AWS Lambda, serta notifikasi email segera setiap kali deployment AWS CodeDeploy gagal di produksi. Dua konfigurasi pemantauan AWS mana yang memberikan kedua peringatan tanpa skrip polling kustom? (Pilih DUA.)"},
    options: [
      {"en": "Run a daily AWS CLI script via cron on EC2", "id": "Jalankan skrip AWS CLI harian lewat cron di EC2"},
      {"en": "Inspect CloudTrail events manually every morning", "id": "Periksa event CloudTrail secara manual tiap pagi"},
      {"en": "Set a CloudWatch alarm on quota usage metrics", "id": "Pasang alarm CloudWatch pada metrik pemakaian kuota"},
      {"en": "Log CodeDeploy API calls in an AWS CloudTrail trail", "id": "Catat panggilan API CodeDeploy di trail AWS CloudTrail"},
      {"en": "Route CodeDeploy failure events via EventBridge to SNS", "id": "Rutekan event gagal CodeDeploy lewat EventBridge ke SNS"}
    ],
    answer: [2, 4],
    why: {"en": "Service Quotas integrates with Amazon CloudWatch usage metrics so an alarm can fire before concurrency hits the quota ceiling, and an Amazon EventBridge rule matching CodeDeploy Deployment State-change FAILURE events can notify subscribers through Amazon SNS immediately.", "id": "Service Quotas terintegrasi dengan metrik pemakaian Amazon CloudWatch agar alarm menyala sebelum concurrency menyentuh batas kuota, sedangkan aturan Amazon EventBridge untuk event gagal CodeDeploy langsung mengirim notifikasi lewat Amazon SNS."},
    wrong: [
      {"en": "A daily cron script adds custom polling overhead and misses real-time failures.", "id": "Skrip cron harian menambah beban polling kustom dan melewatkan kegagalan real-time."},
      {"en": "Manual morning reviews are reactive rather than proactive alerts.", "id": "Pemeriksaan manual pagi hari bersifat reaktif, bukan peringatan proaktif."},
      {"en": "", "id": ""},
      {"en": "CloudTrail records management API calls rather than pushing real-time deployment failure alerts to SNS.", "id": "CloudTrail mencatat panggilan API manajemen, bukan mendorong notifikasi gagal deployment secara real-time ke SNS."},
      {"en": "", "id": ""}
    ],
    keywords: [
      ["approaches its AWS Lambda regional concurrency quota", "mendekati kuota concurrency regional AWS Lambda", "Alarm usage quota"],
      ["CodeDeploy deployment fails", "deployment AWS CodeDeploy gagal", "EventBridge ke SNS"]
    ],
    tip: {"en": "Alarm on CloudWatch usage metrics for quotas and use EventBridge-to-SNS rules for deployment events.", "id": "Pasang alarm metrik pemakaian CloudWatch untuk kuota dan aturan EventBridge ke SNS untuk event deployment."}
  },
  {
    id: "dva-m13",
    domain: 4,
    task: "4.3",
    source: "https://docs.aws.amazon.com/amazondynamodb/latest/APIReference/API_BatchGetItem.html",
    select: 2,
    q: {"en": "A product-details Lambda function fetches 25 related item records from Amazon DynamoDB on every page view by running 25 sequential GetItem requests. Each item is 18 KB, although the page displays only title and price (under 200 bytes). Latency and network payload overhead are high. Which two DynamoDB SDK optimizations cut round trips and response payload size? (Select TWO.)", "id": "Fungsi Lambda detail produk mengambil 25 record item terkait dari Amazon DynamoDB di tiap kunjungan halaman dengan menjalankan 25 permintaan GetItem berurutan. Tiap item berukuran 18 KB, padahal halaman hanya menampilkan judul dan harga (di bawah 200 byte). Latensi dan ukuran payload jaringan tinggi. Dua optimasi SDK DynamoDB mana yang memangkas round trip dan ukuran payload respons? (Pilih DUA.)"},
    options: [
      {"en": "Combine lookups into a BatchGetItem call", "id": "Gabungkan pencarian ke satu panggilan BatchGetItem"},
      {"en": "Replace GetItem calls with a full table Scan", "id": "Ganti panggilan GetItem dengan Scan seluruh tabel"},
      {"en": "Enable strongly consistent reads on every item", "id": "Aktifkan strongly consistent read pada tiap item"},
      {"en": "Specify a ProjectionExpression for needed fields", "id": "Tentukan ProjectionExpression untuk field yang perlu"},
      {"en": "Duplicate the full 18 KB item in a new GSI", "id": "Duplikasi seluruh item 18 KB ke GSI baru"}
    ],
    answer: [0, 3],
    why: {"en": "BatchGetItem retrieves up to 100 items in parallel in a single network request (checking UnprocessedKeys for retries), and ProjectionExpression returns only title and price over the wire to cut network transfer and deserialization time.", "id": "BatchGetItem mengambil hingga 100 item secara paralel dalam satu permintaan jaringan (dengan memeriksa UnprocessedKeys untuk retry), sedangkan ProjectionExpression hanya mengirim judul dan harga lewat jaringan untuk memangkas transfer dan deserialisasi."},
    wrong: [
      {"en": "", "id": ""},
      {"en": "Scanning the entire table reads unrelated items and dramatically raises cost and latency.", "id": "Scan seluruh tabel membaca item tak terkait dan menaikkan biaya serta latensi drastis."},
      {"en": "Strong consistency doubles RCU usage without reducing round trips or payload size.", "id": "Strong consistency menggandakan RCU tanpa mengurangi round trip atau ukuran payload."},
      {"en": "", "id": ""},
      {"en": "Projecting full 18 KB items into a GSI duplicates storage and write costs.", "id": "Menyalin seluruh item 18 KB ke GSI menggandakan biaya penyimpanan dan tulis."}
    ],
    keywords: [
      ["25 sequential GetItem requests", "25 permintaan GetItem berurutan", "BatchGetItem"],
      ["displays only title and price", "hanya menampilkan judul dan harga", "ProjectionExpression"]
    ],
    tip: {"en": "Use BatchGetItem to cut network round trips and ProjectionExpression to trim wire payload size.", "id": "Pakai BatchGetItem untuk memangkas round trip jaringan dan ProjectionExpression untuk memperkecil payload."}
  },
  {
    id: "dva-m14",
    domain: 4,
    task: "4.3",
    source: "https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-batch-api-actions.html",
    select: 2,
    q: {"en": "A high-throughput telemetry pipeline sends 50 million small JSON events per day through an Amazon SQS standard queue. Producers call SendMessage once per event, and EC2 workers receive and delete messages one at a time, driving up SQS per-request billing and CPU overhead. Which two SQS API optimizations reduce total request volume significantly? (Select TWO.)", "id": "Pipeline telemetri ber-throughput tinggi mengirim 50 juta event JSON kecil per hari lewat antrean standar Amazon SQS. Produsen memanggil SendMessage satu kali per event, dan worker EC2 menerima serta menghapus pesan satu per satu sehingga tagihan per permintaan SQS dan beban CPU membengkak. Dua optimasi API SQS mana yang menurunkan total volume permintaan secara signifikan? (Pilih DUA.)"},
    options: [
      {"en": "Switch the queue to FIFO with content deduplication", "id": "Ubah antrean ke FIFO dengan deduplikasi konten"},
      {"en": "Group up to 10 items using SendMessageBatch", "id": "Kelompokkan hingga 10 item lewat SendMessageBatch"},
      {"en": "Lower MessageRetentionPeriod to sixty seconds", "id": "Turunkan MessageRetentionPeriod menjadi enam puluh detik"},
      {"en": "Set WaitTimeSeconds to zero on every poll", "id": "Atur WaitTimeSeconds ke nol di tiap polling"},
      {"en": "Poll up to 10 items and call DeleteMessageBatch", "id": "Ambil hingga 10 item lalu panggil DeleteMessageBatch"}
    ],
    answer: [1, 4],
    why: {"en": "SQS batch APIs (SendMessageBatch and DeleteMessageBatch) and setting MaxNumberOfMessages to 10 on ReceiveMessage let producers and workers handle up to 10 messages per API request (within the 1 MiB batch payload limit), reducing SQS request volume up to 10x.", "id": "API batch SQS (SendMessageBatch dan DeleteMessageBatch) serta MaxNumberOfMessages=10 pada ReceiveMessage memungkinkan produsen dan worker memproses hingga 10 pesan per panggilan API (dalam batas payload batch 1 MiB), menurunkan volume permintaan hingga 10x."},
    wrong: [
      {"en": "FIFO queues cost more per request and do not reduce the number of API calls.", "id": "Antrean FIFO bertarif lebih tinggi per permintaan dan tidak mengurangi jumlah panggilan API."},
      {"en": "", "id": ""},
      {"en": "Shorter retention risks dropping unprocessed messages without reducing API calls.", "id": "Retensi singkat berisiko menghilangkan pesan belum diproses tanpa mengurangi panggilan API."},
      {"en": "Short polling (WaitTimeSeconds 0) increases empty ReceiveMessage calls.", "id": "Short polling (WaitTimeSeconds 0) justru menambah panggilan ReceiveMessage kosong."},
      {"en": "", "id": ""}
    ],
    keywords: [
      ["SendMessage once per event", "SendMessage satu kali per event", "Batch kirim"],
      ["receive and delete messages one at a time", "menerima serta menghapus pesan satu per satu", "Batch terima dan hapus"]
    ],
    tip: {"en": "Use SQS batch send, receive (up to 10), and batch delete to cut request volume dramatically.", "id": "Pakai kirim batch, terima hingga 10, dan hapus batch di SQS untuk memangkas volume permintaan drastis."}
  },
  {
    id: "dva-m15",
    domain: 2,
    task: "2.1",
    source: "https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/private-content-signed-urls.html",
    select: 2,
    q: {"en": "An online course platform distributes private paid video files globally from Amazon S3 through Amazon CloudFront. Viewers must only access a specific video for a short time window via edge locations, and direct requests to the underlying S3 bucket URL must be blocked. Which two controls should the developer combine? (Select TWO.)", "id": "Platform kursus online mendistribusikan file video berbayar privat secara global dari Amazon S3 melalui Amazon CloudFront. Penonton hanya boleh mengakses satu video tertentu dalam jendela waktu singkat lewat lokasi edge, dan akses langsung ke URL bucket S3 asal harus diblokir. Dua kontrol mana yang harus digabungkan developer? (Pilih DUA.)"},
    options: [
      {"en": "Issue S3 presigned URLs pointing directly to S3", "id": "Terbitkan presigned URL S3 yang menunjuk langsung ke S3"},
      {"en": "Issue CloudFront signed URLs with trusted key groups", "id": "Terbitkan signed URL CloudFront dengan trusted key group"},
      {"en": "Restrict S3 bucket access with CloudFront OAC", "id": "Batasi akses bucket S3 memakai CloudFront OAC"},
      {"en": "Forward all headers in a CloudFront origin policy", "id": "Teruskan semua header di origin policy CloudFront"},
      {"en": "Enable S3 Transfer Acceleration on the video bucket", "id": "Aktifkan S3 Transfer Acceleration pada bucket video"}
    ],
    answer: [1, 2],
    why: {"en": "CloudFront signed URLs backed by a trusted key group enforce time-limited viewer access at edge locations, while Origin Access Control (OAC) with a matching S3 bucket policy ensures only the CloudFront distribution can read objects from S3.", "id": "Signed URL CloudFront berbasis trusted key group menegakkan akses penonton berbatas waktu di lokasi edge, sedangkan Origin Access Control (OAC) dengan bucket policy S3 memastikan hanya distribusi CloudFront yang boleh membaca objek S3."},
    wrong: [
      {"en": "Direct S3 presigned URLs bypass CloudFront edge caching and allow direct bucket URL access.", "id": "Presigned URL langsung ke S3 melewati cache edge CloudFront dan membuka akses URL bucket langsung."},
      {"en": "", "id": ""},
      {"en": "", "id": ""},
      {"en": "Origin request policies control forwarded headers rather than signing viewer links or blocking direct S3 access.", "id": "Origin request policy mengatur header yang diteruskan, bukan menandatangani tautan atau memblokir akses langsung S3."},
      {"en": "Transfer Acceleration speeds direct S3 transfers rather than locking S3 behind CloudFront.", "id": "Transfer Acceleration mempercepat transfer langsung ke S3, bukan mengunci S3 di belakang CloudFront."}
    ],
    keywords: [
      ["short time window via edge locations", "jendela waktu singkat lewat lokasi edge", "CloudFront signed URL"],
      ["direct requests to the underlying S3 bucket", "akses langsung ke URL bucket S3", "Origin Access Control"]
    ],
    tip: {"en": "Pair CloudFront signed URLs for time-limited viewer access with OAC to lock down S3.", "id": "Pasangkan signed URL CloudFront untuk akses penonton berbatas waktu dengan OAC untuk mengunci S3."}
  }
];
