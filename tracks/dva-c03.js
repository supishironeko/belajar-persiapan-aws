/* Data materi AWS Certified Developer - Associate (DVA-C03)
   Selaras dengan exam-topics-dva-c03.md (4 domain, 12 task 1.1–4.3, dan kamus layanan). */
window.TRACK_DVA = {
  code: 'DVA-C03',
  name: 'AWS Certified Developer - Associate',
  audience: 'Untuk developer yang sudah punya pengalaman dasar membangun aplikasi di AWS dan ingin mematangkan pengembangan serverless, keamanan aplikasi & layanan AI, pengujian, CI/CD kontainer, serta debugging produksi.',
  examFacts: [
    '{total} soal ({scored} dinilai + {unscored} tidak dinilai)',
    '{minutes} menit',
    'Skor lulus {pass} (skala 100–1000)',
    'USD 150'
  ],
  story: 'Bayangkan aplikasi pesanan online yang baru menambah asisten dukungan AI. Mulai dengan menulis API, fungsi Lambda, dan akses data store yang tahan lonjakan (Domain 1). Lalu kunci autentikasi, enkripsi, data sensitif, dan pagar pengaman AI (Domain 2). Kemas kontainer/artefak, uji otomatis, dan rilis aman lewat CI/CD (Domain 3). Setelah tayang, lacak error di log/trace dan optimalkan latensi serta biayanya (Domain 4).',
  note: 'Peta 4 domain dan 12 task pengembangan aplikasi AWS tingkat Associate (DVA-C03): pengembangan & integrasi AI, keamanan aplikasi & AI, pengujian & deployment CI/CD, serta troubleshooting & optimasi.',
  hero: {
    title: 'Empat domain, satu alur developer AWS',
    lead: 'Mulai dengan menulis kode aplikasi cloud-native, API, Lambda, data store, dan integrasi AI (Domain 1), amankan autentikasi, enkripsi, data sensitif, dan risiko layanan AI (Domain 2), siapkan artefak/kontainer, uji otomatis, dan rilis lewat CI/CD & IaC (Domain 3), lalu lacak bug, bangun observabilitas, dan optimalkan performa di produksi (Domain 4). Klik domain mana saja untuk lompat ke materinya.',
    loop: '<b>↺ Alurnya berputar:</b> temuan trace X-Ray, CloudWatch Logs Insights, investigasi insiden, dan bottleneck performa di Domain 4 langsung jadi masukan untuk memperbaiki kode, query data store, dan strategi caching kembali ke <b>Domain 1</b>.'
  },
  domains: [
    {
      id: 'dva-d1',
      n: 1,
      name: 'Development with AWS Services',
      idn: 'Pengembangan Aplikasi AWS',
      weight: '30%',
      one: 'Bangun kode cloud-native, API Gateway, messaging/event (SQS, SNS, EventBridge, Kinesis), fungsi AWS Lambda, data store (DynamoDB, ElastiCache, S3), serta integrasi Kiro dan Amazon Bedrock.',
      to: 'Setelah kode, API, Lambda, data store, dan integrasi AI berjalan, kunci autentikasi, enkripsi, rahasia, dan keamanan AI-nya di Domain 2.',
      intro: 'Domain terbesar di DVA-C03 (30%). Fokusnya ke praktik nyata developer: mendesain komponen stateless & loosely coupled, membangun API yang solid, memaksimalkan AWS Lambda (VPC, konfigurasi, error handling, event source mapping), memilih pola akses DynamoDB & caching, memakai Kiro dalam alur kerja AI-assisted development, serta mengintegrasikan Amazon Bedrock ke aplikasi.',
      from: 'Titik awal siklus hidup aplikasi. Semua aturan keamanan, pengujian, pipeline CI/CD, dan debugging di domain berikutnya berangkat dari desain kode dan layanan AWS di sini.',
      next: '<b>Domain 2:</b> setiap API, fungsi Lambda, koneksi database, dan panggilan Amazon Bedrock wajib memakai autentikasi token/IAM role, enkripsi KMS, serta kontrol privasi & keamanan AI.',
      flows: [
        {
          t: 'Arsitektur aplikasi cloud-native, decoupled & integrasi AI di AWS',
          s: [
            ['API & Edge', 'API Gateway (REST/HTTP/WS) · AppSync · CloudFront'],
            ['Decouple & Event', 'SQS (queue + DLQ) · SNS (fan-out) · EventBridge · Kinesis'],
            ['Compute & AI', 'AWS Lambda (sync/async/ESM) · Step Functions · Amazon Bedrock · Kiro'],
            ['Data & Cache', 'DynamoDB (+ DAX) · ElastiCache · RDS/Aurora · S3 · OpenSearch']
          ],
          lp: '<b>Pola klasik developer:</b> buat tier aplikasi <b>stateless</b> (simpan session di ElastiCache/DynamoDB), pisahkan proses lambat pakai <b>SQS/EventBridge</b>, dan pastikan handler selalu <b>idempotent</b>.'
        },
        {
          t: 'Siklus eksekusi AWS Lambda & penanganan error',
          s: [
            ['Init (Cold Start)', 'Download kode · runtime init · inisialisasi klien SDK/DB di luar handler'],
            ['Invoke (Warm)', 'Timeout maks 30 mnt · reuse koneksi · /tmp 512 MB–10 GB'],
            ['Error Handling', 'Sync → klien retry · Async → 2× retry + Destination/DLQ · ESM → batch/bisect'],
            ['Integrasi', 'VPC private subnet (NAT GW / VPC Endpoints) · Layers ≤5 · Container ≤10 GB']
          ],
          lp: '<b>Aturan penting:</b> <b>DLQ (SQS/SNS)</b> di Lambda hanya untuk <b>async invocation</b>; untuk stream/SQS pakai <b>Event Source Mapping</b> (<code>ReportBatchItemFailures</code>, bisect on error, on-failure destination).'
        }
      ],
      tasks: [
        {
          c: '1.1',
          t: 'Mengembangkan kode aplikasi yang berjalan di AWS',
          d: 'Decoupling, sync vs async, ketahanan kode (retry backoff + jitter, idempotency), API Gateway, SDK, serialisasi, event-driven & streaming, Kiro, serta integrasi Amazon Bedrock.',
          p: [
            '<b>Pola Arsitektur &amp; Decoupling</b>: bedakan <b>tightly coupled</b> vs <b>loosely coupled</b> (dipisah antrean/event agar satu komponen lambat/down tidak menjatuhkan komponen lain), <b>choreography</b> (layanan bereaksi mandiri lewat <b>EventBridge/SNS/SQS</b>) vs <b>orchestration</b> (alur terpusat dengan <code>Retry</code>/<code>Catch</code> di <b>AWS Step Functions</b>), serta pola <b>fan-out</b> (1 topik <b>SNS</b> menyalin event ke banyak antrean <b>SQS</b>). Jaga tier aplikasi tetap <b>stateless</b> dan bedakan panggilan <b>synchronous</b> (API Gateway) vs <b>asynchronous</b> (SQS/EventBridge).',
            '<b>Amazon API Gateway (Create, Extend &amp; Maintain API)</b>: pilih <b>REST API</b> (VTL mapping templates, request validation, response cache 300–3.600 dtk, usage plans, WAF, Private API), <b>HTTP API</b> (lebih hemat &amp; latensi rendah, JWT/OIDC native, tanpa VTL/cache/usage plans), atau <b>WebSocket API</b> (dua arah persisten). Kuasai <b>CORS</b> (preflight <code>OPTIONS</code> + header <code>Access-Control-Allow-Origin</code>), <b>request validation</b>, <b>VTL body mapping</b>, <b>usage plans &amp; API keys</b> (bukan autentikasi!), <b>integration timeout 29 detik default</b>, serta kode error klasik: <b>502</b> (format respons Lambda proxy salah), <b>504</b> (timeout), <b>429</b> (throttling).',
            '<b>Messaging, EventBridge &amp; Streaming</b>: di <b>Amazon SQS</b>, kuasai <b>Visibility Timeout</b> default <b>30 dtk</b> (maks <b>12 jam</b>), retensi <b>4–14 hari</b>, <b>Long Polling</b> <code>WaitTimeSeconds</code> hingga <b>20 dtk</b>, <b>Delay Queue</b> hingga <b>15 mnt</b>, <b>DLQ</b> (<code>maxReceiveCount</code>), batch hingga 10 pesan (payload batch maks <b>1 MiB</b>), dan <b>SQS FIFO</b> (<code>MessageGroupId</code> + deduplikasi <b>5 mnt</b>). Pakai <b>Amazon SNS</b> untuk fan-out dengan filter policies, <b>Amazon EventBridge</b> untuk event patterns, Pipes, Scheduler, dan Archive &amp; Replay, serta <b>Amazon Kinesis Data Streams</b> untuk streaming real-time berurutan per partition key (<i>Enhanced Fan-Out</i> 2 MB/s per konsumer).',
            '<b>AWS SDK, Serialisasi &amp; Ketahanan Kode</b>: pakai <b>AWS SDK</b> dengan paginator (mis. <code>list_objects_v2</code>) dan rantai kredensial default. Tangani <b>serialisasi/deserialisasi</b> data secara konsisten — misalnya low-level DynamoDB API membutuhkan deskriptor tipe <i>AttributeValue</i> (<code>{"S": "..."}</code>), sehingga gunakan <b>DocumentClient</b> atau utilitas <i>marshall/unmarshall</i> untuk objek JSON standar. Terapkan <b>idempotency</b> (catat request key dengan conditional write di DynamoDB / Powertools idempotency), <b>circuit breaker</b>, dan <b>retry + exponential backoff + jitter</b> agar lonjakan 429/503 tidak memicu <i>thundering herd</i>.',
            '<b>AI-Assisted Development (Kiro) &amp; Integrasi Amazon Bedrock</b>: gunakan <b>Kiro</b> pada tingkat kapabilitas untuk alur pengembangan terstruktur — <b>Specs</b> (persyaratan → desain → daftar tugas coding), <b>Steering</b> (file Markdown aturan proyek persisten di tiap sesi), <b>Hooks</b> (otomasi berulang saat event file), serta saran kode, review, dan refactoring. Untuk mengintegrasikan AI generatif terkelola ke aplikasi, panggil <b>Amazon Bedrock Runtime</b> lewat <b>Converse API</b> (<code>Converse</code> / <code>ConverseStream</code> — satu skema pesan seragam lintas penyedia model, mendukung system prompt &amp; tool use) dan gunakan <b>Amazon Bedrock Knowledge Bases</b> untuk RAG terkelola beserta sitasi sumber.',
            '<b>Tabel Keputusan Amazon API Gateway (REST vs HTTP vs WebSocket):</b><div class="scroll"><table class="stack"><thead><tr><th>Tipe API</th><th>Protokol &amp; Arah</th><th>Fitur Khas</th><th>Kapan Dipilih</th></tr></thead><tbody><tr><td data-l="Tipe API">REST API</td><td data-l="Protokol &amp; Arah">HTTP/HTTPS (request-response)</td><td data-l="Fitur Khas">VTL mapping templates, request validation, response cache (300–3.600 dtk), Usage Plans + API Keys, WAF, Private API, Canary</td><td data-l="Kapan Dipilih">Butuh transformasi payload VTL, caching bawaan, usage plan per klien, atau endpoint Private VPC</td></tr><tr><td data-l="Tipe API">HTTP API</td><td data-l="Protokol &amp; Arah">HTTP/HTTPS (request-response)</td><td data-l="Fitur Khas">Latensi lebih rendah &amp; biaya lebih hemat; JWT/OIDC &amp; IAM authorizer native, auto-deploy stage; <b>tanpa</b> VTL/cache/usage plans</td><td data-l="Kapan Dipilih">Proxy ringan ke Lambda atau HTTP/ALB dengan biaya termurah &amp; butuh validasi JWT cepat</td></tr><tr><td data-l="Tipe API">WebSocket API</td><td data-l="Protokol &amp; Arah">Stateful full-duplex (<code>wss://</code>)</td><td data-l="Fitur Khas">Route <code>$connect</code>, <code>$disconnect</code>, <code>$default</code>; server bisa push pesan balik lewat <code>connectionId</code></td><td data-l="Kapan Dipilih">Aplikasi chat real-time, kolaborasi live, dashboard streaming, atau notifikasi push dua arah</td></tr></tbody></table></div>',
            '<b>Tabel Keputusan Messaging &amp; Event AWS (SQS vs SNS vs EventBridge vs Kinesis):</b><div class="scroll"><table class="stack"><thead><tr><th>Layanan</th><th>Model &amp; Retensi</th><th>Urutan &amp; Filtering</th><th>Kapan Dipilih</th></tr></thead><tbody><tr><td data-l="Layanan">Amazon SQS</td><td data-l="Model &amp; Retensi">Pull queue (1 pesan → 1 worker) · retensi 4–14 hari · visibility 30 dtk–12 jam</td><td data-l="Urutan &amp; Filtering">FIFO: urutan ketat per <code>MessageGroupId</code> + dedup 5 mnt · DLQ via <code>maxReceiveCount</code></td><td data-l="Kapan Dipilih">Decoupling produser–konsumer, meredam lonjakan beban, atau antrean kerja asinkron</td></tr><tr><td data-l="Layanan">Amazon SNS</td><td data-l="Model &amp; Retensi">Push pub/sub (1 → banyak subscriber) · tanpa retensi antrean</td><td data-l="Urutan &amp; Filtering">Filter policy (atribut atau payload JSON) · SNS FIFO → SQS FIFO</td><td data-l="Kapan Dipilih">Fan-out satu pesan ke banyak antrean SQS, Lambda, email/SMS, atau webhook sekaligus</td></tr><tr><td data-l="Layanan">Amazon EventBridge</td><td data-l="Model &amp; Retensi">Event bus serverless · Archive &amp; Replay · Pipes &amp; Scheduler</td><td data-l="Urutan &amp; Filtering">Routing berbasis konten JSON (event patterns) lintas AWS, custom app &amp; SaaS + Schema Registry</td><td data-l="Kapan Dipilih">Arsitektur event-driven kompleks, integrasi SaaS, routing fleksibel, atau replay event</td></tr><tr><td data-l="Layanan">Kinesis Data Streams</td><td data-l="Model &amp; Retensi">Stream real-time berbasis shard · retensi 24 jam–365 hari (replayable)</td><td data-l="Urutan &amp; Filtering">Urut per <code>PartitionKey</code> · banyak konsumer paralel (Enhanced Fan-Out 2 MB/s/konsumer)</td><td data-l="Kapan Dipilih">Clickstream/IoT/log berkecepatan tinggi dengan banyak konsumer real-time &amp; replay</td></tr></tbody></table></div>'
          ],
          k: [
            ['transform request/response or validate JSON schema in API GW', '→ REST API Mapping Templates (VTL) & Request Validation'],
            ['cheapest low-latency JWT API proxy to Lambda', '→ API Gateway HTTP API'],
            ['prevent duplicate payment charges on client retries', '→ Idempotency key + conditional write di DynamoDB'],
            ['handle intermittent 429/503 throttling without retry storms', '→ Bounded exponential backoff with jitter'],
            ['single unified API across multiple Amazon Bedrock models', '→ Bedrock Runtime Converse / ConverseStream API'],
            ['managed RAG with S3 documents and source citations', '→ Amazon Bedrock Knowledge Bases'],
            ['spec-driven development and persistent repo conventions', '→ Kiro Specs & Workspace Steering'],
            ['reduce SQS empty receives and polling cost', '→ SQS Long Polling (WaitTimeSeconds hingga 20)'],
            ['SQS message processed twice before worker finishes', '→ Naikkan Visibility Timeout melebihi durasi kerja']
          ],
          s: ['Amazon API Gateway', 'Amazon SQS', 'Amazon SNS', 'Amazon EventBridge', 'Amazon Kinesis Data Streams', 'AWS Step Functions', 'Amazon Bedrock', 'Kiro', 'AWS SDK', 'Powertools for AWS Lambda'],
          traps: [
            { id: 'D111', en: 'API keys in API Gateway Usage Plans meter traffic; they are not authentication.', id_text: 'API key dan Usage Plan hanya mengatur kuota/throttling, bukan autentikasi pengguna.', url: 'https://docs.aws.amazon.com/apigateway/latest/developerguide/api-gateway-api-usage-plans.html' },
            { id: 'D112', en: 'Converse uses one schema across supported Bedrock models, while InvokeModel uses provider-specific bodies.', id_text: 'Pakai Converse/ConverseStream untuk skema pesan seragam lintas penyedia model; InvokeModel memakai body khusus tiap penyedia.', url: 'https://docs.aws.amazon.com/bedrock/latest/userguide/conversation-inference.html' },
            { id: 'D113', en: 'Retry backoff without jitter synchronizes callers into repeated traffic spikes.', id_text: 'Exponential backoff tanpa jitter membuat ratusan klien tetap mengulang di detik yang sama.', url: 'https://builder.aws.com/content/3EumjoZascWd1oZiEgL8ORlv3qE/timeouts-retries-and-backoff-with-jitter' }
          ]
        },
        {
          c: '1.2',
          t: 'Mengembangkan kode untuk AWS Lambda',
          d: 'Akses VPC dari Lambda, konfigurasi batas & parameter (timeout 30 mnt, RAM, /tmp, layers, extensions), serta event lifecycle & error handling (Sync, Async, ESM).',
          p: [
            '<b>Konfigurasi &amp; Batas Penting Lambda</b>: <b>Timeout</b> fungsi standar kini hingga <b>1.800 detik (30 menit)</b> — dan untuk sebagian invokasi asinkron/ESM pada <i>Lambda Managed Instances</i> hingga <b>5.400 detik (90 menit)</b>. <b>Memory</b> <b>128–10.240 MB</b> (menaikkan memori otomatis menambah vCPU &amp; bandwidth jaringan). Storage sementara <code>/tmp</code> <b>512 MB–10 GB</b> (pasang <b>Amazon EFS</b> jika butuh ruang bersama/persisten &gt; 10 GB). <b>Environment variables</b> total maks <b>4 KB</b>. Paket deployment: <b>50 MB</b> zipped (unggah langsung), <b>250 MB</b> unzipped termasuk <b>maks 5 Lambda Layers</b>, atau <b>Container Image hingga 10 GB</b> (dari Amazon ECR). <b>Lambda Extensions</b> (internal vs eksternal — eksternal berjalan di proses terpisah dan menerima event <code>Shutdown</code>) melayani agen observabilitas/rahasia.',
            '<b>Akses Resource Privat di VPC</b>: hubungkan Lambda ke private subnet &amp; Security Group agar bisa mengakses RDS, ElastiCache, atau API internal lewat <b>Hyperplane ENI</b>. Begitu Lambda masuk VPC, ia <b>tidak mendapat IPv4 publik</b> — butuh <b>NAT Gateway</b> di public subnet untuk internet keluar, atau <b>VPC Endpoints</b> (<b>Gateway Endpoint</b> gratis untuk S3/DynamoDB dan <b>Interface Endpoint / PrivateLink</b> untuk Secrets Manager, Bedrock, dll.) agar trafik tetap privat tanpa NAT.',
            '<b>Event Lifecycle &amp; Error Handling (Sync, Async, Event Source Mapping)</b>: <b>Synchronous</b> (API GW, ALB): error langsung kembali ke pemanggil tanpa retry Lambda. <b>Asynchronous</b> (S3, SNS, EventBridge): Lambda otomatis retry <b>2 kali</b> secara default (max event age <b>6 jam</b>); gunakan <b>Lambda Destinations</b> (<i>on-success</i> &amp; <i>on-failure</i> membawa catatan invokasi lengkap) atau <b>DLQ (SQS/SNS)</b> khusus async. <b>Event Source Mapping / ESM</b> (SQS, Kinesis, DynamoDB Streams): atur <b>Batch Size</b>, <b>Batching Window</b>, <b>Event Filtering</b> (<code>FilterCriteria</code>), serta <b><code>ReportBatchItemFailures</code></b> agar hanya item gagal yang diulang; untuk stream tambahkan <b>Bisect Batch on Function Error</b> + <b>MaximumRetryAttempts</b> + <b>On-Failure Destination</b> agar record <i>poison-pill</i> tidak memblokir shard.',
            '<b>Tabel Keputusan Tipe Invokasi Lambda &amp; Penanganan Error:</b><div class="scroll"><table class="stack"><thead><tr><th>Tipe Invokasi</th><th>Contoh Pemicu</th><th>Retry &amp; Alur Error</th><th>Fitur Kunci Ujian</th></tr></thead><tbody><tr><td data-l="Tipe Invokasi">Synchronous</td><td data-l="Contoh Pemicu">API Gateway, ALB, CloudFront, SDK <code>RequestResponse</code></td><td data-l="Retry &amp; Alur Error">Tidak ada retry otomatis di Lambda; error langsung kembali ke klien</td><td data-l="Fitur Kunci Ujian">Tangani error &amp; status code di kode; klien yang melakukan backoff/retry</td></tr><tr><td data-l="Tipe Invokasi">Asynchronous</td><td data-l="Contoh Pemicu">S3 Events, SNS, EventBridge, SDK <code>Event</code></td><td data-l="Retry &amp; Alur Error">Antrean internal + <b>2× retry default</b> (max event age hingga <b>6 jam</b>)</td><td data-l="Fitur Kunci Ujian"><b>Lambda Destinations</b> (on-success &amp; on-failure) atau <b>DLQ (SQS/SNS, khusus async)</b>; wajib idempotent</td></tr><tr><td data-l="Tipe Invokasi">Event Source Mapping (SQS)</td><td data-l="Contoh Pemicu">Amazon SQS (Standard &amp; FIFO)</td><td data-l="Retry &amp; Alur Error">Poller menarik batch; item gagal kembali ke SQS setelah visibility timeout → pindah ke <b>SQS DLQ</b></td><td data-l="Fitur Kunci Ujian"><b><code>ReportBatchItemFailures</code></b> agar item sukses tidak diproses ulang; Visibility Timeout ≥ 6× Lambda timeout</td></tr><tr><td data-l="Tipe Invokasi">Event Source Mapping (Streams)</td><td data-l="Contoh Pemicu">Kinesis Data Streams, DynamoDB Streams</td><td data-l="Retry &amp; Alur Error">Retry per shard sampai sukses/expired (bisa memblokir shard!)</td><td data-l="Fitur Kunci Ujian"><b>Batch Size/Window</b>, <b>Bisect Batch on Function Error</b>, <b>On-Failure Destination</b>, <code>ReportBatchItemFailures</code></td></tr></tbody></table></div>'
          ],
          k: [
            ['Lambda in private VPC needs internet vs DynamoDB & Secrets Manager', '→ NAT Gateway (internet) · Gateway Endpoint (S3/DDB) · Interface Endpoint (Secrets Manager)'],
            ['send both success and failure async payloads with error context', '→ Lambda Destinations (on-success / on-failure)'],
            ['avoid reprocessing entire SQS batch when 1 record fails', '→ ReportBatchItemFailures (kembalikan batchItemFailures tanpa throw)'],
            ['poison-pill record blocking a Kinesis / DynamoDB Stream shard', '→ Bisect Batch on Function Error + MaximumRetryAttempts + On-Failure Destination'],
            ['share common dependencies across ZIP Lambda functions', '→ Lambda Layers (maks 5 layers, total 250 MB unzipped)'],
            ['package > 250 MB ML libraries for Lambda', '→ Lambda Container Image di Amazon ECR (hingga 10 GB)'],
            ['run a monitoring agent in its own process with Shutdown events', '→ External Lambda Extension'],
            ['maximum standard Lambda execution timeout', '→ 1.800 detik (30 menit); hingga 90 menit untuk sebagian invokasi Managed Instances']
          ],
          s: ['AWS Lambda', 'Amazon VPC', 'AWS PrivateLink', 'Amazon ECR', 'Amazon EFS', 'Amazon SQS', 'Amazon SNS', 'Amazon Kinesis Data Streams', 'Amazon DynamoDB Streams'],
          traps: [
            { id: 'D121', en: 'Throwing an unhandled exception from an SQS Lambda handler fails the whole batch even when ReportBatchItemFailures is enabled.', id_text: 'Walau ReportBatchItemFailures aktif, melempar exception tetap menggagalkan seluruh batch; kembalikan ID pesan gagal di batchItemFailures.', url: 'https://docs.aws.amazon.com/lambda/latest/dg/services-sqs-errorhandling.html' },
            { id: 'D122', en: 'Placing a Lambda function in a public VPC subnet still gives it no public IPv4 address.', id_text: 'Menaruh Lambda di public subnet tidak memberinya IPv4 publik; akses internet tetap lewat NAT Gateway atau pakai VPC Endpoint.', url: 'https://docs.aws.amazon.com/lambda/latest/dg/configuration-vpc-internet.html' },
            { id: 'D123', en: 'Standard Lambda timeout is up to 30 minutes (1,800 s), not the older 15-minute limit.', id_text: 'Batas timeout standar Lambda kini hingga 30 menit (1.800 detik), bukan lagi 15 menit.', url: 'https://docs.aws.amazon.com/lambda/latest/dg/gettingstarted-limits.html' }
          ]
        },
        {
          c: '1.3',
          t: 'Menggunakan data store dalam pengembangan aplikasi',
          d: 'Lifecycle data (S3 Lifecycle & multipart cleanup, DynamoDB TTL), pemilihan data store & cache (DAX vs ElastiCache), serta konfigurasi kunci, indeks, query/scan, dan kapasitas DynamoDB.',
          p: [
            '<b>Desain Kunci DynamoDB &amp; Indeks (GSI vs LSI)</b>: ukuran maks 1 item DynamoDB adalah <b>400 KB</b> (simpan file besar di <b>Amazon S3</b> dan taruh key objeknya di DynamoDB). Pilih <b>Partition Key berkardinalitas tinggi</b> agar trafik merata tanpa <b>hot partition</b>. Bedakan <b>GSI (Global Secondary Index)</b> (partition &amp; sort key bebas, kapasitas sendiri, <b>bisa ditambah kapan saja</b>, <b>hanya eventually consistent</b>) vs <b>LSI (Local Secondary Index)</b> (partition key sama + sort key beda, berbagi kapasitas tabel, mendukung <b>strongly consistent reads</b>, <b>HANYA saat create table</b>, batas <b>10 GB per partition key</b>).',
            '<b>Konsistensi, Query vs Scan, Paginasi &amp; Conditional Writes</b>: default baca adalah <b>Eventually Consistent</b> (hemat setengah RCU), atau <b>Strongly Consistent</b> untuk data paling mutakhir. Utamakan <b><code>Query</code></b> daripada <b><code>Scan</code></b> (jika terpaksa, pakai <b>Parallel Scan</b>). Gunakan <b><code>ProjectionExpression</code></b> untuk memangkas ukuran respons jaringan dan ingat <b><code>FilterExpression</code> berjalan SETELAH baca</b> (RCU tetap terhitung penuh). Paginasi hasil &gt; 1 MB dengan <b><code>LastEvaluatedKey</code> → <code>ExclusiveStartKey</code></b>. Cegah penimpaan bersamaan memakai <b>Conditional Writes</b> (<code>ConditionExpression</code>) dan <b>Optimistic Locking</b> (atribut <code>version</code>). Pakai <b><code>TransactWriteItems</code> / <code>TransactGetItems</code></b> untuk ACID (<b>2×</b> RCU/WCU).',
            '<b>Lifecycle Data (S3 &amp; DynamoDB TTL)</b>: gunakan <b>S3 Multipart Upload</b> untuk unggahan file besar yang bisa mengulang per bagian, dan selalu pasangkan aturan <b>S3 Lifecycle <code>AbortIncompleteMultipartUpload</code></b> agar bagian gagal tidak terus ditagih. Di DynamoDB, aktifkan <b>TTL</b> untuk menghapus item kadaluwarsa asinkron <b>tanpa memakan WCU</b> (padukan dengan <b>DynamoDB Streams</b> untuk mengarsipkan old images ke S3).',
            '<b>Caching &amp; Data Store Khusus</b>: pakai <b>DynamoDB Accelerator (DAX)</b> untuk cache <i>in-memory</i> berlatensi mikrodetik kompatibel API DynamoDB (<i>write-through</i>; bukan untuk strongly consistent reads). Pakai <b>Amazon ElastiCache</b> (Valkey/Redis untuk session store &amp; struktur data kaya vs Memcached untuk cache sederhana) dengan pola <b>Lazy Loading + TTL</b> atau <b>Write-Through</b>. Pilih <b>Amazon OpenSearch Service</b> untuk pencarian full-text/fuzzy, <b>Amazon RDS / Aurora</b> (+ <b>RDS Proxy</b>) untuk SQL OLTP, dan <b>Amazon Athena</b> untuk query SQL ad-hoc di S3.',
            '<b>Tabel Matematika Kapasitas DynamoDB (RCU / WCU):</b><div class="scroll"><table class="stack"><thead><tr><th>Operasi</th><th>Aturan Pembulatan Ukuran</th><th>Rumus Kapasitas</th><th>Contoh Cepat</th></tr></thead><tbody><tr><td data-l="Operasi">Strongly Consistent Read</td><td data-l="Aturan Pembulatan Ukuran">Bulatkan KE ATAS ke kelipatan <b>4 KB</b></td><td data-l="Rumus Kapasitas"><code>1 RCU = 1 baca/dtk ≤ 4 KB</code> → <code>ceil(KB / 4) × req/dtk</code></td><td data-l="Contoh Cepat">10 baca/dtk item 6 KB → <code>ceil(6/4)=2</code> → <b>20 RCU</b></td></tr><tr><td data-l="Operasi">Eventually Consistent Read</td><td data-l="Aturan Pembulatan Ukuran">Bulatkan KE ATAS ke kelipatan <b>4 KB</b></td><td data-l="Rumus Kapasitas"><code>1 RCU = 2 baca/dtk ≤ 4 KB</code> → <code>ceil(KB / 4) × req/dtk ÷ 2</code></td><td data-l="Contoh Cepat">10 baca/dtk item 6 KB → <code>(2 × 10) / 2</code> → <b>10 RCU</b></td></tr><tr><td data-l="Operasi">Standard Write</td><td data-l="Aturan Pembulatan Ukuran">Bulatkan KE ATAS ke kelipatan <b>1 KB</b></td><td data-l="Rumus Kapasitas"><code>1 WCU = 1 tulis/dtk ≤ 1 KB</code> → <code>ceil(KB / 1) × req/dtk</code></td><td data-l="Contoh Cepat">10 tulis/dtk item 2,5 KB → <code>ceil(2.5)=3</code> → <b>30 WCU</b></td></tr><tr><td data-l="Operasi">Transactional Read / Write</td><td data-l="Aturan Pembulatan Ukuran">Sama (4 KB baca / 1 KB tulis)</td><td data-l="Rumus Kapasitas"><b>2× kapasitas standar</b> (2 RCU per 4 KB / 2 WCU per 1 KB)</td><td data-l="Contoh Cepat">5 transactional write/dtk item 1,2 KB → <code>2 × 2 × 5</code> → <b>20 WCU</b></td></tr></tbody></table></div>'
          ],
          k: [
            ['add a new query pattern to an existing DynamoDB table', '→ Global Secondary Index (GSI — bisa ditambah kapan saja, eventual)'],
            ['need strongly consistent reads on a secondary index', '→ Local Secondary Index (LSI — dibuat saat create table, maks 10 GB/PK)'],
            ['DynamoDB Query/Scan stops at 1 MB of data', '→ Paginasi pakai LastEvaluatedKey → ExclusiveStartKey'],
            ['prevent two concurrent users overwriting the same item', '→ Conditional Write / Optimistic Locking (atribut version)'],
            ['microsecond reads on DynamoDB with minimal SDK changes', '→ DynamoDB Accelerator (DAX)'],
            ['expire old session items in DynamoDB at zero WCU cost', '→ DynamoDB TTL (+ Streams untuk arsip ke S3)'],
            ['upload 2 GB files reliably and clean abandoned parts in S3', '→ S3 Multipart Upload + AbortIncompleteMultipartUpload lifecycle'],
            ['full-text fuzzy search and autocomplete over product catalog', '→ Amazon OpenSearch Service']
          ],
          s: ['Amazon DynamoDB', 'DynamoDB Accelerator (DAX)', 'Amazon DynamoDB Streams', 'Amazon ElastiCache', 'Amazon RDS', 'Amazon Aurora', 'Amazon OpenSearch Service', 'Amazon S3', 'Amazon Athena'],
          traps: [
            { id: 'D131', en: 'A DynamoDB FilterExpression reduces returned bytes, not consumed RCUs.', id_text: 'FilterExpression berjalan setelah baca sehingga tidak mengurangi RCU; desain partition key/GSI yang tepat.', url: 'https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Query.FilterExpression.html' },
            { id: 'D132', en: 'DynamoDB TTL deletes expired items asynchronously and may take days; filter expired items in app code too.', id_text: 'Penghapusan fisik DynamoDB TTL bersifat asinkron (bisa tertunda beberapa hari), jadi aplikasi tetap harus menyaring item kedaluwarsa.', url: 'https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/time-to-live-ttl-streams.html' },
            { id: 'D133', en: 'Failed S3 multipart uploads leave billable parts until aborted by a lifecycle rule.', id_text: 'Unggahan S3 multipart yang batal tetap menagih biaya storage sampai dibersihkan aturan AbortIncompleteMultipartUpload.', url: 'https://docs.aws.amazon.com/AmazonS3/latest/userguide/mpuoverview.html' }
          ]
        }
      ]
    },
    {
      id: 'dva-d2',
      n: 2,
      name: 'Security',
      idn: 'Keamanan Aplikasi, Data & AI',
      weight: '26%',
      one: 'Atur autentikasi, presigned URL & IAM/STS (2.1), enkripsi KMS/ACM & data sensitif/secrets (2.2), serta mitigasi risiko keamanan layanan AI: Bedrock IAM, PrivateLink, Guardrails, AgentCore & proteksi log (2.3).',
      to: 'Setelah aplikasi, data, dan integrasi AI aman, kemas artefak/kontainer, uji otomatis, dan rilis lewat CI/CD di Domain 3.',
      intro: 'Domain kedua (26%) menggabungkan keamanan developer klasik dengan fokus baru DVA-C03: selain Cognito, presigned URL S3/CloudFront, STS, envelope encryption KMS, dan manajemen secret/PII, kini ada Task 2.3 khusus mitigasi risiko keamanan saat memakai dan mengintegrasikan layanan AI generatif serta agen AI.',
      from: '<b>Domain 1:</b> API Gateway, fungsi Lambda, DynamoDB, S3, dan panggilan Amazon Bedrock yang baru dibangun harus dilindungi dengan authorizer, IAM least privilege, enkripsi, dan guardrails.',
      next: '<b>Domain 3:</b> pipeline CI/CD (CodeBuild, CodeDeploy, CloudFormation/SAM) mengambil secret dari Secrets Manager / Parameter Store dan menjalankan rilis kontainer/serverless memakai IAM role tanpa kredensial hardcode.',
      flows: [
        {
          t: 'Autentikasi, presigned URL & akses aman (Cognito + STS + KMS)',
          s: [
            ['Login & API', 'Cognito User Pool (JWT) · API GW Authorizer (Cognito / Lambda / IAM SigV4)'],
            ['Akses Sementara', 'Cognito Identity Pool (STS) · S3 Presigned URL · CloudFront Signed URL + OAC'],
            ['Enkripsi Data', 'KMS Envelope Encryption (GenerateDataKey >4 KB) · ACM / Private CA · CSE'],
            ['Secret & PII', 'Secrets Manager (auto-rotate) · Parameter Store · CloudWatch Logs Data Protection']
          ],
          lp: '<b>Jangan tertukar:</b> <b>Cognito User Pool</b> = autentikasi user (<b>JWT</b>); <b>Cognito Identity Pool</b> = menukar token menjadi <b>kredensial AWS sementara</b>.'
        },
        {
          t: 'Keamanan integrasi layanan AI (Task 2.3 — baru di DVA-C03)',
          s: [
            ['Akses & Jaringan', 'IAM least privilege (model ARN) · PrivateLink bedrock-runtime + endpoint policy'],
            ['Privasi Data', 'Prompt & respons Bedrock tidak dibagikan ke penyedia / tidak melatih base model'],
            ['Filter Input/Output', 'Bedrock Guardrails: Content Filters · Denied Topics · PII Masking · Prompt Attacks'],
            ['Agen & Log AI', 'AgentCore microVM session isolation · Policy tool auth · Human approval · Proteksi log']
          ],
          lp: '<b>Prinsip pertahanan berlapis:</b> tidak ada satu filter pun yang menuntaskan <i>indirect prompt injection</i> 100% — gabungkan <b>Guardrails + input tagging</b> dengan <b>otorisasi tool least privilege</b> dan <b>human approval</b> untuk aksi berisiko.'
        }
      ],
      tasks: [
        {
          c: '2.1',
          t: 'Menerapkan autentikasi dan otorisasi aplikasi & layanan AWS',
          d: 'Federasi Cognito/IAM, kontrol akses granular & STS, akses terprogram SDK/SigV4, presigned URL S3 & CloudFront signed URL, serta IAM policies & roles.',
          p: [
            '<b>Federasi Identitas &amp; API Authorizers</b>: gunakan <b>Amazon Cognito User Pools</b> untuk daftar/login pengguna (termasuk OIDC/SAML/sosial) yang menerbitkan <b>JWT</b>. Gunakan <b>Cognito Identity Pools</b> bila klien butuh <b>kredensial AWS sementara</b> untuk mengakses S3/DynamoDB langsung. Lindungi API Gateway dengan <b>Cognito Authorizer</b>, <b>Lambda Authorizer</b> (<i>TOKEN</i> untuk bearer token kustom atau <i>REQUEST</i> untuk memeriksa header + query string — hasilnya bisa di-cache), atau <b>IAM SigV4</b> untuk panggilan antar-microservice.',
            '<b>Presigned URLs (Amazon S3 &amp; Amazon CloudFront)</b>: untuk memberi akses unduh/unggah berbatas waktu ke objek privat tanpa membuka bucket publik atau membuat IAM user, terbitkan <b>S3 Presigned URL</b> (ditandatangani kredensial IAM backend yang punya izin pada objek tersebut, otomatis kedaluwarsa). Jika konten privat didistribusikan secara global lewat CDN, gabungkan <b>CloudFront Signed URLs</b> (memakai <i>trusted key groups</i>) dengan <b>Origin Access Control (OAC)</b> agar akses langsung ke URL S3 diblokir.',
            '<b>Akses Terprogram, SigV4, AWS STS &amp; IAM Policies</b>: jangan hardcode access key! Pakai <b>IAM Roles</b> (execution role Lambda, task role ECS, instance profile EC2) dan <b>default credential provider chain</b> AWS SDK. Kuasai 5 operasi inti <b>AWS STS</b>: <code>AssumeRole</code> (lintas akun / inline session policy multi-tenant), <code>AssumeRoleWithWebIdentity</code> (federasi OIDC), <code>GetSessionToken</code> (sesi sementara ber-MFA), <code>GetCallerIdentity</code> (cek identitas aktif tanpa izin tambahan), dan <code>decode-authorization-message</code>. Terapkan <b>least privilege</b> (<b>Explicit Deny selalu menang</b>) dan kondisi granular seperti <code>dynamodb:LeadingKeys</code>.'
          ],
          k: [
            ['time-limited direct download/upload to private S3 object', '→ Amazon S3 Presigned URL'],
            ['time-limited private media via CloudFront edge blocking direct S3', '→ CloudFront Signed URLs (trusted key group) + CloudFront OAC'],
            ['issue JWT for app login vs temporary AWS creds for direct S3', '→ Cognito User Pools vs Cognito Identity Pools'],
            ['custom authorizer inspecting header + query string on API GW', '→ REQUEST Lambda Authorizer'],
            ['restrict each user to only their own DynamoDB partition items', '→ IAM Condition dynamodb:LeadingKeys + Cognito sub'],
            ['isolate tenant permissions dynamically per request', '→ STS AssumeRole with tenant-scoped session policy'],
            ['exchange external OIDC ID token directly for IAM role creds', '→ sts:AssumeRoleWithWebIdentity']
          ],
          s: ['Amazon Cognito', 'AWS IAM', 'AWS STS', 'Amazon S3', 'Amazon CloudFront', 'Amazon API Gateway', 'AWS Lambda', 'AWS WAF'],
          traps: [
            { id: 'D211', en: 'An S3 presigned URL inherits the signer’s IAM permissions and stops working if those credentials expire or lose access.', id_text: 'S3 presigned URL mewarisi izin IAM pembuatnya; jika kredensial role habis atau izinnya dicabut, URL ikut gagal sebelum kedaluwarsa.', url: 'https://docs.aws.amazon.com/AmazonS3/latest/userguide/using-presigned-url.html' },
            { id: 'D212', en: 'An explicit Deny in an identity policy overrides an Allow in a resource-based bucket policy.', id_text: 'Explicit Deny pada grup IAM tetap mengalahkan Allow di bucket policy untuk aksi yang sama.', url: 'https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_evaluation-logic.html' }
          ]
        },
        {
          c: '2.2',
          t: 'Menerapkan enkripsi dan mengelola data sensitif',
          d: 'Enkripsi at rest & in transit, ACM vs Private CA, CSE vs SSE, AWS KMS envelope encryption & rotasi, identifikasi/masking PII/PHI, serta Secrets Manager vs Parameter Store.',
          p: [
            '<b>Enkripsi At Rest &amp; In Transit + Sertifikat</b>: lindungi data <b>at rest</b> dengan <b>AWS KMS</b> (S3, DynamoDB, RDS/Aurora, EBS, SQS, SNS, CloudWatch Logs) dan <b>in transit</b> dengan TLS/HTTPS (paksa HTTPS di S3 lewat bucket policy <code>Deny</code> saat <code>aws:SecureTransport: false</code>). Pakai <b>AWS Certificate Manager (ACM)</b> untuk sertifikat TLS publik auto-renew (wajib di <code>us-east-1</code> untuk CloudFront &amp; Edge-Optimized API GW) vs <b>AWS Private CA</b> untuk sertifikat privat internal/mTLS. Untuk akses dev, simpan private key SSH EC2 secara aman atau pakai <b>SSM Session Manager</b> tanpa SSH.',
            '<b>Client-Side vs Server-Side &amp; Envelope Encryption (AWS KMS)</b>: pada <b>Client-Side Encryption (CSE)</b> (mis. <i>Amazon S3 Encryption Client</i> / <i>AWS Encryption SDK</i>), data dienkripsi di aplikasi sebelum dikirim sehingga S3 tidak pernah menerima plaintext. Di <b>AWS KMS</b>, <code>kms:Encrypt</code> langsung maks <b>4 KB</b>; data &gt; 4 KB wajib memakai <b>Envelope Encryption</b> (<code>kms:GenerateDataKey</code>). Jika memakai <code>EncryptionContext</code> saat enkripsi, konteks persis sama wajib dikirim saat <code>kms:Decrypt</code> (kalau tidak: <code>InvalidCiphertextException</code>). Untuk akses KMS lintas akun, izin wajib ada di <b>KMS Key Policy</b> pemilik <b>DAN</b> <b>IAM Policy</b> pemanggil. Rotasi KMS: customer managed key simetris dengan material buatan AWS mendukung rotasi otomatis <b>90–2.560 hari</b>; material impor simetris mendukung rotasi on-demand; kunci asimetris tidak mendukung rotasi otomatis; AWS managed keys berotasi tahunan oleh AWS.',
            '<b>Data Sensitif (PII/PHI) &amp; Manajemen Secret</b>: lindungi PII/PHI dengan memproyeksikan hanya field aman di query DB, masking di server sebelum merespons atau mencatat log, serta <b>CloudWatch Logs Data Protection</b>. Untuk <b>Lambda environment variables</b> (batas gabungan <b>4 KB</b>), gunakan <b>encryption helpers</b> untuk menyembunyikan nilai sensitif di konsol. Pilih <b>AWS Secrets Manager</b> jika butuh <b>rotasi kredensial otomatis terkelola</b> (RDS/Aurora/Redshift), atau <b>SSM Parameter Store</b> (<code>SecureString</code> KMS) untuk konfigurasi/token hierarkis hemat biaya tanpa rotasi otomatis. Cache secret memakai <i>AWS Parameters and Secrets Lambda Extension</i> untuk menghindari throttling dan biaya API berulang.'
          ],
          k: [
            ['encrypt payload larger than 4 KB with AWS KMS', '→ Envelope Encryption via kms:GenerateDataKey (Encrypt langsung ≤ 4 KB)'],
            ['S3 must never receive or handle plaintext bytes', '→ Client-Side Encryption (Amazon S3 Encryption Client / AWS Encryption SDK)'],
            ['cross-account SSE-KMS S3 read returns AccessDenied', '→ Wajib beri izin di KMS Key Policy pemilik DAN IAM Policy pemanggil'],
            ['kms:Decrypt fails when EncryptionContext is omitted', '→ InvalidCiphertextException (konteks wajib persis sama)'],
            ['auto-rotate Aurora/RDS master password without custom Lambda', '→ AWS Secrets Manager managed rotation'],
            ['avoid Secrets Manager throttling on high-traffic Lambda', '→ Cache lewat AWS Parameters and Secrets Lambda Extension'],
            ['hide secret Lambda env var from console viewers', '→ Lambda encryption helpers (+ kms:Decrypt di runtime)'],
            ['public auto-renew TLS vs internal mTLS certificates', '→ AWS Certificate Manager (ACM) vs AWS Private CA']
          ],
          s: ['AWS KMS', 'AWS Certificate Manager (ACM)', 'AWS Private CA', 'AWS Secrets Manager', 'AWS Systems Manager', 'Amazon S3', 'AWS Lambda', 'Amazon CloudWatch'],
          traps: [
            { id: 'D221', en: 'Cross-account KMS decryption requires permission in both the key owner’s key policy and the caller’s IAM policy.', id_text: 'Izin IAM pemanggil dan bucket policy S3 belum cukup; key policy KMS di akun pemilik juga wajib mengizinkan dekripsi.', url: 'https://docs.aws.amazon.com/kms/latest/developerguide/key-policy-modifying-external-accounts.html' },
            { id: 'D222', en: 'Lambda environment variables share a single 4 KB combined limit across all keys and values.', id_text: 'Batas 4 KB di Lambda berlaku untuk gabungan seluruh environment variables; simpan konfigurasi besar di AppConfig dan rahasia di Secrets Manager.', url: 'https://docs.aws.amazon.com/lambda/latest/dg/configuration-envvars.html' },
            { id: 'D223', en: 'Imported symmetric KMS keys support on-demand rotation, whereas asymmetric keys do not support KMS rotation.', id_text: 'Kunci simetris dengan material impor mendukung rotasi on-demand, sedangkan kunci asimetris tetap butuh penggantian manual.', url: 'https://docs.aws.amazon.com/kms/latest/developerguide/rotate-keys.html' }
          ]
        },
        {
          c: '2.3',
          t: 'Mengidentifikasi & memitigasi risiko keamanan layanan AI',
          d: 'Akses model AI dengan IAM, konektivitas privat PrivateLink & privasi data Bedrock, Guardrails (content, denied topics, PII, prompt attacks), keamanan AgentCore & human approval, serta proteksi log AI.',
          p: [
            '<b>Mengelola Akses Model &amp; Privasi Data (IAM + PrivateLink)</b>: terapkan <b>least privilege IAM</b> pada execution role aplikasi — batasi aksi <code>bedrock:InvokeModel</code> / <code>bedrock:InvokeModelWithResponseStream</code> hanya ke ARN foundation model atau inference profile yang disetujui (hindari <code>bedrock:*</code> atau <code>Resource: "*"</code>). Untuk VPC privat tanpa internet, buat <b>AWS PrivateLink interface VPC endpoint</b> untuk <code>com.amazonaws.&lt;region&gt;.bedrock-runtime</code> (bedakan dari <code>bedrock</code> control plane!) dan pasang <b>VPC endpoint policy</b> untuk membatasi principal serta ARN model. Secara bawaan di <b>Amazon Bedrock</b>, prompt dan respons pelanggan <b>tidak dibagikan ke penyedia model pihak ketiga</b> dan <b>tidak dipakai untuk melatih base model</b>.',
            '<b>Filter Input/Output &amp; Mitigasi Prompt Injection (Amazon Bedrock Guardrails)</b>: terapkan pengamanan konsisten lintas model dengan <b>Amazon Bedrock Guardrails</b>: <b>Content Filters</b> (memblokir kategori berbahaya seperti ujaran kebencian/kekerasan), <b>Denied Topics</b> (memblokir topik bisnis terlarang seperti saran investasi/kripto dengan pesan penolakan standar), <b>Sensitive Information Filters</b> (mendeteksi dan menyamarkan/<i>mask</i> PII/PHI dengan placeholder anonim atau memblokirnya), serta <b>Prompt Attack Filters</b> (mendeteksi jailbreak &amp; prompt injection). Untuk <b>indirect prompt injection</b> dari dokumen RAG atau data eksternal, jangan andalkan satu filter saja: gabungkan <b>input tagging</b> (membungkus teks tak tepercaya dengan <code>tagSuffix</code> acak) + <b>least-privilege tool authorization</b> di server agar model tidak bisa memicu aksi tidak sah.',
            '<b>Mengamankan Interaksi Agen AI (Amazon Bedrock AgentCore)</b>: pada aplikasi agen multi-tenant, <b>Amazon Bedrock AgentCore Runtime</b> mengisolasi setiap sesi pengguna dalam <b>microVM terdedikasi</b> (CPU, memori, dan filesystem terpisah sehingga state sesi tidak bocor antar-pengguna). Tegakkan otorisasi tool secara deterministik di luar LLM lewat <b>Policy in AgentCore</b> dan <b>AgentCore Identity</b> (bukan sekadar instruksi system prompt), serta wajibkan alur <b>human-in-the-loop approval</b> (mis. pause/callback) sebelum aksi sensitif atau tak dapat dibatalkan seperti refund dana atau penghapusan data.',
            '<b>Melindungi Konten Sensitif di Log Monitoring AI</b>: secara default <b>Bedrock model invocation logging</b> mati — jika tim hanya butuh latensi agregat dan jumlah invokasi, pakai <b>CloudWatch service metrics</b> tanpa menyalakan payload logging. Jika audit mewajibkan invocation logging ke S3/CloudWatch Logs, enkripsi tujuan dengan <b>customer managed KMS key</b>, batasi izin baca IAM secara ketat, dan pasang <b>CloudWatch Logs Data Protection Policy</b> agar PII/email tersamarkan bagi pembaca biasa sementara hanya penyelidik berizin <code>logs:Unmask</code> yang bisa melihat nilai asli.'
          ],
          k: [
            ['restrict Lambda to invoke only one approved Bedrock model', '→ IAM policy bedrock:InvokeModel dibatasi ke ARN model tersebut'],
            ['call Bedrock Converse API from private VPC without internet', '→ Interface VPC endpoint bedrock-runtime (PrivateLink) + endpoint policy'],
            ['are Bedrock prompts used to train third-party base models?', '→ Tidak! Tidak dibagikan ke penyedia & tidak dipakai melatih base model'],
            ['block investment/crypto advice consistently across models', '→ Amazon Bedrock Guardrails (Denied Topics)'],
            ['mask PII/PHI in prompts/outputs while allowing rest of message', '→ Bedrock Guardrails Sensitive Information Filters (mode Mask)'],
            ['reduce indirect prompt injection risk from retrieved PDFs', '→ Pertahanan berlapis: Guardrails prompt attack + input tagging + least-privilege tool auth'],
            ['isolate compute, memory & filesystem per AI agent user session', '→ Amazon Bedrock AgentCore Runtime (dedicated microVM per session)'],
            ['deterministic tool authorization + approval for high-impact agent actions', '→ Policy in AgentCore + human-in-the-loop approval'],
            ['monitor Bedrock latency/counts without copying prompt text to logs', '→ Gunakan CloudWatch service metrics & biarkan invocation logging off'],
            ['mask emails/PII in AI diagnostic logs except for investigators', '→ CloudWatch Logs Data Protection Policy (+ batasi logs:Unmask)']
          ],
          s: ['Amazon Bedrock', 'Amazon Bedrock Guardrails', 'Amazon Bedrock AgentCore', 'AWS PrivateLink', 'AWS IAM', 'AWS KMS', 'Amazon CloudWatch'],
          traps: [
            { id: 'D231', en: 'Use the bedrock-runtime interface endpoint for Converse and InvokeModel; the bedrock endpoint is for control-plane APIs.', id_text: 'Panggilan inferensi Converse/InvokeModel memakai interface endpoint bedrock-runtime, bukan endpoint control plane bedrock.', url: 'https://docs.aws.amazon.com/bedrock/latest/userguide/vpc-interface-endpoints.html' },
            { id: 'D232', en: 'No single filter eliminates indirect prompt injection; pair Guardrails input tagging with server-side least-privilege tool checks.', id_text: 'Satu filter saja tidak menuntaskan indirect prompt injection; padukan Guardrails input tagging dengan otorisasi tool least privilege di server.', url: 'https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails-tagging.html' },
            { id: 'D233', en: 'Bedrock publishes CloudWatch service metrics even when model invocation logging is off.', id_text: 'Metrik latensi dan jumlah invokasi Bedrock tetap tersedia di CloudWatch tanpa menyalakan model invocation logging.', url: 'https://docs.aws.amazon.com/bedrock/latest/userguide/model-invocation-logging.html' }
          ]
        }
      ]
    },
    {
      id: 'dva-d3',
      n: 3,
      name: 'Testing and Deployment',
      idn: 'Pengujian & Deployment CI/CD',
      weight: '22%',
      one: 'Siapkan artefak, kontainer ECR & API Gateway stages (3.1), uji lokal/staging & otomasi tes dengan SAM/Amplify/Kiro (3.2), lalu rilis aman lewat ECS/EKS, IaC, CodePipeline, CodeDeploy & rollback otomatis (3.3).',
      to: 'Setelah aplikasi ter-deploy ke staging/produksi, pantau log/trace, lakukan root cause analysis, dan optimalkan performa di Domain 4.',
      intro: 'Domain ketiga di DVA-C03 (22%) kini terdiri dari 3 task terpadu: menyiapkan artefak & image kontainer ECR (termasuk API Gateway stages/custom domain), mengimplementasikan & mengotomasi pengujian aplikasi (termasuk pengujian berbantuan AI), serta men-deploy aplikasi serverless & kontainer lewat pipeline CI/CD dan strategi rilis aman.',
      from: '<b>Domain 2:</b> rahasia dan kredensial sudah disimpan aman di Secrets Manager / Parameter Store sehingga pipeline CI/CD tidak pernah menyimpan password di dalam repositori Git.',
      next: '<b>Domain 4:</b> setiap deployment dipantau dengan CloudWatch Alarms, health checks & X-Ray; jika ada error pasca-rilis, rollback otomatis aktif dan tim melakukan root cause analysis.',
      flows: [
        {
          t: 'Pipeline CI/CD terkelola di AWS (CodePipeline → CodeBuild → CodeDeploy / ECS)',
          s: [
            ['Source (Git)', 'Git repo (via AWS CodeConnections) · ECR immutable tags / commit SHA'],
            ['Build & Test', 'CodeBuild (buildspec.yml: install → pre_build → build → post_build) · SAM / Kiro'],
            ['Approval', 'Manual Approval action (+ SNS) atau validasi otomatis sebelum produksi'],
            ['Deploy', 'CodeDeploy (Canary / Linear / Blue-Green) · ECS Circuit Breaker · Beanstalk']
          ],
          lp: '<b>Urutan wajib hafal:</b> EC2 CodeDeploy hooks = <code>ApplicationStop → DownloadBundle → BeforeInstall → Install → AfterInstall → ApplicationStart → ValidateService</code>.'
        },
        {
          t: 'Siklus Pengujian & IaC (SAM, CloudFormation, CDK & Kontainer)',
          s: [
            ['Tulis Template', 'SAM (Transform: AWS::Serverless-2016-10-31) · CloudFormation · CDK'],
            ['Uji Lokal/Dev', 'sam local invoke/start-api/generate-event · sam sync · API GW Mock · Amplify PR'],
            ['Preview', 'CloudFormation Change Sets · cdk synth · ECR lifecycle preview'],
            ['Rilis Aman', 'sam deploy (DeploymentPreference) · ECS Blue/Green · EKS digest pinning']
          ],
          lp: '<b>Catatan CDK:</b> jalankan <code>cdk bootstrap</code> sekali per akun/Region sebelum <code>cdk deploy</code> pertama agar S3 bucket & IAM role deployment tersedia.'
        }
      ],
      tasks: [
        {
          c: '3.1',
          t: 'Menyiapkan artefak aplikasi untuk deployment ke AWS',
          d: 'Dependensi & paket (CodeArtifact, Lambda Layers), kontainer & Amazon ECR (immutable tags, lifecycle policies), Git/CodeConnections, AppConfig, serta API Gateway stages & custom domains.',
          p: [
            '<b>Manajemen Dependensi &amp; Struktur Direktori</b>: kemas dependensi kode bersama paket atau gunakan <b>Lambda Layers</b> (maks 5 layers), dan kelola paket privat/upstream (npm, PyPI, Maven, NuGet) memakai <b>AWS CodeArtifact</b> agar build tahan gangguan registri publik. Susun file konfigurasi di lokasi standar: <code>buildspec.yml</code> untuk CodeBuild, <code>appspec.yml</code> di root bundle CodeDeploy, <code>.ebextensions/*.config</code> untuk Elastic Beanstalk, dan <code>template.yaml</code> untuk AWS SAM.',
            '<b>Container Images &amp; Amazon ECR</b>: bangun image Docker/OCI dan simpan di <b>Amazon ECR</b>. Aktifkan <b>Tag Immutability</b> agar tag rilis tidak tertimpa secara tidak sengaja (beri tag commit SHA atau kunci image digest alih-alih mengandalkan <code>:latest</code>), serta pasang <b>ECR Lifecycle Policies</b> (yang bisa dipratinjau dulu) untuk menghapus otomatis image tanpa tag yang sudah tua.',
            '<b>Repositori, Konfigurasi Dinamis &amp; API Gateway Stages</b>: hubungkan repositori Git via <b>AWS CodeConnections</b>. Untuk <b>feature flags</b> &amp; perubahan konfigurasi runtime <b>tanpa redeploy</b>, pakai <b>AWS AppConfig</b> (dilengkapi JSON Schema/Lambda Validators, rilis bertahap, dan rollback via CloudWatch Alarm). Di <b>Amazon API Gateway</b>, pisahkan environment lewat <b>stages</b> (<code>dev</code>, <code>prod</code>), arahkan satu definisi API ke alias Lambda berbeda memakai <b>Stage Variables</b> (<code>${stageVariables.lambdaAlias}</code>), dan sajikan beberapa API di satu hostname &amp; satu sertifikat TLS lewat <b>Custom Domain Name + Base Path Mappings</b>.'
          ],
          k: [
            ['private managed package registry for npm / PyPI / Maven', '→ AWS CodeArtifact'],
            ['prevent overwriting container release tags in Amazon ECR', '→ ECR Tag Immutability (+ commit SHA / digest)'],
            ['automatically expire old untagged container images in ECR', '→ Amazon ECR Lifecycle Policy'],
            ['feature flags & validated dynamic config without redeploy', '→ AWS AppConfig'],
            ['route one API Gateway definition to dev/staging/prod Lambda aliases', '→ API Gateway Stage Variables'],
            ['expose /orders and /billing APIs under one hostname and TLS cert', '→ API Gateway Custom Domain Name + Base Path Mappings']
          ],
          s: ['Amazon ECR', 'AWS CodeArtifact', 'AWS AppConfig', 'Amazon API Gateway', 'AWS CodeConnections', 'AWS Elastic Beanstalk', 'AWS Lambda'],
          traps: [
            { id: 'D311', en: 'When API Gateway uses a stage variable to invoke a Lambda alias, grant invoke permission explicitly on each target alias.', id_text: 'Saat memakai stage variable untuk memanggil alias Lambda berbeda, pastikan izin invoke diberikan pada masing-masing alias tujuan.', url: 'https://docs.aws.amazon.com/apigateway/latest/developerguide/aws-api-gateway-stage-variables-reference.html' },
            { id: 'D312', en: 'Preview an ECR lifecycle policy before enabling it so tagged release images are not expired unintentionally.', id_text: 'Selalu pratinjau ECR lifecycle policy sebelum diaktifkan agar image rilis bertag tidak ikut terhapus.', url: 'https://docs.aws.amazon.com/AmazonECR/latest/userguide/LifecyclePolicies.html' }
          ]
        },
        {
          c: '3.2',
          t: 'Mengimplementasikan & mengotomasi pengujian aplikasi di AWS',
          d: 'Validasi & unit test dengan SAM/CDK/CloudFormation, API Gateway Mock Integration, test events JSON, environment terisolasi (Lambda aliases, Amplify PR previews, EventBridge replay), serta tes otomatis dengan Kiro.',
          p: [
            '<b>Pengujian Lokal, Unit Test &amp; Mock API</b>: uji Lambda &amp; API Gateway lokal memakai <b>AWS SAM CLI</b> (<code>sam local invoke</code>, <code>sam local start-api</code>), percepat iterasi di akun dev memakai <code>sam sync --watch</code>, dan jalankan tes CLI cepat di browser memakai <b>AWS CloudShell</b>. Saat backend belum siap, pasang <b>API Gateway Mock Integration</b> agar tim frontend bisa menguji kontrak respons tanpa backend. Untuk memvalidasi bug pada arsitektur event-driven, putar ulang event historis lewat <b>Amazon EventBridge Archive &amp; Replay</b>.',
            '<b>Test Events JSON &amp; Environment Berbasis Versi Terverifikasi</b>: buat fixture payload uji JSON untuk S3, SQS, dan API Gateway dengan <code>sam local generate-event</code> lalu simpan di Git untuk CI. Pastikan lingkungan QA selalu merujuk rilis yang terkunci — arahkan <b>Lambda Alias</b> (mis. <code>staging</code>) ke satu <b>published version</b> (immutable, bukan <code>$LATEST</code>), kunci tag/digest <b>ECR</b>, dan aktifkan <b>AWS Amplify Hosting pull request previews</b> agar tiap PR Git otomatis mendapat URL pratinjau terisolasi lalu dihapus saat di-merge.',
            '<b>Otomasi Tes Berbantuan AI (Kiro)</b>: manfaatkan kapabilitas <b>Kiro</b> (seperti <b>file creation / save hooks</b> dan alur tes otomatis) untuk menyusun draf unit test, analisis hasil tes, dan meningkatkan cakupan regresi — developer tetap meninjau asersi sebelum menggabungkannya ke CI.'
          ],
          k: [
            ['run and debug Lambda + API Gateway locally in Docker', '→ AWS SAM CLI (sam local invoke / sam local start-api)'],
            ['fast dev iteration syncing local changes to cloud dev stack', '→ sam sync --watch'],
            ['create realistic sample JSON event payloads for S3/SQS/API GW', '→ sam local generate-event'],
            ['return stub API responses before backend Lambda exists', '→ API Gateway Mock Integration'],
            ['pin QA staging Lambda so $LATEST edits cannot break tests', '→ Staging Alias menunjuk satu published version'],
            ['automatic isolated preview URL per Git pull request', '→ AWS Amplify Hosting pull request previews'],
            ['replay past production events to validate a bug fix', '→ Amazon EventBridge Archive & Replay'],
            ['automatically draft companion unit tests on new source files', '→ Kiro file creation hook (review sebelum merge)']
          ],
          s: ['AWS SAM', 'AWS CDK', 'AWS CloudFormation', 'Amazon API Gateway', 'AWS Lambda', 'AWS Amplify', 'Amazon EventBridge', 'AWS CloudShell', 'Kiro'],
          traps: [
            { id: 'D321', en: 'Invoking an unqualified Lambda ARN resolves to $LATEST, which changes on every code update.', id_text: 'Memanggil ARN Lambda tanpa versi/alias selalu mengarah ke $LATEST; gunakan alias yang menunjuk published version untuk staging/QA.', url: 'https://docs.aws.amazon.com/lambda/latest/dg/configuration-aliases.html' },
            { id: 'D322', en: 'AWS Copilot CLI reached end of support in June 2026; prefer ECS/EKS with CDK, CloudFormation, or standard CI/CD for new container environments.', id_text: 'AWS Copilot CLI sudah berakhir dukungan pada Juni 2026; gunakan CDK/CloudFormation atau pipeline standar untuk environment kontainer baru.', url: 'https://aws.github.io/copilot-cli/' }
          ]
        },
        {
          c: '3.3',
          t: 'Men-deploy kode memakai layanan CI/CD AWS',
          d: 'Packaging Lambda, deployment kontainer ECS/EKS/Fargate (rolling + circuit breaker, blue/green), IaC (CloudFormation/SAM/CDK + Change Sets), CodePipeline, CodeBuild, CodeDeploy, rollback otomatis, dan AI di CI/CD.',
          p: [
            '<b>Deployment Serverless &amp; Kontainer (Lambda, ECS, EKS, Fargate)</b>: kemas Lambda sebagai <code>.zip</code> (50 MB langsung / 250 MB unzipped + maks 5 layers) atau <b>Container Image</b> (ECR hingga 10 GB). Untuk kontainer di <b>Amazon ECS / Fargate</b>, rilis <i>rolling update</i> dilengkapi <b>Deployment Circuit Breaker dengan rollback otomatis</b> saat task gagal sehat berulang kali; sedangkan <b>ECS Blue/Green dengan CodeDeploy</b> memakai <b>dua target group ALB</b> + <b>test listener</b> untuk smoke test sebelum trafik live berpindah dan rollback otomatis lewat CloudWatch Alarm. Di <b>Amazon EKS</b>, kunci tag commit SHA atau <i>digest</i> image di manifest agar rollback deterministik.',
            '<b>IaC (CloudFormation, SAM, CDK) &amp; Pipeline CI/CD</b>: di <b>AWS SAM</b>, wajib sertakan <code>Transform: AWS::Serverless-2016-10-31</code>; pakai <code>Parameters</code> + <code>Conditions</code> di <b>CloudFormation</b> agar satu template adaptif lintas dev/prod, dan pratinjau risiko penggantian DB dengan <b>Change Sets</b>. Di <b>AWS CDK</b>, jalankan <code>cdk bootstrap</code> → <code>cdk synth</code> (menghasilkan template CFN lokal untuk audit) → <code>cdk deploy</code>. Di <b>AWS CodePipeline</b>, orkestrasi Source (Git via <b>CodeConnections</b>) → Build (<b>CodeBuild</b> <code>buildspec.yml</code> dengan <code>env.secrets-manager</code> &amp; cache S3) → <b>Manual Approval + SNS</b> → Deploy (<b>CodeDeploy</b> <code>appspec.yml</code>). Alat AI juga membantu validasi pasca-deploy dan persetujuan terotomatisasi tanpa menghilangkan guardrail rollback.',
            '<b>Tabel Keputusan AWS CodeDeploy &amp; ECS Deployment Configs:</b><div class="scroll"><table class="stack"><thead><tr><th>Platform</th><th>Tipe &amp; Strategi</th><th>Hooks / Validasi</th><th>Rollback</th></tr></thead><tbody><tr><td data-l="Platform">EC2 / On-Prem</td><td data-l="Tipe &amp; Strategi">In-Place / Blue-Green (<code>OneAtATime</code>, <code>HalfAtATime</code>, <code>AllAtOnce</code>)</td><td data-l="Hooks / Validasi"><code>ApplicationStop → DownloadBundle → BeforeInstall → Install → AfterInstall → ApplicationStart → ValidateService</code></td><td data-l="Rollback">Auto rollback saat hook gagal atau CloudWatch Alarm menyala</td></tr><tr><td data-l="Platform">AWS Lambda</td><td data-l="Tipe &amp; Strategi">Weighted Alias: <b>Canary</b> · <b>Linear</b> · <b>AllAtOnce</b> (SAM <code>DeploymentPreference</code>)</td><td data-l="Hooks / Validasi"><code>BeforeAllowTraffic</code> (<code>PreTraffic</code>) &amp; <code>AfterAllowTraffic</code> (<code>PostTraffic</code>)</td><td data-l="Rollback">Rollback otomatis via CloudWatch Alarm atau hook gagal</td></tr><tr><td data-l="Platform">Amazon ECS</td><td data-l="Tipe &amp; Strategi"><b>Rolling update</b> (circuit breaker) atau <b>Blue/Green</b> (Canary/Linear/AllAtOnce)</td><td data-l="Hooks / Validasi">2 ALB target groups + test listener (<code>AfterAllowTestTraffic</code>)</td><td data-l="Rollback">Circuit breaker rollback (rolling) atau alarm rollback (blue/green)</td></tr></tbody></table></div>',
            '<b>Tabel Keputusan AWS Elastic Beanstalk Deployment Policies:</b><div class="scroll"><table class="stack"><thead><tr><th>Kebijakan Deploy</th><th>Downtime &amp; Kapasitas</th><th>Cara Kerja &amp; Rollback</th><th>Kapan Dipilih</th></tr></thead><tbody><tr><td data-l="Kebijakan Deploy">All at once</td><td data-l="Downtime &amp; Kapasitas"><b>Ada downtime</b> · tanpa biaya ekstra</td><td data-l="Cara Kerja &amp; Rollback">Deploy ke semua instance serentak; rollback perlu redeploy versi lama</td><td data-l="Kapan Dipilih">Environment dev/test yang butuh deploy tercepat &amp; toleran downtime</td></tr><tr><td data-l="Kebijakan Deploy">Rolling</td><td data-l="Downtime &amp; Kapasitas">Tanpa downtime total · <b>kapasitas turun</b></td><td data-l="Cara Kerja &amp; Rollback">Update per batch instance; kedua versi jalan bersamaan sementara</td><td data-l="Kapan Dipilih">Hemat biaya tanpa instance ekstra, boleh turun kapasitas sebentar</td></tr><tr><td data-l="Kebijakan Deploy">Rolling with additional batch</td><td data-l="Downtime &amp; Kapasitas">Tanpa downtime · <b>kapasitas 100% terjaga</b></td><td data-l="Cara Kerja &amp; Rollback">Luncurkan 1 batch baru dulu, lalu rolling update batch lama</td><td data-l="Kapan Dipilih">Produksi yang tidak boleh kehilangan kapasitas selama update</td></tr><tr><td data-l="Kebijakan Deploy">Immutable</td><td data-l="Downtime &amp; Kapasitas">Tanpa downtime · biaya sementara ~2×</td><td data-l="Cara Kerja &amp; Rollback">Buat ASG baru sementara dengan versi baru; <b>rollback super cepat</b></td><td data-l="Kapan Dipilih">Produksi yang wajib isolasi bersih &amp; rollback cepat di environment sama</td></tr><tr><td data-l="Kebijakan Deploy">Traffic splitting</td><td data-l="Downtime &amp; Kapasitas">Tanpa downtime · canary terukur (ALB)</td><td data-l="Cara Kerja &amp; Rollback">Kirim sebagian % permintaan ke armada baru selama durasi evaluasi sebelum 100%</td><td data-l="Kapan Dipilih">Pengujian canary bertahap di Elastic Beanstalk</td></tr><tr><td data-l="Kebijakan Deploy">Blue/Green</td><td data-l="Downtime &amp; Kapasitas"><b>Zero downtime</b> · 2 environment penuh</td><td data-l="Cara Kerja &amp; Rollback">Deploy ke Green terpisah lalu <b>Swap Environment URLs</b> (CNAME swap)</td><td data-l="Kapan Dipilih">Rilis paling aman dengan rollback instan</td></tr></tbody></table></div>'
          ],
          k: [
            ['auto-rollback failing ECS Fargate rolling update', '→ ECS Deployment Circuit Breaker with rollback'],
            ['smoke-test green ECS tasks before live traffic with auto rollback', '→ CodeDeploy ECS Blue/Green (2 target groups + test listener + alarm)'],
            ['header required when submitting SAM template to CloudFormation', '→ Transform: AWS::Serverless-2016-10-31'],
            ['preview RDS replacement risk before updating CloudFormation stack', '→ CloudFormation Change Sets (bukan Drift Detection)'],
            ['generate CloudFormation template locally from AWS CDK for audit', '→ cdk synth'],
            ['inject Secrets Manager password in CodeBuild buildspec.yml', '→ env.secrets-manager (+ S3 cache untuk npm/dependencies)'],
            ['validate EC2 service right after ApplicationStart in CodeDeploy', '→ ValidateService lifecycle hook'],
            ['pause CodePipeline for human approval with email before prod', '→ Manual Approval action + SNS topic']
          ],
          s: ['AWS CodePipeline', 'AWS CodeBuild', 'AWS CodeDeploy', 'Amazon ECS', 'Amazon EKS', 'AWS Fargate', 'AWS SAM', 'AWS CloudFormation', 'AWS CDK', 'AWS Elastic Beanstalk'],
          traps: [
            { id: 'D331', en: 'CloudFormation Change Sets preview upcoming template changes, while Drift Detection checks manual out-of-band edits on an existing stack.', id_text: 'Change Sets mempratinjau dampak update template sebelum dieksekusi; Drift Detection hanya mendeteksi perubahan manual yang sudah terjadi.', url: 'https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-updating-stacks-changesets.html' },
            { id: 'D332', en: 'ECS rolling update maximumPercent alone does not roll back unhealthy deployments; enable the deployment circuit breaker with rollback.', id_text: 'Mengatur maximumPercent saja tidak memicu rollback otomatis; aktifkan ECS deployment circuit breaker dengan rollback.', url: 'https://docs.aws.amazon.com/AmazonECS/latest/developerguide/deployment-circuit-breaker.html' },
            { id: 'D333', en: 'In SAM/CodeDeploy Lambda releases, PreTraffic runs before live traffic shifts and PostTraffic runs after.', id_text: 'Hook PreTraffic (BeforeAllowTraffic) menguji sebelum trafik live masuk, sedangkan PostTraffic memverifikasi setelah trafik berpindah.', url: 'https://docs.aws.amazon.com/serverless-application-model/latest/developerguide/automating-updates-to-serverless-apps.html' }
          ]
        }
      ]
    },
    {
      id: 'dva-d4',
      n: 4,
      name: 'Troubleshooting and Optimization',
      idn: 'Troubleshooting & Optimasi',
      weight: '22%',
      one: 'Lacak akar masalah dengan Logs Insights, X-Ray & CloudWatch investigations (4.1), bangun observabilitas & health probes (4.2), lalu optimalkan concurrency, RAM Lambda, messaging, caching & AI review (4.3).',
      to: 'Temuan bottleneck & error di produksi langsung jadi bahan perbaikan desain kode dan arsitektur di Domain 1.',
      intro: 'Domain terakhir di DVA-C03 (bobot naik jadi 22%) berfokus pada kehidupan aplikasi setelah tayang: menganalisis log/metrik/trace dan investigasi berbantuan AI untuk root cause analysis, menerapkan structured logging, custom metrics, tracing X-Ray/OpenTelemetry, serta health probes, lalu memangkas latensi dan biaya lewat tuning memori, RDS Proxy, batching, event filtering, dan caching.',
      from: '<b>Domain 3:</b> aplikasi sudah ter-deploy lewat pipeline CI/CD; kini saatnya memastikan kesehatannya terpantau, error cepat ketemu, dan resource tidak boros.',
      next: '<b>↺ Kembali ke Domain 1:</b> data latensi subsegment, hot key, dan cold start yang ditemukan di sini dipakai untuk menyempurnakan kode, indeks database, dan arsitektur aplikasi.',
      flows: [
        {
          t: 'Tiga pilar observabilitas & investigasi insiden AWS',
          s: [
            ['Structured Logs', 'JSON logs (Lambda log format) + correlationId → CloudWatch Logs Insights'],
            ['Custom Metrics', 'CloudWatch EMF (async via log) · PutMetricData (high-res 1 dtk) · Metric Filters'],
            ['Distributed Trace', 'AWS X-Ray (Annotations vs Metadata, Sampling Rules) · OpenTelemetry / ADOT'],
            ['Health & AI RCA', 'Application Signals · Contributor Insights · CloudWatch investigations · Probes']
          ],
          lp: '<b>Jebakan klasik X-Ray:</b> <b>Annotations</b> diindeks dan <b>bisa difilter/dicari</b>; <b>Metadata</b> <b>tidak diindeks</b> (hanya info tambahan saat membuka trace).'
        },
        {
          t: 'Checklist optimasi performa & biaya developer',
          s: [
            ['Filter & Batch', 'SNS Filter Policies · Lambda ESM Filtering · SQS Batch (≤10) · DynamoDB BatchGet'],
            ['Edge & API Cache', 'CloudFront Cache Policies (header/query) · API GW Stage Cache (300–3.600 dtk)'],
            ['App & DB Pool', 'ElastiCache (Lazy Loading + TTL) · DynamoDB DAX · RDS Proxy · warm init'],
            ['Right-Sizing', 'Lambda Power Tuning (RAM→CPU) · Reserved/Provisioned/SnapStart · AI refactor + uji']
          ],
          lp: '<b>Fakta unik Lambda:</b> menaikkan memori (mis. 256 MB → 1.024 MB) sering kali membuat fungsi CPU-bound selesai jauh lebih cepat dengan <b>biaya total sama atau lebih murah</b>!'
        }
      ],
      tasks: [
        {
          c: '4.1',
          t: 'Membantu analisis akar masalah (Root Cause Analysis)',
          d: 'Debugging kode & integrasi layanan, interpretasi metrik/log/trace, query CloudWatch Logs Insights, log kegagalan deployment, serta analisis error berbantuan AI (CloudWatch investigations).',
          p: [
            '<b>Debugging Integrasi, Metrik &amp; Trace</b>: gabungkan <b>CloudWatch Metrics</b>, <b>CloudWatch Logs</b>, dan <b>AWS X-Ray</b> (Service Map &amp; Subsegments) untuk menemukan sumber error atau latensi. Kenali pola klasik: <b>API Gateway 502</b> (format JSON respons Lambda proxy salah, mis. body bukan string), <b>504</b> (melewati batas tunggu 29 detik → ubah ke pola asinkron/polling), <b>429</b> (throttling), serta <b>X-Ray AccessDenied</b> (cek izin <code>xray:PutTraceSegments</code> &amp; <code>xray:PutTelemetryRecords</code> di execution role). Gunakan <b>CloudWatch Application Signals</b> (APM/SLO siap pakai) dan <b>CloudWatch Contributor Insights</b> (temukan <i>hot partition keys</i> DynamoDB yang paling sering terkena throttling).',
            '<b>Query Log &amp; Troubleshooting Deployment</b>: jalankan query interaktif lintas log group di <b>CloudWatch Logs Insights</b> (<code>filter</code>, <code>stats count() by bin(5m)</code>). Untuk kegagalan deployment, periksa <b>alasan status event gagal paling awal</b> di tab Events CloudFormation (bedakan dari resource dependen yang dibatalkan), log build CodeBuild, atau file <b><code>scripts.log</code></b> di host EC2 untuk kegagalan hook CodeDeploy. Untuk pesan <i>AccessDenied</i> terenkode, jalankan <code>aws sts decode-authorization-message</code>.',
            '<b>Analisis Error Berbantuan AI</b>: gunakan <b>CloudWatch investigations</b> (asisten AI generatif CloudWatch) untuk memindai metrik, log, dan event deployment terkait secara otomatis serta menyajikan hipotesis akar masalah beserta peta keterkaitan resource agar tim lebih cepat memverifikasi insiden.'
          ],
          k: [
            ['API Gateway REST returns 502 while Lambda succeeds without errors', '→ Format output JSON Lambda Proxy salah (cek statusCode & string body)'],
            ['API Gateway returns 504 on 45-second Lambda job where client can poll', '→ Pola asinkron (antrekan job & kembalikan URL status)'],
            ['query & aggregate JSON logs across 10 log groups in 5-minute buckets', '→ CloudWatch Logs Insights'],
            ['reveal top throttled hot partition keys in DynamoDB', '→ CloudWatch Contributor Insights'],
            ['out-of-the-box APM dashboard with dependency maps & SLOs', '→ CloudWatch Application Signals'],
            ['inspect exact stdout/stderr of failed CodeDeploy ApplicationStart hook', '→ File scripts.log pada host EC2 terdampak'],
            ['find which CloudFormation resource caused stack update rollback', '→ Alasan status event gagal paling awal di CloudFormation Events'],
            ['AI assistant correlating telemetry to suggest root-cause hypotheses', '→ CloudWatch investigations']
          ],
          s: ['Amazon CloudWatch', 'AWS X-Ray', 'AWS CloudFormation', 'AWS CodeBuild', 'AWS CodeDeploy', 'Amazon API Gateway', 'AWS STS'],
          traps: [
            { id: 'D411', en: 'A 502 from API Gateway Lambda proxy often means the handler returned valid code but malformed proxy JSON (such as an object body instead of a JSON string).', id_text: 'HTTP 502 meski Lambda sukses tanpa error biasanya karena body respons proxy belum diserialisasi menjadi string.', url: 'https://docs.aws.amazon.com/apigateway/latest/developerguide/set-up-lambda-proxy-integrations.html' },
            { id: 'D412', en: 'In CloudFormation rollbacks, look for the earliest failed resource event rather than later cancelled resources.', id_text: 'Saat stack rollback, cari event resource gagal paling awal — status cancelled pada resource lain hanyalah efek lanjutannya.', url: 'https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/troubleshooting.html' }
          ]
        },
        {
          c: '4.2',
          t: 'Menerapkan praktik terbaik logging, monitoring & observabilitas',
          d: 'Structured JSON logging (Lambda log format), custom metrics (EMF, StorageResolution=1, Metric Filters), alert kuota & deployment, tracing X-Ray & OpenTelemetry/ADOT, serta health checks & probes.',
          p: [
            '<b>Structured Logging &amp; Custom Metrics</b>: aktifkan <b>JSON log format</b> bawaan Lambda (atau <b>Powertools for AWS Lambda</b>) agar field waktu, level, dan <i>request/correlation ID</i> otomatis terstruktur tanpa parser kustom. Untuk custom metrics bervolume tinggi tanpa menambah panggilan API sinkron, cetak log <b>CloudWatch Embedded Metric Format (EMF)</b>. Jika butuh metrik kustom per 1 detik untuk deteksi lonjakan singkat, panggil <code>PutMetricData</code> dengan <b><code>StorageResolution=1</code></b>. Untuk aplikasi legacy tanpa ubah kode, ekstrak metrik dari teks log memakai <b>CloudWatch Logs Metric Filters</b> + Alarm → SNS.',
            '<b>Alert Proaktif &amp; Distributed Tracing (X-Ray vs OpenTelemetry)</b>: pantau batas kuota sebelum penuh memakai <b>CloudWatch Alarm pada metrik pemakaian Service Quotas</b>, dan kirim alert kegagalan deployment secara real-time lewat <b>EventBridge → SNS</b>. Di <b>AWS X-Ray</b>, pakai <b>Annotations</b> untuk nilai skalar yang diindeks dan bisa difilter, vs <b>Metadata</b> untuk objek JSON bersarang tanpa indeks; atur urutan <b>Sampling Rules</b> spesifik (mis. <code>/checkout</code> 100%) sebelum aturan default. Untuk instrumentasi baru yang vendor-neutral, AWS merekomendasikan <b>OpenTelemetry dengan AWS Distro for OpenTelemetry (ADOT)</b>.',
            '<b>Workload Health (Health Checks &amp; Probes)</b>: di <b>Amazon EKS</b>, bedakan <b>Readiness Probe</b> (mengeluarkan pod dari endpoint Service saat cache/DB belum siap lalu memasukkan kembali tanpa restart kontainer) vs <b>Liveness Probe</b> (me-restart kontainer yang terkena deadlock/macet secara otomatis) vs <b>Startup Probe</b> (menjaga proses boot awal yang lambat).'
          ],
          k: [
            ['emit custom business metrics at 5,000 req/s without PutMetricData latency', '→ CloudWatch Embedded Metric Format (EMF)'],
            ['emit 1-second granularity custom metrics for micro-bursts', '→ PutMetricData dengan StorageResolution=1'],
            ['alert on plain-text ERROR strings without modifying legacy app', '→ CloudWatch Logs Metric Filter + Alarm → SNS'],
            ['emit structured JSON fields from Python logging in Lambda without custom formatter', '→ Pilih JSON sebagai format log fungsi Lambda'],
            ['filter X-Ray traces by orderId vs attach nested debug JSON', '→ Annotations (diindeks) vs Metadata (tidak diindeks)'],
            ['recommended vendor-neutral tracing & metrics standard on AWS', '→ OpenTelemetry dengan kolektor ADOT'],
            ['pause EKS pod traffic without restarting vs restart deadlocked container', '→ Readiness probe vs Liveness probe'],
            ['alert before Lambda concurrency quota fills & on CodeDeploy failure', '→ Alarm metrik Service Quotas + EventBridge ke SNS']
          ],
          s: ['AWS X-Ray', 'AWS Distro for OpenTelemetry (ADOT)', 'Amazon CloudWatch', 'Amazon EventBridge', 'Amazon SNS', 'Amazon EKS', 'Amazon ECS', 'Powertools for AWS Lambda'],
          traps: [
            { id: 'D421', en: 'X-Ray evaluates sampling rules in priority order; place specific 100% routes before broader catch-all rules.', id_text: 'Aturan sampling X-Ray dievaluasi berurutan sesuai prioritas; taruh aturan rute spesifik (mis. /checkout) sebelum aturan umum.', url: 'https://docs.aws.amazon.com/xray/latest/devguide/xray-console-sampling.html' },
            { id: 'D422', en: 'Readiness probe failures pause traffic without restarting; liveness probe failures restart the container.', id_text: 'Kegagalan readiness hanya menghentikan trafik sementara, sedangkan kegagalan liveness me-restart kontainer yang macet.', url: 'https://docs.aws.amazon.com/prescriptive-guidance/latest/ha-resiliency-amazon-eks-apps/probes-checks.html' }
          ]
        },
        {
          c: '4.3',
          t: 'Mengoptimalkan aplikasi memakai layanan & fitur AWS',
          d: 'Concurrency (Reserved/Provisioned/SnapStart) & RDS Proxy, tuning RAM/CPU Lambda (Power Tuning), optimasi messaging & data (SQS batch, SNS filter, DynamoDB BatchGet), caching (CloudFront/API GW/ElastiCache/DAX), serta optimasi berbantuan AI.',
          p: [
            '<b>Concurrency, Connection Pooling &amp; Profiling Lambda</b>: atur <b>Reserved Concurrency</b> untuk membatasi fungsi non-kritis agar tidak menghabiskan kuota akun (default 1.000) atau membebani DB, <b>Provisioned Concurrency</b> terjadwal untuk menghilangkan cold start saat jam sibuk terprediksi, dan <b>Lambda SnapStart</b> untuk mempercepat inisialisasi framework berat tanpa biaya pool aktif terus-menerus. Pasang <b>Amazon RDS Proxy</b> di antara Lambda dan RDS/Aurora untuk connection pooling &amp; multiplexing. Lakukan inisialisasi klien SDK &amp; data referensi tetap <b>di tingkat modul (luar handler)</b>, ukur dampak RAM terhadap CPU &amp; biaya memakai <b>AWS Lambda Power Tuning</b>, dan cek frekuensi cold start p99 lewat field <code>Init Duration</code> pada baris log <code>REPORT</code>.',
            '<b>Optimasi Messaging &amp; Akses Data</b>: saring event sebelum menyalakan Lambda memakai <b>SNS Subscription Filter Policies</b> dan <b>Lambda ESM Event Filtering</b>. Untuk trafik SQS besar, pangkas panggilan API hingga 10× memakai <b><code>SendMessageBatch</code></b>, <b><code>ReceiveMessage</code> (<code>MaxNumberOfMessages=10</code>)</b>, dan <b><code>DeleteMessageBatch</code></b> (batas batch <b>1 MiB</b>). Di DynamoDB, kurangi round trip memakai <b><code>BatchGetItem</code></b> dan perkecil ukuran payload jaringan memakai <b><code>ProjectionExpression</code></b>.',
            '<b>Caching &amp; Optimasi Berbantuan AI</b>: cache respons terlokalisasi di <b>CloudFront Cache Policies</b> (masukkan hanya header pengubah respons seperti <code>Accept-Language</code> ke cache key) atau <b>API Gateway Stage Caching</b> (sertakan query parameter seperti <code>currency</code> di cache key). Di lapisan aplikasi, pakai <b>ElastiCache Lazy Loading + TTL</b> agar item jarang dilihat tidak memboroskan RAM, atau <b>DynamoDB DAX</b> untuk baca mikrodetik. Saat memakai alat AI (seperti <b>Kiro</b>) untuk mengusulkan refactoring efisiensi kode atau query, selalu validasi dengan <b>tes regresi</b> dan <b>benchmark tingkat RAM/latensi di staging</b> sebelum rilis penuh.'
          ],
          k: [
            ['prevent Lambda spikes exhausting RDS max_connections', '→ Amazon RDS Proxy (+ Reserved Concurrency bila perlu)'],
            ['benchmark Lambda memory vs CPU cost & duration systematically', '→ AWS Lambda Power Tuning (RAM naik → CPU ikut naik)'],
            ['verify cold start rate & p99 latency from existing text Lambda logs', '→ Logs Insights pada baris REPORT (Init Duration & persentil durasi)'],
            ['cut SQS API request count up to 10x at high volume', '→ SendMessageBatch, ReceiveMessage (10) & DeleteMessageBatch'],
            ['discard 98% irrelevant SNS events before invoking Lambda', '→ SNS Subscription Filter Policy'],
            ['cache CloudFront/API GW responses by Accept-Language or currency', '→ Sertakan header/query parameter pengubah respons di cache key'],
            ['cache only requested catalog items with expiration in ElastiCache', '→ Lazy Loading (cache-aside) + TTL'],
            ['validate AI-proposed performance refactorings before production', '→ Tes regresi + benchmark RAM/latensi di staging']
          ],
          s: ['AWS Lambda', 'Amazon RDS Proxy', 'Amazon SQS', 'Amazon SNS', 'Amazon DynamoDB', 'Amazon CloudFront', 'Amazon API Gateway', 'Amazon ElastiCache', 'DynamoDB Accelerator (DAX)', 'Amazon CloudWatch', 'Kiro'],
          traps: [
            { id: 'D431', en: 'Forwarding a header in a CloudFront origin request policy does not add it to the cache key; add it to the cache policy.', id_text: 'Meneruskan header lewat origin request policy saja tidak memisahkan cache; masukkan header pengubah respons ke cache policy.', url: 'https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/controlling-the-cache-key.html' },
            { id: 'D432', en: 'SQS batch actions support up to 10 messages per call within a 1 MiB total batch payload limit.', id_text: 'Aksi batch SQS menangani hingga 10 pesan per panggilan dengan batas total payload batch 1 MiB.', url: 'https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-batch-api-actions.html' }
          ]
        }
      ]
    }
  ],
  services: [
    ['Machine learning & AI (DVA-C03)'],
    ['Amazon Bedrock', 'Layanan AI generatif terkelola untuk memanggil foundation model via API (Converse/ConverseStream untuk skema seragam lintas model, Knowledge Bases untuk RAG + sitasi); data tidak dibagikan ke penyedia model dan tidak dipakai melatih base model', 'Converse API, ConverseStream, Knowledge Bases RAG, data privacy, IAM model ARN', '1, 2'],
    ['Amazon Bedrock Guardrails', 'Kontrol keamanan runtime lintas model di Amazon Bedrock: Content Filters (konten berbahaya), Denied Topics (topik bisnis terlarang), Sensitive Information Filters (masking/block PII/PHI), dan Prompt Attack Filters (+ input tagging)', 'Guardrails, denied topics, PII masking, content filters, prompt attack, input tagging', '2'],
    ['Amazon Bedrock AgentCore', 'Platform terkelola untuk menjalankan dan mengamankan agen AI produksi: AgentCore Runtime (isolasi sesi per microVM), Policy in AgentCore (otorisasi tool deterministik), AgentCore Identity, dan AgentCore Gateway', 'AgentCore Runtime microVM isolation, Policy tool authorization, AgentCore Identity/Gateway', '2'],
    ['Kiro', 'IDE dan alur kerja pengembangan berbantuan AI dari AWS: Specs (requirements → design → tasks), Workspace Steering (aturan repo persisten), Hooks (otomasi saat event file seperti draf unit test), serta review & refactoring kode', 'AI-assisted development, Kiro specs, steering files, agent hooks, test generation', '1, 3, 4'],
    ['Amazon Quick', 'Layanan produktivitas & analitik berbasis AI terkelola yang masuk daftar in-scope DVA-C03 (berbeda dari Amazon Quick Sight klasik yang out-of-scope)', 'in-scope AI service DVA-C03', '1'],
    ['Amazon Q Developer', 'Asisten coding AI sebelumnya. Di DVA-C03 digantikan oleh Kiro sebagai alat pengembangan berbantuan AI dalam cakupan ujian.', 'legacy AI coding assistant, replaced by Kiro in DVA-C03', '1, 3', { status: { type: 'sunset', date: '2027-04-30', note: { en: 'IDE plugins reach end of support on April 30, 2027; use Kiro instead.', id: 'Plugin IDE berakhir dukungan 30 April 2027; gunakan Kiro sebagai pengganti.' }, url: 'https://docs.aws.amazon.com/general/latest/gr/sunset_services.html' } }],
    ['Amazon Bedrock Agents Classic', 'Fitur agen Bedrock generasi awal. Untuk pengembangan agen baru, gunakan Amazon Bedrock AgentCore.', 'legacy Bedrock agents, closed to new customers, use AgentCore', '2', { status: { type: 'maintenance', note: { en: 'Closed to new customers; use Amazon Bedrock AgentCore.', id: 'Tidak menerima pelanggan baru; gunakan Amazon Bedrock AgentCore.' }, url: 'https://docs.aws.amazon.com/general/latest/gr/maintenance_services.html' } }],

    ['Analytics & integration'],
    ['Amazon API Gateway', 'Membuat, mengamankan, dan mengelola REST API (VTL, cache 300–3.600 dtk, usage plans, WAF), HTTP API (hemat, JWT native), dan WebSocket API; stages, stage variables, mock integration, custom domains, timeout default 29 dtk, error 502/504/429', 'REST vs HTTP vs WebSocket, VTL mapping, stage variables, CORS, usage plan, 502/504/429', '1, 2, 3, 4'],
    ['Amazon SQS', 'Antrean pesan decoupling: Visibility Timeout default 30 dtk (maks 12 jam), retensi 4–14 hari, Long Polling WaitTimeSeconds ≤ 20, batch hingga 10 pesan (maks 1 MiB), delay ≤ 15 mnt, DLQ via maxReceiveCount; FIFO pakai MessageGroupId & dedup 5 menit', 'decoupling queue, Visibility Timeout, Long Polling, SendMessageBatch, DLQ, FIFO MessageGroupId', '1, 4'],
    ['Amazon SNS', 'Pub/sub untuk pola fan-out satu pesan ke banyak antrean SQS/Lambda/email/SMS dan notifikasi alert; mendukung subscription filter policies berbasis atribut atau payload JSON', 'pub/sub fan-out, subscription filter policy, pipeline/alarm notifications', '1, 3, 4'],
    ['Amazon EventBridge', 'Event bus serverless untuk event-driven architecture: rules/event patterns, EventBridge Pipes (point-to-point + filter/enrichment), Scheduler, Archive & Replay, dan Schema Registry', 'event bus, event patterns, Pipes, Scheduler, archive & replay, SaaS events', '1, 3, 4'],
    ['Amazon Kinesis', 'Kinesis Data Streams (real-time berurutan per partition key, replay 24 jam–365 hari, Enhanced Fan-Out 2 MB/s/konsumer) dan Amazon Data Firehose (delivery near real-time serverless ke S3/Redshift/OpenSearch)', 'real-time streaming, shards, partition key, Enhanced Fan-Out, Data Firehose', '1'],
    ['AWS Step Functions', 'Orkestrasi workflow serverless (state machine) dengan Retry/Catch/Wait/Parallel dan callback human-in-the-loop (.waitForTaskToken): Standard Workflows (≤1 thn) vs Express Workflows (volume tinggi, ≤5 mnt)', 'serverless orchestration, state machine, Standard vs Express, Retry/Catch, human approval', '1, 2, 3'],
    ['Amazon Athena', 'Query SQL serverless langsung ke file di Amazon S3 (log, CSV/JSON/Parquet) tanpa mengelola server — bayar per data yang dipindai', 'serverless SQL on S3, query archived logs, ad-hoc analytics', '1, 4'],
    ['Amazon OpenSearch Service', 'Mesin pencarian full-text, fuzzy search, autocomplete, dan analitik log operasional near real-time beserta OpenSearch Dashboards', 'full-text search, catalog search, real-time log exploration', '1, 4'],

    ['Compute & containers'],
    ['AWS Lambda', 'Komputasi serverless event-driven: timeout standar maks 1.800 dtk (30 mnt; hingga 5.400 dtk / 90 mnt untuk sebagian invokasi Managed Instances), RAM 128–10.240 MB (CPU ikut naik), /tmp 512 MB–10 GB, env vars ≤ 4 KB, zip 50/250 MB (≤5 layers) atau container 10 GB; versions/aliases, SnapStart, Reserved vs Provisioned Concurrency', 'timeout 30 min, memory/CPU scaling, /tmp 10 GB, Layers, SnapStart, Destinations, ESM', '1, 2, 3, 4'],
    ['Amazon EC2', 'Server virtual elastis untuk aplikasi kustom, deployment CodeDeploy in-place/blue-green (appspec.yml), atau host worker ECS/EKS', 'virtual server, instance profile IAM role, CodeDeploy EC2 hooks, IMDSv2', '1, 2, 3, 4'],
    ['AWS Elastic Beanstalk', 'PaaS terkelola untuk deploy aplikasi web cepat tanpa urus infrastruktur manual; mendukung .ebextensions serta kebijakan All at once, Rolling, Rolling with additional batch, Immutable, Traffic splitting, dan Blue/Green (Swap URLs)', 'PaaS web deploy, .ebextensions, Immutable, Traffic splitting, Swap Environment URLs', '3, 4'],
    ['Amazon ECS', 'Orkestrasi container native AWS (launch type AWS Fargate serverless atau EC2) dengan Task Definitions, rolling update + Deployment Circuit Breaker rollback, dan CodeDeploy blue/green (2 target groups + test listener)', 'Docker containers on AWS, Fargate vs EC2, circuit breaker rollback, CodeDeploy blue/green', '1, 3, 4'],
    ['Amazon EKS', 'Cluster Kubernetes terkelola di AWS untuk workload container dengan pod liveness/readiness/startup probes, manifest digest pinning, dan IAM Roles for Service Accounts (IRSA)', 'managed Kubernetes, liveness & readiness probes, container orchestration', '1, 3, 4'],
    ['Amazon ECR', 'Container image registry privat terkelola untuk ECS, EKS, dan Lambda container images (hingga 10 GB) dengan Immutable Image Tags, Lifecycle Policies, dan vulnerability scanning', 'private container registry, immutable image tags, lifecycle policies, Lambda 10 GB image', '1, 3'],
    ['AWS Fargate', 'Mesin komputasi serverless untuk menjalankan container ECS dan EKS tanpa perlu provisioning, patching, atau scaling server EC2', 'serverless containers, pay per vCPU/RAM, no EC2 host management', '1, 3'],

    ['Database & caching'],
    ['Amazon DynamoDB', 'NoSQL key-value/document serverless (item maks 400 KB): 1 RCU = 1 strong / 2 eventual read/dtk ≤ 4 KB; 1 WCU = 1 write/dtk ≤ 1 KB; transaksi 2×; GSI (eventual, kapan saja) vs LSI (create table, strong, 10 GB/PK); Query vs Scan, LastEvaluatedKey, BatchGetItem, ProjectionExpression, Conditional Writes', 'RCU/WCU math, GSI vs LSI, Query vs Scan, BatchGetItem, optimistic locking, 400 KB', '1, 2, 4'],
    ['DynamoDB Accelerator (DAX)', 'Cache in-memory terkelola khusus DynamoDB (latensi mikrodetik, write-through, API kompatibel DynamoDB) — cocok untuk baca eventual berulang, bukan strongly consistent atau write-heavy', 'microsecond DynamoDB reads, write-through cache, drop-in SDK client', '1, 4'],
    ['Amazon DynamoDB Streams & TTL', 'DynamoDB Streams menangkap perubahan item (CDC) untuk memicu Lambda via Event Source Mapping; TTL menghapus item kadaluwarsa asinkron tanpa biaya WCU', 'DynamoDB CDC trigger Lambda, TTL zero-WCU auto-expire', '1, 4'],
    ['Amazon ElastiCache', 'Cache in-memory (Valkey/Redis untuk session store, leaderboard, pub/sub, persistence vs Memcached untuk cache sederhana multi-threaded) dengan pola Lazy Loading + TTL dan Write-Through', 'in-memory cache, stateless web sessions, lazy loading vs write-through', '1, 4'],
    ['Amazon RDS & Amazon RDS Proxy', 'Database relasional OLTP terkelola (PostgreSQL, MySQL, dll.); RDS Proxy menyediakan connection pooling/multiplexing agar Lambda tidak menghabiskan max_connections DB dan mempercepat failover', 'managed SQL OLTP, RDS Proxy connection pooling for Lambda', '1, 2, 4'],
    ['Amazon Aurora', 'Database relasional cloud-native kompatibel MySQL/PostgreSQL berperforma tinggi dengan storage otomatis multi-AZ, Read Replicas cepat, Aurora Serverless v2, dan rotasi password terkelola di Secrets Manager', 'high-performance MySQL/PostgreSQL, Aurora Serverless v2, Secrets Manager managed rotation', '1, 2'],

    ['Developer tools & CI/CD'],
    ['AWS SAM (Serverless Application Model)', 'Framework IaC & CLI khusus serverless (Transform: AWS::Serverless-2016-10-31): sam build, sam local invoke, sam local start-api, sam local generate-event, sam sync --watch, sam deploy, serta AutoPublishAlias + DeploymentPreference', 'Transform AWS::Serverless-2016-10-31, sam local invoke/start-api/generate-event, sam sync', '1, 3'],
    ['AWS CodePipeline', 'Layanan CI/CD orkestrasi terkelola yang menghubungkan Source (Git via CodeConnections) → Build → Test → Manual Approval (+ SNS) → Deploy dengan penyimpanan artefak di S3', 'CI/CD workflow orchestration, stages & actions, manual approval', '3'],
    ['AWS CodeBuild', 'Layanan build & test terkelola serverless berbasis buildspec.yml (phases: install, pre_build, build, post_build; artifacts; S3 cache; env.parameter-store & env.secrets-manager)', 'buildspec.yml phases, env.secrets-manager, S3 build cache, automated tests', '3, 4'],
    ['AWS CodeDeploy', 'Otomasi deployment ke EC2 (in-place/blue-green), Lambda, dan ECS (Canary, Linear, AllAtOnce) berbasis appspec.yml hooks (ValidateService, BeforeAllowTraffic/AfterAllowTraffic) + automatic rollback via CloudWatch Alarm', 'appspec.yml hooks, Canary/Linear/AllAtOnce, ECS blue/green, automatic rollback', '3, 4'],
    ['AWS CodeArtifact', 'Repositori paket/artefak privat terkelola untuk menyimpan dan berbagi dependensi (npm, PyPI, Maven, NuGet) serta cache upstream secara aman antar pipeline build', 'private package repository, npm/PyPI/Maven dependencies', '3'],
    ['AWS CodeConnections', 'Menghubungkan repositori Git eksternal (GitHub, GitLab, Bitbucket) secara aman ke CodePipeline dan CodeBuild tanpa personal access token jangka panjang', 'connect GitHub/GitLab/Bitbucket to CodePipeline, Git source trigger', '3'],
    ['AWS Amplify', 'Platform hosting web & full-stack frontend dengan Amplify Hosting branches dan pull request previews yang otomatis membuat URL pratinjau terisolasi per PR Git lalu menghapusnya saat merge', 'Amplify pull request previews, branch preview environments, frontend CI/CD', '3'],
    ['AWS Copilot', 'Alat CLI lama untuk menyiapkan environment container ECS. Untuk proyek baru, gunakan CDK, CloudFormation, atau konfigurasi ECS standar.', 'legacy container CLI, end of support June 2026', '3', { status: { type: 'shutdown', date: '2026-06-12', note: { en: 'AWS Copilot CLI reached end of support on June 12, 2026.', id: 'AWS Copilot CLI berakhir dukungan pada 12 Juni 2026.' }, url: 'https://aws.github.io/copilot-cli/' } }],
    ['AWS CloudShell', 'Terminal shell berbasis browser yang sudah terautentikasi sesuai sesi konsol dan dilengkapi AWS CLI untuk testing dan debugging cepat', 'browser-based shell, pre-authenticated AWS CLI, quick dev testing', '3'],
    ['AWS X-Ray', 'Distributed tracing untuk melacak alur & latensi request antar-microservice: Segments, Subsegments, Annotations (diindeks & bisa difilter) vs Metadata (tidak diindeks), Sampling Rules, Active Tracing (xray:PutTraceSegments)', 'distributed tracing, Annotations vs Metadata, Segments/Subsegments, Sampling Rules', '4'],
    ['AWS Distro for OpenTelemetry (ADOT)', 'Distribusi OpenTelemetry yang didukung AWS — direkomendasikan AWS untuk instrumentasi traces dan metrik aplikasi baru secara standar dan vendor-neutral', 'OpenTelemetry recommended for new instrumentation, traces & metrics', '4'],
    ['Powertools for AWS Lambda', 'Pustaka developer resmi untuk menerapkan structured logging (JSON), custom metrics berbasis EMF, tracing X-Ray, dan idempotency berbasis DynamoDB di Lambda', 'Lambda structured logging, EMF metrics, tracing, DynamoDB idempotency', '1, 4'],
    ['AWS SDK & Amazon S3 Encryption Client', 'AWS SDK menangani pemanggilan API AWS, tanda tangan SigV4, retry/backoff, paginator, dan DocumentClient marshalling; S3 Encryption Client / AWS Encryption SDK menangani client-side encryption', 'programmatic AWS API calls, SigV4, paginator, default credential chain, client-side encryption', '1, 2'],

    ['Management, IaC & observability'],
    ['AWS CloudFormation', 'Infrastructure as Code deklaratif (YAML/JSON): Parameters, Mappings, Conditions, Outputs/Exports, Change Sets (pratinjau dampak sebelum update), Drift Detection, dan Stack Events', 'IaC YAML/JSON, Change Sets, Drift Detection, Conditions, Stack Events', '3, 4'],
    ['AWS CDK (Cloud Development Kit)', 'Framework IaC memakai bahasa pemrograman (TypeScript, Python, Java, C#, Go) yang disintesis menjadi template CloudFormation: cdk bootstrap → cdk synth → cdk deploy', 'IaC in TypeScript/Python, cdk bootstrap, cdk synth, cdk deploy', '3'],
    ['AWS AppConfig', 'Mengelola feature flags dan konfigurasi runtime dinamis per environment tanpa redeploy kode, lengkap dengan Validators (JSON Schema/Lambda), strategi deploy bertahap, dan rollback otomatis via alarm', 'feature flags, dynamic runtime config, validators, rollback on alarm', '3'],
    ['Amazon CloudWatch', 'Observabilitas terpusat: CloudWatch Logs & Logs Insights, Logs Data Protection Policy, Metric Filters, EMF, High-Resolution Metrics (StorageResolution=1), Application Signals, Contributor Insights, CloudWatch investigations & Alarms', 'Logs Insights, EMF, high-res 1s metrics, Application Signals, Contributor Insights, investigations', '2, 4'],
    ['AWS CloudTrail', 'Merekam jejak audit panggilan API AWS (siapa memanggil API apa, kapan, dari mana) untuk investigasi keamanan dan kepatuhan', 'API audit trail, who called what API, governance & security forensics', '2, 4'],
    ['AWS Systems Manager (Parameter Store & Session Manager)', 'Parameter Store menyimpan konfigurasi hierarkis & secret SecureString (KMS) berbiaya rendah; Session Manager membuka akses shell aman ke EC2 tanpa SSH key', 'Parameter Store SecureString, hierarchical config, Session Manager no SSH', '2, 3'],
    ['AWS CLI', 'Antarmuka command-line untuk interaksi cepat dengan layanan AWS, skrip CI/CD, dan debugging (mis. aws sts get-caller-identity / decode-authorization-message)', 'command-line automation, CI/CD scripting, STS debugging commands', '2, 3, 4'],

    ['Networking'],
    ['Amazon CloudFront', 'CDN global untuk meng-cache aset & respons API di Edge Locations dengan Cache Policies (cache key berdasarkan header spesifik), Origin Access Control (OAC) ke S3, serta Signed URLs (trusted key groups) untuk konten privat berbatas waktu', 'CDN edge caching, Cache Policy headers, CloudFront OAC, CloudFront Signed URLs', '1, 2, 3, 4'],
    ['AWS PrivateLink', 'Koneksi privat berbasis Interface VPC Endpoint ke layanan AWS seperti Amazon Bedrock (bedrock-runtime) dan Secrets Manager tanpa internet publik, dilengkapi VPC endpoint policy', 'Interface VPC Endpoint, private bedrock-runtime, VPC endpoint policy', '1, 2'],
    ['Elastic Load Balancing (ELB)', 'Mendistribusikan trafik ke target sehat: ALB (Layer 7 HTTP/HTTPS path/host routing, target groups blue/green ECS, health checks) dan NLB (Layer 4 TCP/UDP ultra-rendah latensi)', 'ALB L7 routing, target group health checks, blue/green ECS', '1, 3, 4'],
    ['Amazon Route 53', 'DNS terkelola dengan Alias records (untuk API Gateway custom domain, CloudFront, ALB), Weighted/Failover/Latency routing, dan Health Checks', 'managed DNS, custom domain Alias record, health checks, CNAME swap', '3, 4'],
    ['Amazon VPC', 'Jaringan virtual privat untuk menempatkan Lambda, ECS, EC2, dan RDS di private subnet; Lambda di VPC butuh NAT Gateway untuk internet keluar, Gateway Endpoint untuk S3/DynamoDB, dan Interface Endpoint untuk layanan AWS lain', 'Lambda in VPC ENI, NAT Gateway, Gateway/Interface VPC Endpoints', '1, 2, 4'],

    ['Security & encryption'],
    ['Amazon Cognito', 'User Pools = autentikasi user (daftar/login/federasi) yang menerbitkan JWT (ID, access, refresh); Identity Pools = menukar token menjadi kredensial AWS sementara via STS untuk akses langsung ke layanan AWS', 'User Pools JWT vs Identity Pools temporary AWS credentials, federated login', '2'],
    ['AWS IAM', 'Mengatur identitas & izin least privilege: IAM Roles (execution/task/instance role), identity-based vs resource-based policies, Explicit Deny selalu menang, dan condition keys (mis. dynamodb:LeadingKeys)', 'least privilege IAM roles, Explicit Deny, resource-based policy, LeadingKeys', '2'],
    ['AWS STS (Security Token Service)', 'Menerbitkan kredensial sementara: AssumeRole (lintas akun/session policy), AssumeRoleWithWebIdentity (OIDC), GetSessionToken (MFA), GetCallerIdentity, dan decode-authorization-message', 'AssumeRole, AssumeRoleWithWebIdentity, GetSessionToken MFA, decode-authorization-message', '2, 4'],
    ['AWS KMS (Key Management Service)', 'Manajemen kunci enkripsi: direct Encrypt ≤ 4 KB; > 4 KB pakai Envelope Encryption (GenerateDataKey); EncryptionContext (AAD); rotasi otomatis symmetric customer managed key 90–2.560 hari (impor simetris on-demand; asimetris manual; AWS managed tahunan); cross-account butuh Key Policy + IAM', 'GenerateDataKey envelope encryption, 4 KB limit, EncryptionContext, rotation 90-2560d, cross-account Key Policy + IAM', '2'],
    ['AWS Secrets Manager', 'Menyimpan, mengenkripsi, dan merotasi rahasia/password database (RDS, Aurora, Redshift) secara otomatis — cache lewat Parameters & Secrets Lambda Extension untuk hemat biaya & hindari throttling', 'automatic secret rotation, database credentials, Lambda Secrets extension cache', '2, 3'],
    ['AWS Certificate Manager (ACM) & AWS Private CA', 'ACM menerbitkan & memperpanjang sertifikat TLS publik otomatis (us-east-1 untuk CloudFront/Edge API GW); AWS Private CA menerbitkan sertifikat privat untuk PKI internal & mTLS', 'ACM public TLS auto-renew vs AWS Private CA internal PKI/mTLS', '2, 3'],
    ['AWS WAF', 'Web Application Firewall Layer 7 di depan API Gateway REST stage, CloudFront, atau ALB untuk memblokir SQL injection, XSS, dan rate-based HTTP flood', 'L7 firewall, block SQLi/XSS, rate-based rules on API Gateway/CloudFront', '1, 2'],

    ['Storage'],
    ['Amazon S3', 'Object storage tahan lama untuk artefak CI/CD, file besar (> 400 KB pointer DynamoDB), S3 Presigned URLs berbatas waktu, Multipart Upload + AbortIncompleteMultipartUpload lifecycle, S3 Events, dan enkripsi SSE-S3/SSE-KMS/CSE', 'S3 presigned URL, multipart upload, AbortIncompleteMultipartUpload, large blobs > 400 KB, SSE-KMS', '1, 2, 3'],
    ['Amazon EFS', 'Shared file system Linux NFS multi-AZ elastis — dapat di-mount ke AWS Lambda atau ECS saat aplikasi butuh storage bersama/persisten melebihi batas /tmp 10 GB', 'shared NFS storage, mount EFS to Lambda (>10 GB /tmp)', '1, 3'],
    ['Amazon EBS', 'Block storage per-AZ untuk volume disk instance EC2 (gp3, io2) dengan enkripsi volume via AWS KMS dan backup snapshot', 'EC2 block storage, KMS encrypted volumes, snapshots', '1, 2, 3']
  ],
  resources: [
    { id: 'dva-res-01', type: 'Resmi', title: 'Panduan ujian DVA-C03', tasks: 'Semua bab', why: 'Cek format soal, bobot 4 domain, 12 task, dan skor kelulusan resmi DVA-C03.', url: 'https://docs.aws.amazon.com/aws-certification/latest/developer-associate-03/developer-associate-03.html' },
    { id: 'dva-res-02', type: 'Resmi', title: 'Perbandingan DVA-C02 ke DVA-C03', tasks: 'Semua bab', why: 'Lihat topik baru (Task 2.3 keamanan AI, Kiro, kontainer ECR/ECS/EKS) dan pemindahan task.', url: 'https://docs.aws.amazon.com/aws-certification/latest/developer-associate-03/dva-03-comparison.html' },
    { id: 'dva-res-03', type: 'Resmi', title: 'Layanan dalam cakupan DVA-C03', tasks: 'Semua bab', why: 'Cocokkan daftar layanan in-scope agar fokus belajar tepat sasaran.', url: 'https://docs.aws.amazon.com/aws-certification/latest/developer-associate-03/dva-03-in-scope-services.html' },
    { id: 'dva-res-04', type: 'Latihan', title: 'AWS Skill Builder · bagian gratis', tasks: 'Semua bab', why: 'Masuk dengan akun gratis dan pilih Official Practice Question Set yang gratis. Lewati ujian latihan berbayar.', url: 'https://skillbuilder.aws/category/exam-prep/developer-associate-DVA-C03' },
    { id: 'dva-res-05', type: 'Latihan', title: 'Contoh soal resmi AWS (PDF · era DVA-C02)', tasks: 'Semua bab', why: 'Dipakai untuk melatih pola membaca syarat soal; topik baru C03 seperti keamanan AI belum ada di PDF ini.', url: 'https://d1.awsstatic.com/training-and-certification/docs-dev-associate/AWS-Certified-Developer-Associate_Sample-Questions.pdf' },
    { id: 'dva-res-06', type: 'Dokumentasi', title: 'Best practices AWS Lambda', tasks: '1.2, 4.3', why: 'Pahami inisialisasi di luar handler, pengelolaan koneksi, dan tuning performa Lambda.', url: 'https://docs.aws.amazon.com/lambda/latest/dg/best-practices.html' },
    { id: 'dva-res-07', type: 'Dokumentasi', title: 'Best practices Amazon DynamoDB', tasks: '1.3, 4.3', why: 'Pelajari desain partition key merata, GSI vs LSI, conditional writes, dan pola akses efisien.', url: 'https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/best-practices.html' },
    { id: 'dva-res-08', type: 'Artikel', title: 'Timeouts, retries, and backoff with jitter', tasks: '1.1', why: 'Artikel AWS Builder Center tentang mengapa retry butuh exponential backoff + jitter.', url: 'https://builder.aws.com/content/3EumjoZascWd1oZiEgL8ORlv3qE/timeouts-retries-and-backoff-with-jitter' },
    { id: 'dva-res-09', type: 'Dokumentasi', title: 'Amazon Bedrock Guardrails', tasks: '2.3', why: 'Pelajari content filters, denied topics, masking PII, dan perlindungan prompt attacks.', url: 'https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails.html' },
    { id: 'dva-res-10', type: 'Dokumentasi', title: 'Interface VPC endpoints untuk Amazon Bedrock', tasks: '2.3', why: 'Bedakan endpoint bedrock-runtime vs control plane serta cara memasang VPC endpoint policy.', url: 'https://docs.aws.amazon.com/bedrock/latest/userguide/vpc-interface-endpoints.html' },
    { id: 'dva-res-11', type: 'Dokumentasi', title: 'Overview Amazon Bedrock AgentCore', tasks: '2.3', why: 'Pahami isolasi sesi microVM di Runtime, Policy otorisasi tool, dan AgentCore Identity.', url: 'https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/what-is-bedrock-agentcore.html' },
    { id: 'dva-res-12', type: 'Dokumentasi', title: 'Dokumentasi Kiro', tasks: '1.1, 3.2, 4.3', why: 'Kenali kapabilitas specs, steering, dan hooks pada alur kerja AI-assisted development.', url: 'https://kiro.dev/docs/' },
    { id: 'dva-res-13', type: 'Dokumentasi', title: 'Deployment configurations di AWS CodeDeploy', tasks: '3.3', why: 'Bandingkan Canary, Linear, AllAtOnce, dan strategi EC2/Lambda/ECS.', url: 'https://docs.aws.amazon.com/codedeploy/latest/userguide/deployment-configurations.html' },
    { id: 'dva-res-14', type: 'Dokumentasi', title: 'Rilis bertahap serverless dengan AWS SAM', tasks: '3.3', why: 'Lihat cara kerja AutoPublishAlias, DeploymentPreference, PreTraffic/PostTraffic, dan alarm rollback.', url: 'https://docs.aws.amazon.com/serverless-application-model/latest/developerguide/automating-updates-to-serverless-apps.html' },
    { id: 'dva-res-15', type: 'Dokumentasi', title: 'Apa itu AWS X-Ray', tasks: '4.1, 4.2', why: 'Pahami segments, subsegments, annotations vs metadata, sampling rules, dan jalur migrasi ke OpenTelemetry.', url: 'https://docs.aws.amazon.com/xray/latest/devguide/aws-xray.html' },
    { id: 'dva-res-16', type: 'Resmi', title: 'Perubahan status siklus hidup layanan AWS', tasks: 'Semua bab', why: 'Cek status layanan maintenance, sunset, dan full shutdown agar tidak salah pilih layanan lama.', url: 'https://docs.aws.amazon.com/general/latest/gr/service-lifecycle.html' }
  ],
  questions: []
};
