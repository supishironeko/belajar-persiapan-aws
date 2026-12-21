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
      en: 'An order management system runs on Amazon RDS for PostgreSQL and must continuously replicate inserts, updates, and hard deletes to an Amazon S3 data lake in near real time with minimal load on the primary production database. Which approach is MOST appropriate?',
      id: 'Sistem manajemen pesanan berjalan di Amazon RDS for PostgreSQL dan harus terus mereplikasi insert, update, dan hard delete ke data lake Amazon S3 secara near real-time dengan beban minimal pada database produksi utama. Pendekatan mana yang PALING tepat?'
    },
    options: [
      { en: 'Schedule an AWS Glue Spark job every 5 minutes to query updated rows via JDBC from the primary.', id: 'Jadwalkan job AWS Glue Spark tiap 5 menit untuk men-query baris terbaru via JDBC dari database utama.' },
      { en: 'Export automated RDS snapshots to Amazon S3 every hour using AWS Lambda and Step Functions.', id: 'Ekspor snapshot RDS otomatis ke Amazon S3 setiap jam memakai AWS Lambda dan Step Functions.' },
      { en: 'Use Amazon AppFlow with a scheduled connector pulling PostgreSQL tables directly into S3.', id: 'Gunakan Amazon AppFlow dengan konektor terjadwal yang menarik tabel PostgreSQL langsung ke S3.' },
      { en: 'Use AWS DMS ongoing replication with CDC from a PostgreSQL Read Replica targeting Amazon S3.', id: 'Gunakan AWS DMS ongoing replication dengan CDC dari Read Replica PostgreSQL ke target Amazon S3.' }
    ],
    answer: 3,
    why: {
      en: 'AWS DMS Change Data Capture (CDC) reads PostgreSQL logical replication transaction logs continuously to capture inserts, updates, and hard deletes in near real time and writes them to Amazon S3 (including Parquet format). Reading from a Read Replica keeps replication load off the primary OLTP instance.',
      id: 'AWS DMS Change Data Capture (CDC) membaca log transaksi logical replication PostgreSQL secara berkelanjutan untuk menangkap insert, update, dan hard delete secara near real-time ke Amazon S3 (bisa langsung Parquet). Membaca dari Read Replica menjaga database produksi utama tetap ringan.'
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
      en: 'Step Functions Express Workflows are designed for high-rate, short-duration (up to 5 minutes) event workloads (over 100,000 starts/second) and bill by execution count, duration, and memory rather than per state transition—making them dramatically cheaper than Standard Workflows at 25,000 events/second. Asynchronous Express uses at-least-once semantics and synchronous Express uses at-most-once.',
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
      en: 'Graph data structures (specifically a Directed Acyclic Graph, or DAG, of nodes and directed edges) naturally represent many-to-many ETL task dependencies without cycles as well as multi-hop upstream/downstream lineage—the same foundation used by Airflow, Spark DAGs, and Amazon Neptune.',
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
      en: 'AWS Glue Connections store reusable source/target connection metadata—including JDBC URLs, private VPC subnet/security group settings, and encrypted AWS Secrets Manager references—so both crawlers and ETL jobs share one secure configuration.',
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
      en: 'S3 Lifecycle policies automate both storage-class transitions—S3 Standard (days 0–30) to S3 Standard-IA or Glacier Instant Retrieval (days 30–90, millisecond access) to S3 Glacier Deep Archive (day 90 to 5 years, 12-hour standard retrieval)—and permanent Expiration at 5 years with zero custom code.',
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
    source: 'https://docs.aws.amazon.com/athena/latest/ug/querying-iceberg-updating-iceberg-table-data.html',
    q: {
      en: 'A European consumer app stores 100 TB of user click history in an Amazon S3 data lake. Under GDPR erasure rules, all rows for a specific user_id must be physically removed across historical partitions within 7 days without manually rewriting hundreds of plain Parquet files via custom scripts. Which design meets this requirement BEST?',
      id: 'Sebuah aplikasi konsumen di Eropa menyimpan 100 TB riwayat klik pengguna di data lake Amazon S3. Di bawah aturan penghapusan GDPR, semua baris untuk user_id tertentu harus terhapus secara fisik di seluruh partisi historis dalam 7 hari tanpa menulis ulang ratusan file Parquet biasa secara manual lewat skrip kustom. Desain mana yang PALING memenuhi syarat ini?'
    },
    options: [
      { en: 'Store plain Gzip CSV files in S3 and run S3 Lifecycle expiration rules against the bucket.', id: 'Simpan file CSV Gzip biasa di S3 lalu jalankan aturan S3 Lifecycle expiration pada bucket.' },
      { en: 'Use Apache Iceberg tables in S3, run SQL DELETE by user_id, and expire old snapshots via VACUUM.', id: 'Gunakan tabel Apache Iceberg di S3, jalankan SQL DELETE per user_id, lalu hapus snapshot lama via VACUUM.' },
      { en: 'Enable S3 Object Lock in Compliance mode so historical clickstream records follow legal rules.', id: 'Aktifkan S3 Object Lock mode Compliance agar riwayat clickstream mengikuti aturan hukum.' },
      { en: 'Run an AWS Glue crawler with DeleteBehavior set to DELETE_FROM_DATABASE across all partitions.', id: 'Jalankan AWS Glue crawler dengan DeleteBehavior DELETE_FROM_DATABASE di seluruh partisi.' }
    ],
    answer: 1,
    why: {
      en: 'Apache Iceberg supports transactional row-level SQL DELETE and MERGE on S3 data lakes via Athena, Glue, or EMR. Running VACUUM / snapshot expiration afterward physically purges unreferenced data files containing the deleted user rows to satisfy GDPR erasure.',
      id: 'Apache Iceberg mendukung SQL DELETE dan MERGE transaksional tingkat baris di data lake S3 lewat Athena, Glue, atau EMR. Menjalankan VACUUM / kedaluwarsa snapshot setelahnya benar-benar menghapus file fisik yang masih memuat baris pengguna tersebut sesuai aturan GDPR.'
    },
    wrong: [
      { en: 'S3 Lifecycle expiration removes whole objects by age, not individual user_id rows inside multi-user files.', id: 'S3 Lifecycle expiration menghapus seluruh file berdasarkan umur, bukan baris user_id tertentu di dalam file bersama.' },
      { en: '', id: '' },
      { en: 'S3 Object Lock Compliance mode prevents objects from being deleted before retention ends, blocking GDPR erasure requests.', id: 'S3 Object Lock mode Compliance justru mencegah penghapusan objek sebelum retensi habis sehingga menghalangi permintaan hapus GDPR.' },
      { en: 'Glue crawler DeleteBehavior updates catalog metadata when S3 folders disappear; it never deletes rows or S3 files.', id: 'DeleteBehavior Glue crawler hanya mengubah metadata katalog saat folder S3 hilang, tidak menghapus baris atau file di S3.' }
    ],
    keywords: [
      ['GDPR erasure rules', 'aturan penghapusan GDPR', 'Hapus baris spesifik di data lake S3 -> Apache Iceberg DELETE'],
      ['physically removed across historical partitions', 'terhapus secara fisik di seluruh partisi historis', 'Wajib VACUUM / expire snapshot lama agar file fisik bersih']
    ],
    tip: {
      en: 'GDPR row-level deletion in an S3 data lake -> Apache Iceberg SQL DELETE + VACUUM / expire old snapshots.',
      id: 'Hapus baris GDPR di data lake S3 -> Apache Iceberg SQL DELETE + VACUUM / expire snapshot lama.'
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
      en: 'Amazon Bedrock Knowledge Bases automates the entire vectorization workflow for RAG—reading documents from Amazon S3, chunking text, invoking foundation embedding models, and syncing vectors into supported stores such as OpenSearch Serverless, Aurora PostgreSQL (pgvector), or S3 Vectors with minimal code.',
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
    q: {
      en: 'An AWS Lambda function needs to submit daily aggregation SQL statements to Amazon Redshift Serverless without packaging PostgreSQL JDBC/psycopg2 drivers, managing database connections, or waiting synchronously inside Lambda for a 20-minute query to finish. Which approach should the data engineer implement?',
      id: 'Sebuah fungsi AWS Lambda perlu mengirim perintah SQL agregasi harian ke Amazon Redshift Serverless tanpa mengemas driver JDBC/psycopg2 PostgreSQL, mengelola koneksi database, atau menunggu secara sinkron di dalam Lambda selama 20 menit query selesai. Pendekatan mana yang harus diterapkan data engineer?'
    },
    options: [
      { en: 'Invoke the Amazon Redshift Data API asynchronously (via AWS SDK boto3 or Step Functions) and poll status or react to EventBridge completion events.', id: 'Panggil Amazon Redshift Data API secara asinkron (lewat AWS SDK boto3 atau Step Functions) lalu cek status atau bereaksi terhadap event selesai di EventBridge.' },
      { en: 'Increase Lambda timeout to 30 minutes and open a persistent TCP JDBC socket to Redshift.', id: 'Naikkan timeout Lambda menjadi 30 menit dan buka soket JDBC TCP persisten ke Redshift.' },
      { en: 'Write the SQL statements to an Amazon SQS queue and configure Redshift to poll SQS natively.', id: 'Tulis pernyataan SQL ke antrean Amazon SQS lalu atur Redshift untuk mem-polling SQS secara native.' },
      { en: 'Deploy an EC2 jump host running psql manually every morning.', id: 'Pasang jump host EC2 untuk menjalankan psql secara manual tiap pagi.' }
    ],
    answer: 0,
    why: {
      en: 'The Amazon Redshift Data API eliminates JDBC/ODBC drivers and connection pooling, authenticates via IAM or Secrets Manager, executes long-running SQL asynchronously (well beyond Lambda’s 15-minute limit), and emits EventBridge status events.',
      id: 'Amazon Redshift Data API meniadakan driver JDBC/ODBC dan manajemen koneksi, memakai autentikasi IAM/Secrets Manager, menjalankan SQL berdurasi panjang secara asinkron (melewati batas 15 menit Lambda), serta mengirim event status ke EventBridge.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'AWS Lambda has a hard maximum timeout of 15 minutes and cannot be raised to 30 minutes.', id: 'AWS Lambda punya batas keras timeout 15 menit dan tidak bisa dinaikkan ke 30 menit.' },
      { en: 'Redshift does not natively poll SQS queues to execute SQL queries.', id: 'Redshift tidak memiliki fitur polling antrean SQS untuk mengeksekusi SQL.' },
      { en: 'Running psql manually on EC2 defeats serverless automation and adds operational toil.', id: 'Menjalankan psql manual di EC2 tidak otomatis dan menambah beban operasional.' }
    ],
    keywords: [
      ['without packaging PostgreSQL JDBC/psycopg2 drivers', 'jalankan SQL Redshift tanpa driver JDBC/koneksi', 'Amazon Redshift Data API'],
      ['waiting synchronously inside Lambda for a 20-minute query', 'eksekusi SQL asinkron > 15 mnt Lambda', 'Redshift Data API + EventBridge / Step Functions']
    ],
    tip: {
      en: 'Run async Redshift SQL from Lambda/Step Functions with no JDBC drivers → Amazon Redshift Data API.',
      id: 'Jalankan SQL Redshift asinkron dari Lambda/Step Functions tanpa driver JDBC → Amazon Redshift Data API.'
    }
  },
  {
    id: 'dea-d3-02',
    domain: 3,
    task: '3.1',
    q: {
      en: 'A data analyst team with no Spark or Python coding experience needs to visually inspect raw S3 CSV datasets, standardize date formats, remove duplicate rows, mask email columns, and schedule the exact same reusable cleaning steps to run daily on new S3 files. Which AWS service is purpose-built for this?',
      id: 'Tim analis data tanpa pengalaman pemrograman Spark atau Python perlu memeriksa dataset CSV S3 secara visual, menyeragamkan format tanggal, menghapus baris duplikat, menyamarkan kolom email, dan menjadwalkan langkah pembersihan reusable yang sama tiap hari pada file S3 baru. Layanan AWS mana yang dirancang khusus untuk ini?'
    },
    options: [
      { en: 'Amazon EMR on EC2', id: 'Amazon EMR on EC2' },
      { en: 'AWS Batch', id: 'AWS Batch' },
      { en: 'AWS Glue DataBrew (using visual recipes and scheduled recipe jobs)', id: 'AWS Glue DataBrew (memakai visual recipes dan scheduled recipe jobs)' },
      { en: 'Amazon Kinesis Data Streams', id: 'Amazon Kinesis Data Streams' }
    ],
    answer: 2,
    why: {
      en: 'AWS Glue DataBrew is a visual, no-code data preparation tool with 250+ pre-built transformations (standardizing dates, deduplication, PII masking) saved as reusable recipes that can run on schedules as automated jobs.',
      id: 'AWS Glue DataBrew adalah alat persiapan data visual tanpa kode (no-code) dengan 250+ transformasi siap pakai (format tanggal, deduplikasi, masking PII) yang disimpan sebagai recipes dan bisa dijadwalkan otomatis.'
    },
    wrong: [
      { en: 'Amazon EMR requires writing and managing Spark/Hadoop code and cluster infrastructure.', id: 'Amazon EMR mengharuskan penulisan kode Spark/Hadoop dan pengelolaan cluster.' },
      { en: 'AWS Batch executes containerized code jobs rather than no-code visual data cleaning.', id: 'AWS Batch menjalankan kode di container, bukan pembersihan data visual tanpa kode.' },
      { en: '', id: '' },
      { en: 'Kinesis Data Streams ingests real-time streams and does not provide visual no-code CSV cleaning recipes.', id: 'Kinesis Data Streams untuk ingest streaming real-time, bukan alat pembersihan CSV visual.' }
    ],
    keywords: [
      ['no Spark or Python coding experience', 'persiapan data tanpa kode (no-code)', 'AWS Glue DataBrew'],
      ['visually inspect raw S3 CSV', 'reusable cleaning steps', 'AWS Glue DataBrew visual recipes']
    ],
    tip: {
      en: 'No-code visual data cleaning, profiling, PII masking & scheduled recipes on S3 → AWS Glue DataBrew.',
      id: 'Pembersihan data visual tanpa kode, profil, masking PII & jadwal recipes → AWS Glue DataBrew.'
    }
  },
  {
    id: 'dea-d3-03',
    domain: 3,
    task: '3.1',
    q: {
      en: 'A data engineer uploaded a new Python DAG file to the Amazon S3 DAGs folder for an Amazon MWAA environment, but the DAG never appears in the Airflow Web UI. Where should the engineer check FIRST to troubleshoot syntax or import errors in the DAG?',
      id: 'Seorang data engineer mengunggah file DAG Python baru ke folder DAG Amazon S3 untuk lingkungan Amazon MWAA, tetapi DAG tersebut tidak kunjung muncul di Airflow Web UI. Di mana engineer harus memeriksa PERTAMA kali untuk men-troubleshoot error sintaks atau impor pada DAG tersebut?'
    },
    options: [
      { en: 'Amazon S3 Access Logs for the destination data lake bucket', id: 'Amazon S3 Access Logs untuk bucket data lake tujuan' },
      { en: 'The MWAA DAG Processing and Scheduler log groups in Amazon CloudWatch Logs (plus verifying requirements.txt and S3 versioning/path)', id: 'Log group MWAA DAG Processing dan Scheduler di Amazon CloudWatch Logs (serta mengecek requirements.txt dan path/versioning S3)' },
      { en: 'AWS CloudTrail Lake management events for IAM users', id: 'Event manajemen AWS CloudTrail Lake untuk IAM user' },
      { en: 'Amazon Redshift STV_LOCKS system view', id: 'System view Amazon Redshift STV_LOCKS' }
    ],
    answer: 1,
    why: {
      en: 'Amazon MWAA publishes separate CloudWatch log groups for DAG processing, Scheduler, Worker, Task, and Web server. Checking the DAG processing and Scheduler log groups immediately reveals Python syntax errors, missing packages in requirements.txt, or import timeouts.',
      id: 'Amazon MWAA mengirim log terpisah ke Amazon CloudWatch Logs untuk DAG processing, Scheduler, Worker, Task, dan Web server. Mengecek log DAG processing dan Scheduler langsung memperlihatkan error sintaks Python, library kurang di requirements.txt, atau timeout impor.'
    },
    wrong: [
      { en: 'S3 Access Logs show HTTP access requests, not Python Airflow DAG parsing exceptions.', id: 'S3 Access Logs hanya menampilkan request HTTP S3, bukan error parsing Python DAG Airflow.' },
      { en: '', id: '' },
      { en: 'CloudTrail records AWS API calls rather than Airflow DAG parser tracebacks.', id: 'CloudTrail merekam panggilan API AWS, bukan error parser DAG Airflow.' },
      { en: 'Redshift STV_LOCKS inspects database table locks unrelated to MWAA DAG parsing.', id: 'STV_LOCKS milik Redshift dan tidak ada hubungannya dengan parsing DAG MWAA.' }
    ],
    keywords: [
      ['DAG never appears in the Airflow Web UI', 'troubleshoot DAG MWAA gagal dimuat', 'CloudWatch Logs MWAA (DAG Processing & Scheduler)'],
      ['Amazon MWAA', 'log terpisah per komponen Airflow di CloudWatch', 'MWAA CloudWatch Logs']
    ],
    tip: {
      en: 'Troubleshoot Amazon MWAA DAGs & tasks → inspect MWAA CloudWatch log groups (DAG processing, Scheduler, Worker, Task).',
      id: 'Troubleshoot DAG/task Amazon MWAA → cek CloudWatch log groups MWAA (DAG processing, Scheduler, Worker, Task).'
    }
  },
  {
    id: 'dea-d3-04',
    domain: 3,
    task: '3.1',
    q: {
      en: 'Several junior analysts use Amazon Athena to explore a 50 TB S3 data lake. Twice this month, someone accidentally ran SELECT * without a partition filter, scanning all 50 TB and generating huge Athena bills. How can a data engineer enforce a hard per-query data scan cap for the analyst team with the LEAST effort?',
      id: 'Beberapa analis junior memakai Amazon Athena untuk mengeksplorasi data lake S3 sebesar 50 TB. Dua kali bulan ini, ada yang tidak sengaja menjalankan SELECT * tanpa filter partisi sehingga memindai seluruh 50 TB dan menghasilkan tagihan Athena yang sangat besar. Bagaimana data engineer menerapkan batas keras pemindaian data per query untuk tim analis dengan usaha PALING minimal?'
    },
    options: [
      { en: 'Move all 50 TB of data to S3 Glacier Deep Archive so Athena queries fail.', id: 'Pindahkan seluruh 50 TB data ke S3 Glacier Deep Archive agar query Athena gagal.' },
      { en: 'Revoke all analyst access to Amazon Athena permanently.', id: 'Cabut seluruh akses analis ke Amazon Athena secara permanen.' },
      { en: 'Ask analysts to manually check file sizes in the S3 console before running every query.', id: 'Minta analis mengecek ukuran file manual di konsol S3 sebelum tiap query.' },
      { en: 'Assign the analysts to a dedicated Amazon Athena Workgroup configured with a per-query data usage control limit (and optional workgroup-wide threshold alarms).', id: 'Tempatkan para analis ke Amazon Athena Workgroup khusus yang dikonfigurasi dengan batas data usage control per query (plus alarm ambang batas workgroup).' }
    ],
    answer: 3,
    why: {
      en: 'Amazon Athena Workgroups let administrators enforce hard per-query byte-scanned limits (automatically canceling runaway queries) as well as workgroup-level CloudWatch usage alarms, isolating team costs effortlessly.',
      id: 'Amazon Athena Workgroups memungkinkan admin menetapkan batas keras jumlah data yang dipindai per query (otomatis membatalkan query boros) serta alarm batas workgroup, sehingga biaya tim terkendali dengan sangat mudah.'
    },
    wrong: [
      { en: 'Archiving active data to Glacier Deep Archive breaks all legitimate analytics.', id: 'Memindahkan data aktif ke Glacier Deep Archive merusak semua analitik yang sah.' },
      { en: 'Revoking Athena access stops analysts from doing their job instead of adding guardrails.', id: 'Mencabut akses sepenuhnya menghambat pekerjaan analis alih-alih memasang pagar pengaman.' },
      { en: 'Manual checks are error-prone and do not enforce a hard technical limit.', id: 'Pengecekan manual rawan kelalaian dan tidak memberikan batas teknis keras.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['accidentally ran SELECT * without a partition filter', 'query boros memindai seluruh data lake', 'Amazon Athena Workgroups'],
      ['hard per-query data scan cap', 'batas keras byte scanned per query', 'Athena Workgroup data usage limit']
    ],
    tip: {
      en: 'Prevent runaway Amazon Athena scan bills → Athena Workgroups with per-query data usage limits.',
      id: 'Cegah tagihan scan Amazon Athena membengkak → Athena Workgroups dengan batas data usage per query.'
    }
  },
  {
    id: 'dea-d3-05',
    domain: 3,
    task: '3.1',
    q: {
      en: 'An analyst needs to run a single ad-hoc SQL query in Amazon Athena that joins historical Parquet logs in Amazon S3 with live customer status records in Amazon DynamoDB and product metadata in Amazon RDS for MySQL, without copying the DynamoDB or RDS data to S3 first. Which Athena feature enables this?',
      id: 'Seorang analis perlu menjalankan satu query SQL ad-hoc di Amazon Athena yang menggabungkan log Parquet historis di Amazon S3 dengan status pelanggan live di Amazon DynamoDB serta metadata produk di Amazon RDS for MySQL, tanpa menyalin data DynamoDB atau RDS ke S3 terlebih dahulu. Fitur Athena mana yang memungkinkan ini?'
    },
    options: [
      { en: 'Amazon Athena Federated Query using pre-built AWS Lambda data source connectors for DynamoDB and MySQL', id: 'Amazon Athena Federated Query memakai konektor sumber data AWS Lambda siap pakai untuk DynamoDB dan MySQL' },
      { en: 'Amazon Athena Partition Projection', id: 'Amazon Athena Partition Projection' },
      { en: 'Amazon S3 Batch Operations', id: 'Amazon S3 Batch Operations' },
      { en: 'AWS Glue Job Bookmarks', id: 'AWS Glue Job Bookmarks' }
    ],
    answer: 0,
    why: {
      en: 'Amazon Athena Federated Query uses AWS Lambda data source connectors to query relational, non-relational, object, and custom sources (including DynamoDB, RDS, OpenSearch, and Redshift) alongside S3 in a single SQL statement.',
      id: 'Amazon Athena Federated Query menggunakan konektor sumber data berbasis AWS Lambda untuk men-query DynamoDB, RDS, OpenSearch, dan sumber lain sekaligus menggabungkannya dengan S3 dalam satu perintah SQL.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'Partition Projection optimizes S3 partition metadata lookup; it cannot query DynamoDB or RDS.', id: 'Partition Projection hanya mengoptimalkan partisi S3, tidak bisa membaca DynamoDB atau RDS.' },
      { en: 'S3 Batch Operations runs bulk actions on S3 objects and is not a federated SQL query engine.', id: 'S3 Batch Operations menjalankan aksi massal pada objek S3, bukan mesin query SQL terfederasi.' },
      { en: 'Glue Job Bookmarks track incremental ETL state and do not query live DynamoDB/RDS from Athena.', id: 'Glue Job Bookmarks hanya melacak state ETL inkremental.' }
    ],
    keywords: [
      ['joins historical Parquet logs in Amazon S3 with live customer status records in Amazon DynamoDB', 'query lintas S3 + DynamoDB + RDS dari Athena', 'Amazon Athena Federated Query'],
      ['without copying the DynamoDB or RDS data to S3', 'konektor Lambda tanpa salin data', 'Athena Federated Query']
    ],
    tip: {
      en: 'Query DynamoDB, RDS, OpenSearch, or on-prem DBs directly from Athena SQL → Athena Federated Query.',
      id: 'Query DynamoDB, RDS, OpenSearch langsung dari SQL Athena → Athena Federated Query.'
    }
  },
  {
    id: 'dea-d3-06',
    domain: 3,
    task: '3.1',
    q: {
      en: 'A data engineering team wants to convert raw monthly CSV partitions in Amazon S3 into Snappy-compressed Parquet tables using pure SQL inside Amazon Athena without writing any Spark or Python ETL scripts. Which Athena SQL statement accomplishes this directly?',
      id: 'Tim data engineering ingin mengubah partisi CSV bulanan mentah di Amazon S3 menjadi tabel Parquet terkompresi Snappy memakai SQL murni di dalam Amazon Athena tanpa menulis skrip Spark atau Python ETL apa pun. Perintah SQL Athena mana yang langsung menyelesaikan ini?'
    },
    options: [
      { en: 'MSCK REPAIR TABLE', id: 'MSCK REPAIR TABLE' },
      { en: 'SHOW CREATE TABLE', id: 'SHOW CREATE TABLE' },
      { en: 'CREATE TABLE AS SELECT (CTAS) specifying format = \'PARQUET\', write_compression = \'SNAPPY\', and partitioned_by', id: 'CREATE TABLE AS SELECT (CTAS) dengan format = \'PARQUET\', write_compression = \'SNAPPY\', dan partitioned_by' },
      { en: 'DESCRIBE FORMATTED', id: 'DESCRIBE FORMATTED' }
    ],
    answer: 2,
    why: {
      en: 'Athena CTAS (CREATE TABLE AS SELECT) and subsequent INSERT INTO statements let engineers transform CSV/JSON data into compressed, partitioned Parquet/ORC/Iceberg tables directly in S3 using standard serverless SQL.',
      id: 'Athena CTAS (CREATE TABLE AS SELECT) dan INSERT INTO berikutnya memungkinkan transformasi data CSV/JSON menjadi tabel Parquet/ORC/Iceberg terkompresi dan terpartisi langsung di S3 hanya dengan SQL serverless.'
    },
    wrong: [
      { en: 'MSCK REPAIR TABLE only syncs Hive partition metadata; it does not convert file formats.', id: 'MSCK REPAIR TABLE hanya menyinkronkan metadata partisi, tidak mengubah format file.' },
      { en: 'SHOW CREATE TABLE only prints existing table DDL.', id: 'SHOW CREATE TABLE hanya menampilkan DDL tabel yang sudah ada.' },
      { en: '', id: '' },
      { en: 'DESCRIBE FORMATTED only inspects table metadata and schema details.', id: 'DESCRIBE FORMATTED hanya menampilkan metadata dan skema tabel.' }
    ],
    keywords: [
      ['convert raw monthly CSV partitions in Amazon S3 into Snappy-compressed Parquet', 'ubah CSV ke Parquet langsung di Athena', 'Athena CTAS (CREATE TABLE AS SELECT)'],
      ['pure SQL inside Amazon Athena without writing any Spark', 'ETL ringan murni SQL di Athena', 'CTAS + INSERT INTO']
    ],
    tip: {
      en: 'Serverless SQL-only CSV/JSON → Parquet/ORC conversion in Athena → CTAS (CREATE TABLE AS SELECT) + INSERT INTO.',
      id: 'Konversi CSV/JSON → Parquet murni SQL di Athena tanpa Spark → CTAS (CREATE TABLE AS SELECT) + INSERT INTO.'
    }
  },
  {
    id: 'dea-d3-07',
    domain: 3,
    task: '3.1',
    q: {
      en: 'A Python automation script uses AWS SDK (boto3) to list 250,000 objects in an S3 data lake prefix and check the status of a newly launched AWS Glue job until it completes. Currently, the script only sees the first 1,000 S3 objects and uses a crude time.sleep(60) loop that sometimes times out or fails on API throttling. What boto3 best practices should the engineer adopt?',
      id: 'Sebuah skrip otomasi Python memakai AWS SDK (boto3) untuk mendaftar 250.000 objek di prefix data lake S3 dan memantau status job AWS Glue sampai selesai. Saat ini skrip hanya melihat 1.000 objek S3 pertama dan memakai loop kasar time.sleep(60) yang kadang timeout atau gagal kena throttling API. Best practice boto3 mana yang harus diterapkan engineer?'
    },
    options: [
      { en: 'Call list_objects_v2 once with MaxKeys=250000 and remove all error handling.', id: 'Panggil list_objects_v2 sekali dengan MaxKeys=250000 dan hapus seluruh penanganan error.' },
      { en: 'Use boto3 Paginators (get_paginator(\'list_objects_v2\')) to iterate cleanly past the 1,000-key page limit, configure standard/adaptive retries with exponential backoff, and use waiters or Step Functions sync integration for job completion.', id: 'Gunakan boto3 Paginators (get_paginator(\'list_objects_v2\')) untuk melampaui batas 1.000 key per halaman secara rapi, aktifkan retry standard/adaptive dengan exponential backoff, serta pakai waiters atau integrasi sinkron Step Functions untuk status selesai job.' },
      { en: 'Spawn 250 threads calling list_objects_v2 simultaneously without pagination tokens.', id: 'Jalankan 250 thread memanggil list_objects_v2 bersamaan tanpa token paginasi.' },
      { en: 'Hardcode AWS root access keys in the Python script to bypass S3 API pagination limits.', id: 'Tulis root access keys AWS langsung di skrip Python agar bebas batas paginasi S3.' }
    ],
    answer: 1,
    why: {
      en: 'AWS APIs like S3 list_objects_v2 cap responses at 1,000 items per page. Using boto3 Paginators handles ContinuationToken automatically, adaptive/standard retry modes handle throttling with exponential backoff, and waiters or Step Functions .sync handle completion cleanly.',
      id: 'API AWS seperti S3 list_objects_v2 membatasi 1.000 item per halaman. Memakai boto3 Paginators menangani ContinuationToken otomatis, mode retry adaptive/standard mengatasi throttling dengan backoff, dan waiters/Step Functions menangani status selesai dengan rapi.'
    },
    wrong: [
      { en: 'S3 list_objects_v2 caps MaxKeys at 1,000 regardless of passing a larger number.', id: 'S3 list_objects_v2 tetap membatasi MaxKeys maksimal 1.000 meski diberi angka lebih besar.' },
      { en: '', id: '' },
      { en: 'Spawning 250 threads without ContinuationToken just fetches the exact same first 1,000 keys 250 times and triggers throttling.', id: 'Menjalankan 250 thread tanpa token paginasi hanya mengambil 1.000 key pertama berulang kali dan memicu throttling.' },
      { en: 'Root keys never bypass API pagination limits and represent a critical security risk.', id: 'Kunci root tidak menghapus batas paginasi dan merupakan risiko keamanan fatal.' }
    ],
    keywords: [
      ['only sees the first 1,000 S3 objects', 'batas halaman API AWS', 'AWS SDK (boto3) Paginators'],
      ['fails on API throttling', 'retry otomatis & tunggu selesai', 'Adaptive/Standard retries + waiters / Step Functions']
    ],
    tip: {
      en: 'AWS SDK (boto3) production automation → Paginators (past 1,000-item pages) + built-in retries/backoff + waiters.',
      id: 'Otomasi AWS SDK (boto3) → Paginators (tembus batas 1.000 item) + built-in retry/backoff + waiters.'
    }
  },
  {
    id: 'dea-d3-08',
    domain: 3,
    task: '3.1',
    q: {
      en: 'An enterprise wants a single unified browser workspace where data engineers, SQL analysts, and ML practitioners can collaborate on shared projects—combining visual ETL, interactive SQL queries, Jupyter notebooks, business data catalog discovery, and generative AI assistance under one governance boundary. Which AWS platform provides this?',
      id: 'Sebuah perusahaan menginginkan satu ruang kerja browser terpadu tempat data engineer, analis SQL, dan praktisi ML berkolaborasi di proyek bersama—menggabungkan ETL visual, query SQL interaktif, notebook Jupyter, pencarian katalog data bisnis, dan asisten AI generatif dalam satu batas tata kelola. Platform AWS mana yang menyediakan ini?'
    },
    options: [
      { en: 'Amazon CloudFront Console', id: 'Amazon CloudFront Console' },
      { en: 'AWS Snowball Edge', id: 'AWS Snowball Edge' },
      { en: 'Amazon Route 53 Resolver', id: 'Amazon Route 53 Resolver' },
      { en: 'Amazon SageMaker Unified Studio', id: 'Amazon SageMaker Unified Studio' }
    ],
    answer: 3,
    why: {
      en: 'Amazon SageMaker Unified Studio brings together data engineering (Glue/EMR/Athena), SQL analytics (Redshift), Jupyter notebooks, ML/GenAI development, and Amazon SageMaker Catalog under unified Domains, Domain Units, and Projects.',
      id: 'Amazon SageMaker Unified Studio menyatukan data engineering (Glue/EMR/Athena), analitik SQL (Redshift), Jupyter notebooks, pengembangan ML/GenAI, dan Amazon SageMaker Catalog dalam satu tata kelola Domain, Domain Units, dan Projects.'
    },
    wrong: [
      { en: 'CloudFront Console manages CDN distributions, not collaborative data/AI workspaces.', id: 'CloudFront Console hanya untuk manajemen CDN, bukan ruang kerja kolaborasi data & AI.' },
      { en: 'Snowball Edge is a legacy physical transfer/edge appliance, not a unified browser data studio.', id: 'Snowball Edge adalah perangkat fisik lama, bukan studio data browser terpadu.' },
      { en: 'Route 53 Resolver handles hybrid DNS resolution, not analytics or notebooks.', id: 'Route 53 Resolver hanya untuk resolusi DNS hybrid.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['single unified browser workspace', 'ruang kerja terpadu data, SQL, ETL, notebook & katalog', 'Amazon SageMaker Unified Studio'],
      ['business data catalog discovery', 'integrasi SageMaker Catalog & tata kelola proyek', 'Amazon SageMaker Unified Studio']
    ],
    tip: {
      en: 'Unified collaborative workspace for ETL, SQL, notebooks, AI & SageMaker Catalog → Amazon SageMaker Unified Studio.',
      id: 'Ruang kerja terpadu untuk ETL, SQL, notebooks, AI & SageMaker Catalog → Amazon SageMaker Unified Studio.'
    }
  },
  {
    id: 'dea-d3-09',
    domain: 3,
    task: '3.2',
    q: {
      en: 'A data scientist needs to interactively explore a 3 TB Parquet dataset in Amazon S3 using PySpark inside a Jupyter notebook, starting up in seconds and paying only while notebook cells execute, without provisioning or tuning an Amazon EMR cluster. Which AWS capability fits BEST?',
      id: 'Seorang data scientist perlu mengeksplorasi dataset Parquet 3 TB di Amazon S3 secara interaktif memakai PySpark di dalam Jupyter notebook, menyala dalam hitungan detik dan hanya membayar saat sel notebook berjalan, tanpa menyiapkan atau menyetel cluster Amazon EMR. Kemampuan AWS mana yang PALING pas?'
    },
    options: [
      { en: 'Amazon Athena for Apache Spark', id: 'Amazon Athena for Apache Spark' },
      { en: 'An Amazon EMR on EC2 cluster left running 24/7', id: 'Cluster Amazon EMR on EC2 yang dibiarkan menyala 24/7' },
      { en: 'Amazon RDS for PostgreSQL with psql', id: 'Amazon RDS for PostgreSQL dengan psql' },
      { en: 'Amazon DynamoDB PartiQL editor', id: 'Editor PartiQL Amazon DynamoDB' }
    ],
    answer: 0,
    why: {
      en: 'Amazon Athena for Apache Spark launches serverless, interactive PySpark Jupyter notebooks in seconds directly against S3 and the AWS Glue Data Catalog, billing only for active DPU usage with zero cluster management.',
      id: 'Amazon Athena for Apache Spark menjalankan notebook Jupyter PySpark serverless yang menyala dalam hitungan detik langsung ke S3 dan Glue Data Catalog, hanya menagih saat dipakai tanpa mengelola cluster.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'A 24/7 EMR cluster requires cluster provisioning/tuning and incurs continuous idle hourly charges.', id: 'Cluster EMR 24/7 butuh provisioning/tuning dan memakan biaya per jam meski menganggur.' },
      { en: 'RDS PostgreSQL does not run PySpark notebooks over 3 TB of S3 Parquet files.', id: 'RDS PostgreSQL tidak menjalankan notebook PySpark di atas 3 TB Parquet S3.' },
      { en: 'DynamoDB PartiQL queries DynamoDB tables, not 3 TB S3 Parquet data lakes with PySpark.', id: 'PartiQL DynamoDB hanya untuk tabel DynamoDB, bukan eksplorasi PySpark di S3.' }
    ],
    keywords: [
      ['interactively explore a 3 TB Parquet dataset in Amazon S3 using PySpark inside a Jupyter notebook', 'notebook Jupyter PySpark serverless di S3', 'Amazon Athena for Apache Spark'],
      ['starting up in seconds', 'instan tanpa kelola cluster EMR', 'Amazon Athena for Apache Spark']
    ],
    tip: {
      en: 'Instant serverless interactive PySpark Jupyter notebooks on S3 → Amazon Athena for Apache Spark.',
      id: 'Notebook Jupyter PySpark interaktif serverless instan di S3 → Amazon Athena for Apache Spark.'
    }
  },
  {
    id: 'dea-d3-10',
    domain: 3,
    task: '3.2',
    q: {
      en: 'A retail company has 500 regional managers who open sales KPI dashboards simultaneously every Monday morning. Currently, the dashboards run live queries against Amazon Redshift and slow down other ETL workloads. The company wants fast sub-second dashboard interactions, automatic scaling for 500 concurrent users, and natural-language Q&A with serverless pricing. Which solution fits BEST?',
      id: 'Sebuah perusahaan ritel memiliki 500 manajer regional yang membuka dashboard KPI penjualan bersamaan setiap Senin pagi. Saat ini dashboard menjalankan query live ke Amazon Redshift sehingga memperlambat ETL lain. Perusahaan menginginkan interaksi dashboard sub-detik, skala otomatis untuk 500 pengguna serentak, serta tanya-jawab bahasa alami dengan model serverless. Solusi mana yang PALING pas?'
    },
    options: [
      { en: 'Run Apache Superset on a single t3.medium EC2 instance.', id: 'Jalankan Apache Superset pada satu instance EC2 t3.medium.' },
      { en: 'Email static Excel spreadsheets generated from AWS Lambda every Monday.', id: 'Kirim file Excel statis lewat email yang dibuat AWS Lambda tiap Senin.' },
      { en: 'Use Amazon Quick (QuickSight) with datasets imported into the in-memory SPICE engine (plus Q for natural-language queries).', id: 'Gunakan Amazon Quick (QuickSight) dengan dataset yang diimpor ke mesin in-memory SPICE (plus Q untuk pertanyaan bahasa alami).' },
      { en: 'Query raw CSV files directly from S3 Glacier Flexible Retrieval in real time.', id: 'Query file CSV mentah langsung dari S3 Glacier Flexible Retrieval secara real-time.' }
    ],
    answer: 2,
    why: {
      en: 'Amazon Quick (QuickSight) is a serverless BI service that scales effortlessly to thousands of users; importing datasets into its in-memory SPICE engine delivers sub-second dashboard performance while offloading Redshift completely, and Q enables natural-language BI.',
      id: 'Amazon Quick (QuickSight) adalah layanan BI serverless yang mudah diskalakan ke ribuan pengguna; memuat dataset ke mesin in-memory SPICE memberi respons dashboard sub-detik tanpa membebani Redshift, serta Q mendukung tanya-jawab bahasa alami.'
    },
    wrong: [
      { en: 'A single t3.medium EC2 running Superset is a single point of failure, requires server ops, and still hits Redshift live.', id: 'Satu EC2 t3.medium bukan serverless, rentan gagal, dan tetap memukul Redshift secara live.' },
      { en: 'Static Excel files do not offer interactive dashboards or natural-language Q&A.', id: 'File Excel statis tidak interaktif dan tidak mendukung tanya-jawab bahasa alami.' },
      { en: '', id: '' },
      { en: 'S3 Glacier Flexible Retrieval cannot be queried in real time due to minutes-to-hours restore times.', id: 'S3 Glacier Flexible Retrieval tidak bisa di-query real-time karena butuh proses restore.' }
    ],
    keywords: [
      ['500 regional managers who open sales KPI dashboards simultaneously', 'dashboard BI serverless banyak pengguna', 'Amazon Quick (QuickSight) + SPICE'],
      ['slow down other ETL workloads', 'offload query dashboard dari Redshift', 'Impor dataset ke SPICE in-memory']
    ],
    tip: {
      en: 'Serverless BI dashboards + offload DB/Redshift reads + fast concurrency → Amazon Quick (QuickSight) + SPICE.',
      id: 'Dashboard BI serverless + offload beban baca Redshift + cepat → Amazon Quick (QuickSight) + SPICE.'
    }
  },
  {
    id: 'dea-d3-11',
    domain: 3,
    task: '3.2',
    q: {
      en: 'An analyst writes a SQL query in Amazon Redshift to compute a 7-day rolling average of daily revenue per store (including the current day and the 6 preceding days ordered by sale_date). Which SQL construct accurately computes this rolling average?',
      id: 'Seorang analis menulis query SQL di Amazon Redshift untuk menghitung rata-rata bergulir (rolling average) 7 hari atas pendapatan harian per toko (mencakup hari ini dan 6 hari sebelumnya diurutkan berdasarkan sale_date). Konstruksi SQL mana yang menghitung rolling average ini secara akurat?'
    },
    options: [
      { en: 'SELECT store_id, AVG(revenue) FROM daily_sales GROUP BY store_id;', id: 'SELECT store_id, AVG(revenue) FROM daily_sales GROUP BY store_id;' },
      { en: 'SELECT store_id, sale_date, AVG(revenue) OVER (PARTITION BY store_id ORDER BY sale_date ROWS BETWEEN 6 PRECEDING AND CURRENT ROW) AS rolling_7d_avg FROM daily_sales;', id: 'SELECT store_id, sale_date, AVG(revenue) OVER (PARTITION BY store_id ORDER BY sale_date ROWS BETWEEN 6 PRECEDING AND CURRENT ROW) AS rolling_7d_avg FROM daily_sales;' },
      { en: 'SELECT store_id, MAX(revenue) FROM daily_sales HAVING COUNT(*) = 7;', id: 'SELECT store_id, MAX(revenue) FROM daily_sales HAVING COUNT(*) = 7;' },
      { en: 'SELECT DISTINCT store_id, revenue / 7 FROM daily_sales;', id: 'SELECT DISTINCT store_id, revenue / 7 FROM daily_sales;' }
    ],
    answer: 1,
    why: {
      en: 'SQL window functions with OVER (PARTITION BY store_id ORDER BY sale_date ROWS BETWEEN 6 PRECEDING AND CURRENT ROW) compute a 7-row rolling (moving) average per store without collapsing daily rows.',
      id: 'SQL window function dengan OVER (PARTITION BY store_id ORDER BY sale_date ROWS BETWEEN 6 PRECEDING AND CURRENT ROW) menghitung rata-rata bergulir 7 hari per toko tanpa menghilangkan baris harian.'
    },
    wrong: [
      { en: 'GROUP BY store_id collapses all dates into one overall average per store rather than a 7-day rolling window.', id: 'GROUP BY store_id menggabungkan semua tanggal menjadi satu rata-rata total, bukan rolling 7 hari.' },
      { en: '', id: '' },
      { en: 'MAX(revenue) with HAVING COUNT(*) = 7 does not compute a moving average and fails without GROUP BY.', id: 'MAX dengan HAVING COUNT(*)=7 tidak menghitung rata-rata bergulir dan tidak valid tanpa GROUP BY.' },
      { en: 'Dividing a single day’s revenue by 7 is not a 7-day rolling average.', id: 'Membagi pendapatan satu hari dengan 7 bukanlah rata-rata bergulir 7 hari.' }
    ],
    keywords: [
      ['7-day rolling average of daily revenue per store', 'rata-rata bergulir per grup berurutan tanggal', 'SQL Window Function (AVG OVER PARTITION BY ORDER BY ROWS BETWEEN 6 PRECEDING AND CURRENT ROW)'],
      ['ordered by sale_date', 'jendela baris terurut tanggal', 'ROWS BETWEEN 6 PRECEDING AND CURRENT ROW']
    ],
    tip: {
      en: 'Rolling / moving average in SQL → Window function: AVG(x) OVER (PARTITION BY g ORDER BY dt ROWS BETWEEN 6 PRECEDING AND CURRENT ROW).',
      id: 'Rolling / moving average di SQL → Window function: AVG(x) OVER (PARTITION BY g ORDER BY dt ROWS BETWEEN 6 PRECEDING AND CURRENT ROW).'
    }
  },
  {
    id: 'dea-d3-12',
    domain: 3,
    task: '3.2',
    q: {
      en: 'An Amazon Redshift table stores monthly revenue in long format (year, quarter, revenue) with four rows per year (Q1, Q2, Q3, Q4). Business users need a summary report with one row per year and four separate columns (q1_rev, q2_rev, q3_rev, q4_rev). Which SQL transformation converts these row values into columns?',
      id: 'Sebuah tabel Amazon Redshift menyimpan pendapatan bulanan dalam format memanjang (year, quarter, revenue) dengan empat baris per tahun (Q1, Q2, Q3, Q4). Pengguna bisnis butuh laporan ringkas dengan satu baris per tahun dan empat kolom terpisah (q1_rev, q2_rev, q3_rev, q4_rev). Transformasi SQL mana yang mengubah nilai baris ini menjadi kolom?'
    },
    options: [
      { en: 'UNPIVOT', id: 'UNPIVOT' },
      { en: 'CROSS JOIN', id: 'CROSS JOIN' },
      { en: 'DELETE and VACUUM', id: 'DELETE dan VACUUM' },
      { en: 'PIVOT (or conditional aggregation using SUM(CASE WHEN quarter = \'Q1\' THEN revenue END) grouped by year)', id: 'PIVOT (atau agregasi kondisional memakai SUM(CASE WHEN quarter = \'Q1\' THEN revenue END) dengan GROUP BY year)' }
    ],
    answer: 3,
    why: {
      en: 'Pivoting transforms distinct categorical row values (Q1–Q4) into separate output columns—accomplished in SQL via the PIVOT operator or conditional aggregation (SUM(CASE WHEN ...)) with GROUP BY.',
      id: 'Pivoting mengubah nilai kategori baris unik (Q1–Q4) menjadi kolom-kolom terpisah—dilakukan di SQL memakai operator PIVOT atau agregasi kondisional (SUM(CASE WHEN ...)) disertai GROUP BY.'
    },
    wrong: [
      { en: 'UNPIVOT does the exact opposite: converting columns back into rows.', id: 'UNPIVOT melakukan kebalikannya: mengubah kolom kembali menjadi baris.' },
      { en: 'CROSS JOIN produces a Cartesian product of two tables rather than pivoting categories into columns.', id: 'CROSS JOIN menghasilkan perkalian Kartesius dua tabel, bukan mengubah baris menjadi kolom.' },
      { en: 'DELETE and VACUUM remove rows and reclaim Redshift storage space.', id: 'DELETE dan VACUUM hanya menghapus baris dan merapikan storage Redshift.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['converts these row values into columns', 'ubah nilai baris unik jadi kolom laporan', 'SQL PIVOT / SUM(CASE WHEN ...)'],
      ['one row per year and four separate columns', 'ringkasan per tahun berbentuk kolom Q1–Q4', 'PIVOT / agregasi kondisional GROUP BY year']
    ],
    tip: {
      en: 'Rows → columns = PIVOT (or SUM(CASE WHEN ...)). Columns → rows = UNPIVOT.',
      id: 'Baris → kolom = PIVOT (atau SUM(CASE WHEN ...)). Kolom → baris = UNPIVOT.'
    }
  },
  {
    id: 'dea-d3-13',
    domain: 3,
    task: '3.2',
    q: {
      en: 'An ML team prepares tabular customer churn data from S3 and Amazon Redshift for model training in Amazon SageMaker AI. They need a visual tool specifically geared toward ML data verification—detecting class imbalance, feature bias, missing values, and outlier distributions—and exporting transformations directly into a SageMaker pipeline. Which tool fits BEST?',
      id: 'Tim ML menyiapkan data tabular customer churn dari S3 dan Amazon Redshift untuk pelatihan model di Amazon SageMaker AI. Mereka membutuhkan alat visual yang khusus diarahkan untuk verifikasi data ML—mendeteksi ketimpangan kelas, bias fitur, nilai hilang, dan distribusi outlier—serta mengekspor transformasi langsung ke pipeline SageMaker. Alat mana yang PALING cocok?'
    },
    options: [
      { en: 'Amazon SageMaker Data Wrangler', id: 'Amazon SageMaker Data Wrangler' },
      { en: 'AWS Cost Explorer', id: 'AWS Cost Explorer' },
      { en: 'Amazon Route 53 Health Checks', id: 'Amazon Route 53 Health Checks' },
      { en: 'AWS Direct Connect', id: 'AWS Direct Connect' }
    ],
    answer: 0,
    why: {
      en: 'Amazon SageMaker Data Wrangler provides visual ML data cleaning, data quality and bias/imbalance reports, feature engineering transforms, and one-click export to SageMaker Pipelines, Processing jobs, or Feature Store.',
      id: 'Amazon SageMaker Data Wrangler menyediakan pembersihan data ML visual, laporan kualitas data/bias/imbalance/outlier, feature engineering, dan ekspor langsung ke SageMaker Pipelines atau Feature Store.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'Cost Explorer analyzes AWS spend and usage, not ML dataset bias or outliers.', id: 'Cost Explorer hanya menganalisis biaya AWS, bukan bias atau outlier dataset ML.' },
      { en: 'Route 53 Health Checks monitor endpoint availability, not ML data quality.', id: 'Route 53 Health Checks memantau ketersediaan endpoint jaringan.' },
      { en: 'Direct Connect provides dedicated private hybrid network connectivity.', id: 'Direct Connect adalah jalur koneksi jaringan hybrid privat.' }
    ],
    keywords: [
      ['detecting class imbalance, feature bias, missing values, and outlier distributions', 'verifikasi & pembersihan data visual untuk ML', 'Amazon SageMaker Data Wrangler'],
      ['exporting transformations directly into a SageMaker pipeline', 'ekspor ke SageMaker Pipelines / Feature Store', 'SageMaker Data Wrangler']
    ],
    tip: {
      en: 'Visual ML data cleaning, bias/outlier reports & export to SageMaker Pipelines → Amazon SageMaker Data Wrangler.',
      id: 'Pembersihan data ML visual, laporan bias/outlier & ekspor ke SageMaker → Amazon SageMaker Data Wrangler.'
    }
  },
  {
    id: 'dea-d3-14',
    domain: 3,
    task: '3.2',
    q: {
      en: 'A data engineer wants to create a reusable SQL view in Amazon Redshift that queries both local Redshift tables and external Amazon Redshift Spectrum tables in S3, without locking the underlying table schemas when columns are altered later. Which type of view should the engineer create?',
      id: 'Seorang data engineer ingin membuat SQL view reusable di Amazon Redshift yang men-query tabel lokal Redshift sekaligus tabel eksternal Amazon Redshift Spectrum di S3, tanpa mengunci skema tabel dasar saat kolom diubah di kemudian hari. Tipe view mana yang harus dibuat engineer?'
    },
    options: [
      { en: 'A standard early-binding view referencing Spectrum directly', id: 'Standard early-binding view yang langsung mereferensikan Spectrum' },
      { en: 'An Amazon DynamoDB Global Secondary Index', id: 'Amazon DynamoDB Global Secondary Index' },
      { en: 'A Redshift late-binding view (CREATE VIEW ... WITH NO SCHEMA BINDING)', id: 'Redshift late-binding view (CREATE VIEW ... WITH NO SCHEMA BINDING)' },
      { en: 'An S3 Access Point view', id: 'S3 Access Point view' }
    ],
    answer: 2,
    why: {
      en: 'Redshift late-binding views (WITH NO SCHEMA BINDING) do not bind to underlying objects until query time—which is REQUIRED to reference Redshift Spectrum external tables and allows dropping or altering base tables without breaking view dependencies.',
      id: 'Redshift late-binding views (WITH NO SCHEMA BINDING) baru mengecek skema saat query dijalankan—hal ini WAJIB untuk mereferensikan tabel eksternal Redshift Spectrum sekaligus memudahkan perubahan skema tabel dasar tanpa error ketergantungan.'
    },
    wrong: [
      { en: 'Standard Redshift views cannot reference external Redshift Spectrum tables and block altering or dropping underlying columns.', id: 'Standard view Redshift tidak bisa mereferensikan tabel eksternal Spectrum dan mengunci perubahan kolom tabel dasar.' },
      { en: 'DynamoDB GSI is a NoSQL index, not a Redshift SQL view.', id: 'DynamoDB GSI adalah indeks NoSQL, bukan SQL view Redshift.' },
      { en: '', id: '' },
      { en: 'S3 Access Points control S3 bucket permissions and do not create SQL views.', id: 'S3 Access Points hanya mengatur izin akses bucket S3.' }
    ],
    keywords: [
      ['external Amazon Redshift Spectrum tables', 'view Redshift yang akses tabel eksternal Spectrum', 'Late-binding view (WITH NO SCHEMA BINDING)'],
      ['without locking the underlying table schemas', 'skema dicek saat query, tidak mengunci tabel dasar', 'CREATE VIEW ... WITH NO SCHEMA BINDING']
    ],
    tip: {
      en: 'Redshift view over Spectrum external tables or decoupled from base table DDL → Late-binding view (WITH NO SCHEMA BINDING).',
      id: 'View Redshift atas tabel eksternal Spectrum atau fleksibel terhadap perubahan skema → Late-binding view (WITH NO SCHEMA BINDING).'
    }
  },
  {
    id: 'dea-d3-15',
    domain: 3,
    task: '3.2',
    q: {
      en: 'A startup evaluates running analytics on provisioned Amazon EMR on EC2 versus serverless services (Amazon Athena and AWS Glue). Their workload consists of sporadic ad-hoc queries and a 15-minute daily ETL job, with a very small engineering team. Which tradeoff BEST justifies choosing serverless over provisioned here?',
      id: 'Sebuah startup mengevaluasi analitik memakai provisioned Amazon EMR on EC2 versus layanan serverless (Amazon Athena dan AWS Glue). Beban kerja mereka terdiri dari query ad-hoc sporadis dan job ETL harian 15 menit dengan tim engineering sangat kecil. Tradeoff mana yang PALING membenarkan pilihan serverless dibanding provisioned di sini?'
    },
    options: [
      { en: 'Serverless services always provide full root SSH access and custom Linux kernel tuning.', id: 'Layanan serverless selalu memberi akses root SSH penuh dan tuning kernel Linux kustom.' },
      { en: 'Serverless eliminates cluster sizing, patching, and idle-capacity costs for sporadic workloads while scaling automatically on demand, whereas provisioned shines for steady 24/7 predictable workloads or deep OS/Spark customization.', id: 'Serverless menghilangkan kebutuhan sizing cluster, patching, dan biaya kapasitas menganggur untuk beban sporadis sambil otomatis skala sesuai permintaan, sedangkan provisioned unggul untuk beban 24/7 stabil atau kustomisasi OS/Spark mendalam.' },
      { en: 'Provisioned clusters are always cheaper than serverless even when idle 23 hours a day.', id: 'Cluster provisioned selalu lebih murah dari serverless meski menganggur 23 jam sehari.' },
      { en: 'Serverless services never charge based on data scanned or DPU-hours.', id: 'Layanan serverless tidak pernah menagih berdasarkan data yang dipindai atau DPU-hours.' }
    ],
    answer: 1,
    why: {
      en: 'Serverless analytics (Athena, Glue, Redshift Serverless, EMR Serverless) shine on intermittent/unpredictable workloads and small teams by eliminating cluster management and idle billing; provisioned clusters make more sense for steady 24/7 utilization with Reserved discounts or specialized OS/runtime customization.',
      id: 'Analitik serverless (Athena, Glue, Redshift Serverless) unggul pada beban sporadis dan tim kecil karena bebas manajemen cluster dan biaya menganggur; provisioned lebih pas untuk beban stabil 24/7 (dengan diskon komitmen) atau kustomisasi OS/runtime khusus.'
    },
    wrong: [
      { en: 'Serverless abstracts away underlying servers—you do NOT get root SSH or custom kernel access.', id: 'Serverless menyembunyikan server—kamu TIDAK mendapat akses root SSH atau tuning kernel.' },
      { en: '', id: '' },
      { en: 'Paying 24/7 for a cluster used only 15 minutes a day wastes ~99% of provisioned spend.', id: 'Membayar cluster 24/7 padahal hanya dipakai 15 menit per hari sangat boros.' },
      { en: 'Serverless services DO charge per-use (e.g., per TB scanned in Athena, per DPU-second in Glue).', id: 'Layanan serverless tetap menagih sesuai pemakaian (per TB scan di Athena, per DPU-detik di Glue).' }
    ],
    keywords: [
      ['sporadic ad-hoc queries and a 15-minute daily ETL job', 'beban intermiten + tim kecil', 'Serverless (bebas biaya idle & manajemen cluster)'],
      ['tradeoff BEST justifies choosing serverless over provisioned', 'perbandingan provisioned vs serverless', 'Serverless untuk sporadis/ops minimal vs Provisioned untuk stabil 24/7/kustomisasi']
    ],
    tip: {
      en: 'Sporadic load + small team → Serverless (pay-per-use, no idle cost). Steady 24/7 or deep OS/Spark tuning → Provisioned.',
      id: 'Beban sporadis + tim kecil → Serverless (bayar sesuai pakai). Beban stabil 24/7 atau kustomisasi dalam → Provisioned.'
    }
  },
  {
    id: 'dea-d3-16',
    domain: 3,
    task: '3.3',
    q: {
      en: 'An AWS Lambda ingestion function and an AWS Glue job both write structured JSON logs to Amazon CloudWatch Logs. During an incident, a data engineer needs to quickly run ad-hoc SQL-like filter and aggregation queries across the last 2 hours of log groups to count error codes by pipeline stage without moving the logs to S3 or managing any search cluster. Which tool should they use?',
      id: 'Sebuah fungsi ingest AWS Lambda dan job AWS Glue menulis log JSON terstruktur ke Amazon CloudWatch Logs. Saat terjadi insiden, data engineer perlu cepat menjalankan query filter dan agregasi ala SQL secara ad-hoc atas 2 jam terakhir log group untuk menghitung kode error per tahap pipeline tanpa memindahkan log ke S3 atau mengelola cluster pencarian. Alat mana yang harus digunakan?'
    },
    options: [
      { en: 'Amazon Athena over S3 Glacier', id: 'Amazon Athena di atas S3 Glacier' },
      { en: 'Amazon EMR Spark batch job', id: 'Job batch Amazon EMR Spark' },
      { en: 'Amazon Redshift COPY', id: 'Amazon Redshift COPY' },
      { en: 'Amazon CloudWatch Logs Insights', id: 'Amazon CloudWatch Logs Insights' }
    ],
    answer: 3,
    why: {
      en: 'Amazon CloudWatch Logs Insights is a serverless, interactive log analytics query engine built directly on CloudWatch Log Groups that automatically discovers JSON fields and runs fast filter/stats aggregations with zero ETL or cluster setup.',
      id: 'Amazon CloudWatch Logs Insights adalah mesin query log interaktif serverless langsung di atas CloudWatch Log Groups yang otomatis mengenali field JSON dan menjalankan filter/agregasi cepat tanpa pindah data ke S3 atau kelola cluster.'
    },
    wrong: [
      { en: 'Athena queries S3 objects (not CloudWatch Log Groups directly), and Glacier cannot be queried live.', id: 'Athena men-query objek S3 (bukan langsung CloudWatch Log Groups) dan tidak bisa baca Glacier secara live.' },
      { en: 'Spinning up an EMR cluster takes minutes and requires exporting logs first—too slow for quick incident triage.', id: 'Menyalakan EMR butuh waktu dan ekspor log dulu—terlalu lambat untuk investigasi cepat.' },
      { en: 'Redshift COPY loads files from S3 rather than querying live CloudWatch Log Groups.', id: 'Redshift COPY memuat file dari S3, bukan men-query CloudWatch Log Groups.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['Amazon CloudWatch Logs', 'query langsung di log group CloudWatch', 'CloudWatch Logs Insights'],
      ['ad-hoc SQL-like filter and aggregation queries', 'investigasi log cepat tanpa pindah ke S3/cluster', 'Amazon CloudWatch Logs Insights']
    ],
    tip: {
      en: 'Fast interactive ad-hoc queries directly over CloudWatch Log Groups → CloudWatch Logs Insights.',
      id: 'Query ad-hoc interaktif cepat langsung di CloudWatch Log Groups → CloudWatch Logs Insights.'
    }
  },
  {
    id: 'dea-d3-17',
    domain: 3,
    task: '3.3',
    q: {
      en: 'An AWS Glue Spark job suddenly slows from 10 minutes to 90 minutes and occasionally crashes with executor memory errors. The data engineer needs to inspect Spark stage DAGs, shuffle spill to disk, garbage collection time, and task skew across executors. Which Glue observability feature provides this visibility?',
      id: 'Sebuah job AWS Glue Spark tiba-tiba melambat dari 10 menit menjadi 90 menit dan kadang crash karena error memori executor. Data engineer perlu memeriksa DAG stage Spark, shuffle spill ke disk, waktu garbage collection, dan task skew antar executor. Fitur observabilitas Glue mana yang memberikan visibilitas ini?'
    },
    options: [
      { en: 'Enable the AWS Glue Spark UI (writing Spark event logs to S3) along with Glue Continuous Logging and Job Metrics in CloudWatch.', id: 'Aktifkan AWS Glue Spark UI (menulis event log Spark ke S3) bersama Glue Continuous Logging dan Job Metrics di CloudWatch.' },
      { en: 'Check AWS Cost Explorer monthly billing summaries.', id: 'Cek ringkasan tagihan bulanan di AWS Cost Explorer.' },
      { en: 'Enable Amazon Macie sensitive data discovery on the Glue scripts bucket.', id: 'Aktifkan deteksi data sensitif Amazon Macie pada bucket skrip Glue.' },
      { en: 'Inspect Amazon Route 53 DNS query logs.', id: 'Periksa log query DNS Amazon Route 53.' }
    ],
    answer: 0,
    why: {
      en: 'AWS Glue Spark UI visualizes Spark stages, executor memory, GC pauses, shuffle read/write/spill, and straggler tasks, while Glue Continuous Logging streams driver/executor logs in real time to CloudWatch.',
      id: 'AWS Glue Spark UI memvisualisasikan stage Spark, memori executor, waktu GC, shuffle spill, dan task lambat (skew), sedangkan Glue Continuous Logging mengalirkan log driver/executor secara real-time ke CloudWatch.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'Cost Explorer only shows financial spend, not Spark stage execution or memory spills.', id: 'Cost Explorer hanya menampilkan pengeluaran biaya, bukan detail stage Spark atau spill memori.' },
      { en: 'Macie scans S3 objects for PII; it does not debug Spark executor OOM or shuffle skew.', id: 'Macie mendeteksi PII di S3, bukan men-debug OOM executor Spark.' },
      { en: 'Route 53 query logs track DNS lookups unrelated to Spark stage performance.', id: 'Log DNS Route 53 tidak berkaitan dengan performa stage Spark.' }
    ],
    keywords: [
      ['inspect Spark stage DAGs, shuffle spill to disk, garbage collection time, and task skew', 'debugging performa & OOM Spark di Glue', 'AWS Glue Spark UI'],
      ['AWS Glue Spark job', 'log real-time + metrik executor', 'Glue Spark UI + Continuous Logging']
    ],
    tip: {
      en: 'Debug slow stages, shuffle spill, GC, and executor OOM in AWS Glue → Glue Spark UI + Continuous Logging.',
      id: 'Debug stage lambat, shuffle spill, GC & OOM di AWS Glue → Glue Spark UI + Continuous Logging.'
    }
  },
  {
    id: 'dea-d3-18',
    domain: 3,
    task: '3.3',
    q: {
      en: 'A security incident occurs when someone modifies an AWS Glue Data Catalog table definition and deletes a critical Glue ETL job in production. Which AWS service tracks WHO performed those API calls, WHEN they happened, and from WHICH source IP address?',
      id: 'Sebuah insiden keamanan terjadi saat seseorang mengubah definisi tabel AWS Glue Data Catalog dan menghapus job AWS Glue ETL penting di produksi. Layanan AWS mana yang melacak SIAPA yang melakukan panggilan API tersebut, KAPAN terjadinya, dan dari alamat IP sumber MANA?'
    },
    options: [
      { en: 'Amazon CloudWatch Metrics', id: 'Amazon CloudWatch Metrics' },
      { en: 'Amazon Quick (QuickSight)', id: 'Amazon Quick (QuickSight)' },
      { en: 'AWS CloudTrail', id: 'AWS CloudTrail' },
      { en: 'AWS Glue DataBrew', id: 'AWS Glue DataBrew' }
    ],
    answer: 2,
    why: {
      en: 'AWS CloudTrail records all AWS API calls (such as UpdateTable and DeleteJob in Glue) including IAM principal identity, timestamp, request parameters, and source IP address for auditing and forensics.',
      id: 'AWS CloudTrail merekam seluruh panggilan API AWS (seperti UpdateTable dan DeleteJob di Glue) lengkap dengan identitas IAM principal, timestamp, parameter request, dan alamat IP sumber untuk audit dan forensik.'
    },
    wrong: [
      { en: 'CloudWatch Metrics track numeric performance telemetry (CPU, DPU, duration), not who called an AWS API.', id: 'CloudWatch Metrics melacak angka metrik performa, bukan identitas pemanggil API AWS.' },
      { en: 'Quick (QuickSight) is a BI dashboard tool and does not record AWS API audit trails.', id: 'Quick (QuickSight) adalah alat BI, bukan perekam audit panggilan API AWS.' },
      { en: '', id: '' },
      { en: 'Glue DataBrew prepares data visually and does not audit account-level API activity.', id: 'Glue DataBrew untuk pembersihan data visual, bukan audit API akun.' }
    ],
    keywords: [
      ['tracks WHO performed those API calls, WHEN they happened, and from WHICH source IP', 'jejak audit panggilan API AWS', 'AWS CloudTrail'],
      ['modifies an AWS Glue Data Catalog table definition', 'perubahan API resource AWS', 'AWS CloudTrail Management Events']
    ],
    tip: {
      en: 'Who called what AWS API, when, and from where → AWS CloudTrail.',
      id: 'Siapa memanggil API AWS apa, kapan, dan dari mana → AWS CloudTrail.'
    }
  },
  {
    id: 'dea-d3-19',
    domain: 3,
    task: '3.3',
    q: {
      en: 'An operations team monitors pipeline metrics across Amazon CloudWatch (Glue, Kinesis, Redshift), Amazon Managed Service for Prometheus (EMR on EKS), and Amazon OpenSearch Service. They want one managed, unified visualization portal to build interactive operational dashboards combining all of these data sources with minimal server upkeep. Which service should they deploy?',
      id: 'Tim operasional memantau metrik pipeline lintas Amazon CloudWatch (Glue, Kinesis, Redshift), Amazon Managed Service for Prometheus (EMR on EKS), dan Amazon OpenSearch Service. Mereka menginginkan satu portal visualisasi terkelola yang terpadu untuk membangun dashboard operasional interaktif dari seluruh sumber data tersebut dengan perawatan server minimal. Layanan mana yang harus dipakai?'
    },
    options: [
      { en: 'AWS Glue Data Catalog', id: 'AWS Glue Data Catalog' },
      { en: 'Amazon Managed Grafana', id: 'Amazon Managed Grafana' },
      { en: 'AWS Schema Conversion Tool', id: 'AWS Schema Conversion Tool' },
      { en: 'Amazon AppFlow', id: 'Amazon AppFlow' }
    ],
    answer: 1,
    why: {
      en: 'Amazon Managed Grafana is a fully managed observability dashboarding service with native plugins for CloudWatch, Amazon Managed Service for Prometheus, OpenSearch, Athena, and Redshift.',
      id: 'Amazon Managed Grafana adalah layanan dashboard observabilitas terkelola penuh dengan plugin native untuk CloudWatch, Prometheus, OpenSearch, Athena, dan Redshift.'
    },
    wrong: [
      { en: 'Glue Data Catalog stores table schemas, not observability dashboards.', id: 'Glue Data Catalog menyimpan skema tabel, bukan portal dashboard monitoring.' },
      { en: '', id: '' },
      { en: 'AWS SCT converts database schemas and does not visualize operational metrics.', id: 'AWS SCT untuk konversi skema database, bukan dashboard metrik.' },
      { en: 'AppFlow moves SaaS data to AWS rather than building multi-source monitoring dashboards.', id: 'AppFlow untuk integrasi data SaaS, bukan dashboard observabilitas.' }
    ],
    keywords: [
      ['unified visualization portal to build interactive operational dashboards combining all of these data sources', 'dashboard observabilitas multi-sumber (CloudWatch + Prometheus + OpenSearch)', 'Amazon Managed Grafana'],
      ['minimal server upkeep', 'Grafana terkelola penuh', 'Amazon Managed Grafana']
    ],
    tip: {
      en: 'Unified managed operational dashboards across CloudWatch + Prometheus + OpenSearch → Amazon Managed Grafana.',
      id: 'Dashboard observabilitas terpadu lintas CloudWatch + Prometheus + OpenSearch → Amazon Managed Grafana.'
    }
  },
  {
    id: 'dea-d3-20',
    domain: 3,
    task: '3.3',
    q: {
      en: 'A streaming pipeline consumes Amazon Kinesis Data Streams via AWS Lambda. Management wants an immediate automated alert whenever consumers start falling more than 60 seconds behind real-time ingestion so engineers can scale capacity before data ages out. Which CloudWatch metric should the alarm monitor?',
      id: 'Sebuah pipeline streaming mengonsumsi Amazon Kinesis Data Streams lewat AWS Lambda. Manajemen menginginkan alert otomatis segera begitu konsumer tertinggal lebih dari 60 detik di belakang ingest real-time agar engineer bisa menskalakan kapasitas sebelum data kadaluwarsa. Metrik CloudWatch mana yang harus dipantau oleh alarm?'
    },
    options: [
      { en: 'S3 BucketSizeBytes', id: 'S3 BucketSizeBytes' },
      { en: 'EC2 CPUCreditBalance', id: 'EC2 CPUCreditBalance' },
      { en: 'RDS FreeStorageSpace', id: 'RDS FreeStorageSpace' },
      { en: 'GetRecords.IteratorAgeMilliseconds (or Lambda IteratorAge) exceeding 60,000 ms, triggering an Amazon SNS notification', id: 'GetRecords.IteratorAgeMilliseconds (atau Lambda IteratorAge) melebihi 60.000 ms, lalu memicu notifikasi Amazon SNS' }
    ],
    answer: 3,
    why: {
      en: 'IteratorAge (GetRecords.IteratorAgeMilliseconds in Kinesis / IteratorAge in Lambda) measures the age of the last record processed in milliseconds—rising values directly indicate consumer lag behind real-time ingestion.',
      id: 'IteratorAge (GetRecords.IteratorAgeMilliseconds di Kinesis / IteratorAge di Lambda) mengukur umur record terakhir yang diproses dalam milidetik—angka yang naik langsung menandakan konsumer tertinggal dari arus ingest real-time.'
    },
    wrong: [
      { en: 'S3 BucketSizeBytes measures stored object volume, not Kinesis consumer lag.', id: 'S3 BucketSizeBytes mengukur ukuran penyimpanan bucket, bukan keterlambatan konsumer Kinesis.' },
      { en: 'CPUCreditBalance applies to burstable T-family EC2 instances, not Kinesis/Lambda.', id: 'CPUCreditBalance hanya milik instance EC2 famili T, bukan Kinesis/Lambda.' },
      { en: 'FreeStorageSpace monitors RDS disk capacity, not streaming lag.', id: 'FreeStorageSpace memantau kapasitas disk RDS, bukan lag streaming.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['consumers start falling more than 60 seconds behind real-time ingestion', 'konsumer Kinesis tertinggal (lag)', 'IteratorAge / GetRecords.IteratorAgeMilliseconds'],
      ['immediate automated alert', 'notifikasi alarm CloudWatch', 'CloudWatch Alarm → Amazon SNS']
    ],
    tip: {
      en: 'Detect Kinesis / DynamoDB Streams consumer lag → CloudWatch Alarm on IteratorAge → SNS.',
      id: 'Deteksi keterlambatan konsumer Kinesis / DynamoDB Streams → CloudWatch Alarm pada IteratorAge → SNS.'
    }
  },
  {
    id: 'dea-d3-21',
    domain: 3,
    task: '3.3',
    q: {
      en: 'A transient Amazon EMR cluster runs nightly Spark ETL steps and terminates automatically upon failure or completion. Lately, one step fails intermittently, but because the EC2 instances terminate right away, engineers cannot inspect the YARN container and stderr logs. What EMR configuration preserves these logs reliably?',
      id: 'Sebuah cluster Amazon EMR sementara (transient) menjalankan step Spark ETL malam hari dan langsung mati otomatis setelah selesai atau gagal. Belakangan satu step gagal sesekali, namun karena instance EC2 langsung dimatikan, engineer tidak bisa melihat log YARN container dan stderr. Konfigurasi EMR mana yang menyimpan log ini secara andal?'
    },
    options: [
      { en: 'Configure an Amazon S3 Log URI on the EMR cluster (plus persistent Application UI / Spark History Server) so EMR continuously archives step, YARN, and Spark logs to S3 before termination.', id: 'Konfigurasikan Amazon S3 Log URI pada cluster EMR (plus persistent Application UI / Spark History Server) agar EMR terus mengarsipkan log step, YARN, dan Spark ke S3 sebelum cluster dimatikan.' },
      { en: 'SSH into every Task node during the night and copy /var/log to a developer laptop.', id: 'SSH ke tiap Task node di tengah malam dan salin /var/log ke laptop developer.' },
      { en: 'Keep every failed transient EMR cluster running indefinitely.', id: 'Biarkan setiap cluster EMR transient yang gagal menyala selamanya.' },
      { en: 'Store YARN logs inside Amazon DynamoDB items.', id: 'Simpan log YARN di dalam item Amazon DynamoDB.' }
    ],
    answer: 0,
    why: {
      en: 'Enabling an S3 Log URI in Amazon EMR automatically pushes step, controller, stderr/stdout, and YARN container logs to S3 every 5 minutes, and EMR persistent Application UIs let engineers inspect Spark History UI even after the cluster terminates.',
      id: 'Mengaktifkan S3 Log URI di Amazon EMR otomatis mengirim log step, controller, stderr/stdout, dan container YARN ke S3 tiap 5 menit, dan EMR persistent Application UI memungkinkan inspeksi Spark UI meski cluster sudah mati.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'Manual SSH copying is impossible when clusters auto-terminate and does not scale.', id: 'Salin manual lewat SSH mustahil saat cluster langsung mati otomatis dan tidak skalabel.' },
      { en: 'Leaving failed clusters running wastes compute cost indefinitely.', id: 'Membiarkan cluster gagal menyala terus memboroskan biaya komputasi.' },
      { en: 'EMR does not write YARN container logs directly to DynamoDB.', id: 'EMR tidak menulis log container YARN ke DynamoDB.' }
    ],
    keywords: [
      ['EC2 instances terminate right away, engineers cannot inspect the YARN container', 'log EMR hilang saat cluster transient mati', 'EMR S3 Log URI + Persistent Spark UI'],
      ['transient Amazon EMR cluster', 'arsip log otomatis sebelum cluster mati', 'S3 Log URI']
    ],
    tip: {
      en: 'Preserve transient EMR step & YARN logs after cluster termination → configure EMR S3 Log URI (+ persistent Spark UI).',
      id: 'Simpan log step & YARN cluster EMR sementara setelah mati → pasang EMR S3 Log URI (+ persistent Spark UI).'
    }
  },
  {
    id: 'dea-d3-22',
    domain: 3,
    task: '3.3',
    q: {
      en: 'An engineering team stores 5 years of archived application and ETL audit logs as compressed JSON/Parquet files in Amazon S3 (12 TB total). Auditors need to run occasional SQL queries over those historical S3 logs once a month at the LOWEST cost without keeping a search cluster running 24/7. Which service should they use?',
      id: 'Tim engineering menyimpan 5 tahun log audit aplikasi dan ETL yang diarsipkan dalam file JSON/Parquet terkompresi di Amazon S3 (total 12 TB). Auditor perlu menjalankan query SQL sesekali atas log historis S3 tersebut sebulan sekali dengan biaya TERENDAH tanpa menyalakan cluster pencarian 24/7. Layanan mana yang harus mereka pakai?'
    },
    options: [
      { en: 'Amazon OpenSearch Service Provisioned with 10 r6g.2xlarge data nodes', id: 'Amazon OpenSearch Service Provisioned dengan 10 data node r6g.2xlarge' },
      { en: 'Amazon Redshift Provisioned RA3 running 24/7', id: 'Amazon Redshift Provisioned RA3 yang menyala 24/7' },
      { en: 'Amazon Athena querying the partitioned S3 audit logs directly (pay only per TB scanned)', id: 'Amazon Athena yang men-query log audit S3 terpartisi secara langsung (bayar hanya per TB yang dipindai)' },
      { en: 'Amazon MemoryDB', id: 'Amazon MemoryDB' }
    ],
    answer: 2,
    why: {
      en: 'For infrequent monthly SQL queries over archived S3 logs, Amazon Athena is completely serverless with zero idle cluster fees—you pay only for the compressed, partitioned bytes actually scanned.',
      id: 'Untuk query SQL bulanan yang jarang atas log arsip di S3, Amazon Athena sepenuhnya serverless tanpa biaya cluster menganggur—kamu hanya membayar jumlah byte terkompresi/terpartisi yang benar-benar dipindai.'
    },
    wrong: [
      { en: 'Running 10 OpenSearch nodes 24/7 for once-a-month queries is extremely expensive.', id: 'Menyalakan 10 node OpenSearch 24/7 hanya untuk query sebulan sekali sangat boros.' },
      { en: 'A 24/7 Provisioned Redshift cluster incurs constant hourly costs for idle time.', id: 'Cluster Redshift Provisioned 24/7 memakan biaya per jam terus-menerus saat menganggur.' },
      { en: '', id: '' },
      { en: 'MemoryDB is an in-memory key-value database unsuitable for 12 TB archived audit log queries.', id: 'MemoryDB adalah database in-memory key-value yang tidak cocok untuk arsip log 12 TB.' }
    ],
    keywords: [
      ['archived application and ETL audit logs', 'log historis di S3', 'Amazon Athena'],
      ['once a month at the LOWEST cost without keeping a search cluster running', 'query SQL jarang & paling hemat', 'Amazon Athena (pay per TB scanned)']
    ],
    tip: {
      en: 'Infrequent SQL audit queries over archived S3 logs at lowest cost → Amazon Athena.',
      id: 'Query SQL audit sesekali atas log arsip di S3 paling hemat → Amazon Athena.'
    }
  },
  {
    id: 'dea-d3-23',
    domain: 3,
    task: '3.3',
    q: {
      en: 'A compliance team requires all application logs written to Amazon CloudWatch Logs by ETL pipelines to be continuously streamed and archived into a centralized Amazon S3 audit bucket in near real time for 7-year retention, with minimal custom code. Which integration achieves this?',
      id: 'Tim kepatuhan mewajibkan semua log aplikasi yang ditulis ke Amazon CloudWatch Logs oleh pipeline ETL dialirkan secara kontinu dan diarsipkan ke bucket audit Amazon S3 terpusat secara near real-time untuk retensi 7 tahun, dengan kode kustom minimal. Integrasi mana yang mencapai ini?'
    },
    options: [
      { en: 'Manually click Export to S3 in the CloudWatch console every hour.', id: 'Klik Export to S3 secara manual di konsol CloudWatch setiap jam.' },
      { en: 'Configure a CloudWatch Logs Subscription Filter delivering log events directly to an Amazon Data Firehose delivery stream targeting the centralized Amazon S3 audit bucket.', id: 'Konfigurasikan CloudWatch Logs Subscription Filter yang mengirim event log langsung ke delivery stream Amazon Data Firehose menuju bucket audit Amazon S3 terpusat.' },
      { en: 'Attach an Amazon EFS volume to CloudWatch Logs.', id: 'Pasang volume Amazon EFS ke CloudWatch Logs.' },
      { en: 'Run AWS DMS from CloudWatch Logs to S3.', id: 'Jalankan AWS DMS dari CloudWatch Logs ke S3.' }
    ],
    answer: 1,
    why: {
      en: 'CloudWatch Logs Subscription Filters stream incoming log events in near real time directly into Amazon Data Firehose (which buffers, compresses, and delivers them to S3 automatically) with zero custom code.',
      id: 'CloudWatch Logs Subscription Filters mengalirkan event log masuk secara near real-time langsung ke Amazon Data Firehose (yang otomatis melakukan buffer, kompresi, dan pengiriman ke S3) tanpa kode kustom.'
    },
    wrong: [
      { en: 'Manual console exports are not continuous, near real-time, or operationally scalable.', id: 'Ekspor manual di konsol tidak kontinu, bukan near real-time, dan tidak skalabel.' },
      { en: '', id: '' },
      { en: 'EFS cannot be mounted to CloudWatch Logs.', id: 'EFS tidak bisa di-mount ke CloudWatch Logs.' },
      { en: 'AWS DMS migrates databases, not CloudWatch Log Groups.', id: 'AWS DMS untuk migrasi database, bukan log CloudWatch.' }
    ],
    keywords: [
      ['CloudWatch Logs', 'sumber log aplikasi ETL', 'CloudWatch Logs Subscription Filter'],
      ['continuously streamed and archived into a centralized Amazon S3', 'aliran near real-time ke S3 tanpa kode', 'Subscription Filter → Amazon Data Firehose → S3']
    ],
    tip: {
      en: 'Continuous near real-time export of CloudWatch Logs to S3/OpenSearch → Subscription Filter → Amazon Data Firehose.',
      id: 'Ekspor kontinu near real-time CloudWatch Logs ke S3/OpenSearch → Subscription Filter → Amazon Data Firehose.'
    }
  },
  {
    id: 'dea-d3-24',
    domain: 3,
    task: '3.4',
    q: {
      en: 'An AWS Glue ETL pipeline processes daily financial transactions from S3 before loading them into a curated Parquet table. The data engineer must validate inline during the Glue job that transaction_id is unique, amount > 0, and customer_id has zero nulls—automatically failing the job or quarantining invalid rows if rules fail. Which AWS feature is built for this?',
      id: 'Sebuah pipeline AWS Glue ETL memproses transaksi keuangan harian dari S3 sebelum dimuat ke tabel Parquet olahan. Data engineer harus memvalidasi langsung (inline) saat job Glue berjalan bahwa transaction_id unik, amount > 0, dan customer_id tidak boleh null—otomatis menggagalkan job atau mengkarantina baris tak valid jika aturan dilanggar. Fitur AWS mana yang dibuat untuk ini?'
    },
    options: [
      { en: 'Amazon S3 Transfer Acceleration', id: 'Amazon S3 Transfer Acceleration' },
      { en: 'AWS Glue Job Bookmarks', id: 'AWS Glue Job Bookmarks' },
      { en: 'Amazon CloudFront Origin Access Control', id: 'Amazon CloudFront Origin Access Control' },
      { en: 'AWS Glue Data Quality using DQDL rules (e.g., IsUnique, IsComplete, ColumnValues) evaluated inline inside the Glue ETL job', id: 'AWS Glue Data Quality memakai aturan DQDL (mis. IsUnique, IsComplete, ColumnValues) yang dievaluasi inline di dalam job Glue ETL' }
    ],
    answer: 3,
    why: {
      en: 'AWS Glue Data Quality uses declarative DQDL rules (IsUnique, IsComplete, ColumnValues, RowCount, etc.) directly inside Glue ETL pipelines or on Glue Data Catalog tables, with built-in actions to stop pipelines or route failed records to a quarantine location.',
      id: 'AWS Glue Data Quality memakai aturan deklaratif DQDL (IsUnique, IsComplete, ColumnValues, RowCount) langsung di dalam job Glue ETL maupun tabel Glue Catalog, lengkap dengan aksi otomatis menghentikan pipeline atau memisahkan baris rusak ke karantina.'
    },
    wrong: [
      { en: 'S3 Transfer Acceleration speeds up file uploads and does not validate data quality.', id: 'S3 Transfer Acceleration mempercepat upload, tidak memvalidasi kualitas isi data.' },
      { en: 'Glue Job Bookmarks prevent reprocessing old files; they do not evaluate column value or null rules.', id: 'Glue Job Bookmarks hanya mencegah pemrosesan ulang file lama, bukan mengecek aturan kolom/null.' },
      { en: 'CloudFront OAC restricts S3 access to CloudFront and has nothing to do with data quality rules.', id: 'CloudFront OAC mengatur akses S3 dari CloudFront, bukan kualitas data.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['validate inline during the Glue job', 'cek kualitas data otomatis saat ETL berjalan', 'AWS Glue Data Quality (DQDL)'],
      ['unique, amount > 0, and customer_id has zero nulls', 'aturan IsUnique, ColumnValues, IsComplete', 'AWS Glue Data Quality']
    ],
    tip: {
      en: 'Inline automated data quality checks (nulls, uniqueness, ranges) in Glue ETL/Catalog → AWS Glue Data Quality (DQDL).',
      id: 'Cek kualitas data otomatis inline di Glue ETL/Catalog → AWS Glue Data Quality (DQDL).'
    }
  },
  {
    id: 'dea-d3-25',
    domain: 3,
    task: '3.4',
    q: {
      en: 'Before writing any ETL transformations, a data quality analyst wants to investigate an unfamiliar 50 GB CSV dataset in Amazon S3—generating a visual report of missing value percentages, column value distributions, duplicate counts, correlations, and potential PII—and attach reusable validation rulesets without writing code. Which AWS tool should they use?',
      id: 'Sebelum menulis transformasi ETL apa pun, seorang analis kualitas data ingin menyelidiki dataset CSV 50 GB yang belum dikenal di Amazon S3—menghasilkan laporan visual persentase nilai hilang, distribusi nilai kolom, jumlah duplikat, korelasi, dan potensi PII—serta memasang ruleset validasi tanpa menulis kode. Alat AWS mana yang harus dipakai?'
    },
    options: [
      { en: 'AWS Glue DataBrew Data Profile jobs and DataBrew Data Quality Rulesets', id: 'AWS Glue DataBrew Data Profile jobs dan DataBrew Data Quality Rulesets' },
      { en: 'Amazon Kinesis Data Streams', id: 'Amazon Kinesis Data Streams' },
      { en: 'AWS CloudFormation Drift Detection', id: 'AWS CloudFormation Drift Detection' },
      { en: 'Amazon VPC Flow Logs', id: 'Amazon VPC Flow Logs' }
    ],
    answer: 0,
    why: {
      en: 'AWS Glue DataBrew Data Profile jobs automatically analyze datasets visually (completeness, duplicates, distributions, correlations, PII statistics) with zero code, and DataBrew Data Quality Rulesets enforce consistency checks and emit EventBridge notifications.',
      id: 'AWS Glue DataBrew Data Profile jobs otomatis menganalisis dataset secara visual (kelengkapan, duplikat, distribusi, korelasi, statistik PII) tanpa kode, dan DataBrew Data Quality Rulesets mengecek konsistensi serta mengirim event ke EventBridge.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'Kinesis Data Streams handles real-time event streaming, not visual dataset profiling.', id: 'Kinesis Data Streams untuk ingest streaming, bukan profil statistik dataset visual.' },
      { en: 'CloudFormation Drift Detection checks infrastructure resource drift, not CSV column distributions.', id: 'CloudFormation Drift Detection mengecek perubahan infrastruktur, bukan kualitas kolom CSV.' },
      { en: 'VPC Flow Logs record network IP traffic metadata, not S3 CSV data consistency.', id: 'VPC Flow Logs mencatat metadata trafik jaringan, bukan konsistensi dataset CSV.' }
    ],
    keywords: [
      ['visual report of missing value percentages, column value distributions, duplicate counts, correlations', 'investigasi konsistensi & profil data visual tanpa kode', 'AWS Glue DataBrew Data Profile job'],
      ['reusable validation rulesets without writing code', 'aturan kualitas no-code', 'DataBrew Data Quality Rulesets']
    ],
    tip: {
      en: 'No-code visual data profiling (nulls, duplicates, correlations, PII) + quality rulesets → AWS Glue DataBrew.',
      id: 'Profil data visual tanpa kode (null, duplikat, korelasi, PII) + ruleset → AWS Glue DataBrew.'
    }
  },
  {
    id: 'dea-d3-26',
    domain: 3,
    task: '3.4',
    q: {
      en: 'A banking dataset contains 100 million transactions, of which only 0.4% are labeled fraudulent and 5% come from a newly launched country. A data engineer needs to extract a 1% sample for fast data-quality validation while guaranteeing that rare fraud cases and the small new country remain represented in their exact original proportions. Which sampling technique should be used?',
      id: 'Sebuah dataset perbankan berisi 100 juta transaksi, di mana hanya 0,4% berlabel fraud dan 5% berasal dari negara baru. Data engineer perlu mengambil sampel 1% untuk validasi kualitas data cepat sambil menjamin kasus fraud langka dan negara kecil tersebut tetap terwakili dengan proporsi asli yang persis. Teknik sampling mana yang harus dipakai?'
    },
    options: [
      { en: 'Convenience sampling (taking the first 1% of rows from the table)', id: 'Convenience sampling (mengambil 1% baris paling awal dari tabel)' },
      { en: 'Cluster sampling (picking only 1 random country and dropping all others)', id: 'Cluster sampling (memilih hanya 1 negara acak lalu membuang negara lain)' },
      { en: 'Stratified sampling (grouping by fraud label and country strata, then sampling 1% proportionally from each stratum)', id: 'Stratified sampling (mengelompokkan berdasarkan strata label fraud dan negara, lalu mengambil 1% secara proporsional dari tiap stratum)' },
      { en: 'Systematic sampling sorted alphabetically by customer first name', id: 'Systematic sampling yang diurutkan alfabetis berdasarkan nama depan pelanggan' }
    ],
    answer: 2,
    why: {
      en: 'Stratified sampling divides data into homogeneous subgroups (strata) such as fraud status and country, then samples proportionally from every stratum—guaranteeing rare minority classes are accurately represented.',
      id: 'Stratified sampling membagi data ke sub-kelompok (strata) seperti status fraud dan negara lalu mengambil sampel proporsional dari tiap stratum—menjamin kelas minoritas langka tetap terwakili secara akurat.'
    },
    wrong: [
      { en: 'Taking the first 1% of rows introduces severe ordering/time bias and can miss the newly launched country completely.', id: 'Mengambil 1% baris terawal menimbulkan bias urutan/waktu dan bisa melewatkan negara baru sama sekali.' },
      { en: 'Cluster sampling drops entire countries and fails to preserve all subgroup proportions.', id: 'Cluster sampling membuang negara lain sehingga tidak menjaga proporsi semua sub-kelompok.' },
      { en: '', id: '' },
      { en: 'Systematic sampling does not guarantee exact representation of rare 0.4% strata.', id: 'Systematic sampling tidak menjamin proporsi tepat untuk kelas langka 0,4%.' }
    ],
    keywords: [
      ['rare fraud cases and the small new country remain represented in their exact original proportions', 'jaga proporsi kelas minoritas/sub-kelompok', 'Stratified sampling'],
      ['only 0.4% are labeled fraudulent', 'dataset tidak seimbang (imbalanced)', 'Stratified sampling menjaga keterwakilan kelas minoritas']
    ],
    tip: {
      en: 'Preserve exact subgroup / minority class proportions when sampling → Stratified sampling.',
      id: 'Jaga proporsi sub-kelompok / kelas minoritas saat sampling → Stratified sampling.'
    }
  },
  {
    id: 'dea-d3-27',
    domain: 3,
    task: '3.4',
    q: {
      en: 'A real-time clickstream flows continuously through Amazon Kinesis Data Streams with an unknown total daily count. A data quality monitor must maintain a uniformly random sample of exactly 10,000 events in memory at any point in time without knowing the stream length in advance. Which sampling technique solves this?',
      id: 'Aliran clickstream real-time mengalir terus-menerus melalui Amazon Kinesis Data Streams dengan jumlah total harian yang tidak diketahui. Monitor kualitas data harus mempertahankan sampel acak seragam sebanyak tepat 10.000 event di memori kapan saja tanpa mengetahui panjang stream sebelumnya. Teknik sampling mana yang menyelesaikan ini?'
    },
    options: [
      { en: 'Full-table batch sorting', id: 'Pengurutan batch seluruh tabel' },
      { en: 'Reservoir sampling', id: 'Reservoir sampling' },
      { en: 'Cluster sampling', id: 'Cluster sampling' },
      { en: 'Manual stratified partitioning', id: 'Partisi stratified manual' }
    ],
    answer: 1,
    why: {
      en: 'Reservoir sampling is an online streaming algorithm designed specifically to maintain a fixed-size (k = 10,000) uniformly random sample in a single pass over an unbounded stream of unknown length.',
      id: 'Reservoir sampling adalah algoritma streaming online yang dirancang khusus untuk mempertahankan sampel acak seragam berukuran tetap (k = 10.000) dalam satu kali lewat atas aliran data tak terbatas yang panjangnya belum diketahui.'
    },
    wrong: [
      { en: 'You cannot sort an unbounded live stream of unknown length in memory.', id: 'Stream real-time tak terbatas tidak dapat diurutkan seluruhnya di memori.' },
      { en: '', id: '' },
      { en: 'Cluster sampling selects whole discrete groups from a known population rather than a fixed-size uniform stream sample.', id: 'Cluster sampling memilih kelompok utuh dari populasi tetap, bukan sampel seragam dari stream.' },
      { en: 'Stratified sampling requires knowing stratum populations upfront rather than single-pass unknown-length streams.', id: 'Stratified sampling membutuhkan pengetahuan distribusi strata di muka.' }
    ],
    keywords: [
      ['unknown total daily count', 'panjang stream tak diketahui di muka', 'Reservoir sampling'],
      ['uniformly random sample of exactly 10,000 events', 'sampel acak seragam ukuran tetap dari stream', 'Reservoir sampling']
    ],
    tip: {
      en: 'Uniform random sample of size k from an unbounded stream of unknown length → Reservoir sampling.',
      id: 'Sampel acak seragam berukuran k dari stream tak terbatas → Reservoir sampling.'
    }
  },
  {
    id: 'dea-d3-28',
    domain: 3,
    task: '3.4',
    q: {
      en: 'In an AWS Glue Spark join between a 2 TB orders table and a 100 GB merchants table on merchant_id, 199 of 200 Spark tasks finish in 30 seconds, while 1 single task runs for 45 minutes and fails with OutOfMemory. Investigation shows 35% of all orders have merchant_id = "GUEST_MARKETPLACE". How should the data engineer resolve this data skew?',
      id: 'Dalam join AWS Glue Spark antara tabel orders 2 TB dan tabel merchants 100 GB pada kolom merchant_id, 199 dari 200 task Spark selesai dalam 30 detik, tetapi 1 task tunggal berjalan 45 menit lalu gagal OutOfMemory. Investigasi menunjukkan 35% seluruh pesanan memiliki merchant_id = "GUEST_MARKETPLACE". Bagaimana data engineer mengatasi data skew ini?'
    },
    options: [
      { en: 'Reduce the number of Spark shuffle partitions to 1 so all keys share one task.', id: 'Turunkan jumlah partisi shuffle Spark menjadi 1 agar semua key berbagi satu task.' },
      { en: 'Disable Spark Adaptive Query Execution (AQE) completely.', id: 'Matikan Spark Adaptive Query Execution (AQE) sepenuhnya.' },
      { en: 'Delete all rows with merchant_id = "GUEST_MARKETPLACE" from financial reports.', id: 'Hapus seluruh baris dengan merchant_id = "GUEST_MARKETPLACE" dari laporan keuangan.' },
      { en: 'Enable Spark Adaptive Query Execution (AQE) skew join optimization and/or apply key salting (appending a random salt suffix to the skewed merchant_id key while exploding the matching merchant key) to distribute the hot key across many executors.', id: 'Aktifkan optimasi skew join Spark Adaptive Query Execution (AQE) dan/atau terapkan key salting (menambahkan akhiran angka acak pada merchant_id yang padat sambil mereplikasi key merchant pasangannya) agar hot key tersebar ke banyak executor.' }
    ],
    answer: 3,
    why: {
      en: 'Classic Spark data skew concentrates 35% of rows onto a single executor. Enabling Spark AQE skew join optimization (which dynamically splits skewed shuffle partitions) and/or key salting spreads the hot key evenly across executors.',
      id: 'Data skew klasik Spark menumpuk 35% baris ke satu executor saja. Mengaktifkan optimasi skew join di Spark AQE (otomatis memecah partisi shuffle yang timpang) dan/atau key salting menyebarkan hot key merata ke banyak executor.'
    },
    wrong: [
      { en: 'Reducing partitions to 1 forces all 2 TB onto a single executor, guaranteeing OOM.', id: 'Menurunkan partisi ke 1 memaksa seluruh 2 TB ke satu executor hingga pasti OOM.' },
      { en: 'Disabling AQE removes Spark’s built-in automatic skew join splitting.', id: 'Mematikan AQE justru menghilangkan kemampuan otomatis Spark memecah partisi skew.' },
      { en: 'Deleting 35% of valid financial orders corrupts business revenue reports.', id: 'Menghapus 35% transaksi valid merusak akurasi laporan keuangan.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['199 of 200 Spark tasks finish in 30 seconds, while 1 single task runs for 45 minutes', 'gejala klasik Spark data skew (straggler)', 'Key Salting / Spark AQE skew join'],
      ['35% of all orders have merchant_id = "GUEST_MARKETPLACE"', 'satu key menumpuk sangat berat', 'Salting key panas + Spark AQE']
    ],
    tip: {
      en: 'Spark 1 straggler task / OOM from hot join key (Data Skew) → Key Salting + Spark AQE skew join optimization.',
      id: '1 task Spark macet/OOM akibat hot key (Data Skew) → Key Salting + Spark AQE skew join optimization.'
    }
  },
  {
    id: 'dea-d3-29',
    domain: 3,
    task: '3.4',
    q: {
      en: 'An Amazon Redshift cluster shows disk usage at 95% on compute slice #3 while all other 15 slices sit below 20%, causing queries to fail with disk-full errors. Checking SVV_TABLE_INFO reveals a large events table uses DISTSTYLE KEY on a boolean column is_active (90% true). How should the data engineer eliminate this storage skew?',
      id: 'Sebuah cluster Amazon Redshift menunjukkan pemakaian disk 95% pada compute slice #3 sementara 15 slice lainnya di bawah 20%, menyebabkan query gagal karena disk penuh. Pemeriksaan SVV_TABLE_INFO menunjukkan tabel besar events memakai DISTSTYLE KEY pada kolom boolean is_active (90% true). Bagaimana data engineer menghilangkan storage skew ini?'
    },
    options: [
      { en: 'Rebuild the table with a high-cardinality, evenly distributed DISTKEY (such as event_id or user_id) or switch to DISTSTYLE EVEN / AUTO so rows distribute uniformly across all 16 slices.', id: 'Bangun ulang tabel memakai DISTKEY berkardinalitas tinggi dan merata (seperti event_id atau user_id) atau ganti ke DISTSTYLE EVEN / AUTO agar baris tersebar merata di seluruh 16 slice.' },
      { en: 'Change the table to DISTSTYLE ALL so the large events table is duplicated onto every node.', id: 'Ubah tabel menjadi DISTSTYLE ALL agar tabel besar events digandakan ke semua node.' },
      { en: 'Add an INTERLEAVED sort key on is_active without changing the DISTKEY.', id: 'Tambahkan INTERLEAVED sort key pada is_active tanpa mengubah DISTKEY.' },
      { en: 'Enable Redshift Concurrency Scaling to rebalance disk blocks on slice #3.', id: 'Aktifkan Redshift Concurrency Scaling untuk menyeimbangkan blok disk di slice #3.' }
    ],
    answer: 0,
    why: {
      en: 'Using a low-cardinality boolean column as a Redshift DISTKEY hashes 90% of all rows onto one slice (severe storage and compute skew). Choosing a high-cardinality DISTKEY or DISTSTYLE EVEN/AUTO spreads rows uniformly across all slices.',
      id: 'Memakai kolom boolean berkardinalitas rendah sebagai DISTKEY Redshift memusatkan 90% baris ke satu slice saja (storage & compute skew berat). Menggantinya ke DISTKEY berkardinalitas tinggi atau DISTSTYLE EVEN/AUTO meratakan baris ke semua slice.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'DISTSTYLE ALL is only for small dimension tables; duplicating a massive events table fills all nodes rapidly.', id: 'DISTSTYLE ALL hanya untuk tabel dimensi kecil; menggandakan tabel besar justru memenuhi semua node.' },
      { en: 'Sort keys control block ordering within a slice; they do not change which slice owns a row.', id: 'Sort key mengatur urutan data di dalam slice, tidak mengubah distribusi baris antar slice.' },
      { en: 'Concurrency Scaling adds transient read clusters and does not fix primary cluster table slice skew.', id: 'Concurrency Scaling menambah cluster baca sementara, tidak memperbaiki skew distribusi tabel.' }
    ],
    keywords: [
      ['disk usage at 95% on compute slice #3 while all other 15 slices sit below 20%', 'Redshift slice data skew', 'Ganti DISTKEY kardinalitas tinggi atau DISTSTYLE EVEN/AUTO'],
      ['DISTSTYLE KEY on a boolean column', 'DISTKEY berkardinalitas rendah (hanya true/false)', 'Perbaiki DISTKEY / DISTSTYLE EVEN']
    ],
    tip: {
      en: 'Redshift uneven slice disk usage (data skew) → never use low-cardinality DISTKEY; pick high-cardinality DISTKEY or EVEN/AUTO.',
      id: 'Disk slice Redshift timpang (data skew) → jangan pakai DISTKEY kardinalitas rendah; ganti DISTKEY merata atau EVEN/AUTO.'
    }
  },
  {
    id: 'dea-d3-30',
    domain: 3,
    task: '3.4',
    q: {
      en: 'A financial reporting pipeline replicates orders from Amazon RDS to an Amazon S3 data lake and then loads summaries into Amazon Redshift. After an upstream network hiccup, business stakeholders suspect missing rows between RDS and Redshift. Which automated operational check BEST verifies end-to-end data consistency after every batch run?',
      id: 'Sebuah pipeline pelaporan keuangan mereplikasi pesanan dari Amazon RDS ke data lake Amazon S3 lalu memuat ringkasannya ke Amazon Redshift. Setelah gangguan jaringan hulu, pemangku kepentingan curiga ada baris yang hilang antara RDS dan Redshift. Pemeriksaan operasional otomatis mana yang PALING baik memverifikasi konsistensi data end-to-end setelah tiap batch selesai?'
    },
    options: [
      { en: 'Compare only the S3 bucket name and Redshift cluster name.', id: 'Bandingkan hanya nama bucket S3 dan nama cluster Redshift.' },
      { en: 'Spot-check 5 random rows manually in the AWS Management Console once a quarter.', id: 'Cek manual 5 baris acak di konsol AWS setiap kuartal.' },
      { en: 'Add an automated post-load reconciliation step (via Step Functions / Glue Data Quality / Redshift Federated Query) comparing row counts, null counts, and aggregate financial totals (SUM of amounts) between source and target, alerting via SNS on any mismatch.', id: 'Tambahkan langkah rekonsiliasi pasca-muat otomatis (via Step Functions / Glue Data Quality / Redshift Federated Query) yang membandingkan jumlah baris, jumlah null, dan total agregat keuangan (SUM nominal) antara sumber dan target, lalu kirim alert SNS bila ada selisih.' },
      { en: 'Disable RDS automated backups so network traffic decreases.', id: 'Matikan automated backups RDS agar trafik jaringan berkurang.' }
    ],
    answer: 2,
    why: {
      en: 'Automated end-to-end reconciliation checks comparing row counts, null rates, and financial control totals (SUM/checksums) between source and target immediately catch dropped or duplicated records after every run and trigger alerts.',
      id: 'Pemeriksaan rekonsiliasi otomatis yang membandingkan jumlah baris, jumlah null, dan total kontrol finansial (SUM/checksum) antara sumber dan target langsung mendeteksi baris hilang/ganda di tiap eksekusi dan memicu alert.'
    },
    wrong: [
      { en: 'Checking resource names does not inspect data completeness or totals.', id: 'Mengecek nama resource tidak memeriksa kelengkapan maupun total data.' },
      { en: 'Checking 5 rows once a quarter misses daily missing-row incidents.', id: 'Mengecek 5 baris per kuartal pasti melewatkan hilangnya data harian.' },
      { en: '', id: '' },
      { en: 'Disabling RDS backups harms durability and does nothing to validate data consistency.', id: 'Mematikan backup RDS membahayakan ketahanan data dan tidak memvalidasi konsistensi.' }
    ],
    keywords: [
      ['suspect missing rows between RDS and Redshift', 'rekonsiliasi konsistensi sumber vs target', 'Bandingkan row count & SUM kontrol otomatis'],
      ['verifies end-to-end data consistency after every batch run', 'cek kualitas & alert otomatis di pipeline', 'Step Functions / Glue DQ / Federated Query → SNS']
    ],
    tip: {
      en: 'Verify cross-system pipeline consistency → automated reconciliation of row counts + control totals (SUM/checksum) → SNS alert.',
      id: 'Verifikasi konsistensi lintas sistem → rekonsiliasi otomatis row count + total kontrol (SUM/checksum) → alert SNS.'
    }
  },
  // ===================== DOMAIN 4: Data Security and Governance =====================
  {
    id: 'dea-d4-01',
    domain: 4,
    task: '4.1',
    q: {
      en: 'Twenty different analytics teams read and write separate prefixes inside a single shared Amazon S3 data lake bucket. The single S3 bucket policy is approaching its 20 KB size limit and has become difficult to audit and restrict per VPC. Which Amazon S3 feature simplifies per-team access policies cleanly?',
      id: 'Dua puluh tim analitik berbeda membaca dan menulis prefix terpisah di dalam satu bucket data lake Amazon S3 bersama. Satu S3 bucket policy tunggal hampir menyentuh batas ukuran 20 KB serta sulit diaudit dan dibatasi per VPC. Fitur Amazon S3 mana yang menyederhanakan kebijakan akses per tim secara rapi?'
    },
    options: [
      { en: 'Amazon S3 Transfer Acceleration', id: 'Amazon S3 Transfer Acceleration' },
      { en: 'Amazon S3 Intelligent-Tiering', id: 'Amazon S3 Intelligent-Tiering' },
      { en: 'Amazon S3 Object Lock', id: 'Amazon S3 Object Lock' },
      { en: 'Amazon S3 Access Points (each with its own dedicated IAM access point policy and optional VPC origin restriction)', id: 'Amazon S3 Access Points (masing-masing dengan policy akses IAM khusus dan pembatasan asal VPC opsional)' }
    ],
    answer: 3,
    why: {
      en: 'Amazon S3 Access Points let you create dedicated named endpoints on a shared data lake bucket—each with its own tailored access policy and VPC restriction—avoiding giant unmaintainable bucket policies.',
      id: 'Amazon S3 Access Points memungkinkan pembuatan endpoint bernama khusus di atas satu bucket data lake bersama—tiap tim punya policy akses dan pembatasan VPC sendiri sehingga tidak menumpuk di satu bucket policy raksasa.'
    },
    wrong: [
      { en: 'Transfer Acceleration optimizes long-distance upload speed rather than access policy management.', id: 'Transfer Acceleration mempercepat upload jarak jauh, bukan manajemen kebijakan akses per tim.' },
      { en: 'Intelligent-Tiering manages storage cost tiers, not per-team IAM access boundaries.', id: 'Intelligent-Tiering mengatur tier biaya penyimpanan, bukan batasan izin akses IAM.' },
      { en: 'S3 Object Lock enforces WORM retention against deletion, not per-team bucket access policies.', id: 'S3 Object Lock mengunci objek WORM dari penghapusan, bukan menyederhanakan policy per tim.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['single shared Amazon S3 data lake bucket', 'banyak tim akses satu bucket S3', 'Amazon S3 Access Points'],
      ['approaching its 20 KB size limit', 'pecah bucket policy besar per tim/VPC', 'S3 Access Points']
    ],
    tip: {
      en: 'Many teams sharing one S3 data lake bucket with complex per-team/VPC policies → Amazon S3 Access Points.',
      id: 'Banyak tim berbagi satu bucket S3 dengan policy kompleks per tim/VPC → Amazon S3 Access Points.'
    }
  },
  {
    id: 'dea-d4-02',
    domain: 4,
    task: '4.1',
    q: {
      en: 'A security audit finds database passwords stored as plaintext strings inside AWS Glue ETL job parameters for an Amazon Aurora PostgreSQL cluster. Security requires centralized encrypted storage AND automated password rotation every 30 days with zero manual intervention. Which AWS service should be used?',
      id: 'Audit keamanan menemukan password database tersimpan sebagai teks polos di dalam parameter job AWS Glue ETL untuk cluster Amazon Aurora PostgreSQL. Tim keamanan mewajibkan penyimpanan terenkripsi terpusat DAN rotasi password otomatis setiap 30 hari tanpa campur tangan manual. Layanan AWS mana yang harus dipakai?'
    },
    options: [
      { en: 'AWS Secrets Manager with automatic 30-day rotation enabled for Aurora PostgreSQL, referenced from the Glue Connection/IAM role', id: 'AWS Secrets Manager dengan rotasi otomatis 30 hari untuk Aurora PostgreSQL, direferensikan dari Glue Connection/IAM role' },
      { en: 'AWS Systems Manager Parameter Store Standard String', id: 'AWS Systems Manager Parameter Store Standard String' },
      { en: 'An unencrypted JSON file inside the Glue S3 scripts bucket', id: 'File JSON tanpa enkripsi di dalam bucket skrip S3 Glue' },
      { en: 'Amazon DynamoDB table tags', id: 'Tag tabel Amazon DynamoDB' }
    ],
    answer: 0,
    why: {
      en: 'AWS Secrets Manager encrypts database credentials with KMS and provides native, built-in automatic password rotation for Amazon Aurora, RDS, Redshift, and DocumentDB—integrating directly with AWS Glue Connections.',
      id: 'AWS Secrets Manager mengenkripsi kredensial database dengan KMS dan menyediakan rotasi password otomatis bawaan untuk Aurora, RDS, Redshift, dan DocumentDB—serta terintegrasi langsung dengan AWS Glue Connections.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'Parameter Store Standard String is unencrypted (SecureString is encrypted), and Parameter Store lacks native built-in database credential rotation.', id: 'Parameter Store Standard String tidak terenkripsi dan Parameter Store tidak memiliki rotasi password DB bawaan otomatis.' },
      { en: 'Storing plaintext passwords in S3 violates security compliance.', id: 'Menyimpan password plaintext di S3 melanggar standar keamanan.' },
      { en: 'Resource tags are visible metadata and must never hold passwords or secrets.', id: 'Tag resource adalah metadata terbuka yang tidak boleh berisi password.' }
    ],
    keywords: [
      ['automated password rotation every 30 days', 'rotasi password DB otomatis bawaan', 'AWS Secrets Manager'],
      ['Amazon Aurora PostgreSQL', 'integrasi rotasi native RDS/Aurora/Redshift', 'AWS Secrets Manager']
    ],
    tip: {
      en: 'Encrypted DB credentials + automatic rotation → AWS Secrets Manager. Low-cost encrypted config without native rotation → SSM Parameter Store SecureString.',
      id: 'Kredensial DB terenkripsi + rotasi otomatis → AWS Secrets Manager. Konfigurasi murah tanpa rotasi bawaan → SSM Parameter Store SecureString.'
    }
  },
  {
    id: 'dea-d4-03',
    domain: 4,
    task: '4.1',
    q: {
      en: 'A financial enterprise uses Amazon SageMaker Unified Studio across Finance, Marketing, and Risk departments. Governance leads want to separate departmental governance policies, metadata catalogs, and team collaboration workspaces hierarchically so each department manages its own analytics and AI teams cleanly. Which SageMaker Unified Studio hierarchy should they configure?',
      id: 'Sebuah perusahaan keuangan memakai Amazon SageMaker Unified Studio lintas departemen Finance, Marketing, dan Risk. Tim tata kelola ingin memisahkan kebijakan tata kelola departemen, katalog metadata, dan ruang kerja kolaborasi tim secara hierarkis agar tiap departemen mengelola tim analitik dan AI-nya dengan rapi. Hierarki SageMaker Unified Studio mana yang harus mereka konfigurasi?'
    },
    options: [
      { en: 'Create separate VPC Peering connections between each analyst laptop and S3.', id: 'Buat koneksi VPC Peering terpisah antara tiap laptop analis dan S3.' },
      { en: 'Organize the enterprise into a SageMaker Unified Studio Domain, subdivide departments using Domain Units, and create Projects for individual team workspaces and tool blueprints.', id: 'Organisasikan perusahaan ke dalam Domain SageMaker Unified Studio, bagi departemen memakai Domain Units, dan buat Projects untuk ruang kerja dan blueprint alat tiap tim.' },
      { en: 'Put all users into a single AWS IAM root account shared across departments.', id: 'Gabungkan seluruh pengguna ke satu akun root AWS IAM bersama lintas departemen.' },
      { en: 'Deploy separate Amazon CloudFront distributions per department.', id: 'Pasang distribusi Amazon CloudFront terpisah untuk tiap departemen.' }
    ],
    answer: 1,
    why: {
      en: 'Amazon SageMaker Unified Studio organizes governance hierarchically via a top-level Domain, departmental Domain Units (carrying scoped policies and ownership), and Projects (collaborative workspaces with members, blueprints, and data assets).',
      id: 'Amazon SageMaker Unified Studio mengatur tata kelola secara hierarkis melalui Domain di tingkat teratas, Domain Units untuk pengelompokan departemen/kebijakan, dan Projects sebagai ruang kerja kolaborasi tim beserta aset dan blueprint-nya.'
    },
    wrong: [
      { en: 'VPC Peering is a VPC networking feature and does not organize SageMaker Unified Studio governance.', id: 'VPC Peering adalah fitur jaringan VPC, bukan hierarki tata kelola SageMaker Unified Studio.' },
      { en: '', id: '' },
      { en: 'Sharing the AWS root account violates fundamental AWS security principles.', id: 'Berbagi akun root AWS melanggar prinsip keamanan dasar AWS.' },
      { en: 'CloudFront is a CDN and unrelated to SageMaker Unified Studio workspace governance.', id: 'CloudFront adalah CDN dan tidak terkait dengan tata kelola SageMaker Unified Studio.' }
    ],
    keywords: [
      ['Amazon SageMaker Unified Studio', 'hierarki organisasi tata kelola Unified Studio', 'Domain → Domain Units → Projects'],
      ['separate departmental governance policies', 'sub-unit organisasi & ruang kerja tim', 'Domain Units & Projects']
    ],
    tip: {
      en: 'SageMaker Unified Studio hierarchy: Domain (org) → Domain Units (departments/policies) → Projects (team workspaces).',
      id: 'Hierarki SageMaker Unified Studio: Domain (org) → Domain Units (departemen/kebijakan) → Projects (ruang kerja tim).'
    }
  },
  {
    id: 'dea-d4-04',
    domain: 4,
    task: '4.1',
    q: {
      en: 'A healthcare company runs ETL pipelines inside private VPC subnets with no internet gateway. The pipelines must read secrets from AWS Secrets Manager and emit metrics to Amazon CloudWatch strictly over the private AWS backbone while restricting which AWS accounts/resources can be accessed through the network endpoint. What should the data engineer configure?',
      id: 'Sebuah perusahaan kesehatan menjalankan pipeline ETL di dalam private subnet VPC tanpa internet gateway. Pipeline harus membaca secret dari AWS Secrets Manager dan mengirim metrik ke Amazon CloudWatch ketat melalui backbone privat AWS sambil membatasi akun/resource AWS mana yang boleh diakses lewat endpoint jaringan. Apa yang harus dikonfigurasi data engineer?'
    },
    options: [
      { en: 'Assign public IPv4 addresses to all ETL nodes and add an Internet Gateway.', id: 'Berikan alamat IPv4 publik ke seluruh node ETL dan tambahkan Internet Gateway.' },
      { en: 'Create Gateway VPC Endpoints for Secrets Manager and CloudWatch.', id: 'Buat Gateway VPC Endpoints untuk Secrets Manager dan CloudWatch.' },
      { en: 'Create Interface VPC Endpoints (AWS PrivateLink) for Secrets Manager and CloudWatch inside the VPC, and attach least-privilege VPC Endpoint Policies.', id: 'Buat Interface VPC Endpoints (AWS PrivateLink) untuk Secrets Manager dan CloudWatch di dalam VPC, lalu pasang VPC Endpoint Policies sesuai least-privilege.' },
      { en: 'Open outbound 0.0.0.0/0 on port 80 HTTP in the VPC Security Group.', id: 'Buka outbound 0.0.0.0/0 pada port 80 HTTP di VPC Security Group.' }
    ],
    answer: 2,
    why: {
      en: 'Interface VPC Endpoints powered by AWS PrivateLink provide private connectivity to Secrets Manager, CloudWatch, Glue, Kinesis, and other AWS services without leaving the AWS backbone, and VPC Endpoint Policies restrict exactly which principals and resources can pass through.',
      id: 'Interface VPC Endpoints berbasis AWS PrivateLink menyediakan konektivitas privat ke Secrets Manager, CloudWatch, Glue, Kinesis, dan layanan AWS lain tanpa melewati internet publik, sedangkan VPC Endpoint Policies mengunci principal dan resource mana saja yang diizinkan.'
    },
    wrong: [
      { en: 'Adding an Internet Gateway and public IPs violates the requirement for private-backbone-only traffic.', id: 'Menambahkan Internet Gateway dan IP publik melanggar syarat trafik khusus backbone privat.' },
      { en: 'Gateway VPC Endpoints only exist for Amazon S3 and Amazon DynamoDB—not Secrets Manager or CloudWatch.', id: 'Gateway VPC Endpoint hanya ada untuk S3 dan DynamoDB, bukan Secrets Manager atau CloudWatch.' },
      { en: '', id: '' },
      { en: 'Opening unencrypted HTTP port 80 does not provide private AWS PrivateLink connectivity.', id: 'Membuka port 80 HTTP tidak menciptakan jalur privat PrivateLink.' }
    ],
    keywords: [
      ['private VPC subnets with no internet gateway', 'akses privat layanan AWS tanpa internet', 'AWS PrivateLink (Interface VPC Endpoints)'],
      ['restricting which AWS accounts/resources can be accessed through the network endpoint', 'kebijakan kontrol di endpoint VPC', 'VPC Endpoint Policies']
    ],
    tip: {
      en: 'Private VPC access to S3/DynamoDB → Gateway Endpoint (free). To Secrets Manager/CloudWatch/Glue/Kinesis → Interface Endpoint (PrivateLink) + Endpoint Policy.',
      id: 'Akses VPC privat ke S3/DynamoDB → Gateway Endpoint (gratis). Ke Secrets Manager/CloudWatch/Glue → Interface Endpoint (PrivateLink) + Endpoint Policy.'
    }
  },
  {
    id: 'dea-d4-05',
    domain: 4,
    task: '4.1',
    q: {
      en: 'A small data team debates running self-managed Apache Kafka on Amazon EC2 instances (unmanaged) versus Amazon MSK Serverless (managed). Under the AWS Shared Responsibility Model, how do operational and security duties differ between the two?',
      id: 'Sebuah tim data kecil memperdebatkan antara menjalankan Apache Kafka kelola sendiri di instance Amazon EC2 (unmanaged) versus Amazon MSK Serverless (managed). Menurut AWS Shared Responsibility Model, bagaimana perbedaan tanggung jawab operasional dan keamanan di antara keduanya?'
    },
    options: [
      { en: 'With Amazon MSK Serverless, AWS takes over IAM policy design and data classification inside Kafka topics.', id: 'Dengan Amazon MSK Serverless, AWS mengambil alih desain policy IAM dan klasifikasi data di dalam topik Kafka.' },
      { en: 'With self-managed Kafka on EC2, AWS automatically patches the guest Linux OS and upgrades Kafka broker software.', id: 'Dengan Kafka kelola sendiri di EC2, AWS otomatis melakukan patching OS Linux tamu dan upgrade software broker Kafka.' },
      { en: 'Both models have identical security responsibilities for OS patching and cluster scaling.', id: 'Kedua model memiliki tanggung jawab keamanan yang sama persis untuk patching OS dan scaling cluster.' },
      { en: 'With self-managed Kafka on EC2, the customer owns guest OS patching, broker upgrades, HA, and scaling; with managed MSK Serverless, AWS handles infrastructure, OS, broker patching, and scaling while the customer still owns IAM/ACL permissions and topic data security.', id: 'Pada Kafka kelola sendiri di EC2, pelanggan menanggung patching OS tamu, upgrade broker, HA, dan scaling; pada MSK Serverless terkelola, AWS mengurus infrastruktur, OS, patching broker, dan scaling sementara pelanggan tetap bertanggung jawab atas izin IAM/ACL dan keamanan isi data topik.' }
    ],
    answer: 3,
    why: {
      en: 'Managed services shift undifferentiated heavy lifting (OS patching, broker software maintenance, HA, scaling) to AWS, whereas unmanaged workloads on EC2 leave all guest OS and software management with the customer. In both models, the customer always owns data security and access permissions.',
      id: 'Layanan terkelola (managed) memindahkan beban infrastruktur (patching OS, pemeliharaan software broker, HA, scaling) ke AWS, sedangkan unmanaged di EC2 membuat pelanggan mengurus semuanya sendiri. Di kedua model, pelanggan tetap bertanggung jawab atas keamanan data dan izin akses.'
    },
    wrong: [
      { en: 'Even on managed services, the customer always remains responsible for IAM permissions, access control, and their own data.', id: 'Bahkan di layanan terkelola, pelanggan tetap selalu bertanggung jawab atas izin IAM dan datanya sendiri.' },
      { en: 'On Amazon EC2, guest OS patching and installed applications are strictly the customer’s responsibility.', id: 'Di Amazon EC2, patching OS tamu dan aplikasi yang terpasang sepenuhnya tanggung jawab pelanggan.' },
      { en: 'Managed vs unmanaged services intentionally shift OS and engine patching responsibility.', id: 'Managed dan unmanaged service justru berbeda nyata pada siapa yang menanggung patching OS dan engine.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['self-managed Apache Kafka on Amazon EC2 instances (unmanaged) versus Amazon MSK Serverless (managed)', 'perbedaan managed vs unmanaged service', 'AWS manages OS/broker patching & scaling; customer owns data & IAM'],
      ['AWS Shared Responsibility Model', 'pembagian tugas keamanan & operasi', 'Customer selalu pegang IAM/ACL & keamanan data']
    ],
    tip: {
      en: 'Managed service → AWS patches OS/engine & scales. Unmanaged (EC2) → customer patches OS/engine. Customer ALWAYS owns IAM & data.',
      id: 'Managed service → AWS urus patching OS/engine & scaling. Unmanaged (EC2) → pelanggan urus sendiri. Pelanggan SELALU urus IAM & data.'
    }
  },
  {
    id: 'dea-d4-06',
    domain: 4,
    task: '4.2',
    q: {
      en: 'An enterprise data lake on Amazon S3 is queried by Amazon Athena, Amazon Redshift Spectrum, and Amazon EMR. Governance requires hiding the ssn column from marketing analysts, restricting regional managers to rows matching their own region, and sharing specific tables securely with a partner AWS account from one centralized control plane. Which AWS service meets ALL of these requirements?',
      id: 'Sebuah data lake enterprise di Amazon S3 di-query oleh Amazon Athena, Amazon Redshift Spectrum, dan Amazon EMR. Tata kelola mewajibkan penyembunyian kolom ssn dari analis marketing, membatasi manajer regional hanya pada baris wilayahnya sendiri, serta berbagi tabel tertentu ke akun AWS mitra dari satu control plane terpusat. Layanan AWS mana yang memenuhi SEMUA syarat ini?'
    },
    options: [
      { en: 'AWS Lake Formation with column-level, row-level, and cell-level data filters plus cross-account resource sharing', id: 'AWS Lake Formation dengan filter data level kolom, baris, dan sel ditambah berbagi resource lintas akun' },
      { en: 'Amazon S3 bucket policies alone', id: 'Amazon S3 bucket policies saja' },
      { en: 'AWS WAF web ACL rules', id: 'Aturan web ACL AWS WAF' },
      { en: 'Amazon VPC Network ACLs', id: 'Amazon VPC Network ACLs' }
    ],
    answer: 0,
    why: {
      en: 'AWS Lake Formation enforces centralized fine-grained permissions down to database, table, column, row, and cell level consistently across Athena, Redshift Spectrum, EMR, and Glue—and supports seamless cross-account sharing.',
      id: 'AWS Lake Formation menegakkan izin granular terpusat hingga level database, tabel, kolom, baris, dan sel secara konsisten lintas Athena, Redshift Spectrum, EMR, dan Glue—serta mendukung berbagi lintas akun.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'S3 bucket policies only control object/prefix-level access and cannot restrict individual columns or rows inside Parquet files.', id: 'S3 bucket policy hanya mengatur akses level objek/prefix, tidak bisa membatasi kolom atau baris di dalam Parquet.' },
      { en: 'AWS WAF inspects HTTP web traffic at Layer 7 and does not enforce SQL table column/row permissions.', id: 'AWS WAF memeriksa trafik web HTTP Layer 7, bukan izin kolom/baris tabel data lake.' },
      { en: 'VPC NACLs filter network IP packets at the subnet boundary, not SQL rows or columns.', id: 'VPC NACL menyaring paket IP jaringan subnet, bukan baris atau kolom tabel.' }
    ],
    keywords: [
      ['hiding the ssn column', 'restricting regional managers to rows', 'AWS Lake Formation (izin kolom, baris & sel)'],
      ['queried by Amazon Athena, Amazon Redshift Spectrum, and Amazon EMR', 'izin terpusat lintas engine data lake', 'AWS Lake Formation + cross-account sharing']
    ],
    tip: {
      en: 'Centralized column/row/cell permissions across Athena, Redshift Spectrum, EMR & Glue (+ cross-account) → AWS Lake Formation.',
      id: 'Izin terpusat level kolom/baris/sel lintas Athena, Spectrum, EMR & Glue (+ lintas akun) → AWS Lake Formation.'
    }
  },
  {
    id: 'dea-d4-07',
    domain: 4,
    task: '4.2',
    q: {
      en: 'An organization using AWS Lake Formation has grown to 4,000 tables and 50 analyst teams. Managing individual named-resource grants per table is hitting scaling limits and creating administrative bottlenecks whenever a new table is added. How should the data engineer redesign Lake Formation authorization?',
      id: 'Sebuah organisasi yang memakai AWS Lake Formation telah berkembang hingga 4.000 tabel dan 50 tim analis. Mengelola grant per tabel satu per satu mulai menyentuh batas skala dan menghambat admin tiap kali tabel baru ditambahkan. Bagaimana data engineer harus merancang ulang otorisasi Lake Formation?'
    },
    options: [
      { en: 'Switch back to granting s3:* to all 50 teams via IAM managed policies.', id: 'Kembali memberikan s3:* ke seluruh 50 tim lewat IAM managed policy.' },
      { en: 'Adopt AWS Lake Formation Tag-Based Access Control (LF-TBAC) using LF-Tags (e.g., domain=finance, confidentiality=internal) so permissions automatically apply to any table or column carrying matching LF-Tags.', id: 'Terapkan AWS Lake Formation Tag-Based Access Control (LF-TBAC) memakai LF-Tags (mis. domain=finance, confidentiality=internal) agar izin otomatis berlaku pada setiap tabel atau kolom yang diberi LF-Tag cocok.' },
      { en: 'Merge all 4,000 tables into one giant unpartitioned CSV file.', id: 'Gabungkan seluruh 4.000 tabel menjadi satu file CSV raksasa tanpa partisi.' },
      { en: 'Create 4,000 separate AWS accounts—one per table.', id: 'Buat 4.000 akun AWS terpisah—satu akun untuk satu tabel.' }
    ],
    answer: 1,
    why: {
      en: 'Lake Formation LF-Tags (Tag-Based Access Control / TBAC) scale cleanly to thousands of databases, tables, and columns: grant teams access to LF-Tag expressions once, and new tables automatically inherit the right permissions as soon as they are tagged.',
      id: 'Lake Formation LF-Tags (Tag-Based Access Control / TBAC) sangat skalabel untuk ribuan tabel dan kolom: cukup beri izin pada ekspresi LF-Tag sekali, dan tabel baru otomatis mewarisi izin begitu diberi tag.'
    },
    wrong: [
      { en: 'Granting s3:* breaks least privilege and bypasses Lake Formation column/row governance.', id: 'Memberikan s3:* melanggar least privilege dan melewati tata kelola kolom/baris Lake Formation.' },
      { en: '', id: '' },
      { en: 'Merging 4,000 tables into one CSV destroys schemas, security isolation, and query performance.', id: 'Menggabungkan 4.000 tabel ke satu CSV merusak skema, keamanan, dan performa query.' },
      { en: 'Creating 4,000 AWS accounts adds impossible administrative overhead.', id: 'Membuat 4.000 akun AWS menciptakan beban operasional yang mustahil dikelola.' }
    ],
    keywords: [
      ['4,000 tables and 50 analyst teams', 'skala ribuan tabel di Lake Formation', 'Lake Formation LF-Tags (TBAC)'],
      ['whenever a new table is added', 'izin otomatis ikut klasifikasi tag', 'LF-TBAC (LF-Tags)']
    ],
    tip: {
      en: 'Scaling Lake Formation permissions across thousands of tables → LF-Tags (Tag-Based Access Control).',
      id: 'Skalakan izin Lake Formation lintas ribuan tabel → LF-Tags (Tag-Based Access Control).'
    }
  },
  {
    id: 'dea-d4-08',
    domain: 4,
    task: '4.2',
    q: {
      en: 'A data warehouse administrator manages 150 analysts in Amazon Redshift across Finance, Sales, and Operations. Instead of issuing individual GRANT statements to every user whenever a new table is built or an employee changes teams, how should the admin structure database authorization inside Redshift?',
      id: 'Seorang admin data warehouse mengelola 150 analis di Amazon Redshift lintas Finance, Sales, dan Operations. Alih-alih menjalankan perintah GRANT satu per satu ke tiap user setiap ada tabel baru atau karyawan pindah tim, bagaimana admin harus menyusun otorisasi database di dalam Redshift?'
    },
    options: [
      { en: 'Share the Redshift superuser password with all 150 analysts.', id: 'Bagikan password superuser Redshift ke seluruh 150 analis.' },
      { en: 'Grant PUBLIC full SELECT and DELETE privileges on every schema.', id: 'Berikan izin penuh SELECT dan DELETE kepada PUBLIC di semua skema.' },
      { en: 'Use Amazon Redshift Role-Based Access Control (RBAC): create database roles (e.g., finance_reader, sales_analyst), GRANT schema/table privileges to roles (or groups), and assign roles to users.', id: 'Gunakan Amazon Redshift Role-Based Access Control (RBAC): buat database roles (mis. finance_reader, sales_analyst), jalankan GRANT izin skema/tabel ke role (atau grup), lalu tetapkan role ke masing-masing user.' },
      { en: 'Configure S3 Bucket Policies to enforce SQL table permissions inside local Redshift storage.', id: 'Konfigurasikan S3 Bucket Policies untuk menegakkan izin tabel SQL di dalam penyimpanan lokal Redshift.' }
    ],
    answer: 2,
    why: {
      en: 'Redshift supports GRANT/REVOKE to users, groups, and hierarchical Roles (RBAC). Assigning table and schema privileges to job-function roles makes onboarding, offboarding, and team transfers clean and least-privilege.',
      id: 'Redshift mendukung GRANT/REVOKE ke users, groups, dan Roles (RBAC). Memberikan izin tabel/skema ke role peran kerja membuat onboarding, perpindahan tim, dan least-privilege jauh lebih rapi.'
    },
    wrong: [
      { en: 'Sharing superuser credentials violates least privilege and auditability.', id: 'Berbagi kredensial superuser melanggar least privilege dan audit.' },
      { en: 'Granting PUBLIC full SELECT/DELETE exposes sensitive data and allows accidental data destruction.', id: 'Memberi PUBLIC izin SELECT/DELETE membuka data sensitif dan berisiko penghapusan data.' },
      { en: '', id: '' },
      { en: 'S3 Bucket Policies do not govern local Amazon Redshift database table privileges.', id: 'S3 Bucket Policies tidak mengatur izin tabel SQL lokal di dalam Redshift.' }
    ],
    keywords: [
      ['150 analysts in Amazon Redshift', 'kelola izin database Redshift rapi per peran', 'Redshift RBAC (GRANT ke roles/groups)'],
      ['employee changes teams', 'cukup ubah assignment role user', 'Amazon Redshift RBAC']
    ],
    tip: {
      en: 'Manage Amazon Redshift database privileges cleanly at scale → GRANT to Roles (Redshift RBAC).',
      id: 'Kelola izin database Amazon Redshift secara rapi → GRANT ke Roles (Redshift RBAC).'
    }
  },
  {
    id: 'dea-d4-09',
    domain: 4,
    task: '4.2',
    q: {
      en: 'An engineering organization frequently spins up new analytics projects. Every AWS Glue job and S3 prefix is tagged with project=<name>, and each engineer’s IAM role carries a matching principal tag project=<name>. The security team wants ONE reusable custom IAM policy that automatically lets engineers access only resources matching their own project tag without editing the IAM policy for every new project. Which authorization model is this?',
      id: 'Sebuah organisasi engineering sering membuat proyek analitik baru. Tiap job AWS Glue dan prefix S3 diberi tag project=<nama>, dan IAM role tiap engineer memiliki principal tag project=<nama> yang cocok. Tim keamanan menginginkan SATU custom IAM policy reusable yang otomatis mengizinkan engineer mengakses hanya resource yang tag proyeknya sama tanpa mengedit IAM policy setiap ada proyek baru. Model otorisasi apakah ini?'
    },
    options: [
      { en: 'Discretionary Access Control via public bucket ACLs', id: 'Discretionary Access Control lewat bucket ACL publik' },
      { en: 'Static IP allowlisting in Network ACLs', id: 'Allowlist IP statis di Network ACLs' },
      { en: 'Role-Based Access Control (RBAC) using hard-coded resource ARNs per project', id: 'Role-Based Access Control (RBAC) dengan ARN resource ditulis manual per proyek' },
      { en: 'Attribute-Based Access Control (ABAC) using IAM condition keys comparing aws:PrincipalTag/project to aws:ResourceTag/project', id: 'Attribute-Based Access Control (ABAC) memakai condition key IAM yang mencocokkan aws:PrincipalTag/project dengan aws:ResourceTag/project' }
    ],
    answer: 3,
    why: {
      en: 'Attribute-Based Access Control (ABAC) in AWS IAM evaluates attributes (tags) dynamically using condition keys like aws:PrincipalTag and aws:ResourceTag, scaling cleanly across rapidly added projects with zero policy edits.',
      id: 'Attribute-Based Access Control (ABAC) di AWS IAM mengevaluasi atribut (tag) secara dinamis lewat condition key aws:PrincipalTag dan aws:ResourceTag sehingga otomatis skalabel untuk proyek baru tanpa mengedit policy.'
    },
    wrong: [
      { en: 'Public bucket ACLs expose data publicly and do not match principal tags.', id: 'Bucket ACL publik membuka data ke publik dan tidak mencocokkan tag principal.' },
      { en: 'Network ACLs filter IP addresses and ports, not IAM principal/resource project tags.', id: 'Network ACL menyaring IP dan port, bukan tag proyek IAM.' },
      { en: 'Hard-coding ARNs per project forces editing policies every time a new project launches—the exact bottleneck ABAC solves.', id: 'Menulis ARN manual per proyek mengharuskan edit policy tiap ada proyek baru—justru masalah yang diselesaikan ABAC.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['IAM role carries a matching principal tag project=<name>', 'cocokkan tag pengguna dengan tag resource', 'ABAC (aws:PrincipalTag = aws:ResourceTag)'],
      ['without editing the IAM policy for every new project', 'skala izin dinamis tanpa edit policy', 'Attribute-Based Access Control (ABAC)']
    ],
    tip: {
      en: 'Match IAM user/role tags to resource tags dynamically without editing policies → ABAC (aws:PrincipalTag / aws:ResourceTag).',
      id: 'Cocokkan tag IAM role & resource secara dinamis tanpa edit policy → ABAC (aws:PrincipalTag / aws:ResourceTag).'
    }
  },
  {
    id: 'dea-d4-10',
    domain: 4,
    task: '4.2',
    q: {
      en: 'A serverless AWS Lambda data pipeline needs to store 20 non-rotating configuration values (S3 target bucket names, batch thresholds, and one encrypted API token for an external partner that does NOT support automated key rotation) at the LOWEST cost. Which AWS service is the MOST cost-effective choice?',
      id: 'Sebuah pipeline data serverless AWS Lambda perlu menyimpan 20 nilai konfigurasi yang tidak dirotasi (nama bucket S3 target, ambang batch, dan satu API token terenkripsi untuk mitra eksternal yang TIDAK mendukung rotasi kunci otomatis) dengan biaya TERENDAH. Layanan AWS mana yang PALING hemat biaya?'
    },
    options: [
      { en: 'AWS Systems Manager Parameter Store (Standard tier with SecureString encrypted via AWS KMS for the API token)', id: 'AWS Systems Manager Parameter Store (tier Standard dengan SecureString terenkripsi AWS KMS untuk API token)' },
      { en: 'AWS Secrets Manager storing 20 separate secrets at per-secret monthly pricing', id: 'AWS Secrets Manager yang menyimpan 20 secret terpisah dengan biaya bulanan per secret' },
      { en: 'AWS CloudHSM dedicated hardware cluster', id: 'Cluster hardware khusus AWS CloudHSM' },
      { en: 'Amazon Redshift Provisioned RA3 table', id: 'Tabel Amazon Redshift Provisioned RA3' }
    ],
    answer: 0,
    why: {
      en: 'SSM Parameter Store Standard tier stores up to 10,000 parameters—including KMS-encrypted SecureString values—at no per-parameter storage charge, making it far cheaper than Secrets Manager when automated rotation is not required.',
      id: 'SSM Parameter Store tier Standard menyimpan hingga 10.000 parameter—termasuk SecureString terenkripsi KMS—tanpa biaya bulanan per parameter, jauh lebih hemat dibanding Secrets Manager bila tidak butuh rotasi otomatis.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'Secrets Manager charges per secret per month and is best reserved for credentials needing built-in automated rotation.', id: 'Secrets Manager menagih biaya bulanan per secret sehingga lebih pas untuk kredensial yang butuh rotasi otomatis.' },
      { en: 'CloudHSM is an expensive dedicated hardware HSM appliance, complete overkill for 20 config strings.', id: 'CloudHSM adalah perangkat keras HSM khusus yang sangat mahal untuk 20 parameter konfigurasi.' },
      { en: 'Redshift RA3 is an analytical data warehouse, not a serverless config/secret store.', id: 'Redshift RA3 adalah data warehouse, bukan penyimpan konfigurasi/secret.' }
    ],
    keywords: [
      ['does NOT support automated key rotation', 'tidak butuh rotasi otomatis', 'SSM Parameter Store (SecureString)'],
      ['at the LOWEST cost', 'hemat biaya tanpa tarif per secret bulanan', 'AWS Systems Manager Parameter Store Standard']
    ],
    tip: {
      en: 'Need auto-rotation → Secrets Manager. Encrypted static API token/config at lowest cost → SSM Parameter Store (SecureString).',
      id: 'Butuh rotasi otomatis → Secrets Manager. Config/token terenkripsi termurah tanpa rotasi → SSM Parameter Store (SecureString).'
    }
  },
  {
    id: 'dea-d4-11',
    domain: 4,
    task: '4.3',
    q: {
      en: 'In Amazon Redshift, a customers table contains sensitive credit_card and email columns. Finance auditors need to see full values, while support analysts querying the exact same table must automatically see masked values (e.g., XXXX-XXXX-XXXX-1234) at query time without duplicating tables or maintaining multiple ETL copies. Which Redshift feature solves this?',
      id: 'Di Amazon Redshift, tabel customers berisi kolom sensitif credit_card dan email. Auditor keuangan harus melihat nilai penuh, sedangkan analis support yang men-query tabel yang sama persis harus otomatis melihat nilai tersamarkan (mis. XXXX-XXXX-XXXX-1234) saat query tanpa menggandakan tabel atau memelihara banyak salinan ETL. Fitur Redshift mana yang menyelesaikan ini?'
    },
    options: [
      { en: 'Amazon Redshift UNLOAD to separate S3 buckets', id: 'Amazon Redshift UNLOAD ke bucket S3 terpisah' },
      { en: 'Amazon Redshift Dynamic Data Masking (CREATE MASKING POLICY attached to Redshift roles)', id: 'Amazon Redshift Dynamic Data Masking (CREATE MASKING POLICY yang dipasang ke role Redshift)' },
      { en: 'Amazon Redshift Concurrency Scaling', id: 'Amazon Redshift Concurrency Scaling' },
      { en: 'Amazon Redshift VACUUM DELETE ONLY', id: 'Amazon Redshift VACUUM DELETE ONLY' }
    ],
    answer: 1,
    why: {
      en: 'Amazon Redshift Dynamic Data Masking applies role-based masking policies dynamically at query time—returning clear values to authorized roles and masked/hashed/null values to restricted roles from one single table.',
      id: 'Amazon Redshift Dynamic Data Masking menerapkan kebijakan penyamaran berbasis role secara dinamis saat query—menampilkan nilai asli ke role berwenang dan nilai tersamarkan/hash/null ke role terbatas dari satu tabel yang sama.'
    },
    wrong: [
      { en: 'UNLOAD duplicates data into S3 rather than dynamically masking live Redshift table columns.', id: 'UNLOAD menggandakan data ke S3, bukan menyamarkan kolom tabel Redshift secara dinamis.' },
      { en: '', id: '' },
      { en: 'Concurrency Scaling adds compute capacity for read bursts; it does not mask sensitive columns.', id: 'Concurrency Scaling menambah kapasitas baca, tidak menyamarkan kolom sensitif.' },
      { en: 'VACUUM DELETE ONLY reclaims deleted disk blocks and does not mask column values.', id: 'VACUUM DELETE ONLY hanya merebut kembali ruang disk terhapus.' }
    ],
    keywords: [
      ['automatically see masked values', 'penyamaran kolom dinamis saat query', 'Amazon Redshift Dynamic Data Masking'],
      ['without duplicating tables', 'satu tabel, beda tampilan sesuai role', 'Redshift Dynamic Data Masking (CREATE MASKING POLICY)']
    ],
    tip: {
      en: 'Mask sensitive Redshift columns dynamically per role with zero table copies → Amazon Redshift Dynamic Data Masking.',
      id: 'Samarkan kolom sensitif Redshift secara dinamis per role tanpa duplikasi tabel → Amazon Redshift Dynamic Data Masking.'
    }
  },
  {
    id: 'dea-d4-12',
    domain: 4,
    task: '4.3',
    q: {
      en: 'Account A owns an Amazon S3 data lake bucket encrypted with a customer-managed AWS KMS key (SSE-KMS). An analytics AWS Glue job running in Account B has been granted S3 bucket policy access and an IAM role allowing s3:GetObject and kms:Decrypt, yet the job STILL fails with AccessDenied when reading encrypted objects. What is missing?',
      id: 'Akun A memiliki bucket data lake Amazon S3 yang dienkripsi memakai customer-managed AWS KMS key (SSE-KMS). Sebuah job analitik AWS Glue di Akun B sudah diberi akses S3 bucket policy dan IAM role yang mengizinkan s3:GetObject dan kms:Decrypt, tetapi job tersebut TETAP gagal dengan AccessDenied saat membaca objek terenkripsi. Apa yang kurang?'
    },
    options: [
      { en: 'Enabling S3 Transfer Acceleration on the bucket in Account A', id: 'Mengaktifkan S3 Transfer Acceleration pada bucket di Akun A' },
      { en: 'Changing the S3 storage class to S3 Standard-IA', id: 'Mengubah kelas penyimpanan S3 ke S3 Standard-IA' },
      { en: 'Updating the AWS KMS Key Policy in Account A to explicitly grant Account B (or its Glue IAM role) permission to use kms:Decrypt on that KMS key', id: 'Memperbarui AWS KMS Key Policy di Akun A agar secara eksplisit mengizinkan Akun B (atau IAM role Glue-nya) memakai kms:Decrypt pada kunci KMS tersebut' },
      { en: 'Creating a second unrelated KMS key inside Account B', id: 'Membuat kunci KMS kedua yang tidak terkait di dalam Akun B' }
    ],
    answer: 2,
    why: {
      en: 'Cross-account AWS KMS access requires explicit permission on BOTH sides: the KMS Key Policy in the key-owning account (Account A) AND the IAM policy in the calling account (Account B). An IAM policy in Account B alone is never sufficient.',
      id: 'Akses AWS KMS lintas akun WAJIB diizinkan di DUA sisi: KMS Key Policy pada akun pemilik kunci (Akun A) DAN IAM policy pada akun pemanggil (Akun B). IAM policy di Akun B saja tidak pernah cukup.'
    },
    wrong: [
      { en: 'S3 Transfer Acceleration does not affect KMS cryptographic authorization.', id: 'S3 Transfer Acceleration tidak berpengaruh pada izin dekripsi KMS.' },
      { en: 'Storage class has nothing to do with cross-account KMS AccessDenied errors.', id: 'Kelas penyimpanan S3 tidak ada kaitannya dengan error AccessDenied KMS lintas akun.' },
      { en: '', id: '' },
      { en: 'A new key in Account B cannot decrypt objects already encrypted by Account A’s KMS key.', id: 'Kunci baru di Akun B tidak bisa mendekripsi objek yang sudah dienkripsi kunci KMS Akun A.' }
    ],
    keywords: [
      ['Account A owns an Amazon S3 data lake bucket encrypted with a customer-managed AWS KMS key', 'enkripsi SSE-KMS lintas akun', 'Wajib izinkan di KMS Key Policy (Akun A) + IAM Policy (Akun B)'],
      ['STILL fails with AccessDenied', 'kurang izin di sisi pemilik kunci KMS', 'Update KMS Key Policy di Akun A']
    ],
    tip: {
      en: 'Cross-account AWS KMS decryption ALWAYS requires BOTH: KMS Key Policy (key owner account) + IAM Policy (caller account).',
      id: 'Dekripsi AWS KMS lintas akun SELALU wajib keduanya: KMS Key Policy (akun pemilik kunci) + IAM Policy (akun pemanggil).'
    }
  },
  {
    id: 'dea-d4-13',
    domain: 4,
    task: '4.3',
    q: {
      en: 'During an AWS Glue Spark ETL job that processes raw customer support exports into a shared analytics zone in Amazon S3, any detected credit card numbers, SSNs, or phone numbers must be automatically redacted or hashed before writing the output Parquet files. Which built-in AWS Glue feature handles this directly inside the ETL job?',
      id: 'Di dalam job AWS Glue Spark ETL yang memproses ekspor customer support mentah ke zona analitik bersama di Amazon S3, setiap nomor kartu kredit, SSN, atau nomor telepon yang terdeteksi harus otomatis disensor (redact) atau di-hash sebelum menulis file Parquet output. Fitur bawaan AWS Glue mana yang menangani ini langsung di dalam job ETL?'
    },
    options: [
      { en: 'AWS Glue Job Bookmarks', id: 'AWS Glue Job Bookmarks' },
      { en: 'AWS Glue Custom Grok Classifier', id: 'AWS Glue Custom Grok Classifier' },
      { en: 'AWS Glue Partition Indexing', id: 'AWS Glue Partition Indexing' },
      { en: 'AWS Glue Detect PII transform (DetectSensitiveData) configured to redact, replace, or hash detected PII entities during ETL', id: 'Transformasi AWS Glue Detect PII (DetectSensitiveData) yang dikonfigurasi untuk me-redact, mengganti, atau me-hash entitas PII terdeteksi selama ETL' }
    ],
    answer: 3,
    why: {
      en: 'AWS Glue includes built-in PII detection transforms (DetectSensitiveData / Detect PII in Glue Studio and PySpark) that identify sensitive entities (SSNs, credit cards, emails, phone numbers) and redact or mask them inline before writing curated data.',
      id: 'AWS Glue memiliki transformasi bawaan PII detection (DetectSensitiveData / Detect PII di Glue Studio & PySpark) untuk mendeteksi entitas sensitif (SSN, kartu kredit, email, telepon) dan langsung me-redact atau menyamarkannya saat ETL.'
    },
    wrong: [
      { en: 'Job Bookmarks track incremental file processing state; they do not detect or mask PII.', id: 'Job Bookmarks hanya melacak file yang sudah diproses, bukan mendeteksi/menyensor PII.' },
      { en: 'Custom Grok Classifiers parse log schemas during crawling, not inline PII redaction.', id: 'Custom Grok Classifier hanya mem-parsing skema saat crawling, bukan menyensor PII.' },
      { en: 'Partition Indexing speeds up Glue Catalog partition filtering and does not inspect column contents for PII.', id: 'Partition Indexing mempercepat filter partisi katalog, bukan mendeteksi PII.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['credit card numbers, SSNs, or phone numbers must be automatically redacted or hashed', 'deteksi & masking PII inline saat ETL', 'AWS Glue Detect PII transform'],
      ['inside the ETL job', 'transformasi bawaan Glue Studio / Spark', 'AWS Glue PII Detection (DetectSensitiveData)']
    ],
    tip: {
      en: 'Inline PII detection & redaction/hashing during Spark ETL → AWS Glue Detect PII transform (or DataBrew PII recipes for no-code).',
      id: 'Deteksi & redaksi/hashing PII inline saat ETL Spark → AWS Glue Detect PII transform (atau DataBrew untuk no-code).'
    }
  },
  {
    id: 'dea-d4-14',
    domain: 4,
    task: '4.3',
    q: {
      en: 'A compliance policy mandates that ALL traffic accessing an Amazon S3 data lake bucket must be encrypted in transit over HTTPS/TLS, and any unencrypted HTTP request must be rejected automatically—even if an IAM role otherwise allows s3:GetObject. How should the data engineer enforce this?',
      id: 'Kebijakan kepatuhan mewajibkan SELURUH trafik yang mengakses bucket data lake Amazon S3 terenkripsi saat transit lewat HTTPS/TLS, dan permintaan HTTP tanpa enkripsi harus otomatis ditolak—meskipun IAM role sebenarnya mengizinkan s3:GetObject. Bagaimana data engineer menegakkannya?'
    },
    options: [
      { en: 'Add a Deny statement to the S3 bucket policy with the condition {"Bool": {"aws:SecureTransport": "false"}}.', id: 'Tambahkan pernyataan Deny pada S3 bucket policy dengan kondisi {"Bool": {"aws:SecureTransport": "false"}}.' },
      { en: 'Enable SSE-KMS default encryption on the S3 bucket, which automatically blocks plaintext HTTP requests.', id: 'Aktifkan enkripsi default SSE-KMS pada bucket S3 agar permintaan HTTP plaintext otomatis diblokir.' },
      { en: 'Turn on S3 Versioning and S3 Access Logging.', id: 'Aktifkan S3 Versioning dan S3 Access Logging.' },
      { en: 'Attach an S3 Lifecycle rule moving HTTP requests to Glacier.', id: 'Pasang aturan S3 Lifecycle untuk memindahkan request HTTP ke Glacier.' }
    ],
    answer: 0,
    why: {
      en: 'An explicit Deny in the S3 bucket policy when aws:SecureTransport is false overrides any Allow policy and guarantees that all unencrypted HTTP traffic is rejected while HTTPS/TLS traffic succeeds.',
      id: 'Pernyataan Explicit Deny pada S3 bucket policy saat aws:SecureTransport bernilai false selalu mengalahkan Allow mana pun dan menjamin seluruh request HTTP tak terenkripsi ditolak sementara HTTPS/TLS lolos.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'SSE-KMS encrypts data at rest on S3 disks; it does NOT block unencrypted HTTP requests in transit.', id: 'SSE-KMS hanya mengenkripsi data at rest di disk S3 dan TIDAK memblokir request HTTP tanpa TLS.' },
      { en: 'Versioning and access logging do not enforce TLS encryption in transit.', id: 'Versioning dan access logging tidak memaksakan enkripsi TLS saat transit.' },
      { en: 'S3 Lifecycle manages object storage classes, not HTTP/TLS transport enforcement.', id: 'S3 Lifecycle mengelola kelas penyimpanan objek, bukan enkripsi transport HTTP/TLS.' }
    ],
    keywords: [
      ['encrypted in transit over HTTPS/TLS', 'wajib HTTPS/TLS ke bucket S3', 'S3 bucket policy Deny aws:SecureTransport = false'],
      ['unencrypted HTTP request must be rejected automatically', 'tolak HTTP meski IAM mengizinkan', 'Explicit Deny aws:SecureTransport: false']
    ],
    tip: {
      en: 'Enforce HTTPS-only in transit on S3 → Bucket Policy Explicit Deny when aws:SecureTransport = false.',
      id: 'Paksa hanya HTTPS saat transit ke S3 → Bucket Policy Explicit Deny saat aws:SecureTransport = false.'
    }
  },
  {
    id: 'dea-d4-15',
    domain: 4,
    task: '4.3',
    q: {
      en: 'A strict defense regulation requires sensitive payloads produced on-premises to be encrypted BEFORE leaving the client application (before transit) using customer-controlled cryptographic libraries, AND requires that AWS Glue job bookmarks, temporary S3 shuffle outputs, and CloudWatch job logs are encrypted at rest with AWS KMS. Which combination satisfies both requirements?',
      id: 'Regulasi pertahanan yang ketat mewajibkan payload sensitif dari on-premises dienkripsi SEBELUM meninggalkan aplikasi klien (before transit) memakai library kriptografi kendali pelanggan, DAN mewajibkan Glue job bookmarks, output S3, serta log CloudWatch Glue terenkripsi at rest memakai AWS KMS. Kombinasi mana yang memenuhi kedua syarat?'
    },
    options: [
      { en: 'Upload plaintext files over HTTP and rely solely on default SSE-S3.', id: 'Unggah file plaintext lewat HTTP dan hanya mengandalkan SSE-S3 default.' },
      { en: 'Use client-side encryption (e.g., AWS Encryption SDK / S3 Client-Side Encryption) before uploading from on-premises, and attach an AWS Glue Security Configuration enabling KMS encryption for S3 data, job bookmarks, and CloudWatch logs.', id: 'Gunakan client-side encryption (mis. AWS Encryption SDK / S3 Client-Side Encryption) sebelum upload dari on-premises, lalu pasang AWS Glue Security Configuration yang mengaktifkan enkripsi KMS untuk data S3, job bookmarks, dan log CloudWatch.' },
      { en: 'Store plaintext payloads in Amazon SQS and enable S3 Versioning.', id: 'Simpan payload plaintext di Amazon SQS dan aktifkan S3 Versioning.' },
      { en: 'Enable Amazon CloudFront caching in front of the on-premises server.', id: 'Aktifkan caching Amazon CloudFront di depan server on-premises.' }
    ],
    answer: 1,
    why: {
      en: 'Client-Side Encryption encrypts data before transit (before leaving the client/on-prem host), and an AWS Glue Security Configuration centrally enforces AWS KMS encryption across Glue S3 outputs, job bookmarks, and CloudWatch logs.',
      id: 'Client-Side Encryption mengenkripsi data sebelum transit (sebelum keluar dari aplikasi klien/on-prem), sementara AWS Glue Security Configuration menegakkan enkripsi KMS secara terpusat untuk output S3, job bookmarks, dan log CloudWatch Glue.'
    },
    wrong: [
      { en: 'Uploading plaintext over HTTP violates both before-transit and in-transit encryption mandates, and SSE-S3 does not encrypt Glue bookmarks or CloudWatch logs.', id: 'Upload plaintext via HTTP melanggar syarat enkripsi sebelum & saat transit, dan SSE-S3 tidak mengenkripsi bookmark/log Glue.' },
      { en: '', id: '' },
      { en: 'Plaintext SQS and S3 Versioning do not provide client-side encryption or Glue log/bookmark encryption.', id: 'SQS plaintext dan S3 Versioning tidak menyediakan enkripsi client-side maupun enkripsi bookmark/log Glue.' },
      { en: 'CloudFront caching does not perform client-side encryption or Glue Security Configuration.', id: 'CloudFront tidak melakukan enkripsi client-side maupun enkripsi log/bookmark Glue.' }
    ],
    keywords: [
      ['encrypted BEFORE leaving the client application (before transit)', 'enkripsi sebelum data keluar dari klien', 'Client-Side Encryption (AWS Encryption SDK)'],
      ['AWS Glue job bookmarks, temporary S3 shuffle outputs, and CloudWatch job logs are encrypted', 'enkripsi terpusat komponen Glue', 'AWS Glue Security Configuration']
    ],
    tip: {
      en: 'Encrypt BEFORE transit → Client-Side Encryption. Encrypt Glue S3 output + bookmarks + CloudWatch logs → Glue Security Configuration.',
      id: 'Enkripsi SEBELUM transit → Client-Side Encryption. Enkripsi output + bookmark + log Glue → Glue Security Configuration.'
    }
  },
  {
    id: 'dea-d4-16',
    domain: 4,
    task: '4.4',
    q: {
      en: 'Internal security auditors must run ad-hoc SQL queries directly over 3 years of immutable AWS CloudTrail API events and AWS Config configuration items across the entire AWS Organization—without setting up or managing S3 buckets, AWS Glue Crawlers, partition scripts, or Amazon Athena tables. Which AWS service is purpose-built for this?',
      id: 'Auditor keamanan internal harus menjalankan query SQL ad-hoc langsung atas 3 tahun event API AWS CloudTrail dan item konfigurasi AWS Config yang immutable di seluruh AWS Organization—tanpa menyiapkan atau mengelola bucket S3, AWS Glue Crawlers, skrip partisi, atau tabel Amazon Athena. Layanan AWS mana yang dirancang khusus untuk ini?'
    },
    options: [
      { en: 'Amazon CloudWatch Synthetics', id: 'Amazon CloudWatch Synthetics' },
      { en: 'Amazon Quick (QuickSight) Q', id: 'Amazon Quick (QuickSight) Q' },
      { en: 'AWS CloudTrail Lake', id: 'AWS CloudTrail Lake' },
      { en: 'AWS Glue DataBrew', id: 'AWS Glue DataBrew' }
    ],
    answer: 2,
    why: {
      en: 'AWS CloudTrail Lake is a managed, immutable audit data lake that stores CloudTrail events, AWS Config items, and external audit logs (up to 10 years) and lets auditors run SQL queries directly with zero S3/Glue/Athena ETL setup.',
      id: 'AWS CloudTrail Lake adalah audit data lake terkelola dan immutable yang menyimpan event CloudTrail, item AWS Config, dan log audit eksternal (hingga 10 tahun) sehingga auditor bisa langsung menjalankan query SQL tanpa setup S3/Glue/Athena.'
    },
    wrong: [
      { en: 'CloudWatch Synthetics runs availability canaries against endpoints, not SQL audit queries over CloudTrail.', id: 'CloudWatch Synthetics menjalankan uji endpoint, bukan query SQL audit atas CloudTrail.' },
      { en: 'Quick (QuickSight) is a BI dashboarding tool, not a managed immutable CloudTrail SQL audit store.', id: 'Quick (QuickSight) adalah alat BI, bukan penyimpan log audit immutable CloudTrail.' },
      { en: '', id: '' },
      { en: 'Glue DataBrew prepares datasets visually rather than querying immutable CloudTrail audit stores.', id: 'Glue DataBrew untuk pembersihan data visual, bukan data lake audit CloudTrail.' }
    ],
    keywords: [
      ['SQL queries directly over 3 years of immutable AWS CloudTrail API events', 'query SQL terpusat atas log audit immutable', 'AWS CloudTrail Lake'],
      ['without setting up or managing S3 buckets, AWS Glue Crawlers', 'tanpa bangun pipeline S3+Glue+Athena', 'AWS CloudTrail Lake']
    ],
    tip: {
      en: 'Centralized immutable SQL queries over CloudTrail + Config audit events without S3/Glue/Athena setup → AWS CloudTrail Lake.',
      id: 'Query SQL terpusat atas log audit immutable CloudTrail + Config tanpa setup S3/Athena → AWS CloudTrail Lake.'
    }
  },
  {
    id: 'dea-d4-17',
    domain: 4,
    task: '4.4',
    q: {
      en: 'By default, AWS CloudTrail logs management events (such as CreateBucket or PutBucketPolicy) for a financial data lake, but auditors now require a complete audit trail of EVERY object-level s3:GetObject and s3:PutObject call on the regulated bucket to see who downloaded sensitive Parquet files. What must the data engineer enable?',
      id: 'Secara default, AWS CloudTrail mencatat management events (seperti CreateBucket atau PutBucketPolicy) untuk data lake keuangan, tetapi auditor sekarang mewajibkan jejak audit lengkap untuk SETIAP panggilan level objek s3:GetObject dan s3:PutObject pada bucket teregulasi guna melihat siapa mengunduh file Parquet sensitif. Apa yang harus diaktifkan data engineer?'
    },
    options: [
      { en: 'Amazon S3 Intelligent-Tiering', id: 'Amazon S3 Intelligent-Tiering' },
      { en: 'AWS Config resource recording alone', id: 'Perekaman resource AWS Config saja' },
      { en: 'Amazon CloudWatch Container Insights', id: 'Amazon CloudWatch Container Insights' },
      { en: 'AWS CloudTrail Data Events for Amazon S3 on that regulated bucket (plus Log File Integrity Validation)', id: 'AWS CloudTrail Data Events untuk Amazon S3 pada bucket teregulasi tersebut (ditambah Log File Integrity Validation)' }
    ],
    answer: 3,
    why: {
      en: 'CloudTrail Management Events capture control-plane actions (bucket creation/policies), whereas object-level S3 reads/writes (GetObject, PutObject, DeleteObject) require explicitly enabling CloudTrail Data Events for Amazon S3.',
      id: 'CloudTrail Management Events hanya mencatat aksi control-plane (buat bucket/policy), sedangkan baca/tulis level objek S3 (GetObject, PutObject, DeleteObject) wajib mengaktifkan CloudTrail Data Events untuk Amazon S3.'
    },
    wrong: [
      { en: 'Intelligent-Tiering moves storage tiers and does not audit object-level S3 downloads.', id: 'Intelligent-Tiering hanya mengatur tier penyimpanan, bukan audit unduhan objek S3.' },
      { en: 'AWS Config tracks bucket configuration changes, not individual object-level GetObject calls.', id: 'AWS Config melacak perubahan konfigurasi bucket, bukan panggilan GetObject per objek.' },
      { en: 'Container Insights monitors ECS/EKS metrics, not S3 object-level audit trails.', id: 'Container Insights memantau metrik container ECS/EKS, bukan audit objek S3.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['EVERY object-level s3:GetObject and s3:PutObject call', 'audit baca/tulis level objek S3', 'AWS CloudTrail Data Events'],
      ['By default, AWS CloudTrail logs management events', 'bedakan Management Events vs Data Events', 'Aktifkan CloudTrail S3 Data Events']
    ],
    tip: {
      en: 'Audit bucket/table creation → CloudTrail Management Events. Audit S3 GetObject/PutObject & Lambda invocations → CloudTrail Data Events.',
      id: 'Audit buat bucket/policy → CloudTrail Management Events. Audit S3 GetObject/PutObject → CloudTrail Data Events.'
    }
  },
  {
    id: 'dea-d4-18',
    domain: 4,
    task: '4.4',
    q: {
      en: 'A global telecom generates 2 petabytes of raw firewall, DNS, and pipeline audit logs per month stored in Amazon S3. Once a week, security engineers must perform heavy distributed parsing, regex extraction, cross-log session joins, and anomaly feature generation over multi-terabyte log slices to produce compliance reports. Which AWS service handles this petabyte-scale batch log processing BEST?',
      id: 'Sebuah perusahaan telekomunikasi global menghasilkan 2 petabyte log audit firewall, DNS, dan pipeline mentah per bulan di Amazon S3. Seminggu sekali, security engineer harus melakukan parsing terdistribusi berat, ekstraksi regex, join sesi lintas log, dan pembuatan fitur anomali pada potongan log multi-terabyte untuk laporan kepatuhan. Layanan AWS mana yang PALING baik menangani pemrosesan log batch skala petabyte ini?'
    },
    options: [
      { en: 'Amazon EMR (running distributed Apache Spark jobs on transient clusters with Spot Task nodes reading directly from S3 via EMRFS)', id: 'Amazon EMR (menjalankan job Apache Spark terdistribusi di cluster transient dengan Task nodes Spot membaca langsung dari S3 via EMRFS)' },
      { en: 'Amazon CloudWatch Logs Insights over a single log group', id: 'Amazon CloudWatch Logs Insights atas satu log group' },
      { en: 'A single AWS Lambda function with 512 MB memory', id: 'Satu fungsi AWS Lambda dengan memori 512 MB' },
      { en: 'Amazon DynamoDB scan', id: 'Scan Amazon DynamoDB' }
    ],
    answer: 0,
    why: {
      en: 'When audit log volumes reach multi-terabyte to petabyte scale requiring complex distributed parsing, joins, and ML feature engineering, Amazon EMR (Apache Spark/Hadoop) with EMRFS over S3 delivers unmatched distributed scale and cost efficiency (especially with transient clusters + Spot Task nodes).',
      id: 'Saat volume log audit mencapai skala multi-terabyte hingga petabyte dengan parsing kompleks, join lintas log, dan ekstraksi fitur, Amazon EMR (Apache Spark/Hadoop) membaca S3 lewat EMRFS memberi skalabilitas terdistribusi dan efisiensi biaya terbaik.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'CloudWatch Logs Insights is designed for interactive queries on CloudWatch Log Groups, not multi-petabyte batch ETL joins on S3.', id: 'CloudWatch Logs Insights untuk query interaktif di Log Groups, bukan ETL join batch skala petabyte di S3.' },
      { en: 'A 512 MB Lambda function (15-min cap) cannot process multi-terabyte/petabyte log joins.', id: 'Fungsi Lambda 512 MB (batas 15 menit) tidak sanggup mengolah join log multi-terabyte.' },
      { en: 'DynamoDB is an operational key-value database, not a petabyte batch log processing engine.', id: 'DynamoDB adalah database key-value operasional, bukan mesin pemrosesan log petabyte.' }
    ],
    keywords: [
      ['2 petabytes of raw firewall, DNS, and pipeline audit logs', 'volume log sangat masif skala petabyte', 'Amazon EMR (Spark/EMRFS)'],
      ['heavy distributed parsing, regex extraction, cross-log session joins', 'pemrosesan batch log terdistribusi berat', 'Amazon EMR']
    ],
    tip: {
      en: 'Log analysis scale guide: Logs Insights (CloudWatch ad-hoc) · Athena (archived S3 SQL) · OpenSearch (real-time full-text) · EMR (petabyte batch).',
      id: 'Skala analisis log: Logs Insights (ad-hoc CW) · Athena (SQL S3 arsip) · OpenSearch (full-text real-time) · EMR (batch petabyte).'
    }
  },
  {
    id: 'dea-d4-19',
    domain: 4,
    task: '4.4',
    q: {
      en: 'A security team needs to centralize application logs from 20 workload AWS accounts into one dedicated Security Audit account’s CloudWatch Logs / OpenSearch pipeline while encrypting every log group at rest with a KMS customer-managed key and enforcing a 1-year retention period so logs never expire prematurely or linger indefinitely. Which approach meets all requirements?',
      id: 'Tim keamanan perlu memusatkan log aplikasi dari 20 akun AWS workload ke pipeline CloudWatch Logs / OpenSearch di satu akun Security Audit khusus sambil mengenkripsi tiap log group at rest dengan KMS customer-managed key dan menerapkan retensi 1 tahun agar log tidak hilang dini atau menumpuk selamanya. Pendekatan mana yang memenuhi semua syarat?'
    },
    options: [
      { en: 'Leave CloudWatch Logs retention at "Never Expire" without encryption and manually download logs from all 20 accounts.', id: 'Biarkan retensi CloudWatch Logs di "Never Expire" tanpa enkripsi lalu unduh manual log dari 20 akun.' },
      { en: 'Associate a KMS CMK with each CloudWatch Log Group, configure a 365-day retention policy, and use cross-account CloudWatch Logs Subscription Filters (via a CloudWatch Logs destination / Kinesis or Firehose) into the Security Audit account.', id: 'Kaitkan KMS CMK pada tiap CloudWatch Log Group, atur kebijakan retensi 365 hari, dan gunakan cross-account CloudWatch Logs Subscription Filters (lewat CloudWatch Logs destination / Kinesis atau Firehose) ke akun Security Audit.' },
      { en: 'Disable CloudWatch Logs in all 20 workload accounts to avoid storing logs.', id: 'Matikan CloudWatch Logs di seluruh 20 akun workload agar tidak perlu menyimpan log.' },
      { en: 'Store all application logs in public Amazon S3 buckets without KMS.', id: 'Simpan seluruh log aplikasi di bucket Amazon S3 publik tanpa KMS.' }
    ],
    answer: 1,
    why: {
      en: 'CloudWatch Log Groups natively support KMS CMK encryption, explicit retention periods (e.g., 365 days), and cross-account log delivery via Subscription Filters to a centralized destination in the Security Audit account.',
      id: 'CloudWatch Log Groups mendukung enkripsi KMS CMK, kebijakan retensi eksplisit (mis. 365 hari), serta pengiriman log lintas akun lewat Subscription Filters menuju destination terpusat di akun Security Audit.'
    },
    wrong: [
      { en: 'Manual downloads with Never Expire and no KMS violate automation, encryption, and 1-year retention requirements.', id: 'Unduh manual tanpa enkripsi KMS dan Never Expire melanggar syarat otomasi, enkripsi, dan retensi 1 tahun.' },
      { en: '', id: '' },
      { en: 'Disabling logging breaks compliance and auditability completely.', id: 'Mematikan logging melanggar seluruh kebutuhan kepatuhan dan audit.' },
      { en: 'Public unencrypted S3 buckets expose sensitive application logs to the internet.', id: 'Bucket S3 publik tanpa enkripsi membocorkan log aplikasi sensitif ke internet.' }
    ],
    keywords: [
      ['centralize application logs from 20 workload AWS accounts', 'agregasi log aplikasi lintas akun', 'Cross-account CloudWatch Logs Subscription Filters'],
      ['encrypting every log group at rest with a KMS customer-managed key and enforcing a 1-year retention', 'KMS CMK + retention policy CloudWatch Logs', 'CloudWatch Log Group KMS + 365-day retention']
    ],
    tip: {
      en: 'Centralized auditable application logs → CloudWatch Log Groups (KMS CMK + retention) + cross-account Subscription Filters.',
      id: 'Log aplikasi audit terpusat → CloudWatch Log Groups (KMS CMK + retensi) + cross-account Subscription Filters.'
    }
  },
  {
    id: 'dea-d4-20',
    domain: 4,
    task: '4.4',
    q: {
      en: 'During a forensic review of an Amazon S3 audit log archive, auditors ask how they can mathematically verify that AWS CloudTrail log files delivered to S3 have NOT been tampered with, modified, or silently deleted after CloudTrail delivered them. Which CloudTrail setting provides this cryptographic proof?',
      id: 'Saat tinjauan forensik atas arsip log audit Amazon S3, auditor menanyakan bagaimana mereka bisa memverifikasi secara matematis bahwa file log AWS CloudTrail yang dikirim ke S3 TIDAK pernah diubah, dimodifikasi, atau dihapus diam-diam setelah dikirim CloudTrail. Pengaturan CloudTrail mana yang menyediakan bukti kriptografis ini?'
    },
    options: [
      { en: 'CloudTrail Multi-Region Trail alone', id: 'CloudTrail Multi-Region Trail saja' },
      { en: 'Amazon S3 Requester Pays', id: 'Amazon S3 Requester Pays' },
      { en: 'AWS CloudTrail Log File Integrity Validation (using SHA-256 hashes and RSA-signed digest files verified via aws cloudtrail validate-logs)', id: 'AWS CloudTrail Log File Integrity Validation (memakai hash SHA-256 dan file digest bertanda tangan RSA yang diverifikasi lewat aws cloudtrail validate-logs)' },
      { en: 'Amazon CloudWatch Anomaly Detection', id: 'Amazon CloudWatch Anomaly Detection' }
    ],
    answer: 2,
    why: {
      en: 'CloudTrail Log File Integrity Validation creates hourly digitally signed digest files containing SHA-256 hashes of every delivered log file, letting auditors prove mathematically whether any log file was altered or deleted after delivery.',
      id: 'CloudTrail Log File Integrity Validation menghasilkan file digest bertanda tangan digital tiap jam berisi hash SHA-256 dari setiap file log sehingga auditor dapat membuktikan secara matematis apakah ada file log yang diubah atau dihapus setelah dikirim.'
    },
    wrong: [
      { en: 'Multi-Region Trail ensures events from all Regions are captured, but it does not cryptographically validate log file integrity.', id: 'Multi-Region Trail hanya menangkap event dari semua Region, tidak menyediakan validasi hash integritas file.' },
      { en: 'S3 Requester Pays only changes who pays for S3 data transfer.', id: 'S3 Requester Pays hanya mengatur siapa yang membayar biaya transfer unduhan.' },
      { en: '', id: '' },
      { en: 'CloudWatch Anomaly Detection spots metric pattern deviations, not cryptographic log tampering.', id: 'CloudWatch Anomaly Detection mendeteksi anomali metrik, bukan manipulasi file log kriptografis.' }
    ],
    keywords: [
      ['mathematically verify that AWS CloudTrail log files', 'bukti kriptografis log tidak diubah/dihapus', 'CloudTrail Log File Integrity Validation'],
      ['NOT been tampered with, modified, or silently deleted', 'SHA-256 digest files + validate-logs', 'Log File Integrity Validation']
    ],
    tip: {
      en: 'Prove CloudTrail S3 log files were never tampered with or deleted → CloudTrail Log File Integrity Validation.',
      id: 'Buktikan file log CloudTrail di S3 tidak pernah diubah/dihapus → CloudTrail Log File Integrity Validation.'
    }
  },
  {
    id: 'dea-d4-21',
    domain: 4,
    task: '4.5',
    q: {
      en: 'A corporate analytics team owns a producer Amazon Redshift RA3 cluster containing live curated sales tables. Two other business-unit AWS accounts with their own Redshift Serverless workgroups need instant read access to those exact live tables with ZERO data copying, zero ETL pipelines, and isolated compute billing. Which Redshift feature should they use?',
      id: 'Tim analitik korporat memiliki cluster producer Amazon Redshift RA3 berisi tabel penjualan olahan live. Dua akun AWS unit bisnis lain dengan workgroup Redshift Serverless sendiri perlu akses baca instan ke tabel live tersebut dengan TANPA salin data, tanpa pipeline ETL, dan tagihan compute terpisah. Fitur Redshift mana yang harus mereka pakai?'
    },
    options: [
      { en: 'Schedule nightly Redshift UNLOAD to S3 and COPY into both consumer workgroups.', id: 'Jadwalkan Redshift UNLOAD ke S3 tiap malam lalu COPY ke kedua workgroup konsumen.' },
      { en: 'Give both external accounts the producer cluster master username and password.', id: 'Berikan username dan password master cluster producer ke kedua akun eksternal.' },
      { en: 'Use AWS DMS to replicate Redshift tables into Amazon DynamoDB.', id: 'Gunakan AWS DMS untuk mereplikasi tabel Redshift ke Amazon DynamoDB.' },
      { en: 'Configure Amazon Redshift Data Sharing (CREATE DATASHARE, GRANT USAGE to consumer accounts/namespaces) for live, zero-copy cross-account sharing.', id: 'Konfigurasikan Amazon Redshift Data Sharing (CREATE DATASHARE, GRANT USAGE ke akun/namespace konsumen) untuk berbagi data live lintas akun tanpa menyalin data.' }
    ],
    answer: 3,
    why: {
      en: 'Amazon Redshift Data Sharing provides live, transactionally consistent read access to Redshift tables across clusters, workgroups, AWS accounts, and Regions with zero data copying and full compute isolation.',
      id: 'Amazon Redshift Data Sharing memberikan akses baca live dan konsisten atas tabel Redshift lintas cluster, workgroup, akun AWS, dan Region tanpa menyalin data sama sekali serta dengan isolasi komputasi penuh.'
    },
    wrong: [
      { en: 'UNLOAD + COPY duplicates data, introduces stale nightly lag, and adds ETL operational overhead.', id: 'UNLOAD + COPY menggandakan data, membuat data basi semalam, dan menambah beban ETL.' },
      { en: 'Sharing master credentials violates security boundaries and mixes consumer compute load onto the producer cluster.', id: 'Berbagi kredensial master melanggar keamanan dan mencampurkan beban compute ke cluster producer.' },
      { en: 'DMS to DynamoDB copies data into an unsuitable NoSQL store for Redshift analytics.', id: 'Replikasi ke DynamoDB menyalin data ke NoSQL yang tidak cocok untuk analitik Redshift.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['instant read access to those exact live tables with ZERO data copying', 'berbagi tabel Redshift live tanpa salin data', 'Amazon Redshift Data Sharing'],
      ['isolated compute billing', 'lintas akun / workgroup Redshift', 'Redshift Data Sharing (CREATE DATASHARE)']
    ],
    tip: {
      en: 'Live cross-cluster / cross-account Redshift sharing with ZERO data copy → Amazon Redshift Data Sharing.',
      id: 'Berbagi tabel Redshift live lintas cluster/akun TANPA salin data → Amazon Redshift Data Sharing.'
    }
  },
  {
    id: 'dea-d4-22',
    domain: 4,
    task: '4.5',
    q: {
      en: 'External partners periodically drop unverified CSV files into an Amazon S3 data lake landing bucket. Security requires automated discovery of any unexpected PII (such as national IDs, credit cards, or bank accounts) inside those S3 objects and automatically alerting or restricting access in AWS Lake Formation when PII is found. Which service combination solves this?',
      id: 'Mitra eksternal secara berkala menaruh file CSV yang belum terverifikasi ke bucket landing data lake Amazon S3. Tim keamanan mewajibkan deteksi otomatis bila ada PII tak terduga (seperti nomor KTP/SSN, kartu kredit, atau rekening bank) di dalam objek S3 tersebut serta otomatis memberi alert atau membatasi akses di AWS Lake Formation saat PII ditemukan. Kombinasi layanan mana yang menyelesaikan ini?'
    },
    options: [
      { en: 'Enable Amazon Macie sensitive data discovery jobs on the S3 bucket, routing Macie findings through Amazon EventBridge to notify security and invoke Lambda/Step Functions to quarantine files or update AWS Lake Formation permissions/LF-Tags.', id: 'Aktifkan discovery job data sensitif Amazon Macie pada bucket S3, rutekan temuan Macie lewat Amazon EventBridge untuk memberi alert tim keamanan dan memicu Lambda/Step Functions guna mengkarantina file atau memperbarui izin/LF-Tags AWS Lake Formation.' },
      { en: 'Enable Amazon GuardDuty EKS Runtime Monitoring on the S3 bucket.', id: 'Aktifkan Amazon GuardDuty EKS Runtime Monitoring pada bucket S3.' },
      { en: 'Use AWS Shield Advanced to scan CSV files for credit card numbers.', id: 'Gunakan AWS Shield Advanced untuk memindai nomor kartu kredit di dalam file CSV.' },
      { en: 'Run Amazon Route 53 DNSSEC on the landing bucket.', id: 'Jalankan Amazon Route 53 DNSSEC pada bucket landing.' }
    ],
    answer: 0,
    why: {
      en: 'Amazon Macie uses ML and pattern matching to automatically discover and classify PII in Amazon S3, publishing findings to EventBridge so automated workflows can quarantine objects or apply restrictive Lake Formation LF-Tags/permissions.',
      id: 'Amazon Macie menggunakan ML dan pencocokan pola untuk menemukan serta mengklasifikasikan PII di Amazon S3 secara otomatis, lalu mengirim temuan ke EventBridge agar workflow otomatis bisa mengkarantina objek atau memperketat izin/LF-Tags Lake Formation.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'GuardDuty detects account/runtime security threats (compromised credentials, malware), not CSV PII classification.', id: 'GuardDuty mendeteksi ancaman keamanan/serangan, bukan klasifikasi kolom PII di dalam file CSV S3.' },
      { en: 'AWS Shield Advanced protects against DDoS attacks, not PII inside S3 objects.', id: 'AWS Shield Advanced adalah proteksi DDoS, bukan pemindai PII di S3.' },
      { en: 'Route 53 DNSSEC secures DNS records and does not inspect S3 files.', id: 'Route 53 DNSSEC mengamankan DNS, bukan memeriksa isi file S3.' }
    ],
    keywords: [
      ['automated discovery of any unexpected PII', 'deteksi otomatis data sensitif/PII di S3', 'Amazon Macie'],
      ['restricting access in AWS Lake Formation when PII is found', 'otomatisasi temuan PII ke tata kelola', 'Amazon Macie → EventBridge → Lambda/Lake Formation']
    ],
    tip: {
      en: 'Discover PII automatically in Amazon S3 (+ trigger Lake Formation governance) → Amazon Macie + EventBridge.',
      id: 'Temukan PII otomatis di Amazon S3 (+ picu tata kelola Lake Formation) → Amazon Macie + EventBridge.'
    }
  },
  {
    id: 'dea-d4-23',
    domain: 4,
    task: '4.5',
    q: {
      en: 'Due to strict national data sovereignty laws, a European bank must ensure that NO raw data, Amazon S3 replications, or database backups in its AWS Organizations member accounts can ever be created in or replicated to any AWS Region outside eu-central-1 and eu-west-1. Which preventive guardrail enforces this organization-wide?',
      id: 'Karena undang-undang kedaulatan data (data sovereignty) yang ketat, sebuah bank Eropa harus memastikan TIDAK ADA data mentah, replikasi Amazon S3, atau backup database di seluruh member account AWS Organizations yang bisa dibuat atau direplikasi ke Region AWS mana pun di luar eu-central-1 dan eu-west-1. Guardrail preventif mana yang menegakkan aturan ini lintas organisasi?'
    },
    options: [
      { en: 'Send an email policy reminder to developers once a year.', id: 'Kirim email pengingat kebijakan ke developer setahun sekali.' },
      { en: 'Attach an AWS Organizations Service Control Policy (SCP) using an explicit Deny with the aws:RequestedRegion condition blocking all Regions outside eu-central-1 and eu-west-1, paired with strict IAM/S3 policies restricting s3:PutReplicationConfiguration and backup destination Regions.', id: 'Pasang AWS Organizations Service Control Policy (SCP) berisi explicit Deny dengan kondisi aws:RequestedRegion yang memblokir semua Region di luar eu-central-1 dan eu-west-1, dipadukan dengan policy IAM/S3 ketat yang membatasi s3:PutReplicationConfiguration dan Region tujuan backup.' },
      { en: 'Enable Amazon CloudFront geo-restriction on the bank’s marketing website.', id: 'Aktifkan geo-restriction Amazon CloudFront pada situs web marketing bank.' },
      { en: 'Turn on S3 Transfer Acceleration in eu-central-1.', id: 'Aktifkan S3 Transfer Acceleration di eu-central-1.' }
    ],
    answer: 1,
    why: {
      en: 'An AWS Organizations SCP denying actions when aws:RequestedRegion is not in the approved list (combined with strict controls on S3 replication rules and AWS Backup copy destinations) acts as a hard preventive guardrail maintaining data sovereignty.',
      id: 'AWS Organizations SCP yang menolak aksi saat aws:RequestedRegion di luar daftar Region resmi (dipadukan dengan pembatasan aturan replikasi S3 dan tujuan backup) bertindak sebagai guardrail preventif keras untuk menjaga data sovereignty.'
    },
    wrong: [
      { en: 'Email reminders are not technical preventive controls and cannot block misconfigurations.', id: 'Email pengingat bukan kontrol teknis preventif dan tidak bisa memblokir kesalahan konfigurasi.' },
      { en: '', id: '' },
      { en: 'CloudFront geo-restriction blocks end-user HTTP viewer countries, not AWS engineers creating resources or S3 replications in other Regions.', id: 'Geo-restriction CloudFront hanya memblokir negara pengunjung web, bukan replikasi S3 atau pembuatan resource lintas Region.' },
      { en: 'S3 Transfer Acceleration speeds up uploads and does not enforce Region boundaries.', id: 'S3 Transfer Acceleration mempercepat upload, tidak membatasi Region penyimpanan.' }
    ],
    keywords: [
      ['data sovereignty laws', 'jaga data tetap di Region yang diizinkan', 'AWS Organizations SCP (aws:RequestedRegion)'],
      ['NO raw data, Amazon S3 replications, or database backups', 'cegah replikasi/backup ke Region terlarang', 'SCP aws:RequestedRegion + batasi S3 replication rules']
    ],
    tip: {
      en: 'Maintain data sovereignty / block backups & replication to disallowed Regions → AWS Organizations SCP (aws:RequestedRegion) + strict S3 Replication/Backup policies.',
      id: 'Jaga data sovereignty / cegah backup & replikasi ke Region terlarang → SCP (aws:RequestedRegion) + pembatasan S3 Replication.'
    }
  },
  {
    id: 'dea-d4-24',
    domain: 4,
    task: '4.5',
    q: {
      en: 'Compliance auditors ask for a historical timeline showing every configuration change made to an Amazon S3 data lake bucket and an Amazon Redshift cluster over the past 6 months—specifically when encryption or public-access settings were ever modified—and want automated alerts if any resource drifts out of compliance. Which AWS service provides this?',
      id: 'Auditor kepatuhan meminta linimasa historis yang memperlihatkan setiap perubahan konfigurasi pada bucket data lake Amazon S3 dan cluster Amazon Redshift selama 6 bulan terakhir—khususnya bila pengaturan enkripsi atau akses publik pernah diubah—serta menginginkan alert otomatis jika ada resource menyimpang dari kepatuhan. Layanan AWS mana yang menyediakan ini?'
    },
    options: [
      { en: 'Amazon Athena Partition Projection', id: 'Amazon Athena Partition Projection' },
      { en: 'Amazon Kinesis Data Streams', id: 'Amazon Kinesis Data Streams' },
      { en: 'AWS Config (recording resource configuration history and evaluating managed/custom AWS Config Rules such as s3-bucket-public-read-prohibited and redshift-cluster-configuration-check)', id: 'AWS Config (merekam riwayat konfigurasi resource serta mengevaluasi AWS Config Rules seperti s3-bucket-public-read-prohibited dan redshift-cluster-configuration-check)' },
      { en: 'AWS Cost Explorer', id: 'AWS Cost Explorer' }
    ],
    answer: 2,
    why: {
      en: 'AWS Config continuously records the configuration state and full change timeline of AWS resources (S3, Redshift, RDS, KMS, IAM) and evaluates compliance against Config Rules, triggering alerts or automated remediation on drift.',
      id: 'AWS Config terus merekam status dan linimasa perubahan konfigurasi resource AWS (S3, Redshift, RDS, KMS, IAM) serta mengevaluasi kepatuhannya terhadap Config Rules untuk memicu alert atau remediasi saat terjadi drift.'
    },
    wrong: [
      { en: 'Athena Partition Projection optimizes S3 partition queries, not AWS resource configuration auditing.', id: 'Athena Partition Projection untuk partisi query S3, bukan audit konfigurasi resource AWS.' },
      { en: 'Kinesis Data Streams ingests streaming data and does not record AWS resource configuration history.', id: 'Kinesis Data Streams untuk streaming data, bukan riwayat konfigurasi resource.' },
      { en: '', id: '' },
      { en: 'Cost Explorer analyzes billing and usage trends rather than configuration compliance history.', id: 'Cost Explorer menganalisis tren biaya, bukan riwayat kepatuhan konfigurasi.' }
    ],
    keywords: [
      ['historical timeline showing every configuration change', 'riwayat perubahan konfigurasi resource', 'AWS Config'],
      ['automated alerts if any resource drifts out of compliance', 'evaluasi aturan kepatuhan (enkripsi/akses publik)', 'AWS Config Rules']
    ],
    tip: {
      en: 'Track WHO called an API → CloudTrail. Track resource CONFIGURATION HISTORY & compliance drift → AWS Config.',
      id: 'Lacak SIAPA panggil API → CloudTrail. Lacak RIWAYAT KONFIGURASI & drift kepatuhan → AWS Config.'
    }
  },
  {
    id: 'dea-d4-25',
    domain: 4,
    task: '4.5',
    q: {
      en: 'A large company adopts a federated data mesh governance pattern where producer teams publish curated Glue/S3 and Redshift assets, and consumer teams discover those data products, submit business justifications to request access, receive data-owner approval, and automatically get governed read grants provisioned in Lake Formation or Redshift without manual IAM ticket queues. Which AWS capability orchestrates this end-to-end data access governance workflow?',
      id: 'Sebuah perusahaan besar mengadopsi pola tata kelola data mesh terfederasi di mana tim produser menerbitkan aset Glue/S3 dan Redshift olahan, lalu tim konsumen menemukan produk data tersebut, mengajukan alasan bisnis untuk meminta akses, mendapat persetujuan pemilik data, dan otomatis memperoleh grant baca di Lake Formation atau Redshift tanpa tiket IAM manual. Fitur AWS mana yang mengorkestrasi alur tata kelola akses data end-to-end ini?'
    },
    options: [
      { en: 'Amazon S3 Requester Pays', id: 'Amazon S3 Requester Pays' },
      { en: 'AWS Application Discovery Service', id: 'AWS Application Discovery Service' },
      { en: 'Amazon CloudWatch Logs Insights', id: 'Amazon CloudWatch Logs Insights' },
      { en: 'Amazon SageMaker Catalog projects (publish assets to catalog → consumer subscription request → owner approval → automated Lake Formation / Redshift access fulfillment)', id: 'Amazon SageMaker Catalog projects (publikasi aset ke katalog → permintaan langganan konsumen → persetujuan pemilik → pemberian izin otomatis Lake Formation / Redshift)' }
    ],
    answer: 3,
    why: {
      en: 'Amazon SageMaker Catalog (built on Amazon DataZone inside SageMaker Unified Studio) powers federated data-mesh sharing via projects: producers publish governed assets, consumers discover and request subscriptions, owners approve, and underlying Lake Formation or Redshift access grants are fulfilled automatically.',
      id: 'Amazon SageMaker Catalog (dibangun di atas Amazon DataZone di SageMaker Unified Studio) mendukung berbagi data mesh melalui projects: produser mempublikasikan aset, konsumen mencari dan mengajukan langganan, pemilik menyetujui, dan izin Lake Formation/Redshift otomatis diberikan.'
    },
    wrong: [
      { en: 'S3 Requester Pays shifts download charges to requesters; it has no data catalog or approval workflow.', id: 'S3 Requester Pays hanya memindahkan biaya unduhan, tanpa katalog data atau alur persetujuan.' },
      { en: 'Application Discovery Service inventories on-premises servers for migration planning.', id: 'Application Discovery Service menginventarisasi server on-premises untuk perencanaan migrasi.' },
      { en: 'CloudWatch Logs Insights queries application logs and does not manage data-sharing subscriptions.', id: 'CloudWatch Logs Insights hanya men-query log, bukan mengelola langganan berbagi data.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['discover those data products, submit business justifications to request access, receive data-owner approval', 'alur publikasi, permintaan & persetujuan langganan data', 'Amazon SageMaker Catalog projects'],
      ['automatically get governed read grants provisioned in Lake Formation or Redshift', 'pemenuhan izin otomatis lintas domain data mesh', 'Amazon SageMaker Catalog']
    ],
    tip: {
      en: 'Self-service data mesh discovery + subscription approval + automated Lake Formation/Redshift grants → Amazon SageMaker Catalog projects.',
      id: 'Penemuan data mesh self-service + persetujuan langganan + grant otomatis Lake Formation/Redshift → Amazon SageMaker Catalog projects.'
    }
  }
];
