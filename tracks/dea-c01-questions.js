/* AWS Certified Data Engineer - Associate (DEA-C01) - Original Bilingual Practice Question Bank */
window.DEA_QUESTIONS = [
  // ===================== DOMAIN 1: Data Ingestion and Transformation (46 questions) =====================
  {
    id: 'dea-d1-01',
    domain: 1,
    task: '1.1',
    q: {
      en: 'An e-commerce platform streams clickstream events at 6 MB/s into an Amazon Kinesis Data Streams stream with 4 provisioned shards. Producers frequently receive ProvisionedThroughputExceededException errors, and CloudWatch shows one shard receiving 80% of all writes. What should a data engineer do to resolve this MOST effectively?',
      id: 'Sebuah platform e-commerce mengalirkan event clickstream sebesar 6 MB/s ke Amazon Kinesis Data Streams dengan 4 shard provisioned. Produser sering mendapat error ProvisionedThroughputExceededException, dan CloudWatch menunjukkan satu shard menerima 80% dari seluruh tulis. Apa yang harus dilakukan data engineer secara PALING efektif?'
    },
    options: [
      { en: 'Use a higher-cardinality partition key to distribute records evenly across shards, increase shard count (or switch to On-Demand mode), and implement retry with exponential backoff.', id: 'Gunakan partition key berkardinalitas lebih tinggi agar record tersebar merata ke semua shard, tambah jumlah shard (atau pindah ke mode On-Demand), dan terapkan retry dengan exponential backoff.' },
      { en: 'Enable Kinesis Enhanced Fan-Out on the stream so producers receive dedicated write throughput per shard.', id: 'Aktifkan Kinesis Enhanced Fan-Out di stream agar produser mendapat throughput tulis khusus per shard.' },
      { en: 'Increase the Kinesis Data Streams retention period from 24 hours to 7 days to buffer incoming bursts.', id: 'Naikkan masa retensi Kinesis Data Streams dari 24 jam menjadi 7 hari untuk menampung lonjakan data masuk.' },
      { en: 'Place an Amazon CloudFront distribution in front of the Kinesis stream to cache duplicate clickstream records.', id: 'Pasang distribusi Amazon CloudFront di depan Kinesis stream untuk meng-cache record clickstream yang duplikat.' }
    ],
    answer: 0,
    why: {
      en: 'Each provisioned Kinesis shard supports 1 MB/s (or 1,000 records/s) write capacity, so 4 shards (4 MB/s max) cannot sustain 6 MB/s, and an uneven partition key creates a hot shard. Fixing the partition key, scaling shards (or using On-Demand mode), and retrying with exponential backoff directly solve both bottlenecks.',
      id: 'Tiap shard provisioned Kinesis hanya mendukung 1 MB/s (atau 1.000 record/dtk) untuk tulis, sehingga 4 shard (maks 4 MB/s) tidak cukup untuk 6 MB/s, ditambah partition key tidak merata memicu hot shard. Memperbaiki partition key, menambah shard (atau On-Demand), dan retry exponential backoff menyelesaikan kedua masalah tersebut.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'Enhanced Fan-Out increases read throughput for consumers (2 MB/s per consumer per shard), not producer write throughput.', id: 'Enhanced Fan-Out hanya meningkatkan throughput baca untuk konsumer (2 MB/s per konsumer/shard), bukan throughput tulis produser.' },
      { en: 'Retention controls how long records stay replayable after ingestion; it does not raise write throughput limits.', id: 'Retensi hanya mengatur lama penyimpanan record agar bisa diputar ulang, bukan menaikkan batas throughput tulis.' },
      { en: 'CloudFront caches HTTP content at edge locations and does not buffer or shard Kinesis streaming writes.', id: 'CloudFront adalah CDN HTTP dan tidak menyelesaikan throttling tulis pada shard Kinesis.' }
    ],
    keywords: [
      ['ProvisionedThroughputExceededException', 'error batas kapasitas tulis Kinesis', 'Perbaiki partition key, tambah shard/On-Demand, retry backoff'],
      ['one shard receiving 80%', 'indikasi hot shard', 'Naikkan kardinalitas partition key']
    ],
    tip: {
      en: 'Kinesis shard = 1 MB/s write, 2 MB/s read. Hot shard → better partition key + more shards/On-Demand + backoff.',
      id: 'Shard Kinesis = 1 MB/s tulis, 2 MB/s baca. Hot shard → perbaiki partition key + tambah shard/On-Demand + backoff.'
    }
  },
  {
    id: 'dea-d1-02',
    domain: 1,
    task: '1.1',
    q: {
      en: 'Five independent analytics applications read simultaneously from the same Amazon Kinesis Data Streams stream. Consumers are experiencing ReadProvisionedThroughputExceeded errors and higher latency during peak traffic. Which solution gives each consumer dedicated read throughput with the LEAST architectural complexity?',
      id: 'Lima aplikasi analitik independen membaca secara bersamaan dari satu stream Amazon Kinesis Data Streams yang sama. Para konsumer mengalami error ReadProvisionedThroughputExceeded dan latensi tinggi saat puncak trafik. Solusi mana yang memberi tiap konsumer throughput baca khusus dengan kompleksitas arsitektur PALING rendah?'
    },
    options: [
      { en: 'Duplicate the incoming data into five separate Kinesis Data Streams using a custom EC2 forwarder.', id: 'Gandakan data masuk ke lima Kinesis Data Streams terpisah memakai forwarder EC2 kustom.' },
      { en: 'Register each consumer with Kinesis Enhanced Fan-Out so every consumer gets a dedicated 2 MB/s read pipe per shard.', id: 'Daftarkan tiap konsumer dengan Kinesis Enhanced Fan-Out sehingga setiap konsumer mendapat jalur baca khusus 2 MB/s per shard.' },
      { en: 'Replace Kinesis Data Streams with Amazon Data Firehose so all five applications can poll Firehose directly.', id: 'Ganti Kinesis Data Streams dengan Amazon Data Firehose agar kelima aplikasi bisa melakukan polling langsung ke Firehose.' },
      { en: 'Increase the stream retention period to 365 days so consumers can read older shards separately.', id: 'Perpanjang masa retensi stream menjadi 365 hari agar konsumer bisa membaca shard lama secara terpisah.' }
    ],
    answer: 1,
    why: {
      en: 'Standard Kinesis consumers share 2 MB/s per shard. Registering consumers with Enhanced Fan-Out gives each consumer its own dedicated 2 MB/s per shard read throughput over HTTP/2 with lower latency.',
      id: 'Konsumer standar Kinesis berbagi jatah 2 MB/s per shard. Mendaftarkan konsumer ke Enhanced Fan-Out memberi setiap konsumer jalur baca khusus 2 MB/s per shard lewat HTTP/2 dengan latensi lebih rendah.'
    },
    wrong: [
      { en: 'Duplicating data across five streams increases ingestion cost and adds unnecessary operational overhead.', id: 'Menggandakan data ke lima stream menaikkan biaya ingest dan menambah beban operasional yang tidak perlu.' },
      { en: '', id: '' },
      { en: 'Amazon Data Firehose pushes data to destinations (S3, Redshift, OpenSearch) and does not support custom multi-consumer stream polling.', id: 'Amazon Data Firehose mendorong data ke destinasi (S3, Redshift, OpenSearch), bukan untuk polling banyak konsumer kustom.' },
      { en: 'Extending retention does not increase the shared 2 MB/s read limit per shard.', id: 'Memperpanjang retensi tidak menaikkan batas baca bersama 2 MB/s per shard.' }
    ],
    keywords: [
      ['Five independent analytics applications read simultaneously', 'banyak konsumer baca satu stream bersamaan', 'Kinesis Enhanced Fan-Out'],
      ['dedicated read throughput', 'jalur baca khusus 2 MB/s per konsumer/shard', 'Gunakan Enhanced Fan-Out']
    ],
    tip: {
      en: 'Multiple consumers fighting over 2 MB/s read per shard → Kinesis Enhanced Fan-Out.',
      id: 'Banyak konsumer berebut jatah baca 2 MB/s per shard → Kinesis Enhanced Fan-Out.'
    }
  },
  {
    id: 'dea-d1-03',
    domain: 1,
    task: '1.1',
    q: {
      en: 'A media company wants to ingest near real-time JSON click events into an Amazon S3 data lake, automatically convert the records to Apache Parquet using a Glue Data Catalog schema, and partition output files by event_type and date without managing shards or writing ETL jobs. Which service should the data engineer choose?',
      id: 'Sebuah perusahaan media ingin menarik event klik JSON secara near real-time ke data lake Amazon S3, otomatis mengubah record menjadi Apache Parquet memakai skema Glue Data Catalog, dan mempartisi file output berdasarkan event_type dan tanggal tanpa mengelola shard atau menulis job ETL. Layanan mana yang harus dipilih data engineer?'
    },
    options: [
      { en: 'Amazon Kinesis Data Streams with a custom EC2 consumer fleet', id: 'Amazon Kinesis Data Streams dengan armada konsumer EC2 kustom' },
      { en: 'Amazon Managed Streaming for Apache Kafka (Amazon MSK) Provisioned', id: 'Amazon Managed Streaming for Apache Kafka (Amazon MSK) Provisioned' },
      { en: 'Amazon Data Firehose with record format conversion to Parquet and Dynamic Partitioning enabled', id: 'Amazon Data Firehose dengan konversi format record ke Parquet dan Dynamic Partitioning aktif' },
      { en: 'Amazon SQS FIFO queues polling directly into Amazon S3', id: 'Antrean Amazon SQS FIFO yang langsung menulis ke Amazon S3' }
    ],
    answer: 2,
    why: {
      en: 'Amazon Data Firehose (formerly Amazon Kinesis Data Firehose) is fully serverless, scales automatically without shard management, natively converts JSON to Parquet/ORC using the AWS Glue Data Catalog, and supports Dynamic Partitioning into S3 prefixes.',
      id: 'Amazon Data Firehose (dulu Amazon Kinesis Data Firehose) sepenuhnya serverless tanpa kelola shard, mendukung konversi bawaan JSON ke Parquet/ORC memakai AWS Glue Data Catalog, serta Dynamic Partitioning langsung ke prefix S3.'
    },
    wrong: [
      { en: 'Kinesis Data Streams requires shard management (unless On-Demand) plus custom consumer code to convert to Parquet and write to S3.', id: 'Kinesis Data Streams tetap butuh kode konsumer sendiri untuk konversi Parquet dan penulisan partisi ke S3.' },
      { en: 'MSK Provisioned requires managing Kafka brokers and connectors rather than serverless direct S3 Parquet delivery.', id: 'MSK Provisioned mengharuskan pengelolaan broker/konektor Kafka, bukan delivery S3 Parquet tanpa manajemen.' },
      { en: '', id: '' },
      { en: 'SQS cannot write directly to S3 or convert JSON into Parquet files.', id: 'SQS tidak bisa menulis langsung ke S3 maupun mengubah JSON menjadi Parquet.' }
    ],
    keywords: [
      ['near real-time', 'pengiriman cepat dengan buffering serverless', 'Amazon Data Firehose'],
      ['convert the records to Apache Parquet', 'konversi format bawaan via Glue Catalog', 'Fitur native Amazon Data Firehose'],
      ['partition output files by event_type', 'partisi dinamis dari isi JSON', 'Firehose Dynamic Partitioning']
    ],
    tip: {
      en: 'Near real-time to S3 + auto Parquet/ORC + dynamic partitioning + no shards → Amazon Data Firehose.',
      id: 'Near real-time ke S3 + auto Parquet/ORC + partisi dinamis + tanpa shard → Amazon Data Firehose.'
    }
  },
  {
    id: 'dea-d1-04',
    domain: 1,
    task: '1.1',
    q: {
      en: 'A financial services firm has an on-premises Apache Kafka cluster feeding trading telemetry and wants to migrate the streaming backbone to AWS with minimal changes to existing Kafka producer/consumer code and automatic scaling for unpredictable market bursts. Which service fits BEST?',
      id: 'Sebuah perusahaan jasa keuangan memiliki cluster Apache Kafka on-premises untuk telemetri transaksi dan ingin memindahkan tulang punggung streaming ke AWS dengan perubahan minimal pada kode produser/konsumer Kafka serta skala otomatis untuk lonjakan pasar tak terduga. Layanan mana yang PALING pas?'
    },
    options: [
      { en: 'Amazon Data Firehose', id: 'Amazon Data Firehose' },
      { en: 'Amazon Simple Queue Service (Amazon SQS)', id: 'Amazon Simple Queue Service (Amazon SQS)' },
      { en: 'Amazon Kinesis Data Streams Provisioned', id: 'Amazon Kinesis Data Streams Provisioned' },
      { en: 'Amazon MSK Serverless', id: 'Amazon MSK Serverless' }
    ],
    answer: 3,
    why: {
      en: 'Amazon MSK Serverless is fully Kafka API-compatible (requiring minimal client code changes) and automatically provisions and scales compute and storage capacity for unpredictable bursts.',
      id: 'Amazon MSK Serverless sepenuhnya kompatibel dengan API Apache Kafka (hampir tanpa ubah kode klien) serta otomatis menskalakan kapasitas compute dan storage saat terjadi lonjakan tak terduga.'
    },
    wrong: [
      { en: 'Data Firehose is not Kafka-compatible and requires rewriting producers to use Firehose APIs.', id: 'Data Firehose tidak kompatibel dengan protokol Kafka sehingga kode produser harus ditulis ulang.' },
      { en: 'SQS uses its own queue API and lacks Kafka log-streaming semantics and consumer group compatibility.', id: 'SQS memakai API antrean sendiri dan tidak kompatibel dengan protokol streaming Apache Kafka.' },
      { en: 'Kinesis Data Streams requires migrating producers/consumers away from Kafka APIs and manually managing shards in provisioned mode.', id: 'Kinesis Data Streams mengharuskan perubahan kode dari Kafka API serta pengelolaan shard di mode provisioned.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['existing Kafka producer/consumer code', 'kompatibel protokol Apache Kafka', 'Amazon MSK'],
      ['automatic scaling for unpredictable market bursts', 'skala otomatis tanpa atur broker', 'Amazon MSK Serverless']
    ],
    tip: {
      en: 'Existing Apache Kafka apps + unpredictable bursts → Amazon MSK Serverless.',
      id: 'Aplikasi Apache Kafka eksisting + lonjakan tak terduga → Amazon MSK Serverless.'
    }
  },
  {
    id: 'dea-d1-05',
    domain: 1,
    task: '1.1',
    q: {
      en: 'A payment analytics pipeline must compute 5-minute tumbling window revenue totals and join two live Kinesis Data Streams in real time, maintaining state safely across failures. Which AWS service should a data engineer use?',
      id: 'Sebuah pipeline analitik pembayaran harus menghitung total pendapatan per jendela waktu 5 menit (tumbling window) dan menggabungkan dua stream Kinesis Data Streams secara real-time sambil menjaga state dengan aman saat terjadi gangguan. Layanan AWS mana yang harus dipakai data engineer?'
    },
    options: [
      { en: 'Amazon Managed Service for Apache Flink', id: 'Amazon Managed Service for Apache Flink' },
      { en: 'Amazon Data Firehose with Lambda transformation', id: 'Amazon Data Firehose dengan transformasi Lambda' },
      { en: 'Amazon Athena Federated Query', id: 'Amazon Athena Federated Query' },
      { en: 'Amazon AppFlow', id: 'Amazon AppFlow' }
    ],
    answer: 0,
    why: {
      en: 'Amazon Managed Service for Apache Flink (formerly Kinesis Data Analytics) is built for stateful real-time stream processing—including windowed aggregations, stream-to-stream joins, and durable checkpointing.',
      id: 'Amazon Managed Service for Apache Flink (dulu Kinesis Data Analytics) dirancang khusus untuk pemrosesan streaming stateful real-time seperti agregasi berjendela waktu (windowing), stream-to-stream join, dan checkpointing.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'Firehose + Lambda performs stateless per-record/batch transformations and cannot natively maintain windowed join state across two streams.', id: 'Firehose + Lambda bersifat stateless per record/batch dan tidak dirancang untuk join stateful antar dua stream.' },
      { en: 'Athena runs batch/ad-hoc SQL queries over stored or federated sources rather than continuous stateful streaming joins.', id: 'Athena ditujukan untuk query SQL batch/ad-hoc, bukan pemrosesan stream stateful kontinu.' },
      { en: 'AppFlow transfers data between SaaS applications and AWS services rather than doing real-time windowed stream joins.', id: 'AppFlow dipakai untuk integrasi data SaaS ke AWS, bukan agregasi windowing streaming.' }
    ],
    keywords: [
      ['5-minute tumbling window', 'agregasi jendela waktu stateful', 'Amazon Managed Service for Apache Flink'],
      ['join two live Kinesis Data Streams', 'stream-to-stream join real-time', 'Pemrosesan stateful di Apache Flink']
    ],
    tip: {
      en: 'Stateful streaming (windowed aggregation, stream joins, checkpoints) → Amazon Managed Service for Apache Flink.',
      id: 'Streaming stateful (windowing, stream join, checkpoint) → Amazon Managed Service for Apache Flink.'
    }
  },
  {
    id: 'dea-d1-06',
    domain: 1,
    task: '1.1',
    q: {
      en: 'An AWS Lambda function consumes batches of 200 records from Amazon Kinesis Data Streams. Occasionally, a single malformed JSON record causes the entire batch to fail and block shard progress until the record expires. How should a data engineer isolate bad records with minimal custom code?',
      id: 'Sebuah fungsi AWS Lambda memproses batch berisi 200 record dari Amazon Kinesis Data Streams. Kadang ada satu record JSON rusak yang membuat seluruh batch gagal dan menghambat proses shard sampai record kedaluwarsa. Bagaimana data engineer mengisolasi record rusak dengan kode kustom minimal?'
    },
    options: [
      { en: 'Set the Lambda function timeout to 15 minutes and increase memory to 10,240 MB.', id: 'Naikkan timeout fungsi Lambda menjadi 15 menit dan memori ke 10.240 MB.' },
      { en: 'Enable Bisect Batch on Function Error, set a Maximum Retry Attempts limit, and configure an On-Failure Destination (SQS or SNS) on the event source mapping.', id: 'Aktifkan Bisect Batch on Function Error, batasi Maximum Retry Attempts, dan pasang On-Failure Destination (SQS atau SNS) pada event source mapping.' },
      { en: 'Disable Kinesis shard iterators and switch the Lambda trigger to an EventBridge cron rule.', id: 'Matikan shard iterator Kinesis dan ubah pemicu Lambda ke aturan cron EventBridge.' },
      { en: 'Reduce the Kinesis retention period to 1 hour so bad records expire faster.', id: 'Turunkan masa retensi Kinesis menjadi 1 jam agar record rusak lebih cepat kedaluwarsa.' }
    ],
    answer: 1,
    why: {
      en: 'Lambda event source mapping for Kinesis supports Bisect Batch on Function Error (splitting failing batches in half to isolate the poison-pill record), limiting retry attempts, and routing failed metadata to an SQS/SNS On-Failure Destination.',
      id: 'Event source mapping Lambda untuk Kinesis mendukung Bisect Batch on Function Error (memecah batch gagal jadi dua untuk mengisolasi record rusak), membatasi jumlah retry, dan mengirim metadata record gagal ke On-Failure Destination (SQS/SNS).'
    },
    wrong: [
      { en: 'Increasing timeout or memory will not fix a malformed record and wastes compute retrying the same failure.', id: 'Menaikkan timeout atau memori tidak memperbaiki JSON rusak dan malah membuang biaya retry.' },
      { en: '', id: '' },
      { en: 'EventBridge cron cannot replace Kinesis event source mapping for streaming shard consumption.', id: 'Cron EventBridge tidak menggantikan event source mapping untuk konsumsi stream Kinesis.' },
      { en: 'Shortening retention risks losing valid data during outages and does not isolate bad records cleanly.', id: 'Memperpendek retensi berisiko menghilangkan data valid saat gangguan dan bukan cara isolasi error.' }
    ],
    keywords: [
      ['single malformed JSON record causes the entire batch to fail', 'poison-pill record di batch Kinesis → Lambda', 'Bisect Batch on Function Error'],
      ['isolate bad records', 'pisahkan record gagal tanpa blokir shard', 'Maximum Retry Attempts + On-Failure Destination']
    ],
    tip: {
      en: 'Lambda + Kinesis poison pill → Bisect Batch on Function Error + Max Retries + On-Failure Destination (SQS/SNS).',
      id: 'Record rusak di Lambda + Kinesis → Bisect Batch on Function Error + Max Retries + On-Failure Destination.'
    }
  },
  {
    id: 'dea-d1-07',
    domain: 1,
    task: '1.1',
    q: {
      en: 'A marketing team needs to ingest customer accounts and campaign records every hour from Salesforce and ServiceNow into an Amazon S3 data lake with field mapping and filtering, using a no-code managed AWS service. Which service should they choose?',
      id: 'Tim marketing perlu menarik data akun pelanggan dan kampanye setiap jam dari Salesforce dan ServiceNow ke data lake Amazon S3 dengan pemetaan kolom dan filter, memakai layanan AWS terkelola tanpa kode (no-code). Layanan mana yang harus dipilih?'
    },
    options: [
      { en: 'AWS Database Migration Service (AWS DMS)', id: 'AWS Database Migration Service (AWS DMS)' },
      { en: 'AWS DataSync', id: 'AWS DataSync' },
      { en: 'Amazon AppFlow', id: 'Amazon AppFlow' },
      { en: 'AWS Transfer Family', id: 'AWS Transfer Family' }
    ],
    answer: 2,
    why: {
      en: 'Amazon AppFlow provides fully managed, no-code, scheduled or event-driven data integration between SaaS applications (such as Salesforce and ServiceNow) and AWS services like Amazon S3 and Amazon Redshift, including built-in field mapping and filtering.',
      id: 'Amazon AppFlow menyediakan integrasi data terkelola tanpa kode (terjadwal atau event-driven) antara aplikasi SaaS seperti Salesforce dan ServiceNow dengan Amazon S3/Redshift lengkap dengan mapping dan filter.'
    },
    wrong: [
      { en: 'AWS DMS migrates and replicates databases (RDS, Oracle, SQL Server, etc.), not SaaS APIs like Salesforce.', id: 'AWS DMS ditujukan untuk migrasi/CDC database, bukan konektor SaaS seperti Salesforce.' },
      { en: 'AWS DataSync transfers files from storage systems (NFS, SMB, HDFS) to AWS storage, not SaaS APIs.', id: 'AWS DataSync memindahkan file dari sistem storage (NFS/SMB/HDFS), bukan API SaaS.' },
      { en: '', id: '' },
      { en: 'AWS Transfer Family provides managed SFTP/FTPS/FTP/AS2 file transfer endpoints rather than SaaS API connectors.', id: 'AWS Transfer Family menyediakan endpoint SFTP/FTPS/FTP/AS2, bukan konektor SaaS.' }
    ],
    keywords: [
      ['Salesforce and ServiceNow', 'sumber aplikasi SaaS', 'Amazon AppFlow'],
      ['no-code managed AWS service', 'integrasi SaaS tanpa tulis kode', 'Amazon AppFlow']
    ],
    tip: {
      en: 'No-code ingestion from SaaS (Salesforce, SAP, ServiceNow, Zendesk) → Amazon AppFlow.',
      id: 'Ingest tanpa kode dari SaaS (Salesforce, SAP, ServiceNow) → Amazon AppFlow.'
    }
  },
  {
    id: 'dea-d1-08',
    domain: 1,
    task: '1.1',
    q: {
      en: 'An order management system runs on Amazon RDS for PostgreSQL and must continuously replicate inserts, updates, and deletes to an Amazon S3 data lake in near real time with minimal impact on the production database. Which approach is MOST appropriate?',
      id: 'Sistem manajemen pesanan berjalan di Amazon RDS for PostgreSQL dan harus terus-menerus mereplikasi operasi insert, update, dan delete ke data lake Amazon S3 secara near real-time dengan dampak minimal ke database produksi. Pendekatan mana yang PALING tepat?'
    },
    options: [
      { en: 'Schedule an AWS Glue batch job every minute to run SELECT * across all RDS tables.', id: 'Jadwalkan job batch AWS Glue tiap menit untuk menjalankan SELECT * ke semua tabel RDS.' },
      { en: 'Export RDS snapshots to Amazon S3 every 5 minutes using Lambda.', id: 'Ekspor snapshot RDS ke Amazon S3 setiap 5 menit memakai Lambda.' },
      { en: 'Configure Amazon Data Firehose to connect directly to PostgreSQL via JDBC.', id: 'Konfigurasikan Amazon Data Firehose untuk konek langsung ke PostgreSQL lewat JDBC.' },
      { en: 'Use AWS DMS with ongoing replication (CDC) reading from a PostgreSQL Read Replica (or logical replication) with Amazon S3 as the target.', id: 'Gunakan AWS DMS dengan ongoing replication (CDC) membaca dari Read Replica PostgreSQL (atau logical replication) dengan target Amazon S3.' }
    ],
    answer: 3,
    why: {
      en: 'AWS DMS Change Data Capture (CDC) reads database transaction logs continuously to capture inserts, updates, and deletes in near real time and writes them to S3 (even as Parquet) with far lower load than repeated full-table queries.',
      id: 'AWS DMS Change Data Capture (CDC) membaca log transaksi database secara berkelanjutan untuk menangkap insert, update, dan delete secara near real-time ke S3 (bisa berformat Parquet) dengan beban jauh lebih ringan daripada query penuh berulang.'
    },
    wrong: [
      { en: 'Running full SELECT * scans every minute severely degrades production OLTP performance and misses hard deletes.', id: 'Menjalankan SELECT * setiap menit membebani DB produksi berat dan tidak bisa menangkap baris yang dihapus (delete).' },
      { en: 'RDS snapshot exports to S3 are batch operations that take many minutes and cannot provide near real-time CDC.', id: 'Ekspor snapshot RDS ke S3 bersifat batch lambat dan bukan replikasi CDC near real-time.' },
      { en: 'Amazon Data Firehose does not pull directly from PostgreSQL over JDBC.', id: 'Amazon Data Firehose tidak menarik data langsung dari PostgreSQL lewat JDBC.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['continuously replicate inserts, updates, and deletes', 'menangkap perubahan DB (CDC)', 'AWS DMS ongoing replication (CDC)'],
      ['minimal impact on the production database', 'hindari full scan berulang di DB utama', 'DMS CDC dari Read Replica / logical replication']
    ],
    tip: {
      en: 'Continuous near real-time DB changes (inserts/updates/deletes) to S3/Redshift/Kinesis → AWS DMS CDC.',
      id: 'Perubahan DB near real-time (insert/update/delete) ke S3/Redshift → AWS DMS CDC.'
    }
  },
  {
    id: 'dea-d1-09',
    domain: 1,
    task: '1.1',
    q: {
      en: 'A data pipeline pulls daily partner records from an external vendor REST API that strictly enforces an IP address allowlist. The ingestion job runs in AWS Lambda inside a VPC. How should the data engineer provide a stable allowlisted source IP address?',
      id: 'Sebuah pipeline data menarik data harian mitra dari REST API eksternal yang mewajibkan IP address allowlist ketat. Job ingest berjalan di AWS Lambda di dalam VPC. Bagaimana data engineer menyediakan alamat IP sumber yang statis untuk didaftarkan di allowlist?'
    },
    options: [
      { en: 'Place the Lambda function in private subnets that route outbound internet traffic through a NAT Gateway associated with a static Elastic IP, and share that Elastic IP with the vendor.', id: 'Tempatkan fungsi Lambda di private subnet yang mengarahkan trafik keluar internet melalui NAT Gateway dengan Elastic IP statis, lalu berikan Elastic IP tersebut ke vendor.' },
      { en: 'Attach an Elastic IP directly to the Lambda function execution environment.', id: 'Pasang Elastic IP secara langsung ke lingkungan eksekusi fungsi Lambda.' },
      { en: 'Deploy the Lambda function in public subnets with an Internet Gateway so it always keeps the same public IP.', id: 'Deploy fungsi Lambda di public subnet dengan Internet Gateway agar selalu punya IP publik yang sama.' },
      { en: 'Create a Gateway VPC Endpoint for the external vendor REST API.', id: 'Buat Gateway VPC Endpoint untuk REST API eksternal milik vendor.' }
    ],
    answer: 0,
    why: {
      en: 'VPC-connected Lambda functions do not receive static public IPs. Routing private-subnet Lambda egress through a NAT Gateway with an Elastic IP provides a fixed public IP address that external partners can safely allowlist.',
      id: 'Fungsi Lambda di VPC tidak mendapat IP publik statis. Mengarahkan egress Lambda dari private subnet melalui NAT Gateway ber-Elastic IP menghasilkan IP publik tetap yang bisa dimasukkan ke allowlist vendor.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'Elastic IPs cannot be attached directly to AWS Lambda functions.', id: 'Elastic IP tidak bisa dipasang langsung ke fungsi AWS Lambda.' },
      { en: 'Lambda functions placed in public subnets do not get public IP addresses and cannot reach the internet through an IGW directly.', id: 'Lambda di public subnet tidak mendapat IP publik sehingga tidak bisa langsung keluar lewat Internet Gateway.' },
      { en: 'Gateway VPC Endpoints only exist for Amazon S3 and Amazon DynamoDB, not external vendor APIs.', id: 'Gateway VPC Endpoint hanya tersedia untuk S3 dan DynamoDB, bukan API vendor luar.' }
    ],
    keywords: [
      ['strictly enforces an IP address allowlist', 'butuh IP egress statis', 'Private subnet + NAT Gateway (Elastic IP)'],
      ['AWS Lambda inside a VPC', 'Lambda butuh akses keluar internet ber-IP tetap', 'Route ke NAT Gateway dengan Elastic IP']
    ],
    tip: {
      en: 'Static outbound IP allowlist for Lambda/Glue in VPC → Private subnet + NAT Gateway with Elastic IP.',
      id: 'Allowlist IP keluar statis untuk Lambda/Glue di VPC → Private subnet + NAT Gateway + Elastic IP.'
    }
  },
  {
    id: 'dea-d1-10',
    domain: 1,
    task: '1.1',
    q: {
      en: 'A bug in a downstream transformation consumer corrupted analytics tables over the past 4 days. The ingestion layer uses Amazon Kinesis Data Streams. What guarantees that the team can reprocess the exact original events from the past 4 days without asking upstream producers to resend data?',
      id: 'Sebuah bug pada konsumer transformasi hilir merusak tabel analitik selama 4 hari terakhir. Lapisan ingest menggunakan Amazon Kinesis Data Streams. Apa yang menjamin tim bisa memproses ulang event asli dari 4 hari terakhir tanpa meminta produser hulu mengirim ulang data?'
    },
    options: [
      { en: 'Enabling Kinesis Enhanced Fan-Out automatically archives all historical records for 30 days.', id: 'Mengaktifkan Kinesis Enhanced Fan-Out secara otomatis mengarsipkan semua record historis selama 30 hari.' },
      { en: 'Configuring the Kinesis Data Streams retention period to at least 5 days (up to 365 days max) so consumers can replay records from an earlier timestamp or sequence number.', id: 'Mengatur masa retensi Kinesis Data Streams minimal 5 hari (maks hingga 365 hari) agar konsumer bisa memutar ulang (replay) record dari timestamp atau sequence number sebelumnya.' },
      { en: 'Enabling Kinesis On-Demand mode, which stores stream data indefinitely by default.', id: 'Mengaktifkan mode Kinesis On-Demand yang menyimpan data stream tanpa batas waktu secara default.' },
      { en: 'Switching from Kinesis Data Streams to Amazon Data Firehose, which retains replayable shards for 14 days.', id: 'Berpindah dari Kinesis Data Streams ke Amazon Data Firehose yang menyimpan shard replayable selama 14 hari.' }
    ],
    answer: 1,
    why: {
      en: 'Kinesis Data Streams defaults to 24-hour retention, which can be extended up to 365 days. Keeping retention longer than the recovery window makes the ingestion stream replayable from any timestamp or sequence number.',
      id: 'Retensi default Kinesis Data Streams adalah 24 jam, dan bisa diperpanjang hingga 365 hari. Mengatur retensi lebih panjang dari jendela pemulihan membuat stream bersifat replayable dari timestamp atau sequence number mana saja.'
    },
    wrong: [
      { en: 'Enhanced Fan-Out provides dedicated read throughput, not extended data retention.', id: 'Enhanced Fan-Out hanya menambah throughput baca khusus, bukan memperpanjang masa retensi.' },
      { en: '', id: '' },
      { en: 'On-Demand mode still uses the default 24-hour retention unless explicitly extended.', id: 'Mode On-Demand tetap memakai retensi default 24 jam kecuali diperpanjang secara eksplisit.' },
      { en: 'Amazon Data Firehose is a delivery stream with no replayable shard retention.', id: 'Amazon Data Firehose tidak memiliki retensi shard yang bisa diputar ulang.' }
    ],
    keywords: [
      ['reprocess the exact original events from the past 4 days', 'kebutuhan replayability > 24 jam', 'Perpanjang retensi Kinesis Data Streams (hingga 365 hari)'],
      ['Amazon Kinesis Data Streams', 'default retensi 24 jam', 'Extend retention period untuk replay']
    ],
    tip: {
      en: 'Kinesis Data Streams retention: default 24 hours, extendable up to 365 days for replayability.',
      id: 'Retensi Kinesis Data Streams: default 24 jam, bisa diperpanjang sampai 365 hari untuk replay.'
    }
  },
  {
    id: 'dea-d1-11',
    domain: 1,
    task: '1.1',
    q: {
      en: 'An operations team writes product catalog updates to an Amazon DynamoDB table and wants every item change to trigger a near real-time search index update in Amazon OpenSearch Service with the LEAST operational overhead. Which architecture should they implement?',
      id: 'Tim operasional menulis pembaruan katalog produk ke tabel Amazon DynamoDB dan ingin setiap perubahan item memicu pembaruan indeks pencarian di Amazon OpenSearch Service secara near real-time dengan beban operasional PALING kecil. Arsitektur mana yang harus mereka terapkan?'
    },
    options: [
      { en: 'Run a scheduled hourly AWS Glue crawler over DynamoDB and overwrite the OpenSearch index.', id: 'Jalankan AWS Glue crawler tiap jam ke DynamoDB lalu timpa ulang indeks OpenSearch.' },
      { en: 'Export the full DynamoDB table to Amazon S3 every 10 minutes and run an EMR job to load OpenSearch.', id: 'Ekspor seluruh tabel DynamoDB ke S3 setiap 10 menit lalu jalankan job EMR untuk memuat OpenSearch.' },
      { en: 'Enable Amazon DynamoDB Streams and trigger an AWS Lambda function (or OpenSearch Ingestion pipeline) to index item changes into OpenSearch.', id: 'Aktifkan Amazon DynamoDB Streams dan picu fungsi AWS Lambda (atau pipeline OpenSearch Ingestion) untuk mengindeks perubahan item ke OpenSearch.' },
      { en: 'Enable DynamoDB TTL on the catalog table so changed items are automatically forwarded to OpenSearch.', id: 'Aktifkan DynamoDB TTL pada tabel katalog agar item yang berubah otomatis diteruskan ke OpenSearch.' }
    ],
    answer: 2,
    why: {
      en: 'DynamoDB Streams captures item-level inserts, updates, and deletes in near real time (24-hour retention) and integrates natively with AWS Lambda or Amazon OpenSearch Ingestion for serverless indexing.',
      id: 'DynamoDB Streams menangkap perubahan level item (insert, update, delete) secara near real-time (retensi 24 jam) dan terintegrasi langsung dengan AWS Lambda atau OpenSearch Ingestion secara serverless.'
    },
    wrong: [
      { en: 'Hourly crawlers are batch-oriented, slow, and cause high read costs on DynamoDB.', id: 'Crawler per jam bersifat batch lambat dan membebani biaya baca DynamoDB.' },
      { en: 'Full table exports plus EMR are costly, high-latency, and add heavy operational overhead.', id: 'Ekspor penuh plus EMR mahal, latensinya tinggi, dan beban operasionalnya besar.' },
      { en: '', id: '' },
      { en: 'DynamoDB TTL deletes expired items; it does not stream normal catalog updates to OpenSearch.', id: 'DynamoDB TTL hanya menghapus item kadaluwarsa, bukan mengalirkan update katalog.' }
    ],
    keywords: [
      ['every item change', 'CDC perubahan item DynamoDB', 'Amazon DynamoDB Streams'],
      ['near real-time search index update in Amazon OpenSearch Service', 'sinkronisasi cepat ke OpenSearch', 'DynamoDB Streams → Lambda / OpenSearch Ingestion']
    ],
    tip: {
      en: 'Near real-time reaction to DynamoDB item changes → DynamoDB Streams + Lambda (or OpenSearch Ingestion).',
      id: 'Reaksi near real-time atas perubahan item DynamoDB → DynamoDB Streams + Lambda.'
    }
  },
  {
    id: 'dea-d1-12',
    domain: 1,
    task: '1.1',
    q: {
      en: 'A company wants to ingest streaming clickstream JSON events directly from Amazon Kinesis Data Streams into Amazon Redshift with sub-minute latency and minimal custom ETL code. Which feature should the data engineer use?',
      id: 'Sebuah perusahaan ingin mengalirkan event clickstream JSON langsung dari Amazon Kinesis Data Streams ke Amazon Redshift dengan latensi di bawah satu menit dan kode ETL kustom seminimal mungkin. Fitur mana yang harus digunakan data engineer?'
    },
    options: [
      { en: 'Write a custom Python daemon on EC2 to run single-row INSERT statements into Redshift.', id: 'Tulis daemon Python kustom di EC2 untuk menjalankan pernyataan INSERT satu baris ke Redshift.' },
      { en: 'Stage data in Amazon EFS and schedule Redshift UNLOAD commands every minute.', id: 'Simpan sementara data di Amazon EFS lalu jadwalkan perintah Redshift UNLOAD tiap menit.' },
      { en: 'Use AWS DataSync to continuously sync Kinesis shards into Redshift tables.', id: 'Gunakan AWS DataSync untuk menyinkronkan shard Kinesis secara kontinu ke tabel Redshift.' },
      { en: 'Configure Amazon Redshift Streaming Ingestion using an external schema and an auto-refreshing materialized view pointing to the Kinesis stream.', id: 'Konfigurasikan Amazon Redshift Streaming Ingestion memakai external schema dan materialized view dengan auto-refresh yang mengarah ke stream Kinesis.' }
    ],
    answer: 3,
    why: {
      en: 'Amazon Redshift Streaming Ingestion natively ingests data directly from Kinesis Data Streams or Amazon MSK into a materialized view at low latency without staging through S3 or maintaining external ETL scripts.',
      id: 'Amazon Redshift Streaming Ingestion menarik data langsung secara native dari Kinesis Data Streams atau Amazon MSK ke dalam materialized view berlatensi rendah tanpa staging S3 atau skrip ETL eksternal.'
    },
    wrong: [
      { en: 'Single-row INSERT statements perform very poorly in Redshift and add server maintenance.', id: 'INSERT satu baris sangat lambat di Redshift dan menambah beban pengelolaan server EC2.' },
      { en: 'UNLOAD exports data out of Redshift to S3; it does not load data into Redshift, and EFS is not a Redshift staging target.', id: 'UNLOAD mengekspor data keluar dari Redshift ke S3, bukan memuat data masuk.' },
      { en: 'AWS DataSync transfers file/object storage, not Kinesis streams into Redshift.', id: 'AWS DataSync untuk transfer file/object storage, bukan stream Kinesis ke Redshift.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['directly from Amazon Kinesis Data Streams into Amazon Redshift', 'ingest stream langsung ke Redshift', 'Amazon Redshift Streaming Ingestion'],
      ['minimal custom ETL code', 'tanpa kode ETL atau staging manual', 'External schema + materialized view']
    ],
    tip: {
      en: 'Direct low-latency Kinesis/MSK → Redshift without S3 staging → Redshift Streaming Ingestion (materialized view).',
      id: 'Langsung Kinesis/MSK → Redshift latensi rendah tanpa S3 staging → Redshift Streaming Ingestion.'
    }
  },
  {
    id: 'dea-d1-13',
    domain: 1,
    task: '1.1',
    q: {
      en: 'An AWS Lambda function triggered by Amazon Kinesis Data Streams falls behind during traffic peaks even though the stream has 10 shards and each shard has plenty of distinct partition keys. Lambda invocations take 4 seconds per batch and average memory usage is low. How can the data engineer increase processing throughput without adding more Kinesis shards?',
      id: 'Sebuah fungsi AWS Lambda yang dipicu Amazon Kinesis Data Streams mulai tertinggal saat puncak trafik meski stream memiliki 10 shard dan tiap shard punya banyak partition key berbeda. Tiap eksekusi Lambda butuh 4 detik per batch dengan pemakaian memori rendah. Bagaimana data engineer menaikkan throughput pemrosesan tanpa menambah shard Kinesis?'
    },
    options: [
      { en: 'Increase the Parallelization Factor (up to 10 concurrent batches per shard) and tune Batch Size on the Lambda event source mapping.', id: 'Naikkan Parallelization Factor (hingga 10 batch paralel per shard) dan sesuaikan Batch Size pada event source mapping Lambda.' },
      { en: 'Switch the Lambda function to run inside a VPC with a NAT Gateway.', id: 'Pindahkan fungsi Lambda agar berjalan di dalam VPC dengan NAT Gateway.' },
      { en: 'Lower the Lambda function timeout from 30 seconds to 5 seconds.', id: 'Turunkan timeout fungsi Lambda dari 30 detik menjadi 5 detik.' },
      { en: 'Disable Kinesis record ordering by replacing Kinesis Data Streams with Amazon SNS.', id: 'Matikan urutan record Kinesis dengan mengganti Kinesis Data Streams menjadi Amazon SNS.' }
    ],
    answer: 0,
    why: {
      en: 'By default, Lambda processes 1 batch per Kinesis shard at a time. Raising the Parallelization Factor (up to 10) lets Lambda process multiple batches concurrently per shard while preserving ordering per partition key.',
      id: 'Secara default, Lambda hanya memproses 1 batch per shard Kinesis pada satu waktu. Menaikkan Parallelization Factor (hingga 10) membuat Lambda memproses beberapa batch bersamaan per shard sambil tetap menjaga urutan per partition key.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'Moving Lambda into a VPC does not increase Kinesis shard concurrency.', id: 'Memindahkan Lambda ke VPC tidak menaikkan konkurensi pemrosesan shard Kinesis.' },
      { en: 'Reducing timeout risks prematurely killing legitimate 4-second batches.', id: 'Menurunkan timeout malah berisiko memutus eksekusi batch yang normal.' },
      { en: 'Replacing Kinesis with SNS removes stream replayability and ordering per partition key.', id: 'Mengganti Kinesis dengan SNS menghilangkan fitur replay dan urutan per partition key.' }
    ],
    keywords: [
      ['falls behind during traffic peaks', 'iterator age naik / konsumsi lambat', 'Naikkan Parallelization Factor pada Lambda ESM'],
      ['without adding more Kinesis shards', 'tambah paralelisme per shard', 'Parallelization Factor (maks 10 per shard)']
    ],
    tip: {
      en: 'Speed up Lambda reading Kinesis without adding shards → increase Parallelization Factor (1–10 per shard).',
      id: 'Percepat Lambda baca Kinesis tanpa tambah shard → naikkan Parallelization Factor (1–10 per shard).'
    }
  },
  {
    id: 'dea-d1-14',
    domain: 1,
    task: '1.1',
    q: {
      en: 'A retail company receives thousands of small order CSV files every hour into an Amazon S3 bucket. Whenever a new file lands under the prefix incoming/orders/, a serverless ingestion pipeline must immediately start validating and routing the file without polling S3. Which trigger mechanism should be configured?',
      id: 'Sebuah perusahaan ritel menerima ribuan file CSV pesanan kecil setiap jam ke bucket Amazon S3. Setiap kali file baru masuk di bawah prefix incoming/orders/, pipeline ingest serverless harus segera memvalidasi dan merutekan file tersebut tanpa polling S3. Mekanisme pemicu mana yang harus dikonfigurasi?'
    },
    options: [
      { en: 'Schedule an AWS Glue Crawler every 15 minutes to scan the entire S3 bucket.', id: 'Jadwalkan AWS Glue Crawler setiap 15 menit untuk memindai seluruh bucket S3.' },
      { en: 'Enable Amazon S3 Event Notifications (with prefix incoming/orders/ and suffix .csv) sending events to EventBridge, SQS, or Lambda.', id: 'Aktifkan Amazon S3 Event Notifications (dengan prefix incoming/orders/ dan suffix .csv) yang mengirim event ke EventBridge, SQS, atau Lambda.' },
      { en: 'Deploy an EC2 cron script that runs aws s3 ls every 30 seconds.', id: 'Pasang skrip cron EC2 yang menjalankan aws s3 ls setiap 30 detik.' },
      { en: 'Configure Amazon Redshift Spectrum to watch S3 folders and invoke Lambda.', id: 'Konfigurasikan Amazon Redshift Spectrum untuk memantau folder S3 dan memanggil Lambda.' }
    ],
    answer: 1,
    why: {
      en: 'Amazon S3 Event Notifications (directly to Lambda/SQS/SNS or via Amazon EventBridge for rich rule filtering and multiple targets) react instantly to s3:ObjectCreated events with zero polling overhead.',
      id: 'Amazon S3 Event Notifications (langsung ke Lambda/SQS/SNS atau lewat Amazon EventBridge untuk filter aturan dan banyak target) langsung bereaksi terhadap event s3:ObjectCreated tanpa polling.'
    },
    wrong: [
      { en: 'Scheduled crawlers introduce up to 15-minute delays and incur recurring DPU costs.', id: 'Crawler terjadwal menimbulkan jeda hingga 15 menit dan biaya DPU berulang.' },
      { en: '', id: '' },
      { en: 'Polling with aws s3 ls on EC2 is not serverless, adds latency, and generates unnecessary S3 LIST costs.', id: 'Polling memakai aws s3 ls di EC2 bukan serverless, menambah latensi, dan memboroskan biaya LIST S3.' },
      { en: 'Redshift Spectrum is a query engine and cannot watch S3 prefixes or trigger Lambda functions.', id: 'Redshift Spectrum adalah mesin query, bukan pemantau event S3.' }
    ],
    keywords: [
      ['immediately start validating', 'reaksi event-driven instan', 'Amazon S3 Event Notifications / EventBridge'],
      ['without polling S3', 'hindari cron/list berulang', 'S3 Event Notifications + prefix/suffix filter']
    ],
    tip: {
      en: 'Instant reaction to new S3 files with no polling → S3 Event Notifications (to Lambda, SQS, SNS, or EventBridge).',
      id: 'Reaksi instan file baru di S3 tanpa polling → S3 Event Notifications (ke Lambda/SQS/SNS/EventBridge).'
    }
  },
  {
    id: 'dea-d1-15',
    domain: 1,
    task: '1.2',
    q: {
      en: 'A data engineering team runs a nightly non-urgent AWS Glue Spark ETL job that processes 800 GB of raw logs into Parquet. The job has flexible completion windows and runs well with spare capacity. How can the team reduce Glue ETL costs with the LEAST effort?',
      id: 'Tim data engineering menjalankan job AWS Glue Spark ETL malam hari yang tidak mendesak untuk mengolah 800 GB log mentah menjadi Parquet. Job ini punya jendela waktu selesai yang fleksibel. Bagaimana cara menekan biaya Glue ETL dengan usaha PALING minimal?'
    },
    options: [
      { en: 'Migrate the entire PySpark job to a fleet of On-Demand EC2 instances managed manually.', id: 'Pindahkan seluruh job PySpark ke armada instance EC2 On-Demand yang dikelola manual.' },
      { en: 'Switch the Glue worker type to Standard and disable Glue Auto Scaling.', id: 'Ubah tipe worker Glue ke Standard dan matikan Glue Auto Scaling.' },
      { en: 'Enable AWS Glue Flex execution class and Glue Auto Scaling on the job.', id: 'Aktifkan kelas eksekusi AWS Glue Flex dan Glue Auto Scaling pada job tersebut.' },
      { en: 'Split the single Glue job into 500 separate AWS Lambda functions triggered sequentially.', id: 'Pecah satu job Glue menjadi 500 fungsi AWS Lambda terpisah yang dipicu berurutan.' }
    ],
    answer: 2,
    why: {
      en: 'AWS Glue Flex execution runs non-urgent ETL workloads on spare capacity at significantly lower DPU pricing (~34% savings), and Glue Auto Scaling dynamically adjusts workers so you do not pay for idle DPUs.',
      id: 'AWS Glue Flex execution menjalankan job ETL non-mendesak di kapasitas cadangan dengan tarif DPU jauh lebih murah (hemat ~34%), sementara Glue Auto Scaling menaik-turunkan worker dinamis agar tidak membayar DPU menganggur.'
    },
    wrong: [
      { en: 'Self-managing Spark on On-Demand EC2 increases operational overhead and loses serverless benefits.', id: 'Mengelola Spark sendiri di EC2 On-Demand menambah beban operasional dan menghilangkan keunggulan serverless.' },
      { en: 'Disabling Auto Scaling causes over-provisioning during low-utilization stages and increases cost.', id: 'Mematikan Auto Scaling membuat DPU terbuang menganggur saat tahap job ringan dan menaikkan biaya.' },
      { en: '', id: '' },
      { en: 'Rewriting 800 GB Spark ETL into 500 sequential Lambda invocations requires major rework and risks hitting 15-minute limits.', id: 'Menulis ulang 800 GB Spark ETL menjadi 500 Lambda butuh usaha besar dan rawan kena batas 15 menit.' }
    ],
    keywords: [
      ['non-urgent AWS Glue Spark ETL job', 'job Glue tidak mendesak / toleran waktu', 'AWS Glue Flex execution'],
      ['reduce Glue ETL costs with the LEAST effort', 'hemat biaya Glue tanpa ubah arsitektur', 'Glue Flex + Auto Scaling']
    ],
    tip: {
      en: 'Non-urgent / flexible AWS Glue job at lowest cost → AWS Glue Flex execution + Auto Scaling.',
      id: 'Job AWS Glue non-mendesak paling hemat → AWS Glue Flex execution + Auto Scaling.'
    }
  },
  {
    id: 'dea-d1-16',
    domain: 1,
    task: '1.2',
    q: {
      en: 'An analytics team runs a long-running Apache Spark cluster on Amazon EMR to transform 20 TB of data daily. The cluster relies on HDFS for intermediate shuffle and checkpoint data. How can the data engineer optimize EMR compute costs while keeping HDFS data safe from interruptions?',
      id: 'Tim analitik menjalankan cluster Apache Spark di Amazon EMR untuk mengolah 20 TB data per hari. Cluster ini mengandalkan HDFS untuk data shuffle dan checkpoint sementara. Bagaimana data engineer mengoptimalkan biaya compute EMR sambil menjaga data HDFS tetap aman dari interupsi?'
    },
    options: [
      { en: 'Run Master and Core nodes on Spot Instances and Task nodes on On-Demand Instances.', id: 'Jalankan Master dan Core nodes di Spot Instances serta Task nodes di On-Demand Instances.' },
      { en: 'Run all Master, Core, and Task nodes on Spot Instances with a 2-minute warning script.', id: 'Jalankan seluruh Master, Core, dan Task nodes di Spot Instances dengan skrip peringatan 2 menit.' },
      { en: 'Move HDFS data onto Amazon S3 Glacier Deep Archive during active Spark shuffles.', id: 'Pindahkan data HDFS ke Amazon S3 Glacier Deep Archive selama Spark shuffle berlangsung.' },
      { en: 'Use On-Demand or Reserved Instances for Master and Core nodes (which store HDFS) and use Spot Instances for Task nodes (which only perform compute).', id: 'Gunakan On-Demand atau Reserved Instances untuk Master dan Core nodes (penyimpan HDFS) serta gunakan Spot Instances untuk Task nodes (khusus komputasi).' }
    ],
    answer: 3,
    why: {
      en: 'In Amazon EMR, Core nodes store HDFS data while Task nodes only run compute tasks. Placing Task nodes on Spot Instances saves up to 90% on burst compute without risking HDFS block loss if a Spot instance is reclaimed.',
      id: 'Di Amazon EMR, Core nodes menyimpan data HDFS sedangkan Task nodes hanya menjalankan tugas komputasi. Menaruh Task nodes di Spot Instances menghemat biaya secara drastis tanpa risiko kehilangan blok HDFS saat Spot ditarik.'
    },
    wrong: [
      { en: 'Putting Master and Core nodes on Spot risks losing the cluster controller and HDFS data blocks.', id: 'Menaruh Master dan Core nodes di Spot berisiko menghentikan cluster dan merusak data HDFS.' },
      { en: 'Two minutes is not sufficient to safely drain multi-terabyte HDFS blocks from Core nodes.', id: 'Peringatan 2 menit tidak cukup untuk mengevakuasi blok HDFS multi-terabyte dari Core nodes.' },
      { en: 'Glacier Deep Archive has 12-48 hour retrieval times and cannot be used for active Spark storage.', id: 'Glacier Deep Archive butuh waktu ambil 12–48 jam sehingga tidak bisa dipakai untuk Spark aktif.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['relies on HDFS', 'Core nodes pegang HDFS', 'Master & Core pakai On-Demand/RI'],
      ['optimize EMR compute costs', 'hemat compute EMR secara aman', 'Spot Instances untuk Task nodes']
    ],
    tip: {
      en: 'EMR cost rule: Core nodes hold HDFS (On-Demand/RI); Task nodes do compute only (Spot Instances).',
      id: 'Aturan biaya EMR: Core nodes simpan HDFS (On-Demand/RI); Task nodes komputasi saja (Spot Instances).'
    }
  },
  {
    id: 'dea-d1-17',
    domain: 1,
    task: '1.2',
    q: {
      en: 'An AWS Glue ETL job reads 500,000 tiny 20 KB JSON files from Amazon S3 every night. The job frequently fails with driver OutOfMemory (OOM) errors and takes over an hour due to listing and task scheduling overhead. What is the BEST way to fix this in AWS Glue?',
      id: 'Sebuah job AWS Glue ETL membaca 500.000 file JSON kecil berukuran 20 KB dari Amazon S3 setiap malam. Job ini sering gagal dengan error OutOfMemory (OOM) di driver dan memakan waktu lebih dari satu jam akibat overhead daftar file dan penjadwalan task. Apa cara TERBAIK memperbaikinya di AWS Glue?'
    },
    options: [
      { en: 'Enable AWS Glue file grouping (groupFiles: inPartition with groupSize) on the DynamicFrame reader and compact output into larger Parquet files.', id: 'Aktifkan AWS Glue file grouping (groupFiles: inPartition dengan groupSize) pada pembaca DynamicFrame dan kompaksikan output menjadi file Parquet yang lebih besar.' },
      { en: 'Convert the 500,000 JSON files into 500,000 individual Gzip-compressed CSV files.', id: 'Konversi 500.000 file JSON menjadi 500.000 file CSV terkompresi Gzip terpisah.' },
      { en: 'Disable Glue Job Bookmarks so Glue re-reads all historical partitions every night.', id: 'Matikan Glue Job Bookmarks agar Glue membaca ulang seluruh partisi historis tiap malam.' },
      { en: 'Replace Glue with Amazon Athena Partition Projection without compacting any files.', id: 'Ganti Glue dengan Amazon Athena Partition Projection tanpa mengompaksi file.' }
    ],
    answer: 0,
    why: {
      en: 'The small-files problem overwhelms Spark driver memory and S3 API calls. AWS Glue grouping (groupFiles: inPartition + groupSize) combines many small files into larger Spark tasks during read, and writing compacted Parquet files prevents downstream bottlenecks.',
      id: 'Masalah file kecil (small files problem) membebani memori driver Spark dan jumlah task. Fitur Glue grouping (groupFiles: inPartition + groupSize) menggabungkan banyak file kecil menjadi task besar saat baca, lalu menuliskan output Parquet yang lebih besar dan terkompaksi.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'Keeping 500,000 separate files preserves the exact same small-files problem, and Gzip CSV is non-splittable and row-based.', id: 'Tetap menyimpan 500.000 file terpisah tidak menyelesaikan masalah file kecil, dan CSV Gzip tidak optimal.' },
      { en: 'Disabling Job Bookmarks makes the job read even more files, worsening OOM errors.', id: 'Mematikan Job Bookmarks membuat job membaca lebih banyak file lagi sehingga makin parah OOM-nya.' },
      { en: 'Partition Projection reduces Glue Catalog overhead in Athena, not Spark driver OOM from 500,000 tiny files.', id: 'Partition Projection hanya mengurangi beban metadata partisi, bukan masalah 500.000 file kecil di Spark.' }
    ],
    keywords: [
      ['500,000 tiny 20 KB JSON files', 'masalah small files di S3', 'Glue groupFiles + kompaksi ke Parquet'],
      ['driver OutOfMemory (OOM)', 'memori driver penuh metadata file', 'groupFiles: inPartition + groupSize']
    ],
    tip: {
      en: 'Millions of tiny S3 files causing Glue driver OOM → enable groupFiles (inPartition + groupSize) and compact to Parquet.',
      id: 'Ratusan ribu file kecil bikin Glue OOM → aktifkan groupFiles (inPartition + groupSize) & kompaksi ke Parquet.'
    }
  },
  {
    id: 'dea-d1-18',
    domain: 1,
    task: '1.2',
    q: {
      en: 'A streaming analytics platform writes millions of IoT telemetry events per minute to Amazon MSK. Producers frequently add optional fields to event payloads, and consumers need compact row-based binary serialization with strict schema evolution support. Which file/serialization format fits BEST?',
      id: 'Sebuah platform analitik streaming menulis jutaan event telemetri IoT per menit ke Amazon MSK. Produser sering menambah field opsional pada payload event, dan konsumer butuh serialisasi biner berbasis baris (row-based) yang ringkas dengan dukungan schema evolution yang kuat. Format mana yang PALING cocok?'
    },
    options: [
      { en: 'CSV', id: 'CSV' },
      { en: 'Apache Avro', id: 'Apache Avro' },
      { en: 'Apache Parquet', id: 'Apache Parquet' },
      { en: 'Plain XML', id: 'XML biasa' }
    ],
    answer: 1,
    why: {
      en: 'Apache Avro is a compact, splittable, row-based binary format that embeds or references a JSON schema (e.g., via AWS Glue Schema Registry), making it ideal for write-heavy Kafka/MSK streaming and backward/forward schema evolution.',
      id: 'Apache Avro adalah format biner berbasis baris (row-based) yang ringkas, splittable, dan menyimpan/mereferensikan skema JSON (mis. di AWS Glue Schema Registry), sehingga paling cocok untuk streaming Kafka/MSK dan schema evolution.'
    },
    wrong: [
      { en: 'CSV has no embedded schema and handles evolving or nested fields poorly.', id: 'CSV tidak memiliki skema tertanam dan sulit menangani penambahan/perubahan field.' },
      { en: '', id: '' },
      { en: 'Parquet is columnar and optimized for analytical reads/aggregations rather than row-by-row streaming serialization.', id: 'Parquet bersifat kolumnar dan dioptimalkan untuk query analitik, bukan serialisasi streaming per baris.' },
      { en: 'Plain XML is verbose, slow to parse, and wastes significant network bandwidth on high-velocity streams.', id: 'XML sangat boros ukuran teks dan lambat diparsing untuk streaming berkecepatan tinggi.' }
    ],
    keywords: [
      ['row-based binary serialization', 'format biner berbasis baris untuk streaming', 'Apache Avro'],
      ['strict schema evolution support', 'evolusi skema di Kafka/MSK', 'Apache Avro (+ Glue Schema Registry)']
    ],
    tip: {
      en: 'Analytical columnar queries → Parquet/ORC. Streaming row-based + schema evolution → Apache Avro.',
      id: 'Query analitik kolumnar → Parquet/ORC. Streaming row-based + schema evolution → Apache Avro.'
    }
  },
  {
    id: 'dea-d1-19',
    domain: 1,
    task: '1.2',
    q: {
      en: 'Analysts run Amazon Athena queries against a 10 TB S3 dataset stored as uncompressed CSV files. Most queries only aggregate 4 out of 60 columns for a single month. Query bills and execution times are very high. Which transformation delivers the BIGGEST cost and latency reduction?',
      id: 'Para analis menjalankan query Amazon Athena pada dataset S3 berukuran 10 TB berformat CSV tanpa kompresi. Sebagian besar query hanya mengagregasi 4 dari 60 kolom untuk satu bulan tertentu. Tagihan dan waktu query sangat tinggi. Transformasi mana yang memberi penurunan biaya dan latensi TERBESAR?'
    },
    options: [
      { en: 'Convert the CSV files to uncompressed JSON Lines so each column has an explicit key name.', id: 'Konversi file CSV menjadi JSON Lines tanpa kompresi agar tiap kolom punya nama key eksplisit.' },
      { en: 'Concatenate all 10 TB of CSV data into a single giant Gzip file in S3.', id: 'Gabungkan seluruh 10 TB data CSV menjadi satu file Gzip raksasa di S3.' },
      { en: 'Convert the dataset to Snappy-compressed Apache Parquet partitioned by year and month using AWS Glue or Athena CTAS.', id: 'Konversi dataset menjadi Apache Parquet terkompresi Snappy yang dipartisi menurut tahun dan bulan memakai AWS Glue atau Athena CTAS.' },
      { en: 'Move the uncompressed CSV files from S3 Standard to S3 Standard-IA.', id: 'Pindahkan file CSV tanpa kompresi dari S3 Standard ke S3 Standard-IA.' }
    ],
    answer: 2,
    why: {
      en: 'Athena charges per TB scanned. Converting to columnar Apache Parquet with Snappy compression lets Athena read only the 4 requested columns, and partitioning by year/month prunes irrelevant months—often cutting scanned data and cost by 90%+.',
      id: 'Athena menagih per TB yang dipindai. Mengubah ke format kolumnar Apache Parquet terkompresi Snappy membuat Athena hanya membaca 4 kolom yang dibutuhkan, sementara partisi tahun/bulan memangkas bulan lain sehingga menghemat biaya scan secara drastis.'
    },
    wrong: [
      { en: 'JSON is row-based and even larger than CSV, increasing Athena scan costs.', id: 'JSON berbasis baris dan ukurannya justru lebih besar dari CSV sehingga biaya scan makin mahal.' },
      { en: 'A single giant Gzip file is non-splittable, preventing parallel reads and forcing full-dataset scans.', id: 'Satu file Gzip raksasa tidak bisa dipecah (non-splittable) sehingga tidak bisa dibaca paralel.' },
      { en: '', id: '' },
      { en: 'Changing S3 storage class does not reduce the amount of data Athena scans and adds retrieval fees for IA.', id: 'Mengganti kelas S3 tidak mengurangi volume data yang dipindai Athena dan malah menambah biaya retrieval IA.' }
    ],
    keywords: [
      ['only aggregate 4 out of 60 columns', 'butuh baca selektif per kolom', 'Format kolumnar Apache Parquet'],
      ['for a single month', 'filter waktu spesifik', 'Partisi year/month + kompresi Snappy']
    ],
    tip: {
      en: 'Slash Athena scan cost: Columnar (Parquet/ORC) + Compression (Snappy/Zstd) + Partitioning.',
      id: 'Pangkas biaya scan Athena: Kolumnar (Parquet/ORC) + Kompresi (Snappy/Zstd) + Partisi.'
    }
  },
  {
    id: 'dea-d1-20',
    domain: 1,
    task: '1.2',
    q: {
      en: 'A customer support analytics pipeline ingests 50,000 unstructured call transcripts daily into Amazon S3. The team wants to automatically summarize each transcript and extract structured JSON fields (sentiment, product_name, issue_category) during ETL without training or hosting custom ML models. Which integration should they choose?',
      id: 'Sebuah pipeline analitik layanan pelanggan menerima 50.000 transkrip panggilan tidak terstruktur setiap hari di Amazon S3. Tim ingin otomatis meringkas tiap transkrip dan mengekstrak field JSON terstruktur (sentiment, product_name, issue_category) saat ETL tanpa melatih atau mengelola server model ML sendiri. Integrasi mana yang harus dipilih?'
    },
    options: [
      { en: 'Train a custom transformer model from scratch on Amazon EMR Spark clusters.', id: 'Latih model transformer kustom dari nol di cluster Amazon EMR Spark.' },
      { en: 'Use AWS Glue DataBrew regex recipes to infer semantic summaries of every conversation.', id: 'Gunakan resep regex AWS Glue DataBrew untuk menyimpulkan ringkasan semantik tiap percakapan.' },
      { en: 'Run Amazon Redshift COPY directly on raw text files to auto-summarize transcripts.', id: 'Jalankan Amazon Redshift COPY langsung pada file teks mentah untuk meringkas transkrip otomatis.' },
      { en: 'Invoke foundation LLMs via Amazon Bedrock API (or Bedrock Batch Inference) from the serverless ETL pipeline (Step Functions / Lambda / Glue) and write structured Parquet outputs to S3.', id: 'Panggil foundation LLM lewat Amazon Bedrock API (atau Bedrock Batch Inference) dari pipeline ETL serverless (Step Functions / Lambda / Glue) lalu tulis output Parquet terstruktur ke S3.' }
    ],
    answer: 3,
    why: {
      en: 'Amazon Bedrock provides serverless API and batch inference access to foundation LLMs that excel at summarizing unstructured text and extracting structured JSON without training or managing GPU infrastructure.',
      id: 'Amazon Bedrock menyediakan akses serverless API dan batch inference ke foundation LLM yang unggul meringkas teks tidak terstruktur serta mengekstrak JSON terstruktur tanpa perlu melatih atau mengelola server GPU.'
    },
    wrong: [
      { en: 'Training a custom LLM on EMR requires huge ML effort and infrastructure management.', id: 'Melatih LLM sendiri di EMR memerlukan usaha ML dan manajemen infrastruktur yang besar.' },
      { en: 'Regex recipes cannot perform semantic text summarization across varied conversations.', id: 'Aturan regex tidak mampu membuat ringkasan semantik atas percakapan bebas.' },
      { en: 'Redshift COPY loads structured/delimited files and does not summarize unstructured text.', id: 'Redshift COPY hanya memuat file terstruktur/berpemisah dan tidak bisa meringkas teks.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['unstructured call transcripts', 'data teks tak terstruktur (Variety)', 'Integrasi LLM untuk ekstraksi/ringkasan'],
      ['without training or hosting custom ML models', 'LLM serverless via API', 'Amazon Bedrock (API / Batch Inference)']
    ],
    tip: {
      en: 'Summarize or extract structured JSON from unstructured text in ETL with zero ML hosting → Amazon Bedrock.',
      id: 'Ringkas / ekstrak JSON dari teks tak terstruktur di ETL tanpa urus server ML → Amazon Bedrock.'
    }
  },
  {
    id: 'dea-d1-21',
    domain: 1,
    task: '1.2',
    q: {
      en: 'A logistics company already operates standardized Amazon EKS clusters for its microservices and wants to run Apache Spark data transformations on the same Kubernetes infrastructure to share compute pools and simplify container governance. Which AWS option should the data engineer select?',
      id: 'Sebuah perusahaan logistik sudah mengoperasikan cluster Amazon EKS standar untuk microservices dan ingin menjalankan transformasi data Apache Spark di infrastruktur Kubernetes yang sama agar bisa berbagi pool komputasi dan menyederhanakan tata kelola container. Opsi AWS mana yang harus dipilih data engineer?'
    },
    options: [
      { en: 'Amazon EMR on EKS', id: 'Amazon EMR on EKS' },
      { en: 'AWS Glue Python Shell', id: 'AWS Glue Python Shell' },
      { en: 'Amazon Redshift Provisioned RA3', id: 'Amazon Redshift Provisioned RA3' },
      { en: 'Amazon RDS Proxy', id: 'Amazon RDS Proxy' }
    ],
    answer: 0,
    why: {
      en: 'Amazon EMR on EKS lets teams deploy, manage, and scale optimized EMR Apache Spark jobs directly on existing Amazon EKS clusters, consolidating container governance and compute utilization.',
      id: 'Amazon EMR on EKS memungkinkan tim menjalankan dan menskalakan job Apache Spark EMR yang teroptimasi langsung di atas cluster Amazon EKS yang sudah ada sehingga pool komputasi dan tata kelola container menyatu.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'AWS Glue Python Shell runs single-node Python scripts outside Kubernetes and does not use EKS clusters.', id: 'AWS Glue Python Shell menjalankan skrip Python single-node di luar Kubernetes.' },
      { en: 'Redshift RA3 is a managed data warehouse, not a Spark-on-Kubernetes runtime.', id: 'Redshift RA3 adalah data warehouse, bukan runtime Spark di Kubernetes.' },
      { en: 'RDS Proxy is a database connection pooler unrelated to Spark or EKS.', id: 'RDS Proxy adalah pengelola pool koneksi database, bukan mesin Spark di EKS.' }
    ],
    keywords: [
      ['standardized Amazon EKS clusters', 'infrastruktur Kubernetes eksisting', 'Amazon EMR on EKS'],
      ['run Apache Spark data transformations on the same Kubernetes', 'gabung Spark & container di EKS', 'Amazon EMR on EKS']
    ],
    tip: {
      en: 'Run managed Spark on existing Kubernetes clusters → Amazon EMR on EKS.',
      id: 'Jalankan Spark terkelola di cluster Kubernetes yang sudah ada → Amazon EMR on EKS.'
    }
  },
  {
    id: 'dea-d1-22',
    domain: 1,
    task: '1.2',
    q: {
      en: 'An AWS Glue ETL job needs to join sales files in Amazon S3 with a customer dimension table stored in an Amazon RDS for MySQL database inside a private VPC subnet. The job fails with a connection timeout. What must the data engineer configure so AWS Glue can reach the RDS database securely?',
      id: 'Sebuah job AWS Glue ETL perlu menggabungkan (join) file penjualan di Amazon S3 dengan tabel dimensi pelanggan di Amazon RDS for MySQL yang berada di private subnet VPC. Job gagal karena connection timeout. Apa yang harus dikonfigurasi data engineer agar AWS Glue dapat mengakses RDS dengan aman?'
    },
    options: [
      { en: 'Make the RDS instance publicly accessible and open port 3306 to 0.0.0.0/0.', id: 'Buat instance RDS dapat diakses publik dan buka port 3306 ke 0.0.0.0/0.' },
      { en: 'Create an AWS Glue JDBC Connection with the VPC/private subnet/security group (including a self-referencing rule), allow port 3306 from the Glue security group on the RDS security group, and add an S3 Gateway VPC Endpoint.', id: 'Buat AWS Glue JDBC Connection dengan VPC/private subnet/security group (termasuk self-referencing rule), izinkan port 3306 dari security group Glue pada security group RDS, serta pasang S3 Gateway VPC Endpoint.' },
      { en: 'Enable Amazon CloudFront in front of the RDS MySQL endpoint.', id: 'Aktifkan Amazon CloudFront di depan endpoint RDS MySQL.' },
      { en: 'Replace JDBC with an S3 Bucket Policy granting RDS write access.', id: 'Ganti JDBC dengan S3 Bucket Policy yang memberi izin tulis ke RDS.' }
    ],
    answer: 1,
    why: {
      en: 'Glue jobs reaching private RDS databases require a Glue JDBC Connection attached to the VPC subnet, a self-referencing security group rule for Glue worker communication, an inbound rule on the RDS SG for MySQL (3306), and an S3 Gateway VPC Endpoint so VPC-attached Glue workers can still access S3.',
      id: 'Job Glue yang mengakses RDS privat membutuhkan Glue JDBC Connection di subnet VPC, self-referencing rule di SG Glue untuk komunikasi antar-worker, izin inbound port 3306 di SG RDS, serta S3 Gateway VPC Endpoint agar worker Glue di VPC tetap bisa menjangkau S3.'
    },
    wrong: [
      { en: 'Exposing RDS publicly to 0.0.0.0/0 is a severe security violation.', id: 'Membuka RDS ke publik 0.0.0.0/0 merupakan pelanggaran keamanan serius.' },
      { en: '', id: '' },
      { en: 'CloudFront is an HTTP/HTTPS CDN and does not proxy MySQL JDBC traffic.', id: 'CloudFront adalah CDN HTTP/HTTPS dan tidak mem-proxy koneksi JDBC MySQL.' },
      { en: 'An S3 Bucket Policy does not establish VPC network connectivity to RDS.', id: 'S3 Bucket Policy tidak mengatur konektivitas jaringan VPC ke RDS.' }
    ],
    keywords: [
      ['Amazon RDS for MySQL database inside a private VPC subnet', 'sumber JDBC privat di VPC', 'AWS Glue JDBC Connection + VPC/SG'],
      ['join sales files in Amazon S3', 'Glue di VPC tetap butuh akses S3', 'S3 Gateway VPC Endpoint + self-referencing SG']
    ],
    tip: {
      en: 'Glue in private VPC reading RDS + S3 → Glue JDBC Connection + self-referencing SG + RDS SG rule + S3 Gateway Endpoint.',
      id: 'Glue di VPC privat baca RDS + S3 → Glue JDBC Connection + self-referencing SG + SG RDS + S3 Gateway Endpoint.'
    }
  },
  {
    id: 'dea-d1-23',
    domain: 1,
    task: '1.2',
    q: {
      en: 'A healthcare analytics platform processes structured EHR SQL tables, semi-structured HL7/JSON clinical events, and unstructured PDF diagnostic notes totaling 40 TB per month. Which data characteristic of the 3Vs BEST describes handling these diverse formats together?',
      id: 'Sebuah platform analitik kesehatan memproses tabel SQL rekam medis terstruktur, event klinis HL7/JSON semi-terstruktur, serta catatan PDF diagnostik tidak terstruktur dengan total 40 TB per bulan. Karakteristik 3Vs data mana yang PALING tepat menggambarkan penanganan berbagai format yang berbeda ini?'
    },
    options: [
      { en: 'Volume', id: 'Volume' },
      { en: 'Velocity', id: 'Velocity' },
      { en: 'Variety', id: 'Variety' },
      { en: 'Volatility', id: 'Volatility' }
    ],
    answer: 2,
    why: {
      en: 'In the 3Vs of big data, Volume refers to data size (40 TB/month), Velocity refers to speed of ingestion/generation, and Variety refers to the diversity of structured, semi-structured, and unstructured data formats.',
      id: 'Dalam 3Vs big data, Volume adalah ukuran data (40 TB/bulan), Velocity adalah kecepatan masuk/pemrosesan data, dan Variety adalah keragaman format data (terstruktur, semi-terstruktur, dan tidak terstruktur).'
    },
    wrong: [
      { en: 'Volume refers to the scale/size of data (40 TB), not the diversity of formats.', id: 'Volume merujuk pada besarnya ukuran data (40 TB), bukan keragaman formatnya.' },
      { en: 'Velocity refers to the speed at which data arrives and must be processed.', id: 'Velocity merujuk pada kecepatan data datang dan harus diproses.' },
      { en: '', id: '' },
      { en: 'Volatility is not one of the core 3Vs describing format diversity.', id: 'Volatility bukan bagian dari 3Vs utama untuk keragaman format data.' }
    ],
    keywords: [
      ['structured EHR SQL tables, semi-structured HL7/JSON', 'beragam struktur data', 'Variety (keragaman format)'],
      ['unstructured PDF diagnostic notes', 'data tidak terstruktur', 'Variety dalam 3Vs']
    ],
    tip: {
      en: '3Vs: Volume = size, Velocity = speed, Variety = structured / semi-structured / unstructured formats.',
      id: '3Vs: Volume = ukuran, Velocity = kecepatan, Variety = ragam format (structured/semi/unstructured).'
    }
  },
  {
    id: 'dea-d1-24',
    domain: 1,
    task: '1.2',
    q: {
      en: 'A company wants external business partners to query curated daily sales summaries over HTTPS with API key throttling, IAM/JWT authentication, and zero server management. The curated dataset sits in Amazon DynamoDB. What is the MOST suitable way to expose this Data API?',
      id: 'Sebuah perusahaan ingin mitra bisnis eksternal dapat men-query ringkasan penjualan harian lewat HTTPS dengan throttling berbasis API key, autentikasi IAM/JWT, dan tanpa kelola server. Dataset olahan tersimpan di Amazon DynamoDB. Apa cara PALING sesuai untuk mengekspos Data API ini?'
    },
    options: [
      { en: 'Grant partners direct IAM user access keys to scan the DynamoDB table over the public internet.', id: 'Berikan access key IAM user langsung ke mitra untuk melakukan scan tabel DynamoDB lewat internet.' },
      { en: 'Launch a fleet of EC2 instances running Apache HTTP Server without a load balancer.', id: 'Jalankan armada instance EC2 memakai Apache HTTP Server tanpa load balancer.' },
      { en: 'Use AWS Transfer Family to expose DynamoDB items as SFTP folders.', id: 'Gunakan AWS Transfer Family untuk mengekspos item DynamoDB sebagai folder SFTP.' },
      { en: 'Create a serverless REST API with Amazon API Gateway (using Usage Plans/API keys and authentication) integrated with AWS Lambda or direct DynamoDB service integration.', id: 'Buat REST API serverless memakai Amazon API Gateway (dengan Usage Plans/API keys dan autentikasi) yang terintegrasi ke AWS Lambda atau integrasi langsung ke DynamoDB.' }
    ],
    answer: 3,
    why: {
      en: 'Amazon API Gateway provides fully managed serverless HTTPS APIs with built-in authentication, request throttling via Usage Plans, and direct or Lambda-backed integration to DynamoDB.',
      id: 'Amazon API Gateway menyediakan HTTPS API serverless terkelola lengkap dengan autentikasi bawaan, throttling lewat Usage Plans, serta integrasi langsung atau via Lambda ke DynamoDB.'
    },
    wrong: [
      { en: 'Sharing IAM access keys directly for DynamoDB scans violates security best practices and lacks HTTP API throttling/governance.', id: 'Membagikan IAM access key langsung untuk scan DynamoDB tidak aman dan tanpa kontrol throttling API.' },
      { en: 'Self-managed EC2 servers add high operational overhead and lack built-in Usage Plans.', id: 'Server EC2 kelola sendiri menambah beban operasional dan tidak punya Usage Plans bawaan.' },
      { en: 'AWS Transfer Family only integrates with S3 and EFS over file protocols (SFTP/FTPS/FTP/AS2), not DynamoDB HTTPS APIs.', id: 'AWS Transfer Family hanya melayani protokol file (SFTP/FTPS) ke S3/EFS, bukan Data API DynamoDB.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['HTTPS with API key throttling', 'ekspos Data API terkelola + Usage Plans', 'Amazon API Gateway'],
      ['zero server management', 'arsitektur API serverless', 'API Gateway + Lambda / direct DynamoDB integration']
    ],
    tip: {
      en: 'Expose curated AWS data as a throttled, authenticated HTTPS Data API → Amazon API Gateway.',
      id: 'Ekspos data sebagai HTTPS Data API ber-throttling & autentikasi → Amazon API Gateway.'
    }
  },
  {
    id: 'dea-d1-25',
    domain: 1,
    task: '1.2',
    q: {
      en: 'Every night, an AWS Glue job transforms 30 GB of newly arrived CSV files in Amazon S3 and appends them to a Parquet table. However, the job keeps reprocessing all historical files from previous months, causing duplicate rows and ballooning runtimes. Which AWS Glue feature fixes this with the LEAST code change?',
      id: 'Setiap malam, sebuah job AWS Glue mengolah 30 GB file CSV baru di Amazon S3 dan menambahkannya ke tabel Parquet. Namun job tersebut terus memproses ulang semua file historis dari bulan-bulan sebelumnya sehingga memicu baris duplikat dan durasi membengkak. Fitur AWS Glue mana yang memperbaiki ini dengan perubahan kode PALING sedikit?'
    },
    options: [
      { en: 'Enable AWS Glue Job Bookmarks and set transformation_ctx on DynamicFrame read/write calls.', id: 'Aktifkan AWS Glue Job Bookmarks dan pasang transformation_ctx pada pemanggilan baca/tulis DynamicFrame.' },
      { en: 'Switch the job to Amazon EMR Serverless without tracking processed files.', id: 'Pindahkan job ke Amazon EMR Serverless tanpa melacak file yang sudah diproses.' },
      { en: 'Increase the number of Glue G.2X workers to 100 so historical files reprocess faster.', id: 'Naikkan jumlah worker Glue G.2X menjadi 100 agar file historis diproses ulang lebih cepat.' },
      { en: 'Enable S3 Versioning on the source bucket so Glue ignores older files automatically.', id: 'Aktifkan S3 Versioning pada bucket sumber agar Glue otomatis mengabaikan file lama.' }
    ],
    answer: 0,
    why: {
      en: 'AWS Glue Job Bookmarks track previously processed S3 objects and JDBC keys across runs so subsequent runs only process newly arrived data, eliminating duplicates and wasted compute.',
      id: 'AWS Glue Job Bookmarks melacak objek S3 dan kunci JDBC yang sudah diproses sebelumnya sehingga eksekusi berikutnya hanya memproses data baru saja, menghilangkan duplikasi dan pemborosan biaya.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'Moving to EMR Serverless without state tracking still reprocesses all files.', id: 'Pindah ke EMR Serverless tanpa pelacakan state tetap akan memproses ulang seluruh file.' },
      { en: 'Adding more workers does not stop duplicate rows and increases cost further.', id: 'Menambah worker tidak mencegah baris duplikat dan malah membuat biaya semakin mahal.' },
      { en: 'S3 Versioning keeps older versions of overwritten objects; it does not tell Glue which files were already processed.', id: 'S3 Versioning menyimpan versi lama objek, bukan melacak file yang sudah diproses Glue.' }
    ],
    keywords: [
      ['keeps reprocessing all historical files', 'butuh pemrosesan inkremental tanpa ulang file lama', 'AWS Glue Job Bookmarks'],
      ['duplicate rows and ballooning runtimes', 'cegah duplikasi & hemat waktu Glue', 'Aktifkan Job Bookmarks + transformation_ctx']
    ],
    tip: {
      en: 'Incremental AWS Glue ETL without reprocessing old S3 files → Glue Job Bookmarks + transformation_ctx.',
      id: 'ETL inkremental AWS Glue tanpa olah ulang file S3 lama → Glue Job Bookmarks + transformation_ctx.'
    }
  },
  {
    id: 'dea-d1-26',
    domain: 1,
    task: '1.2',
    q: {
      en: 'A data warehouse team loads 2 TB of staged Parquet files from S3 into Amazon Redshift nightly and performs complex multi-table SQL joins and aggregations to build executive reporting marts. Which approach provides the HIGHEST performance and simplest ELT workflow?',
      id: 'Tim data warehouse memuat 2 TB file Parquet staging dari S3 ke Amazon Redshift tiap malam lalu menjalankan join dan agregasi SQL multi-tabel yang kompleks untuk membentuk mart laporan eksekutif. Pendekatan mana yang memberi performa TERTINGGI dan alur ELT paling sederhana?'
    },
    options: [
      { en: 'Download the Parquet files to an AWS Lambda function, join them in pandas, and insert row-by-row into Redshift.', id: 'Unduh file Parquet ke fungsi AWS Lambda, gabungkan di pandas, lalu insert baris per baris ke Redshift.' },
      { en: 'Bulk-load staged Parquet files using Redshift COPY and execute SQL transformations (ELT) natively inside Amazon Redshift using stored procedures or materialized views.', id: 'Muat massal file Parquet staging memakai Redshift COPY lalu jalankan transformasi SQL (ELT) secara native di dalam Amazon Redshift memakai stored procedures atau materialized views.' },
      { en: 'Stream each row of the 2 TB Parquet files through Amazon SQS FIFO into Redshift.', id: 'Alirkan tiap baris dari 2 TB file Parquet melalui Amazon SQS FIFO ke Redshift.' },
      { en: 'Use Amazon Quick (QuickSight) SPICE to perform all multi-terabyte ETL joins.', id: 'Gunakan Amazon Quick (QuickSight) SPICE untuk melakukan semua join ETL multi-terabyte.' }
    ],
    answer: 1,
    why: {
      en: 'Redshift is an MPP columnar SQL engine designed for ELT: parallel COPY from S3 followed by in-database SQL transformations/materialized views delivers top performance with minimal moving parts.',
      id: 'Redshift adalah mesin SQL kolumnar MPP yang dirancang untuk ELT: COPY paralel dari S3 diikuti transformasi SQL langsung di dalam Redshift menghasilkan performa puncak dengan arsitektur paling ringkas.'
    },
    wrong: [
      { en: 'Lambda has 10 GB /tmp and 15-minute limits and cannot process 2 TB in pandas.', id: 'Lambda terbatas pada /tmp 10 GB dan 15 menit sehingga tidak sanggup memproses 2 TB di pandas.' },
      { en: '', id: '' },
      { en: 'SQS FIFO is a message queue, not a bulk multi-terabyte data warehouse loader.', id: 'SQS FIFO adalah antrean pesan, bukan pemuat data warehouse skala terabyte.' },
      { en: 'QuickSight SPICE is an in-memory BI visualization cache, not a 2 TB ETL transformation engine.', id: 'SPICE pada Quick (QuickSight) adalah cache visualisasi BI, bukan mesin ETL multi-terabyte.' }
    ],
    keywords: [
      ['2 TB of staged Parquet files', 'muat massal paralel ke Redshift', 'Redshift COPY'],
      ['complex multi-table SQL joins and aggregations', 'transformasi SQL MPP (ELT)', 'ELT native di dalam Amazon Redshift']
    ],
    tip: {
      en: 'Heavy SQL joins & marts already heading to Redshift → COPY from S3 + in-warehouse SQL ELT.',
      id: 'Join SQL berat untuk mart di Redshift → COPY dari S3 + transformasi SQL ELT di dalam Redshift.'
    }
  },
  {
    id: 'dea-d1-27',
    domain: 1,
    task: '1.3',
    q: {
      en: 'A company needs to orchestrate a nightly 2-hour ETL workflow: run an AWS Glue crawler, execute two AWS Glue Spark jobs in parallel, load outputs into Amazon Redshift via the Redshift Data API, run an Amazon Athena validation query, and send an Amazon SNS alert if any step fails. Which service provides the LEAST operational overhead?',
      id: 'Sebuah perusahaan perlu mengorkestrasi workflow ETL malam selama 2 jam: jalankan AWS Glue crawler, eksekusi dua job AWS Glue Spark secara paralel, muat hasil ke Amazon Redshift via Redshift Data API, jalankan query validasi Amazon Athena, dan kirim alert Amazon SNS jika ada tahap gagal. Layanan mana yang punya beban operasional PALING kecil?'
    },
    options: [
      { en: 'Amazon MWAA with custom Python operators', id: 'Amazon MWAA dengan operator Python kustom' },
      { en: 'AWS Step Functions Express Workflows', id: 'AWS Step Functions Express Workflows' },
      { en: 'AWS Step Functions Standard Workflows', id: 'AWS Step Functions Standard Workflows' },
      { en: 'An EC2 instance running crontab and Bash scripts', id: 'Instance EC2 menjalankan crontab dan skrip Bash' }
    ],
    answer: 2,
    why: {
      en: 'AWS Step Functions Standard Workflows are fully serverless, natively integrate with Glue, Redshift Data API, Athena, and SNS with built-in Parallel/Retry/Catch states, and support executions lasting up to 1 year (well over the 2-hour runtime).',
      id: 'AWS Step Functions Standard Workflows sepenuhnya serverless, terintegrasi native dengan Glue, Redshift Data API, Athena, dan SNS lengkap dengan state Parallel/Retry/Catch, serta mendukung durasi hingga 1 tahun (jauh di atas 2 jam).'
    },
    wrong: [
      { en: 'MWAA runs managed Airflow environments billed continuously per hour and requires maintaining Python DAGs—more overhead when Airflow is not required.', id: 'MWAA memiliki biaya lingkungan Airflow per jam terus-menerus dan butuh pengelolaan DAG Python, lebih berat bila tidak wajib pakai Airflow.' },
      { en: 'Express Workflows have a strict 5-minute maximum execution duration and cannot run a 2-hour ETL pipeline.', id: 'Express Workflows punya batas durasi maksimum 5 menit sehingga tidak bisa menjalankan pipeline 2 jam.' },
      { en: '', id: '' },
      { en: 'EC2 crontab adds server patching, single-point-of-failure risks, and manual retry/parallel logic.', id: 'Crontab di EC2 menambah beban patching server, rawan single point of failure, dan harus buat logika retry sendiri.' }
    ],
    keywords: [
      ['nightly 2-hour ETL workflow', 'durasi > 5 menit', 'Step Functions Standard Workflows (bukan Express)'],
      ['Glue crawler', 'Redshift Data API', 'Orkestrasi multi-layanan AWS paling minim ops → Step Functions Standard']
    ],
    tip: {
      en: 'Multi-service serverless ETL > 5 min → Step Functions Standard (up to 1 year, exactly-once).',
      id: 'Orkestrasi ETL serverless multi-layanan > 5 menit → Step Functions Standard (hingga 1 tahun).'
    }
  },
  {
    id: 'dea-d1-28',
    domain: 1,
    task: '1.3',
    q: {
      en: 'An enterprise data engineering team is migrating 120 complex Apache Airflow Python DAGs with custom sensors and third-party operators from on-premises servers to AWS. They want minimal code rewrites and fully managed Airflow infrastructure. Which service should they choose?',
      id: 'Tim data engineering enterprise sedang memigrasi 120 DAG Python Apache Airflow kompleks lengkap dengan sensor kustom dan operator pihak ketiga dari server on-premises ke AWS. Mereka ingin penulisan ulang kode seminimal mungkin dan infrastruktur Airflow terkelola penuh. Layanan mana yang harus dipilih?'
    },
    options: [
      { en: 'AWS Glue Workflows', id: 'AWS Glue Workflows' },
      { en: 'Amazon EventBridge Scheduler', id: 'Amazon EventBridge Scheduler' },
      { en: 'AWS Step Functions Express Workflows', id: 'AWS Step Functions Express Workflows' },
      { en: 'Amazon Managed Workflows for Apache Airflow (Amazon MWAA)', id: 'Amazon Managed Workflows for Apache Airflow (Amazon MWAA)' }
    ],
    answer: 3,
    why: {
      en: 'Amazon MWAA runs managed Apache Airflow where teams upload their existing Python DAGs, plugins, and requirements.txt directly to an Amazon S3 bucket without rewriting workflows into another DSL.',
      id: 'Amazon MWAA menjalankan Apache Airflow terkelola di mana tim cukup mengunggah file Python DAG, plugin, dan requirements.txt ke bucket Amazon S3 tanpa menulis ulang workflow ke format lain.'
    },
    wrong: [
      { en: 'Glue Workflows only orchestrate Glue crawlers and Glue jobs and cannot execute Airflow Python DAGs.', id: 'Glue Workflows hanya merangkai Glue crawlers dan jobs serta tidak mendukung Python DAG Airflow.' },
      { en: 'EventBridge Scheduler only triggers targets on schedules and does not manage complex Airflow DAG dependencies or sensors.', id: 'EventBridge Scheduler hanya memicu jadwal tanpa dependensi DAG Airflow.' },
      { en: 'Step Functions uses Amazon States Language (JSON/YAML) rather than Python Airflow DAGs and Express is capped at 5 minutes.', id: 'Step Functions memakai ASL JSON/YAML (harus tulis ulang 120 DAG) dan Express dibatasi 5 menit.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['120 complex Apache Airflow Python DAGs', 'migrasi DAG Airflow eksisting', 'Amazon MWAA'],
      ['minimal code rewrites', 'simpan DAG di S3 tanpa tulis ulang', 'Amazon MWAA']
    ],
    tip: {
      en: 'Existing Apache Airflow Python DAGs → Amazon MWAA (DAGs stored in S3).',
      id: 'DAG Python Apache Airflow yang sudah ada → Amazon MWAA (file DAG ditaruh di S3).'
    }
  },
  {
    id: 'dea-d1-29',
    domain: 1,
    task: '1.3',
    q: {
      en: 'A small analytics team has a pipeline consisting strictly of two AWS Glue Crawlers and three sequential AWS Glue Spark jobs. They want the MOST cost-effective native orchestration without paying extra orchestration fees per state transition or hourly cluster fees. Which service should they use?',
      id: 'Sebuah tim analitik kecil memiliki pipeline yang hanya terdiri dari dua AWS Glue Crawlers dan tiga job AWS Glue Spark berurutan. Mereka menginginkan orkestrasi native yang PALING hemat biaya tanpa membayar biaya tambahan per transisi state maupun biaya cluster per jam. Layanan mana yang harus mereka pakai?'
    },
    options: [
      { en: 'AWS Glue Workflows with Glue Triggers', id: 'AWS Glue Workflows dengan Glue Triggers' },
      { en: 'Amazon MWAA', id: 'Amazon MWAA' },
      { en: 'Amazon EKS running self-hosted Airflow', id: 'Amazon EKS menjalankan Airflow kelola sendiri' },
      { en: 'Amazon EMR cluster running Oozie 24/7', id: 'Cluster Amazon EMR menjalankan Oozie 24/7' }
    ],
    answer: 0,
    why: {
      en: 'AWS Glue Workflows are built directly into AWS Glue at no additional charge beyond the Glue jobs and crawlers themselves, making them ideal and most cost-effective for Glue-only pipelines.',
      id: 'AWS Glue Workflows sudah tersedia langsung di AWS Glue tanpa biaya orkestrasi tambahan di luar biaya job dan crawler Glue itu sendiri, sehingga paling hemat untuk pipeline khusus Glue.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'MWAA charges an hourly fee for the managed Airflow environment even when idle.', id: 'MWAA mengenakan biaya per jam untuk lingkungan Airflow meskipun sedang tidak menjalankan job.' },
      { en: 'Running EKS and self-hosted Airflow incurs control plane/worker costs and heavy operational effort.', id: 'EKS plus Airflow kelola sendiri menambah biaya node dan beban operasional besar.' },
      { en: 'A 24/7 EMR cluster is expensive and unnecessary for orchestrating Glue jobs.', id: 'Cluster EMR 24/7 jauh lebih mahal dan tidak relevan untuk mengorkestrasi Glue.' }
    ],
    keywords: [
      ['strictly of two AWS Glue Crawlers and three sequential AWS Glue Spark jobs', 'pipeline khusus komponen Glue saja', 'AWS Glue Workflows'],
      ['MOST cost-effective native orchestration', 'tanpa biaya orkestrasi ekstra', 'AWS Glue Workflows & Triggers']
    ],
    tip: {
      en: 'Glue-only crawlers & jobs at zero extra orchestration fee → AWS Glue Workflows.',
      id: 'Pipeline khusus Glue crawler & job tanpa biaya orkestrasi ekstra → AWS Glue Workflows.'
    }
  },
  {
    id: 'dea-d1-30',
    domain: 1,
    task: '1.3',
    q: {
      en: 'A serverless ingestion workflow processes 25,000 incoming IoT validation events per second, with each execution finishing in under 3 seconds. The team wants a high-throughput, cost-effective AWS Step Functions workflow type. Which type should they choose?',
      id: 'Sebuah workflow ingest serverless memproses 25.000 event validasi IoT per detik, dengan tiap eksekusi selesai di bawah 3 detik. Tim menginginkan tipe workflow AWS Step Functions ber-throughput tinggi dan hemat biaya. Tipe mana yang harus dipilih?'
    },
    options: [
      { en: 'Step Functions Standard Workflows', id: 'Step Functions Standard Workflows' },
      { en: 'Step Functions Express Workflows', id: 'Step Functions Express Workflows' },
      { en: 'AWS Glue Workflows', id: 'AWS Glue Workflows' },
      { en: 'Amazon MWAA with Celery workers', id: 'Amazon MWAA dengan worker Celery' }
    ],
    answer: 1,
    why: {
      en: 'Step Functions Express Workflows are built for high-rate, short-duration (< 5 minutes) event-processing workloads (over 100,000 starts/sec) and are priced by execution count and duration rather than per state transition, making them far cheaper at 25,000 events/sec.',
      id: 'Step Functions Express Workflows dirancang untuk volume event sangat tinggi dan durasi singkat (< 5 menit) serta dihitung berdasarkan jumlah & durasi eksekusi (bukan per transisi state), sehingga jauh lebih hemat pada 25.000 event/dtk.'
    },
    wrong: [
      { en: 'Standard Workflows have lower start-rate limits and charge per state transition, making 25,000/sec very expensive.', id: 'Standard Workflows punya batas laju start lebih rendah dan tarif per transisi state sehingga sangat mahal di 25.000/dtk.' },
      { en: '', id: '' },
      { en: 'Glue Workflows are designed for batch Glue jobs, not 25,000/sec IoT event orchestrations.', id: 'Glue Workflows hanya untuk batch Glue, bukan 25.000 event IoT per detik.' },
      { en: 'Airflow/MWAA is a batch DAG scheduler and cannot sustain 25,000 workflow starts per second.', id: 'Airflow/MWAA adalah penjadwal batch DAG, bukan orkestrator 25.000 event per detik.' }
    ],
    keywords: [
      ['25,000 incoming IoT validation events per second', 'volume event sangat tinggi', 'Step Functions Express Workflows'],
      ['finishing in under 3 seconds', 'durasi singkat (< 5 menit)', 'Express Workflows (hemat biaya & throughput tinggi)']
    ],
    tip: {
      en: 'High-volume short (<5 min) event workflows → Step Functions Express; long auditable ETL → Standard.',
      id: 'Workflow event volume tinggi & singkat (<5 mnt) → Step Functions Express; ETL lama & audit → Standard.'
    }
  },
  {
    id: 'dea-d1-31',
    domain: 1,
    task: '1.3',
    q: {
      en: 'A global finance pipeline must trigger an ETL Step Functions state machine at 06:00 AM Europe/London time every weekday (automatically adjusting for Daylight Saving Time) as well as one-time ad-hoc runs for month-end audits. Which AWS capability handles this with the LEAST operational overhead?',
      id: 'Sebuah pipeline keuangan global harus memicu state machine ETL Step Functions setiap hari kerja pukul 06.00 waktu Europe/London (otomatis menyesuaikan Daylight Saving Time) serta jadwal satu kali (one-time) untuk audit akhir bulan. Fitur AWS mana yang menangani ini dengan beban operasional PALING minimal?'
    },
    options: [
      { en: 'Amazon S3 Lifecycle expiration rules', id: 'Aturan S3 Lifecycle expiration' },
      { en: 'An EC2 cron daemon updated manually twice a year for DST', id: 'Daemon cron di EC2 yang diubah manual dua kali setahun untuk DST' },
      { en: 'Amazon EventBridge Scheduler', id: 'Amazon EventBridge Scheduler' },
      { en: 'AWS Glue Data Quality rulesets', id: 'AWS Glue Data Quality rulesets' }
    ],
    answer: 2,
    why: {
      en: 'Amazon EventBridge Scheduler natively supports timezone-aware cron expressions with automatic Daylight Saving Time (DST) handling, one-time schedules, and direct invocation of Step Functions, Lambda, Glue, and other AWS targets.',
      id: 'Amazon EventBridge Scheduler secara bawaan mendukung jadwal cron berbasis zona waktu lengkap dengan penyesuaian Daylight Saving Time otomatis, jadwal satu kali (one-time), dan pemicu langsung ke Step Functions/Lambda/Glue.'
    },
    wrong: [
      { en: 'S3 Lifecycle manages storage class transitions and object expiration, not workflow scheduling.', id: 'S3 Lifecycle hanya mengatur perpindahan kelas penyimpanan dan penghapusan objek S3.' },
      { en: 'Manual cron updates on EC2 add server maintenance and risk human error during DST switches.', id: 'Cron manual di EC2 menambah beban operasional dan rawan kesalahan saat pergantian DST.' },
      { en: '', id: '' },
      { en: 'Glue Data Quality checks data rules rather than scheduling Step Functions runs.', id: 'Glue Data Quality hanya memeriksa kualitas data, bukan menjadwalkan Step Functions.' }
    ],
    keywords: [
      ['Europe/London time', 'jadwal peka zona waktu & DST', 'Amazon EventBridge Scheduler'],
      ['one-time ad-hoc runs', 'jadwal satu kali maupun berulang', 'Amazon EventBridge Scheduler']
    ],
    tip: {
      en: 'Timezone-aware, DST-safe, or one-time serverless schedules → Amazon EventBridge Scheduler.',
      id: 'Jadwal serverless peka zona waktu, DST, atau satu kali → Amazon EventBridge Scheduler.'
    }
  },
  {
    id: 'dea-d1-32',
    domain: 1,
    task: '1.3',
    q: {
      en: 'A Step Functions ETL pipeline occasionally fails when an external vendor API returns HTTP 503 throttling errors. If retries still fail, the pipeline must log details and notify the on-call team via Amazon SNS instead of failing silently. What is the BEST way to implement this in Step Functions?',
      id: 'Sebuah pipeline ETL Step Functions kadang gagal saat API vendor eksternal mengembalikan error throttling HTTP 503. Jika retry tetap gagal, pipeline harus mencatat detail dan memberi tahu tim on-call lewat Amazon SNS agar tidak gagal diam-diam. Apa cara TERBAIK menerapkannya di Step Functions?'
    },
    options: [
      { en: 'Hardcode a while(true) sleep loop inside an AWS Lambda function until the API succeeds.', id: 'Tulis loop while(true) sleep di dalam fungsi AWS Lambda sampai API berhasil.' },
      { en: 'Ignore HTTP 503 errors and rerun the entire daily pipeline manually the next morning.', id: 'Abaikan error HTTP 503 dan jalankan ulang seluruh pipeline harian secara manual keesokan paginya.' },
      { en: 'Replace Step Functions with Amazon S3 Event Notifications.', id: 'Ganti Step Functions dengan Amazon S3 Event Notifications.' },
      { en: 'Configure a Retry block with exponential backoff and jitter on the task state, paired with a Catch block that transitions to an Amazon SNS publish state.', id: 'Konfigurasikan blok Retry dengan exponential backoff dan jitter pada task state, dipadukan dengan blok Catch yang mengarah ke state publikasi Amazon SNS.' }
    ],
    answer: 3,
    why: {
      en: 'Step Functions natively handles transient failures with declarative Retry blocks (IntervalSeconds, MaxAttempts, BackoffRate, JitterStrategy) and routes unrecoverable errors via Catch blocks to an SNS alert state.',
      id: 'Step Functions menangani error sementara secara native lewat blok Retry (dengan backoff & jitter) serta meneruskan error yang tetap gagal lewat blok Catch ke state notifikasi Amazon SNS.'
    },
    wrong: [
      { en: 'Sleeping inside Lambda wastes billable compute time and risks hitting the 15-minute Lambda timeout.', id: 'Menunggu dengan sleep di dalam Lambda memboroskan biaya eksekusi dan rawan terkena timeout 15 menit.' },
      { en: 'Manual reruns violate fault-tolerance and alerting requirements.', id: 'Menjalankan ulang manual melanggar syarat fault tolerance dan notifikasi otomatis.' },
      { en: 'S3 Event Notifications do not manage API retries or fallback orchestration branches.', id: 'S3 Event Notifications tidak mengatur retry API maupun percabangan error.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['HTTP 503 throttling errors', 'error sementara yang bisa dicoba ulang', 'Step Functions Retry (exponential backoff + jitter)'],
      ['notify the on-call team via Amazon SNS', 'penanganan fallback saat retry habis', 'Step Functions Catch → Amazon SNS']
    ],
    tip: {
      en: 'Resilient Step Functions error handling → declarative Retry (backoff/jitter) + Catch → SNS alert.',
      id: 'Penanganan error tangguh di Step Functions → Retry (backoff/jitter) + Catch → SNS.'
    }
  },
  {
    id: 'dea-d1-33',
    domain: 1,
    task: '1.3',
    q: {
      en: 'When a nightly AWS Glue ETL job fails, two separate teams must react independently: the operations team needs an immediate email alert, and an automated remediation Lambda function needs to queue failed job metadata for reprocessing. Which notification pattern fits BEST?',
      id: 'Saat job nightly AWS Glue ETL gagal, dua tim berbeda harus bereaksi secara independen: tim operasional perlu email alert instan, dan fungsi Lambda remediasi otomatis perlu mengantrekan metadata job gagal untuk diproses ulang. Pola notifikasi mana yang PALING pas?'
    },
    options: [
      { en: 'Create an Amazon EventBridge rule matching Glue Job State Change (FAILED) that targets an Amazon SNS topic fanning out to both an email subscription and an Amazon SQS queue consumed by the remediation Lambda.', id: 'Buat aturan Amazon EventBridge untuk Glue Job State Change (FAILED) yang mengirim ke topik Amazon SNS lalu fan-out ke langganan email dan antrean Amazon SQS yang dibaca Lambda remediasi.' },
      { en: 'Send the failure event only to an Amazon SQS queue and have engineers manually poll SQS messages for alerts.', id: 'Kirim event kegagalan hanya ke antrean Amazon SQS dan minta engineer mem-polling SQS secara manual.' },
      { en: 'Store failure logs in Amazon S3 Glacier Flexible Retrieval and email them once a week.', id: 'Simpan log kegagalan di Amazon S3 Glacier Flexible Retrieval lalu kirim lewat email seminggu sekali.' },
      { en: 'Configure Amazon Macie to monitor Glue job failures and send alerts.', id: 'Konfigurasikan Amazon Macie untuk memantau kegagalan job Glue dan mengirim alert.' }
    ],
    answer: 0,
    why: {
      en: 'EventBridge natively captures Glue job failure events, and SNS fan-out to email + SQS cleanly decouples human alerting from durable automated remediation.',
      id: 'EventBridge menangkap event kegagalan job Glue secara native, lalu SNS fan-out ke email dan SQS memisahkan alert manusia dari antrean remediasi otomatis secara rapi.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'SQS is a pull-based queue for decoupled workers, not a push email alerting service for humans.', id: 'SQS adalah antrean pull untuk worker, bukan layanan push email alert ke manusia.' },
      { en: 'Glacier archival delays alerting by days and misses immediate operational response.', id: 'Arsip Glacier menunda notifikasi dan tidak memenuhi syarat alert instan.' },
      { en: 'Amazon Macie discovers PII in S3 objects; it does not monitor Glue job execution states.', id: 'Amazon Macie mendeteksi PII di S3, bukan memantau status kegagalan job Glue.' }
    ],
    keywords: [
      ['Glue ETL job fails', 'event perubahan status job', 'EventBridge rule (Glue Job State Change)'],
      ['two separate teams must react independently', 'distribusi 1 event ke banyak tujuan', 'SNS fan-out (email + SQS queue)']
    ],
    tip: {
      en: 'Pipeline failure alert + automated decoupled retry → EventBridge → SNS fan-out (Email + SQS).',
      id: 'Alert gagal pipeline + remediasi otomatis terpisah → EventBridge → SNS fan-out (Email + SQS).'
    }
  },
  {
    id: 'dea-d1-34',
    domain: 1,
    task: '1.3',
    q: {
      en: 'A daily ETL pipeline writes aggregated order metrics to an Amazon S3 Parquet partition dt=2026-05-01/. If the pipeline fails halfway and is retried automatically, duplicate records appear in the partition. What design principle should the data engineer apply to make retries safe?',
      id: 'Sebuah pipeline ETL harian menulis metrik pesanan teragregasi ke partisi Parquet Amazon S3 dt=2026-05-01/. Jika pipeline gagal di tengah jalan lalu dicoba ulang otomatis, baris duplikat muncul di partisi tersebut. Prinsip desain mana yang harus diterapkan data engineer agar retry selalu aman?'
    },
    options: [
      { en: 'Disable all retries in the orchestrator so a failed job never runs twice.', id: 'Matikan semua retry di orkestrator agar job yang gagal tidak pernah jalan dua kali.' },
      { en: 'Make the pipeline idempotent by staging output and atomically overwriting the target partition (or using Apache Iceberg MERGE/INSERT OVERWRITE) so reruns always yield the exact same result.', id: 'Buat pipeline bersifat idempotent dengan menulis ke staging lalu menimpa partisi target secara atomik (atau memakai Apache Iceberg MERGE/INSERT OVERWRITE) sehingga rerun selalu menghasilkan data yang sama persis.' },
      { en: 'Append a random UUID prefix to every retry folder so Athena reads both partial and retried outputs.', id: 'Tambahkan prefix UUID acak ke tiap folder retry agar Athena membaca hasil parsial dan hasil retry bersamaan.' },
      { en: 'Increase S3 Replication concurrency across Regions.', id: 'Naikkan konkurensi S3 Replication lintas Region.' }
    ],
    answer: 1,
    why: {
      en: 'Idempotency guarantees that running the same ETL step once or multiple times produces identical output without duplicates—achieved via partition overwrite, staging-and-swap, or transactional Apache Iceberg MERGE/overwrite.',
      id: 'Idempotency memastikan menjalankan langkah ETL sekali atau berkali-kali selalu menghasilkan output identik tanpa duplikat—dilakukan lewat overwrite partisi, staging-and-swap, atau transaksi MERGE/overwrite Apache Iceberg.'
    },
    wrong: [
      { en: 'Disabling retries harms pipeline resiliency and forces constant manual recovery.', id: 'Mematikan retry menurunkan ketahanan pipeline dan memaksa pemulihan manual terus-menerus.' },
      { en: '', id: '' },
      { en: 'Reading both partial and retried folders in Athena guarantees duplicated metrics.', id: 'Membaca folder parsial sekaligus hasil retry di Athena justru melanggengkan duplikasi.' },
      { en: 'S3 Replication copies objects across buckets/Regions and does not prevent ETL duplicate rows.', id: 'S3 Replication hanya menyalin objek antar bucket/Region, bukan mencegah duplikasi baris ETL.' }
    ],
    keywords: [
      ['retried automatically, duplicate records appear', 'retry memicu data ganda', 'Desain Idempotent'],
      ['make retries safe', 'hasil sama persis walau diulang', 'Dynamic partition overwrite / Iceberg MERGE']
    ],
    tip: {
      en: 'Safe ETL retries without duplicates → Idempotent writes (partition overwrite or Iceberg MERGE).',
      id: 'Retry ETL aman tanpa duplikat → penulisan Idempotent (overwrite partisi atau Iceberg MERGE).'
    }
  },
  {
    id: 'dea-d1-35',
    domain: 1,
    task: '1.3',
    q: {
      en: 'An order enrichment pipeline experiences sudden 10x traffic spikes during flash sales, overwhelming a downstream legacy REST API that can only accept 50 requests per second. How should the data engineer decouple the pipeline so no records are dropped while smoothing out spikes?',
      id: 'Sebuah pipeline pengayaan data pesanan mengalami lonjakan trafik mendadak 10x saat flash sale, membuat REST API legacy di hilir kewalahan karena hanya sanggup menerima 50 request per detik. Bagaimana data engineer melakukan decoupling pipeline agar tidak ada record hilang sambil meredam lonjakan?'
    },
    options: [
      { en: 'Send all requests synchronously from API Gateway straight to the legacy REST API.', id: 'Kirim semua request secara sinkron dari API Gateway langsung ke REST API legacy.' },
      { en: 'Drop excess records with an AWS WAF rule during flash sales.', id: 'Buang kelebihan record memakai aturan AWS WAF saat flash sale.' },
      { en: 'Buffer incoming events in an Amazon SQS queue (with a Dead-Letter Queue) and consume them with a Lambda function configured with Reserved Concurrency to cap downstream API rate.', id: 'Tampung event masuk di antrean Amazon SQS (dengan Dead-Letter Queue) lalu konsumsi memakai fungsi Lambda yang diberi Reserved Concurrency untuk membatasi laju panggilan ke API hilir.' },
      { en: 'Enable Lambda Provisioned Concurrency to 1,000 so Lambda calls the legacy API faster.', id: 'Aktifkan Lambda Provisioned Concurrency ke 1.000 agar Lambda memanggil API legacy lebih cepat.' }
    ],
    answer: 2,
    why: {
      en: 'SQS buffers traffic spikes durably without losing records, a DLQ captures persistent failures, and Lambda Reserved Concurrency caps maximum concurrent executions so the downstream legacy API is protected from overload.',
      id: 'SQS menampung lonjakan trafik secara persisten tanpa kehilangan record, DLQ menangkap kegagalan berulang, dan Lambda Reserved Concurrency membatasi eksekusi paralel maksimum agar API legacy hilir tidak tumbang.'
    },
    wrong: [
      { en: 'Synchronous direct calls will overwhelm the legacy API and drop or fail flash-sale orders.', id: 'Panggilan sinkron langsung akan menumbangkan API legacy dan menggagalkan pesanan.' },
      { en: 'Dropping legitimate order events violates the requirement that no records be dropped.', id: 'Membuang event pesanan yang sah melanggar syarat tidak boleh ada record yang hilang.' },
      { en: '', id: '' },
      { en: 'High Provisioned Concurrency eliminates cold starts and accelerates calls, which worsens downstream overload.', id: 'Provisioned Concurrency tinggi justru mempercepat serangan request ke API legacy yang sudah kewalahan.' }
    ],
    keywords: [
      ['10x traffic spikes', 'butuh buffer decoupling', 'Amazon SQS (+ DLQ)'],
      ['can only accept 50 requests per second', 'batasi konkurensi downstream', 'Lambda Reserved Concurrency']
    ],
    tip: {
      en: 'Absorb spikes + protect slow downstream API/DB → SQS buffer (+ DLQ) + Lambda Reserved Concurrency.',
      id: 'Redam lonjakan + lindungi API/DB hilir lambat → SQS (+ DLQ) + Lambda Reserved Concurrency.'
    }
  },
  {
    id: 'dea-d1-36',
    domain: 1,
    task: '1.3',
    q: {
      en: 'A data platform uses Amazon EventBridge to connect multiple microservices to a data lake. An engineering team wants to ingest third-party Zendesk and Datadog SaaS events directly into their serverless pipeline and route them based on JSON payload attributes without building webhook servers. What should they configure?',
      id: 'Sebuah platform data memakai Amazon EventBridge untuk menghubungkan berbagai microservice ke data lake. Tim engineering ingin menarik event SaaS pihak ketiga dari Zendesk dan Datadog langsung ke pipeline serverless dan merutekannya berdasarkan atribut payload JSON tanpa membangun server webhook. Apa yang harus dikonfigurasi?'
    },
    options: [
      { en: 'An Amazon SQS Standard queue with custom EC2 webhook listeners', id: 'Antrean Amazon SQS Standard dengan listener webhook EC2 kustom' },
      { en: 'AWS Glue Crawlers polling Zendesk APIs every minute', id: 'AWS Glue Crawlers mem-polling API Zendesk tiap menit' },
      { en: 'Amazon Kinesis Data Streams with a custom Java connector on ECS', id: 'Amazon Kinesis Data Streams dengan konektor Java kustom di ECS' },
      { en: 'An Amazon EventBridge partner event bus integrated with Zendesk/Datadog plus EventBridge content-based filtering rules targeting Firehose, Lambda, or Step Functions.', id: 'Partner event bus Amazon EventBridge yang terhubung ke Zendesk/Datadog ditambah aturan filter berbasis konten EventBridge yang menargetkan Firehose, Lambda, atau Step Functions.' }
    ],
    answer: 3,
    why: {
      en: 'Amazon EventBridge natively supports SaaS partner event buses (including Zendesk and Datadog) and content-based JSON pattern filtering to route events directly to AWS data targets with zero webhook servers.',
      id: 'Amazon EventBridge mendukung partner event bus SaaS secara bawaan (seperti Zendesk dan Datadog) serta filter pola JSON berbasis isi untuk merutekan event langsung ke target AWS tanpa server webhook.'
    },
    wrong: [
      { en: 'Building webhook listeners on EC2 adds server management that EventBridge partner buses eliminate.', id: 'Membangun server webhook di EC2 menambah beban operasional yang sudah dihilangkan EventBridge.' },
      { en: 'Glue Crawlers discover schemas in data stores; they do not ingest real-time SaaS webhooks.', id: 'Glue Crawlers hanya mendeteksi skema data store, bukan menarik event webhook SaaS.' },
      { en: 'Running custom Java connectors on ECS adds container maintenance instead of serverless SaaS integration.', id: 'Menjalankan konektor Java kustom di ECS menambah pemeliharaan container.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['third-party Zendesk and Datadog SaaS events', 'event native dari mitra SaaS', 'Amazon EventBridge partner event bus'],
      ['route them based on JSON payload attributes', 'filter konten JSON serverless', 'EventBridge rules']
    ],
    tip: {
      en: 'Ingest & route SaaS partner events by JSON content without webhook servers → Amazon EventBridge.',
      id: 'Tarik & rutekan event SaaS berdasarkan isi JSON tanpa server webhook → Amazon EventBridge.'
    }
  },
  {
    id: 'dea-d1-37',
    domain: 1,
    task: '1.4',
    q: {
      en: 'An AWS Glue PySpark job reads a 5 TB S3 Parquet table partitioned by year, month, and day, but only needs yesterday’s partition. Currently the job reads all 5 TB into a DataFrame and applies .filter() afterwards, causing slow runtimes and high costs. How should the data engineer optimize the code?',
      id: 'Sebuah job AWS Glue PySpark membaca tabel Parquet S3 sebesar 5 TB yang dipartisi berdasarkan year, month, dan day, padahal hanya butuh partisi kemarin. Saat ini job membaca seluruh 5 TB ke DataFrame lalu baru memakai .filter(), sehingga berjalan lambat dan mahal. Bagaimana data engineer harus mengoptimalkan kodenya?'
    },
    options: [
      { en: 'Apply a pushdown predicate (push_down_predicate) when creating the DynamicFrame from the Glue Data Catalog so Glue prunes unneeded S3 partitions before reading files.', id: 'Terapkan pushdown predicate (push_down_predicate) saat membuat DynamicFrame dari Glue Data Catalog agar Glue memangkas partisi S3 tak perlu sebelum membaca file.' },
      { en: 'Call .collect() on the 5 TB DataFrame in the Spark driver before filtering in Python.', id: 'Panggil .collect() pada DataFrame 5 TB di driver Spark sebelum memfilter di Python.' },
      { en: 'Write a custom Python UDF to evaluate the date filter row by row.', id: 'Tulis Python UDF kustom untuk mengevaluasi filter tanggal baris demi baris.' },
      { en: 'Convert the Parquet files back into uncompressed CSV before running Glue.', id: 'Ubah kembali file Parquet menjadi CSV tanpa kompresi sebelum menjalankan Glue.' }
    ],
    answer: 0,
    why: {
      en: 'Glue push_down_predicate filters on partition keys at catalog/listing time, avoiding reading irrelevant S3 partitions altogether and dramatically cutting I/O, runtime, and DPU cost.',
      id: 'push_down_predicate di Glue menyaring kunci partisi sejak tahap katalog/daftar file sehingga partisi S3 yang tidak relevan tidak pernah dibaca, memangkas I/O, waktu eksekusi, dan biaya DPU secara besar.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'Calling .collect() pulls all 5 TB onto the single driver node, immediately crashing with OutOfMemory.', id: 'Memanggil .collect() menarik seluruh 5 TB ke satu node driver yang pasti langsung crash OOM.' },
      { en: 'Python UDFs serialize data between JVM and Python row by row, making jobs much slower and still reading all 5 TB.', id: 'Python UDF jauh lebih lambat karena serialisasi JVM↔Python dan tetap membaca seluruh 5 TB.' },
      { en: 'Uncompressed CSV is far larger and slower to scan than Parquet.', id: 'CSV tanpa kompresi jauh lebih besar dan lambat dipindai dibanding Parquet.' }
    ],
    keywords: [
      ['only needs yesterday’s partition', 'saring partisi sejak awal baca', 'AWS Glue push_down_predicate'],
      ['reads all 5 TB', 'hindari baca partisi tak perlu', 'Partition pruning via push_down_predicate']
    ],
    tip: {
      en: 'Filter S3 partitions before reading in AWS Glue → push_down_predicate.',
      id: 'Filter partisi S3 sebelum dibaca di AWS Glue → push_down_predicate.'
    }
  },
  {
    id: 'dea-d1-38',
    domain: 1,
    task: '1.4',
    q: {
      en: 'An Apache Spark job on Amazon EMR joins a 1.5 TB sales fact table with a 25 MB country lookup table. The Spark UI shows massive network shuffle and slow sort-merge join stages. What code optimization will speed up this join MOST effectively?',
      id: 'Sebuah job Apache Spark di Amazon EMR menggabungkan (join) tabel fakta penjualan sebesar 1,5 TB dengan tabel referensi negara berukuran 25 MB. Spark UI menunjukkan network shuffle besar dan tahap sort-merge join yang lambat. Optimasi kode mana yang mempercepat join ini PALING efektif?'
    },
    options: [
      { en: 'Repartition both tables into 1 single partition using coalesce(1) before joining.', id: 'Repartisi kedua tabel menjadi 1 partisi tunggal memakai coalesce(1) sebelum join.' },
      { en: 'Use a broadcast join (broadcast(lookup_df)) so the small 25 MB table is sent to every executor, eliminating the shuffle of the 1.5 TB fact table.', id: 'Gunakan broadcast join (broadcast(lookup_df)) agar tabel kecil 25 MB dikirim ke tiap executor sehingga meniadakan shuffle pada tabel fakta 1,5 TB.' },
      { en: 'Convert the Spark join into nested Python for-loops on the driver node.', id: 'Ubah join Spark menjadi loop for Python bersarang di node driver.' },
      { en: 'Disable Spark Catalyst optimizer and write the intermediate tables as CSV.', id: 'Matikan optimizer Spark Catalyst dan tulis tabel antara sebagai CSV.' }
    ],
    answer: 1,
    why: {
      en: 'A broadcast hash join replicates the tiny 25 MB dimension table to every executor in memory so the huge 1.5 TB fact table can be joined locally with zero expensive network shuffle.',
      id: 'Broadcast hash join menyalin tabel dimensi kecil 25 MB ke memori tiap executor sehingga tabel fakta raksasa 1,5 TB bisa di-join secara lokal tanpa network shuffle yang mahal.'
    },
    wrong: [
      { en: 'coalesce(1) forces 1.5 TB onto a single executor, destroying parallelism and causing OOM.', id: 'coalesce(1) memaksa 1,5 TB ke satu executor saja sehingga paralelisme hilang dan memicu OOM.' },
      { en: '', id: '' },
      { en: 'Python driver loops cannot hold 1.5 TB and defeat distributed Spark processing.', id: 'Loop Python di driver tidak sanggup menampung 1,5 TB dan membatalkan komputasi terdistribusi.' },
      { en: 'Disabling Catalyst optimization and staging CSV slows execution dramatically.', id: 'Mematikan Catalyst dan memakai CSV justru memperlambat eksekusi secara drastis.' }
    ],
    keywords: [
      ['1.5 TB sales fact table with a 25 MB country lookup table', 'join tabel besar + tabel referensi kecil', 'Spark Broadcast Join'],
      ['massive network shuffle', 'hilangkan shuffle jaringan saat join', 'broadcast(small_df)']
    ],
    tip: {
      en: 'Large table joined with tiny lookup table in Spark → Broadcast Join (eliminates shuffle).',
      id: 'Join tabel besar dengan tabel lookup kecil di Spark → Broadcast Join (hapus shuffle).'
    }
  },
  {
    id: 'dea-d1-39',
    domain: 1,
    task: '1.4',
    q: {
      en: 'A serverless data validation pipeline uses AWS Lambda to inspect incoming genomic data archives that extract to 25 GB on disk and must also share reference files across concurrent Lambda invocations. Because Lambda /tmp storage is capped at 10 GB, how should the data engineer meet this requirement?',
      id: 'Sebuah pipeline validasi data serverless memakai AWS Lambda untuk memeriksa arsip data genomik yang saat diekstrak berukuran 25 GB di disk dan juga harus berbagi file referensi lintas invokasi Lambda bersamaan. Karena /tmp Lambda dibatasi maksimal 10 GB, bagaimana data engineer memenuhi syarat ini?'
    },
    options: [
      { en: 'Increase Lambda memory to 10,240 MB, which automatically expands /tmp to 50 GB.', id: 'Naikkan memori Lambda ke 10.240 MB agar ruang /tmp otomatis meluas ke 50 GB.' },
      { en: 'Attach an Amazon EBS gp3 volume directly to the Lambda function.', id: 'Pasang volume Amazon EBS gp3 langsung ke fungsi Lambda.' },
      { en: 'Mount an Amazon EFS file system to the VPC-connected Lambda function via an EFS Access Point.', id: 'Mount sistem file Amazon EFS ke fungsi Lambda yang terhubung VPC melalui EFS Access Point.' },
      { en: 'Store the 25 GB extracted archive inside a Lambda environment variable.', id: 'Simpan arsip hasil ekstrak 25 GB di dalam environment variable Lambda.' }
    ],
    answer: 2,
    why: {
      en: 'Lambda ephemeral /tmp storage maxes out at 10 GB and is not shared across invocations. Mounting Amazon EFS provides elastic, persistent, shared POSIX storage well beyond 10 GB across concurrent Lambda invocations.',
      id: 'Penyimpanan sementara /tmp Lambda maksimal 10 GB dan tidak dibagi antar invokasi. Me-mount Amazon EFS menyediakan storage POSIX elastis, persisten, dan bersama jauh melampaui 10 GB lintas invokasi Lambda.'
    },
    wrong: [
      { en: 'Lambda /tmp has a hard limit of 10 GB regardless of memory allocation.', id: 'Batas keras /tmp Lambda tetap 10 GB berapa pun alokasi memorinya.' },
      { en: 'Amazon EBS volumes cannot be attached directly to AWS Lambda functions.', id: 'Volume Amazon EBS tidak dapat dipasang langsung ke fungsi AWS Lambda.' },
      { en: '', id: '' },
      { en: 'Lambda environment variables are limited to 4 KB total, not gigabytes of files.', id: 'Environment variable Lambda dibatasi total 4 KB, bukan gigabyte.' }
    ],
    keywords: [
      ['extract to 25 GB on disk', 'melebihi batas /tmp 10 GB Lambda', 'Mount Amazon EFS ke Lambda'],
      ['share reference files across concurrent Lambda invocations', 'penyimpanan persisten & bersama lintas invokasi', 'Amazon EFS (+ Access Point)']
    ],
    tip: {
      en: 'Lambda storage > 10 GB /tmp OR shared persistent files across invocations → mount Amazon EFS.',
      id: 'Storage Lambda > 10 GB /tmp ATAU file bersama persisten lintas invokasi → mount Amazon EFS.'
    }
  },
  {
    id: 'dea-d1-40',
    domain: 1,
    task: '1.4',
    q: {
      en: 'A real-time fraud scoring API backed by AWS Lambda exhibits 2-second latency spikes on the first requests after quiet periods due to Python library initialization. The business requires consistent sub-100 ms response times at all times. What should the data engineer configure?',
      id: 'Sebuah API penilaian fraud real-time yang didukung AWS Lambda mengalami lonjakan latensi 2 detik pada request pertama setelah periode sepi akibat inisialisasi library Python. Bisnis mensyaratkan waktu respons konsisten di bawah 100 ms setiap saat. Apa yang harus dikonfigurasi data engineer?'
    },
    options: [
      { en: 'Configure Lambda Reserved Concurrency to 10.', id: 'Konfigurasikan Lambda Reserved Concurrency ke 10.' },
      { en: 'Decrease Lambda memory to 128 MB to make containers start faster.', id: 'Turunkan memori Lambda ke 128 MB agar container menyala lebih cepat.' },
      { en: 'Move the Python library imports inside the Lambda handler function so they reload per request.', id: 'Pindahkan impor library Python ke dalam fungsi handler Lambda agar dimuat ulang tiap request.' },
      { en: 'Enable Lambda Provisioned Concurrency (and keep SDK/library initialization outside the handler) to maintain pre-warmed execution environments.', id: 'Aktifkan Lambda Provisioned Concurrency (serta taruh inisialisasi SDK/library di luar handler) agar lingkungan eksekusi tetap hangat (pre-warmed).' }
    ],
    answer: 3,
    why: {
      en: 'Provisioned Concurrency keeps a set number of Lambda execution environments pre-initialized and warm, eliminating cold-start latency spikes. Initializing libraries and DB/SDK clients outside the handler ensures warm invocations reuse them.',
      id: 'Provisioned Concurrency menjaga sejumlah lingkungan eksekusi Lambda tetap siap dan hangat sehingga menghilangkan lonjakan latensi cold start. Inisialisasi library/klien SDK di luar handler membuat invokasi hangat langsung memakainya ulang.'
    },
    wrong: [
      { en: 'Reserved Concurrency caps and reserves maximum concurrency, but it does not pre-warm environments or eliminate cold starts.', id: 'Reserved Concurrency hanya membatasi/menjamin kapasitas maksimum, tidak menghilangkan cold start.' },
      { en: 'Lowering memory reduces CPU allocation proportionally, making initialization and execution slower.', id: 'Menurunkan memori ikut menurunkan CPU secara proporsional sehingga inisialisasi makin lambat.' },
      { en: 'Moving imports inside the handler forces re-initialization on every single request, increasing latency.', id: 'Menaruh impor di dalam handler memaksa pemuatan ulang di setiap request dan menaikkan latensi.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['first requests after quiet periods', 'latensi cold start Lambda', 'Lambda Provisioned Concurrency'],
      ['consistent sub-100 ms response times', 'lingkungan eksekusi pre-warmed', 'Provisioned Concurrency + init di luar handler']
    ],
    tip: {
      en: 'Eliminate Lambda cold starts → Provisioned Concurrency. Cap max concurrency → Reserved Concurrency.',
      id: 'Hilangkan cold start Lambda → Provisioned Concurrency. Batasi maks paralel → Reserved Concurrency.'
    }
  },
  {
    id: 'dea-d1-41',
    domain: 1,
    task: '1.4',
    q: {
      en: 'A CPU-intensive AWS Lambda data-parsing function runs with 512 MB of memory and takes 12 seconds per invocation. Profiling shows memory usage stays below 300 MB, while CPU is pegged at 100%. How can the data engineer reduce execution duration with the LEAST code change?',
      id: 'Sebuah fungsi AWS Lambda pemroses data yang intensif CPU berjalan dengan memori 512 MB dan butuh 12 detik per invokasi. Profiling menunjukkan pemakaian memori di bawah 300 MB, tetapi CPU mentok 100%. Bagaimana data engineer mengurangi durasi eksekusi dengan perubahan kode PALING sedikit?'
    },
    options: [
      { en: 'Increase the Lambda memory setting (up to 10,240 MB) because AWS Lambda allocates vCPU power proportionally with memory.', id: 'Naikkan pengaturan memori Lambda (hingga 10.240 MB) karena AWS Lambda mengalokasikan tenaga vCPU secara proporsional dengan memori.' },
      { en: 'Reduce the memory setting to 384 MB to match actual memory consumption.', id: 'Turunkan pengaturan memori ke 384 MB agar pas dengan pemakaian memori nyata.' },
      { en: 'Increase /tmp ephemeral storage to 10 GB to boost CPU clock speed.', id: 'Naikkan penyimpanan sementara /tmp ke 10 GB untuk mendongkrak kecepatan CPU.' },
      { en: 'Set Reserved Concurrency to 100 so one invocation uses 100 CPUs.', id: 'Atur Reserved Concurrency ke 100 agar satu invokasi memakai 100 CPU.' }
    ],
    answer: 0,
    why: {
      en: 'In AWS Lambda, CPU power and network bandwidth scale linearly with configured memory (at 1,769 MB a function gets 1 full vCPU, scaling up to 6 vCPUs at 10,240 MB). Raising memory speeds up CPU-bound jobs and can even be cost-neutral.',
      id: 'Di AWS Lambda, tenaga CPU dan bandwidth jaringan naik proporsional seiring pengaturan memori (hingga 10.240 MB). Menaikkan memori langsung mempercepat fungsi yang berat di CPU.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'Lowering memory gives even less CPU, making a CPU-bound function run much slower.', id: 'Menurunkan memori ikut mengurangi jatah CPU sehingga fungsi berjalan makin lambat.' },
      { en: '/tmp storage size does not affect CPU allocation.', id: 'Ukuran /tmp tidak berpengaruh pada kapasitas CPU.' },
      { en: 'Reserved Concurrency controls how many invocations run in parallel, not how many vCPUs a single invocation receives.', id: 'Reserved Concurrency mengatur jumlah invokasi bersamaan, bukan jumlah vCPU per invokasi.' }
    ],
    keywords: [
      ['CPU is pegged at 100%', 'fungsi Lambda bottleneck di CPU', 'Naikkan Lambda memory (CPU ikut naik proporsional)'],
      ['LEAST code change', 'cukup ubah konfigurasi memori', 'Lambda memory (maks 10.240 MB)']
    ],
    tip: {
      en: 'CPU-bound AWS Lambda → increase memory (vCPU scales proportionally up to 10,240 MB).',
      id: 'AWS Lambda berat di CPU → naikkan memory (vCPU ikut naik proporsional hingga 10.240 MB).'
    }
  },
  {
    id: 'dea-d1-42',
    domain: 1,
    task: '1.4',
    q: {
      en: 'A data engineering team wants to package, test locally, and deploy a serverless data pipeline composed of AWS Lambda functions, AWS Step Functions state machines, Amazon EventBridge rules, and Amazon DynamoDB tables across dev, staging, and prod accounts using concise serverless templates. Which tool is purpose-built for this?',
      id: 'Tim data engineering ingin mengemas, menguji secara lokal, dan men-deploy pipeline data serverless berisi fungsi AWS Lambda, state machine AWS Step Functions, aturan Amazon EventBridge, dan tabel Amazon DynamoDB lintas akun dev, staging, dan prod memakai template serverless yang ringkas. Alat mana yang dirancang khusus untuk ini?'
    },
    options: [
      { en: 'AWS Application Migration Service (MGN)', id: 'AWS Application Migration Service (MGN)' },
      { en: 'AWS Serverless Application Model (AWS SAM)', id: 'AWS Serverless Application Model (AWS SAM)' },
      { en: 'AWS Schema Conversion Tool (AWS SCT)', id: 'AWS Schema Conversion Tool (AWS SCT)' },
      { en: 'AWS Glue DataBrew', id: 'AWS Glue DataBrew' }
    ],
    answer: 1,
    why: {
      en: 'AWS SAM is an open-source framework extending CloudFormation specifically for packaging, locally testing (sam local), and deploying serverless applications including Lambda, Step Functions, EventBridge, and DynamoDB.',
      id: 'AWS SAM adalah framework perluasan CloudFormation yang dirancang khusus untuk mengemas, menguji lokal (sam local), dan men-deploy aplikasi serverless seperti Lambda, Step Functions, EventBridge, dan DynamoDB.'
    },
    wrong: [
      { en: 'MGN performs lift-and-shift migration of physical/virtual servers to EC2.', id: 'MGN dipakai untuk migrasi lift-and-shift server ke EC2.' },
      { en: '', id: '' },
      { en: 'AWS SCT converts database schemas across engines rather than deploying serverless pipelines.', id: 'AWS SCT mengonversi skema database antar engine, bukan men-deploy pipeline serverless.' },
      { en: 'Glue DataBrew is a visual data preparation tool, not an IaC deployment framework.', id: 'Glue DataBrew adalah alat persiapan data visual, bukan framework deployment IaC.' }
    ],
    keywords: [
      ['package, test locally, and deploy a serverless data pipeline', 'kemas & deploy Lambda/Step Functions/DynamoDB', 'AWS SAM'],
      ['concise serverless templates', 'ekstensi CloudFormation khusus serverless', 'AWS SAM']
    ],
    tip: {
      en: 'Package, test locally & deploy serverless Lambda/Step Functions/DynamoDB pipelines → AWS SAM.',
      id: 'Kemas, uji lokal & deploy pipeline serverless (Lambda/Step Functions/DynamoDB) → AWS SAM.'
    }
  },
  {
    id: 'dea-d1-43',
    domain: 1,
    task: '1.4',
    q: {
      en: 'An organization wants to provision identical Amazon S3 buckets, AWS Glue jobs, IAM roles, and Amazon Redshift Serverless namespaces across dev, test, and prod environments using Python code with reusable constructs and type checking instead of writing raw JSON/YAML. Which AWS IaC tool fits BEST?',
      id: 'Sebuah organisasi ingin membangun bucket Amazon S3, job AWS Glue, IAM role, dan namespace Amazon Redshift Serverless yang identik di environment dev, test, dan prod memakai kode Python dengan konstruksi reusable dan pengecekan tipe tanpa menulis JSON/YAML mentah. Alat IaC AWS mana yang PALING cocok?'
    },
    options: [
      { en: 'AWS Config', id: 'AWS Config' },
      { en: 'AWS Systems Manager Parameter Store', id: 'AWS Systems Manager Parameter Store' },
      { en: 'AWS Cloud Development Kit (AWS CDK)', id: 'AWS Cloud Development Kit (AWS CDK)' },
      { en: 'Amazon CloudWatch Synthetics', id: 'Amazon CloudWatch Synthetics' }
    ],
    answer: 2,
    why: {
      en: 'AWS CDK lets engineers define repeatable cloud infrastructure in familiar programming languages like Python, TypeScript, or Java using reusable constructs that synthesize into AWS CloudFormation templates.',
      id: 'AWS CDK memungkinkan engineer mendefinisikan infrastruktur cloud repeatable memakai bahasa pemrograman seperti Python, TypeScript, atau Java dengan konstruksi reusable yang dikompilasi ke template AWS CloudFormation.'
    },
    wrong: [
      { en: 'AWS Config tracks resource configuration history and compliance; it does not provision IaC stacks.', id: 'AWS Config melacak riwayat konfigurasi & kepatuhan, bukan alat provisioning IaC.' },
      { en: 'Parameter Store stores configuration strings and secrets, not infrastructure stacks.', id: 'Parameter Store menyimpan parameter konfigurasi/secret, bukan men-deploy stack infrastruktur.' },
      { en: '', id: '' },
      { en: 'CloudWatch Synthetics runs endpoint canaries for monitoring rather than IaC provisioning.', id: 'CloudWatch Synthetics menjalankan uji endpoint untuk monitoring, bukan provisioning IaC.' }
    ],
    keywords: [
      ['using Python code with reusable constructs', 'IaC memakai bahasa pemrograman (Python/TS)', 'AWS CDK'],
      ['instead of writing raw JSON/YAML', 'sintesis ke CloudFormation dari kode', 'AWS CDK']
    ],
    tip: {
      en: 'IaC in YAML/JSON → CloudFormation; IaC in Python/TypeScript/Java → AWS CDK; serverless shorthand → AWS SAM.',
      id: 'IaC YAML/JSON → CloudFormation; IaC Python/TypeScript → AWS CDK; khusus serverless → AWS SAM.'
    }
  },
  {
    id: 'dea-d1-44',
    domain: 1,
    task: '1.4',
    q: {
      en: 'A data team frequently breaks production ETL pipelines because engineers upload PySpark scripts directly to the production S3 scripts bucket without automated unit tests or peer review. Which CI/CD workflow on AWS follows software engineering best practices?',
      id: 'Sebuah tim data sering merusak pipeline ETL produksi karena engineer mengunggah skrip PySpark langsung ke bucket S3 produksi tanpa unit test otomatis atau peer review. Alur CI/CD di AWS mana yang mengikuti software engineering best practices?'
    },
    options: [
      { en: 'Give every engineer AdministratorAccess to edit Glue jobs directly in the AWS Management Console.', id: 'Berikan AdministratorAccess ke semua engineer agar bisa mengedit job Glue langsung di konsol AWS.' },
      { en: 'Email zipped PySpark scripts to a lead engineer who manually uploads them to S3 every Friday.', id: 'Kirim file zip skrip PySpark lewat email ke lead engineer agar diunggah manual ke S3 tiap Jumat.' },
      { en: 'Disable Glue job logging so errors do not interrupt production runs.', id: 'Matikan logging job Glue agar error tidak mengganggu jalannya produksi.' },
      { en: 'Store ETL code and IaC templates in Git with pull-request reviews, and use AWS CodePipeline with AWS CodeBuild to run automated unit/data tests before deploying to staging and production.', id: 'Simpan kode ETL dan template IaC di Git dengan review pull request, lalu gunakan AWS CodePipeline bersama AWS CodeBuild untuk menjalankan unit/data test otomatis sebelum deploy ke staging dan produksi.' }
    ],
    answer: 3,
    why: {
      en: 'Version control in Git with peer review plus an automated CI/CD pipeline (AWS CodePipeline + CodeBuild running unit/integration tests and deploying via IaC) catches bugs before they reach production.',
      id: 'Version control Git dengan review tim ditambah pipeline CI/CD otomatis (AWS CodePipeline + CodeBuild menjalankan unit/integration test lalu deploy via IaC) mencegah bug masuk ke produksi.'
    },
    wrong: [
      { en: 'Direct console edits with AdministratorAccess bypass testing, auditing, and least privilege.', id: 'Edit langsung di konsol dengan AdministratorAccess melewatkan pengujian, audit, dan least privilege.' },
      { en: 'Emailing zip files lacks version control, automated testing, and repeatability.', id: 'Mengirim zip via email tidak memiliki version control, tes otomatis, dan rawan human error.' },
      { en: 'Disabling logs hides bugs instead of preventing them.', id: 'Mematikan log hanya menyembunyikan bug, bukan mencegah kerusakan pipeline.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['without automated unit tests or peer review', 'butuh Git + testing otomatis', 'Git + AWS CodePipeline + CodeBuild'],
      ['CI/CD workflow', 'deployment pipeline otomatis bertahap', 'CodePipeline + CodeBuild + IaC']
    ],
    tip: {
      en: 'Safe data pipeline releases → Git PRs + CI/CD (CodePipeline + CodeBuild automated tests + IaC deploy).',
      id: 'Rilis pipeline data aman → Git PR + CI/CD (CodePipeline + CodeBuild test otomatis + deploy IaC).'
    }
  },
  {
    id: 'dea-d1-45',
    domain: 1,
    task: '1.4',
    q: {
      en: 'A PySpark transformation on AWS Glue applies a custom Python User-Defined Function (UDF) to clean strings across 500 million rows, and the job takes 45 minutes. Profiling shows most CPU time is spent serializing data between the JVM and Python workers. How can the data engineer optimize the code MOST effectively?',
      id: 'Sebuah transformasi PySpark di AWS Glue memakai Python User-Defined Function (UDF) kustom untuk membersihkan string pada 500 juta baris, dan job berjalan 45 menit. Profiling menunjukkan sebagian besar waktu CPU habis untuk serialisasi data antara JVM dan worker Python. Bagaimana data engineer mengoptimalkan kode ini PALING efektif?'
    },
    options: [
      { en: 'Replace the row-by-row Python UDF with built-in PySpark SQL functions (pyspark.sql.functions) or vectorized Pandas UDFs so Spark Catalyst can execute natively in the JVM/Arrow.', id: 'Ganti Python UDF baris-per-baris dengan fungsi bawaan PySpark SQL (pyspark.sql.functions) atau vectorized Pandas UDF agar Spark Catalyst mengeksekusinya secara native di JVM/Arrow.' },
      { en: 'Convert the Spark DataFrame to a Python list using .collect() and clean strings with a Python loop.', id: 'Ubah Spark DataFrame menjadi list Python memakai .collect() lalu bersihkan string dengan loop Python.' },
      { en: 'Write the 500 million rows to CSV after every single transformation step.', id: 'Tulis ulang 500 juta baris ke CSV setelah setiap langkah transformasi.' },
      { en: 'Reduce the number of partitions to 1 so only one Python process runs.', id: 'Turunkan jumlah partisi menjadi 1 agar hanya satu proses Python yang berjalan.' }
    ],
    answer: 0,
    why: {
      en: 'Standard Python UDFs bypass Spark Catalyst optimization and incur heavy JVM-to-Python serialization per row. Native pyspark.sql.functions run directly inside the optimized JVM engine (and Pandas UDFs use Apache Arrow vectorization), drastically cutting runtime.',
      id: 'Python UDF standar melewati optimasi Spark Catalyst dan memicu serialisasi JVM↔Python yang berat tiap baris. Fungsi bawaan pyspark.sql.functions berjalan langsung di JVM (atau Pandas UDF memakai Apache Arrow) sehingga jauh lebih cepat.'
    },
    wrong: [
      { en: '', id: '' },
      { en: '.collect() pulls 500 million rows into driver memory and crashes the job with OOM.', id: '.collect() menarik 500 juta baris ke memori driver hingga langsung crash OOM.' },
      { en: 'Writing intermediate CSV files adds massive disk/S3 I/O overhead.', id: 'Menulis file CSV antara justru menambah beban I/O S3 yang sangat besar.' },
      { en: 'Using 1 partition destroys distributed parallelism and makes the job far slower.', id: 'Memakai 1 partisi menghancurkan paralelisme terdistribusi sehingga makin lambat.' }
    ],
    keywords: [
      ['custom Python User-Defined Function (UDF)', 'bottleneck serialisasi JVM↔Python', 'Ganti ke built-in pyspark.sql.functions / Pandas UDF'],
      ['500 million rows', 'skala besar di Spark', 'Manfaatkan Spark Catalyst native JVM']
    ],
    tip: {
      en: 'Slow PySpark Python UDF → replace with native pyspark.sql.functions (or Arrow Pandas UDFs).',
      id: 'PySpark Python UDF lambat → ganti dengan fungsi bawaan pyspark.sql.functions (atau Pandas UDF).'
    }
  },
  {
    id: 'dea-d1-46',
    domain: 1,
    task: '1.4',
    q: {
      en: 'A data architect needs to model task execution dependencies across 80 ETL jobs (ensuring no circular loops) and track multi-hop upstream-to-downstream data lineage across datasets. Which data structure naturally models both workflow DAGs and lineage relationships?',
      id: 'Seorang arsitek data perlu memodelkan ketergantungan eksekusi di antara 80 job ETL (tanpa siklus melingkar) sekaligus melacak data lineage multi-hop dari hulu ke hilir lintas dataset. Struktur data mana yang secara alami memodelkan DAG workflow maupun relasi lineage tersebut?'
    },
    options: [
      { en: 'A flat single-dimensional array', id: 'Array satu dimensi datar' },
      { en: 'A graph data structure (specifically a Directed Acyclic Graph / DAG of nodes and directed edges)', id: 'Struktur data graph (khususnya Directed Acyclic Graph / DAG yang terdiri dari node dan directed edges)' },
      { en: 'A fixed-size LIFO stack', id: 'Stack LIFO berukuran tetap' },
      { en: 'A simple FIFO queue without pointers', id: 'Antrean FIFO sederhana tanpa pointer' }
    ],
    answer: 1,
    why: {
      en: 'Graph data structures (nodes representing jobs/datasets and directed edges representing dependencies or data flow) naturally model Airflow/Spark DAGs and multi-hop data lineage—and also power graph databases like Amazon Neptune.',
      id: 'Struktur data graph (node mewakili job/dataset dan directed edge mewakili dependensi atau aliran data) secara alami memodelkan DAG Airflow/Spark serta data lineage multi-hop—dan mendasari graph database seperti Amazon Neptune.'
    },
    wrong: [
      { en: 'A flat array cannot represent branching fan-out/fan-in dependencies cleanly.', id: 'Array datar tidak bisa merepresentasikan cabang dependensi banyak-ke-banyak.' },
      { en: '', id: '' },
      { en: 'A LIFO stack only tracks sequential last-in-first-out order, not multi-branch dependency networks.', id: 'Stack LIFO hanya mencatat urutan masuk-keluar linear, bukan jaringan dependensi bercabang.' },
      { en: 'A simple FIFO queue cannot express arbitrary upstream/downstream many-to-many lineage graphs.', id: 'Antrean FIFO tidak dapat memodelkan graf lineage banyak-ke-banyak.' }
    ],
    keywords: [
      ['task execution dependencies', 'dependensi job tanpa loop (DAG)', 'Graph data structure (DAG)'],
      ['multi-hop upstream-to-downstream data lineage', 'relasi node & edge lintas dataset', 'Graph data structure']
    ],
    tip: {
      en: 'Workflow dependencies (DAGs), lineage, connected relationships → Graph data structure. DB indexes / nested hierarchies → Tree.',
      id: 'Dependensi workflow (DAG) & lineage → Graph. Indeks DB & hierarki partisi → Tree.'
    }
  },
  // ===================== DOMAIN 2: Data Store Management (35 questions) =====================
  {
    id: 'dea-d2-01',
    domain: 2,
    task: '2.1',
    q: {
      en: 'An analytics team stores 2 years of active financial data in Amazon Redshift and 10 years of historical Parquet archives in Amazon S3. Analysts occasionally need to join active Redshift tables with the 10-year S3 archive using SQL without loading the archive into Redshift storage. Which feature should the data engineer use?',
      id: 'Tim analitik menyimpan 2 tahun data keuangan aktif di Amazon Redshift dan 10 tahun arsip Parquet historis di Amazon S3. Para analis kadang perlu menggabungkan tabel aktif Redshift dengan arsip S3 10 tahun memakai SQL tanpa memuat arsip tersebut ke penyimpanan Redshift. Fitur mana yang harus digunakan data engineer?'
    },
    options: [
      { en: 'Amazon Redshift Federated Queries', id: 'Amazon Redshift Federated Queries' },
      { en: 'Amazon Redshift Data Sharing', id: 'Amazon Redshift Data Sharing' },
      { en: 'Amazon Redshift Spectrum', id: 'Amazon Redshift Spectrum' },
      { en: 'Amazon Redshift UNLOAD', id: 'Amazon Redshift UNLOAD' }
    ],
    answer: 2,
    why: {
      en: 'Amazon Redshift Spectrum lets you run standard SQL queries directly against exabytes of data in Amazon S3 via external tables registered in the AWS Glue Data Catalog and join them seamlessly with local Redshift tables without loading the S3 data.',
      id: 'Amazon Redshift Spectrum memungkinkan query SQL langsung ke data di Amazon S3 melalui external tables di AWS Glue Data Catalog serta men-join-nya dengan tabel lokal Redshift tanpa memuat ulang data S3.'
    },
    wrong: [
      { en: 'Redshift Federated Queries query live operational relational databases (Amazon RDS and Aurora PostgreSQL/MySQL), not S3 Parquet files.', id: 'Redshift Federated Queries dipakai untuk men-query database relasional RDS/Aurora secara live, bukan file Parquet di S3.' },
      { en: 'Redshift Data Sharing shares live Redshift data between Redshift clusters/workgroups, not external S3 archives.', id: 'Redshift Data Sharing berbagi data antar cluster/workgroup Redshift, bukan membaca arsip S3.' },
      { en: '', id: '' },
      { en: 'UNLOAD exports query results out of Redshift to S3 rather than querying existing S3 archives.', id: 'UNLOAD mengekspor hasil query keluar dari Redshift ke S3, bukan men-query arsip S3.' }
    ],
    keywords: [
      ['join active Redshift tables with the 10-year S3 archive', 'query S3 langsung dari Redshift', 'Amazon Redshift Spectrum'],
      ['without loading the archive into Redshift storage', 'external table di Glue Catalog', 'Redshift Spectrum']
    ],
    tip: {
      en: 'Redshift query S3 directly → Spectrum. Redshift query live RDS/Aurora → Federated Queries. Redshift cluster-to-cluster → Data Sharing.',
      id: 'Redshift baca S3 → Spectrum. Redshift baca RDS/Aurora live → Federated Queries. Antar cluster Redshift → Data Sharing.'
    }
  },
  {
    id: 'dea-d2-02',
    domain: 2,
    task: '2.1',
    q: {
      en: 'A retail BI dashboard in Amazon Redshift must combine historical sales tables in Redshift with up-to-the-second inventory counts stored in an Amazon Aurora PostgreSQL database without building a separate ETL pipeline. Which Redshift capability meets this requirement?',
      id: 'Sebuah dashboard BI ritel di Amazon Redshift harus menggabungkan tabel penjualan historis di Redshift dengan stok inventaris detik-terkini di database Amazon Aurora PostgreSQL tanpa membangun pipeline ETL terpisah. Kemampuan Redshift mana yang memenuhi syarat ini?'
    },
    options: [
      { en: 'Amazon Redshift Spectrum', id: 'Amazon Redshift Spectrum' },
      { en: 'Amazon Redshift COPY from Aurora', id: 'Amazon Redshift COPY dari Aurora' },
      { en: 'AWS Glue Crawlers over Aurora snapshots', id: 'AWS Glue Crawlers pada snapshot Aurora' },
      { en: 'Amazon Redshift Federated Queries', id: 'Amazon Redshift Federated Queries' }
    ],
    answer: 3,
    why: {
      en: 'Amazon Redshift Federated Queries let Redshift query live operational data in Amazon RDS and Amazon Aurora (PostgreSQL and MySQL) directly and join it with Redshift tables without ETL.',
      id: 'Amazon Redshift Federated Queries memungkinkan Redshift men-query data operasional live di Amazon RDS dan Amazon Aurora (PostgreSQL dan MySQL) secara langsung dan men-join-nya dengan tabel Redshift tanpa ETL.'
    },
    wrong: [
      { en: 'Redshift Spectrum queries data files stored in Amazon S3, not live operational Aurora databases.', id: 'Redshift Spectrum men-query file di S3, bukan tabel live di Aurora.' },
      { en: 'Redshift COPY loads bulk files from S3, DynamoDB, or EMR—not live SQL joins against Aurora.', id: 'Redshift COPY memuat file massal (seperti dari S3), bukan query live ke Aurora.' },
      { en: 'Glue Crawlers catalog metadata and snapshots are not up-to-the-second live inventory.', id: 'Glue Crawlers hanya mengatalog skema dan snapshot bukan data live detik-terkini.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['up-to-the-second inventory counts stored in an Amazon Aurora PostgreSQL', 'query live ke Aurora PostgreSQL dari Redshift', 'Amazon Redshift Federated Queries'],
      ['without building a separate ETL pipeline', 'gabung langsung tanpa ETL', 'Redshift Federated Queries']
    ],
    tip: {
      en: 'Join Redshift tables with live RDS/Aurora PostgreSQL or MySQL → Redshift Federated Queries.',
      id: 'Join tabel Redshift dengan RDS/Aurora PostgreSQL/MySQL live → Redshift Federated Queries.'
    }
  },
  {
    id: 'dea-d2-03',
    domain: 2,
    task: '2.1',
    q: {
      en: 'An Amazon Redshift cluster has an ETL batch update blocked for 45 minutes while a long-running reporting transaction holds an exclusive lock on the orders table. Which Redshift system view and function should the data engineer use to inspect active locks and release the blocking session?',
      id: 'Sebuah cluster Amazon Redshift mengalami batch update ETL yang macet selama 45 menit karena transaksi pelaporan lama menahan exclusive lock pada tabel orders. System view dan fungsi Redshift mana yang harus digunakan data engineer untuk mengecek lock aktif dan memutus sesi penghambat?'
    },
    options: [
      { en: 'Query STV_LOCKS to identify the lock owner process ID (lock_owner_pid) and call PG_TERMINATE_BACKEND(pid) to terminate the blocking session.', id: 'Query STV_LOCKS untuk mengidentifikasi process ID pemilik lock (lock_owner_pid) lalu panggil PG_TERMINATE_BACKEND(pid) untuk menghentikan sesi penghambat.' },
      { en: 'Run VACUUM FULL on the orders table while the transaction is still holding the lock.', id: 'Jalankan VACUUM FULL pada tabel orders saat transaksi masih memegang lock.' },
      { en: 'Restart the entire Redshift cluster via AWS CloudFormation.', id: 'Restart seluruh cluster Redshift lewat AWS CloudFormation.' },
      { en: 'Switch the table DISTSTYLE to ALL to automatically clear active locks.', id: 'Ubah DISTSTYLE tabel ke ALL agar lock aktif otomatis bersih.' }
    ],
    answer: 0,
    why: {
      en: 'In Amazon Redshift, STV_LOCKS (often joined with STV_SESSIONS / SVV_TRANSACTIONS) reveals which PID holds table locks, and PG_TERMINATE_BACKEND(pid) cleanly terminates the blocking session without disrupting the whole cluster.',
      id: 'Di Amazon Redshift, STV_LOCKS menampilkan PID pemilik lock pada tabel, lalu PG_TERMINATE_BACKEND(pid) menghentikan sesi penghambat dengan bersih tanpa harus merestart seluruh cluster.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'VACUUM FULL requires its own lock and will also wait behind the blocking transaction.', id: 'VACUUM FULL juga butuh lock sendiri sehingga ikut tertahan oleh transaksi penghambat.' },
      { en: 'Rebooting the entire cluster kills all other users’ queries unnecessarily.', id: 'Merestart seluruh cluster menghentikan semua query pengguna lain tanpa perlu.' },
      { en: 'Altering DISTSTYLE requires exclusive locks and does not resolve an active blocking session.', id: 'Mengubah DISTSTYLE juga memerlukan lock eksklusif dan tidak memutus sesi yang sedang memblokir.' }
    ],
    keywords: [
      ['holds an exclusive lock', 'transaksi menahan lock di Redshift', 'STV_LOCKS'],
      ['release the blocking session', 'hentikan sesi penghambat', 'PG_TERMINATE_BACKEND(pid)']
    ],
    tip: {
      en: 'Redshift blocking locks → inspect STV_LOCKS, terminate with PG_TERMINATE_BACKEND.',
      id: 'Lock macet di Redshift → cek STV_LOCKS, putus sesi pakai PG_TERMINATE_BACKEND.'
    }
  },
  {
    id: 'dea-d2-04',
    domain: 2,
    task: '2.1',
    q: {
      en: 'A production Amazon DynamoDB table already contains 500 million order items with order_id as the partition key. A new business requirement needs fast queries by customer_email and order_date without scanning the whole table. Which index should the data engineer create?',
      id: 'Sebuah tabel Amazon DynamoDB produksi sudah berisi 500 juta item pesanan dengan order_id sebagai partition key. Kebutuhan bisnis baru memerlukan query cepat berdasarkan customer_email dan order_date tanpa melakukan full scan tabel. Indeks mana yang harus dibuat data engineer?'
    },
    options: [
      { en: 'A Local Secondary Index (LSI) with customer_email as the partition key', id: 'Local Secondary Index (LSI) dengan customer_email sebagai partition key' },
      { en: 'A Global Secondary Index (GSI) with customer_email as the partition key and order_date as the sort key', id: 'Global Secondary Index (GSI) dengan customer_email sebagai partition key dan order_date sebagai sort key' },
      { en: 'Enable DynamoDB TTL on customer_email to index lookups', id: 'Aktifkan DynamoDB TTL pada customer_email untuk mengindeks pencarian' },
      { en: 'Enable DynamoDB Point-in-Time Recovery (PITR) to support secondary key queries', id: 'Aktifkan DynamoDB Point-in-Time Recovery (PITR) untuk mendukung query kunci sekunder' }
    ],
    answer: 1,
    why: {
      en: 'A Global Secondary Index (GSI) can be added to an existing DynamoDB table at any time and allows a completely different partition key (customer_email) and sort key (order_date). An LSI can ONLY be created when the table is first created and must share the same partition key.',
      id: 'Global Secondary Index (GSI) bisa dibuat kapan saja pada tabel DynamoDB yang sudah ada serta mendukung partition key (customer_email) dan sort key (order_date) berbeda. LSI HANYA bisa dibuat saat tabel pertama kali dibuat dan wajib memakai partition key yang sama.'
    },
    wrong: [
      { en: 'LSIs cannot be added after table creation and must share the base table partition key (order_id).', id: 'LSI tidak bisa ditambahkan setelah tabel dibuat dan wajib memakai partition key yang sama (order_id).' },
      { en: '', id: '' },
      { en: 'DynamoDB TTL expires old items; it does not index queries by customer_email.', id: 'DynamoDB TTL hanya menghapus item kadaluwarsa, bukan membuat indeks pencarian.' },
      { en: 'PITR provides continuous backups for disaster recovery, not query indexing.', id: 'PITR adalah fitur backup pemulihan titik waktu, bukan indeks query.' }
    ],
    keywords: [
      ['already contains 500 million order items', 'tabel DynamoDB sudah ada', 'GSI (LSI hanya bisa dibuat saat create table)'],
      ['fast queries by customer_email and order_date', 'partition key baru yang berbeda', 'Global Secondary Index (GSI)']
    ],
    tip: {
      en: 'DynamoDB: GSI = add anytime, any partition key. LSI = table creation ONLY, same partition key.',
      id: 'DynamoDB: GSI = bisa ditambah kapan saja, partition key bebas. LSI = HANYA saat buat tabel, partition key sama.'
    }
  },
  {
    id: 'dea-d2-05',
    domain: 2,
    task: '2.1',
    q: {
      en: 'A gaming analytics platform requires durable, multi-AZ, microsecond-read and single-digit-millisecond-write key-value storage compatible with Valkey/Redis OSS data structures (sorted sets and hashes) as a primary operational store rather than a volatile cache. Which AWS database should they choose?',
      id: 'Sebuah platform analitik game memerlukan penyimpanan key-value yang durable, multi-AZ, baca mikrodetik dan tulis milidetik tunggal yang kompatibel dengan struktur data Valkey/Redis OSS (sorted sets dan hashes) sebagai penyimpanan operasional utama, bukan cache sementara. Database AWS mana yang harus mereka pilih?'
    },
    options: [
      { en: 'Amazon Redshift Serverless', id: 'Amazon Redshift Serverless' },
      { en: 'Amazon S3 Tables', id: 'Amazon S3 Tables' },
      { en: 'Amazon MemoryDB', id: 'Amazon MemoryDB' },
      { en: 'Amazon Athena', id: 'Amazon Athena' }
    ],
    answer: 2,
    why: {
      en: 'Amazon MemoryDB (Valkey and Redis OSS compatible) is an in-memory database that combines microsecond reads and rich Redis/Valkey structures with a multi-AZ transactional log for primary database durability.',
      id: 'Amazon MemoryDB (kompatibel Valkey & Redis OSS) adalah database in-memory yang memadukan baca mikrodetik dan struktur data Redis/Valkey dengan transactional log multi-AZ sehingga cukup durable sebagai database utama.'
    },
    wrong: [
      { en: 'Redshift is an OLAP analytical data warehouse, not a microsecond Valkey/Redis key-value store.', id: 'Redshift adalah data warehouse OLAP, bukan key-value store mikrodetik Valkey/Redis.' },
      { en: 'S3 Tables hosts managed Apache Iceberg analytical tables, not microsecond key-value workloads.', id: 'S3 Tables menyimpan tabel analitik Apache Iceberg, bukan workload key-value mikrodetik.' },
      { en: '', id: '' },
      { en: 'Athena runs serverless SQL over S3 with seconds-level latency, not microsecond operational reads.', id: 'Athena men-query SQL ke S3 dengan latensi detik, bukan baca operasional mikrodetik.' }
    ],
    keywords: [
      ['durable, multi-AZ, microsecond-read', 'in-memory durable sebagai store utama', 'Amazon MemoryDB'],
      ['compatible with Valkey/Redis OSS', 'kompatibel Valkey/Redis OSS', 'Amazon MemoryDB']
    ],
    tip: {
      en: 'Durable multi-AZ Valkey/Redis OSS in-memory primary key-value store → Amazon MemoryDB.',
      id: 'Database utama in-memory durable multi-AZ Valkey/Redis OSS → Amazon MemoryDB.'
    }
  },
  {
    id: 'dea-d2-06',
    domain: 2,
    task: '2.1',
    q: {
      en: 'A compliance-regulated fintech stores petabytes of transaction records in an Amazon S3 data lake. Teams need row-level ACID UPDATE and DELETE capabilities (for corrections and GDPR requests), time-travel queries to inspect last quarter’s exact table state, and automatic background table compaction with the LEAST operational overhead. Which solution fits BEST?',
      id: 'Sebuah fintech teregulasi menyimpan petabyte catatan transaksi di data lake Amazon S3. Tim memerlukan kemampuan ACID UPDATE dan DELETE tingkat baris (untuk koreksi dan permintaan GDPR), query time-travel untuk memeriksa kondisi tabel kuartal lalu, serta kompaksi tabel latar belakang otomatis dengan beban operasional PALING kecil. Solusi mana yang PALING cocok?'
    },
    options: [
      { en: 'Store raw CSV files in Amazon S3 Standard and rewrite whole folders manually via Lambda.', id: 'Simpan file CSV mentah di Amazon S3 Standard lalu tulis ulang seluruh folder secara manual lewat Lambda.' },
      { en: 'Use Amazon OpenSearch Service as the primary petabyte cold archive.', id: 'Gunakan Amazon OpenSearch Service sebagai arsip dingin utama skala petabyte.' },
      { en: 'Store transactions in Amazon ElastiCache for Memcached.', id: 'Simpan transaksi di Amazon ElastiCache for Memcached.' },
      { en: 'Use Apache Iceberg open table format hosted on Amazon S3 Tables (managed Iceberg with automated compaction and snapshot management).', id: 'Gunakan open table format Apache Iceberg di atas Amazon S3 Tables (Iceberg terkelola penuh dengan kompaksi otomatis dan manajemen snapshot).' }
    ],
    answer: 3,
    why: {
      en: 'Apache Iceberg brings ACID UPDATE/DELETE/MERGE, time travel, and schema evolution to S3 data lakes, and Amazon S3 Tables provides fully managed Iceberg tables with automated compaction and snapshot maintenance.',
      id: 'Apache Iceberg menghadirkan transaksi ACID UPDATE/DELETE/MERGE, time travel, dan schema evolution di data lake S3, sementara Amazon S3 Tables menyediakan tabel Iceberg terkelola penuh lengkap dengan kompaksi otomatis.'
    },
    wrong: [
      { en: 'Rewriting raw CSV folders manually in Lambda lacks ACID guarantees, time travel, and cannot scale to petabytes.', id: 'Menulis ulang folder CSV manual di Lambda tidak punya jaminan ACID, time travel, dan tidak skalabel ke petabyte.' },
      { en: 'OpenSearch is costly for petabyte cold archival storage and does not provide Iceberg time-travel SQL lake tables.', id: 'OpenSearch mahal untuk penyimpanan arsip skala petabyte dan bukan format tabel data lake Iceberg.' },
      { en: 'Memcached is a volatile in-memory cache with no persistence or ACID compliance.', id: 'Memcached adalah cache volatil tanpa persistensi maupun kepatuhan ACID.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['row-level ACID UPDATE and DELETE', 'transaksi ACID di S3 data lake', 'Apache Iceberg'],
      ['time-travel queries', 'kueri kondisi snapshot masa lalu', 'Apache Iceberg / Amazon S3 Tables'],
      ['automatic background table compaction', 'Iceberg terkelola penuh di S3', 'Amazon S3 Tables']
    ],
    tip: {
      en: 'ACID + time travel + schema evolution on S3 → Apache Iceberg; fully managed with auto compaction → Amazon S3 Tables.',
      id: 'ACID + time travel + schema evolution di S3 → Apache Iceberg; terkelola penuh + auto compaction → Amazon S3 Tables.'
    }
  },
  {
    id: 'dea-d2-07',
    domain: 2,
    task: '2.1',
    q: {
      en: 'A generative AI search application stores 10 million document embeddings in Amazon Aurora PostgreSQL using the pgvector extension. The team must choose between an HNSW index and an IVFFlat index. They have strict memory constraints and want fast index builds with lower RAM usage, accepting an initial training step and tunable recall. Which index type fits BEST?',
      id: 'Sebuah aplikasi pencarian AI generatif menyimpan 10 juta embedding dokumen di Amazon Aurora PostgreSQL memakai ekstensi pgvector. Tim harus memilih antara indeks HNSW dan IVFFlat. Mereka punya batasan memori ketat dan ingin pembuatan indeks cepat dengan pemakaian RAM lebih rendah, serta bersedia melakukan tahap training awal dengan recall yang bisa diatur. Tipe indeks mana yang PALING pas?'
    },
    options: [
      { en: 'IVFFlat (Inverted File Index), which clusters vectors into inverted lists using less memory and faster build times than HNSW.', id: 'IVFFlat (Inverted File Index), yang mengelompokkan vektor ke inverted lists dengan pemakaian memori lebih hemat dan waktu build lebih cepat dibanding HNSW.' },
      { en: 'HNSW (Hierarchical Navigable Small Worlds), because graph indexes always consume the least RAM.', id: 'HNSW (Hierarchical Navigable Small Worlds), karena indeks graf selalu memakan RAM paling sedikit.' },
      { en: 'A standard B-tree index on the vector column.', id: 'Indeks B-tree standar pada kolom vektor.' },
      { en: 'An Amazon Redshift INTERLEAVED sort key.', id: 'INTERLEAVED sort key di Amazon Redshift.' }
    ],
    answer: 0,
    why: {
      en: 'In pgvector on Aurora PostgreSQL, IVF/IVFFlat clusters vectors into inverted lists—requiring less memory and faster build times (at the cost of needing training data first and tuning probe lists), whereas HNSW builds a multi-layer graph that offers higher query speed and recall but consumes significantly more memory.',
      id: 'Di pgvector pada Aurora PostgreSQL, IVF/IVFFlat mengelompokkan vektor ke klaster sehingga lebih hemat memori dan lebih cepat dibangun (butuh training awal), sedangkan HNSW berbasis graf lebih cepat & akurat tetapi memakan RAM jauh lebih besar.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'HNSW is faster and more accurate at query time, but it uses significantly MORE memory and slower build times than IVF.', id: 'HNSW memang cepat dan akurat, tetapi justru memakan memori (RAM) JAUH lebih besar dibanding IVF.' },
      { en: 'B-tree indexes support exact/range scalar comparisons, not approximate nearest-neighbor (ANN) high-dimensional vector similarity.', id: 'B-tree hanya untuk perbandingan skalar/rentang, bukan pencarian kemiripan vektor berdimensi tinggi.' },
      { en: 'Redshift sort keys are not pgvector indexes in Aurora PostgreSQL.', id: 'Sort key Redshift bukan tipe indeks pgvector di Aurora PostgreSQL.' }
    ],
    keywords: [
      ['strict memory constraints and want fast index builds with lower RAM', 'hemat memori, butuh training klaster', 'IVF / IVFFlat'],
      ['pgvector extension', 'Aurora PostgreSQL mendukung HNSW & IVFFlat', 'HNSW (cepat/RAM besar) vs IVF (klaster/hemat RAM)']
    ],
    tip: {
      en: 'Vector indexes: HNSW = graph, fast & high recall, MORE memory. IVF = clusters, LESS memory, needs training.',
      id: 'Indeks vektor: HNSW = graf, cepat & akurat, RAM BESAR. IVF = klaster, RAM HEMAT, perlu training.'
    }
  },
  {
    id: 'dea-d2-08',
    domain: 2,
    task: '2.1',
    q: {
      en: 'An external banking partner can only send nightly settlement files using SFTP and refuses to integrate with AWS S3 SDKs. The data engineering team wants incoming SFTP files to land directly in an Amazon S3 bucket to trigger an AWS Glue pipeline with the LEAST operational overhead. Which service should they deploy?',
      id: 'Seorang mitra perbankan eksternal hanya bisa mengirim file settlement malam hari memakai SFTP dan menolak mengintegrasikan AWS S3 SDK. Tim data engineering ingin file SFTP masuk langsung mendarat di bucket Amazon S3 untuk memicu pipeline AWS Glue dengan beban operasional PALING kecil. Layanan mana yang harus mereka pasang?'
    },
    options: [
      { en: 'An Amazon EC2 instance running self-managed OpenSSH with a cron script copying files to S3', id: 'Instance Amazon EC2 menjalankan OpenSSH kelola sendiri dengan skrip cron menyalin file ke S3' },
      { en: 'AWS Transfer Family configured with an SFTP endpoint backed directly by Amazon S3', id: 'AWS Transfer Family yang dikonfigurasi dengan endpoint SFTP langsung di atas Amazon S3' },
      { en: 'AWS Snow Family devices shipped back and forth every night', id: 'Perangkat AWS Snow Family yang dikirim bolak-balik tiap malam' },
      { en: 'Amazon AppFlow connected to an SFTP server', id: 'Amazon AppFlow yang disambungkan ke server SFTP' }
    ],
    answer: 1,
    why: {
      en: 'AWS Transfer Family provides fully managed SFTP, FTPS, FTP, and AS2 endpoints that write files directly into Amazon S3 (or EFS), immediately enabling S3 Event Notifications to trigger ETL pipelines.',
      id: 'AWS Transfer Family menyediakan endpoint SFTP, FTPS, FTP, dan AS2 terkelola penuh yang langsung menyimpan file ke Amazon S3 (atau EFS) sehingga otomatis bisa memicu S3 Event Notifications ke pipeline ETL.'
    },
    wrong: [
      { en: 'Self-managing OpenSSH and sync scripts on EC2 requires patching, scaling, HA, and extra operational overhead.', id: 'Mengelola OpenSSH dan skrip sync sendiri di EC2 menambah beban patching, HA, dan operasional.' },
      { en: '', id: '' },
      { en: 'Snow Family is for physical offline transfers (and most devices are no longer offered to new customers), completely unsuitable for nightly SFTP.', id: 'Snow Family bukan untuk SFTP harian dan sebagian besar perangkatnya sudah tidak ditawarkan ke pelanggan baru.' },
      { en: 'AppFlow connects SaaS APIs (Salesforce, SAP, ServiceNow), not SFTP endpoints.', id: 'AppFlow menghubungkan aplikasi SaaS, bukan menyediakan endpoint SFTP.' }
    ],
    keywords: [
      ['only send nightly settlement files using SFTP', 'protokol SFTP langsung ke S3', 'AWS Transfer Family'],
      ['LEAST operational overhead', 'SFTP serverless terkelola', 'AWS Transfer Family']
    ],
    tip: {
      en: 'Managed SFTP/FTPS/FTP/AS2 directly into S3 or EFS → AWS Transfer Family.',
      id: 'SFTP/FTPS/FTP/AS2 terkelola langsung ke S3 atau EFS → AWS Transfer Family.'
    }
  },
  {
    id: 'dea-d2-09',
    domain: 2,
    task: '2.1',
    q: {
      en: 'An Amazon Redshift Provisioned RA3 cluster handles steady business-intelligence traffic all week, except on Monday mornings when 80 executives open dashboards simultaneously, causing long WLM queue wait times. How can the data engineer absorb Monday morning bursts automatically without permanently resizing the cluster?',
      id: 'Sebuah cluster Amazon Redshift Provisioned RA3 melayani trafik BI stabil sepanjang minggu, kecuali Senin pagi saat 80 eksekutif membuka dashboard bersamaan sehingga antrean WLM menumpuk lama. Bagaimana data engineer menyerap lonjakan Senin pagi secara otomatis tanpa membesarkan ukuran cluster permanen?'
    },
    options: [
      { en: 'Disable WLM so all 80 queries run without memory limits on one node.', id: 'Matikan WLM agar semua 80 query berjalan tanpa batas memori di satu node.' },
      { en: 'Run VACUUM REINDEX every Monday at 09:00 AM during peak dashboard usage.', id: 'Jalankan VACUUM REINDEX setiap Senin jam 09.00 saat puncak pemakaian dashboard.' },
      { en: 'Enable Amazon Redshift Concurrency Scaling on the WLM queue so Redshift automatically spins up transient clusters for burst read queries.', id: 'Aktifkan Amazon Redshift Concurrency Scaling pada antrean WLM agar Redshift otomatis menambah cluster sementara untuk lonjakan query baca.' },
      { en: 'Convert all Redshift tables into CSV files on Amazon EBS.', id: 'Konversi seluruh tabel Redshift menjadi file CSV di Amazon EBS.' }
    ],
    answer: 2,
    why: {
      en: 'Amazon Redshift Concurrency Scaling automatically adds transient compute capacity in seconds when WLM queues experience concurrent read bursts, and includes free daily credits for steady clusters.',
      id: 'Amazon Redshift Concurrency Scaling secara otomatis menambah kapasitas komputasi sementara dalam hitungan detik saat antrean WLM kebanjiran query paralel, tanpa perlu memperbesar cluster utama permanen.'
    },
    wrong: [
      { en: 'WLM cannot simply be disabled to ignore memory; unconstrained queries cause disk spills and OOM.', id: 'Menjalankan 80 query tanpa kendali WLM malah memicu spill ke disk dan antrean macet.' },
      { en: 'Running VACUUM REINDEX during peak hours adds heavy I/O overhead and slows dashboards further.', id: 'Menjalankan VACUUM REINDEX saat jam puncak justru membebani I/O dan memperlambat dashboard.' },
      { en: '', id: '' },
      { en: 'Moving tables to CSV on EBS eliminates Redshift MPP performance entirely.', id: 'Memindahkan tabel ke CSV di EBS menghilangkan seluruh keunggulan MPP Redshift.' }
    ],
    keywords: [
      ['80 executives open dashboards simultaneously', 'lonjakan query BI paralel mendadak', 'Redshift Concurrency Scaling'],
      ['long WLM queue wait times', 'antrean WLM menumpuk saat puncak', 'Aktifkan Concurrency Scaling di WLM']
    ],
    tip: {
      en: 'Sudden Redshift read query concurrency spikes & WLM waits → enable Redshift Concurrency Scaling.',
      id: 'Lonjakan query paralel & antrean WLM di Redshift → aktifkan Redshift Concurrency Scaling.'
    }
  },
  {
    id: 'dea-d2-10',
    domain: 2,
    task: '2.1',
    q: {
      en: 'An analytics workload runs complex SQL aggregations in Amazon Redshift only for 2 hours every weekday morning and sits completely idle the rest of the day and all weekend. Which Redshift deployment option is MOST cost-effective with minimal capacity management?',
      id: 'Sebuah beban kerja analitik menjalankan agregasi SQL kompleks di Amazon Redshift hanya selama 2 jam setiap pagi hari kerja dan menganggur total sepanjang sisa hari dan akhir pekan. Opsi deployment Redshift mana yang PALING hemat biaya dengan pengelolaan kapasitas minimal?'
    },
    options: [
      { en: 'A 16-node Redshift Provisioned cluster running 24/7 on On-Demand pricing', id: 'Cluster Redshift Provisioned 16-node yang menyala 24/7 dengan tarif On-Demand' },
      { en: 'Self-hosted PostgreSQL on 8 m6i.8xlarge EC2 instances', id: 'PostgreSQL kelola sendiri di 8 instance EC2 m6i.8xlarge' },
      { en: 'Amazon Redshift Provisioned with 3-year All Upfront Reserved Nodes for peak load', id: 'Amazon Redshift Provisioned dengan Reserved Nodes 3 tahun untuk beban puncak' },
      { en: 'Amazon Redshift Serverless, which automatically scales RPUs during the 2-hour window and scales down to zero compute billing when idle.', id: 'Amazon Redshift Serverless, yang otomatis menskalakan RPU selama jendela 2 jam dan menurunkan tagihan komputasi ke nol saat menganggur.' }
    ],
    answer: 3,
    why: {
      en: 'Amazon Redshift Serverless automatically provisions and scales compute (RPUs) on demand and charges zero compute fees when idle—ideal for intermittent, sporadic, or short daily analytics windows.',
      id: 'Amazon Redshift Serverless otomatis menyalakan dan menskalakan kapasitas RPU saat dibutuhkan serta tidak menagih biaya compute saat menganggur—paling hemat untuk workload intermiten 2 jam per hari.'
    },
    wrong: [
      { en: 'Paying 24/7 On-Demand for a cluster used only 10 hours a week wastes over 90% of compute spend.', id: 'Membayar cluster 24/7 padahal hanya dipakai 10 jam seminggu sangat boros.' },
      { en: 'Self-hosted PostgreSQL on 8 large EC2s adds heavy ops overhead and lacks MPP columnar analytics.', id: 'PostgreSQL kelola sendiri di 8 EC2 besar boros biaya, tinggi beban ops, dan bukan MPP kolumnar.' },
      { en: 'A 3-year Reserved Node commitment still pays for 24/7 capacity even when idle 94% of the week.', id: 'Komitmen Reserved Node 3 tahun tetap membayar kapasitas 24/7 meski menganggur 94% waktu.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['only for 2 hours every weekday morning and sits completely idle', 'beban warehouse sporadis/intermiten', 'Amazon Redshift Serverless'],
      ['MOST cost-effective with minimal capacity management', 'bayar saat dipakai saja, nol saat idle', 'Amazon Redshift Serverless']
    ],
    tip: {
      en: 'Intermittent / variable Redshift analytics → Redshift Serverless. Steady 24/7 predictable load → Provisioned RA3 (+ Reserved).',
      id: 'Analitik Redshift sporadis/intermiten → Redshift Serverless. Beban 24/7 stabil → Provisioned RA3.'
    }
  },
  {
    id: 'dea-d2-11',
    domain: 2,
    task: '2.1',
    q: {
      en: 'A security operations team needs interactive full-text search across 500 GB of JSON application and API logs per day with sub-second keyword highlighting, fuzzy text matching, and live operational dashboards. Which AWS data store is purpose-built for this workload?',
      id: 'Tim operasi keamanan membutuhkan pencarian full-text interaktif atas 500 GB log aplikasi dan API JSON per hari dengan penyorotan kata kunci sub-detik, pencarian fuzzy, dan dashboard operasional live. Data store AWS mana yang dirancang khusus untuk beban kerja ini?'
    },
    options: [
      { en: 'Amazon OpenSearch Service', id: 'Amazon OpenSearch Service' },
      { en: 'Amazon DynamoDB', id: 'Amazon DynamoDB' },
      { en: 'Amazon S3 Glacier Instant Retrieval', id: 'Amazon S3 Glacier Instant Retrieval' },
      { en: 'Amazon Neptune', id: 'Amazon Neptune' }
    ],
    answer: 0,
    why: {
      en: 'Amazon OpenSearch Service uses inverted text indexes designed specifically for sub-second full-text search, fuzzy matching, real-time log analytics, and interactive OpenSearch Dashboards.',
      id: 'Amazon OpenSearch Service memakai inverted index yang dirancang khusus untuk pencarian full-text sub-detik, fuzzy matching, analitik log real-time, dan OpenSearch Dashboards.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'DynamoDB is a key-value store and does not natively support full-text fuzzy search across arbitrary JSON fields.', id: 'DynamoDB adalah key-value store dan tidak mendukung pencarian full-text fuzzy lintas field JSON.' },
      { en: 'S3 Glacier Instant Retrieval is a cold object archive, not a real-time full-text search engine.', id: 'S3 Glacier Instant Retrieval adalah kelas arsip objek dingin, bukan mesin pencarian full-text.' },
      { en: 'Neptune is a graph database for connected entity traversals, not full-text log analytics.', id: 'Neptune adalah graph database untuk relasi graf, bukan mesin pencarian teks log.' }
    ],
    keywords: [
      ['full-text search across 500 GB of JSON', 'pencarian teks penuh & fuzzy', 'Amazon OpenSearch Service'],
      ['live operational dashboards', 'analitik log near real-time + dashboard', 'Amazon OpenSearch Service (OpenSearch Dashboards)']
    ],
    tip: {
      en: 'Full-text search + fuzzy matching + real-time log dashboards → Amazon OpenSearch Service.',
      id: 'Full-text search + fuzzy matching + dashboard log real-time → Amazon OpenSearch Service.'
    }
  },
  {
    id: 'dea-d2-12',
    domain: 2,
    task: '2.2',
    q: {
      en: 'An Amazon Athena table reads hourly IoT Parquet data stored in Amazon S3 under predictable prefixes s3://iot-lake/events/year=2026/month=05/day=14/hour=09/. Currently, running MSCK REPAIR TABLE every hour takes several minutes as tens of thousands of partitions accumulate. How can the data engineer make new partitions immediately queryable in Athena with ZERO Glue Crawler or MSCK REPAIR overhead?',
      id: 'Sebuah tabel Amazon Athena membaca data Parquet IoT per jam di Amazon S3 di bawah prefix terprediksi s3://iot-lake/events/year=2026/month=05/day=14/hour=09/. Saat ini menjalankan MSCK REPAIR TABLE tiap jam memakan waktu beberapa menit seiring menumpuknya puluhan ribu partisi. Bagaimana data engineer membuat partisi baru langsung bisa di-query di Athena tanpa beban Glue Crawler atau MSCK REPAIR?'
    },
    options: [
      { en: 'Schedule 24 separate AWS Glue Crawlers to scan the bucket every 5 minutes.', id: 'Jadwalkan 24 AWS Glue Crawlers terpisah untuk memindai bucket tiap 5 menit.' },
      { en: 'Configure Amazon Athena Partition Projection on the table so Athena dynamically computes partition paths in memory from the predictable date/hour pattern.', id: 'Konfigurasikan Amazon Athena Partition Projection pada tabel agar Athena menghitung jalur partisi secara dinamis di memori dari pola tanggal/jam yang terprediksi.' },
      { en: 'Remove all partitions and put all IoT files into one flat S3 folder.', id: 'Hapus semua partisi dan taruh seluruh file IoT di satu folder S3 datar.' },
      { en: 'Copy all S3 files into Amazon DynamoDB before running Athena SQL.', id: 'Salin seluruh file S3 ke Amazon DynamoDB sebelum menjalankan SQL Athena.' }
    ],
    answer: 1,
    why: {
      en: 'Athena Partition Projection calculates partition locations in memory based on configured patterns (like date/hour ranges or enums), completely eliminating Glue Crawler runs, MSCK REPAIR TABLE delays, and Glue Data Catalog partition lookup bottlenecks.',
      id: 'Athena Partition Projection menghitung lokasi partisi langsung di memori berdasarkan pola yang ditentukan (mis. rentang tanggal/jam), sehingga meniadakan kebutuhan Glue Crawler, MSCK REPAIR TABLE, dan lambatnya lookup ribuan partisi di Glue Catalog.'
    },
    wrong: [
      { en: 'Running crawlers every 5 minutes incurs high DPU costs and still leaves metadata lag.', id: 'Menjalankan crawler tiap 5 menit sangat mahal DPU-nya dan tetap menimbulkan jeda.' },
      { en: '', id: '' },
      { en: 'Removing partitions forces Athena to scan the entire dataset on every query, skyrocketing query costs.', id: 'Menghapus partisi memaksa Athena memindai seluruh data di tiap query sehingga biaya melonjak.' },
      { en: 'Copying IoT archives to DynamoDB is far more expensive and unnecessary for Athena S3 queries.', id: 'Menyalin arsip IoT ke DynamoDB jauh lebih mahal dan tidak diperlukan.' }
    ],
    keywords: [
      ['predictable prefixes', 'pola partisi tanggal/jam terprediksi', 'Athena Partition Projection'],
      ['ZERO Glue Crawler or MSCK REPAIR overhead', 'hitung lokasi partisi di memori tanpa update katalog', 'Athena Partition Projection']
    ],
    tip: {
      en: 'Predictable S3 partition paths (dates/regions) with slow MSCK REPAIR/crawlers → Athena Partition Projection.',
      id: 'Pola partisi S3 terprediksi + MSCK REPAIR/crawler lambat → Athena Partition Projection.'
    }
  },
  {
    id: 'dea-d2-13',
    domain: 2,
    task: '2.2',
    q: {
      en: 'A big data team spins up transient Amazon EMR clusters for daily Spark and Hive jobs and terminates them once finished to save costs. However, every time a cluster terminates, the local Apache Hive metastore table definitions are lost and cannot be shared with Amazon Athena or Redshift Spectrum. What is the BEST solution?',
      id: 'Tim big data menyalakan cluster Amazon EMR sementara (transient) untuk job Spark dan Hive harian lalu mematikannya setelah selesai demi hemat biaya. Namun tiap cluster mati, definisi tabel di Apache Hive metastore lokal ikut hilang dan tidak bisa dibagi ke Amazon Athena atau Redshift Spectrum. Apa solusi TERBAIK?'
    },
    options: [
      { en: 'Keep the EMR cluster running 24/7 just to preserve the local Hive metastore.', id: 'Biarkan cluster EMR menyala 24/7 hanya demi menjaga Hive metastore lokal.' },
      { en: 'Store Hive DDL scripts in email attachments and re-run them manually on each new cluster.', id: 'Simpan skrip DDL Hive di lampiran email lalu jalankan ulang manual di tiap cluster baru.' },
      { en: 'Configure Amazon EMR to use AWS Glue Data Catalog as its external persistent Hive metastore, shared across EMR, Athena, Glue, and Redshift Spectrum.', id: 'Konfigurasikan Amazon EMR agar memakai AWS Glue Data Catalog sebagai external persistent Hive metastore yang dipakai bersama oleh EMR, Athena, Glue, dan Redshift Spectrum.' },
      { en: 'Move the Hive metastore into Amazon S3 Glacier Deep Archive.', id: 'Pindahkan Hive metastore ke Amazon S3 Glacier Deep Archive.' }
    ],
    answer: 2,
    why: {
      en: 'Configuring AWS Glue Data Catalog as the external metastore for EMR Spark and Hive persists table metadata independently of transient cluster lifecycles and immediately shares the exact same catalog with Athena, Glue, and Redshift Spectrum.',
      id: 'Memakai AWS Glue Data Catalog sebagai external metastore bagi EMR Spark dan Hive membuat metadata tabel tetap persisten meski cluster transient dimatikan, sekaligus langsung terbagi ke Athena, Glue, dan Redshift Spectrum.'
    },
    wrong: [
      { en: 'Keeping EMR running 24/7 wastes compute money and still does not share metadata with Athena/Spectrum.', id: 'Menyalakan EMR 24/7 memboroskan biaya compute dan tetap tidak berbagi katalog ke Athena/Spectrum.' },
      { en: 'Manually re-running DDL scripts is error-prone and adds operational toil.', id: 'Menjalankan skrip DDL secara manual rawan kesalahan dan menambah beban kerja.' },
      { en: '', id: '' },
      { en: 'Glacier Deep Archive is cold archive storage, not an active Hive metastore.', id: 'Glacier Deep Archive adalah arsip dingin, bukan metastore Hive aktif.' }
    ],
    keywords: [
      ['transient Amazon EMR clusters', 'cluster EMR mati setelah job selesai', 'External persistent metastore'],
      ['local Apache Hive metastore table definitions are lost', 'bagi katalog EMR + Athena + Spectrum', 'AWS Glue Data Catalog sebagai Hive metastore']
    ],
    tip: {
      en: 'Transient EMR clusters losing Hive metastore / sharing metadata with Athena & Spectrum → AWS Glue Data Catalog.',
      id: 'Cluster EMR sementara kehilangan Hive metastore / berbagi katalog ke Athena & Spectrum → AWS Glue Data Catalog.'
    }
  },
  {
    id: 'dea-d2-14',
    domain: 2,
    task: '2.2',
    q: {
      en: 'Multiple business units publish curated datasets across S3 and Redshift, but non-technical analysts struggle to search datasets by business glossary terms, see data owners, or request governed subscription access. Which AWS capability provides a centralized business data catalog?',
      id: 'Beberapa unit bisnis menerbitkan dataset olahan di S3 dan Redshift, tetapi analis non-teknis kesulitan mencari dataset memakai istilah glosarium bisnis, melihat pemilik data, atau mengajukan permintaan akses langganan yang tertata. Fitur AWS mana yang menyediakan katalog data bisnis terpusat?'
    },
    options: [
      { en: 'Amazon CloudWatch Log Groups', id: 'Amazon CloudWatch Log Groups' },
      { en: 'AWS Glue Crawlers alone', id: 'AWS Glue Crawlers saja' },
      { en: 'Amazon Route 53 Private Hosted Zones', id: 'Amazon Route 53 Private Hosted Zones' },
      { en: 'Amazon SageMaker Catalog (in Amazon SageMaker Unified Studio, built on Amazon DataZone)', id: 'Amazon SageMaker Catalog (di Amazon SageMaker Unified Studio, dibangun di atas Amazon DataZone)' }
    ],
    answer: 3,
    why: {
      en: 'While AWS Glue Data Catalog is a technical catalog (schemas, partitions, S3 paths), Amazon SageMaker Catalog (built on Amazon DataZone within SageMaker Unified Studio) is a business data catalog providing business glossaries, metadata forms, search, and governed publish/subscribe workflows.',
      id: 'Sementara AWS Glue Data Catalog adalah katalog teknis (skema, partisi, jalur S3), Amazon SageMaker Catalog (dibangun di atas Amazon DataZone di SageMaker Unified Studio) adalah katalog data bisnis lengkap dengan glosarium bisnis, pencarian aset, dan alur publikasi/persetujuan langganan.'
    },
    wrong: [
      { en: 'CloudWatch Log Groups store application and operational logs, not a business data catalog.', id: 'CloudWatch Log Groups menyimpan log aplikasi, bukan katalog data bisnis.' },
      { en: 'Glue Crawlers populate technical table schemas in Glue Data Catalog; they do not provide business glossaries or subscription approval workflows.', id: 'Glue Crawlers hanya mengisi skema teknis di Glue Data Catalog tanpa glosarium bisnis atau alur persetujuan langganan.' },
      { en: 'Route 53 manages DNS records, not business data cataloging.', id: 'Route 53 adalah layanan DNS, bukan katalog data bisnis.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['business glossary terms', 'istilah bisnis & penemuan aset', 'Amazon SageMaker Catalog'],
      ['centralized business data catalog', 'katalog bisnis (bukan sekadar teknis)', 'Amazon SageMaker Catalog (DataZone / Unified Studio)']
    ],
    tip: {
      en: 'Technical catalog (schemas/partitions) → AWS Glue Data Catalog. Business catalog (glossary/discovery/subscriptions) → Amazon SageMaker Catalog.',
      id: 'Katalog teknis (skema/partisi) → AWS Glue Data Catalog. Katalog bisnis (glosarium/langganan) → Amazon SageMaker Catalog.'
    }
  },
  {
    id: 'dea-d2-15',
    domain: 2,
    task: '2.2',
    q: {
      en: 'An S3 data lake prefix receives 10 GB of new Parquet files every day, and occasionally a new optional column is added to the schema. The team runs an AWS Glue Crawler daily to keep the Glue Data Catalog updated, but scanning the entire multi-terabyte history takes too long and costs too much. How should the data engineer optimize the crawler?',
      id: 'Sebuah prefix data lake S3 menerima 10 GB file Parquet baru setiap hari, dan kadang ada kolom opsional baru ditambahkan ke skema. Tim menjalankan AWS Glue Crawler harian agar Glue Data Catalog tetap mutakhir, tetapi memindai seluruh riwayat multi-terabyte terlalu lama dan mahal. Bagaimana data engineer mengoptimalkan crawler tersebut?'
    },
    options: [
      { en: 'Configure the Glue Crawler to perform incremental crawls (crawl new folders only or S3 event-based crawls) and set the schema change policy to update the table definition without deleting columns.', id: 'Konfigurasikan Glue Crawler untuk melakukan incremental crawl (crawl folder baru saja atau berbasis S3 event) dan atur schema change policy agar memperbarui definisi tabel tanpa menghapus kolom.' },
      { en: 'Delete and recreate the entire Glue Data Catalog database before every daily run.', id: 'Hapus dan buat ulang seluruh database Glue Data Catalog sebelum setiap jadwal harian.' },
      { en: 'Switch the crawler to scan Amazon S3 Glacier Deep Archive instead of S3 Standard.', id: 'Ubah crawler agar memindai Amazon S3 Glacier Deep Archive alih-alih S3 Standard.' },
      { en: 'Convert all Parquet files to CSV so the crawler runs faster.', id: 'Konversi seluruh file Parquet menjadi CSV agar crawler berjalan lebih cepat.' }
    ],
    answer: 0,
    why: {
      en: 'Enabling incremental crawls (Crawl new folders only or S3 Event Notifications-driven crawls) avoids re-scanning historical terabytes, drastically reducing crawler runtime and DPU cost while still picking up new partitions and schema updates.',
      id: 'Mengaktifkan incremental crawl (hanya folder baru atau pemicu S3 Event) mencegah crawler memindai ulang terabyte file lama sehingga menghemat waktu dan biaya DPU sembari tetap menangkap partisi dan kolom baru.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'Deleting and recreating the catalog forces a full rescan and breaks Lake Formation permissions and downstream jobs.', id: 'Menghapus dan membuat ulang katalog memaksa scan penuh dan merusak izin Lake Formation serta job hilir.' },
      { en: 'Glue Crawlers cannot crawl archived Glacier Deep Archive objects directly without restoring them.', id: 'Glue Crawlers tidak bisa memindai objek Glacier Deep Archive tanpa proses restore.' },
      { en: 'CSV lacks embedded schema metadata and makes crawling slower and less accurate than Parquet.', id: 'CSV tidak punya metadata skema tertanam sehingga lebih lambat dan kurang akurat dibanding Parquet.' }
    ],
    keywords: [
      ['scanning the entire multi-terabyte history takes too long', 'hindari full scan crawler berulang', 'Glue Crawler incremental crawl (new folders / S3 events)'],
      ['new optional column is added', 'tangkap evolusi kolom', 'Schema change policy (update table definition)']
    ],
    tip: {
      en: 'Speed up & cut cost of AWS Glue Crawlers on growing S3 lakes → Incremental crawls (new folders / S3 event-based).',
      id: 'Percepat & hemat biaya AWS Glue Crawler di S3 besar → Incremental crawl (folder baru / S3 event).'
    }
  },
  {
    id: 'dea-d2-16',
    domain: 2,
    task: '2.2',
    q: {
      en: 'A legacy ERP system exports pipe-delimited log files with a custom multi-line header format into Amazon S3. The built-in AWS Glue Crawler classifiers misinterpret the schema as a single string column. How should the data engineer enable the Glue Crawler to parse and catalog these files accurately?',
      id: 'Sebuah sistem ERP legacy mengekspor file log berpemisah pipa (pipe-delimited) dengan format header multi-baris kustom ke Amazon S3. Classifier bawaan AWS Glue Crawler salah membaca skema sebagai satu kolom string. Bagaimana data engineer membuat Glue Crawler mem-parsing dan mengatalog file ini secara akurat?'
    },
    options: [
      { en: 'Disable the Glue Data Catalog and store schemas in Amazon SNS topics.', id: 'Matikan Glue Data Catalog dan simpan skema di topik Amazon SNS.' },
      { en: 'Create a custom classifier (Grok or custom CSV classifier with pipe delimiter and header options) and attach it to the AWS Glue Crawler.', id: 'Buat custom classifier (Grok atau custom CSV classifier dengan pemisah pipa dan opsi header) lalu pasang pada AWS Glue Crawler.' },
      { en: 'Enable Amazon S3 Transfer Acceleration on the bucket.', id: 'Aktifkan Amazon S3 Transfer Acceleration pada bucket.' },
      { en: 'Switch the Glue Crawler to run on Amazon MemoryDB.', id: 'Pindahkan Glue Crawler agar berjalan di Amazon MemoryDB.' }
    ],
    answer: 1,
    why: {
      en: 'AWS Glue Crawlers support custom classifiers (Grok patterns, XML, JSON path, and custom CSV delimiters/headers) that are evaluated before built-in classifiers so non-standard file formats are accurately cataloged.',
      id: 'AWS Glue Crawlers mendukung custom classifiers (pola Grok, XML, JSON, dan custom CSV delimiter/header) yang dievaluasi sebelum classifier bawaan agar format file tidak standar terkatalog secara akurat.'
    },
    wrong: [
      { en: 'Amazon SNS is a messaging service and cannot store table catalog schemas.', id: 'Amazon SNS adalah layanan pesan pub/sub, bukan penyimpan skema katalog tabel.' },
      { en: '', id: '' },
      { en: 'S3 Transfer Acceleration speeds up long-distance uploads; it does not affect schema parsing.', id: 'S3 Transfer Acceleration mempercepat upload jarak jauh, tidak memengaruhi parsing skema.' },
      { en: 'MemoryDB is an in-memory key-value database and cannot execute Glue Crawlers.', id: 'MemoryDB adalah database in-memory, bukan tempat menjalankan Glue Crawler.' }
    ],
    keywords: [
      ['custom multi-line header format', 'format file kustom tak dikenali classifier bawaan', 'AWS Glue Custom Classifier (Grok / custom CSV)'],
      ['Glue Crawler', 'pasang classifier kustom ke crawler', 'Custom classifier di AWS Glue']
    ],
    tip: {
      en: 'Non-standard log/CSV format misread by Glue Crawler → attach a Glue Custom Classifier (Grok / custom CSV).',
      id: 'Format log/CSV kustom salah dibaca Glue Crawler → buat & pasang Glue Custom Classifier (Grok / custom CSV).'
    }
  },
  {
    id: 'dea-d2-17',
    domain: 2,
    task: '2.2',
    q: {
      en: 'An AWS Glue Crawler needs to catalog tables from an on-premises Oracle database reachable over AWS Direct Connect and also from a private Amazon Aurora PostgreSQL cluster. How should the data engineer store reusable connection details (JDBC URL, VPC subnets, security groups, and Secrets Manager credentials) for both crawlers and Glue ETL jobs?',
      id: 'Sebuah AWS Glue Crawler perlu mengatalog tabel dari database Oracle on-premises yang terjangkau lewat AWS Direct Connect serta dari cluster Amazon Aurora PostgreSQL privat. Bagaimana data engineer menyimpan detail koneksi yang bisa dipakai ulang (JDBC URL, subnet VPC, security group, dan kredensial Secrets Manager) untuk crawler maupun job Glue ETL?'
    },
    options: [
      { en: 'Hardcode JDBC URLs and plaintext passwords inside every PySpark script.', id: 'Tulis langsung JDBC URL dan password plaintext di dalam tiap skrip PySpark.' },
      { en: 'Store JDBC passwords as public tags on the S3 data lake bucket.', id: 'Simpan password JDBC sebagai tag publik di bucket S3 data lake.' },
      { en: 'Define reusable AWS Glue Connections referencing AWS Secrets Manager credentials and the private VPC/subnet/security group configuration.', id: 'Buat AWS Glue Connections yang bisa dipakai ulang dengan mereferensikan kredensial AWS Secrets Manager serta konfigurasi VPC/subnet/security group privat.' },
      { en: 'Put the database credentials inside an Amazon CloudFront response header policy.', id: 'Taruh kredensial database di dalam response header policy Amazon CloudFront.' }
    ],
    answer: 2,
    why: {
      en: 'AWS Glue Connections centralize source/target connection metadata—including JDBC URLs, VPC networking (subnets and security groups), and Secrets Manager credential references—so crawlers and ETL jobs can reuse them securely.',
      id: 'AWS Glue Connections memusatkan metadata koneksi sumber/target—termasuk JDBC URL, jaringan VPC (subnet & security group), serta referensi kredensial Secrets Manager—agar aman dipakai ulang oleh crawler dan job ETL.'
    },
    wrong: [
      { en: 'Hardcoding plaintext passwords in scripts is insecure and creates maintenance overhead during rotation.', id: 'Menulis password plaintext di skrip tidak aman dan menyulitkan rotasi kredensial.' },
      { en: 'S3 bucket tags are not encrypted secret stores and should never hold passwords.', id: 'Tag bucket S3 bukan tempat penyimpanan rahasia terenkripsi.' },
      { en: '', id: '' },
      { en: 'CloudFront header policies are for CDN HTTP responses, not database connectivity.', id: 'Header policy CloudFront untuk respons HTTP CDN, bukan koneksi database.' }
    ],
    keywords: [
      ['reusable connection details', 'metadata koneksi sumber/target terpusat', 'AWS Glue Connections'],
      ['Secrets Manager credentials', 'koneksi JDBC privat & aman', 'Glue Connection + Secrets Manager + VPC']
    ],
    tip: {
      en: 'Reusable JDBC/Kafka/VPC source & target metadata for Glue crawlers & jobs → AWS Glue Connections (+ Secrets Manager).',
      id: 'Metadata koneksi JDBC/Kafka/VPC reusable untuk crawler & job Glue → AWS Glue Connections (+ Secrets Manager).'
    }
  },
  {
    id: 'dea-d2-18',
    domain: 2,
    task: '2.2',
    q: {
      en: 'After an ETL job writes two new daily partitions (dt=2026-06-01 and dt=2026-06-02) into an existing Hive-partitioned S3 table that does NOT use Partition Projection, an analyst runs a query in Amazon Athena and sees zero rows for those two days. What is the FASTEST, lowest-cost way to register just those two specific partitions in the Glue Data Catalog?',
      id: 'Setelah job ETL menulis dua partisi harian baru (dt=2026-06-01 dan dt=2026-06-02) ke tabel S3 berpartisi Hive yang TIDAK memakai Partition Projection, seorang analis menjalankan query di Amazon Athena dan tidak melihat baris untuk kedua hari itu. Apa cara TERCEPAT dan termurah untuk mendaftarkan hanya dua partisi spesifik tersebut ke Glue Data Catalog?'
    },
    options: [
      { en: 'Re-run an AWS Glue Crawler across the entire 50 TB S3 bucket.', id: 'Jalankan ulang AWS Glue Crawler pada seluruh bucket S3 berukuran 50 TB.' },
      { en: 'Copy all 50 TB of data into a brand new S3 bucket.', id: 'Salin seluruh 50 TB data ke bucket S3 yang benar-benar baru.' },
      { en: 'Export the table to Amazon Redshift and UNLOAD it back to S3.', id: 'Ekspor tabel ke Amazon Redshift lalu UNLOAD kembali ke S3.' },
      { en: 'Run ALTER TABLE ... ADD IF NOT EXISTS PARTITION in Athena (or call the Glue BatchCreatePartition API from the pipeline) for those two specific partition paths.', id: 'Jalankan ALTER TABLE ... ADD IF NOT EXISTS PARTITION di Athena (atau panggil API Glue BatchCreatePartition dari pipeline) khusus untuk kedua jalur partisi tersebut.' }
    ],
    answer: 3,
    why: {
      en: 'When you already know the exact newly written partition paths, ALTER TABLE ADD PARTITION (or AWS Glue BatchCreatePartition API) registers them in milliseconds at near-zero cost without listing S3 prefixes like MSCK REPAIR TABLE or scanning with a crawler.',
      id: 'Saat jalur partisi baru sudah diketahui pasti, ALTER TABLE ADD PARTITION (atau API Glue BatchCreatePartition) mendaftarkannya dalam milidetik hampir gratis tanpa perlu listing seluruh S3 seperti MSCK REPAIR TABLE atau biaya crawler.'
    },
    wrong: [
      { en: 'Full crawling a 50 TB bucket wastes DPU time and money just to register two known partitions.', id: 'Full crawl bucket 50 TB membuang waktu dan biaya DPU hanya untuk dua partisi yang sudah diketahui.' },
      { en: 'Copying 50 TB does not even register partitions and incurs huge S3 request/storage costs.', id: 'Menyalin 50 TB tetap tidak mendaftarkan partisi dan memicu biaya besar.' },
      { en: 'Loading and unloading 50 TB through Redshift is wildly expensive and slow.', id: 'Memuat dan UNLOAD 50 TB lewat Redshift sangat mahal dan lambat.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['two new daily partitions', 'jalur partisi baru sudah diketahui pasti', 'ALTER TABLE ADD PARTITION / Glue BatchCreatePartition'],
      ['FASTEST, lowest-cost way', 'tanpa full crawl atau scan S3', 'ALTER TABLE ADD IF NOT EXISTS PARTITION']
    ],
    tip: {
      en: 'Known new partitions → ALTER TABLE ADD PARTITION / BatchCreatePartition. Predictable pattern → Partition Projection.',
      id: 'Partisi baru sudah tahu path-nya → ALTER TABLE ADD PARTITION. Pola terprediksi → Partition Projection.'
    }
  },
  {
    id: 'dea-d2-19',
    domain: 2,
    task: '2.2',
    q: {
      en: 'Three different teams query the exact same curated Amazon S3 Parquet datasets using Amazon Athena, Amazon EMR Spark, and Amazon Redshift Spectrum. The organization wants a single technical metadata catalog so schema updates appear consistently across all three engines without duplicating table definitions. Which service should they standardize on?',
      id: 'Tiga tim berbeda men-query dataset Parquet Amazon S3 olahan yang sama persis memakai Amazon Athena, Amazon EMR Spark, dan Amazon Redshift Spectrum. Organisasi menginginkan satu katalog metadata teknis terpusat agar pembaruan skema muncul konsisten di ketiga engine tanpa menduplikasi definisi tabel. Layanan mana yang harus dijadikan standar?'
    },
    options: [
      { en: 'AWS Glue Data Catalog', id: 'AWS Glue Data Catalog' },
      { en: 'Amazon DynamoDB Global Tables', id: 'Amazon DynamoDB Global Tables' },
      { en: 'AWS Systems Manager Parameter Store', id: 'AWS Systems Manager Parameter Store' },
      { en: 'Amazon ElastiCache for Valkey', id: 'Amazon ElastiCache for Valkey' }
    ],
    answer: 0,
    why: {
      en: 'AWS Glue Data Catalog is the unified serverless technical metadata repository natively integrated with Amazon Athena, Amazon EMR, AWS Glue, AWS Lake Formation, and Amazon Redshift Spectrum.',
      id: 'AWS Glue Data Catalog adalah repositori metadata teknis serverless terpadu yang terintegrasi native dengan Amazon Athena, Amazon EMR, AWS Glue, AWS Lake Formation, dan Amazon Redshift Spectrum.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'DynamoDB is an operational NoSQL database, not a shared analytics metadata catalog for Athena/EMR/Spectrum.', id: 'DynamoDB adalah database NoSQL operasional, bukan katalog metadata analitik untuk Athena/EMR/Spectrum.' },
      { en: 'Parameter Store stores configuration key-value strings, not Hive/Iceberg table schemas.', id: 'Parameter Store menyimpan string konfigurasi, bukan skema tabel Hive/Iceberg.' },
      { en: 'ElastiCache is an in-memory cache and cannot act as the shared metadata catalog for Athena and Redshift Spectrum.', id: 'ElastiCache adalah cache in-memory, bukan katalog metadata untuk Athena dan Redshift Spectrum.' }
    ],
    keywords: [
      ['Amazon Athena, Amazon EMR Spark, and Amazon Redshift Spectrum', 'multi-engine baca data lake S3 yang sama', 'AWS Glue Data Catalog'],
      ['single technical metadata catalog', 'repositori metadata teknis terpusat', 'AWS Glue Data Catalog']
    ],
    tip: {
      en: 'Shared technical metadata catalog across Athena + EMR + Glue + Redshift Spectrum → AWS Glue Data Catalog.',
      id: 'Katalog metadata teknis bersama untuk Athena + EMR + Glue + Redshift Spectrum → AWS Glue Data Catalog.'
    }
  },
  {
    id: 'dea-d2-20',
    domain: 2,
    task: '2.3',
    q: {
      en: 'A data engineer needs to load 400 GB of daily sales records from Amazon S3 into an Amazon Redshift cluster with 16 compute slices as quickly as possible while guaranteeing that only an exact approved list of files is loaded (avoiding partial or stray files in the same S3 prefix). Which approach follows Redshift best practices?',
      id: 'Seorang data engineer perlu memuat 400 GB data penjualan harian dari Amazon S3 ke cluster Amazon Redshift dengan 16 compute slices secepat mungkin sambil memastikan hanya daftar file resmi yang dimuat (menghindari file parsial atau nyasar di prefix S3 yang sama). Pendekatan mana yang mengikuti best practice Redshift?'
    },
    options: [
      { en: 'Combine all 400 GB into one uncompressed CSV file and run sequential INSERT statements.', id: 'Gabungkan seluruh 400 GB menjadi satu file CSV tanpa kompresi lalu jalankan pernyataan INSERT berurutan.' },
      { en: 'Split the data into compressed files (e.g., Parquet or Gzip/Zstd) whose count is a multiple of the 16 slices, list the exact S3 URIs in a JSON manifest file, and run Redshift COPY with the MANIFEST option.', id: 'Pecah data menjadi file terkompresi (mis. Parquet atau Gzip/Zstd) berjumlah kelipatan 16 slices, daftarkan URI S3 pastinya di file JSON manifest, lalu jalankan Redshift COPY dengan opsi MANIFEST.' },
      { en: 'Run Redshift UNLOAD from S3 into the Redshift table.', id: 'Jalankan Redshift UNLOAD dari S3 ke dalam tabel Redshift.' },
      { en: 'Stream the 400 GB batch through Amazon SNS into Redshift.', id: 'Alirkan batch 400 GB melalui Amazon SNS ke Redshift.' }
    ],
    answer: 1,
    why: {
      en: 'Redshift COPY loads files in parallel across all cluster slices—splitting compressed input files into multiples of the slice count maximizes parallelism, and a JSON manifest file ensures exact, deterministic file loading without picking up stray objects.',
      id: 'Redshift COPY memuat file secara paralel lintas seluruh slices cluster—memecah file terkompresi menjadi kelipatan jumlah slice memaksimalkan paralelisme, dan JSON manifest memastikan hanya file resmi yang dimuat tanpa file nyasar.'
    },
    wrong: [
      { en: 'One giant file forces single-slice loading and sequential INSERT statements are orders of magnitude slower than COPY.', id: 'Satu file raksasa menghilangkan paralelisme dan INSERT berurutan jauh lebih lambat dibanding COPY.' },
      { en: '', id: '' },
      { en: 'UNLOAD exports data from Redshift to S3; COPY loads data from S3 into Redshift.', id: 'UNLOAD mengekspor data dari Redshift ke S3; untuk memuat masuk harus memakai COPY.' },
      { en: 'Amazon SNS is a pub/sub notification service, not a 400 GB bulk loader for Redshift.', id: 'Amazon SNS adalah layanan notifikasi pub/sub, bukan pemuat massal 400 GB ke Redshift.' }
    ],
    keywords: [
      ['16 compute slices as quickly as possible', 'muat paralel lintas slices', 'COPY + split files kelipatan slices'],
      ['exact approved list of files', 'hindari file nyasar di prefix S3', 'Redshift COPY dengan JSON MANIFEST']
    ],
    tip: {
      en: 'Fastest deterministic bulk load S3 → Redshift: COPY + compressed split files (multiple of slices) + MANIFEST.',
      id: 'Muat massal S3 → Redshift tercepat & akurat: COPY + file terpecah terkompresi (kelipatan slices) + MANIFEST.'
    }
  },
  {
    id: 'dea-d2-21',
    domain: 2,
    task: '2.3',
    q: {
      en: 'After running nightly aggregations in Amazon Redshift, a team must export 150 GB of curated summary rows back to an Amazon S3 data lake in Apache Parquet format partitioned by region so Amazon Athena and SageMaker AI can consume them efficiently. Which Redshift command should they use?',
      id: 'Setelah menjalankan agregasi malam hari di Amazon Redshift, sebuah tim harus mengekspor 150 GB baris ringkasan olahan kembali ke data lake Amazon S3 dalam format Apache Parquet yang dipartisi menurut region agar Amazon Athena dan SageMaker AI bisa memakainya secara efisien. Perintah Redshift mana yang harus digunakan?'
    },
    options: [
      { en: 'COPY ... FORMAT AS PARQUET', id: 'COPY ... FORMAT AS PARQUET' },
      { en: 'VACUUM TO S3', id: 'VACUUM TO S3' },
      { en: 'UNLOAD (... SELECT ...) TO \'s3://...\' FORMAT AS PARQUET PARTITION BY (region)', id: 'UNLOAD (... SELECT ...) TO \'s3://...\' FORMAT AS PARQUET PARTITION BY (region)' },
      { en: 'ANALYZE COMPRESSION TO S3', id: 'ANALYZE COMPRESSION TO S3' }
    ],
    answer: 2,
    why: {
      en: 'The Redshift UNLOAD command exports SELECT query results in parallel across slices directly to Amazon S3, natively supporting FORMAT AS PARQUET and PARTITION BY clauses.',
      id: 'Perintah Redshift UNLOAD mengekspor hasil query SELECT secara paralel lintas slices langsung ke Amazon S3 dengan dukungan native FORMAT AS PARQUET dan PARTITION BY.'
    },
    wrong: [
      { en: 'COPY imports data from S3 into Redshift, the opposite direction.', id: 'COPY memuat data dari S3 masuk ke Redshift, arah yang berlawanan.' },
      { en: 'VACUUM reclaims space and re-sorts Redshift tables; it does not export files to S3.', id: 'VACUUM hanya merapikan ruang dan urutan tabel Redshift, bukan ekspor ke S3.' },
      { en: '', id: '' },
      { en: 'ANALYZE COMPRESSION recommends column compression encodings rather than exporting data.', id: 'ANALYZE COMPRESSION hanya merekomendasikan encoding kompresi kolom.' }
    ],
    keywords: [
      ['export 150 GB of curated summary rows back to an Amazon S3', 'ekspor paralel dari Redshift ke S3', 'Redshift UNLOAD'],
      ['Apache Parquet format partitioned by region', 'format Parquet + partisi langsung saat ekspor', 'UNLOAD ... FORMAT AS PARQUET PARTITION BY']
    ],
    tip: {
      en: 'S3 → Redshift = COPY. Redshift → S3 (parallel Parquet + partitioned) = UNLOAD.',
      id: 'S3 → Redshift = COPY. Redshift → S3 (Parquet paralel + partisi) = UNLOAD.'
    }
  },
  {
    id: 'dea-d2-22',
    domain: 2,
    task: '2.3',
    q: {
      en: 'A clickstream data lake stores raw JSON files in Amazon S3. Data is queried frequently for the first 30 days, occasionally over the next 60 days (with instant millisecond retrieval required), archived for 5 years for compliance (12-hour retrieval acceptable), and must be permanently deleted after 5 years. What is the MOST cost-effective automated way to manage this lifecycle?',
      id: 'Sebuah data lake clickstream menyimpan file JSON mentah di Amazon S3. Data sering di-query selama 30 hari pertama, sesekali selama 60 hari berikutnya (butuh akses instan milidetik), diarsipkan 5 tahun untuk kepatuhan (waktu ambil 12 jam boleh), dan wajib dihapus permanen setelah 5 tahun. Apa cara otomatis PALING hemat biaya untuk mengelola siklus hidup ini?'
    },
    options: [
      { en: 'Keep all files in S3 Standard for 5 years and run a monthly manual script to delete old folders.', id: 'Simpan semua file di S3 Standard selama 5 tahun lalu jalankan skrip manual bulanan untuk menghapus folder lama.' },
      { en: 'Move files straight to S3 Glacier Deep Archive on day 1.', id: 'Pindahkan file langsung ke S3 Glacier Deep Archive sejak hari ke-1.' },
      { en: 'Enable S3 Cross-Region Replication to automatically delete files after 5 years.', id: 'Aktifkan S3 Cross-Region Replication agar file otomatis terhapus setelah 5 tahun.' },
      { en: 'Configure S3 Lifecycle policies: S3 Standard (0–30d) → S3 Standard-IA or Glacier Instant Retrieval (30–90d) → S3 Glacier Deep Archive (90d–5yr) → Expiration after 5 years.', id: 'Konfigurasikan S3 Lifecycle policies: S3 Standard (0–30 hari) → S3 Standard-IA atau Glacier Instant Retrieval (30–90 hari) → S3 Glacier Deep Archive (90 hari–5 tahun) → Expiration setelah 5 tahun.' }
    ],
    answer: 3,
    why: {
      en: 'S3 Lifecycle policies automate both storage-class transitions (matching each access/retrieval SLA at lowest cost down to Glacier Deep Archive) and permanent object expiration after the 5-year legal retention period.',
      id: 'S3 Lifecycle policies mengotomasi perpindahan kelas penyimpanan (sesuai SLA akses & waktu ambil dengan biaya termurah hingga Glacier Deep Archive) sekaligus penghapusan permanen (Expiration) setelah 5 tahun.'
    },
    wrong: [
      { en: 'Keeping 5 years of data in S3 Standard is far more expensive than tiering to IA/Glacier, and manual scripts add ops toil.', id: 'Menyimpan 5 tahun di S3 Standard jauh lebih mahal dan skrip manual menambah beban operasional.' },
      { en: 'Glacier Deep Archive has 12–48 hour retrieval times and a 180-day minimum storage charge, breaking the first 90 days of active/instant access.', id: 'Glacier Deep Archive butuh 12–48 jam untuk diambil dan ada minimum 180 hari sehingga melanggar syarat akses aktif 90 hari pertama.' },
      { en: 'CRR replicates objects to another Region; it does not transition storage tiers by age or expire old data.', id: 'CRR menyalin objek ke Region lain, bukan mengelola transisi kelas dan kedaluwarsa berdasarkan umur.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['first 30 days', 'next 60 days', 'S3 Lifecycle Transition rules'],
      ['permanently deleted after 5 years', 'hapus otomatis sesuai umur', 'S3 Lifecycle Expiration (+ Glacier Deep Archive)']
    ],
    tip: {
      en: 'Automated S3 storage tiering by age + permanent deletion at age limit → S3 Lifecycle Transition & Expiration.',
      id: 'Perpindahan kelas S3 otomatis + hapus permanen berdasarkan umur → S3 Lifecycle Transition & Expiration.'
    }
  },
  {
    id: 'dea-d2-23',
    domain: 2,
    task: '2.3',
    q: {
      en: 'An IoT session table in Amazon DynamoDB grows by 20 million items per day, and items are only needed in DynamoDB for 14 days before being archived to Amazon S3 for historical analytics. The team wants expired items deleted automatically with ZERO write capacity unit (WCU) consumption. What should they configure?',
      id: 'Sebuah tabel sesi IoT di Amazon DynamoDB bertambah 20 juta item per hari, dan item hanya diperlukan di DynamoDB selama 14 hari sebelum diarsipkan ke Amazon S3 untuk analitik historis. Tim ingin item kadaluwarsa dihapus otomatis dengan konsumsi write capacity unit (WCU) NOL. Apa yang harus mereka konfigurasi?'
    },
    options: [
      { en: 'Enable Amazon DynamoDB Time to Live (TTL) on a Unix epoch expiration timestamp attribute, and attach DynamoDB Streams → Lambda/Firehose to archive TTL-deleted items to S3.', id: 'Aktifkan Amazon DynamoDB Time to Live (TTL) pada atribut timestamp epoch Unix kedaluwarsa, lalu sambungkan DynamoDB Streams → Lambda/Firehose untuk mengarsipkan item terhapus TTL ke S3.' },
      { en: 'Schedule an AWS Glue job every night to scan the DynamoDB table and call BatchWriteItem DeleteRequest.', id: 'Jadwalkan job AWS Glue tiap malam untuk men-scan tabel DynamoDB dan memanggil BatchWriteItem DeleteRequest.' },
      { en: 'Create an S3 Lifecycle rule pointing directly to the DynamoDB table.', id: 'Buat aturan S3 Lifecycle yang mengarah langsung ke tabel DynamoDB.' },
      { en: 'Drop and recreate the DynamoDB table every 14 days.', id: 'Hapus dan buat ulang tabel DynamoDB setiap 14 hari.' }
    ],
    answer: 0,
    why: {
      en: 'DynamoDB TTL automatically deletes expired items in the background at zero WCU cost, and TTL delete events appear in DynamoDB Streams (tagged with principalId dynamodb.amazonaws.com) so Lambda/Firehose can seamlessly archive them to S3.',
      id: 'DynamoDB TTL menghapus item kadaluwarsa otomatis di latar belakang tanpa biaya WCU, dan event penghapusan TTL masuk ke DynamoDB Streams sehingga Lambda/Firehose bisa langsung mengarsipkannya ke S3.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'Scanning and calling DeleteRequest consumes massive RCU and WCU capacity and incurs Glue costs.', id: 'Scan dan DeleteRequest memakan RCU dan WCU sangat besar plus biaya Glue.' },
      { en: 'S3 Lifecycle rules only apply to S3 buckets, not DynamoDB tables.', id: 'S3 Lifecycle hanya berlaku untuk bucket S3, bukan tabel DynamoDB.' },
      { en: 'Dropping the table wipes recent 1–13 day active sessions as well, causing data loss.', id: 'Menghapus tabel ikut memusnahkan sesi aktif 1–13 hari terakhir.' }
    ],
    keywords: [
      ['deleted automatically with ZERO write capacity unit (WCU) consumption', 'hapus otomatis gratis WCU di DynamoDB', 'DynamoDB TTL'],
      ['archived to Amazon S3', 'tangkap event hapus TTL untuk arsip', 'DynamoDB TTL + DynamoDB Streams → S3']
    ],
    tip: {
      en: 'Auto-delete expired DynamoDB items at zero WCU cost (+ archive to S3) → DynamoDB TTL (+ DynamoDB Streams).',
      id: 'Hapus otomatis item kadaluwarsa DynamoDB gratis WCU (+ arsip S3) → DynamoDB TTL (+ DynamoDB Streams).'
    }
  },
  {
    id: 'dea-d2-24',
    domain: 2,
    task: '2.3',
    q: {
      en: 'A European consumer app stores 100 TB of user click history in an Amazon S3 data lake. Under GDPR right-to-be-forgotten rules, when a user requests deletion, all rows for that user_id must be removed cleanly across historical partitions within 7 days without manually rewriting hundreds of immutable Parquet files via custom scripts. Which design handles legal row deletion BEST?',
      id: 'Sebuah aplikasi konsumen di Eropa menyimpan 100 TB riwayat klik pengguna di data lake Amazon S3. Di bawah aturan GDPR right-to-be-forgotten, saat pengguna meminta penghapusan, semua baris untuk user_id tersebut harus dihapus bersih di seluruh partisi historis dalam 7 hari tanpa menulis ulang ratusan file Parquet secara manual dengan skrip kustom. Desain mana yang menangani penghapusan baris legal ini TERBAIK?'
    },
    options: [
      { en: 'Store the data as plain Gzip CSV files and use S3 Lifecycle expiration on the entire bucket.', id: 'Simpan data sebagai file CSV Gzip biasa lalu pakai S3 Lifecycle expiration pada seluruh bucket.' },
      { en: 'Store the dataset as Apache Iceberg tables in S3 (or S3 Tables), execute SQL DELETE/MERGE statements by user_id in Athena/Glue/EMR, and expire/vacuum old snapshots so deleted records are physically purged.', id: 'Simpan dataset sebagai tabel Apache Iceberg di S3 (atau S3 Tables), jalankan perintah SQL DELETE/MERGE berdasarkan user_id di Athena/Glue/EMR, lalu expire/vacuum snapshot lama agar record benar-benar terhapus fisik.' },
      { en: 'Enable S3 Object Lock in Compliance mode for 10 years on the click history bucket.', id: 'Aktifkan S3 Object Lock mode Compliance selama 10 tahun pada bucket riwayat klik.' },
      { en: 'Run AWS Glue Crawlers with the DeleteBehavior set to LOG.', id: 'Jalankan AWS Glue Crawlers dengan pengaturan DeleteBehavior ke LOG.' }
    ],
    answer: 1,
    why: {
      en: 'Apache Iceberg natively supports transactional SQL DELETE/MERGE statements on S3 data lakes. Running DELETE followed by expiring/vacuuming old snapshots physically removes the deleted user’s data files to satisfy GDPR erasure.',
      id: 'Apache Iceberg secara native mendukung SQL DELETE/MERGE transaksional di data lake S3. Menjalankan DELETE dilanjutkan expire/vacuum snapshot lama memastikan file data pengguna benar-benar terhapus fisik sesuai aturan GDPR.'
    },
    wrong: [
      { en: 'S3 Lifecycle expires whole objects by age, not individual user_id rows inside shared files.', id: 'S3 Lifecycle menghapus seluruh file berdasarkan umur, bukan baris user_id tertentu.' },
      { en: '', id: '' },
      { en: 'S3 Object Lock Compliance mode PREVENTS deletion for 10 years, directly violating GDPR erasure requests.', id: 'S3 Object Lock Compliance justru MELARANG penghapusan selama 10 tahun sehingga melanggar GDPR.' },
      { en: 'Glue Crawler DeleteBehavior only affects catalog metadata when S3 folders disappear, not row-level deletion.', id: 'DeleteBehavior Glue Crawler hanya mengatur metadata katalog, bukan menghapus baris data.' }
    ],
    keywords: [
      ['GDPR right-to-be-forgotten', 'hapus baris spesifik patuh regulasi di S3', 'Apache Iceberg DELETE + expire/vacuum snapshots'],
      ['removed cleanly across historical partitions', 'hapus level baris transaksional di data lake', 'Apache Iceberg / S3 Tables']
    ],
    tip: {
      en: 'GDPR row-level deletion in S3 data lake → Apache Iceberg DELETE/MERGE + expire/vacuum old snapshots.',
      id: 'Hapus baris GDPR di S3 data lake → Apache Iceberg DELETE/MERGE + expire/vacuum snapshot lama.'
    }
  },
  {
    id: 'dea-d2-25',
    domain: 2,
    task: '2.3',
    q: {
      en: 'An operations engineer accidentally runs a buggy ETL script that overwrites a critical curated Parquet dataset in Amazon S3 and deletes 500 objects. Which S3 feature must have been enabled beforehand to recover previous object versions and restore deleted objects immediately?',
      id: 'Seorang engineer operasional tidak sengaja menjalankan skrip ETL ber-bug yang menimpa dataset Parquet olahan penting di Amazon S3 dan menghapus 500 objek. Fitur S3 mana yang harus sudah diaktifkan sebelumnya agar versi objek lama dan objek terhapus dapat segera dipulihkan?'
    },
    options: [
      { en: 'Amazon S3 Intelligent-Tiering', id: 'Amazon S3 Intelligent-Tiering' },
      { en: 'Amazon S3 Transfer Acceleration', id: 'Amazon S3 Transfer Acceleration' },
      { en: 'Amazon S3 Versioning', id: 'Amazon S3 Versioning' },
      { en: 'Amazon S3 Requester Pays', id: 'Amazon S3 Requester Pays' }
    ],
    answer: 2,
    why: {
      en: 'S3 Versioning preserves every version of an object when overwritten and places a delete marker instead of permanently erasing objects on standard delete calls, allowing instant recovery.',
      id: 'S3 Versioning menyimpan setiap versi objek saat tertimpa dan hanya menaruh delete marker saat dihapus biasa sehingga objek dan versi lama dapat langsung dipulihkan.'
    },
    wrong: [
      { en: 'Intelligent-Tiering optimizes storage class pricing based on access frequency; it does not keep overwritten versions.', id: 'Intelligent-Tiering hanya mengoptimalkan biaya kelas penyimpanan, bukan menyimpan versi lama objek.' },
      { en: 'Transfer Acceleration speeds up uploads over edge locations, not object recovery.', id: 'Transfer Acceleration hanya mempercepat upload, bukan memulihkan objek terhapus.' },
      { en: '', id: '' },
      { en: 'Requester Pays shifts download billing to requesters; it does not protect against overwrites or deletions.', id: 'Requester Pays memindahkan tagihan unduhan ke peminta, bukan proteksi hapus/timpa.' }
    ],
    keywords: [
      ['overwrites a critical curated Parquet dataset', 'proteksi penimpaan objek S3', 'Amazon S3 Versioning'],
      ['recover previous object versions and restore deleted objects', 'kembalikan versi & hapus delete marker', 'Amazon S3 Versioning']
    ],
    tip: {
      en: 'Protect S3 against accidental overwrite or delete → S3 Versioning (+ MFA Delete / Object Lock for stricter compliance).',
      id: 'Lindungi S3 dari timpa/hapus tak sengaja → S3 Versioning (+ Object Lock untuk WORM).'
    }
  },
  {
    id: 'dea-d2-26',
    domain: 2,
    task: '2.3',
    q: {
      en: 'A critical production Amazon DynamoDB table suffered accidental mass item corruption due to a faulty deployment 3 hours ago. The team needs to restore the table to its exact state 5 minutes before the deployment without affecting live production availability during restoration. Which DynamoDB feature enables this?',
      id: 'Sebuah tabel produksi kritis Amazon DynamoDB mengalami kerusakan data massal akibat deployment keliru 3 jam lalu. Tim perlu memulihkan tabel ke kondisi persis 5 menit sebelum deployment tanpa mengganggu ketersediaan produksi saat proses pemulihan. Fitur DynamoDB mana yang memungkinkan ini?'
    },
    options: [
      { en: 'DynamoDB Time to Live (TTL)', id: 'DynamoDB Time to Live (TTL)' },
      { en: 'DynamoDB Adaptive Capacity', id: 'DynamoDB Adaptive Capacity' },
      { en: 'DynamoDB DAX', id: 'DynamoDB DAX' },
      { en: 'DynamoDB Point-in-Time Recovery (PITR)', id: 'DynamoDB Point-in-Time Recovery (PITR)' }
    ],
    answer: 3,
    why: {
      en: 'DynamoDB Point-in-Time Recovery (PITR) provides continuous automated backups with per-second granularity for up to 35 days and always restores into a brand-new table without impacting the live table.',
      id: 'DynamoDB Point-in-Time Recovery (PITR) menyediakan backup kontinu otomatis hingga 35 hari dengan presisi per detik dan memulihkan ke tabel baru tanpa mengganggu performa tabel produksi aktif.'
    },
    wrong: [
      { en: 'TTL expires old items automatically and cannot roll back corrupted writes.', id: 'TTL hanya menghapus item kadaluwarsa, tidak bisa mengembalikan data rusak.' },
      { en: 'Adaptive Capacity mitigates hot-partition throttling, not data corruption recovery.', id: 'Adaptive Capacity meredam throttling partisi panas, bukan pemulihan data rusak.' },
      { en: 'DAX is an in-memory read cache, not a backup or recovery mechanism.', id: 'DAX adalah cache baca in-memory, bukan fitur backup/recovery.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['restore the table to its exact state 5 minutes before', 'pemulihan per-detik hingga 35 hari', 'DynamoDB Point-in-Time Recovery (PITR)'],
      ['without affecting live production availability', 'restore ke tabel baru tanpa downtime', 'DynamoDB PITR']
    ],
    tip: {
      en: 'Recover DynamoDB table to any second in the last 35 days → DynamoDB Point-in-Time Recovery (PITR).',
      id: 'Pulihkan tabel DynamoDB ke detik mana pun dalam 35 hari terakhir → DynamoDB PITR.'
    }
  },
  {
    id: 'dea-d2-27',
    domain: 2,
    task: '2.3',
    q: {
      en: 'An organization operates a multi-service data platform using Amazon S3, Amazon RDS, Amazon DynamoDB, and Amazon EFS. Compliance auditors require a single centralized policy engine to schedule daily backups, enforce cross-Region backup copies for disaster recovery, and lock backup vaults so backups cannot be deleted early. Which service should they adopt?',
      id: 'Sebuah organisasi menjalankan platform data multi-layanan memakai Amazon S3, Amazon RDS, Amazon DynamoDB, dan Amazon EFS. Auditor kepatuhan mensyaratkan satu mesin kebijakan terpusat untuk menjadwalkan backup harian, memaksakan salinan backup lintas Region untuk DR, dan mengunci vault backup agar tidak bisa dihapus sebelum waktunya. Layanan mana yang harus diadopsi?'
    },
    options: [
      { en: 'AWS Backup with Backup Plans, cross-Region copy, and AWS Backup Vault Lock', id: 'AWS Backup dengan Backup Plans, cross-Region copy, dan AWS Backup Vault Lock' },
      { en: 'Manual AWS CLI snapshot scripts run from a developer laptop', id: 'Skrip snapshot AWS CLI manual dari laptop developer' },
      { en: 'Amazon EventBridge Pipes', id: 'Amazon EventBridge Pipes' },
      { en: 'AWS DataSync scheduled tasks', id: 'Tugas terjadwal AWS DataSync' }
    ],
    answer: 0,
    why: {
      en: 'AWS Backup provides centralized, tag-based Backup Plans across S3, RDS, DynamoDB, EFS, EBS, and more, with automated cross-Region copy and WORM protection via AWS Backup Vault Lock.',
      id: 'AWS Backup menyediakan manajemen Backup Plans terpusat lintas S3, RDS, DynamoDB, EFS, dan EBS lengkap dengan salinan lintas Region otomatis dan penguncian WORM melalui AWS Backup Vault Lock.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'Manual laptop scripts are unreliable, un-auditable, and cannot enforce immutable WORM locks.', id: 'Skrip manual di laptop tidak andal, sulit diaudit, dan tidak menyediakan kunci WORM.' },
      { en: 'EventBridge Pipes connects event producers and consumers rather than managing cross-service backups.', id: 'EventBridge Pipes menghubungkan produser-konsumer event, bukan pengelola backup terpusat.' },
      { en: 'DataSync transfers files between storage systems and does not manage RDS/DynamoDB backup vaults.', id: 'DataSync hanya memindahkan file storage, bukan mengatur backup vault RDS/DynamoDB.' }
    ],
    keywords: [
      ['single centralized policy engine to schedule daily backups', 'backup terpusat lintas S3/RDS/DynamoDB/EFS', 'AWS Backup'],
      ['lock backup vaults so backups cannot be deleted early', 'proteksi WORM pada backup', 'AWS Backup Vault Lock']
    ],
    tip: {
      en: 'Centralized multi-service backups + cross-Region DR + WORM lock → AWS Backup + Vault Lock.',
      id: 'Backup terpusat lintas layanan + salin lintas Region + kunci WORM → AWS Backup + Vault Lock.'
    }
  },
  {
    id: 'dea-d2-28',
    domain: 2,
    task: '2.4',
    q: {
      en: 'In Amazon Redshift, two large 2-billion-row fact tables (orders and order_items) are frequently joined on order_id, while a 10,000-row dim_currency dimension table is joined in almost every query. Currently, EXPLAIN plans show heavy network redistribution (DS_BCAST_INNER / DS_DIST_BOTH). Which distribution styles optimize these joins BEST?',
      id: 'Di Amazon Redshift, dua tabel fakta besar berisi 2 miliar baris (orders dan order_items) sering di-join pada kolom order_id, sedangkan tabel dimensi dim_currency berisi 10.000 baris ikut di-join di hampir semua query. Saat ini rencana EXPLAIN menunjukkan redistribusi jaringan berat (DS_BCAST_INNER / DS_DIST_BOTH). Distribution style mana yang PALING mengoptimalkan join ini?'
    },
    options: [
      { en: 'Set DISTSTYLE ALL on both 2-billion-row fact tables and DISTSTYLE EVEN on dim_currency.', id: 'Atur DISTSTYLE ALL pada kedua tabel fakta 2 miliar baris dan DISTSTYLE EVEN pada dim_currency.' },
      { en: 'Set DISTSTYLE KEY with DISTKEY(order_id) on both orders and order_items so matching rows co-locate on the same slice, and set DISTSTYLE ALL on the small dim_currency table.', id: 'Atur DISTSTYLE KEY dengan DISTKEY(order_id) pada orders dan order_items agar baris yang cocok berada di slice yang sama, serta atur DISTSTYLE ALL pada tabel kecil dim_currency.' },
      { en: 'Set DISTSTYLE EVEN on all three tables so Redshift broadcasts every join across nodes.', id: 'Atur DISTSTYLE EVEN pada ketiga tabel agar Redshift menyiarkan semua join lintas node.' },
      { en: 'Disable distribution styles and move all tables into a single compute slice.', id: 'Matikan distribution style dan pindahkan seluruh tabel ke satu compute slice saja.' }
    ],
    answer: 1,
    why: {
      en: 'Using DISTSTYLE KEY on the common high-cardinality join column (order_id) co-locates matching rows of orders and order_items on the same Redshift slice (eliminating network shuffle), while DISTSTYLE ALL replicates the tiny dim_currency table onto every node for instant local joins.',
      id: 'DISTSTYLE KEY pada kolom join yang sama (order_id) menempatkan baris cocok dari orders dan order_items di slice Redshift yang sama (tanpa shuffle jaringan), sementara DISTSTYLE ALL menyalin tabel kecil dim_currency ke semua node agar join berlangsung lokal seketika.'
    },
    wrong: [
      { en: 'Replicating 2-billion-row tables with DISTSTYLE ALL wastes massive storage and slows data loads dramatically.', id: 'Menyalin tabel 2 miliar baris memakai DISTSTYLE ALL memboroskan storage besar dan memperlambat loading.' },
      { en: '', id: '' },
      { en: 'DISTSTYLE EVEN spreads rows round-robin and forces network redistribution on every join.', id: 'DISTSTYLE EVEN menyebar baris secara round-robin sehingga tetap memicu redistribusi jaringan saat join.' },
      { en: 'Redshift requires distributed slices for MPP parallelism; forcing one slice removes MPP benefits.', id: 'Memaksa satu slice menghilangkan seluruh keunggulan pemrosesan paralel MPP Redshift.' }
    ],
    keywords: [
      ['two large 2-billion-row fact tables', 'join besar di kolom yang sama (order_id)', 'DISTSTYLE KEY (DISTKEY order_id)'],
      ['10,000-row dim_currency dimension table', 'tabel dimensi kecil sering di-join', 'DISTSTYLE ALL']
    ],
    tip: {
      en: 'Redshift DISTSTYLE: Large joined tables → KEY on join column; Small dimension table → ALL; No clear join key → EVEN/AUTO.',
      id: 'Redshift DISTSTYLE: Tabel besar sering join → KEY di kolom join; Dimensi kecil → ALL; Lainnya → EVEN/AUTO.'
    }
  },
  {
    id: 'dea-d2-29',
    domain: 2,
    task: '2.4',
    q: {
      en: 'After heavy daily DELETE and UPDATE batches on an Amazon Redshift table, query latency steadily degrades and storage usage grows unexpectedly even though total row count stays flat. Which Redshift maintenance operations reclaim deleted space, restore sort order, and refresh query planner statistics?',
      id: 'Setelah batch DELETE dan UPDATE harian yang berat pada sebuah tabel Amazon Redshift, latensi query terus melambat dan pemakaian storage membengkak meski jumlah baris total tetap. Operasi pemeliharaan Redshift mana yang merebut kembali ruang terhapus, mengembalikan urutan sort key, dan memperbarui statistik query planner?'
    },
    options: [
      { en: 'COPY and UNLOAD', id: 'COPY dan UNLOAD' },
      { en: 'MSCK REPAIR TABLE and REFRESH', id: 'MSCK REPAIR TABLE dan REFRESH' },
      { en: 'VACUUM (to reclaim space and re-sort) and ANALYZE (to update table statistics for the query optimizer)', id: 'VACUUM (merebut kembali ruang dan mengurutkan ulang) serta ANALYZE (memperbarui statistik tabel untuk query optimizer)' },
      { en: 'GRANT and REVOKE', id: 'GRANT dan REVOKE' }
    ],
    answer: 2,
    why: {
      en: 'In Redshift, DELETE/UPDATE marks rows as deleted without immediately freeing disk blocks and inserts new rows into unsorted regions. VACUUM reclaims space and re-sorts blocks, while ANALYZE refreshes planner statistics so the optimizer chooses fast execution plans.',
      id: 'Di Redshift, DELETE/UPDATE hanya menandai baris terhapus tanpa langsung membebaskan blok disk dan menaruh baris baru di area tak terurut. VACUUM merebut ruang & mengurutkan ulang, sedangkan ANALYZE memperbarui statistik agar query optimizer memilih rencana terbaik.'
    },
    wrong: [
      { en: 'COPY and UNLOAD move data between S3 and Redshift rather than reclaiming space or refreshing optimizer stats.', id: 'COPY dan UNLOAD hanya memindahkan data antara S3 dan Redshift.' },
      { en: 'MSCK REPAIR TABLE is an Athena/Hive partition sync command, not Redshift table maintenance.', id: 'MSCK REPAIR TABLE adalah perintah sinkronisasi partisi Athena/Hive, bukan pemeliharaan Redshift.' },
      { en: '', id: '' },
      { en: 'GRANT and REVOKE manage database permissions, not storage reclamation or query statistics.', id: 'GRANT dan REVOKE mengatur izin akses database, bukan ruang storage atau statistik query.' }
    ],
    keywords: [
      ['heavy daily DELETE and UPDATE batches', 'ruang terhapus menumpuk & urutan berantakan', 'Redshift VACUUM'],
      ['refresh query planner statistics', 'perbarui statistik optimizer Redshift', 'Redshift ANALYZE']
    ],
    tip: {
      en: 'Redshift maintenance after heavy deletes/loads → VACUUM (reclaim + sort) & ANALYZE (planner stats).',
      id: 'Pemeliharaan Redshift setelah banyak delete/load → VACUUM (ruang + sort) & ANALYZE (statistik planner).'
    }
  },
  {
    id: 'dea-d2-30',
    domain: 2,
    task: '2.4',
    q: {
      en: 'An enterprise is migrating a legacy on-premises Oracle data warehouse (with hundreds of tables, views, and PL/SQL stored procedures) to Amazon Redshift. Which AWS tool converts the Oracle schemas and procedural code to Redshift-compatible SQL before AWS DMS migrates the data?',
      id: 'Sebuah perusahaan sedang memigrasi data warehouse Oracle on-premises legacy (dengan ratusan tabel, view, dan stored procedure PL/SQL) ke Amazon Redshift. Alat AWS mana yang mengonversi skema Oracle dan kode prosedural tersebut menjadi SQL yang kompatibel dengan Redshift sebelum AWS DMS memindahkan datanya?'
    },
    options: [
      { en: 'AWS Glue DataBrew', id: 'AWS Glue DataBrew' },
      { en: 'Amazon Athena CTAS', id: 'Amazon Athena CTAS' },
      { en: 'AWS Transfer Family', id: 'AWS Transfer Family' },
      { en: 'AWS Schema Conversion Tool (AWS SCT) / AWS DMS Schema Conversion', id: 'AWS Schema Conversion Tool (AWS SCT) / AWS DMS Schema Conversion' }
    ],
    answer: 3,
    why: {
      en: 'For heterogeneous migrations (such as Oracle/Teradata/SQL Server to Redshift or Aurora PostgreSQL), AWS SCT (or managed AWS DMS Schema Conversion) automatically assesses and converts database schemas, views, and stored procedures into the target dialect.',
      id: 'Untuk migrasi heterogeneous (seperti Oracle/Teradata/SQL Server ke Redshift atau Aurora PostgreSQL), AWS SCT (atau AWS DMS Schema Conversion) menilai dan mengonversi skema, view, serta stored procedures ke dialek target secara otomatis.'
    },
    wrong: [
      { en: 'Glue DataBrew cleans and profiles datasets; it does not convert Oracle PL/SQL stored procedures to Redshift.', id: 'Glue DataBrew untuk pembersihan data visual, bukan konversi skema PL/SQL Oracle.' },
      { en: 'Athena CTAS creates S3 tables from SQL queries; it does not translate Oracle DDL/PL/SQL.', id: 'Athena CTAS hanya membuat tabel S3 dari query SQL, bukan menerjemahkan DDL/PL/SQL Oracle.' },
      { en: 'Transfer Family handles SFTP/FTPS file transfers, not database schema conversion.', id: 'Transfer Family melayani transfer file SFTP/FTPS, bukan konversi skema database.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['Oracle data warehouse', 'migrasi heterogeneous lintas engine', 'AWS SCT / AWS DMS Schema Conversion'],
      ['converts the Oracle schemas and procedural code to Redshift', 'konversi DDL & PL/SQL ke Redshift', 'AWS Schema Conversion Tool (AWS SCT)']
    ],
    tip: {
      en: 'Heterogeneous DB/DW schema & stored-procedure conversion → AWS SCT / AWS DMS Schema Conversion (+ AWS DMS for data).',
      id: 'Konversi skema & stored procedure migrasi DB heterogeneous → AWS SCT / DMS Schema Conversion (+ AWS DMS).'
    }
  },
  {
    id: 'dea-d2-31',
    domain: 2,
    task: '2.4',
    q: {
      en: 'An ML engineering team trains fraud-detection models in Amazon SageMaker AI using curated Parquet datasets from an S3 data lake. Auditors require end-to-end provenance tracing which exact S3 dataset version, preprocessing job, hyperparameters, and model artifact produced each deployed model endpoint. Which AWS feature provides this lineage?',
      id: 'Tim ML engineering melatih model deteksi fraud di Amazon SageMaker AI memakai dataset Parquet olahan dari data lake S3. Auditor mensyaratkan pelacakan asal-usul end-to-end mengenai versi dataset S3, job preprocessing, hyperparameter, dan artefak model mana yang menghasilkan tiap endpoint model yang di-deploy. Fitur AWS mana yang menyediakan lineage ini?'
    },
    options: [
      { en: 'Amazon SageMaker ML Lineage Tracking', id: 'Amazon SageMaker ML Lineage Tracking' },
      { en: 'Amazon S3 Transfer Acceleration', id: 'Amazon S3 Transfer Acceleration' },
      { en: 'Amazon Kinesis Enhanced Fan-Out', id: 'Amazon Kinesis Enhanced Fan-Out' },
      { en: 'AWS Cost Explorer', id: 'AWS Cost Explorer' }
    ],
    answer: 0,
    why: {
      en: 'Amazon SageMaker ML Lineage Tracking automatically creates and stores a queryable graph of ML workflow steps—linking S3 datasets, processing jobs, training runs, hyperparameters, and model artifacts for governance and reproducibility.',
      id: 'Amazon SageMaker ML Lineage Tracking otomatis mencatat dan menyimpan graf lineage alur kerja ML—menghubungkan dataset S3, job preprocessing, pelatihan, hyperparameter, dan artefak model untuk audit dan reproduksibilitas.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'S3 Transfer Acceleration speeds up file uploads and does not track ML lineage.', id: 'S3 Transfer Acceleration mempercepat upload file, bukan melacak lineage ML.' },
      { en: 'Kinesis Enhanced Fan-Out accelerates stream consumers and has nothing to do with ML provenance.', id: 'Kinesis Enhanced Fan-Out untuk throughput baca stream, bukan lineage model ML.' },
      { en: 'Cost Explorer analyzes AWS billing trends, not ML dataset-to-model lineage.', id: 'Cost Explorer hanya menganalisis tren biaya AWS.' }
    ],
    keywords: [
      ['end-to-end provenance tracing', 'pelacakan asal-usul dataset & model ML', 'Amazon SageMaker ML Lineage Tracking'],
      ['S3 dataset version, preprocessing job, hyperparameters, and model artifact', 'graf lineage eksperimen SageMaker', 'SageMaker ML Lineage Tracking']
    ],
    tip: {
      en: 'Track ML dataset → preprocessing → training → model artifact lineage → Amazon SageMaker ML Lineage Tracking.',
      id: 'Lacak lineage dataset → preprocessing → training → model ML → Amazon SageMaker ML Lineage Tracking.'
    }
  },
  {
    id: 'dea-d2-32',
    domain: 2,
    task: '2.4',
    q: {
      en: 'A company wants to build a RAG (Retrieval-Augmented Generation) pipeline over 200,000 internal PDF and Markdown policy documents stored in Amazon S3. They want AWS to automatically handle document chunking, vector embedding generation, and syncing embeddings into a vector store (such as OpenSearch Serverless or Aurora pgvector) with the LEAST custom code. Which service should they use?',
      id: 'Sebuah perusahaan ingin membangun pipeline RAG (Retrieval-Augmented Generation) atas 200.000 dokumen kebijakan PDF dan Markdown internal di Amazon S3. Mereka ingin AWS otomatis menangani chunking dokumen, pembuatan vector embedding, dan sinkronisasi embedding ke vector store (seperti OpenSearch Serverless atau Aurora pgvector) dengan kode kustom PALING sedikit. Layanan mana yang harus dipakai?'
    },
    options: [
      { en: 'AWS Glue Crawlers with a custom Grok classifier', id: 'AWS Glue Crawlers dengan custom Grok classifier' },
      { en: 'Amazon Bedrock Knowledge Bases', id: 'Amazon Bedrock Knowledge Bases' },
      { en: 'Amazon Redshift Spectrum', id: 'Amazon Redshift Spectrum' },
      { en: 'Amazon Quick (QuickSight) SPICE', id: 'Amazon Quick (QuickSight) SPICE' }
    ],
    answer: 1,
    why: {
      en: 'Amazon Bedrock Knowledge Bases fully manages end-to-end vectorization for RAG: ingesting documents from S3, splitting them into chunks, generating dense vector embeddings with foundation embedding models, and syncing them into supported vector stores.',
      id: 'Amazon Bedrock Knowledge Bases mengelola penuh alur vektorisasi RAG secara otomatis: menarik dokumen dari S3, melakukan chunking, membuat vector embeddings dengan model embedding, dan menyinkronkannya ke vector store.'
    },
    wrong: [
      { en: 'Glue Crawlers catalog tabular schemas and do not chunk PDFs or generate semantic vector embeddings.', id: 'Glue Crawlers hanya mengatalog skema tabel, tidak melakukan chunking PDF atau membuat vector embeddings.' },
      { en: '', id: '' },
      { en: 'Redshift Spectrum queries structured S3 tables via SQL rather than vectorizing PDFs for RAG.', id: 'Redshift Spectrum men-query tabel terstruktur di S3, bukan melakukan vektorisasi dokumen PDF.' },
      { en: 'QuickSight SPICE is an in-memory BI analytics cache, not a document vectorization service.', id: 'SPICE di Quick (QuickSight) adalah cache BI visualisasi, bukan layanan vektorisasi dokumen.' }
    ],
    keywords: [
      ['automatically handle document chunking, vector embedding generation', 'otomasi chunking & embedding untuk RAG', 'Amazon Bedrock Knowledge Bases'],
      ['syncing embeddings into a vector store', 'sinkronisasi S3 → vector store tanpa kode berat', 'Amazon Bedrock Knowledge Bases']
    ],
    tip: {
      en: 'Managed S3 document chunking + vector embeddings + vector store sync for RAG → Amazon Bedrock Knowledge Bases.',
      id: 'Otomasi chunking dokumen S3 + embedding + sinkronisasi vector store → Amazon Bedrock Knowledge Bases.'
    }
  },
  {
    id: 'dea-d2-33',
    domain: 2,
    task: '2.4',
    q: {
      en: 'A streaming platform ingests Avro events through Amazon MSK and Kinesis Data Streams from 30 microservice teams. Occasionally a producer pushes a breaking field-type change that crashes downstream Spark jobs. How can the data engineer centrally enforce schema compatibility rules (such as BACKWARD compatibility) as schemas evolve?',
      id: 'Sebuah platform streaming menarik event Avro lewat Amazon MSK dan Kinesis Data Streams dari 30 tim microservice. Kadang seorang produser mengirim perubahan tipe kolom yang merusak (breaking change) hingga membuat job Spark hilir crash. Bagaimana data engineer menegakkan aturan kompatibilitas skema (seperti BACKWARD compatibility) secara terpusat saat skema berevolusi?'
    },
    options: [
      { en: 'Store manual Word documents describing schemas in an S3 bucket.', id: 'Simpan dokumen Word manual berisi skema di dalam bucket S3.' },
      { en: 'Disable Avro serialization and switch all producers to unstructured plain text.', id: 'Matikan serialisasi Avro dan pindahkan semua produser ke teks polos tanpa struktur.' },
      { en: 'Use AWS Glue Schema Registry to centrally register Avro schemas, enforce compatibility modes (e.g., BACKWARD/FULL), and validate records at producer/consumer serialization time.', id: 'Gunakan AWS Glue Schema Registry untuk mendaftarkan skema Avro secara terpusat, menegakkan mode kompatibilitas (mis. BACKWARD/FULL), dan memvalidasi record saat serialisasi produser/konsumer.' },
      { en: 'Run Redshift ANALYZE on the MSK brokers every hour.', id: 'Jalankan Redshift ANALYZE pada broker MSK tiap jam.' }
    ],
    answer: 2,
    why: {
      en: 'AWS Glue Schema Registry integrates natively with MSK, Kinesis Data Streams, Managed Service for Apache Flink, and Glue to version Avro/JSON/Protobuf schemas and reject incompatible breaking schema changes automatically.',
      id: 'AWS Glue Schema Registry terintegrasi native dengan MSK, Kinesis Data Streams, Managed Flink, dan Glue untuk membuat versi skema Avro/JSON/Protobuf serta menolak perubahan skema yang melanggar aturan kompatibilitas secara otomatis.'
    },
    wrong: [
      { en: 'Word documents cannot programmatically validate or reject breaking event payloads at runtime.', id: 'Dokumen Word tidak bisa memvalidasi atau memblokir payload rusak secara otomatis saat runtime.' },
      { en: 'Removing schemas makes breaking changes even harder to detect and parse downstream.', id: 'Menghapus skema justru membuat perubahan rusak makin sulit dideteksi.' },
      { en: '', id: '' },
      { en: 'Redshift ANALYZE only updates Redshift table statistics and does not interact with MSK.', id: 'Redshift ANALYZE hanya untuk statistik tabel Redshift, tidak berhubungan dengan MSK.' }
    ],
    keywords: [
      ['Avro events through Amazon MSK and Kinesis', 'evolusi skema streaming Avro/JSON', 'AWS Glue Schema Registry'],
      ['centrally enforce schema compatibility rules', 'validasi BACKWARD/FULL compatibility', 'AWS Glue Schema Registry']
    ],
    tip: {
      en: 'Centrally validate & evolve streaming Avro/JSON schemas across MSK & Kinesis → AWS Glue Schema Registry.',
      id: 'Validasi & evolusi skema streaming Avro/JSON terpusat di MSK/Kinesis → AWS Glue Schema Registry.'
    }
  },
  {
    id: 'dea-d2-34',
    domain: 2,
    task: '2.4',
    q: {
      en: 'An AWS Glue job ingests deeply nested JSON order documents (containing arrays of line items and nested shipping structs) from Amazon S3 and needs to flatten them into relational tables ready for Amazon Redshift loading with minimal custom PySpark code. Which built-in AWS Glue DynamicFrame transform is designed for this?',
      id: 'Sebuah job AWS Glue menarik dokumen pesanan JSON bersarang dalam (berisi array line items dan struct pengiriman bertingkat) dari Amazon S3 dan perlu meratakannya menjadi tabel relasional siap muat ke Amazon Redshift dengan kode PySpark kustom minimal. Transformasi bawaan AWS Glue DynamicFrame mana yang dirancang untuk ini?'
    },
    options: [
      { en: 'DropNullFields', id: 'DropNullFields' },
      { en: 'ApplyMapping only', id: 'ApplyMapping saja' },
      { en: 'Filter', id: 'Filter' },
      { en: 'Relationalize', id: 'Relationalize' }
    ],
    answer: 3,
    why: {
      en: 'The AWS Glue Relationalize transform automatically un-nests complex nested JSON structures and pivots nested arrays into separate normalized relational DynamicFrames linked by generated keys—ideal before loading into Redshift or RDS.',
      id: 'Transformasi AWS Glue Relationalize secara otomatis meratakan struktur JSON bersarang kompleks dan memecah array bersarang menjadi beberapa tabel relasional DynamicFrame terhubung oleh key—sangat pas sebelum dimuat ke Redshift atau RDS.'
    },
    wrong: [
      { en: 'DropNullFields only removes columns whose values are entirely null; it does not flatten nested arrays into child tables.', id: 'DropNullFields hanya membuang kolom yang seluruh isinya null, tidak meratakan array bersarang.' },
      { en: 'ApplyMapping renames or casts known fields but does not automatically pivot nested arrays into normalized child tables.', id: 'ApplyMapping hanya mengganti nama/tipe kolom, tidak otomatis memecah array bersarang menjadi tabel anak.' },
      { en: 'Filter removes rows based on a predicate rather than flattening nested JSON schemas.', id: 'Filter hanya menyaring baris, bukan meratakan skema JSON bersarang.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['deeply nested JSON order documents (containing arrays', 'JSON bersarang dengan array', 'AWS Glue Relationalize'],
      ['flatten them into relational tables ready for Amazon Redshift', 'pecah jadi tabel relasional otomatis', 'DynamicFrame Relationalize']
    ],
    tip: {
      en: 'Flatten deeply nested JSON + arrays into relational tables in AWS Glue → Relationalize transform.',
      id: 'Ratakan JSON bersarang + array menjadi tabel relasional di AWS Glue → transformasi Relationalize.'
    }
  },
  {
    id: 'dea-d2-35',
    domain: 2,
    task: '2.4',
    q: {
      en: 'A data engineer designs a new Amazon DynamoDB table storing millions of IoT sensor readings per hour. If the engineer chooses sensor_type (only 3 distinct values: temp, pressure, humidity) as the partition key, what performance issue will occur and how should the key design be improved?',
      id: 'Seorang data engineer merancang tabel Amazon DynamoDB baru yang menyimpan jutaan pembacaan sensor IoT per jam. Jika ia memilih sensor_type (hanya punya 3 nilai unik: temp, pressure, humidity) sebagai partition key, masalah performa apa yang akan terjadi dan bagaimana desain key harus diperbaiki?'
    },
    options: [
      { en: 'DynamoDB will compress all 3 partition keys into a single S3 Parquet file.', id: 'DynamoDB akan mengompresi ketiga partition key menjadi satu file Parquet S3.' },
      { en: 'Low partition key cardinality will create hot partitions and write throttling; use a high-cardinality partition key (such as sensor_id or composite sensor_type#device_id) paired with a timestamp sort key.', id: 'Kardinalitas partition key yang rendah akan memicu hot partitions dan throttling tulis; gunakan partition key berkardinalitas tinggi (seperti sensor_id atau gabungan sensor_type#device_id) dipadukan dengan sort key timestamp.' },
      { en: 'The table will automatically reject writes whenever more than 3 items exist.', id: 'Tabel akan otomatis menolak penulisan bila jumlah item melebihi 3.' },
      { en: 'Using only 3 distinct partition keys guarantees maximum write throughput across all storage partitions.', id: 'Memakai hanya 3 partition key unik menjamin throughput tulis maksimum di semua partisi penyimpanan.' }
    ],
    answer: 1,
    why: {
      en: 'DynamoDB distributes traffic by hashing the partition key. Having only 3 distinct values concentrates millions of writes onto at most 3 partitions (hot partitions), triggering throttling. A high-cardinality partition key (like device_id or salted composite key) plus a timestamp sort key spreads traffic evenly and enables efficient time-range queries.',
      id: 'DynamoDB mendistribusikan trafik dengan meng-hash partition key. Hanya memiliki 3 nilai unik memusatkan jutaan tulis ke maksimal 3 partisi (hot partitions) yang memicu throttling. Partition key berkardinalitas tinggi (seperti sensor_id) ditambah sort key timestamp menyebarkan beban merata sekaligus mendukung range query waktu.'
    },
    wrong: [
      { en: 'DynamoDB does not store live table partitions as S3 Parquet files.', id: 'DynamoDB tidak menyimpan partisi tabel aktif sebagai file Parquet S3.' },
      { en: '', id: '' },
      { en: 'DynamoDB allows many items per partition key when a sort key is present; the issue is throughput concentration (hot partitions), not a 3-item limit.', id: 'DynamoDB bisa menyimpan banyak item per partition key; masalahnya adalah konsentrasi beban (hot partition), bukan batas 3 item.' },
      { en: 'Low cardinality does the exact opposite—it bottlenecks write throughput onto very few partitions.', id: 'Kardinalitas rendah justru sebaliknya—menumpuk beban tulis ke segelintir partisi saja.' }
    ],
    keywords: [
      ['only 3 distinct values', 'partition key kardinalitas sangat rendah', 'Hot partitions & throttling di DynamoDB'],
      ['millions of IoT sensor readings per hour', 'butuh distribusi tulis merata', 'High-cardinality partition key (sensor_id) + timestamp sort key']
    ],
    tip: {
      en: 'DynamoDB key design: always choose a high-cardinality partition key to spread traffic evenly and avoid hot partitions.',
      id: 'Desain key DynamoDB: selalu pilih partition key berkardinalitas tinggi untuk mencegah hot partition.'
    }
  },
  // ===================== DOMAIN 3: Data Operations and Support (30 questions) =====================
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
  // ===================== DOMAIN 4: Data Security and Governance (25 questions) =====================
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
