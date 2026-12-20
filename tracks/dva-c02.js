/* Data materi AWS Certified Developer - Associate (DVA-C02)
   Selaras dengan exam-topics-dva-c02.md (4 domain, task 1.1–4.3, dan kamus layanan). */
window.TRACK_DVA = {
  code: 'DVA-C02',
  name: 'AWS Certified Developer - Associate',
  note: 'Peta 4 domain pengembangan aplikasi AWS tingkat Associate: pengembangan dengan layanan AWS, keamanan aplikasi, deployment CI/CD, serta troubleshooting & optimasi.',
  hero: {
    title: 'Empat domain, satu alur developer AWS',
    lead: 'Mulai dengan menulis kode aplikasi cloud-native, API, Lambda, dan data store yang tangguh (Domain 1), amankan autentikasi, enkripsi, dan data sensitif langsung di dalam kode (Domain 2), kemas, uji otomatis, dan rilis lewat pipeline CI/CD & IaC (Domain 3), lalu lacak bug, tambah observabilitas, dan tuning performa di produksi (Domain 4). Klik domain mana saja untuk lompat ke materinya.',
    loop: '<b>↺ Alurnya berputar:</b> temuan trace X-Ray, log CloudWatch, dan bottleneck performa di Domain 4 langsung jadi masukan untuk memperbaiki kode, query data store, dan strategi caching kembali ke <b>Domain 1</b>.'
  },
  domains: [
    {
      id: 'dva-d1',
      n: 1,
      name: 'Development with AWS Services',
      idn: 'Pengembangan Aplikasi AWS',
      weight: '32%',
      one: 'Bangun kode cloud-native, API Gateway, messaging/event (SQS, SNS, EventBridge, Kinesis), fungsi AWS Lambda, serta data store & cache (DynamoDB, DAX, ElastiCache).',
      to: 'Setelah kode, API, Lambda, dan database jalan, kunci autentikasi, enkripsi, dan rahasia aplikasinya di Domain 2.',
      intro: 'Domain terbesar di DVA-C02 (32%). Fokusnya ke praktik nyata developer: mendesain komponen stateless & loosely coupled, bikin API yang solid, memaksimalkan AWS Lambda (konfigurasi, VPC, error handling, tuning), serta memilih kunci, indeks, kapasitas RCU/WCU, dan cache di DynamoDB maupun data store lain.',
      from: 'Titik awal siklus hidup aplikasi. Semua aturan keamanan, pipeline CI/CD, dan debugging di domain berikutnya berangkat dari desain kode dan layanan AWS di sini.',
      next: '<b>Domain 2:</b> setiap API, fungsi Lambda, dan koneksi database wajib memakai autentikasi token/IAM role, enkripsi KMS, serta manajemen rahasia yang aman.',
      flows: [
        {
          t: 'Arsitektur aplikasi cloud-native & decoupled di AWS',
          s: [
            ['API & Edge', 'API Gateway (REST/HTTP/WS) · AppSync · CloudFront'],
            ['Decouple & Event', 'SQS (queue + DLQ) · SNS (fan-out) · EventBridge · Kinesis'],
            ['Compute & Alur', 'AWS Lambda (sync/async/ESM) · Step Functions · ECS/Fargate'],
            ['Data & Cache', 'DynamoDB (+ DAX) · ElastiCache · RDS/Aurora · S3 · OpenSearch']
          ],
          lp: '<b>Pola klasik developer:</b> bikin tier aplikasi <b>stateless</b> (simpan session di ElastiCache/DynamoDB), pisahkan proses lambat pakai <b>SQS/EventBridge</b>, dan pastikan handler selalu <b>idempotent</b>.'
        },
        {
          t: 'Siklus eksekusi AWS Lambda & penanganan error',
          s: [
            ['Init (Cold Start)', 'Download kode · runtime init · jalankan kode di luar handler'],
            ['Invoke (Warm)', 'Handler menerima event · reuse koneksi SDK/DB · /tmp 512 MB–10 GB'],
            ['Error Handling', 'Sync → klien retry · Async → 2× retry + Destination/DLQ · ESM → batch/bisect'],
            ['Optimasi', 'Naikkan RAM (CPU ikut naik) · Provisioned Concurrency · SnapStart']
          ],
          lp: '<b>Aturan penting:</b> <b>DLQ (SQS/SNS)</b> di Lambda hanya untuk <b>async invocation</b>; untuk stream/SQS pakai <b>Event Source Mapping</b> (<code>ReportBatchItemFailures</code>, bisect on error, on-failure destination).'
        }
      ],
      tasks: [
        {
          c: '1.1',
          t: 'Mengembangkan kode aplikasi yang berjalan di AWS',
          d: 'Pola arsitektur cloud-native, API Gateway, messaging & event-driven (SQS, SNS, EventBridge, Kinesis), AWS SDK, unit test, Amazon Q Developer, dan pola ketahanan kode.',
          p: [
            '<b>Pola Arsitektur &amp; Decoupling</b>: bedakan <b>monolithic</b> (satu unit rapat) vs <b>microservices</b> (layanan kecil independen) dan <b>tightly coupled</b> vs <b>loosely coupled</b> (dipisah antrean/event agar satu layanan down tidak menjatuhkan layanan lain). Pahami <b>choreography</b> (tiap layanan bereaksi mandiri ke event via <b>EventBridge/SNS/SQS</b>) vs <b>orchestration</b> (alur dikoordinasikan terpusat oleh <b>AWS Step Functions</b>), serta pola <b>fan-out</b> (1 topik <b>SNS</b> mengirim salinan pesan ke banyak antrean <b>SQS</b>). Jaga tier aplikasi tetap <b>stateless</b> (simpan session di <b>ElastiCache</b> atau <b>DynamoDB</b>, bukan di memori lokal server) dan bedakan panggilan <b>synchronous</b> (klien menunggu respons, mis. API Gateway) vs <b>asynchronous</b> (lepas ke antrean/event).',
            '<b>Amazon API Gateway (Create, Extend &amp; Maintain API)</b>: pilih <b>REST API</b> (fitur lengkap: VTL mapping templates, request validation, caching, usage plans, WAF), <b>HTTP API</b> (lebih murah &amp; latensi rendah, JWT/OIDC native, tanpa VTL/cache/usage plans), atau <b>WebSocket API</b> (koneksi dua arah persisten untuk chat/notifikasi real-time). Kuasai <b>stages &amp; stage variables</b>, <b>canary release</b>, <b>custom domains + base path mappings</b>, <b>mapping templates (VTL, khusus REST)</b> untuk ubah request/response &amp; override status code, <b>request validation</b>, <b>CORS</b> (header <code>Access-Control-Allow-Origin</code> + <code>OPTIONS</code>), <b>usage plans &amp; API keys</b> (ingat: <b>API key bukan autentikasi/otorisasi</b>, hanya untuk throttling/quota), <b>caching</b> (TTL default <b>300 dtk</b>, maks <b>3.600 dtk</b>), <b>integration timeout 29 detik secara default</b>, dan kode error klasik: <b>502 Bad Gateway</b> (format respons Lambda proxy salah), <b>504 Gateway Timeout</b> (backend melewati timeout), <b>429 Too Many Requests</b> (kena throttling).',
            '<b>Messaging, EventBridge &amp; Streaming</b>: gunakan <b>Amazon SQS</b> untuk antrean decoupling — <b>Visibility Timeout</b> default <b>30 dtk</b> (maks <b>12 jam</b>), retensi pesan default <b>4 hari</b> (maks <b>14 hari</b>), <b>Long Polling</b> <code>WaitTimeSeconds</code> hingga <b>20 dtk</b> (hemat biaya &amp; cegah empty receive), <b>Delay Queue</b> hingga <b>15 menit</b>, <b>DLQ</b> lewat <code>maxReceiveCount</code>, dan <b>SQS FIFO</b> memakai <code>MessageGroupId</code> + jendela deduplikasi <b>5 menit</b>. Gunakan <b>Amazon SNS</b> untuk pub/sub fan-out dengan <b>filter policies</b> (berbasis atribut pesan atau payload JSON). Gunakan <b>Amazon EventBridge</b> untuk event-driven architecture dengan <b>rules/event patterns</b>, <b>EventBridge Pipes</b> (point-to-point + filter/enrichment), <b>EventBridge Scheduler</b>, <b>archive &amp; replay</b>, dan <b>Schema Registry</b>. Untuk aliran data real-time berurutan per partition key dengan kemampuan replay, pakai <b>Amazon Kinesis Data Streams</b> (1 shard provisioned = 1 MB/s tulis, 2 MB/s baca; atau mode On-Demand; <i>Enhanced Fan-Out</i> 2 MB/s/konsumer).',
            '<b>AWS SDK, Ketahanan Kode, Unit Test &amp; Amazon Q Developer</b>: panggil layanan AWS (Java, C#, Python, JS/TS, Go) lewat <b>AWS SDK</b> (manfaatkan paginator &amp; rantai kredensial default IAM role — jangan hardcode key). Untuk integrasi pihak ketiga atau API AWS yang bisa throttling, terapkan <b>idempotency</b>, <b>circuit breaker</b>, dan <b>retry + exponential backoff + jitter</b> — mini-pola: <code>wait = min(cap, base * 2**attempt) * random(0, 1)</code> (hindari retry badai bersamaan / <i>thundering herd</i>). Jalankan <b>unit test</b> lokal dengan mocking SDK serta <b>AWS SAM</b> (<code>sam local invoke</code>, <code>sam local start-api</code>), dan manfaatkan <b>Amazon Q Developer</b> untuk saran kode inline, penjelasan kode, refactoring, dan pemindaian keamanan langsung di IDE.',
            '<b>Tabel Keputusan Amazon API Gateway (REST vs HTTP vs WebSocket):</b><div class="scroll"><table class="stack"><thead><tr><th>Tipe API</th><th>Protokol &amp; Arah</th><th>Fitur Khas</th><th>Kapan Dipilih</th></tr></thead><tbody><tr><td data-l="Tipe API">REST API</td><td data-l="Protokol &amp; Arah">HTTP/HTTPS (request-response)</td><td data-l="Fitur Khas">VTL mapping templates, request validation, response cache (300–3.600 dtk), Usage Plans + API Keys, WAF, Private API, Canary</td><td data-l="Kapan Dipilih">Butuh transformasi payload VTL, caching bawaan, usage plan per klien, atau endpoint Private VPC</td></tr><tr><td data-l="Tipe API">HTTP API</td><td data-l="Protokol &amp; Arah">HTTP/HTTPS (request-response)</td><td data-l="Fitur Khas">Latensi lebih rendah &amp; biaya lebih hemat; JWT/OIDC &amp; IAM authorizer native, auto-deploy stage; <b>tanpa</b> VTL/cache/usage plans</td><td data-l="Kapan Dipilih">Proxy ringan ke Lambda atau HTTP/ALB dengan biaya termurah &amp; butuh validasi JWT cepat</td></tr><tr><td data-l="Tipe API">WebSocket API</td><td data-l="Protokol &amp; Arah">Stateful full-duplex (<code>wss://</code>)</td><td data-l="Fitur Khas">Route <code>$connect</code>, <code>$disconnect</code>, <code>$default</code>; server bisa push pesan balik lewat <code>connectionId</code></td><td data-l="Kapan Dipilih">Aplikasi chat real-time, kolaborasi live, dashboard streaming, atau notifikasi push dua arah</td></tr></tbody></table></div>',
            '<b>Tabel Keputusan Messaging &amp; Event AWS (SQS vs SNS vs EventBridge vs Kinesis):</b><div class="scroll"><table class="stack"><thead><tr><th>Layanan</th><th>Model &amp; Retensi</th><th>Urutan &amp; Filtering</th><th>Kapan Dipilih</th></tr></thead><tbody><tr><td data-l="Layanan">Amazon SQS</td><td data-l="Model &amp; Retensi">Pull queue (1 pesan → 1 worker) · retensi 4–14 hari · visibility 30 dtk–12 jam</td><td data-l="Urutan &amp; Filtering">FIFO: urutan ketat per <code>MessageGroupId</code> + dedup 5 mnt · DLQ via <code>maxReceiveCount</code></td><td data-l="Kapan Dipilih">Decoupling produser–konsumer, meredam lonjakan beban, atau antrean kerja asinkron</td></tr><tr><td data-l="Layanan">Amazon SNS</td><td data-l="Model &amp; Retensi">Push pub/sub (1 → banyak subscriber) · tanpa retensi antrean</td><td data-l="Urutan &amp; Filtering">Filter policy (atribut atau payload JSON) · SNS FIFO → SQS FIFO</td><td data-l="Kapan Dipilih">Fan-out satu pesan ke banyak antrean SQS, Lambda, email/SMS, atau webhook sekaligus</td></tr><tr><td data-l="Layanan">Amazon EventBridge</td><td data-l="Model &amp; Retensi">Event bus serverless · Archive &amp; Replay · Pipes &amp; Scheduler</td><td data-l="Urutan &amp; Filtering">Routing berbasis konten JSON (event patterns) lintas AWS, custom app &amp; SaaS + Schema Registry</td><td data-l="Kapan Dipilih">Arsitektur event-driven kompleks, integrasi SaaS, routing fleksibel, atau replay event</td></tr><tr><td data-l="Layanan">Kinesis Data Streams</td><td data-l="Model &amp; Retensi">Stream real-time berbasis shard · retensi 24 jam–365 hari (replayable)</td><td data-l="Urutan &amp; Filtering">Urut per <code>PartitionKey</code> · banyak konsumer paralel (Enhanced Fan-Out 2 MB/s/konsumer)</td><td data-l="Kapan Dipilih">Clickstream/IoT/log berkecepatan tinggi dengan banyak konsumer real-time &amp; replay</td></tr></tbody></table></div>'
          ],
          k: [
            ['transform request/response or override status code in API GW', '→ REST API Mapping Templates (VTL)'],
            ['cheapest low-latency JWT API proxy to Lambda', '→ API Gateway HTTP API'],
            ['API Gateway returns 502 / 504 / 429', '→ 502 format Lambda salah · 504 timeout (>29 dtk default) · 429 throttling'],
            ['API keys & usage plans for authentication?', '→ Salah! API key bukan auth — pakai IAM / Cognito / Lambda Authorizer'],
            ['reduce SQS empty receives and polling cost', '→ SQS Long Polling (WaitTimeSeconds hingga 20)'],
            ['SQS message reprocessed before worker finishes', '→ naikkan Visibility Timeout (default 30 dtk, maks 12 jam)'],
            ['strict order & deduplication in SQS', '→ SQS FIFO (MessageGroupId + dedup 5 menit)'],
            ['route events from SaaS/custom apps + archive & replay', '→ Amazon EventBridge'],
            ['handle intermittent throttling / 5xx from third-party API', '→ Exponential backoff + jitter & circuit breaker'],
            ['AI coding assistant for code suggestions & security scan', '→ Amazon Q Developer']
          ],
          s: ['Amazon API Gateway', 'Amazon SQS', 'Amazon SNS', 'Amazon EventBridge', 'Amazon Kinesis Data Streams', 'AWS Step Functions', 'AWS SAM', 'Amazon Q Developer', 'AWS SDK']
        },
        {
          c: '1.2',
          t: 'Mengembangkan kode untuk AWS Lambda',
          d: 'Akses VPC dari Lambda, konfigurasi batas & parameter, model invokasi & error handling (ESM/Destination/DLQ), testing, integrasi, tuning performa, dan pemrosesan real-time.',
          p: [
            '<b>Konfigurasi &amp; Batas Penting Lambda</b>: <b>Timeout</b> maks <b>900 detik (15 menit)</b>. <b>Memory</b> <b>128–10.240 MB</b> — menaikkan memori otomatis menaikkan alokasi vCPU dan bandwidth jaringan. Storage sementara <code>/tmp</code> <b>512 MB–10 GB</b> (mount <b>Amazon EFS</b> jika butuh ruang bersama/persisten &gt; 10 GB). <b>Environment variables</b> total maks <b>4 KB</b> (pakai <b>KMS encryption helpers</b> untuk mengenkripsi nilai sensitif). Paket deployment: <b>50 MB</b> zipped (upload langsung), <b>250 MB</b> unzipped termasuk <b>maks 5 Lambda Layers</b>, atau <b>Container Image hingga 10 GB</b> (dari Amazon ECR). <b>Lambda Extensions</b> berjalan di dalam lingkungan eksekusi untuk agen observabilitas/keamanan. <b>Versions</b> bersifat <i>immutable</i>, sedangkan <b>Aliases</b> (mis. <code>prod</code>) menunjuk versi dan mendukung <i>weighted traffic shifting</i> (canary).',
            '<b>Akses Resource Privat di VPC</b>: hubungkan Lambda ke private subnet &amp; Security Group agar bisa mengakses RDS, ElastiCache, atau API internal lewat <b>ENI (Hyperplane ENI)</b>. Ingat: begitu Lambda masuk VPC, ia <b>tidak punya akses internet secara default</b> — butuh <b>NAT Gateway</b> di public subnet untuk akses internet keluar, atau <b>VPC Endpoints (Gateway/Interface)</b> untuk akses privat ke layanan AWS seperti S3, DynamoDB, atau Secrets Manager.',
            '<b>Event Lifecycle &amp; Error Handling (Sync, Async, Event Source Mapping)</b>: pola error berbeda total di tiap tipe invokasi! <b>Synchronous</b> (API GW, ALB): error langsung balik ke pemanggil, pemanggil yang retry. <b>Asynchronous</b> (S3, SNS, EventBridge): Lambda otomatis retry <b>2 kali</b> secara default (event age maks <b>6 jam</b>); gunakan <b>Lambda Destinations</b> (bisa <i>on-success</i> &amp; <i>on-failure</i> ke SQS/SNS/Lambda/EventBridge dengan konteks lengkap) atau <b>DLQ (SQS/SNS)</b> — <i>DLQ hanya untuk async invocation</i>. <b>Event Source Mapping / ESM</b> (SQS, Kinesis, DynamoDB Streams): Lambda melakukan polling dalam batch (atur <b>Batch Size</b> &amp; <b>Batching Window</b>); untuk stream aktifkan <b>Bisect Batch on Function Error</b> + <b>On-Failure Destination</b>; untuk SQS/stream aktifkan <b><code>ReportBatchItemFailures</code></b> agar hanya item yang gagal yang diulang, bukan seluruh batch! Mini-contoh respons partial batch: <code>return {"batchItemFailures": [{"itemIdentifier": failed_id}]}</code>.',
            '<b>Concurrency, Tuning Performa, Testing &amp; Real-Time Processing</b>: kuota default concurrency per akun/Region adalah <b>1.000</b> (soft limit). Bedakan <b>Reserved Concurrency</b> (menjamin sekaligus membatasi maks eksekusi satu fungsi agar tidak membanjiri DB downstream) vs <b>Provisioned Concurrency</b> (menyiapkan execution environment hangat untuk menghilangkan <i>cold start</i>). Gunakan <b>Lambda SnapStart</b> untuk memangkas <i>cold start</i> lewat snapshot inisialisasi yang sudah dipre-warm. Optimalkan kode dengan menginisialisasi SDK client &amp; koneksi DB <b>di luar handler</b> agar dipakai ulang di <i>warm invocation</i> — mini-pola: <code>ddb = boto3.client("dynamodb") # global init</code> lalu <code>def handler(event, ctx): ...</code>. Gunakan <b>AWS Lambda Powertools</b> untuk structured logging, metrics (EMF), dan tracing X-Ray, uji lokal dengan <b>AWS SAM</b>, serta manfaatkan Lambda untuk transformasi data near real-time dari Kinesis, DynamoDB Streams, S3, dan Data Firehose.',
            '<b>Tabel Keputusan Tipe Invokasi Lambda &amp; Penanganan Error:</b><div class="scroll"><table class="stack"><thead><tr><th>Tipe Invokasi</th><th>Contoh Pemicu</th><th>Retry &amp; Alur Error</th><th>Fitur Kunci Ujian</th></tr></thead><tbody><tr><td data-l="Tipe Invokasi">Synchronous</td><td data-l="Contoh Pemicu">API Gateway, ALB, CloudFront, SDK <code>RequestResponse</code></td><td data-l="Retry &amp; Alur Error">Tidak ada retry otomatis di Lambda; error langsung kembali ke klien</td><td data-l="Fitur Kunci Ujian">Tangani error &amp; status code di kode; klien yang melakukan backoff/retry</td></tr><tr><td data-l="Tipe Invokasi">Asynchronous</td><td data-l="Contoh Pemicu">S3 Events, SNS, EventBridge, SDK <code>Event</code></td><td data-l="Retry &amp; Alur Error">Antrean internal + <b>2× retry default</b> (max event age hingga <b>6 jam</b>)</td><td data-l="Fitur Kunci Ujian"><b>Lambda Destinations</b> (on-success &amp; on-failure) atau <b>DLQ (SQS/SNS, khusus async)</b>; wajib idempotent</td></tr><tr><td data-l="Tipe Invokasi">Event Source Mapping (SQS)</td><td data-l="Contoh Pemicu">Amazon SQS (Standard &amp; FIFO)</td><td data-l="Retry &amp; Alur Error">Poller menarik batch; item gagal kembali ke SQS setelah visibility timeout → pindah ke <b>SQS DLQ</b></td><td data-l="Fitur Kunci Ujian"><b><code>ReportBatchItemFailures</code></b> agar item sukses tidak diproses ulang; Visibility Timeout ≥ 6× Lambda timeout</td></tr><tr><td data-l="Tipe Invokasi">Event Source Mapping (Streams)</td><td data-l="Contoh Pemicu">Kinesis Data Streams, DynamoDB Streams</td><td data-l="Retry &amp; Alur Error">Retry per shard sampai sukses/expired (bisa memblokir shard!)</td><td data-l="Fitur Kunci Ujian"><b>Batch Size/Window</b>, <b>Bisect Batch on Function Error</b>, <b>On-Failure Destination</b>, <code>ReportBatchItemFailures</code></td></tr></tbody></table></div>'
          ],
          k: [
            ['Lambda in VPC cannot reach external internet API', '→ pasang NAT Gateway di public subnet + route table private subnet'],
            ['reduce Lambda cold starts without always paying for idle capacity', '→ AWS Lambda SnapStart (atau Provisioned Concurrency untuk latensi ketat)'],
            ['prevent Lambda from overwhelming downstream RDS database', '→ Reserved Concurrency (+ Amazon RDS Proxy)'],
            ['send both success and failure async payloads with metadata', '→ Lambda Destinations (on-success / on-failure)'],
            ['avoid reprocessing entire SQS/Kinesis batch when 1 record fails', '→ ReportBatchItemFailures (partial batch response)'],
            ['poison-pill record blocking a Kinesis / DynamoDB Stream shard', '→ Bisect Batch on Function Error + MaximumRetryAttempts + On-Failure Destination'],
            ['share common dependencies across multiple Lambda functions', '→ Lambda Layers (maks 5 layers, total 250 MB unzipped)'],
            ['package > 250 MB dependencies for Lambda', '→ Lambda Container Image di Amazon ECR (hingga 10 GB)'],
            ['faster CPU / shorter execution time in Lambda', '→ naikkan alokasi Memory (128–10.240 MB, CPU ikut naik)'],
            ['structured logs, EMF metrics, and X-Ray tracing helper library', '→ Powertools for AWS Lambda']
          ],
          s: ['AWS Lambda', 'Amazon VPC', 'Amazon ECR', 'Amazon EFS', 'Amazon SQS', 'Amazon SNS', 'Amazon Kinesis Data Streams', 'Amazon DynamoDB Streams', 'AWS SAM', 'Powertools for AWS Lambda']
        },
        {
          c: '1.3',
          t: 'Menggunakan data store dalam pengembangan aplikasi',
          d: 'Desain partition key & indeks DynamoDB, hitungan kapasitas RCU/WCU, Query vs Scan, konsistensi, transaksi, TTL, caching (DAX & ElastiCache), serta data store khusus.',
          p: [
            '<b>Desain Kunci DynamoDB &amp; Indeks (GSI vs LSI)</b>: ukuran maks 1 item DynamoDB adalah <b>400 KB</b> (simpan file besar di <b>Amazon S3</b> dan taruh URL/pointer-nya di DynamoDB). Pilih <b>Partition Key berkardinalitas tinggi</b> (mis. <code>user_id</code>/<code>order_id</code>) agar trafik merata dan tidak terjadi <b>hot partition</b> (tambahkan <i>write sharding/suffix</i> bila perlu). Bedakan dua jenis secondary index: <b>GSI (Global Secondary Index)</b> boleh punya partition &amp; sort key berbeda, punya kapasitas RCU/WCU sendiri, <b>bisa ditambah/dihapus kapan saja</b>, tetapi <b>hanya mendukung eventually consistent reads</b>; sedangkan <b>LSI (Local Secondary Index)</b> memakai partition key sama + sort key berbeda, berbagi kapasitas tabel utama, mendukung <b>strongly consistent reads</b>, <b>HANYA bisa dibuat saat tabel pertama kali dibuat</b>, dan batas <b>10 GB per nilai partition key</b>.',
            '<b>Model Konsistensi, Query vs Scan &amp; Paginasi</b>: di DynamoDB, default baca adalah <b>Eventually Consistent</b> (hemat setengah RCU), atau pilih <b>Strongly Consistent</b> bila wajib membaca data paling mutakhir. Selalu utamakan <b><code>Query</code></b> (membaca langsung memakai partition key + kondisi sort key) daripada <b><code>Scan</code></b> (memindai seluruh tabel — lambat &amp; boros RCU; jika terpaksa, gunakan <b>Parallel Scan</b> dengan <code>Segment</code> &amp; <code>TotalSegments</code>). Gunakan <b><code>ProjectionExpression</code></b> untuk menghemat transfer jaringan (tidak mengurangi RCU) dan ingat <b><code>FilterExpression</code> diterapkan SETELAH item dibaca</b> (tetap memakan RCU penuh!). Untuk hasil &gt; 1 MB, lakukan paginasi memakai <b><code>LastEvaluatedKey</code></b> yang dikirim kembali sebagai <code>ExclusiveStartKey</code>.',
            '<b>Operasi Lanjutan, Serialisasi &amp; Lifecycle Data</b>: lakukan serialisasi/deserialisasi data (JSON/biner/DynamoDB AttributeValue) secara konsisten. Cegah penimpaan data bersamaan (<i>race condition</i>) memakai <b>Conditional Writes</b> (<code>ConditionExpression</code>) dan <b>Optimistic Locking</b> (atribut <code>version</code>: update hanya jika <code>version = :expected</code> lalu increment). Hemat round-trip memakai <b><code>BatchGetItem</code> / <code>BatchWriteItem</code></b>, dan gunakan <b><code>TransactWriteItems</code> / <code>TransactGetItems</code></b> untuk operasi ACID (biaya <b>2×</b> RCU/WCU). Aktifkan <b>DynamoDB TTL</b> untuk menghapus item kadaluwarsa otomatis di latar belakang <b>tanpa memakan WCU</b> (padukan dengan <b>DynamoDB Streams</b> untuk arsip ke S3), serta gunakan <b>S3 Lifecycle</b> untuk tiering &amp; penghapusan objek.',
            '<b>Caching (DAX vs ElastiCache) &amp; Data Store Khusus</b>: pakai <b>DynamoDB Accelerator (DAX)</b> untuk cache <i>in-memory</i> berlatensi <b>mikrodetik</b> yang kompatibel API DynamoDB (<b>write-through</b> otomatis; cocok untuk beban baca berulang — <i>bukan</i> untuk strongly consistent reads atau write-heavy). Pakai <b>Amazon ElastiCache</b> (Redis/Valkey untuk struktur data kaya, persistence, pub/sub, session store vs Memcached untuk cache sederhana multi-threaded) dengan pola <b>Lazy Loading</b> (cache miss → baca DB → isi cache) atau <b>Write-Through</b> (tulis ke DB &amp; cache bersamaan). Pilih data store sesuai pola akses: <b>Amazon OpenSearch Service</b> untuk pencarian full-text/fuzzy &amp; log, <b>Amazon RDS / Aurora</b> (+ <b>RDS Proxy</b> untuk connection pooling Lambda) untuk transaksi relasional SQL, serta <b>Amazon Athena</b> untuk query SQL ad-hoc di S3.',
            '<b>Tabel Matematika Kapasitas DynamoDB (RCU / WCU):</b><div class="scroll"><table class="stack"><thead><tr><th>Operasi</th><th>Aturan Pembulatan Ukuran</th><th>Rumus Kapasitas</th><th>Contoh Cepat</th></tr></thead><tbody><tr><td data-l="Operasi">Strongly Consistent Read</td><td data-l="Aturan Pembulatan Ukuran">Bulatkan KE ATAS ke kelipatan <b>4 KB</b></td><td data-l="Rumus Kapasitas"><code>1 RCU = 1 baca/dtk ≤ 4 KB</code> → <code>ceil(KB / 4) × req/dtk</code></td><td data-l="Contoh Cepat">10 baca/dtk item 6 KB → <code>ceil(6/4)=2</code> → <b>20 RCU</b></td></tr><tr><td data-l="Operasi">Eventually Consistent Read</td><td data-l="Aturan Pembulatan Ukuran">Bulatkan KE ATAS ke kelipatan <b>4 KB</b></td><td data-l="Rumus Kapasitas"><code>1 RCU = 2 baca/dtk ≤ 4 KB</code> → <code>ceil(KB / 4) × req/dtk ÷ 2</code></td><td data-l="Contoh Cepat">10 baca/dtk item 6 KB → <code>(2 × 10) / 2</code> → <b>10 RCU</b></td></tr><tr><td data-l="Operasi">Standard Write</td><td data-l="Aturan Pembulatan Ukuran">Bulatkan KE ATAS ke kelipatan <b>1 KB</b></td><td data-l="Rumus Kapasitas"><code>1 WCU = 1 tulis/dtk ≤ 1 KB</code> → <code>ceil(KB / 1) × req/dtk</code></td><td data-l="Contoh Cepat">10 tulis/dtk item 2,5 KB → <code>ceil(2.5)=3</code> → <b>30 WCU</b></td></tr><tr><td data-l="Operasi">Transactional Read / Write</td><td data-l="Aturan Pembulatan Ukuran">Sama (4 KB baca / 1 KB tulis)</td><td data-l="Rumus Kapasitas"><b>2× kapasitas standar</b> (2 RCU per 4 KB / 2 WCU per 1 KB)</td><td data-l="Contoh Cepat">5 transactional write/dtk item 1,2 KB → <code>2 × 2 × 5</code> → <b>20 WCU</b></td></tr></tbody></table></div>'
          ],
          k: [
            ['add a new query pattern to an existing DynamoDB table', '→ Global Secondary Index (GSI — bisa ditambah kapan saja, eventual)'],
            ['need strongly consistent reads on a secondary index', '→ Local Secondary Index (LSI — dibuat saat create table, maks 10 GB/PK)'],
            ['DynamoDB Query/Scan stops at 1 MB of data', '→ Paginasi pakai LastEvaluatedKey → ExclusiveStartKey'],
            ['prevent two users overwriting the same DynamoDB item', '→ Conditional Write / Optimistic Locking (atribut version)'],
            ['microsecond reads on DynamoDB with minimal code changes', '→ DynamoDB Accelerator (DAX, write-through)'],
            ['expire old session items in DynamoDB at zero WCU cost', '→ DynamoDB TTL (+ Streams jika perlu arsip ke S3)'],
            ['store 2 MB JSON/PDF payload linked to DynamoDB record', '→ simpan objek di S3 (item DynamoDB maks 400 KB) + simpan pointer'],
            ['full-text search / fuzzy search over product catalog', '→ Amazon OpenSearch Service'],
            ['Lambda exhausting RDS database connections', '→ Amazon RDS Proxy (connection pooling)']
          ],
          s: ['Amazon DynamoDB', 'DynamoDB Accelerator (DAX)', 'Amazon DynamoDB Streams', 'Amazon ElastiCache', 'Amazon RDS', 'Amazon Aurora', 'Amazon OpenSearch Service', 'Amazon S3', 'Amazon Athena']
        }
      ]
    },
    {
      id: 'dva-d2',
      n: 2,
      name: 'Security',
      idn: 'Keamanan Aplikasi & Data',
      weight: '26%',
      one: 'Atur autentikasi & otorisasi (Cognito, STS, IAM, API GW Authorizer), enkripsi KMS/ACM/Private CA, serta kelola secrets, env vars, dan data multi-tenant.',
      to: 'Setelah kode dan data terkunci aman, kemas artefak, uji otomatis, dan rilis lewat CI/CD & IaC di Domain 3.',
      intro: 'Domain kedua (26%) adalah soal keamanan dari kacamata developer: bukan cuma bikin IAM policy, tapi cara kerja JWT & Cognito, pemanggilan STS di SDK, envelope encryption KMS (>4 KB), rotasi kunci, perlindungan PII/PHI, hingga isolasi data multi-tenant.',
      from: '<b>Domain 1:</b> API Gateway, fungsi Lambda, dan DynamoDB yang baru dibangun harus dilindungi dengan authorizer, role least-privilege, dan enkripsi.',
      next: '<b>Domain 3:</b> pipeline CI/CD (CodeBuild, CodeDeploy, CloudFormation/SAM) mengambil secret dari Secrets Manager / Parameter Store dan berjalan memakai IAM role tanpa kredensial hardcode.',
      flows: [
        {
          t: 'Alur autentikasi user & akses resource AWS (Cognito + API GW + STS)',
          s: [
            ['Login User', 'Cognito User Pool → terbitkan JWT (ID, Access, Refresh token)'],
            ['Verifikasi API', 'API Gateway Authorizer (Cognito / Lambda / IAM SigV4)'],
            ['Akses AWS Langsung', 'Cognito Identity Pool → STS AssumeRoleWithWebIdentity'],
            ['Izin Granular', 'IAM Role + Policy condition (LeadingKeys / prefix S3 / tenantId)']
          ],
          lp: '<b>Jangan tertukar:</b> <b>Cognito User Pool</b> = autentikasi user (menghasilkan <b>JWT</b>); <b>Cognito Identity Pool</b> = menukar token menjadi <b>kredensial AWS sementara</b>.'
        },
        {
          t: 'Envelope Encryption dengan AWS KMS (untuk data > 4 KB)',
          s: [
            ['1. Minta Kunci', 'Aplikasi panggil KMS GenerateDataKey → dapat Plaintext DEK + Encrypted DEK'],
            ['2. Enkripsi Lokal', 'Enkripsi payload besar lokal memakai Plaintext DEK lalu hapus dari RAM'],
            ['3. Simpan', 'Simpan ciphertext payload + Encrypted DEK bersama (mis. di S3 / DB)'],
            ['4. Dekripsi', 'Panggil KMS Decrypt pada Encrypted DEK → buka ciphertext payload']
          ],
          lp: '<b>Batas keras KMS:</b> <code>kms:Encrypt</code> langsung maks <b>4 KB</b>. Lebih dari 4 KB wajib pakai <b>Envelope Encryption</b> (<code>GenerateDataKey</code>).'
        }
      ],
      tasks: [
        {
          c: '2.1',
          t: 'Menerapkan autentikasi dan otorisasi aplikasi & layanan AWS',
          d: 'Federasi Cognito/IAM, bearer token JWT, kredensial SDK, SigV4, AWS STS, IAM policies, fine-grained access control, dan autentikasi antar-microservice.',
          p: [
            '<b>Federasi Identitas &amp; Bearer Tokens (Cognito vs IAM)</b>: gunakan <b>Amazon Cognito User Pools</b> untuk daftar/login pengguna web &amp; mobile (termasuk federasi SAML/OIDC/sosial) yang menerbitkan <b>JWT (ID token, Access token, Refresh token)</b>. Gunakan <b>Cognito Identity Pools</b> bila aplikasi klien perlu menukar token tersebut menjadi <b>kredensial AWS sementara</b> agar bisa mengakses S3/DynamoDB langsung. Lindungi endpoint API dengan <b>bearer token</b> (<code>Authorization: Bearer &lt;JWT&gt;</code>) melalui <b>API Gateway Authorizers</b>: <b>Cognito User Pool Authorizer</b> (validasi JWT otomatis), <b>Lambda Authorizer</b> (<i>token-based</i> untuk JWT/OAuth kustom atau <i>request-based</i> memakai header/query string — mengembalikan dokumen IAM policy &amp; bisa di-cache), atau <b>IAM SigV4 Authorizer</b> (untuk pemanggil internal AWS).',
            '<b>Akses Terprogram, SigV4 &amp; AWS STS</b>: jangan pernah hardcode access key di kode atau Git! Andalkan <b>IAM Roles</b> (execution role Lambda, instance profile EC2, task role ECS) dan <b>default credential provider chain</b> AWS SDK (env vars → shared credentials/SSO → container/instance metadata IMDSv2). AWS SDK otomatis menandatangani setiap request memakai <b>Signature Version 4 (SigV4)</b>. Kuasai 5 aksi inti <b>AWS STS</b>: <code>AssumeRole</code> (role lintas akun / sesi sementara), <code>AssumeRoleWithWebIdentity</code> (federasi OIDC/Cognito), <code>GetSessionToken</code> (kredensial sementara dengan <b>MFA</b>), <code>GetCallerIdentity</code> (cek siapa pemanggil aktif — gratis &amp; selalu diizinkan), serta <code>decode-authorization-message</code> (mendekode pesan error <i>AccessDenied</i> yang terenkripsi).',
            '<b>IAM Policies, Fine-Grained Auth &amp; Antar-Microservice</b>: terapkan <b>least privilege</b> dan ingat <b>Explicit Deny selalu menang</b>. Pahami <i>identity-based policy</i> (menempel di user/group/role) vs <i>resource-based policy</i> (menempel di S3, SQS, SNS, Lambda, KMS — mendukung lintas akun langsung). Untuk otorisasi granular di level aplikasi, gunakan kondisi IAM seperti <code>dynamodb:LeadingKeys</code> = <code>${cognito-identity.amazonaws.com:sub}</code> agar tiap user hanya bisa mengakses item miliknya sendiri, atau batasi prefix S3 per user/grup. Untuk autentikasi antar-microservice, gunakan <b>IAM roles + SigV4</b>, <b>VPC Endpoints</b> privat, atau mTLS; hindari berbagi static API key antar layanan.'
          ],
          k: [
            ['issue JWT (ID / access / refresh tokens) for app login', '→ Amazon Cognito User Pools'],
            ['give mobile/web users temporary AWS credentials to access S3/DynamoDB', '→ Amazon Cognito Identity Pools'],
            ['custom OAuth / bearer token validation with cached IAM policy on API GW', '→ API Gateway Lambda Authorizer (token / request)'],
            ['restrict each user to only their own DynamoDB partition items', '→ IAM Condition dynamodb:LeadingKeys + Cognito sub'],
            ['troubleshoot encoded IAM AccessDenied error message', '→ aws sts decode-authorization-message'],
            ['verify which IAM role/user current CLI or SDK is using', '→ aws sts get-caller-identity'],
            ['temporary credentials requiring MFA verification', '→ AWS STS GetSessionToken'],
            ['never embed IAM access keys in EC2/Lambda/ECS code', '→ IAM Role (instance profile / execution role / task role)']
          ],
          s: ['Amazon Cognito', 'AWS IAM', 'AWS STS', 'Amazon API Gateway', 'AWS Lambda', 'AWS WAF']
        },
        {
          c: '2.2',
          t: 'Menerapkan enkripsi menggunakan layanan AWS',
          d: 'Enkripsi at rest & in transit, ACM vs Private CA, client-side vs server-side encryption, AWS KMS envelope encryption, cross-account KMS, dan rotasi kunci.',
          p: [
            '<b>Enkripsi At Rest &amp; In Transit + Sertifikat</b>: lindungi data <b>at rest</b> memakai <b>AWS KMS</b> (S3 SSE-KMS, DynamoDB, RDS/Aurora, EBS, SQS, SNS, CloudWatch Logs) dan lindungi data <b>in transit</b> memakai TLS/HTTPS (paksa HTTPS di S3 lewat bucket policy <code>Deny</code> saat <code>aws:SecureTransport: false</code>). Untuk sertifikat TLS publik yang diperpanjang otomatis (CloudFront, ALB, API Gateway), gunakan <b>AWS Certificate Manager (ACM)</b> (ingat: untuk CloudFront/Edge-optimized API GW, buat di <code>us-east-1</code>). Untuk sertifikat privat/internal organisasi atau mTLS, gunakan <b>AWS Private CA</b>. Untuk kebutuhan development lokal, buat sertifikat dev/self-signed atau kunci SSH via EC2 key pairs / <code>ssh-keygen</code> — dan utamakan <b>SSM Session Manager</b> agar tidak perlu mengelola kunci SSH di produksi.',
            '<b>Client-Side vs Server-Side Encryption &amp; Envelope Encryption (KMS)</b>: pada <b>Server-Side Encryption (SSE)</b>, AWS mengenkripsi data saat ditulis dan mendekripsi otomatis saat dibaca (S3 SSE-S3, SSE-KMS, SSE-C). Pada <b>Client-Side Encryption (CSE)</b>, aplikasi mengenkripsi data <i>sebelum</i> dikirim ke AWS (mis. pakai <b>AWS Encryption SDK</b>) sehingga AWS tidak pernah melihat plaintext. Di <b>AWS KMS</b>, panggilan <code>Encrypt</code> langsung maksimal <b>4 KB</b>! Untuk data &gt; 4 KB, wajib pakai <b>Envelope Encryption</b> dengan <code>GenerateDataKey</code> (KMS mengembalikan <i>plaintext DEK</i> + <i>encrypted DEK</i>; enkripsi data lokal dengan plaintext DEK, buang plaintext DEK dari memori, simpan ciphertext + encrypted DEK bersama; saat baca, panggil <code>Decrypt</code> pada encrypted DEK).',
            '<b>Cross-Account KMS &amp; Key Rotation</b>: agar akun B bisa memakai KMS key milik akun A (mis. membaca objek S3 SSE-KMS atau snapshot terenkripsi), izin <b>WAJIB ada di KEDUA sisi</b>: <b>KMS Key Policy</b> di akun pemilik kunci <b>DAN</b> <b>IAM Policy</b> di akun pemanggil! Aturan <b>Key Rotation</b> di KMS: <b>symmetric customer managed keys</b> mendukung rotasi otomatis opsional yang bisa diatur <b>90–2.560 hari</b>; <b>asymmetric keys</b> dan <b>imported key material</b> <b>tidak bisa</b> auto-rotate (harus rotasi manual + ganti alias); sedangkan <b>AWS managed keys</b> otomatis berotasi <b>setiap tahun</b>.'
          ],
          k: [
            ['encrypt payload larger than 4 KB using AWS KMS', '→ Envelope Encryption via kms:GenerateDataKey (Encrypt langsung ≤ 4 KB)'],
            ['AWS must never see plaintext data before upload to S3', '→ Client-Side Encryption (AWS Encryption SDK)'],
            ['cross-account access to S3 object encrypted with KMS fails', '→ Wajib beri izin di KMS Key Policy DAN IAM Policy pemanggil'],
            ['auto-rotate symmetric customer managed KMS key on custom schedule', '→ Enable automatic rotation (90–2.560 hari)'],
            ['can asymmetric KMS keys or imported key material auto-rotate?', '→ Tidak bisa! Harus rotasi manual (buat key baru + pindah alias)'],
            ['public TLS certificates with auto-renewal vs internal private PKI', '→ AWS Certificate Manager (ACM) vs AWS Private CA'],
            ['enforce HTTPS-only requests to S3 bucket', '→ Bucket policy Deny condition aws:SecureTransport = false']
          ],
          s: ['AWS KMS', 'AWS Certificate Manager (ACM)', 'AWS Private CA', 'Amazon S3', 'AWS Systems Manager']
        },
        {
          c: '2.3',
          t: 'Mengelola data sensitif di dalam kode aplikasi',
          d: 'Klasifikasi data (PII/PHI), enkripsi environment variables Lambda, Secrets Manager vs Parameter Store, sanitasi & masking data, serta isolasi akses multi-tenant.',
          p: [
            '<b>Klasifikasi Data (PII / PHI) &amp; Sanitasi / Masking</b>: bedakan level sensitivitas data seperti <b>PII</b> (<i>Personally Identifiable Information</i> — nama, email, KTP, kartu kredit) dan <b>PHI</b> (<i>Protected Health Information</i> — rekam medis). Gunakan <b>Amazon Macie</b> untuk menemukan PII tak sengaja tersimpan di S3. Di level kode aplikasi, lakukan <b>sanitasi &amp; masking</b> sebelum data dicatat ke log atau dikembalikan ke klien (samarkan nomor kartu/token/password, gunakan parameterized SQL untuk cegah SQLi, aktifkan <b>CloudWatch Logs Data Protection</b> untuk masking PII otomatis, dan blokir serangan L7 lewat <b>AWS WAF</b>).',
            '<b>Enkripsi Environment Variables &amp; Secret Management</b>: <b>Lambda environment variables</b> punya batas total <b>4 KB</b>; selain enkripsi at rest default, gunakan <b>KMS encryption helpers</b> untuk mengenkripsi nilai sensitif sebelum disimpan lalu dekripsi di kode dengan <code>kms:Decrypt</code> (dan cache di memori global). Untuk penyimpanan secret terpusat, pilih <b>AWS Secrets Manager</b> bila butuh <b>rotasi kredensial otomatis bawaan</b> (native untuk RDS, Aurora, Redshift, atau Lambda kustom) vs <b>AWS Systems Manager Parameter Store</b> (<code>SecureString</code> terenkripsi KMS, hierarki path <code>/prod/app/key</code>, sangat hemat untuk konfigurasi &amp; secret tanpa rotasi otomatis). Selalu <b>cache</b> secret di memori atau pakai <i>AWS Parameters and Secrets Lambda Extension</i> untuk memangkas latensi &amp; biaya panggilan API.',
            '<b>Pola Akses Data Multi-Tenant</b>: saat satu aplikasi melayani banyak pelanggan (<i>tenants</i>), pastikan isolasi ketat agar Tenant A tidak pernah bisa membaca data Tenant B. Terapkan <b>STS AssumeRole dengan inline session policy</b> (mempersempit izin per request sesuai <code>tenantId</code> di JWT), kunci partisi DynamoDB dengan <code>dynamodb:LeadingKeys</code> berawalan <code>tenantId</code>, pisahkan prefix objek S3 per tenant, dan sertakan <b>KMS Encryption Context</b> (mis. <code>{"tenantId": "t-123"}</code>) sebagai lapisan verifikasi tambahan saat dekripsi.'
          ],
          k: [
            ['store & automatically rotate RDS database passwords', '→ AWS Secrets Manager'],
            ['store encrypted config/secrets cheaply without built-in rotation', '→ SSM Parameter Store (SecureString + KMS)'],
            ['protect sensitive Lambda environment variable values from console viewers', '→ KMS encryption helpers (+ kms:Decrypt di kode)'],
            ['avoid calling Secrets Manager / Parameter Store on every Lambda invoke', '→ Cache di memori global / Parameters & Secrets Lambda Extension'],
            ['isolate tenant data in shared DynamoDB table / S3 bucket', '→ STS session policy / dynamodb:LeadingKeys / S3 prefix + KMS Encryption Context'],
            ['prevent PII / credentials leaking into application logs', '→ Sanitasi & masking di kode + CloudWatch Logs Data Protection'],
            ['detect PII accidentally uploaded to S3 buckets', '→ Amazon Macie']
          ],
          s: ['AWS Secrets Manager', 'AWS Systems Manager', 'AWS KMS', 'AWS Lambda', 'AWS STS', 'Amazon DynamoDB', 'Amazon S3', 'AWS WAF']
        }
      ]
    },
    {
      id: 'dva-d3',
      n: 3,
      name: 'Deployment',
      idn: 'Deployment, CI/CD & IaC',
      weight: '24%',
      one: 'Siapkan artefak & konfigurasi (CodeArtifact, AppConfig, ECR), uji lokal & staging (SAM, API GW stages), lalu rilis aman lewat CodePipeline, CodeBuild, CodeDeploy, dan Elastic Beanstalk.',
      to: 'Setelah aplikasi ter-deploy ke staging/produksi, pantau log/trace, buru root cause, dan tuning performanya di Domain 4.',
      intro: 'Domain ketiga (24%) menguji alur hidup rilis developer di AWS: menata paket & konfigurasi dinamis, menguji lokal/staging memakai SAM & CDK, memahami urutan buildspec.yml & appspec.yml, serta memilih strategi rilis aman (canary, linear, blue/green, immutable) lengkap dengan rollback otomatis.',
      from: '<b>Domain 2:</b> rahasia dan kredensial sudah disimpan aman di Secrets Manager / Parameter Store sehingga pipeline CI/CD tidak pernah menyimpan password di dalam repositori Git.',
      next: '<b>Domain 4:</b> setiap deployment dipantau dengan CloudWatch Alarms & X-Ray; jika ada error pasca-rilis, rollback otomatis aktif dan tim melakukan root cause analysis.',
      flows: [
        {
          t: 'Pipeline CI/CD terkelola di AWS (CodePipeline → CodeBuild → CodeDeploy)',
          s: [
            ['Source (Git)', 'Git repository (mis. GitHub via AWS CodeConnections) → artifact S3'],
            ['Build & Test', 'CodeBuild (buildspec.yml: install → pre_build → build → post_build)'],
            ['Approval', 'Manual Approval action (SNS notif) sebelum masuk produksi'],
            ['Deploy', 'CodeDeploy (appspec.yml: Canary / Linear / Blue-Green) · SAM · Beanstalk']
          ],
          lp: '<b>Urutan wajib hafal:</b> EC2 CodeDeploy hooks = <code>ApplicationStop → DownloadBundle → BeforeInstall → Install → AfterInstall → ApplicationStart → ValidateService</code>.'
        },
        {
          t: 'Siklus IaC Serverless & Container (SAM & CDK)',
          s: [
            ['Tulis Template', 'SAM (Transform: AWS::Serverless-2016-10-31) · CloudFormation · CDK'],
            ['Uji Lokal', 'sam build → sam local invoke / sam local start-api · sam sync'],
            ['Preview', 'CloudFormation Change Sets · cdk synth (hasilkan template CFN)'],
            ['Rilis Aman', 'sam deploy (AutoPublishAlias + DeploymentPreference) · cdk deploy']
          ],
          lp: '<b>Catatan CDK:</b> jalankan <code>cdk bootstrap</code> sekali per akun/Region sebelum <code>cdk deploy</code> pertama agar S3 bucket & IAM role deployment tersedia.'
        }
      ],
      tasks: [
        {
          c: '3.1',
          t: 'Menyiapkan artefak aplikasi untuk deployment ke AWS',
          d: 'Manajemen dependensi & paket (CodeArtifact, ECR, Lambda Layers), struktur file deployment, repositori Git, kebutuhan resource, dan konfigurasi dinamis AWS AppConfig.',
          p: [
            '<b>Manajemen Dependensi &amp; Struktur Direktori</b>: kemas dependensi kode bersama paket atau gunakan <b>Lambda Layers</b> (maks 5 layers), simpan container image di <b>Amazon ECR</b>, dan kelola paket pustaka privat/upstream (npm, PyPI, Maven, NuGet) memakai <b>AWS CodeArtifact</b> agar build cepat &amp; tidak tergantung repositori publik. Susun file konfigurasi deployment di posisi standar: <code>buildspec.yml</code> di root repo untuk CodeBuild, <code>appspec.yml</code> untuk CodeDeploy, folder <code>.ebextensions/*.config</code> untuk Elastic Beanstalk, dan <code>template.yaml</code> untuk AWS SAM.',
            '<b>Repositori Kode &amp; Spesifikasi Resource</b>: hubungkan repositori <b>Git</b> (mis. GitHub/GitLab/Bitbucket via <b>AWS CodeConnections</b>) ke pipeline CI/CD agar setiap push/tag memicu build otomatis. Sesuaikan kebutuhan resource aplikasi secara eksplisit di konfigurasi deployment — misalnya <code>MemorySize</code> Lambda (128–10.240 MB), definisi <code>cpu</code> dan <code>memory</code> di Amazon ECS Task Definition, atau tipe instance di Elastic Beanstalk.',
            '<b>Konfigurasi Dinamis per Environment (AWS AppConfig)</b>: untuk <b>feature flags</b> atau mengubah konfigurasi runtime aplikasi <b>tanpa redeploy kode</b>, gunakan <b>AWS AppConfig</b> (bagian dari Systems Manager). AppConfig mendukung <b>Validators</b> (JSON Schema atau fungsi Lambda untuk mencegah konfigurasi salah lolos), <b>Deployment Strategies</b> bertahap (canary/linear), serta <b>automatic rollback</b> jika CloudWatch Alarm menyala.'
          ],
          k: [
            ['private managed package repository for npm / PyPI / Maven', '→ AWS CodeArtifact'],
            ['feature flags & dynamic config changes without redeploying code', '→ AWS AppConfig (+ Validators + rollback on CloudWatch Alarm)'],
            ['connect external Git repository (e.g. GitHub) to CodePipeline', '→ AWS CodeConnections'],
            ['customize Elastic Beanstalk OS/packages/resources alongside app code', '→ .ebextensions/*.config di root bundle aplikasi'],
            ['store private Docker/OCI images for ECS / EKS / Lambda', '→ Amazon ECR']
          ],
          s: ['AWS CodeArtifact', 'AWS AppConfig', 'Amazon ECR', 'AWS Lambda', 'AWS Elastic Beanstalk', 'Amazon ECS', 'AWS CodeConnections']
        },
        {
          c: '3.2',
          t: 'Menguji aplikasi di lingkungan development',
          d: 'Uji lokal & staging dengan AWS SAM, API Gateway Mock Integration & dev stages, update stack CloudFormation/SAM, serta pengujian aplikasi event-driven.',
          p: [
            '<b>Testing Kode &amp; Mock API Eksternal</b>: uji fungsi Lambda &amp; API Gateway secara lokal sebelum deploy dengan <b>AWS SAM CLI</b> (<code>sam local invoke</code> untuk satu event dan <code>sam local start-api</code> untuk endpoint HTTP lokal). Saat tim frontend/integrasi perlu mengetes endpoint API sementara backend belum siap, aktifkan <b>API Gateway Mock Integration</b> agar API Gateway langsung mengembalikan respons dummy tanpa memanggil backend. Gunakan <b>AWS CloudShell</b> untuk menjalankan tes CLI cepat dari browser.',
            '<b>Endpoint Development &amp; Update Stack Staging</b>: pisahkan lingkungan memakai <b>API Gateway stages</b> (<code>dev</code>, <code>staging</code>, <code>prod</code>) atau preview branch di <b>AWS Amplify Hosting</b>. Saat mendorong pembaruan ke environment staging yang sudah ada, pakai <b>AWS SAM</b> (<code>sam deploy --config-env staging</code> atau <code>sam sync --watch</code> untuk sinkronisasi cepat saat development) serta <b>CloudFormation Change Sets</b> agar tim bisa melihat pratinjau resource mana yang akan diganti/dihapus sebelum dieksekusi.',
            '<b>Menguji Aplikasi Event-Driven</b>: simulasikan payload event JSON dari S3, SQS, SNS, atau EventBridge ke Lambda memakai test event konsol atau <code>sam local generate-event</code>. Untuk mengulang event produksi yang sempat memicu bug di lingkungan test, manfaatkan <b>Amazon EventBridge Archive &amp; Replay</b>.'
          ],
          k: [
            ['run and debug Lambda + API Gateway locally in Docker', '→ AWS SAM CLI (sam local invoke / sam local start-api)'],
            ['fast dev iteration syncing local code/template changes to AWS', '→ sam sync'],
            ['return stub API responses before backend Lambda is built', '→ API Gateway Mock Integration'],
            ['preview infrastructure changes before updating existing stack', '→ AWS CloudFormation Change Sets'],
            ['replay past production events to test a bug fix', '→ Amazon EventBridge Archive & Replay']
          ],
          s: ['AWS SAM', 'Amazon API Gateway', 'AWS CloudFormation', 'Amazon EventBridge', 'AWS Amplify', 'AWS CloudShell']
        },
        {
          c: '3.3',
          t: 'Mengotomasi pengujian deployment',
          d: 'Test events JSON, environment terisolasi dari versi terverifikasi (Lambda alias, ECR tags, Amplify branches, AWS Copilot), IaC (SAM/CFN/CDK), dan tes otomatis Q Developer.',
          p: [
            '<b>Test Events &amp; Environment Berbasis Versi Terverifikasi</b>: simpan <b>test event JSON</b> (untuk Lambda, API Gateway, dan SAM) di repo agar bisa dijalankan otomatis di tahap test pipeline. Pastikan lingkungan integrasi selalu memakai artefak yang sudah disetujui: <b>Lambda Versions (immutable) + Aliases</b> (mis. <code>staging</code> → versi 4), <b>ECR image tags</b> yang immutable (atau image digest), <b>AWS Amplify Hosting branches</b> (setiap branch Git otomatis punya URL preview/environment sendiri), serta <b>AWS Copilot</b> (CLI terkelola untuk menyiapkan environment container terpisah di AWS dengan cepat).',
            '<b>Infrastructure as Code (SAM, CloudFormation, CDK) &amp; Multi-Environment</b>: di <b>AWS SAM</b>, baris wajib paling atas adalah <code>Transform: AWS::Serverless-2016-10-31</code>; gunakan perintah <code>sam build</code> → <code>sam deploy</code> serta <code>AutoPublishAlias</code> + <code>DeploymentPreference</code> untuk rilis canary/linear Lambda otomatis lewat CodeDeploy. Di <b>AWS CDK</b>, tulis infrastruktur dalam TypeScript/Python/Java/Go lalu jalankan <code>cdk bootstrap</code> (sekali per akun/Region) → <code>cdk synth</code> (menghasilkan template CloudFormation) → <code>cdk deploy</code>. Di <b>API Gateway</b>, kelola environment <code>dev/test/prod</code> melalui stages terpisah dengan throttling, cache, dan logging masing-masing.',
            '<b>Otomasi Tes dengan Amazon Q Developer</b>: manfaatkan <b>Amazon Q Developer</b> untuk men-generate unit test &amp; integration test otomatis dari kode aplikasi maupun memindai celah keamanan sebelum kode masuk tahap merge/deploy.'
          ],
          k: [
            ['header required in an AWS SAM template', '→ Transform: AWS::Serverless-2016-10-31'],
            ['define AWS infrastructure using TypeScript / Python / Java', '→ AWS CDK (cdk bootstrap → cdk synth → cdk deploy)'],
            ['automatic preview environment per Git branch for frontend/web app', '→ AWS Amplify Hosting branches'],
            ['pin integration test environment to an immutable Lambda release', '→ Lambda Version + Alias (mis. staging → v3)'],
            ['generate automated unit tests for application code', '→ Amazon Q Developer']
          ],
          s: ['AWS SAM', 'AWS CloudFormation', 'AWS CDK', 'AWS Lambda', 'Amazon ECR', 'AWS Amplify', 'AWS Copilot', 'Amazon API Gateway', 'Amazon Q Developer']
        },
        {
          c: '3.4',
          t: 'Men-deploy kode memakai layanan CI/CD AWS',
          d: 'Opsi paket Lambda, API GW stages/custom domains, CodePipeline, CodeBuild (buildspec.yml), CodeDeploy (appspec.yml & configs), Elastic Beanstalk policies, dan rollback.',
          p: [
            '<b>Packaging Lambda &amp; API Gateway Dynamic Deployment</b>: pilih paket <b>.zip</b> (maks 50 MB upload langsung / lewat S3, 250 MB unzipped termasuk maks 5 layers) atau <b>Container Image</b> (Amazon ECR, hingga 10 GB). Di <b>API Gateway</b>, pakai <b>Stage Variables</b> untuk mengarahkan satu definisi API secara dinamis ke alias Lambda berbeda tiap environment (mis. target <code>myFunc:${stageVariables.lambdaAlias}</code> — jangan lupa beri resource-based permission Lambda untuk tiap alias!), gunakan <b>Canary release</b> di stage untuk menguji rilis baru pada sebagian kecil trafik, dan pasang <b>Custom Domain Name + Base Path Mappings</b> (dengan sertifikat ACM &amp; Route 53 Alias) agar URL rapi seperti <code>api.contoh.com/v1</code>.',
            '<b>CodePipeline, CodeBuild (<code>buildspec.yml</code>) &amp; CodeDeploy (<code>appspec.yml</code>)</b>: <b>AWS CodePipeline</b> mengorkestrasi stage Source (Git repository mis. GitHub via <b>AWS CodeConnections</b>) → Build → Test → <b>Manual Approval</b> → Deploy (menyimpan artefak antar-stage di S3). <b>AWS CodeBuild</b> membaca <code>buildspec.yml</code> — mini-struktur: <code>env: { parameter-store: ..., secrets-manager: ... }</code>, <code>phases: [install → pre_build → build → post_build]</code>, <code>artifacts: { files: [...] }</code>, dan <code>cache: { paths: [...] }</code> (mempercepat download dependensi). <b>AWS CodeDeploy</b> membaca <code>appspec.yml</code>: urutan hook <b>EC2/On-Prem</b> adalah <code>ApplicationStop → DownloadBundle → BeforeInstall → Install → AfterInstall → ApplicationStart → ValidateService</code>; sedangkan untuk <b>Lambda</b> (dan ECS) validasi trafik menggunakan hook <b><code>BeforeAllowTraffic</code></b> dan <b><code>AfterAllowTraffic</code></b>. Di SAM, cukup tulis <code>AutoPublishAlias: live</code> dan <code>DeploymentPreference: { Type: Canary10Percent5Minutes, Alarms: [...], Hooks: { PreTraffic: ..., PostTraffic: ... } }</code>. Aktifkan <b>automatic rollback</b> saat CloudWatch Alarm menyala atau deployment gagal.',
            '<b>Tabel Keputusan AWS CodeDeploy Deployment Configs per Platform:</b><div class="scroll"><table class="stack"><thead><tr><th>Platform Compute</th><th>Tipe Deployment</th><th>Pilihan Strategi / Config</th><th>Hooks &amp; Rollback</th></tr></thead><tbody><tr><td data-l="Platform Compute">EC2 / On-Premises</td><td data-l="Tipe Deployment">In-Place atau Blue/Green</td><td data-l="Pilihan Strategi / Config"><code>OneAtATime</code> · <code>HalfAtATime</code> · <code>AllAtOnce</code> · custom min healthy hosts</td><td data-l="Hooks &amp; Rollback"><code>ApplicationStop → DownloadBundle → BeforeInstall → Install → AfterInstall → ApplicationStart → ValidateService</code>; auto rollback via alarm</td></tr><tr><td data-l="Platform Compute">AWS Lambda</td><td data-l="Tipe Deployment">Traffic shifting lewat Lambda Alias</td><td data-l="Pilihan Strategi / Config"><b>Canary</b> (mis. 10% 5 mnt → 100%) · <b>Linear</b> (mis. +10% tiap 1 mnt) · <b>AllAtOnce</b></td><td data-l="Hooks &amp; Rollback"><code>BeforeAllowTraffic</code> &amp; <code>AfterAllowTraffic</code>; rollback otomatis jika CloudWatch Alarm / hook gagal</td></tr><tr><td data-l="Platform Compute">Amazon ECS</td><td data-l="Tipe Deployment">Blue/Green (via ALB/NLB target groups)</td><td data-l="Pilihan Strategi / Config"><b>Canary</b> · <b>Linear</b> · <b>AllAtOnce</b></td><td data-l="Hooks &amp; Rollback"><code>BeforeInstall</code>, <code>AfterInstall</code>, <code>AfterAllowTestTraffic</code>, <code>BeforeAllowTraffic</code>, <code>AfterAllowTraffic</code>; rollback otomatis</td></tr></tbody></table></div>',
            '<b>Tabel Keputusan AWS Elastic Beanstalk Deployment Policies:</b><div class="scroll"><table class="stack"><thead><tr><th>Kebijakan Deploy</th><th>Downtime &amp; Kapasitas</th><th>Cara Kerja &amp; Rollback</th><th>Kapan Dipilih</th></tr></thead><tbody><tr><td data-l="Kebijakan Deploy">All at once</td><td data-l="Downtime &amp; Kapasitas"><b>Ada downtime</b> · tanpa biaya ekstra</td><td data-l="Cara Kerja &amp; Rollback">Deploy ke semua instance serentak; rollback perlu redeploy versi lama</td><td data-l="Kapan Dipilih">Environment dev/test yang butuh deploy tercepat &amp; toleran downtime</td></tr><tr><td data-l="Kebijakan Deploy">Rolling</td><td data-l="Downtime &amp; Kapasitas">Tanpa downtime total · <b>kapasitas turun</b> selama deploy</td><td data-l="Cara Kerja &amp; Rollback">Update per batch instance; kedua versi jalan bersamaan sementara</td><td data-l="Kapan Dipilih">Hemat biaya tanpa instance ekstra, boleh turun kapasitas sebentar</td></tr><tr><td data-l="Kebijakan Deploy">Rolling with additional batch</td><td data-l="Downtime &amp; Kapasitas">Tanpa downtime · <b>kapasitas penuh 100% terjaga</b></td><td data-l="Cara Kerja &amp; Rollback">Luncurkan 1 batch instance baru dulu, lalu rolling update batch lama</td><td data-l="Kapan Dipilih">Produksi yang tidak boleh kehilangan kapasitas selama update</td></tr><tr><td data-l="Kebijakan Deploy">Immutable</td><td data-l="Downtime &amp; Kapasitas">Tanpa downtime · biaya sementara ~2×</td><td data-l="Cara Kerja &amp; Rollback">Buat ASG baru sementara dengan versi baru; jika sehat pindah ke ASG utama; <b>rollback super cepat</b></td><td data-l="Kapan Dipilih">Produksi yang wajib isolasi bersih &amp; rollback cepat tanpa ubah instance lama</td></tr><tr><td data-l="Kebijakan Deploy">Traffic splitting</td><td data-l="Downtime &amp; Kapasitas">Tanpa downtime · canary terukur</td><td data-l="Cara Kerja &amp; Rollback">Mirip Immutable, kirim sebagian % trafik ke instance baru selama durasi uji sebelum 100%</td><td data-l="Kapan Dipilih">Pengujian canary bertahap di Elastic Beanstalk sebelum alihkan penuh</td></tr><tr><td data-l="Kebijakan Deploy">Blue/Green</td><td data-l="Downtime &amp; Kapasitas"><b>Zero downtime</b> · 2 environment penuh</td><td data-l="Cara Kerja &amp; Rollback">Deploy ke environment Green terpisah lalu klik <b>Swap Environment URLs</b> (Route 53 CNAME swap)</td><td data-l="Kapan Dipilih">Rilis paling aman dengan rollback instan (swap URL balik)</td></tr></tbody></table></div>'
          ],
          k: [
            ['CodeBuild phases order in buildspec.yml', '→ install → pre_build → build → post_build (+ artifacts, cache, env)'],
            ['pull secrets inside CodeBuild without hardcoding', '→ env.parameter-store / env.secrets-manager di buildspec.yml'],
            ['pause CodePipeline for human sign-off before prod deploy', '→ Manual Approval action di CodePipeline'],
            ['validate new Lambda version before shifting live traffic', '→ CodeDeploy BeforeAllowTraffic hook (SAM DeploymentPreference)'],
            ['auto-rollback Lambda/ECS deploy when error rate spikes', '→ CloudWatch Alarm + CodeDeploy automatic rollback'],
            ['route API Gateway stage dynamically to matching Lambda alias', '→ API Gateway Stage Variables (${stageVariables.lambdaAlias})'],
            ['Elastic Beanstalk zero downtime + full capacity + fast rollback on fresh instances', '→ Immutable (atau Blue/Green via Swap Environment URLs)'],
            ['Elastic Beanstalk canary percentage traffic test', '→ Traffic splitting policy']
          ],
          s: ['AWS CodePipeline', 'AWS CodeBuild', 'AWS CodeDeploy', 'AWS Elastic Beanstalk', 'AWS SAM', 'AWS CloudFormation', 'Amazon API Gateway', 'Amazon Route 53', 'AWS CodeConnections']
        }
      ]
    },
    {
      id: 'dva-d4',
      n: 4,
      name: 'Troubleshooting and Optimization',
      idn: 'Troubleshooting & Optimasi',
      weight: '18%',
      one: 'Lacak akar masalah lewat CloudWatch Logs Insights, EMF & X-Ray/ADOT, bangun observabilitas terstruktur, lalu optimalkan memori Lambda, filter event, dan caching.',
      to: 'Temuan bottleneck & error di produksi langsung jadi bahan perbaikan desain kode dan arsitektur di Domain 1.',
      intro: 'Domain terakhir (18%) berfokus pada kehidupan aplikasi setelah tayang di produksi: menganalisis log/metrik/trace untuk root cause analysis, memasang instrumentasi observabilitas yang benar (structured logs, EMF, X-Ray vs OpenTelemetry/ADOT), serta memangkas latensi dan biaya lewat tuning memori, event filtering, dan caching.',
      from: '<b>Domain 3:</b> aplikasi sudah ter-deploy lewat pipeline CI/CD; kini saatnya memastikan kesehatannya terpantau, error cepat ketemu, dan resource tidak boros.',
      next: '<b>↺ Kembali ke Domain 1:</b> data latensi subsegment, hot key, dan cold start yang ditemukan di sini dipakai untuk menyempurnakan kode, indeks database, dan arsitektur aplikasi.',
      flows: [
        {
          t: 'Tiga pilar observabilitas aplikasi AWS',
          s: [
            ['Structured Logs', 'JSON logs + correlationId → CloudWatch Logs Insights · Metric Filters'],
            ['Custom Metrics', 'CloudWatch EMF (async via log) · PutMetricData (high-res 1 dtk)'],
            ['Distributed Trace', 'AWS X-Ray (Segments, Subsegments, Annotations vs Metadata) · ADOT'],
            ['Health & Alerts', 'Application Signals · Lambda/Container Insights · Alarms → SNS']
          ],
          lp: '<b>Jebakan klasik X-Ray:</b> <b>Annotations</b> diindeks dan <b>bisa difilter/dicari</b>; <b>Metadata</b> <b>tidak diindeks</b> (hanya info tambahan saat membuka trace).'
        },
        {
          t: 'Checklist optimasi performa & biaya developer',
          s: [
            ['Filter Dini', 'SNS Filter Policies · Lambda ESM Event Filtering (kurangi invokasi)'],
            ['Edge & API Cache', 'CloudFront Cache Policies (header/query) · API GW Cache (300–3.600 dtk)'],
            ['App & DB Cache', 'ElastiCache (lazy/write-through) · DynamoDB DAX · warm Lambda init'],
            ['Right-Sizing', 'Tuning RAM Lambda (CPU ikut naik) · Reserved/Provisioned Concurrency']
          ],
          lp: '<b>Fakta unik Lambda:</b> menaikkan memori (mis. 128 MB → 1.024 MB) sering kali membuat fungsi CPU-bound selesai jauh lebih cepat dengan <b>biaya total sama atau lebih murah</b>!'
        }
      ],
      tasks: [
        {
          c: '4.1',
          t: 'Membantu analisis akar masalah (Root Cause Analysis)',
          d: 'Debugging kode, interpretasi metrik/log/trace, query CloudWatch Logs Insights, custom metrics EMF, dashboard health, troubleshooting deployment, dan debug integrasi layanan.',
          p: [
            '<b>Debugging Kode, Metrik, Log &amp; Trace</b>: kombinasikan <b>CloudWatch Metrics</b> (mis. Lambda <code>Errors</code>, <code>Throttles</code>, <code>Duration</code>, <code>IteratorAge</code>; API Gateway <code>4XXError</code>, <code>5XXError</code>, <code>IntegrationLatency</code>), <b>CloudWatch Logs</b>, dan <b>AWS X-Ray</b> (Service Map &amp; Trace Timeline) untuk menemukan layanan mana yang lambat atau gagal. Gunakan <b>CloudWatch Application Signals</b> (APM terkelola untuk SLO/latensi/error otomatis), <b>Lambda Insights</b>, <b>Container Insights</b>, dan <b>CloudWatch Contributor Insights</b> (melihat top-N <i>hot keys</i> DynamoDB atau IP penyebab lonjakan).',
            '<b>Query Log dengan CloudWatch Logs Insights &amp; EMF</b>: cari pola error atau p99 latensi lintas log group dengan <b>CloudWatch Logs Insights</b> — mini-contoh query: <code>fields @timestamp, @message | filter @message like /ERROR/ | stats count() by bin(5m)</code>. Untuk membuat custom metrics dari Lambda/container <b>tanpa menambah latensi panggilan API sinkron</b>, cetak log JSON berformat <b>CloudWatch Embedded Metric Format (EMF)</b> ke stdout (CloudWatch otomatis mengekstrak metriknya secara asinkron).',
            '<b>Troubleshooting Deployment &amp; Integrasi Layanan</b>: saat deploy gagal, baca <b>CloudFormation Events</b> (lihat resource pertama yang gagal beserta alasannya), <b>CodeBuild build logs</b>, log <b>CodeDeploy agent</b> (<code>/var/log/aws/codedeploy-agent/</code>) / lifecycle hooks, atau log Elastic Beanstalk. Untuk bug integrasi: <b>API Gateway 502</b> berarti format JSON respons Lambda proxy salah; <b>504</b> berarti backend melewati integration timeout (29 detik default); <b>429</b> berarti throttling; <b>CORS error</b> berarti header <code>Access-Control-Allow-Origin</code> / <code>OPTIONS</code> belum benar; <b>IAM AccessDenied</b> bisa diurai dengan <code>aws sts decode-authorization-message</code>; dan timeout dari Lambda di VPC sering karena tidak ada NAT Gateway atau Security Group/NACL memblokir.'
          ],
          k: [
            ['query & aggregate JSON application logs across log groups', '→ CloudWatch Logs Insights'],
            ['emit custom metrics from Lambda asynchronously without API latency', '→ CloudWatch Embedded Metric Format (EMF)'],
            ['identify most frequently accessed DynamoDB hot partition keys', '→ CloudWatch Contributor Insights'],
            ['automated APM dashboard for service SLOs, latency & faults', '→ CloudWatch Application Signals'],
            ['API Gateway returns 502 Bad Gateway with Lambda proxy', '→ Cek format output JSON Lambda (statusCode, headers, body string)'],
            ['Lambda in VPC times out connecting to external HTTPS API', '→ Cek NAT Gateway di public subnet, route table, dan Security Group']
          ],
          s: ['Amazon CloudWatch', 'AWS X-Ray', 'AWS CloudFormation', 'AWS CodeBuild', 'AWS CodeDeploy', 'Amazon API Gateway', 'AWS STS']
        },
        {
          c: '4.2',
          t: 'Menginstrumentasi kode untuk observabilitas',
          d: 'Beda logging vs monitoring vs observability, structured logging, custom metrics (1 dtk / Metric Filter / EMF), X-Ray (Annotations vs Metadata) & OpenTelemetry/ADOT, alert, dan health checks.',
          p: [
            '<b>Logging vs Monitoring vs Observability &amp; Structured Logging</b>: <b>Logging</b> mencatat kejadian diskret (<i>event records</i>); <b>Monitoring</b> memantau metrik &amp; alarm untuk kondisi gagal yang sudah diketahui; <b>Observability</b> menggabungkan <b>logs + metrics + distributed traces</b> agar developer bisa menjawab pertanyaan tentang kegagalan baru yang belum pernah diduga sebelumnya. Terapkan <b>structured logging (JSON)</b> yang konsisten (sertakan <code>level</code>, <code>requestId</code>/<code>correlationId</code>, <code>action</code>; bebas PII) menggunakan <b>Powertools for AWS Lambda</b> agar mudah di-query di Logs Insights.',
            '<b>Custom Metrics &amp; Notification Alerts</b>: kirim custom metrics lewat <b><code>PutMetricData</code></b> — mendukung <b>high-resolution custom metrics</b> hingga <b>1 detik</b> (<code>StorageResolution=1</code>) vs resolusi standar 60 detik — atau gunakan <b>CloudWatch Metric Filters</b> (ekstrak metrik dari teks log) dan <b>EMF</b>. Buat notifikasi otomatis untuk batas kuota (Service Quotas), deployment selesai/gagal, atau lonjakan error memakai <b>CloudWatch Alarms</b> atau aturan <b>Amazon EventBridge → Amazon SNS</b>.',
            '<b>Distributed Tracing (AWS X-Ray &amp; OpenTelemetry / ADOT)</b>: di <b>AWS X-Ray</b>, pahami <b>Segments</b> (kerja layanan utama), <b>Subsegments</b> (panggilan downstream seperti DynamoDB/SQS/HTTP), dan <b>Sampling Rules</b> (mengatur persentase request yang di-trace agar hemat biaya). Wajib hafal bedanya: <b>Annotations</b> adalah key-value sederhana yang <b>diindeks dan bisa difilter</b> dalam pencarian trace (mis. <code>orderId</code>), sedangkan <b>Metadata</b> menyimpan data tambahan bebas tetapi <b>tidak diindeks / tidak bisa dicari</b>. Pada EC2/ECS, kirim trace lewat <b>X-Ray Daemon</b> (di Lambda cukup aktifkan <b>Active Tracing</b> + izin IAM <code>xray:PutTraceSegments</code>). <i>Best practice modern:</i> <b>AWS merekomendasikan OpenTelemetry (AWS Distro for OpenTelemetry / ADOT)</b> untuk instrumentasi aplikasi baru agar standar dan vendor-neutral.',
            '<b>Health Checks &amp; Readiness Probes</b>: pastikan load balancer &amp; orkestrator hanya mengirim trafik ke instans yang benar-benar siap: atur <b>ELB/ALB Target Group Health Checks</b> (endpoint khusus mis. <code>/health</code>), <b>ECS container health checks</b>, <b>Amazon EKS liveness &amp; readiness probes</b> (readiness menahan trafik sampai cache/koneksi DB siap), serta <b>Route 53 Health Checks</b>.'
          ],
          k: [
            ['filter/search X-Ray traces by customerId or orderId', '→ X-Ray Annotations (diindeks; Metadata TIDAK diindeks)'],
            ['attach extra non-searchable debug JSON payload to X-Ray trace', '→ X-Ray Metadata'],
            ['reduce X-Ray tracing cost on high-traffic API', '→ X-Ray Sampling Rules'],
            ['recommended vendor-neutral instrumentation for new AWS apps', '→ OpenTelemetry (AWS Distro for OpenTelemetry / ADOT)'],
            ['sub-minute custom metric granularity (every 1 second)', '→ CloudWatch High-Resolution Custom Metrics (PutMetricData StorageResolution=1)'],
            ['count specific ERROR strings in logs and trigger alarm', '→ CloudWatch Logs Metric Filter + CloudWatch Alarm → SNS'],
            ['prevent Kubernetes/EKS from routing traffic before pod warmup finishes', '→ Readiness probe (vs Liveness probe untuk restart container macet)']
          ],
          s: ['AWS X-Ray', 'AWS Distro for OpenTelemetry (ADOT)', 'Amazon CloudWatch', 'Amazon EventBridge', 'Amazon SNS', 'Elastic Load Balancing', 'Amazon ECS', 'Amazon EKS', 'Powertools for AWS Lambda']
        },
        {
          c: '4.3',
          t: 'Mengoptimalkan aplikasi memakai layanan & fitur AWS',
          d: 'Concurrency, profiling & tuning memori/CPU, SNS filter policies, caching berbasis header (CloudFront/API GW), application caching, optimasi resource, dan analisis bottleneck dari log.',
          p: [
            '<b>Concurrency, Profiling &amp; Menentukan Memori/CPU Optimal</b>: pahami <b>Lambda Concurrency</b> (kuota akun default <b>1.000</b>, soft limit; <b>Reserved Concurrency</b> membatasi &amp; mengisolasi jatah fungsi; <b>Provisioned Concurrency</b> menjaga instance tetap hangat tanpa <i>cold start</i>). Lakukan profiling performa memakai trace X-Ray, Application Signals, dan eksperimen memori (mis. <i>AWS Lambda Power Tuning</i>): karena CPU Lambda naik proporsional dengan memori (<b>128–10.240 MB</b>), menaikkan memori untuk fungsi CPU-bound sering mempercepat durasi secara drastis sekaligus menurunkan biaya total!',
            '<b>Filter Event Sebelum Invokasi &amp; Caching Berbasis Header</b>: kurangi pemanggilan Lambda yang tidak perlu memakai <b>SNS Subscription Filter Policies</b> (berbasis atribut atau payload pesan) dan <b>Event Source Mapping Event Filtering</b> (SQS/Kinesis/DynamoDB Streams) sehingga event yang tidak relevan langsung dibuang sebelum menyalakan fungsi. Untuk meng-cache respons API/konten berdasarkan request headers (mis. <code>Accept-Language</code>, versi API, atau query string), atur <b>Amazon CloudFront Cache Policies</b> atau <b>Amazon API Gateway Stage Caching</b> (TTL default 300 dtk, maks 3.600 dtk, dengan <i>cache key parameters</i>).',
            '<b>Application-Level Caching, Efisiensi Resource &amp; Bottleneck di Log</b>: terapkan <b>Amazon ElastiCache</b> (Redis/Valkey atau Memcached) untuk hasil query DB &amp; sesi, <b>DynamoDB DAX</b> untuk baca mikrodetik, serta <b>warm in-memory cache</b> di luar handler Lambda (reuse klien SDK, koneksi DB / <b>RDS Proxy</b>, dan nilai Secrets Manager). Optimalkan akses data: ganti DynamoDB <code>Scan</code> menjadi <code>Query</code>, pakai <code>ProjectionExpression</code>, aktifkan SQS Long Polling, dan gunakan S3 Multipart Upload. Analisis log dengan <b>CloudWatch Logs Insights</b> untuk melacak bottleneck — mis. cek lonjakan <code>INIT_DURATION</code> (cold start), distribusi p95/p99 durasi (<code>stats pct(@duration, 95), pct(@duration, 99)</code>), atau lonjakan durasi subsegment downstream di X-Ray.'
          ],
          k: [
            ['stop Lambda from being invoked for irrelevant SNS messages', '→ SNS Subscription Filter Policies (atribut / payload)'],
            ['filter SQS/Kinesis/DynamoDB Stream records before invoking Lambda', '→ Lambda Event Source Mapping Event Filtering'],
            ['cache API responses differently based on Accept-Language header', '→ CloudFront Cache Policy / API Gateway Cache Key Parameters'],
            ['find best memory/cost balance for CPU-bound Lambda function', '→ Naikkan Memory (CPU ikut naik) + uji profiling (Lambda Power Tuning)'],
            ['measure Lambda cold start overhead & p99 latency in logs', '→ CloudWatch Logs Insights (INIT_DURATION & pct(@duration, 99))'],
            ['avoid re-creating DB/SDK connections on every Lambda execution', '→ Inisialisasi di luar handler (execution environment reuse) + RDS Proxy'],
            ['keep Lambda warm with zero cold starts during predictable peak hours', '→ Provisioned Concurrency (+ Application Auto Scaling)']
          ],
          s: ['AWS Lambda', 'Amazon SNS', 'Amazon CloudFront', 'Amazon API Gateway', 'Amazon ElastiCache', 'DynamoDB Accelerator (DAX)', 'Amazon CloudWatch', 'AWS X-Ray', 'Amazon RDS']
        }
      ]
    }
  ],
  services: [
    ['Analytics & integration'],
    ['Amazon API Gateway', 'Membuat, mengamankan, dan mengelola REST API (VTL, cache 300–3.600 dtk, usage plans, WAF), HTTP API (hemat, JWT native), dan WebSocket API; stage variables, canary, custom domains, timeout default 29 dtk, error 502/504/429', 'REST vs HTTP vs WebSocket, VTL mapping, stage variables, CORS, usage plan, 502/504/429', '1, 2, 3, 4'],
    ['Amazon SQS', 'Antrean pesan decoupling: Visibility Timeout default 30 dtk (maks 12 jam), retensi 4–14 hari, Long Polling WaitTimeSeconds ≤ 20, delay ≤ 15 mnt, DLQ via maxReceiveCount; FIFO pakai MessageGroupId & dedup 5 menit', 'decoupling queue, Visibility Timeout, Long Polling, DLQ, FIFO MessageGroupId', '1, 4'],
    ['Amazon SNS', 'Pub/sub untuk pola fan-out satu pesan ke banyak antrean SQS/Lambda/email/SMS dan notifikasi alert; mendukung subscription filter policies berbasis atribut atau payload JSON', 'pub/sub fan-out, subscription filter policy, pipeline/alarm notifications', '1, 3, 4'],
    ['Amazon EventBridge', 'Event bus serverless untuk event-driven architecture: rules/event patterns, EventBridge Pipes (point-to-point + filter/enrichment), Scheduler, Archive & Replay, dan Schema Registry', 'event bus, event patterns, Pipes, Scheduler, archive & replay, SaaS events', '1, 3, 4'],
    ['Amazon Kinesis', 'Kinesis Data Streams (real-time berurutan per partition key, replay 24 jam–365 hari, Enhanced Fan-Out 2 MB/s/konsumer) dan Amazon Data Firehose (delivery near real-time serverless ke S3/Redshift/OpenSearch)', 'real-time streaming, shards, partition key, Enhanced Fan-Out, Data Firehose', '1'],
    ['AWS Step Functions', 'Orkestrasi workflow serverless (state machine JSON/YAML) dengan Retry/Catch/Wait/Parallel: Standard Workflows (audit penuh, ≤1 thn) vs Express Workflows (volume tinggi, ≤5 mnt)', 'serverless orchestration, state machine, Standard vs Express, Retry/Catch', '1, 3'],
    ['AWS AppSync', 'Layanan GraphQL & pub/sub API terkelola penuh dengan integrasi langsung ke DynamoDB, Lambda, RDS, dan OpenSearch serta dukungan offline sync', 'managed GraphQL API, real-time subscriptions, DynamoDB/Lambda resolvers', '1'],
    ['Amazon Athena', 'Query SQL serverless langsung ke file di Amazon S3 (log, CSV/JSON/Parquet) tanpa mengelola server — bayar per data yang dipindai', 'serverless SQL on S3, query archived logs, ad-hoc analytics', '1, 4'],
    ['Amazon OpenSearch Service', 'Mesin pencarian full-text, fuzzy search, autocomplete, dan analitik log operasional near real-time beserta OpenSearch Dashboards', 'full-text search, catalog search, real-time log exploration', '1, 4'],

    ['Compute & containers'],
    ['AWS Lambda', 'Komputasi serverless event-driven: timeout maks 900 dtk, RAM 128–10.240 MB (CPU ikut naik), /tmp 512 MB–10 GB, env vars ≤ 4 KB, zip 50 MB / 250 MB unzipped (≤5 layers) atau container 10 GB; versions/aliases, SnapStart, Reserved vs Provisioned Concurrency', 'timeout 900s, memory/CPU scaling, /tmp 10 GB, Layers, SnapStart, Destinations, ESM', '1, 2, 3, 4'],
    ['Amazon EC2', 'Server virtual elastis untuk aplikasi stateful/kustom, deployment CodeDeploy in-place/blue-green (appspec.yml), atau host worker ECS/EKS', 'virtual server, instance profile IAM role, CodeDeploy EC2 hooks, IMDSv2', '1, 2, 3, 4'],
    ['AWS Elastic Beanstalk', 'PaaS terkelola untuk deploy aplikasi web cepat tanpa urus infrastruktur manual; mendukung .ebextensions serta kebijakan All at once, Rolling, Rolling with additional batch, Immutable, Traffic splitting, dan Blue/Green (Swap URLs)', 'PaaS web deploy, .ebextensions, Immutable, Traffic splitting, Swap Environment URLs', '3, 4'],
    ['Amazon ECS', 'Orkestrasi container native AWS (launch type AWS Fargate serverless atau EC2) dengan Task Definitions (CPU/RAM/IAM task role), container health checks, dan CodeDeploy blue/green', 'Docker containers on AWS, Fargate vs EC2, Task Role, CodeDeploy Canary/Linear', '1, 3, 4'],
    ['Amazon EKS', 'Cluster Kubernetes terkelola di AWS untuk workload container dengan pod liveness & readiness probes, Helm/K8s manifests, dan IAM Roles for Service Accounts (IRSA)', 'managed Kubernetes, liveness & readiness probes, container orchestration', '1, 3, 4'],
    ['Amazon ECR', 'Container image registry privat terkelola untuk menyimpan Docker/OCI images bagi ECS, EKS, dan Lambda container images (hingga 10 GB) dengan immutable image tags & scanning', 'private container registry, immutable image tags, Lambda 10 GB image', '1, 3'],
    ['AWS Fargate', 'Mesin komputasi serverless untuk menjalankan container ECS dan EKS tanpa perlu provisioning, patching, atau scaling server EC2', 'serverless containers, pay per vCPU/RAM, no EC2 host management', '1, 3'],

    ['Database & caching'],
    ['Amazon DynamoDB', 'NoSQL key-value/document serverless (item maks 400 KB): 1 RCU = 1 strongly / 2 eventually consistent read/dtk ≤ 4 KB; 1 WCU = 1 write/dtk ≤ 1 KB; transaksi 2×; GSI (eventual, kapan saja) vs LSI (create table, strong, 10 GB/PK); Query vs Scan, LastEvaluatedKey, Conditional Writes', 'RCU/WCU math, GSI vs LSI, Query vs Scan, LastEvaluatedKey, optimistic locking, 400 KB', '1, 2, 4'],
    ['DynamoDB Accelerator (DAX)', 'Cache in-memory terkelola khusus DynamoDB (latensi mikrodetik, write-through, API kompatibel DynamoDB) — cocok untuk baca eventual berulang, bukan strongly consistent atau write-heavy', 'microsecond DynamoDB reads, write-through cache, drop-in SDK client', '1, 4'],
    ['Amazon DynamoDB Streams & TTL', 'DynamoDB Streams menangkap perubahan item (CDC) untuk memicu Lambda via Event Source Mapping; TTL menghapus item kadaluwarsa otomatis di latar belakang tanpa biaya WCU', 'DynamoDB CDC trigger Lambda, TTL zero-WCU auto-expire', '1, 4'],
    ['Amazon ElastiCache', 'Cache in-memory (Redis/Valkey untuk session store, leaderboard, pub/sub, persistence vs Memcached untuk cache sederhana multi-threaded) dengan pola Lazy Loading dan Write-Through', 'in-memory cache, stateless web sessions, lazy loading vs write-through', '1, 4'],
    ['Amazon RDS & Amazon RDS Proxy', 'Database relasional OLTP terkelola (PostgreSQL, MySQL, dll.) dengan Multi-AZ & Read Replicas; RDS Proxy menyediakan connection pooling agar Lambda tidak menghabiskan koneksi DB dan mempercepat failover', 'managed SQL OLTP, Read Replicas, RDS Proxy connection pooling for Lambda', '1, 2, 4'],
    ['Amazon Aurora', 'Database relasional cloud-native kompatibel MySQL/PostgreSQL berperforma tinggi dengan storage otomatis multi-AZ, Read Replicas cepat, Aurora Serverless v2, dan integrasi Secrets Manager', 'high-performance MySQL/PostgreSQL, Aurora Serverless v2, auto-scaling storage', '1, 2'],

    ['Developer tools & CI/CD'],
    ['AWS SAM (Serverless Application Model)', 'Framework IaC & CLI khusus serverless (Transform: AWS::Serverless-2016-10-31): sam build, sam local invoke, sam local start-api, sam deploy, sam sync, serta AutoPublishAlias + DeploymentPreference', 'Transform AWS::Serverless-2016-10-31, sam local invoke/start-api, sam sync, DeploymentPreference', '1, 3'],
    ['AWS CodePipeline', 'Layanan CI/CD orkestrasi terkelola yang menghubungkan Source (Git via CodeConnections) → Build → Test → Manual Approval → Deploy dengan penyimpanan artefak di S3', 'CI/CD workflow orchestration, stages & actions, manual approval', '3'],
    ['AWS CodeBuild', 'Layanan build & test terkelola serverless berbasis buildspec.yml (phases: install, pre_build, build, post_build; artifacts; cache; env parameter-store & secrets-manager)', 'buildspec.yml phases, automated unit tests, compile/package, build cache', '3, 4'],
    ['AWS CodeDeploy', 'Otomasi deployment ke EC2 (in-place/blue-green), Lambda, dan ECS (Canary, Linear, AllAtOnce) berbasis appspec.yml hooks (BeforeAllowTraffic/AfterAllowTraffic) + automatic rollback via CloudWatch Alarm', 'appspec.yml hooks, Canary/Linear/AllAtOnce, EC2 blue/green, automatic rollback', '3, 4'],
    ['AWS CodeArtifact', 'Repositori paket/artefak privat terkelola untuk menyimpan dan berbagi dependensi (npm, PyPI, Maven, NuGet) secara aman antar pipeline build', 'private package repository, npm/PyPI/Maven dependencies', '3'],
    ['AWS CodeConnections', 'Menghubungkan repositori Git eksternal (seperti GitHub, GitLab, Bitbucket) secara aman ke CodePipeline dan CodeBuild untuk memicu CI/CD saat kode di-push', 'connect GitHub/GitLab/Bitbucket to CodePipeline, Git source trigger', '3'],
    ['AWS Amplify', 'Platform hosting web & full-stack frontend/mobile dengan fitur Amplify Hosting branches yang otomatis membuat lingkungan preview terpisah per branch Git', 'Amplify Hosting branches, branch preview environments, frontend CI/CD', '3'],
    ['AWS Copilot', 'Alat CLI terkelola untuk membantu developer menyiapkan, mengonfigurasi, dan men-deploy aplikasi containerized ke environment terpisah di AWS secara cepat', 'CLI for containerized app environments, simplified container deploys', '3'],
    ['AWS CloudShell', 'Terminal shell berbasis browser yang sudah terautentikasi dan dilengkapi AWS CLI serta alat developer untuk testing dan debugging cepat', 'browser-based shell, pre-authenticated AWS CLI, quick dev testing', '3'],
    ['AWS X-Ray', 'Distributed tracing untuk melacak alur & latensi request antar-microservice: Segments, Subsegments, Annotations (diindeks & bisa difilter) vs Metadata (tidak diindeks), Sampling Rules, X-Ray Daemon / Active Tracing', 'distributed tracing, Annotations vs Metadata, Segments/Subsegments, Sampling Rules', '4'],
    ['AWS Distro for OpenTelemetry (ADOT)', 'Distribusi OpenTelemetry yang didukung AWS — direkomendasikan AWS untuk instrumentasi traces dan metrik aplikasi baru secara standar dan vendor-neutral', 'OpenTelemetry recommended for new instrumentation, traces & metrics', '4'],
    ['Powertools for AWS Lambda', 'Pustaka developer resmi untuk menerapkan structured logging (JSON), custom metrics berbasis EMF, tracing X-Ray, dan idempotency di Lambda dengan kode minimal', 'Lambda structured logging, EMF metrics, tracing helper library', '1, 4'],
    ['Amazon Q Developer', 'Asisten AI generatif di IDE dan konsol AWS untuk saran kode inline, menjelaskan kode, refactoring, memindai kerentanan keamanan, serta men-generate automated tests', 'AI coding assistant, generate automated tests, code security scan', '1, 3'],
    ['AWS SDK & AWS Encryption SDK', 'AWS SDK menangani pemanggilan API AWS, tanda tangan SigV4, retry/backoff, dan paginasi; AWS Encryption SDK menyederhanakan client-side envelope encryption dengan AWS KMS', 'programmatic AWS API calls, SigV4, default credential chain, client-side encryption', '1, 2'],

    ['Management, IaC & observability'],
    ['AWS CloudFormation', 'Infrastructure as Code deklaratif (YAML/JSON) untuk provisioning resource repeatable: Parameters, Mappings, Conditions, Outputs/Exports, Change Sets, Stack Policies, Drift Detection, dan Rollback Triggers', 'IaC YAML/JSON, Change Sets, Drift Detection, Rollback Triggers, Stack Events', '3, 4'],
    ['AWS CDK (Cloud Development Kit)', 'Framework IaC memakai bahasa pemrograman (TypeScript, Python, Java, C#, Go) yang di-compile menjadi template CloudFormation: cdk bootstrap → cdk synth → cdk deploy', 'IaC in TypeScript/Python, cdk bootstrap, cdk synth, cdk deploy', '3'],
    ['AWS AppConfig', 'Mengelola feature flags dan konfigurasi runtime dinamis per environment tanpa redeploy kode, lengkap dengan Validators (JSON Schema/Lambda), strategi deploy bertahap, dan rollback otomatis via alarm', 'feature flags, dynamic runtime config, validators, rollback on alarm', '3'],
    ['Amazon CloudWatch', 'Observabilitas terpusat: CloudWatch Logs & Logs Insights, Metric Filters, Embedded Metric Format (EMF), High-Resolution Custom Metrics (1 dtk via PutMetricData), Application Signals, Contributor Insights, Dashboards & Alarms', 'Logs Insights, EMF, high-res 1s metrics, Metric Filters, Application Signals, Alarms', '4'],
    ['AWS CloudTrail', 'Merekam jejak audit panggilan API AWS (siapa memanggil API apa, kapan, dari mana) untuk investigasi keamanan dan troubleshooting izin', 'API audit trail, who called what API, governance & security forensics', '2, 4'],
    ['AWS Systems Manager (Parameter Store & Session Manager)', 'Parameter Store menyimpan konfigurasi hierarkis & secret SecureString (KMS) berbiaya rendah; Session Manager membuka akses shell aman ke EC2 tanpa SSH key atau port 22', 'Parameter Store SecureString, hierarchical config, Session Manager no SSH', '2, 3'],
    ['AWS CLI', 'Antarmuka command-line untuk interaksi cepat dengan layanan AWS, menjalankan skrip CI/CD, dan debugging (mis. aws sts get-caller-identity / decode-authorization-message)', 'command-line automation, CI/CD scripting, STS debugging commands', '2, 3, 4'],

    ['Networking'],
    ['Amazon CloudFront', 'CDN global untuk meng-cache aset & respons API di Edge Locations dengan Cache Policies (cache key berdasarkan header, query string, atau cookie) serta Origin Access Control (OAC) ke S3', 'CDN edge caching, Cache Policy by request headers, CloudFront OAC', '1, 3, 4'],
    ['Elastic Load Balancing (ELB)', 'Mendistribusikan trafik ke target sehat: ALB (Layer 7 HTTP/HTTPS path/host routing, health checks, Lambda target, CodeDeploy ECS) dan NLB (Layer 4 TCP/UDP ultra-rendah latensi)', 'ALB L7 routing, target group health checks, blue/green ECS', '1, 3, 4'],
    ['Amazon Route 53', 'DNS terkelola dengan Alias records (untuk API Gateway custom domain, CloudFront, ALB), Weighted/Failover/Latency routing, dan Health Checks', 'managed DNS, custom domain Alias record, health checks, CNAME swap', '3, 4'],
    ['Amazon VPC', 'Jaringan virtual privat untuk menempatkan Lambda, ECS, EC2, dan RDS di private subnet; Lambda di VPC butuh NAT Gateway untuk internet keluar dan VPC Endpoints (Gateway/Interface) untuk akses privat ke layanan AWS', 'Lambda in VPC ENI, NAT Gateway for internet, Gateway/Interface VPC Endpoints', '1, 2, 4'],

    ['Security & encryption'],
    ['Amazon Cognito', 'User Pools = autentikasi user (daftar/login/federasi) yang menerbitkan JWT (ID, access, refresh); Identity Pools = menukar token menjadi kredensial AWS sementara via STS untuk akses langsung ke layanan AWS', 'User Pools JWT vs Identity Pools temporary AWS credentials, federated login', '2'],
    ['AWS IAM', 'Mengatur identitas & izin least privilege: IAM Roles (execution/task/instance role), identity-based vs resource-based policies, Explicit Deny selalu menang, dan condition keys (mis. dynamodb:LeadingKeys)', 'least privilege IAM roles, Explicit Deny, resource-based policy, LeadingKeys', '2'],
    ['AWS STS (Security Token Service)', 'Menerbitkan kredensial sementara: AssumeRole (lintas akun/session policy), AssumeRoleWithWebIdentity (OIDC/Cognito), GetSessionToken (MFA), GetCallerIdentity, dan decode-authorization-message', 'AssumeRole, AssumeRoleWithWebIdentity, GetSessionToken MFA, decode-authorization-message', '2, 4'],
    ['AWS KMS (Key Management Service)', 'Manajemen kunci enkripsi: direct Encrypt ≤ 4 KB; > 4 KB pakai Envelope Encryption (GenerateDataKey); rotasi otomatis symmetric CMK 90–2.560 hari (asymmetric/imported tidak bisa auto-rotate; AWS managed tahunan); cross-account butuh Key Policy + IAM', 'GenerateDataKey envelope encryption, 4 KB limit, rotation 90-2560d, cross-account Key Policy + IAM', '2'],
    ['AWS Secrets Manager', 'Menyimpan, mengenkripsi, dan merotasi rahasia/password database (RDS, Aurora, Redshift) secara otomatis menggunakan fungsi Lambda — cache di aplikasi untuk hemat biaya & hindari throttling', 'automatic secret rotation, database credentials, cache secrets in Lambda', '2, 3'],
    ['AWS Certificate Manager (ACM) & AWS Private CA', 'ACM menerbitkan & memperpanjang sertifikat TLS publik otomatis (us-east-1 untuk CloudFront/edge API GW); AWS Private CA menerbitkan sertifikat privat untuk PKI internal & mTLS', 'ACM public TLS auto-renew vs AWS Private CA internal PKI/mTLS', '2, 3'],
    ['AWS WAF', 'Web Application Firewall Layer 7 di depan API Gateway, CloudFront, atau ALB untuk memblokir SQL injection, XSS, bot, dan rate-based HTTP flood', 'L7 firewall, block SQLi/XSS, rate-based rules on API Gateway/CloudFront', '2'],
    ['Amazon Macie', 'Layanan berbasis ML untuk memindai dan mendeteksi data sensitif seperti PII/PHI yang tidak sengaja tersimpan di bucket Amazon S3', 'automated PII/PHI discovery in S3, data classification', '2'],

    ['Storage'],
    ['Amazon S3', 'Object storage tahan lama (11 9s) untuk menyimpan artefak CI/CD, file besar (> 400 KB pointer DynamoDB), situs statis, S3 Event Notifications pemicu Lambda, enkripsi SSE-S3/SSE-KMS/SSE-C, serta S3 Lifecycle', 'artifact storage, large blobs > 400 KB, S3 Events trigger, SSE-KMS, Lifecycle', '1, 2, 3'],
    ['Amazon EFS', 'Shared file system Linux NFS multi-AZ elastis — dapat di-mount ke AWS Lambda atau ECS saat aplikasi butuh storage bersama/persisten melebihi batas /tmp 10 GB', 'shared NFS storage, mount EFS to Lambda (>10 GB /tmp)', '1, 3'],
    ['Amazon EBS', 'Block storage per-AZ untuk volume disk instance EC2 (gp3, io2) dengan enkripsi volume via AWS KMS dan backup snapshot', 'EC2 block storage, KMS encrypted volumes, snapshots', '1, 2, 3'],

    ['Core developer concepts'],
    ['Event-Driven, Microservices, Monolithic, Choreography & Orchestration', 'Monolithic = 1 paket rapat; Microservices = layanan kecil mandiri; Event-driven = bereaksi pada event; Choreography = koordinasi terdesentralisasi via EventBridge/SNS/SQS; Orchestration = kendali alur terpusat via Step Functions; Fan-out = SNS → banyak SQS', 'microservices vs monolithic, choreography vs orchestration, fanout pattern', '1'],
    ['Stateful vs Stateless & Tightly vs Loosely Coupled', 'Stateless memindahkan session keluar server (ElastiCache/DynamoDB) agar mudah scale-out; Loosely coupled memisahkan komponen memakai antrean/event (SQS/SNS/EventBridge) untuk komunikasi asinkron tahan gagal', 'stateless web tier, session store, loose coupling, sync vs async', '1'],
    ['Fault Tolerance, Retry Backoff + Jitter, Circuit Breaker & Idempotency', 'Tangani kegagalan jaringan/throttling dengan retry + exponential backoff + jitter (cegah thundering herd), circuit breaker (stop sementara saat pihak ketiga down), dan idempotency (aman diulang tanpa efek ganda)', 'exponential backoff with jitter, circuit breaker, idempotent handler, fault tolerant', '1'],
    ['Lambda Invocation Models, Destinations, DLQ & ESM', 'Sync (klien retry) vs Async (2× retry, max event age 6 jam, Destinations on-success/on-failure, DLQ SQS/SNS khusus async) vs Event Source Mapping (SQS/Kinesis/DDB Streams: batch size/window, bisect on error, ReportBatchItemFailures)', 'sync vs async vs ESM, ReportBatchItemFailures, bisect on error, DLQ async only', '1'],
    ['Lambda Packaging, Concurrency, SnapStart & VPC ENI', 'Zip 50 MB / 250 MB unzipped (≤5 layers) vs Container 10 GB; Reserved Concurrency (batas/jaminan) vs Provisioned Concurrency (hangat tanpa cold start), default akun 1.000; SnapStart pangkas cold start; Lambda di VPC pakai ENI + butuh NAT GW untuk internet', '50/250 MB zip, 5 layers, 10 GB container, Reserved vs Provisioned, SnapStart, VPC NAT', '1, 3, 4'],
    ['DynamoDB Keys, Capacity Math, Consistency & Locking', 'Partition key kardinalitas tinggi cegah hot partition; Query vs Scan (+ Parallel Scan); paginasi LastEvaluatedKey; 1 RCU = 1 strong / 2 eventual ≤ 4 KB; 1 WCU = 1 write ≤ 1 KB; transaksi 2×; Conditional Writes & Optimistic Locking (atribut version)', 'high-cardinality PK, RCU/WCU calculation, strong vs eventual, optimistic locking', '1'],
    ['Data Serialization & Caching Patterns', 'Serialisasi/deserialisasi mengubah struktur objek ↔ JSON/biner/DynamoDB AttributeValue; pola caching: Lazy Loading (isi saat miss, hindari data tak terpakai) vs Write-Through (selalu segar saat tulis, penalti tulis)', 'serialization/deserialization, lazy loading vs write-through caching, TTL', '1, 4'],
    ['Federated Access, Bearer Tokens (JWT), Fine-Grained Auth & Multi-Tenant', 'Federasi OIDC/SAML/Cognito mengeluarkan bearer token JWT; kontrol akses granular & multi-tenant memakai IAM Condition dynamodb:LeadingKeys, S3 prefix per tenant, STS inline session policy, dan KMS Encryption Context', 'federated access, JWT bearer token, cross-service auth, multi-tenant isolation', '2'],
    ['Encryption Models, Envelope Encryption, Certificates & SSH Keys', 'At rest (KMS) vs in transit (TLS/HTTPS); Client-side (enkripsi sebelum kirim) vs Server-side; Envelope Encryption via kms:GenerateDataKey (>4 KB); rotasi symmetric CMK 90–2.560 hari; ACM vs Private CA; SSH key dev vs SSM Session Manager', 'client-side vs server-side, envelope encryption, key rotation, Private CA, SSH keys', '2'],
    ['Data Classification (PII/PHI), Sanitization & Masking', 'Klasifikasikan PII/PHI dan cegah kebocoran lewat sanitasi input, masking nomor sensitif sebelum dicatat ke log (atau CloudWatch Logs Data Protection), enkripsi env vars Lambda (KMS helpers), dan pemindaian Macie', 'PII/PHI classification, data masking & sanitization, encrypted env vars', '2'],
    ['CI/CD Artifacts, IaC Templates, Deployment Strategies & Rollbacks', 'Kemas artefak + buildspec.yml/appspec.yml di repo Git; deklarasikan infra dengan SAM/CloudFormation/CDK; rilis aman via Canary, Linear, Rolling, Immutable, atau Blue/Green lengkap dengan automatic rollback saat CloudWatch Alarm menyala', 'buildspec.yml, appspec.yml, Canary/Linear/Blue-Green/Immutable, automatic rollback', '3'],
    ['Logging vs Monitoring vs Observability, Profiling & Health Checks', 'Logging = catatan event, Monitoring = metrik/alarm kondisi diketahui, Observability = logs + metrics + traces untuk diagnosis masalah tak terduga; padukan structured logging, X-Ray/ADOT, profiling RAM/CPU, health checks & readiness probes', 'root cause analysis, logging vs monitoring vs observability, profiling, readiness probes', '4']
  ],
  questions: []
};
