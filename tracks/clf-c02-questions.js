/* AWS Certified Cloud Practitioner (CLF-C02) - Original Bilingual Practice Question Bank */
window.CLF_QUESTIONS = [
  // ===================== DOMAIN 1: Cloud Concepts (26 questions) =====================
  {
    id: 'clf-d1-01',
    domain: 1,
    task: '1.1',
    q: {
      en: 'An online ticket platform experiences 15 times its normal traffic during major concert launches, then drops back to minimal load within two hours. The company wants capacity to grow and shrink automatically so it does not pay for idle servers. Which AWS Cloud benefit BEST describes this capability?',
      id: 'Sebuah platform tiket online mengalami lonjakan traffic 15 kali lipat saat penjualan konser besar, lalu turun kembali ke beban minimal dalam dua jam. Perusahaan ingin kapasitas naik dan turun otomatis agar tidak membayar server yang menganggur. Manfaat AWS Cloud mana yang PALING tepat menggambarkan kemampuan ini?'
    },
    options: [
      { en: 'Elasticity', id: 'Elasticity (elastisitas)' },
      { en: 'High availability', id: 'High availability (ketersediaan tinggi)' },
      { en: 'Global reach', id: 'Global reach (jangkauan global)' },
      { en: 'Economies of scale', id: 'Economies of scale (skala ekonomi)' }
    ],
    answer: 0,
    why: {
      en: 'Elasticity is the ability to acquire resources as you need them and release them automatically when demand drops, ensuring you only pay for what you consume.',
      id: 'Elasticity adalah kemampuan menambah kapasitas saat dibutuhkan dan melepaskannya kembali secara otomatis ketika traffic turun, sehingga kamu hanya membayar yang terpakai.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'High availability keeps a system operational during component failures across locations, rather than automatically shrinking capacity during low demand.', id: 'High availability menjaga sistem tetap aktif saat terjadi gangguan komponen, bukan menurunkan kapasitas otomatis saat sepi.' },
      { en: 'Global reach refers to deploying applications across AWS Regions worldwide close to users, not scaling capacity up and down with spikes.', id: 'Global reach berarti men-deploy aplikasi ke berbagai Region di dunia dekat pengguna, bukan menyesuaikan kapasitas naik-turun saat lonjakan.' },
      { en: 'Economies of scale describes AWS passing lower unit prices to customers due to massive aggregate volume, not automatic resource scaling.', id: 'Economies of scale berarti harga satuan AWS lebih murah berkat skala pengguna raksasa, bukan penskalaan kapasitas otomatis.' }
    ],
    keywords: [
      ['grow and shrink automatically', 'naik dan turun otomatis', 'Definisi inti dari elasticity'],
      ['pay for idle servers', 'bayar server menganggur', 'Elasticity menghindari kapasitas berlebih']
    ],
    tip: {
      en: 'Automatically scale up AND down with demand → Elasticity',
      id: 'Otomatis membesar DAN mengecil ikut traffic → Elasticity'
    }
  },
  {
    id: 'clf-d1-02',
    domain: 1,
    task: '1.1',
    q: {
      en: 'A gaming studio based in Jakarta wants to launch a multiplayer title for players in Europe and North America within a single afternoon without buying overseas hardware. Which advantage of cloud computing BEST enables this?',
      id: 'Sebuah studio game di Jakarta ingin meluncurkan game multiplayer untuk pemain di Eropa dan Amerika Utara dalam satu sore tanpa membeli hardware di luar negeri. Keuntungan cloud computing mana yang PALING memungkinkan hal ini?'
    },
    options: [
      { en: 'Trade fixed expense for variable expense', id: 'Mengubah biaya tetap menjadi biaya variabel' },
      { en: 'Go global in minutes', id: 'Go global in minutes (menjangkau global dalam hitungan menit)' },
      { en: 'Stop guessing capacity', id: 'Berhenti menebak kapasitas' },
      { en: 'High fault tolerance', id: 'Fault tolerance tinggi' }
    ],
    answer: 1,
    why: {
      en: 'AWS global infrastructure lets teams deploy applications into multiple Regions around the world in minutes with a few clicks or templates, providing low latency to international users without physical setup.',
      id: 'Infrastruktur global AWS memungkinkan tim men-deploy aplikasi ke berbagai Region di dunia dalam hitungan menit sehingga pemain luar negeri mendapat latensi rendah tanpa beli server fisik.'
    },
    wrong: [
      { en: 'Trading fixed for variable expense focuses on the OpEx billing model rather than rapid international deployment.', id: 'Mengubah biaya tetap jadi variabel membahas pola pembayaran OpEx, bukan kecepatan deployment lintas benua.' },
      { en: '', id: '' },
      { en: 'Stopping capacity guessing addresses matching compute size to workload demand, not launching across continents.', id: 'Berhenti menebak kapasitas membahas ukuran kapasitas sesuai beban, bukan peluncuran lintas benua.' },
      { en: 'Fault tolerance focuses on surviving hardware failures gracefully rather than expanding rapidly to new geographic markets.', id: 'Fault tolerance berfokus pada ketahanan terhadap kegagalan hardware, bukan ekspansi cepat ke negara lain.' }
    ],
    keywords: [
      ['Europe and North America', 'Eropa dan Amerika Utara', 'Menunjukkan kebutuhan jangkauan global'],
      ['within a single afternoon', 'dalam satu sore', 'Menekankan kecepatan deploy global (go global in minutes)']
    ],
    tip: {
      en: 'Deploy near international users quickly without local data centers → Go global in minutes',
      id: 'Deploy cepat ke berbagai benua tanpa beli server fisik → Go global in minutes'
    }
  },
  {
    id: 'clf-d1-03',
    domain: 1,
    task: '1.1',
    q: {
      en: 'Previously, a retail engineering team waited six weeks for IT procurement to deliver test servers for new product ideas. After moving to AWS, developers spin up test environments in minutes and shut them down once experiments finish. Which cloud benefit does this illustrate?',
      id: 'Sebelumnya, tim engineering ritel harus menunggu enam minggu agar pengadaan IT menyediakan server uji coba untuk ide produk baru. Setelah pindah ke AWS, developer bisa menyalakan environment uji coba dalam hitungan menit dan mematikannya setelah selesai. Manfaat cloud mana yang tergambarkan?'
    },
    options: [
      { en: 'High durability', id: 'Durabilitas tinggi' },
      { en: 'Benefit from massive economies of scale', id: 'Manfaat economies of scale yang masif' },
      { en: 'Increased speed and agility', id: 'Peningkatan kecepatan dan agility' },
      { en: 'Shared responsibility', id: 'Tanggung jawab bersama' }
    ],
    answer: 2,
    why: {
      en: 'Agility in the cloud means reducing the time to make IT resources available from weeks to minutes, lowering the cost and risk of experimentation and speeding up innovation.',
      id: 'Agility di cloud berarti memangkas waktu penyediaan resource dari berminggu-minggu menjadi hitungan menit sehingga tim bebas bereksperimen dan berinovasi lebih cepat.'
    },
    wrong: [
      { en: 'Durability measures protection against data loss over time (such as S3 11 nines), not speed of provisioning test environments.', id: 'Durabilitas mengukur ketahanan data agar tidak hilang, bukan kecepatan menyalakan server uji coba.' },
      { en: 'Economies of scale reduces unit pricing because AWS aggregates global customer usage, rather than enabling rapid developer experimentation.', id: 'Economies of scale menekan harga satuan lewat skala raksasa AWS, bukan kecepatan eksperimen developer.' },
      { en: '', id: '' },
      { en: 'Shared responsibility defines security ownership boundaries between AWS and customers, not innovation speed.', id: 'Shared responsibility membagi tugas keamanan antara AWS dan pelanggan, bukan kecepatan inovasi.' }
    ],
    keywords: [
      ['waited six weeks', 'menunggu enam minggu', 'Hambatan pengadaan server tradisional'],
      ['spin up test environments in minutes', 'menyalakan environment dalam menit', 'Ciri khas speed and agility di cloud']
    ],
    tip: {
      en: 'Provision in minutes instead of weeks + fast experimentation → Speed and agility',
      id: 'Dari berminggu-minggu jadi menit + cepat eksperimen → Speed and agility'
    }
  },
  {
    id: 'clf-d1-04',
    domain: 1,
    task: '1.1',
    q: {
      en: 'A healthcare portal must remain accessible to patients even if an entire physical data center loses power. The architects distribute web servers and databases across multiple isolated facilities within the same AWS Region. Which cloud advantage are they implementing?',
      id: 'Sebuah portal kesehatan harus tetap bisa diakses pasien meskipun satu gedung data center fisik kehilangan daya listrik. Arsitek menyebar web server dan database ke beberapa fasilitas terpisah dalam satu AWS Region. Keuntungan cloud mana yang sedang mereka terapkan?'
    },
    options: [
      { en: 'Stop guessing capacity', id: 'Berhenti menebak kapasitas' },
      { en: 'Economies of scale', id: 'Economies of scale' },
      { en: 'Variable pricing', id: 'Harga variabel' },
      { en: 'High availability', id: 'High availability (ketersediaan tinggi)' }
    ],
    answer: 3,
    why: {
      en: 'Deploying redundant components across multiple isolated Availability Zones ensures the application remains available to users even when a single facility experiences an outage.',
      id: 'Menyebar komponen cadangan ke beberapa Availability Zone terpisah memastikan aplikasi tetap online meskipun satu fasilitas mengalami gangguan daya.'
    },
    wrong: [
      { en: 'Stopping capacity guessing refers to scaling compute up or down based on demand rather than surviving a power outage.', id: 'Berhenti menebak kapasitas berkaitan dengan penyesuaian kapasitas beban, bukan bertahan saat listrik padam.' },
      { en: 'Economies of scale refers to lower costs from aggregate cloud volume, not uptime during hardware failures.', id: 'Economies of scale adalah penghematan harga karena skala besar, bukan menjaga uptime saat gangguan.' },
      { en: 'Variable pricing describes pay-as-you-go billing, not resilience against facility outages.', id: 'Harga variabel membahas model bayar sesuai pakai, bukan ketahanan terhadap gangguan data center.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['remain accessible', 'tetap bisa diakses', 'Tujuan utama high availability'],
      ['multiple isolated facilities', 'beberapa fasilitas terpisah', 'Pola Multi-AZ untuk ketersediaan tinggi']
    ],
    tip: {
      en: 'Stay online across multiple AZs despite a data center failure → High availability',
      id: 'Tetap aktif lintas AZ saat satu data center tumbang → High availability'
    }
  },
  {
    id: 'clf-d1-05',
    domain: 1,
    task: '1.1',
    q: {
      en: 'A logistics company spends 40% of its IT budget racking physical servers, replacing failed power supplies, and maintaining cooling systems instead of building features for customers. Which AWS Cloud value proposition directly addresses this problem?',
      id: 'Sebuah perusahaan logistik menghabiskan 40% anggaran IT-nya untuk memasang rak server fisik, mengganti power supply rusak, dan merawat pendingin ruangan ketimbang membuat fitur bagi pelanggan. Nilai jual AWS Cloud mana yang langsung mengatasi masalah ini?'
    },
    options: [
      { en: 'Stop spending money running and maintaining data centers', id: 'Berhenti menghabiskan biaya untuk menjalankan dan merawat data center' },
      { en: 'Go global in minutes', id: 'Menjangkau global dalam hitungan menit' },
      { en: 'Elastic scaling of workloads', id: 'Penskalaan elastis beban kerja' },
      { en: 'Pay-as-you-go storage tiers', id: 'Tingkatan storage bayar sesuai pakai' }
    ],
    answer: 0,
    why: {
      en: 'Moving to AWS eliminates undifferentiated heavy lifting—racking, stacking, powering, and cooling hardware—so IT teams can focus their budget and time on projects that differentiate the business.',
      id: 'Pindah ke AWS menghilangkan pekerjaan rutin fisik (racking, listrik, pendingin, ganti hardware) sehingga tim IT bisa fokus membangun fitur yang benar-benar memberi nilai bagi pelanggan.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'Going global in minutes enables fast international expansion, not removing physical server maintenance in an existing headquarters.', id: 'Go global in minutes membahas ekspansi cepat ke luar negeri, bukan menghapus perawatan hardware fisik.' },
      { en: 'Elastic scaling handles fluctuating traffic demand, whereas the scenario focuses on physical data center upkeep.', id: 'Penskalaan elastis menangani fluktuasi traffic, sedangkan skenario menyoroti perawatan data center fisik.' },
      { en: 'Storage tiers optimize object storage cost, not the overhead of running physical server rooms.', id: 'Tingkatan storage menghemat biaya simpan objek, bukan menghilangkan beban operasional ruang server fisik.' }
    ],
    keywords: [
      ['racking physical servers', 'memasang rak server fisik', 'Contoh undifferentiated heavy lifting'],
      ['maintaining cooling systems', 'merawat pendingin ruangan', 'Biaya operasional data center fisik']
    ],
    tip: {
      en: 'Stop racking servers, power, cooling & focus on customers → Stop running/maintaining data centers',
      id: 'Lepas urusan rak server, listrik, pendingin → Stop running and maintaining data centers'
    }
  },
  {
    id: 'clf-d1-06',
    domain: 1,
    task: '1.1',
    q: {
      en: 'An e-commerce company previously bought servers sized for its annual holiday sale, leaving 75% of that hardware unused during the rest of the year. How does migrating to AWS solve this inefficiency?',
      id: 'Sebuah perusahaan e-commerce sebelumnya membeli server berukuran besar demi puncak promo tahunan, sehingga 75% hardware menganggur sepanjang sisa tahun. Bagaimana migrasi ke AWS menyelesaikan ketidakefisienan ini?'
    },
    options: [
      { en: 'By requiring three-year hardware leases for every server', id: 'Dengan mewajibkan sewa hardware tiga tahun untuk setiap server' },
      { en: 'By eliminating the need to guess capacity upfront and scaling on demand', id: 'Dengan menghilangkan kebutuhan menebak kapasitas di awal dan menskalakan sesuai permintaan' },
      { en: 'By transferring customer data ownership to AWS', id: 'Dengan mengalihkan kepemilikan data pelanggan ke AWS' },
      { en: 'By replacing all applications with static websites', id: 'Dengan mengganti semua aplikasi menjadi situs statis' }
    ],
    answer: 1,
    why: {
      en: 'One of the core AWS Cloud benefits is "stop guessing capacity." Instead of over-provisioning for peak seasonal sales, you provision only what you need and scale automatically during peaks.',
      id: 'Salah satu manfaat inti AWS Cloud adalah "stop guessing capacity". Kamu tidak perlu membeli kapasitas berlebih demi satu musim puncak; cukup pakai seperlunya lalu skala naik otomatis saat promo.'
    },
    wrong: [
      { en: 'AWS does not require three-year leases; on-demand capacity can be used and stopped at any time.', id: 'AWS tidak mewajibkan kontrak tiga tahun; kapasitas on-demand bisa dinyalakan dan dimatikan kapan saja.' },
      { en: '', id: '' },
      { en: 'Customers always retain full ownership and control of their data on AWS.', id: 'Pelanggan selalu memegang kepemilikan dan kendali penuh atas datanya di AWS.' },
      { en: 'Dynamic e-commerce workloads run on elastic compute and databases rather than static websites.', id: 'Aplikasi e-commerce dinamis berjalan di compute dan database elastis, bukan sekadar situs statis.' }
    ],
    keywords: [
      ['sized for its annual holiday sale', 'diukur demi puncak promo tahunan', 'Ciri khas over-provisioning di on-prem'],
      ['75% of that hardware unused', '75% hardware menganggur', 'Masalah yang diselesaikan oleh stop guessing capacity']
    ],
    tip: {
      en: 'Over-provisioned for peak / idle most of the year → Stop guessing capacity',
      id: 'Beli kebesaran demi puncak lalu menganggur → Stop guessing capacity'
    }
  },
  {
    id: 'clf-d1-07',
    domain: 1,
    task: '1.2',
    q: {
      en: 'A DevOps team standardizes all infrastructure deployments as code, makes small frequent reversible releases, and conducts blameless reviews after every incident. Which pillar of the AWS Well-Architected Framework do these practices BEST represent?',
      id: 'Sebuah tim DevOps menstandardisasi semua deployment infrastruktur sebagai kode, merilis perubahan kecil yang bisa dibatalkan (reversible), dan melakukan evaluasi pasca-insiden secara rutin. Pilar AWS Well-Architected Framework mana yang PALING tepat menggambarkan praktik ini?'
    },
    options: [
      { en: 'Performance Efficiency', id: 'Performance Efficiency' },
      { en: 'Reliability', id: 'Reliability' },
      { en: 'Operational Excellence', id: 'Operational Excellence' },
      { en: 'Sustainability', id: 'Sustainability' }
    ],
    answer: 2,
    why: {
      en: 'The Operational Excellence pillar focuses on performing operations as code, making frequent, small, reversible changes, anticipating failure, and learning from operational events to continuously improve.',
      id: 'Pilar Operational Excellence berfokus pada menjalankan operasi sebagai kode, perubahan kecil yang sering dan reversible, mengantisipasi kegagalan, serta belajar dari setiap insiden.'
    },
    wrong: [
      { en: 'Performance Efficiency focuses on selecting the right compute, storage, and database resources for workload efficiency, not release procedures.', id: 'Performance Efficiency berfokus memilih tipe compute/storage/DB yang tepat, bukan prosedur rilis dan evaluasi insiden.' },
      { en: 'Reliability focuses on recovering automatically from infrastructure failures and scaling horizontally to meet demand.', id: 'Reliability berfokus pada pemulihan otomatis dari kegagalan infrastruktur dan penskalaan horizontal.' },
      { en: '', id: '' },
      { en: 'Sustainability focuses on minimizing environmental impact and energy usage of cloud workloads.', id: 'Sustainability berfokus pada pengurangan dampak lingkungan dan konsumsi energi beban kerja cloud.' }
    ],
    keywords: [
      ['deployments as code', 'deployment sebagai kode', 'Prinsip utama Operational Excellence (operations as code)'],
      ['small frequent reversible releases', 'rilis kecil yang reversible', 'Desain prinsip khas Operational Excellence']
    ],
    tip: {
      en: 'Operations as code + small reversible changes + learn from failures → Operational Excellence',
      id: 'Operasi sebagai kode + perubahan kecil reversible + belajar dari insiden → Operational Excellence'
    }
  },
  {
    id: 'clf-d1-08',
    domain: 1,
    task: '1.2',
    q: {
      en: 'An engineering lead configures automated recovery scripts, tests failover procedures regularly, and replaces one large monolithic server with multiple smaller instances behind a load balancer. Which AWS Well-Architected Framework pillar is the lead prioritizing?',
      id: 'Seorang engineering lead mengatur skrip pemulihan otomatis, rutin menguji prosedur failover, dan mengganti satu server monolitik besar dengan beberapa instance kecil di belakang load balancer. Pilar AWS Well-Architected Framework mana yang sedang diprioritaskan?'
    },
    options: [
      { en: 'Cost Optimization', id: 'Cost Optimization' },
      { en: 'Security', id: 'Security' },
      { en: 'Operational Excellence', id: 'Operational Excellence' },
      { en: 'Reliability', id: 'Reliability' }
    ],
    answer: 3,
    why: {
      en: 'The Reliability pillar emphasizes automatically recovering from failure, testing recovery procedures, and scaling horizontally to eliminate single points of failure.',
      id: 'Pilar Reliability menekankan pemulihan otomatis dari kegagalan, rutin menguji prosedur recovery/failover, dan skala horizontal untuk menghilangkan single point of failure.'
    },
    wrong: [
      { en: 'Cost Optimization focuses on avoiding unnecessary spending and matching pricing models to usage rather than failover testing.', id: 'Cost Optimization berfokus menghindari biaya tak perlu dan memilih model harga, bukan uji failover.' },
      { en: 'Security focuses on protecting data, identities, and networks from unauthorized access.', id: 'Security berfokus melindungi data, identitas, dan jaringan dari akses tidak sah.' },
      { en: 'Operational Excellence focuses on running and improving daily operational procedures and deployments as code.', id: 'Operational Excellence berfokus pada prosedur operasi dan rilis sebagai kode.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['automated recovery', 'pemulihan otomatis', 'Prinsip desain pilar Reliability'],
      ['tests failover procedures', 'menguji prosedur failover', 'Test recovery procedures → Reliability'],
      ['multiple smaller instances', 'beberapa instance kecil', 'Scale horizontally untuk hindari single point of failure']
    ],
    tip: {
      en: 'Auto-recover + test recovery + scale horizontally → Reliability',
      id: 'Pulih otomatis + uji failover + skala horizontal → Reliability'
    }
  },
  {
    id: 'clf-d1-09',
    domain: 1,
    task: '1.2',
    q: {
      en: 'A sustainability officer asks the cloud team to reduce the environmental footprint of its analytics platform by choosing Graviton-based processors, using managed serverless services, and shutting down unused test environments overnight. Which Well-Architected pillar aligns with this initiative?',
      id: 'Seorang sustainability officer meminta tim cloud mengurangi jejak lingkungan platform analitiknya dengan memilih prosesor Graviton yang hemat energi, memakai layanan serverless terkelola, dan mematikan environment tes di malam hari. Pilar Well-Architected mana yang sesuai dengan inisiatif ini?'
    },
    options: [
      { en: 'Sustainability', id: 'Sustainability' },
      { en: 'Security', id: 'Security' },
      { en: 'Reliability', id: 'Reliability' },
      { en: 'Operational Excellence', id: 'Operational Excellence' }
    ],
    answer: 0,
    why: {
      en: 'The Sustainability pillar focuses on minimizing the environmental impacts of running cloud workloads by maximizing resource utilization, using energy-efficient hardware (like Graviton), and adopting managed services.',
      id: 'Pilar Sustainability berfokus meminimalkan dampak lingkungan dari beban kerja cloud dengan memaksimalkan utilisasi resource, memakai hardware hemat energi seperti Graviton, dan layanan terkelola.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'Security focuses on confidentiality, integrity, and access controls rather than carbon footprint reduction.', id: 'Security berfokus pada kerahasiaan, integritas, dan kontrol akses, bukan pengurangan jejak karbon.' },
      { en: 'Reliability focuses on resilience and recovery from disruptions, not energy consumption.', id: 'Reliability berfokus pada ketahanan dan pemulihan gangguan, bukan konsumsi energi.' },
      { en: 'Operational Excellence addresses automated operations and continuous process improvement rather than environmental impact.', id: 'Operational Excellence membahas otomatisasi operasi dan perbaikan proses, bukan dampak lingkungan.' }
    ],
    keywords: [
      ['environmental footprint', 'jejak lingkungan', 'Tujuan langsung pilar Sustainability'],
      ['Graviton-based processors', 'prosesor hemat energi', 'Efisiensi energi hardware → Sustainability']
    ],
    tip: {
      en: 'Reduce energy use / environmental impact / maximize utilization → Sustainability',
      id: 'Kurangi konsumsi energi & dampak lingkungan → Sustainability'
    }
  },
  {
    id: 'clf-d1-10',
    domain: 1,
    task: '1.2',
    q: {
      en: 'A media streaming startup wants to use managed serverless services instead of administering virtual machines, experiment quickly with newer storage engines, and deploy closer to viewers to lower response times. Which Well-Architected Framework pillar BEST matches these goals?',
      id: 'Sebuah startup streaming media ingin memakai layanan serverless terkelola ketimbang mengelola VM sendiri, cepat bereksperimen dengan engine storage baru, dan deploy lebih dekat ke penonton agar waktu respons rendah. Pilar Well-Architected Framework mana yang PALING cocok?'
    },
    options: [
      { en: 'Security', id: 'Security' },
      { en: 'Performance Efficiency', id: 'Performance Efficiency' },
      { en: 'Cost Optimization', id: 'Cost Optimization' },
      { en: 'Sustainability', id: 'Sustainability' }
    ],
    answer: 1,
    why: {
      en: 'The Performance Efficiency pillar focuses on using IT and computing resources efficiently—adopting serverless architectures, democratizing advanced technologies, experimenting more often, and going global in minutes for low latency.',
      id: 'Pilar Performance Efficiency berfokus memakai resource komputasi secara efisien: memakai arsitektur serverless, mengadopsi teknologi baru dengan mudah, bereksperimen lebih sering, dan deploy global untuk latensi rendah.'
    },
    wrong: [
      { en: 'Security covers identity, encryption, and threat protection rather than workload speed and technology selection.', id: 'Security mencakup identitas, enkripsi, dan proteksi ancaman, bukan kecepatan beban kerja.' },
      { en: '', id: '' },
      { en: 'Cost Optimization centers on minimizing financial spend rather than lowering viewer latency and adopting faster architectures.', id: 'Cost Optimization berpusat pada efisiensi biaya, bukan menurunkan latensi penonton.' },
      { en: 'Sustainability targets energy and carbon efficiency rather than latency and rapid tech experimentation.', id: 'Sustainability menargetkan efisiensi energi dan karbon, bukan latensi dan eksperimen teknologi cepat.' }
    ],
    keywords: [
      ['managed serverless services', 'layanan serverless terkelola', 'Prinsip Use serverless architectures (Performance Efficiency)'],
      ['lower response times', 'waktu respons rendah', 'Fokus performa → Performance Efficiency']
    ],
    tip: {
      en: 'Serverless + right compute/storage choice + low latency → Performance Efficiency',
      id: 'Serverless + pilih tipe resource tepat + latensi rendah → Performance Efficiency'
    }
  },
  {
    id: 'clf-d1-11',
    domain: 1,
    task: '1.2',
    q: {
      en: 'A financial company enforces least-privilege IAM permissions, encrypts all customer records at rest and in transit, and enables automated audit trails for every API call. Which pillar of the AWS Well-Architected Framework are they applying?',
      id: 'Sebuah perusahaan keuangan menerapkan izin IAM least privilege, mengenkripsi semua data nasabah saat tersimpan maupun dikirim, dan mengaktifkan jejak audit otomatis untuk setiap panggilan API. Pilar AWS Well-Architected Framework mana yang diterapkan?'
    },
    options: [
      { en: 'Reliability', id: 'Reliability' },
      { en: 'Operational Excellence', id: 'Operational Excellence' },
      { en: 'Security', id: 'Security' },
      { en: 'Performance Efficiency', id: 'Performance Efficiency' }
    ],
    answer: 2,
    why: {
      en: 'The Security pillar covers strong identity foundations (least privilege), traceability (audit logs), security at all layers, and protecting data in transit and at rest.',
      id: 'Pilar Security mencakup fondasi identitas kuat (least privilege), traceability (log audit), keamanan di semua lapisan, serta perlindungan data saat dikirim dan disimpan.'
    },
    wrong: [
      { en: 'Reliability deals with fault tolerance and failover rather than encryption and access control.', id: 'Reliability membahas ketahanan gangguan dan failover, bukan enkripsi dan kontrol akses.' },
      { en: 'Operational Excellence deals with deployment automation and runbooks rather than data encryption.', id: 'Operational Excellence membahas otomatisasi deployment dan runbook, bukan enkripsi data.' },
      { en: '', id: '' },
      { en: 'Performance Efficiency deals with selecting efficient resource types rather than IAM and audit trails.', id: 'Performance Efficiency membahas pemilihan resource cepat, bukan IAM dan jejak audit.' }
    ],
    keywords: [
      ['least-privilege IAM', 'izin IAM seminimal mungkin', 'Prinsip Implement a strong identity foundation (Security)'],
      ['encrypts all customer records', 'enkripsi seluruh data', 'Protect data in transit and at rest → Security'],
      ['automated audit trails', 'jejak audit otomatis', 'Enable traceability → Security']
    ],
    tip: {
      en: 'Least privilege + encryption + traceability → Security pillar',
      id: 'Least privilege + enkripsi + jejak audit → Pilar Security'
    }
  },
  {
    id: 'clf-d1-12',
    domain: 1,
    task: '1.2',
    q: {
      en: 'A cloud architect wants to evaluate a production workload against AWS best practices across all six Well-Architected pillars and receive a prioritized improvement plan at no extra cost. Which AWS tool should the architect use?',
      id: 'Seorang arsitek cloud ingin mengevaluasi beban kerja produksi terhadap best practice AWS di keenam pilar Well-Architected dan mendapatkan rencana perbaikan prioritas tanpa biaya tambahan. Alat AWS mana yang sebaiknya digunakan?'
    },
    options: [
      { en: 'AWS Pricing Calculator', id: 'AWS Pricing Calculator' },
      { en: 'AWS CloudFormation', id: 'AWS CloudFormation' },
      { en: 'AWS Service Catalog', id: 'AWS Service Catalog' },
      { en: 'AWS Well-Architected Tool', id: 'AWS Well-Architected Tool' }
    ],
    answer: 3,
    why: {
      en: 'AWS Well-Architected Tool is a free service in the AWS Management Console that lets you review your workloads against the six Well-Architected pillars and generates an improvement plan.',
      id: 'AWS Well-Architected Tool adalah layanan gratis di AWS Console untuk meninjau arsitektur terhadap 6 pilar Well-Architected dan menghasilkan daftar perbaikan yang terukur.'
    },
    wrong: [
      { en: 'AWS Pricing Calculator estimates monthly AWS charges before deployment rather than reviewing architecture pillars.', id: 'AWS Pricing Calculator menghitung estimasi tagihan bulanan sebelum deploy, bukan meninjau 6 pilar arsitektur.' },
      { en: 'AWS CloudFormation provisions infrastructure from templates rather than assessing architectural risk.', id: 'AWS CloudFormation membuat resource dari template IaC, bukan menilai risiko arsitektur.' },
      { en: 'AWS Service Catalog distributes approved IT templates to teams rather than performing Well-Architected reviews.', id: 'AWS Service Catalog membagikan katalog template IT resmi ke tim, bukan melakukan review Well-Architected.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['evaluate a production workload', 'evaluasi beban kerja produksi', 'Fungsi utama AWS Well-Architected Tool'],
      ['six Well-Architected pillars', 'enam pilar Well-Architected', 'Peninjauan arsitektur langsung mengarah ke Well-Architected Tool']
    ],
    tip: {
      en: 'Free self-service review of workloads against the 6 pillars → AWS Well-Architected Tool',
      id: 'Review gratis beban kerja terhadap 6 pilar → AWS Well-Architected Tool'
    }
  },
  {
    id: 'clf-d1-13',
    domain: 1,
    task: '1.2',
    q: {
      en: 'A company adopts consumption-based pricing, attributes cloud bills to each product team, and replaces self-managed databases with managed services to lower total spending. Which Well-Architected pillar is being applied?',
      id: 'Sebuah perusahaan menerapkan model bayar sesuai konsumsi, mengatribusikan tagihan cloud ke setiap tim produk, dan mengganti database yang dikelola sendiri dengan layanan terkelola demi menekan pengeluaran. Pilar Well-Architected mana yang diterapkan?'
    },
    options: [
      { en: 'Cost Optimization', id: 'Cost Optimization' },
      { en: 'Operational Excellence', id: 'Operational Excellence' },
      { en: 'Reliability', id: 'Reliability' },
      { en: 'Security', id: 'Security' }
    ],
    answer: 0,
    why: {
      en: 'Cost Optimization focuses on adopting a consumption model, measuring overall efficiency, attributing expenditure to teams, and avoiding unnecessary costs.',
      id: 'Pilar Cost Optimization berfokus menerapkan model konsumsi, melacak pengeluaran per tim, mengukur efisiensi biaya, dan menghindari pengeluaran yang tidak perlu.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'Operational Excellence targets runbooks, automation, and change processes rather than financial attribution.', id: 'Operational Excellence menargetkan runbook, otomatisasi, dan proses perubahan, bukan atribusi tagihan.' },
      { en: 'Reliability targets fault tolerance and recovery rather than reducing total spend.', id: 'Reliability menargetkan ketahanan gangguan dan pemulihan, bukan menekan total tagihan.' },
      { en: 'Security targets access control, encryption, and compliance rather than billing attribution.', id: 'Security menargetkan kontrol akses, enkripsi, dan kepatuhan, bukan atribusi biaya.' }
    ],
    keywords: [
      ['consumption-based pricing', 'harga sesuai konsumsi', 'Prinsip Adopt a consumption model (Cost Optimization)'],
      ['attributes cloud bills', 'mengatribusikan tagihan cloud', 'Measure & attribute spend → Cost Optimization']
    ],
    tip: {
      en: 'Consumption model + attribute spend + avoid waste → Cost Optimization',
      id: 'Model konsumsi + atribusi biaya + kurangi pemborosan → Cost Optimization'
    }
  },
  {
    id: 'clf-d1-14',
    domain: 1,
    task: '1.3',
    q: {
      en: 'An enterprise planning its cloud journey wants to align IT strategy with business goals, upskill employees for cloud roles, and establish financial and compliance guardrails. Which group of AWS Cloud Adoption Framework (AWS CAF) perspectives focuses on these capabilities?',
      id: 'Sebuah perusahaan yang merencanakan migrasi cloud ingin menyelaraskan strategi IT dengan target bisnis, melatih ulang karyawan untuk peran cloud, dan menetapkan pagar tata kelola keuangan serta kepatuhan. Kelompok perspektif AWS Cloud Adoption Framework (AWS CAF) mana yang berfokus pada hal-hal tersebut?'
    },
    options: [
      { en: 'Platform, Security, and Operations', id: 'Platform, Security, dan Operations' },
      { en: 'Business, People, and Governance', id: 'Business, People, dan Governance' },
      { en: 'Compute, Storage, and Networking', id: 'Compute, Storage, dan Networking' },
      { en: 'Reliability, Performance, and Sustainability', id: 'Reliability, Performance, dan Sustainability' }
    ],
    answer: 1,
    why: {
      en: 'AWS CAF organizes capabilities into six perspectives: three business-focused (Business, People, Governance) and three technical (Platform, Security, Operations). Strategy alignment, workforce readiness, and risk/financial controls belong to Business, People, and Governance.',
      id: 'AWS CAF memiliki 6 perspektif: 3 fokus bisnis (Business, People, Governance) dan 3 fokus teknis (Platform, Security, Operations). Strategi bisnis, kesiapan SDM, dan kontrol tata kelola masuk ke Business, People, dan Governance.'
    },
    wrong: [
      { en: 'Platform, Security, and Operations are the three technical perspectives of AWS CAF, focused on architecture, protection, and running workloads.', id: 'Platform, Security, dan Operations adalah 3 perspektif teknis AWS CAF yang berfokus pada arsitektur, keamanan, dan operasional.' },
      { en: '', id: '' },
      { en: 'Compute, Storage, and Networking are service categories, not AWS CAF perspectives.', id: 'Compute, Storage, dan Networking adalah kategori layanan, bukan perspektif AWS CAF.' },
      { en: 'Reliability, Performance Efficiency, and Sustainability are pillars of the Well-Architected Framework, not AWS CAF perspectives.', id: 'Reliability, Performance Efficiency, dan Sustainability adalah pilar Well-Architected Framework, bukan perspektif AWS CAF.' }
    ],
    keywords: [
      ['align IT strategy with business goals', 'selaraskan strategi IT & bisnis', 'Fokus perspektif Business'],
      ['upskill employees', 'melatih ulang karyawan', 'Fokus perspektif People'],
      ['financial and compliance guardrails', 'pagar tata kelola keuangan & kepatuhan', 'Fokus perspektif Governance']
    ],
    tip: {
      en: 'AWS CAF Business perspectives: Business, People, Governance | Technical: Platform, Security, Operations',
      id: 'AWS CAF Bisnis: Business, People, Governance | Teknis: Platform, Security, Operations'
    }
  },
  {
    id: 'clf-d1-15',
    domain: 1,
    task: '1.3',
    q: {
      en: 'A company must vacate its leased data center within 45 days. To meet the tight deadline, the team decides to move its existing virtual machines directly to Amazon EC2 without modifying application code. Which of the 7 Rs migration strategies is this?',
      id: 'Sebuah perusahaan harus mengosongkan data center sewaannya dalam 45 hari. Demi mengejar tenggat ketat, tim memutuskan memindahkan VM yang ada langsung ke Amazon EC2 tanpa mengubah kode aplikasi. Strategi migrasi 7 Rs mana yang dipakai?'
    },
    options: [
      { en: 'Refactor', id: 'Refactor' },
      { en: 'Repurchase', id: 'Repurchase' },
      { en: 'Rehost', id: 'Rehost' },
      { en: 'Retain', id: 'Retain' }
    ],
    answer: 2,
    why: {
      en: 'Rehost (also called "lift-and-shift") moves applications to the cloud without code changes, making it the fastest way to meet urgent data center exit deadlines (often automated with AWS Application Migration Service).',
      id: 'Rehost ("lift-and-shift") memindahkan aplikasi langsung ke cloud tanpa ubah kode, sehingga paling cepat untuk mengejar tenggat penutupan data center (sering memakai AWS Application Migration Service).'
    },
    wrong: [
      { en: 'Refactor (re-architect) redesigns applications using cloud-native features, which requires significant time and code changes.', id: 'Refactor mendesain ulang aplikasi jadi cloud-native sehingga butuh perubahan kode dan waktu lama.' },
      { en: 'Repurchase replaces an existing application with a different commercial or SaaS product.', id: 'Repurchase mengganti aplikasi lama dengan produk komersial atau SaaS lain.' },
      { en: '', id: '' },
      { en: 'Retain keeps the application in the on-premises environment rather than migrating it now.', id: 'Retain berarti membiarkan aplikasi tetap berada di on-premises tanpa dimigrasikan dulu.' }
    ],
    keywords: [
      ['vacate its leased data center within 45 days', 'tenggat ketat keluar data center', 'Cocok untuk migrasi cepat Rehost'],
      ['without modifying application code', 'tanpa mengubah kode aplikasi', 'Definisi lift-and-shift / Rehost']
    ],
    tip: {
      en: 'Move fast as-is without code changes (lift-and-shift) → Rehost',
      id: 'Pindah cepat apa adanya tanpa ubah kode (lift-and-shift) → Rehost'
    }
  },
  {
    id: 'clf-d1-16',
    domain: 1,
    task: '1.3',
    q: {
      en: 'A company migrates its legacy Java application to AWS. It keeps the core application code unchanged, but moves its self-managed MySQL database to Amazon RDS to reduce database administration overhead. Which migration strategy BEST describes this?',
      id: 'Sebuah perusahaan memigrasikan aplikasi Java lamanya ke AWS. Kode inti aplikasi dibiarkan tetap sama, tetapi database MySQL yang tadinya dikelola sendiri dipindahkan ke Amazon RDS untuk mengurangi beban administrasi DB. Strategi migrasi mana yang PALING tepat?'
    },
    options: [
      { en: 'Retire', id: 'Retire' },
      { en: 'Rehost', id: 'Rehost' },
      { en: 'Repurchase', id: 'Repurchase' },
      { en: 'Replatform', id: 'Replatform' }
    ],
    answer: 3,
    why: {
      en: 'Replatform ("lift, tinker, and shift") makes targeted cloud optimizations—such as switching to a managed database like Amazon RDS—without rewriting the core architecture of the application.',
      id: 'Replatform ("lift, tinker, and shift") melakukan optimasi cloud ringan—seperti pindah ke database terkelola Amazon RDS—tanpa menulis ulang arsitektur inti aplikasi.'
    },
    wrong: [
      { en: 'Retire means decommissioning applications that are no longer needed.', id: 'Retire berarti mematikan aplikasi yang sudah tidak terpakai.' },
      { en: 'Rehost moves both app and self-managed database as-is onto EC2 without adopting managed database services.', id: 'Rehost memindahkan aplikasi dan database apa adanya ke EC2 tanpa menggantinya ke layanan terkelola.' },
      { en: 'Repurchase means switching to a completely different SaaS product rather than running the existing Java application.', id: 'Repurchase berarti berpindah ke produk SaaS baru, bukan tetap menjalankan aplikasi Java yang lama.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['core application code unchanged', 'kode inti tetap sama', 'Bukan Refactor penuh'],
      ['self-managed MySQL database to Amazon RDS', 'pindah MySQL mandiri ke Amazon RDS', 'Optimasi ringan → Replatform']
    ],
    tip: {
      en: 'Keep core code + swap self-managed DB to RDS (lift-tinker-shift) → Replatform',
      id: 'Kode inti sama + ganti DB mandiri ke RDS → Replatform'
    }
  },
  {
    id: 'clf-d1-17',
    domain: 1,
    task: '1.3',
    q: {
      en: 'Instead of migrating its aging on-premises CRM server to AWS, a company decides to cancel the legacy license and subscribe to a cloud-based CRM SaaS solution. Which of the 7 Rs migration strategies is this?',
      id: 'Alih-alih memigrasikan server CRM on-premises yang sudah tua ke AWS, perusahaan memutuskan menghentikan lisensi lama dan berlangganan solusi CRM berbasis SaaS. Strategi migrasi 7 Rs mana ini?'
    },
    options: [
      { en: 'Repurchase', id: 'Repurchase' },
      { en: 'Refactor', id: 'Refactor' },
      { en: 'Relocate', id: 'Relocate' },
      { en: 'Replatform', id: 'Replatform' }
    ],
    answer: 0,
    why: {
      en: 'Repurchase (often called "drop and shop") means moving from a traditional license to a different commercial product, typically a SaaS offering.',
      id: 'Repurchase ("drop and shop") berarti meninggalkan software berlisensi lama dan beralih membeli/berlangganan produk baru, biasanya berupa layanan SaaS.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'Refactor means rewriting and re-architecting your own application using cloud-native services rather than buying a SaaS tool.', id: 'Refactor berarti menulis ulang aplikasi sendiri menjadi cloud-native, bukan berlangganan SaaS.' },
      { en: 'Relocate moves workloads at the hypervisor level (such as VMware Cloud on AWS) without changing applications.', id: 'Relocate memindahkan workload di level hypervisor (seperti VMware) tanpa mengganti aplikasi.' },
      { en: 'Replatform keeps your application while optimizing underlying components like moving a DB to RDS.', id: 'Replatform tetap memakai aplikasi lama dengan optimasi komponen seperti pindah ke RDS.' }
    ],
    keywords: [
      ['cancel the legacy license', 'hentikan lisensi lama', 'Ciri strategi drop-and-shop'],
      ['subscribe to a cloud-based CRM SaaS', 'berlangganan CRM SaaS', 'Pindah ke SaaS → Repurchase']
    ],
    tip: {
      en: 'Replace legacy software with a SaaS subscription (drop and shop) → Repurchase',
      id: 'Ganti aplikasi lama dengan langganan SaaS → Repurchase'
    }
  },
  {
    id: 'clf-d1-18',
    domain: 1,
    task: '1.3',
    q: {
      en: 'A company needs to migrate an on-premises Oracle database to Amazon Aurora PostgreSQL with minimal downtime while keeping data continuously synchronized during the cutover. Which combination of AWS services should the company use?',
      id: 'Sebuah perusahaan perlu memigrasikan database Oracle on-premises ke Amazon Aurora PostgreSQL dengan downtime minimal sambil menyinkronkan data terus-menerus selama transisi. Kombinasi layanan AWS mana yang harus digunakan?'
    },
    options: [
      { en: 'AWS Snowball Edge and Amazon S3', id: 'AWS Snowball Edge dan Amazon S3' },
      { en: 'AWS Database Migration Service (AWS DMS) and AWS Schema Conversion Tool (AWS SCT)', id: 'AWS Database Migration Service (AWS DMS) dan AWS Schema Conversion Tool (AWS SCT)' },
      { en: 'AWS Application Migration Service (MGN) and Amazon EFS', id: 'AWS Application Migration Service (MGN) dan Amazon EFS' },
      { en: 'AWS Storage Gateway and AWS Backup', id: 'AWS Storage Gateway dan AWS Backup' }
    ],
    answer: 1,
    why: {
      en: 'Because Oracle to Aurora PostgreSQL is a heterogeneous migration (different database engines), AWS SCT converts the database schema and code first, and AWS DMS replicates the data continuously with minimal downtime.',
      id: 'Karena Oracle ke Aurora PostgreSQL adalah migrasi heterogen (engine berbeda), AWS SCT mengonversi skema database lebih dulu, lalu AWS DMS mereplikasi datanya terus-menerus dengan downtime minimal.'
    },
    wrong: [
      { en: 'AWS Snowball Edge moves large offline files to S3, but cannot convert Oracle schemas or perform live database replication.', id: 'AWS Snowball Edge memindahkan file besar secara offline ke S3, tidak mengonversi skema Oracle atau replikasi DB langsung.' },
      { en: '', id: '' },
      { en: 'AWS MGN rehosts entire servers onto EC2 rather than converting and migrating schemas between different database engines.', id: 'AWS MGN melakukan rehost server utuh ke EC2, bukan konversi skema antar engine database berbeda.' },
      { en: 'Storage Gateway and AWS Backup provide hybrid file access and centralized backups, not heterogeneous DB conversion.', id: 'Storage Gateway dan AWS Backup untuk penyimpanan hybrid dan backup, bukan konversi database heterogen.' }
    ],
    keywords: [
      ['Oracle database to Amazon Aurora PostgreSQL', 'Oracle ke Aurora PostgreSQL', 'Engine berbeda (heterogen) butuh AWS SCT'],
      ['minimal downtime', 'downtime minimal', 'Replikasi live → AWS DMS'],
      ['continuously synchronized', 'sinkronisasi terus-menerus', 'Fitur continuous data replication di AWS DMS']
    ],
    tip: {
      en: 'Different DB engines + live replication with minimal downtime → AWS SCT + AWS DMS',
      id: 'Engine DB berbeda + replikasi live downtime minimal → AWS SCT + AWS DMS'
    }
  },
  {
    id: 'clf-d1-19',
    domain: 1,
    task: '1.3',
    q: {
      en: 'A research laboratory has 60 TB of archived satellite imagery at a remote site with slow internet connectivity and wants to move the data to Amazon S3 quickly and securely. Which AWS service is BEST suited for this transfer?',
      id: 'Sebuah laboratorium riset memiliki 60 TB citra satelit arsip di lokasi terpencil dengan koneksi internet lambat dan ingin memindahkannya ke Amazon S3 secara cepat dan aman. Layanan AWS mana yang PALING cocok?'
    },
    options: [
      { en: 'AWS Direct Connect', id: 'AWS Direct Connect' },
      { en: 'AWS Database Migration Service (DMS)', id: 'AWS Database Migration Service (DMS)' },
      { en: 'AWS Snow Family (Snowball Edge)', id: 'AWS Snow Family (Snowball Edge)' },
      { en: 'Amazon CloudFront', id: 'Amazon CloudFront' }
    ],
    answer: 2,
    why: {
      en: 'AWS Snow Family devices (such as Snowball Edge) are rugged, tamper-resistant physical devices shipped to your site to copy tens of terabytes offline and ship back to AWS for loading into Amazon S3.',
      id: 'Perangkat AWS Snow Family (seperti Snowball Edge) adalah perangkat fisik tangguh yang dikirim ke lokasimu untuk menyalin puluhan terabyte secara offline lalu dikirim balik ke AWS untuk dimasukkan ke S3.'
    },
    wrong: [
      { en: 'AWS Direct Connect requires installing a dedicated physical fiber circuit, which takes weeks/months and is impractical for a one-time transfer from a remote site.', id: 'AWS Direct Connect butuh pemasangan jalur fiber khusus yang lama dan tidak praktis untuk transfer sekali jalan di lokasi terpencil.' },
      { en: 'AWS DMS migrates relational and NoSQL databases, not 60 TB of raw satellite imagery files.', id: 'AWS DMS untuk migrasi database, bukan 60 TB file citra satelit.' },
      { en: '', id: '' },
      { en: 'Amazon CloudFront delivers cached content out to viewers globally rather than bulk-uploading offline datasets.', id: 'Amazon CloudFront adalah CDN untuk mengirim konten ke pengguna, bukan memindahkan arsip offline.' }
    ],
    keywords: [
      ['60 TB of archived satellite imagery', '60 TB data arsip besar', 'Volume data besar cocok untuk transfer fisik'],
      ['slow internet connectivity', 'koneksi internet lambat', 'Transfer offline → AWS Snow Family']
    ],
    tip: {
      en: 'Large terabyte/petabyte transfer + slow/limited internet → AWS Snow Family',
      id: 'Transfer data puluhan TB + internet lambat → AWS Snow Family'
    }
  },
  {
    id: 'clf-d1-20',
    domain: 1,
    task: '1.3',
    q: {
      en: 'Executive leadership asks what business outcomes adopting the AWS Cloud Adoption Framework (AWS CAF) helps accelerate beyond pure IT cost savings. Which of the following is an official business benefit highlighted by AWS CAF?',
      id: 'Pimpinan perusahaan menanyakan hasil bisnis apa yang dibantu percepatannya oleh AWS Cloud Adoption Framework (AWS CAF) selain sekadar hemat biaya IT. Manakah manfaat bisnis resmi yang disoroti dalam AWS CAF?'
    },
    options: [
      { en: 'Eliminating the need for customer IAM governance', id: 'Menghilangkan kebutuhan tata kelola IAM pelanggan' },
      { en: 'Guaranteeing zero software bugs in custom code', id: 'Menjamin nol bug software pada kode custom' },
      { en: 'Transferring all regulatory compliance responsibility to AWS', id: 'Mengalihkan seluruh tanggung jawab kepatuhan regulasi ke AWS' },
      { en: 'Reduced business risk and improved ESG performance', id: 'Penurunan risiko bisnis dan peningkatan kinerja ESG' }
    ],
    answer: 3,
    why: {
      en: 'AWS CAF specifically connects cloud transformation to four key business outcomes: reduced business risk, improved environmental, social, and governance (ESG) performance, increased revenue, and increased operational efficiency.',
      id: 'AWS CAF secara resmi menyoroti 4 hasil bisnis utama: penurunan risiko bisnis (reduced business risk), peningkatan kinerja ESG, peningkatan pendapatan (increased revenue), dan peningkatan efisiensi operasional.'
    },
    wrong: [
      { en: 'Under the shared responsibility model, customers always manage their own IAM policies and governance.', id: 'Dalam shared responsibility model, pelanggan tetap wajib mengelola kebijakan dan tata kelola IAM sendiri.' },
      { en: 'AWS CAF is a cloud transformation framework and cannot guarantee bug-free custom application code.', id: 'AWS CAF adalah kerangka transformasi cloud, bukan jaminan kode aplikasi bebas bug.' },
      { en: 'Compliance is shared between AWS and the customer; customers remain responsible for their own data and workload compliance.', id: 'Kepatuhan adalah tanggung jawab bersama; pelanggan tetap bertanggung jawab atas kepatuhan data dan aplikasinya.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['AWS Cloud Adoption Framework (AWS CAF)', 'kerangka adopsi cloud AWS', 'Merujuk pada 4 manfaat bisnis resmi AWS CAF'],
      ['business outcomes', 'hasil bisnis', 'Reduced risk, improved ESG, increased revenue, operational efficiency']
    ],
    tip: {
      en: 'AWS CAF business outcomes: reduced risk, improved ESG, increased revenue, operational efficiency',
      id: '4 hasil bisnis AWS CAF: risiko turun, ESG naik, revenue naik, efisiensi operasional naik'
    }
  },
  {
    id: 'clf-d1-21',
    domain: 1,
    task: '1.4',
    q: {
      en: 'A startup founder wants to avoid large upfront capital expenditure (CapEx) on servers and instead treat IT infrastructure as an ongoing variable operating expense (OpEx) that tracks customer growth. Which cloud economics principle describes this shift?',
      id: 'Seorang pendiri startup ingin menghindari belanja modal besar di awal (CapEx) untuk membeli server dan memilih memperlakukan infrastruktur IT sebagai biaya operasional variabel (OpEx) yang mengikuti pertumbuhan pelanggan. Prinsip ekonomi cloud mana yang menggambarkan pergeseran ini?'
    },
    options: [
      { en: 'Trading fixed expenses for variable expenses', id: 'Mengubah biaya tetap (fixed) menjadi biaya variabel' },
      { en: 'Bring Your Own License (BYOL)', id: 'Bring Your Own License (BYOL)' },
      { en: 'Data sovereignty', id: 'Data sovereignty' },
      { en: 'Multi-Region replication', id: 'Replikasi Multi-Region' }
    ],
    answer: 0,
    why: {
      en: 'Moving from buying hardware upfront (CapEx / fixed expense) to paying only for the cloud resources consumed (OpEx / variable expense) is a foundational cloud economics advantage.',
      id: 'Berpindah dari membeli hardware di depan (CapEx / biaya tetap) menjadi membayar sesuai pemakaian cloud (OpEx / biaya variabel) adalah prinsip dasar ekonomi cloud.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'BYOL is a software licensing option for bringing existing vendor licenses to AWS, not the CapEx-to-OpEx shift.', id: 'BYOL adalah strategi membawa lisensi software sendiri ke AWS, bukan pergeseran CapEx ke OpEx.' },
      { en: 'Data sovereignty requires storing data within specific national borders for legal compliance.', id: 'Data sovereignty adalah aturan penyimpanan data di dalam wilayah hukum negara tertentu.' },
      { en: 'Multi-Region replication improves disaster recovery and global latency rather than describing CapEx vs OpEx.', id: 'Replikasi Multi-Region untuk disaster recovery dan latensi global, bukan konsep CapEx vs OpEx.' }
    ],
    keywords: [
      ['upfront capital expenditure (CapEx)', 'belanja modal awal (CapEx)', 'Biaya tetap di on-premises'],
      ['variable operating expense (OpEx)', 'biaya operasional variabel (OpEx)', 'Trade fixed expense for variable expense']
    ],
    tip: {
      en: 'CapEx (upfront hardware) → OpEx (pay as you use) = Trade fixed for variable expense',
      id: 'CapEx (modal awal) → OpEx (bayar sesuai pakai) = Ubah biaya tetap jadi variabel'
    }
  },
  {
    id: 'clf-d1-22',
    domain: 1,
    task: '1.4',
    q: {
      en: 'An audit reveals that 30 production Amazon EC2 instances have average CPU utilization below 8% and memory usage below 15%. Moving these workloads to smaller, better-matched instance types is an example of which cloud economics practice?',
      id: 'Sebuah audit menemukan 30 instance Amazon EC2 produksi memiliki rata-rata pemakaian CPU di bawah 8% dan memori di bawah 15%. Memindahkan beban kerja ini ke tipe instance yang lebih kecil dan sesuai kebutuhan adalah contoh praktik ekonomi cloud apa?'
    },
    options: [
      { en: 'Economies of scale', id: 'Economies of scale' },
      { en: 'Rightsizing', id: 'Rightsizing' },
      { en: 'License consolidation', id: 'Konsolidasi lisensi' },
      { en: 'Vertical partitioning', id: 'Partisi vertikal' }
    ],
    answer: 1,
    why: {
      en: 'Rightsizing is the process of matching instance types and sizes to actual workload performance and capacity requirements at the lowest possible cost—often guided by AWS Compute Optimizer.',
      id: 'Rightsizing adalah proses mencocokkan ukuran dan tipe instance dengan kebutuhan pemakaian nyata agar biaya paling efisien—sering dibantu oleh AWS Compute Optimizer.'
    },
    wrong: [
      { en: 'Economies of scale refers to AWS lowering prices due to massive aggregate customer volume across its platform.', id: 'Economies of scale adalah penurunan harga oleh AWS karena skala raksasa seluruh pelanggannya.' },
      { en: '', id: '' },
      { en: 'License consolidation deals with managing software license entitlements rather than downsizing underutilized EC2 compute.', id: 'Konsolidasi lisensi membahas pengelolaan hak lisensi software, bukan mengecilkan EC2 yang kebesaran.' },
      { en: 'Vertical partitioning is a database table design technique, not a cloud cost-sizing practice.', id: 'Partisi vertikal adalah teknik desain tabel database, bukan penyesuaian ukuran instance.' }
    ],
    keywords: [
      ['CPU utilization below 8%', 'pemakaian CPU di bawah 8%', 'Tanda instance over-provisioned'],
      ['smaller, better-matched instance types', 'tipe instance lebih kecil & sesuai', 'Definisi tepat dari rightsizing']
    ],
    tip: {
      en: 'Downsize over-provisioned instances to match real usage → Rightsizing (Compute Optimizer)',
      id: 'Sesuaikan ukuran instance yang kebesaran ke pemakaian nyata → Rightsizing'
    }
  },
  {
    id: 'clf-d1-23',
    domain: 1,
    task: '1.4',
    q: {
      en: 'A company already owns enterprise Windows Server and SQL Server licenses bound to physical CPU sockets and wants to reuse them on AWS while tracking license compliance centrally. Which approach and service BEST fit this requirement?',
      id: 'Sebuah perusahaan sudah memiliki lisensi enterprise Windows Server dan SQL Server yang terikat pada socket CPU fisik dan ingin memakainya ulang di AWS sambil melacak kepatuhan lisensi secara terpusat. Pendekatan dan layanan mana yang PALING sesuai?'
    },
    options: [
      { en: 'License Included pricing with Amazon Lightsail', id: 'Harga License Included dengan Amazon Lightsail' },
      { en: 'On-Demand Spot Instances with AWS Budgets', id: 'Spot Instances dengan AWS Budgets' },
      { en: 'Bring Your Own License (BYOL) on EC2 Dedicated Hosts with AWS License Manager', id: 'Bring Your Own License (BYOL) di EC2 Dedicated Hosts dengan AWS License Manager' },
      { en: 'AWS Lambda with AWS Pricing Calculator', id: 'AWS Lambda dengan AWS Pricing Calculator' }
    ],
    answer: 2,
    why: {
      en: 'EC2 Dedicated Hosts expose underlying physical sockets and cores required for per-socket BYOL agreements, and AWS License Manager tracks and enforces software license rules across AWS and on-premises.',
      id: 'EC2 Dedicated Hosts menampilkan socket dan core fisik yang dibutuhkan aturan lisensi BYOL per-socket, sementara AWS License Manager melacak dan menegakkan aturan lisensi secara terpusat.'
    },
    wrong: [
      { en: 'License Included buys new hourly licenses from AWS instead of reusing existing socket-bound enterprise licenses.', id: 'License Included membeli lisensi baru per jam dari AWS, bukan memakai ulang lisensi fisik yang sudah dimiliki.' },
      { en: 'Spot Instances run on shared multi-tenant hosts and can be interrupted, making them unsuitable for per-socket BYOL.', id: 'Spot Instances berjalan di host bersama dan bisa diinterupsi, tidak cocok untuk lisensi BYOL per-socket.' },
      { en: '', id: '' },
      { en: 'AWS Lambda runs serverless functions and does not host traditional socket-licensed Windows/SQL Server VMs.', id: 'AWS Lambda adalah fungsi serverless dan tidak menjalankan VM Windows/SQL Server berlisensi socket.' }
    ],
    keywords: [
      ['bound to physical CPU sockets', 'terikat pada socket CPU fisik', 'Butuh EC2 Dedicated Hosts'],
      ['reuse them on AWS', 'memakainya ulang di AWS', 'Strategi Bring Your Own License (BYOL)'],
      ['tracking license compliance', 'melacak kepatuhan lisensi', 'Fungsi AWS License Manager']
    ],
    tip: {
      en: 'Reuse existing socket/core licenses + track rules → BYOL on Dedicated Hosts + AWS License Manager',
      id: 'Pakai ulang lisensi socket/core + lacak aturan → BYOL di Dedicated Hosts + License Manager'
    }
  },
  {
    id: 'clf-d1-24',
    domain: 1,
    task: '1.4',
    q: {
      en: 'A finance director compares an on-premises server quote with an AWS estimate and notices the quote only lists hardware purchase prices. Which on-premises costs are commonly overlooked in a Total Cost of Ownership (TCO) comparison?',
      id: 'Seorang direktur keuangan membandingkan penawaran server on-premises dengan estimasi AWS dan menyadari penawaran itu hanya mencantumkan harga beli hardware. Biaya on-premises apa yang sering terlewat dalam perbandingan Total Cost of Ownership (TCO)?'
    },
    options: [
      { en: 'AWS Support plan fees and CloudFront edge caching', id: 'Biaya paket AWS Support dan caching edge CloudFront' },
      { en: 'Outbound AWS inter-Region data transfer charges', id: 'Biaya transfer data antar-Region AWS' },
      { en: 'AWS Marketplace third-party SaaS subscriptions', id: 'Langganan SaaS pihak ketiga di AWS Marketplace' },
      { en: 'Power, cooling, data center real estate, physical security, and hardware maintenance labor', id: 'Listrik, pendingin, sewa ruang data center, keamanan fisik, dan tenaga perawatan hardware' }
    ],
    answer: 3,
    why: {
      en: 'True on-premises TCO includes far more than server hardware: facility real estate, electricity, cooling, physical security, networking gear, maintenance contracts, and IT staff overhead.',
      id: 'Perhitungan TCO on-premises yang akurat mencakup lebih dari sekadar harga server: sewa ruang, listrik, pendingin, keamanan fisik, perangkat jaringan, maintenance, dan biaya tenaga operasional IT.'
    },
    wrong: [
      { en: 'AWS Support and CloudFront are AWS cloud expenses, not hidden on-premises facility costs.', id: 'AWS Support dan CloudFront adalah biaya cloud AWS, bukan biaya tersembunyi data center on-premises.' },
      { en: 'Inter-Region transfer is an AWS networking cost rather than an on-premises operational expense.', id: 'Transfer antar-Region adalah biaya jaringan AWS, bukan biaya operasional on-premises.' },
      { en: 'AWS Marketplace subscriptions are cloud software charges rather than on-premises data center costs.', id: 'Langganan AWS Marketplace adalah biaya software cloud, bukan biaya data center on-premises.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['on-premises server quote', 'penawaran server on-premises', 'Fokus biaya tersembunyi data center fisik'],
      ['Total Cost of Ownership (TCO)', 'total biaya kepemilikan', 'Harus hitung listrik, cooling, ruang, keamanan fisik, maintenance']
    ],
    tip: {
      en: 'On-prem hidden TCO = power + cooling + real estate + physical security + maintenance staff',
      id: 'Biaya tersembunyi on-prem = listrik + pendingin + ruang + keamanan fisik + tenaga perawatan'
    }
  },
  {
    id: 'clf-d1-25',
    domain: 1,
    task: '1.4',
    q: {
      en: 'Why is AWS able to offer lower pay-as-you-go prices over time than most individual enterprises can achieve in their own private data centers?',
      id: 'Mengapa AWS mampu menawarkan harga pay-as-you-go yang lebih rendah dari waktu ke waktu dibanding kebanyakan perusahaan di data center pribadi mereka sendiri?'
    },
    options: [
      { en: 'Massive economies of scale achieved by aggregating usage from millions of customers', id: 'Economies of scale yang masif berkat penggabungan pemakaian jutaan pelanggan' },
      { en: 'Because AWS only uses single-tenant physical servers for every customer', id: 'Karena AWS hanya memakai server fisik single-tenant untuk setiap pelanggan' },
      { en: 'Because AWS eliminates all data encryption overhead by default', id: 'Karena AWS menghapus seluruh enkripsi data secara default' },
      { en: 'Because customers are prohibited from scaling resources down', id: 'Karena pelanggan dilarang menurunkan skala resource' }
    ],
    answer: 0,
    why: {
      en: 'By aggregating demand from millions of customers worldwide, AWS achieves massive economies of scale in hardware purchasing and operations, translating into lower variable prices for customers.',
      id: 'Dengan menggabungkan kebutuhan jutaan pelanggan di seluruh dunia, AWS mencapai economies of scale besar-besaran dalam pengadaan hardware dan operasional sehingga harga per unit jauh lebih rendah.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'Most AWS services use multi-tenant shared infrastructure to maximize efficiency; single-tenant hosts are optional and cost more.', id: 'Sebagian besar layanan AWS memakai infrastruktur multi-tenant agar efisien; host single-tenant bersifat opsional dan lebih mahal.' },
      { en: 'AWS strongly supports and defaults to encryption (for example, S3 default encryption) and never disables security to cut costs.', id: 'AWS mendukung dan mengaktifkan enkripsi secara luas (mis. enkripsi default S3), bukan mematikan keamanan demi murah.' },
      { en: 'Elasticity explicitly allows customers to scale down or terminate resources anytime to save money.', id: 'Elasticity justru memungkinkan pelanggan mengecilkan atau mematikan resource kapan saja demi hemat.' }
    ],
    keywords: [
      ['lower pay-as-you-go prices', 'harga pay-as-you-go lebih rendah', 'Hasil dari skala ekonomi'],
      ['own private data centers', 'data center pribadi', 'Kalah skala dibanding jutaan pelanggan AWS → economies of scale']
    ],
    tip: {
      en: 'Millions of customers aggregated → lower unit costs = Economies of scale',
      id: 'Gabungan jutaan pelanggan → biaya satuan turun = Economies of scale'
    }
  },
  {
    id: 'clf-d1-26',
    domain: 1,
    task: '1.4',
    q: {
      en: 'An operations team replaces manual server setup checklists with automated AWS CloudFormation templates and scheduled AWS Systems Manager patching. What is a primary cloud economics benefit of this automation?',
      id: 'Sebuah tim operasi mengganti daftar periksa setup server manual dengan template AWS CloudFormation otomatis dan patching terjadwal AWS Systems Manager. Apa manfaat utama ekonomi cloud dari otomatisasi ini?'
    },
    options: [
      { en: 'It removes the need for AWS IAM permissions', id: 'Menghilangkan kebutuhan izin AWS IAM' },
      { en: 'It reduces human error, lowers labor costs, and enables repeatable, faster deployments', id: 'Mengurangi human error, menekan biaya tenaga kerja, dan memungkinkan deployment berulang lebih cepat' },
      { en: 'It automatically converts all On-Demand instances into Spot Instances', id: 'Otomatis mengubah semua instance On-Demand menjadi Spot Instances' },
      { en: 'It makes outbound internet data transfer free of charge', id: 'Membuat transfer data keluar ke internet menjadi gratis' }
    ],
    answer: 1,
    why: {
      en: 'Automation lowers operational labor costs, minimizes costly configuration mistakes (human error), and lets teams repeat consistent deployments quickly across environments.',
      id: 'Otomatisasi menekan biaya kerja manual, meminimalkan kesalahan konfigurasi yang mahal (human error), dan membuat deployment konsisten bisa diulang dengan cepat.'
    },
    wrong: [
      { en: 'Automated tools like CloudFormation and Systems Manager still operate strictly under IAM permissions.', id: 'Alat otomatis seperti CloudFormation dan Systems Manager tetap berjalan mengikuti izin IAM.' },
      { en: '', id: '' },
      { en: 'CloudFormation deploys whatever pricing model you specify; it does not silently switch On-Demand to Spot.', id: 'CloudFormation men-deploy model harga sesuai template, tidak diam-diam mengubah On-Demand menjadi Spot.' },
      { en: 'Outbound data transfer to the internet remains billed according to AWS data transfer pricing.', id: 'Transfer data keluar ke internet tetap dikenakan biaya sesuai tarif data transfer AWS.' }
    ],
    keywords: [
      ['replaces manual server setup', 'ganti setup manual', 'Manfaat otomatisasi'],
      ['benefit of this automation', 'manfaat otomatisasi', 'Lebih sedikit error, hemat tenaga, deployment cepat & repeatable']
    ],
    tip: {
      en: 'Automation in cloud economics → less human error + lower labor cost + repeatable speed',
      id: 'Otomatisasi di ekonomi cloud → minim error + hemat tenaga + cepat & repeatable'
    }
  }
];
if (window.TRACK_CLF) {
  window.TRACK_CLF.questions = window.CLF_QUESTIONS;
}
