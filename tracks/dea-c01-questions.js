/* AWS Certified Data Engineer - Associate (DEA-C01) - Original Bilingual Practice Question Bank */
window.DEA_QUESTIONS = [
  // ===================== DOMAIN 1: Data Ingestion and Transformation =====================
  {
    id: 'dea-d1-01',
    domain: 1,
    task: '1.1',
    source: 'https://docs.aws.amazon.com/streams/latest/dev/how-do-i-size-a-stream.html',
    q: {
      en: 'An e-commerce platform streams clickstream events at 6 MB/s into an Amazon Kinesis Data Streams stream configured with 4 provisioned shards. Producers frequently receive ProvisionedThroughputExceededException errors, and Amazon CloudWatch metrics show one shard receiving 80% of all writes. What should a data engineer do to resolve both bottlenecks?',
      id: 'Sebuah platform e-commerce mengalirkan event clickstream sebesar 6 MB/s ke Amazon Kinesis Data Streams yang memakai 4 shard provisioned. Produser sering mendapat error ProvisionedThroughputExceededException, dan metrik Amazon CloudWatch menunjukkan satu shard menerima 80% dari semua penulisan. Apa yang harus dilakukan data engineer untuk mengatasi kedua hambatan ini?'
    },
    options: [
      { en: 'Increase partition key cardinality, scale shard count or enable On-Demand mode, and add retry backoff.', id: 'Naikkan kardinalitas partition key, tambah jumlah shard atau aktifkan mode On-Demand, lalu pasang retry backoff.' },
      { en: 'Register producers with Kinesis Enhanced Fan-Out and double the consumer batch window on every shard.', id: 'Daftarkan produser ke Kinesis Enhanced Fan-Out lalu gandakan batch window konsumer di setiap shard.' },
      { en: 'Extend the Kinesis stream data retention period to 7 days and enable server-side encryption with KMS.', id: 'Perpanjang masa retensi data stream Kinesis menjadi 7 hari lalu aktifkan enkripsi sisi server dengan KMS.' },
      { en: 'Keep the same partition key, switch to Provisioned mode with 2 shards, and enable shard-level metrics.', id: 'Pertahankan partition key yang sama, ubah ke mode Provisioned dengan 2 shard, lalu aktifkan metrik level shard.' }
    ],
    answer: 0,
    why: {
      en: 'Each provisioned Kinesis shard supports 1 MB/s or 1,000 records/s of write capacity (with individual records up to 10 MiB), so 4 shards cannot sustain 6 MB/s, and a low-cardinality partition key creates a hot shard. Using a higher-cardinality partition key spreads writes across shards, adding shards or switching to On-Demand mode provides enough aggregate throughput, and exponential backoff handles transient throttling.',
      id: 'Setiap shard provisioned Kinesis hanya mendukung kapasitas tulis 1 MB/s atau 1.000 record/dtk (ukuran tiap record hingga 10 MiB), sehingga 4 shard tidak cukup untuk 6 MB/s, dan partition key berkardinalitas rendah memicu hot shard. Menaikkan kardinalitas partition key meratakan tulis ke semua shard, menambah shard atau beralih ke mode On-Demand memberi kapasitas total yang cukup, dan exponential backoff menangani throttling sesaat.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'Enhanced Fan-Out gives consumers dedicated 2 MB/s read throughput per shard; it does not raise producer write limits or fix a hot shard.', id: 'Enhanced Fan-Out memberi throughput baca khusus 2 MB/s per shard untuk konsumer, bukan menaikkan kapasitas tulis produser atau mengatasi hot shard.' },
      { en: 'Retention controls how long records stay replayable after ingestion, and KMS handles encryption; neither fixes write throttling or shard skew.', id: 'Retensi hanya mengatur lama penyimpanan record untuk replay dan KMS untuk enkripsi; keduanya tidak mengatasi throttling tulis atau hot shard.' },
      { en: 'Reducing shards to 2 lowers aggregate write capacity to 2 MB/s, and keeping the same partition key leaves 80% of traffic hitting one shard.', id: 'Mengurangi shard menjadi 2 menurunkan kapasitas tulis ke 2 MB/s, dan mempertahankan partition key lama tetap menumpuk 80% trafik di satu shard.' }
    ],
    keywords: [
      ['ProvisionedThroughputExceededException', 'ProvisionedThroughputExceededException', 'Kapasitas tulis shard terlampaui: tambah shard/On-Demand + retry backoff'],
      ['one shard receiving 80%', 'satu shard menerima 80%', 'Indikasi hot shard: perbaiki kardinalitas partition key']
    ],
    tip: {
      en: 'Kinesis shard = 1 MB/s or 1,000 records/s write, 2 MB/s shared read. Hot shard -> high-cardinality partition key + more shards or On-Demand.',
      id: 'Shard Kinesis = 1 MB/s atau 1.000 record/dtk tulis, 2 MB/s baca bersama. Hot shard -> partition key lebih beragam + tambah shard atau On-Demand.'
    }
  },
  {
    id: 'dea-d1-02',
    domain: 1,
    task: '1.1',
    source: 'https://docs.aws.amazon.com/streams/latest/dev/enhanced-consumers.html',
    q: {
      en: 'Five independent analytics applications read simultaneously from the same Amazon Kinesis Data Streams stream. During peak traffic, applications hit ReadProvisionedThroughputExceeded errors and high read latency. Which solution gives each application isolated read capacity per shard with the LEAST architectural complexity?',
      id: 'Lima aplikasi analitik independen membaca secara bersamaan dari satu stream Amazon Kinesis Data Streams yang sama. Saat puncak trafik, aplikasi mengalami error ReadProvisionedThroughputExceeded dan latensi baca tinggi. Solusi mana yang memberi tiap aplikasi kapasitas baca terisolasi per shard dengan kompleksitas arsitektur PALING rendah?'
    },
    options: [
      { en: 'Replicate incoming events into five separate Kinesis Data Streams using a Lambda fan-out forwarder.', id: 'Salin event masuk ke lima Kinesis Data Streams terpisah memakai fungsi Lambda fan-out forwarder.' },
      { en: 'Register each application as an Enhanced Fan-Out consumer on the existing Kinesis stream.', id: 'Daftarkan setiap aplikasi sebagai konsumer Enhanced Fan-Out pada stream Kinesis yang sudah ada.' },
      { en: 'Replace Kinesis Data Streams with Amazon Data Firehose so all five applications poll the stream directly.', id: 'Ganti Kinesis Data Streams dengan Amazon Data Firehose agar kelima aplikasi melakukan polling langsung ke stream.' },
      { en: 'Extend the Kinesis stream retention period to 365 days and assign each application a different iterator.', id: 'Perpanjang masa retensi stream Kinesis menjadi 365 hari lalu beri tiap aplikasi iterator berbeda.' }
    ],
    answer: 1,
    why: {
      en: 'Standard Kinesis consumers share a single 2 MB/s read quota per shard. Registering each application with Enhanced Fan-Out gives each consumer a dedicated 2 MB/s per shard push pipe over HTTP/2 (supporting up to 20 registered consumers per stream, or 50 with On-Demand Advantage) without duplicating streams.',
      id: 'Konsumer standar Kinesis berbagi satu kuota baca 2 MB/s per shard. Mendaftarkan tiap aplikasi ke Enhanced Fan-Out memberi masing-masing konsumer jalur push khusus 2 MB/s per shard lewat HTTP/2 (hingga 20 konsumer terdaftar per stream, atau 50 di On-Demand Advantage) tanpa menggandakan stream.'
    },
    wrong: [
      { en: 'Duplicating events into five streams multiplies ingestion cost and adds Lambda operational complexity.', id: 'Menggandakan event ke lima stream melipatgandakan biaya ingest dan menambah kompleksitas operasional Lambda.' },
      { en: '', id: '' },
      { en: 'Amazon Data Firehose pushes buffered data to destinations like S3 or Redshift and does not support multiple custom polling applications.', id: 'Amazon Data Firehose mendorong data ke destinasi seperti S3 atau Redshift dan tidak mendukung banyak aplikasi polling kustom.' },
      { en: 'Longer retention keeps older records replayable, but all standard consumers still contend for the same shared 2 MB/s per shard read limit.', id: 'Retensi lebih lama hanya memperpanjang replay; semua konsumer standar tetap berebut batas baca bersama 2 MB/s per shard.' }
    ],
    keywords: [
      ['Five independent analytics applications read simultaneously', 'Lima aplikasi analitik independen membaca secara bersamaan', 'Banyak konsumer berebut kuota 2 MB/s per shard -> Enhanced Fan-Out'],
      ['isolated read capacity per shard', 'kapasitas baca terisolasi per shard', 'Enhanced Fan-Out memberi 2 MB/s khusus per konsumer per shard']
    ],
    tip: {
      en: 'Multiple consumers contending for Kinesis 2 MB/s shared read per shard -> Enhanced Fan-Out.',
      id: 'Banyak konsumer berebut jatah baca bersama 2 MB/s per shard di Kinesis -> Enhanced Fan-Out.'
    }
  },
  {
    id: 'dea-d1-03',
    domain: 1,
    task: '1.1',
    source: 'https://docs.aws.amazon.com/firehose/latest/dev/record-format-conversion.html',
    q: {
      en: 'A media company wants to deliver near real-time JSON click events into an Amazon S3 data lake, transform records automatically into columnar files using an AWS Glue table schema, and organize output prefixes by event_type and date without managing shards or writing ETL code. Which service meets all of these requirements?',
      id: 'Sebuah perusahaan media ingin mengirim event klik JSON secara near real-time ke data lake Amazon S3, mengubah record otomatis menjadi file kolumnar memakai skema tabel AWS Glue, dan menata prefix output menurut event_type dan tanggal tanpa mengelola shard atau menulis kode ETL. Layanan mana yang memenuhi seluruh syarat ini?'
    },
    options: [
      { en: 'Amazon Kinesis Data Streams with a scheduled AWS Glue Spark job converting JSON to Parquet.', id: 'Amazon Kinesis Data Streams dengan job AWS Glue Spark terjadwal untuk mengonversi JSON ke Parquet.' },
      { en: 'Amazon MSK Serverless with a self-managed Kafka Connect S3 Sink connector running on Amazon ECS.', id: 'Amazon MSK Serverless dengan konektor Kafka Connect S3 Sink yang dikelola sendiri di Amazon ECS.' },
      { en: 'Amazon Data Firehose with Glue Data Catalog record conversion and Dynamic Partitioning enabled.', id: 'Amazon Data Firehose dengan konversi record memakai Glue Data Catalog dan Dynamic Partitioning aktif.' },
      { en: 'Amazon SQS FIFO queues wired to an AWS Lambda function that batches and writes Parquet files to S3.', id: 'Antrean Amazon SQS FIFO yang terhubung ke fungsi AWS Lambda untuk menggabungkan dan menulis file Parquet ke S3.' }
    ],
    answer: 2,
    why: {
      en: 'Amazon Data Firehose (formerly Amazon Kinesis Data Firehose) is fully serverless with no shards to manage, natively converts JSON records to Apache Parquet or Apache ORC using an AWS Glue Data Catalog table schema, and supports Dynamic Partitioning to route records into S3 prefixes by fields like event_type and date.',
      id: 'Amazon Data Firehose (dulu Amazon Kinesis Data Firehose) sepenuhnya serverless tanpa kelola shard, mendukung konversi bawaan JSON ke Apache Parquet atau ORC memakai skema tabel AWS Glue Data Catalog, serta Dynamic Partitioning untuk menaruh output ke prefix S3 sesuai event_type dan tanggal.'
    },
    wrong: [
      { en: 'Running a scheduled Glue Spark job adds ETL code maintenance and batch delay instead of serverless inline conversion.', id: 'Menjalankan job Glue Spark terjadwal menambah kode ETL yang harus dirawat dan jeda batch, bukan konversi bawaan tanpa kode.' },
      { en: 'Operating Kafka Connect on ECS requires managing connector containers and configuration instead of zero-ETL delivery.', id: 'Mengoperasikan Kafka Connect di ECS menuntut pengelolaan container konektor dan konfigurasi, bukan delivery tanpa kode ETL.' },
      { en: '', id: '' },
      { en: 'Using SQS FIFO plus Lambda requires writing and maintaining custom Parquet serialization and partitioning code.', id: 'Memakai SQS FIFO ditambah Lambda mengharuskan penulisan dan pemeliharaan kode kustom untuk serialisasi Parquet dan partisi.' }
    ],
    keywords: [
      ['near real-time JSON click events', 'event klik JSON secara near real-time', 'Delivery streaming serverless ke S3 -> Amazon Data Firehose'],
      ['without managing shards or writing ETL code', 'tanpa mengelola shard atau menulis kode ETL', 'Firehose punya konversi Parquet/ORC bawaan dan Dynamic Partitioning']
    ],
    tip: {
      en: 'Near real-time to S3 + built-in Parquet/ORC conversion + Dynamic Partitioning + no ETL code -> Amazon Data Firehose.',
      id: 'Near real-time ke S3 + konversi Parquet/ORC bawaan + Dynamic Partitioning + tanpa kode ETL -> Amazon Data Firehose.'
    }
  },
  {
    id: 'dea-d1-04',
    domain: 1,
    task: '1.1',
    source: 'https://docs.aws.amazon.com/msk/latest/developerguide/serverless.html',
    q: {
      en: 'A financial services firm operates an on-premises Apache Kafka cluster for trading telemetry and wants to move its streaming backbone to AWS. The team must reuse existing Kafka producer and consumer code with minimal changes while scaling capacity automatically for unpredictable market spikes. Which service fits BEST?',
      id: 'Sebuah perusahaan jasa keuangan menjalankan cluster Apache Kafka on-premises untuk telemetri transaksi dan ingin memindahkan tulang punggung streaming ke AWS. Tim harus tetap memakai kode produser dan konsumer Kafka yang ada dengan perubahan minimal sambil menskalakan kapasitas otomatis saat lonjakan pasar tak terduga. Layanan mana yang PALING pas?'
    },
    options: [
      { en: 'Amazon Data Firehose with direct PUT delivery', id: 'Amazon Data Firehose dengan pengiriman direct PUT' },
      { en: 'Amazon Kinesis Data Streams in On-Demand mode', id: 'Amazon Kinesis Data Streams dalam mode On-Demand' },
      { en: 'Amazon MSK Provisioned with fixed broker counts and manual cluster scaling', id: 'Amazon MSK Provisioned dengan jumlah broker tetap dan skala cluster manual' },
      { en: 'Amazon MSK Serverless with automatic compute and storage scaling', id: 'Amazon MSK Serverless dengan skala otomatis compute dan storage' }
    ],
    answer: 3,
    why: {
      en: 'Amazon MSK Serverless is wire-compatible with Apache Kafka so existing producers and consumers need minimal changes, and it automatically provisions and scales compute and storage capacity during unpredictable market bursts without manual broker sizing.',
      id: 'Amazon MSK Serverless kompatibel penuh dengan protokol Apache Kafka sehingga kode produser dan konsumer hampir tidak perlu diubah, sekaligus otomatis menyediakan dan menskalakan kapasitas compute dan storage saat lonjakan pasar tanpa mengatur ukuran broker manual.'
    },
    wrong: [
      { en: 'Data Firehose uses its own delivery API rather than the Kafka protocol, requiring producer rewrites and lacking Kafka consumer groups.', id: 'Data Firehose memakai API sendiri bukan protokol Kafka, sehingga produser harus ditulis ulang dan tidak mendukung consumer group Kafka.' },
      { en: 'Kinesis Data Streams scales automatically in On-Demand mode, but it is not Kafka API-compatible and requires rewriting all Kafka clients.', id: 'Kinesis Data Streams On-Demand memang skalabel otomatis, tetapi tidak kompatibel dengan Kafka API sehingga semua klien harus ditulis ulang.' },
      { en: 'MSK Provisioned preserves Kafka compatibility, but fixed broker counts do not automatically scale compute for unpredictable bursts.', id: 'MSK Provisioned memang kompatibel dengan Kafka, tetapi jumlah broker tetap tidak otomatis menambah kapasitas compute saat lonjakan tak terduga.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['reuse existing Kafka producer and consumer code', 'tetap memakai kode produser dan konsumer Kafka yang ada', 'Kompatibilitas protokol Apache Kafka -> Amazon MSK'],
      ['unpredictable market spikes', 'lonjakan pasar tak terduga', 'Kapasitas otomatis tanpa kelola broker -> Amazon MSK Serverless']
    ],
    tip: {
      en: 'Existing Apache Kafka clients + unpredictable bursts without broker sizing -> Amazon MSK Serverless.',
      id: 'Klien Apache Kafka eksisting + lonjakan tak terduga tanpa atur broker -> Amazon MSK Serverless.'
    }
  },
  {
    id: 'dea-d1-05',
    domain: 1,
    task: '1.1',
    source: 'https://docs.aws.amazon.com/managed-flink/latest/java/what-is.html',
    q: {
      en: 'A payment analytics pipeline must compute 5-minute tumbling window revenue totals and join two live Amazon Kinesis Data Streams in real time while preserving intermediate state safely across failures. Which AWS service should a data engineer use?',
      id: 'Sebuah pipeline analitik pembayaran harus menghitung total pendapatan per jendela waktu 5 menit (tumbling window) dan menggabungkan dua stream Amazon Kinesis Data Streams secara real-time sambil menjaga state sementara dengan aman saat gangguan. Layanan AWS mana yang harus dipakai data engineer?'
    },
    options: [
      { en: 'Amazon Managed Service for Apache Flink', id: 'Amazon Managed Service for Apache Flink' },
      { en: 'Amazon Data Firehose with Lambda transformation', id: 'Amazon Data Firehose dengan transformasi Lambda' },
      { en: 'Amazon Athena with federated SQL queries', id: 'Amazon Athena dengan federated SQL queries' },
      { en: 'AWS Lambda event source mapping with batching', id: 'AWS Lambda event source mapping dengan batching' }
    ],
    answer: 0,
    why: {
      en: 'Amazon Managed Service for Apache Flink (formerly Amazon Kinesis Data Analytics for Apache Flink; note that Kinesis Data Analytics for SQL has been shut down) is purpose-built for stateful real-time stream processing, supporting tumbling/sliding windows, stream-to-stream joins, and durable checkpoints/snapshots.',
      id: 'Amazon Managed Service for Apache Flink (dulu Kinesis Data Analytics for Apache Flink; versi SQL sudah ditutup) dirancang khusus untuk pemrosesan streaming stateful real-time termasuk tumbling/sliding window, stream-to-stream join, serta checkpoint dan snapshot yang tahan gangguan.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'Data Firehose with Lambda executes stateless per-record transformations and cannot maintain stateful joins across two live streams.', id: 'Data Firehose dengan Lambda bersifat stateless per record dan tidak bisa menjaga state join lintas dua stream aktif.' },
      { en: 'Amazon Athena runs batch and ad-hoc SQL queries over stored or federated data rather than continuous stateful streaming joins.', id: 'Amazon Athena menjalankan query SQL batch/ad-hoc pada data tersimpan atau federated, bukan pemrosesan stream stateful kontinu.' },
      { en: 'Lambda event source mapping processes each stream independently and does not provide native durable stateful joins across two streams.', id: 'Event source mapping Lambda memproses tiap stream secara terpisah dan tidak menyediakan join stateful persisten bawaan lintas dua stream.' }
    ],
    keywords: [
      ['5-minute tumbling window', 'jendela waktu 5 menit (tumbling window)', 'Agregasi berjendela stateful -> Managed Service for Apache Flink'],
      ['join two live Amazon Kinesis Data Streams', 'menggabungkan dua stream Amazon Kinesis Data Streams', 'Stream-to-stream join dengan checkpointing -> Apache Flink']
    ],
    tip: {
      en: 'Stateful real-time streaming (windowing, stream-to-stream joins, checkpoints) -> Amazon Managed Service for Apache Flink.',
      id: 'Streaming stateful real-time (windowing, stream join, checkpoint) -> Amazon Managed Service for Apache Flink.'
    }
  },
  {
    id: 'dea-d1-06',
    domain: 1,
    task: '1.1',
    source: 'https://docs.aws.amazon.com/lambda/latest/dg/with-kinesis.html',
    q: {
      en: 'An AWS Lambda function consumes batches of 200 records from Amazon Kinesis Data Streams. Occasionally, a single malformed JSON record causes the entire batch to fail and blocks shard progress until the record expires. How should a data engineer isolate failing records with the LEAST custom code?',
      id: 'Sebuah fungsi AWS Lambda memproses batch berisi 200 record dari Amazon Kinesis Data Streams. Kadang satu record JSON rusak membuat seluruh batch gagal dan menghentikan progres shard sampai record kedaluwarsa. Bagaimana data engineer mengisolasi record gagal dengan kode kustom PALING sedikit?'
    },
    options: [
      { en: 'Increase Lambda memory to 10,240 MB and raise the function timeout to 30 minutes for slow retries.', id: 'Naikkan memori Lambda menjadi 10.240 MB lalu tingkatkan timeout fungsi ke 30 menit untuk retry lambat.' },
      { en: 'Enable Bisect Batch on Function Error, set Maximum Retry Attempts, and add an On-Failure Destination.', id: 'Aktifkan Bisect Batch on Function Error, atur Maximum Retry Attempts, lalu pasang On-Failure Destination.' },
      { en: 'Attach an asynchronous Lambda Dead-Letter Queue directly to the function and disable batch windowing.', id: 'Pasang Dead-Letter Queue asinkron Lambda langsung pada fungsi lalu matikan batch windowing.' },
      { en: 'Shorten the Kinesis stream retention period to 1 hour and increase the event source Batch Size.', id: 'Perpendek masa retensi stream Kinesis menjadi 1 jam lalu naikkan Batch Size event source.' }
    ],
    answer: 1,
    why: {
      en: 'The Kinesis event source mapping natively supports Bisect Batch on Function Error (splitting failing batches in half until the poison-pill record is isolated), Maximum Retry Attempts to stop infinite blocking, and an On-Failure Destination (SQS, SNS, or S3) to store metadata of discarded records for later inspection.',
      id: 'Event source mapping Kinesis mendukung secara native Bisect Batch on Function Error (membelah batch gagal jadi dua hingga record rusak terisolasi), Maximum Retry Attempts agar shard tidak tertahan terus-menerus, dan On-Failure Destination (SQS, SNS, atau S3) untuk menyimpan metadata record gagal.'
    },
    wrong: [
      { en: 'More memory or a 30-minute timeout does not fix a malformed JSON payload and wastes compute retrying the same failure.', id: 'Menambah memori atau timeout 30 menit tidak memperbaiki payload JSON rusak dan membuang biaya retry.' },
      { en: '', id: '' },
      { en: 'Function-level asynchronous Dead-Letter Queues apply to async invocations, not synchronous Kinesis event source mapping polls.', id: 'Dead-Letter Queue level fungsi hanya berlaku untuk invokasi asinkron, bukan polling event source mapping Kinesis.' },
      { en: 'Kinesis minimum retention is 24 hours (cannot be set to 1 hour), and larger batches delay isolation even more.', id: 'Retensi minimum Kinesis adalah 24 jam (tidak bisa 1 jam), dan batch lebih besar justru memperburuk blokir shard.' }
    ],
    keywords: [
      ['single malformed JSON record causes the entire batch to fail', 'satu record JSON rusak membuat seluruh batch gagal', 'Poison pill di Kinesis -> Lambda: Bisect Batch on Function Error'],
      ['isolate failing records', 'mengisolasi record gagal', 'Atur Maximum Retry Attempts + On-Failure Destination di ESM']
    ],
    tip: {
      en: 'Lambda + Kinesis poison pill -> Bisect Batch on Function Error + Maximum Retry Attempts + On-Failure Destination on the ESM.',
      id: 'Record rusak di Lambda + Kinesis -> Bisect Batch on Function Error + Maximum Retry Attempts + On-Failure Destination pada ESM.'
    }
  },
  {
    id: 'dea-d1-07',
    domain: 1,
    task: '1.1',
    source: 'https://docs.aws.amazon.com/appflow/latest/userguide/what-is-appflow.html',
    q: {
      en: 'A marketing team needs to ingest customer accounts and campaign records hourly from Salesforce and ServiceNow into an Amazon S3 data lake with field mapping, masking, and row filtering using a no-code managed AWS service. Which service should they choose?',
      id: 'Tim marketing perlu menarik data akun pelanggan dan kampanye setiap jam dari Salesforce dan ServiceNow ke data lake Amazon S3 lengkap dengan pemetaan kolom, masking, dan filter baris memakai layanan AWS terkelola tanpa kode. Layanan mana yang harus dipilih?'
    },
    options: [
      { en: 'AWS Database Migration Service (AWS DMS)', id: 'AWS Database Migration Service (AWS DMS)' },
      { en: 'AWS DataSync', id: 'AWS DataSync' },
      { en: 'Amazon AppFlow', id: 'Amazon AppFlow' },
      { en: 'AWS Transfer Family', id: 'AWS Transfer Family' }
    ],
    answer: 2,
    why: {
      en: 'Amazon AppFlow is a fully managed, no-code integration service connecting SaaS applications such as Salesforce and ServiceNow directly to Amazon S3 and Amazon Redshift on schedules or events, with built-in field mapping, filtering, validation, and masking.',
      id: 'Amazon AppFlow adalah layanan integrasi terkelola tanpa kode yang menghubungkan aplikasi SaaS seperti Salesforce dan ServiceNow langsung ke Amazon S3 atau Amazon Redshift secara terjadwal maupun event-driven, lengkap dengan mapping kolom, filter, validasi, dan masking.'
    },
    wrong: [
      { en: 'AWS DMS migrates and replicates relational or NoSQL databases, not SaaS application APIs like Salesforce and ServiceNow.', id: 'AWS DMS ditujukan untuk migrasi dan replikasi database, bukan API aplikasi SaaS seperti Salesforce dan ServiceNow.' },
      { en: 'AWS DataSync transfers files and objects between storage systems (NFS, SMB, HDFS, S3), not SaaS application records.', id: 'AWS DataSync memindahkan file antar sistem penyimpanan (NFS, SMB, HDFS, S3), bukan menarik record dari SaaS.' },
      { en: '', id: '' },
      { en: 'AWS Transfer Family provides managed SFTP, FTPS, FTP, and AS2 endpoints for file exchange rather than SaaS API connectors.', id: 'AWS Transfer Family menyediakan endpoint transfer file SFTP/FTPS/FTP/AS2, bukan konektor API SaaS.' }
    ],
    keywords: [
      ['Salesforce and ServiceNow', 'Salesforce dan ServiceNow', 'Integrasi data dari aplikasi SaaS -> Amazon AppFlow'],
      ['no-code managed AWS service', 'layanan AWS terkelola tanpa kode', 'AppFlow punya mapping, filter, dan masking bawaan']
    ],
    tip: {
      en: 'No-code scheduled or event-driven ingestion from SaaS (Salesforce, ServiceNow, Zendesk, SAP) -> Amazon AppFlow.',
      id: 'Ingest tanpa kode dari aplikasi SaaS (Salesforce, ServiceNow, Zendesk, SAP) -> Amazon AppFlow.'
    }
  },
  {
    id: 'dea-d1-08',
    domain: 1,
    task: '1.1',
    source: 'https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Task.CDC.html',
    q: {
      en: 'An order management system runs on Amazon RDS for PostgreSQL 16 and must continuously replicate inserts, updates, and hard deletes to an Amazon S3 data lake in near real time with minimal load on the primary production database. Which approach is MOST appropriate?',
      id: 'Sistem manajemen pesanan berjalan di Amazon RDS for PostgreSQL 16 dan harus terus mereplikasi insert, update, dan hard delete ke data lake Amazon S3 secara near real-time dengan beban minimal pada database produksi utama. Pendekatan mana yang PALING tepat?'
    },
    options: [
      { en: 'Schedule an AWS Glue Spark job every 5 minutes to query updated rows via JDBC from the primary.', id: 'Jadwalkan job AWS Glue Spark tiap 5 menit untuk men-query baris terbaru via JDBC dari database utama.' },
      { en: 'Export automated RDS snapshots to Amazon S3 every hour using AWS Lambda and Step Functions.', id: 'Ekspor snapshot RDS otomatis ke Amazon S3 setiap jam memakai AWS Lambda dan Step Functions.' },
      { en: 'Use Amazon AppFlow with a scheduled connector pulling PostgreSQL tables directly into S3.', id: 'Gunakan Amazon AppFlow dengan konektor terjadwal yang menarik tabel PostgreSQL langsung ke S3.' },
      { en: 'Use AWS DMS ongoing replication with CDC from a PostgreSQL Read Replica targeting Amazon S3.', id: 'Gunakan AWS DMS ongoing replication dengan CDC dari Read Replica PostgreSQL ke target Amazon S3.' }
    ],
    answer: 3,
    why: {
      en: 'AWS DMS Change Data Capture (CDC) reads PostgreSQL logical replication transaction logs continuously to capture inserts, updates, and hard deletes in near real time and writes them to Amazon S3 (including Parquet format). Reading from a Read Replica, which PostgreSQL supports for logical replication from version 16, keeps replication load off the primary OLTP instance.',
      id: 'AWS DMS Change Data Capture (CDC) membaca log transaksi logical replication PostgreSQL secara berkelanjutan untuk menangkap insert, update, dan hard delete secara near real-time ke Amazon S3 (bisa langsung Parquet). Membaca dari Read Replica (didukung untuk logical replication mulai PostgreSQL 16) menjaga database produksi utama tetap ringan.'
    },
    wrong: [
      { en: 'Polling via JDBC timestamp queries misses hard deletes and puts recurring read load on the primary database.', id: 'Polling JDBC berdasarkan timestamp tidak menangkap hard delete dan menambah beban baca berulang pada database utama.' },
      { en: 'RDS snapshot exports to S3 are batch full-copy operations that take significant time and cannot deliver near real-time CDC.', id: 'Ekspor snapshot RDS ke S3 adalah salinan penuh secara batch yang lambat dan tidak memberi CDC near real-time.' },
      { en: 'Amazon AppFlow integrates SaaS applications rather than streaming database transaction-log CDC from RDS for PostgreSQL.', id: 'Amazon AppFlow ditujukan untuk aplikasi SaaS, bukan menangkap CDC log transaksi dari RDS for PostgreSQL.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['continuously replicate inserts, updates, and hard deletes', 'terus mereplikasi insert, update, dan hard delete', 'Menangkap CDC termasuk delete -> AWS DMS ongoing replication'],
      ['minimal load on the primary production database', 'beban minimal pada database produksi utama', 'Baca CDC dari PostgreSQL Read Replica']
    ],
    tip: {
      en: 'Near real-time DB inserts, updates, and deletes to S3 with low primary impact -> AWS DMS CDC from a Read Replica.',
      id: 'Replikasi near real-time insert, update, dan delete DB ke S3 dengan dampak minimal -> AWS DMS CDC dari Read Replica.'
    }
  },
  {
    id: 'dea-d1-09',
    domain: 1,
    task: '1.1',
    source: 'https://docs.aws.amazon.com/lambda/latest/dg/configuration-vpc.html',
    q: {
      en: 'A daily ingestion job runs in AWS Lambda inside an Amazon VPC and fetches partner records from an external vendor REST API that strictly enforces an IP address allowlist. How should the data engineer provide a fixed outbound IP address for the vendor allowlist?',
      id: 'Sebuah job ingest harian berjalan di AWS Lambda di dalam Amazon VPC dan mengambil data mitra dari REST API vendor eksternal yang mewajibkan IP address allowlist ketat. Bagaimana data engineer menyediakan alamat IP keluar tetap untuk didaftarkan di allowlist vendor?'
    },
    options: [
      { en: 'Run Lambda in private subnets routing egress through a NAT Gateway with a static Elastic IP.', id: 'Jalankan Lambda di private subnet yang mengarahkan trafik keluar lewat NAT Gateway dengan Elastic IP statis.' },
      { en: 'Deploy Lambda in public subnets with an Internet Gateway route and assign an Elastic IP to the ENI.', id: 'Deploy Lambda di public subnet dengan rute Internet Gateway lalu tempelkan Elastic IP pada ENI.' },
      { en: 'Create an Interface VPC Endpoint for the vendor API domain and register the endpoint private IPs.', id: 'Buat Interface VPC Endpoint untuk domain API vendor lalu daftarkan IP privat endpoint tersebut.' },
      { en: 'Attach a Gateway VPC Endpoint to the Lambda subnet route table and share its managed prefix list.', id: 'Pasang Gateway VPC Endpoint pada route table subnet Lambda lalu bagikan managed prefix list-nya.' }
    ],
    answer: 0,
    why: {
      en: 'VPC-connected Lambda functions never receive public IP addresses even in public subnets. Placing the function in private subnets whose route table sends internet-bound traffic to a NAT Gateway associated with an Elastic IP provides a stable public source IP for the vendor allowlist.',
      id: 'Fungsi Lambda di dalam VPC tidak pernah mendapat IP publik walau ditaruh di public subnet. Menempatkan Lambda di private subnet yang rute keluarnya mengarah ke NAT Gateway ber-Elastic IP menghasilkan IP publik sumber yang tetap untuk allowlist vendor.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'Lambda-managed ENIs do not receive public IP addresses and cannot have Elastic IPs attached directly, so public-subnet Lambda loses internet access.', id: 'ENI yang dikelola Lambda tidak mendapat IP publik dan tidak bisa ditempeli Elastic IP langsung, sehingga Lambda di public subnet gagal mengakses internet.' },
      { en: 'Interface VPC Endpoints connect privately to AWS services or PrivateLink services inside AWS, not an external internet REST API requiring a public IP allowlist.', id: 'Interface VPC Endpoint untuk koneksi privat ke layanan AWS atau PrivateLink, bukan REST API publik eksternal yang butuh allowlist IP publik.' },
      { en: 'Gateway VPC Endpoints only support Amazon S3 and Amazon DynamoDB, not external vendor REST APIs.', id: 'Gateway VPC Endpoint hanya mendukung Amazon S3 dan Amazon DynamoDB, bukan REST API vendor eksternal.' }
    ],
    keywords: [
      ['strictly enforces an IP address allowlist', 'mewajibkan IP address allowlist ketat', 'Butuh IP keluar publik statis -> NAT Gateway dengan Elastic IP'],
      ['AWS Lambda inside an Amazon VPC', 'AWS Lambda di dalam Amazon VPC', 'Taruh Lambda di private subnet -> rute ke NAT Gateway']
    ],
    tip: {
      en: 'Static outbound IP allowlist for VPC-connected Lambda or Glue -> Private subnet + NAT Gateway with Elastic IP.',
      id: 'IP keluar statis untuk allowlist dari Lambda atau Glue di VPC -> Private subnet + NAT Gateway dengan Elastic IP.'
    }
  },
  {
    id: 'dea-d1-10',
    domain: 1,
    task: '1.1',
    source: 'https://docs.aws.amazon.com/streams/latest/dev/kinesis-extended-retention.html',
    q: {
      en: 'A bug in a downstream consumer corrupted curated tables over the past 4 days. The ingestion layer uses Amazon Kinesis Data Streams. Which stream configuration ensures the team can replay the exact original events from the past 4 days without asking upstream producers to resend data?',
      id: 'Sebuah bug di konsumer hilir merusak tabel olahan selama 4 hari terakhir. Lapisan ingest memakai Amazon Kinesis Data Streams. Konfigurasi stream mana yang memastikan tim bisa memutar ulang event asli dari 4 hari terakhir tanpa meminta produser hulu mengirim ulang data?'
    },
    options: [
      { en: 'Enable Enhanced Fan-Out on the stream so registered consumers retain a 30-day event archive.', id: 'Aktifkan Enhanced Fan-Out pada stream agar konsumer terdaftar menyimpan arsip event selama 30 hari.' },
      { en: 'Extend the stream data retention period beyond 4 days so consumers can read from an earlier timestamp.', id: 'Perpanjang masa retensi data stream melampaui 4 hari agar konsumer bisa membaca dari timestamp sebelumnya.' },
      { en: 'Switch the stream to On-Demand capacity mode so Kinesis stores all historical shard records indefinitely.', id: 'Ubah stream ke mode kapasitas On-Demand agar Kinesis menyimpan semua record shard historis tanpa batas.' },
      { en: 'Increase the provisioned shard count so older sequence numbers remain accessible across multiple days.', id: 'Tambah jumlah shard provisioned agar sequence number lama tetap dapat diakses selama beberapa hari.' }
    ],
    answer: 1,
    why: {
      en: 'Kinesis Data Streams defaults to 24 hours of retention, which can be extended up to 365 days (8,760 hours). Setting retention to at least 5 days (beyond the 4-day window) preserves original records so consumers can replay from an AT_TIMESTAMP or AT_SEQUENCE_NUMBER shard iterator.',
      id: 'Retensi default Kinesis Data Streams hanya 24 jam, dan bisa diperpanjang hingga 365 hari (8.760 jam). Mengatur retensi melampaui 4 hari menjaga record asli tetap tersimpan sehingga konsumer bisa melakukan replay dari shard iterator AT_TIMESTAMP atau AT_SEQUENCE_NUMBER.'
    },
    wrong: [
      { en: 'Enhanced Fan-Out provides dedicated read throughput per consumer, not extended multi-day record retention.', id: 'Enhanced Fan-Out hanya menyediakan throughput baca khusus per konsumer, bukan memperpanjang retensi data.' },
      { en: '', id: '' },
      { en: 'On-Demand mode automates shard scaling, but its default retention is still 24 hours unless explicitly extended.', id: 'Mode On-Demand hanya mengotomatisasi skala shard; retensi default-nya tetap 24 jam kecuali diperpanjang.' },
      { en: 'Adding more shards increases write/read throughput, not how many days Kinesis keeps records before expiring them.', id: 'Menambah shard menaikkan kapasitas tulis/baca, bukan memperpanjang berapa hari Kinesis menyimpan record.' }
    ],
    keywords: [
      ['replay the exact original events from the past 4 days', 'memutar ulang event asli dari 4 hari terakhir', 'Default retensi Kinesis 24 jam -> perpanjang masa retensi (maks 365 hari)'],
      ['without asking upstream producers to resend data', 'tanpa meminta produser hulu mengirim ulang data', 'Replay dari timestamp atau sequence number lama']
    ],
    tip: {
      en: 'Kinesis Data Streams replayability past 24 hours -> extend data retention period (up to 365 days).',
      id: 'Replay Kinesis Data Streams lebih dari 24 jam -> perpanjang data retention period (hingga 365 hari).'
    }
  },
  {
    id: 'dea-d1-11',
    domain: 1,
    task: '1.1',
    source: 'https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Streams.Lambda.html',
    q: {
      en: 'An operations team updates product catalog items in an Amazon DynamoDB table and wants every create, update, and delete to refresh an Amazon OpenSearch Service search index in near real time with the LEAST operational overhead. Which architecture meets these requirements?',
      id: 'Tim operasional memperbarui item katalog produk di tabel Amazon DynamoDB dan ingin setiap operasi tambah, ubah, dan hapus langsung menyegarkan indeks pencarian di Amazon OpenSearch Service secara near real-time dengan beban operasional PALING kecil. Arsitektur mana yang memenuhi syarat ini?'
    },
    options: [
      { en: 'Schedule an AWS Glue crawler and Spark job every hour to sync DynamoDB items to OpenSearch.', id: 'Jadwalkan AWS Glue crawler dan job Spark setiap jam untuk menyinkronkan item DynamoDB ke OpenSearch.' },
      { en: 'Export the DynamoDB table to Amazon S3 periodically and run an EMR job to reload OpenSearch.', id: 'Ekspor tabel DynamoDB ke Amazon S3 secara berkala lalu jalankan job EMR untuk memuat ulang OpenSearch.' },
      { en: 'Enable Amazon DynamoDB Streams and use AWS Lambda to index each item change into OpenSearch.', id: 'Aktifkan Amazon DynamoDB Streams lalu gunakan AWS Lambda untuk mengindeks setiap perubahan item ke OpenSearch.' },
      { en: 'Configure DynamoDB Time to Live and forward expired change records directly into OpenSearch.', id: 'Konfigurasikan DynamoDB Time to Live lalu teruskan record perubahan kedaluwarsa langsung ke OpenSearch.' }
    ],
    answer: 2,
    why: {
      en: 'Amazon DynamoDB Streams captures item-level inserts, updates, and deletes in near real time with 24-hour retention. Connecting an AWS Lambda event source mapping (or a zero-ETL Amazon OpenSearch Ingestion pipeline) propagates changes to OpenSearch serverlessly with minimal overhead.',
      id: 'Amazon DynamoDB Streams menangkap setiap insert, update, dan delete level item secara near real-time (retensi 24 jam). Menghubungkannya ke AWS Lambda (atau pipeline zero-ETL OpenSearch Ingestion) menyinkronkan indeks OpenSearch secara serverless dengan beban minimal.'
    },
    wrong: [
      { en: 'Hourly batch Glue runs introduce up to an hour of lag, scan the table repeatedly, and do not capture near real-time deletes cleanly.', id: 'Job batch Glue per jam menimbulkan jeda hingga satu jam, membebani baca tabel, dan tidak menangkap delete secara near real-time.' },
      { en: 'Exporting full tables to S3 and running EMR clusters is batch-oriented, slow, and adds heavy cluster operations.', id: 'Ekspor penuh ke S3 ditambah EMR bersifat batch lambat dan menambah beban pengelolaan cluster yang besar.' },
      { en: '', id: '' },
      { en: 'DynamoDB TTL only deletes expired items on a best-effort basis; it does not stream normal catalog creates and updates.', id: 'DynamoDB TTL hanya menghapus item kedaluwarsa secara best-effort, bukan mengalirkan perubahan katalog normal.' }
    ],
    keywords: [
      ['every create, update, and delete', 'setiap operasi tambah, ubah, dan hapus', 'CDC level item DynamoDB -> DynamoDB Streams'],
      ['refresh an Amazon OpenSearch Service search index in near real time', 'menyegarkan indeks pencarian di Amazon OpenSearch Service secara near real-time', 'DynamoDB Streams + Lambda / OpenSearch Ingestion']
    ],
    tip: {
      en: 'Near real-time DynamoDB item changes to OpenSearch -> DynamoDB Streams + Lambda (or OpenSearch Ingestion zero-ETL).',
      id: 'Perubahan item DynamoDB near real-time ke OpenSearch -> DynamoDB Streams + Lambda (atau OpenSearch Ingestion).'
    }
  },
  {
    id: 'dea-d1-12',
    domain: 1,
    task: '1.1',
    source: 'https://docs.aws.amazon.com/redshift/latest/dg/materialized-view-streaming-ingestion.html',
    q: {
      en: 'A company wants to land live JSON clickstream events from Amazon Kinesis Data Streams into Amazon Redshift with sub-minute latency, without staging files in Amazon S3 or maintaining external ETL jobs. Which Redshift capability should the data engineer configure?',
      id: 'Sebuah perusahaan ingin memasukkan event clickstream JSON langsung dari Amazon Kinesis Data Streams ke Amazon Redshift dengan latensi di bawah satu menit, tanpa staging file di Amazon S3 atau merawat job ETL eksternal. Fitur Redshift mana yang harus dikonfigurasi data engineer?'
    },
    options: [
      { en: 'Redshift COPY commands executed from a scheduled Lambda function polling the Kinesis shards.', id: 'Perintah Redshift COPY yang dijalankan dari fungsi Lambda terjadwal yang mem-polling shard Kinesis.' },
      { en: 'Redshift Spectrum external tables querying the Kinesis Data Streams endpoint directly via Glue.', id: 'Tabel eksternal Redshift Spectrum yang men-query endpoint Kinesis Data Streams langsung via Glue.' },
      { en: 'Amazon Data Firehose buffering stream records to Amazon S3 before issuing Redshift COPY loads.', id: 'Amazon Data Firehose yang menampung record stream ke Amazon S3 sebelum menjalankan Redshift COPY.' },
      { en: 'Redshift Streaming Ingestion with an external schema and an auto-refreshing materialized view.', id: 'Redshift Streaming Ingestion dengan external schema dan materialized view yang auto-refresh.' }
    ],
    answer: 3,
    why: {
      en: 'Amazon Redshift Streaming Ingestion natively pulls events directly from Amazon Kinesis Data Streams or Amazon MSK into an auto-refreshing materialized view via an external schema, achieving seconds-level latency with zero S3 staging or external ETL pipelines.',
      id: 'Amazon Redshift Streaming Ingestion menarik event langsung secara native dari Amazon Kinesis Data Streams atau Amazon MSK ke materialized view yang auto-refresh melalui external schema, menghasilkan latensi hitungan detik tanpa staging S3 atau pipeline ETL eksternal.'
    },
    wrong: [
      { en: 'Redshift COPY loads files from S3, DynamoDB, or EMR rather than polling Kinesis shards directly, and Lambda polling adds custom code.', id: 'Redshift COPY memuat file dari S3, DynamoDB, atau EMR bukan polling shard Kinesis langsung, serta menambah kode Lambda.' },
      { en: 'Redshift Spectrum queries files stored in Amazon S3; it cannot query live Kinesis Data Streams endpoints.', id: 'Redshift Spectrum hanya men-query file di Amazon S3 dan tidak dapat men-query stream Kinesis secara langsung.' },
      { en: 'Data Firehose to Redshift stages buffered files in an intermediate Amazon S3 bucket before running COPY, violating the no-S3-staging constraint.', id: 'Data Firehose ke Redshift wajib menyimpan file sementara di bucket Amazon S3 sebelum COPY, melanggar syarat tanpa staging S3.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['live JSON clickstream events from Amazon Kinesis Data Streams into Amazon Redshift', 'event clickstream JSON langsung dari Amazon Kinesis Data Streams ke Amazon Redshift', 'Ingest langsung Kinesis/MSK ke Redshift -> Redshift Streaming Ingestion'],
      ['without staging files in Amazon S3', 'tanpa staging file di Amazon S3', 'External schema + auto-refresh materialized view']
    ],
    tip: {
      en: 'Direct low-latency Kinesis/MSK -> Redshift without S3 staging -> Redshift Streaming Ingestion (external schema + materialized view).',
      id: 'Langsung Kinesis/MSK -> Redshift latensi rendah tanpa staging S3 -> Redshift Streaming Ingestion.'
    }
  },
  {
    id: 'dea-d1-13',
    domain: 1,
    task: '1.1',
    source: 'https://docs.aws.amazon.com/lambda/latest/dg/with-kinesis.html',
    q: {
      en: 'An AWS Lambda function reading from a 10-shard Amazon Kinesis Data Streams stream shows rising IteratorAge during traffic peaks. Each shard has thousands of distinct partition keys, invocations take 4 seconds per batch, and memory usage is low. How can the data engineer raise processing throughput without adding more shards?',
      id: 'Sebuah fungsi AWS Lambda yang membaca dari Amazon Kinesis Data Streams 10 shard menunjukkan kenaikan IteratorAge saat puncak trafik. Tiap shard punya ribuan partition key berbeda, tiap invokasi butuh 4 detik per batch, dan pemakaian memori rendah. Bagaimana data engineer menaikkan throughput pemrosesan tanpa menambah shard?'
    },
    options: [
      { en: 'Raise the Parallelization Factor and tune Batch Size on the Lambda event source mapping.', id: 'Naikkan Parallelization Factor dan sesuaikan Batch Size pada event source mapping Lambda.' },
      { en: 'Attach the Lambda function to private VPC subnets with a high-throughput NAT Gateway.', id: 'Hubungkan fungsi Lambda ke private subnet VPC dengan NAT Gateway ber-throughput tinggi.' },
      { en: 'Reduce the Lambda Maximum Batching Window to zero and lower function memory to 256 MB.', id: 'Turunkan Maximum Batching Window Lambda ke nol lalu kecilkan memori fungsi menjadi 256 MB.' },
      { en: 'Switch the event source mapping starting position from LATEST to TRIM_HORIZON on the function.', id: 'Ubah posisi awal event source mapping dari LATEST menjadi TRIM_HORIZON pada fungsi.' }
    ],
    answer: 0,
    why: {
      en: 'By default, Lambda processes 1 batch per Kinesis shard at a time. Raising the Parallelization Factor (from 1 up to 10 concurrent batches per shard) multiplies concurrent invocations per shard while preserving strict ordering per partition key, reducing IteratorAge without resharding.',
      id: 'Secara default, Lambda hanya memproses 1 batch per shard Kinesis dalam satu waktu. Menaikkan Parallelization Factor (dari 1 hingga 10 batch paralel per shard) melipatgandakan eksekusi serentak per shard sambil tetap menjaga urutan per partition key, menurunkan IteratorAge tanpa menambah shard.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'Attaching Lambda to a VPC adds networking hops and does not raise per-shard Lambda concurrency.', id: 'Menempatkan Lambda di VPC tidak menambah konkurensi pemrosesan per shard Kinesis.' },
      { en: 'Lowering memory reduces CPU allocation and slows each 4-second batch further, worsening IteratorAge.', id: 'Mengecilkan memori mengurangi jatah CPU sehingga tiap batch makin lambat dan IteratorAge makin naik.' },
      { en: 'TRIM_HORIZON starts reading from the oldest available record in the stream; it does not increase concurrent shard throughput.', id: 'TRIM_HORIZON hanya mengubah titik awal baca ke record tertua di stream, bukan menaikkan throughput paralel per shard.' }
    ],
    keywords: [
      ['rising IteratorAge during traffic peaks', 'kenaikan IteratorAge saat puncak trafik', 'Konsumsi Lambda tertinggal di shard Kinesis -> naikkan Parallelization Factor'],
      ['without adding more shards', 'tanpa menambah shard', 'Parallelization Factor hingga 10 batch paralel per shard']
    ],
    tip: {
      en: 'Reduce Lambda IteratorAge on Kinesis without adding shards -> increase Parallelization Factor (1 to 10 per shard).',
      id: 'Turunkan IteratorAge Lambda di Kinesis tanpa tambah shard -> naikkan Parallelization Factor (1 sampai 10 per shard).'
    }
  },
  {
    id: 'dea-d1-14',
    domain: 1,
    task: '1.1',
    source: 'https://docs.aws.amazon.com/AmazonS3/latest/userguide/EventNotifications.html',
    q: {
      en: 'A retail company receives thousands of small order CSV files every hour into an Amazon S3 bucket. Whenever a new CSV lands under a specific folder path, a serverless pipeline must start validating and routing the file immediately without polling S3. Which mechanism should be configured?',
      id: 'Sebuah perusahaan ritel menerima ribuan file CSV pesanan kecil tiap jam ke bucket Amazon S3. Setiap kali file CSV baru masuk di jalur folder tertentu, pipeline serverless harus langsung memvalidasi dan merutekan file tersebut tanpa polling S3. Mekanisme mana yang harus dikonfigurasi?'
    },
    options: [
      { en: 'Run an AWS Glue Crawler on a 5-minute schedule to detect newly arrived CSV files in the bucket.', id: 'Jalankan AWS Glue Crawler dengan jadwal 5 menit untuk mendeteksi file CSV baru di bucket.' },
      { en: 'Enable Amazon S3 Event Notifications filtered by prefix and suffix targeting EventBridge, SQS, or Lambda.', id: 'Aktifkan Amazon S3 Event Notifications berfilter prefix dan suffix yang mengarah ke EventBridge, SQS, atau Lambda.' },
      { en: 'Trigger an EventBridge Scheduler rule every minute calling Lambda to list new S3 objects.', id: 'Picu aturan EventBridge Scheduler setiap menit yang memanggil Lambda untuk mendaftar objek S3 baru.' },
      { en: 'Enable daily Amazon S3 Inventory reports and process the manifest file with Amazon Athena.', id: 'Aktifkan laporan Amazon S3 Inventory harian lalu proses file manifesnya memakai Amazon Athena.' }
    ],
    answer: 1,
    why: {
      en: 'Amazon S3 Event Notifications react immediately to s3:ObjectCreated events with prefix and suffix filtering, invoking AWS Lambda, Amazon SQS, Amazon SNS, or Amazon EventBridge directly with zero polling overhead.',
      id: 'Amazon S3 Event Notifications langsung bereaksi saat event s3:ObjectCreated terjadi dengan filter prefix dan suffix, memicu AWS Lambda, Amazon SQS, Amazon SNS, atau Amazon EventBridge secara instan tanpa polling.'
    },
    wrong: [
      { en: 'A 5-minute scheduled Glue Crawler polls S3 periodically, adds delay, and incurs recurring DPU costs.', id: 'Glue Crawler terjadwal tiap 5 menit tetap melakukan polling berkala, menimbulkan jeda, dan menambah biaya DPU.' },
      { en: '', id: '' },
      { en: 'Calling ListObjects every minute from Lambda is polling S3, adding latency and unnecessary S3 LIST request charges.', id: 'Memanggil ListObjects tiap menit dari Lambda tetap merupakan polling S3, menambah latensi dan biaya request LIST.' },
      { en: 'S3 Inventory generates batch manifests daily or weekly and cannot trigger immediate per-file validation.', id: 'S3 Inventory hanya membuat manifes harian atau mingguan, tidak bisa memicu validasi instan per file.' }
    ],
    keywords: [
      ['start validating and routing the file immediately', 'langsung memvalidasi dan merutekan file tersebut', 'Pemicu event instan di S3 -> S3 Event Notifications'],
      ['without polling S3', 'tanpa polling S3', 'Filter prefix/suffix ke Lambda, SQS, atau EventBridge']
    ],
    tip: {
      en: 'Immediate serverless trigger on new S3 files without polling -> S3 Event Notifications (with prefix/suffix filter or EventBridge).',
      id: 'Pemicu serverless instan untuk file baru di S3 tanpa polling -> S3 Event Notifications (atau lewat EventBridge).'
    }
  },
  {
    id: 'dea-d1-15',
    domain: 1,
    task: '1.2',
    source: 'https://docs.aws.amazon.com/glue/latest/dg/add-job.html',
    q: {
      en: 'A data engineering team runs a nightly non-urgent AWS Glue Spark ETL job that processes 800 GB of raw logs into Apache Parquet using G.1X workers. The job has flexible completion windows and uneven stage workloads. How can the team lower Glue ETL costs with the LEAST effort?',
      id: 'Tim data engineering menjalankan job AWS Glue Spark ETL malam hari yang tidak mendesak untuk mengolah 800 GB log mentah menjadi Apache Parquet memakai worker G.1X. Job ini punya jendela waktu selesai yang fleksibel dan beban antar tahap yang tidak merata. Bagaimana tim menekan biaya Glue ETL dengan usaha PALING sedikit?'
    },
    options: [
      { en: 'Migrate the PySpark job to a self-managed Apache Spark cluster on On-Demand EC2 instances.', id: 'Pindahkan job PySpark ke cluster Apache Spark kelola sendiri di instance EC2 On-Demand.' },
      { en: 'Upgrade the Glue workers to G.4X and keep a fixed maximum worker count throughout the run.', id: 'Naikkan tipe worker Glue ke G.4X lalu pertahankan jumlah worker maksimum tetap sepanjang eksekusi.' },
      { en: 'Enable the AWS Glue Flex execution class and turn on AWS Glue Auto Scaling for the job.', id: 'Aktifkan kelas eksekusi AWS Glue Flex dan nyalakan AWS Glue Auto Scaling untuk job tersebut.' },
      { en: 'Rewrite the 800 GB Spark transformation into chained AWS Lambda functions invoked by Step Functions.', id: 'Tulis ulang transformasi Spark 800 GB menjadi rangkaian fungsi AWS Lambda yang dipicu Step Functions.' }
    ],
    answer: 2,
    why: {
      en: 'AWS Glue Flex execution runs time-flexible ETL jobs on spare capacity at significantly lower DPU rates (supported on G.1X and G.2X workers), while Glue Auto Scaling dynamically adds and removes workers across uneven Spark stages so you avoid paying for idle DPUs.',
      id: 'Kelas eksekusi AWS Glue Flex menjalankan job ETL non-mendesak di kapasitas cadangan dengan tarif DPU jauh lebih murah (mendukung worker G.1X dan G.2X), sedangkan Glue Auto Scaling menaik-turunkan worker dinamis mengikuti beban tiap tahap agar tidak membayar DPU menganggur.'
    },
    wrong: [
      { en: 'Managing Spark on On-Demand EC2 adds heavy operational overhead and does not provide the least-effort cost reduction.', id: 'Mengelola Spark sendiri di EC2 On-Demand menambah beban operasional besar, bukan cara paling minim usaha.' },
      { en: 'G.4X workers are not supported with Flex execution, and a fixed worker count wastes DPUs during lighter job stages.', id: 'Worker G.4X tidak didukung di Flex execution, dan jumlah worker tetap memboroskan DPU saat tahap job ringan.' },
      { en: '', id: '' },
      { en: 'Rewriting an 800 GB distributed Spark job into chained Lambda functions requires heavy rework and complex state coordination.', id: 'Menulis ulang job Spark 800 GB menjadi rangkaian Lambda butuh perubahan kode besar dan koordinasi state yang rumit.' }
    ],
    keywords: [
      ['flexible completion windows', 'jendela waktu selesai yang fleksibel', 'Job non-mendesak -> AWS Glue Flex execution (G.1X / G.2X)'],
      ['uneven stage workloads', 'beban antar tahap yang tidak merata', 'Hindari DPU menganggur -> AWS Glue Auto Scaling']
    ],
    tip: {
      en: 'Non-urgent Glue Spark job with variable stages -> Glue Flex execution (G.1X/G.2X) + Glue Auto Scaling.',
      id: 'Job Glue Spark non-mendesak dengan beban berubah-ubah -> Glue Flex execution (G.1X/G.2X) + Glue Auto Scaling.'
    }
  },
  {
    id: 'dea-d1-16',
    domain: 1,
    task: '1.2',
    source: 'https://docs.aws.amazon.com/emr/latest/ManagementGuide/emr-master-core-task-nodes.html',
    q: {
      en: 'An analytics team runs a long-running Apache Spark cluster on Amazon EMR to transform 20 TB of data daily. The cluster relies on HDFS for intermediate shuffle and checkpoint files. Which node purchasing strategy lowers compute costs while protecting HDFS data from interruptions?',
      id: 'Tim analitik menjalankan cluster Apache Spark jangka panjang di Amazon EMR untuk mengolah 20 TB data harian. Cluster ini mengandalkan HDFS untuk file shuffle dan checkpoint sementara. Strategi pembelian node mana yang menekan biaya compute sambil melindungi data HDFS dari interupsi?'
    },
    options: [
      { en: 'Use Spot Instances for primary and core nodes, and On-Demand Instances for task nodes.', id: 'Gunakan Spot Instances untuk primary dan core nodes, lalu On-Demand Instances untuk task nodes.' },
      { en: 'Use Spot Instances across primary, core, and task nodes with EMR Managed Scaling enabled.', id: 'Gunakan Spot Instances di seluruh primary, core, dan task nodes dengan EMR Managed Scaling aktif.' },
      { en: 'Use On-Demand Instances for primary and task nodes, and Spot Instances for core nodes.', id: 'Gunakan On-Demand Instances untuk primary dan task nodes, lalu Spot Instances untuk core nodes.' },
      { en: 'Use On-Demand or Reserved Instances for primary and core nodes, and Spot Instances for task nodes.', id: 'Gunakan On-Demand atau Reserved Instances untuk primary dan core nodes, lalu Spot Instances untuk task nodes.' }
    ],
    answer: 3,
    why: {
      en: 'In Amazon EMR, the primary node coordinates the cluster and core nodes store HDFS data blocks, whereas task nodes perform compute tasks only. Running primary and core nodes on On-Demand or Reserved Instances protects HDFS integrity, while running task nodes on Spot Instances cuts compute cost safely.',
      id: 'Di Amazon EMR, primary node mengoordinasikan cluster dan core nodes menyimpan blok data HDFS, sedangkan task nodes hanya menjalankan tugas komputasi. Menaruh primary dan core nodes di On-Demand atau Reserved Instances melindungi HDFS, sementara task nodes di Spot Instances menghemat biaya komputasi dengan aman.'
    },
    wrong: [
      { en: 'Putting primary and core nodes on Spot risks terminating cluster coordination and losing HDFS data blocks.', id: 'Menaruh primary dan core nodes di Spot berisiko menghentikan kendali cluster dan menghilangkan blok data HDFS.' },
      { en: 'Running core nodes on Spot exposes HDFS blocks to sudden reclamation even when Managed Scaling is enabled.', id: 'Menjalankan core nodes di Spot tetap membuat blok HDFS rawan hilang saat kapasitas ditarik meski Managed Scaling aktif.' },
      { en: 'Core nodes store HDFS data, so placing them on Spot risks HDFS corruption while leaving compute-only task nodes on expensive On-Demand.', id: 'Core nodes menyimpan data HDFS sehingga rawan rusak di Spot, sementara task nodes yang aman di Spot justru dibayar mahal dengan On-Demand.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['relies on HDFS', 'mengandalkan HDFS', 'Core nodes simpan HDFS -> wajib On-Demand atau Reserved'],
      ['lowers compute costs while protecting HDFS data', 'menekan biaya compute sambil melindungi data HDFS', 'Task nodes hanya komputasi -> aman pakai Spot Instances']
    ],
    tip: {
      en: 'EMR node purchasing: Primary & Core (HDFS) -> On-Demand/RI; Task (compute only) -> Spot Instances.',
      id: 'Strategi biaya node EMR: Primary & Core (HDFS) -> On-Demand/RI; Task (komputasi saja) -> Spot Instances.'
    }
  },
  {
    id: 'dea-d1-17',
    domain: 1,
    task: '1.2',
    source: 'https://docs.aws.amazon.com/glue/latest/dg/grouping-input-files.html',
    q: {
      en: 'An AWS Glue Spark ETL job reads 500,000 tiny 20 KB JSON files from Amazon S3 every night. The job frequently fails with Spark driver OutOfMemory errors and takes over an hour because of file listing and task scheduling overhead. What is the BEST fix in AWS Glue?',
      id: 'Sebuah job AWS Glue Spark ETL membaca 500.000 file JSON kecil berukuran 20 KB dari Amazon S3 setiap malam. Job ini sering gagal dengan error Spark driver OutOfMemory dan berjalan lebih dari satu jam akibat overhead daftar file dan penjadwalan task. Apa perbaikan TERBAIK di AWS Glue?'
    },
    options: [
      { en: 'Enable AWS Glue input file grouping on the DynamicFrame and write compacted Parquet output files.', id: 'Aktifkan AWS Glue input file grouping pada DynamicFrame lalu tulis output Parquet yang sudah dikompaksi.' },
      { en: 'Compress each of the 500,000 JSON files individually with Gzip before starting the Glue job.', id: 'Kompres masing-masing dari 500.000 file JSON dengan Gzip sebelum memulai job Glue.' },
      { en: 'Disable AWS Glue Job Bookmarks so Spark recalculates partition splits across the entire bucket.', id: 'Matikan AWS Glue Job Bookmarks agar Spark menghitung ulang pembagian partisi di seluruh bucket.' },
      { en: 'Enable Amazon Athena Partition Projection on the Glue Data Catalog table before running Spark.', id: 'Aktifkan Amazon Athena Partition Projection pada tabel Glue Data Catalog sebelum menjalankan Spark.' }
    ],
    answer: 0,
    why: {
      en: 'The small-files problem floods the Spark driver with task metadata and S3 requests. Enabling AWS Glue file grouping (groupFiles set to inPartition with a suitable groupSize) combines many tiny input files into larger Spark tasks during read, and compacting output into larger Parquet files prevents the problem downstream.',
      id: 'Masalah file kecil (small-files problem) membanjiri memori driver Spark dengan metadata task dan request S3. Mengaktifkan AWS Glue file grouping (groupFiles: inPartition dengan groupSize yang sesuai) menggabungkan banyak file kecil menjadi task besar saat baca, lalu mengompaksi output ke file Parquet besar.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'Compressing each tiny file separately still leaves 500,000 objects, preserving the exact same driver metadata and task scheduling bottleneck.', id: 'Mengompres tiap file secara terpisah tetap menyisakan 500.000 objek sehingga bottleneck metadata driver dan task tidak berubah.' },
      { en: 'Disabling Job Bookmarks causes Glue to re-read historical partitions as well, increasing file counts and worsening driver OOM.', id: 'Mematikan Job Bookmarks membuat Glue membaca ulang partisi lama juga sehingga jumlah file makin banyak dan OOM memburuk.' },
      { en: 'Athena Partition Projection reduces Glue Catalog metadata lookups for Athena queries, not Spark driver OOM caused by 500,000 tiny objects.', id: 'Athena Partition Projection hanya memangkas lookup metadata partisi di Athena, bukan mengatasi OOM driver Spark dari 500.000 file kecil.' }
    ],
    keywords: [
      ['500,000 tiny 20 KB JSON files', '500.000 file JSON kecil berukuran 20 KB', 'Masalah small files -> aktifkan Glue groupFiles + kompaksi Parquet'],
      ['Spark driver OutOfMemory', 'Spark driver OutOfMemory', 'groupFiles: inPartition + groupSize memangkas jumlah task Spark']
    ],
    tip: {
      en: 'Hundreds of thousands of tiny S3 files causing Glue driver OOM -> enable groupFiles (inPartition + groupSize) and compact to Parquet.',
      id: 'Ratusan ribu file kecil bikin driver Glue OOM -> aktifkan groupFiles (inPartition + groupSize) dan kompaksi ke Parquet.'
    }
  },
  {
    id: 'dea-d1-18',
    domain: 1,
    task: '1.2',
    source: 'https://docs.aws.amazon.com/glue/latest/dg/schema-registry.html',
    q: {
      en: 'A streaming platform publishes millions of IoT telemetry records per minute to Amazon MSK. Producers frequently add optional attributes to payloads, and consumers require compact row-based binary serialization with strict schema evolution checks using AWS Glue Schema Registry. Which format fits BEST?',
      id: 'Sebuah platform streaming mengirim jutaan record telemetri IoT per menit ke Amazon MSK. Produser sering menambah atribut opsional pada payload, dan konsumer butuh serialisasi biner berbasis baris yang ringkas dengan pengecekan schema evolution ketat memakai AWS Glue Schema Registry. Format mana yang PALING cocok?'
    },
    options: [
      { en: 'Delimited CSV files', id: 'File CSV berpemisah' },
      { en: 'Apache Avro', id: 'Apache Avro' },
      { en: 'Apache Parquet', id: 'Apache Parquet' },
      { en: 'Apache ORC', id: 'Apache ORC' }
    ],
    answer: 1,
    why: {
      en: 'Apache Avro is a compact, splittable, row-based binary format with first-class support in AWS Glue Schema Registry for backward, forward, and full schema evolution checks on high-throughput Kafka/MSK streams.',
      id: 'Apache Avro adalah format biner berbasis baris (row-based) yang ringkas, splittable, dan didukung penuh oleh AWS Glue Schema Registry untuk pemeriksaan schema evolution (backward, forward, full) pada stream Kafka/MSK berkecepatan tinggi.'
    },
    wrong: [
      { en: 'CSV is text-based, verbose, lacks an embedded schema, and is not supported by AWS Glue Schema Registry for binary streaming evolution.', id: 'CSV berbasis teks tanpa skema tertanam dan tidak didukung AWS Glue Schema Registry untuk evolusi skema biner.' },
      { en: '', id: '' },
      { en: 'Apache Parquet is a columnar file format optimized for analytical batch reads rather than row-by-row streaming serialization.', id: 'Apache Parquet adalah format kolumnar untuk baca analitik batch, bukan serialisasi streaming baris per baris.' },
      { en: 'Apache ORC is also a columnar analytical file format rather than a row-based Kafka message serialization format.', id: 'Apache ORC juga format file kolumnar untuk analitik, bukan format serialisasi pesan streaming berbasis baris.' }
    ],
    keywords: [
      ['row-based binary serialization', 'serialisasi biner berbasis baris', 'Format streaming row-based -> Apache Avro'],
      ['strict schema evolution checks', 'pengecekan schema evolution ketat', 'Avro + AWS Glue Schema Registry']
    ],
    tip: {
      en: 'Analytical columnar reads -> Parquet or ORC. Row-based streaming + schema evolution -> Apache Avro.',
      id: 'Baca analitik kolumnar -> Parquet atau ORC. Streaming berbasis baris + schema evolution -> Apache Avro.'
    }
  },
  {
    id: 'dea-d1-19',
    domain: 1,
    task: '1.2',
    source: 'https://docs.aws.amazon.com/athena/latest/ug/columnar-storage.html',
    q: {
      en: 'Analysts run SQL queries against a 10 TB Amazon S3 archive stored as uncompressed CSV files. Most queries aggregate only 4 out of 60 columns for a single month, resulting in high scan bills and slow response times. Which transformation yields the LARGEST reduction in scanned data and query latency?',
      id: 'Para analis menjalankan query SQL pada arsip Amazon S3 berukuran 10 TB berformat CSV tanpa kompresi. Sebagian besar query hanya mengagregasi 4 dari 60 kolom untuk satu bulan tertentu, sehingga tagihan scan tinggi dan respons lambat. Transformasi mana yang menghasilkan penurunan volume scan dan latensi TERBESAR?'
    },
    options: [
      { en: 'Convert the CSV files into uncompressed JSON Lines partitioned by customer region.', id: 'Konversi file CSV menjadi JSON Lines tanpa kompresi yang dipartisi berdasarkan wilayah pelanggan.' },
      { en: 'Merge the 10 TB of CSV records into a single Gzip-compressed archive file per year.', id: 'Gabungkan 10 TB data CSV menjadi satu file arsip terkompresi Gzip per tahun.' },
      { en: 'Convert the data into Snappy-compressed Apache Parquet partitioned by year and month.', id: 'Konversi data menjadi Apache Parquet terkompresi Snappy yang dipartisi menurut tahun dan bulan.' },
      { en: 'Transition the uncompressed CSV files from S3 Standard to S3 Standard-IA using Lifecycle rules.', id: 'Pindahkan file CSV tanpa kompresi dari S3 Standard ke S3 Standard-IA memakai aturan Lifecycle.' }
    ],
    answer: 2,
    why: {
      en: 'Amazon Athena bills per terabyte scanned. Converting CSV to Snappy-compressed columnar Apache Parquet (via AWS Glue or Athena CTAS) allows Athena to read only the 4 requested columns, and partitioning by year and month prunes irrelevant months, typically cutting scanned data and runtime by over 90%.',
      id: 'Amazon Athena menagih berdasarkan terabyte yang dipindai. Mengubah CSV ke format kolumnar Apache Parquet terkompresi Snappy (via AWS Glue atau Athena CTAS) membuat Athena hanya membaca 4 kolom yang diminta, dan partisi tahun/bulan memangkas bulan lain sehingga menghemat volume scan dan waktu eksekusi secara drastis.'
    },
    wrong: [
      { en: 'JSON Lines is row-based and larger than CSV due to repeated field names, and partitioning by region does not prune by month.', id: 'JSON Lines berbasis baris dan lebih besar dari CSV karena nama kolom berulang, serta partisi wilayah tidak memangkas filter bulan.' },
      { en: 'A single large Gzip CSV file is non-splittable and row-based, forcing Athena to decompress and scan all 60 columns for an entire year.', id: 'Satu file CSV Gzip besar tidak bisa dipecah (non-splittable) dan berbasis baris, memaksa Athena membaca seluruh 60 kolom untuk satu tahun.' },
      { en: '', id: '' },
      { en: 'Moving CSV files to S3 Standard-IA does not reduce the bytes Athena scans and adds per-GB retrieval charges.', id: 'Memindahkan CSV ke S3 Standard-IA tidak mengurangi jumlah byte yang dipindai Athena dan malah menambah biaya retrieval per GB.' }
    ],
    keywords: [
      ['4 out of 60 columns', '4 dari 60 kolom', 'Baca selektif per kolom -> format kolumnar Apache Parquet'],
      ['for a single month', 'untuk satu bulan tertentu', 'Prune data lama -> partisi year/month + kompresi Snappy']
    ],
    tip: {
      en: 'Cut Athena scan cost and latency -> columnar (Parquet/ORC) + compression (Snappy/Zstd) + time partitioning.',
      id: 'Pangkas biaya scan dan latensi Athena -> format kolumnar (Parquet/ORC) + kompresi (Snappy/Zstd) + partisi waktu.'
    }
  },
  {
    id: 'dea-d1-20',
    domain: 1,
    task: '1.2',
    source: 'https://docs.aws.amazon.com/bedrock/latest/userguide/batch-inference.html',
    q: {
      en: 'A customer support analytics team receives 50,000 unstructured call transcripts daily in Amazon S3. They want to summarize each transcript and extract sentiment, product name, and issue category into JSON records during nightly ETL without training or hosting custom ML models. Which AWS approach fits BEST?',
      id: 'Tim analitik layanan pelanggan menerima 50.000 transkrip panggilan tak terstruktur setiap hari di Amazon S3. Mereka ingin meringkas tiap transkrip serta mengekstrak sentimen, nama produk, dan kategori masalah menjadi record JSON saat ETL malam tanpa melatih atau mengelola server model ML sendiri. Pendekatan AWS mana yang PALING pas?'
    },
    options: [
      { en: 'Train a custom sequence-to-sequence transformer model on an Amazon EMR Spark cluster.', id: 'Latih model transformer sequence-to-sequence kustom di cluster Amazon EMR Spark.' },
      { en: 'Build an AWS Glue DataBrew recipe using regular expressions to summarize each conversation.', id: 'Buat resep AWS Glue DataBrew memakai regular expressions untuk meringkas setiap percakapan.' },
      { en: 'Host an open-source LLM on dedicated GPU EC2 instances managed by an Auto Scaling group.', id: 'Jalankan LLM open-source di instance EC2 GPU khusus yang dikelola Auto Scaling group.' },
      { en: 'Invoke foundation models via Amazon Bedrock Batch Inference from the ETL job and store Parquet in S3.', id: 'Panggil foundation model lewat Amazon Bedrock Batch Inference dari job ETL lalu simpan Parquet di S3.' }
    ],
    answer: 3,
    why: {
      en: 'Amazon Bedrock provides serverless API and Batch Inference access to foundation LLMs that summarize unstructured transcripts and output structured fields without training models or managing GPU servers, making it ideal for nightly 50,000-record S3 processing.',
      id: 'Amazon Bedrock menyediakan akses serverless API dan Batch Inference ke foundation LLM yang meringkas transkrip tak terstruktur dan mengekstrak kolom terstruktur tanpa melatih model atau mengelola server GPU, sangat cocok untuk olahan batch 50.000 file di S3.'
    },
    wrong: [
      { en: 'Training a custom transformer from scratch violates the no-training requirement and adds substantial ML engineering effort.', id: 'Melatih model transformer kustom melanggar syarat tanpa melatih model sendiri dan membutuhkan usaha ML besar.' },
      { en: 'Regular expressions in Glue DataBrew match fixed text patterns and cannot produce semantic summaries of free-form call transcripts.', id: 'Regular expressions di Glue DataBrew hanya mencocokkan pola teks kaku, tidak bisa membuat ringkasan semantik percakapan bebas.' },
      { en: 'Hosting an LLM on EC2 GPU instances requires managing servers and violates the requirement not to host custom ML infrastructure.', id: 'Menjalankan LLM di EC2 GPU menuntut pengelolaan server dan melanggar syarat tidak mengelola server model ML sendiri.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['unstructured call transcripts', 'transkrip panggilan tak terstruktur', 'Ekstraksi & ringkasan teks dengan LLM -> Amazon Bedrock'],
      ['without training or hosting custom ML models', 'tanpa melatih atau mengelola server model ML sendiri', 'Amazon Bedrock Batch Inference bersifat serverless']
    ],
    tip: {
      en: 'Summarize or extract structured fields from unstructured text in ETL with zero ML hosting -> Amazon Bedrock (API or Batch Inference).',
      id: 'Ringkas atau ekstrak kolom dari teks tak terstruktur di ETL tanpa urus server ML -> Amazon Bedrock.'
    }
  },
  {
    id: 'dea-d1-21',
    domain: 1,
    task: '1.2',
    source: 'https://docs.aws.amazon.com/emr/latest/EMR-on-EKS-DevelopmentGuide/emr-eks.html',
    q: {
      en: 'A logistics company already operates standardized Amazon EKS clusters for its microservices and wants to run Apache Spark data transformations on the same Kubernetes infrastructure to share compute pools and unify container governance. Which AWS option should the data engineer select?',
      id: 'Sebuah perusahaan logistik sudah mengoperasikan cluster Amazon EKS standar untuk microservices dan ingin menjalankan transformasi data Apache Spark di infrastruktur Kubernetes yang sama agar bisa berbagi pool komputasi dan menyatukan tata kelola container. Opsi AWS mana yang harus dipilih data engineer?'
    },
    options: [
      { en: 'Amazon EMR on EKS', id: 'Amazon EMR on EKS' },
      { en: 'Amazon EMR Serverless', id: 'Amazon EMR Serverless' },
      { en: 'AWS Glue Spark jobs', id: 'AWS Glue Spark jobs' },
      { en: 'Amazon EMR on EC2', id: 'Amazon EMR on EC2' }
    ],
    answer: 0,
    why: {
      en: 'Amazon EMR on EKS deploys and runs optimized EMR Apache Spark jobs directly on existing Amazon EKS clusters, allowing teams to share Kubernetes compute pools, IAM roles for service accounts, and container governance with microservices.',
      id: 'Amazon EMR on EKS menjalankan job Apache Spark EMR yang teroptimasi langsung di atas cluster Amazon EKS yang sudah ada, sehingga tim bisa berbagi pool komputasi Kubernetes, IAM, dan tata kelola container dengan microservices.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'EMR Serverless runs Spark on AWS-managed serverless capacity separate from the company’s existing EKS clusters and Kubernetes governance.', id: 'EMR Serverless berjalan di kapasitas serverless terpisah dari cluster EKS dan tata kelola Kubernetes milik perusahaan.' },
      { en: 'AWS Glue Spark jobs run in managed Glue worker pools outside Amazon EKS rather than sharing Kubernetes compute.', id: 'AWS Glue Spark berjalan di pool worker Glue sendiri di luar Amazon EKS sehingga tidak berbagi komputasi Kubernetes.' },
      { en: 'EMR on EC2 provisions separate EC2 clusters outside EKS, duplicating compute pools and cluster operations.', id: 'EMR on EC2 membangun cluster EC2 terpisah di luar EKS sehingga menduplikasi pool komputasi dan operasional.' }
    ],
    keywords: [
      ['standardized Amazon EKS clusters', 'cluster Amazon EKS standar', 'Jalankan Spark di Kubernetes yang ada -> Amazon EMR on EKS'],
      ['share compute pools and unify container governance', 'berbagi pool komputasi dan menyatukan tata kelola container', 'EMR on EKS menyatukan workload Spark dan microservices']
    ],
    tip: {
      en: 'Run managed Spark on existing Kubernetes clusters to share compute -> Amazon EMR on EKS.',
      id: 'Jalankan Spark terkelola di cluster Kubernetes eksisting untuk berbagi komputasi -> Amazon EMR on EKS.'
    }
  },
  {
    id: 'dea-d1-22',
    domain: 1,
    task: '1.2',
    source: 'https://docs.aws.amazon.com/glue/latest/dg/setup-vpc-for-glue-access.html',
    q: {
      en: 'An AWS Glue Spark job must join sales files stored in Amazon S3 with a customer dimension table in an Amazon RDS for MySQL database hosted inside an isolated VPC subnet. Every run currently fails with a network timeout when contacting the database. What must the data engineer set up so AWS Glue reaches both RDS and S3 securely?',
      id: 'Sebuah job AWS Glue Spark harus menggabungkan file penjualan di Amazon S3 dengan tabel dimensi pelanggan di database Amazon RDS for MySQL yang berada di subnet VPC terisolasi. Setiap eksekusi saat ini gagal karena network timeout saat menghubungi database. Apa yang harus disiapkan data engineer agar AWS Glue bisa menjangkau RDS dan S3 dengan aman?'
    },
    options: [
      { en: 'Make the RDS instance publicly accessible and allow port 3306 from the AWS Glue service IP range.', id: 'Buat instance RDS dapat diakses publik lalu izinkan port 3306 dari rentang IP layanan AWS Glue.' },
      { en: 'Create a Glue VPC JDBC connection with a self-referencing SG, RDS port 3306 rule, and S3 Gateway Endpoint.', id: 'Buat Glue VPC JDBC connection dengan SG self-referencing, aturan port 3306 RDS, dan S3 Gateway Endpoint.' },
      { en: 'Create an Interface VPC Endpoint for Amazon RDS and attach an IAM database policy to the Glue role.', id: 'Buat Interface VPC Endpoint untuk Amazon RDS lalu tempelkan IAM database policy pada role Glue.' },
      { en: 'Move the RDS MySQL instance into a public subnet and route Glue workers through an Internet Gateway.', id: 'Pindahkan instance RDS MySQL ke public subnet lalu arahkan worker Glue melewati Internet Gateway.' }
    ],
    answer: 1,
    why: {
      en: 'Glue jobs accessing a private RDS database require a Glue JDBC connection specifying the VPC, private subnet, and a security group with a self-referencing inbound rule for worker-to-worker communication, an inbound port 3306 rule on the RDS security group allowing the Glue SG, and an S3 Gateway VPC Endpoint so VPC-attached Glue workers can still reach S3.',
      id: 'Job Glue yang mengakses RDS privat wajib memakai Glue JDBC connection (VPC, private subnet, dan security group dengan aturan inbound self-referencing untuk komunikasi antar-worker), aturan inbound port 3306 pada SG RDS dari SG Glue, serta S3 Gateway VPC Endpoint agar worker Glue di VPC tetap bisa mengakses S3.'
    },
    wrong: [
      { en: 'Making RDS publicly accessible exposes the database to the internet and fails the secure private access requirement.', id: 'Membuat RDS dapat diakses publik membuka database ke internet dan melanggar syarat akses aman privat.' },
      { en: '', id: '' },
      { en: 'An RDS Interface VPC Endpoint only exposes the RDS management API, not MySQL database port 3306 traffic.', id: 'Interface VPC Endpoint untuk RDS hanya melayani API manajemen RDS, bukan koneksi data MySQL port 3306.' },
      { en: 'Moving RDS to a public subnet violates VPC isolation, and Glue ENIs in a VPC do not receive public IPs to use an Internet Gateway.', id: 'Memindahkan RDS ke public subnet melanggar isolasi VPC, dan ENI Glue di VPC tidak mendapat IP publik untuk keluar lewat Internet Gateway.' }
    ],
    keywords: [
      ['Amazon RDS for MySQL database hosted inside an isolated VPC subnet', 'database Amazon RDS for MySQL yang berada di subnet VPC terisolasi', 'Wajib Glue JDBC connection + SG self-referencing + port 3306'],
      ['reaches both RDS and S3 securely', 'menjangkau RDS dan S3 dengan aman', 'Tambahkan S3 Gateway VPC Endpoint untuk akses S3 dari VPC']
    ],
    tip: {
      en: 'Glue in private VPC reading RDS + S3 -> Glue JDBC connection + self-referencing SG + RDS SG rule + S3 Gateway Endpoint.',
      id: 'Glue di VPC privat baca RDS + S3 -> Glue JDBC connection + SG self-referencing + SG RDS + S3 Gateway Endpoint.'
    }
  },
  {
    id: 'dea-d1-23',
    domain: 1,
    task: '1.2',
    source: 'https://docs.aws.amazon.com/wellarchitected/latest/analytics-lens/analytics-lens.html',
    q: {
      en: 'A healthcare analytics platform ingests structured relational EHR tables, semi-structured HL7 JSON clinical events, and unstructured PDF diagnostic notes into a single Amazon S3 data lake. Which data characteristic of the big data Vs specifically describes handling these diverse formats together?',
      id: 'Sebuah platform analitik kesehatan menarik tabel rekam medis relasional terstruktur, event klinis HL7 JSON semi-terstruktur, dan catatan diagnostik PDF tak terstruktur ke satu data lake Amazon S3. Karakteristik big data Vs mana yang secara khusus menggambarkan penanganan berbagai format yang berbeda ini?'
    },
    options: [
      { en: 'Volume', id: 'Volume' },
      { en: 'Velocity', id: 'Velocity' },
      { en: 'Variety', id: 'Variety' },
      { en: 'Veracity', id: 'Veracity' }
    ],
    answer: 2,
    why: {
      en: 'Among the big data characteristics, Variety refers to the diversity of data structures and formats (structured tables, semi-structured JSON/HL7, and unstructured PDFs/audio/images). Volume measures data size, Velocity measures ingestion and processing speed, and Veracity measures data quality and trustworthiness.',
      id: 'Dalam karakteristik big data, Variety merujuk pada keragaman struktur dan format data (tabel terstruktur, JSON/HL7 semi-terstruktur, serta PDF/audio/gambar tak terstruktur). Volume adalah ukuran data, Velocity adalah kecepatan data masuk, dan Veracity adalah kualitas serta keandalan data.'
    },
    wrong: [
      { en: 'Volume describes the overall scale or size of datasets (terabytes or petabytes), not format diversity.', id: 'Volume menggambarkan besarnya ukuran dataset (terabyte atau petabyte), bukan keragaman format.' },
      { en: 'Velocity describes how rapidly data is generated, ingested, and processed.', id: 'Velocity menggambarkan seberapa cepat data dihasilkan, ditarik, dan diproses.' },
      { en: '', id: '' },
      { en: 'Veracity refers to the accuracy, consistency, and trustworthiness of data rather than the range of formats.', id: 'Veracity merujuk pada akurasi, konsistensi, dan keandalan data, bukan variasi formatnya.' }
    ],
    keywords: [
      ['structured relational EHR tables, semi-structured HL7 JSON', 'tabel rekam medis relasional terstruktur, event klinis HL7 JSON semi-terstruktur', 'Keragaman struktur data -> Variety'],
      ['unstructured PDF diagnostic notes', 'catatan diagnostik PDF tak terstruktur', 'Format berbeda-beda dalam satu data lake -> Variety']
    ],
    tip: {
      en: 'Volume = size, Velocity = speed, Variety = structured/semi-structured/unstructured formats, Veracity = accuracy/trust.',
      id: 'Volume = ukuran, Velocity = kecepatan, Variety = ragam format (terstruktur/semi/tak terstruktur), Veracity = akurasi.'
    }
  },
  {
    id: 'dea-d1-24',
    domain: 1,
    task: '1.2',
    source: 'https://docs.aws.amazon.com/apigateway/latest/developerguide/api-gateway-api-usage-plans.html',
    q: {
      en: 'A retail company wants external partners to query curated daily sales summaries stored in Amazon DynamoDB over HTTPS with per-partner request throttling, IAM or JWT verification, and zero server management. Which AWS architecture is MOST suitable for exposing this Data API?',
      id: 'Sebuah perusahaan ritel ingin mitra eksternal men-query ringkasan penjualan harian di Amazon DynamoDB lewat HTTPS dengan throttling per mitra, verifikasi IAM atau JWT, dan tanpa kelola server. Arsitektur AWS mana yang PALING sesuai untuk mengekspos Data API ini?'
    },
    options: [
      { en: 'Issue cross-account IAM access keys so each partner calls DynamoDB Query operations directly.', id: 'Terbitkan access key IAM lintas akun agar tiap mitra memanggil operasi DynamoDB Query secara langsung.' },
      { en: 'Host a REST proxy on Amazon ECS on EC2 instances behind an Application Load Balancer.', id: 'Jalankan REST proxy di Amazon ECS pada instance EC2 di belakang Application Load Balancer.' },
      { en: 'Expose DynamoDB summaries through AWS Transfer Family endpoints with per-partner SSH keys.', id: 'Ekspos ringkasan DynamoDB lewat endpoint AWS Transfer Family dengan kunci SSH per mitra.' },
      { en: 'Deploy an Amazon API Gateway REST API with Usage Plans integrated with Lambda or DynamoDB directly.', id: 'Deploy REST API Amazon API Gateway dengan Usage Plans yang terintegrasi ke Lambda atau langsung ke DynamoDB.' }
    ],
    answer: 3,
    why: {
      en: 'Amazon API Gateway REST APIs provide fully serverless HTTPS endpoints with built-in authentication (IAM, Lambda authorizers, Cognito JWT), per-partner throttling and quotas via Usage Plans and API keys, and direct VTL or AWS Lambda integration with DynamoDB.',
      id: 'Amazon API Gateway REST API menyediakan endpoint HTTPS serverless penuh dengan autentikasi bawaan (IAM, Lambda authorizer, JWT), throttling dan kuota per mitra lewat Usage Plans dan API key, serta integrasi langsung atau via AWS Lambda ke DynamoDB.'
    },
    wrong: [
      { en: 'Giving partners direct IAM access keys to query DynamoDB lacks per-partner HTTP API throttling, Usage Plans, and JWT authentication.', id: 'Memberikan access key IAM langsung ke DynamoDB tidak memiliki throttling HTTP per mitra, Usage Plans, maupun autentikasi JWT.' },
      { en: 'ECS on EC2 requires managing underlying EC2 instances and custom throttling logic instead of zero server management.', id: 'ECS di EC2 menuntut pengelolaan instance EC2 dan kode throttling sendiri sehingga melanggar syarat tanpa kelola server.' },
      { en: 'AWS Transfer Family serves file protocols (SFTP, FTPS, FTP, AS2) backed by S3 or EFS, not HTTPS Data APIs over DynamoDB.', id: 'AWS Transfer Family melayani protokol file (SFTP/FTPS/FTP/AS2) untuk S3/EFS, bukan HTTPS Data API untuk DynamoDB.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['per-partner request throttling', 'throttling per mitra', 'Kontrol kuota & rate limit per mitra -> API Gateway Usage Plans'],
      ['zero server management', 'tanpa kelola server', 'Ekspos Data API serverless -> Amazon API Gateway + Lambda / DynamoDB']
    ],
    tip: {
      en: 'Serverless HTTPS Data API with per-partner quotas/throttling -> Amazon API Gateway REST API + Usage Plans.',
      id: 'HTTPS Data API serverless dengan kuota/throttling per mitra -> Amazon API Gateway REST API + Usage Plans.'
    }
  },
  {
    id: 'dea-d1-25',
    domain: 1,
    task: '1.2',
    source: 'https://docs.aws.amazon.com/glue/latest/dg/monitor-continuations.html',
    q: {
      en: 'Every night, an AWS Glue Spark job converts 30 GB of newly arrived CSV files in Amazon S3 into an Apache Parquet table. However, each run reprocesses every historical CSV file from prior months, creating duplicate rows and growing runtimes. Which AWS Glue feature resolves this with the LEAST code change?',
      id: 'Setiap malam, sebuah job AWS Glue Spark mengonversi 30 GB file CSV baru di Amazon S3 ke tabel Apache Parquet. Namun setiap eksekusi memproses ulang seluruh file CSV historis dari bulan-bulan sebelumnya, memicu baris duplikat dan durasi yang makin lama. Fitur AWS Glue mana yang mengatasi ini dengan perubahan kode PALING sedikit?'
    },
    options: [
      { en: 'Enable AWS Glue Job Bookmarks and specify transformation_ctx on DynamicFrame read and write calls.', id: 'Aktifkan AWS Glue Job Bookmarks lalu pasang transformation_ctx pada panggilan baca dan tulis DynamicFrame.' },
      { en: 'Migrate the Spark script to Amazon EMR Serverless and run the same S3 prefix read nightly.', id: 'Pindahkan skrip Spark ke Amazon EMR Serverless lalu jalankan pembacaan prefix S3 yang sama tiap malam.' },
      { en: 'Enable AWS Glue Auto Scaling with G.2X workers so historical CSV files finish processing faster.', id: 'Aktifkan AWS Glue Auto Scaling dengan worker G.2X agar seluruh file CSV historis selesai lebih cepat.' },
      { en: 'Enable Amazon S3 Versioning on the input bucket so AWS Glue skips previously read objects.', id: 'Aktifkan Amazon S3 Versioning di bucket input agar AWS Glue melewati objek yang sudah dibaca.' }
    ],
    answer: 0,
    why: {
      en: 'AWS Glue Job Bookmarks persist state metadata about previously processed S3 objects (and relational JDBC keys) using transformation_ctx identifiers, ensuring subsequent nightly runs process only newly arrived files without duplicate rows.',
      id: 'AWS Glue Job Bookmarks menyimpan metadata status objek S3 (dan kunci JDBC) yang sudah diproses memakai identifier transformation_ctx, sehingga eksekusi malam berikutnya hanya memproses file yang baru masuk tanpa baris duplikat.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'Moving to EMR Serverless without adding custom state tracking still reads all historical files and produces duplicates.', id: 'Pindah ke EMR Serverless tanpa menulis pelacakan state sendiri tetap akan membaca ulang seluruh file lama dan memicu duplikat.' },
      { en: 'Auto Scaling with larger workers speeds up reprocessing, but it does not prevent duplicate rows or wasted compute.', id: 'Auto Scaling dengan worker lebih besar hanya mempercepat pengolahan ulang, tidak mencegah duplikat dan pemborosan biaya.' },
      { en: 'S3 Versioning keeps older versions of modified or deleted objects; it does not track which files an ETL job has processed.', id: 'S3 Versioning menyimpan versi lama objek saat ditimpa/dihapus, bukan melacak file mana yang sudah diproses job ETL.' }
    ],
    keywords: [
      ['reprocesses every historical CSV file', 'memproses ulang seluruh file CSV historis', 'Pemrosesan inkremental di Glue -> AWS Glue Job Bookmarks'],
      ['LEAST code change', 'perubahan kode PALING sedikit', 'Aktifkan Job Bookmarks + transformation_ctx di DynamicFrame']
    ],
    tip: {
      en: 'Incremental AWS Glue ETL without reprocessing old S3 files -> Job Bookmarks + transformation_ctx.',
      id: 'ETL inkremental AWS Glue tanpa olah ulang file S3 lama -> Job Bookmarks + transformation_ctx.'
    }
  },
  {
    id: 'dea-d1-26',
    domain: 1,
    task: '1.2',
    source: 'https://docs.aws.amazon.com/redshift/latest/dg/t_Loading_data.html',
    q: {
      en: 'A data warehouse team loads 2 TB of Parquet files from Amazon S3 into Amazon Redshift nightly and runs complex multi-table SQL joins and aggregations to build executive reporting marts. Which approach delivers the HIGHEST performance with the simplest ELT workflow?',
      id: 'Tim data warehouse memuat 2 TB file Parquet dari Amazon S3 ke Amazon Redshift setiap malam lalu menjalankan join dan agregasi SQL multi-tabel yang kompleks untuk membentuk mart laporan eksekutif. Pendekatan mana yang memberi performa TERTINGGI dengan alur ELT paling sederhana?'
    },
    options: [
      { en: 'Load the Parquet files into AWS Lambda using pandas, join in memory, and run INSERT into Redshift.', id: 'Muat file Parquet ke AWS Lambda memakai pandas, join di memori, lalu jalankan INSERT ke Redshift.' },
      { en: 'Bulk-load Parquet with Redshift COPY and run SQL ELT inside Redshift via stored procedures or views.', id: 'Muat massal Parquet dengan Redshift COPY lalu jalankan SQL ELT di Redshift lewat stored procedure atau view.' },
      { en: 'Run Redshift UNLOAD from Amazon S3 into Amazon Aurora PostgreSQL and join tables over JDBC.', id: 'Jalankan Redshift UNLOAD dari Amazon S3 ke Amazon Aurora PostgreSQL lalu join tabel lewat JDBC.' },
      { en: 'Import the raw 2 TB Parquet files directly into Amazon QuickSight SPICE to execute nightly SQL joins.', id: 'Impor 2 TB file Parquet mentah langsung ke Amazon QuickSight SPICE untuk menjalankan join SQL malam.' }
    ],
    answer: 1,
    why: {
      en: 'Amazon Redshift is a massively parallel processing (MPP) columnar warehouse built for ELT. Loading Parquet in parallel from S3 with COPY and performing complex SQL joins and aggregations natively inside Redshift (using stored procedures or materialized views) maximizes throughput and keeps the pipeline simple.',
      id: 'Amazon Redshift adalah data warehouse kolumnar MPP yang dirancang untuk ELT. Memuat Parquet secara paralel dari S3 memakai COPY lalu menjalankan join dan agregasi SQL langsung di dalam Redshift (via stored procedure atau materialized view) memaksimalkan performa dengan alur paling ringkas.'
    },
    wrong: [
      { en: 'Lambda has a 10 GB memory/ephemeral storage ceiling and 30-minute timeout, so it cannot join 2 TB in pandas or load efficiently via INSERT.', id: 'Lambda terbatas memori/penyimpanan 10 GB dan timeout 30 menit, sehingga tidak sanggup men-join 2 TB di pandas atau memuat lewat INSERT.' },
      { en: '', id: '' },
      { en: 'Redshift UNLOAD exports data out of Redshift to S3 rather than loading S3 data into Aurora, and Aurora is OLTP rather than a 2 TB MPP warehouse.', id: 'Redshift UNLOAD mengekspor data keluar dari Redshift ke S3 bukan memuat ke Aurora, dan Aurora adalah DB OLTP bukan warehouse MPP 2 TB.' },
      { en: 'QuickSight SPICE is an in-memory BI visualization engine, not a 2 TB multi-table ETL transformation engine.', id: 'QuickSight SPICE adalah mesin cache visualisasi BI, bukan mesin transformasi ETL multi-tabel sebesar 2 TB.' }
    ],
    keywords: [
      ['loads 2 TB of Parquet files from Amazon S3 into Amazon Redshift', 'memuat 2 TB file Parquet dari Amazon S3 ke Amazon Redshift', 'Muat massal paralel -> Redshift COPY'],
      ['complex multi-table SQL joins and aggregations', 'join dan agregasi SQL multi-tabel yang kompleks', 'Manfaatkan mesin MPP Redshift untuk ELT SQL native']
    ],
    tip: {
      en: 'Multi-TB S3 Parquet into Redshift reporting marts -> parallel Redshift COPY + in-warehouse SQL ELT.',
      id: 'Multi-TB Parquet S3 ke mart Redshift -> Redshift COPY paralel + transformasi SQL ELT di dalam Redshift.'
    }
  },
  {
    id: 'dea-d1-27',
    domain: 1,
    task: '1.3',
    source: 'https://docs.aws.amazon.com/step-functions/latest/dg/choosing-workflow-type.html',
    q: {
      en: 'A company must orchestrate a nightly 2-hour ETL workflow that runs an AWS Glue crawler, executes two AWS Glue Spark jobs in parallel, loads results via the Amazon Redshift Data API, runs an Amazon Athena check, and publishes an Amazon SNS alert on failure. Which service provides the LEAST operational overhead?',
      id: 'Sebuah perusahaan harus mengorkestrasi workflow ETL malam selama 2 jam yang menjalankan AWS Glue crawler, mengeksekusi dua job AWS Glue Spark secara paralel, memuat hasil lewat Amazon Redshift Data API, menjalankan cek Amazon Athena, dan mengirim alert Amazon SNS saat gagal. Layanan mana yang punya beban operasional PALING kecil?'
    },
    options: [
      { en: 'Amazon MWAA running a dedicated managed Apache Airflow environment with Python DAGs', id: 'Amazon MWAA yang menjalankan lingkungan Apache Airflow terkelola dengan DAG Python' },
      { en: 'AWS Step Functions Express Workflows with synchronous state machine execution', id: 'AWS Step Functions Express Workflows dengan eksekusi state machine sinkron' },
      { en: 'AWS Step Functions Standard Workflows with native AWS SDK service integrations', id: 'AWS Step Functions Standard Workflows dengan integrasi layanan AWS SDK bawaan' },
      { en: 'AWS Glue Workflows configured with conditional triggers across all five services', id: 'AWS Glue Workflows yang dikonfigurasi dengan trigger kondisional lintas kelima layanan' }
    ],
    answer: 2,
    why: {
      en: 'AWS Step Functions Standard Workflows are fully serverless with zero idle environment charges, natively integrate with Glue, Redshift Data API, Athena, and SNS with Parallel, Retry, and Catch states, and support executions lasting up to 1 year (easily covering a 2-hour ETL run).',
      id: 'AWS Step Functions Standard Workflows sepenuhnya serverless tanpa biaya lingkungan menganggur, terintegrasi native dengan Glue, Redshift Data API, Athena, dan SNS lengkap dengan state Parallel, Retry, dan Catch, serta mendukung durasi hingga 1 tahun (aman untuk ETL 2 jam).'
    },
    wrong: [
      { en: 'Amazon MWAA bills hourly for a persistent Airflow environment and requires authoring and maintaining Python DAGs when Airflow is not required.', id: 'Amazon MWAA menagih biaya per jam untuk lingkungan Airflow yang terus aktif dan menuntut perawatan DAG Python.' },
      { en: 'Step Functions Express Workflows have a strict 5-minute maximum execution duration and cannot orchestrate a 2-hour ETL pipeline.', id: 'Step Functions Express Workflows dibatasi maksimal 5 menit sehingga tidak bisa mengorkestrasi pipeline 2 jam.' },
      { en: '', id: '' },
      { en: 'AWS Glue Workflows only orchestrate Glue jobs and crawlers; they cannot natively coordinate Redshift Data API, Athena, and SNS steps.', id: 'AWS Glue Workflows hanya mengorkestrasi job dan crawler Glue, tidak bisa mengoordinasikan Redshift Data API, Athena, dan SNS secara native.' }
    ],
    keywords: [
      ['nightly 2-hour ETL workflow', 'workflow ETL malam selama 2 jam', 'Durasi > 5 menit -> Step Functions Standard Workflows (bukan Express)'],
      ['Glue crawler', 'AWS Glue crawler', 'Multi-layanan AWS (Glue, Redshift, Athena, SNS) -> Step Functions Standard']
    ],
    tip: {
      en: 'Multi-service serverless ETL > 5 min -> Step Functions Standard Workflows (up to 1 year, exactly-once).',
      id: 'Orkestrasi ETL serverless multi-layanan > 5 menit -> Step Functions Standard Workflows (hingga 1 tahun).'
    }
  },
  {
    id: 'dea-d1-28',
    domain: 1,
    task: '1.3',
    source: 'https://docs.aws.amazon.com/mwaa/latest/userguide/what-is-mwaa.html',
    q: {
      en: 'An enterprise data engineering team is migrating 120 complex Python DAGs with custom sensors and third-party operators from an on-premises workflow scheduler to AWS. They want minimal code rewrites and hands-off scheduler infrastructure operated by AWS. Which service should they choose?',
      id: 'Tim data engineering enterprise sedang memigrasi 120 DAG Python kompleks lengkap dengan sensor kustom dan operator pihak ketiga dari penjadwal workflow on-premises ke AWS. Mereka menginginkan penulisan ulang kode seminimal mungkin dan infrastruktur penjadwal lepas tangan yang dioperasikan AWS. Layanan mana yang harus dipilih?'
    },
    options: [
      { en: 'AWS Glue Workflows with custom Python Shell jobs', id: 'AWS Glue Workflows dengan job Python Shell kustom' },
      { en: 'Amazon EventBridge Scheduler with AWS Lambda', id: 'Amazon EventBridge Scheduler dengan AWS Lambda' },
      { en: 'AWS Step Functions Standard Workflows using ASL', id: 'AWS Step Functions Standard Workflows memakai ASL' },
      { en: 'Amazon Managed Workflows for Apache Airflow (Amazon MWAA)', id: 'Amazon Managed Workflows for Apache Airflow (Amazon MWAA)' }
    ],
    answer: 3,
    why: {
      en: 'Amazon MWAA provides fully managed Apache Airflow where teams upload existing Python DAGs, custom plugins, and requirements.txt to Amazon S3, avoiding a costly rewrite of 120 DAGs and sensors.',
      id: 'Amazon MWAA menyediakan Apache Airflow terkelola penuh di mana tim cukup mengunggah file DAG Python, plugin kustom, dan requirements.txt ke Amazon S3 tanpa menulis ulang 120 DAG dan sensor.'
    },
    wrong: [
      { en: 'Glue Workflows only chain Glue jobs and crawlers and cannot run existing Python Airflow DAGs and third-party operators directly.', id: 'Glue Workflows hanya merangkai job dan crawler Glue serta tidak bisa langsung menjalankan DAG Python Airflow dan operator pihak ketiga.' },
      { en: 'EventBridge Scheduler triggers scheduled targets but does not manage complex DAG task dependencies or Airflow sensors.', id: 'EventBridge Scheduler hanya memicu jadwal tanpa manajemen dependensi tugas DAG atau sensor Airflow.' },
      { en: 'Step Functions uses JSON/YAML Amazon States Language, which would require rewriting all 120 Python DAGs and custom operators.', id: 'Step Functions memakai Amazon States Language (JSON/YAML) sehingga seluruh 120 DAG Python dan operator harus ditulis ulang.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['120 complex Python DAGs with custom sensors', '120 DAG Python kompleks lengkap dengan sensor kustom', 'Migrasi DAG Airflow ke AWS -> Amazon MWAA'],
      ['minimal code rewrites', 'penulisan ulang kode seminimal mungkin', 'Unggah DAG dan plugin langsung ke S3 di Amazon MWAA']
    ],
    tip: {
      en: 'Migrate existing Apache Airflow Python DAGs and plugins with minimal rewrite -> Amazon MWAA.',
      id: 'Migrasi DAG Python Apache Airflow dan plugin eksisting tanpa tulis ulang -> Amazon MWAA.'
    }
  },
  {
    id: 'dea-d1-29',
    domain: 1,
    task: '1.3',
    source: 'https://docs.aws.amazon.com/glue/latest/dg/workflows_overview.html',
    q: {
      en: 'A small analytics team runs a daily pipeline consisting exclusively of two AWS Glue crawlers and three sequential AWS Glue Spark jobs. They want the MOST cost-effective native orchestration without paying per-transition workflow fees or hourly scheduler environment fees. Which service fits BEST?',
      id: 'Sebuah tim analitik kecil menjalankan pipeline harian yang hanya terdiri dari dua AWS Glue crawler dan tiga job AWS Glue Spark berurutan. Mereka menginginkan orkestrasi native yang PALING hemat biaya tanpa biaya per transisi workflow maupun biaya lingkungan penjadwal per jam. Layanan mana yang PALING cocok?'
    },
    options: [
      { en: 'AWS Glue Workflows with Glue triggers', id: 'AWS Glue Workflows dengan Glue triggers' },
      { en: 'Amazon MWAA with a small environment class', id: 'Amazon MWAA dengan kelas lingkungan kecil' },
      { en: 'AWS Step Functions Standard Workflows', id: 'AWS Step Functions Standard Workflows' },
      { en: 'Self-managed Apache Airflow on Amazon EKS', id: 'Apache Airflow kelola sendiri di Amazon EKS' }
    ],
    answer: 0,
    why: {
      en: 'AWS Glue Workflows are built directly into AWS Glue at no extra orchestration charge beyond the underlying crawlers and jobs, making them the most cost-effective native choice for Glue-only pipelines.',
      id: 'AWS Glue Workflows sudah termasuk langsung di AWS Glue tanpa biaya orkestrasi tambahan di luar biaya crawler dan job Glue itu sendiri, menjadikannya opsi native paling hemat untuk pipeline khusus Glue.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'Amazon MWAA charges continuous hourly environment fees even when the daily Glue pipeline is idle.', id: 'Amazon MWAA mengenakan biaya lingkungan per jam terus-menerus walau pipeline harian sedang tidak berjalan.' },
      { en: 'Step Functions Standard Workflows bill per state transition, adding extra orchestration fees that Glue Workflows avoid.', id: 'Step Functions Standard Workflows menagih per transisi state, menambah biaya orkestrasi yang tidak ada di Glue Workflows.' },
      { en: 'Running self-managed Airflow on EKS incurs EKS control plane and worker node charges plus heavy operational overhead.', id: 'Menjalankan Airflow kelola sendiri di EKS menimbulkan biaya control plane dan node pekerja serta beban operasional tinggi.' }
    ],
    keywords: [
      ['exclusively of two AWS Glue crawlers and three sequential AWS Glue Spark jobs', 'hanya terdiri dari dua AWS Glue crawler dan tiga job AWS Glue Spark berurutan', 'Pipeline khusus Glue -> AWS Glue Workflows'],
      ['without paying per-transition workflow fees or hourly scheduler environment fees', 'tanpa biaya per transisi workflow maupun biaya lingkungan penjadwal per jam', 'Glue Workflows gratis di luar biaya job/crawler']
    ],
    tip: {
      en: 'Glue-only crawlers and jobs at zero extra orchestration cost -> AWS Glue Workflows.',
      id: 'Pipeline khusus Glue crawler dan job tanpa biaya orkestrasi ekstra -> AWS Glue Workflows.'
    }
  },
  {
    id: 'dea-d1-30',
    domain: 1,
    task: '1.3',
    source: 'https://docs.aws.amazon.com/step-functions/latest/dg/choosing-workflow-type.html',
    q: {
      en: 'A serverless ingestion pipeline must orchestrate 25,000 incoming IoT validation events per second, with each workflow finishing in under 3 seconds. The team wants to use AWS Step Functions at the LOWEST cost for this high-rate, short-duration workload. Which option should they select?',
      id: 'Sebuah pipeline ingest serverless harus mengorkestrasi 25.000 event validasi IoT masuk per detik, dengan tiap workflow selesai di bawah 3 detik. Tim ingin memakai AWS Step Functions dengan biaya PALING rendah untuk beban kerja laju tinggi dan durasi singkat ini. Opsi mana yang harus dipilih?'
    },
    options: [
      { en: 'AWS Step Functions Standard Workflows', id: 'AWS Step Functions Standard Workflows' },
      { en: 'AWS Step Functions Express Workflows', id: 'AWS Step Functions Express Workflows' },
      { en: 'AWS Glue Workflows with EventBridge triggers', id: 'AWS Glue Workflows dengan trigger EventBridge' },
      { en: 'Amazon MWAA with dynamic task mapping', id: 'Amazon MWAA dengan dynamic task mapping' }
    ],
    answer: 1,
    why: {
      en: 'Step Functions Express Workflows are designed for high-rate, short-duration (up to 5 minutes) event workloads (over 100,000 starts/second) and bill by execution count, duration, and memory rather than per state transition, which makes them dramatically cheaper than Standard Workflows at 25,000 events/second. Asynchronous Express uses at-least-once semantics and synchronous Express uses at-most-once.',
      id: 'Step Functions Express Workflows dirancang untuk beban event berkecepatan tinggi dan durasi singkat (maks 5 menit, melampaui 100.000 start/dtk) serta ditagih berdasarkan jumlah, durasi, dan memori eksekusi (bukan per transisi state), sehingga jauh lebih murah dibanding Standard Workflows di 25.000 event/dtk.'
    },
    wrong: [
      { en: 'Standard Workflows have lower start-rate quotas and charge per state transition, making 25,000 workflows per second prohibitively expensive.', id: 'Standard Workflows punya kuota laju start lebih rendah dan tarif per transisi state sehingga sangat mahal pada 25.000 workflow per detik.' },
      { en: '', id: '' },
      { en: 'Glue Workflows orchestrate batch Glue jobs and crawlers rather than 25,000/second IoT event streams.', id: 'Glue Workflows hanya untuk orkestrasi batch Glue, bukan 25.000 event IoT per detik.' },
      { en: 'Amazon MWAA is a batch Airflow DAG scheduler and cannot sustain 25,000 workflow invocations per second.', id: 'Amazon MWAA adalah penjadwal batch DAG Airflow dan tidak sanggup menangani 25.000 invokasi per detik.' }
    ],
    keywords: [
      ['25,000 incoming IoT validation events per second', '25.000 event validasi IoT masuk per detik', 'Laju event sangat tinggi -> Step Functions Express Workflows'],
      ['finishing in under 3 seconds', 'selesai di bawah 3 detik', 'Durasi < 5 menit dan biaya paling hemat -> Express Workflows']
    ],
    tip: {
      en: 'High-rate short (< 5 min) Step Functions -> Express Workflows; long (< 1 year) exactly-once ETL -> Standard Workflows.',
      id: 'Step Functions volume tinggi & singkat (< 5 mnt) -> Express Workflows; ETL panjang & exactly-once -> Standard Workflows.'
    }
  },
  {
    id: 'dea-d1-31',
    domain: 1,
    task: '1.3',
    source: 'https://docs.aws.amazon.com/scheduler/latest/UserGuide/what-is-scheduler.html',
    q: {
      en: 'A global finance pipeline must trigger an AWS Step Functions state machine at 06:00 AM Europe/London time every weekday, automatically adjusting for Daylight Saving Time, and also support one-time ad-hoc triggers for month-end audits. Which AWS capability meets both needs with the LEAST operational overhead?',
      id: 'Sebuah pipeline keuangan global harus memicu state machine AWS Step Functions pukul 06.00 waktu Europe/London setiap hari kerja dengan penyesuaian otomatis Daylight Saving Time, sekaligus mendukung jadwal satu kali untuk audit akhir bulan. Fitur AWS mana yang memenuhi kedua kebutuhan dengan beban operasional PALING kecil?'
    },
    options: [
      { en: 'Amazon EventBridge rules with fixed UTC cron expressions', id: 'Aturan Amazon EventBridge dengan ekspresi cron UTC tetap' },
      { en: 'AWS Glue time-based triggers configured in UTC', id: 'AWS Glue time-based triggers yang diatur dalam UTC' },
      { en: 'Amazon EventBridge Scheduler', id: 'Amazon EventBridge Scheduler' },
      { en: 'Amazon MWAA running a dedicated Airflow environment', id: 'Amazon MWAA menjalankan lingkungan Airflow khusus' }
    ],
    answer: 2,
    why: {
      en: 'Amazon EventBridge Scheduler natively supports timezone-aware cron schedules with automatic Daylight Saving Time (DST) transitions, one-time schedules, and direct serverless invocation of Step Functions without maintaining a scheduler cluster.',
      id: 'Amazon EventBridge Scheduler secara bawaan mendukung jadwal cron berbasis zona waktu lengkap dengan penyesuaian Daylight Saving Time otomatis, jadwal satu kali (one-time), dan pemanggilan langsung ke Step Functions secara serverless.'
    },
    wrong: [
      { en: 'Standard EventBridge scheduled rules evaluate cron expressions strictly in UTC and do not adjust automatically for Daylight Saving Time.', id: 'Aturan terjadwal EventBridge standar hanya memakai UTC sehingga tidak otomatis menyesuaikan perubahan Daylight Saving Time.' },
      { en: 'Glue time-based triggers only invoke Glue jobs/crawlers in UTC and cannot directly trigger Step Functions with DST handling.', id: 'Glue time-based triggers hanya memicu job/crawler Glue dalam UTC dan tidak mendukung DST maupun target Step Functions.' },
      { en: '', id: '' },
      { en: 'Running a dedicated MWAA environment just to trigger Step Functions adds unnecessary hourly cost and operational overhead.', id: 'Menjalankan lingkungan MWAA khusus hanya untuk memicu Step Functions menambah biaya per jam dan beban operasional.' }
    ],
    keywords: [
      ['automatically adjusting for Daylight Saving Time', 'penyesuaian otomatis Daylight Saving Time', 'Jadwal peka zona waktu & DST -> EventBridge Scheduler'],
      ['one-time ad-hoc triggers', 'jadwal satu kali', 'EventBridge Scheduler mendukung jadwal one-time maupun cron']
    ],
    tip: {
      en: 'Timezone-aware, DST-safe, or one-time serverless schedules -> Amazon EventBridge Scheduler.',
      id: 'Jadwal serverless peka zona waktu, DST, atau satu kali -> Amazon EventBridge Scheduler.'
    }
  },
  {
    id: 'dea-d1-32',
    domain: 1,
    task: '1.3',
    source: 'https://docs.aws.amazon.com/step-functions/latest/dg/concepts-error-handling.html',
    q: {
      en: 'An AWS Step Functions ETL state machine calls an external vendor API that occasionally returns transient HTTP 503 throttling errors. If retries are exhausted, the pipeline must capture the error payload and alert on-call engineers via Amazon SNS instead of failing silently. What is the BEST way to implement this?',
      id: 'Sebuah state machine ETL AWS Step Functions memanggil API vendor eksternal yang kadang mengembalikan error throttling HTTP 503 sementara. Jika retry habis, pipeline harus menangkap payload error dan memberi alert tim on-call lewat Amazon SNS agar tidak gagal diam-diam. Apa cara TERBAIK menerapkannya?'
    },
    options: [
      { en: 'Put a retry loop with fixed delays inside an AWS Lambda function until the API responds.', id: 'Tulis loop retry dengan jeda tetap di dalam fungsi AWS Lambda sampai API merespons.' },
      { en: 'Insert a Wait state after the task state and route every invocation unconditionally to SNS.', id: 'Sisipkan Wait state setelah task state lalu arahkan setiap eksekusi langsung ke SNS.' },
      { en: 'Enable Step Functions execution logging to CloudWatch Logs without modifying task states.', id: 'Aktifkan logging eksekusi Step Functions ke CloudWatch Logs tanpa mengubah task state.' },
      { en: 'Add a Retry block with exponential backoff and jitter plus a Catch block routing to SNS.', id: 'Tambahkan blok Retry dengan exponential backoff dan jitter serta blok Catch menuju SNS.' }
    ],
    answer: 3,
    why: {
      en: 'Step Functions handles transient task failures declaratively with Retry blocks (IntervalSeconds, MaxAttempts, BackoffRate, and JitterStrategy) without paying for idle Lambda wait time, and Catch blocks route exhausted errors with error details straight to an Amazon SNS publish state.',
      id: 'Step Functions menangani kegagalan sementara secara deklaratif lewat blok Retry (dengan backoff dan jitter) tanpa membayar waktu tunggu di Lambda, lalu blok Catch meneruskan detail error yang tetap gagal langsung ke state publikasi Amazon SNS.'
    },
    wrong: [
      { en: 'Waiting inside Lambda bills compute time while idle and risks hitting the 30-minute Lambda timeout without declarative state-machine visibility.', id: 'Menunggu di dalam Lambda tetap menagih biaya eksekusi saat idle dan rawan terkena timeout 30 menit tanpa visibilitas state machine.' },
      { en: 'A Wait state after the task only runs on success and sending every invocation to SNS creates false alerts instead of retrying HTTP 503 errors.', id: 'Wait state setelah task hanya berjalan jika sukses, dan mengirim semua eksekusi ke SNS memicu alert palsu tanpa retry error 503.' },
      { en: 'Execution logging records failures in CloudWatch Logs, but it neither retries transient 503 errors nor publishes an SNS alert.', id: 'Logging eksekusi hanya mencatat kegagalan di CloudWatch Logs, tidak melakukan retry error 503 maupun mengirim alert SNS.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['transient HTTP 503 throttling errors', 'error throttling HTTP 503 sementara', 'Step Functions Retry dengan backoff & jitter'],
      ['capture the error payload and alert on-call engineers via Amazon SNS', 'menangkap payload error dan memberi alert tim on-call lewat Amazon SNS', 'Step Functions Catch -> state publikasi Amazon SNS']
    ],
    tip: {
      en: 'Resilient Step Functions error handling -> declarative Retry (backoff + jitter) + Catch -> SNS alert.',
      id: 'Penanganan error tangguh di Step Functions -> blok Retry (backoff + jitter) + Catch -> SNS.'
    }
  },
  {
    id: 'dea-d1-33',
    domain: 1,
    task: '1.3',
    source: 'https://docs.aws.amazon.com/glue/latest/dg/automating-awsglue-with-cloudwatch-events.html',
    q: {
      en: 'When a nightly AWS Glue ETL job stops with a FAILED state, two separate workflows must react independently: the operations team needs an immediate email alert, and an automated recovery function needs the job metadata queued durably for reprocessing. Which event-driven pattern fits BEST?',
      id: 'Ketika job malam AWS Glue ETL berhenti dalam status FAILED, dua alur terpisah harus bereaksi secara independen: tim operasional butuh email alert instan, dan fungsi pemulihan otomatis perlu metadata job masuk antrean secara persisten untuk diproses ulang. Pola event-driven mana yang PALING pas?'
    },
    options: [
      { en: 'Match Glue Job State Change in EventBridge targeting an SNS topic fanning out to email and SQS.', id: 'Cocokkan Glue Job State Change di EventBridge menuju topik SNS yang fan-out ke email dan SQS.' },
      { en: 'Route Glue Job State Change directly to an SQS queue so operators poll messages for email alerts.', id: 'Arahkan Glue Job State Change langsung ke antrean SQS agar operator melakukan polling untuk email alert.' },
      { en: 'Export AWS Glue CloudWatch Logs hourly to Amazon S3 and scan for FAILED entries with Athena.', id: 'Ekspor CloudWatch Logs AWS Glue tiap jam ke Amazon S3 lalu pindai entri FAILED memakai Athena.' },
      { en: 'Configure a Glue Crawler trigger that sends an email alert whenever a Spark job exits with errors.', id: 'Konfigurasikan trigger Glue Crawler yang mengirim email alert setiap kali job Spark keluar dengan error.' }
    ],
    answer: 0,
    why: {
      en: 'AWS Glue emits Job State Change events natively to Amazon EventBridge. Matching the FAILED state and publishing to an Amazon SNS topic with both an email subscription and an Amazon SQS queue subscription (consumed by the recovery Lambda) cleanly decouples human alerting from durable reprocessing.',
      id: 'AWS Glue mengirim event Job State Change secara native ke Amazon EventBridge. Mencocokkan status FAILED lalu mengirim ke topik Amazon SNS yang berlangganan email dan antrean Amazon SQS (dibaca fungsi pemulihan) memisahkan alert manusia dan antrean ulang secara rapi.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'SQS is a pull-based queue for decoupled workers; it cannot push immediate email alerts to operations staff.', id: 'SQS adalah antrean pull untuk worker dan tidak bisa mendorong email alert instan ke tim operasional.' },
      { en: 'Exporting logs hourly to S3 and querying with Athena introduces up to an hour of delay instead of immediate alerting.', id: 'Mengekspor log per jam ke S3 lalu query dengan Athena menimbulkan jeda hingga satu jam, bukan alert instan.' },
      { en: 'Glue triggers only start other Glue jobs or crawlers; they do not push email alerts or queue payloads to SQS.', id: 'Glue trigger hanya memulai job atau crawler Glue lain, tidak bisa mengirim email alert atau memasukkan pesan ke SQS.' }
    ],
    keywords: [
      ['stops with a FAILED state', 'berhenti dalam status FAILED', 'Tangkap Glue Job State Change di Amazon EventBridge'],
      ['two separate workflows must react independently', 'dua alur terpisah harus bereaksi secara independen', 'SNS fan-out ke langganan email dan antrean SQS']
    ],
    tip: {
      en: 'Glue job failure alert + decoupled durable recovery -> EventBridge (Glue Job State Change) -> SNS fan-out (Email + SQS).',
      id: 'Alert gagal job Glue + pemulihan otomatis terpisah -> EventBridge -> SNS fan-out (Email + SQS).'
    }
  },
  {
    id: 'dea-d1-34',
    domain: 1,
    task: '1.3',
    source: 'https://docs.aws.amazon.com/prescriptive-guidance/latest/apache-iceberg-on-aws/introduction.html',
    q: {
      en: 'A daily ETL job saves aggregated order metrics into a date-partitioned Amazon S3 Parquet table. Whenever a job fails midway and automatically retries, duplicate rows appear in that day’s output folder. Which engineering practice guarantees that automatic retries never create duplicates?',
      id: 'Sebuah job ETL harian menyimpan metrik pesanan teragregasi ke tabel Parquet Amazon S3 yang dipartisi per tanggal. Setiap kali job gagal di tengah jalan lalu dicoba ulang otomatis, baris duplikat muncul di folder output hari tersebut. Praktik engineering mana yang menjamin retry otomatis tidak pernah membuat duplikat?'
    },
    options: [
      { en: 'Disable automatic retries in the workflow orchestrator so every job runs at most once.', id: 'Matikan retry otomatis di orkestrator workflow agar setiap job hanya berjalan maksimal satu kali.' },
      { en: 'Design idempotent writes via atomic partition overwrite or Apache Iceberg MERGE transactions.', id: 'Terapkan penulisan idempotent lewat overwrite partisi atomik atau transaksi Apache Iceberg MERGE.' },
      { en: 'Write each retry attempt to a new random UUID subfolder under the same S3 date partition.', id: 'Tulis setiap percobaan retry ke subfolder UUID acak baru di bawah partisi tanggal S3 yang sama.' },
      { en: 'Enable Amazon S3 Versioning on the target bucket so duplicate rows are automatically merged.', id: 'Aktifkan Amazon S3 Versioning pada bucket target agar baris duplikat otomatis digabung.' }
    ],
    answer: 1,
    why: {
      en: 'Idempotent pipelines guarantee identical results whether a task runs once or multiple times. Writing to staging and atomically overwriting the target partition, or using transactional Apache Iceberg MERGE / INSERT OVERWRITE statements, eliminates duplicate rows on retry.',
      id: 'Pipeline idempotent menjamin hasil identik walau dijalankan sekali atau berulang kali. Menulis ke staging lalu menimpa partisi target secara atomik, atau memakai transaksi Apache Iceberg MERGE / INSERT OVERWRITE, mencegah baris duplikat saat retry.'
    },
    wrong: [
      { en: 'Disabling retries harms fault tolerance and forces manual intervention whenever transient failures occur.', id: 'Mematikan retry menurunkan ketahanan pipeline dan memaksa pemulihan manual setiap ada error sesaat.' },
      { en: '', id: '' },
      { en: 'Writing each retry into a new subfolder under the same partition causes query engines to read both partial and retried files, doubling counts.', id: 'Menulis tiap retry ke subfolder baru di partisi yang sama membuat mesin query membaca file parsial dan hasil retry bersamaan sehingga data tetap ganda.' },
      { en: 'S3 Versioning preserves multiple versions of overwritten objects by key; it never deduplicates rows across distinct Parquet files.', id: 'S3 Versioning menyimpan versi lama objek ber-key sama, bukan menghapus duplikasi baris lintas file Parquet.' }
    ],
    keywords: [
      ['fails midway and automatically retries, duplicate rows appear', 'gagal di tengah jalan lalu dicoba ulang otomatis, baris duplikat muncul', 'Butuh desain idempotent agar rerun aman'],
      ['never create duplicates', 'tidak pernah membuat duplikat', 'Atomic partition overwrite atau Apache Iceberg MERGE']
    ],
    tip: {
      en: 'Safe ETL retries without duplicate rows -> idempotent writes (partition overwrite or Apache Iceberg MERGE).',
      id: 'Retry ETL aman tanpa baris duplikat -> penulisan idempotent (partition overwrite atau Apache Iceberg MERGE).'
    }
  },
  {
    id: 'dea-d1-35',
    domain: 1,
    task: '1.3',
    source: 'https://docs.aws.amazon.com/lambda/latest/dg/configuration-concurrency.html',
    q: {
      en: 'An order enrichment pipeline experiences sudden 10x traffic spikes during flash sales, overwhelming a partner REST API that accepts at most 50 requests per second. How should the data engineer decouple the pipeline so zero records are lost while protecting the partner API?',
      id: 'Sebuah pipeline pengayaan pesanan mengalami lonjakan trafik mendadak 10x saat flash sale, membuat REST API mitra kewalahan karena maksimal menerima 50 request per detik. Bagaimana data engineer memisahkan (decouple) pipeline agar nol record hilang sambil melindungi API mitra?'
    },
    options: [
      { en: 'Invoke the partner REST API synchronously from Amazon API Gateway with a higher integration timeout.', id: 'Panggil REST API mitra secara sinkron dari Amazon API Gateway dengan timeout integrasi lebih tinggi.' },
      { en: 'Place an AWS WAF rate-based rule in front of the ingestion endpoint to reject excess flash-sale traffic.', id: 'Pasang aturan rate-based AWS WAF di depan endpoint ingest untuk menolak kelebihan trafik flash sale.' },
      { en: 'Buffer events in Amazon SQS with a DLQ and cap Lambda consumers using Reserved Concurrency.', id: 'Tampung event di Amazon SQS dengan DLQ lalu batasi konsumer Lambda memakai Reserved Concurrency.' },
      { en: 'Configure Lambda Provisioned Concurrency to 1,000 so Lambda clears flash-sale bursts immediately.', id: 'Atur Lambda Provisioned Concurrency ke 1.000 agar Lambda segera menyelesaikan lonjakan flash sale.' }
    ],
    answer: 2,
    why: {
      en: 'Amazon SQS durably buffers 10x traffic bursts without dropping orders, a Dead-Letter Queue isolates persistent failures, and AWS Lambda Reserved Concurrency caps maximum concurrent executions (or max concurrency on the SQS event source mapping) so the partner API stays within its 50 req/s ceiling.',
      id: 'Amazon SQS menampung lonjakan trafik 10x secara persisten tanpa kehilangan pesanan, Dead-Letter Queue mengisolasi kegagalan berulang, dan AWS Lambda Reserved Concurrency (atau maximum concurrency di ESM SQS) membatasi eksekusi paralel agar API mitra tidak melewati batas 50 req/dtk.'
    },
    wrong: [
      { en: 'Synchronous direct calls still hammer the partner API during 10x spikes and fail orders when rate limits are exceeded.', id: 'Panggilan sinkron langsung tetap membanjiri API mitra saat lonjakan 10x dan menggagalkan pesanan.' },
      { en: 'Rejecting excess order events with AWS WAF drops valid flash-sale records, violating the zero-record-loss requirement.', id: 'Menolak event pesanan lewat AWS WAF menghilangkan record flash sale yang sah, melanggar syarat nol record hilang.' },
      { en: '', id: '' },
      { en: 'High Provisioned Concurrency keeps 1,000 environments warm and sends requests faster, overwhelming the 50 req/s partner API even worse.', id: 'Provisioned Concurrency tinggi menyiagakan 1.000 lingkungan hangat dan mempercepat panggilan sehingga API mitra makin tumbang.' }
    ],
    keywords: [
      ['10x traffic spikes', 'lonjakan trafik mendadak 10x', 'Redam lonjakan tanpa kehilangan data -> buffer Amazon SQS + DLQ'],
      ['accepts at most 50 requests per second', 'maksimal menerima 50 request per detik', 'Batasi laju paralel Lambda -> Reserved Concurrency / ESM max concurrency']
    ],
    tip: {
      en: 'Smooth traffic spikes + protect rate-limited downstream API -> Amazon SQS (+ DLQ) + Lambda Reserved Concurrency.',
      id: 'Redam lonjakan + lindungi API hilir terbatas -> Amazon SQS (+ DLQ) + Lambda Reserved Concurrency.'
    }
  },
  {
    id: 'dea-d1-36',
    domain: 1,
    task: '1.3',
    source: 'https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-saas.html',
    q: {
      en: 'A data platform team wants to receive real-time SaaS operational events from Zendesk and other third-party providers and route them to AWS Lambda or Amazon Data Firehose based on JSON payload fields without deploying or managing webhook servers. What should they configure?',
      id: 'Tim platform data ingin menerima event operasional SaaS real-time dari Zendesk dan penyedia pihak ketiga lain lalu merutekannya ke AWS Lambda atau Amazon Data Firehose berdasarkan field payload JSON tanpa membangun atau mengelola server webhook. Apa yang harus mereka konfigurasi?'
    },
    options: [
      { en: 'Amazon SQS queues paired with EC2 webhook receivers translating HTTP posts into messages.', id: 'Antrean Amazon SQS dipadukan penerima webhook EC2 yang mengubah HTTP post menjadi pesan.' },
      { en: 'Scheduled AWS Glue crawlers polling the third-party SaaS REST endpoints every 5 minutes.', id: 'AWS Glue crawler terjadwal yang melakukan polling ke endpoint REST SaaS pihak ketiga tiap 5 menit.' },
      { en: 'Amazon AppFlow scheduled flows pulling hourly batches from SaaS objects into Amazon S3.', id: 'Alur terjadwal Amazon AppFlow yang menarik batch tiap jam dari objek SaaS ke Amazon S3.' },
      { en: 'Amazon EventBridge partner event buses with content-based filtering rules targeting AWS services.', id: 'Partner event bus Amazon EventBridge dengan aturan filter berbasis konten menuju layanan AWS.' }
    ],
    answer: 3,
    why: {
      en: 'Amazon EventBridge integrates directly with SaaS partners such as Zendesk and Datadog through partner event buses, letting you filter JSON payload attributes with event rules and route events serverlessly to Lambda, Firehose, or Step Functions with zero webhook servers.',
      id: 'Amazon EventBridge terhubung langsung dengan mitra SaaS seperti Zendesk dan Datadog lewat partner event bus, sehingga tim bisa memfilter atribut payload JSON memakai event rules dan merutekannya secara serverless ke Lambda, Firehose, atau Step Functions tanpa server webhook.'
    },
    wrong: [
      { en: 'Running webhook receivers on EC2 violates the requirement to avoid deploying and managing webhook servers.', id: 'Menjalankan server penerima webhook di EC2 melanggar syarat tanpa membangun atau mengelola server webhook.' },
      { en: 'AWS Glue crawlers discover schemas in data stores; they do not ingest real-time SaaS event streams.', id: 'AWS Glue crawler hanya mendeteksi skema data store, bukan menerima aliran event SaaS real-time.' },
      { en: 'Hourly AppFlow batch pulls do not provide real-time event routing directly to Lambda or Firehose based on payload fields.', id: 'Tarik batch AppFlow per jam tidak menyediakan perutean event real-time langsung ke Lambda atau Firehose berdasarkan isi payload.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['real-time SaaS operational events from Zendesk', 'event operasional SaaS real-time dari Zendesk', 'Integrasi event mitra SaaS -> EventBridge partner event bus'],
      ['route them to AWS Lambda or Amazon Data Firehose based on JSON payload fields', 'merutekannya ke AWS Lambda atau Amazon Data Firehose berdasarkan field payload JSON', 'Filter isi JSON serverless -> EventBridge rules']
    ],
    tip: {
      en: 'Real-time third-party SaaS events routed by JSON content without webhook servers -> Amazon EventBridge partner event bus.',
      id: 'Event SaaS pihak ketiga real-time dirutekan berdasarkan isi JSON tanpa server webhook -> EventBridge partner event bus.'
    }
  },
  {
    id: 'dea-d1-37',
    domain: 1,
    task: '1.4',
    source: 'https://docs.aws.amazon.com/glue/latest/dg/aws-glue-programming-etl-partitions.html',
    q: {
      en: 'An AWS Glue PySpark job reads a 5 TB Amazon S3 Parquet table cataloged in the AWS Glue Data Catalog and partitioned by year, month, and day, but only needs yesterday’s data. Currently the job loads the full DynamicFrame and filters rows afterward, causing long runtimes and high costs. How should the data engineer optimize the read?',
      id: 'Sebuah job AWS Glue PySpark membaca tabel Parquet Amazon S3 5 TB di AWS Glue Data Catalog yang dipartisi menurut year, month, dan day, padahal hanya butuh data kemarin. Saat ini job memuat seluruh DynamicFrame lalu memfilter baris setelahnya, sehingga lambat dan mahal. Bagaimana data engineer mengoptimalkan pembacaan ini?'
    },
    options: [
      { en: 'Pass a push_down_predicate when creating the Glue DynamicFrame to prune unneeded S3 partitions.', id: 'Sertakan push_down_predicate saat membuat Glue DynamicFrame untuk memangkas partisi S3 yang tidak perlu.' },
      { en: 'Enable AWS Glue Job Bookmarks so the job reads only partitions from the previous calendar day.', id: 'Aktifkan AWS Glue Job Bookmarks agar job hanya membaca partisi dari satu hari kalender sebelumnya.' },
      { en: 'Convert the DynamicFrame to a Spark DataFrame first and call cache() before filtering by date.', id: 'Ubah DynamicFrame ke Spark DataFrame dulu lalu panggil cache() sebelum memfilter berdasarkan tanggal.' },
      { en: 'Run an AWS Glue crawler immediately before the job so Spark skips historical Parquet files.', id: 'Jalankan AWS Glue crawler tepat sebelum job agar Spark melewati file Parquet historis.' }
    ],
    answer: 0,
    why: {
      en: 'Specifying push_down_predicate on create_dynamic_frame.from_catalog filters directly against partition keys in the Glue Data Catalog before S3 listing or reading, so Glue scans only yesterday’s partition instead of all 5 TB.',
      id: 'Memasang push_down_predicate pada create_dynamic_frame.from_catalog menyaring langsung kunci partisi di Glue Data Catalog sebelum mendaftar atau membaca S3, sehingga Glue hanya memindai partisi kemarin alih-alih 5 TB penuh.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'Job Bookmarks track newly added files since the last run rather than letting a job target a specific date partition like yesterday.', id: 'Job Bookmarks melacak file baru sejak eksekusi terakhir, bukan memilih partisi tanggal tertentu secara selektif.' },
      { en: 'Caching the full 5 TB DataFrame before filtering still reads every partition from S3 and consumes massive executor memory.', id: 'Melakukan cache() pada DataFrame 5 TB penuh tetap membaca seluruh partisi dari S3 dan menghabiskan memori executor.' },
      { en: 'A Glue crawler only updates table and partition metadata in the catalog; it does not prune partitions read by the PySpark script.', id: 'Glue crawler hanya memperbarui metadata tabel dan partisi di katalog, bukan menyaring partisi yang dibaca skrip PySpark.' }
    ],
    keywords: [
      ['partitioned by year, month, and day, but only needs yesterday’s data', 'dipartisi menurut year, month, dan day, padahal hanya butuh data kemarin', 'Prune partisi sebelum baca S3 -> push_down_predicate'],
      ['loads the full DynamicFrame and filters rows afterward', 'memuat seluruh DynamicFrame lalu memfilter baris setelahnya', 'Gunakan push_down_predicate pada create_dynamic_frame.from_catalog']
    ],
    tip: {
      en: 'Prune S3 partitions before Glue DynamicFrame reads them -> push_down_predicate.',
      id: 'Pangkas partisi S3 sebelum dibaca Glue DynamicFrame -> push_down_predicate.'
    }
  },
  {
    id: 'dea-d1-38',
    domain: 1,
    task: '1.4',
    source: 'https://docs.aws.amazon.com/emr/latest/ReleaseGuide/emr-spark-performance.html',
    q: {
      en: 'An Apache Spark job on Amazon EMR joins a 1.5 TB sales fact table with a 25 MB country lookup table. The Spark UI shows heavy network shuffle and slow sort-merge join stages across executors. Which code optimization reduces shuffle and speeds up this join MOST effectively?',
      id: 'Sebuah job Apache Spark di Amazon EMR menggabungkan tabel fakta penjualan 1,5 TB dengan tabel referensi negara 25 MB. Spark UI menunjukkan network shuffle besar dan tahap sort-merge join yang lambat di seluruh executor. Optimasi kode mana yang mengurangi shuffle dan mempercepat join ini PALING efektif?'
    },
    options: [
      { en: 'Call coalesce on both tables into a single partition before running the join operation.', id: 'Panggil coalesce pada kedua tabel menjadi satu partisi sebelum menjalankan operasi join.' },
      { en: 'Apply a broadcast join hint on the 25 MB lookup table so each executor joins locally.', id: 'Terapkan hint broadcast join pada tabel referensi 25 MB agar tiap executor melakukan join lokal.' },
      { en: 'Write both tables to HDFS as uncompressed CSV files and disable Adaptive Query Execution.', id: 'Tulis kedua tabel ke HDFS sebagai file CSV tanpa kompresi lalu matikan Adaptive Query Execution.' },
      { en: 'Call collect on the 1.5 TB sales table to perform the lookup join in driver memory.', id: 'Panggil collect pada tabel penjualan 1,5 TB untuk melakukan join referensi di memori driver.' }
    ],
    answer: 1,
    why: {
      en: 'Wrapping the small 25 MB lookup DataFrame with a broadcast join hint replicates that tiny table to every Spark executor in memory, replacing the expensive sort-merge shuffle of the 1.5 TB fact table with fast local hash joins.',
      id: 'Memakai hint broadcast join pada tabel referensi 25 MB menyalin tabel kecil tersebut ke memori tiap executor Spark, menggantikan sort-merge shuffle mahal atas tabel fakta 1,5 TB dengan hash join lokal yang sangat cepat.'
    },
    wrong: [
      { en: 'Coalescing 1.5 TB into a single partition eliminates parallelism and crashes a single executor with OutOfMemory errors.', id: 'Menggabungkan 1,5 TB ke satu partisi menghancurkan paralelisme dan membuat satu executor langsung crash OutOfMemory.' },
      { en: '', id: '' },
      { en: 'Converting to uncompressed CSV increases I/O and disabling Adaptive Query Execution removes Spark’s runtime join and skew optimizations.', id: 'Mengubah ke CSV tanpa kompresi memperbesar I/O dan mematikan Adaptive Query Execution menghilangkan optimasi join Spark.' },
      { en: 'Calling collect on 1.5 TB pulls the entire fact table onto the single driver node, causing immediate driver OutOfMemory failure.', id: 'Memanggil collect pada 1,5 TB menarik seluruh tabel fakta ke node driver tunggal sehingga langsung gagal OutOfMemory.' }
    ],
    keywords: [
      ['1.5 TB sales fact table with a 25 MB country lookup table', 'tabel fakta penjualan 1,5 TB dengan tabel referensi negara 25 MB', 'Join tabel raksasa + tabel kecil -> Spark Broadcast Join'],
      ['heavy network shuffle', 'network shuffle besar', 'Broadcast tabel kecil ke semua executor menghilangkan shuffle tabel besar']
    ],
    tip: {
      en: 'Spark join of huge fact table + small lookup table -> broadcast join hint to eliminate network shuffle.',
      id: 'Join Spark tabel fakta besar + tabel lookup kecil -> hint broadcast join untuk menghilangkan network shuffle.'
    }
  },
  {
    id: 'dea-d1-39',
    domain: 1,
    task: '1.4',
    source: 'https://docs.aws.amazon.com/lambda/latest/dg/configuration-filesystem.html',
    q: {
      en: 'A serverless validation pipeline uses AWS Lambda to inspect incoming genomic archives that extract to 25 GB on disk and must share persistent POSIX reference files across concurrent Lambda invocations inside a VPC. Because Lambda ephemeral storage maxes out at 10 GB, how should the data engineer meet this requirement?',
      id: 'Sebuah pipeline validasi serverless memakai AWS Lambda untuk memeriksa arsip genomik yang diekstrak menjadi 25 GB di disk dan harus berbagi file referensi POSIX persisten lintas invokasi Lambda serentak di dalam VPC. Karena penyimpanan sementara Lambda maksimal 10 GB, bagaimana data engineer memenuhi syarat ini?'
    },
    options: [
      { en: 'Raise Lambda memory to 10,240 MB so ephemeral storage automatically expands beyond 25 GB.', id: 'Naikkan memori Lambda ke 10.240 MB agar penyimpanan sementara otomatis meluas melebihi 25 GB.' },
      { en: 'Attach an Amazon EBS gp3 volume directly to the Lambda function execution environment.', id: 'Pasang volume Amazon EBS gp3 langsung ke lingkungan eksekusi fungsi Lambda.' },
      { en: 'Mount an Amazon EFS file system to the VPC-connected Lambda function via an Access Point.', id: 'Mount sistem file Amazon EFS ke fungsi Lambda di VPC melalui Access Point.' },
      { en: 'Package the 25 GB reference files inside a Lambda layer shared across concurrent invocations.', id: 'Kemas file referensi 25 GB di dalam Lambda layer yang dibagikan lintas invokasi serentak.' }
    ],
    answer: 2,
    why: {
      en: 'Lambda /tmp ephemeral storage is capped at 10,240 MB (10 GB) and is not shared across execution environments. Mounting an Amazon EFS file system via an EFS Access Point gives VPC-connected Lambda functions elastic, persistent, shared POSIX storage well beyond 25 GB.',
      id: 'Penyimpanan sementara /tmp Lambda dibatasi maksimal 10.240 MB (10 GB) dan tidak dibagikan antar lingkungan eksekusi. Me-mount Amazon EFS lewat EFS Access Point memberi fungsi Lambda di VPC penyimpanan POSIX elastis, persisten, dan bersama jauh melampaui 25 GB.'
    },
    wrong: [
      { en: 'Lambda ephemeral /tmp storage has a hard 10 GB maximum regardless of memory configuration and is not shared across concurrent invocations.', id: 'Batas keras /tmp Lambda tetap 10 GB berapa pun alokasi memorinya, dan tidak dibagikan lintas invokasi serentak.' },
      { en: 'Amazon EBS volumes attach to EC2 instances and cannot be mounted directly onto AWS Lambda functions.', id: 'Volume Amazon EBS hanya bisa dipasang ke instance EC2 dan tidak bisa di-mount langsung ke AWS Lambda.' },
      { en: '', id: '' },
      { en: 'Lambda deployment packages plus layers have a 250 MB unzipped limit and are read-only, so they cannot hold 25 GB of extracted scratch data.', id: 'Paket deployment plus Lambda layer dibatasi 250 MB saat diekstrak dan bersifat read-only sehingga tidak bisa menampung 25 GB.' }
    ],
    keywords: [
      ['extract to 25 GB on disk', 'diekstrak menjadi 25 GB di disk', 'Melampaui batas /tmp 10 GB Lambda -> mount Amazon EFS'],
      ['share persistent POSIX reference files across concurrent Lambda invocations', 'berbagi file referensi POSIX persisten lintas invokasi Lambda serentak', 'Amazon EFS via Access Point untuk Lambda di VPC']
    ],
    tip: {
      en: 'Lambda needs > 10 GB disk or shared persistent POSIX files across invocations -> mount Amazon EFS via Access Point.',
      id: 'Lambda butuh disk > 10 GB atau file POSIX persisten bersama lintas invokasi -> mount Amazon EFS lewat Access Point.'
    }
  },
  {
    id: 'dea-d1-40',
    domain: 1,
    task: '1.4',
    source: 'https://docs.aws.amazon.com/lambda/latest/dg/provisioned-concurrency.html',
    q: {
      en: 'A real-time fraud scoring API backed by AWS Lambda exhibits 2-second latency spikes on the first requests after idle periods due to Python package initialization. The business requires consistent sub-100 ms responses at all times. What should the data engineer configure?',
      id: 'Sebuah API penilaian fraud real-time berbasis AWS Lambda mengalami lonjakan latensi 2 detik pada request pertama setelah periode sepi akibat inisialisasi paket Python. Bisnis mewajibkan respons konsisten di bawah 100 ms setiap saat. Apa yang harus dikonfigurasi data engineer?'
    },
    options: [
      { en: 'Set Lambda Reserved Concurrency to 50 so execution slots stay dedicated to the fraud API.', id: 'Atur Lambda Reserved Concurrency ke 50 agar slot eksekusi tetap khusus untuk API fraud.' },
      { en: 'Move Python library imports inside the Lambda handler so each request runs in a fresh context.', id: 'Pindahkan impor paket Python ke dalam handler Lambda agar tiap request berjalan di konteks baru.' },
      { en: 'Increase Lambda ephemeral storage to 10 GB and set function timeout to 30 minutes.', id: 'Naikkan penyimpanan sementara Lambda ke 10 GB lalu atur timeout fungsi ke 30 menit.' },
      { en: 'Enable Lambda Provisioned Concurrency and initialize SDK clients outside the handler function.', id: 'Aktifkan Lambda Provisioned Concurrency lalu inisialisasi klien SDK di luar fungsi handler.' }
    ],
    answer: 3,
    why: {
      en: 'Lambda Provisioned Concurrency keeps a configured number of execution environments pre-initialized and warm, eliminating cold-start spikes after idle periods. Keeping imports and SDK/database client initialization outside the handler ensures warm environments reuse them across requests.',
      id: 'Lambda Provisioned Concurrency menjaga sejumlah lingkungan eksekusi tetap terinisialisasi dan hangat, menghilangkan lonjakan cold start setelah periode sepi. Menaruh impor dan inisialisasi klien SDK/DB di luar handler memastikan invokasi hangat langsung memakainya ulang.'
    },
    wrong: [
      { en: 'Reserved Concurrency guarantees and caps maximum concurrency, but it does not pre-warm execution environments or prevent cold starts.', id: 'Reserved Concurrency hanya menjamin dan membatasi konkurensi maksimum, tidak menghangatkan lingkungan atau mencegah cold start.' },
      { en: 'Putting imports inside the handler forces re-initialization on every invocation, making latency worse instead of better.', id: 'Menaruh impor di dalam handler memaksa inisialisasi ulang di tiap request sehingga latensi justru makin lambat.' },
      { en: 'Larger /tmp storage and longer timeouts do not prevent cold starts during package initialization.', id: 'Menambah /tmp dan timeout tidak menghilangkan cold start saat inisialisasi paket.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['first requests after idle periods', 'request pertama setelah periode sepi', 'Lonjakan cold start Lambda -> Provisioned Concurrency'],
      ['consistent sub-100 ms responses', 'respons konsisten di bawah 100 ms', 'Pre-warmed environment + init SDK di luar handler']
    ],
    tip: {
      en: 'Eliminate Lambda cold starts -> Provisioned Concurrency + init outside handler. Cap max concurrency -> Reserved Concurrency.',
      id: 'Hilangkan cold start Lambda -> Provisioned Concurrency + init di luar handler. Batasi paralel maks -> Reserved Concurrency.'
    }
  },
  {
    id: 'dea-d1-41',
    domain: 1,
    task: '1.4',
    source: 'https://docs.aws.amazon.com/lambda/latest/dg/configuration-memory.html',
    q: {
      en: 'A CPU-intensive AWS Lambda data-parsing function configured with 512 MB of memory takes 12 seconds per invocation. Profiling shows peak memory stays below 300 MB while CPU stays saturated at 100%. How can the data engineer cut execution duration with the LEAST code change?',
      id: 'Sebuah fungsi AWS Lambda pemroses data yang intensif CPU dengan memori 512 MB memakan waktu 12 detik per invokasi. Profiling menunjukkan puncak memori di bawah 300 MB sementara CPU penuh di 100%. Bagaimana data engineer memangkas durasi eksekusi dengan perubahan kode PALING sedikit?'
    },
    options: [
      { en: 'Increase the configured Lambda memory allocation to scale proportional vCPU power.', id: 'Naikkan alokasi memori Lambda yang dikonfigurasi untuk meningkatkan tenaga vCPU secara proporsional.' },
      { en: 'Lower the configured Lambda memory to 384 MB to match actual peak memory consumption.', id: 'Turunkan alokasi memori Lambda ke 384 MB agar sesuai dengan pemakaian memori puncak sebenarnya.' },
      { en: 'Increase Lambda ephemeral /tmp storage to 10 GB to accelerate local CPU processing.', id: 'Naikkan penyimpanan sementara /tmp Lambda ke 10 GB untuk mempercepat pemrosesan CPU lokal.' },
      { en: 'Configure Lambda Reserved Concurrency to 100 so each invocation uses multiple CPU cores.', id: 'Atur Lambda Reserved Concurrency ke 100 agar setiap invokasi memakai banyak core CPU.' }
    ],
    answer: 0,
    why: {
      en: 'AWS Lambda allocates vCPU power and network bandwidth proportionally to configured memory (1 full vCPU at 1,769 MB, scaling up to 6 vCPUs at 10,240 MB). Raising memory speeds up CPU-bound functions with zero code changes and often keeps total cost similar or lower.',
      id: 'AWS Lambda mengalokasikan tenaga vCPU dan bandwidth jaringan secara proporsional dengan memori yang diatur (1 vCPU penuh di 1.769 MB, hingga 6 vCPU di 10.240 MB). Menaikkan memori langsung mempercepat fungsi berat CPU tanpa ubah kode.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'Lowering memory reduces proportional vCPU allocation, making a CPU-bound function take even longer.', id: 'Menurunkan memori ikut menurunkan jatah vCPU secara proporsional sehingga fungsi berat CPU berjalan makin lama.' },
      { en: 'Increasing ephemeral /tmp disk size provides more scratch space, not additional vCPU compute capacity.', id: 'Menaikkan ukuran disk sementara /tmp hanya menambah ruang file, bukan tenaga komputasi vCPU.' },
      { en: 'Reserved Concurrency sets how many invocations can run simultaneously, not how many vCPUs a single invocation receives.', id: 'Reserved Concurrency mengatur jumlah invokasi bersamaan, bukan jumlah vCPU per satu invokasi.' }
    ],
    keywords: [
      ['CPU stays saturated at 100%', 'CPU penuh di 100%', 'Fungsi Lambda CPU-bound -> naikkan alokasi memory'],
      ['LEAST code change', 'perubahan kode PALING sedikit', 'vCPU Lambda naik proporsional bersama memory (maks 10.240 MB)']
    ],
    tip: {
      en: 'CPU-bound AWS Lambda -> raise memory allocation (vCPU scales proportionally up to 10,240 MB).',
      id: 'AWS Lambda berat di CPU -> naikkan memori (vCPU ikut naik proporsional sampai 10.240 MB).'
    }
  },
  {
    id: 'dea-d1-42',
    domain: 1,
    task: '1.4',
    source: 'https://docs.aws.amazon.com/serverless-application-model/latest/developerguide/what-is-sam.html',
    q: {
      en: 'A data engineering team wants to package, locally test, and deploy a serverless data pipeline made of AWS Lambda functions, AWS Step Functions state machines, Amazon EventBridge rules, and Amazon DynamoDB tables across dev, staging, and prod accounts using concise serverless templates. Which AWS tool is purpose-built for this?',
      id: 'Tim data engineering ingin mengemas, menguji secara lokal, dan men-deploy pipeline data serverless berisi fungsi AWS Lambda, state machine AWS Step Functions, aturan Amazon EventBridge, dan tabel Amazon DynamoDB lintas akun dev, staging, dan prod memakai template serverless ringkas. Alat AWS mana yang dirancang khusus untuk ini?'
    },
    options: [
      { en: 'AWS Systems Manager Automation runbooks for serverless pipelines', id: 'AWS Systems Manager Automation runbooks untuk pipeline serverless' },
      { en: 'AWS Serverless Application Model (AWS SAM)', id: 'AWS Serverless Application Model (AWS SAM)' },
      { en: 'AWS CloudFormation StackSets for multi-account templates', id: 'AWS CloudFormation StackSets untuk template lintas akun' },
      { en: 'AWS CodeDeploy deployment groups for Lambda aliases', id: 'AWS CodeDeploy deployment groups untuk alias Lambda' }
    ],
    answer: 1,
    why: {
      en: 'AWS SAM extends AWS CloudFormation with concise serverless resource syntax (functions, APIs, state machines, simple tables) and provides the SAM CLI (sam local, sam build, sam deploy) for local testing and repeatable packaging/deployment across environments.',
      id: 'AWS SAM memperluas AWS CloudFormation dengan sintaks resource serverless yang ringkas (fungsi, API, state machine, tabel) serta menyediakan SAM CLI (sam local, sam build, sam deploy) untuk pengujian lokal dan deployment berulang lintas environment.'
    },
    wrong: [
      { en: 'Systems Manager Automation runs operational maintenance runbooks rather than packaging and locally testing serverless templates.', id: 'Systems Manager Automation menjalankan runbook operasional, bukan mengemas dan menguji template serverless secara lokal.' },
      { en: '', id: '' },
      { en: 'CloudFormation StackSets deploy raw CloudFormation templates across accounts, but lack SAM’s concise serverless shorthand and local testing CLI.', id: 'CloudFormation StackSets men-deploy template CloudFormation mentah lintas akun tanpa sintaks ringkas serverless dan CLI uji lokal milik SAM.' },
      { en: 'AWS CodeDeploy automates application rollouts and traffic shifting, not serverless template authoring or local function testing.', id: 'AWS CodeDeploy mengotomatisasi rollout aplikasi, bukan penulisan template serverless atau pengujian fungsi secara lokal.' }
    ],
    keywords: [
      ['package, locally test, and deploy a serverless data pipeline', 'mengemas, menguji secara lokal, dan men-deploy pipeline data serverless', 'SAM CLI (sam local / build / deploy) -> AWS SAM'],
      ['concise serverless templates', 'template serverless ringkas', 'Ekstensi CloudFormation khusus serverless -> AWS SAM']
    ],
    tip: {
      en: 'Package, test locally, and deploy serverless Lambda/Step Functions/DynamoDB pipelines -> AWS SAM.',
      id: 'Kemas, uji lokal, dan deploy pipeline serverless (Lambda/Step Functions/DynamoDB) -> AWS SAM.'
    }
  },
  {
    id: 'dea-d1-43',
    domain: 1,
    task: '1.4',
    source: 'https://docs.aws.amazon.com/cdk/v2/guide/home.html',
    q: {
      en: 'An organization wants to provision identical Amazon S3 buckets, AWS Glue jobs, IAM roles, and Amazon Redshift Serverless namespaces across dev, test, and prod environments using Python classes with reusable constructs and IDE type checking instead of raw JSON or YAML templates. Which AWS IaC tool fits BEST?',
      id: 'Sebuah organisasi ingin membangun bucket Amazon S3, job AWS Glue, IAM role, dan namespace Amazon Redshift Serverless yang identik di environment dev, test, dan prod memakai kelas Python dengan konstruksi reusable dan pengecekan tipe IDE tanpa template JSON atau YAML mentah. Alat IaC AWS mana yang PALING cocok?'
    },
    options: [
      { en: 'AWS CloudFormation YAML templates', id: 'Template YAML AWS CloudFormation' },
      { en: 'AWS Serverless Application Model (AWS SAM)', id: 'AWS Serverless Application Model (AWS SAM)' },
      { en: 'AWS Cloud Development Kit (AWS CDK)', id: 'AWS Cloud Development Kit (AWS CDK)' },
      { en: 'AWS CLI Bash provisioning scripts', id: 'Skrip provisioning Bash AWS CLI' }
    ],
    answer: 2,
    why: {
      en: 'AWS CDK lets teams model reusable infrastructure constructs in familiar programming languages such as Python, TypeScript, Java, or Go with full IDE type checking, then synthesizes them into CloudFormation templates for repeatable deployments.',
      id: 'AWS CDK memungkinkan tim menyusun konstruksi infrastruktur reusable dalam bahasa pemrograman seperti Python, TypeScript, Java, atau Go lengkap dengan pengecekan tipe IDE, lalu mensintesisnya menjadi template CloudFormation untuk deployment berulang.'
    },
    wrong: [
      { en: 'CloudFormation templates require authoring raw YAML or JSON directly, violating the requirement to define infrastructure in Python.', id: 'Template CloudFormation mengharuskan penulisan YAML atau JSON mentah, melanggar syarat memakai kelas Python.' },
      { en: 'AWS SAM uses YAML/JSON shorthand templates rather than Python construct classes with IDE type checking.', id: 'AWS SAM memakai template ringkas YAML/JSON, bukan kelas konstruksi Python dengan pengecekan tipe IDE.' },
      { en: '', id: '' },
      { en: 'Imperative Bash CLI scripts lack declarative state tracking, rollback guarantees, and reusable IaC constructs.', id: 'Skrip Bash CLI bersifat imperatif tanpa pelacakan state deklaratif, rollback otomatis, maupun konstruksi IaC reusable.' }
    ],
    keywords: [
      ['using Python classes with reusable constructs', 'memakai kelas Python dengan konstruksi reusable', 'IaC dengan bahasa pemrograman -> AWS CDK'],
      ['instead of raw JSON or YAML templates', 'tanpa template JSON atau YAML mentah', 'AWS CDK sintesis kode ke CloudFormation']
    ],
    tip: {
      en: 'IaC in YAML/JSON -> CloudFormation; IaC in Python/TypeScript/Java -> AWS CDK; serverless shorthand -> AWS SAM.',
      id: 'IaC YAML/JSON -> CloudFormation; IaC Python/TypeScript -> AWS CDK; khusus serverless -> AWS SAM.'
    }
  },
  {
    id: 'dea-d1-44',
    domain: 1,
    task: '1.4',
    source: 'https://docs.aws.amazon.com/codepipeline/latest/userguide/welcome.html',
    q: {
      en: 'A data team repeatedly breaks production ETL jobs because engineers upload PySpark scripts directly to the production Amazon S3 scripts bucket without automated unit tests or peer reviews. Which release workflow on AWS enforces software engineering best practices?',
      id: 'Sebuah tim data berulang kali merusak job ETL produksi karena engineer mengunggah skrip PySpark langsung ke bucket skrip Amazon S3 produksi tanpa unit test otomatis atau peer review. Alur rilis di AWS mana yang menerapkan software engineering best practices?'
    },
    options: [
      { en: 'Enable Amazon S3 Versioning on the production scripts bucket so engineers can roll back manual uploads.', id: 'Aktifkan Amazon S3 Versioning di bucket skrip produksi agar engineer bisa mengembalikan unggahan manual.' },
      { en: 'Run AWS CloudFormation drift detection nightly against the production AWS Glue job definitions.', id: 'Jalankan AWS CloudFormation drift detection tiap malam pada definisi job AWS Glue produksi.' },
      { en: 'Schedule an AWS Lambda function to copy scripts from a shared developer S3 bucket to production daily.', id: 'Jadwalkan fungsi AWS Lambda untuk menyalin skrip dari bucket S3 developer ke produksi setiap hari.' },
      { en: 'Use Git pull requests with AWS CodePipeline and AWS CodeBuild to test before staging and prod deploy.', id: 'Gunakan pull request Git dengan AWS CodePipeline dan AWS CodeBuild untuk uji otomatis sebelum deploy.' }
    ],
    answer: 3,
    why: {
      en: 'Keeping PySpark scripts and IaC in Git with pull-request reviews and automating builds, unit/data tests, and staged deployments via AWS CodePipeline and AWS CodeBuild prevents untested code from reaching production.',
      id: 'Menyimpan skrip PySpark dan IaC di Git dengan review pull request lalu mengotomatisasi build, unit/data test, serta deployment bertahap lewat AWS CodePipeline dan AWS CodeBuild mencegah kode belum teruji masuk ke produksi.'
    },
    wrong: [
      { en: 'S3 Versioning helps recover previous file versions after an outage, but it does not enforce peer review or automated testing before deployment.', id: 'S3 Versioning hanya membantu mengembalikan versi file setelah gangguan, tidak menegakkan peer review atau tes otomatis sebelum deploy.' },
      { en: 'Drift detection spots out-of-band infrastructure edits after they happen; it does not run PySpark unit tests or enforce pull-request reviews.', id: 'Drift detection hanya mendeteksi perubahan infrastruktur setelah terjadi, bukan menjalankan unit test PySpark atau peer review.' },
      { en: 'Scheduled S3-to-S3 copying still promotes unreviewed and untested scripts directly into production.', id: 'Menyalin otomatis antar bucket S3 tetap mendorong skrip tanpa review dan tanpa tes ke produksi.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['without automated unit tests or peer reviews', 'tanpa unit test otomatis atau peer review', 'CI/CD penuh -> Git PR + AWS CodePipeline + AWS CodeBuild'],
      ['software engineering best practices', 'software engineering best practices', 'Otomatisasi test dan deploy bertahap staging -> prod']
    ],
    tip: {
      en: 'Safe data pipeline releases -> Git PR reviews + AWS CodePipeline + AWS CodeBuild automated tests + IaC deploy.',
      id: 'Rilis pipeline data aman -> review PR Git + AWS CodePipeline + tes otomatis AWS CodeBuild + deploy IaC.'
    }
  },
  {
    id: 'dea-d1-45',
    domain: 1,
    task: '1.4',
    source: 'https://docs.aws.amazon.com/emr/latest/ReleaseGuide/emr-spark-performance.html',
    q: {
      en: 'A PySpark transformation on AWS Glue applies a custom Python User-Defined Function to clean strings across 500 million rows, and the job takes 45 minutes. Profiling shows most CPU time goes to row-by-row serialization between the JVM and Python workers. How can the data engineer optimize the code MOST effectively?',
      id: 'Sebuah transformasi PySpark di AWS Glue memakai Python User-Defined Function kustom untuk membersihkan string pada 500 juta baris, sehingga job memakan waktu 45 menit. Profiling menunjukkan sebagian besar waktu CPU habis untuk serialisasi baris per baris antara JVM dan worker Python. Bagaimana data engineer mengoptimalkan kode ini PALING efektif?'
    },
    options: [
      { en: 'Replace the scalar Python UDF with native Spark SQL functions or Arrow-backed Pandas UDFs.', id: 'Ganti Python UDF skalar dengan fungsi bawaan Spark SQL atau Pandas UDF berbasis Apache Arrow.' },
      { en: 'Cache the 500-million-row DataFrame in executor memory before invoking the custom Python UDF.', id: 'Simpan DataFrame 500 juta baris ke cache memori executor sebelum memanggil Python UDF kustom.' },
      { en: 'Repartition the DataFrame into a single partition so fewer Python worker processes are spawned.', id: 'Repartisi DataFrame menjadi satu partisi agar lebih sedikit proses worker Python yang dibuat.' },
      { en: 'Call collect on the DataFrame to run native Python string methods directly on the Spark driver.', id: 'Panggil collect pada DataFrame untuk menjalankan metode string Python langsung di driver Spark.' }
    ],
    answer: 0,
    why: {
      en: 'Scalar Python UDFs are black boxes to the Spark Catalyst optimizer and incur heavy row-by-row JVM-to-Python serialization. Rewriting them with built-in pyspark.sql.functions executes natively inside the JVM, and vectorized Pandas UDFs use Apache Arrow to cut serialization overhead dramatically.',
      id: 'Python UDF skalar tidak bisa dioptimalkan oleh Spark Catalyst dan memicu serialisasi JVM-ke-Python yang berat tiap baris. Menggantinya dengan fungsi bawaan pyspark.sql.functions mengeksekusinya langsung di JVM, dan Pandas UDF memakai Apache Arrow untuk memangkas overhead serialisasi secara besar.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'Caching the DataFrame still sends all 500 million rows through the same row-by-row JVM-to-Python serialization bottleneck.', id: 'Melakukan cache DataFrame tetap melewatkan seluruh 500 juta baris melalui bottleneck serialisasi JVM-ke-Python yang sama.' },
      { en: 'Collapsing to a single partition destroys distributed parallelism across workers and causes severe slowdown or OOM errors.', id: 'Memperkecil menjadi satu partisi menghancurkan paralelisme terdistribusi sehingga job jauh lebih lambat atau OOM.' },
      { en: 'Calling collect pulls 500 million rows onto the single driver node, crashing the job with OutOfMemory errors.', id: 'Memanggil collect menarik 500 juta baris ke satu node driver hingga job langsung crash OutOfMemory.' }
    ],
    keywords: [
      ['row-by-row serialization between the JVM and Python workers', 'serialisasi baris per baris antara JVM dan worker Python', 'Hindari Python UDF skalar -> pakai pyspark.sql.functions atau Pandas UDF'],
      ['clean strings across 500 million rows', 'membersihkan string pada 500 juta baris', 'Eksekusi native Spark Catalyst JVM / Apache Arrow']
    ],
    tip: {
      en: 'Slow PySpark scalar Python UDF -> replace with native pyspark.sql.functions or Arrow-backed Pandas UDFs.',
      id: 'PySpark Python UDF skalar lambat -> ganti dengan fungsi bawaan pyspark.sql.functions atau Pandas UDF (Arrow).'
    }
  },
  {
    id: 'dea-d1-46',
    domain: 1,
    task: '1.4',
    source: 'https://docs.aws.amazon.com/neptune/latest/userguide/intro.html',
    q: {
      en: 'A data architect needs to model execution dependencies across 80 ETL jobs without circular loops while tracking multi-hop upstream-to-downstream data lineage across shared datasets. Which fundamental data structure naturally models both loop-free workflow dependencies and multi-hop lineage relationships?',
      id: 'Seorang arsitek data perlu memodelkan ketergantungan eksekusi di antara 80 job ETL tanpa siklus melingkar sekaligus melacak data lineage multi-hop dari hulu ke hilir lintas dataset bersama. Struktur data dasar mana yang secara alami memodelkan dependensi workflow tanpa siklus dan relasi lineage multi-hop ini?'
    },
    options: [
      { en: 'A hash table mapping single keys to values', id: 'Hash table yang memetakan satu kunci ke nilai' },
      { en: 'A directed acyclic graph of nodes and edges', id: 'Directed acyclic graph berisi node dan edge' },
      { en: 'A balanced binary search tree of sorted keys', id: 'Balanced binary search tree berisi kunci terurut' },
      { en: 'A double-ended queue storing sequential tasks', id: 'Double-ended queue yang menyimpan tugas berurutan' }
    ],
    answer: 1,
    why: {
      en: 'Graph data structures (specifically a Directed Acyclic Graph, or DAG, of nodes and directed edges) naturally represent many-to-many ETL task dependencies without cycles as well as multi-hop upstream/downstream lineage. The same structure is used by Airflow, Spark DAGs, and Amazon Neptune.',
      id: 'Struktur data graph (khususnya Directed Acyclic Graph / DAG yang terdiri dari node dan directed edge) secara alami memodelkan dependensi banyak-ke-banyak job ETL tanpa siklus sekaligus data lineage multi-hop, yang juga mendasari Airflow, Spark DAG, dan Amazon Neptune.'
    },
    wrong: [
      { en: 'A hash table provides fast key-value lookups, but it does not natively model or traverse multi-hop cyclic/acyclic dependency relationships.', id: 'Hash table cepat untuk pencarian key-value, tetapi tidak secara alami memodelkan penelusuran dependensi multi-hop.' },
      { en: '', id: '' },
      { en: 'A tree restricts every child node to a single parent, so it cannot model fan-in where one job or dataset depends on multiple upstream sources.', id: 'Tree membatasi setiap child hanya punya satu parent, sehingga tidak bisa memodelkan fan-in dari banyak sumber hulu sekaligus.' },
      { en: 'A queue orders items linearly and cannot represent branching parallel dependencies or many-to-many lineage.', id: 'Queue hanya mengurutkan item secara linear dan tidak bisa merepresentasikan cabang dependensi paralel atau lineage banyak-ke-banyak.' }
    ],
    keywords: [
      ['execution dependencies across 80 ETL jobs without circular loops', 'ketergantungan eksekusi di antara 80 job ETL tanpa siklus melingkar', 'Workflow DAG -> directed acyclic graph'],
      ['multi-hop upstream-to-downstream data lineage', 'data lineage multi-hop dari hulu ke hilir', 'Relasi node & edge banyak-ke-banyak -> graph']
    ],
    tip: {
      en: 'Many-to-many workflow dependencies (DAGs) & multi-hop lineage -> Graph. Single-parent hierarchy & DB indexes -> Tree.',
      id: 'Dependensi workflow banyak-ke-banyak (DAG) & lineage multi-hop -> Graph. Hierarki satu parent & indeks DB -> Tree.'
    }
  },
  // ===================== DOMAIN 2: Data Store Management =====================
  {
    id: 'dea-d2-01',
    domain: 2,
    task: '2.1',
    source: 'https://docs.aws.amazon.com/redshift/latest/dg/c-using-spectrum.html',
    q: {
      en: 'An analytics team stores 2 years of active financial records in Amazon Redshift and 10 years of historical Apache Parquet archives in Amazon S3. Analysts periodically join active Redshift tables with the 10-year S3 archive using standard SQL without loading the archive into Redshift managed storage. Which feature meets this need?',
      id: 'Tim analitik menyimpan 2 tahun data keuangan aktif di Amazon Redshift dan 10 tahun arsip Apache Parquet historis di Amazon S3. Para analis berkala menggabungkan tabel aktif Redshift dengan arsip S3 10 tahun memakai SQL standar tanpa memuat arsip ke penyimpanan terkelola Redshift. Fitur mana yang memenuhi kebutuhan ini?'
    },
    options: [
      { en: 'Amazon Redshift Federated Queries', id: 'Amazon Redshift Federated Queries' },
      { en: 'Amazon Redshift Data Sharing', id: 'Amazon Redshift Data Sharing' },
      { en: 'Amazon Redshift Spectrum', id: 'Amazon Redshift Spectrum' },
      { en: 'Amazon Redshift UNLOAD', id: 'Amazon Redshift UNLOAD' }
    ],
    answer: 2,
    why: {
      en: 'Amazon Redshift Spectrum queries exabytes of structured and semi-structured data directly in Amazon S3 through external tables registered in the AWS Glue Data Catalog, letting analysts join S3 Parquet archives with local Redshift tables without loading the archive into Redshift storage.',
      id: 'Amazon Redshift Spectrum menjalankan query SQL langsung pada data di Amazon S3 lewat external table di AWS Glue Data Catalog, sehingga analis bisa men-join arsip Parquet S3 dengan tabel lokal Redshift tanpa memuat arsip ke penyimpanan Redshift.'
    },
    wrong: [
      { en: 'Redshift Federated Queries query live operational relational databases (Amazon RDS and Aurora PostgreSQL or MySQL), not Parquet archives in Amazon S3.', id: 'Redshift Federated Queries men-query database relasional operasional (RDS dan Aurora PostgreSQL/MySQL) secara live, bukan file Parquet di S3.' },
      { en: 'Redshift Data Sharing shares live read-only data across Redshift clusters or Serverless workgroups rather than querying external S3 Parquet archives.', id: 'Redshift Data Sharing berbagi data live antar cluster atau workgroup Redshift, bukan membaca arsip Parquet eksternal di S3.' },
      { en: '', id: '' },
      { en: 'Redshift UNLOAD exports query results out of Redshift to Amazon S3 instead of reading and joining existing S3 archives.', id: 'Redshift UNLOAD mengekspor hasil query keluar dari Redshift ke S3, bukan membaca dan men-join arsip S3.' }
    ],
    keywords: [
      ['join active Redshift tables with the 10-year S3 archive', 'menggabungkan tabel aktif Redshift dengan arsip S3 10 tahun', 'Query langsung file S3 dari Redshift -> Redshift Spectrum'],
      ['without loading the archive into Redshift managed storage', 'tanpa memuat arsip ke penyimpanan terkelola Redshift', 'External table via Glue Data Catalog']
    ],
    tip: {
      en: 'Redshift query S3 directly -> Spectrum. Redshift query live RDS/Aurora -> Federated Queries. Cluster-to-cluster -> Data Sharing.',
      id: 'Redshift query S3 langsung -> Spectrum. Redshift query RDS/Aurora live -> Federated Queries. Antar cluster -> Data Sharing.'
    }
  },
  {
    id: 'dea-d2-02',
    domain: 2,
    task: '2.1',
    source: 'https://docs.aws.amazon.com/redshift/latest/dg/federated-overview.html',
    q: {
      en: 'A retail BI dashboard powered by Amazon Redshift must combine historical sales tables in Redshift with up-to-the-second inventory counts stored in an operational Amazon Aurora PostgreSQL database without building a separate ETL pipeline or duplicating inventory rows. Which Redshift capability meets this requirement?',
      id: 'Sebuah dashboard BI ritel berbasis Amazon Redshift harus menggabungkan tabel penjualan historis di Redshift dengan stok inventaris detik-terkini di database operasional Amazon Aurora PostgreSQL tanpa membangun pipeline ETL terpisah atau menduplikasi baris inventaris. Kemampuan Redshift mana yang memenuhi syarat ini?'
    },
    options: [
      { en: 'Amazon Redshift Spectrum external tables', id: 'External table Amazon Redshift Spectrum' },
      { en: 'Amazon Redshift COPY from Aurora snapshots', id: 'Amazon Redshift COPY dari snapshot Aurora' },
      { en: 'Amazon Redshift Data Sharing across namespaces', id: 'Amazon Redshift Data Sharing lintas namespace' },
      { en: 'Amazon Redshift Federated Queries', id: 'Amazon Redshift Federated Queries' }
    ],
    answer: 3,
    why: {
      en: 'Amazon Redshift Federated Queries allow SQL statements in Redshift to reach live operational tables in Amazon RDS and Amazon Aurora (PostgreSQL and MySQL) directly, joining up-to-the-second inventory with Redshift sales history without ETL or data duplication.',
      id: 'Amazon Redshift Federated Queries memungkinkan query SQL di Redshift mengakses tabel operasional live di Amazon RDS dan Amazon Aurora (PostgreSQL dan MySQL) secara langsung untuk di-join dengan riwayat penjualan Redshift tanpa ETL atau duplikasi data.'
    },
    wrong: [
      { en: 'Redshift Spectrum queries files stored in Amazon S3, not live operational tables inside Amazon Aurora PostgreSQL.', id: 'Redshift Spectrum men-query file di Amazon S3, bukan tabel operasional live di Amazon Aurora PostgreSQL.' },
      { en: 'Exporting Aurora snapshots and running COPY duplicates data in batch and cannot reflect up-to-the-second inventory counts.', id: 'Mengekspor snapshot Aurora lalu COPY menduplikasi data secara batch dan tidak mencerminkan stok detik-terkini.' },
      { en: 'Redshift Data Sharing shares data between Redshift warehouses rather than querying live Amazon Aurora databases.', id: 'Redshift Data Sharing berbagi data antar warehouse Redshift, bukan men-query database Amazon Aurora live.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['up-to-the-second inventory counts stored in an operational Amazon Aurora PostgreSQL', 'stok inventaris detik-terkini di database operasional Amazon Aurora PostgreSQL', 'Query live ke RDS/Aurora dari Redshift -> Federated Queries'],
      ['without building a separate ETL pipeline or duplicating inventory rows', 'tanpa membangun pipeline ETL terpisah atau menduplikasi baris inventaris', 'Redshift Federated Queries langsung baca DB operasional']
    ],
    tip: {
      en: 'Join Redshift tables with live RDS or Aurora PostgreSQL/MySQL without ETL -> Redshift Federated Queries.',
      id: 'Join tabel Redshift dengan RDS atau Aurora PostgreSQL/MySQL live tanpa ETL -> Redshift Federated Queries.'
    }
  },
  {
    id: 'dea-d2-03',
    domain: 2,
    task: '2.1',
    source: 'https://docs.aws.amazon.com/redshift/latest/dg/r_STV_LOCKS.html',
    q: {
      en: 'An Amazon Redshift nightly ETL update has been waiting for 45 minutes while an abandoned reporting session holds an exclusive table lock on the orders table. Which Redshift system view and function should the data engineer run to identify the lock holder and clear the blocking session without disrupting other queries?',
      id: 'Sebuah pembaruan ETL malam Amazon Redshift tertahan selama 45 menit karena sesi pelaporan yang terbengkalai menahan exclusive table lock pada tabel orders. System view dan fungsi Redshift mana yang harus dijalankan data engineer untuk mengidentifikasi pemegang lock dan menghentikan sesi penghambat tanpa mengganggu query lain?'
    },
    options: [
      { en: 'Query STV_LOCKS for the lock owner PID and run PG_TERMINATE_BACKEND on that ID.', id: 'Query STV_LOCKS untuk mencari PID pemegang lock lalu jalankan PG_TERMINATE_BACKEND pada ID tersebut.' },
      { en: 'Query STL_LOAD_ERRORS for the blocked table ID and run VACUUM FULL on the orders table.', id: 'Query STL_LOAD_ERRORS untuk mencari ID tabel terblokir lalu jalankan VACUUM FULL pada tabel orders.' },
      { en: 'Query SVL_QLOG for the slow ETL query and run ANALYZE on the orders table immediately.', id: 'Query SVL_QLOG untuk mencari query ETL lambat lalu jalankan ANALYZE pada tabel orders segera.' },
      { en: 'Query STV_SLICES to inspect node storage and reboot the Redshift cluster from the console.', id: 'Query STV_SLICES untuk mengecek storage node lalu reboot cluster Redshift dari konsol.' }
    ],
    answer: 0,
    why: {
      en: 'In Amazon Redshift, STV_LOCKS (often joined with STV_SESSIONS or SVV_TRANSACTIONS) displays active table locks and their lock_owner_pid. Calling PG_TERMINATE_BACKEND(pid) cleanly terminates only the blocking session so the waiting ETL update proceeds without disrupting other cluster queries.',
      id: 'Di Amazon Redshift, STV_LOCKS menampilkan lock tabel aktif beserta lock_owner_pid. Memanggil PG_TERMINATE_BACKEND(pid) memutus sesi penghambat secara bersih sehingga pembaruan ETL bisa lanjut tanpa mengganggu query lain di cluster.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'STL_LOAD_ERRORS logs COPY loading errors rather than table locks, and VACUUM FULL also waits behind the active exclusive lock.', id: 'STL_LOAD_ERRORS mencatat error perintah COPY bukan lock tabel, dan VACUUM FULL juga akan ikut tertahan oleh exclusive lock.' },
      { en: 'SVL_QLOG logs completed queries rather than live lock holders, and ANALYZE cannot release another session’s exclusive lock.', id: 'SVL_QLOG mencatat riwayat query bukan pemegang lock aktif, dan ANALYZE tidak melepas exclusive lock sesi lain.' },
      { en: 'Rebooting the entire Redshift cluster disconnects every active user and query, violating the requirement not to disrupt other queries.', id: 'Me-reboot seluruh cluster Redshift memutus semua pengguna dan query aktif lainnya, melanggar syarat tanpa mengganggu query lain.' }
    ],
    keywords: [
      ['holds an exclusive table lock', 'menahan exclusive table lock', 'Cek pemegang lock aktif di Redshift -> STV_LOCKS'],
      ['clear the blocking session without disrupting other queries', 'menghentikan sesi penghambat tanpa mengganggu query lain', 'Putus sesi spesifik -> PG_TERMINATE_BACKEND(pid)']
    ],
    tip: {
      en: 'Redshift blocking locks -> inspect STV_LOCKS for lock_owner_pid, then run PG_TERMINATE_BACKEND(pid).',
      id: 'Lock macet di Redshift -> cek STV_LOCKS untuk lock_owner_pid, lalu jalankan PG_TERMINATE_BACKEND(pid).'
    }
  },
  {
    id: 'dea-d2-04',
    domain: 2,
    task: '2.1',
    source: 'https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/GSI.html',
    q: {
      en: 'A production Amazon DynamoDB table already holds 500 million order items with order_id as the partition key. A new reporting feature must fetch orders quickly by customer_email sorted by order_date without scanning the full table or recreating it. Which index should the data engineer add?',
      id: 'Sebuah tabel produksi Amazon DynamoDB sudah berisi 500 juta item pesanan dengan order_id sebagai partition key. Fitur pelaporan baru harus mengambil pesanan cepat menurut customer_email yang diurutkan berdasarkan order_date tanpa melakukan scan penuh atau membuat ulang tabel. Indeks mana yang harus ditambahkan data engineer?'
    },
    options: [
      { en: 'A Local Secondary Index using customer_email as partition key and order_date as sort key', id: 'Local Secondary Index memakai customer_email sebagai partition key dan order_date sebagai sort key' },
      { en: 'A Global Secondary Index using customer_email as partition key and order_date as sort key', id: 'Global Secondary Index memakai customer_email sebagai partition key dan order_date sebagai sort key' },
      { en: 'A Local Secondary Index using order_id as partition key and customer_email as sort key', id: 'Local Secondary Index memakai order_id sebagai partition key dan customer_email sebagai sort key' },
      { en: 'A DynamoDB Streams projection indexing customer_email attributes on the base table', id: 'Proyeksi DynamoDB Streams yang mengindeks atribut customer_email pada tabel dasar' }
    ],
    answer: 1,
    why: {
      en: 'A Global Secondary Index (GSI) can be added to an existing DynamoDB table at any time and allows a completely different partition key (customer_email) and sort key (order_date). A Local Secondary Index (LSI) can only be created during initial table creation and must reuse the base partition key.',
      id: 'Global Secondary Index (GSI) dapat ditambahkan kapan saja ke tabel DynamoDB yang sudah ada serta mendukung partition key (customer_email) dan sort key (order_date) baru. Local Secondary Index (LSI) hanya bisa dibuat saat tabel pertama kali dibuat dan wajib memakai partition key yang sama.'
    },
    wrong: [
      { en: 'LSIs cannot be added to an existing table and can never use a partition key different from the base table’s order_id.', id: 'LSI tidak bisa ditambahkan ke tabel yang sudah ada dan tidak boleh memakai partition key berbeda dari order_id.' },
      { en: '', id: '' },
      { en: 'LSIs cannot be created after table creation without recreating the table, and keeping order_id as the partition key does not support querying by customer_email.', id: 'LSI tidak bisa ditambahkan tanpa membuat ulang tabel, dan memakai order_id sebagai partition key tidak mendukung query per customer_email.' },
      { en: 'DynamoDB Streams emits change events for downstream consumers; it is not a queryable secondary index on the table.', id: 'DynamoDB Streams memancarkan event perubahan ke konsumer hilir, bukan indeks sekunder untuk query tabel.' }
    ],
    keywords: [
      ['already holds 500 million order items', 'sudah berisi 500 juta item pesanan', 'Tabel eksisting -> hanya GSI yang bisa ditambah kapan saja'],
      ['fetch orders quickly by customer_email sorted by order_date', 'mengambil pesanan cepat menurut customer_email yang diurutkan berdasarkan order_date', 'Partition key & sort key baru -> Global Secondary Index (GSI)']
    ],
    tip: {
      en: 'DynamoDB indexes: GSI = add anytime, new partition key; LSI = table creation only, same partition key.',
      id: 'Indeks DynamoDB: GSI = tambah kapan saja, partition key bebas; LSI = hanya saat buat tabel, partition key sama.'
    }
  },
  {
    id: 'dea-d2-05',
    domain: 2,
    task: '2.1',
    source: 'https://docs.aws.amazon.com/memorydb/latest/devguide/what-is-memorydb-for-redis.html',
    q: {
      en: 'A gaming platform needs a durable, multi-AZ primary operational database delivering microsecond reads and single-digit-millisecond writes with native Valkey and Redis OSS sorted sets and hashes, rather than a volatile cache layered over another database. Which AWS database fits BEST?',
      id: 'Sebuah platform game butuh database operasional utama yang durable dan multi-AZ dengan baca mikrodetik dan tulis milidetik tunggal serta mendukung sorted sets dan hashes Valkey/Redis OSS secara native, bukan cache volatil di atas database lain. Database AWS mana yang PALING pas?'
    },
    options: [
      { en: 'Amazon ElastiCache for Memcached', id: 'Amazon ElastiCache for Memcached' },
      { en: 'Amazon DynamoDB Accelerator (DAX)', id: 'Amazon DynamoDB Accelerator (DAX)' },
      { en: 'Amazon MemoryDB', id: 'Amazon MemoryDB' },
      { en: 'Amazon DocumentDB', id: 'Amazon DocumentDB' }
    ],
    answer: 2,
    why: {
      en: 'Amazon MemoryDB is a durable, in-memory database compatible with Valkey and Redis OSS that stores data across multiple Availability Zones using a distributed transactional log, providing microsecond reads and primary-database durability.',
      id: 'Amazon MemoryDB adalah database in-memory durable yang kompatibel dengan Valkey dan Redis OSS serta menyimpan data lintas Multi-AZ memakai transactional log terdistribusi, memberi baca mikrodetik dan durabilitas database utama.'
    },
    wrong: [
      { en: 'ElastiCache for Memcached is a volatile cache without persistence, multi-AZ transactional durability, or Redis sorted sets.', id: 'ElastiCache for Memcached adalah cache volatil tanpa persistensi, tanpa durabilitas multi-AZ, dan tanpa sorted sets Redis.' },
      { en: 'DAX is a read-through cache specifically in front of Amazon DynamoDB rather than a standalone Valkey/Redis primary database.', id: 'DAX adalah cache khusus di depan Amazon DynamoDB, bukan database utama mandiri kompatibel Valkey/Redis.' },
      { en: '', id: '' },
      { en: 'DocumentDB is a MongoDB-compatible JSON document database with millisecond reads, not a microsecond Valkey/Redis in-memory store.', id: 'DocumentDB adalah database dokumen kompatibel MongoDB, bukan penyimpanan in-memory mikrodetik kompatibel Valkey/Redis.' }
    ],
    keywords: [
      ['durable, multi-AZ primary operational database', 'database operasional utama yang durable dan multi-AZ', 'In-memory durable multi-AZ -> Amazon MemoryDB'],
      ['microsecond reads', 'baca mikrodetik', 'Kompatibel Valkey/Redis OSS -> Amazon MemoryDB']
    ],
    tip: {
      en: 'Durable multi-AZ Valkey/Redis OSS primary in-memory database with microsecond reads -> Amazon MemoryDB.',
      id: 'Database utama in-memory durable multi-AZ Valkey/Redis OSS dengan baca mikrodetik -> Amazon MemoryDB.'
    }
  },
  {
    id: 'dea-d2-06',
    domain: 2,
    task: '2.1',
    source: 'https://docs.aws.amazon.com/AmazonS3/latest/userguide/s3-tables.html',
    q: {
      en: 'A regulated fintech stores petabytes of transaction records in an Amazon S3 data lake. Teams require row-level ACID updates and deletes for compliance, time-travel queries to inspect prior table snapshots, and automatic background compaction with the LEAST operational overhead. Which solution fits BEST?',
      id: 'Sebuah fintech teregulasi menyimpan petabyte catatan transaksi di data lake Amazon S3. Tim membutuhkan ACID update dan delete tingkat baris untuk kepatuhan, query time-travel untuk memeriksa snapshot tabel sebelumnya, serta kompaksi latar belakang otomatis dengan beban operasional PALING kecil. Solusi mana yang PALING cocok?'
    },
    options: [
      { en: 'Plain Apache Parquet files in S3 Standard updated nightly via custom AWS Glue overwrite scripts.', id: 'File Apache Parquet biasa di S3 Standard yang diperbarui tiap malam lewat skrip overwrite AWS Glue.' },
      { en: 'Amazon Redshift Spectrum external tables pointing directly to compressed JSON files in S3.', id: 'External table Amazon Redshift Spectrum yang mengarah langsung ke file JSON terkompresi di S3.' },
      { en: 'Self-managed Apache Hive tables stored in Amazon S3 with manual EMR compaction jobs.', id: 'Tabel Apache Hive kelola sendiri di Amazon S3 dengan job kompaksi EMR manual.' },
      { en: 'Apache Iceberg tables hosted on Amazon S3 Tables with built-in compaction and snapshot management.', id: 'Tabel Apache Iceberg di atas Amazon S3 Tables dengan kompaksi dan manajemen snapshot bawaan.' }
    ],
    answer: 3,
    why: {
      en: 'Apache Iceberg adds ACID row-level UPDATE/DELETE/MERGE, schema evolution, and snapshot time-travel queries on S3. Hosting them on Amazon S3 Tables turns on automated compaction (target file size 64 MB to 512 MB) and snapshot management by default with minimal operational overhead.',
      id: 'Apache Iceberg menghadirkan transaksi ACID UPDATE/DELETE/MERGE tingkat baris, schema evolution, dan query time-travel di S3. Menaruhnya di Amazon S3 Tables mengaktifkan kompaksi otomatis (target 64 MB hingga 512 MB) dan manajemen snapshot secara default dengan beban operasional minimal.'
    },
    wrong: [
      { en: 'Plain Parquet files lack native row-level ACID transactions and time-travel snapshots and require maintaining custom rewrite scripts.', id: 'File Parquet biasa tidak punya transaksi ACID tingkat baris maupun time-travel snapshot dan menuntut skrip rewrite kustom.' },
      { en: 'External JSON tables queried by Redshift Spectrum are append/read-oriented and lack ACID row-level updates, deletes, and time travel.', id: 'External table JSON di Redshift Spectrum tidak mendukung transaksi ACID update/delete tingkat baris maupun time travel.' },
      { en: 'Self-managed Hive tables with manual EMR compaction add operational effort and lack Iceberg’s native snapshot time travel.', id: 'Tabel Hive kelola sendiri dengan kompaksi EMR manual menambah beban operasional dan tidak punya time travel bawaan Iceberg.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['row-level ACID updates and deletes', 'ACID update dan delete tingkat baris', 'Open table format di S3 -> Apache Iceberg'],
      ['automatic background compaction with the LEAST operational overhead', 'kompaksi latar belakang otomatis dengan beban operasional PALING kecil', 'Managed Iceberg + auto compaction default -> Amazon S3 Tables']
    ],
    tip: {
      en: 'ACID updates/deletes + time travel + automatic managed compaction on S3 -> Apache Iceberg on Amazon S3 Tables.',
      id: 'ACID update/delete + time travel + kompaksi otomatis terkelola di S3 -> Apache Iceberg di Amazon S3 Tables.'
    }
  },
  {
    id: 'dea-d2-07',
    domain: 2,
    task: '2.1',
    source: 'https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/AuroraPostgreSQL.VectorDB.html',
    q: {
      en: 'A generative AI search service stores 10 million document embeddings in Amazon Aurora PostgreSQL using pgvector. The database instance has strict RAM limits, and the team needs faster index builds with lower memory consumption while accepting an initial clustering step and slightly lower recall. Which index type should they choose?',
      id: 'Sebuah layanan pencarian AI generatif menyimpan 10 juta embedding dokumen di Amazon Aurora PostgreSQL memakai pgvector. Instance database punya batas RAM ketat, dan tim butuh pembuatan indeks lebih cepat dengan konsumsi memori lebih rendah serta dapat menerima tahap klasterisasi awal dan recall sedikit lebih rendah. Tipe indeks mana yang harus mereka pilih?'
    },
    options: [
      { en: 'IVFFlat inverted file vector index', id: 'Indeks vektor inverted file IVFFlat' },
      { en: 'HNSW hierarchical graph vector index', id: 'Indeks vektor graf hierarkis HNSW' },
      { en: 'Standard PostgreSQL B-tree column index', id: 'Indeks kolom B-tree standar PostgreSQL' },
      { en: 'PostgreSQL GIN full-text inverted index', id: 'Indeks inverted full-text GIN PostgreSQL' }
    ],
    answer: 0,
    why: {
      en: 'In pgvector on Aurora PostgreSQL, IVFFlat partitions vectors into clustered inverted lists, delivering faster build times and significantly lower RAM usage than HNSW in exchange for requiring training data before creation and offering tunable, slightly lower recall. HNSW offers higher speed and recall but demands substantially more memory and longer build times.',
      id: 'Di pgvector pada Aurora PostgreSQL, IVFFlat membagi vektor ke klaster inverted lists sehingga waktu pembuatan lebih cepat dan penggunaan RAM jauh lebih rendah dibanding HNSW, dengan kompromi butuh data latih awal dan recall sedikit lebih rendah. HNSW lebih cepat dan akurat saat query tetapi memakan RAM jauh lebih besar.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'HNSW delivers higher query throughput and recall without training, but it consumes significantly more RAM and takes longer to build.', id: 'HNSW memberi kecepatan query dan recall lebih tinggi tanpa tahap training, tetapi memakan RAM jauh lebih besar dan build-nya lebih lama.' },
      { en: 'Standard B-tree indexes accelerate scalar equality and range queries, not high-dimensional approximate nearest-neighbor vector search.', id: 'Indeks B-tree standar hanya mempercepat perbandingan skalar/rentang, bukan pencarian kemiripan vektor berdimensi tinggi.' },
      { en: 'PostgreSQL GIN indexes target JSONB, arrays, and full-text tokens rather than floating-point pgvector cosine/L2 similarity search.', id: 'Indeks GIN PostgreSQL ditujukan untuk JSONB, array, dan teks penuh, bukan pencarian jarak vektor pgvector.' }
    ],
    keywords: [
      ['faster index builds with lower memory consumption', 'pembuatan indeks lebih cepat dengan konsumsi memori lebih rendah', 'Hemat RAM & build cepat (recall sedikit lebih rendah) -> IVFFlat'],
      ['Amazon Aurora PostgreSQL using pgvector', 'Amazon Aurora PostgreSQL memakai pgvector', 'Dua indeks vektor utama pgvector: IVFFlat vs HNSW']
    ],
    tip: {
      en: 'pgvector: IVFFlat = less memory, faster build, needs training, lower recall. HNSW = more memory, slower build, higher speed/recall.',
      id: 'pgvector: IVFFlat = hemat RAM, build cepat, butuh training, recall lebih rendah. HNSW = RAM besar, query lebih cepat & akurat.'
    }
  },
  {
    id: 'dea-d2-08',
    domain: 2,
    task: '2.1',
    source: 'https://docs.aws.amazon.com/transfer/latest/userguide/what-is-aws-transfer-family.html',
    q: {
      en: 'An external banking partner can only push nightly settlement files over SFTP and will not integrate with AWS SDKs. The data engineering team wants incoming SFTP files to land directly in an Amazon S3 bucket so S3 Event Notifications trigger an AWS Glue pipeline with the LEAST operational overhead. Which service should they deploy?',
      id: 'Seorang mitra perbankan eksternal hanya bisa mengirim file settlement malam hari lewat SFTP dan menolak memakai AWS SDK. Tim data engineering ingin file SFTP masuk langsung mendarat di bucket Amazon S3 agar S3 Event Notifications memicu pipeline AWS Glue dengan beban operasional PALING kecil. Layanan mana yang harus mereka pasang?'
    },
    options: [
      { en: 'Amazon EC2 running OpenSSH with a scheduled script syncing uploaded files to S3', id: 'Amazon EC2 menjalankan OpenSSH dengan skrip terjadwal menyinkronkan file unggahan ke S3' },
      { en: 'AWS Transfer Family configured with an SFTP endpoint backed directly by Amazon S3', id: 'AWS Transfer Family yang dikonfigurasi dengan endpoint SFTP langsung di atas Amazon S3' },
      { en: 'AWS DataSync with an on-premises agent pushing nightly file shares into Amazon S3', id: 'AWS DataSync dengan agen on-premises yang mendorong file share malam hari ke Amazon S3' },
      { en: 'Amazon AppFlow configured with a scheduled SaaS connector writing files to Amazon S3', id: 'Amazon AppFlow yang dikonfigurasi dengan konektor SaaS terjadwal menulis file ke Amazon S3' }
    ],
    answer: 1,
    why: {
      en: 'AWS Transfer Family provides fully managed, serverless SFTP, FTPS, FTP, and AS2 endpoints backed directly by Amazon S3 or Amazon EFS, so partner uploads land immediately as S3 objects and trigger downstream AWS Glue pipelines with minimal operations.',
      id: 'AWS Transfer Family menyediakan endpoint SFTP, FTPS, FTP, dan AS2 terkelola penuh langsung di atas Amazon S3 atau EFS, sehingga file unggahan mitra seketika menjadi objek S3 dan langsung memicu pipeline AWS Glue dengan beban operasional minimal.'
    },
    wrong: [
      { en: 'Self-managing OpenSSH on EC2 requires patching, high availability setup, scaling, and sync scripts, adding avoidable operational overhead.', id: 'Mengelola OpenSSH sendiri di EC2 memerlukan patching, setup HA, skalabilitas, dan skrip sync sehingga beban operasional jauh lebih tinggi.' },
      { en: '', id: '' },
      { en: 'AWS DataSync requires deploying an agent on the partner’s network to copy NFS/SMB/HDFS shares rather than providing a managed SFTP endpoint.', id: 'AWS DataSync butuh pemasangan agen di jaringan mitra untuk menyalin NFS/SMB/HDFS, bukan menyediakan endpoint SFTP terkelola.' },
      { en: 'Amazon AppFlow integrates SaaS application APIs such as Salesforce or ServiceNow rather than hosting managed SFTP servers for banks.', id: 'Amazon AppFlow menghubungkan API aplikasi SaaS seperti Salesforce atau ServiceNow, bukan menyediakan server SFTP.' }
    ],
    keywords: [
      ['push nightly settlement files over SFTP', 'mengirim file settlement malam hari lewat SFTP', 'Endpoint SFTP terkelola langsung ke S3 -> AWS Transfer Family'],
      ['LEAST operational overhead', 'beban operasional PALING kecil', 'Tanpa kelola server OpenSSH di EC2 -> AWS Transfer Family']
    ],
    tip: {
      en: 'Managed SFTP/FTPS/FTP/AS2 directly backed by S3 or EFS -> AWS Transfer Family.',
      id: 'SFTP/FTPS/FTP/AS2 terkelola langsung ke S3 atau EFS -> AWS Transfer Family.'
    }
  },
  {
    id: 'dea-d2-09',
    domain: 2,
    task: '2.1',
    source: 'https://docs.aws.amazon.com/redshift/latest/dg/concurrency-scaling.html',
    q: {
      en: 'An Amazon Redshift Provisioned RA3 cluster handles steady BI traffic all week, except on Monday mornings when 80 executives open dashboards concurrently and cause long WLM queue wait times. How can the data engineer absorb Monday morning read bursts automatically without permanently resizing the main cluster?',
      id: 'Sebuah cluster Amazon Redshift Provisioned RA3 melayani trafik BI stabil sepanjang minggu, kecuali Senin pagi saat 80 eksekutif membuka dashboard bersamaan sehingga antrean WLM menunggu lama. Bagaimana data engineer menyerap lonjakan baca Senin pagi otomatis tanpa memperbesar cluster utama secara permanen?'
    },
    options: [
      { en: 'Increase Redshift WLM query concurrency slots on the single main cluster without adding nodes.', id: 'Tambah jumlah slot konkurensi query WLM Redshift di satu cluster utama tanpa menambah node.' },
      { en: 'Run Redshift Elastic Resize manually every Monday morning to double RA3 nodes and shrink later.', id: 'Jalankan Elastic Resize Redshift manual setiap Senin pagi untuk menggandakan node RA3 lalu mengecilkannya lagi.' },
      { en: 'Enable Redshift Concurrency Scaling on the WLM queue for burst read workloads.', id: 'Aktifkan Redshift Concurrency Scaling pada antrean WLM untuk lonjakan beban baca.' },
      { en: 'Schedule VACUUM REINDEX every Monday morning right before executives open dashboards.', id: 'Jadwalkan VACUUM REINDEX setiap Senin pagi tepat sebelum para eksekutif membuka dashboard.' }
    ],
    answer: 2,
    why: {
      en: 'Amazon Redshift Concurrency Scaling automatically provisions transient clusters in seconds whenever WLM queues experience concurrent read spikes, routing burst queries transparently without permanently resizing the main cluster (and earning up to one hour of free concurrency scaling credits per day).',
      id: 'Amazon Redshift Concurrency Scaling otomatis menyalakan cluster sementara dalam hitungan detik saat antrean WLM mengalami lonjakan baca paralel, merutekan query lonjakan secara transparan tanpa memperbesar cluster utama secara permanen.'
    },
    wrong: [
      { en: 'Raising WLM slot counts on the same fixed nodes splits available memory thinner per query, triggering disk spills and slower execution.', id: 'Menambah slot WLM di node tetap yang sama memecah memori per query jadi makin kecil sehingga memicu disk spill dan memperlambat query.' },
      { en: 'Manual Elastic Resize is not automatic, briefly interrupts queries during resize, and requires operational intervention every week.', id: 'Elastic Resize manual tidak otomatis, sempat mengganggu query saat resize, dan menuntut intervensi operasional tiap minggu.' },
      { en: '', id: '' },
      { en: 'VACUUM REINDEX re-sorts interleaved sort keys; it consumes heavy I/O and does not add concurrent compute capacity for 80 users.', id: 'VACUUM REINDEX hanya merapikan interleaved sort key, membebani I/O, dan tidak menambah kapasitas komputasi paralel bagi 80 pengguna.' }
    ],
    keywords: [
      ['80 executives open dashboards concurrently and cause long WLM queue wait times', '80 eksekutif membuka dashboard bersamaan sehingga antrean WLM menunggu lama', 'Lonjakan baca paralel di WLM -> Redshift Concurrency Scaling'],
      ['absorb Monday morning read bursts automatically', 'menyerap lonjakan baca Senin pagi otomatis', 'Cluster sementara otomatis tanpa resize permanen']
    ],
    tip: {
      en: 'Sudden Redshift read concurrency spikes and WLM queue waits -> enable Concurrency Scaling.',
      id: 'Lonjakan query baca paralel & antrean WLM di Redshift -> aktifkan Concurrency Scaling.'
    }
  },
  {
    id: 'dea-d2-10',
    domain: 2,
    task: '2.1',
    source: 'https://docs.aws.amazon.com/redshift/latest/mgmt/working-with-serverless.html',
    q: {
      en: 'An analytics workload runs complex SQL aggregations in Amazon Redshift for only 2 hours every weekday morning and sits completely idle for the remaining 22 hours and all weekend. Which Redshift deployment option minimizes compute costs with the LEAST capacity management?',
      id: 'Sebuah beban kerja analitik menjalankan agregasi SQL kompleks di Amazon Redshift hanya selama 2 jam setiap pagi hari kerja dan menganggur total selama 22 jam sisanya serta seluruh akhir pekan. Opsi deployment Redshift mana yang meminimalkan biaya compute dengan pengelolaan kapasitas PALING sedikit?'
    },
    options: [
      { en: 'Amazon Redshift Provisioned RA3 running continuously on On-Demand compute pricing', id: 'Amazon Redshift Provisioned RA3 yang menyala terus dengan tarif compute On-Demand' },
      { en: 'Amazon Redshift Provisioned RA3 with 3-year All Upfront Reserved Nodes for peak size', id: 'Amazon Redshift Provisioned RA3 dengan Reserved Nodes 3 tahun untuk ukuran puncak' },
      { en: 'Amazon Redshift Provisioned RA3 resized manually every day with Classic Resize', id: 'Amazon Redshift Provisioned RA3 yang diubah ukurannya manual tiap hari via Classic Resize' },
      { en: 'Amazon Redshift Serverless scaling RPUs automatically and pausing compute billing', id: 'Amazon Redshift Serverless yang menskalakan RPU otomatis dan menjeda tagihan compute' }
    ],
    answer: 3,
    why: {
      en: 'Amazon Redshift Serverless automatically provisions and scales Redshift Processing Units (RPUs) during the 2-hour morning window and charges zero compute fees when idle, making it the most cost-effective hands-off option for intermittent analytics.',
      id: 'Amazon Redshift Serverless otomatis menyediakan dan menskalakan RPU selama jendela 2 jam pagi lalu tidak menagih biaya compute saat menganggur, menjadikannya opsi paling hemat dan minim pengelolaan untuk analitik intermiten.'
    },
    wrong: [
      { en: 'Running a provisioned RA3 cluster 24/7 on On-Demand pricing bills for 158 idle hours every week.', id: 'Menyalakan cluster RA3 24/7 dengan tarif On-Demand tetap menagih 158 jam menganggur setiap minggu.' },
      { en: 'A 3-year Reserved Node commitment still pays for 24/7 provisioned capacity even though the warehouse is idle over 90% of the week.', id: 'Komitmen Reserved Node 3 tahun tetap membayar kapasitas 24/7 padahal warehouse menganggur lebih dari 90% waktu dalam seminggu.' },
      { en: 'Daily manual Classic Resize adds heavy operational work and hours of read-only downtime rather than minimal capacity management.', id: 'Classic Resize manual tiap hari menambah beban operasional besar dan downtime read-only, bukan pengelolaan kapasitas minimal.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['only 2 hours every weekday morning and sits completely idle', 'hanya selama 2 jam setiap pagi hari kerja dan menganggur total', 'Beban sporadis/intermiten -> Amazon Redshift Serverless'],
      ['LEAST capacity management', 'pengelolaan kapasitas PALING sedikit', 'RPU otomatis & nol biaya compute saat idle']
    ],
    tip: {
      en: 'Intermittent or short daily Redshift analytics -> Redshift Serverless. Steady 24/7 load -> Provisioned RA3 + Reserved Nodes.',
      id: 'Analitik Redshift sporadis/singkat -> Redshift Serverless. Beban 24/7 stabil -> Provisioned RA3 + Reserved Nodes.'
    }
  },
  {
    id: 'dea-d2-11',
    domain: 2,
    task: '2.1',
    source: 'https://docs.aws.amazon.com/opensearch-service/latest/developerguide/what-is.html',
    q: {
      en: 'A security engineering team needs interactive full-text search across 500 GB of JSON application and API logs per day with sub-second keyword highlighting, fuzzy text matching, and live visual dashboards. Which AWS service is purpose-built for this workload?',
      id: 'Tim security engineering butuh pencarian full-text interaktif atas 500 GB log aplikasi dan API JSON per hari dengan penyorotan kata kunci sub-detik, pencarian fuzzy, dan dashboard visual live. Layanan AWS mana yang dirancang khusus untuk beban kerja ini?'
    },
    options: [
      { en: 'Amazon OpenSearch Service', id: 'Amazon OpenSearch Service' },
      { en: 'Amazon Athena Serverless SQL', id: 'Amazon Athena Serverless SQL' },
      { en: 'Amazon DynamoDB Global Tables', id: 'Amazon DynamoDB Global Tables' },
      { en: 'Amazon Neptune Graph Database', id: 'Amazon Neptune Graph Database' }
    ],
    answer: 0,
    why: {
      en: 'Amazon OpenSearch Service builds inverted text indexes optimized for sub-second full-text search, fuzzy matching, relevance scoring, keyword highlighting, and real-time operational log analytics in OpenSearch Dashboards.',
      id: 'Amazon OpenSearch Service membangun inverted index yang dirancang khusus untuk pencarian full-text sub-detik, fuzzy matching, penyorotan kata kunci, dan analitik log operasional real-time di OpenSearch Dashboards.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'Amazon Athena executes serverless SQL scans over S3 files with seconds-level latency and lacks inverted-index fuzzy full-text search and live dashboards.', id: 'Amazon Athena memindai file S3 lewat SQL berlatensi detik dan tidak memiliki inverted index untuk fuzzy full-text search atau dashboard live.' },
      { en: 'Amazon DynamoDB is a key-value and document NoSQL database that lacks native full-text fuzzy search across arbitrary log fields.', id: 'Amazon DynamoDB adalah database NoSQL key-value/dokumen yang tidak mendukung pencarian full-text fuzzy lintas field log.' },
      { en: 'Amazon Neptune is a graph database optimized for connected entity traversals, not full-text log search.', id: 'Amazon Neptune adalah graph database untuk penelusuran relasi graf, bukan pencarian full-text log.' }
    ],
    keywords: [
      ['interactive full-text search', 'pencarian full-text interaktif', 'Inverted index & fuzzy search -> Amazon OpenSearch Service'],
      ['sub-second keyword highlighting, fuzzy text matching, and live visual dashboards', 'penyorotan kata kunci sub-detik, pencarian fuzzy, dan dashboard visual live', 'OpenSearch + OpenSearch Dashboards']
    ],
    tip: {
      en: 'Sub-second full-text search + fuzzy matching + live log dashboards -> Amazon OpenSearch Service.',
      id: 'Full-text search sub-detik + fuzzy matching + dashboard log live -> Amazon OpenSearch Service.'
    }
  },
  {
    id: 'dea-d2-12',
    domain: 2,
    task: '2.2',
    source: 'https://docs.aws.amazon.com/athena/latest/ug/partition-projection.html',
    q: {
      en: 'An Amazon Athena table queries hourly IoT Parquet data stored in Amazon S3 under predictable date and hour folder prefixes. Running MSCK REPAIR TABLE every hour now takes several minutes as tens of thousands of partitions accumulate. How can the data engineer make new partitions queryable immediately with ZERO crawler or partition-sync overhead?',
      id: 'Sebuah tabel Amazon Athena men-query data Parquet IoT per jam di Amazon S3 di bawah prefix folder tanggal dan jam yang terprediksi. Menjalankan MSCK REPAIR TABLE setiap jam kini memakan waktu beberapa menit seiring menumpuknya puluhan ribu partisi. Bagaimana data engineer membuat partisi baru langsung dapat di-query tanpa beban crawler atau sinkronisasi partisi?'
    },
    options: [
      { en: 'Schedule incremental AWS Glue crawlers every 5 minutes across the IoT prefix.', id: 'Jadwalkan AWS Glue crawler inkremental setiap 5 menit pada prefix IoT tersebut.' },
      { en: 'Configure Partition Projection using the date and hour path template.', id: 'Konfigurasikan Partition Projection memakai pola jalur tanggal dan jam.' },
      { en: 'Remove date and hour partitioning and store all hourly Parquet files in one flat S3 prefix.', id: 'Hapus partisi tanggal dan jam lalu simpan seluruh file Parquet per jam di satu prefix S3 datar.' },
      { en: 'Run ALTER TABLE ADD PARTITION in Athena from an hourly EventBridge rule for all prefixes.', id: 'Jalankan ALTER TABLE ADD PARTITION di Athena dari aturan EventBridge tiap jam untuk semua prefix.' }
    ],
    answer: 1,
    why: {
      en: 'Amazon Athena Partition Projection computes partition S3 locations dynamically in memory from configured date, integer, or enum patterns. It eliminates Glue Data Catalog partition lookups, crawlers, and MSCK REPAIR TABLE delays completely.',
      id: 'Amazon Athena Partition Projection menghitung lokasi partisi S3 secara dinamis di memori dari pola tanggal, angka, atau enum yang dikonfigurasi, sehingga meniadakan lookup katalog partisi, crawler, dan jeda MSCK REPAIR TABLE sepenuhnya.'
    },
    wrong: [
      { en: 'Running Glue crawlers every 5 minutes adds recurring DPU charges and still introduces metadata sync overhead.', id: 'Menjalankan Glue crawler tiap 5 menit menambah biaya DPU berulang dan tetap menyisakan overhead sinkronisasi metadata.' },
      { en: '', id: '' },
      { en: 'Removing partitions forces Athena to scan the entire multi-year dataset on every query, driving scan costs and latency sky-high.', id: 'Menghapus partisi memaksa Athena memindai seluruh dataset multi-tahun di tiap query sehingga biaya dan latensi melonjak tajam.' },
      { en: 'Running hourly ALTER TABLE ADD PARTITION still requires ongoing sync jobs and leaves tens of thousands of catalog partitions to look up.', id: 'Menjalankan ALTER TABLE ADD PARTITION tiap jam tetap butuh job sinkronisasi dan menumpuk puluhan ribu partisi di katalog.' }
    ],
    keywords: [
      ['predictable date and hour folder prefixes', 'prefix folder tanggal dan jam yang terprediksi', 'Pola partisi tetap -> Athena Partition Projection'],
      ['ZERO crawler or partition-sync overhead', 'tanpa beban crawler atau sinkronisasi partisi', 'Hitung lokasi partisi di memori langsung di Athena']
    ],
    tip: {
      en: 'Predictable S3 partition paths with slow MSCK REPAIR or huge partition counts -> Athena Partition Projection.',
      id: 'Jalur partisi S3 terprediksi dengan MSCK REPAIR lambat atau puluhan ribu partisi -> Athena Partition Projection.'
    }
  },
  {
    id: 'dea-d2-13',
    domain: 2,
    task: '2.2',
    source: 'https://docs.aws.amazon.com/emr/latest/ReleaseGuide/emr-hive-metastore-glue.html',
    q: {
      en: 'A big data team launches transient Amazon EMR clusters for daily Apache Spark and Hive jobs and terminates them after completion to save costs. However, terminating each cluster wipes the local Hive metastore table definitions, and tables cannot be shared with Amazon Athena or Redshift Spectrum. What is the BEST solution?',
      id: 'Tim big data menyalakan cluster Amazon EMR sementara (transient) untuk job Apache Spark dan Hive harian lalu mematikannya setelah selesai agar hemat biaya. Namun mematikan cluster menghapus definisi tabel di Hive metastore lokal, dan tabel tidak bisa dibagi ke Amazon Athena atau Redshift Spectrum. Apa solusi TERBAIK?'
    },
    options: [
      { en: 'Keep the Amazon EMR cluster running continuously on Reserved Instances to preserve the metastore.', id: 'Biarkan cluster Amazon EMR menyala terus memakai Reserved Instances untuk menjaga metastore.' },
      { en: 'Host an external Apache Hive metastore on Amazon RDS for MySQL solely for the EMR clusters.', id: 'Jalankan external Apache Hive metastore di Amazon RDS for MySQL khusus untuk cluster EMR.' },
      { en: 'Configure Amazon EMR to use AWS Glue Data Catalog as its persistent external Hive metastore.', id: 'Konfigurasikan Amazon EMR agar memakai AWS Glue Data Catalog sebagai external Hive metastore persisten.' },
      { en: 'Run a bootstrap script that replays saved Hive DDL scripts from Amazon S3 on every new cluster.', id: 'Jalankan skrip bootstrap yang memutar ulang skrip DDL Hive dari Amazon S3 di tiap cluster baru.' }
    ],
    answer: 2,
    why: {
      en: 'Configuring AWS Glue Data Catalog as the external metastore for EMR Spark and Hive keeps table definitions durable outside transient EMR clusters and shares the exact same catalog natively with Amazon Athena, AWS Glue, and Amazon Redshift Spectrum.',
      id: 'Menggunakan AWS Glue Data Catalog sebagai external metastore bagi EMR Spark dan Hive membuat definisi tabel tetap persisten meski cluster transient dimatikan, sekaligus langsung berbagi katalog yang sama ke Amazon Athena, AWS Glue, dan Amazon Redshift Spectrum.'
    },
    wrong: [
      { en: 'Keeping EMR running 24/7 defeats transient cost savings and still fails to share the local metastore with Athena and Redshift Spectrum.', id: 'Menyalakan EMR 24/7 menghapus penghematan transient dan tetap tidak berbagi metastore lokal ke Athena dan Redshift Spectrum.' },
      { en: 'An external Hive metastore on RDS persists metadata across EMR clusters, but Athena and Redshift Spectrum use Glue Data Catalog natively rather than RDS Hive metastores.', id: 'Hive metastore di RDS memang persisten bagi EMR, tetapi Athena dan Redshift Spectrum terintegrasi native dengan Glue Data Catalog bukan RDS.' },
      { en: '', id: '' },
      { en: 'Replaying DDL scripts via bootstrap adds fragile maintenance and still does not publish table metadata to Athena or Redshift Spectrum.', id: 'Memutar ulang DDL lewat bootstrap menambah beban perawatan dan tetap tidak membagikan metadata tabel ke Athena atau Redshift Spectrum.' }
    ],
    keywords: [
      ['transient Amazon EMR clusters', 'cluster Amazon EMR sementara (transient)', 'Metastore harus terpisah dan persisten'],
      ['shared with Amazon Athena or Redshift Spectrum', 'dibagi ke Amazon Athena atau Redshift Spectrum', 'AWS Glue Data Catalog sebagai external Hive metastore EMR']
    ],
    tip: {
      en: 'Transient EMR clusters losing Hive metadata + sharing with Athena/Spectrum -> AWS Glue Data Catalog as external metastore.',
      id: 'Cluster EMR sementara kehilangan metadata Hive + berbagi ke Athena/Spectrum -> AWS Glue Data Catalog.'
    }
  },
  {
    id: 'dea-d2-14',
    domain: 2,
    task: '2.2',
    source: 'https://docs.aws.amazon.com/sagemaker-unified-studio/latest/userguide/what-is-sagemaker-unified-studio.html',
    q: {
      en: 'Multiple business units publish curated datasets across Amazon S3 and Amazon Redshift, but non-technical analysts struggle to search assets by business glossary terms, identify data owners, or request governed subscription approvals. Which AWS capability provides this centralized business data catalog?',
      id: 'Beberapa unit bisnis menerbitkan dataset olahan di Amazon S3 dan Amazon Redshift, tetapi analis non-teknis kesulitan mencari aset memakai istilah glosarium bisnis, menemukan pemilik data, atau mengajukan persetujuan langganan yang tertata. Fitur AWS mana yang menyediakan katalog data bisnis terpusat ini?'
    },
    options: [
      { en: 'AWS Glue Data Catalog technical tables', id: 'Tabel teknis AWS Glue Data Catalog' },
      { en: 'AWS Glue Schema Registry', id: 'AWS Glue Schema Registry' },
      { en: 'Amazon Redshift Data Sharing', id: 'Amazon Redshift Data Sharing' },
      { en: 'Amazon SageMaker Catalog', id: 'Amazon SageMaker Catalog' }
    ],
    answer: 3,
    why: {
      en: 'While AWS Glue Data Catalog is a technical catalog (schemas, partitions, S3 locations), Amazon SageMaker Catalog (part of Amazon SageMaker Unified Studio, built on Amazon DataZone) provides a business data catalog with business glossaries, metadata forms, asset search, data ownership, and governed publish/subscribe access workflows.',
      id: 'Sementara AWS Glue Data Catalog adalah katalog teknis (skema, partisi, jalur S3), Amazon SageMaker Catalog (bagian dari Amazon SageMaker Unified Studio berbasis Amazon DataZone) menyediakan katalog data bisnis lengkap dengan glosarium bisnis, pencarian aset, pemilik data, dan alur persetujuan langganan.'
    },
    wrong: [
      { en: 'AWS Glue Data Catalog stores technical table schemas and partitions rather than business glossaries and self-service subscription workflows.', id: 'AWS Glue Data Catalog menyimpan skema tabel teknis dan partisi, bukan glosarium bisnis atau alur persetujuan langganan.' },
      { en: 'AWS Glue Schema Registry validates streaming Avro, JSON, and Protobuf event schemas rather than providing a business asset catalog.', id: 'AWS Glue Schema Registry memvalidasi skema event streaming Avro/JSON/Protobuf, bukan katalog aset bisnis.' },
      { en: 'Redshift Data Sharing shares Redshift data between warehouses, but it does not provide a cross-service business glossary or asset discovery portal.', id: 'Redshift Data Sharing berbagi data antar warehouse Redshift tanpa glosarium bisnis lintas layanan atau portal penemuan aset.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['search assets by business glossary terms', 'mencari aset memakai istilah glosarium bisnis', 'Katalog data bisnis -> Amazon SageMaker Catalog'],
      ['request governed subscription approvals', 'mengajukan persetujuan langganan yang tertata', 'Publish/subscribe aset data di SageMaker Catalog (Unified Studio / DataZone)']
    ],
    tip: {
      en: 'Technical catalog (schemas/partitions) -> AWS Glue Data Catalog. Business catalog (glossary/ownership/subscriptions) -> Amazon SageMaker Catalog.',
      id: 'Katalog teknis (skema/partisi) -> AWS Glue Data Catalog. Katalog bisnis (glosarium/pemilik/langganan) -> Amazon SageMaker Catalog.'
    }
  },
  {
    id: 'dea-d2-15',
    domain: 2,
    task: '2.2',
    source: 'https://docs.aws.amazon.com/glue/latest/dg/incremental-crawls.html',
    q: {
      en: 'An Amazon S3 data lake prefix receives 10 GB of new Apache Parquet files daily, and occasionally a new optional column appears in incoming files. A daily AWS Glue crawler scans the entire multi-terabyte history, taking hours and inflating DPU bills. How should the data engineer optimize the crawler while keeping existing columns intact?',
      id: 'Sebuah prefix data lake Amazon S3 menerima 10 GB file Apache Parquet baru setiap hari, dan kadang muncul kolom opsional baru pada file masuk. AWS Glue crawler harian memindai seluruh riwayat multi-terabyte sehingga memakan waktu berjam-jam dan membengkakkan biaya DPU. Bagaimana data engineer mengoptimalkan crawler sambil menjaga kolom lama tetap utuh?'
    },
    options: [
      { en: 'Use incremental crawls for new folders or S3 events and update schema without dropping fields.', id: 'Gunakan incremental crawl untuk folder baru atau S3 event dan perbarui skema tanpa menghapus field.' },
      { en: 'Drop and recreate the Glue Data Catalog table before every daily crawl to reset partition history.', id: 'Hapus dan buat ulang tabel Glue Data Catalog sebelum tiap crawl harian untuk mereset riwayat partisi.' },
      { en: 'Switch the crawler recrawl policy to crawl everything while increasing the crawler schedule to hourly.', id: 'Ubah kebijakan recrawl crawler menjadi crawl everything sambil mempercepat jadwal crawler menjadi tiap jam.' },
      { en: 'Convert incoming Parquet files to uncompressed CSV so the Glue crawler finishes schema inference faster.', id: 'Konversi file Parquet masuk menjadi CSV tanpa kompresi agar Glue crawler selesai menebak skema lebih cepat.' }
    ],
    answer: 0,
    why: {
      en: 'Enabling incremental crawls (Crawl new folders only or S3 event-based crawls) skips already-cataloged historical terabytes, slashing DPU time and cost, while configuring the schema change policy to update the table definition (add new columns only, without deleting existing ones) preserves schema stability.',
      id: 'Mengaktifkan incremental crawl (hanya folder baru atau berbasis S3 event) melewati terabyte riwayat lama sehingga memangkas waktu dan biaya DPU, sementara schema change policy yang memperbarui definisi tabel tanpa menghapus kolom lama menjaga kestabilan skema.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'Dropping and recreating the table still requires scanning all multi-terabyte history and breaks Lake Formation grants and downstream pipelines.', id: 'Menghapus dan membuat ulang tabel tetap memindai seluruh riwayat multi-terabyte serta merusak izin Lake Formation.' },
      { en: 'Crawling everything hourly increases DPU costs 24x instead of avoiding redundant scans of historical folders.', id: 'Memindai semuanya setiap jam justru melipatgandakan biaya DPU 24 kali lipat tanpa menghentikan scan folder lama.' },
      { en: 'Parquet stores schema metadata in its footer, whereas CSV lacks embedded schemas and is larger and slower to crawl.', id: 'Parquet menyimpan metadata skema di footer-nya, sedangkan CSV tidak punya skema tertanam dan lebih lambat dipindai.' }
    ],
    keywords: [
      ['scans the entire multi-terabyte history', 'memindai seluruh riwayat multi-terabyte', 'Hindari full crawl berulang -> incremental crawl (new folders / S3 events)'],
      ['keeping existing columns intact', 'menjaga kolom lama tetap utuh', 'Atur schema change policy tanpa menghapus kolom lama']
    ],
    tip: {
      en: 'Cut AWS Glue crawler runtime and cost on growing S3 lakes -> incremental crawls (new folders only or S3 events).',
      id: 'Pangkas waktu dan biaya AWS Glue crawler di S3 besar -> incremental crawl (folder baru saja atau S3 events).'
    }
  },
  {
    id: 'dea-d2-16',
    domain: 2,
    task: '2.2',
    source: 'https://docs.aws.amazon.com/glue/latest/dg/custom-classifier.html',
    q: {
      en: 'A legacy ERP system exports pipe-delimited log files with a non-standard multi-line header format into Amazon S3. Built-in AWS Glue crawler classifiers misread the files as a single text column. How should the data engineer enable the crawler to parse and catalog these files accurately?',
      id: 'Sebuah sistem ERP legacy mengekspor file log berpemisah pipa (pipe-delimited) dengan format header multi-baris tidak standar ke Amazon S3. Classifier bawaan AWS Glue crawler salah membaca file sebagai satu kolom teks saja. Bagaimana data engineer membuat crawler mem-parsing dan mengatalog file ini secara akurat?'
    },
    options: [
      { en: 'Enable Amazon Athena Partition Projection on the malformed catalog table.', id: 'Aktifkan Amazon Athena Partition Projection pada tabel katalog yang salah terbaca.' },
      { en: 'Create a Glue custom classifier with Grok or custom CSV settings and attach it to the crawler.', id: 'Buat Glue custom classifier dengan Grok atau pengaturan CSV kustom lalu pasang pada crawler.' },
      { en: 'Enable AWS Glue Schema Registry compatibility mode on the S3 bucket prefix.', id: 'Aktifkan mode kompatibilitas AWS Glue Schema Registry pada prefix bucket S3.' },
      { en: 'Change the crawler recrawl behavior to crawl all folders on every scheduled execution.', id: 'Ubah perilaku recrawl crawler agar memindai seluruh folder di setiap eksekusi terjadwal.' }
    ],
    answer: 1,
    why: {
      en: 'AWS Glue crawlers evaluate attached custom classifiers (Grok patterns, custom CSV delimiter/header options, XML, or JSON path) before built-in classifiers, enabling accurate schema discovery for non-standard ERP and log formats.',
      id: 'AWS Glue crawler mengevaluasi custom classifier yang dipasang (pola Grok, opsi pemisah/header CSV kustom, XML, atau JSON path) sebelum classifier bawaan, sehingga format ERP atau log non-standar dapat dikatalog secara akurat.'
    },
    wrong: [
      { en: 'Partition Projection computes partition paths in Athena; it does not fix how a Glue crawler parses column delimiters and headers.', id: 'Partition Projection hanya menghitung jalur partisi di Athena, tidak memperbaiki cara crawler mem-parsing pemisah kolom dan header.' },
      { en: '', id: '' },
      { en: 'Glue Schema Registry validates streaming Avro/JSON/Protobuf schemas rather than configuring crawler file parsing on S3.', id: 'Glue Schema Registry memvalidasi skema streaming Avro/JSON/Protobuf, bukan mengatur parsing file crawler di S3.' },
      { en: 'Recrawling all folders still runs the same built-in classifiers and produces the exact same single-column schema error.', id: 'Memindai ulang seluruh folder tetap memakai classifier bawaan yang sama dan menghasilkan kesalahan satu kolom yang sama.' }
    ],
    keywords: [
      ['non-standard multi-line header format', 'format header multi-baris tidak standar', 'Classifier bawaan gagal -> buat Glue custom classifier'],
      ['Built-in AWS Glue crawler classifiers misread', 'Classifier bawaan AWS Glue crawler salah membaca', 'Pasang custom Grok atau custom CSV classifier di crawler']
    ],
    tip: {
      en: 'Non-standard log or delimited format misread by Glue crawler -> attach a Glue custom classifier (Grok or custom CSV).',
      id: 'Format log atau file berpemisah non-standar salah dibaca Glue crawler -> pasang Glue custom classifier.'
    }
  },
  {
    id: 'dea-d2-17',
    domain: 2,
    task: '2.2',
    source: 'https://docs.aws.amazon.com/glue/latest/dg/glue-connections.html',
    q: {
      en: 'An AWS Glue crawler and multiple Glue Spark jobs must access an on-premises Oracle database over AWS Direct Connect as well as a private Amazon Aurora PostgreSQL cluster. How should the data engineer centrally store reusable JDBC URLs, VPC subnets, security groups, and encrypted credentials?',
      id: 'Sebuah AWS Glue crawler dan beberapa job Glue Spark harus mengakses database Oracle on-premises lewat AWS Direct Connect serta cluster Amazon Aurora PostgreSQL privat. Bagaimana data engineer menyimpan JDBC URL, subnet VPC, security group, dan kredensial terenkripsi secara terpusat agar dapat dipakai ulang?'
    },
    options: [
      { en: 'Store JDBC URLs and credentials as plain job parameters on every Glue job and crawler.', id: 'Simpan JDBC URL dan kredensial sebagai parameter job biasa di setiap job Glue dan crawler.' },
      { en: 'Place a shared JSON configuration file with database passwords inside the S3 scripts bucket.', id: 'Taruh file konfigurasi JSON bersama berisi password database di dalam bucket skrip S3.' },
      { en: 'Create AWS Glue Connections linked to AWS Secrets Manager and the VPC networking settings.', id: 'Buat AWS Glue Connections yang ditautkan ke AWS Secrets Manager dan pengaturan jaringan VPC.' },
      { en: 'Store connection strings inside an Amazon DynamoDB table queried during Glue worker startup.', id: 'Simpan string koneksi di tabel Amazon DynamoDB yang di-query saat startup worker Glue.' }
    ],
    answer: 2,
    why: {
      en: 'AWS Glue Connections store reusable source/target connection metadata (JDBC URLs, private VPC subnet/security group settings, and encrypted AWS Secrets Manager references), so both crawlers and ETL jobs share one secure configuration.',
      id: 'AWS Glue Connections menyimpan metadata koneksi sumber/target yang dapat dipakai ulang, termasuk JDBC URL, pengaturan subnet/security group VPC privat, dan referensi terenkripsi AWS Secrets Manager, agar crawler dan job ETL berbagi satu konfigurasi aman.'
    },
    wrong: [
      { en: 'Passing credentials as plain job parameters duplicates configuration across jobs and risks exposing passwords in logs and console metadata.', id: 'Menyimpan kredensial di parameter job menduplikasi konfigurasi dan berisiko membocorkan password di log maupun konsol.' },
      { en: 'Storing plaintext database passwords in an S3 JSON file lacks managed secret rotation and does not configure VPC ENIs for Glue.', id: 'Menaruh password plaintext di file JSON S3 tidak menyediakan rotasi rahasia terkelola dan tidak mengatur ENI VPC bagi Glue.' },
      { en: '', id: '' },
      { en: 'Glue crawlers and jobs still need a Glue Connection to attach ENIs to private VPC subnets; a DynamoDB table cannot provision Glue VPC networking.', id: 'Crawler dan job Glue tetap butuh Glue Connection agar ENI terpasang di private subnet VPC; tabel DynamoDB tidak bisa mengatur jaringan VPC Glue.' }
    ],
    keywords: [
      ['reusable JDBC URLs, VPC subnets, security groups', 'JDBC URL, subnet VPC, security group', 'Metadata koneksi terpusat untuk crawler & job -> AWS Glue Connections'],
      ['encrypted credentials', 'kredensial terenkripsi', 'Tautkan Glue Connection ke AWS Secrets Manager']
    ],
    tip: {
      en: 'Reusable VPC, JDBC, and Secrets Manager metadata for Glue crawlers and jobs -> AWS Glue Connections.',
      id: 'Metadata VPC, JDBC, dan Secrets Manager yang dipakai ulang crawler & job Glue -> AWS Glue Connections.'
    }
  },
  {
    id: 'dea-d2-18',
    domain: 2,
    task: '2.2',
    source: 'https://docs.aws.amazon.com/athena/latest/ug/alter-table-add-partition.html',
    q: {
      en: 'After an ETL job writes two new daily folders into an existing Hive-partitioned Amazon S3 table that does not use Partition Projection, an analyst queries Amazon Athena and sees zero rows for those two days. What is the FASTEST, lowest-cost way to register only those two known paths in the AWS Glue Data Catalog?',
      id: 'Setelah job ETL menulis dua folder harian baru ke tabel Amazon S3 berpartisi Hive yang tidak memakai Partition Projection, seorang analis menjalankan query di Amazon Athena dan melihat nol baris untuk kedua hari itu. Apa cara TERCEPAT dan termurah untuk mendaftarkan hanya dua jalur yang sudah diketahui tersebut ke AWS Glue Data Catalog?'
    },
    options: [
      { en: 'Run a full AWS Glue crawler across the entire 50 TB S3 data lake bucket.', id: 'Jalankan AWS Glue crawler penuh pada seluruh bucket data lake S3 berukuran 50 TB.' },
      { en: 'Execute MSCK REPAIR TABLE in Athena to sync every partition in the 50 TB table.', id: 'Jalankan MSCK REPAIR TABLE di Athena untuk menyinkronkan setiap partisi pada tabel 50 TB tersebut.' },
      { en: 'Drop and recreate the Athena external table using CTAS over the entire S3 bucket.', id: 'Hapus dan buat ulang external table Athena memakai CTAS atas seluruh bucket S3.' },
      { en: 'Run ALTER TABLE ADD PARTITION in Athena or Glue BatchCreatePartition for both paths.', id: 'Jalankan ALTER TABLE ADD PARTITION di Athena atau Glue BatchCreatePartition untuk kedua jalur.' }
    ],
    answer: 3,
    why: {
      en: 'When the pipeline already knows the exact S3 URIs of newly written partitions, running ALTER TABLE ... ADD IF NOT EXISTS PARTITION in Athena (or calling the AWS Glue BatchCreatePartition API) registers those two partitions directly in milliseconds at near-zero cost without listing existing prefixes.',
      id: 'Ketika pipeline sudah mengetahui pasti URI S3 partisi yang baru ditulis, menjalankan ALTER TABLE ... ADD IF NOT EXISTS PARTITION di Athena (atau API AWS Glue BatchCreatePartition) mendaftarkannya langsung dalam milidetik hampir tanpa biaya tanpa perlu mendaftar prefix lama.'
    },
    wrong: [
      { en: 'Running a full Glue crawler across 50 TB wastes DPU minutes and money just to register two known partition paths.', id: 'Menjalankan Glue crawler penuh atas 50 TB membuang waktu dan biaya DPU hanya untuk mendaftarkan dua jalur partisi yang sudah diketahui.' },
      { en: 'MSCK REPAIR TABLE scans and lists all S3 prefixes under the table, which becomes slow and can time out on large tables.', id: 'MSCK REPAIR TABLE memindai dan mendaftar seluruh prefix S3 di tabel sehingga lambat dan rawan timeout pada tabel besar.' },
      { en: 'Rebuilding the table with CTAS rewrites and scans all 50 TB of data, which is slow and very expensive.', id: 'Membuat ulang tabel dengan CTAS memindai dan menulis ulang seluruh 50 TB data sehingga sangat lambat dan mahal.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['register only those two known paths', 'mendaftarkan hanya dua jalur yang sudah diketahui tersebut', 'Path partisi baru sudah diketahui -> ALTER TABLE ADD PARTITION / BatchCreatePartition'],
      ['FASTEST, lowest-cost way', 'cara TERCEPAT dan termurah', 'Hindari full crawl atau MSCK REPAIR TABLE pada tabel 50 TB']
    ],
    tip: {
      en: 'Register known new S3 partitions -> ALTER TABLE ADD PARTITION or Glue BatchCreatePartition. Predictable pattern -> Partition Projection.',
      id: 'Daftar partisi S3 baru yang path-nya sudah pasti -> ALTER TABLE ADD PARTITION atau BatchCreatePartition.'
    }
  },
  {
    id: 'dea-d2-19',
    domain: 2,
    task: '2.2',
    source: 'https://docs.aws.amazon.com/glue/latest/dg/catalog-and-crawler.html',
    q: {
      en: 'Three analytics teams query the same curated Amazon S3 Parquet datasets using Amazon Athena, Amazon EMR Spark, and Amazon Redshift Spectrum. The organization wants a single serverless technical metadata repository so schema updates appear consistently across all three engines without duplicating table definitions. Which service should they standardize on?',
      id: 'Tiga tim analitik men-query dataset Parquet Amazon S3 olahan yang sama memakai Amazon Athena, Amazon EMR Spark, dan Amazon Redshift Spectrum. Organisasi menginginkan satu repositori metadata teknis serverless agar pembaruan skema tampil konsisten di ketiga engine tanpa menduplikasi definisi tabel. Layanan mana yang harus dijadikan standar?'
    },
    options: [
      { en: 'AWS Glue Data Catalog', id: 'AWS Glue Data Catalog' },
      { en: 'Amazon RDS for MySQL Hive metastore', id: 'Hive metastore di Amazon RDS for MySQL' },
      { en: 'AWS Systems Manager Parameter Store', id: 'AWS Systems Manager Parameter Store' },
      { en: 'Amazon DynamoDB Global Tables', id: 'Amazon DynamoDB Global Tables' }
    ],
    answer: 0,
    why: {
      en: 'AWS Glue Data Catalog is a fully managed, serverless technical metadata catalog integrated natively with Amazon Athena, Amazon EMR, AWS Glue, AWS Lake Formation, and Amazon Redshift Spectrum.',
      id: 'AWS Glue Data Catalog adalah katalog metadata teknis serverless terkelola penuh yang terintegrasi native dengan Amazon Athena, Amazon EMR, AWS Glue, AWS Lake Formation, dan Amazon Redshift Spectrum.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'An RDS-hosted Hive metastore requires managing a database instance and is not natively integrated as the default shared catalog for Athena and Redshift Spectrum.', id: 'Hive metastore di RDS bukan serverless dan tidak terintegrasi native sebagai katalog bersama default untuk Athena dan Redshift Spectrum.' },
      { en: 'Parameter Store stores configuration strings and secrets, not Hive/Iceberg table schemas and S3 partition metadata.', id: 'Parameter Store menyimpan string konfigurasi dan rahasia, bukan skema tabel analitik atau metadata partisi S3.' },
      { en: 'DynamoDB is an operational NoSQL database and cannot serve as the shared SQL table metastore for Athena, EMR, and Redshift Spectrum.', id: 'DynamoDB adalah database NoSQL operasional dan tidak bisa berfungsi sebagai metastore tabel SQL untuk Athena, EMR, dan Redshift Spectrum.' }
    ],
    keywords: [
      ['Amazon Athena, Amazon EMR Spark, and Amazon Redshift Spectrum', 'Amazon Athena, Amazon EMR Spark, dan Amazon Redshift Spectrum', 'Katalog metadata teknis bersama lintas engine -> AWS Glue Data Catalog'],
      ['single serverless technical metadata repository', 'satu repositori metadata teknis serverless', 'AWS Glue Data Catalog terintegrasi native di seluruh engine analitik AWS']
    ],
    tip: {
      en: 'Shared serverless technical metadata catalog across Athena, EMR, Glue, and Redshift Spectrum -> AWS Glue Data Catalog.',
      id: 'Katalog metadata teknis serverless bersama untuk Athena, EMR, Glue, dan Redshift Spectrum -> AWS Glue Data Catalog.'
    }
  },
  {
    id: 'dea-d2-20',
    domain: 2,
    task: '2.3',
    source: 'https://docs.aws.amazon.com/redshift/latest/dg/r_COPY.html',
    q: {
      en: 'A data engineer must load 400 GB of daily sales records from Amazon S3 into a 16-slice Amazon Redshift cluster as fast as possible while guaranteeing that only an exact approved list of files is loaded, ignoring stray or partial files in the same S3 prefix. Which approach follows Redshift best practices?',
      id: 'Seorang data engineer harus memuat 400 GB data penjualan harian dari Amazon S3 ke cluster Amazon Redshift 16 slice secepat mungkin sambil menjamin hanya daftar file resmi yang dimuat, mengabaikan file nyasar atau parsial di prefix S3 yang sama. Pendekatan mana yang mengikuti best practice Redshift?'
    },
    options: [
      { en: 'Merge all 400 GB into one uncompressed CSV file and load it via Redshift COPY with prefix matching.', id: 'Gabungkan seluruh 400 GB menjadi satu file CSV tanpa kompresi lalu muat memakai Redshift COPY berdasarkan prefix.' },
      { en: 'Split compressed files as a multiple of 16 slices and run Redshift COPY with a JSON MANIFEST.', id: 'Pecah file terkompresi menjadi kelipatan 16 slice lalu jalankan Redshift COPY memakai JSON MANIFEST.' },
      { en: 'Run Redshift UNLOAD with a JSON MANIFEST from the S3 bucket directly into the Redshift table.', id: 'Jalankan Redshift UNLOAD dengan JSON MANIFEST dari bucket S3 langsung ke tabel Redshift.' },
      { en: 'Read the S3 prefix using AWS Lambda and run multi-row INSERT statements into Redshift.', id: 'Baca prefix S3 memakai AWS Lambda lalu jalankan pernyataan INSERT banyak baris ke Redshift.' }
    ],
    answer: 1,
    why: {
      en: 'Redshift COPY achieves peak parallel throughput when data is split into evenly sized compressed files (such as Parquet, Gzip, or Zstd) in a multiple of the cluster slice count (16). Providing a JSON manifest with the MANIFEST option guarantees Redshift loads only the exact listed S3 URIs and ignores stray files.',
      id: 'Redshift COPY mencapai throughput paralel puncak ketika data dipecah menjadi file terkompresi berukuran seimbang sejumlah kelipatan jumlah slice cluster (16). Menyertakan file JSON manifest dengan opsi MANIFEST menjamin Redshift hanya memuat URI S3 yang terdaftar dan mengabaikan file nyasar.'
    },
    wrong: [
      { en: 'A single uncompressed file limits parallelism to one slice, and prefix matching risks loading stray or partial files in the folder.', id: 'Satu file tanpa kompresi membatasi paralelisme ke satu slice saja, dan pencocokan prefix berisiko ikut memuat file nyasar.' },
      { en: '', id: '' },
      { en: 'Redshift UNLOAD exports query results out of Redshift to S3; COPY is the command that loads data from S3 into Redshift.', id: 'Redshift UNLOAD mengekspor data keluar dari Redshift ke S3; untuk memuat masuk dari S3 harus memakai COPY.' },
      { en: 'Loading 400 GB via Lambda INSERT statements is orders of magnitude slower than parallel COPY and exceeds Lambda memory/time limits.', id: 'Memuat 400 GB lewat INSERT dari Lambda jauh lebih lambat dibanding COPY paralel dan melampaui batas memori/waktu Lambda.' }
    ],
    keywords: [
      ['16-slice Amazon Redshift cluster as fast as possible', 'cluster Amazon Redshift 16 slice secepat mungkin', 'Split file terkompresi kelipatan jumlah slice untuk COPY paralel'],
      ['only an exact approved list of files is loaded', 'hanya daftar file resmi yang dimuat', 'Gunakan Redshift COPY dengan opsi JSON MANIFEST']
    ],
    tip: {
      en: 'Fastest deterministic bulk load S3 -> Redshift: COPY + compressed split files (multiple of slices) + JSON MANIFEST.',
      id: 'Muat massal S3 -> Redshift tercepat & akurat: COPY + file terkompresi kelipatan slice + JSON MANIFEST.'
    }
  },
  {
    id: 'dea-d2-21',
    domain: 2,
    task: '2.3',
    source: 'https://docs.aws.amazon.com/redshift/latest/dg/r_UNLOAD.html',
    q: {
      en: 'After completing nightly SQL aggregations in Amazon Redshift, a team must export 150 GB of curated summary rows back to an Amazon S3 data lake in Apache Parquet format partitioned by region so Amazon Athena and Amazon SageMaker AI can read them efficiently. Which Redshift command should they run?',
      id: 'Setelah menyelesaikan agregasi SQL malam di Amazon Redshift, sebuah tim harus mengekspor 150 GB baris ringkasan olahan kembali ke data lake Amazon S3 dalam format Apache Parquet yang dipartisi menurut region agar Amazon Athena dan Amazon SageMaker AI bisa membacanya secara efisien. Perintah Redshift mana yang harus mereka jalankan?'
    },
    options: [
      { en: 'COPY with FORMAT AS PARQUET targeting the destination Amazon S3 prefix', id: 'COPY dengan FORMAT AS PARQUET yang menargetkan prefix Amazon S3 tujuan' },
      { en: 'CREATE EXTERNAL TABLE AS SELECT writing rows into Amazon Redshift Spectrum', id: 'CREATE EXTERNAL TABLE AS SELECT yang menulis baris ke Amazon Redshift Spectrum' },
      { en: 'UNLOAD with FORMAT AS PARQUET and PARTITION BY writing directly to Amazon S3', id: 'UNLOAD dengan FORMAT AS PARQUET dan PARTITION BY menulis langsung ke Amazon S3' },
      { en: 'ANALYZE COMPRESSION exporting optimized Parquet column blocks to Amazon S3', id: 'ANALYZE COMPRESSION yang mengekspor blok kolom Parquet teroptimasi ke Amazon S3' }
    ],
    answer: 2,
    why: {
      en: 'Amazon Redshift UNLOAD exports SELECT query results in parallel across compute slices directly into Amazon S3, with built-in support for FORMAT AS PARQUET and PARTITION BY (region) for immediate Athena and SageMaker consumption.',
      id: 'Perintah Amazon Redshift UNLOAD mengekspor hasil query SELECT secara paralel lintas compute slice langsung ke Amazon S3, dengan dukungan bawaan FORMAT AS PARQUET dan PARTITION BY (region) agar siap dipakai Athena dan SageMaker.'
    },
    wrong: [
      { en: 'Redshift COPY loads data from Amazon S3 into a Redshift table rather than exporting data from Redshift to S3.', id: 'Redshift COPY memuat data dari S3 masuk ke tabel Redshift, arah yang berlawanan.' },
      { en: 'Redshift does not support CREATE EXTERNAL TABLE AS SELECT; exporting Redshift query output to S3 uses UNLOAD.', id: 'Redshift tidak mendukung CREATE EXTERNAL TABLE AS SELECT; ekspor hasil query Redshift ke S3 menggunakan perintah UNLOAD.' },
      { en: '', id: '' },
      { en: 'ANALYZE COMPRESSION inspects Redshift columns to recommend compression encodings; it does not export data to S3.', id: 'ANALYZE COMPRESSION hanya menganalisis dan merekomendasikan encoding kompresi kolom, tidak mengekspor data ke S3.' }
    ],
    keywords: [
      ['export 150 GB of curated summary rows back to an Amazon S3', 'mengekspor 150 GB baris ringkasan olahan kembali ke data lake Amazon S3', 'Ekspor paralel Redshift -> S3 memakai UNLOAD'],
      ['Apache Parquet format partitioned by region', 'format Apache Parquet yang dipartisi menurut region', 'UNLOAD ... FORMAT AS PARQUET PARTITION BY (region)']
    ],
    tip: {
      en: 'S3 -> Redshift = COPY. Redshift -> S3 (parallel Parquet + partitioned) = UNLOAD.',
      id: 'S3 -> Redshift = COPY. Redshift -> S3 (Parquet paralel + partisi) = UNLOAD.'
    }
  },
  {
    id: 'dea-d2-22',
    domain: 2,
    task: '2.3',
    source: 'https://docs.aws.amazon.com/AmazonS3/latest/userguide/object-lifecycle-mgmt.html',
    q: {
      en: 'A clickstream data lake stores raw JSON files in Amazon S3. Files are queried frequently for 30 days, accessed occasionally for the next 60 days with millisecond retrieval required, archived for 5 years with 12-hour retrieval acceptable, and must be permanently deleted after 5 years. What is the MOST cost-effective automated configuration?',
      id: 'Sebuah data lake clickstream menyimpan file JSON mentah di Amazon S3. File sering di-query selama 30 hari, diakses sesekali pada 60 hari berikutnya dengan syarat ambil milidetik, diarsipkan 5 tahun dengan waktu ambil 12 jam boleh, dan wajib dihapus permanen setelah 5 tahun. Konfigurasi otomatis mana yang PALING hemat biaya?'
    },
    options: [
      { en: 'Keep all files in S3 Standard for 5 years and schedule a Lambda function to delete old prefixes.', id: 'Simpan semua file di S3 Standard selama 5 tahun lalu jadwalkan Lambda untuk menghapus prefix lama.' },
      { en: 'Transition files directly to S3 Glacier Deep Archive on day 1 and expire objects after 5 years.', id: 'Pindahkan file langsung ke S3 Glacier Deep Archive pada hari ke-1 lalu hapus objek setelah 5 tahun.' },
      { en: 'Enable S3 Intelligent-Tiering without setting an expiration rule so cold files auto-delete at 5 years.', id: 'Aktifkan S3 Intelligent-Tiering tanpa aturan expiration agar file dingin terhapus otomatis pada tahun ke-5.' },
      { en: 'Set S3 Lifecycle transitions from Standard to IA or Glacier Instant, then Deep Archive, then Expiration.', id: 'Atur transisi S3 Lifecycle dari Standard ke IA atau Glacier Instant, lalu Deep Archive, lalu Expiration.' }
    ],
    answer: 3,
    why: {
      en: 'S3 Lifecycle policies automate both storage-class transitions (S3 Standard (days 0–30) to S3 Standard-IA or Glacier Instant Retrieval (days 30–90, millisecond access) to S3 Glacier Deep Archive (day 90 to 5 years, 12-hour standard retrieval) and permanent Expiration at 5 years with zero custom code.',
      id: 'S3 Lifecycle policies mengotomatisasi perpindahan kelas, yaitu S3 Standard (hari 0-30) ke S3 Standard-IA atau Glacier Instant Retrieval (hari 30-90, akses milidetik) ke S3 Glacier Deep Archive (hari 90-5 tahun, ambil 12 jam), sekaligus Expiration permanen setelah 5 tahun tanpa kode kustom.'
    },
    wrong: [
      { en: 'Leaving 5 years of archive data in S3 Standard wastes storage spend, and writing a Lambda deletion script adds avoidable overhead.', id: 'Menyimpan 5 tahun data arsip di S3 Standard jauh lebih mahal dan skrip hapus Lambda menambah beban operasional.' },
      { en: 'Moving objects to Glacier Deep Archive on day 1 violates the millisecond retrieval requirement during days 1–90 and incurs 180-day minimum charges.', id: 'Memindahkan objek ke Glacier Deep Archive di hari ke-1 melanggar syarat akses milidetik pada 90 hari pertama.' },
      { en: 'S3 Intelligent-Tiering never expires or deletes objects automatically; a Lifecycle Expiration rule is still required.', id: 'S3 Intelligent-Tiering tidak pernah menghapus objek secara otomatis; aturan Lifecycle Expiration tetap wajib dipasang.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['queried frequently for 30 days, accessed occasionally for the next 60 days', 'sering di-query selama 30 hari, diakses sesekali pada 60 hari berikutnya', 'S3 Lifecycle Transition sesuai pola akses'],
      ['permanently deleted after 5 years', 'dihapus permanen setelah 5 tahun', 'S3 Lifecycle Expiration + Glacier Deep Archive']
    ],
    tip: {
      en: 'Predictable S3 age tiering + auto-delete after retention limit -> S3 Lifecycle Transition and Expiration rules.',
      id: 'Tiering S3 berdasarkan umur + hapus otomatis di batas retensi -> aturan S3 Lifecycle Transition & Expiration.'
    }
  },
  {
    id: 'dea-d2-23',
    domain: 2,
    task: '2.3',
    source: 'https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/TTL.html',
    q: {
      en: 'An IoT session table in Amazon DynamoDB grows by 20 million items daily. Active queries only need the latest 14 days of sessions, and best-effort removal within a few days of expiration is acceptable if deleted items are archived to Amazon S3 with ZERO write capacity unit consumption. What should the team configure?',
      id: 'Sebuah tabel sesi IoT di Amazon DynamoDB bertambah 20 juta item per hari. Query aktif hanya butuh 14 hari sesi terakhir, dan penghapusan best-effort dalam beberapa hari setelah kedaluwarsa dapat diterima asalkan item terhapus diarsipkan ke Amazon S3 dengan konsumsi write capacity unit NOL. Apa yang harus dikonfigurasi tim?'
    },
    options: [
      { en: 'Enable DynamoDB TTL on an epoch attribute and stream TTL deletes to S3.', id: 'Aktifkan DynamoDB TTL pada atribut epoch lalu alirkan delete TTL ke S3.' },
      { en: 'Run a nightly AWS Glue job scanning DynamoDB to export old items to S3 and call BatchWriteItem delete.', id: 'Jalankan job AWS Glue tiap malam men-scan DynamoDB untuk ekspor item lama ke S3 dan panggil BatchWriteItem delete.' },
      { en: 'Enable DynamoDB Point-in-Time Recovery to prune items older than 14 days and copy them into S3.', id: 'Aktifkan DynamoDB Point-in-Time Recovery untuk memangkas item lebih dari 14 hari dan menyalinnya ke S3.' },
      { en: 'Export the full DynamoDB table to S3 every 14 days and delete expired items using an ECS worker.', id: 'Ekspor penuh tabel DynamoDB ke S3 tiap 14 hari lalu hapus item kedaluwarsa memakai worker ECS.' }
    ],
    answer: 0,
    why: {
      en: 'DynamoDB Time to Live (TTL) deletes expired items automatically in the background (best-effort within a few days) at zero WCU cost. Enabling DynamoDB Streams captures TTL-deleted items so AWS Lambda or Amazon Data Firehose archives them seamlessly to Amazon S3.',
      id: 'DynamoDB Time to Live (TTL) menghapus item kedaluwarsa otomatis di latar belakang (best-effort dalam beberapa hari) dengan biaya WCU nol. Mengaktifkan DynamoDB Streams menangkap item yang dihapus TTL agar Lambda atau Firehose langsung mengarsipkannya ke Amazon S3.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'Scanning and calling BatchWriteItem DeleteRequest consumes heavy RCU and WCU capacity, violating the zero-WCU constraint.', id: 'Scan dan BatchWriteItem DeleteRequest mengonsumsi RCU dan WCU besar, melanggar syarat WCU nol.' },
      { en: 'PITR retains continuous backups for recovery; it does not delete expired items from the live table.', id: 'PITR menyimpan backup kontinu untuk pemulihan, tidak menghapus item kedaluwarsa dari tabel aktif.' },
      { en: 'Deleting items from an ECS worker still invokes DynamoDB delete APIs that consume write capacity units.', id: 'Menghapus item dari worker ECS tetap memanggil API delete DynamoDB yang memakan write capacity units.' }
    ],
    keywords: [
      ['best-effort removal within a few days', 'penghapusan best-effort dalam beberapa hari', 'Sifat hapus latar belakang gratis WCU -> DynamoDB TTL'],
      ['archived to Amazon S3 with ZERO write capacity unit consumption', 'diarsipkan ke Amazon S3 dengan konsumsi write capacity unit NOL', 'DynamoDB TTL + DynamoDB Streams -> Lambda/Firehose -> S3']
    ],
    tip: {
      en: 'Best-effort DynamoDB auto-expiration at zero WCU cost + S3 archive -> DynamoDB TTL + DynamoDB Streams.',
      id: 'Hapus otomatis best-effort DynamoDB tanpa WCU + arsip S3 -> DynamoDB TTL + DynamoDB Streams.'
    }
  },
  {
    id: 'dea-d2-24',
    domain: 2,
    task: '2.3',
    source: 'https://docs.aws.amazon.com/athena/latest/ug/querying-iceberg-data-optimization.html',
    q: {
      en: 'A European consumer app stores 100 TB of user click history in an Amazon S3 data lake. Under GDPR erasure rules, all rows for a specific user_id must be physically removed across historical partitions within 7 days without manually rewriting hundreds of plain Parquet files via custom scripts. Which design meets this requirement BEST?',
      id: 'Sebuah aplikasi konsumen di Eropa menyimpan 100 TB riwayat klik pengguna di data lake Amazon S3. Di bawah aturan penghapusan GDPR, semua baris untuk user_id tertentu harus terhapus secara fisik di seluruh partisi historis dalam 7 hari tanpa menulis ulang ratusan file Parquet biasa secara manual lewat skrip kustom. Desain mana yang PALING memenuhi syarat ini?'
    },
    options: [
      { en: 'Store plain Gzip CSV files in S3 and run S3 Lifecycle expiration rules against the bucket.', id: 'Simpan file CSV Gzip biasa di S3 lalu jalankan aturan S3 Lifecycle expiration pada bucket.' },
      { en: 'Use Apache Iceberg tables in S3, run SQL DELETE by user_id, then run OPTIMIZE and VACUUM.', id: 'Gunakan tabel Apache Iceberg di S3, jalankan SQL DELETE per user_id, lalu OPTIMIZE dan VACUUM.' },
      { en: 'Enable S3 Object Lock in Compliance mode so historical clickstream records follow legal rules.', id: 'Aktifkan S3 Object Lock mode Compliance agar riwayat clickstream mengikuti aturan hukum.' },
      { en: 'Run an AWS Glue crawler with DeleteBehavior set to DELETE_FROM_DATABASE across all partitions.', id: 'Jalankan AWS Glue crawler dengan DeleteBehavior DELETE_FROM_DATABASE di seluruh partisi.' }
    ],
    answer: 1,
    why: {
      en: 'Athena applies an Iceberg DELETE as merge-on-read: it writes delete files and leaves the original data files in place. OPTIMIZE REWRITE DATA rewrites the affected files without the deleted rows, once a data file reaches the table\'s delete file threshold (2 by default, and it can be set to 1). VACUUM then expires old snapshots (after 5 days by default) and removes the files that only those snapshots used, which completes the physical erasure.',
      id: 'Athena menjalankan DELETE Iceberg secara merge-on-read: yang ditulis adalah delete file, sedangkan file data asli tetap ada. OPTIMIZE REWRITE DATA menulis ulang file terkait tanpa baris yang dihapus, asalkan ambang jumlah delete file terpenuhi (bawaan 2, bisa diatur menjadi 1). Setelah itu VACUUM menghapus snapshot lama (bawaan setelah 5 hari) beserta file yang hanya dipakai snapshot tersebut, sehingga penghapusan fisiknya tuntas.'
    },
    wrong: [
      { en: 'S3 Lifecycle expiration removes whole objects by age, not individual user_id rows inside multi-user files.', id: 'S3 Lifecycle expiration menghapus seluruh file berdasarkan umur, bukan baris user_id tertentu di dalam file bersama.' },
      { en: '', id: '' },
      { en: 'S3 Object Lock Compliance mode prevents objects from being deleted before retention ends, blocking GDPR erasure requests.', id: 'S3 Object Lock mode Compliance justru mencegah penghapusan objek sebelum retensi habis sehingga menghalangi permintaan hapus GDPR.' },
      { en: 'Glue crawler DeleteBehavior updates catalog metadata when S3 folders disappear; it never deletes rows or S3 files.', id: 'DeleteBehavior Glue crawler hanya mengubah metadata katalog saat folder S3 hilang, tidak menghapus baris atau file di S3.' }
    ],
    keywords: [
      ['GDPR erasure rules', 'aturan penghapusan GDPR', 'Hapus baris spesifik di data lake S3 -> Apache Iceberg DELETE'],
      ['physically removed across historical partitions', 'terhapus secara fisik di seluruh partisi historis', 'OPTIMIZE menulis ulang file, lalu VACUUM membuang snapshot dan file lama']
    ],
    tip: {
      en: 'GDPR row deletion in an S3 data lake -> Iceberg DELETE (mark), OPTIMIZE (rewrite files), VACUUM (drop old snapshots and files).',
      id: 'Hapus baris GDPR di data lake S3 -> Iceberg DELETE (tandai), OPTIMIZE (tulis ulang file), VACUUM (buang snapshot dan file lama).'
    }
  },
  {
    id: 'dea-d2-25',
    domain: 2,
    task: '2.3',
    source: 'https://docs.aws.amazon.com/AmazonS3/latest/userguide/Versioning.html',
    q: {
      en: 'An engineer accidentally executes a buggy ETL job that overwrites a critical curated Parquet dataset in Amazon S3 and deletes 500 objects. Which S3 feature must have been enabled beforehand so the team can immediately restore prior object copies and undo the deletions?',
      id: 'Seorang engineer tidak sengaja menjalankan job ETL ber-bug yang menimpa dataset Parquet olahan penting di Amazon S3 dan menghapus 500 objek. Fitur S3 mana yang harus sudah diaktifkan sebelumnya agar tim bisa langsung memulihkan salinan objek lama dan membatalkan penghapusan tersebut?'
    },
    options: [
      { en: 'Amazon S3 Intelligent-Tiering', id: 'Amazon S3 Intelligent-Tiering' },
      { en: 'Amazon S3 Transfer Acceleration', id: 'Amazon S3 Transfer Acceleration' },
      { en: 'Amazon S3 Versioning', id: 'Amazon S3 Versioning' },
      { en: 'Amazon S3 Lifecycle Policies', id: 'Amazon S3 Lifecycle Policies' }
    ],
    answer: 2,
    why: {
      en: 'Amazon S3 Versioning retains previous versions whenever an object is overwritten and inserts a delete marker rather than permanently erasing objects on standard deletes, allowing immediate restoration.',
      id: 'Amazon S3 Versioning menyimpan versi sebelumnya setiap kali objek ditimpa dan menaruh delete marker alih-alih menghapus permanen saat delete biasa, sehingga objek dan versi lama dapat langsung dipulihkan.'
    },
    wrong: [
      { en: 'S3 Intelligent-Tiering moves objects between access tiers to save costs; it does not keep overwritten or deleted copies.', id: 'S3 Intelligent-Tiering hanya memindahkan kelas akses untuk hemat biaya, tidak menyimpan salinan lama atau terhapus.' },
      { en: 'S3 Transfer Acceleration speeds up long-distance uploads via edge locations and does not protect against overwrites.', id: 'S3 Transfer Acceleration hanya mempercepat unggahan jarak jauh, bukan melindungi dari penimpaan objek.' },
      { en: '', id: '' },
      { en: 'S3 Lifecycle Policies automate tiering and expiration; without Versioning enabled, overwritten or deleted objects cannot be recovered.', id: 'S3 Lifecycle Policies mengatur tiering dan penghapusan otomatis; tanpa Versioning, objek yang tertimpa atau terhapus tidak bisa dipulihkan.' }
    ],
    keywords: [
      ['overwrites a critical curated Parquet dataset', 'menimpa dataset Parquet olahan penting', 'Simpan salinan lama saat ditimpa -> Amazon S3 Versioning'],
      ['restore prior object copies and undo the deletions', 'memulihkan salinan objek lama dan membatalkan penghapusan', 'S3 Versioning menaruh delete marker yang bisa dihapus']
    ],
    tip: {
      en: 'Recover accidentally overwritten or deleted S3 objects -> Amazon S3 Versioning (pair with Object Lock for WORM).',
      id: 'Pulihkan objek S3 yang tertimpa atau terhapus tak sengaja -> Amazon S3 Versioning.'
    }
  },
  {
    id: 'dea-d2-26',
    domain: 2,
    task: '2.3',
    source: 'https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Point-in-time-recovery.html',
    q: {
      en: 'A production Amazon DynamoDB table suffered accidental mass item corruption from a faulty deployment 3 hours ago. The team must restore the table to its exact state 5 minutes before the deployment without affecting live production traffic during the restore process. Which DynamoDB feature enables this?',
      id: 'Sebuah tabel produksi Amazon DynamoDB mengalami kerusakan item massal akibat deployment keliru 3 jam lalu. Tim harus memulihkan tabel ke kondisi persis 5 menit sebelum deployment tanpa mengganggu trafik produksi aktif selama proses pemulihan. Fitur DynamoDB mana yang memungkinkan ini?'
    },
    options: [
      { en: 'DynamoDB Time to Live (TTL) expiration', id: 'Kedaluwarsa DynamoDB Time to Live (TTL)' },
      { en: 'DynamoDB Adaptive Capacity scaling', id: 'Skala DynamoDB Adaptive Capacity' },
      { en: 'DynamoDB On-Demand Backups schedule', id: 'Jadwal DynamoDB On-Demand Backups' },
      { en: 'DynamoDB Point-in-Time Recovery (PITR)', id: 'DynamoDB Point-in-Time Recovery (PITR)' }
    ],
    answer: 3,
    why: {
      en: 'DynamoDB Point-in-Time Recovery (PITR) maintains continuous automated backups with per-second granularity over a configurable recovery period of 1 to 35 days, and always restores to a brand-new table without impacting live production traffic.',
      id: 'DynamoDB Point-in-Time Recovery (PITR) menjaga backup otomatis kontinu dengan presisi per detik (periode pemulihan dapat diatur 1 hingga 35 hari) dan selalu memulihkan ke tabel baru tanpa mengganggu trafik produksi aktif.'
    },
    wrong: [
      { en: 'DynamoDB TTL automatically deletes expired items; it cannot roll back accidental data corruption.', id: 'DynamoDB TTL hanya menghapus item kedaluwarsa otomatis dan tidak bisa membatalkan kerusakan data.' },
      { en: 'Adaptive Capacity mitigates hot-partition throttling and provides no backup or rollback functionality.', id: 'Adaptive Capacity meredam throttling partisi panas, bukan fitur backup atau pemulihan.' },
      { en: 'On-Demand Backups only restore to the exact moment a manual backup was taken, not to an arbitrary second 5 minutes before an unplanned deployment error.', id: 'On-Demand Backups hanya bisa memulihkan ke waktu saat backup manual dibuat, bukan ke detik sembarang 5 menit sebelum error.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['exact state 5 minutes before the deployment', 'kondisi persis 5 menit sebelum deployment', 'Restore per detik (periode 1–35 hari) -> DynamoDB PITR'],
      ['without affecting live production traffic', 'tanpa mengganggu trafik produksi aktif', 'DynamoDB PITR selalu restore ke tabel baru']
    ],
    tip: {
      en: 'Restore DynamoDB to any second (configurable 1-35 days) into a new table -> Point-in-Time Recovery (PITR).',
      id: 'Pulihkan DynamoDB ke detik mana pun (1-35 hari) ke tabel baru -> Point-in-Time Recovery (PITR).'
    }
  },
  {
    id: 'dea-d2-27',
    domain: 2,
    task: '2.3',
    source: 'https://docs.aws.amazon.com/aws-backup/latest/devguide/vault-lock.html',
    q: {
      en: 'An enterprise data platform runs across Amazon S3, Amazon RDS, Amazon DynamoDB, and Amazon EFS. Governance auditors require one centralized policy engine to schedule daily protection across all four services, enforce cross-Region disaster recovery copies, and prevent early deletion with immutable WORM locks. Which solution meets all requirements?',
      id: 'Sebuah platform data enterprise berjalan di Amazon S3, Amazon RDS, Amazon DynamoDB, dan Amazon EFS. Auditor tata kelola mensyaratkan satu mesin kebijakan terpusat untuk menjadwalkan proteksi harian di keempat layanan, memaksakan salinan DR lintas Region, dan mencegah penghapusan lebih awal dengan kunci WORM immutable. Solusi mana yang memenuhi semua syarat?'
    },
    options: [
      { en: 'AWS Backup Plans with cross-Region copy and Vault Lock in Compliance mode', id: 'AWS Backup Plans dengan salinan lintas Region dan Vault Lock mode Compliance' },
      { en: 'Amazon S3 Cross-Region Replication paired with S3 Object Lock for the four services', id: 'Amazon S3 Cross-Region Replication dipadukan S3 Object Lock untuk keempat layanan' },
      { en: 'Independent native snapshots per service triggered by Amazon EventBridge Scheduler rules', id: 'Snapshot native terpisah tiap layanan yang dipicu oleh aturan Amazon EventBridge Scheduler' },
      { en: 'AWS DataSync scheduled tasks copying S3, RDS, DynamoDB, and EFS data across Regions', id: 'Tugas terjadwal AWS DataSync yang menyalin data S3, RDS, DynamoDB, dan EFS lintas Region' }
    ],
    answer: 0,
    why: {
      en: 'AWS Backup provides a single tag-based policy engine across S3, RDS, DynamoDB, EFS, EBS, and more, supporting automated daily schedules, cross-Region copies, and immutable WORM protection via AWS Backup Vault Lock in Compliance mode.',
      id: 'AWS Backup menyediakan satu mesin kebijakan berbasis tag lintas S3, RDS, DynamoDB, EFS, dan EBS dengan jadwal harian otomatis, salinan lintas Region, serta proteksi WORM immutable lewat AWS Backup Vault Lock mode Compliance.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'S3 CRR and Object Lock protect S3 objects only; they cannot schedule or lock backups for RDS, DynamoDB, or EFS.', id: 'S3 CRR dan Object Lock hanya melindungi objek S3, tidak bisa menjadwalkan atau mengunci backup RDS, DynamoDB, atau EFS.' },
      { en: 'Managing separate native snapshots per service lacks a centralized policy engine and does not provide unified Compliance-mode WORM vault locks.', id: 'Mengelola snapshot terpisah tiap layanan tidak memberi satu mesin kebijakan terpusat maupun kunci vault WORM Compliance terpadu.' },
      { en: 'AWS DataSync transfers file and object storage; it cannot back up Amazon RDS or DynamoDB tables or apply WORM vault locks.', id: 'AWS DataSync hanya memindahkan file/objek, bukan mem-backup tabel RDS atau DynamoDB maupun mengunci vault WORM.' }
    ],
    keywords: [
      ['one centralized policy engine to schedule daily protection across all four services', 'satu mesin kebijakan terpusat untuk menjadwalkan proteksi harian di keempat layanan', 'Backup terpusat lintas layanan -> AWS Backup Plans'],
      ['prevent early deletion with immutable WORM locks', 'mencegah penghapusan lebih awal dengan kunci WORM immutable', 'AWS Backup Vault Lock mode Compliance']
    ],
    tip: {
      en: 'Centralized multi-service backups + cross-Region DR + immutable WORM -> AWS Backup Plans + Vault Lock (Compliance).',
      id: 'Backup terpusat lintas layanan + DR lintas Region + WORM immutable -> AWS Backup Plans + Vault Lock.'
    }
  },
  {
    id: 'dea-d2-28',
    domain: 2,
    task: '2.4',
    source: 'https://docs.aws.amazon.com/redshift/latest/dg/c_choosing_dist_sort.html',
    q: {
      en: 'In Amazon Redshift, two 2-billion-row fact tables (orders and order_items) are frequently joined on order_id, while a 10,000-row dim_currency lookup table appears in almost every query. EXPLAIN plans show heavy network redistribution during joins. Which distribution styles minimize network data movement BEST?',
      id: 'Di Amazon Redshift, dua tabel fakta berukuran 2 miliar baris (orders dan order_items) sering di-join pada kolom order_id, sedangkan tabel referensi dim_currency berisi 10.000 baris ikut di hampir setiap query. Rencana EXPLAIN menunjukkan redistribusi jaringan berat saat join. Distribution style mana yang PALING meminimalkan perpindahan data jaringan?'
    },
    options: [
      { en: 'Set DISTSTYLE ALL on both 2-billion-row fact tables and DISTSTYLE EVEN on dim_currency.', id: 'Atur DISTSTYLE ALL pada kedua tabel fakta 2 miliar baris dan DISTSTYLE EVEN pada dim_currency.' },
      { en: 'Set DISTSTYLE KEY on order_id for both fact tables and DISTSTYLE ALL on dim_currency.', id: 'Atur DISTSTYLE KEY pada order_id untuk kedua tabel fakta dan DISTSTYLE ALL pada dim_currency.' },
      { en: 'Set DISTSTYLE EVEN on orders, order_items, and dim_currency to balance slice storage.', id: 'Atur DISTSTYLE EVEN pada orders, order_items, dan dim_currency untuk menyeimbangkan storage slice.' },
      { en: 'Set DISTSTYLE KEY on order_id for orders only and DISTSTYLE EVEN on order_items and dim_currency.', id: 'Atur DISTSTYLE KEY pada order_id hanya di orders lalu DISTSTYLE EVEN di order_items dan dim_currency.' }
    ],
    answer: 1,
    why: {
      en: 'Setting DISTSTYLE KEY with DISTKEY(order_id) on both large fact tables co-locates matching order_id rows on the exact same Redshift slice (eliminating DS_DIST_BOTH redistribution), while DISTSTYLE ALL copies the tiny 10,000-row dim_currency table to every node for local joins without broadcast overhead.',
      id: 'Mengatur DISTSTYLE KEY dengan DISTKEY(order_id) pada kedua tabel fakta besar menempatkan baris dengan order_id sama di slice Redshift yang sama (menghilangkan redistribusi jaringan), sedangkan DISTSTYLE ALL menyalin tabel kecil dim_currency ke semua node agar join berjalan lokal.'
    },
    wrong: [
      { en: 'Applying DISTSTYLE ALL to 2-billion-row tables multiplies storage across every node and slows loads dramatically.', id: 'Menerapkan DISTSTYLE ALL pada tabel 2 miliar baris melipatgandakan pemakaian storage di tiap node dan memperlambat loading.' },
      { en: '', id: '' },
      { en: 'DISTSTYLE EVEN distributes rows round-robin across slices, forcing heavy network redistribution whenever large tables are joined.', id: 'DISTSTYLE EVEN menyebar baris round-robin sehingga tetap memicu redistribusi jaringan berat saat tabel besar di-join.' },
      { en: 'Using KEY on only one fact table still forces Redshift to redistribute order_items across the network to match orders slices.', id: 'Memakai KEY di satu tabel fakta saja tetap memaksa Redshift meredistribusikan order_items lewat jaringan saat join.' }
    ],
    keywords: [
      ['two 2-billion-row fact tables (orders and order_items) are frequently joined on order_id', 'dua tabel fakta berukuran 2 miliar baris (orders dan order_items) sering di-join pada kolom order_id', 'Co-locate di slice yang sama -> DISTSTYLE KEY (order_id)'],
      ['10,000-row dim_currency lookup table', 'tabel referensi dim_currency berisi 10.000 baris', 'Tabel dimensi kecil -> DISTSTYLE ALL']
    ],
    tip: {
      en: 'Redshift DISTSTYLE: Large joined tables -> KEY on common join column; Small lookup table -> ALL; Unjoined/general -> EVEN or AUTO.',
      id: 'Redshift DISTSTYLE: Tabel besar sering join -> KEY di kolom join; Tabel kecil -> ALL; Umum -> EVEN atau AUTO.'
    }
  },
  {
    id: 'dea-d2-29',
    domain: 2,
    task: '2.4',
    source: 'https://docs.aws.amazon.com/redshift/latest/dg/r_VACUUM_command.html',
    q: {
      en: 'After heavy nightly DELETE and UPDATE batches on an Amazon Redshift table, query latency steadily degrades and disk usage grows even though total row count remains steady. Which Redshift maintenance operations reclaim deleted space, restore sort order, and update query optimizer statistics?',
      id: 'Setelah batch DELETE dan UPDATE malam yang berat pada tabel Amazon Redshift, latensi query terus melambat dan pemakaian disk bertambah walau total jumlah baris tetap. Operasi pemeliharaan Redshift mana yang merebut kembali ruang terhapus, memulihkan urutan sort, dan memperbarui statistik query optimizer?'
    },
    options: [
      { en: 'COPY and UNLOAD', id: 'COPY dan UNLOAD' },
      { en: 'MSCK REPAIR TABLE and REFRESH', id: 'MSCK REPAIR TABLE dan REFRESH' },
      { en: 'VACUUM and ANALYZE', id: 'VACUUM dan ANALYZE' },
      { en: 'ANALYZE COMPRESSION and ALTER TABLE', id: 'ANALYZE COMPRESSION dan ALTER TABLE' }
    ],
    answer: 2,
    why: {
      en: 'In Amazon Redshift, DELETE and UPDATE mark old rows for deletion without immediately freeing blocks and place updated rows in unsorted regions. VACUUM reclaims ghost space and re-sorts blocks (Redshift also runs auto-vacuum and auto-analyze in the background, which can be supplemented manually after heavy batches), while ANALYZE refreshes optimizer table statistics.',
      id: 'Di Amazon Redshift, DELETE dan UPDATE hanya menandai baris terhapus tanpa langsung membebaskan blok disk serta menaruh baris baru di area tak terurut. VACUUM merebut kembali ruang dan mengurutkan ulang blok, sementara ANALYZE memperbarui statistik tabel bagi query optimizer.'
    },
    wrong: [
      { en: 'COPY and UNLOAD transfer data between Amazon S3 and Redshift; they do not reclaim deleted blocks or update planner statistics.', id: 'COPY dan UNLOAD hanya memindahkan data antara S3 dan Redshift, bukan merebut ruang terhapus atau memperbarui statistik.' },
      { en: 'MSCK REPAIR TABLE is an Athena/Hive partition synchronization command, not a Redshift table maintenance operation.', id: 'MSCK REPAIR TABLE adalah perintah sinkronisasi partisi Athena/Hive, bukan operasi pemeliharaan Redshift.' },
      { en: '', id: '' },
      { en: 'ANALYZE COMPRESSION suggests column encoding changes rather than reclaiming deleted space or refreshing query optimizer row statistics.', id: 'ANALYZE COMPRESSION hanya menyarankan encoding kompresi kolom, bukan merebut ruang terhapus atau memperbarui statistik baris.' }
    ],
    keywords: [
      ['reclaim deleted space, restore sort order', 'merebut kembali ruang terhapus, memulihkan urutan sort', 'Redshift VACUUM'],
      ['update query optimizer statistics', 'memperbarui statistik query optimizer', 'Redshift ANALYZE']
    ],
    tip: {
      en: 'Redshift maintenance after heavy deletes/updates -> VACUUM (reclaim space + re-sort) and ANALYZE (optimizer statistics).',
      id: 'Pemeliharaan Redshift usai banyak delete/update -> VACUUM (rebut ruang + sort ulang) dan ANALYZE (statistik optimizer).'
    }
  },
  {
    id: 'dea-d2-30',
    domain: 2,
    task: '2.4',
    source: 'https://docs.aws.amazon.com/dms/latest/userguide/CHAP_SchemaConversion.html',
    q: {
      en: 'An enterprise is migrating a legacy on-premises Oracle data warehouse containing hundreds of tables, views, and PL/SQL stored procedures to Amazon Redshift. Which AWS tool converts the Oracle DDL and procedural code into Redshift-compatible SQL before AWS DMS migrates the data?',
      id: 'Sebuah perusahaan memigrasi data warehouse Oracle on-premises legacy berisi ratusan tabel, view, dan stored procedure PL/SQL ke Amazon Redshift. Alat AWS mana yang mengonversi DDL Oracle dan kode prosedural tersebut ke SQL kompatibel Redshift sebelum AWS DMS memindahkan datanya?'
    },
    options: [
      { en: 'AWS Glue DataBrew visual data recipes', id: 'Resep data visual AWS Glue DataBrew' },
      { en: 'AWS Glue Schema Registry validation rules', id: 'Aturan validasi AWS Glue Schema Registry' },
      { en: 'Amazon Redshift Federated Queries engine', id: 'Mesin Amazon Redshift Federated Queries' },
      { en: 'AWS Schema Conversion Tool (AWS SCT)', id: 'AWS Schema Conversion Tool (AWS SCT)' }
    ],
    answer: 3,
    why: {
      en: 'For heterogeneous migrations (such as Oracle, Teradata, or SQL Server to Amazon Redshift or Aurora PostgreSQL), AWS Schema Conversion Tool (AWS SCT) or managed AWS DMS Schema Conversion assesses compatibility and converts schemas, views, and PL/SQL stored procedures to the target dialect.',
      id: 'Untuk migrasi heterogeneous (seperti Oracle, Teradata, atau SQL Server ke Redshift atau Aurora PostgreSQL), AWS Schema Conversion Tool (AWS SCT) atau AWS DMS Schema Conversion menilai kompatibilitas dan mengonversi skema, view, serta stored procedure PL/SQL ke dialek target.'
    },
    wrong: [
      { en: 'Glue DataBrew cleans and profiles tabular datasets; it does not translate Oracle DDL or PL/SQL stored procedures.', id: 'Glue DataBrew membersihkan dan memprofilkan data tabel, bukan menerjemahkan DDL atau stored procedure PL/SQL Oracle.' },
      { en: 'Glue Schema Registry manages streaming event schemas (Avro/JSON/Protobuf), not heterogeneous database schema conversion.', id: 'Glue Schema Registry mengelola skema event streaming, bukan konversi skema database heterogeneous.' },
      { en: 'Redshift Federated Queries query live RDS/Aurora databases and do not convert on-premises Oracle schemas.', id: 'Redshift Federated Queries hanya men-query RDS/Aurora live dan tidak mengonversi skema Oracle on-premises.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['Oracle data warehouse', 'data warehouse Oracle', 'Migrasi heterogeneous lintas engine -> AWS SCT / DMS Schema Conversion'],
      ['PL/SQL stored procedures to Amazon Redshift', 'stored procedure PL/SQL ke Amazon Redshift', 'Konversi DDL & kode prosedural sebelum migrasi data via AWS DMS']
    ],
    tip: {
      en: 'Heterogeneous DB/DW schema & stored-procedure conversion -> AWS SCT or AWS DMS Schema Conversion (+ AWS DMS for data).',
      id: 'Konversi skema & stored procedure migrasi DB heterogeneous -> AWS SCT atau DMS Schema Conversion (+ AWS DMS).'
    }
  },
  {
    id: 'dea-d2-31',
    domain: 2,
    task: '2.4',
    source: 'https://docs.aws.amazon.com/sagemaker/latest/dg/lineage-tracking.html',
    q: {
      en: 'An ML engineering team trains fraud-detection models in Amazon SageMaker AI using curated Parquet datasets from an Amazon S3 data lake. Auditors require end-to-end provenance showing which exact S3 dataset version, preprocessing job, hyperparameters, and model artifact produced every deployed endpoint. Which AWS capability provides this?',
      id: 'Tim ML engineering melatih model deteksi fraud di Amazon SageMaker AI memakai dataset Parquet olahan dari data lake Amazon S3. Auditor mensyaratkan pelacakan asal-usul end-to-end yang menunjukkan versi dataset S3, job preprocessing, hyperparameter, dan artefak model mana yang menghasilkan setiap endpoint ter-deploy. Fitur AWS mana yang menyediakannya?'
    },
    options: [
      { en: 'Amazon SageMaker ML Lineage Tracking', id: 'Amazon SageMaker ML Lineage Tracking' },
      { en: 'Amazon SageMaker Unified Studio projects', id: 'Proyek Amazon SageMaker Unified Studio' },
      { en: 'AWS Glue Data Catalog table versions', id: 'Versi tabel AWS Glue Data Catalog' },
      { en: 'Amazon CloudWatch Logs Insights queries', id: 'Query Amazon CloudWatch Logs Insights' }
    ],
    answer: 0,
    why: {
      en: 'Amazon SageMaker ML Lineage Tracking automatically creates and stores a queryable provenance graph linking S3 dataset versions, processing jobs, training jobs, hyperparameters, and model artifacts through to deployed endpoints.',
      id: 'Amazon SageMaker ML Lineage Tracking secara otomatis membuat dan menyimpan graf provenance yang bisa di-query, menghubungkan versi dataset S3, job preprocessing, training job, hyperparameter, dan artefak model hingga endpoint yang di-deploy.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'SageMaker Unified Studio projects organize workspace collaboration and resources, not automatic ML experiment-to-endpoint artifact lineage graphs.', id: 'Proyek SageMaker Unified Studio mengatur ruang kerja kolaborasi dan resource, bukan graf lineage otomatis dari dataset ke endpoint ML.' },
      { en: 'Glue Data Catalog table versions track schema changes on S3 tables, not SageMaker hyperparameters, training runs, or deployed ML endpoints.', id: 'Versi tabel Glue Data Catalog hanya melacak perubahan skema tabel S3, bukan hyperparameter, training run, atau endpoint ML SageMaker.' },
      { en: 'CloudWatch Logs Insights searches text logs rather than maintaining a structured end-to-end ML artifact and dataset lineage graph.', id: 'CloudWatch Logs Insights hanya mencari teks log, bukan membangun graf lineage terstruktur antara dataset, training, dan model.' }
    ],
    keywords: [
      ['end-to-end provenance', 'pelacakan asal-usul end-to-end', 'Graf lineage eksperimen & model -> SageMaker ML Lineage Tracking'],
      ['S3 dataset version, preprocessing job, hyperparameters, and model artifact', 'versi dataset S3, job preprocessing, hyperparameter, dan artefak model', 'Amazon SageMaker ML Lineage Tracking']
    ],
    tip: {
      en: 'End-to-end ML provenance from S3 dataset -> preprocessing -> training -> deployed model -> Amazon SageMaker ML Lineage Tracking.',
      id: 'Pelacakan asal-usul ML dari dataset S3 -> preprocessing -> training -> model -> Amazon SageMaker ML Lineage Tracking.'
    }
  },
  {
    id: 'dea-d2-32',
    domain: 2,
    task: '2.4',
    source: 'https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base.html',
    q: {
      en: 'A company wants to build a RAG pipeline over 200,000 internal PDF and Markdown policy documents in Amazon S3. They want AWS to automatically handle document chunking, vector embedding creation, and syncing embeddings into a vector store such as OpenSearch Serverless or Aurora pgvector with the LEAST custom code. Which service should they use?',
      id: 'Sebuah perusahaan ingin membangun pipeline RAG atas 200.000 dokumen kebijakan PDF dan Markdown internal di Amazon S3. Mereka ingin AWS otomatis menangani chunking dokumen, pembuatan vector embedding, dan sinkronisasi embedding ke vector store seperti OpenSearch Serverless atau Aurora pgvector dengan kode kustom PALING sedikit. Layanan mana yang harus mereka pakai?'
    },
    options: [
      { en: 'AWS Glue Crawlers with custom Grok classifiers', id: 'AWS Glue Crawlers dengan custom Grok classifier' },
      { en: 'Amazon Bedrock Knowledge Bases', id: 'Amazon Bedrock Knowledge Bases' },
      { en: 'AWS Glue Spark jobs with custom PDF parsers', id: 'Job AWS Glue Spark dengan parser PDF kustom' },
      { en: 'Amazon Redshift Spectrum external tables', id: 'External table Amazon Redshift Spectrum' }
    ],
    answer: 1,
    why: {
      en: 'Amazon Bedrock Knowledge Bases automates the entire vectorization workflow for RAG: reading documents from Amazon S3, chunking text, invoking foundation embedding models, and syncing vectors into supported stores such as OpenSearch Serverless, Aurora PostgreSQL (pgvector), or S3 Vectors with minimal code.',
      id: 'Amazon Bedrock Knowledge Bases mengotomatisasi seluruh alur vektorisasi RAG, mulai dari membaca dokumen dari Amazon S3, melakukan chunking teks, memanggil model embedding, hingga menyinkronkan vektor ke store seperti OpenSearch Serverless, Aurora PostgreSQL (pgvector), atau S3 Vectors dengan kode minimal.'
    },
    wrong: [
      { en: 'Glue Crawlers infer tabular schemas for SQL engines; they do not chunk PDFs or generate vector embeddings for RAG.', id: 'Glue Crawlers hanya menebak skema tabel SQL, tidak melakukan chunking PDF atau membuat vector embedding untuk RAG.' },
      { en: '', id: '' },
      { en: 'Building custom PDF parsing, chunking, and embedding pipelines in Glue Spark requires writing and maintaining substantial custom code.', id: 'Membangun parser PDF, chunking, dan pipeline embedding sendiri di Glue Spark menuntut banyak kode kustom.' },
      { en: 'Redshift Spectrum queries structured files in S3 via SQL rather than vectorizing unstructured documents for RAG.', id: 'Redshift Spectrum men-query file terstruktur di S3 memakai SQL, bukan memvektorisasi dokumen tak terstruktur untuk RAG.' }
    ],
    keywords: [
      ['automatically handle document chunking, vector embedding creation', 'otomatis menangani chunking dokumen, pembuatan vector embedding', 'Otomasi vektorisasi RAG -> Amazon Bedrock Knowledge Bases'],
      ['LEAST custom code', 'kode kustom PALING sedikit', 'Sinkronisasi S3 ke vector store tanpa kode berat']
    ],
    tip: {
      en: 'Managed S3 document chunking + embeddings + vector store sync for RAG -> Amazon Bedrock Knowledge Bases.',
      id: 'Chunking dokumen S3 + embedding + sinkronisasi vector store terkelola untuk RAG -> Amazon Bedrock Knowledge Bases.'
    }
  },
  {
    id: 'dea-d2-33',
    domain: 2,
    task: '2.4',
    source: 'https://docs.aws.amazon.com/glue/latest/dg/schema-registry.html',
    q: {
      en: 'A streaming platform ingests Apache Avro events through Amazon MSK and Amazon Kinesis Data Streams from 30 microservice teams. Occasionally a producer pushes a breaking field-type change that crashes downstream Spark consumers. How can the data engineer centrally enforce compatibility rules like BACKWARD compatibility as event schemas evolve?',
      id: 'Sebuah platform streaming menarik event Apache Avro lewat Amazon MSK dan Amazon Kinesis Data Streams dari 30 tim microservice. Kadang seorang produser mendorong perubahan tipe field yang merusak sehingga konsumer Spark hilir crash. Bagaimana data engineer menegakkan aturan kompatibilitas seperti BACKWARD compatibility secara terpusat saat skema event berevolusi?'
    },
    options: [
      { en: 'Run an AWS Glue crawler every hour over the MSK topics to detect breaking changes.', id: 'Jalankan AWS Glue crawler setiap jam pada topik MSK untuk mendeteksi perubahan yang merusak.' },
      { en: 'Store Avro schema JSON files in Amazon S3 with S3 Versioning enabled for reference.', id: 'Simpan file JSON skema Avro di Amazon S3 dengan S3 Versioning aktif sebagai referensi.' },
      { en: 'Use AWS Glue Schema Registry with schema rules enforced at serialization time.', id: 'Gunakan AWS Glue Schema Registry dengan aturan skema yang ditegakkan saat serialisasi.' },
      { en: 'Enable Amazon Kinesis Enhanced Fan-Out so consumers ignore mismatched event fields.', id: 'Aktifkan Amazon Kinesis Enhanced Fan-Out agar konsumer mengabaikan field event yang tidak cocok.' }
    ],
    answer: 2,
    why: {
      en: 'AWS Glue Schema Registry integrates natively with Amazon MSK, Kinesis Data Streams, Managed Service for Apache Flink, and AWS Glue to centrally version Avro, JSON, and Protobuf schemas and enforce compatibility modes (such as BACKWARD, FORWARD, or FULL) during serialization.',
      id: 'AWS Glue Schema Registry terintegrasi native dengan Amazon MSK, Kinesis Data Streams, Managed Service for Apache Flink, dan AWS Glue untuk mengatur versi skema Avro, JSON, dan Protobuf serta menegakkan mode kompatibilitas (BACKWARD, FORWARD, FULL) saat serialisasi.'
    },
    wrong: [
      { en: 'Glue crawlers discover table schemas asynchronously in batch; they do not block breaking Avro payloads at producer serialization time.', id: 'Glue crawler hanya memindai skema secara batch asinkron, tidak memblokir payload Avro rusak saat produser mengirim data.' },
      { en: 'Storing static JSON files in S3 with Versioning tracks file history, but it does not validate compatibility or reject breaking schemas at runtime.', id: 'Menyimpan file JSON di S3 dengan Versioning hanya mencatat riwayat file, tidak memvalidasi kompatibilitas atau menolak skema rusak saat runtime.' },
      { en: '', id: '' },
      { en: 'Kinesis Enhanced Fan-Out dedicates read throughput per consumer; it performs no schema validation or compatibility enforcement.', id: 'Kinesis Enhanced Fan-Out hanya memberi throughput baca khusus per konsumer tanpa validasi atau penegakan kompatibilitas skema.' }
    ],
    keywords: [
      ['Apache Avro events through Amazon MSK and Amazon Kinesis Data Streams', 'event Apache Avro lewat Amazon MSK dan Amazon Kinesis Data Streams', 'Kontrol evolusi skema streaming -> AWS Glue Schema Registry'],
      ['centrally enforce compatibility rules like BACKWARD compatibility', 'menegakkan aturan kompatibilitas seperti BACKWARD compatibility secara terpusat', 'Validasi BACKWARD/FORWARD/FULL saat serialisasi']
    ],
    tip: {
      en: 'Centrally version & enforce Avro/JSON/Protobuf schema compatibility across MSK and Kinesis -> AWS Glue Schema Registry.',
      id: 'Versi & tegakkan kompatibilitas skema Avro/JSON/Protobuf lintas MSK dan Kinesis -> AWS Glue Schema Registry.'
    }
  },
  {
    id: 'dea-d2-34',
    domain: 2,
    task: '2.4',
    source: 'https://docs.aws.amazon.com/glue/latest/dg/aws-glue-api-crawler-pyspark-transforms-Relationalize.html',
    q: {
      en: 'An AWS Glue PySpark job ingests deeply nested JSON order documents containing arrays of line items and nested shipping structs from Amazon S3. The job must flatten these documents into normalized relational tables ready for Amazon Redshift loading with minimal custom PySpark code. Which built-in Glue DynamicFrame transform fits BEST?',
      id: 'Sebuah job AWS Glue PySpark menarik dokumen pesanan JSON bersarang dalam yang berisi array line items dan struct pengiriman bertingkat dari Amazon S3. Job harus meratakan dokumen ini menjadi tabel relasional ternormalisasi siap muat ke Amazon Redshift dengan kode PySpark kustom minimal. Transformasi bawaan Glue DynamicFrame mana yang PALING pas?'
    },
    options: [
      { en: 'DropNullFields', id: 'DropNullFields' },
      { en: 'ApplyMapping', id: 'ApplyMapping' },
      { en: 'ResolveChoice', id: 'ResolveChoice' },
      { en: 'Relationalize', id: 'Relationalize' }
    ],
    answer: 3,
    why: {
      en: 'The AWS Glue Relationalize transform un-nests nested JSON structs and pivots nested arrays into separate normalized relational DynamicFrames linked by generated join keys, making them directly loadable into Amazon Redshift or RDS.',
      id: 'Transformasi AWS Glue Relationalize meratakan struct JSON bersarang dan memecah array bersarang menjadi beberapa tabel relasional DynamicFrame ternormalisasi yang terhubung kunci join, sehingga siap langsung dimuat ke Amazon Redshift atau RDS.'
    },
    wrong: [
      { en: 'DropNullFields removes columns whose values are entirely null; it does not flatten nested structs or pivot arrays into child tables.', id: 'DropNullFields hanya membuang kolom yang seluruh nilainya null, bukan meratakan struct atau memecah array menjadi tabel anak.' },
      { en: 'ApplyMapping renames or casts known fields, but it does not automatically pivot nested arrays into normalized child tables.', id: 'ApplyMapping hanya mengganti nama atau tipe kolom, tidak otomatis memecah array bersarang menjadi tabel anak.' },
      { en: 'ResolveChoice resolves ambiguous mixed data types in a column (such as string vs int), rather than flattening nested arrays into relational tables.', id: 'ResolveChoice hanya menyelesaikan kolom bertipe campuran yang ambigu (mis. string vs int), bukan meratakan array bersarang.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['deeply nested JSON order documents containing arrays', 'dokumen pesanan JSON bersarang dalam yang berisi array', 'Pecah array & struct bersarang di Glue -> Relationalize'],
      ['normalized relational tables ready for Amazon Redshift', 'tabel relasional ternormalisasi siap muat ke Amazon Redshift', 'DynamicFrame Relationalize transform']
    ],
    tip: {
      en: 'Flatten nested JSON structs + pivot arrays into relational tables in AWS Glue -> Relationalize transform.',
      id: 'Ratakan struct JSON bersarang + pecah array jadi tabel relasional di AWS Glue -> transformasi Relationalize.'
    }
  },
  {
    id: 'dea-d2-35',
    domain: 2,
    task: '2.4',
    source: 'https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/bp-partition-key-design.html',
    q: {
      en: 'A data engineer designs an Amazon DynamoDB table storing millions of IoT sensor readings per hour. If the engineer selects sensor_type (only 3 distinct values: temp, pressure, humidity) as the partition key, what issue will arise and how should the key schema be redesigned?',
      id: 'Seorang data engineer merancang tabel Amazon DynamoDB yang menyimpan jutaan pembacaan sensor IoT per jam. Jika ia memilih sensor_type (hanya 3 nilai unik: temp, pressure, humidity) sebagai partition key, masalah apa yang akan muncul dan bagaimana skema key harus dirancang ulang?'
    },
    options: [
      { en: 'Items will exceed the 400 KB limit; replace sensor_type with a sparse Global Secondary Index.', id: 'Item akan melewati batas 400 KB; ganti sensor_type dengan Global Secondary Index sparse.' },
      { en: 'Hot partitions will throttle writes; use high-cardinality sensor_id as partition key and timestamp as sort key.', id: 'Hot partition akan memicu throttling tulis; pakai sensor_id berkardinalitas tinggi sebagai partition key dan timestamp sebagai sort key.' },
      { en: 'DynamoDB will reject writes after 10 GB per partition; remove the sort key and keep sensor_type.', id: 'DynamoDB akan menolak tulis setelah 10 GB per partisi; hapus sort key dan pertahankan sensor_type.' },
      { en: 'Low cardinality slows range queries only; add a Local Secondary Index on sensor_type to fix writes.', id: 'Kardinalitas rendah hanya memperlambat range query; tambahkan Local Secondary Index pada sensor_type untuk memperbaiki tulis.' }
    ],
    answer: 1,
    why: {
      en: 'DynamoDB hashes the partition key to distribute traffic across storage partitions. Only 3 distinct values funnel millions of writes into at most 3 hot partitions, triggering throttling. Switching to a high-cardinality partition key (such as sensor_id or a write-sharded composite key) paired with a timestamp sort key spreads writes evenly and supports efficient time-range queries.',
      id: 'DynamoDB meng-hash partition key untuk menyebar trafik ke banyak partisi penyimpanan. Hanya 3 nilai unik menumpuk jutaan penulisan ke maksimal 3 hot partition sehingga memicu throttling. Memakai partition key berkardinalitas tinggi (seperti sensor_id) dipadukan sort key timestamp meratakan beban tulis dan mendukung query rentang waktu.'
    },
    wrong: [
      { en: 'Partition key cardinality does not change individual item size (400 KB limit), and a GSI does not fix hot partitions on the base table.', id: 'Kardinalitas partition key tidak mengubah batas ukuran item 400 KB, dan GSI tidak mengatasi hot partition di tabel utama.' },
      { en: '', id: '' },
      { en: 'The 10 GB item collection limit applies only when a Local Secondary Index exists; removing the sort key without fixing sensor_type makes the key invalid for multiple readings.', id: 'Batas 10 GB item collection hanya berlaku bila ada LSI, dan menghapus sort key tetap mempertahankan hot partition sensor_type.' },
      { en: 'Low cardinality directly bottlenecks write throughput, and an LSI shares the same base partition key and worsens hot-partition pressure.', id: 'Kardinalitas rendah langsung mencekik throughput tulis, dan LSI memakai partition key yang sama sehingga memperparah hot partition.' }
    ],
    keywords: [
      ['only 3 distinct values', 'hanya 3 nilai unik', 'Kardinalitas partition key terlalu rendah -> hot partition & throttling'],
      ['millions of IoT sensor readings per hour', 'jutaan pembacaan sensor IoT per jam', 'Gunakan sensor_id berkardinalitas tinggi + sort key timestamp']
    ],
    tip: {
      en: 'DynamoDB partition key design -> always pick a high-cardinality partition key to spread writes evenly and avoid hot partitions.',
      id: 'Desain partition key DynamoDB -> selalu pilih partition key berkardinalitas tinggi agar bebas hot partition.'
    }
  },
  // ===================== DOMAIN 3: Data Operations and Support =====================
  {
    id: 'dea-d3-01',
    domain: 3,
    task: '3.1',
    source: 'https://docs.aws.amazon.com/redshift/latest/mgmt/data-api.html',
    q: {
      en: 'An AWS Lambda function must submit daily aggregation SQL statements to Amazon Redshift Serverless without packaging PostgreSQL JDBC or psycopg2 drivers, managing database connection pools, or waiting synchronously inside Lambda for a 2-hour query to finish. Which approach should the data engineer implement?',
      id: 'Sebuah fungsi AWS Lambda harus mengirim perintah SQL agregasi harian ke Amazon Redshift Serverless tanpa mengemas driver JDBC atau psycopg2 PostgreSQL, mengelola pool koneksi database, atau menunggu sinkron di dalam Lambda selama 2 jam hingga query selesai. Pendekatan mana yang harus diterapkan data engineer?'
    },
    options: [
      { en: 'Call the Amazon Redshift Data API asynchronously via boto3 and track completion with EventBridge.', id: 'Panggil Amazon Redshift Data API secara asinkron lewat boto3 lalu pantau penyelesaian lewat EventBridge.' },
      { en: 'Raise the Lambda timeout to 2 hours and open a persistent PostgreSQL TCP connection to Redshift.', id: 'Naikkan timeout Lambda menjadi 2 jam lalu buka koneksi TCP PostgreSQL persisten ke Redshift.' },
      { en: 'Publish the SQL statements to Amazon SQS and configure Redshift Serverless to poll the queue.', id: 'Kirim pernyataan SQL ke Amazon SQS lalu konfigurasi Redshift Serverless untuk mem-polling antrean.' },
      { en: 'Deploy an Amazon RDS Proxy in front of Redshift Serverless so Lambda reuses pooled TCP sockets.', id: 'Pasang Amazon RDS Proxy di depan Redshift Serverless agar Lambda memakai ulang soket TCP ter-pool.' }
    ],
    answer: 0,
    why: {
      en: 'The Amazon Redshift Data API removes the need for JDBC/ODBC drivers and connection pools, authenticates with IAM or Secrets Manager, runs long-duration SQL asynchronously (well beyond Lambda’s 30-minute standard timeout), and emits Amazon EventBridge events upon query completion.',
      id: 'Amazon Redshift Data API menghilangkan kebutuhan driver JDBC/ODBC dan pool koneksi, mendukung autentikasi IAM atau Secrets Manager, menjalankan SQL berdurasi panjang secara asinkron (jauh melampaui batas timeout standar 30 menit Lambda), serta mengirim event Amazon EventBridge saat selesai.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'Standard AWS Lambda functions have a maximum timeout of 30 minutes (1,800 seconds) and cannot wait synchronously for a 2-hour query.', id: 'Timeout maksimum fungsi AWS Lambda standar hanya 30 menit (1.800 detik) sehingga tidak bisa menunggu query 2 jam secara sinkron.' },
      { en: 'Amazon Redshift Serverless does not natively poll Amazon SQS queues to execute SQL queries.', id: 'Amazon Redshift Serverless tidak memiliki fitur native untuk mem-polling antrean Amazon SQS guna menjalankan SQL.' },
      { en: 'Amazon RDS Proxy supports RDS and Aurora engines, not Amazon Redshift, and still requires PostgreSQL client drivers in Lambda.', id: 'Amazon RDS Proxy hanya mendukung RDS dan Aurora, bukan Amazon Redshift, dan tetap memerlukan driver klien di Lambda.' }
    ],
    keywords: [
      ['without packaging PostgreSQL JDBC or psycopg2 drivers', 'tanpa mengemas driver JDBC atau psycopg2 PostgreSQL', 'Eksekusi SQL Redshift tanpa driver/koneksi -> Redshift Data API'],
      ['waiting synchronously inside Lambda for a 2-hour query', 'menunggu sinkron di dalam Lambda selama 2 jam', 'Redshift Data API asinkron + event selesai di EventBridge']
    ],
    tip: {
      en: 'Submit async Redshift SQL from Lambda or Step Functions without JDBC drivers -> Amazon Redshift Data API.',
      id: 'Kirim SQL Redshift asinkron dari Lambda atau Step Functions tanpa driver JDBC -> Amazon Redshift Data API.'
    }
  },
  {
    id: 'dea-d3-02',
    domain: 3,
    task: '3.1',
    source: 'https://docs.aws.amazon.com/databrew/latest/dg/what-is.html',
    q: {
      en: 'A business analyst team with no Spark or Python coding experience needs to visually inspect raw CSV files in Amazon S3, standardize date formats, remove duplicates, mask email columns, and schedule the exact same reusable transformation steps daily on new incoming files. Which AWS service is purpose-built for this?',
      id: 'Tim analis bisnis tanpa pengalaman pemrograman Spark atau Python perlu memeriksa file CSV mentah di Amazon S3 secara visual, menyeragamkan format tanggal, menghapus duplikat, menyamarkan kolom email, dan menjadwalkan langkah transformasi reusable yang sama tiap hari pada file baru. Layanan AWS mana yang dirancang khusus untuk ini?'
    },
    options: [
      { en: 'Amazon EMR Serverless with PySpark notebooks', id: 'Amazon EMR Serverless dengan notebook PySpark' },
      { en: 'Amazon Athena for Apache Spark sessions', id: 'Sesi Amazon Athena for Apache Spark' },
      { en: 'AWS Glue DataBrew recipes and scheduled jobs', id: 'Resep AWS Glue DataBrew dan job terjadwal' },
      { en: 'AWS Batch containerized ETL job definitions', id: 'Definisi job ETL container AWS Batch' }
    ],
    answer: 2,
    why: {
      en: 'AWS Glue DataBrew is a visual, no-code data preparation service offering over 250 built-in transformations (date standardization, deduplication, PII masking) saved as reusable recipes that can be scheduled automatically on new Amazon S3 data.',
      id: 'AWS Glue DataBrew adalah layanan persiapan data visual tanpa kode dengan lebih dari 250 transformasi bawaan (format tanggal, deduplikasi, masking PII) yang disimpan sebagai resep reusable dan dapat dijadwalkan otomatis pada data Amazon S3 baru.'
    },
    wrong: [
      { en: 'EMR Serverless requires authoring PySpark or Hive code, violating the no-coding requirement.', id: 'EMR Serverless menuntut penulisan kode PySpark atau Hive sehingga melanggar syarat tanpa kode.' },
      { en: 'Athena for Apache Spark requires writing Python/Spark notebook code rather than visual no-code cleaning recipes.', id: 'Athena for Apache Spark tetap membutuhkan penulisan kode Python/Spark, bukan resep pembersihan visual tanpa kode.' },
      { en: '', id: '' },
      { en: 'AWS Batch executes custom containerized scripts and provides no visual browser interface for non-coders.', id: 'AWS Batch menjalankan skrip dalam container dan tidak punya antarmuka pembersihan visual tanpa kode.' }
    ],
    keywords: [
      ['no Spark or Python coding experience', 'tanpa pengalaman pemrograman Spark atau Python', 'Persiapan data visual tanpa kode -> AWS Glue DataBrew'],
      ['schedule the exact same reusable transformation steps daily', 'menjadwalkan langkah transformasi reusable yang sama tiap hari', 'DataBrew recipes + scheduled recipe jobs']
    ],
    tip: {
      en: 'No-code visual data cleaning, PII masking, and scheduled recipes on S3 -> AWS Glue DataBrew.',
      id: 'Pembersihan data visual tanpa kode, masking PII, dan resep terjadwal di S3 -> AWS Glue DataBrew.'
    }
  },
  {
    id: 'dea-d3-03',
    domain: 3,
    task: '3.1',
    source: 'https://docs.aws.amazon.com/mwaa/latest/userguide/monitoring-airflow.html',
    q: {
      en: 'A data engineer uploaded a new Python DAG file to the Amazon S3 DAGs bucket for an Amazon MWAA environment, but the workflow never appears in the Airflow Web UI. Where should the engineer inspect FIRST to diagnose Python syntax errors or missing package imports?',
      id: 'Seorang data engineer mengunggah file DAG Python baru ke bucket DAG Amazon S3 untuk lingkungan Amazon MWAA, tetapi workflow tersebut tidak kunjung muncul di Airflow Web UI. Di mana engineer harus memeriksa PERTAMA kali untuk mendiagnosis error sintaks Python atau impor paket yang kurang?'
    },
    options: [
      { en: 'Amazon S3 server access logs for the destination data lake bucket', id: 'Amazon S3 server access logs untuk bucket data lake tujuan' },
      { en: 'MWAA DAG Processing and Scheduler log groups in Amazon CloudWatch Logs', id: 'Log group MWAA DAG Processing dan Scheduler di Amazon CloudWatch Logs' },
      { en: 'AWS CloudTrail Event history for IAM management API calls', id: 'AWS CloudTrail Event history untuk panggilan API manajemen IAM' },
      { en: 'Amazon CloudWatch Container Insights metrics for the MWAA VPC', id: 'Metrik Amazon CloudWatch Container Insights untuk VPC MWAA' }
    ],
    answer: 1,
    why: {
      en: 'Amazon MWAA streams distinct Airflow component logs to Amazon CloudWatch Logs (DAG processing, Scheduler, Worker, Task, and Web server). Checking the DAG processing and Scheduler log groups immediately reveals Python syntax tracebacks, missing requirements.txt dependencies, or import timeouts.',
      id: 'Amazon MWAA mengirim log terpisah per komponen Airflow ke Amazon CloudWatch Logs (DAG processing, Scheduler, Worker, Task, dan Web server). Mengecek log DAG processing dan Scheduler langsung memperlihatkan error sintaks Python, dependensi requirements.txt yang kurang, atau timeout impor.'
    },
    wrong: [
      { en: 'S3 server access logs record HTTP GET/PUT requests against the bucket, not Python DAG parsing exceptions inside Airflow.', id: 'S3 server access logs hanya mencatat request HTTP S3, bukan error parsing Python DAG di Airflow.' },
      { en: '', id: '' },
      { en: 'CloudTrail Event history tracks AWS account API calls rather than Airflow DAG parser tracebacks or missing Python libraries.', id: 'CloudTrail Event history merekam panggilan API AWS, bukan error parser DAG Airflow atau paket Python yang hilang.' },
      { en: 'Container Insights collects ECS/EKS container metrics and does not show Airflow DAG parser Python error messages.', id: 'Container Insights mengumpulkan metrik container ECS/EKS dan tidak menampilkan pesan error parsing Python DAG Airflow.' }
    ],
    keywords: [
      ['workflow never appears in the Airflow Web UI', 'workflow tersebut tidak kunjung muncul di Airflow Web UI', 'Troubleshoot DAG MWAA -> CloudWatch Logs (DAG Processing & Scheduler)'],
      ['Python syntax errors or missing package imports', 'error sintaks Python atau impor paket yang kurang', 'Log parser DAG & Scheduler MWAA di CloudWatch Logs']
    ],
    tip: {
      en: 'Troubleshoot missing or broken Amazon MWAA DAGs -> check MWAA DAG Processing and Scheduler log groups in CloudWatch Logs.',
      id: 'Troubleshoot DAG Amazon MWAA gagal muncul -> cek log group DAG Processing & Scheduler di CloudWatch Logs.'
    }
  },
  {
    id: 'dea-d3-04',
    domain: 3,
    task: '3.1',
    source: 'https://docs.aws.amazon.com/athena/latest/ug/workgroups-manage-queries-control-costs.html',
    q: {
      en: 'Several junior analysts use Amazon Athena to explore a 50 TB Amazon S3 data lake. Twice this month, someone ran SELECT * without a partition filter, scanning all 50 TB and causing unexpected billing spikes. How can a data engineer enforce a hard per-query byte-scanned cap for analysts with the LEAST effort?',
      id: 'Beberapa analis junior memakai Amazon Athena untuk mengeksplorasi data lake Amazon S3 sebesar 50 TB. Dua kali bulan ini, ada yang menjalankan SELECT * tanpa filter partisi sehingga memindai seluruh 50 TB dan memicu lonjakan tagihan tak terduga. Bagaimana data engineer menerapkan batas keras byte dipindai per query bagi analis dengan usaha PALING sedikit?'
    },
    options: [
      { en: 'Configure an AWS Budgets monthly cost alert that sends an email when spend rises.', id: 'Pasang peringatan biaya bulanan AWS Budgets yang mengirim email saat pengeluaran naik.' },
      { en: 'Create an IAM policy denying s3:GetObject on S3 prefixes older than 30 days.', id: 'Buat IAM policy yang menolak s3:GetObject pada prefix S3 yang berumur lebih dari 30 hari.' },
      { en: 'Enable Amazon Athena Partition Projection across every table in the Glue Data Catalog.', id: 'Aktifkan Amazon Athena Partition Projection di seluruh tabel pada Glue Data Catalog.' },
      { en: 'Place the team in a dedicated Athena Workgroup with a per-query data usage control limit.', id: 'Tempatkan tim di Athena Workgroup khusus dengan batas data usage control per query.' }
    ],
    answer: 3,
    why: {
      en: 'Amazon Athena Workgroups let administrators configure a hard per-query data scanned limit that automatically cancels any query exceeding the byte threshold (plus optional workgroup-wide threshold alarms), enforcing cost guardrails with minimal effort.',
      id: 'Amazon Athena Workgroups memungkinkan admin menetapkan batas keras byte yang dipindai per query sehingga query boros otomatis dibatalkan (serta alarm ambang batas workgroup), menjaga biaya dengan usaha paling minimal.'
    },
    wrong: [
      { en: 'AWS Budgets notifies after spend thresholds are approached or crossed; it does not cancel a runaway 50 TB Athena query before it runs.', id: 'AWS Budgets hanya memberi notifikasi setelah biaya mendekati atau melewati ambang, tidak membatalkan query 50 TB secara otomatis.' },
      { en: 'Denying s3:GetObject on older prefixes blocks legitimate historical queries and fails with access errors instead of enforcing a byte cap.', id: 'Menolak s3:GetObject di prefix lama menghalangi query historis yang sah alih-alih memasang batas byte dipindai per query.' },
      { en: 'Partition Projection speeds up partition metadata lookup; it does not prevent an unfiltered SELECT * from scanning all 50 TB.', id: 'Partition Projection hanya mempercepat lookup metadata partisi, tidak mencegah SELECT * tanpa filter memindai seluruh 50 TB.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['ran SELECT * without a partition filter, scanning all 50 TB', 'menjalankan SELECT * tanpa filter partisi sehingga memindai seluruh 50 TB', 'Cegah query boros di Athena -> Athena Workgroup'],
      ['hard per-query byte-scanned cap', 'batas keras byte dipindai per query', 'Per-query data usage control limit di Athena Workgroup']
    ],
    tip: {
      en: 'Cancel runaway Amazon Athena queries automatically -> dedicated Athena Workgroup with per-query data usage limit.',
      id: 'Batalkan otomatis query boros di Amazon Athena -> Athena Workgroup khusus dengan per-query data usage limit.'
    }
  },
  {
    id: 'dea-d3-05',
    domain: 3,
    task: '3.1',
    source: 'https://docs.aws.amazon.com/athena/latest/ug/connect-to-a-data-source.html',
    q: {
      en: 'An analyst needs to run a single ad-hoc SQL query in Amazon Athena joining historical Parquet logs in Amazon S3 with live customer status items in Amazon DynamoDB and product rows in Amazon RDS for MySQL, without copying DynamoDB or RDS data to S3 first. Which Athena capability enables this?',
      id: 'Seorang analis perlu menjalankan satu query SQL ad-hoc di Amazon Athena yang menggabungkan log Parquet historis di Amazon S3 dengan status pelanggan live di Amazon DynamoDB serta baris produk di Amazon RDS for MySQL, tanpa menyalin data DynamoDB atau RDS ke S3 lebih dulu. Fitur Athena mana yang memungkinkan ini?'
    },
    options: [
      { en: 'Amazon Athena Federated Query with Lambda connectors for DynamoDB and MySQL', id: 'Amazon Athena Federated Query dengan konektor Lambda untuk DynamoDB dan MySQL' },
      { en: 'Amazon Athena Partition Projection referencing the DynamoDB and RDS endpoints', id: 'Amazon Athena Partition Projection yang mereferensikan endpoint DynamoDB dan RDS' },
      { en: 'Amazon Athena CTAS creating external tables over DynamoDB and MySQL streams', id: 'Amazon Athena CTAS yang membuat tabel eksternal atas stream DynamoDB dan MySQL' },
      { en: 'AWS Glue Data Catalog crawlers indexing DynamoDB and MySQL for direct Athena scans', id: 'Crawler AWS Glue Data Catalog yang mengindeks DynamoDB dan MySQL agar dibaca Athena' }
    ],
    answer: 0,
    why: {
      en: 'Amazon Athena Federated Query uses pre-built or custom AWS Lambda data source connectors to query live relational, NoSQL, object, and custom stores (such as DynamoDB, RDS for MySQL, OpenSearch, and Redshift) alongside Amazon S3 inside a single SQL statement.',
      id: 'Amazon Athena Federated Query memakai konektor sumber data berbasis AWS Lambda siap pakai untuk men-query sumber relasional, NoSQL, dan lainnya (seperti DynamoDB, RDS for MySQL, OpenSearch, dan Redshift) bersama Amazon S3 dalam satu perintah SQL.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'Partition Projection computes S3 partition locations in memory and cannot connect to live DynamoDB or RDS databases.', id: 'Partition Projection hanya menghitung lokasi partisi S3 di memori dan tidak dapat mengakses DynamoDB atau RDS.' },
      { en: 'Athena CTAS writes query output into Amazon S3 tables; it cannot directly connect to DynamoDB or MySQL without Federated Query connectors.', id: 'Athena CTAS menulis output query ke S3 dan tidak dapat membaca DynamoDB atau MySQL tanpa konektor Federated Query.' },
      { en: 'Cataloging DynamoDB or RDS tables in Glue Data Catalog does not let standard Athena scan them directly without a Federated Query Lambda connector.', id: 'Mendaftarkan tabel DynamoDB atau RDS di Glue Data Catalog saja tidak memungkinkan Athena memindainya langsung tanpa konektor Lambda Federated Query.' }
    ],
    keywords: [
      ['joining historical Parquet logs in Amazon S3 with live customer status items in Amazon DynamoDB', 'menggabungkan log Parquet historis di Amazon S3 dengan status pelanggan live di Amazon DynamoDB', 'Query lintas S3 + DynamoDB + RDS di Athena -> Federated Query'],
      ['without copying DynamoDB or RDS data to S3', 'tanpa menyalin data DynamoDB atau RDS ke S3', 'Athena Federated Query memakai konektor Lambda']
    ],
    tip: {
      en: 'Query DynamoDB, RDS, OpenSearch, or on-prem DBs directly from Athena SQL -> Athena Federated Query (Lambda connectors).',
      id: 'Query DynamoDB, RDS, atau OpenSearch langsung dari SQL Athena -> Athena Federated Query (konektor Lambda).'
    }
  },
  {
    id: 'dea-d3-06',
    domain: 3,
    task: '3.1',
    source: 'https://docs.aws.amazon.com/athena/latest/ug/ctas.html',
    q: {
      en: 'A data engineering team wants to transform raw monthly CSV folders in Amazon S3 into Snappy-compressed, date-partitioned Apache Parquet tables using only serverless SQL inside Amazon Athena, without writing Spark or Python scripts. Which Athena SQL statement accomplishes this directly?',
      id: 'Tim data engineering ingin mengubah folder CSV bulanan mentah di Amazon S3 menjadi tabel Apache Parquet terkompresi Snappy dan terpartisi tanggal memakai SQL serverless murni di dalam Amazon Athena, tanpa menulis skrip Spark atau Python. Perintah SQL Athena mana yang langsung menyelesaikan ini?'
    },
    options: [
      { en: 'MSCK REPAIR TABLE syncing date-partitioned folders across the S3 prefix', id: 'MSCK REPAIR TABLE yang menyinkronkan folder berpartisi tanggal di prefix S3' },
      { en: 'ALTER TABLE ADD PARTITION specifying Parquet input format for S3', id: 'ALTER TABLE ADD PARTITION yang menentukan format input Parquet di S3' },
      { en: 'CREATE TABLE AS SELECT using Parquet, Snappy, and partitioned_by', id: 'CREATE TABLE AS SELECT memakai Parquet, Snappy, dan partitioned_by' },
      { en: 'CREATE VIEW reading the monthly CSV files with Snappy output', id: 'CREATE VIEW yang membaca file CSV bulanan dengan output Snappy' }
    ],
    answer: 2,
    why: {
      en: 'Amazon Athena CREATE TABLE AS SELECT (CTAS) converts query results from raw CSV/JSON tables directly into new S3 files formatted as Apache Parquet or ORC with Snappy/Zstd compression and partitioning, using pure serverless SQL with zero Spark code.',
      id: 'Amazon Athena CREATE TABLE AS SELECT (CTAS) mengonversi hasil query dari tabel CSV/JSON mentah langsung menjadi file S3 baru berformat Apache Parquet atau ORC dengan kompresi Snappy/Zstd dan partisi memakai SQL serverless murni tanpa kode Spark.'
    },
    wrong: [
      { en: 'MSCK REPAIR TABLE only registers Hive partitions in the catalog; it does not convert CSV files into Parquet.', id: 'MSCK REPAIR TABLE hanya mendaftarkan partisi Hive di katalog, tidak mengonversi file CSV ke Parquet.' },
      { en: 'ALTER TABLE ADD PARTITION registers metadata paths only and cannot rewrite CSV bytes into Snappy-compressed Parquet files.', id: 'ALTER TABLE ADD PARTITION hanya mendaftarkan jalur metadata dan tidak menulis ulang file CSV menjadi Parquet terkompresi Snappy.' },
      { en: '', id: '' },
      { en: 'CREATE VIEW defines a logical virtual query that still scans the underlying raw CSV files every time it runs.', id: 'CREATE VIEW hanya membuat query virtual logis yang tetap memindai file CSV mentah di baliknya setiap kali dijalankan.' }
    ],
    keywords: [
      ['transform raw monthly CSV folders in Amazon S3 into Snappy-compressed, date-partitioned Apache Parquet', 'mengubah folder CSV bulanan mentah di Amazon S3 menjadi tabel Apache Parquet terkompresi Snappy dan terpartisi tanggal', 'ETL ringan murni SQL di Athena -> CTAS'],
      ['using only serverless SQL inside Amazon Athena', 'memakai SQL serverless murni di dalam Amazon Athena', 'CREATE TABLE AS SELECT (CTAS) + INSERT INTO']
    ],
    tip: {
      en: 'Pure SQL CSV/JSON -> compressed partitioned Parquet in Athena -> CREATE TABLE AS SELECT (CTAS) + INSERT INTO.',
      id: 'Konversi CSV/JSON -> Parquet terkompresi & terpartisi murni SQL di Athena -> CTAS + INSERT INTO.'
    }
  },
  {
    id: 'dea-d3-07',
    domain: 3,
    task: '3.1',
    source: 'https://docs.aws.amazon.com/sdkref/latest/guide/feature-retry-behavior.html',
    q: {
      en: 'A Python automation script uses AWS SDK for Python (boto3) to list 250,000 objects in an Amazon S3 data lake prefix and wait for an AWS Glue job to finish. Currently, it stops after 1,000 objects and fails intermittently on API throttling while polling. Which boto3 practices fix both issues?',
      id: 'Sebuah skrip otomasi Python memakai AWS SDK for Python (boto3) untuk mendaftar 250.000 objek di prefix data lake Amazon S3 dan menunggu job AWS Glue selesai. Saat ini skrip berhenti di 1.000 objek dan gagal sesekali karena throttling API saat polling. Praktik boto3 mana yang memperbaiki kedua masalah ini?'
    },
    options: [
      { en: 'Pass MaxKeys=250000 to a single list_objects_v2 call and disable SDK retry limits.', id: 'Berikan MaxKeys=250000 pada satu panggilan list_objects_v2 lalu matikan batas retry SDK.' },
      { en: 'Use boto3 Paginators for listing, enable standard or adaptive retries, and use waiters or Step Functions.', id: 'Gunakan boto3 Paginators untuk daftar objek, aktifkan retry standard atau adaptive, dan pakai waiters atau Step Functions.' },
      { en: 'Spawn 250 parallel threads calling list_objects_v2 without tokens and sleep 1 second between polls.', id: 'Jalankan 250 thread paralel memanggil list_objects_v2 tanpa token dan jeda 1 detik antar polling.' },
      { en: 'Switch boto3 to legacy retry mode with zero backoff and cache the first S3 response locally.', id: 'Ubah boto3 ke mode retry legacy tanpa backoff lalu simpan respons S3 pertama di cache lokal.' }
    ],
    answer: 1,
    why: {
      en: 'Amazon S3 list_objects_v2 caps each page at 1,000 keys, so boto3 Paginators automatically follow ContinuationToken across all 250,000 keys. Enabling standard or adaptive retry modes adds exponential backoff with jitter against throttling, and waiters or Step Functions .sync integration handle job completion cleanly.',
      id: 'Amazon S3 list_objects_v2 membatasi tiap halaman maksimal 1.000 key, sehingga boto3 Paginators otomatis mengikuti ContinuationToken untuk seluruh 250.000 objek. Mode retry standard atau adaptive menambah exponential backoff dengan jitter untuk throttling, dan waiters atau integrasi Step Functions memantau selesainya job dengan rapi.'
    },
    wrong: [
      { en: 'S3 list_objects_v2 enforces a hard 1,000-key maximum per response even if MaxKeys=250000 is passed, and disabling retries worsens throttling failures.', id: 'S3 list_objects_v2 tetap membatasi maksimal 1.000 key walau MaxKeys=250000 dikirim, dan mematikan retry memperburuk error throttling.' },
      { en: '', id: '' },
      { en: 'Calling list_objects_v2 in 250 threads without ContinuationToken fetches the exact same first 1,000 objects 250 times and increases API throttling.', id: 'Memanggil list_objects_v2 di 250 thread tanpa ContinuationToken hanya mengambil 1.000 objek pertama berulang kali dan memperparah throttling.' },
      { en: 'Zero backoff intensifies throttling errors, and caching the first response still misses the remaining 249,000 S3 objects.', id: 'Tanpa backoff justru memperparah throttling, dan menyimpan respons pertama tetap melewatkan 249.000 objek S3 sisanya.' }
    ],
    keywords: [
      ['stops after 1,000 objects', 'berhenti di 1.000 objek', 'Batas halaman API S3 -> gunakan boto3 Paginators'],
      ['fails intermittently on API throttling', 'gagal sesekali karena throttling API', 'Aktifkan retry standard/adaptive (backoff) + waiters / Step Functions']
    ],
    tip: {
      en: 'Production AWS SDK (boto3) scripts -> Paginators (past 1,000 items) + standard/adaptive retries + waiters or Step Functions.',
      id: 'Skrip AWS SDK (boto3) produksi -> Paginators (tembus 1.000 item) + retry standard/adaptive + waiters / Step Functions.'
    }
  },
  {
    id: 'dea-d3-08',
    domain: 3,
    task: '3.1',
    source: 'https://docs.aws.amazon.com/sagemaker-unified-studio/latest/userguide/what-is-sagemaker-unified-studio.html',
    q: {
      en: 'An enterprise wants one integrated browser workspace where data engineers, SQL analysts, and ML practitioners collaborate inside shared projects, combining visual ETL, interactive SQL, Jupyter notebooks, business data catalog discovery, and generative AI tools under one governance model. Which AWS platform provides this?',
      id: 'Sebuah perusahaan menginginkan satu ruang kerja browser terpadu tempat data engineer, analis SQL, dan praktisi ML berkolaborasi di proyek bersama, menggabungkan ETL visual, SQL interaktif, notebook Jupyter, pencarian katalog data bisnis, dan alat AI generatif dalam satu model tata kelola. Platform AWS mana yang menyediakan ini?'
    },
    options: [
      { en: 'Amazon Athena SQL Query Editor', id: 'Amazon Athena SQL Query Editor' },
      { en: 'AWS Glue Studio Visual ETL', id: 'AWS Glue Studio Visual ETL' },
      { en: 'Amazon QuickSight Author Portal', id: 'Amazon QuickSight Author Portal' },
      { en: 'Amazon SageMaker Unified Studio', id: 'Amazon SageMaker Unified Studio' }
    ],
    answer: 3,
    why: {
      en: 'Amazon SageMaker Unified Studio unifies data engineering (Glue, EMR, Athena), SQL analytics (Redshift), Jupyter notebooks, ML and GenAI development, and Amazon SageMaker Catalog under shared Domains, Domain Units, and Projects.',
      id: 'Amazon SageMaker Unified Studio menyatukan data engineering (Glue, EMR, Athena), analitik SQL (Redshift), notebook Jupyter, pengembangan ML/GenAI, dan Amazon SageMaker Catalog di bawah tata kelola Domain, Domain Units, dan Projects.'
    },
    wrong: [
      { en: 'Athena SQL Query Editor focuses on ad-hoc SQL queries over S3 rather than a unified workspace for ML, visual ETL, and business catalog governance.', id: 'Athena SQL Query Editor berfokus pada query SQL ad-hoc di S3, bukan ruang kerja terpadu untuk ML, ETL visual, dan katalog bisnis.' },
      { en: 'AWS Glue Studio Visual ETL builds Glue ETL jobs and does not unify Redshift SQL, ML model development, and business catalog projects.', id: 'AWS Glue Studio Visual ETL khusus membangun job ETL Glue dan tidak menyatukan SQL Redshift, pengembangan ML, serta proyek katalog bisnis.' },
      { en: 'Amazon QuickSight is a BI visualization service rather than a collaborative workspace for ETL pipelines, Jupyter notebooks, and ML engineering.', id: 'Amazon QuickSight adalah layanan visualisasi BI, bukan ruang kerja kolaborasi ETL, notebook Jupyter, dan ML engineering.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['one integrated browser workspace', 'satu ruang kerja browser terpadu', 'Satukan ETL, SQL, notebook, ML & katalog -> SageMaker Unified Studio'],
      ['business data catalog discovery', 'pencarian katalog data bisnis', 'Integrasi SageMaker Catalog dalam Domains, Domain Units & Projects']
    ],
    tip: {
      en: 'Unified collaborative workspace for ETL, SQL, notebooks, ML, and SageMaker Catalog -> Amazon SageMaker Unified Studio.',
      id: 'Ruang kerja kolaboratif terpadu untuk ETL, SQL, notebook, ML, dan SageMaker Catalog -> Amazon SageMaker Unified Studio.'
    }
  },
  {
    id: 'dea-d3-09',
    domain: 3,
    task: '3.2',
    source: 'https://docs.aws.amazon.com/athena/latest/ug/notebooks-spark.html',
    q: {
      en: 'A data scientist wants to explore a 3 TB Parquet dataset in Amazon S3 interactively using PySpark inside a serverless notebook that starts in seconds and bills only while code executes, without provisioning or tuning an Amazon EMR cluster. Which AWS capability fits BEST?',
      id: 'Seorang data scientist ingin mengeksplorasi dataset Parquet 3 TB di Amazon S3 secara interaktif memakai PySpark di dalam notebook serverless yang menyala dalam hitungan detik dan hanya menagih saat kode berjalan, tanpa menyiapkan atau menyetel cluster Amazon EMR. Kemampuan AWS mana yang PALING pas?'
    },
    options: [
      { en: 'Amazon Athena for Apache Spark', id: 'Amazon Athena for Apache Spark' },
      { en: 'Amazon EMR on EC2 with manual sizing', id: 'Amazon EMR on EC2 dengan sizing manual' },
      { en: 'Amazon Redshift Provisioned RA3 query editor', id: 'Query editor Amazon Redshift Provisioned RA3' },
      { en: 'AWS Glue Python Shell scheduled job', id: 'Job terjadwal AWS Glue Python Shell' }
    ],
    answer: 0,
    why: {
      en: 'Amazon Athena for Apache Spark launches serverless interactive PySpark sessions in seconds directly over S3 and the AWS Glue Data Catalog, billing only for active DPU usage (Athena engine v3 offers console notebooks; Spark 3.5 runs through SageMaker Unified Studio notebooks or Spark Connect clients).',
      id: 'Amazon Athena for Apache Spark menjalankan sesi interaktif PySpark serverless dalam hitungan detik langsung di atas S3 dan AWS Glue Data Catalog, hanya menagih saat DPU aktif (engine v3 punya notebook konsol; Spark 3.5 berjalan lewat notebook SageMaker Unified Studio atau Spark Connect).'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'EMR on EC2 requires provisioning and tuning a cluster and takes minutes to start, violating the serverless seconds-startup requirement.', id: 'EMR on EC2 butuh provisioning dan tuning cluster serta waktu start beberapa menit, melanggar syarat serverless menyala dalam detik.' },
      { en: 'Redshift Provisioned RA3 runs SQL against Redshift clusters rather than interactive serverless PySpark notebooks over S3.', id: 'Redshift Provisioned RA3 menjalankan SQL pada cluster Redshift, bukan notebook PySpark serverless di S3.' },
      { en: 'Glue Python Shell runs single-node batch Python scripts without distributed PySpark or interactive notebook execution.', id: 'Glue Python Shell menjalankan skrip batch Python single-node tanpa PySpark terdistribusi atau eksekusi notebook interaktif.' }
    ],
    keywords: [
      ['interactively using PySpark inside a serverless notebook', 'secara interaktif memakai PySpark di dalam notebook serverless', 'Eksplorasi PySpark serverless instan -> Athena for Apache Spark'],
      ['starts in seconds and bills only while code executes', 'menyala dalam hitungan detik dan hanya menagih saat kode berjalan', 'Tanpa provisioning cluster EMR']
    ],
    tip: {
      en: 'Instant serverless interactive PySpark exploration over S3 -> Amazon Athena for Apache Spark.',
      id: 'Eksplorasi interaktif PySpark serverless instan di atas S3 -> Amazon Athena for Apache Spark.'
    }
  },
  {
    id: 'dea-d3-10',
    domain: 3,
    task: '3.2',
    source: 'https://docs.aws.amazon.com/quick/latest/userguide/spice.html',
    q: {
      en: 'A retail company has 500 regional managers opening sales KPI dashboards simultaneously every Monday morning. Direct queries against Amazon Redshift currently slow down ETL pipelines. The team needs sub-second dashboard filtering, automatic scaling for 500 concurrent readers, and serverless BI with zero Redshift query load during peak viewing. Which solution fits BEST?',
      id: 'Sebuah perusahaan ritel punya 500 manajer regional yang membuka dashboard KPI penjualan bersamaan tiap Senin pagi. Query langsung ke Amazon Redshift saat ini memperlambat pipeline ETL. Tim butuh filter dashboard sub-detik, skala otomatis untuk 500 pembaca serentak, dan BI serverless tanpa membebani query Redshift saat jam ramai. Solusi mana yang PALING pas?'
    },
    options: [
      { en: 'Amazon QuickSight in Direct Query mode pointed at Amazon Redshift', id: 'Amazon QuickSight mode Direct Query yang mengarah ke Amazon Redshift' },
      { en: 'Amazon Managed Grafana polling Amazon Redshift every 30 seconds', id: 'Amazon Managed Grafana yang melakukan polling Amazon Redshift tiap 30 detik' },
      { en: 'Amazon QuickSight with datasets imported into its in-memory SPICE engine', id: 'Amazon QuickSight dengan dataset yang diimpor ke mesin in-memory SPICE' },
      { en: 'Amazon Athena querying raw S3 CSV files behind an API Gateway dashboard', id: 'Amazon Athena yang men-query file CSV S3 mentah di belakang dashboard API Gateway' }
    ],
    answer: 2,
    why: {
      en: 'Amazon QuickSight (now part of AWS Quick) is a serverless BI service that scales automatically to hundreds or thousands of concurrent readers. Importing curated Redshift datasets into SPICE (Super-fast, Parallel, In-memory Calculation Engine) delivers sub-second dashboard filtering while completely offloading live query load from Redshift.',
      id: 'Amazon QuickSight (kini bagian dari AWS Quick) adalah layanan BI serverless yang otomatis berskala ke ratusan hingga ribuan pembaca serentak. Mengimpor dataset Redshift ke mesin in-memory SPICE memberi filter dashboard sub-detik sekaligus membebaskan Redshift dari beban query saat jam ramai.'
    },
    wrong: [
      { en: 'QuickSight Direct Query sends live SQL queries to Amazon Redshift on every filter click, continuing to compete with ETL workloads.', id: 'QuickSight Direct Query tetap mengirim SQL live ke Amazon Redshift pada tiap klik filter sehingga tetap memperlambat ETL.' },
      { en: 'Managed Grafana is designed for operational observability metrics rather than business KPI BI, and polling Redshift every 30 seconds adds load.', id: 'Managed Grafana untuk observabilitas operasional bukan BI KPI bisnis, dan polling Redshift tiap 30 detik tetap menambah beban.' },
      { en: '', id: '' },
      { en: 'Athena querying raw CSV files does not give sub-second filtering for 500 concurrent dashboard users and requires building custom UI.', id: 'Athena pada CSV mentah tidak memberi respons sub-detik untuk 500 pengguna serentak dan menuntut pembuatan UI kustom.' }
    ],
    keywords: [
      ['500 regional managers opening sales KPI dashboards simultaneously', '500 manajer regional yang membuka dashboard KPI penjualan bersamaan', 'BI serverless skala besar -> Amazon QuickSight'],
      ['zero Redshift query load during peak viewing', 'tanpa membebani query Redshift saat jam ramai', 'Impor dataset ke in-memory SPICE engine']
    ],
    tip: {
      en: 'Serverless BI dashboards + offload Redshift reads + sub-second filtering -> Amazon QuickSight + SPICE.',
      id: 'Dashboard BI serverless + offload baca Redshift + filter sub-detik -> Amazon QuickSight + SPICE.'
    }
  },
  {
    id: 'dea-d3-11',
    domain: 3,
    task: '3.2',
    source: 'https://docs.aws.amazon.com/redshift/latest/dg/c_Window_functions.html',
    q: {
      en: 'An analyst must write a SQL query in Amazon Redshift to calculate a 7-day rolling average of daily revenue per store, including the current day and the 6 preceding days ordered by sale_date, while keeping one output row per store per day. Which SQL pattern computes this accurately?',
      id: 'Seorang analis harus menulis query SQL di Amazon Redshift untuk menghitung rata-rata bergulir (rolling average) 7 hari atas pendapatan harian per toko, mencakup hari ini dan 6 hari sebelumnya diurutkan berdasarkan sale_date, sambil mempertahankan satu baris output per toko per hari. Pola SQL mana yang menghitungnya secara akurat?'
    },
    options: [
      { en: 'AVG aggregation with GROUP BY store_id and HAVING COUNT equals 7 on daily_sales', id: 'Agregasi AVG dengan GROUP BY store_id dan HAVING COUNT sama dengan 7 pada daily_sales' },
      { en: 'AVG window partitioned by store_id, ordered by sale_date, framing 6 preceding and current row', id: 'Window AVG dipartisi store_id, diurutkan sale_date, bingkai 6 baris sebelumnya dan baris ini' },
      { en: 'AVG window partitioned by store_id, ordered by sale_date, framing unbounded preceding to current row', id: 'Window AVG dipartisi store_id, diurutkan sale_date, bingkai unbounded preceding hingga baris ini' },
      { en: 'AVG window partitioned by sale_date, ordered by store_id, framing 7 preceding and current row', id: 'Window AVG dipartisi sale_date, diurutkan store_id, bingkai 7 baris sebelumnya dan baris ini' }
    ],
    answer: 1,
    why: {
      en: 'A SQL window function with OVER (PARTITION BY store_id ORDER BY sale_date ROWS BETWEEN 6 PRECEDING AND CURRENT ROW) preserves every daily store row while averaging the current day plus the 6 prior days (7 days total) per store.',
      id: 'Window function SQL dengan OVER (PARTITION BY store_id ORDER BY sale_date ROWS BETWEEN 6 PRECEDING AND CURRENT ROW) mempertahankan setiap baris harian per toko sambil merata-ratakan hari ini ditambah 6 hari sebelumnya (total 7 hari) per toko.'
    },
    wrong: [
      { en: 'GROUP BY store_id collapses all dates into one single row per store instead of returning a daily rolling average per date.', id: 'GROUP BY store_id menyatukan semua tanggal jadi satu baris per toko, bukan mengembalikan rata-rata bergulir harian per tanggal.' },
      { en: '', id: '' },
      { en: 'UNBOUNDED PRECEDING AND CURRENT ROW computes a cumulative all-time running average from the very first day rather than a 7-day window.', id: 'UNBOUNDED PRECEDING AND CURRENT ROW menghitung rata-rata kumulatif sejak hari pertama, bukan jendela 7 hari.' },
      { en: 'Partitioning by sale_date instead of store_id averages across different stores on the same day, and 7 PRECEDING + CURRENT ROW spans 8 rows.', id: 'Mempartisi berdasarkan sale_date merata-ratakan antar toko berbeda, dan 7 PRECEDING + CURRENT ROW mencakup 8 baris bukan 7.' }
    ],
    keywords: [
      ['7-day rolling average of daily revenue per store', 'rata-rata bergulir (rolling average) 7 hari atas pendapatan harian per toko', 'SQL Window Function AVG OVER PARTITION BY store_id ORDER BY sale_date'],
      ['current day and the 6 preceding days', 'hari ini dan 6 hari sebelumnya', 'ROWS BETWEEN 6 PRECEDING AND CURRENT ROW']
    ],
    tip: {
      en: '7-day rolling average per group in SQL -> AVG(x) OVER (PARTITION BY grp ORDER BY dt ROWS BETWEEN 6 PRECEDING AND CURRENT ROW).',
      id: 'Rolling average 7 hari per grup di SQL -> AVG(x) OVER (PARTITION BY grp ORDER BY dt ROWS BETWEEN 6 PRECEDING AND CURRENT ROW).'
    }
  },
  {
    id: 'dea-d3-12',
    domain: 3,
    task: '3.2',
    source: 'https://docs.aws.amazon.com/redshift/latest/dg/r_FROM_clause30.html',
    q: {
      en: 'An Amazon Redshift table stores revenue in long format with columns year, quarter, and revenue, with four rows per year for Q1 through Q4. Finance leaders need a wide summary report with one row per year and four separate columns named q1_rev, q2_rev, q3_rev, and q4_rev. Which SQL operation converts these quarter row values into columns?',
      id: 'Sebuah tabel Amazon Redshift menyimpan pendapatan dalam format memanjang dengan kolom year, quarter, dan revenue berisi empat baris per tahun untuk Q1 hingga Q4. Pimpinan keuangan butuh laporan ringkas melebar dengan satu baris per tahun dan empat kolom terpisah q1_rev, q2_rev, q3_rev, dan q4_rev. Operasi SQL mana yang mengubah nilai baris kuartal ini menjadi kolom?'
    },
    options: [
      { en: 'UNPIVOT over the four quarterly columns grouped by year', id: 'UNPIVOT atas empat kolom kuartal yang dikelompokkan per tahun' },
      { en: 'CROSS JOIN between the revenue table and a calendar table', id: 'CROSS JOIN antara tabel pendapatan dan tabel kalender' },
      { en: 'ROLLUP aggregation across year and quarter without column splitting', id: 'Agregasi ROLLUP atas year dan quarter tanpa memecah kolom' },
      { en: 'PIVOT operator or conditional SUM with CASE WHEN grouped by year', id: 'Operator PIVOT atau SUM kondisional memakai CASE WHEN dengan GROUP BY year' }
    ],
    answer: 3,
    why: {
      en: 'The SQL PIVOT operator (or standard conditional aggregation using SUM(CASE WHEN quarter = \'Q1\' THEN revenue END) with GROUP BY year) transforms distinct row categories (Q1–Q4) into separate output columns.',
      id: 'Operator SQL PIVOT (atau agregasi kondisional memakai SUM(CASE WHEN quarter = \'Q1\' THEN revenue END) dengan GROUP BY year) mengubah nilai kategori baris unik (Q1-Q4) menjadi kolom output terpisah.'
    },
    wrong: [
      { en: 'UNPIVOT performs the opposite transformation, rotating wide columns back into multiple narrow rows.', id: 'UNPIVOT melakukan kebalikannya, yaitu memutar kolom melebar kembali menjadi beberapa baris.' },
      { en: 'CROSS JOIN produces a Cartesian product of rows rather than pivoting quarterly values into separate columns.', id: 'CROSS JOIN menghasilkan perkalian Kartesius antar baris, bukan mengubah nilai kuartal menjadi kolom terpisah.' },
      { en: 'ROLLUP adds subtotal and grand-total rows vertically; it does not pivot Q1–Q4 values into four horizontal columns.', id: 'ROLLUP menambahkan baris subtotal dan grand total secara vertikal, tidak mengubah nilai Q1-Q4 menjadi empat kolom.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['converts these quarter row values into columns', 'mengubah nilai baris kuartal ini menjadi kolom', 'Baris ke kolom -> SQL PIVOT / SUM(CASE WHEN ...)'],
      ['one row per year and four separate columns', 'satu baris per tahun dan empat kolom terpisah', 'PIVOT atau agregasi kondisional dengan GROUP BY year']
    ],
    tip: {
      en: 'Rows -> columns = PIVOT (or SUM(CASE WHEN ...)). Columns -> rows = UNPIVOT.',
      id: 'Baris -> kolom = PIVOT (atau SUM(CASE WHEN ...)). Kolom -> baris = UNPIVOT.'
    }
  },
  {
    id: 'dea-d3-13',
    domain: 3,
    task: '3.2',
    source: 'https://docs.aws.amazon.com/sagemaker/latest/dg/data-wrangler.html',
    q: {
      en: 'An ML engineering team prepares tabular customer churn data from Amazon S3 and Amazon Redshift for model training in Amazon SageMaker AI. They need a visual tool specifically built to inspect ML class imbalance, feature bias, missing values, and outliers, and export the flow straight into a SageMaker pipeline. Which tool fits BEST?',
      id: 'Tim ML engineering menyiapkan data tabular customer churn dari Amazon S3 dan Amazon Redshift untuk pelatihan model di Amazon SageMaker AI. Mereka butuh alat visual yang khusus dirancang untuk memeriksa ketimpangan kelas ML, bias fitur, nilai hilang, dan outlier, serta mengekspor alurnya langsung ke pipeline SageMaker. Alat mana yang PALING cocok?'
    },
    options: [
      { en: 'Amazon SageMaker Data Wrangler', id: 'Amazon SageMaker Data Wrangler' },
      { en: 'Amazon SageMaker Catalog', id: 'Amazon SageMaker Catalog' },
      { en: 'Amazon QuickSight SPICE', id: 'Amazon QuickSight SPICE' },
      { en: 'Amazon Athena Workgroups', id: 'Amazon Athena Workgroups' }
    ],
    answer: 0,
    why: {
      en: 'Amazon SageMaker Data Wrangler (available inside SageMaker Canvas) provides visual ML data preparation, Data Quality and Insights reports (class imbalance, target leakage, bias, outliers, missing values), and direct export to SageMaker Pipelines, Processing jobs, or Feature Store.',
      id: 'Amazon SageMaker Data Wrangler (bagian dari SageMaker Canvas) menyediakan persiapan data ML visual, laporan kualitas dan wawasan data (ketimpangan kelas, bias, outlier, nilai hilang), serta ekspor langsung ke SageMaker Pipelines, Processing jobs, atau Feature Store.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'Amazon SageMaker Catalog is a business data catalog for discovering and subscribing to assets rather than running visual ML bias and class-imbalance preparation flows.', id: 'Amazon SageMaker Catalog adalah katalog data bisnis untuk menemukan dan berlangganan aset, bukan alat persiapan data visual atau cek bias/imbalance ML.' },
      { en: 'QuickSight SPICE accelerates BI dashboards and does not generate ML feature engineering flows for SageMaker Pipelines.', id: 'QuickSight SPICE mempercepat dashboard BI dan tidak mengekspor alur feature engineering ML ke SageMaker Pipelines.' },
      { en: 'Athena Workgroups isolate SQL query execution and cost limits; they do not provide visual ML data quality and bias reports.', id: 'Athena Workgroups memisahkan eksekusi dan batas biaya SQL, bukan alat visual kualitas data dan bias ML.' }
    ],
    keywords: [
      ['inspect ML class imbalance, feature bias, missing values, and outliers', 'memeriksa ketimpangan kelas ML, bias fitur, nilai hilang, dan outlier', 'Alat visual persiapan data ML -> SageMaker Data Wrangler'],
      ['export the flow straight into a SageMaker pipeline', 'mengekspor alurnya langsung ke pipeline SageMaker', 'SageMaker Data Wrangler (bagian dari SageMaker Canvas)']
    ],
    tip: {
      en: 'Visual ML data cleaning, class imbalance/bias/outlier reports, and export to SageMaker Pipelines -> SageMaker Data Wrangler.',
      id: 'Pembersihan data ML visual, laporan bias/outlier/imbalance, dan ekspor ke SageMaker -> SageMaker Data Wrangler.'
    }
  },
  {
    id: 'dea-d3-14',
    domain: 3,
    task: '3.2',
    source: 'https://docs.aws.amazon.com/redshift/latest/dg/r_CREATE_VIEW.html',
    q: {
      en: 'A data engineer wants to create a reusable SQL view in Amazon Redshift that combines local Redshift tables with external Amazon Redshift Spectrum tables in Amazon S3, while still allowing teams to alter or drop base table columns later without view dependency errors. Which type of Redshift view must be created?',
      id: 'Seorang data engineer ingin membuat SQL view reusable di Amazon Redshift yang menggabungkan tabel lokal Redshift dengan tabel eksternal Amazon Redshift Spectrum di Amazon S3, sambil tetap mengizinkan tim mengubah atau menghapus kolom tabel dasar nanti tanpa error ketergantungan view. Tipe view Redshift mana yang harus dibuat?'
    },
    options: [
      { en: 'A standard early-binding view referencing the Spectrum external schema', id: 'Standard early-binding view yang mereferensikan external schema Spectrum' },
      { en: 'A materialized view with AUTO REFRESH YES over Redshift Spectrum tables', id: 'Materialized view dengan AUTO REFRESH YES atas tabel Redshift Spectrum' },
      { en: 'A late-binding view defined with WITH NO SCHEMA BINDING', id: 'Late-binding view yang didefinisikan memakai WITH NO SCHEMA BINDING' },
      { en: 'A temporary session view stored inside the Redshift temp schema', id: 'View sesi sementara yang disimpan di dalam skema temp Redshift' }
    ],
    answer: 2,
    why: {
      en: 'Redshift late-binding views (CREATE VIEW ... WITH NO SCHEMA BINDING) defer schema resolution until query time. This is mandatory when a standard view references Redshift Spectrum external tables and prevents views from locking underlying base tables during DDL changes.',
      id: 'Redshift late-binding view (CREATE VIEW ... WITH NO SCHEMA BINDING) menunda pemeriksaan skema hingga saat query dijalankan. Fitur ini wajib saat view mereferensikan tabel eksternal Redshift Spectrum sekaligus mencegah penguncian DDL tabel dasar.'
    },
    wrong: [
      { en: 'Standard early-binding Redshift views cannot reference external Redshift Spectrum tables and block altering or dropping referenced base columns.', id: 'Standard early-binding view Redshift tidak bisa mereferensikan tabel eksternal Spectrum dan memblokir perubahan atau penghapusan kolom tabel dasar.' },
      { en: 'Materialized views cannot auto-refresh over external S3 Spectrum tables, and they bind to base table definitions rather than decoupling DDL.', id: 'Materialized view tidak mendukung auto-refresh atas tabel eksternal S3 Spectrum dan tetap terikat pada definisi tabel dasar.' },
      { en: '', id: '' },
      { en: 'Temporary views disappear when the database session ends, failing the requirement for a reusable view.', id: 'Temporary view hilang begitu sesi database berakhir, melanggar syarat view reusable.' }
    ],
    keywords: [
      ['external Amazon Redshift Spectrum tables', 'tabel eksternal Amazon Redshift Spectrum', 'View Redshift atas tabel eksternal Spectrum wajib late-binding'],
      ['alter or drop base table columns later without view dependency errors', 'mengubah atau menghapus kolom tabel dasar nanti tanpa error ketergantungan view', 'CREATE VIEW ... WITH NO SCHEMA BINDING']
    ],
    tip: {
      en: 'Redshift view querying Spectrum external tables or decoupled from base table DDL -> late-binding view (WITH NO SCHEMA BINDING).',
      id: 'View Redshift atas tabel eksternal Spectrum atau fleksibel saat DDL tabel dasar berubah -> late-binding view (WITH NO SCHEMA BINDING).'
    }
  },
  {
    id: 'dea-d3-15',
    domain: 3,
    task: '3.2',
    source: 'https://docs.aws.amazon.com/decision-guides/latest/decision-guides/analytics-on-aws-how-to-choose.html',
    q: {
      en: 'A small startup runs sporadic ad-hoc SQL queries plus one short daily ETL batch taking 20 minutes, leaving compute idle over 22 hours each day. They compare Amazon Athena and AWS Glue against a long-running provisioned Amazon EMR on EC2 cluster. Which tradeoff BEST justifies choosing the serverless services here?',
      id: 'Sebuah startup kecil menjalankan query SQL ad-hoc sporadis ditambah satu batch ETL harian singkat berdurasi 20 menit, sehingga compute menganggur lebih dari 22 jam tiap hari. Mereka membandingkan Amazon Athena dan AWS Glue melawan cluster provisioned Amazon EMR on EC2 yang menyala terus. Tradeoff mana yang PALING membenarkan pilihan layanan serverless di sini?'
    },
    options: [
      { en: 'Serverless analytics gives full root SSH access and custom Linux kernel tuning on Spark nodes.', id: 'Analitik serverless memberi akses root SSH penuh dan tuning kernel Linux kustom di node Spark.' },
      { en: 'Serverless removes idle billing and sizing, while provisioned fits 24/7 or deep tuning.', id: 'Serverless menghapus biaya idle dan sizing, sedangkan provisioned cocok untuk 24/7 atau tuning dalam.' },
      { en: 'Provisioned EMR clusters cost less than serverless pay-per-use even when idle 22 hours daily.', id: 'Cluster EMR provisioned lebih murah dibanding pay-per-use serverless meski menganggur 22 jam sehari.' },
      { en: 'Serverless services never bill for bytes scanned or DPU-seconds during ad-hoc SQL queries.', id: 'Layanan serverless tidak pernah menagih byte dipindai atau DPU-detik selama query SQL ad-hoc.' }
    ],
    answer: 1,
    why: {
      en: 'Serverless analytics (Athena, AWS Glue, Redshift Serverless, EMR Serverless) eliminate cluster provisioning, patching, and idle-hour charges on intermittent workloads, while provisioned clusters shine for steady 24/7 predictable utilization (with Reserved/Savings Plan discounts) or deep OS/Spark customization.',
      id: 'Analitik serverless (Athena, AWS Glue, Redshift Serverless, EMR Serverless) menghilangkan provisioning cluster, patching, dan biaya menganggur pada beban intermiten, sedangkan cluster provisioned lebih unggul untuk beban stabil 24/7 (dengan diskon komitmen) atau kustomisasi OS/Spark mendalam.'
    },
    wrong: [
      { en: 'Serverless services abstract away underlying hosts, so they do not expose root SSH access or custom kernel tuning.', id: 'Layanan serverless menyembunyikan host di bawahnya sehingga tidak memberikan akses root SSH atau tuning kernel.' },
      { en: '', id: '' },
      { en: 'Paying for provisioned EC2 nodes 24/7 when used less than an hour a day wastes over 90% of compute spend.', id: 'Membayar node EC2 provisioned 24/7 padahal hanya dipakai kurang dari sejam per hari membuang sebagian besar biaya compute.' },
      { en: 'Serverless services do bill per use (Athena per TB scanned, Glue per DPU-second), just without idle cluster charges.', id: 'Layanan serverless tetap menagih sesuai pemakaian (Athena per TB scan, Glue per DPU-detik), hanya bebas biaya saat idle.' }
    ],
    keywords: [
      ['sporadic ad-hoc SQL queries plus one short daily ETL batch', 'query SQL ad-hoc sporadis ditambah satu batch ETL harian singkat', 'Beban sporadis + tim kecil -> layanan serverless'],
      ['leaving compute idle over 22 hours each day', 'compute menganggur lebih dari 22 jam tiap hari', 'Bebas biaya idle & perawatan cluster dibanding provisioned']
    ],
    tip: {
      en: 'Sporadic load + small team -> Serverless (no idle fees or cluster ops). Steady 24/7 or deep OS/Spark customization -> Provisioned.',
      id: 'Beban sporadis + tim kecil -> Serverless (tanpa biaya idle/ops). Beban stabil 24/7 atau kustomisasi OS/Spark -> Provisioned.'
    }
  },
  {
    id: 'dea-d3-16',
    domain: 3,
    task: '3.3',
    source: 'https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/AnalyzingLogData.html',
    q: {
      en: 'An AWS Lambda ingestion function and an AWS Glue job both write structured JSON logs to Amazon CloudWatch Logs. During an outage, a data engineer needs to run fast ad-hoc filter and count aggregations across the last 2 hours of log groups without exporting logs to Amazon S3 or managing a search cluster. Which tool should they use?',
      id: 'Sebuah fungsi ingest AWS Lambda dan job AWS Glue sama-sama menulis log JSON terstruktur ke Amazon CloudWatch Logs. Saat gangguan, data engineer perlu menjalankan filter ad-hoc dan agregasi hitungan cepat atas 2 jam terakhir log group tanpa mengekspor log ke Amazon S3 atau mengelola cluster pencarian. Alat mana yang harus dipakai?'
    },
    options: [
      { en: 'Amazon Athena querying exported S3 log archives', id: 'Amazon Athena yang men-query arsip log ekspor di S3' },
      { en: 'Amazon OpenSearch Service provisioned domain', id: 'Domain provisioned Amazon OpenSearch Service' },
      { en: 'Amazon CloudWatch Logs Metric Filters', id: 'Amazon CloudWatch Logs Metric Filters' },
      { en: 'Amazon CloudWatch Logs Insights', id: 'Amazon CloudWatch Logs Insights' }
    ],
    answer: 3,
    why: {
      en: 'Amazon CloudWatch Logs Insights is a serverless, interactive log query engine directly over CloudWatch Log Groups. It automatically parses JSON fields and runs fast filter, stats, and aggregation queries in seconds without exporting logs to S3 or managing OpenSearch clusters.',
      id: 'Amazon CloudWatch Logs Insights adalah mesin query log interaktif serverless langsung di atas CloudWatch Log Groups. Ia otomatis mengenali field JSON dan menjalankan filter serta agregasi cepat dalam hitungan detik tanpa ekspor ke S3 atau mengelola cluster OpenSearch.'
    },
    wrong: [
      { en: 'Amazon Athena queries objects stored in S3, violating the requirement not to export logs to Amazon S3.', id: 'Amazon Athena hanya men-query objek di S3, melanggar syarat tanpa mengekspor log ke Amazon S3.' },
      { en: 'OpenSearch Service requires provisioning/managing a search domain and streaming logs into it, violating the no-cluster constraint.', id: 'OpenSearch Service menuntut provisioning domain pencarian dan aliran log masuk, melanggar syarat tanpa mengelola cluster.' },
      { en: 'Metric Filters emit numeric CloudWatch metrics prospectively for future incoming events; they cannot run ad-hoc aggregations over historical 2-hour logs.', id: 'Metric Filters hanya menghasilkan metrik angka untuk log masa depan, bukan menjalankan agregasi ad-hoc atas log 2 jam terakhir.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['fast ad-hoc filter and count aggregations across the last 2 hours of log groups', 'filter ad-hoc dan agregasi hitungan cepat atas 2 jam terakhir log group', 'Query log interaktif langsung di CloudWatch -> Logs Insights'],
      ['without exporting logs to Amazon S3 or managing a search cluster', 'tanpa mengekspor log ke Amazon S3 atau mengelola cluster pencarian', 'Amazon CloudWatch Logs Insights']
    ],
    tip: {
      en: 'Ad-hoc interactive JSON log filtering and aggregation directly on CloudWatch Log Groups -> CloudWatch Logs Insights.',
      id: 'Filter dan agregasi log JSON ad-hoc langsung di CloudWatch Log Groups -> CloudWatch Logs Insights.'
    }
  },
  {
    id: 'dea-d3-17',
    domain: 3,
    task: '3.3',
    source: 'https://docs.aws.amazon.com/glue/latest/dg/monitor-spark-ui.html',
    q: {
      en: 'An AWS Glue Spark job suddenly degrades from 10 minutes to 90 minutes and intermittently fails with executor OutOfMemory errors. The data engineer needs to inspect Spark stage DAGs, shuffle spill to disk, garbage collection pauses, and skewed tasks across executors while viewing live driver logs. Which Glue observability features provide this visibility?',
      id: 'Sebuah job AWS Glue Spark mendadak melambat dari 10 menit menjadi 90 menit dan sesekali gagal dengan error executor OutOfMemory. Data engineer perlu memeriksa DAG stage Spark, shuffle spill ke disk, jeda garbage collection, dan task timpang antar executor sambil melihat log driver secara live. Fitur observabilitas Glue mana yang memberikan visibilitas ini?'
    },
    options: [
      { en: 'AWS Glue Spark UI event logs in S3 plus Glue Continuous Logging and Job Metrics', id: 'Event log AWS Glue Spark UI di S3 ditambah Glue Continuous Logging dan Job Metrics' },
      { en: 'AWS CloudTrail Management Events filtering Glue StartJobRun API timestamps', id: 'AWS CloudTrail Management Events yang memfilter timestamp API StartJobRun Glue' },
      { en: 'AWS Glue Data Quality rulesets checking output Parquet column completeness', id: 'Ruleset AWS Glue Data Quality yang mengecek kelengkapan kolom output Parquet' },
      { en: 'Amazon S3 Server Access Logs counting GET requests against the input prefix', id: 'Amazon S3 Server Access Logs yang menghitung request GET pada prefix input' }
    ],
    answer: 0,
    why: {
      en: 'The AWS Glue Spark UI visualizes Spark stage DAGs, executor memory, GC time, shuffle read/write/spill, and task skew from Spark event logs in S3, while Glue Continuous Logging streams live driver/executor logs and Job Metrics report memory and CPU profiles in CloudWatch.',
      id: 'AWS Glue Spark UI memvisualisasikan DAG stage Spark, memori executor, waktu GC, shuffle spill, dan task skew dari event log di S3, sedangkan Glue Continuous Logging mengalirkan log driver/executor secara live dan Job Metrics melacak profil memori/CPU di CloudWatch.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'CloudTrail only logs who invoked StartJobRun and when; it provides zero visibility into Spark stages, shuffle spill, or executor memory.', id: 'CloudTrail hanya mencatat siapa memanggil StartJobRun dan kapan, tanpa detail stage Spark, shuffle spill, atau memori executor.' },
      { en: 'Glue Data Quality validates row and column rules on data values rather than diagnosing Spark GC pauses or executor OOM crashes.', id: 'Glue Data Quality memvalidasi kualitas nilai data, bukan mendiagnosis jeda GC Spark atau crash OOM executor.' },
      { en: 'S3 Server Access Logs show HTTP requests to S3, not Spark DAG stages, executor garbage collection, or shuffle skew.', id: 'S3 Server Access Logs hanya menampilkan request HTTP ke S3, bukan stage DAG Spark, GC executor, atau shuffle skew.' }
    ],
    keywords: [
      ['inspect Spark stage DAGs, shuffle spill to disk, garbage collection pauses, and skewed tasks', 'memeriksa DAG stage Spark, shuffle spill ke disk, jeda garbage collection, dan task timpang', 'Debugging internal Spark di Glue -> AWS Glue Spark UI'],
      ['viewing live driver logs', 'melihat log driver secara live', 'Glue Continuous Logging + Job Metrics di CloudWatch']
    ],
    tip: {
      en: 'Troubleshoot slow stages, shuffle spill, GC, and executor OOM in AWS Glue -> Glue Spark UI + Continuous Logging + Job Metrics.',
      id: 'Troubleshoot stage lambat, shuffle spill, GC, dan OOM di AWS Glue -> Glue Spark UI + Continuous Logging + Job Metrics.'
    }
  },
  {
    id: 'dea-d3-18',
    domain: 3,
    task: '3.3',
    source: 'https://docs.aws.amazon.com/awscloudtrail/latest/userguide/cloudtrail-user-guide.html',
    q: {
      en: 'During a production incident, someone alters an AWS Glue Data Catalog table definition and deletes a critical Glue ETL job. The security lead needs an authoritative audit record showing which IAM principal invoked those API calls, the exact timestamp, and the caller’s source IP address. Which AWS service provides this?',
      id: 'Saat insiden produksi, seseorang mengubah definisi tabel AWS Glue Data Catalog dan menghapus job AWS Glue ETL penting. Kepala keamanan butuh catatan audit resmi yang menunjukkan IAM principal mana yang memanggil API tersebut, timestamp pastinya, dan alamat IP sumber pemanggil. Layanan AWS mana yang menyediakannya?'
    },
    options: [
      { en: 'Amazon CloudWatch Metrics', id: 'Amazon CloudWatch Metrics' },
      { en: 'AWS Config resource history', id: 'Riwayat resource AWS Config' },
      { en: 'AWS CloudTrail', id: 'AWS CloudTrail' },
      { en: 'Amazon CloudWatch Logs Insights', id: 'Amazon CloudWatch Logs Insights' }
    ],
    answer: 2,
    why: {
      en: 'AWS CloudTrail captures account-wide AWS API management calls (such as Glue UpdateTable and DeleteJob), recording the IAM principal identity, exact event timestamp, request parameters, and source IP address.',
      id: 'AWS CloudTrail merekam panggilan API manajemen AWS (seperti UpdateTable dan DeleteJob di Glue), lengkap dengan identitas IAM principal, timestamp kejadian, parameter request, dan alamat IP sumber.'
    },
    wrong: [
      { en: 'CloudWatch Metrics track numeric operational telemetry (CPU, DPU, duration) rather than who called a management API.', id: 'CloudWatch Metrics hanya melacak angka telemetri operasional, bukan identitas pemanggil API manajemen.' },
      { en: 'AWS Config records resource configuration snapshots and compliance over time, not the caller’s source IP address or full API request identity for Glue DeleteJob.', id: 'AWS Config mencatat snapshot perubahan konfigurasi resource, bukan alamat IP sumber atau catatan panggilan API DeleteJob.' },
      { en: '', id: '' },
      { en: 'CloudWatch Logs Insights queries application log groups; it does not automatically audit IAM API calls across AWS services unless fed CloudTrail logs.', id: 'CloudWatch Logs Insights hanya men-query log grup aplikasi, bukan perekam audit panggilan API AWS bawaan.' }
    ],
    keywords: [
      ['which IAM principal invoked those API calls, the exact timestamp, and the caller’s source IP', 'IAM principal mana yang memanggil API tersebut, timestamp pastinya, dan alamat IP sumber', 'Audit siapa memanggil API AWS -> AWS CloudTrail'],
      ['alters an AWS Glue Data Catalog table definition and deletes a critical Glue ETL job', 'mengubah definisi tabel AWS Glue Data Catalog dan menghapus job AWS Glue ETL penting', 'CloudTrail Management Events']
    ],
    tip: {
      en: 'Who called which AWS API, when, and from what source IP -> AWS CloudTrail.',
      id: 'Siapa memanggil API AWS apa, kapan, dan dari IP mana -> AWS CloudTrail.'
    }
  },
  {
    id: 'dea-d3-19',
    domain: 3,
    task: '3.3',
    source: 'https://docs.aws.amazon.com/grafana/latest/userguide/what-is-Amazon-Managed-Service-Grafana.html',
    q: {
      en: 'An operations team monitors pipeline health across Amazon CloudWatch, Prometheus metrics on Amazon EKS, and Amazon OpenSearch Service. They need one AWS-hosted observability portal to build unified operational dashboards combining metrics and logs from all three sources with minimal server upkeep. Which service should they deploy?',
      id: 'Tim operasional memantau kesehatan pipeline lintas Amazon CloudWatch, metrik Prometheus di Amazon EKS, dan Amazon OpenSearch Service. Mereka butuh satu portal observabilitas yang dihosting AWS untuk membangun dashboard operasional terpadu yang menggabungkan metrik dan log dari ketiga sumber dengan perawatan server minimal. Layanan mana yang harus dipakai?'
    },
    options: [
      { en: 'Amazon CloudWatch Dashboards alone', id: 'Amazon CloudWatch Dashboards saja' },
      { en: 'Amazon Managed Grafana', id: 'Amazon Managed Grafana' },
      { en: 'Amazon QuickSight Enterprise Edition', id: 'Amazon QuickSight Enterprise Edition' },
      { en: 'Amazon OpenSearch Dashboards alone', id: 'Amazon OpenSearch Dashboards saja' }
    ],
    answer: 1,
    why: {
      en: 'Amazon Managed Grafana is a fully managed observability dashboarding service with built-in plugins to query and combine CloudWatch, Amazon Managed Service for Prometheus, OpenSearch Service, Athena, and Redshift in one unified portal without managing Grafana servers.',
      id: 'Amazon Managed Grafana adalah layanan dashboard observabilitas terkelola penuh dengan plugin bawaan untuk menggabungkan CloudWatch, Amazon Managed Service for Prometheus, OpenSearch Service, Athena, dan Redshift dalam satu portal tanpa merawat server Grafana.'
    },
    wrong: [
      { en: 'CloudWatch Dashboards visualize CloudWatch metrics and logs natively, but do not natively combine Prometheus PromQL and OpenSearch panels in one observability portal.', id: 'CloudWatch Dashboards hanya fokus pada metrik/log CloudWatch dan tidak menggabungkan query PromQL Prometheus dan OpenSearch secara native.' },
      { en: '', id: '' },
      { en: 'Amazon QuickSight is a business intelligence tool for analytical datasets rather than an operational observability portal for Prometheus and live log streams.', id: 'Amazon QuickSight adalah alat BI untuk dataset bisnis, bukan portal observabilitas operasional untuk Prometheus dan metrik live.' },
      { en: 'OpenSearch Dashboards visualize data indexed inside OpenSearch and do not natively unify CloudWatch and Prometheus workspaces.', id: 'OpenSearch Dashboards hanya memvisualisasikan data di OpenSearch tanpa menyatukan CloudWatch dan Prometheus.' }
    ],
    keywords: [
      ['CloudWatch, Prometheus metrics on Amazon EKS, and Amazon OpenSearch Service', 'CloudWatch, metrik Prometheus di Amazon EKS, dan Amazon OpenSearch Service', 'Dashboard observabilitas multi-sumber -> Amazon Managed Grafana'],
      ['minimal server upkeep', 'perawatan server minimal', 'Grafana terkelola penuh oleh AWS']
    ],
    tip: {
      en: 'Unified managed observability dashboards across CloudWatch + Prometheus + OpenSearch -> Amazon Managed Grafana.',
      id: 'Dashboard observabilitas terpadu lintas CloudWatch + Prometheus + OpenSearch -> Amazon Managed Grafana.'
    }
  },
  {
    id: 'dea-d3-20',
    domain: 3,
    task: '3.3',
    source: 'https://docs.aws.amazon.com/streams/latest/dev/monitoring-with-cloudwatch.html',
    q: {
      en: 'A streaming pipeline reads Amazon Kinesis Data Streams with AWS Lambda. Operations leaders want an automated alert whenever consumers fall more than 60 seconds behind live ingestion so engineers can scale capacity before records expire. Which Amazon CloudWatch metric and alarm action should the engineer configure?',
      id: 'Sebuah pipeline streaming membaca Amazon Kinesis Data Streams dengan AWS Lambda. Pimpinan operasional ingin alert otomatis setiap kali konsumer tertinggal lebih dari 60 detik di belakang ingest live agar engineer bisa menskalakan kapasitas sebelum record kedaluwarsa. Metrik Amazon CloudWatch dan aksi alarm mana yang harus dikonfigurasi engineer?'
    },
    options: [
      { en: 'Monitor IncomingBytes exceeding a static ceiling and trigger an Amazon SNS alert.', id: 'Pantau IncomingBytes melebihi batas statis lalu picu notifikasi Amazon SNS.' },
      { en: 'Monitor WriteProvisionedThroughputExceeded counts and trigger an Amazon SNS alert.', id: 'Pantau jumlah WriteProvisionedThroughputExceeded lalu picu notifikasi Amazon SNS.' },
      { en: 'Monitor PutRecord.Success percentages dropping and trigger an Amazon SNS alert.', id: 'Pantau persentase PutRecord.Success menurun lalu picu notifikasi Amazon SNS.' },
      { en: 'Monitor IteratorAge exceeding 60,000 milliseconds and trigger an Amazon SNS alert.', id: 'Pantau IteratorAge melebihi 60.000 milidetik lalu picu notifikasi Amazon SNS.' }
    ],
    answer: 3,
    why: {
      en: 'IteratorAge (GetRecords.IteratorAgeMilliseconds in Kinesis or IteratorAge on the Lambda consumer) measures the age in milliseconds of the last record read from the stream. Alerting via Amazon SNS when it exceeds 60,000 ms directly detects consumers falling more than 60 seconds behind live ingestion.',
      id: 'IteratorAge (GetRecords.IteratorAgeMilliseconds di Kinesis atau IteratorAge di konsumer Lambda) mengukur umur record terakhir yang dibaca dalam milidetik. Memicu alert SNS saat melampaui 60.000 ms langsung mendeteksi konsumer tertinggal lebih dari 60 detik.'
    },
    wrong: [
      { en: 'IncomingBytes measures producer ingress volume, not whether downstream Lambda consumers are falling behind.', id: 'IncomingBytes mengukur volume data masuk dari produser, bukan apakah konsumer Lambda tertinggal.' },
      { en: 'WriteProvisionedThroughputExceeded tracks producer write throttling, not consumer read lag.', id: 'WriteProvisionedThroughputExceeded melacak throttling tulis produser, bukan keterlambatan baca konsumer.' },
      { en: 'PutRecord.Success tracks producer API success rates and stays near 100% even when consumers lag hours behind.', id: 'PutRecord.Success melacak keberhasilan API tulis produser dan tetap 100% walau konsumer tertinggal berjam-jam.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['fall more than 60 seconds behind live ingestion', 'tertinggal lebih dari 60 detik di belakang ingest live', 'Metrik lag konsumer Kinesis/Lambda -> IteratorAge (> 60.000 ms)'],
      ['automated alert', 'alert otomatis', 'CloudWatch Alarm -> Amazon SNS']
    ],
    tip: {
      en: 'Detect Kinesis or DynamoDB Streams consumer lag -> CloudWatch Alarm on IteratorAge (in milliseconds) -> SNS.',
      id: 'Deteksi keterlambatan konsumer Kinesis atau DynamoDB Streams -> CloudWatch Alarm pada IteratorAge (ms) -> SNS.'
    }
  },
  {
    id: 'dea-d3-21',
    domain: 3,
    task: '3.3',
    source: 'https://docs.aws.amazon.com/emr/latest/ManagementGuide/emr-plan-debugging.html',
    q: {
      en: 'A transient Amazon EMR cluster runs nightly Spark ETL steps and terminates automatically when finished or upon failure. One step now fails intermittently, and because the EC2 instances terminate right away, engineers cannot inspect YARN container and stderr logs. Which EMR configuration preserves these logs reliably after termination?',
      id: 'Sebuah cluster Amazon EMR sementara (transient) menjalankan step Spark ETL malam hari dan langsung mati otomatis saat selesai atau gagal. Kini satu step gagal sesekali, dan karena instance EC2 segera dimatikan, engineer tidak bisa memeriksa log YARN container dan stderr. Konfigurasi EMR mana yang menyimpan log ini secara andal setelah cluster mati?'
    },
    options: [
      { en: 'Configure an EMR Amazon S3 Log URI and persistent Application UIs to view archived logs.', id: 'Pasang EMR Amazon S3 Log URI dan persistent Application UI untuk melihat log arsip.' },
      { en: 'Disable auto-termination on every nightly EMR cluster so failed EC2 nodes remain running indefinitely.', id: 'Matikan auto-termination di setiap cluster EMR malam agar node EC2 gagal tetap menyala terus.' },
      { en: 'Enable EBS volume termination protection on core nodes and attach them manually to debug instances.', id: 'Aktifkan proteksi terminasi volume EBS pada core nodes lalu pasang manual ke instance debug.' },
      { en: 'Enable AWS CloudTrail Data Events on the EMR primary node to capture YARN container stderr output.', id: 'Aktifkan AWS CloudTrail Data Events pada primary node EMR untuk merekam output stderr YARN.' }
    ],
    answer: 0,
    why: {
      en: 'Setting an S3 Log URI on Amazon EMR pushes step, controller, stderr/stdout, and YARN container logs to Amazon S3 every 5 minutes, and EMR persistent Application UIs (Spark History Server) let engineers browse job stages and logs even after the transient cluster has terminated.',
      id: 'Memasang S3 Log URI pada Amazon EMR mengirim log step, controller, stderr/stdout, dan container YARN ke Amazon S3 setiap 5 menit, dan EMR persistent Application UI (Spark History Server) memudahkan inspeksi stage serta log walau cluster sementara sudah mati.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'Leaving failed transient clusters running indefinitely incurs continuous EC2 and EMR hourly charges and defeats transient automation.', id: 'Membiarkan cluster sementara yang gagal menyala terus memboroskan biaya EC2 dan EMR per jam.' },
      { en: 'Detaching and mounting EBS volumes manually from terminated nodes is slow, error-prone, and misses YARN aggregation across task nodes.', id: 'Memasang ulang volume EBS secara manual lambat, rumit, dan melewatkan agregasi log YARN lintas node.' },
      { en: 'CloudTrail Data Events record S3/Lambda API calls, not YARN container stdout/stderr application logs.', id: 'CloudTrail Data Events mencatat panggilan API S3/Lambda, bukan log stdout/stderr container YARN.' }
    ],
    keywords: [
      ['EC2 instances terminate right away, engineers cannot inspect YARN container', 'instance EC2 segera dimatikan, engineer tidak bisa memeriksa log YARN container', 'Simpan log cluster EMR transient -> EMR S3 Log URI'],
      ['preserves these logs reliably after termination', 'menyimpan log ini secara andal setelah cluster mati', 'S3 Log URI + persistent Application UI / Spark History Server']
    ],
    tip: {
      en: 'Preserve transient EMR step and YARN logs after termination -> configure EMR S3 Log URI + persistent Application UI.',
      id: 'Simpan log step dan YARN cluster EMR sementara setelah mati -> pasang EMR S3 Log URI + persistent Application UI.'
    }
  },
  {
    id: 'dea-d3-22',
    domain: 3,
    task: '3.3',
    source: 'https://docs.aws.amazon.com/athena/latest/ug/performance-tuning.html',
    q: {
      en: 'An engineering team keeps 5 years of archived application and ETL audit logs as compressed, partitioned Parquet files in Amazon S3 totaling 12 TB. Auditors run ad-hoc SQL queries over those historical logs once a month and want the LOWEST cost without keeping any cluster running 24/7. Which service fits BEST?',
      id: 'Tim engineering menyimpan 5 tahun log audit aplikasi dan ETL sebagai file Parquet terkompresi dan terpartisi di Amazon S3 sebesar 12 TB. Auditor menjalankan query SQL ad-hoc atas log historis tersebut sebulan sekali dengan biaya TERENDAH tanpa menyalakan cluster 24/7. Layanan mana yang PALING pas?'
    },
    options: [
      { en: 'Amazon OpenSearch Service provisioned domain with dedicated data nodes', id: 'Domain provisioned Amazon OpenSearch Service dengan data node khusus' },
      { en: 'Amazon Redshift Provisioned RA3 cluster running continuously', id: 'Cluster Amazon Redshift Provisioned RA3 yang berjalan terus-menerus' },
      { en: 'Amazon Athena querying the S3 audit log files directly', id: 'Amazon Athena yang men-query file log audit S3 secara langsung' },
      { en: 'Amazon EMR on EC2 long-running Spark SQL cluster', id: 'Cluster Spark SQL jangka panjang Amazon EMR on EC2' }
    ],
    answer: 2,
    why: {
      en: 'Amazon Athena is completely serverless with zero idle cluster fees, which suits infrequent monthly SQL audits over 12 TB of compressed, partitioned Parquet logs in Amazon S3 where you pay only for bytes scanned.',
      id: 'Amazon Athena sepenuhnya serverless tanpa biaya cluster menganggur, sangat ideal untuk audit SQL bulanan yang jarang atas 12 TB log Parquet terkompresi dan terpartisi di Amazon S3 karena hanya membayar byte yang dipindai.'
    },
    wrong: [
      { en: 'Running dedicated OpenSearch data nodes 24/7 for 12 TB just for once-a-month SQL audits is costly and violates the no-24/7-cluster requirement.', id: 'Menyalakan data node OpenSearch 24/7 untuk 12 TB hanya demi audit SQL sebulan sekali mahal dan melanggar syarat tanpa cluster 24/7.' },
      { en: 'A continuous Provisioned Redshift RA3 cluster bills hourly 24/7 even though auditors query only once a month.', id: 'Cluster Redshift Provisioned RA3 menagih biaya per jam 24/7 padahal auditor hanya men-query sebulan sekali.' },
      { en: '', id: '' },
      { en: 'A long-running EMR on EC2 cluster incurs ongoing node charges and cluster management overhead.', id: 'Cluster EMR on EC2 jangka panjang menimbulkan biaya node terus-menerus serta beban manajemen cluster.' }
    ],
    keywords: [
      ['compressed, partitioned Parquet files in Amazon S3', 'file Parquet terkompresi dan terpartisi di Amazon S3', 'Query SQL langsung ke S3 -> Amazon Athena'],
      ['once a month and want the LOWEST cost without keeping any cluster running 24/7', 'sebulan sekali dengan biaya TERENDAH tanpa menyalakan cluster 24/7', 'Athena serverless: bayar per TB yang dipindai']
    ],
    tip: {
      en: 'Infrequent SQL audit queries over archived S3 logs at lowest cost -> Amazon Athena.',
      id: 'Query SQL audit sesekali atas log arsip di S3 paling hemat -> Amazon Athena.'
    }
  },
  {
    id: 'dea-d3-23',
    domain: 3,
    task: '3.3',
    source: 'https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/SubscriptionFilters.html',
    q: {
      en: 'A compliance team requires all ETL application logs written to Amazon CloudWatch Logs to be streamed continuously and archived in a centralized Amazon S3 audit bucket in near real time for 7-year retention, with minimal custom code. Which AWS integration achieves this?',
      id: 'Tim kepatuhan mewajibkan semua log aplikasi ETL yang ditulis ke Amazon CloudWatch Logs dialirkan kontinu dan diarsipkan di bucket audit Amazon S3 terpusat secara near real-time untuk retensi 7 tahun, dengan kode kustom minimal. Integrasi AWS mana yang mencapai ini?'
    },
    options: [
      { en: 'Schedule CreateExportTask batch jobs via EventBridge every 12 hours to copy logs to S3.', id: 'Jadwalkan batch job CreateExportTask lewat EventBridge tiap 12 jam untuk menyalin log ke S3.' },
      { en: 'Attach a CloudWatch Logs Subscription Filter to Amazon Data Firehose delivering to S3.', id: 'Pasang CloudWatch Logs Subscription Filter ke Amazon Data Firehose yang mengirim ke S3.' },
      { en: 'Configure CloudWatch Logs Metric Filters to publish raw log JSON lines directly into S3.', id: 'Konfigurasikan CloudWatch Logs Metric Filters untuk menulis baris JSON log langsung ke S3.' },
      { en: 'Run an AWS Glue crawler hourly over CloudWatch Log Groups to write Parquet files to S3.', id: 'Jalankan AWS Glue crawler tiap jam pada CloudWatch Log Groups untuk menulis Parquet ke S3.' }
    ],
    answer: 1,
    why: {
      en: 'A CloudWatch Logs Subscription Filter streams incoming log events in near real time directly to an Amazon Data Firehose delivery stream, which buffers, compresses, and archives them into the centralized Amazon S3 audit bucket with zero custom code.',
      id: 'CloudWatch Logs Subscription Filter mengalirkan event log masuk secara near real-time langsung ke delivery stream Amazon Data Firehose, yang otomatis melakukan buffer, kompresi, dan pengarsipan ke bucket audit Amazon S3 terpusat tanpa kode kustom.'
    },
    wrong: [
      { en: 'CreateExportTask is a batch export operation that runs hours behind and does not meet the continuous near real-time streaming requirement.', id: 'CreateExportTask adalah ekspor batch dengan jeda berjam-jam sehingga tidak memenuhi syarat aliran kontinu near real-time.' },
      { en: '', id: '' },
      { en: 'CloudWatch Logs Metric Filters turn log patterns into numeric CloudWatch metrics; they cannot stream raw log lines into S3.', id: 'Metric Filters hanya mengubah pola log menjadi metrik angka CloudWatch, bukan mengirim baris log mentah ke S3.' },
      { en: 'AWS Glue crawlers discover schemas in data stores like S3 or JDBC databases; they cannot stream CloudWatch Log Groups into S3.', id: 'AWS Glue crawler hanya mendeteksi skema data store dan tidak dapat mengalirkan CloudWatch Log Groups ke S3.' }
    ],
    keywords: [
      ['streamed continuously and archived in a centralized Amazon S3 audit bucket in near real time', 'dialirkan kontinu dan diarsipkan di bucket audit Amazon S3 terpusat secara near real-time', 'CloudWatch Logs Subscription Filter -> Amazon Data Firehose -> S3'],
      ['minimal custom code', 'kode kustom minimal', 'Integrasi native Subscription Filter + Firehose']
    ],
    tip: {
      en: 'Continuous near real-time archiving of CloudWatch Logs to S3 with zero custom code -> Subscription Filter -> Data Firehose.',
      id: 'Arsip kontinu near real-time CloudWatch Logs ke S3 tanpa kode -> Subscription Filter -> Data Firehose.'
    }
  },
  {
    id: 'dea-d3-24',
    domain: 3,
    task: '3.4',
    source: 'https://docs.aws.amazon.com/glue/latest/dg/glue-data-quality.html',
    q: {
      en: 'An AWS Glue Spark pipeline transforms daily financial transactions from Amazon S3 before writing a curated Parquet table. The engineer must validate inline during the job that transaction_id is unique, amount is positive, and customer_id has zero nulls, stopping the pipeline or quarantining failing rows automatically. Which AWS feature is built for this?',
      id: 'Sebuah pipeline AWS Glue Spark mengolah transaksi keuangan harian dari Amazon S3 sebelum menulis tabel Parquet olahan. Engineer harus memvalidasi inline saat job berjalan bahwa transaction_id unik, amount positif, dan customer_id tanpa null, lalu menghentikan pipeline atau mengkarantina baris gagal secara otomatis. Fitur AWS mana yang dibuat untuk ini?'
    },
    options: [
      { en: 'AWS Glue Schema Registry enforcing Avro field types during job execution', id: 'AWS Glue Schema Registry yang menegakkan tipe field Avro saat job berjalan' },
      { en: 'AWS Glue Job Bookmarks tracking previously validated S3 partition files', id: 'AWS Glue Job Bookmarks yang melacak file partisi S3 yang sudah tervalidasi' },
      { en: 'AWS Glue Crawlers configured with schema change logging on the output prefix', id: 'AWS Glue Crawlers dengan pencatatan perubahan skema pada prefix output' },
      { en: 'AWS Glue Data Quality evaluating DQDL rules inside the ETL job', id: 'AWS Glue Data Quality yang mengevaluasi aturan DQDL di dalam job ETL' }
    ],
    answer: 3,
    why: {
      en: 'AWS Glue Data Quality evaluates declarative DQDL rules (such as IsUnique, IsComplete, ColumnValues, and RowCount) inline during Glue ETL jobs or on Glue Data Catalog tables, automatically failing jobs or splitting invalid records to a quarantine S3 location.',
      id: 'AWS Glue Data Quality mengevaluasi aturan deklaratif DQDL (seperti IsUnique, IsComplete, ColumnValues, dan RowCount) secara inline di dalam job Glue ETL atau tabel Glue Data Catalog, otomatis menggagalkan job atau memisahkan baris rusak ke lokasi karantina S3.'
    },
    wrong: [
      { en: 'Glue Schema Registry validates streaming schema structure compatibility, not row-level business rules like uniqueness or positive amounts in Glue Spark ETL.', id: 'Glue Schema Registry memvalidasi kompatibilitas struktur skema streaming, bukan aturan bisnis seperti keunikan baris atau nilai positif.' },
      { en: 'Glue Job Bookmarks track which S3 files have already been read; they do not evaluate null, range, or uniqueness quality checks.', id: 'Glue Job Bookmarks hanya melacak file S3 yang sudah dibaca, tidak mengevaluasi aturan null, rentang nilai, atau keunikan.' },
      { en: 'Glue Crawlers infer table schemas from file structures and cannot enforce inline row-level validation or quarantine bad rows.', id: 'Glue Crawlers hanya menebak skema dari struktur file dan tidak bisa menjalankan validasi baris inline atau karantina.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['validate inline during the job', 'memvalidasi inline saat job berjalan', 'Validasi kualitas data inline di Glue -> AWS Glue Data Quality (DQDL)'],
      ['transaction_id is unique, amount is positive, and customer_id has zero nulls', 'transaction_id unik, amount positif, dan customer_id tanpa null', 'Aturan DQDL: IsUnique, ColumnValues, IsComplete']
    ],
    tip: {
      en: 'Inline data quality checks (uniqueness, nulls, value ranges) and bad-row quarantine in Glue -> AWS Glue Data Quality (DQDL).',
      id: 'Validasi kualitas data inline (unik, null, rentang nilai) dan karantina baris rusak di Glue -> AWS Glue Data Quality.'
    }
  },
  {
    id: 'dea-d3-25',
    domain: 3,
    task: '3.4',
    source: 'https://docs.aws.amazon.com/databrew/latest/dg/what-is.html',
    q: {
      en: 'Before designing any ETL scripts, a data analyst wants to examine an unfamiliar 50 GB CSV dataset in Amazon S3, generate a visual summary of missing percentages, value distributions, duplicate counts, correlations, and potential PII, and attach reusable consistency checks without writing code. Which AWS capability should they use?',
      id: 'Sebelum merancang skrip ETL apa pun, seorang analis data ingin memeriksa dataset CSV 50 GB yang belum dikenal di Amazon S3, membuat ringkasan visual persentase nilai hilang, distribusi nilai, jumlah duplikat, korelasi, dan potensi PII, serta memasang pemeriksaan konsistensi reusable tanpa menulis kode. Kemampuan AWS mana yang harus dipakai?'
    },
    options: [
      { en: 'AWS Glue DataBrew Data Profile jobs and Data Quality Rulesets', id: 'AWS Glue DataBrew Data Profile jobs dan Data Quality Rulesets' },
      { en: 'Amazon Macie sensitive data discovery jobs over the S3 bucket', id: 'Job penemuan data sensitif Amazon Macie pada bucket S3' },
      { en: 'AWS Glue Crawlers with custom CSV classifiers on the S3 prefix', id: 'AWS Glue Crawlers dengan custom CSV classifier pada prefix S3' },
      { en: 'Amazon Athena DESCRIBE TABLE and SHOW TBLPROPERTIES queries', id: 'Query Amazon Athena DESCRIBE TABLE dan SHOW TBLPROPERTIES' }
    ],
    answer: 0,
    why: {
      en: 'AWS Glue DataBrew Data Profile jobs visually profile S3 datasets without code and report completeness, duplicates, distributions, correlations, and PII statistics, while DataBrew Data Quality Rulesets attach reusable consistency validations and publish results to EventBridge.',
      id: 'AWS Glue DataBrew Data Profile jobs memprofilkan dataset S3 secara visual tanpa kode (melaporkan kelengkapan, duplikat, distribusi, korelasi, dan statistik PII), sedangkan DataBrew Data Quality Rulesets memasang validasi konsistensi reusable yang mengirim hasil ke EventBridge.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'Amazon Macie detects PII and sensitive data in S3, but it does not produce visual column distributions, correlations, duplicates, or no-code quality rulesets.', id: 'Amazon Macie mendeteksi PII di S3, tetapi tidak membuat profil visual distribusi kolom, korelasi, duplikat, atau ruleset kualitas.' },
      { en: 'Glue Crawlers infer column names and data types only; they do not profile duplicate rates, correlations, or missing-value distributions.', id: 'Glue Crawlers hanya menebak nama dan tipe kolom, tidak memprofilkan tingkat duplikat, korelasi, atau distribusi nilai hilang.' },
      { en: 'Athena DESCRIBE TABLE inspects table schema metadata only and provides no visual statistics or automated quality rulesets.', id: 'Athena DESCRIBE TABLE hanya menampilkan metadata skema tabel tanpa statistik visual atau ruleset kualitas otomatis.' }
    ],
    keywords: [
      ['visual summary of missing percentages, value distributions, duplicate counts, correlations', 'ringkasan visual persentase nilai hilang, distribusi nilai, jumlah duplikat, korelasi', 'Profil data visual no-code -> AWS Glue DataBrew Data Profile job'],
      ['attach reusable consistency checks without writing code', 'memasang pemeriksaan konsistensi reusable tanpa menulis kode', 'DataBrew Data Quality Rulesets']
    ],
    tip: {
      en: 'No-code visual data profiling (nulls, duplicates, correlations, PII) + quality rulesets -> AWS Glue DataBrew.',
      id: 'Profil data visual tanpa kode (null, duplikat, korelasi, PII) + ruleset kualitas -> AWS Glue DataBrew.'
    }
  },
  {
    id: 'dea-d3-26',
    domain: 3,
    task: '3.4',
    source: 'https://docs.aws.amazon.com/wellarchitected/latest/analytics-lens/analytics-lens.html',
    q: {
      en: 'A banking dataset holds 100 million transactions, where only 0.4% are labeled fraudulent and 5% originate from a newly launched country. A data engineer needs a 1% sample for fast quality checks while guaranteeing that rare fraud rows and the small new country appear in their exact original proportions. Which sampling technique should be used?',
      id: 'Sebuah dataset perbankan berisi 100 juta transaksi, di mana hanya 0,4% berlabel fraud dan 5% berasal dari negara baru. Data engineer butuh sampel 1% untuk cek kualitas cepat sambil menjamin baris fraud langka dan negara kecil tersebut muncul dengan proporsi asli yang persis. Teknik sampling mana yang harus dipakai?'
    },
    options: [
      { en: 'Convenience sampling taking the earliest 1% of transaction records', id: 'Convenience sampling mengambil 1% catatan transaksi paling awal' },
      { en: 'Cluster sampling selecting one random country and keeping all its rows', id: 'Cluster sampling memilih satu negara acak dan mengambil semua barisnya' },
      { en: 'Stratified sampling drawing 1% proportionally from each fraud-country subgroup', id: 'Stratified sampling mengambil 1% secara proporsional dari tiap sub-kelompok fraud-negara' },
      { en: 'Systematic sampling picking every hundredth row ordered by customer name', id: 'Systematic sampling memilih tiap baris ke-100 yang diurutkan menurut nama pelanggan' }
    ],
    answer: 2,
    why: {
      en: 'Stratified sampling divides the dataset into mutually exclusive subgroups (strata) based on fraud label and country, then draws 1% proportionally from every stratum, so that rare 0.4% fraud cases and the 5% new country preserve their exact population proportions.',
      id: 'Stratified sampling membagi dataset menjadi sub-kelompok (strata) berdasarkan label fraud dan negara lalu mengambil 1% secara proporsional dari tiap stratum, sehingga kasus fraud langka 0,4% dan negara baru 5% dijamin terwakili sesuai proporsi aslinya.'
    },
    wrong: [
      { en: 'Convenience sampling introduces strong chronological bias and could omit the newly launched country completely.', id: 'Convenience sampling menimbulkan bias urutan waktu berat dan bisa melewatkan negara baru sama sekali.' },
      { en: 'Cluster sampling selects whole discrete groups and drops other countries, failing to represent all subgroups proportionally.', id: 'Cluster sampling memilih kelompok utuh dan membuang negara lain sehingga tidak mewakili semua sub-kelompok secara proporsional.' },
      { en: '', id: '' },
      { en: 'Systematic sampling does not guarantee exact proportional representation across rare 0.4% strata.', id: 'Systematic sampling tidak menjamin keterwakilan proporsional yang persis untuk kelas langka 0,4%.' }
    ],
    keywords: [
      ['rare fraud rows and the small new country appear in their exact original proportions', 'baris fraud langka dan negara kecil tersebut muncul dengan proporsi asli yang persis', 'Jaga proporsi kelas minoritas -> Stratified sampling'],
      ['only 0.4% are labeled fraudulent', 'hanya 0,4% berlabel fraud', 'Dataset imbalanced -> bagi ke strata lalu sample proporsional']
    ],
    tip: {
      en: 'Preserve exact minority class or subgroup proportions when sampling -> Stratified sampling.',
      id: 'Jaga proporsi kelas minoritas atau sub-kelompok secara persis saat sampling -> Stratified sampling.'
    }
  },
  {
    id: 'dea-d3-27',
    domain: 3,
    task: '3.4',
    source: 'https://docs.aws.amazon.com/wellarchitected/latest/analytics-lens/analytics-lens.html',
    q: {
      en: 'A live clickstream flows continuously through Amazon Kinesis Data Streams with an unknown total daily volume. A data quality monitor must maintain a uniformly random sample of exactly 10,000 events in memory at any moment in a single pass without knowing the stream length beforehand. Which sampling technique solves this?',
      id: 'Sebuah clickstream live mengalir terus melalui Amazon Kinesis Data Streams dengan total volume harian yang tidak diketahui. Monitor kualitas data harus menjaga sampel acak seragam sebanyak tepat 10.000 event di memori kapan saja dalam satu kali lewat tanpa mengetahui panjang stream sebelumnya. Teknik sampling mana yang menyelesaikan ini?'
    },
    options: [
      { en: 'Simple random batch sampling requiring total row count upfront', id: 'Simple random batch sampling yang membutuhkan jumlah baris total di muka' },
      { en: 'Reservoir sampling keeping a fixed-size uniform subset in one pass', id: 'Reservoir sampling yang menjaga subset seragam berukuran tetap dalam satu lewat' },
      { en: 'Cluster sampling choosing discrete time windows across the stream', id: 'Cluster sampling yang memilih jendela waktu terpisah sepanjang stream' },
      { en: 'Stratified sampling pre-allocating quotas across known categories', id: 'Stratified sampling yang mengalokasikan kuota awal lintas kategori diketahui' }
    ],
    answer: 1,
    why: {
      en: 'Reservoir sampling is a classic single-pass streaming algorithm designed specifically to maintain a fixed-size (k = 10,000) uniformly random sample in memory over an unbounded data stream whose total length is unknown in advance.',
      id: 'Reservoir sampling adalah algoritma streaming satu kali lewat yang dirancang khusus untuk menjaga sampel acak seragam berukuran tetap (k = 10.000) di memori atas aliran data tak terbatas yang total panjangnya belum diketahui di muka.'
    },
    wrong: [
      { en: 'Standard batch random sampling requires knowing total dataset length N ahead of time and cannot run single-pass over an unbounded stream.', id: 'Batch random sampling standar butuh mengetahui panjang total dataset N di muka dan tidak cocok untuk aliran tak terbatas satu kali lewat.' },
      { en: '', id: '' },
      { en: 'Cluster sampling picks entire groups or windows rather than giving every individual event an equal probability across the live stream.', id: 'Cluster sampling memilih seluruh jendela waktu utuh, bukan memberi peluang seragam bagi setiap event individual.' },
      { en: 'Stratified sampling requires predefined stratum proportions and does not solve fixed-size single-pass sampling over unknown stream lengths.', id: 'Stratified sampling membutuhkan proporsi strata yang diketahui lebih dulu dan tidak menyelesaikan sampling ukuran tetap atas panjang stream tak diketahui.' }
    ],
    keywords: [
      ['unknown total daily volume', 'total volume harian yang tidak diketahui', 'Stream tak terbatas panjang tak diketahui -> Reservoir sampling'],
      ['uniformly random sample of exactly 10,000 events in memory at any moment in a single pass', 'sampel acak seragam sebanyak tepat 10.000 event di memori kapan saja dalam satu kali lewat', 'Algoritma Reservoir sampling (ukuran k tetap)']
    ],
    tip: {
      en: 'Fixed-size k uniform random sample in a single pass over an unknown-length stream -> Reservoir sampling.',
      id: 'Sampel acak seragam berukuran tetap k dalam satu kali lewat dari stream tak diketahui panjangnya -> Reservoir sampling.'
    }
  },
  {
    id: 'dea-d3-28',
    domain: 3,
    task: '3.4',
    source: 'https://docs.aws.amazon.com/emr/latest/ReleaseGuide/emr-spark-performance.html',
    q: {
      en: 'In an AWS Glue Spark join between a 2 TB orders table and a 100 GB merchants table on merchant_id, 199 of 200 Spark tasks finish in 30 seconds while 1 straggler task runs 45 minutes and fails with OutOfMemory. Analysis reveals 35% of orders share one default merchant_id value. How should the engineer fix this skew?',
      id: 'Pada join AWS Glue Spark antara tabel orders 2 TB dan tabel merchants 100 GB pada kolom merchant_id, 199 dari 200 task Spark selesai dalam 30 detik sementara 1 task tertinggal berjalan 45 menit lalu gagal OutOfMemory. Analisis menunjukkan 35% pesanan memakai satu nilai merchant_id default. Bagaimana engineer mengatasi skew ini?'
    },
    options: [
      { en: 'Lower spark.sql.shuffle.partitions to 1 so all keys execute inside a single task.', id: 'Turunkan spark.sql.shuffle.partitions menjadi 1 agar semua key berjalan dalam satu task.' },
      { en: 'Increase only the Spark driver memory while keeping the default shuffle join unchanged.', id: 'Naikkan hanya memori driver Spark sambil mempertahankan shuffle join default tanpa perubahan.' },
      { en: 'Disable Spark Adaptive Query Execution and force a standard sort-merge join across executors.', id: 'Matikan Spark Adaptive Query Execution lalu paksa sort-merge join standar lintas executor.' },
      { en: 'Enable Spark Adaptive Query Execution skew join optimization and apply key salting.', id: 'Aktifkan optimasi skew join Spark Adaptive Query Execution dan terapkan key salting.' }
    ],
    answer: 3,
    why: {
      en: 'Having 35% of rows share one merchant_id creates severe Spark data skew where one executor handles a massive partition and runs out of memory. Enabling Spark Adaptive Query Execution (AQE) skew join optimization (which dynamically splits skewed shuffle partitions) and/or salting the hot key spreads the load evenly across executors.',
      id: 'Adanya 35% baris dengan satu nilai merchant_id memicu Spark data skew berat di mana satu executor menanggung partisi raksasa hingga OutOfMemory. Mengaktifkan optimasi skew join di Spark AQE (memecah partisi shuffle timpang otomatis) dan/atau key salting pada merchant_id menyebarkan beban merata ke banyak executor.'
    },
    wrong: [
      { en: 'Setting shuffle partitions to 1 forces all 2 TB onto a single executor, making OutOfMemory even worse.', id: 'Mengatur shuffle partitions menjadi 1 memaksa seluruh 2 TB ke satu executor sehingga OutOfMemory makin parah.' },
      { en: 'The straggler failure happens on an executor processing the hot join key; raising driver memory does not fix executor OOM.', id: 'Kegagalan terjadi pada executor yang memproses hot key; menaikkan memori driver saja tidak menyelesaikan OOM executor.' },
      { en: 'Disabling AQE turns off Spark’s automatic skewed partition splitting and leaves the 35% hot key stuck in one sort-merge task.', id: 'Mematikan AQE menghilangkan pemecahan partisi skew otomatis Spark sehingga hot key 35% tetap macet di satu task.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['199 of 200 Spark tasks finish in 30 seconds while 1 straggler task runs 45 minutes', '199 dari 200 task Spark selesai dalam 30 detik sementara 1 task tertinggal berjalan 45 menit', 'Gejala klasik Spark data skew -> AQE skew join + key salting'],
      ['35% of orders share one default merchant_id value', '35% pesanan memakai satu nilai merchant_id default', 'Sebarkan hot key ke banyak executor dengan salting + AQE']
    ],
    tip: {
      en: 'Spark 1 straggler task / executor OOM from hot join key (Data Skew) -> Spark AQE skew join optimization + key salting.',
      id: '1 task Spark tertinggal/OOM akibat hot join key (Data Skew) -> Spark AQE skew join optimization + key salting.'
    }
  },
  {
    id: 'dea-d3-29',
    domain: 3,
    task: '3.4',
    source: 'https://docs.aws.amazon.com/redshift/latest/dg/r_SVV_TABLE_INFO.html',
    q: {
      en: 'An Amazon Redshift cluster shows 95% disk utilization on compute slice 3 while the other 15 slices sit below 20%, causing queries to fail with disk-full errors. Inspecting SVV_TABLE_INFO reveals a massive events table uses DISTSTYLE KEY on a boolean column is_active where 90% of rows are true. How should the engineer eliminate this storage skew?',
      id: 'Sebuah cluster Amazon Redshift menunjukkan pemakaian disk 95% pada compute slice 3 sementara 15 slice lainnya di bawah 20%, menyebabkan query gagal karena disk penuh. Pemeriksaan SVV_TABLE_INFO menunjukkan tabel besar events memakai DISTSTYLE KEY pada kolom boolean is_active yang 90% nilainya true. Bagaimana engineer menghilangkan storage skew ini?'
    },
    options: [
      { en: 'Rebuild the table with a high-cardinality DISTKEY or switch to DISTSTYLE EVEN or AUTO.', id: 'Bangun ulang tabel memakai DISTKEY berkardinalitas tinggi atau ubah ke DISTSTYLE EVEN atau AUTO.' },
      { en: 'Change the events table to DISTSTYLE ALL so Redshift copies all rows to every node.', id: 'Ubah tabel events ke DISTSTYLE ALL agar Redshift menyalin seluruh baris ke semua node.' },
      { en: 'Add an INTERLEAVED sort key on is_active while keeping the existing DISTKEY unchanged.', id: 'Tambahkan INTERLEAVED sort key pada is_active sambil mempertahankan DISTKEY yang ada.' },
      { en: 'Enable Redshift Concurrency Scaling to rebalance disk blocks across the 16 compute slices.', id: 'Aktifkan Redshift Concurrency Scaling untuk menyeimbangkan blok disk lintas 16 compute slice.' }
    ],
    answer: 0,
    why: {
      en: 'Using a low-cardinality boolean column as a Redshift DISTKEY hashes 90% of rows onto a single compute slice, creating severe storage and compute skew. Rebuilding the table with a high-cardinality, evenly distributed DISTKEY (such as event_id or user_id) or DISTSTYLE EVEN/AUTO balances rows uniformly across all 16 slices.',
      id: 'Memakai kolom boolean berkardinalitas rendah sebagai DISTKEY Redshift memusatkan 90% baris ke satu compute slice saja sehingga memicu storage dan compute skew berat. Membangun ulang tabel dengan DISTKEY berkardinalitas tinggi (seperti event_id atau user_id) atau DISTSTYLE EVEN/AUTO meratakan baris di seluruh 16 slice.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'DISTSTYLE ALL is intended only for small lookup tables; replicating a massive events table to every node exhausts disk space across the entire cluster.', id: 'DISTSTYLE ALL hanya untuk tabel referensi kecil; menyalin tabel events raksasa ke semua node justru memenuhi disk seluruh cluster.' },
      { en: 'Sort keys determine block ordering within a slice; they do not change which slice stores each row.', id: 'Sort key hanya mengatur urutan blok di dalam slice, tidak mengubah distribusi baris antar slice.' },
      { en: 'Concurrency Scaling spins up transient read clusters for query bursts and does not rebalance table storage skew on primary slices.', id: 'Concurrency Scaling hanya menambah cluster baca sementara, tidak meratakan skew penyimpanan tabel di slice utama.' }
    ],
    keywords: [
      ['95% disk utilization on compute slice 3 while the other 15 slices sit below 20%', 'pemakaian disk 95% pada compute slice 3 sementara 15 slice lainnya di bawah 20%', 'Redshift slice skew -> perbaiki DISTKEY / DISTSTYLE'],
      ['DISTSTYLE KEY on a boolean column is_active', 'DISTSTYLE KEY pada kolom boolean is_active', 'Ganti ke DISTKEY kardinalitas tinggi atau DISTSTYLE EVEN/AUTO']
    ],
    tip: {
      en: 'Redshift uneven slice disk usage (SVV_TABLE_INFO skew) -> replace low-cardinality DISTKEY with high-cardinality DISTKEY or EVEN/AUTO.',
      id: 'Disk slice Redshift timpang (skew di SVV_TABLE_INFO) -> ganti DISTKEY kardinalitas rendah ke DISTKEY merata atau EVEN/AUTO.'
    }
  },
  {
    id: 'dea-d3-30',
    domain: 3,
    task: '3.4',
    source: 'https://docs.aws.amazon.com/glue/latest/dg/glue-data-quality.html',
    q: {
      en: 'A financial pipeline replicates orders from Amazon RDS to Amazon S3 and loads aggregated totals into Amazon Redshift. After an upstream network blip, finance stakeholders suspect missing rows between RDS and Redshift. Which automated operational check BEST verifies end-to-end data consistency after every batch run?',
      id: 'Sebuah pipeline keuangan mereplikasi pesanan dari Amazon RDS ke Amazon S3 lalu memuat total teragregasi ke Amazon Redshift. Setelah gangguan jaringan hulu, pemangku kepentingan keuangan curiga ada baris hilang antara RDS dan Redshift. Pemeriksaan operasional otomatis mana yang PALING baik memverifikasi konsistensi data end-to-end setelah setiap batch selesai?'
    },
    options: [
      { en: 'Monitor Amazon S3 PutObject 200 status counts in CloudWatch after the extract finishes.', id: 'Pantau jumlah status 200 Amazon S3 PutObject di CloudWatch setelah ekstraksi selesai.' },
      { en: 'Run Amazon Redshift ANALYZE after every COPY load to refresh table optimizer statistics.', id: 'Jalankan Amazon Redshift ANALYZE setelah setiap COPY load untuk menyegarkan statistik optimizer.' },
      { en: 'Run post-load reconciliation checking row counts, nulls, and SUM amounts, alerting via SNS.', id: 'Jalankan rekonsiliasi pasca-muat mengecek jumlah baris, null, dan SUM nominal, lalu alert via SNS.' },
      { en: 'Enable Amazon RDS Enhanced Monitoring to inspect OS CPU and network metrics during batch runs.', id: 'Aktifkan Amazon RDS Enhanced Monitoring untuk melihat metrik CPU dan jaringan OS selama batch.' }
    ],
    answer: 2,
    why: {
      en: 'Automated post-load reconciliation (orchestrated via Step Functions, AWS Glue Data Quality, or Redshift Federated Queries) compares row counts, null counts, and aggregate financial control totals (SUM of amounts) between source RDS and target Redshift, alerting via Amazon SNS immediately whenever a mismatch appears.',
      id: 'Rekonsiliasi otomatis pasca-muat (lewat Step Functions, AWS Glue Data Quality, atau Redshift Federated Queries) membandingkan jumlah baris, jumlah null, dan total kontrol finansial (SUM nominal) antara sumber RDS dan target Redshift, lalu langsung mengirim alert Amazon SNS saat ada selisih.'
    },
    wrong: [
      { en: 'S3 PutObject 200 counts confirm files were uploaded, not that every RDS row arrived accurately in Redshift with matching financial sums.', id: 'Status 200 S3 PutObject hanya memastikan file terunggah, bukan bahwa semua baris RDS masuk lengkap ke Redshift dengan total nominal cocok.' },
      { en: 'Redshift ANALYZE refreshes planner statistics on whatever rows exist in Redshift; it never compares them against source RDS totals.', id: 'Redshift ANALYZE hanya memperbarui statistik planner atas baris yang ada di Redshift tanpa membandingkannya dengan sumber RDS.' },
      { en: '', id: '' },
      { en: 'RDS Enhanced Monitoring reports host OS metrics rather than validating row-count or financial-sum parity between RDS and Redshift.', id: 'RDS Enhanced Monitoring hanya melaporkan metrik OS host, bukan memvalidasi kesamaan jumlah baris atau total nominal antara RDS dan Redshift.' }
    ],
    keywords: [
      ['suspect missing rows between RDS and Redshift', 'curiga ada baris hilang antara RDS dan Redshift', 'Rekonsiliasi sumber vs target pasca-muat'],
      ['verifies end-to-end data consistency after every batch run', 'memverifikasi konsistensi data end-to-end setelah setiap batch selesai', 'Bandingkan row count, null & SUM kontrol -> alert SNS']
    ],
    tip: {
      en: 'Verify cross-system pipeline completeness -> automated post-load reconciliation of row counts + control totals (SUM/checksum) -> SNS.',
      id: 'Verifikasi kelengkapan data lintas sistem -> rekonsiliasi otomatis jumlah baris + total kontrol (SUM/checksum) -> alert SNS.'
    }
  },
  // ===================== DOMAIN 4: Data Security and Governance =====================
  {
    id: 'dea-d4-01',
    domain: 4,
    task: '4.1',
    source: 'https://docs.aws.amazon.com/AmazonS3/latest/userguide/access-points.html',
    q: {
      en: 'Twenty analytics teams read and write separate prefixes inside one shared Amazon S3 data lake bucket. The single S3 bucket policy is approaching its 20 KB limit and has become difficult to audit and restrict per VPC. Which Amazon S3 feature simplifies per-team policies cleanly?',
      id: 'Dua puluh tim analitik membaca dan menulis prefix terpisah di dalam satu bucket data lake Amazon S3 bersama. Satu S3 bucket policy tunggal hampir menyentuh batas 20 KB serta sulit diaudit dan dibatasi per VPC. Fitur Amazon S3 mana yang menyederhanakan kebijakan per tim secara rapi?'
    },
    options: [
      { en: 'Amazon S3 Bucket ACLs with per-prefix grants', id: 'Amazon S3 Bucket ACLs dengan grant per prefix' },
      { en: 'Amazon S3 Object Lock with per-team retention', id: 'Amazon S3 Object Lock dengan retensi per tim' },
      { en: 'Amazon S3 Inventory with per-prefix reports', id: 'Amazon S3 Inventory dengan laporan per prefix' },
      { en: 'Amazon S3 Access Points with dedicated IAM rules', id: 'Amazon S3 Access Points dengan aturan IAM khusus' }
    ],
    answer: 3,
    why: {
      en: 'Amazon S3 Access Points create dedicated named endpoints on top of a shared data lake bucket, each with its own access policy and optional VPC origin restriction, avoiding monolithic 20 KB bucket policies.',
      id: 'Amazon S3 Access Points membuat endpoint bernama khusus di atas satu bucket data lake bersama, masing-masing dengan kebijakan akses sendiri dan pembatasan asal VPC opsional sehingga tidak menumpuk di satu bucket policy 20 KB.'
    },
    wrong: [
      { en: 'S3 ACLs are legacy coarse-grained controls (disabled on modern buckets by default) and cannot enforce VPC origin restrictions or rich per-prefix IAM policies.', id: 'S3 ACL adalah kontrol kasar lama (default mati di bucket modern) dan tidak bisa menegakkan pembatasan asal VPC atau policy IAM per prefix.' },
      { en: 'S3 Object Lock enforces immutable WORM retention against deletion, not per-team access policies or VPC scoping.', id: 'S3 Object Lock menegakkan retensi WORM terhadap penghapusan, bukan kebijakan akses per tim atau pembatasan VPC.' },
      { en: 'S3 Inventory generates scheduled lists of objects and metadata; it does not enforce access policies per team or VPC.', id: 'S3 Inventory hanya membuat daftar objek terjadwal, bukan menegakkan kebijakan akses per tim atau VPC.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['single S3 bucket policy is approaching its 20 KB limit', 'Satu S3 bucket policy tunggal hampir menyentuh batas 20 KB', 'Pecah kebijakan bucket S3 besar -> Amazon S3 Access Points'],
      ['restrict per VPC', 'dibatasi per VPC', 'Tiap S3 Access Point punya policy akses & batas VPC sendiri']
    ],
    tip: {
      en: 'Many teams sharing one S3 data lake bucket hitting the 20 KB policy limit -> Amazon S3 Access Points.',
      id: 'Banyak tim berbagi satu bucket S3 menyentuh batas policy 20 KB -> Amazon S3 Access Points.'
    }
  },
  {
    id: 'dea-d4-02',
    domain: 4,
    task: '4.1',
    source: 'https://docs.aws.amazon.com/secretsmanager/latest/userguide/rotating-secrets.html',
    q: {
      en: 'A security audit finds database credentials passed as plaintext parameters to AWS Glue jobs connecting to an Amazon Aurora PostgreSQL cluster. Security requires centralized encrypted credential storage with built-in automatic password rotation every 30 days and zero manual intervention. Which AWS service meets both requirements?',
      id: 'Audit keamanan menemukan kredensial database dikirim sebagai parameter plaintext ke job AWS Glue yang terhubung ke cluster Amazon Aurora PostgreSQL. Tim keamanan mewajibkan penyimpanan kredensial terenkripsi terpusat dengan rotasi password otomatis bawaan setiap 30 hari tanpa campur tangan manual. Layanan AWS mana yang memenuhi kedua syarat?'
    },
    options: [
      { en: 'AWS Secrets Manager with 30-day rotation referenced by Glue', id: 'AWS Secrets Manager dengan rotasi 30 hari direferensikan Glue' },
      { en: 'AWS Systems Manager Parameter Store SecureString parameters read by Glue', id: 'Parameter SecureString AWS Systems Manager Parameter Store yang dibaca Glue' },
      { en: 'AWS KMS automatic key rotation applied to an encrypted credentials file in S3', id: 'Rotasi kunci otomatis AWS KMS pada file kredensial terenkripsi di S3' },
      { en: 'IAM database authentication tokens stored as static Glue job parameters', id: 'Token autentikasi database IAM yang disimpan sebagai parameter statis job Glue' }
    ],
    answer: 0,
    why: {
      en: 'AWS Secrets Manager encrypts database credentials with AWS KMS, integrates directly with AWS Glue Connections, and provides built-in automatic rotation for Amazon Aurora, RDS, Redshift, and DocumentDB (via managed rotation or Lambda-based rotation using single-user or alternating-users strategies).',
      id: 'AWS Secrets Manager mengenkripsi kredensial database dengan AWS KMS, terintegrasi langsung ke AWS Glue Connections, serta menyediakan rotasi otomatis bawaan untuk Aurora, RDS, Redshift, dan DocumentDB (melalui managed rotation atau rotasi berbasis Lambda dengan strategi single-user maupun alternating-users).'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'SSM Parameter Store encrypts SecureString values with KMS, but it has no built-in automatic database password rotation.', id: 'SSM Parameter Store memang mengenkripsi SecureString dengan KMS, tetapi tidak memiliki rotasi password database otomatis bawaan.' },
      { en: 'KMS key rotation rotates the cryptographic key material, not the PostgreSQL database password stored inside an S3 file.', id: 'Rotasi kunci KMS hanya memutar materi kunci enkripsi, tidak mengubah password database PostgreSQL di dalam file S3.' },
      { en: 'IAM database authentication tokens expire after 15 minutes and cannot be stored as static job parameters.', id: 'Token autentikasi database IAM kedaluwarsa dalam 15 menit sehingga tidak bisa disimpan sebagai parameter statis.' }
    ],
    keywords: [
      ['built-in automatic password rotation every 30 days', 'rotasi password otomatis bawaan setiap 30 hari', 'Rotasi kredensial DB otomatis -> AWS Secrets Manager'],
      ['Amazon Aurora PostgreSQL cluster', 'cluster Amazon Aurora PostgreSQL', 'Integrasi Secrets Manager + AWS Glue Connection']
    ],
    tip: {
      en: 'Encrypted DB credentials + built-in automatic rotation -> AWS Secrets Manager. Static encrypted config -> SSM Parameter Store SecureString.',
      id: 'Kredensial DB terenkripsi + rotasi otomatis bawaan -> AWS Secrets Manager. Config terenkripsi statis -> SSM Parameter Store SecureString.'
    }
  },
  {
    id: 'dea-d4-03',
    domain: 4,
    task: '4.1',
    source: 'https://docs.aws.amazon.com/sagemaker-unified-studio/latest/userguide/projects.html',
    q: {
      en: 'A financial enterprise uses Amazon SageMaker Unified Studio across Finance, Marketing, and Risk departments. Governance leads want to structure departmental policies, metadata ownership, and team workspaces hierarchically so each department manages its own analytics and AI teams cleanly. Which Unified Studio hierarchy should they configure?',
      id: 'Sebuah perusahaan keuangan memakai Amazon SageMaker Unified Studio lintas departemen Finance, Marketing, dan Risk. Tim tata kelola ingin menyusun kebijakan departemen, kepemilikan metadata, dan ruang kerja tim secara hierarkis agar tiap departemen mengelola tim analitik dan AI-nya dengan rapi. Hierarki Unified Studio mana yang harus mereka konfigurasi?'
    },
    options: [
      { en: 'Separate AWS Regions per department linked through Amazon Redshift Data Sharing', id: 'AWS Region terpisah per departemen yang ditautkan lewat Amazon Redshift Data Sharing' },
      { en: 'One Domain subdivided into departmental Domain Units containing team Projects', id: 'Satu Domain yang dibagi menjadi Domain Units departemen berisi Projects tiap tim' },
      { en: 'Separate AWS Lake Formation catalogs per user without departmental hierarchy', id: 'Katalog AWS Lake Formation terpisah per pengguna tanpa hierarki departemen' },
      { en: 'Individual Amazon Athena Workgroups per department with shared IAM roles', id: 'Amazon Athena Workgroups terpisah per departemen dengan IAM role bersama' }
    ],
    answer: 1,
    why: {
      en: 'Amazon SageMaker Unified Studio organizes governance hierarchically through a top-level Domain, departmental Domain Units (carrying scoped governance policies and owners), and Projects (collaborative workspaces with members, tool blueprints, and governed data assets).',
      id: 'Amazon SageMaker Unified Studio menata tata kelola secara hierarkis lewat Domain di tingkat puncak, Domain Units untuk pengelompokan departemen beserta kebijakan/pemiliknya, dan Projects sebagai ruang kerja kolaborasi tim dengan anggota, blueprint, dan aset data.'
    },
    wrong: [
      { en: 'Splitting departments across AWS Regions adds cross-Region transfer fees and does not model SageMaker Unified Studio governance hierarchy.', id: 'Memisahkan departemen per AWS Region menambah biaya transfer lintas Region dan bukan hierarki tata kelola SageMaker Unified Studio.' },
      { en: '', id: '' },
      { en: 'Per-user Lake Formation catalogs lack SageMaker Unified Studio’s hierarchical Domain Units and collaborative team Projects.', id: 'Katalog Lake Formation per pengguna tidak menyediakan Domain Units hierarkis maupun Projects kolaboratif di SageMaker Unified Studio.' },
      { en: 'Athena Workgroups isolate SQL query execution and cost caps; they do not organize departmental policies, catalogs, and AI workspaces.', id: 'Athena Workgroups hanya memisahkan eksekusi dan batas biaya SQL, bukan menyusun kebijakan departemen, katalog, dan ruang kerja AI.' }
    ],
    keywords: [
      ['Amazon SageMaker Unified Studio', 'Amazon SageMaker Unified Studio', 'Hierarki tata kelola Unified Studio -> Domain -> Domain Units -> Projects'],
      ['structure departmental policies, metadata ownership, and team workspaces hierarchically', 'menyusun kebijakan departemen, kepemilikan metadata, dan ruang kerja tim secara hierarkis', 'Domain Units untuk departemen, Projects untuk tim']
    ],
    tip: {
      en: 'SageMaker Unified Studio hierarchy: Domain (org) -> Domain Units (departments/policies) -> Projects (team workspaces).',
      id: 'Hierarki SageMaker Unified Studio: Domain (organisasi) -> Domain Units (departemen/kebijakan) -> Projects (ruang kerja tim).'
    }
  },
  {
    id: 'dea-d4-04',
    domain: 4,
    task: '4.1',
    source: 'https://docs.aws.amazon.com/vpc/latest/privatelink/what-is-privatelink.html',
    q: {
      en: 'A healthcare company runs ETL pipelines inside isolated VPC subnets with no internet gateway. The jobs must read credentials from AWS Secrets Manager and emit metrics to Amazon CloudWatch strictly over the AWS private network while limiting which AWS accounts and resources are reachable through the network boundary. What should the engineer configure?',
      id: 'Sebuah perusahaan kesehatan menjalankan pipeline ETL di dalam subnet VPC terisolasi tanpa internet gateway. Job harus membaca kredensial dari AWS Secrets Manager dan mengirim metrik ke Amazon CloudWatch ketat lewat jaringan privat AWS sambil membatasi akun dan resource AWS mana yang dapat dijangkau melalui batas jaringan. Apa yang harus dikonfigurasi engineer?'
    },
    options: [
      { en: 'Route isolated subnet egress through a NAT Gateway and Internet Gateway with strict security groups.', id: 'Arahkan trafik keluar subnet terisolasi lewat NAT Gateway dan Internet Gateway dengan security group ketat.' },
      { en: 'Attach Gateway VPC Endpoints for Secrets Manager and CloudWatch with custom endpoint policies.', id: 'Pasang Gateway VPC Endpoints untuk Secrets Manager dan CloudWatch dengan endpoint policy kustom.' },
      { en: 'Create PrivateLink Interface Endpoints for both services with endpoint policies.', id: 'Buat Interface Endpoints PrivateLink untuk kedua layanan dengan endpoint policy.' },
      { en: 'Configure VPC Peering from the isolated VPC directly to the Secrets Manager service CIDR block.', id: 'Konfigurasikan VPC Peering dari VPC terisolasi langsung ke blok CIDR layanan Secrets Manager.' }
    ],
    answer: 2,
    why: {
      en: 'Interface VPC Endpoints powered by AWS PrivateLink connect VPC workloads privately to AWS Secrets Manager, Amazon CloudWatch, AWS Glue, and Kinesis over the AWS backbone without an internet gateway, and VPC Endpoint Policies control exactly which principals and resources can be accessed.',
      id: 'Interface VPC Endpoints berbasis AWS PrivateLink menghubungkan workload VPC secara privat ke AWS Secrets Manager, Amazon CloudWatch, AWS Glue, dan Kinesis lewat backbone AWS tanpa internet gateway, sementara VPC Endpoint Policies membatasi principal dan resource mana saja yang diizinkan.'
    },
    wrong: [
      { en: 'Routing through a NAT Gateway and Internet Gateway traverses public internet endpoints, violating the no-internet-gateway private-network constraint.', id: 'Mengarahkan trafik lewat NAT Gateway dan Internet Gateway keluar melalui jalur internet, melanggar syarat tanpa internet gateway.' },
      { en: 'Gateway VPC Endpoints exist only for Amazon S3 and Amazon DynamoDB, not AWS Secrets Manager or Amazon CloudWatch.', id: 'Gateway VPC Endpoint hanya tersedia untuk Amazon S3 dan Amazon DynamoDB, bukan Secrets Manager atau CloudWatch.' },
      { en: '', id: '' },
      { en: 'VPC Peering connects two VPCs; you cannot peer a VPC directly to managed AWS regional API endpoints like Secrets Manager.', id: 'VPC Peering menghubungkan dua VPC dan tidak bisa digunakan untuk langsung terhubung ke API layanan regional AWS.' }
    ],
    keywords: [
      ['isolated VPC subnets with no internet gateway', 'subnet VPC terisolasi tanpa internet gateway', 'Koneksi privat ke Secrets Manager & CloudWatch -> Interface VPC Endpoints (PrivateLink)'],
      ['limiting which AWS accounts and resources are reachable through the network boundary', 'membatasi akun dan resource AWS mana yang dapat dijangkau melalui batas jaringan', 'Pasang VPC Endpoint Policies']
    ],
    tip: {
      en: 'Private VPC access to S3/DynamoDB -> Gateway Endpoint. To Secrets Manager/CloudWatch/Glue/Kinesis -> Interface Endpoint (PrivateLink) + Endpoint Policy.',
      id: 'Akses VPC privat ke S3/DynamoDB -> Gateway Endpoint. Ke Secrets Manager/CloudWatch/Glue -> Interface Endpoint (PrivateLink) + Endpoint Policy.'
    }
  },
  {
    id: 'dea-d4-05',
    domain: 4,
    task: '4.1',
    source: 'https://aws.amazon.com/compliance/shared-responsibility-model/',
    q: {
      en: 'A small data team compares running self-hosted Apache Kafka on Amazon EC2 instances against using Amazon MSK Serverless. Under the AWS Shared Responsibility Model, how do operational and security duties differ between the unmanaged and managed models?',
      id: 'Sebuah tim data kecil membandingkan menjalankan Apache Kafka sendiri di instance Amazon EC2 melawan Amazon MSK Serverless. Menurut AWS Shared Responsibility Model, bagaimana perbedaan tanggung jawab operasional dan keamanan antara model unmanaged dan managed?'
    },
    options: [
      { en: 'With MSK Serverless, AWS owns IAM access policy design and data classification inside Kafka topics.', id: 'Pada MSK Serverless, AWS menanggung desain policy IAM dan klasifikasi data di dalam topik Kafka.' },
      { en: 'With Kafka on EC2, AWS automatically patches the guest Linux OS and upgrades Kafka broker packages.', id: 'Pada Kafka di EC2, AWS otomatis melakukan patching OS Linux tamu dan upgrade paket broker Kafka.' },
      { en: 'Both options leave guest OS patching, broker upgrades, and capacity scaling entirely to the customer.', id: 'Kedua opsi menyerahkan patching OS tamu, upgrade broker, dan scaling kapasitas sepenuhnya ke pelanggan.' },
      { en: 'MSK Serverless shifts OS and broker patching to AWS, while customers own IAM and data.', id: 'MSK Serverless memindahkan patching OS dan broker ke AWS, sementara pelanggan urus IAM dan data.' }
    ],
    answer: 3,
    why: {
      en: 'Moving from unmanaged EC2 to managed Amazon MSK Serverless shifts guest OS patching, Kafka broker upgrades, high availability, and scaling to AWS. In both models, however, the customer always remains responsible for IAM/ACL authorization, encryption settings, and topic data security.',
      id: 'Beralih dari EC2 unmanaged ke Amazon MSK Serverless terkelola memindahkan patching OS tamu, upgrade broker Kafka, high availability, dan scaling ke AWS. Namun di kedua model, pelanggan selalu bertanggung jawab atas otorisasi IAM/ACL, enkripsi, dan keamanan isi data topik.'
    },
    wrong: [
      { en: 'Even on managed services, the customer always owns IAM/ACL permissions and data classification. AWS never manages customer data governance.', id: 'Bahkan di layanan terkelola, pelanggan selalu bertanggung jawab atas izin IAM/ACL dan klasifikasi datanya sendiri.' },
      { en: 'On Amazon EC2, guest OS patching and installed Kafka broker software are strictly the customer’s responsibility.', id: 'Di Amazon EC2, patching OS tamu dan pemeliharaan software broker Kafka sepenuhnya menjadi tanggung jawab pelanggan.' },
      { en: 'Managed services like MSK Serverless specifically shift OS patching, broker upgrades, and scaling off the customer onto AWS.', id: 'Layanan terkelola seperti MSK Serverless justru mengambil alih patching OS, upgrade broker, dan scaling dari pelanggan ke AWS.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['self-hosted Apache Kafka on Amazon EC2 instances against using Amazon MSK Serverless', 'menjalankan Apache Kafka sendiri di instance Amazon EC2 melawan Amazon MSK Serverless', 'Managed -> AWS urus OS/broker patching & scaling; Unmanaged -> pelanggan urus sendiri'],
      ['AWS Shared Responsibility Model', 'AWS Shared Responsibility Model', 'Pelanggan selalu bertanggung jawab atas IAM & data']
    ],
    tip: {
      en: 'Managed service -> AWS handles OS/engine patching & scaling. Unmanaged EC2 -> customer handles OS/engine. Customer ALWAYS owns IAM & data.',
      id: 'Managed service -> AWS urus patching OS/engine & scaling. Unmanaged EC2 -> pelanggan urus sendiri. Pelanggan SELALU urus IAM & data.'
    }
  },
  {
    id: 'dea-d4-06',
    domain: 4,
    task: '4.2',
    source: 'https://docs.aws.amazon.com/lake-formation/latest/dg/data-filtering.html',
    q: {
      en: 'An Amazon S3 data lake is queried by Amazon Athena, Amazon Redshift Spectrum, and Amazon EMR. Governance requires hiding the ssn column from marketing analysts, limiting regional managers to rows for their own region, and sharing selected tables with a partner AWS account from one control plane. Which AWS service meets these requirements?',
      id: 'Sebuah data lake Amazon S3 di-query oleh Amazon Athena, Amazon Redshift Spectrum, dan Amazon EMR. Tata kelola mewajibkan penyembunyian kolom ssn dari analis marketing, membatasi manajer regional pada baris wilayahnya sendiri, serta berbagi tabel terpilih ke akun AWS mitra dari satu control plane. Layanan AWS mana yang memenuhi syarat ini?'
    },
    options: [
      { en: 'AWS Lake Formation data filters with cross-account grants', id: 'Filter data AWS Lake Formation dengan grant lintas akun' },
      { en: 'Amazon S3 Access Points with prefix policies per team', id: 'Amazon S3 Access Points dengan policy prefix per tim' },
      { en: 'Amazon Redshift Dynamic Data Masking attached to database roles', id: 'Amazon Redshift Dynamic Data Masking yang dipasang pada role database' },
      { en: 'AWS Glue Data Catalog cross-account resource policies per role', id: 'Resource policy lintas akun AWS Glue Data Catalog per role' }
    ],
    answer: 0,
    why: {
      en: 'AWS Lake Formation provides a single centralized governance plane enforcing column-level, row-level, and cell-level data filters consistently across Athena, Redshift Spectrum, EMR, and AWS Glue, plus seamless cross-account table sharing via AWS RAM.',
      id: 'AWS Lake Formation menyediakan satu control plane tata kelola terpusat yang menegakkan filter level kolom, baris, dan sel secara konsisten lintas Athena, Redshift Spectrum, EMR, dan AWS Glue, serta berbagi tabel lintas akun lewat AWS RAM.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'S3 Access Points restrict access at the bucket or object-prefix level; they cannot hide individual columns or filter specific rows inside Parquet files.', id: 'S3 Access Points hanya membatasi level bucket atau prefix objek, tidak bisa menyembunyikan kolom tertentu atau memfilter baris dalam Parquet.' },
      { en: 'Redshift Dynamic Data Masking applies inside Amazon Redshift only and does not govern Amazon Athena or Amazon EMR queries against S3.', id: 'Redshift Dynamic Data Masking hanya berlaku di dalam Amazon Redshift, tidak mengatur query Amazon Athena atau EMR di S3.' },
      { en: 'Glue Data Catalog resource policies control database/table metadata access but cannot enforce row-level or cell-level filters on S3 data.', id: 'Resource policy Glue Data Catalog hanya mengatur akses metadata tabel/database, tidak bisa memfilter baris atau sel data S3.' }
    ],
    keywords: [
      ['hiding the ssn column from marketing analysts, limiting regional managers to rows', 'penyembunyian kolom ssn dari analis marketing, membatasi manajer regional pada baris', 'Izin granular kolom, baris & sel di data lake S3 -> AWS Lake Formation'],
      ['Athena, Amazon Redshift Spectrum, and Amazon EMR', 'Athena, Amazon Redshift Spectrum, dan Amazon EMR', 'Satu control plane lintas engine + berbagi lintas akun -> Lake Formation']
    ],
    tip: {
      en: 'Centralized column/row/cell permissions across Athena, Redshift Spectrum, EMR & Glue (+ cross-account) -> AWS Lake Formation.',
      id: 'Izin terpusat level kolom/baris/sel lintas Athena, Spectrum, EMR & Glue (+ lintas akun) -> AWS Lake Formation.'
    }
  },
  {
    id: 'dea-d4-07',
    domain: 4,
    task: '4.2',
    source: 'https://docs.aws.amazon.com/lake-formation/latest/dg/tag-based-access-control.html',
    q: {
      en: 'An organization running AWS Lake Formation now manages 4,000 tables across 50 analyst teams. Issuing individual named-resource grants per table is hitting scaling limits and creating bottlenecks whenever a new table is onboarded. How should the data engineer redesign Lake Formation permissions?',
      id: 'Sebuah organisasi yang memakai AWS Lake Formation kini mengelola 4.000 tabel lintas 50 tim analis. Memberikan grant named-resource satu per satu per tabel menyentuh batas skala dan menghambat operasional setiap kali tabel baru masuk. Bagaimana data engineer merancang ulang izin Lake Formation?'
    },
    options: [
      { en: 'Disable Lake Formation fine-grained controls and grant IAM s3:GetObject per team.', id: 'Matikan kontrol granular Lake Formation lalu berikan IAM s3:GetObject per tim.' },
      { en: 'Adopt Lake Formation Tag-Based Access Control (LF-TBAC) using LF-Tags.', id: 'Terapkan Lake Formation Tag-Based Access Control (LF-TBAC) memakai LF-Tags.' },
      { en: 'Create a separate AWS Glue Data Catalog database per analyst to isolate named grants.', id: 'Buat database AWS Glue Data Catalog terpisah untuk setiap analis guna memisahkan named grant.' },
      { en: 'Move all 4,000 tables into Amazon Redshift Serverless to avoid Lake Formation grants.', id: 'Pindahkan seluruh 4.000 tabel ke Amazon Redshift Serverless agar tidak memakai grant Lake Formation.' }
    ],
    answer: 1,
    why: {
      en: 'AWS Lake Formation Tag-Based Access Control (LF-TBAC) lets administrators attach LF-Tags (such as domain=finance or sensitivity=internal) to databases, tables, and columns and grant permissions to LF-Tag expressions once. This scales to thousands of tables with zero grant edits as new tables inherit tags.',
      id: 'AWS Lake Formation Tag-Based Access Control (LF-TBAC) memungkinkan admin memasang LF-Tags (seperti domain=finance atau sensitivity=internal) pada database, tabel, dan kolom lalu memberi izin ke ekspresi LF-Tag sekali saja, sehingga tabel baru otomatis mewarisi izin saat diberi tag.'
    },
    wrong: [
      { en: 'Falling back to coarse IAM s3:GetObject permissions removes Lake Formation’s column/row governance and weakens least privilege.', id: 'Kembali ke izin IAM s3:GetObject menghilangkan tata kelola kolom/baris Lake Formation dan melemahkan least privilege.' },
      { en: '', id: '' },
      { en: 'Creating separate catalog databases per analyst multiplies named-resource grant overhead instead of solving the scaling bottleneck.', id: 'Membuat database katalog per analis justru memperbanyak grant named-resource dan memperburuk bottleneck skala.' },
      { en: 'Migrating 4,000 data lake tables into Redshift incurs heavy storage/migration cost and does not fix Lake Formation’s S3 authorization design.', id: 'Memindahkan 4.000 tabel data lake ke Redshift sangat mahal dan bukan solusi desain otorisasi Lake Formation di S3.' }
    ],
    keywords: [
      ['4,000 tables across 50 analyst teams', '4.000 tabel lintas 50 tim analis', 'Skala ribuan tabel di Lake Formation -> LF-TBAC (LF-Tags)'],
      ['hitting scaling limits and creating bottlenecks whenever a new table is onboarded', 'menyentuh batas skala dan menghambat operasional setiap kali tabel baru masuk', 'Izin otomatis ikut LF-Tags yang dipasang di tabel baru']
    ],
    tip: {
      en: 'Scale AWS Lake Formation permissions across thousands of tables -> LF-TBAC using LF-Tags.',
      id: 'Skalakan izin AWS Lake Formation lintas ribuan tabel -> LF-TBAC memakai LF-Tags.'
    }
  },
  {
    id: 'dea-d4-08',
    domain: 4,
    task: '4.2',
    source: 'https://docs.aws.amazon.com/redshift/latest/dg/r_CREATE_ROLE.html',
    q: {
      en: 'A warehouse administrator manages 150 analysts in Amazon Redshift across Finance, Sales, and Operations. Instead of running individual GRANT statements for each user whenever a new table appears or an employee switches departments, how should the admin structure database authorization inside Redshift?',
      id: 'Seorang admin warehouse mengelola 150 analis di Amazon Redshift lintas Finance, Sales, dan Operations. Alih-alih menjalankan perintah GRANT satu per satu untuk tiap pengguna setiap ada tabel baru atau karyawan pindah departemen, bagaimana admin harus menyusun otorisasi database di dalam Redshift?'
    },
    options: [
      { en: 'Grant SELECT privileges to the built-in PUBLIC group on every analytical schema.', id: 'Berikan izin SELECT ke grup bawaan PUBLIC pada setiap skema analitik.' },
      { en: 'Create separate Amazon Redshift Serverless workgroups for each individual analyst.', id: 'Buat workgroup Amazon Redshift Serverless terpisah untuk masing-masing analis.' },
      { en: 'Use Redshift Role-Based Access Control by granting privileges to roles assigned to users.', id: 'Gunakan Redshift Role-Based Access Control dengan memberi izin ke role yang dipasang ke user.' },
      { en: 'Attach custom Amazon S3 bucket policies to enforce SQL table permissions inside Redshift.', id: 'Pasang S3 bucket policy kustom untuk menegakkan izin tabel SQL di dalam Redshift.' }
    ],
    answer: 2,
    why: {
      en: 'Amazon Redshift Role-Based Access Control (RBAC) lets admins create job-function database roles (such as finance_reader or sales_analyst), grant schema and table privileges to roles (or groups), and assign or revoke roles on users cleanly whenever people join or change teams.',
      id: 'Amazon Redshift Role-Based Access Control (RBAC) memungkinkan admin membuat database role sesuai peran kerja (seperti finance_reader atau sales_analyst), memberi GRANT izin skema/tabel ke role tersebut, lalu cukup mengganti penetapan role saat karyawan masuk atau pindah departemen.'
    },
    wrong: [
      { en: 'Granting SELECT to PUBLIC exposes Finance, Sales, and Operations tables to every database user, breaking departmental isolation.', id: 'Memberi izin SELECT ke PUBLIC membuka semua tabel lintas departemen kepada setiap pengguna database.' },
      { en: 'Provisioning 150 separate workgroups adds massive operational and cost overhead without solving SQL privilege management.', id: 'Membuat 150 workgroup terpisah sangat mahal dan rumit tanpa menyelesaikan manajemen hak akses SQL.' },
      { en: '', id: '' },
      { en: 'S3 bucket policies govern S3 object access and do not control internal SQL table grants inside Amazon Redshift.', id: 'S3 bucket policy hanya mengatur akses objek S3, bukan izin tabel SQL lokal di dalam Amazon Redshift.' }
    ],
    keywords: [
      ['150 analysts in Amazon Redshift across Finance, Sales, and Operations', '150 analis di Amazon Redshift lintas Finance, Sales, dan Operations', 'Kelola hak akses SQL Redshift skala besar -> Redshift RBAC'],
      ['employee switches departments', 'karyawan pindah departemen', 'GRANT ke database roles lalu assign role ke user']
    ],
    tip: {
      en: 'Manage Amazon Redshift database permissions cleanly across teams -> Redshift RBAC (GRANT to roles).',
      id: 'Kelola izin database Amazon Redshift rapi lintas tim -> Redshift RBAC (GRANT ke roles).'
    }
  },
  {
    id: 'dea-d4-09',
    domain: 4,
    task: '4.2',
    source: 'https://docs.aws.amazon.com/IAM/latest/UserGuide/introduction_attribute-based-access-control.html',
    q: {
      en: 'An engineering group frequently launches new analytics initiatives. Every AWS Glue job and Amazon S3 prefix carries a project tag, and each engineer’s IAM role carries a matching principal tag. Security wants ONE reusable custom IAM policy granting access only to resources matching the engineer’s own tag without editing policies for new initiatives. Which authorization model is this?',
      id: 'Sebuah grup engineering sering meluncurkan inisiatif analitik baru. Setiap job AWS Glue dan prefix Amazon S3 diberi tag project, dan IAM role tiap engineer membawa principal tag yang cocok. Tim keamanan menginginkan SATU custom IAM policy reusable yang memberi akses hanya ke resource dengan tag cocok tanpa mengedit policy saat inisiatif baru muncul. Model otorisasi apakah ini?'
    },
    options: [
      { en: 'Role-Based Access Control (RBAC) with explicit resource ARNs listed per initiative', id: 'Role-Based Access Control (RBAC) dengan ARN resource eksplisit per inisiatif' },
      { en: 'AWS Organizations Service Control Policies listing allowed Glue job ARNs per account', id: 'AWS Organizations Service Control Policies yang mendaftar ARN job Glue per akun' },
      { en: 'VPC Endpoint Policies restricting S3 prefixes by subnet CIDR block per engineer', id: 'VPC Endpoint Policies yang membatasi prefix S3 berdasarkan blok CIDR subnet tiap engineer' },
      { en: 'Attribute-Based Access Control (ABAC) comparing aws:PrincipalTag to aws:ResourceTag', id: 'Attribute-Based Access Control (ABAC) yang membandingkan aws:PrincipalTag dan aws:ResourceTag' }
    ],
    answer: 3,
    why: {
      en: 'Attribute-Based Access Control (ABAC) in AWS IAM dynamically compares user/role attributes (aws:PrincipalTag/project) against resource attributes (aws:ResourceTag/project), letting one reusable policy scale automatically as new tagged projects are created.',
      id: 'Attribute-Based Access Control (ABAC) di AWS IAM membandingkan atribut pengguna/role (aws:PrincipalTag/project) dengan atribut resource (aws:ResourceTag/project) secara dinamis, sehingga satu policy reusable otomatis bekerja saat inisiatif bertag baru dibuat.'
    },
    wrong: [
      { en: 'Listing explicit resource ARNs in RBAC requires modifying IAM policies every time a new initiative launches, violating the no-policy-edit requirement.', id: 'Mencantumkan ARN resource eksplisit di RBAC memaksa edit IAM policy tiap ada inisiatif baru, melanggar syarat tanpa edit policy.' },
      { en: 'SCPs set maximum organization guardrails and never grant permissions on their own, nor do they replace dynamic tag-matching IAM policies.', id: 'SCP hanya menetapkan batas maksimum organisasi dan tidak pernah memberi izin sendiri.' },
      { en: 'VPC Endpoint Policies filter by network path or bucket/principal conditions rather than automatically scaling per-engineer project tags.', id: 'VPC Endpoint Policies membatasi akses di jalur jaringan, bukan menyetarakan tag proyek tiap engineer secara dinamis.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['IAM role carries a matching principal tag', 'IAM role tiap engineer membawa principal tag yang cocok', 'Cocokkan aws:PrincipalTag dengan aws:ResourceTag -> ABAC'],
      ['without editing policies for new initiatives', 'tanpa mengedit policy saat inisiatif baru muncul', 'Attribute-Based Access Control (ABAC)']
    ],
    tip: {
      en: 'Dynamic IAM scaling matching principal tags to resource tags with zero policy edits -> ABAC (aws:PrincipalTag / aws:ResourceTag).',
      id: 'Skala IAM dinamis mencocokkan tag principal & resource tanpa edit policy -> ABAC (aws:PrincipalTag / aws:ResourceTag).'
    }
  },
  {
    id: 'dea-d4-10',
    domain: 4,
    task: '4.2',
    source: 'https://docs.aws.amazon.com/systems-manager/latest/userguide/systems-manager-parameter-store.html',
    q: {
      en: 'A serverless AWS Lambda data pipeline must store 20 static configuration values, including S3 target bucket names, batch sizes, and one encrypted external partner API token that does not support automated rotation, at the LOWEST cost. Which AWS service is the MOST cost-effective choice?',
      id: 'Sebuah pipeline data serverless AWS Lambda harus menyimpan 20 nilai konfigurasi statis, termasuk nama bucket S3 target, ukuran batch, dan satu API token mitra eksternal terenkripsi yang tidak mendukung rotasi otomatis, dengan biaya TERENDAH. Layanan AWS mana yang PALING hemat biaya?'
    },
    options: [
      { en: 'AWS Systems Manager Parameter Store Standard tier using SecureString for the token', id: 'AWS Systems Manager Parameter Store tier Standard memakai SecureString untuk token' },
      { en: 'AWS Secrets Manager storing 20 individual secrets billed monthly per secret', id: 'AWS Secrets Manager yang menyimpan 20 secret terpisah dengan tarif bulanan per secret' },
      { en: 'AWS CloudHSM dedicated single-tenant cluster storing the 20 configuration strings', id: 'Cluster hardware khusus AWS CloudHSM yang menyimpan 20 string konfigurasi' },
      { en: 'Amazon DynamoDB Provisioned table encrypted with a customer managed KMS key', id: 'Tabel Amazon DynamoDB Provisioned yang dienkripsi memakai customer managed KMS key' }
    ],
    answer: 0,
    why: {
      en: 'AWS Systems Manager Parameter Store Standard tier stores up to 10,000 parameters, including AWS KMS-encrypted SecureString values for the API token, at zero monthly storage cost, making it much cheaper than Secrets Manager when built-in automated rotation is not needed.',
      id: 'AWS Systems Manager Parameter Store tier Standard menyimpan hingga 10.000 parameter (termasuk nilai SecureString terenkripsi AWS KMS untuk API token) tanpa biaya penyimpanan bulanan, jauh lebih hemat dibanding Secrets Manager ketika rotasi otomatis tidak diperlukan.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'AWS Secrets Manager charges a monthly per-secret fee for every stored secret, which is unnecessary when automated rotation is not required.', id: 'AWS Secrets Manager mengenakan tarif bulanan per secret sehingga lebih mahal ketika tidak memerlukan rotasi otomatis.' },
      { en: 'AWS CloudHSM is an expensive dedicated hardware appliance built for strict HSM compliance rather than storing 20 pipeline config values.', id: 'AWS CloudHSM adalah perangkat keras HSM khusus yang mahal, jauh berlebihan untuk 20 parameter konfigurasi.' },
      { en: 'Provisioned DynamoDB incurs ongoing RCU/WCU charges and lacks built-in hierarchical configuration parameter management.', id: 'DynamoDB Provisioned menimbulkan biaya RCU/WCU berkelanjutan dan bukan layanan manajemen parameter konfigurasi.' }
    ],
    keywords: [
      ['does not support automated rotation', 'tidak mendukung rotasi otomatis', 'Config & token terenkripsi tanpa rotasi -> SSM Parameter Store'],
      ['at the LOWEST cost', 'dengan biaya TERENDAH', 'Parameter Store Standard tier gratis biaya simpan + SecureString KMS']
    ],
    tip: {
      en: 'Auto-rotating DB secrets -> Secrets Manager. Lowest-cost encrypted static API tokens & config -> SSM Parameter Store Standard (SecureString).',
      id: 'Secret DB dengan rotasi otomatis -> Secrets Manager. Token statis & config terenkripsi termurah -> SSM Parameter Store Standard (SecureString).'
    }
  },
  {
    id: 'dea-d4-11',
    domain: 4,
    task: '4.3',
    source: 'https://docs.aws.amazon.com/redshift/latest/dg/t_ddm.html',
    q: {
      en: 'In Amazon Redshift, a customers table contains sensitive credit_card and email columns. Finance auditors must see full unmasked values, while support analysts querying the same table must automatically see obfuscated values at query time without duplicating tables or running extra ETL jobs. Which Redshift feature solves this?',
      id: 'Di Amazon Redshift, tabel customers berisi kolom sensitif credit_card dan email. Auditor keuangan harus melihat nilai asli penuh, sedangkan analis support yang men-query tabel yang sama harus otomatis melihat nilai tersamarkan saat query tanpa menggandakan tabel atau menjalankan job ETL tambahan. Fitur Redshift mana yang menyelesaikan ini?'
    },
    options: [
      { en: 'Amazon Redshift UNLOAD writing scrubbed Parquet copies into separate S3 buckets', id: 'Amazon Redshift UNLOAD yang menulis salinan Parquet tersaring ke bucket S3 terpisah' },
      { en: 'Amazon Redshift Dynamic Data Masking attaching masking policies to Redshift roles', id: 'Amazon Redshift Dynamic Data Masking yang memasang kebijakan masking ke role Redshift' },
      { en: 'Amazon Redshift Column-Level Access Control revoking SELECT on the customers table', id: 'Amazon Redshift Column-Level Access Control yang mencabut SELECT pada tabel customers' },
      { en: 'Amazon Redshift Data Sharing exposing the customers table to a second workgroup', id: 'Amazon Redshift Data Sharing yang mengekspos tabel customers ke workgroup kedua' }
    ],
    answer: 1,
    why: {
      en: 'Amazon Redshift Dynamic Data Masking (CREATE MASKING POLICY / ATTACH MASKING POLICY) dynamically masks, hashes, or partially obscures sensitive columns at query time based on the caller’s Redshift role, serving full values to auditors and masked strings to support analysts from a single table.',
      id: 'Amazon Redshift Dynamic Data Masking (CREATE MASKING POLICY / ATTACH MASKING POLICY) menyamarkan, me-hash, atau mengaburkan kolom sensitif secara dinamis saat query berdasarkan role Redshift, menyajikan nilai penuh ke auditor dan nilai tersamarkan ke analis support dari satu tabel saja.'
    },
    wrong: [
      { en: 'Unloading scrubbed copies to separate S3 buckets duplicates data and adds ETL maintenance, violating the zero-duplication requirement.', id: 'Melakukan UNLOAD salinan ke bucket S3 terpisah menggandakan data dan menambah beban ETL, melanggar syarat tanpa duplikasi.' },
      { en: '', id: '' },
      { en: 'Revoking SELECT blocks support analysts from querying those columns entirely instead of returning masked values like last-4 digits.', id: 'Mencabut izin SELECT memblokir akses kolom sepenuhnya alih-alih menampilkan nilai tersamarkan.' },
      { en: 'Redshift Data Sharing shares live read access across workgroups; by itself it does not mask sensitive column values per role.', id: 'Redshift Data Sharing hanya berbagi akses baca lintas workgroup dan tidak menyamarkan isi kolom sensitif per role.' }
    ],
    keywords: [
      ['automatically see obfuscated values at query time', 'otomatis melihat nilai tersamarkan saat query', 'Penyamaran kolom dinamis per role -> Redshift Dynamic Data Masking'],
      ['without duplicating tables', 'tanpa menggandakan tabel', 'CREATE MASKING POLICY + ATTACH ke role Redshift']
    ],
    tip: {
      en: 'Dynamically obfuscate sensitive Redshift columns per role with zero table copies -> Redshift Dynamic Data Masking.',
      id: 'Samarkan kolom sensitif Redshift secara dinamis per role tanpa salin tabel -> Redshift Dynamic Data Masking.'
    }
  },
  {
    id: 'dea-d4-12',
    domain: 4,
    task: '4.3',
    source: 'https://docs.aws.amazon.com/kms/latest/developerguide/key-policy-modifying-external-accounts.html',
    q: {
      en: 'Account A owns an Amazon S3 data lake bucket encrypted with a customer managed AWS KMS key using SSE-KMS. An AWS Glue job in Account B already has S3 bucket policy access and an IAM role allowing s3:GetObject and kms:Decrypt, yet the job fails with AccessDenied when reading encrypted objects. What is missing?',
      id: 'Akun A memiliki bucket data lake Amazon S3 yang dienkripsi memakai customer managed AWS KMS key dengan SSE-KMS. Sebuah job AWS Glue di Akun B sudah mendapat akses S3 bucket policy dan IAM role yang mengizinkan s3:GetObject dan kms:Decrypt, namun job tetap gagal AccessDenied saat membaca objek terenkripsi. Apa yang kurang?'
    },
    options: [
      { en: 'Enabling Amazon S3 Bucket Keys on the encrypted data lake bucket in Account A', id: 'Mengaktifkan Amazon S3 Bucket Keys pada bucket data lake terenkripsi di Akun A' },
      { en: 'Adding an AWS KMS Key Policy statement in Account B granting kms:Decrypt to Account A', id: 'Menambahkan pernyataan AWS KMS Key Policy di Akun B yang memberi kms:Decrypt ke Akun A' },
      { en: 'Updating the AWS KMS Key Policy in Account A to allow Account B kms:Decrypt', id: 'Memperbarui AWS KMS Key Policy di Akun A agar mengizinkan Akun B kms:Decrypt' },
      { en: 'Switching the S3 bucket default encryption from SSE-KMS to SSE-S3 inside Account B', id: 'Mengubah enkripsi default bucket S3 dari SSE-KMS ke SSE-S3 dari dalam Akun B' }
    ],
    answer: 2,
    why: {
      en: 'Cross-account AWS KMS usage requires explicit authorization on BOTH sides: the KMS Key Policy in the key-owning account (Account A) AND the IAM policy in the calling account (Account B). Updating Account A’s KMS Key Policy to allow Account B’s Glue role fixes the AccessDenied error.',
      id: 'Penggunaan AWS KMS lintas akun wajib mendapat izin eksplisit di DUA sisi: KMS Key Policy di akun pemilik kunci (Akun A) DAN IAM policy di akun pemanggil (Akun B). Memperbarui KMS Key Policy di Akun A untuk mengizinkan role Glue Akun B langsung memperbaiki error AccessDenied.'
    },
    wrong: [
      { en: 'S3 Bucket Keys reduce KMS API request costs; they do not bypass cross-account KMS Key Policy permissions.', id: 'S3 Bucket Keys hanya menghemat biaya panggilan API KMS, tidak melewati kewajiban izin di KMS Key Policy lintas akun.' },
      { en: 'The KMS key belongs to Account A, not Account B, so editing a key policy in Account B has no effect on Account A’s key.', id: 'Kunci KMS dimiliki oleh Akun A bukan Akun B, sehingga mengubah key policy di Akun B tidak berpengaruh.' },
      { en: '', id: '' },
      { en: 'Account B cannot change Account A’s bucket encryption, and changing default encryption does not re-encrypt existing SSE-KMS objects.', id: 'Akun B tidak bisa mengubah enkripsi bucket Akun A, dan mengganti enkripsi default tidak mendekripsi objek SSE-KMS yang sudah ada.' }
    ],
    keywords: [
      ['Account A owns an Amazon S3 data lake bucket encrypted with a customer managed AWS KMS key', 'Akun A memiliki bucket data lake Amazon S3 yang dienkripsi memakai customer managed AWS KMS key', 'Akses KMS lintas akun wajib izin di dua sisi'],
      ['IAM role allowing s3:GetObject and kms:Decrypt, yet the job fails with AccessDenied', 'IAM role yang mengizinkan s3:GetObject dan kms:Decrypt, namun job tetap gagal AccessDenied', 'Kurang izin di KMS Key Policy Akun A']
    ],
    tip: {
      en: 'Cross-account SSE-KMS decryption ALWAYS needs BOTH: KMS Key Policy (key owner account) + IAM Policy (caller account).',
      id: 'Dekripsi SSE-KMS lintas akun SELALU wajib keduanya: KMS Key Policy (akun pemilik kunci) + IAM Policy (akun pemanggil).'
    }
  },
  {
    id: 'dea-d4-13',
    domain: 4,
    task: '4.3',
    source: 'https://docs.aws.amazon.com/glue/latest/dg/detect-PII.html',
    q: {
      en: 'During an AWS Glue Spark ETL job that transforms customer support exports into a shared Amazon S3 analytics zone, any credit card numbers, SSNs, or phone numbers found in the data must be automatically redacted or hashed inline before writing output Parquet files. Which built-in AWS Glue feature handles this inside the ETL job?',
      id: 'Saat job AWS Glue Spark ETL mengolah ekspor customer support ke zona analitik Amazon S3 bersama, setiap nomor kartu kredit, SSN, atau nomor telepon yang ditemukan dalam data harus otomatis disensor atau di-hash langsung sebelum menulis file Parquet output. Fitur bawaan AWS Glue mana yang menangani ini di dalam job ETL?'
    },
    options: [
      { en: 'AWS Glue Job Bookmarks filtering sensitive S3 prefixes automatically', id: 'AWS Glue Job Bookmarks yang menyaring prefix S3 sensitif secara otomatis' },
      { en: 'AWS Glue Data Quality DQDL rules redacting matching column patterns', id: 'Aturan DQDL AWS Glue Data Quality yang menyensor pola kolom yang cocok' },
      { en: 'AWS Glue Schema Registry validating credit card fields in Avro schemas', id: 'AWS Glue Schema Registry yang memvalidasi kolom kartu kredit di skema Avro' },
      { en: 'AWS Glue Detect PII transform redacting or hashing sensitive entities', id: 'Transformasi AWS Glue Detect PII yang menyensor atau me-hash entitas sensitif' }
    ],
    answer: 3,
    why: {
      en: 'AWS Glue’s built-in Detect PII (DetectSensitiveData) transform identifies sensitive entities such as credit cards, SSNs, emails, and phone numbers inside Spark ETL jobs and can redact, replace, or hash them inline before writing output Parquet files.',
      id: 'Transformasi bawaan AWS Glue Detect PII (DetectSensitiveData) mengenali entitas sensitif seperti kartu kredit, SSN, email, dan nomor telepon langsung di dalam job Spark ETL serta menyensor, mengganti, atau me-hash nilainya sebelum menulis file Parquet output.'
    },
    wrong: [
      { en: 'Glue Job Bookmarks track already-processed files for incremental runs; they never inspect or redact PII contents.', id: 'Glue Job Bookmarks hanya melacak file yang sudah diproses secara inkremental, tidak mendeteksi atau menyensor PII.' },
      { en: 'Glue Data Quality evaluates pass/fail quality metrics and rules; it does not perform entity-level PII redaction or hashing.', id: 'Glue Data Quality mengevaluasi aturan lulus/gagal kualitas data, bukan melakukan penyensoran atau hashing PII level entitas.' },
      { en: 'Glue Schema Registry governs streaming schema evolution compatibility, not inline PII masking during batch Spark ETL.', id: 'Glue Schema Registry mengatur kompatibilitas evolusi skema streaming, bukan penyamaran PII inline di batch Spark ETL.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['credit card numbers, SSNs, or phone numbers found in the data must be automatically redacted or hashed', 'nomor kartu kredit, SSN, atau nomor telepon yang ditemukan dalam data harus otomatis disensor atau di-hash', 'Deteksi & masking PII inline di Glue Spark -> Detect PII transform'],
      ['inside the ETL job', 'di dalam job ETL', 'AWS Glue Detect PII (DetectSensitiveData)']
    ],
    tip: {
      en: 'Inline PII detection and redaction/hashing inside Glue Spark ETL -> AWS Glue Detect PII (DetectSensitiveData).',
      id: 'Deteksi & redaksi/hashing PII inline di dalam Glue Spark ETL -> AWS Glue Detect PII (DetectSensitiveData).'
    }
  },
  {
    id: 'dea-d4-14',
    domain: 4,
    task: '4.3',
    source: 'https://docs.aws.amazon.com/AmazonS3/latest/userguide/security-best-practices.html',
    q: {
      en: 'A compliance mandate requires all requests accessing an Amazon S3 data lake bucket to use HTTPS/TLS in transit, automatically rejecting any unencrypted HTTP request even when an IAM role otherwise grants s3:GetObject. How should the data engineer enforce this?',
      id: 'Sebuah aturan kepatuhan mewajibkan semua permintaan yang mengakses bucket data lake Amazon S3 memakai HTTPS/TLS saat transit, serta otomatis menolak permintaan HTTP tanpa enkripsi meskipun IAM role sebenarnya memberi izin s3:GetObject. Bagaimana data engineer menegakkannya?'
    },
    options: [
      { en: 'Add an S3 bucket policy Deny statement with condition aws:SecureTransport set to false.', id: 'Tambahkan pernyataan Deny pada S3 bucket policy dengan kondisi aws:SecureTransport bernilai false.' },
      { en: 'Enable default SSE-KMS encryption on the S3 bucket so plaintext HTTP calls are rejected.', id: 'Aktifkan enkripsi default SSE-KMS pada bucket S3 agar panggilan HTTP plaintext ditolak.' },
      { en: 'Enable S3 Block Public Access on the bucket to force TLS on every IAM role request.', id: 'Aktifkan S3 Block Public Access pada bucket untuk memaksa TLS pada setiap request IAM role.' },
      { en: 'Configure an AWS WAF web ACL directly on the S3 bucket to reject unencrypted HTTP.', id: 'Konfigurasikan web ACL AWS WAF langsung pada bucket S3 untuk menolak HTTP tanpa enkripsi.' }
    ],
    answer: 0,
    why: {
      en: 'An explicit Deny in the S3 bucket policy conditioned on Bool {"aws:SecureTransport": "false"} overrides any IAM Allow policy and rejects every unencrypted HTTP request while permitting HTTPS/TLS traffic.',
      id: 'Explicit Deny pada S3 bucket policy dengan kondisi Bool {"aws:SecureTransport": "false"} selalu mengalahkan IAM Allow mana pun sehingga menolak setiap request HTTP tanpa enkripsi dan hanya meloloskan trafik HTTPS/TLS.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'SSE-KMS encrypts objects at rest on S3 storage disks; it does not block unencrypted HTTP requests in transit.', id: 'SSE-KMS hanya mengenkripsi objek at rest di penyimpanan S3 dan tidak memblokir request HTTP tanpa TLS saat transit.' },
      { en: 'S3 Block Public Access prevents public bucket policies and ACLs; it does not reject HTTP requests made by authenticated IAM roles.', id: 'S3 Block Public Access mencegah akses publik, bukan menolak request HTTP dari IAM role terautentikasi.' },
      { en: 'AWS WAF attaches to CloudFront, ALB, or API Gateway, not directly to an Amazon S3 bucket.', id: 'AWS WAF dipasang ke CloudFront, ALB, atau API Gateway, tidak dapat dipasang langsung ke bucket Amazon S3.' }
    ],
    keywords: [
      ['use HTTPS/TLS in transit', 'memakai HTTPS/TLS saat transit', 'Enkripsi in-transit S3 -> bucket policy Deny aws:SecureTransport = false'],
      ['rejecting any unencrypted HTTP request even when an IAM role otherwise grants s3:GetObject', 'menolak permintaan HTTP tanpa enkripsi meskipun IAM role sebenarnya memberi izin s3:GetObject', 'Explicit Deny selalu menang atas IAM Allow']
    ],
    tip: {
      en: 'Enforce HTTPS/TLS-only in transit on S3 -> Bucket Policy Explicit Deny when aws:SecureTransport is false.',
      id: 'Paksa hanya HTTPS/TLS saat transit ke S3 -> Bucket Policy Explicit Deny saat aws:SecureTransport = false.'
    }
  },
  {
    id: 'dea-d4-15',
    domain: 4,
    task: '4.3',
    source: 'https://docs.aws.amazon.com/glue/latest/dg/encryption-security-configuration.html',
    q: {
      en: 'A defense regulation requires sensitive files created on-premises to be encrypted before leaving the client application using customer-controlled libraries, and requires AWS Glue job bookmarks, S3 outputs, and CloudWatch job logs to be encrypted at rest with AWS KMS. Which combination satisfies both mandates?',
      id: 'Sebuah regulasi pertahanan mewajibkan file sensitif dari on-premises dienkripsi sebelum meninggalkan aplikasi klien memakai library kendali pelanggan, dan mewajibkan AWS Glue job bookmarks, output S3, serta log job CloudWatch terenkripsi at rest memakai AWS KMS. Kombinasi mana yang memenuhi kedua mandat?'
    },
    options: [
      { en: 'Upload files over HTTPS with default SSE-S3 and enable KMS encryption on CloudWatch only.', id: 'Unggah file lewat HTTPS dengan SSE-S3 default lalu aktifkan enkripsi KMS pada CloudWatch saja.' },
      { en: 'Apply S3 Client-Side Encryption locally and attach an AWS Glue Security Configuration.', id: 'Terapkan S3 Client-Side Encryption secara lokal lalu pasang AWS Glue Security Configuration.' },
      { en: 'Enable SSE-KMS on the S3 landing bucket for client uploads and store bookmarks in DynamoDB.', id: 'Aktifkan SSE-KMS pada bucket landing S3 untuk unggahan klien lalu simpan bookmark di DynamoDB.' },
      { en: 'Encrypt files with TLS in transit over Direct Connect and enable S3 Versioning on outputs.', id: 'Enkripsi file dengan TLS saat transit lewat Direct Connect lalu aktifkan S3 Versioning pada output.' }
    ],
    answer: 1,
    why: {
      en: 'Client-Side Encryption (such as Amazon S3 Client-Side Encryption or AWS Encryption SDK) encrypts data before transit prior to leaving the on-premises application, and an AWS Glue Security Configuration enforces AWS KMS encryption uniformly across Glue S3 data, job bookmarks, and CloudWatch logs.',
      id: 'Client-Side Encryption (seperti S3 Client-Side Encryption atau AWS Encryption SDK) mengenkripsi data sebelum transit sebelum keluar dari aplikasi on-premises, sementara AWS Glue Security Configuration menegakkan enkripsi AWS KMS serentak pada output S3, job bookmarks, dan log CloudWatch Glue.'
    },
    wrong: [
      { en: 'HTTPS with SSE-S3 encrypts in transit and server-side at rest, failing both before-transit client-side encryption and KMS encryption for Glue bookmarks.', id: 'HTTPS dengan SSE-S3 hanya mengenkripsi saat transit dan server-side, gagal memenuhi enkripsi sebelum transit maupun enkripsi KMS untuk Glue bookmarks.' },
      { en: '', id: '' },
      { en: 'SSE-KMS encrypts on the S3 server after upload rather than before leaving the client, and Glue manages bookmarks internally via Security Configurations.', id: 'SSE-KMS mengenkripsi di sisi server S3 setelah diunggah bukan sebelum keluar dari klien, dan bookmark Glue dienkripsi lewat Security Configuration.' },
      { en: 'TLS over Direct Connect protects data in transit, not before transit, and S3 Versioning does not encrypt Glue bookmarks or CloudWatch logs.', id: 'TLS lewat Direct Connect melindungi saat transit bukan sebelum transit, dan S3 Versioning tidak mengenkripsi bookmark maupun log CloudWatch.' }
    ],
    keywords: [
      ['encrypted before leaving the client application', 'dienkripsi sebelum meninggalkan aplikasi klien', 'Enkripsi before transit -> Client-Side Encryption'],
      ['AWS Glue job bookmarks, S3 outputs, and CloudWatch job logs to be encrypted at rest', 'AWS Glue job bookmarks, output S3, serta log job CloudWatch terenkripsi at rest', 'AWS Glue Security Configuration (KMS)']
    ],
    tip: {
      en: 'Encrypt BEFORE transit -> Client-Side Encryption. Encrypt Glue S3 outputs + bookmarks + CloudWatch logs -> Glue Security Configuration.',
      id: 'Enkripsi SEBELUM transit -> Client-Side Encryption. Enkripsi output + bookmark + log Glue -> Glue Security Configuration.'
    }
  },
  {
    id: 'dea-d4-16',
    domain: 4,
    task: '4.4',
    source: 'https://docs.aws.amazon.com/awscloudtrail/latest/userguide/creating-trail-organization.html',
    q: {
      en: 'Security auditors need to run ad-hoc SQL queries over 3 years of centralized AWS CloudTrail API audit logs across every account in an AWS Organization while paying only for storage and scanned queries with minimal server management. Which architecture should a data engineer deploy for a new organization?',
      id: 'Auditor keamanan perlu menjalankan query SQL ad-hoc atas 3 tahun log audit API AWS CloudTrail terpusat dari seluruh akun dalam AWS Organization sambil hanya membayar biaya penyimpanan dan query yang dipindai dengan manajemen server minimal. Arsitektur mana yang harus dipasang data engineer untuk organisasi baru?'
    },
    options: [
      { en: 'Create per-account CloudWatch Log Groups and export logs manually every quarter to EC2.', id: 'Buat CloudWatch Log Groups per akun lalu ekspor log secara manual tiap kuartal ke EC2.' },
      { en: 'Stream CloudTrail events into a 24/7 Amazon OpenSearch provisioned cluster in every account.', id: 'Alirkan event CloudTrail ke cluster provisioned Amazon OpenSearch 24/7 di setiap akun.' },
      { en: 'Configure a CloudTrail organization trail to S3 and query logs with Athena.', id: 'Pasang organization trail CloudTrail ke S3 lalu query log memakai Athena.' },
      { en: 'Use AWS Config snapshots alone to inspect historical IAM API calls across every account.', id: 'Gunakan snapshot AWS Config saja untuk memeriksa riwayat panggilan API IAM lintas akun.' }
    ],
    answer: 2,
    why: {
      en: 'An AWS CloudTrail organization trail automatically aggregates API logs from all member accounts into one central Amazon S3 bucket (with S3 Lifecycle/Object Lock for 3-year retention), and Amazon Athena queries them serverlessly with SQL at pay-per-scan cost. Note: although the exam guide mentions AWS CloudTrail Lake in skill 4.4.3 as a managed SQL audit store, CloudTrail Lake is closed to new customers, so new deployments should use an organization trail in S3 with Athena.',
      id: 'AWS CloudTrail organization trail otomatis mengumpulkan log API dari semua akun anggota ke satu bucket Amazon S3 terpusat (dengan S3 Lifecycle/Object Lock untuk retensi 3 tahun), lalu Amazon Athena men-query-nya secara serverless dengan SQL bayar-per-scan. Catatan: meski panduan ujian menyebut AWS CloudTrail Lake di skill 4.4.3, CloudTrail Lake sudah ditutup bagi pelanggan baru sehingga implementasi baru memakai organization trail ke S3 dengan Athena.'
    },
    wrong: [
      { en: 'Manual quarterly exports to EC2 add server maintenance, break automation, and do not provide centralized serverless SQL queries.', id: 'Ekspor manual tiap kuartal ke EC2 menambah pengelolaan server, tidak otomatis, dan bukan query SQL serverless terpusat.' },
      { en: 'Running 24/7 provisioned OpenSearch clusters in every account is expensive and fails to centralize audit logs at pay-per-scan cost.', id: 'Menyalakan cluster OpenSearch provisioned 24/7 di tiap akun sangat mahal dan tidak memusatkan log dengan biaya bayar-per-scan.' },
      { en: '', id: '' },
      { en: 'AWS Config records resource configuration history rather than complete CloudTrail API call audit trails.', id: 'AWS Config merekam riwayat konfigurasi resource, bukan catatan audit lengkap panggilan API CloudTrail.' }
    ],
    keywords: [
      ['centralized AWS CloudTrail API audit logs across every account in an AWS Organization', 'log audit API AWS CloudTrail terpusat dari seluruh akun dalam AWS Organization', 'CloudTrail organization trail -> satu bucket S3 terpusat'],
      ['paying only for storage and scanned queries with minimal server management', 'hanya membayar biaya penyimpanan dan query yang dipindai dengan manajemen server minimal', 'Query SQL serverless di S3 -> Amazon Athena']
    ],
    tip: {
      en: 'Centralized multi-account CloudTrail SQL audits -> CloudTrail organization trail to S3 + Amazon Athena (CloudTrail Lake is closed to new customers).',
      id: 'Audit SQL CloudTrail terpusat lintas akun -> organization trail CloudTrail ke S3 + Amazon Athena.'
    }
  },
  {
    id: 'dea-d4-17',
    domain: 4,
    task: '4.4',
    source: 'https://docs.aws.amazon.com/awscloudtrail/latest/userguide/logging-data-events-with-cloudtrail.html',
    q: {
      en: 'By default, AWS CloudTrail records management events like CreateBucket and PutBucketPolicy on a financial data lake. Auditors now require a complete record of every object-level s3:GetObject and s3:PutObject call on the regulated bucket to see who downloaded sensitive Parquet files. What must the engineer enable?',
      id: 'Secara default, AWS CloudTrail merekam management events seperti CreateBucket dan PutBucketPolicy di data lake keuangan. Auditor kini mewajibkan catatan lengkap setiap panggilan level objek s3:GetObject dan s3:PutObject pada bucket teregulasi untuk melihat siapa mengunduh file Parquet sensitif. Apa yang harus diaktifkan engineer?'
    },
    options: [
      { en: 'AWS CloudTrail Insights tracking management events on the trail', id: 'AWS CloudTrail Insights yang melacak management events pada trail' },
      { en: 'AWS Config continuous recording for the Amazon S3 bucket resource', id: 'Perekaman kontinu AWS Config untuk resource bucket Amazon S3' },
      { en: 'Amazon S3 Inventory daily manifest reports for the Parquet prefix', id: 'Laporan manifes harian Amazon S3 Inventory untuk prefix Parquet' },
      { en: 'AWS CloudTrail Data Events for Amazon S3 on that target bucket', id: 'AWS CloudTrail Data Events untuk Amazon S3 pada bucket target tersebut' }
    ],
    answer: 3,
    why: {
      en: 'CloudTrail Management Events capture control-plane operations (bucket creation, policy updates), whereas object-level S3 operations (GetObject, PutObject, DeleteObject) require explicitly enabling AWS CloudTrail Data Events on that S3 bucket (ideally paired with Log File Integrity Validation).',
      id: 'CloudTrail Management Events hanya mencatat operasi control-plane (buat bucket, ubah policy), sedangkan operasi level objek S3 (GetObject, PutObject, DeleteObject) wajib mengaktifkan AWS CloudTrail Data Events pada bucket S3 tersebut.'
    },
    wrong: [
      { en: 'CloudTrail Insights detects unusual spikes in management API call volume; it does not log object-level s3:GetObject or s3:PutObject calls.', id: 'CloudTrail Insights hanya mendeteksi lonjakan anomali panggilan API manajemen, tidak mencatat s3:GetObject atau s3:PutObject level objek.' },
      { en: 'AWS Config tracks bucket configuration changes over time, not individual object downloads or uploads.', id: 'AWS Config melacak perubahan konfigurasi bucket, bukan unduhan atau unggahan tiap objek.' },
      { en: 'S3 Inventory lists which objects exist in the bucket daily; it never records which IAM principal downloaded each Parquet file.', id: 'S3 Inventory hanya mendaftar objek yang ada di bucket tiap hari, tidak mencatat siapa yang mengunduh file Parquet.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['every object-level s3:GetObject and s3:PutObject call', 'setiap panggilan level objek s3:GetObject dan s3:PutObject', 'Audit operasi level objek S3 -> CloudTrail Data Events'],
      ['records management events', 'merekam management events', 'Bedakan Management Events (bucket) vs Data Events (objek S3)']
    ],
    tip: {
      en: 'Bucket/policy APIs -> CloudTrail Management Events. S3 GetObject/PutObject & Lambda invokes -> CloudTrail Data Events.',
      id: 'API bucket/policy -> CloudTrail Management Events. S3 GetObject/PutObject & Lambda invoke -> CloudTrail Data Events.'
    }
  },
  {
    id: 'dea-d4-18',
    domain: 4,
    task: '4.4',
    source: 'https://docs.aws.amazon.com/emr/latest/ReleaseGuide/emr-spark.html',
    q: {
      en: 'A global telecom stores 2 petabytes per month of raw firewall, DNS, and pipeline audit logs in Amazon S3. Weekly, security engineers run heavy distributed parsing, regex extraction, cross-log session joins, and anomaly feature engineering over multi-terabyte slices to generate compliance reports. Which AWS service handles this petabyte-scale batch workload BEST?',
      id: 'Sebuah perusahaan telekomunikasi global menyimpan 2 petabyte per bulan log audit firewall, DNS, dan pipeline mentah di Amazon S3. Tiap minggu, security engineer menjalankan parsing terdistribusi berat, ekstraksi regex, join sesi lintas log, dan rekayasa fitur anomali atas potongan multi-terabyte untuk laporan kepatuhan. Layanan AWS mana yang PALING baik menangani beban batch skala petabyte ini?'
    },
    options: [
      { en: 'Amazon EMR running transient Spark clusters with Spot task nodes over S3', id: 'Amazon EMR yang menjalankan cluster Spark transient dengan task node Spot atas S3' },
      { en: 'Amazon CloudWatch Logs Insights querying a consolidated log group weekly', id: 'Amazon CloudWatch Logs Insights yang men-query log group gabungan tiap minggu' },
      { en: 'AWS Lambda functions invoked sequentially to join multi-terabyte S3 logs', id: 'Fungsi AWS Lambda yang dipanggil berurutan untuk men-join log S3 multi-terabyte' },
      { en: 'Amazon OpenSearch Service indexing all 2 PB monthly for weekly batch joins', id: 'Amazon OpenSearch Service yang mengindeks seluruh 2 PB bulanan untuk join batch mingguan' }
    ],
    answer: 0,
    why: {
      en: 'For multi-terabyte to petabyte-scale batch log parsing, complex regex extraction, cross-log joins, and feature engineering directly on Amazon S3, transient Amazon EMR Apache Spark clusters (with On-Demand primary/core nodes and Spot task nodes reading S3 via EMRFS) deliver massive distributed scale at low cost.',
      id: 'Untuk parsing log batch skala multi-terabyte hingga petabyte, ekstraksi regex kompleks, join lintas log, dan rekayasa fitur langsung di Amazon S3, cluster Apache Spark transient di Amazon EMR (primary/core On-Demand + task node Spot membaca S3 via EMRFS) memberi skala terdistribusi tertinggi dengan biaya efisien.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'CloudWatch Logs Insights queries CloudWatch Log Groups interactively and cannot perform multi-terabyte cross-log Spark ETL joins over S3.', id: 'CloudWatch Logs Insights hanya untuk query interaktif di CloudWatch Log Groups, bukan join ETL Spark multi-terabyte di S3.' },
      { en: 'AWS Lambda has a 10 GB memory limit and 30-minute standard timeout, making it unsuitable for multi-terabyte distributed cross-log joins.', id: 'AWS Lambda terbatas memori 10 GB dan timeout standar 30 menit, sehingga tidak cocok untuk join log terdistribusi multi-terabyte.' },
      { en: 'Indexing 2 PB per month into OpenSearch solely for weekly batch joins is prohibitively expensive and not built for large-scale distributed Spark joins.', id: 'Mengindeks 2 PB per bulan ke OpenSearch hanya untuk join batch mingguan sangat mahal dan bukan mesin join Spark skala petabyte.' }
    ],
    keywords: [
      ['2 petabytes per month of raw firewall, DNS, and pipeline audit logs', '2 petabyte per bulan log audit firewall, DNS, dan pipeline mentah', 'Pemrosesan log batch skala petabyte -> Amazon EMR (Spark)'],
      ['heavy distributed parsing, regex extraction, cross-log session joins', 'parsing terdistribusi berat, ekstraksi regex, join sesi lintas log', 'EMR Spark transient + Spot task nodes atas S3']
    ],
    tip: {
      en: 'Log scale guide: Logs Insights (CW ad-hoc) · Athena (archived S3 SQL) · OpenSearch (real-time search) · EMR (petabyte batch Spark).',
      id: 'Panduan skala log: Logs Insights (ad-hoc CW) · Athena (SQL arsip S3) · OpenSearch (pencarian real-time) · EMR (batch petabyte).'
    }
  },
  {
    id: 'dea-d4-19',
    domain: 4,
    task: '4.4',
    source: 'https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/CrossAccountSubscriptions.html',
    q: {
      en: 'A security team must centralize application logs from 20 workload AWS accounts into one Security Audit account pipeline while encrypting every log group at rest with a customer managed KMS key and enforcing a 365-day retention period. Which CloudWatch Logs architecture meets all three requirements?',
      id: 'Tim keamanan harus memusatkan log aplikasi dari 20 akun AWS workload ke satu pipeline di akun Security Audit sambil mengenkripsi setiap log group at rest dengan customer managed KMS key dan menegakkan retensi 365 hari. Arsitektur CloudWatch Logs mana yang memenuhi ketiga syarat?'
    },
    options: [
      { en: 'Leave log group retention at Never Expire and schedule weekly CreateExportTask copies to S3.', id: 'Biarkan retensi log group di Never Expire lalu jadwalkan salinan CreateExportTask mingguan ke S3.' },
      { en: 'Attach a customer managed KMS key, set 365-day retention, and add cross-account Subscription Filters.', id: 'Pasang customer managed KMS key, atur retensi 365 hari, lalu tambahkan cross-account Subscription Filters.' },
      { en: 'Enable CloudWatch cross-account observability with an AWS managed KMS key and default retention.', id: 'Aktifkan CloudWatch cross-account observability dengan AWS managed KMS key dan retensi default.' },
      { en: 'Configure AWS CloudTrail organization trails to automatically ingest application logs from all 20 accounts.', id: 'Konfigurasikan organization trail AWS CloudTrail untuk otomatis menarik log aplikasi dari semua 20 akun.' }
    ],
    answer: 1,
    why: {
      en: 'Amazon CloudWatch Log Groups natively support encrypting stored logs with a customer managed KMS key, configuring an explicit 365-day retention policy so logs neither expire early nor stay forever, and streaming logs centrally across accounts via cross-account Subscription Filters to a CloudWatch Logs destination (Kinesis or Firehose) in the Security Audit account.',
      id: 'Amazon CloudWatch Log Groups secara native mendukung enkripsi log dengan customer managed KMS key, pengaturan kebijakan retensi 365 hari agar log tidak hilang dini atau menumpuk selamanya, serta pengiriman terpusat lintas akun memakai cross-account Subscription Filters ke destination (Kinesis atau Firehose) di akun Security Audit.'
    },
    wrong: [
      { en: 'Leaving retention at Never Expire violates the 365-day retention policy, and weekly CreateExportTask lacks KMS log-group encryption and real-time centralization.', id: 'Membiarkan retensi Never Expire melanggar syarat 365 hari, dan ekspor mingguan tidak mengenkripsi log group atau memusatkan secara kontinu.' },
      { en: '', id: '' },
      { en: 'CloudWatch OAM lets a monitoring account view logs across accounts, but it does not use a customer managed KMS key or enforce 365-day retention.', id: 'CloudWatch OAM hanya menampilkan log lintas akun; tanpa customer managed KMS key dan retensi 365 hari dua syarat tidak terpenuhi.' },
      { en: 'AWS CloudTrail captures AWS API audit calls, not custom application logs emitted to CloudWatch Logs.', id: 'AWS CloudTrail hanya merekam panggilan API AWS, bukan log aplikasi yang ditulis ke CloudWatch Logs.' }
    ],
    keywords: [
      ['centralize application logs from 20 workload AWS accounts', 'memusatkan log aplikasi dari 20 akun AWS workload', 'Cross-account CloudWatch Logs Subscription Filters'],
      ['customer managed KMS key and enforcing a 365-day retention period', 'customer managed KMS key dan menegakkan retensi 365 hari', 'Enkripsi KMS + kebijakan retensi 365 hari pada tiap log group']
    ],
    tip: {
      en: 'Centralized encrypted application logs across accounts -> CloudWatch Log Groups (customer managed KMS key + retention) + cross-account Subscription Filters.',
      id: 'Log aplikasi terenkripsi terpusat lintas akun -> CloudWatch Log Groups (customer managed KMS key + retensi) + cross-account Subscription Filters.'
    }
  },
  {
    id: 'dea-d4-20',
    domain: 4,
    task: '4.4',
    source: 'https://docs.aws.amazon.com/awscloudtrail/latest/userguide/cloudtrail-log-file-validation-intro.html',
    q: {
      en: 'During a forensic audit of an Amazon S3 archive, auditors ask how they can mathematically prove that AWS CloudTrail log files delivered to S3 have never been modified, tampered with, or silently deleted after delivery. Which CloudTrail feature provides this cryptographic proof?',
      id: 'Saat audit forensik atas arsip Amazon S3, auditor menanyakan bagaimana mereka bisa membuktikan secara matematis bahwa file log AWS CloudTrail yang dikirim ke S3 belum pernah diubah, dimodifikasi, atau dihapus diam-diam setelah pengiriman. Fitur CloudTrail mana yang menyediakan bukti kriptografis ini?'
    },
    options: [
      { en: 'CloudTrail Multi-Region Trail logging across all Regions', id: 'CloudTrail Multi-Region Trail yang mencatat seluruh Region' },
      { en: 'CloudTrail Insights detecting unusual API call volume', id: 'CloudTrail Insights yang mendeteksi lonjakan panggilan API tak biasa' },
      { en: 'CloudTrail Log File Integrity Validation with SHA-256 digests', id: 'CloudTrail Log File Integrity Validation dengan digest SHA-256' },
      { en: 'CloudTrail Data Events recording S3 GetObject API calls', id: 'CloudTrail Data Events yang merekam panggilan API S3 GetObject' }
    ],
    answer: 2,
    why: {
      en: 'AWS CloudTrail Log File Integrity Validation generates hourly digitally signed (RSA) digest files containing SHA-256 hashes of every delivered log file, letting auditors run aws cloudtrail validate-logs to prove mathematically whether any log file was altered or deleted after delivery.',
      id: 'AWS CloudTrail Log File Integrity Validation membuat file digest bertanda tangan digital (RSA) tiap jam berisi hash SHA-256 setiap file log, sehingga auditor dapat menjalankan aws cloudtrail validate-logs untuk membuktikan secara matematis apakah ada log yang diubah atau dihapus setelah dikirim.'
    },
    wrong: [
      { en: 'A Multi-Region Trail captures events across all AWS Regions, but it does not produce signed SHA-256 hashes to prove files were unaltered.', id: 'Multi-Region Trail hanya memastikan event dari semua Region terekam, tidak membuat hash SHA-256 bertanda tangan untuk bukti integritas.' },
      { en: 'CloudTrail Insights flags anomalous management API rates and provides no cryptographic validation of stored S3 log files.', id: 'CloudTrail Insights hanya mendeteksi anomali laju API manajemen, bukan validasi kriptografis keutuhan file log di S3.' },
      { en: '', id: '' },
      { en: 'Data Events log object-level S3 calls, but without Log File Integrity Validation there are no signed SHA-256 digest files for mathematical verification.', id: 'Data Events merekam panggilan level objek S3, tetapi tanpa Log File Integrity Validation tidak ada digest SHA-256 bertanda tangan.' }
    ],
    keywords: [
      ['mathematically prove that AWS CloudTrail log files', 'membuktikan secara matematis bahwa file log AWS CloudTrail', 'Bukti kriptografis SHA-256 + RSA -> Log File Integrity Validation'],
      ['never been modified, tampered with, or silently deleted', 'belum pernah diubah, dimodifikasi, atau dihapus diam-diam', 'CloudTrail Log File Integrity Validation']
    ],
    tip: {
      en: 'Cryptographically verify CloudTrail S3 logs were never altered or deleted -> CloudTrail Log File Integrity Validation.',
      id: 'Verifikasi kriptografis bahwa file log CloudTrail di S3 tidak pernah diubah/dihapus -> CloudTrail Log File Integrity Validation.'
    }
  },
  {
    id: 'dea-d4-21',
    domain: 4,
    task: '4.5',
    source: 'https://docs.aws.amazon.com/redshift/latest/dg/datashare-overview.html',
    q: {
      en: 'A corporate analytics team owns a producer Amazon Redshift RA3 cluster with live curated sales tables. Two business-unit AWS accounts running their own Redshift Serverless workgroups need instant read access to those exact live tables with zero data copying, zero ETL pipelines, and isolated compute billing. Which Redshift feature should they configure?',
      id: 'Tim analitik korporat memiliki cluster producer Amazon Redshift RA3 berisi tabel penjualan olahan live. Dua akun AWS unit bisnis yang menjalankan workgroup Redshift Serverless sendiri butuh akses baca instan ke tabel live tersebut tanpa salin data, tanpa pipeline ETL, dan dengan tagihan compute terpisah. Fitur Redshift mana yang harus mereka konfigurasi?'
    },
    options: [
      { en: 'Nightly Redshift UNLOAD jobs to Amazon S3 followed by Redshift COPY into consumer workgroups', id: 'Job Redshift UNLOAD malam ke Amazon S3 diikuti Redshift COPY ke workgroup konsumen' },
      { en: 'Amazon Redshift Federated Queries pointing each consumer workgroup at the producer cluster', id: 'Amazon Redshift Federated Queries yang mengarahkan tiap workgroup konsumen ke cluster producer' },
      { en: 'Amazon Redshift Spectrum external tables referencing the producer Redshift managed storage', id: 'External table Amazon Redshift Spectrum yang menunjuk ke managed storage Redshift producer' },
      { en: 'Amazon Redshift Data Sharing granting cross-account usage of a live producer datashare', id: 'Amazon Redshift Data Sharing yang memberi izin lintas akun atas datashare producer live' }
    ],
    answer: 3,
    why: {
      en: 'Amazon Redshift Data Sharing (CREATE DATASHARE and GRANT USAGE to consumer accounts/namespaces) provides instant, live, transactionally consistent read access across RA3 clusters and Redshift Serverless workgroups across accounts with zero data copying and full compute isolation.',
      id: 'Amazon Redshift Data Sharing (CREATE DATASHARE dan GRANT USAGE ke akun/namespace konsumen) memberi akses baca instan, live, dan konsisten lintas cluster RA3 serta workgroup Redshift Serverless antar akun tanpa menyalin data dan dengan isolasi biaya compute penuh.'
    },
    wrong: [
      { en: 'UNLOAD and COPY duplicate data into S3 and consumer storage, introduce nightly staleness, and require ongoing ETL jobs.', id: 'UNLOAD dan COPY menggandakan data, menimbulkan jeda semalam, dan menambah beban pipeline ETL.' },
      { en: 'Redshift Federated Queries target operational Amazon RDS and Aurora PostgreSQL/MySQL databases, not another Redshift RA3 cluster.', id: 'Redshift Federated Queries menargetkan database operasional RDS dan Aurora PostgreSQL/MySQL, bukan cluster Redshift lain.' },
      { en: 'Redshift Spectrum queries external files stored in Amazon S3, not live managed storage tables inside another Redshift cluster.', id: 'Redshift Spectrum hanya membaca file eksternal di S3, bukan tabel managed storage live di cluster Redshift lain.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['instant read access to those exact live tables with zero data copying', 'akses baca instan ke tabel live tersebut tanpa salin data', 'Berbagi tabel Redshift live tanpa copy -> Redshift Data Sharing'],
      ['isolated compute billing', 'tagihan compute terpisah', 'CREATE DATASHARE + GRANT USAGE lintas akun/workgroup']
    ],
    tip: {
      en: 'Live cross-cluster or cross-account Redshift sharing with zero data copy & isolated compute -> Amazon Redshift Data Sharing.',
      id: 'Berbagi tabel Redshift live lintas cluster/akun tanpa salin data & compute terpisah -> Amazon Redshift Data Sharing.'
    }
  },
  {
    id: 'dea-d4-22',
    domain: 4,
    task: '4.5',
    source: 'https://docs.aws.amazon.com/macie/latest/user/what-is-macie.html',
    q: {
      en: 'External partners drop unverified CSV files into an Amazon S3 data lake landing bucket. Security requires automated detection of any unexpected PII such as national IDs, credit cards, or bank accounts inside those S3 files, and automatic alerting plus restricting table access in AWS Lake Formation when PII is found. Which combination solves this?',
      id: 'Mitra eksternal menaruh file CSV yang belum terverifikasi ke bucket landing data lake Amazon S3. Tim keamanan mewajibkan deteksi otomatis bila ada PII tak terduga seperti nomor identitas nasional, kartu kredit, atau rekening bank di dalam file S3 tersebut, sekaligus alert otomatis dan pembatasan akses tabel di AWS Lake Formation saat PII ditemukan. Kombinasi mana yang menyelesaikan ini?'
    },
    options: [
      { en: 'Amazon Macie discovery jobs with EventBridge rules that alert and restrict Lake Formation access', id: 'Discovery job Amazon Macie dengan rule EventBridge untuk alert dan membatasi akses Lake Formation' },
      { en: 'AWS Config managed rules with EventBridge rules that alert and restrict Lake Formation access', id: 'Managed rule AWS Config dengan rule EventBridge untuk alert dan membatasi akses Lake Formation' },
      { en: 'IAM Access Analyzer findings with EventBridge rules that alert and restrict Lake Formation access', id: 'Temuan IAM Access Analyzer dengan rule EventBridge untuk alert dan membatasi akses Lake Formation' },
      { en: 'Amazon GuardDuty S3 Protection with EventBridge rules that alert and restrict Lake Formation access', id: 'Amazon GuardDuty S3 Protection dengan rule EventBridge untuk alert dan membatasi akses Lake Formation' }
    ],
    answer: 0,
    why: {
      en: 'Amazon Macie uses ML and managed/custom data identifiers to discover and classify PII inside Amazon S3 objects, emitting findings to Amazon EventBridge so Lambda or Step Functions can alert security, quarantine files, or update AWS Lake Formation permissions and LF-Tags.',
      id: 'Amazon Macie menggunakan ML dan pencocokan pola untuk menemukan serta mengklasifikasikan PII di dalam objek Amazon S3, lalu mengirim temuan ke Amazon EventBridge agar Lambda atau Step Functions dapat memberi alert, mengkarantina file, atau memperketat izin/LF-Tags AWS Lake Formation.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'AWS Config evaluates AWS resource configurations (such as bucket encryption or public access), not row-level PII text inside CSV files.', id: 'AWS Config hanya mengevaluasi konfigurasi resource AWS (seperti enkripsi/akses publik bucket), bukan isi teks PII dalam CSV.' },
      { en: 'IAM Access Analyzer checks resource policies for unintended external access; it never scans S3 file contents for PII.', id: 'IAM Access Analyzer memeriksa policy resource terhadap akses eksternal, bukan memindai isi file S3 untuk PII.' },
      { en: 'GuardDuty S3 Protection detects suspicious S3 API activity. It does not look for PII inside CSV files.', id: 'GuardDuty S3 Protection mendeteksi aktivitas API S3 yang mencurigakan, bukan mencari PII di dalam file CSV.' }
    ],
    keywords: [
      ['automated detection of any unexpected PII', 'deteksi otomatis bila ada PII tak terduga', 'Penemuan PII otomatis di S3 -> Amazon Macie'],
      ['restricting table access in AWS Lake Formation when PII is found', 'pembatasan akses tabel di AWS Lake Formation saat PII ditemukan', 'Macie findings -> EventBridge -> Lambda/Step Functions -> Lake Formation']
    ],
    tip: {
      en: 'Discover unexpected PII in Amazon S3 and automate Lake Formation governance -> Amazon Macie + EventBridge.',
      id: 'Temukan PII tak terduga di Amazon S3 dan otomatisasi tata kelola Lake Formation -> Amazon Macie + EventBridge.'
    }
  },
  {
    id: 'dea-d4-23',
    domain: 4,
    task: '4.5',
    source: 'https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_policies_scps_examples.html',
    q: {
      en: 'Under national data sovereignty laws, a European bank must prevent any raw data, Amazon S3 replications, or database backups in its AWS Organizations member accounts from ever being created in or copied to any AWS Region outside eu-central-1 and eu-west-1. Which preventive control enforces this organization-wide?',
      id: 'Di bawah undang-undang kedaulatan data nasional, sebuah bank Eropa harus mencegah data mentah, replikasi Amazon S3, atau backup database di member account AWS Organizations dibuat atau disalin ke AWS Region mana pun di luar eu-central-1 dan eu-west-1. Kontrol preventif mana yang menegakkan aturan ini lintas organisasi?'
    },
    options: [
      { en: 'Deploy AWS Config detective rules in eu-central-1 to flag disallowed Regions after creation.', id: 'Pasang aturan detektif AWS Config di eu-central-1 untuk menandai Region terlarang setelah dibuat.' },
      { en: 'Attach an Organizations SCP denying disallowed AWS Regions via aws:RequestedRegion and blocking cross-Region copies.', id: 'Pasang Organizations SCP yang menolak AWS Region terlarang via aws:RequestedRegion dan memblokir salinan lintas Region.' },
      { en: 'Enable Amazon S3 Block Public Access on every member account in the organization across each Region.', id: 'Aktifkan Amazon S3 Block Public Access pada setiap member account di organisasi di setiap Region.' },
      { en: 'Attach an IAM Permissions Boundary to one administrator role in the management account.', id: 'Pasang IAM Permissions Boundary pada satu role administrator di management account.' }
    ],
    answer: 1,
    why: {
      en: 'An AWS Organizations Service Control Policy (SCP) with an explicit Deny conditioned on aws:RequestedRegion blocks API calls in disallowed Regions across all member accounts, and pairing it with strict controls on S3 replication rules (s3:PutReplicationConfiguration) and AWS Backup copy destinations prevents cross-Region data movement.',
      id: 'Service Control Policy (SCP) AWS Organizations dengan explicit Deny berkondisi aws:RequestedRegion mencegah pembuatan resource di Region terlarang di seluruh member account, dan memadukannya dengan pembatasan aturan replikasi S3 serta tujuan salinan AWS Backup menjaga data sovereignty secara preventif.'
    },
    wrong: [
      { en: 'AWS Config rules are detective controls that alert only after a resource or backup has already been created in a disallowed Region.', id: 'Aturan AWS Config bersifat detektif yang baru memberi peringatan setelah resource atau backup terlanjur dibuat di Region terlarang.' },
      { en: '', id: '' },
      { en: 'S3 Block Public Access stops public internet exposure; it does not prevent engineers from creating S3 buckets or replications in non-EU Regions.', id: 'S3 Block Public Access hanya mencegah akses publik internet, tidak memblokir pembuatan bucket atau replikasi ke Region non-EU.' },
      { en: 'A permissions boundary on one management-account role does not guard member accounts across the organization.', id: 'Permissions boundary pada satu role di management account tidak melindungi seluruh member account lintas organisasi.' }
    ],
    keywords: [
      ['national data sovereignty laws', 'undang-undang kedaulatan data nasional', 'Guardrail preventif batas Region -> AWS Organizations SCP (aws:RequestedRegion)'],
      ['prevent any raw data, Amazon S3 replications, or database backups', 'mencegah data mentah, replikasi Amazon S3, atau backup database', 'SCP Region + batasi S3 replication & tujuan backup']
    ],
    tip: {
      en: 'Preventive data sovereignty / block Regions & cross-Region copies -> Organizations SCP (aws:RequestedRegion) + replication/backup restrictions.',
      id: 'Guardrail preventif data sovereignty / blokir Region & salinan lintas Region -> SCP (aws:RequestedRegion) + batas replikasi/backup.'
    }
  },
  {
    id: 'dea-d4-24',
    domain: 4,
    task: '4.5',
    source: 'https://docs.aws.amazon.com/config/latest/developerguide/WhatIsConfig.html',
    q: {
      en: 'Compliance auditors request a historical timeline showing every configuration change made to an Amazon S3 data lake bucket and an Amazon Redshift cluster over the past 6 months, specifically when encryption or public-access settings changed, plus automated alerts whenever either drifts out of compliance. Which AWS service provides this?',
      id: 'Auditor kepatuhan meminta linimasa historis yang menampilkan setiap perubahan konfigurasi pada bucket data lake Amazon S3 dan cluster Amazon Redshift selama 6 bulan terakhir, khususnya saat pengaturan enkripsi atau akses publik berubah, ditambah alert otomatis setiap kali salah satunya menyimpang dari kepatuhan. Layanan AWS mana yang menyediakan ini?'
    },
    options: [
      { en: 'AWS CloudTrail Event history alone', id: 'AWS CloudTrail Event history saja' },
      { en: 'Amazon CloudWatch Metric Alarms', id: 'Amazon CloudWatch Metric Alarms' },
      { en: 'AWS Config with evaluation rules', id: 'AWS Config dengan aturan evaluasi' },
      { en: 'Amazon Macie automated discovery', id: 'Penemuan otomatis Amazon Macie' }
    ],
    answer: 2,
    why: {
      en: 'AWS Config continuously records resource configuration snapshots and change timelines for S3, Redshift, KMS, IAM, and other AWS resources, and evaluates them against managed or custom AWS Config Rules (such as s3-bucket-public-read-prohibited and redshift-cluster-configuration-check) to trigger drift alerts or remediation.',
      id: 'AWS Config terus merekam snapshot konfigurasi dan linimasa perubahan resource untuk S3, Redshift, KMS, dan IAM serta mengevaluasinya terhadap AWS Config Rules (seperti s3-bucket-public-read-prohibited dan redshift-cluster-configuration-check) untuk memicu alert atau remediasi saat drift.'
    },
    wrong: [
      { en: 'CloudTrail Event history retains only 90 days of API calls and does not maintain a resource configuration timeline or evaluate continuous compliance rules.', id: 'CloudTrail Event history hanya menyimpan 90 hari panggilan API, tidak membuat linimasa state konfigurasi atau mengevaluasi aturan kepatuhan kontinu.' },
      { en: 'CloudWatch Metric Alarms monitor numeric telemetry (CPU, disk, throughput), not 6-month S3/Redshift security configuration compliance timelines.', id: 'CloudWatch Metric Alarms hanya memantau metrik angka performa, bukan linimasa kepatuhan konfigurasi keamanan 6 bulan.' },
      { en: '', id: '' },
      { en: 'Amazon Macie discovers sensitive PII inside S3 objects rather than tracking 6-month Redshift cluster configuration changes.', id: 'Amazon Macie menemukan PII di dalam objek S3, bukan melacak riwayat perubahan konfigurasi cluster Redshift selama 6 bulan.' }
    ],
    keywords: [
      ['historical timeline showing every configuration change', 'linimasa historis yang menampilkan setiap perubahan konfigurasi', 'Riwayat state konfigurasi resource -> AWS Config'],
      ['automated alerts whenever either drifts out of compliance', 'alert otomatis setiap kali salah satunya menyimpang dari kepatuhan', 'Evaluasi kepatuhan kontinu -> AWS Config Rules']
    ],
    tip: {
      en: 'Who called an API -> CloudTrail. Resource configuration timeline & continuous compliance drift -> AWS Config.',
      id: 'Siapa memanggil API -> CloudTrail. Linimasa konfigurasi resource & drift kepatuhan -> AWS Config.'
    }
  },
  {
    id: 'dea-d4-25',
    domain: 4,
    task: '4.5',
    source: 'https://docs.aws.amazon.com/sagemaker-unified-studio/latest/userguide/what-is-sagemaker-unified-studio.html',
    q: {
      en: 'An enterprise adopts a federated data mesh where producer teams publish curated Amazon S3 and Amazon Redshift assets, and consumer teams search those data products, submit business justifications, receive data-owner approval, and automatically obtain governed read grants in Lake Formation or Redshift without manual IAM tickets. Which AWS capability orchestrates this workflow?',
      id: 'Sebuah perusahaan mengadopsi data mesh terfederasi di mana tim produser menerbitkan aset Amazon S3 dan Amazon Redshift olahan, lalu tim konsumen mencari produk data tersebut, mengirim alasan bisnis, mendapat persetujuan pemilik data, dan otomatis memperoleh grant baca di Lake Formation atau Redshift tanpa tiket IAM manual. Kemampuan AWS mana yang mengorkestrasi alur ini?'
    },
    options: [
      { en: 'AWS Glue Data Catalog resource policies shared across accounts', id: 'Resource policy AWS Glue Data Catalog yang dibagikan lintas akun' },
      { en: 'Amazon Redshift Data Sharing managed solely through SQL GRANTs', id: 'Amazon Redshift Data Sharing yang dikelola lewat SQL GRANT saja' },
      { en: 'Amazon S3 Access Points provisioned per consumer AWS account', id: 'Amazon S3 Access Points yang dibuat untuk tiap akun AWS konsumen' },
      { en: 'Amazon SageMaker Catalog projects with subscription approvals', id: 'Proyek Amazon SageMaker Catalog dengan persetujuan langganan' }
    ],
    answer: 3,
    why: {
      en: 'Amazon SageMaker Catalog (built on Amazon DataZone within SageMaker Unified Studio) orchestrates self-service data-mesh sharing via projects: producers publish governed assets, consumers search and request subscriptions with business justifications, owners approve, and Lake Formation or Redshift read grants are fulfilled automatically.',
      id: 'Amazon SageMaker Catalog (dibangun di atas Amazon DataZone di SageMaker Unified Studio) mengorkestrasi berbagi data mesh self-service lewat projects: produser menerbitkan aset, konsumen mencari dan mengajukan langganan dengan alasan bisnis, pemilik menyetujui, lalu izin Lake Formation atau Redshift terpenuhi otomatis.'
    },
    wrong: [
      { en: 'Glue Data Catalog resource policies provide technical catalog sharing without a business discovery portal, approval workflow, or Redshift grant automation.', id: 'Resource policy Glue Data Catalog hanya berbagi katalog teknis tanpa portal penemuan bisnis, alur persetujuan, atau otomasi grant Redshift.' },
      { en: 'Redshift Data Sharing handles Redshift-to-Redshift sharing via SQL; it does not cover S3/Lake Formation assets or business subscription approval workflows.', id: 'Redshift Data Sharing hanya untuk antar Redshift via SQL, tidak mencakup aset S3/Lake Formation atau alur persetujuan langganan bisnis.' },
      { en: 'S3 Access Points manage S3 bucket policies and cannot provide business-catalog search, owner approval queues, or Redshift access fulfillment.', id: 'S3 Access Points hanya mengelola policy bucket S3, bukan pencarian katalog bisnis, antrean persetujuan pemilik, atau grant Redshift.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['search those data products, submit business justifications, receive data-owner approval', 'mencari produk data tersebut, mengirim alasan bisnis, mendapat persetujuan pemilik data', 'Alur publikasi & persetujuan langganan data mesh -> SageMaker Catalog projects'],
      ['automatically obtain governed read grants in Lake Formation or Redshift', 'otomatis memperoleh grant baca di Lake Formation atau Redshift', 'Pemenuhan izin otomatis oleh Amazon SageMaker Catalog']
    ],
    tip: {
      en: 'Self-service data mesh discovery + owner approval + automated Lake Formation/Redshift grants -> Amazon SageMaker Catalog projects.',
      id: 'Penemuan data mesh self-service + persetujuan pemilik + grant otomatis Lake Formation/Redshift -> Amazon SageMaker Catalog projects.'
    }
  },
  // ===================== GAP & MULTIPLE-RESPONSE QUESTIONS =====================
  {
    id: 'dea-g01',
    domain: 1,
    task: '1.1',
    source: 'https://docs.aws.amazon.com/redshift/latest/mgmt/zero-etl-using.html',
    q: {
      en: 'An online retailer runs its transactional order database on Amazon Aurora MySQL and wants changes available for near real-time analytics inside Amazon Redshift Serverless within seconds. The engineering team has strict requirements to avoid building, scheduling, or managing AWS Glue jobs, AWS DMS tasks, or intermediate Amazon S3 buckets. Which option fits BEST?',
      id: 'Sebuah peritel online menjalankan database pesanan transaksional di Amazon Aurora MySQL dan ingin perubahan data tersedia untuk analitik near real-time di Amazon Redshift Serverless dalam hitungan detik. Tim engineering wajib menghindari pembuatan, penjadwalan, atau pengelolaan job AWS Glue, task AWS DMS, atau bucket Amazon S3 perantara. Opsi mana yang PALING pas?'
    },
    options: [
      { en: 'Amazon Aurora zero-ETL integration with Amazon Redshift', id: 'Amazon Aurora zero-ETL integration dengan Amazon Redshift' },
      { en: 'Amazon Redshift Federated Queries pointed at Aurora MySQL', id: 'Amazon Redshift Federated Queries yang mengarah ke Aurora MySQL' },
      { en: 'Amazon Data Firehose delivering Aurora binlogs to Redshift', id: 'Amazon Data Firehose yang mengirim binlog Aurora ke Redshift' },
      { en: 'Scheduled Aurora snapshot exports loaded by Redshift COPY', id: 'Ekspor snapshot Aurora terjadwal yang dimuat lewat Redshift COPY' }
    ],
    answer: 0,
    why: {
      en: 'Amazon Aurora zero-ETL integration with Amazon Redshift automatically replicates transactional data from Aurora MySQL (and Aurora PostgreSQL, RDS, DynamoDB, and supported SaaS/self-managed sources) into Redshift within seconds, eliminating custom ETL pipelines, DMS replication instances, and S3 staging buckets.',
      id: 'Amazon Aurora zero-ETL integration dengan Amazon Redshift otomatis mereplikasi data transaksional dari Aurora MySQL (juga mendukung Aurora PostgreSQL, RDS, DynamoDB, dan sumber SaaS/self-managed tertentu) ke Redshift dalam hitungan detik tanpa membangun pipeline ETL, instance DMS, atau bucket staging S3.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'Redshift Federated Queries query live Aurora directly on each dashboard execution, adding analytical load onto the transactional database instead of replicating data into Redshift.', id: 'Redshift Federated Queries men-query Aurora secara langsung tiap dashboard dibuka, membebani database transaksional alih-alih mereplikasi data ke Redshift.' },
      { en: 'Data Firehose does not natively read Aurora MySQL binlogs directly, and delivering to Redshift via Firehose requires an intermediate Amazon S3 bucket.', id: 'Data Firehose tidak membaca binlog Aurora MySQL langsung, dan pengiriman ke Redshift lewat Firehose tetap butuh bucket S3 perantara.' },
      { en: 'Snapshot exports plus Redshift COPY rely on batch schedules and intermediate S3 buckets, failing both the seconds-latency and no-S3 requirements.', id: 'Ekspor snapshot ditambah Redshift COPY bersifat batch dan butuh bucket S3 perantara, gagal memenuhi syarat latensi detik dan tanpa S3.' }
    ],
    keywords: [
      ['Amazon Aurora MySQL', 'Amazon Aurora MySQL', 'Replikasi otomatis ke Redshift tanpa pipeline ETL -> zero-ETL integration'],
      ['avoid building, scheduling, or managing AWS Glue jobs, AWS DMS tasks, or intermediate Amazon S3 buckets', 'menghindari pembuatan, penjadwalan, atau pengelolaan job AWS Glue, task AWS DMS, atau bucket Amazon S3 perantara', 'Amazon Aurora zero-ETL integration with Amazon Redshift']
    ],
    tip: {
      en: 'Near real-time Aurora/RDS/DynamoDB -> Redshift with zero ETL pipelines, DMS, or S3 staging -> Redshift zero-ETL integration.',
      id: 'Aurora/RDS/DynamoDB ke Redshift near real-time tanpa pipeline ETL, DMS, atau staging S3 -> Redshift zero-ETL integration.'
    }
  },
  {
    id: 'dea-g02',
    domain: 1,
    task: '1.1',
    source: 'https://docs.aws.amazon.com/managed-flink/latest/java/what-is.html',
    q: {
      en: 'A ride-hailing platform processes two live Amazon Kinesis Data Streams workloads. Workload A drops malformed JSON records independently one record at a time without needing past context. Workload B tracks each driver’s rolling 15-minute trip count and alerts on sudden drops across consecutive events. How should a data engineer classify and implement both workloads?',
      id: 'Sebuah platform ride-hailing memproses dua beban kerja Amazon Kinesis Data Streams live. Beban A membuang record JSON rusak satu per satu secara mandiri tanpa butuh konteks sebelumnya. Beban B melacak jumlah perjalanan bergulir 15 menit tiap pengemudi dan memberi alert saat turun drastis lintas event berurutan. Bagaimana data engineer mengklasifikasi dan menerapkan keduanya?'
    },
    options: [
      { en: 'Run Workload A in Managed Service for Apache Flink as stateful and Workload B in AWS Lambda as stateless.', id: 'Jalankan Beban A di Managed Service for Apache Flink sebagai stateful dan Beban B di AWS Lambda sebagai stateless.' },
      { en: 'Run Workload A in AWS Lambda as stateless and Workload B in Managed Service for Apache Flink as stateful.', id: 'Jalankan Beban A di AWS Lambda sebagai stateless dan Beban B di Managed Service for Apache Flink sebagai stateful.' },
      { en: 'Run both Workload A and Workload B as stateless filters inside Amazon Data Firehose transformations.', id: 'Jalankan Beban A dan Beban B sebagai filter stateless di dalam transformasi Amazon Data Firehose.' },
      { en: 'Run both Workload A and Workload B as stateful tumbling queries inside Amazon Athena SQL views.', id: 'Jalankan Beban A dan Beban B sebagai query tumbling stateful di dalam Amazon Athena SQL views.' }
    ],
    answer: 1,
    why: {
      en: 'Filtering individual malformed JSON records without remembering prior events is a stateless transaction well suited to AWS Lambda. Tracking a driver’s rolling 15-minute trip counts across consecutive events is a stateful transaction requiring durable checkpointed state in Amazon Managed Service for Apache Flink.',
      id: 'Menyaring record JSON rusak satu per satu tanpa mengingat event sebelumnya adalah transaksi stateless yang cocok di AWS Lambda. Melacak hitungan perjalanan bergulir 15 menit tiap pengemudi lintas event adalah transaksi stateful yang membutuhkan state ber-checkpoint di Amazon Managed Service for Apache Flink.'
    },
    wrong: [
      { en: 'This reverses the two classifications: per-record filtering is stateless (Lambda), while 15-minute windowed counting per driver is stateful (Apache Flink).', id: 'Ini terbalik: filter per record bersifat stateless (Lambda), sedangkan hitungan berjendela 15 menit per pengemudi bersifat stateful (Apache Flink).' },
      { en: '', id: '' },
      { en: 'Stateless Data Firehose Lambda transformations process records in isolation and cannot maintain durable 15-minute per-driver window state.', id: 'Transformasi stateless di Data Firehose memproses record terpisah tanpa menyimpan state jendela 15 menit per pengemudi.' },
      { en: 'Amazon Athena runs batch SQL over S3 rather than continuous stateful streaming over live Kinesis shards.', id: 'Amazon Athena menjalankan SQL batch di S3, bukan pemrosesan stream stateful kontinu atas Kinesis live.' }
    ],
    keywords: [
      ['one record at a time without needing past context', 'satu per satu secara mandiri tanpa butuh konteks sebelumnya', 'Transaksi stateless -> AWS Lambda'],
      ['rolling 15-minute trip count and alerts on sudden drops across consecutive events', 'jumlah perjalanan bergulir 15 menit tiap pengemudi dan memberi alert saat turun drastis lintas event', 'Transaksi stateful -> Managed Service for Apache Flink']
    ],
    tip: {
      en: 'Stateless (per-record filter/format) -> AWS Lambda. Stateful (rolling windows, session tracking, stream joins) -> Managed Service for Apache Flink.',
      id: 'Stateless (filter/format per record) -> AWS Lambda. Stateful (window bergulir, sesi, join stream) -> Managed Service for Apache Flink.'
    }
  },
  {
    id: 'dea-g03',
    domain: 1,
    task: '1.3',
    source: 'https://docs.aws.amazon.com/step-functions/latest/dg/sample-dist-map-s3data-process.html',
    q: {
      en: 'A media analytics pipeline must validate and extract metadata from 4 million independent JSON files stored in an Amazon S3 bucket each week. The team wants a fully serverless orchestrator that reads the S3 object list natively and fans out up to thousands of concurrent AWS Lambda executions with built-in retry handling and zero Spark cluster management. Which feature fits BEST?',
      id: 'Sebuah pipeline analitik media harus memvalidasi dan mengekstrak metadata dari 4 juta file JSON independen di bucket Amazon S3 tiap minggu. Tim butuh orkestrator serverless penuh yang membaca daftar objek S3 secara native dan menjalankan ribuan eksekusi AWS Lambda paralel dengan penanganan retry bawaan tanpa mengelola cluster Spark. Fitur mana yang PALING pas?'
    },
    options: [
      { en: 'AWS Step Functions Inline Map state reading all 4 million S3 keys in one state payload', id: 'AWS Step Functions Inline Map state yang membaca 4 juta key S3 dalam satu payload state' },
      { en: 'Amazon EventBridge Scheduler triggering a single Lambda function to loop over S3 keys', id: 'Amazon EventBridge Scheduler yang memicu satu fungsi Lambda untuk meloop key S3' },
      { en: 'AWS Step Functions Distributed Map state reading S3 inventory or prefix with Lambda', id: 'AWS Step Functions Distributed Map state yang membaca S3 inventory atau prefix dengan Lambda' },
      { en: 'AWS Glue Workflows running a single-node Python Shell job over the 4 million files', id: 'AWS Glue Workflows yang menjalankan job Python Shell single-node atas 4 juta file' }
    ],
    answer: 2,
    why: {
      en: 'AWS Step Functions Distributed Map natively iterates over millions of objects in an Amazon S3 bucket or S3 Inventory manifest, running up to 10,000 parallel child workflow executions (invoking Lambda or other tasks) with automatic batching, retries, and result writers and zero cluster management.',
      id: 'AWS Step Functions Distributed Map membaca jutaan objek di bucket Amazon S3 atau manifes S3 Inventory secara native lalu menjalankan hingga 10.000 eksekusi paralel (memanggil Lambda atau task lain) lengkap dengan batching, retry, dan penulis hasil otomatis tanpa mengelola cluster.'
    },
    wrong: [
      { en: 'Inline Map is capped at 40 concurrent iterations and the 256 KB state payload size limit, so it cannot hold 4 million S3 keys.', id: 'Inline Map dibatasi 40 iterasi paralel dan batas payload state 256 KB sehingga tidak sanggup menampung 4 juta key S3.' },
      { en: 'A single Lambda function looping sequentially over 4 million objects will exceed the 30-minute timeout and lacks massive fan-out parallelism.', id: 'Satu fungsi Lambda meloop 4 juta objek secara berurutan akan melewati batas timeout 30 menit dan tidak paralel.' },
      { en: '', id: '' },
      { en: 'A single-node Glue Python Shell job lacks high-concurrency serverless fan-out across 4 million independent S3 files.', id: 'Job Glue Python Shell single-node tidak memiliki fan-out paralel ribuan eksekusi untuk 4 juta file S3.' }
    ],
    keywords: [
      ['4 million independent JSON files stored in an Amazon S3 bucket', '4 juta file JSON independen di bucket Amazon S3', 'Fan-out skala jutaan objek S3 -> Step Functions Distributed Map'],
      ['thousands of concurrent AWS Lambda executions', 'ribuan eksekusi AWS Lambda paralel', 'Distributed Map mendukung hingga 10.000 eksekusi paralel']
    ],
    tip: {
      en: 'Serverless fan-out over millions of S3 objects (up to 10,000 parallel executions) -> Step Functions Distributed Map.',
      id: 'Fan-out serverless atas jutaan objek S3 (hingga 10.000 paralel) -> Step Functions Distributed Map.'
    }
  },
  {
    id: 'dea-g04',
    domain: 1,
    task: '1.2',
    source: 'https://docs.aws.amazon.com/AmazonECS/latest/developerguide/AWS_Fargate.html',
    q: {
      en: 'A geospatial team runs a custom C++ and GDAL non-Spark container image that processes 40 GB satellite imagery batches from Amazon S3. Each run takes 2.5 hours, requires 32 GB of RAM and 8 vCPUs, and runs twice daily. The team wants serverless container execution with right-sized task compute and zero EC2 host management. Which service fits BEST?',
      id: 'Sebuah tim geospasial menjalankan image container C++ dan GDAL non-Spark kustom yang memproses batch citra satelit 40 GB dari Amazon S3. Tiap proses memakan waktu 2,5 jam, butuh 32 GB RAM dan 8 vCPU, dan berjalan dua kali sehari. Tim menginginkan eksekusi container serverless dengan ukuran komputasi task yang tepat tanpa mengelola host EC2. Layanan mana yang PALING pas?'
    },
    options: [
      { en: 'AWS Lambda container image configured with maximum memory and timeout', id: 'Image container AWS Lambda dengan pengaturan memori dan timeout maksimum' },
      { en: 'AWS Glue Spark ETL job executing the C++ binary on G.2X workers', id: 'Job AWS Glue Spark ETL yang menjalankan biner C++ pada worker G.2X' },
      { en: 'Amazon ECS on EC2 launch type running permanent 24/7 container hosts', id: 'Amazon ECS tipe launch EC2 yang menjalankan host container permanen 24/7' },
      { en: 'Amazon ECS on AWS Fargate sized with an 8 vCPU and 32 GB RAM task', id: 'Amazon ECS di AWS Fargate dengan ukuran task 8 vCPU dan 32 GB RAM' }
    ],
    answer: 3,
    why: {
      en: 'Amazon ECS with AWS Fargate runs custom non-Spark container images serverlessly with zero EC2 host management, supports task definitions up to 32 vCPUs and 244 GB of memory (easily matching 8 vCPUs and 32 GB RAM), and has no 30-minute execution cap so 2.5-hour jobs finish cleanly while billing only while tasks run.',
      id: 'Amazon ECS di AWS Fargate menjalankan image container non-Spark kustom secara serverless tanpa mengelola host EC2, mendukung ukuran task hingga 32 vCPU dan 244 GB RAM (pas untuk 8 vCPU / 32 GB RAM), serta tidak dibatasi timeout 30 menit sehingga proses 2,5 jam selesai mulus dan hanya ditagih saat berjalan.'
    },
    wrong: [
      { en: 'AWS Lambda caps memory at 10 GB and standard timeout at 30 minutes (1,800 seconds), failing both the 32 GB RAM and 2.5-hour duration requirements.', id: 'AWS Lambda dibatasi memori 10 GB dan timeout standar 30 menit, sehingga gagal memenuhi syarat 32 GB RAM dan durasi 2,5 jam.' },
      { en: 'AWS Glue is a managed Spark/Python ETL engine and does not run arbitrary C++ GDAL Docker container images.', id: 'AWS Glue adalah mesin ETL Spark/Python terkelola dan tidak menjalankan image Docker C++ GDAL sembarang.' },
      { en: 'ECS on EC2 requires patching and managing underlying EC2 hosts and pays 24/7 for permanent servers.', id: 'ECS di EC2 menuntut pengelolaan dan patching host EC2 serta biaya 24/7, melanggar syarat tanpa mengelola host EC2.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['custom C++ and GDAL non-Spark container image', 'image container C++ dan GDAL non-Spark kustom', 'Container non-Spark tanpa kelola EC2 -> Amazon ECS on AWS Fargate'],
      ['takes 2.5 hours, requires 32 GB of RAM and 8 vCPUs', 'memakan waktu 2,5 jam, butuh 32 GB RAM dan 8 vCPU', 'Melewati batas Lambda (10 GB / 30 mnt) -> Fargate task 8 vCPU / 32 GB']
    ],
    tip: {
      en: 'Custom non-Spark container > 30 min or > 10 GB RAM with zero EC2 management -> Amazon ECS on AWS Fargate (or AWS Batch on Fargate).',
      id: 'Container non-Spark > 30 mnt atau > 10 GB RAM tanpa kelola EC2 -> Amazon ECS di AWS Fargate.'
    }
  },
  {
    id: 'dea-g05',
    domain: 2,
    task: '2.1',
    source: 'https://docs.aws.amazon.com/keyspaces/latest/devguide/what-is-keyspaces.html',
    q: {
      en: 'A connected-vehicle platform runs an on-premises Apache Cassandra wide-column cluster storing high-write telemetry queried via CQL drivers. The team wants to move this database to a serverless AWS-managed service with zero cluster patching, automatic capacity scaling, and minimal changes to existing Cassandra CQL application code. Which AWS database fits BEST?',
      id: 'Sebuah platform kendaraan terhubung menjalankan cluster wide-column Apache Cassandra on-premises yang menyimpan telemetri bervolume tulis tinggi dan di-query lewat driver CQL. Tim ingin memindahkannya ke layanan terkelola AWS serverless tanpa patching cluster, skala kapasitas otomatis, dan perubahan minimal pada kode aplikasi CQL Cassandra yang ada. Database AWS mana yang PALING pas?'
    },
    options: [
      { en: 'Amazon Keyspaces', id: 'Amazon Keyspaces' },
      { en: 'Amazon DynamoDB On-Demand', id: 'Amazon DynamoDB On-Demand' },
      { en: 'Amazon DocumentDB', id: 'Amazon DocumentDB' },
      { en: 'Amazon Neptune', id: 'Amazon Neptune' }
    ],
    answer: 0,
    why: {
      en: 'Amazon Keyspaces (for Apache Cassandra) is a fully managed, serverless, wide-column database compatible with Apache Cassandra CQL drivers and tooling, removing node/cluster patching while scaling reads and writes automatically.',
      id: 'Amazon Keyspaces (for Apache Cassandra) adalah database wide-column serverless terkelola penuh yang kompatibel dengan driver dan protokol CQL Apache Cassandra, meniadakan patching cluster sambil menskalakan baca dan tulis otomatis.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'Amazon DynamoDB uses its own AWS API and PartiQL rather than Apache Cassandra CQL drivers, requiring application rewrites.', id: 'Amazon DynamoDB memakai API AWS dan PartiQL sendiri bukan driver CQL Apache Cassandra sehingga kode aplikasi harus ditulis ulang.' },
      { en: 'Amazon DocumentDB is MongoDB-compatible for JSON documents, not a wide-column Apache Cassandra CQL database.', id: 'Amazon DocumentDB kompatibel MongoDB untuk dokumen JSON, bukan database wide-column CQL Apache Cassandra.' },
      { en: 'Amazon Neptune is a graph database using Gremlin, openCypher, and SPARQL rather than Apache Cassandra CQL.', id: 'Amazon Neptune adalah graph database (Gremlin/openCypher/SPARQL), bukan kompatibel CQL Apache Cassandra.' }
    ],
    keywords: [
      ['on-premises Apache Cassandra wide-column cluster', 'cluster wide-column Apache Cassandra on-premises', 'Database wide-column kompatibel Cassandra -> Amazon Keyspaces'],
      ['minimal changes to existing Cassandra CQL application code', 'perubahan minimal pada kode aplikasi CQL Cassandra', 'Amazon Keyspaces mendukung driver CQL secara serverless']
    ],
    tip: {
      en: 'Serverless AWS-managed Apache Cassandra wide-column database with existing CQL code -> Amazon Keyspaces.',
      id: 'Database wide-column serverless kompatibel Apache Cassandra CQL -> Amazon Keyspaces.'
    }
  },
  {
    id: 'dea-g06',
    domain: 2,
    task: '2.1',
    source: 'https://docs.aws.amazon.com/sagemaker-lakehouse-architecture/latest/userguide/what-is-smlh.html',
    q: {
      en: 'An enterprise maintains separate data silos across Amazon S3 data lakes and Amazon Redshift data warehouses, forcing engineers to duplicate tables across engines. Leadership wants one unified architecture that exposes both S3 lake tables and Redshift warehouse data through open Apache Iceberg APIs with centralized fine-grained governance. Which AWS architecture addresses this?',
      id: 'Sebuah perusahaan memiliki silo data terpisah antara data lake Amazon S3 dan data warehouse Amazon Redshift, memaksa engineer menggandakan tabel lintas engine. Pimpinan menginginkan satu arsitektur terpadu yang mengekspos tabel data lake S3 maupun data warehouse Redshift lewat API terbuka Apache Iceberg dengan tata kelola granular terpusat. Arsitektur AWS mana yang menjawab ini?'
    },
    options: [
      { en: 'Separate Amazon Redshift clusters synced nightly via Redshift UNLOAD and COPY', id: 'Cluster Amazon Redshift terpisah yang disinkronkan tiap malam lewat UNLOAD dan COPY' },
      { en: 'The Amazon SageMaker lakehouse unifying S3 and Redshift open tables', id: 'Lakehouse Amazon SageMaker yang menyatukan tabel terbuka S3 dan Redshift' },
      { en: 'Amazon Athena federated query connecting to Redshift through a Lambda connector', id: 'Amazon Athena federated query yang terhubung ke Redshift lewat konektor Lambda' },
      { en: 'Amazon Redshift Spectrum external tables over the Parquet files in S3', id: 'Tabel eksternal Amazon Redshift Spectrum di atas file Parquet di S3' }
    ],
    answer: 1,
    why: {
      en: 'The lakehouse architecture of Amazon SageMaker unifies data across Amazon S3 data lakes and Amazon Redshift data warehouses into a single copy accessible via Apache Iceberg-compatible open APIs and governed centrally through AWS Lake Formation and SageMaker Catalog.',
      id: 'Arsitektur lakehouse Amazon SageMaker menyatukan data di data lake Amazon S3 dan data warehouse Amazon Redshift dalam satu salinan terbuka yang kompatibel dengan API Apache Iceberg serta dikelola terpusat lewat AWS Lake Formation dan SageMaker Catalog.'
    },
    wrong: [
      { en: 'Nightly UNLOAD and COPY continues duplicating tables across silos and adds batch staleness and ETL upkeep.', id: 'UNLOAD dan COPY tiap malam tetap menggandakan tabel lintas silo dan menambah jeda batch serta perawatan ETL.' },
      { en: '', id: '' },
      { en: 'Athena federated query lets Athena read Redshift through a connector. It does not expose Redshift data to other engines through Iceberg APIs.', id: 'Athena federated query membuat Athena bisa membaca Redshift lewat konektor, bukan membuka data Redshift ke engine lain lewat API Iceberg.' },
      { en: 'Redshift Spectrum lets Redshift query files in S3. It does not open Redshift warehouse tables to other engines through Iceberg APIs.', id: 'Redshift Spectrum membuat Redshift bisa men-query file di S3, bukan membuka tabel warehouse Redshift ke engine lain lewat API Iceberg.' }
    ],
    keywords: [
      ['Amazon S3 data lakes and Amazon Redshift data warehouses', 'data lake Amazon S3 dan data warehouse Amazon Redshift', 'Satukan S3 data lake + Redshift warehouse -> arsitektur lakehouse Amazon SageMaker'],
      ['open Apache Iceberg APIs with centralized fine-grained governance', 'API terbuka Apache Iceberg dengan tata kelola granular terpusat', 'Lakehouse architecture of Amazon SageMaker']
    ],
    tip: {
      en: 'Unify S3 data lakes and Redshift warehouses with Apache Iceberg open APIs and unified governance -> Amazon SageMaker lakehouse architecture.',
      id: 'Satukan S3 data lake dan Redshift warehouse dengan API terbuka Apache Iceberg -> arsitektur lakehouse Amazon SageMaker.'
    }
  },
  {
    id: 'dea-g07',
    domain: 2,
    task: '2.1',
    source: 'https://docs.aws.amazon.com/AmazonS3/latest/userguide/s3-vectors.html',
    q: {
      en: 'An AI platform stores 80 million document embeddings for historical compliance search. Queries occur infrequently, only a few dozen times per day, with sub-second latency acceptable, and leadership wants the LOWEST possible storage and query cost without paying for always-on embedding cluster compute nodes. Which AWS storage option fits BEST?',
      id: 'Sebuah platform AI menyimpan 80 juta embedding dokumen untuk pencarian kepatuhan historis. Query terjadi jarang, hanya beberapa puluh kali sehari, dengan latensi sub-detik masih diterima, dan pimpinan menginginkan biaya penyimpanan serta query SERENDAH mungkin tanpa membayar node compute cluster embedding yang menyala terus. Opsi penyimpanan AWS mana yang PALING pas?'
    },
    options: [
      { en: 'Amazon OpenSearch Service Provisioned with dedicated r6g memory nodes', id: 'Amazon OpenSearch Service Provisioned dengan node memori r6g khusus' },
      { en: 'Amazon Aurora PostgreSQL provisioned multi-AZ cluster with HNSW indexes', id: 'Cluster multi-AZ Amazon Aurora PostgreSQL provisioned dengan indeks HNSW' },
      { en: 'Amazon S3 Vectors storing vector indexes inside an S3 vector bucket', id: 'Amazon S3 Vectors yang menyimpan indeks vektor di dalam S3 vector bucket' },
      { en: 'Amazon MemoryDB in-memory cluster holding all 80 million embeddings', id: 'Cluster in-memory Amazon MemoryDB yang menampung seluruh 80 juta embedding' }
    ],
    answer: 2,
    why: {
      en: 'Amazon S3 Vectors provides native, low-cost cloud object storage purpose-built for storing and querying vector embeddings at scale, which suits infrequent sub-second similarity queries without paying for continuously running vector database compute nodes.',
      id: 'Amazon S3 Vectors menyediakan penyimpanan objek cloud berbiaya rendah yang dirancang khusus untuk menyimpan dan men-query vector embedding berskala besar, sangat cocok untuk query kemiripan sub-detik yang jarang tanpa membayar node compute database vektor yang menyala terus.'
    },
    wrong: [
      { en: 'Dedicated r6g OpenSearch nodes bill hourly 24/7 for large RAM allocations, making infrequent daily queries expensive.', id: 'Node memori r6g OpenSearch menagih biaya per jam 24/7 sehingga mahal untuk query harian yang jarang.' },
      { en: 'Holding 80 million vectors in an always-on Aurora PostgreSQL HNSW index requires heavy RAM and continuous instance charges.', id: 'Menyimpan 80 juta vektor di indeks HNSW Aurora PostgreSQL membutuhkan RAM besar dan biaya instance terus-menerus.' },
      { en: '', id: '' },
      { en: 'Keeping 80 million embeddings in MemoryDB in-memory nodes is optimized for microsecond high-QPS workloads and costs far more for infrequent search.', id: 'Menyimpan 80 juta embedding di MemoryDB in-memory ditujukan untuk beban QPS tinggi mikrodetik dan jauh lebih mahal untuk pencarian jarang.' }
    ],
    keywords: [
      ['Queries occur infrequently', 'Query terjadi jarang', 'Vector query jarang dengan latensi sub-detik & biaya termurah -> Amazon S3 Vectors'],
      ['without paying for always-on embedding cluster compute nodes', 'tanpa membayar node compute cluster embedding yang menyala terus', 'Amazon S3 Vectors (S3 vector buckets)']
    ],
    tip: {
      en: 'Lowest-cost large-scale vector storage for infrequent sub-second similarity queries -> Amazon S3 Vectors.',
      id: 'Penyimpanan vektor skala besar termurah untuk query sub-detik yang jarang -> Amazon S3 Vectors.'
    }
  },
  {
    id: 'dea-g08',
    domain: 2,
    task: '2.1',
    source: 'https://docs.aws.amazon.com/redshift/latest/dg/materialized-view-refresh-sql-command.html',
    q: {
      en: 'Executive BI dashboards repeatedly execute the same expensive five-table join and revenue aggregation against billions of rows in Amazon Redshift. Base tables receive incremental loads every 15 minutes. The data engineer wants sub-second dashboard queries with precomputed results updated incrementally in the background without manual maintenance scripts. What should they create?',
      id: 'Dashboard BI eksekutif berulang kali menjalankan join lima tabel dan agregasi pendapatan berat yang sama pada miliaran baris di Amazon Redshift. Tabel dasar menerima pemuatan inkremental tiap 15 menit. Data engineer menginginkan query dashboard sub-detik dengan hasil pra-hitung yang diperbarui inkremental otomatis di latar belakang tanpa skrip pemeliharaan manual. Apa yang harus dibuat?'
    },
    options: [
      { en: 'A Redshift late-binding view with WITH NO SCHEMA BINDING', id: 'Redshift late-binding view dengan WITH NO SCHEMA BINDING' },
      { en: 'A standard Redshift SQL view queried live by the BI tool', id: 'Standard SQL view Redshift yang di-query live oleh alat BI' },
      { en: 'A Redshift Spectrum external table pointing at raw S3 Parquet files', id: 'External table Redshift Spectrum yang mengarah ke file Parquet S3 mentah' },
      { en: 'A Redshift materialized view configured with AUTO REFRESH YES', id: 'Materialized view Redshift yang dikonfigurasi dengan AUTO REFRESH YES' }
    ],
    answer: 3,
    why: {
      en: 'An Amazon Redshift materialized view stores the precomputed result of expensive multi-table joins and aggregations for sub-second dashboard reads, and enabling AUTO REFRESH YES lets Redshift refresh the materialized view incrementally in the background as base tables change.',
      id: 'Materialized view Amazon Redshift menyimpan hasil pra-hitung dari join multi-tabel dan agregasi berat agar dashboard berjalan sub-detik, dan mengaktifkan AUTO REFRESH YES membuat Redshift menyegarkannya secara inkremental otomatis di latar belakang saat tabel dasar berubah.'
    },
    wrong: [
      { en: 'A late-binding view does not precompute or store results; it re-executes the expensive five-table join on every dashboard query.', id: 'Late-binding view tidak menyimpan hasil pra-hitung dan tetap menjalankan ulang join lima tabel berat setiap kali dashboard dibuka.' },
      { en: 'A standard SQL view is purely logical and recomputes the full billion-row join on every query.', id: 'Standard SQL view bersifat logis murni sehingga selalu menghitung ulang join miliaran baris pada tiap query.' },
      { en: 'Redshift Spectrum queries external S3 files rather than precomputing and incrementally refreshing Redshift base-table aggregations.', id: 'Redshift Spectrum men-query file S3 eksternal, bukan menyimpan hasil pra-hitung agregasi tabel dasar Redshift.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['repeatedly execute the same expensive five-table join and revenue aggregation', 'berulang kali menjalankan join lima tabel dan agregasi pendapatan berat yang sama', 'Pra-hitung hasil agregasi Redshift -> Materialized View'],
      ['updated incrementally in the background without manual maintenance scripts', 'diperbarui inkremental otomatis di latar belakang tanpa skrip pemeliharaan manual', 'Materialized view dengan AUTO REFRESH YES']
    ],
    tip: {
      en: 'Precomputed repeated Redshift joins/aggregations refreshed automatically -> Redshift Materialized View with AUTO REFRESH YES.',
      id: 'Hasil pra-hitung join/agregasi berulang di Redshift yang disegarkan otomatis -> Materialized View (AUTO REFRESH YES).'
    }
  },
  {
    id: 'dea-g09',
    domain: 3,
    task: '3.1',
    source: 'https://docs.aws.amazon.com/redshift/latest/dg/udf-creating-a-lambda-sql-udf.html',
    q: {
      en: 'A compliance workflow inside Amazon Redshift must invoke an external corporate tokenization API from within SELECT queries to detokenize approved customer identifiers for authorized analysts. The logic cannot be expressed in pure SQL. Which Amazon Redshift user-defined function type should the data engineer implement?',
      id: 'Sebuah alur kepatuhan di Amazon Redshift harus memanggil API tokenisasi korporat eksternal dari dalam query SELECT untuk membuka token pengenal pelanggan bagi analis berwenang. Logika ini tidak dapat ditulis dengan SQL murni. Tipe user-defined function Amazon Redshift mana yang harus diterapkan data engineer?'
    },
    options: [
      { en: 'An Amazon Redshift scalar Lambda UDF invoking AWS Lambda code', id: 'Scalar Lambda UDF Amazon Redshift yang memanggil kode AWS Lambda' },
      { en: 'An Amazon Redshift scalar SQL UDF calling the external HTTPS API directly', id: 'Scalar SQL UDF Amazon Redshift yang memanggil API HTTPS eksternal langsung' },
      { en: 'An Amazon Redshift stored procedure triggered inline inside a SELECT list', id: 'Stored procedure Amazon Redshift yang dipanggil inline di dalam daftar SELECT' },
      { en: 'An Amazon Redshift materialized view calling an external REST endpoint', id: 'Materialized view Amazon Redshift yang memanggil endpoint REST eksternal' }
    ],
    answer: 0,
    why: {
      en: 'Amazon Redshift scalar Lambda UDFs execute custom code in AWS Lambda (Python, Node.js, Java, Go, etc.) directly from Redshift SQL queries, enabling external API calls, tokenization, or third-party integrations. Note: Redshift Python UDFs are no longer supported, so custom non-SQL logic in Redshift uses Lambda UDFs (while pure-SQL logic uses SQL UDFs).',
      id: 'Scalar Lambda UDF Amazon Redshift mengeksekusi kode kustom di AWS Lambda langsung dari query SQL Redshift sehingga mendukung panggilan API eksternal atau tokenisasi. Catatan: Python UDF Redshift sudah tidak didukung lagi, jadi logika kustom non-SQL di Redshift memakai Lambda UDF (sedangkan logika SQL murni memakai SQL UDF).'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'Redshift SQL UDFs only evaluate SQL expressions inside Redshift and cannot make outbound HTTPS calls to external tokenization APIs.', id: 'SQL UDF Redshift hanya menjalankan ekspresi SQL di dalam Redshift dan tidak dapat memanggil API HTTPS eksternal.' },
      { en: 'Stored procedures are invoked with CALL statements and cannot be called inline per row inside a SELECT column list.', id: 'Stored procedure dipanggil memakai perintah CALL dan tidak bisa dijalankan inline per baris di dalam daftar kolom SELECT.' },
      { en: 'Materialized views precompute SQL queries over Redshift tables; they cannot directly call external REST tokenization endpoints.', id: 'Materialized view hanya melakukan pra-hitung query SQL pada tabel Redshift, bukan memanggil endpoint REST eksternal.' }
    ],
    keywords: [
      ['invoke an external corporate tokenization API from within SELECT queries', 'memanggil API tokenisasi korporat eksternal dari dalam query SELECT', 'Logika non-SQL / integrasi API eksternal dari SQL Redshift -> Lambda UDF'],
      ['cannot be expressed in pure SQL', 'tidak dapat ditulis dengan SQL murni', 'Gunakan Amazon Redshift scalar Lambda UDF (bukan Python UDF yang sudah berakhir)']
    ],
    tip: {
      en: 'Custom non-SQL logic or external API/tokenization inside Redshift SELECT -> Scalar Lambda UDF (Python UDFs are retired).',
      id: 'Logika non-SQL atau panggil API eksternal di dalam SELECT Redshift -> Scalar Lambda UDF (Python UDF sudah dihentikan).'
    }
  },
  {
    id: 'dea-g10',
    domain: 3,
    task: '3.3',
    source: 'https://docs.aws.amazon.com/redshift/latest/dg/automatic-wlm.html',
    q: {
      en: 'An Amazon Redshift cluster serves both executive BI dashboards (requiring fast sub-second responses) and long-running nightly batch ETL loads. Currently, heavy ETL queries starve executive dashboards of memory and CPU. The team wants Redshift to dynamically manage queue memory and concurrency while always favoring executive BI queries over ETL jobs. What should they configure?',
      id: 'Sebuah cluster Amazon Redshift melayani dashboard BI eksekutif (butuh respons sub-detik cepat) sekaligus batch ETL malam berdurasi lama. Saat ini query ETL berat menghabiskan memori dan CPU dashboard eksekutif. Tim ingin Redshift mengelola memori dan konkurensi antrean secara dinamis sambil selalu mengutamakan query BI eksekutif di atas job ETL. Apa yang harus dikonfigurasi?'
    },
    options: [
      { en: 'Manual WLM with fixed static memory percentages and equal priority for all queues', id: 'Manual WLM dengan persentase memori statis tetap dan prioritas sama untuk semua antrean' },
      { en: 'Automatic WLM with separate BI and ETL queues using HIGHEST and LOW query priorities', id: 'Automatic WLM dengan antrean BI dan ETL terpisah memakai prioritas query HIGHEST dan LOW' },
      { en: 'Manual WLM with concurrency scaling turned on for the batch ETL queue', id: 'Manual WLM dengan concurrency scaling aktif untuk antrean batch ETL' },
      { en: 'Single shared WLM queue with Short Query Acceleration for BI and ETL', id: 'Satu antrean WLM bersama dengan Short Query Acceleration untuk BI dan ETL' }
    ],
    answer: 1,
    why: {
      en: 'Amazon Redshift Automatic WLM dynamically allocates memory and concurrency across queues based on query needs, and setting explicit query priorities (such as HIGHEST for the executive BI queue and LOW for the batch ETL queue) ensures BI dashboards always receive priority resources ahead of ETL loads.',
      id: 'Amazon Redshift Automatic WLM mengalokasikan memori dan konkurensi secara dinamis mengikuti kebutuhan query, dan menetapkan prioritas query eksplisit (mis. HIGHEST untuk antrean BI eksekutif dan LOW untuk antrean batch ETL) menjamin dashboard BI selalu mendapat prioritas resource di atas ETL.'
    },
    wrong: [
      { en: 'Manual WLM requires static memory tuning rather than dynamic Redshift management, and equal priority fails to favor BI dashboards over ETL.', id: 'Manual WLM membutuhkan penyetelan memori statis bukan dinamis, dan prioritas setara tidak mengutamakan dashboard BI di atas ETL.' },
      { en: '', id: '' },
      { en: 'Manual WLM keeps static memory and slot settings, and scaling the ETL queue does not favor BI queries.', id: 'Manual WLM tetap memakai pengaturan memori dan slot statis, dan menskalakan antrean ETL tidak mengutamakan query BI.' },
      { en: 'Short Query Acceleration helps queries predicted to be short, but one shared queue cannot give BI a higher priority than ETL.', id: 'Short Query Acceleration membantu query yang diprediksi singkat, tetapi satu antrean bersama tidak bisa memberi BI prioritas di atas ETL.' }
    ],
    keywords: [
      ['dynamically manage queue memory and concurrency', 'mengelola memori dan konkurensi antrean secara dinamis', 'Amazon Redshift Automatic WLM'],
      ['favoring executive BI queries over ETL jobs', 'mengutamakan query BI eksekutif di atas job ETL', 'Pisahkan antrean + atur query priority HIGHEST (BI) vs LOW (ETL)']
    ],
    tip: {
      en: 'Dynamic Redshift memory/concurrency + prioritize BI dashboards over ETL -> Automatic WLM with query priorities.',
      id: 'Memori/konkurensi Redshift dinamis + utamakan dashboard BI di atas ETL -> Automatic WLM dengan query priorities.'
    }
  },
  {
    id: 'dea-g11',
    domain: 4,
    task: '4.1',
    source: 'https://docs.aws.amazon.com/vpc/latest/privatelink/what-is-privatelink.html',
    q: {
      en: 'A data platform in Account A hosts an internal REST Data API behind a Network Load Balancer inside a VPC with CIDR 10.0.0.0/16. A partner analytics pipeline in Account B also uses CIDR 10.0.0.0/16 and must consume the API privately without traversing the public internet or re-addressing either VPC. Which networking solution supports overlapping CIDRs?',
      id: 'Sebuah platform data di Akun A menghosting REST Data API internal di belakang Network Load Balancer pada VPC dengan CIDR 10.0.0.0/16. Pipeline analitik mitra di Akun B juga memakai CIDR 10.0.0.0/16 dan harus mengakses API secara privat tanpa melewati internet publik atau mengubah alamat IP VPC. Solusi jaringan mana yang mendukung CIDR yang bertabrakan ini?'
    },
    options: [
      { en: 'Amazon VPC Peering between the Account A and Account B VPCs', id: 'Amazon VPC Peering antara VPC Akun A dan VPC Akun B' },
      { en: 'AWS Transit Gateway attaching both VPCs to one shared route table', id: 'AWS Transit Gateway yang menautkan kedua VPC ke satu route table bersama' },
      { en: 'AWS PrivateLink exposing an Endpoint Service in Account A to an Interface Endpoint in Account B', id: 'AWS PrivateLink yang mengekspos Endpoint Service di Akun A ke Interface Endpoint di Akun B' },
      { en: 'A Gateway VPC Endpoint in Account B pointing directly to Account A’s Network Load Balancer', id: 'Gateway VPC Endpoint di Akun B yang langsung menunjuk ke Network Load Balancer Akun A' }
    ],
    answer: 2,
    why: {
      en: 'AWS PrivateLink exposes a provider’s NLB-backed VPC Endpoint Service privately and unidirectionally to a consumer’s Interface VPC Endpoint across accounts without requiring non-overlapping VPC CIDR blocks.',
      id: 'AWS PrivateLink mengekspos VPC Endpoint Service berbasis NLB dari penyedia secara privat dan satu arah ke Interface VPC Endpoint milik konsumen lintas akun tanpa mensyaratkan blok CIDR VPC yang berbeda.'
    },
    wrong: [
      { en: 'VPC Peering strictly forbids overlapping CIDR blocks (both VPCs use 10.0.0.0/16).', id: 'VPC Peering melarang keras blok CIDR yang saling bertabrakan (keduanya memakai 10.0.0.0/16).' },
      { en: 'AWS Transit Gateway routing fails when attached VPCs share identical overlapping CIDR ranges without complex NAT workarounds.', id: 'Rute AWS Transit Gateway tidak dapat merutekan langsung dua VPC dengan rentang CIDR identik yang bertabrakan.' },
      { en: '', id: '' },
      { en: 'Gateway VPC Endpoints only connect to Amazon S3 and Amazon DynamoDB, never to a custom Network Load Balancer service.', id: 'Gateway VPC Endpoint hanya untuk Amazon S3 dan Amazon DynamoDB, tidak bisa menunjuk ke Network Load Balancer kustom.' }
    ],
    keywords: [
      ['overlapping CIDRs', 'CIDR yang bertabrakan', 'Koneksi privat lintas akun walau CIDR sama -> AWS PrivateLink'],
      ['behind a Network Load Balancer', 'di belakang Network Load Balancer', 'NLB Endpoint Service + Interface VPC Endpoint']
    ],
    tip: {
      en: 'Private cross-account service access with overlapping VPC CIDRs -> AWS PrivateLink (NLB Endpoint Service + Interface Endpoint).',
      id: 'Akses layanan privat lintas akun dengan CIDR VPC bertabrakan -> AWS PrivateLink (NLB Endpoint Service + Interface Endpoint).'
    }
  },
  {
    id: 'dea-g12',
    domain: 4,
    task: '4.3',
    source: 'https://docs.aws.amazon.com/macie/latest/user/what-is-macie.html',
    q: {
      en: 'A compliance team enabled Amazon Macie on an Amazon S3 raw landing bucket and confirmed that Macie successfully detected credit card numbers and national IDs inside incoming CSV files. However, downstream analysts still see unmasked PII in the curated S3 zone because Macie does not modify object contents. Which service should the data engineer add to mask or redact those PII fields before publishing curated Parquet files?',
      id: 'Tim kepatuhan mengaktifkan Amazon Macie pada bucket landing mentah Amazon S3 dan memastikan Macie berhasil mendeteksi nomor kartu kredit serta ID nasional di file CSV masuk. Namun analis hilir masih melihat PII tak tersamarkan di zona kurasi S3 karena Macie tidak mengubah isi objek. Layanan mana yang harus ditambahkan data engineer untuk menyamarkan atau menyensor kolom PII tersebut sebelum menerbitkan file Parquet terkurasi?'
    },
    options: [
      { en: 'Amazon Macie custom data identifiers with a scheduled discovery job on the bucket', id: 'Custom data identifier Amazon Macie dengan discovery job terjadwal pada bucket' },
      { en: 'AWS Lake Formation column filters on the raw table for the downstream analysts', id: 'Filter kolom AWS Lake Formation pada tabel mentah untuk para analis hilir' },
      { en: 'Amazon S3 default encryption with a customer managed KMS key on the curated bucket', id: 'Enkripsi default Amazon S3 dengan customer managed KMS key pada bucket kurasi' },
      { en: 'AWS Glue Detect PII transform or AWS Glue DataBrew PII masking recipes', id: 'Transformasi AWS Glue Detect PII atau resep masking PII AWS Glue DataBrew' }
    ],
    answer: 3,
    why: {
      en: 'Amazon Macie discovers and classifies sensitive data in Amazon S3, but it never redacts or modifies S3 object contents. To mask, hash, or redact PII before writing curated Parquet files, engineers must use an ETL transformation tool such as the AWS Glue Detect PII transform (code/Spark) or AWS Glue DataBrew PII masking recipes (no-code).',
      id: 'Amazon Macie hanya menemukan dan mengklasifikasikan data sensitif di Amazon S3, tidak pernah menyensor atau mengubah isi file S3. Untuk menyamarkan, me-hash, atau menyensor PII sebelum menulis file Parquet kurasi, engineer harus memakai alat transformasi ETL seperti AWS Glue Detect PII atau resep masking PII di AWS Glue DataBrew.'
    },
    wrong: [
      { en: 'Custom data identifiers help Macie find more patterns. Macie still only reports findings and leaves the files unchanged.', id: 'Custom data identifier membantu Macie menemukan pola tambahan. Macie tetap hanya melaporkan temuan dan tidak mengubah file.' },
      { en: 'Column filters limit who can query the raw table. They do not change the PII values written to the curated Parquet files.', id: 'Filter kolom membatasi siapa yang bisa men-query tabel mentah, bukan mengubah nilai PII yang ditulis ke file Parquet kurasi.' },
      { en: 'Encryption at rest protects stored objects, but analysts with access still see the PII values after decryption.', id: 'Enkripsi at rest melindungi objek tersimpan, tetapi analis yang punya akses tetap melihat nilai PII setelah didekripsi.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['Macie does not modify object contents', 'Macie tidak mengubah isi objek', 'Macie hanya deteksi PII, tidak menyensor/masking'],
      ['mask or redact those PII fields before publishing curated Parquet files', 'menyamarkan atau menyensor kolom PII tersebut sebelum menerbitkan file Parquet terkurasi', 'Masking/redaksi saat ETL -> AWS Glue Detect PII atau Glue DataBrew']
    ],
    tip: {
      en: 'Macie FINDS PII in S3, it does NOT mask or redact it -> use AWS Glue Detect PII or Glue DataBrew to redact/mask during ETL.',
      id: 'Macie hanya MENEMUKAN PII di S3, TIDAK menyamarkan/menyensornya -> pakai AWS Glue Detect PII atau Glue DataBrew.'
    }
  },
  {
    id: 'dea-m01',
    domain: 1,
    task: '1.1',
    select: 2,
    source: 'https://docs.aws.amazon.com/streams/latest/dev/building-consumers.html',
    q: {
      en: 'A gaming telemetry stream on Amazon Kinesis Data Streams suffers two separate performance problems: one shard receives 75% of all producer writes causing write throttling, and six independent analytics consumers share 2 MB/s per shard causing high read latency. Which TWO actions resolve both problems? (Select TWO.)',
      id: 'Sebuah stream telemetri game di Amazon Kinesis Data Streams mengalami dua masalah performa terpisah: satu shard menerima 75% dari seluruh penulisan produser sehingga memicu throttling tulis, dan enam konsumer analitik independen berbagi 2 MB/s per shard sehingga latensi baca tinggi. DUA tindakan mana yang menyelesaikan kedua masalah ini? (Pilih DUA.)'
    },
    options: [
      { en: 'Switch producers to a higher-cardinality partition key to spread writes evenly across shards.', id: 'Ubah produser memakai partition key berkardinalitas lebih tinggi agar penulisan tersebar merata ke semua shard.' },
      { en: 'Extend the Kinesis Data Streams retention period from 24 hours to 30 days.', id: 'Perpanjang masa retensi Kinesis Data Streams dari 24 jam menjadi 30 hari.' },
      { en: 'Enable server-side encryption with an AWS KMS key on the Kinesis stream.', id: 'Aktifkan enkripsi sisi server memakai kunci AWS KMS pada stream Kinesis.' },
      { en: 'Register each of the six downstream applications as a Kinesis Enhanced Fan-Out consumer.', id: 'Daftarkan keenam aplikasi hilir masing-masing sebagai konsumer Kinesis Enhanced Fan-Out.' },
      { en: 'Lower the Kinesis stream shard count to consolidate writes onto fewer shards.', id: 'Kurangi jumlah shard stream Kinesis agar penulisan terkonsolidasi ke lebih sedikit shard.' }
    ],
    answer: [0, 3],
    why: {
      en: 'Using a higher-cardinality partition key eliminates the hot shard where 75% of writes concentrate, resolving write throttling. Registering each of the six consumers with Kinesis Enhanced Fan-Out gives each consumer its own dedicated 2 MB/s per-shard read throughput over HTTP/2, resolving shared read contention.',
      id: 'Memakai partition key berkardinalitas lebih tinggi menghilangkan hot shard tempat 75% penulisan menumpuk sehingga mengatasi throttling tulis. Mendaftarkan keenam konsumer ke Kinesis Enhanced Fan-Out memberi masing-masing jalur baca khusus 2 MB/s per shard lewat HTTP/2 sehingga mengatasi antrean baca bersama.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'Extending retention preserves older records for replayability; it neither fixes write skew on a hot shard nor raises per-consumer read throughput.', id: 'Memperpanjang retensi hanya untuk replay data lama, tidak memperbaiki hot shard tulis atau menambah throughput baca tiap konsumer.' },
      { en: 'Server-side KMS encryption protects records at rest and has no effect on shard write distribution or consumer read latency.', id: 'Enkripsi KMS melindungi data at rest dan tidak memengaruhi distribusi tulis shard maupun latensi baca konsumer.' },
      { en: '', id: '' },
      { en: 'Reducing shard count lowers total write capacity and worsens throttling instead of relieving a hot shard.', id: 'Mengurangi jumlah shard justru menurunkan kapasitas tulis total dan memperparah throttling.' }
    ],
    keywords: [
      ['one shard receives 75% of all producer writes', 'satu shard menerima 75% dari seluruh penulisan produser', 'Hot shard -> naikkan kardinalitas partition key'],
      ['six independent analytics consumers share 2 MB/s per shard', 'enam konsumer analitik independen berbagi 2 MB/s per shard', 'Jalur baca khusus 2 MB/s per konsumer -> Kinesis Enhanced Fan-Out']
    ],
    tip: {
      en: 'Kinesis hot shard -> higher-cardinality partition key. Multiple slow consumers -> Enhanced Fan-Out.',
      id: 'Hot shard Kinesis -> partition key berkardinalitas tinggi. Banyak konsumer lambat -> Enhanced Fan-Out.'
    }
  },
  {
    id: 'dea-m02',
    domain: 1,
    task: '1.1',
    select: 2,
    source: 'https://docs.aws.amazon.com/firehose/latest/dev/basic-deliver.html',
    q: {
      en: 'An Amazon Data Firehose delivery stream writes incoming JSON clickstream events to Amazon S3 for Amazon Athena queries. Currently, Athena queries are slow and costly because Firehose writes raw JSON and produces thousands of tiny 1 MB objects every hour. Which TWO Firehose settings resolve both issues without writing ETL jobs? (Select TWO.)',
      id: 'Sebuah delivery stream Amazon Data Firehose menulis event clickstream JSON masuk ke Amazon S3 untuk query Amazon Athena. Saat ini query Athena lambat dan mahal karena Firehose menulis JSON mentah dan menghasilkan ribuan objek kecil 1 MB tiap jam. DUA pengaturan Firehose mana yang menyelesaikan kedua masalah tanpa menulis job ETL? (Pilih DUA.)'
    },
    options: [
      { en: 'Lower the Firehose buffer size to 1 MiB and buffer interval to 60 seconds.', id: 'Turunkan buffer size Firehose menjadi 1 MiB dan buffer interval menjadi 60 detik.' },
      { en: 'Enable Firehose record format conversion to Apache Parquet using a Glue Data Catalog schema.', id: 'Aktifkan konversi format record Firehose ke Apache Parquet memakai skema Glue Data Catalog.' },
      { en: 'Enable S3 Transfer Acceleration on the destination Amazon S3 data lake bucket.', id: 'Aktifkan S3 Transfer Acceleration pada bucket data lake Amazon S3 tujuan.' },
      { en: 'Configure Firehose to write uncompressed CSV files using a custom Lambda transformation.', id: 'Konfigurasikan Firehose menulis file CSV tanpa kompresi memakai transformasi Lambda kustom.' },
      { en: 'Increase the Firehose S3 buffer size and buffer interval to emit larger files.', id: 'Naikkan buffer size dan buffer interval S3 Firehose agar menghasilkan file lebih besar.' }
    ],
    answer: [1, 4],
    why: {
      en: 'Enabling Firehose native record format conversion converts JSON to columnar Apache Parquet/ORC using an AWS Glue Data Catalog table schema (slashing Athena scan volume with zero ETL code), while increasing Firehose’s buffer size (up to 128 MiB) and buffer interval (up to 900 seconds) batches more records per object to eliminate tiny 1 MB files.',
      id: 'Mengaktifkan konversi format record bawaan Firehose mengubah JSON menjadi Apache Parquet/ORC kolumnar memakai skema AWS Glue Data Catalog (memangkas scan Athena tanpa kode ETL), sementara menaikkan buffer size (hingga 128 MiB) dan buffer interval (hingga 900 detik) menggabungkan lebih banyak record per objek sehingga menghilangkan ribuan file kecil 1 MB.'
    },
    wrong: [
      { en: 'Lowering buffer size and interval flushes files even more frequently, creating even MORE tiny S3 objects.', id: 'Menurunkan buffer size dan interval membuat Firehose menulis lebih sering sehingga file kecil di S3 justru makin banyak.' },
      { en: '', id: '' },
      { en: 'S3 Transfer Acceleration speeds up distant client uploads over CloudFront edges; it does not convert JSON to Parquet or combine small Firehose objects.', id: 'S3 Transfer Acceleration hanya mempercepat upload jarak jauh, bukan mengonversi JSON ke Parquet atau menggabungkan file kecil Firehose.' },
      { en: 'Uncompressed CSV is row-based and still expensive for Athena to scan, and writing a Lambda function violates the no-ETL-code goal.', id: 'CSV tanpa kompresi berbasis baris tetap boros scan Athena dan menulis Lambda menambah kode ETL.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['writes raw JSON', 'menulis JSON mentah', 'Konversi ke kolumnar tanpa ETL -> Firehose record format conversion (Parquet)'],
      ['thousands of tiny 1 MB objects every hour', 'ribuan objek kecil 1 MB tiap jam', 'Perbesar file output -> naikkan Firehose buffer size & buffer interval']
    ],
    tip: {
      en: 'Firehose to S3 for Athena: raw JSON -> record format conversion to Parquet; tiny files -> raise buffer size & buffer interval.',
      id: 'Firehose ke S3 untuk Athena: JSON mentah -> record format conversion ke Parquet; file kecil -> naikkan buffer size & interval.'
    }
  },
  {
    id: 'dea-m03',
    domain: 1,
    task: '1.2',
    select: 2,
    source: 'https://docs.aws.amazon.com/glue/latest/dg/monitor-continuations.html',
    q: {
      en: 'A nightly AWS Glue PySpark job reads a 10 TB partitioned Amazon S3 table cataloged in the AWS Glue Data Catalog. The team needs two optimizations: stop reprocessing previously processed files on each incremental run, and prune irrelevant historical country partitions before Glue reads any S3 files. Which TWO AWS Glue features achieve both goals? (Select TWO.)',
      id: 'Sebuah job nightly AWS Glue PySpark membaca tabel Amazon S3 terpartisi 10 TB yang terdaftar di AWS Glue Data Catalog. Tim butuh dua optimasi: hentikan pemrosesan ulang file yang sudah pernah diproses pada tiap eksekusi inkremental, dan pangkas partisi negara historis yang tidak relevan sebelum Glue membaca file S3. DUA fitur AWS Glue mana yang mencapai kedua target? (Pilih DUA.)'
    },
    options: [
      { en: 'Enable AWS Glue Job Bookmarks with transformation_ctx on the DynamicFrame reader.', id: 'Aktifkan AWS Glue Job Bookmarks dengan transformation_ctx pada pembaca DynamicFrame.' },
      { en: 'Switch the Glue worker type to G.4X and disable Glue Auto Scaling.', id: 'Ubah tipe worker Glue ke G.4X dan matikan Glue Auto Scaling.' },
      { en: 'Pass a push_down_predicate expression when creating the DynamicFrame.', id: 'Sertakan ekspresi push_down_predicate saat membuat DynamicFrame.' },
      { en: 'Call DataFrame.filter() in Spark after loading all 10 TB into executor memory.', id: 'Panggil DataFrame.filter() di Spark setelah memuat seluruh 10 TB ke memori executor.' },
      { en: 'Enable AWS Glue Continuous Logging to CloudWatch Logs for every Spark executor.', id: 'Aktifkan AWS Glue Continuous Logging ke CloudWatch Logs untuk setiap executor Spark.' }
    ],
    answer: [0, 2],
    why: {
      en: 'AWS Glue Job Bookmarks (with transformation_ctx) persist state of already-processed S3 objects so incremental runs skip old files. Passing push_down_predicate on create_dynamic_frame.from_catalog prunes irrelevant country partitions at the catalog level before Glue lists or reads S3 objects.',
      id: 'AWS Glue Job Bookmarks (dengan transformation_ctx) menyimpan status objek S3 yang sudah diproses agar eksekusi inkremental melewati file lama. Memasang push_down_predicate pada create_dynamic_frame.from_catalog memangkas partisi negara yang tidak relevan di level katalog sebelum Glue membaca objek S3.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'Using larger fixed G.4X workers increases DPU cost without preventing reprocessing or pruning unneeded S3 partitions.', id: 'Memakai worker G.4X tetap hanya menaikkan biaya DPU tanpa mencegah pengolahan ulang atau memangkas partisi S3.' },
      { en: '', id: '' },
      { en: 'Calling DataFrame.filter() after loading still reads all 10 TB from S3 before discarding unwanted country partitions.', id: 'Memanggil DataFrame.filter() setelah memuat tetap membaca seluruh 10 TB dari S3 lebih dulu.' },
      { en: 'Continuous Logging improves observability in CloudWatch Logs; it does not track processed files or prune S3 partitions.', id: 'Continuous Logging hanya membantu observabilitas log di CloudWatch, tidak melacak file terproses atau memangkas partisi.' }
    ],
    keywords: [
      ['stop reprocessing previously processed files on each incremental run', 'hentikan pemrosesan ulang file yang sudah pernah diproses pada tiap eksekusi inkremental', 'Incremental tracking -> Glue Job Bookmarks + transformation_ctx'],
      ['prune irrelevant historical country partitions before Glue reads any S3 files', 'pangkas partisi negara historis yang tidak relevan sebelum Glue membaca file S3', 'Catalog partition pruning -> push_down_predicate']
    ],
    tip: {
      en: 'Glue incremental reads -> Job Bookmarks + transformation_ctx. Glue partition pruning before S3 read -> push_down_predicate.',
      id: 'Baca inkremental Glue -> Job Bookmarks + transformation_ctx. Pangkas partisi sebelum baca S3 -> push_down_predicate.'
    }
  },
  {
    id: 'dea-m04',
    domain: 1,
    task: '1.3',
    select: 2,
    source: 'https://docs.aws.amazon.com/mwaa/latest/userguide/what-is-mwaa.html',
    q: {
      en: 'A data team is migrating 90 existing Apache Airflow Python DAGs to AWS with minimal code changes and needs automated on-call email and chat notifications whenever any DAG task fails in production. Which TWO steps together meet both requirements with the LEAST infrastructure upkeep? (Select TWO.)',
      id: 'Sebuah tim data memigrasi 90 DAG Python Apache Airflow eksisting ke AWS dengan perubahan kode minimal dan membutuhkan notifikasi email serta chat otomatis ke tim on-call setiap kali ada task DAG yang gagal di produksi. DUA langkah mana yang bersama-sama memenuhi kedua syarat dengan perawatan infrastruktur PALING sedikit? (Pilih DUA.)'
    },
    options: [
      { en: 'Rewrite all 90 Python DAGs into JSON state machines inside AWS Step Functions.', id: 'Tulis ulang seluruh 90 DAG Python menjadi state machine JSON di AWS Step Functions.' },
      { en: 'Deploy self-hosted Apache Airflow webservers and Celery workers on Amazon EC2.', id: 'Deploy webserver Apache Airflow dan worker Celery kelola sendiri di Amazon EC2.' },
      { en: 'Host the existing Python DAGs in Amazon S3 using an Amazon MWAA environment.', id: 'Taruh DAG Python eksisting di Amazon S3 menggunakan lingkungan Amazon MWAA.' },
      { en: 'Query the MWAA task logs in CloudWatch Logs Insights at the start of each shift.', id: 'Query log task MWAA di CloudWatch Logs Insights setiap awal shift.' },
      { en: 'Publish task failure alerts to Amazon SNS via Airflow callbacks or CloudWatch alarms.', id: 'Kirim alert kegagalan task ke Amazon SNS lewat callback Airflow atau alarm CloudWatch.' }
    ],
    answer: [2, 4],
    why: {
      en: 'Amazon MWAA runs managed Apache Airflow directly from your existing Python DAGs stored in Amazon S3 with minimal code changes and zero server patching. Wiring Airflow on_failure_callback (using Amazon SNS operator/boto3) or a CloudWatch alarm on MWAA Task logs to an Amazon SNS topic delivers immediate email and chat alerts on failures.',
      id: 'Amazon MWAA menjalankan Apache Airflow terkelola langsung dari file DAG Python di Amazon S3 dengan perubahan kode minimal tanpa patching server. Menghubungkan on_failure_callback Airflow atau alarm CloudWatch log Task MWAA ke topik Amazon SNS mengirim alert email dan chat otomatis saat task gagal.'
    },
    wrong: [
      { en: 'Rewriting 90 complex Python DAGs into Step Functions ASL violates the minimal-code-changes requirement.', id: 'Menulis ulang 90 DAG Python ke Step Functions ASL melanggar syarat perubahan kode minimal.' },
      { en: 'Self-hosting Airflow on EC2 adds heavy OS patching, scaling, and HA upkeep, violating the least-infrastructure-upkeep requirement.', id: 'Mengelola Airflow sendiri di EC2 menambah beban patching OS, scaling, dan HA yang besar.' },
      { en: '', id: '' },
      { en: 'Logs Insights queries started by hand help with troubleshooting, but they do not notify the on-call team when a task fails.', id: 'Query Logs Insights yang dijalankan manual berguna untuk troubleshooting, tetapi tidak memberi notifikasi ke tim on-call saat task gagal.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['migrating 90 existing Apache Airflow Python DAGs to AWS with minimal code changes', 'memigrasi 90 DAG Python Apache Airflow eksisting ke AWS dengan perubahan kode minimal', 'Managed Airflow dari S3 -> Amazon MWAA'],
      ['automated on-call email and chat notifications whenever any DAG task fails', 'notifikasi email serta chat otomatis ke tim on-call setiap kali ada task DAG yang gagal', 'Airflow callback / CloudWatch Alarm -> Amazon SNS']
    ],
    tip: {
      en: 'Managed Airflow migration -> Amazon MWAA (DAGs in S3). Automated failure alerts -> Airflow callback or CloudWatch alarm -> Amazon SNS.',
      id: 'Migrasi Airflow terkelola -> Amazon MWAA (DAG di S3). Alert kegagalan -> callback Airflow atau CloudWatch alarm -> Amazon SNS.'
    }
  },
  {
    id: 'dea-m05',
    domain: 2,
    task: '2.4',
    select: 2,
    source: 'https://docs.aws.amazon.com/redshift/latest/dg/t_Sorting_data.html',
    q: {
      en: 'In Amazon Redshift, two 5-billion-row tables (orders and shipments) are constantly joined on order_id, and nearly every analytical query filters on a narrow range of order_date (such as the last 7 days). Queries currently suffer heavy network data redistribution and scan every historical disk block. Which TWO table design settings fix both bottlenecks? (Select TWO.)',
      id: 'Di Amazon Redshift, dua tabel berukuran 5 miliar baris (orders dan shipments) terus-menerus di-join pada order_id, dan hampir semua query analitik memfilter rentang sempit order_date (seperti 7 hari terakhir). Saat ini query mengalami redistribusi data jaringan berat dan memindai semua blok disk historis. DUA pengaturan desain tabel mana yang mengatasi kedua bottleneck ini? (Pilih DUA.)'
    },
    options: [
      { en: 'Configure DISTSTYLE ALL on both 5-billion-row orders and shipments tables.', id: 'Atur DISTSTYLE ALL pada kedua tabel orders dan shipments berukuran 5 miliar baris.' },
      { en: 'Configure DISTSTYLE KEY with DISTKEY on order_id for both orders and shipments.', id: 'Atur DISTSTYLE KEY dengan DISTKEY pada order_id untuk tabel orders dan shipments.' },
      { en: 'Configure DISTSTYLE EVEN on orders and shipments to co-locate matching join keys.', id: 'Atur DISTSTYLE EVEN pada orders dan shipments agar kunci join yang cocok berada di slice sama.' },
      { en: 'Configure a COMPOUND SORTKEY starting with order_date to enable zone-map block pruning.', id: 'Atur COMPOUND SORTKEY yang diawali order_date agar zone-map block pruning bekerja.' },
      { en: 'Disable column compression encodings so Redshift reads uncompressed blocks faster.', id: 'Matikan encoding kompresi kolom agar Redshift membaca blok tanpa kompresi lebih cepat.' }
    ],
    answer: [1, 3],
    why: {
      en: 'Setting DISTSTYLE KEY with DISTKEY(order_id) on both large tables co-locates matching rows on the same Redshift slice, eliminating network redistribution during joins. Defining a COMPOUND SORTKEY led by order_date lets Redshift zone maps skip irrelevant historical disk blocks during 7-day date-range filters.',
      id: 'Mengatur DISTSTYLE KEY dengan DISTKEY(order_id) di kedua tabel besar menempatkan baris cocok di slice Redshift yang sama sehingga menghilangkan redistribusi jaringan saat join. COMPOUND SORTKEY yang diawali order_date memungkinkan zone map Redshift melompati blok disk historis saat filter rentang 7 hari.'
    },
    wrong: [
      { en: 'DISTSTYLE ALL copies an entire table onto every node. It suits only small dimension tables, never two 5-billion-row fact tables.', id: 'DISTSTYLE ALL menyalin seluruh tabel ke tiap node, hanya untuk tabel dimensi kecil bukan dua tabel fakta 5 miliar baris.' },
      { en: '', id: '' },
      { en: 'DISTSTYLE EVEN distributes rows round-robin and does NOT co-locate matching order_id rows on the same slice.', id: 'DISTSTYLE EVEN menyebar baris round-robin dan tidak menempatkan baris order_id yang cocok di slice yang sama.' },
      { en: '', id: '' },
      { en: 'Disabling column compression increases disk storage and I/O read volume, slowing queries rather than enabling block pruning.', id: 'Mematikan kompresi kolom memperbesar pemakaian disk dan I/O sehingga query makin lambat.' }
    ],
    keywords: [
      ['constantly joined on order_id', 'terus-menerus di-join pada order_id', 'Hilangkan shuffle join -> DISTSTYLE KEY (order_id) di kedua tabel'],
      ['filters on a narrow range of order_date', 'memfilter rentang sempit order_date', 'Zone-map block pruning -> COMPOUND SORTKEY(order_date)']
    ],
    tip: {
      en: 'Redshift tuning: eliminate join shuffle -> DISTKEY on join column; skip date-range blocks -> COMPOUND SORTKEY on date column.',
      id: 'Tuning Redshift: hapus shuffle join -> DISTKEY di kolom join; lompati blok tanggal -> COMPOUND SORTKEY di kolom tanggal.'
    }
  },
  {
    id: 'dea-m06',
    domain: 2,
    task: '2.3',
    select: 2,
    source: 'https://docs.aws.amazon.com/AmazonS3/latest/userguide/lifecycle-expire-general-considerations.html',
    q: {
      en: 'A data lake bucket in Amazon S3 stores nightly overwritten Parquet tables. The team has two requirements: engineers must be able to recover prior overwritten copies if a faulty ETL job corrupts a table, and overwritten historical copies older than 90 days must be purged automatically so storage bills do not grow endlessly. Which TWO S3 settings satisfy both requirements? (Select TWO.)',
      id: 'Sebuah bucket data lake Amazon S3 menyimpan tabel Parquet yang ditimpa tiap malam. Tim punya dua syarat: engineer harus bisa memulihkan salinan lama jika job ETL ber-bug merusak tabel, dan salinan lama yang tertimpa lebih dari 90 hari harus terhapus otomatis agar tagihan penyimpanan tidak membengkak terus. DUA pengaturan S3 mana yang memenuhi kedua syarat? (Pilih DUA.)'
    },
    options: [
      { en: 'Enable Amazon S3 Versioning on the curated data lake store.', id: 'Aktifkan Amazon S3 Versioning pada penyimpanan data lake terkurasi tersebut.' },
      { en: 'Enable S3 Object Lock in Compliance mode on the bucket for 10 years.', id: 'Aktifkan S3 Object Lock mode Compliance pada bucket selama 10 tahun.' },
      { en: 'Add an S3 Lifecycle rule that expires current object versions after 90 days.', id: 'Tambahkan aturan S3 Lifecycle yang menghapus current object versions setelah 90 hari.' },
      { en: 'Enable S3 Intelligent-Tiering without adding any lifecycle expiration rules.', id: 'Aktifkan S3 Intelligent-Tiering tanpa menambahkan aturan lifecycle expiration.' },
      { en: 'Add an S3 Lifecycle rule that expires noncurrent object versions after 90 days.', id: 'Tambahkan aturan S3 Lifecycle yang menghapus noncurrent object versions setelah 90 hari.' }
    ],
    answer: [0, 4],
    why: {
      en: 'Enabling Amazon S3 Versioning retains prior object copies whenever nightly ETL overwrites files, enabling instant recovery from faulty runs. Adding an S3 Lifecycle NoncurrentVersionExpiration rule after 90 days automatically deletes old overwritten copies while keeping active current versions untouched.',
      id: 'Mengaktifkan Amazon S3 Versioning menjaga salinan lama setiap kali ETL malam menimpa file agar mudah dipulihkan saat terjadi bug. Menambahkan aturan S3 Lifecycle NoncurrentVersionExpiration setelah 90 hari otomatis menghapus salinan lama yang sudah tertimpa tanpa menghapus versi aktif saat ini.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'S3 Object Lock Compliance mode for 10 years blocks purging old overwritten versions after 90 days, violating the cost-control requirement.', id: 'S3 Object Lock mode Compliance selama 10 tahun mencegah penghapusan versi lama setelah 90 hari, melanggar syarat kontrol biaya.' },
      { en: 'Expiring current versions deletes active tables still needed for analytics (and inserts delete markers rather than purging noncurrent versions).', id: 'Menghapus current versions malah menghapus tabel aktif yang masih dipakai dan tidak membersihkan noncurrent versions.' },
      { en: 'Intelligent-Tiering moves objects between storage classes for cost savings, but it never deletes overwritten versions after 90 days.', id: 'Intelligent-Tiering hanya memindahkan kelas penyimpanan dan tidak pernah menghapus versi lama setelah 90 hari.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['recover prior overwritten copies if a faulty ETL job corrupts a table', 'memulihkan salinan lama jika job ETL ber-bug merusak tabel', 'Simpan versi tertimpa -> Amazon S3 Versioning'],
      ['overwritten historical copies older than 90 days must be purged automatically', 'salinan lama yang tertimpa lebih dari 90 hari harus terhapus otomatis', 'Hapus versi lama saja -> Lifecycle NoncurrentVersionExpiration (90 hari)']
    ],
    tip: {
      en: 'Recover overwritten S3 tables + cap old version costs -> S3 Versioning + Lifecycle NoncurrentVersionExpiration rule.',
      id: 'Pulihkan tabel S3 tertimpa + cegah biaya versi lama membengkak -> S3 Versioning + Lifecycle NoncurrentVersionExpiration.'
    }
  },
  {
    id: 'dea-m07',
    domain: 2,
    task: '2.1',
    select: 2,
    source: 'https://docs.aws.amazon.com/athena/latest/ug/querying-iceberg-table-data.html',
    q: {
      en: 'An analytics team manages a 200 TB Apache Iceberg table in Amazon S3 queried via Amazon Athena. Two new requirements arise: engineers must add and rename columns safely without rewriting 200 TB of existing data files, and finance auditors must query the table exactly as it looked at last Friday’s close for month-end reconciliation. Which TWO Iceberg capabilities satisfy both requirements? (Select TWO.)',
      id: 'Tim analitik mengelola tabel Apache Iceberg 200 TB di Amazon S3 yang di-query lewat Amazon Athena. Muncul dua syarat baru: engineer harus menambah dan mengganti nama kolom dengan aman tanpa menulis ulang 200 TB file data lama, dan auditor keuangan harus men-query tabel persis seperti kondisinya pada penutupan Jumat lalu untuk rekonsiliasi akhir bulan. DUA kemampuan Iceberg mana yang memenuhi kedua syarat? (Pilih DUA.)'
    },
    options: [
      { en: 'Rewrite the full 200 TB table into a new S3 prefix via CTAS after every schema change.', id: 'Tulis ulang seluruh tabel 200 TB ke prefix S3 baru lewat CTAS tiap ada perubahan skema.' },
      { en: 'Use Iceberg schema evolution via ALTER TABLE for metadata-only field changes.', id: 'Gunakan Iceberg schema evolution lewat ALTER TABLE untuk perubahan field khusus metadata.' },
      { en: 'Use Iceberg time-travel queries with FOR TIMESTAMP AS OF or FOR VERSION AS OF.', id: 'Gunakan query Iceberg time-travel dengan FOR TIMESTAMP AS OF atau FOR VERSION AS OF.' },
      { en: 'Disable Iceberg snapshot retention so only the latest file version exists in S3.', id: 'Matikan retensi snapshot Iceberg agar hanya versi file terbaru yang ada di S3.' },
      { en: 'Convert the Apache Iceberg table back into plain Hive-partitioned CSV files in S3.', id: 'Konversi tabel Apache Iceberg kembali menjadi file CSV berpartisi Hive biasa di S3.' }
    ],
    answer: [1, 2],
    why: {
      en: 'Apache Iceberg tracks columns by unique internal IDs rather than column name or position, so ALTER TABLE schema evolution adds, drops, or renames columns purely in metadata without rewriting 200 TB of files. Iceberg snapshot time travel (SELECT ... FOR TIMESTAMP AS OF / FOR VERSION AS OF) lets auditors inspect last Friday’s exact state.',
      id: 'Apache Iceberg melacak kolom memakai ID internal unik bukan nama/posisi kolom, sehingga ALTER TABLE schema evolution menambah atau mengganti nama kolom cukup di metadata tanpa menulis ulang 200 TB file. Fitur Iceberg time travel (FOR TIMESTAMP AS OF / FOR VERSION AS OF) memungkinkan auditor melihat kondisi tabel persis seperti Jumat lalu.'
    },
    wrong: [
      { en: 'Rewriting 200 TB via CTAS violates the requirement not to rewrite existing data files and incurs massive cost.', id: 'Menulis ulang 200 TB lewat CTAS melanggar syarat tanpa menulis ulang file lama dan memakan biaya besar.' },
      { en: '', id: '' },
      { en: '', id: '' },
      { en: 'Disabling snapshot retention deletes historical snapshots, making time-travel queries to last Friday’s state impossible.', id: 'Mematikan retensi snapshot menghapus snapshot historis sehingga query time-travel ke Jumat lalu gagal.' },
      { en: 'Plain Hive CSV tables lack both safe metadata-only column renames and snapshot time-travel queries.', id: 'Tabel CSV Hive biasa tidak mendukung rename kolom khusus metadata maupun query time-travel snapshot.' }
    ],
    keywords: [
      ['add and rename columns safely without rewriting 200 TB of existing data files', 'menambah dan mengganti nama kolom dengan aman tanpa menulis ulang 200 TB file data lama', 'Metadata-only ALTER TABLE -> Iceberg schema evolution'],
      ['query the table exactly as it looked at last Friday’s close', 'men-query tabel persis seperti kondisinya pada penutupan Jumat lalu', 'FOR TIMESTAMP AS OF / FOR VERSION AS OF -> Iceberg time travel']
    ],
    tip: {
      en: 'Apache Iceberg superpowers on S3: metadata-only column add/rename -> Schema Evolution; inspect past state -> Time Travel (FOR TIMESTAMP/VERSION AS OF).',
      id: 'Keunggulan Apache Iceberg di S3: ubah kolom tanpa rewrite -> Schema Evolution; cek snapshot lalu -> Time Travel.'
    }
  },
  {
    id: 'dea-m08',
    domain: 3,
    task: '3.1',
    select: 2,
    source: 'https://docs.aws.amazon.com/athena/latest/ug/performance-tuning.html',
    q: {
      en: 'An enterprise’s Amazon Athena monthly spend doubled after analysts began querying 30 TB of uncompressed CSV sales logs in Amazon S3 and occasionally ran unfiltered SELECT * scans. Leadership needs two cost controls: shrink the bytes read by legitimate analytical queries, and automatically cancel any single query that attempts to scan too much data. Which TWO actions meet both goals? (Select TWO.)',
      id: 'Biaya bulanan Amazon Athena perusahaan naik dua kali lipat setelah analis men-query 30 TB log penjualan CSV tanpa kompresi di Amazon S3 dan kadang menjalankan SELECT * tanpa filter. Pimpinan butuh dua kontrol biaya: perkecil byte yang dibaca query analitik sah, dan batalkan otomatis query tunggal mana pun yang mencoba memindai terlalu banyak data. DUA tindakan mana yang memenuhi kedua target? (Pilih DUA.)'
    },
    options: [
      { en: 'Move the uncompressed CSV files from S3 Standard to S3 Standard-IA.', id: 'Pindahkan file CSV tanpa kompresi dari S3 Standard ke S3 Standard-IA.' },
      { en: 'Convert the CSV logs to uncompressed JSON Lines so field names stay readable.', id: 'Konversi log CSV menjadi JSON Lines tanpa kompresi agar nama field tetap terbaca.' },
      { en: 'Configure an AWS Budgets alert to email finance at the end of each billing month.', id: 'Pasang peringatan AWS Budgets untuk mengirim email ke keuangan di akhir tiap bulan tagihan.' },
      { en: 'Convert the dataset into Snappy-compressed, date-partitioned Apache Parquet files.', id: 'Konversi dataset menjadi file Apache Parquet terkompresi Snappy yang dipartisi per tanggal.' },
      { en: 'Assign query users to a dedicated Workgroup with a per-query data usage control limit.', id: 'Tempatkan pengguna query di Workgroup khusus dengan batas data usage control per query.' }
    ],
    answer: [3, 4],
    why: {
      en: 'Converting raw CSV logs to Snappy-compressed, date-partitioned Apache Parquet enables columnar projection and partition pruning, cutting Athena bytes scanned on legitimate queries dramatically. Assigning analysts to an Athena Workgroup with a per-query data usage limit automatically cancels runaway unfiltered scans before they rack up bills.',
      id: 'Mengonversi CSV mentah ke Apache Parquet terkompresi Snappy dan terpartisi tanggal mengaktifkan pembacaan selektif per kolom dan pemangkasan partisi, memangkas byte dipindai query sah secara besar. Menempatkan analis di Athena Workgroup dengan batas data usage per query membatalkan otomatis query boros tanpa filter.'
    },
    wrong: [
      { en: 'Changing S3 storage class to Standard-IA does not decrease bytes scanned by Athena and adds per-GB retrieval fees.', id: 'Memindah ke S3 Standard-IA tidak mengurangi byte yang dipindai Athena dan malah menambah biaya retrieval per GB.' },
      { en: 'Uncompressed JSON Lines is row-based and larger than CSV, increasing Athena scan costs instead of shrinking them.', id: 'JSON Lines tanpa kompresi berbasis baris dan lebih besar dari CSV sehingga biaya scan Athena justru naik.' },
      { en: 'AWS Budgets sends cost notifications after spend accumulates; it never cancels an individual runaway Athena query.', id: 'AWS Budgets hanya mengirim notifikasi biaya dan tidak membatalkan query boros Athena secara otomatis.' },
      { en: '', id: '' },
      { en: '', id: '' }
    ],
    keywords: [
      ['shrink the bytes read by legitimate analytical queries', 'perkecil byte yang dibaca query analitik sah', 'Kolumnar + kompresi + partisi -> Snappy Parquet terpartisi'],
      ['automatically cancel any single query that attempts to scan too much data', 'batalkan otomatis query tunggal mana pun yang mencoba memindai terlalu banyak data', 'Athena Workgroup per-query data usage control limit']
    ],
    tip: {
      en: 'Athena cost control pair: Parquet + compression + partitions (shrink scans) + Athena Workgroup per-query byte limit (stop runaway scans).',
      id: 'Pasangan kontrol biaya Athena: Parquet + kompresi + partisi (perkecil scan) + Workgroup per-query byte limit (hentikan scan boros).'
    }
  },
  {
    id: 'dea-m09',
    domain: 3,
    task: '3.4',
    select: 2,
    source: 'https://docs.aws.amazon.com/glue/latest/dg/glue-data-quality.html',
    q: {
      en: 'An AWS Glue Spark ETL job ingests daily vendor order files from Amazon S3 into a curated Parquet table. The pipeline must validate inline that order_id is unique and amount is greater than zero, and whenever invalid records appear, it must keep valid rows flowing into the curated table while isolating bad rows for later inspection without losing them. Which TWO steps implement this pattern? (Select TWO.)',
      id: 'Sebuah job AWS Glue Spark ETL menarik file pesanan harian vendor dari Amazon S3 ke tabel Parquet terkurasi. Pipeline harus memvalidasi inline bahwa order_id unik dan amount lebih besar dari nol, serta saat ada record tidak valid, baris valid tetap mengalir ke tabel terkurasi sementara baris rusak dipisahkan untuk diperiksa nanti tanpa hilang. DUA langkah mana yang menerapkan pola ini? (Pilih DUA.)'
    },
    options: [
      { en: 'Add an AWS Glue Data Quality Evaluate Data Quality transform using DQDL rules.', id: 'Tambahkan transformasi AWS Glue Data Quality Evaluate Data Quality memakai aturan DQDL.' },
      { en: 'Drop all failing rows silently with Spark dropna() without saving them anywhere.', id: 'Buang semua baris gagal secara diam-diam memakai Spark dropna() tanpa menyimpannya.' },
      { en: 'Configure the job to abort immediately on any single invalid row so zero rows load.', id: 'Konfigurasikan job agar langsung berhenti saat ada satu baris gagal sehingga nol baris dimuat.' },
      { en: 'Route failed rows from the quality check outcome into a separate quarantine S3 prefix.', id: 'Arahkan baris gagal dari hasil cek kualitas ke prefix karantina S3 yang terpisah.' },
      { en: 'Disable AWS Glue Job Bookmarks so bad files reprocess infinitely every night.', id: 'Matikan AWS Glue Job Bookmarks agar file rusak diproses ulang tanpa henti tiap malam.' }
    ],
    answer: [0, 3],
    why: {
      en: 'The AWS Glue Data Quality Evaluate Data Quality transform checks declarative DQDL rules (such as IsUnique and ColumnValues) inline inside the Glue Spark job and tags row-level outcomes. Splitting the output so valid rows continue to the curated table while failing rows are written to a dedicated quarantine S3 prefix ensures zero data loss and clean curated tables.',
      id: 'Transformasi AWS Glue Data Quality Evaluate Data Quality mengevaluasi aturan deklaratif DQDL (seperti IsUnique dan ColumnValues) secara inline di job Glue Spark dan menandai hasil tiap baris. Memisahkan output agar baris valid masuk ke tabel kurasi sementara baris gagal ditulis ke prefix karantina S3 menjaga tabel kurasi tetap bersih tanpa kehilangan data.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'Silently dropping bad rows with dropna() loses failing records and misses uniqueness or range rules.', id: 'Membuang baris gagal dengan dropna() menghilangkan record rusak dan tidak mengecek aturan unik atau rentang nilai.' },
      { en: 'Aborting the entire job blocks all valid vendor orders from loading, violating the requirement to keep valid rows flowing.', id: 'Menghentikan seluruh job menghalangi baris pesanan valid dimuat, melanggar syarat baris valid tetap mengalir.' },
      { en: '', id: '' },
      { en: 'Disabling Job Bookmarks causes duplicate reprocessing of old files and does not validate or quarantine bad rows.', id: 'Mematikan Job Bookmarks memicu pemrosesan ulang duplikat, bukan memvalidasi atau mengkarantina baris rusak.' }
    ],
    keywords: [
      ['validate inline that order_id is unique and amount is greater than zero', 'memvalidasi inline bahwa order_id unik dan amount lebih besar dari nol', 'Validasi DQDL inline -> AWS Glue Data Quality'],
      ['isolating bad rows for later inspection without losing them', 'baris rusak dipisahkan untuk diperiksa nanti tanpa hilang', 'Split & tulis record gagal ke prefix karantina S3']
    ],
    tip: {
      en: 'Inline Glue data validation + keep good rows moving -> Glue Data Quality (DQDL) + split failing rows to a quarantine S3 prefix.',
      id: 'Validasi data inline di Glue + pisahkan baris rusak -> Glue Data Quality (DQDL) + arahkan baris gagal ke prefix karantina S3.'
    }
  },
  {
    id: 'dea-m10',
    domain: 3,
    task: '3.3',
    select: 2,
    source: 'https://docs.aws.amazon.com/emr/latest/ManagementGuide/emr-master-core-task-nodes.html',
    q: {
      en: 'An analytics team operates a persistent Amazon EMR cluster processing 15 TB daily with HDFS storage and bursty Spark compute stages. Management wants two guarantees: cluster control and HDFS data blocks must never be lost to capacity reclamation, and burst compute stages must run at the lowest possible EC2 cost. Which TWO EMR node configurations satisfy both goals? (Select TWO.)',
      id: 'Tim analitik mengoperasikan cluster Amazon EMR persisten yang mengolah 15 TB harian dengan penyimpanan HDFS dan tahap komputasi Spark yang melonjak-lonjak. Manajemen meminta dua jaminan: kendali cluster dan blok data HDFS tidak boleh hilang karena penarikan kapasitas, dan tahap komputasi lonjakan harus berjalan dengan biaya EC2 serendah mungkin. DUA konfigurasi node EMR mana yang memenuhi kedua target? (Pilih DUA.)'
    },
    options: [
      { en: 'Run EMR primary and core nodes on Spot Instances with a 2-minute interruption handler.', id: 'Jalankan primary dan core nodes EMR di Spot Instances dengan handler interupsi 2 menit.' },
      { en: 'Run EMR task nodes on On-Demand Instances exclusively to avoid Spot savings.', id: 'Jalankan task nodes EMR khusus di On-Demand Instances tanpa memakai Spot.' },
      { en: 'Run EMR primary and core nodes on On-Demand or Reserved Instances to protect HDFS.', id: 'Jalankan primary dan core nodes EMR di On-Demand atau Reserved Instances untuk melindungi HDFS.' },
      { en: 'Run EMR task nodes on Spot Instances with instance fleets for burst savings.', id: 'Jalankan task nodes EMR di Spot Instances dengan instance fleets untuk hemat lonjakan.' },
      { en: 'Remove all core nodes from the cluster so Spark stores HDFS blocks on task nodes.', id: 'Hapus semua core nodes dari cluster agar Spark menyimpan blok HDFS di task nodes.' }
    ],
    answer: [2, 3],
    why: {
      en: 'In Amazon EMR, the primary node orchestrates cluster coordination and core nodes store HDFS blocks, so running primary and core nodes on On-Demand or Reserved Instances prevents cluster/HDFS loss. Task nodes perform stateless compute only, making them ideal for Spot Instances (especially with Instance Fleets) to cut burst compute spend sharply.',
      id: 'Di Amazon EMR, primary node mengatur koordinasi cluster dan core nodes menyimpan blok HDFS sehingga wajib memakai On-Demand atau Reserved Instances agar tidak kehilangan HDFS. Task nodes hanya menjalankan komputasi tanpa menyimpan HDFS sehingga sangat aman memakai Spot Instances (terutama dengan Instance Fleets) untuk memangkas biaya lonjakan.'
    },
    wrong: [
      { en: 'Putting primary and core nodes on Spot risks losing cluster coordination and HDFS data blocks, and 2 minutes is not enough to drain 15 TB of HDFS.', id: 'Menaruh primary dan core nodes di Spot berisiko mematikan cluster dan menghilangkan blok HDFS; 2 menit tidak cukup mengevakuasi 15 TB.' },
      { en: 'Running task nodes exclusively on On-Demand misses Spot discounts and fails the lowest burst compute cost goal.', id: 'Menjalankan task nodes hanya di On-Demand melewatkan penghematan Spot dan gagal menekan biaya komputasi lonjakan.' },
      { en: '', id: '' },
      { en: '', id: '' },
      { en: 'EMR task nodes never run HDFS DataNodes and cannot replace core nodes for HDFS storage.', id: 'Task nodes EMR tidak menjalankan HDFS DataNode dan tidak bisa menggantikan core nodes untuk menyimpan HDFS.' }
    ],
    keywords: [
      ['cluster control and HDFS data blocks must never be lost to capacity reclamation', 'kendali cluster dan blok data HDFS tidak boleh hilang karena penarikan kapasitas', 'Primary & core nodes -> On-Demand / Reserved Instances'],
      ['burst compute stages must run at the lowest possible EC2 cost', 'tahap komputasi lonjakan harus berjalan dengan biaya EC2 serendah mungkin', 'Task nodes (hanya komputasi) -> Spot Instances']
    ],
    tip: {
      en: 'EMR HDFS protection + cost optimization: Primary & Core -> On-Demand/RI; Task -> Spot Instances (with Instance Fleets).',
      id: 'Proteksi HDFS & hemat biaya EMR: Primary & Core -> On-Demand/RI; Task -> Spot Instances.'
    }
  },
  {
    id: 'dea-m11',
    domain: 4,
    task: '4.2',
    select: 2,
    source: 'https://docs.aws.amazon.com/lake-formation/latest/dg/register-encrypted.html',
    q: {
      en: 'Account A owns a curated Amazon S3 data lake table registered in AWS Lake Formation and encrypted at rest with a customer managed AWS KMS key. A data analyst role in Account B must query only non-PII columns of that table using Amazon Athena without copying data to Account B. Which TWO configurations in Account A are required? (Select TWO.)',
      id: 'Akun A memiliki tabel data lake Amazon S3 terkurasi yang terdaftar di AWS Lake Formation dan dienkripsi at rest memakai customer managed AWS KMS key. Sebuah role analis data di Akun B harus men-query hanya kolom non-PII tabel tersebut lewat Amazon Athena tanpa menyalin data ke Akun B. DUA konfigurasi mana di Akun A yang wajib dilakukan? (Pilih DUA.)'
    },
    options: [
      { en: 'Grant Account B cross-account s3:GetObject on the raw bucket while skipping Lake Formation.', id: 'Berikan s3:GetObject lintas akun ke Akun B pada bucket mentah tanpa Lake Formation.' },
      { en: 'Grant Account B cross-account Lake Formation table and column permissions via AWS RAM.', id: 'Berikan izin tabel dan kolom Lake Formation lintas akun ke Akun B lewat AWS RAM.' },
      { en: 'Allow the Account B analyst role to use kms:Decrypt in the KMS key policy.', id: 'Izinkan role analis Akun B memakai kms:Decrypt di KMS key policy.' },
      { en: 'Copy the non-PII columns nightly into a new unencrypted bucket owned by Account B.', id: 'Salin kolom non-PII tiap malam ke bucket baru tanpa enkripsi milik Akun B.' },
      { en: 'Allow the IAM role that Lake Formation uses for the S3 location to decrypt with the KMS key.', id: 'Izinkan IAM role yang dipakai Lake Formation untuk lokasi S3 melakukan dekripsi dengan KMS key.' }
    ],
    answer: [1, 4],
    why: {
      en: 'Lake Formation permissions limited to the non-PII columns are shared with Account B through AWS RAM, and Account B queries the table through a resource link. When Athena reads the data, Lake Formation supplies temporary credentials from the IAM role that registered the S3 location, so that role must be a user of the customer managed KMS key. The analysts in Account B need no S3 or KMS permission.',
      id: 'Izin Lake Formation yang dibatasi ke kolom non-PII dibagikan ke Akun B lewat AWS RAM, lalu Akun B men-query tabel lewat resource link. Saat Athena membaca data, Lake Formation memberi kredensial sementara dari IAM role yang mendaftarkan lokasi S3, sehingga role itulah yang harus menjadi pengguna customer managed KMS key. Analis di Akun B tidak butuh izin S3 maupun KMS.'
    },
    wrong: [
      { en: 'Granting raw S3 bucket access bypasses Lake Formation column-level filtering and exposes PII columns inside Parquet files.', id: 'Memberi akses bucket S3 mentah melewati filter kolom Lake Formation sehingga kolom PII ikut terbaca.' },
      { en: '', id: '' },
      { en: 'Lake Formation reads the data with the role that registered the S3 location, so the analyst role needs no permission on the KMS key.', id: 'Lake Formation membaca data memakai role yang mendaftarkan lokasi S3, jadi role analis tidak butuh izin pada KMS key.' },
      { en: 'Copying columns nightly into Account B violates the zero-data-copy requirement and drops encryption.', id: 'Menyalin kolom tiap malam ke Akun B melanggar syarat tanpa menyalin data dan menghilangkan enkripsi.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['query only non-PII columns of that table using Amazon Athena without copying data', 'men-query hanya kolom non-PII tabel tersebut lewat Amazon Athena tanpa menyalin data', 'Berbagi lintas akun + filter kolom -> Lake Formation via AWS RAM'],
      ['encrypted at rest with a customer managed AWS KMS key', 'dienkripsi at rest memakai customer managed AWS KMS key', 'Role yang mendaftarkan lokasi S3 harus boleh memakai KMS key']
    ],
    tip: {
      en: 'Encrypted table shared through Lake Formation -> column grant via AWS RAM + KMS access for the registration role, not for the analysts. Direct S3 access without Lake Formation -> the caller needs kms:Decrypt.',
      id: 'Tabel terenkripsi yang dibagikan lewat Lake Formation -> grant kolom via AWS RAM + izin KMS untuk role pendaftar, bukan analis. Akses S3 langsung tanpa Lake Formation -> pemanggil butuh kms:Decrypt.'
    }
  },
  {
    id: 'dea-m12',
    domain: 4,
    task: '4.5',
    select: 2,
    source: 'https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_policies_scps_examples.html',
    q: {
      en: 'A regulated healthcare group in AWS Organizations must enforce strict European data residency across all member accounts. Two preventive rules are mandatory: engineers must be blocked from provisioning services outside eu-central-1 and eu-west-1, and backup or storage administrators must be prevented from copying backups or S3 objects to Regions outside the EU. Which TWO controls enforce both rules? (Select TWO.)',
      id: 'Sebuah grup layanan kesehatan teregulasi di AWS Organizations harus menegakkan residensi data Eropa secara ketat di seluruh member account. Dua aturan preventif wajib berlaku: engineer harus diblokir membuat layanan di luar eu-central-1 dan eu-west-1, serta admin backup atau storage harus dicegah menyalin backup atau objek S3 ke Region di luar EU. DUA kontrol mana yang menegakkan kedua aturan? (Pilih DUA.)'
    },
    options: [
      { en: 'Attach an Organizations SCP denying actions when aws:RequestedRegion is outside eu-central-1 and eu-west-1.', id: 'Pasang Organizations SCP yang menolak aksi saat aws:RequestedRegion berada di luar eu-central-1 dan eu-west-1.' },
      { en: 'Enable AWS Config rules alone to email compliance teams after non-EU Regions receive buckets.', id: 'Aktifkan aturan AWS Config saja untuk mengirim email ke tim kepatuhan setelah Region non-EU menerima bucket.' },
      { en: 'Deny unauthorized cross-Region snapshot copies and S3 replication rules targeting non-EU destinations.', id: 'Tolak salinan snapshot lintas Region tak diizinkan dan aturan replikasi S3 menuju tujuan non-EU.' },
      { en: 'Enable Amazon S3 Cross-Region Replication from eu-central-1 to us-east-1 for backup durability.', id: 'Aktifkan Amazon S3 Cross-Region Replication dari eu-central-1 ke us-east-1 untuk durabilitas backup.' },
      { en: 'Enable Amazon CloudFront geo-restriction blocking HTTP viewers located outside Europe.', id: 'Aktifkan geo-restriction Amazon CloudFront yang memblokir pengunjung HTTP di luar Eropa.' }
    ],
    answer: [0, 2],
    why: {
      en: 'An AWS Organizations SCP denying actions when aws:RequestedRegion is not eu-central-1 or eu-west-1 prevents provisioning resources in disallowed Regions across all member accounts. Because S3 replication and AWS Backup cross-Region copy configurations are initiated from within an allowed EU Region, explicitly restricting backup copy destinations and S3 replication configurations closes the cross-Region data-exfiltration gap.',
      id: 'Organizations SCP yang menolak aksi saat aws:RequestedRegion di luar eu-central-1 dan eu-west-1 mencegah pembuatan resource di Region terlarang lintas member account. Karena konfigurasi replikasi S3 dan salinan lintas Region AWS Backup bisa dipicu dari dalam Region EU yang diizinkan, menolak tujuan salinan backup dan aturan replikasi S3 ke Region non-EU menutup celah pemindahan data lintas Region.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'AWS Config rules are detective controls that alert only after resources already exist in disallowed Regions, failing the preventive mandate.', id: 'Aturan AWS Config bersifat detektif dan baru memberi alert setelah resource terlanjur dibuat di Region terlarang.' },
      { en: '', id: '' },
      { en: 'Replicating S3 data from eu-central-1 to us-east-1 directly violates European data residency.', id: 'Mereplikasi data S3 dari eu-central-1 ke us-east-1 langsung melanggar residensi data Eropa.' },
      { en: 'CloudFront geo-restriction blocks end-user web requests by country; it does not prevent AWS engineers or backup plans from placing data outside Europe.', id: 'Geo-restriction CloudFront hanya memblokir pengunjung web, tidak mencegah engineer atau rencana backup menaruh data di luar Eropa.' }
    ],
    keywords: [
      ['blocked from provisioning services outside eu-central-1 and eu-west-1', 'diblokir membuat layanan di luar eu-central-1 dan eu-west-1', 'Guardrail Region preventif -> Organizations SCP (aws:RequestedRegion)'],
      ['prevented from copying backups or S3 objects to Regions outside the EU', 'dicegah menyalin backup atau objek S3 ke Region di luar EU', 'Batasi cross-Region AWS Backup copy & S3 replication rules']
    ],
    tip: {
      en: 'Preventive data sovereignty: Organizations SCP (aws:RequestedRegion) + explicit restrictions on cross-Region AWS Backup copies and S3 replication.',
      id: 'Data sovereignty preventif: Organizations SCP (aws:RequestedRegion) + larang salinan AWS Backup & replikasi S3 ke Region terlarang.'
    }
  }
];
