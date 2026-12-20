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
  }
];
