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
      en: 'Rehost (also called "lift-and-shift") moves applications to the cloud without code changes, making it the fastest way to meet urgent data center exit deadlines (often automated with AWS Transform MGN, formerly AWS Application Migration Service).',
      id: 'Rehost ("lift-and-shift") memindahkan aplikasi langsung ke cloud tanpa ubah kode, sehingga paling cepat untuk mengejar tenggat penutupan data center (sering memakai AWS Transform MGN, dulu AWS Application Migration Service).'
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
      en: 'After converting its database schema, a company needs to copy existing tables and continuously replicate ongoing changes from an on-premises database to Amazon Aurora PostgreSQL with minimal downtime during cutover. Which AWS service performs this continuous database replication?',
      id: 'Setelah skema database dikonversi, sebuah perusahaan perlu menyalin tabel yang ada dan mereplikasi perubahan berkelanjutan dari database on-premises ke Amazon Aurora PostgreSQL dengan downtime minimal saat cutover. Layanan AWS mana yang melakukan replikasi database berkelanjutan ini?'
    },
    options: [
      { en: 'AWS Schema Conversion Tool (AWS SCT)', id: 'AWS Schema Conversion Tool (AWS SCT)' },
      { en: 'AWS Database Migration Service (AWS DMS)', id: 'AWS Database Migration Service (AWS DMS)' },
      { en: 'AWS Transform MGN (formerly AWS Application Migration Service)', id: 'AWS Transform MGN (dulu AWS Application Migration Service)' },
      { en: 'AWS Storage Gateway', id: 'AWS Storage Gateway' }
    ],
    answer: 1,
    why: {
      en: 'AWS Database Migration Service (AWS DMS) copies database data and supports ongoing change data capture (CDC) replication so the source database stays operational with minimal downtime during cutover. (Schema conversion between different engines is handled separately by AWS SCT or DMS schema conversion.)',
      id: 'AWS Database Migration Service (AWS DMS) menyalin data dan mendukung replikasi perubahan berkelanjutan agar database sumber tetap beroperasi dengan downtime minimal saat cutover. (Konversi struktur skema antar engine berbeda adalah tahap terpisah, misalnya dengan AWS SCT.)'
    },
    wrong: [
      { en: 'AWS SCT is a desktop tool that converts database schemas and stored procedure code between different engines; it does not continuously replicate live table changes.', id: 'AWS SCT adalah alat desktop untuk mengonversi skema dan kode database antar engine berbeda, bukan mereplikasi perubahan data secara berkelanjutan.' },
      { en: '', id: '' },
      { en: 'AWS Transform MGN (formerly AWS Application Migration Service) rehosts entire physical or virtual servers to Amazon EC2 rather than performing live logical database replication to Aurora.', id: 'AWS Transform MGN (dulu Application Migration Service) merehost server fisik/VM utuh ke EC2, bukan replikasi database logis ke Aurora.' },
      { en: 'AWS Storage Gateway connects on-premises apps to cloud file, volume, or tape storage rather than replicating live relational databases.', id: 'AWS Storage Gateway adalah jembatan storage hybrid on-premises ke cloud, bukan layanan replikasi database.' }
    ],
    keywords: [
      ['continuously replicate ongoing changes', 'replikasi perubahan berkelanjutan', 'Replikasi data DB live → AWS DMS'],
      ['minimal downtime during cutover', 'downtime minimal saat cutover', 'Konversi skema terpisah (SCT), penyalinan & replikasi = AWS DMS']
    ],
    tip: {
      en: 'Copy & continuously replicate database changes with minimal downtime → AWS DMS (Convert heterogeneous schema → AWS SCT)',
      id: 'Salin & replikasi perubahan database dengan downtime minimal → AWS DMS (Konversi skema heterogen → AWS SCT)'
    }
  },
  {
    id: 'clf-d1-19',
    domain: 1,
    task: '1.3',
    q: {
      en: 'An enterprise wants to automate lift-and-shift rehosting of 40 on-premises Linux and Windows servers onto Amazon EC2 with minimal cutover downtime using AWS current server-migration service. Which service is designed for this?',
      id: 'Sebuah perusahaan ingin mengotomatiskan migrasi lift-and-shift (rehost) 40 server Linux dan Windows on-premises ke Amazon EC2 dengan downtime cutover minimal memakai layanan migrasi server AWS saat ini. Layanan mana yang dirancang untuk ini?'
    },
    options: [
      { en: 'AWS Direct Connect', id: 'AWS Direct Connect' },
      { en: 'AWS Database Migration Service (DMS)', id: 'AWS Database Migration Service (DMS)' },
      { en: 'AWS Transform MGN (formerly AWS Application Migration Service)', id: 'AWS Transform MGN (dulu AWS Application Migration Service)' },
      { en: 'AWS Data Transfer Terminal', id: 'AWS Data Transfer Terminal' }
    ],
    answer: 2,
    why: {
      en: 'AWS Transform MGN (formerly AWS Application Migration Service) automates lift-and-shift rehosting by continuously replicating physical or virtual servers to Amazon EC2 with minimal cutover downtime. Note: Migration Hub and Application Discovery Service are closed to new customers (shutdown 31 Jan 2027), and Snowball Edge is closed to new customers (commercial-Region support ends 31 Dec 2026); AWS DataSync or Data Transfer Terminal handle large file transfers.',
      id: 'AWS Transform MGN (dulu AWS Application Migration Service) mengotomatiskan rehost lift-and-shift dengan mereplikasi server fisik/VM ke Amazon EC2 secara berkelanjutan. Catatan: Migration Hub & Application Discovery Service ditutup bagi pelanggan baru (berakhir 31 Jan 2027), dan Snowball Edge ditutup bagi pelanggan baru (dukungan Region komersial berakhir 31 Des 2026); transfer data besar kini memakai DataSync atau Data Transfer Terminal.'
    },
    wrong: [
      { en: 'AWS Direct Connect provides a dedicated private fiber network link to AWS, not automated server replication and EC2 cutover.', id: 'AWS Direct Connect adalah koneksi jaringan fiber privat ke AWS, bukan layanan replikasi server dan cutover ke EC2.' },
      { en: 'AWS DMS migrates and replicates databases rather than rehosting full Linux and Windows operating systems to EC2.', id: 'AWS DMS untuk migrasi dan replikasi database, bukan rehost server Linux/Windows utuh ke EC2.' },
      { en: '', id: '' },
      { en: 'AWS Data Transfer Terminal lets customers bring physical storage media to an AWS facility for high-speed data upload to AWS, rather than replicating live servers to EC2.', id: 'AWS Data Transfer Terminal digunakan dengan membawa media penyimpanan fisik ke fasilitas AWS untuk unggah data cepat, bukan mereplikasi server aktif ke EC2.' }
    ],
    keywords: [
      ['automate lift-and-shift rehosting', 'otomatisasi rehost lift-and-shift', 'Rehost server ke EC2 → AWS Transform MGN (dulu Application Migration Service)'],
      ['on-premises Linux and Windows servers onto Amazon EC2', 'server fisik/VM ke EC2', 'Berbeda dari DMS (database) dan Data Transfer Terminal (bawa media fisik)']
    ],
    tip: {
      en: 'Automated server rehosting to EC2 → AWS Transform MGN (formerly Application Migration Service); Snowball Edge is closed to new customers',
      id: 'Rehost server otomatis ke EC2 → AWS Transform MGN (dulu Application Migration Service); Snowball Edge tutup pelanggan baru'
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
  },

  // ===================== DOMAIN 2: Security and Compliance (32 questions) =====================
  {
    id: 'clf-d2-01',
    domain: 2,
    task: '2.1',
    q: {
      en: 'Under the AWS Shared Responsibility Model, which security task is strictly the responsibility of AWS ("Security OF the Cloud")?',
      id: 'Dalam AWS Shared Responsibility Model, tugas keamanan mana yang sepenuhnya menjadi tanggung jawab AWS ("Security OF the Cloud")?'
    },
    options: [
      { en: 'Configuring Amazon S3 bucket policies and access permissions', id: 'Mengatur kebijakan bucket Amazon S3 dan izin aksesnya' },
      { en: 'Applying operating system security patches on Amazon EC2 instances', id: 'Memasang patch keamanan sistem operasi pada instance Amazon EC2' },
      { en: 'Securing physical data center facilities, hardware, and virtualization hypervisors', id: 'Mengamankan fasilitas data center fisik, hardware, dan hypervisor virtualisasi' },
      { en: 'Enabling multi-factor authentication (MFA) for IAM users', id: 'Mengaktifkan multi-factor authentication (MFA) untuk pengguna IAM' }
    ],
    answer: 2,
    why: {
      en: 'AWS is responsible for "Security OF the Cloud," which includes physical security of data centers, server hardware, global networking infrastructure, and the virtualization layer (hypervisors).',
      id: 'AWS bertanggung jawab atas "Security OF the Cloud", termasuk keamanan fisik data center, hardware server, infrastruktur jaringan global, dan lapisan virtualisasi (hypervisor).'
    },
    wrong: [
      { en: 'S3 bucket policies and data access permissions are customer responsibilities ("Security IN the Cloud").', id: 'Kebijakan bucket S3 dan izin data adalah tanggung jawab pelanggan ("Security IN the Cloud").' },
      { en: 'Patching the guest OS on Amazon EC2 instances is always the customer responsibility.', id: 'Patching guest OS pada instance Amazon EC2 selalu menjadi tanggung jawab pelanggan.' },
      { en: '', id: '' },
      { en: 'Managing IAM users and enabling MFA are customer identity responsibilities.', id: 'Mengelola user IAM dan mengaktifkan MFA adalah tanggung jawab identitas milik pelanggan.' }
    ],
    keywords: [
      ['Shared Responsibility Model', 'model tanggung jawab bersama', 'Memisahkan Security OF vs IN the Cloud'],
      ['Security OF the Cloud', 'keamanan DARI cloud', 'Selalu mencakup fisik, hardware, jaringan global, dan hypervisor']
    ],
    tip: {
      en: 'AWS = Security OF the Cloud (physical, hardware, global network, hypervisor)',
      id: 'AWS = Security OF the Cloud (fisik, hardware, jaringan global, hypervisor)'
    }
  },
  {
    id: 'clf-d2-02',
    domain: 2,
    task: '2.1',
    q: {
      en: 'A company hosts a custom ERP application on Amazon EC2 Linux instances. Who is responsible for patching the Linux guest operating system and configuring the instance-level firewall rules?',
      id: 'Sebuah perusahaan menjalankan aplikasi ERP custom di instance Linux Amazon EC2. Siapa yang bertanggung jawab mem-patch sistem operasi tamu Linux dan mengatur aturan firewall tingkat instance?'
    },
    options: [
      { en: 'AWS handles both tasks automatically for all EC2 instances', id: 'AWS menangani kedua tugas secara otomatis untuk semua instance EC2' },
      { en: 'AWS patches the Linux guest OS, and the customer configures firewall rules', id: 'AWS mem-patch guest OS Linux, dan pelanggan mengatur aturan firewall' },
      { en: 'The customer patches the Linux guest OS, and AWS configures security group rules', id: 'Pelanggan mem-patch guest OS Linux, dan AWS mengatur aturan security group' },
      { en: 'The customer is responsible for both patching the guest OS and configuring firewall rules', id: 'Pelanggan bertanggung jawab atas keduanya: patching guest OS dan mengatur aturan firewall' }
    ],
    answer: 3,
    why: {
      en: 'Amazon EC2 is an Infrastructure as a Service (IaaS) offering, so the customer manages everything inside the instance—including guest OS updates/patches, installed software, and firewall rules (security groups and host firewalls).',
      id: 'Amazon EC2 adalah layanan IaaS, sehingga pelanggan mengelola seluruh isi di dalam instance, termasuk patch guest OS, aplikasi, dan konfigurasi firewall (security group & firewall OS).'
    },
    wrong: [
      { en: 'AWS patches the underlying host hardware and hypervisor, never the customer guest OS inside EC2.', id: 'AWS mem-patch host fisik dan hypervisor di bawahnya, bukan guest OS di dalam EC2.' },
      { en: 'AWS does not log into customer EC2 instances to patch the guest operating system.', id: 'AWS tidak masuk ke dalam EC2 pelanggan untuk mem-patch sistem operasi tamu.' },
      { en: 'Customers define and maintain their own security group and NACL rules in their VPC.', id: 'Pelanggan sendiri yang menentukan dan merawat aturan security group dan NACL di VPC-nya.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['Amazon EC2 Linux instances', 'instance Linux EC2', 'Layanan IaaS: pelanggan kelola guest OS & firewall'],
      ['patching the Linux guest operating system', 'patch guest OS Linux', 'Tanggung jawab pelanggan di EC2']
    ],
    tip: {
      en: 'Amazon EC2 (IaaS) → Customer patches guest OS & configures security groups',
      id: 'Amazon EC2 (IaaS) → Pelanggan patch guest OS & atur firewall/security group'
    }
  },
  {
    id: 'clf-d2-03',
    domain: 2,
    task: '2.1',
    q: {
      en: 'A development team migrates its self-managed PostgreSQL database from Amazon EC2 to a standard managed Amazon RDS DB instance. How does responsibility shift under the AWS Shared Responsibility Model?',
      id: 'Sebuah tim pengembang memindahkan database PostgreSQL yang tadinya dikelola sendiri di EC2 ke instance Amazon RDS terkelola standar. Bagaimana pergeseran tanggung jawab menurut AWS Shared Responsibility Model?'
    },
    options: [
      { en: 'AWS takes over patching the underlying OS and minor database engine patches, while the customer still plans major upgrades, chooses availability options, and manages schema, access, and encryption', id: 'AWS mengambil alih patching OS dasar dan minor patch engine DB, sementara pelanggan tetap merencanakan major upgrade, memilih opsi ketersediaan, serta mengelola skema, akses, dan enkripsi' },
      { en: 'AWS takes over all customer data classification and IAM user permissions', id: 'AWS mengambil alih seluruh klasifikasi data pelanggan dan izin user IAM' },
      { en: 'The customer must still manually patch the RDS underlying Linux operating system', id: 'Pelanggan tetap harus mem-patch sistem operasi Linux di bawah RDS secara manual' },
      { en: 'There is no shift in responsibility between EC2 and Amazon RDS', id: 'Tidak ada pergeseran tanggung jawab antara EC2 dan Amazon RDS' }
    ],
    answer: 0,
    why: {
      en: 'On a standard managed Amazon RDS DB instance, AWS handles underlying OS patching, minor database engine patches, and hardware maintenance, while the customer still plans major version upgrades, selects availability deployments (such as Multi-AZ for failover), and owns database schema, firewall/SG rules, and encryption choices.',
      id: 'Pada instance Amazon RDS terkelola standar, AWS mengurus patching OS dasar, minor patch engine DB, dan hardware, sedangkan pelanggan tetap merencanakan major version upgrade, memilih opsi ketersediaan (seperti Multi-AZ), serta mengatur skema, akses/firewall, dan enkripsi.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'Customers always retain responsibility for their own data classification and IAM access policies.', id: 'Pelanggan selalu bertanggung jawab atas klasifikasi data dan kebijakan akses IAM miliknya.' },
      { en: 'RDS does not expose SSH access to the underlying OS; AWS patches it for you.', id: 'RDS tidak memberikan akses SSH ke OS dasarnya; AWS yang mem-patch OS tersebut.' },
      { en: 'Moving from IaaS (EC2) to a managed service (RDS) shifts OS and DB engine maintenance from the customer to AWS.', id: 'Pindah dari IaaS (EC2) ke layanan terkelola (RDS) jelas menggeser tugas patch OS & DB engine ke AWS.' }
    ],
    keywords: [
      ['Amazon EC2 to a standard managed Amazon RDS', 'pindah dari EC2 ke RDS standar', 'Pergeseran tanggung jawab IaaS → Managed Service'],
      ['responsibility shift', 'pergeseran tanggung jawab', 'Di RDS standar, AWS patch OS & minor engine; pelanggan rencana major upgrade & akses']
    ],
    tip: {
      en: 'Amazon RDS → AWS patches OS & DB engine; customer owns schema, access, encryption',
      id: 'Amazon RDS → AWS patch OS & DB engine; pelanggan urus skema, akses, enkripsi'
    }
  },
  {
    id: 'clf-d2-04',
    domain: 2,
    task: '2.1',
    q: {
      en: 'An engineering team builds a serverless API using AWS Lambda with a managed Python runtime. Which items remain the customer responsibility for AWS Lambda?',
      id: 'Sebuah tim engineering membangun API serverless memakai AWS Lambda dengan managed Python runtime. Hal mana saja yang tetap menjadi tanggung jawab pelanggan pada AWS Lambda?'
    },
    options: [
      { en: 'Patching the Lambda execution environment OS and underlying server hardware', id: 'Mem-patch OS lingkungan eksekusi Lambda dan hardware server di bawahnya' },
      { en: 'Writing secure function code, configuring IAM execution roles, and protecting application data', id: 'Menulis kode fungsi yang aman, mengatur IAM execution role, dan melindungi data aplikasi' },
      { en: 'Managing physical rack access and environmental controls in the AWS data center', id: 'Mengelola akses rak fisik dan kontrol lingkungan di data center AWS' },
      { en: 'Updating the managed Python runtime binaries provided by AWS', id: 'Memperbarui biner runtime Python terkelola yang disediakan oleh AWS' }
    ],
    answer: 1,
    why: {
      en: 'With AWS Lambda managed runtimes, AWS manages the underlying host, OS, and managed language runtime patches. The customer remains responsible for function code, dependencies, IAM roles, and data—and if a team packages Lambda as a container image instead, the customer must rebuild and redeploy updated images to consume runtime fixes.',
      id: 'Pada AWS Lambda dengan managed runtime, AWS mengelola host, OS, dan patch runtime terkelola. Pelanggan tetap bertanggung jawab atas kode fungsi, library, IAM role, dan data—serta wajib membangun ulang dan men-deploy ulang image bila memakai Lambda container image.'
    },
    wrong: [
      { en: 'AWS manages and patches the underlying OS and hardware for Lambda execution environments.', id: 'AWS yang mengelola dan mem-patch OS dasar serta hardware lingkungan eksekusi Lambda.' },
      { en: '', id: '' },
      { en: 'Physical data center security and HVAC are inherited controls managed solely by AWS.', id: 'Keamanan fisik dan pendingin data center adalah kontrol bawaan yang sepenuhnya dikelola AWS.' },
      { en: 'AWS maintains and patches AWS-managed Lambda runtimes (whereas container image owners must rebuild and redeploy their own images).', id: 'AWS merawat dan mem-patch managed runtime Lambda (sedangkan pemilik Lambda container image harus rebuild & redeploy image sendiri).' }
    ],
    keywords: [
      ['AWS Lambda', 'layanan serverless Lambda', 'AWS urus infra/OS/runtime; pelanggan urus kode, IAM, data'],
      ['customer responsibility', 'tanggung jawab pelanggan', 'Kode fungsi, IAM role, dan data selalu milik pelanggan']
    ],
    tip: {
      en: 'AWS Lambda → AWS manages OS/runtime/infra; customer owns code, IAM permissions, and data',
      id: 'AWS Lambda → AWS urus OS/runtime/infra; pelanggan urus kode, IAM, dan data'
    }
  },
  {
    id: 'clf-d2-05',
    domain: 2,
    task: '2.1',
    q: {
      en: 'Which of the following is classified as a "shared control" between AWS and the customer under the AWS Shared Responsibility Model?',
      id: 'Manakah di bawah ini yang termasuk "shared control" (kontrol bersama) antara AWS dan pelanggan dalam AWS Shared Responsibility Model?'
    },
    options: [
      { en: 'Physical security of AWS data centers', id: 'Keamanan fisik data center AWS' },
      { en: 'Customer data classification in Amazon S3', id: 'Klasifikasi data pelanggan di Amazon S3' },
      { en: 'Patch management and security awareness training', id: 'Patch management dan pelatihan kesadaran keamanan (awareness & training)' },
      { en: 'Maintenance of AWS global fiber backbone cables', id: 'Perawatan kabel fiber tulang punggung global AWS' }
    ],
    answer: 2,
    why: {
      en: 'Shared controls apply to both the infrastructure layer and the customer layer in separate contexts: Patch Management (AWS patches infra, customer patches guest OS/apps), Configuration Management, and Awareness & Training (each trains its own staff).',
      id: 'Shared controls berlaku di lapisan masing-masing: Patch Management (AWS patch infra, pelanggan patch guest OS/app), Configuration Management, serta Awareness & Training (masing-masing melatih stafnya).'
    },
    wrong: [
      { en: 'Physical data center security is an inherited control owned 100% by AWS.', id: 'Keamanan fisik data center adalah inherited control yang 100% ditangani AWS.' },
      { en: 'Customer data classification is a customer-specific control owned solely by the customer.', id: 'Klasifikasi data pelanggan adalah kontrol khusus milik pelanggan sendiri.' },
      { en: '', id: '' },
      { en: 'Global fiber backbone maintenance is purely an AWS responsibility ("Security OF the Cloud").', id: 'Perawatan kabel fiber global sepenuhnya tanggung jawab AWS ("Security OF the Cloud").' }
    ],
    keywords: [
      ['shared control', 'kontrol bersama', 'Patch management, configuration management, awareness & training'],
      ['Shared Responsibility Model', 'model tanggung jawab bersama', 'Bedakan inherited (AWS), shared (keduanya), dan customer-specific']
    ],
    tip: {
      en: 'Shared controls = Patch Management + Configuration Management + Awareness & Training',
      id: 'Shared controls = Patch Management + Configuration Management + Awareness & Training'
    }
  },
  {
    id: 'clf-d2-06',
    domain: 2,
    task: '2.1',
    q: {
      en: 'An auditor asks how a startup verifies fire suppression, biometric door locks, and HVAC environmental controls for the servers hosting its AWS workloads. What type of control does this represent?',
      id: 'Seorang auditor menanyakan bagaimana startup memverifikasi sistem pemadam kebakaran, kunci pintu biometrik, dan kontrol lingkungan HVAC untuk server yang menjalankan aplikasi AWS-nya. Jenis kontrol apa ini?'
    },
    options: [
      { en: 'Customer-specific control', id: 'Kontrol khusus pelanggan (customer-specific control)' },
      { en: 'Application-layer control', id: 'Kontrol lapisan aplikasi' },
      { en: 'Shared control', id: 'Kontrol bersama (shared control)' },
      { en: 'Inherited control', id: 'Kontrol bawaan yang diwarisi dari AWS (inherited control)' }
    ],
    answer: 3,
    why: {
      en: 'Physical and environmental controls—such as biometric access, guards, fire suppression, and HVAC—are Inherited Controls that customers fully inherit from AWS.',
      id: 'Kontrol fisik dan lingkungan—seperti akses biometrik, penjagaan, pemadam api, dan HVAC—adalah Inherited Controls yang sepenuhnya diwarisi pelanggan dari AWS.'
    },
    wrong: [
      { en: 'Customer-specific controls are controls solely implemented by the customer, such as encrypting sensitive data inside their app.', id: 'Customer-specific controls adalah kontrol yang murni dibuat pelanggan, seperti enkripsi sisi aplikasi.' },
      { en: 'Fire suppression and door locks are physical facility controls, not application-layer software controls.', id: 'Pemadam api dan kunci pintu adalah kontrol fasilitas fisik, bukan lapisan aplikasi.' },
      { en: 'Customers cannot enter AWS data centers or share physical door lock duties; these are 100% inherited from AWS.', id: 'Pelanggan tidak bisa masuk ke data center AWS; keamanan fisik 100% diwarisi dari AWS.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['fire suppression, biometric door locks, and HVAC', 'pemadam api, kunci biometrik, HVAC', 'Contoh klasik kontrol fisik & lingkungan'],
      ['type of control', 'jenis kontrol', 'Fisik & lingkungan → Inherited control']
    ],
    tip: {
      en: 'Physical & environmental controls (doors, guards, HVAC) → Inherited controls (100% AWS)',
      id: 'Kontrol fisik & lingkungan (pintu, penjaga, HVAC) → Inherited controls (100% AWS)'
    }
  },
  {
    id: 'clf-d2-07',
    domain: 2,
    task: '2.1',
    q: {
      en: 'A company stores confidential invoices in Amazon S3. Which statement accurately describes responsibility for protecting those files?',
      id: 'Sebuah perusahaan menyimpan faktur rahasia di Amazon S3. Pernyataan mana yang akurat menjelaskan tanggung jawab perlindungan file tersebut?'
    },
    options: [
      { en: 'AWS secures the underlying S3 storage infrastructure, while the customer controls bucket policies, access permissions, and encryption choices', id: 'AWS mengamankan infrastruktur storage S3 di bawahnya, sementara pelanggan mengatur bucket policy, izin akses, dan pilihan enkripsi' },
      { en: 'AWS writes and audits custom bucket policies for every customer bucket', id: 'AWS menulis dan mengaudit bucket policy custom untuk setiap bucket pelanggan' },
      { en: 'The customer is responsible for replacing failed physical hard drives inside S3 data centers', id: 'Pelanggan bertanggung jawab mengganti hard drive fisik yang rusak di data center S3' },
      { en: 'AWS automatically makes all buckets public unless the customer buys AWS Enterprise Support', id: 'AWS otomatis membuat semua bucket publik kecuali pelanggan membeli AWS Enterprise Support' }
    ],
    answer: 0,
    why: {
      en: 'Amazon S3 is an abstract managed service: AWS operates and secures the storage hardware and software platform, while the customer is responsible for data classification, IAM/bucket access policies, Block Public Access settings, and encryption key management.',
      id: 'Amazon S3 adalah layanan terkelola: AWS mengamankan hardware dan platform S3, sementara pelanggan bertanggung jawab atas klasifikasi data, bucket policy/IAM, pengaturan Block Public Access, dan kunci enkripsi.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'Customers author and maintain their own S3 bucket policies and IAM permissions.', id: 'Pelanggan sendiri yang menyusun dan merawat bucket policy serta izin IAM-nya.' },
      { en: 'Physical disk replacement and hardware decommissioning are strictly AWS responsibilities.', id: 'Penggantian disk fisik dan pemusnahan hardware sepenuhnya tanggung jawab AWS.' },
      { en: 'S3 buckets block public access by default for all accounts regardless of support plan.', id: 'Bucket S3 memblokir akses publik secara default untuk semua akun tanpa perlu paket Support tertentu.' }
    ],
    keywords: [
      ['confidential invoices in Amazon S3', 'faktur rahasia di S3', 'Layanan abstrak/terkelola: AWS urus infra, pelanggan urus akses & enkripsi'],
      ['responsibility for protecting', 'tanggung jawab perlindungan', 'Bucket policy, IAM, dan enkripsi adalah milik pelanggan']
    ],
    tip: {
      en: 'Amazon S3 → AWS secures storage platform; customer controls policies, permissions & encryption',
      id: 'Amazon S3 → AWS amankan platform storage; pelanggan atur policy, izin & enkripsi'
    }
  },
  {
    id: 'clf-d2-08',
    domain: 2,
    task: '2.1',
    q: {
      en: 'A security engineer decommissions an EBS volume that held regulated financial records. Who is responsible for securely wiping and destroying the physical storage media at end-of-life?',
      id: 'Seorang security engineer menghapus volume EBS yang pernah menyimpan catatan keuangan teregulasi. Siapa yang bertanggung jawab menghapus dan menghancurkan media penyimpanan fisik di akhir masa pakainya?'
    },
    options: [
      { en: 'The customer, by visiting the AWS Region data center', id: 'Pelanggan, dengan mendatangi data center AWS Region' },
      { en: 'AWS, as part of physical hardware decommissioning under Security OF the Cloud', id: 'AWS, sebagai bagian dari pemusnahan hardware fisik di bawah Security OF the Cloud' },
      { en: 'A third-party auditor selected from AWS Marketplace', id: 'Auditor pihak ketiga yang dipilih dari AWS Marketplace' },
      { en: 'Both AWS and the customer equally', id: 'AWS dan pelanggan bersama-sama secara setara' }
    ],
    answer: 1,
    why: {
      en: 'Physical media disposal and hardware decommissioning (following standards like NIST 800-88) are completely handled by AWS as part of Security OF the Cloud.',
      id: 'Pemusnahan media penyimpanan fisik dan hardware di akhir masa pakainya sepenuhnya ditangani oleh AWS sebagai bagian dari Security OF the Cloud.'
    },
    wrong: [
      { en: 'Customers are never permitted physical access to AWS data centers or storage drives.', id: 'Pelanggan tidak pernah diizinkan mengakses secara fisik data center atau hard drive AWS.' },
      { en: '', id: '' },
      { en: 'Hardware destruction is performed directly by AWS staff under strict security procedures, not via AWS Marketplace.', id: 'Pemusnahan hardware dilakukan langsung oleh tim AWS sesuai prosedur ketat, bukan lewat AWS Marketplace.' },
      { en: 'Physical media destruction is purely an AWS inherited control, not a shared task.', id: 'Pemusnahan media fisik adalah kontrol penuh AWS, bukan tugas bersama.' }
    ],
    keywords: [
      ['destroying the physical storage media', 'menghancurkan media penyimpanan fisik', 'Termasuk physical hardware decommissioning (tanggung jawab AWS)'],
      ['end-of-life', 'akhir masa pakai', 'Ditangani penuh oleh AWS di bawah Security OF the Cloud']
    ],
    tip: {
      en: 'Physical hardware & storage media destruction → 100% AWS (Security OF the Cloud)',
      id: 'Pemusnahan hardware & disk fisik → 100% tanggung jawab AWS'
    }
  },
  {
    id: 'clf-d2-09',
    domain: 2,
    task: '2.2',
    q: {
      en: 'A healthcare startup needs to download AWS SOC 2 and ISO 27001 audit reports and sign an online Business Associate Addendum (BAA) for HIPAA compliance. Which AWS service provides both on demand?',
      id: 'Sebuah startup kesehatan perlu mengunduh laporan audit SOC 2 serta ISO 27001 milik AWS dan menandatangani Business Associate Addendum (BAA) online untuk kepatuhan HIPAA. Layanan AWS mana yang menyediakan keduanya secara on-demand?'
    },
    options: [
      { en: 'AWS Audit Manager', id: 'AWS Audit Manager' },
      { en: 'AWS Config', id: 'AWS Config' },
      { en: 'AWS Artifact', id: 'AWS Artifact' },
      { en: 'AWS Security Hub', id: 'AWS Security Hub' }
    ],
    answer: 2,
    why: {
      en: 'AWS Artifact is the self-service portal for downloading AWS security and compliance Reports (SOC, ISO, PCI) and reviewing/accepting AWS Agreements such as the HIPAA BAA.',
      id: 'AWS Artifact adalah portal mandiri untuk mengunduh Reports kepatuhan AWS (SOC, ISO, PCI) serta meninjau/menandatangani Agreements seperti BAA untuk HIPAA.'
    },
    wrong: [
      { en: 'AWS Audit Manager helps customers continuously collect audit evidence from their own AWS accounts rather than downloading AWS SOC/ISO reports or signing BAAs.', id: 'AWS Audit Manager mengumpulkan bukti audit dari akun pelanggan sendiri, bukan tempat unduh laporan SOC/ISO AWS atau tanda tangan BAA.' },
      { en: 'AWS Config records and evaluates resource configuration changes rather than hosting compliance agreements.', id: 'AWS Config merekam dan mengevaluasi perubahan konfigurasi resource, bukan portal dokumen perjanjian kepatuhan.' },
      { en: '', id: '' },
      { en: 'AWS Security Hub aggregates security findings and runs posture checks rather than providing downloadable audit reports or BAA agreements.', id: 'AWS Security Hub mengumpulkan temuan keamanan akun, bukan menyediakan laporan audit SOC/ISO atau BAA.' }
    ],
    keywords: [
      ['SOC 2 and ISO 27001 audit reports', 'laporan audit SOC 2 & ISO 27001', 'AWS Artifact Reports'],
      ['Business Associate Addendum (BAA)', 'perjanjian BAA HIPAA', 'AWS Artifact Agreements']
    ],
    tip: {
      en: 'Download AWS compliance reports (SOC/ISO/PCI) + sign Agreements (BAA) → AWS Artifact',
      id: 'Unduh laporan kepatuhan AWS (SOC/ISO/PCI) + tanda tangan BAA → AWS Artifact'
    }
  },
  {
    id: 'clf-d2-10',
    domain: 2,
    task: '2.2',
    q: {
      en: 'A security team wants to know exactly which IAM user deleted an Amazon S3 bucket yesterday afternoon, including the source IP address and timestamp of the API request. Which AWS service provides this audit history?',
      id: 'Sebuah tim keamanan ingin tahu persis user IAM mana yang menghapus bucket Amazon S3 kemarin sore, lengkap dengan alamat IP asal dan waktu permintaan API-nya. Layanan AWS mana yang menyediakan riwayat audit ini?'
    },
    options: [
      { en: 'Amazon CloudWatch', id: 'Amazon CloudWatch' },
      { en: 'Amazon Inspector', id: 'Amazon Inspector' },
      { en: 'Amazon GuardDuty', id: 'Amazon GuardDuty' },
      { en: 'AWS CloudTrail', id: 'AWS CloudTrail' }
    ],
    answer: 3,
    why: {
      en: 'AWS CloudTrail logs every API call and console/CLI/SDK action across your AWS account—recording who made the call, what resource was affected, when it happened, and from which IP address.',
      id: 'AWS CloudTrail mencatat seluruh panggilan API dan aksi di Console/CLI/SDK akun AWS—merekam siapa pelakunya, resource apa yang diubah, kapan, dan dari IP mana.'
    },
    wrong: [
      { en: 'Amazon CloudWatch monitors performance metrics, application logs, and operational alarms rather than user API audit trails.', id: 'Amazon CloudWatch memantau metrik performa, log aplikasi, dan alarm operasional, bukan jejak audit panggilan API.' },
      { en: 'Amazon Inspector scans EC2 instances, container images, and Lambda functions for software vulnerabilities.', id: 'Amazon Inspector memindai kerentanan software di EC2, ECR, dan Lambda.' },
      { en: 'Amazon GuardDuty analyzes logs (including CloudTrail) to alert on malicious threats rather than serving as the raw API audit ledger.', id: 'Amazon GuardDuty menganalisis log untuk mendeteksi ancaman, bukan pencatat utama riwayat seluruh panggilan API.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['which IAM user deleted', 'user IAM mana yang menghapus', 'Pertanyaan "who did what" → AWS CloudTrail'],
      ['source IP address and timestamp of the API request', 'IP asal & waktu panggilan API', 'Catatan khas API audit trail di CloudTrail']
    ],
    tip: {
      en: 'Who called which API, when, and from where? → AWS CloudTrail',
      id: 'Siapa memanggil API apa, kapan, dari IP mana? → AWS CloudTrail'
    }
  },
  {
    id: 'clf-d2-11',
    domain: 2,
    task: '2.2',
    q: {
      en: 'A compliance officer needs a continuous record of how Amazon EC2 security groups and Amazon S3 bucket settings change over time, plus automatic alerts whenever a resource violates internal configuration rules. Which AWS service should be used?',
      id: 'Seorang compliance officer butuh catatan berkelanjutan tentang bagaimana pengaturan security group EC2 dan bucket S3 berubah dari waktu ke waktu, plus peringatan otomatis bila ada resource yang melanggar aturan konfigurasi internal. Layanan AWS mana yang harus dipakai?'
    },
    options: [
      { en: 'AWS Config', id: 'AWS Config' },
      { en: 'AWS CloudTrail', id: 'AWS CloudTrail' },
      { en: 'Amazon Macie', id: 'Amazon Macie' },
      { en: 'AWS Artifact', id: 'AWS Artifact' }
    ],
    answer: 0,
    why: {
      en: 'AWS Config continuously records resource configuration histories and evaluates them against desired compliance rules (AWS Config Rules), alerting when configurations drift out of compliance.',
      id: 'AWS Config terus-menerus merekam riwayat konfigurasi resource dan mengevaluasinya terhadap aturan kepatuhan (Config Rules), lalu memberi tahu jika ada penyimpangan.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'AWS CloudTrail logs API calls ("who did what"), whereas AWS Config tracks configuration states over time and checks rule compliance.', id: 'AWS CloudTrail mencatat panggilan API ("siapa berbuat apa"), sedangkan AWS Config melacak status konfigurasi dan mengecek kepatuhannya.' },
      { en: 'Amazon Macie discovers sensitive data (PII) stored inside Amazon S3 objects, not resource configuration drift.', id: 'Amazon Macie menemukan data sensitif (PII) di dalam objek S3, bukan melacak perubahan konfigurasi resource.' },
      { en: 'AWS Artifact provides AWS-level compliance reports rather than monitoring your account resource configurations.', id: 'AWS Artifact menyediakan laporan kepatuhan milik AWS, bukan memantau konfigurasi resource akunmu.' }
    ],
    keywords: [
      ['settings change over time', 'pengaturan berubah dari waktu ke waktu', 'Riwayat konfigurasi resource → AWS Config'],
      ['violates internal configuration rules', 'melanggar aturan konfigurasi', 'Evaluasi kepatuhan konfigurasi → AWS Config']
    ],
    tip: {
      en: 'Track resource configuration history & evaluate config compliance rules → AWS Config',
      id: 'Rekam riwayat konfigurasi resource & cek kepatuhan aturan → AWS Config'
    }
  },
  {
    id: 'clf-d2-12',
    domain: 2,
    task: '2.2',
    q: {
      en: 'A company wants continuous intelligent threat detection that uses machine learning to alert the security team if an EC2 instance starts communicating with known cryptocurrency mining pools or exhibits anomalous API behavior. Which AWS service fits BEST?',
      id: 'Sebuah perusahaan ingin deteksi ancaman cerdas berkelanjutan berbasis machine learning yang memperingatkan tim keamanan jika instance EC2 mulai terhubung ke server crypto-mining atau menunjukkan perilaku API tak wajar. Layanan AWS mana yang PALING cocok?'
    },
    options: [
      { en: 'AWS WAF', id: 'AWS WAF' },
      { en: 'Amazon GuardDuty', id: 'Amazon GuardDuty' },
      { en: 'AWS Certificate Manager (ACM)', id: 'AWS Certificate Manager (ACM)' },
      { en: 'AWS KMS', id: 'AWS KMS' }
    ],
    answer: 1,
    why: {
      en: 'Amazon GuardDuty is a managed threat detection service that continuously analyzes CloudTrail, VPC Flow Logs, DNS logs, and more using ML and threat intelligence to spot unauthorized behavior such as crypto-mining or compromised credentials.',
      id: 'Amazon GuardDuty adalah layanan deteksi ancaman terkelola yang terus menganalisis log (CloudTrail, VPC Flow Logs, DNS) dengan ML untuk mendeteksi crypto-mining, malware, atau akun yang dibajak.'
    },
    wrong: [
      { en: 'AWS WAF filters incoming HTTP/HTTPS web requests (like SQLi/XSS) rather than continuously analyzing account telemetry for crypto-mining.', id: 'AWS WAF menyaring permintaan web HTTP/HTTPS (seperti SQLi/XSS), bukan menganalisis telemetri akun untuk crypto-mining.' },
      { en: '', id: '' },
      { en: 'ACM provisions and renews SSL/TLS certificates for encryption in transit, not threat detection.', id: 'ACM menyediakan dan memperpanjang sertifikat SSL/TLS untuk enkripsi in transit, bukan deteksi ancaman.' },
      { en: 'AWS KMS manages cryptographic encryption keys rather than monitoring for malicious network activity.', id: 'AWS KMS mengelola kunci enkripsi, bukan memantau aktivitas jaringan berbahaya.' }
    ],
    keywords: [
      ['intelligent threat detection', 'deteksi ancaman cerdas', 'Kata kunci utama Amazon GuardDuty'],
      ['cryptocurrency mining', 'penambangan kripto', 'Contoh klasik temuan Amazon GuardDuty']
    ],
    tip: {
      en: 'Continuous ML threat detection (crypto-mining, compromised creds, anomalies) → Amazon GuardDuty',
      id: 'Deteksi ancaman cerdas berbasis ML (crypto-mining, anomali) → Amazon GuardDuty'
    }
  },
  {
    id: 'clf-d2-13',
    domain: 2,
    task: '2.2',
    q: {
      en: 'A DevSecOps team wants automated, continuous scanning of Amazon EC2 instances, Amazon ECR container images, and AWS Lambda functions for known software vulnerabilities (CVEs) and unintended network exposure. Which service should they enable?',
      id: 'Sebuah tim DevSecOps ingin pemindaian otomatis berkelanjutan pada instance Amazon EC2, image container Amazon ECR, dan fungsi AWS Lambda untuk menemukan kerentanan software (CVE) dan celah jaringan. Layanan mana yang harus diaktifkan?'
    },
    options: [
      { en: 'Amazon Macie', id: 'Amazon Macie' },
      { en: 'Amazon Detective', id: 'Amazon Detective' },
      { en: 'Amazon Inspector', id: 'Amazon Inspector' },
      { en: 'AWS Shield', id: 'AWS Shield' }
    ],
    answer: 2,
    why: {
      en: 'Amazon Inspector automatically discovers and continuously scans EC2 instances, ECR container images, and Lambda functions for software vulnerabilities (CVEs) and unintended network reachability.',
      id: 'Amazon Inspector secara otomatis memindai EC2, image container ECR, dan fungsi Lambda terus-menerus untuk mendeteksi kerentanan software (CVE) serta eksposur jaringan tak disengaja.'
    },
    wrong: [
      { en: 'Amazon Macie scans Amazon S3 buckets for sensitive personal data (PII), not software CVEs in EC2 or containers.', id: 'Amazon Macie memindai bucket S3 mencari PII, bukan kerentanan software CVE di EC2 atau container.' },
      { en: 'Amazon Detective helps analysts investigate the root cause of existing security incidents after they are detected.', id: 'Amazon Detective membantu menginvestigasi akar masalah insiden keamanan setelah terdeteksi.' },
      { en: '', id: '' },
      { en: 'AWS Shield protects workloads against DDoS attacks rather than scanning for software CVEs.', id: 'AWS Shield melindungi dari serangan DDoS, bukan memindai kerentanan software CVE.' }
    ],
    keywords: [
      ['continuous scanning', 'pemindaian berkelanjutan', 'Ciri khas Amazon Inspector'],
      ['known software vulnerabilities (CVEs)', 'kerentanan software (CVE)', 'Fungsi inti Amazon Inspector di EC2, ECR, Lambda']
    ],
    tip: {
      en: 'Automated CVE vulnerability & network exposure scanning (EC2, ECR, Lambda) → Amazon Inspector',
      id: 'Scan kerentanan CVE & celah jaringan otomatis (EC2, ECR, Lambda) → Amazon Inspector'
    }
  },
  {
    id: 'clf-d2-14',
    domain: 2,
    task: '2.2',
    q: {
      en: 'A bank needs to discover whether any customer credit card numbers or national ID numbers were accidentally uploaded into hundreds of Amazon S3 buckets. Which AWS service automatically identifies this sensitive data?',
      id: 'Sebuah bank perlu memeriksa apakah ada nomor kartu kredit atau NIK nasabah yang tidak sengaja terunggah ke ratusan bucket Amazon S3. Layanan AWS mana yang otomatis mengenali data sensitif tersebut?'
    },
    options: [
      { en: 'AWS Secrets Manager', id: 'AWS Secrets Manager' },
      { en: 'AWS Audit Manager', id: 'AWS Audit Manager' },
      { en: 'Amazon GuardDuty', id: 'Amazon GuardDuty' },
      { en: 'Amazon Macie', id: 'Amazon Macie' }
    ],
    answer: 3,
    why: {
      en: 'Amazon Macie uses machine learning and pattern matching to automatically discover, classify, and alert on sensitive data such as PII and financial information stored in Amazon S3.',
      id: 'Amazon Macie memakai machine learning dan pencocokan pola untuk menemukan, mengklasifikasikan, dan memberi peringatan atas data sensitif seperti PII dan data finansial di Amazon S3.'
    },
    wrong: [
      { en: 'AWS Secrets Manager stores and rotates application credentials like DB passwords, not scanning S3 buckets for PII.', id: 'AWS Secrets Manager menyimpan dan merotasi password/API key, bukan memindai S3 mencari PII.' },
      { en: 'AWS Audit Manager compiles compliance audit evidence rather than inspecting S3 file contents for credit card numbers.', id: 'AWS Audit Manager menyusun bukti audit kepatuhan, bukan memeriksa isi file S3 mencari nomor kartu kredit.' },
      { en: 'Amazon GuardDuty detects malicious account and network threats rather than classifying PII inside S3 objects.', id: 'Amazon GuardDuty mendeteksi ancaman berbahaya di akun/jaringan, bukan mengklasifikasikan PII di dalam file S3.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['credit card numbers or national ID', 'nomor kartu kredit / NIK (PII)', 'Data sensitif / PII'],
      ['hundreds of Amazon S3 buckets', 'ratusan bucket Amazon S3', 'Temukan PII di S3 → Amazon Macie']
    ],
    tip: {
      en: 'Discover & protect PII / sensitive data in Amazon S3 → Amazon Macie',
      id: 'Temukan PII / data sensitif di Amazon S3 → Amazon Macie'
    }
  },
  {
    id: 'clf-d2-15',
    domain: 2,
    task: '2.2',
    q: {
      en: 'A security operations center wants a single dashboard that aggregates findings from Amazon GuardDuty, Amazon Inspector, and Amazon Macie while running automated compliance checks against CIS Benchmarks. Which AWS service provides this?',
      id: 'Sebuah pusat operasi keamanan ingin satu dasbor terpusat yang menggabungkan temuan dari Amazon GuardDuty, Amazon Inspector, dan Amazon Macie sekaligus menjalankan cek kepatuhan otomatis terhadap standar CIS. Layanan AWS mana yang menyediakannya?'
    },
    options: [
      { en: 'AWS Security Hub CSPM (AWS Security Hub)', id: 'AWS Security Hub CSPM (AWS Security Hub)' },
      { en: 'Amazon CloudWatch', id: 'Amazon CloudWatch' },
      { en: 'AWS Artifact', id: 'AWS Artifact' },
      { en: 'AWS Directory Service', id: 'AWS Directory Service' }
    ],
    answer: 0,
    why: {
      en: 'AWS Security Hub CSPM (within the AWS Security Hub family) aggregates findings from services like GuardDuty, Inspector, and Macie and runs automated security standards checks such as CIS Benchmarks, PCI DSS, and AWS Foundational Security Best Practices.',
      id: 'AWS Security Hub CSPM (dalam keluarga AWS Security Hub) menggabungkan temuan dari GuardDuty, Inspector, dan Macie serta menjalankan pemeriksaan standar keamanan otomatis seperti CIS Benchmarks dan PCI DSS.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'Amazon CloudWatch monitors operational metrics and logs rather than aggregating security posture standards like CIS Benchmarks.', id: 'Amazon CloudWatch memantau metrik & log operasional, bukan mengagregasi temuan standar keamanan CIS.' },
      { en: 'AWS Artifact lets you download AWS compliance documents rather than aggregating live security findings.', id: 'AWS Artifact untuk mengunduh laporan kepatuhan AWS, bukan dasbor agregasi temuan keamanan.' },
      { en: 'AWS Directory Service provides managed Microsoft Active Directory rather than security finding aggregation.', id: 'AWS Directory Service adalah layanan Active Directory terkelola, bukan dasbor agregasi temuan keamanan.' }
    ],
    keywords: [
      ['single dashboard that aggregates findings', 'satu dasbor penggabung temuan', 'Ciri utama AWS Security Hub CSPM'],
      ['CIS Benchmarks', 'standar kepatuhan CIS', 'Cek standar keamanan otomatis di Security Hub CSPM']
    ],
    tip: {
      en: 'Aggregate GuardDuty/Inspector/Macie findings + CIS/PCI standards checks → AWS Security Hub CSPM',
      id: 'Gabungkan temuan GuardDuty/Inspector/Macie + cek standar CIS → AWS Security Hub CSPM'
    }
  },
  {
    id: 'clf-d2-16',
    domain: 2,
    task: '2.2',
    q: {
      en: 'An e-commerce company wants to encrypt data in transit to its Application Load Balancer using HTTPS and also encrypt data at rest in Amazon EBS and Amazon S3 using managed cryptographic keys. Which pair of AWS services BEST meets these two needs?',
      id: 'Sebuah perusahaan e-commerce ingin mengenkripsi data in transit ke Application Load Balancer memakai HTTPS serta mengenkripsi data at rest di Amazon EBS dan Amazon S3 memakai kunci kriptografi terkelola. Pasangan layanan AWS mana yang PALING tepat?'
    },
    options: [
      { en: 'AWS WAF and Amazon Macie', id: 'AWS WAF dan Amazon Macie' },
      { en: 'AWS Certificate Manager (ACM) and AWS Key Management Service (AWS KMS)', id: 'AWS Certificate Manager (ACM) dan AWS Key Management Service (AWS KMS)' },
      { en: 'AWS CloudTrail and AWS Config', id: 'AWS CloudTrail dan AWS Config' },
      { en: 'Amazon Cognito and AWS Shield', id: 'Amazon Cognito dan AWS Shield' }
    ],
    answer: 1,
    why: {
      en: 'AWS Certificate Manager (ACM) provisions and automatically renews SSL/TLS certificates for encryption in transit (HTTPS on ALB/CloudFront), while AWS KMS creates and manages cryptographic keys for encryption at rest across EBS, S3, RDS, and more.',
      id: 'AWS Certificate Manager (ACM) menyediakan dan memperpanjang sertifikat SSL/TLS untuk enkripsi in transit (HTTPS), sedangkan AWS KMS mengelola kunci kriptografi untuk enkripsi at rest di EBS, S3, dan layanan lainnya.'
    },
    wrong: [
      { en: 'AWS WAF filters HTTP attacks and Macie finds PII in S3; neither issues TLS certificates or manages EBS encryption keys.', id: 'WAF menyaring serangan HTTP dan Macie mencari PII di S3; keduanya bukan pengelola sertifikat TLS atau kunci enkripsi EBS.' },
      { en: '', id: '' },
      { en: 'CloudTrail and Config provide API auditing and configuration tracking, not TLS certificates or encryption keys.', id: 'CloudTrail dan Config untuk audit API dan pelacakan konfigurasi, bukan sertifikat TLS atau kunci enkripsi.' },
      { en: 'Cognito manages web/mobile user sign-in and Shield mitigates DDoS attacks rather than handling encryption keys.', id: 'Cognito untuk autentikasi user dan Shield untuk proteksi DDoS, bukan manajemen kunci enkripsi.' }
    ],
    keywords: [
      ['encrypt data in transit', 'enkripsi saat dikirim (HTTPS)', 'Sertifikat SSL/TLS → ACM'],
      ['encrypt data at rest', 'enkripsi saat tersimpan', 'Kunci enkripsi terkelola → AWS KMS']
    ],
    tip: {
      en: 'In transit (SSL/TLS certs) → ACM | At rest (managed encryption keys) → AWS KMS',
      id: 'In transit (sertifikat TLS) → ACM | At rest (kunci enkripsi) → AWS KMS'
    }
  },
  {
    id: 'clf-d2-17',
    domain: 2,
    task: '2.3',
    q: {
      en: 'An application running on an Amazon EC2 instance needs to read files from an Amazon S3 bucket. What is the AWS security best practice for granting this access?',
      id: 'Sebuah aplikasi yang berjalan di instance Amazon EC2 perlu membaca file dari bucket Amazon S3. Apa praktik keamanan terbaik (best practice) AWS untuk memberikan akses ini?'
    },
    options: [
      { en: 'Store the AWS account root user access keys in an environment file on the EC2 instance', id: 'Simpan access key root user akun AWS di file environment pada instance EC2' },
      { en: 'Make the Amazon S3 bucket publicly readable so no credentials are needed', id: 'Buat bucket Amazon S3 bisa dibaca publik agar tidak perlu kredensial' },
      { en: 'Attach an IAM role with least-privilege S3 read permissions to the EC2 instance', id: 'Pasang IAM role dengan izin baca S3 seminimal mungkin (least privilege) ke instance EC2' },
      { en: 'Hardcode an IAM user access key and secret key inside the application source code', id: 'Tulis langsung access key dan secret key IAM user di dalam kode sumber aplikasi' }
    ],
    answer: 2,
    why: {
      en: 'Attaching an IAM role to the EC2 instance supplies automatically rotated, temporary security credentials via STS without storing long-term access keys on disk or in source code, adhering to least privilege.',
      id: 'Memasang IAM role ke instance EC2 memberikan kredensial sementara yang dirotasi otomatis tanpa menyimpan access key permanen di disk atau kode sumber, sekaligus menerapkan least privilege.'
    },
    wrong: [
      { en: 'Root access keys should never be created or stored on instances; compromising them exposes the entire AWS account.', id: 'Root access key tidak boleh dibuat apalagi disimpan di EC2 karena membahayakan seluruh akun AWS.' },
      { en: 'Making an S3 bucket public exposes internal data to everyone on the internet.', id: 'Membuat bucket S3 publik akan membocorkan data internal ke siapa saja di internet.' },
      { en: '', id: '' },
      { en: 'Hardcoding long-term IAM user keys in source code creates a major credential leak risk.', id: 'Menulis access key IAM secara hardcode di kode sumber berisiko tinggi bocor.' }
    ],
    keywords: [
      ['application running on an Amazon EC2 instance', 'aplikasi di EC2', 'Gunakan IAM Role (kredensial sementara), jangan access key statis'],
      ['security best practice', 'praktik keamanan terbaik', 'IAM role + least privilege']
    ],
    tip: {
      en: 'EC2 / Lambda accessing other AWS services → Attach an IAM Role (never hardcode keys)',
      id: 'EC2 / Lambda akses layanan AWS lain → Pasang IAM Role (jangan hardcode key)'
    }
  },
  {
    id: 'clf-d2-18',
    domain: 2,
    task: '2.3',
    q: {
      en: 'Which task can ONLY be performed by the AWS account root user and CANNOT be delegated to an IAM administrator?',
      id: 'Tugas manakah yang HANYA bisa dilakukan oleh AWS account root user dan TIDAK BISA didelegasikan ke administrator IAM?'
    },
    options: [
      { en: 'Creating new Amazon EC2 instances and VPC subnets', id: 'Membuat instance Amazon EC2 dan subnet VPC baru' },
      { en: 'Viewing monthly spending in AWS Cost Explorer', id: 'Melihat pengeluaran bulanan di AWS Cost Explorer' },
      { en: 'Creating IAM roles and custom managed policies', id: 'Membuat IAM role dan custom managed policy' },
      { en: 'Closing a standalone AWS account or changing the root user password', id: 'Menutup akun AWS mandiri atau mengubah password root user' }
    ],
    answer: 3,
    why: {
      en: 'Certain sensitive account-level actions require the root user: closing a standalone AWS account (note: member accounts inside AWS Organizations can be closed centrally from the management account), changing root user settings (email, password), restoring IAM permissions when locked out, registering as a seller in the RI Marketplace, and enabling S3 MFA Delete. Changing the AWS Support plan can be delegated to IAM.',
      id: 'Beberapa tindakan sensitif tingkat akun wajib root user: menutup akun AWS mandiri/standalone (akun anggota AWS Organizations bisa ditutup terpusat dari management account), mengubah email/password root, memulihkan izin IAM yang terkunci, daftar penjual RI Marketplace, dan mengaktifkan S3 MFA Delete. Mengubah paket AWS Support bisa didelegasikan lewat IAM.'
    },
    wrong: [
      { en: 'Creating EC2 instances and VPCs is standard daily work that should be done with IAM users or roles.', id: 'Membuat EC2 dan VPC adalah pekerjaan harian standar yang seharusnya dilakukan lewat IAM.' },
      { en: 'IAM users can be granted access to Billing and Cost Explorer once billing access is enabled.', id: 'User IAM bisa diberi akses melihat Billing dan Cost Explorer.' },
      { en: 'IAM administrators routinely create IAM roles and policies without needing the root user.', id: 'Administrator IAM bisa membuat role dan policy tanpa memerlukan root user.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['ONLY be performed by the AWS account root user', 'HANYA bisa oleh root user', 'Tugas khusus root: tutup akun, ubah password root, S3 MFA Delete'],
      ['CANNOT be delegated to an IAM administrator', 'tidak bisa didelegasikan ke admin IAM', 'Membedakan tugas harian IAM vs tindakan khusus root']
    ],
    tip: {
      en: 'Root-only tasks: close account, change root settings (email/password), restore locked IAM admin, S3 MFA Delete',
      id: 'Tugas khusus Root: tutup akun, ubah pengaturan root (email/password), pulihkan admin IAM terkunci, aktifkan S3 MFA Delete'
    }
  },
  {
    id: 'clf-d2-19',
    domain: 2,
    task: '2.3',
    q: {
      en: 'A company just opened a new AWS account. Which combination of steps BEST protects the AWS account root user?',
      id: 'Sebuah perusahaan baru saja membuka akun AWS baru. Kombinasi langkah mana yang PALING tepat untuk melindungi AWS account root user?'
    },
    options: [
      { en: 'Enable MFA on the root user, avoid creating root access keys, and use IAM or IAM Identity Center for daily tasks', id: 'Aktifkan MFA di root user, jangan buat root access keys, dan pakai IAM atau IAM Identity Center untuk tugas harian' },
      { en: 'Create root access keys for every developer so everyone can troubleshoot emergencies', id: 'Buat root access keys untuk setiap developer agar semua orang bisa menangani darurat' },
      { en: 'Share the root password in the team chat and disable MFA for faster sign-in', id: 'Bagikan password root di chat tim dan matikan MFA supaya login lebih cepat' },
      { en: 'Delete the root user immediately after creating the first IAM user', id: 'Hapus root user segera setelah membuat IAM user pertama' }
    ],
    answer: 0,
    why: {
      en: 'AWS best practices for protecting the root user are: enable MFA, never create root access keys, delete any existing root access keys and move processes to temporary IAM roles, lock away the strong root password, and use IAM Identity Center or IAM roles for daily tasks.',
      id: 'Praktik terbaik melindungi root user: aktifkan MFA, jangan buat access key root, hapus kunci root yang sudah ada dan alihkan proses ke role sementara, simpan password kuat di tempat aman, serta pakai IAM Identity Center atau role IAM untuk tugas harian.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'Distributing root access keys gives unrestricted power over the entire account and violates basic AWS security hygiene.', id: 'Membagikan root access key memberi kuasa penuh tanpa batas dan melanggar aturan keamanan dasar AWS.' },
      { en: 'Sharing root credentials and disabling MFA drastically increases account takeover risk.', id: 'Membagikan password root dan mematikan MFA sangat meningkatkan risiko pembajakan akun.' },
      { en: 'The root user cannot be deleted without closing the entire AWS account; instead it must be locked down and rarely used.', id: 'Root user tidak bisa dihapus tanpa menutup seluruh akun AWS; solusinya adalah dikunci rapat dan jarang dipakai.' }
    ],
    keywords: [
      ['opened a new AWS account', 'membuka akun AWS baru', 'Langkah pengamanan awal akun wajib kunci root user'],
      ['protects the AWS account root user', 'melindungi akun root AWS', 'Aktifkan MFA + tanpa access keys + pakai IAM/Identity Center harian']
    ],
    tip: {
      en: 'Protect Root: enable MFA + zero root access keys + use IAM / Identity Center for daily work',
      id: 'Amankan Root: aktifkan MFA + nol access keys + pakai IAM / Identity Center untuk harian'
    }
  },
  {
    id: 'clf-d2-20',
    domain: 2,
    task: '2.3',
    q: {
      en: 'An enterprise manages 45 AWS accounts under AWS Organizations and wants employees to sign in once with their existing corporate identity provider to access all assigned AWS accounts and cloud apps. Which service should they use?',
      id: 'Sebuah perusahaan mengelola 45 akun AWS di bawah AWS Organizations dan ingin karyawannya login sekali memakai penyedia identitas kantor untuk mengakses semua akun AWS dan aplikasi cloud yang ditugaskan. Layanan mana yang harus digunakan?'
    },
    options: [
      { en: 'Amazon Cognito', id: 'Amazon Cognito' },
      { en: 'AWS IAM Identity Center', id: 'AWS IAM Identity Center' },
      { en: 'AWS Secrets Manager', id: 'AWS Secrets Manager' },
      { en: 'AWS Resource Access Manager (RAM)', id: 'AWS Resource Access Manager (RAM)' }
    ],
    answer: 1,
    why: {
      en: 'AWS IAM Identity Center (successor to AWS SSO) is the recommended service for centrally managing workforce single sign-on (SSO) access across multiple AWS Organizations accounts and business applications, including federation with external identity providers.',
      id: 'AWS IAM Identity Center adalah layanan resmi untuk mengelola akses Single Sign-On (SSO) karyawan secara terpusat ke banyak akun AWS Organizations dan aplikasi bisnis, termasuk federasi dengan IdP kantor.'
    },
    wrong: [
      { en: 'Amazon Cognito manages customer sign-up/sign-in for consumer web and mobile apps, not enterprise workforce access to AWS accounts.', id: 'Amazon Cognito untuk login pengguna aplikasi web/mobile (pelanggan akhir), bukan SSO karyawan ke banyak akun AWS.' },
      { en: '', id: '' },
      { en: 'AWS Secrets Manager stores and rotates database credentials and API keys, not workforce SSO.', id: 'AWS Secrets Manager menyimpan dan merotasi password/API key, bukan layanan SSO karyawan.' },
      { en: 'AWS RAM shares VPC subnets and AWS resources across accounts rather than handling employee sign-in.', id: 'AWS RAM membagikan resource seperti subnet antar akun, bukan mengatur login karyawan.' }
    ],
    keywords: [
      ['45 AWS accounts under AWS Organizations', 'banyak akun di AWS Organizations', 'Multi-account workforce access → IAM Identity Center'],
      ['sign in once with their existing corporate identity provider', 'login sekali (SSO) dengan IdP kantor', 'Federasi SSO → AWS IAM Identity Center']
    ],
    tip: {
      en: 'Workforce SSO across multiple AWS Organizations accounts → AWS IAM Identity Center',
      id: 'SSO karyawan ke banyak akun AWS Organizations → AWS IAM Identity Center'
    }
  },
  {
    id: 'clf-d2-21',
    domain: 2,
    task: '2.3',
    q: {
      en: 'A mobile gaming company wants to add user registration, email sign-in, MFA, and social login (Sign in with Google/Apple) for millions of external players. Which AWS service is purpose-built for this?',
      id: 'Sebuah perusahaan game mobile ingin menambahkan pendaftaran akun, login email, MFA, dan login media sosial (Google/Apple) untuk jutaan pemain eksternal. Layanan AWS mana yang dibuat khusus untuk ini?'
    },
    options: [
      { en: 'AWS IAM Identity Center', id: 'AWS IAM Identity Center' },
      { en: 'AWS Directory Service', id: 'AWS Directory Service' },
      { en: 'Amazon Cognito', id: 'Amazon Cognito' },
      { en: 'AWS Organizations', id: 'AWS Organizations' }
    ],
    answer: 2,
    why: {
      en: 'Amazon Cognito provides scalable customer identity and access management (CIAM)—sign-up, sign-in, MFA, and social/OIDC/SAML federation—for millions of web and mobile app users.',
      id: 'Amazon Cognito dirancang khusus untuk autentikasi jutaan pengguna aplikasi web dan mobile, lengkap dengan registrasi, login, MFA, dan login media sosial.'
    },
    wrong: [
      { en: 'AWS IAM Identity Center is designed for internal workforce SSO to AWS accounts, not millions of consumer mobile gamers.', id: 'AWS IAM Identity Center ditujukan untuk SSO karyawan internal ke akun AWS, bukan jutaan pemain game.' },
      { en: 'AWS Directory Service runs managed Microsoft Active Directory for corporate domains, not consumer social logins.', id: 'AWS Directory Service untuk Microsoft Active Directory perusahaan, bukan login sosial jutaan konsumen.' },
      { en: '', id: '' },
      { en: 'AWS Organizations manages multiple AWS accounts and consolidated billing, not end-user app authentication.', id: 'AWS Organizations mengelola banyak akun AWS dan tagihan gabungan, bukan autentikasi pengguna aplikasi.' }
    ],
    keywords: [
      ['user registration, email sign-in', 'pendaftaran & login user aplikasi', 'Fungsi utama Amazon Cognito'],
      ['social login', 'login media sosial', 'Federasi pengguna web/mobile → Amazon Cognito'],
      ['millions of external players', 'jutaan pengguna eksternal', 'Consumer scale → Amazon Cognito (bukan IAM User)']
    ],
    tip: {
      en: 'Web/mobile customer sign-up, sign-in & social login at scale → Amazon Cognito',
      id: 'Registrasi, login & social login pengguna web/mobile → Amazon Cognito'
    }
  },
  {
    id: 'clf-d2-22',
    domain: 2,
    task: '2.3',
    q: {
      en: 'An application connects to an Amazon RDS database. Security policy mandates that database passwords must never be stored in plaintext configuration files and must be rotated automatically every 30 days. Which AWS service meets this requirement with the LEAST effort?',
      id: 'Sebuah aplikasi terhubung ke database Amazon RDS. Kebijakan keamanan mewajibkan password database tidak pernah disimpan dalam file konfigurasi plaintext dan harus dirotasi otomatis setiap 30 hari. Layanan AWS mana yang memenuhi syarat ini dengan usaha PALING sedikit?'
    },
    options: [
      { en: 'AWS KMS', id: 'AWS KMS' },
      { en: 'Amazon S3', id: 'Amazon S3' },
      { en: 'AWS CloudTrail', id: 'AWS CloudTrail' },
      { en: 'AWS Secrets Manager', id: 'AWS Secrets Manager' }
    ],
    answer: 3,
    why: {
      en: 'AWS Secrets Manager securely stores database credentials and API keys encrypted at rest and provides built-in automatic password rotation for services like Amazon RDS and Aurora.',
      id: 'AWS Secrets Manager menyimpan kredensial database dan API key secara terenkripsi serta memiliki fitur bawaan rotasi password otomatis (mis. untuk Amazon RDS dan Aurora).'
    },
    wrong: [
      { en: 'AWS KMS manages encryption keys, not database password storage or automatic RDS credential rotation.', id: 'AWS KMS mengelola kunci enkripsi, bukan menyimpan atau merotasi password database RDS otomatis.' },
      { en: 'Amazon S3 stores objects and does not natively rotate Amazon RDS database passwords.', id: 'Amazon S3 menyimpan file objek dan tidak punya fitur bawaan rotasi password database RDS.' },
      { en: 'AWS CloudTrail records API audit logs rather than storing or rotating application credentials.', id: 'AWS CloudTrail mencatat log audit API, bukan menyimpan atau merotasi kredensial.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['database passwords', 'password database', 'Kredensial rahasia aplikasi'],
      ['rotated automatically every 30 days', 'dirotasi otomatis tiap 30 hari', 'Fitur unggulan AWS Secrets Manager']
    ],
    tip: {
      en: 'Store DB passwords/API keys + automatic rotation → AWS Secrets Manager',
      id: 'Simpan password DB/API key + rotasi otomatis → AWS Secrets Manager'
    }
  },
  {
    id: 'clf-d2-23',
    domain: 2,
    task: '2.3',
    q: {
      en: 'A junior analyst only needs permission to read objects from one specific Amazon S3 bucket. Instead of granting full AdministratorAccess, the security lead assigns a policy allowing only s3:GetObject on that single bucket. Which security principle is being enforced?',
      id: 'Seorang analis junior hanya butuh izin membaca objek dari satu bucket Amazon S3 tertentu. Alih-alih memberi AdministratorAccess penuh, security lead hanya memberi izin s3:GetObject pada bucket tersebut. Prinsip keamanan mana yang diterapkan?'
    },
    options: [
      { en: 'Principle of least privilege', id: 'Principle of least privilege (hak akses seminimal mungkin)' },
      { en: 'Security by obscurity', id: 'Security by obscurity' },
      { en: 'Multi-AZ redundancy', id: 'Redundansi Multi-AZ' },
      { en: 'Defense in depth at the edge', id: 'Defense in depth di edge' }
    ],
    answer: 0,
    why: {
      en: 'The principle of least privilege means granting users, groups, or roles only the exact permissions required to perform their specific tasks and nothing more.',
      id: 'Principle of least privilege berarti memberikan izin seminimal mungkin yang benar-benar dibutuhkan untuk menyelesaikan pekerjaan dan tidak lebih.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'Security by obscurity relies on hiding system details rather than enforcing strict access permissions.', id: 'Security by obscurity mengandalkan penyembunyian detail sistem, bukan pembatasan izin eksplisit.' },
      { en: 'Multi-AZ redundancy is an availability architecture pattern, not an IAM permission principle.', id: 'Redundansi Multi-AZ adalah pola ketersediaan infrastruktur, bukan prinsip izin IAM.' },
      { en: 'Edge defense involves CloudFront, WAF, and Shield rather than scoping an IAM policy to a single S3 action.', id: 'Pertahanan di edge memakai CloudFront, WAF, dan Shield, bukan pembatasan izin IAM.' }
    ],
    keywords: [
      ['only needs permission to read', 'hanya butuh izin baca', 'Batasi akses seperlunya'],
      ['allowing only s3:GetObject on that single bucket', 'hanya izinkan s3:GetObject di satu bucket', 'Penerapan langsung principle of least privilege']
    ],
    tip: {
      en: 'Grant only the exact minimum permissions needed → Principle of least privilege',
      id: 'Beri izin seminimal mungkin sesuai kebutuhan → Principle of least privilege'
    }
  },
  {
    id: 'clf-d2-24',
    domain: 2,
    task: '2.3',
    q: {
      en: 'An operations team has 20 developers who all require identical permissions to deploy Lambda functions and view CloudWatch logs. What is the cleanest way to manage their permissions in AWS IAM?',
      id: 'Sebuah tim operasi memiliki 20 developer yang semuanya butuh izin identik untuk men-deploy fungsi Lambda dan melihat log CloudWatch. Apa cara paling rapi untuk mengelola izin mereka di AWS IAM?'
    },
    options: [
      { en: 'Attach an inline policy individually to each of the 20 IAM users', id: 'Pasang inline policy satu per satu ke masing-masing dari 20 IAM user' },
      { en: 'Create an IAM group, attach a managed policy to the group, and add all 20 IAM users to that group', id: 'Buat IAM group, pasang managed policy ke group tersebut, lalu masukkan ke-20 IAM user ke dalamnya' },
      { en: 'Share one single IAM user login among all 20 developers', id: 'Bagikan satu akun login IAM user untuk dipakai bersama oleh ke-20 developer' },
      { en: 'Grant all 20 users the root user credentials with a shared MFA device', id: 'Berikan kredensial root user dengan perangkat MFA bersama kepada ke-20 user' }
    ],
    answer: 1,
    why: {
      en: 'IAM best practice is to assign permissions to IAM Groups using managed policies and place individual IAM Users into those groups—simplifying updates and auditing without sharing logins.',
      id: 'Best practice IAM adalah memasang managed policy ke IAM Group lalu memasukkan user individual ke dalam group tersebut, sehingga perubahan izin rapi tanpa berbagi akun login.'
    },
    wrong: [
      { en: 'Duplicating inline policies across 20 individual users is error-prone and hard to maintain when permissions change.', id: 'Menyalin inline policy ke 20 user satu per satu rawan kesalahan dan sulit dirawat saat izin berubah.' },
      { en: '', id: '' },
      { en: 'Sharing a single IAM user breaks individual accountability in CloudTrail audit logs.', id: 'Berbagi satu akun IAM user menghilangkan akuntabilitas individu di log audit CloudTrail.' },
      { en: 'Root credentials must never be shared for daily developer tasks.', id: 'Kredensial root tidak boleh pernah dibagikan untuk tugas developer harian.' }
    ],
    keywords: [
      ['20 developers who all require identical permissions', '20 developer dengan izin identik', 'Kelompokkan ke dalam IAM Group'],
      ['cleanest way to manage their permissions', 'cara paling rapi kelola izin', 'Pasang managed policy ke IAM group']
    ],
    tip: {
      en: 'Multiple users needing the same permissions → Put users in an IAM Group + attach policy to Group',
      id: 'Banyak user dengan izin sama → Masukkan ke IAM Group + pasang policy di Group'
    }
  },
  {
    id: 'clf-d2-25',
    domain: 2,
    task: '2.3',
    q: {
      en: 'A company wants to store non-sensitive application configuration flags alongside encrypted API keys in a hierarchical structure (such as /prod/app/api-key) at low cost, without needing automatic password rotation. Which AWS capability fits BEST?',
      id: 'Sebuah perusahaan ingin menyimpan flag konfigurasi aplikasi bersama API key terenkripsi dalam struktur hierarkis (seperti /prod/app/api-key) dengan biaya rendah, tanpa membutuhkan rotasi password otomatis. Kemampuan AWS mana yang PALING cocok?'
    },
    options: [
      { en: 'AWS CloudHSM', id: 'AWS CloudHSM' },
      { en: 'AWS Artifact', id: 'AWS Artifact' },
      { en: 'AWS Systems Manager Parameter Store', id: 'AWS Systems Manager Parameter Store' },
      { en: 'Amazon GuardDuty', id: 'Amazon GuardDuty' }
    ],
    answer: 2,
    why: {
      en: 'AWS Systems Manager Parameter Store provides secure, hierarchical storage for configuration data and encrypted secrets (SecureString via KMS), with standard parameters available at no additional charge.',
      id: 'AWS Systems Manager Parameter Store menyediakan penyimpanan hierarkis yang aman untuk konfigurasi dan rahasia terenkripsi (SecureString via KMS), dengan tier standar gratis.'
    },
    wrong: [
      { en: 'AWS CloudHSM provides dedicated hardware security modules for key generation, not hierarchical app configuration storage.', id: 'AWS CloudHSM adalah perangkat hardware khusus pembuat kunci enkripsi, bukan penyimpanan konfigurasi hierarkis.' },
      { en: 'AWS Artifact provides AWS compliance reports and agreements, not application configuration storage.', id: 'AWS Artifact untuk dokumen kepatuhan AWS, bukan penyimpanan konfigurasi aplikasi.' },
      { en: '', id: '' },
      { en: 'Amazon GuardDuty is a threat detection service, not a configuration/secrets store.', id: 'Amazon GuardDuty adalah layanan deteksi ancaman, bukan penyimpan konfigurasi/rahasia.' }
    ],
    keywords: [
      ['application configuration flags', 'konfigurasi aplikasi', 'Fungsi Systems Manager Parameter Store'],
      ['hierarchical structure', 'struktur hierarkis', 'Path seperti /prod/app/... khas Parameter Store'],
      ['without needing automatic password rotation', 'tanpa butuh rotasi otomatis', 'Pembeda Parameter Store vs Secrets Manager']
    ],
    tip: {
      en: 'Hierarchical config & secrets (no built-in auto-rotation) → Systems Manager Parameter Store',
      id: 'Konfigurasi & rahasia hierarkis (tanpa auto-rotasi) → Systems Manager Parameter Store'
    }
  },
  {
    id: 'clf-d2-26',
    domain: 2,
    task: '2.4',
    q: {
      en: 'A web application behind Amazon CloudFront and an Application Load Balancer is experiencing SQL injection and cross-site scripting (XSS) attacks targeting HTTP query parameters. Which AWS service should be deployed to block these attacks?',
      id: 'Sebuah aplikasi web di belakang Amazon CloudFront dan Application Load Balancer mengalami serangan SQL injection serta cross-site scripting (XSS) pada parameter HTTP. Layanan AWS mana yang harus dipasang untuk memblokir serangan ini?'
    },
    options: [
      { en: 'AWS Shield Standard', id: 'AWS Shield Standard' },
      { en: 'Amazon Inspector', id: 'Amazon Inspector' },
      { en: 'AWS Network ACL', id: 'AWS Network ACL' },
      { en: 'AWS WAF', id: 'AWS WAF' }
    ],
    answer: 3,
    why: {
      en: 'AWS WAF (Web Application Firewall) inspects HTTP/HTTPS Layer 7 web requests on CloudFront, ALB, and API Gateway to block common web exploits such as SQL injection, XSS, and malicious bots.',
      id: 'AWS WAF (Web Application Firewall) memeriksa permintaan web HTTP/HTTPS Layer 7 di CloudFront, ALB, dan API Gateway untuk memblokir serangan seperti SQL injection dan XSS.'
    },
    wrong: [
      { en: 'AWS Shield Standard mitigates Layer 3/4 network and transport DDoS attacks, not Layer 7 SQL injection or XSS payloads.', id: 'AWS Shield Standard menahan serangan DDoS Layer 3/4, bukan serangan aplikasi seperti SQL injection atau XSS.' },
      { en: 'Amazon Inspector scans compute workloads for software CVEs rather than filtering live HTTP traffic.', id: 'Amazon Inspector memindai kerentanan software CVE, bukan menyaring traffic HTTP langsung.' },
      { en: 'Network ACLs filter IP addresses and ports at the subnet level (Layer 3/4) and cannot inspect HTTP query strings for SQLi or XSS.', id: 'Network ACL hanya menyaring IP dan port di level subnet, tidak bisa memeriksa isi query HTTP untuk SQLi atau XSS.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['SQL injection and cross-site scripting (XSS)', 'serangan SQLi & XSS', 'Serangan web Layer 7 → AWS WAF'],
      ['HTTP query parameters', 'parameter query HTTP', 'Inspeksi Layer 7 HTTP/HTTPS → AWS WAF']
    ],
    tip: {
      en: 'Block SQL injection, XSS, and HTTP Layer 7 attacks → AWS WAF',
      id: 'Blokir SQL injection, XSS, dan serangan HTTP Layer 7 → AWS WAF'
    }
  },
  {
    id: 'clf-d2-27',
    domain: 2,
    task: '2.4',
    q: {
      en: 'A streaming service wants protection against large-scale Distributed Denial of Service (DDoS) attacks, plus 24/7 access to the AWS Shield Response Team (SRT) and cost protection against sudden scaling charges during a DDoS event. Which service meets ALL these requirements?',
      id: 'Sebuah layanan streaming menginginkan perlindungan terhadap serangan Distributed Denial of Service (DDoS) berskala besar, ditambah akses 24/7 ke AWS Shield Response Team (SRT) dan proteksi biaya atas lonjakan scaling saat serangan DDoS. Layanan mana yang memenuhi SEMUA syarat ini?'
    },
    options: [
      { en: 'AWS Shield Advanced', id: 'AWS Shield Advanced' },
      { en: 'AWS Shield Standard', id: 'AWS Shield Standard' },
      { en: 'Amazon GuardDuty', id: 'Amazon GuardDuty' },
      { en: 'AWS Trusted Advisor', id: 'AWS Trusted Advisor' }
    ],
    answer: 0,
    why: {
      en: 'AWS Shield Advanced builds on Shield Standard by adding enhanced DDoS mitigation, 24/7 access to the AWS Shield Response Team (SRT), real-time attack visibility, and DDoS cost protection for scaling spikes.',
      id: 'AWS Shield Advanced melengkapi Shield Standard dengan mitigasi DDoS lanjutan, akses 24/7 ke AWS Shield Response Team (SRT), visibilitas serangan real-time, serta proteksi biaya lonjakan scaling akibat DDoS.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'AWS Shield Standard is free and automatic for basic Layer 3/4 DDoS protection, but it does not include 24/7 SRT access or DDoS cost protection.', id: 'AWS Shield Standard gratis untuk proteksi DDoS dasar, tetapi tidak menyertakan akses 24/7 SRT maupun proteksi biaya scaling.' },
      { en: 'Amazon GuardDuty detects threats in logs but does not mitigate DDoS traffic or offer DDoS cost protection.', id: 'Amazon GuardDuty mendeteksi ancaman di log, bukan memitigasi DDoS atau memberi proteksi biaya.' },
      { en: 'AWS Trusted Advisor provides best-practice account checks rather than active DDoS mitigation.', id: 'AWS Trusted Advisor memberi rekomendasi best practice akun, bukan mitigasi DDoS aktif.' }
    ],
    keywords: [
      ['Distributed Denial of Service (DDoS)', 'serangan DDoS', 'Layanan proteksi DDoS → AWS Shield'],
      ['AWS Shield Response Team (SRT)', 'tim respons SRT 24/7', 'Eksklusif di AWS Shield Advanced'],
      ['cost protection against sudden scaling charges', 'proteksi biaya lonjakan scaling', 'Fitur khas AWS Shield Advanced']
    ],
    tip: {
      en: 'DDoS + 24/7 SRT + DDoS scaling cost protection → AWS Shield Advanced (basic free = Shield Standard)',
      id: 'DDoS + 24/7 SRT + proteksi biaya scaling → AWS Shield Advanced (dasar gratis = Shield Standard)'
    }
  },
  {
    id: 'clf-d2-28',
    domain: 2,
    task: '2.4',
    q: {
      en: 'A security architect needs to centrally configure and enforce AWS WAF rules, AWS Shield Advanced protections, and VPC security group baselines across 30 accounts in AWS Organizations—even for newly created accounts. Which service should be used?',
      id: 'Seorang arsitek keamanan perlu mengatur dan menerapkan aturan AWS WAF, proteksi AWS Shield Advanced, serta standar VPC security group secara terpusat di 30 akun dalam AWS Organizations—termasuk untuk akun yang baru dibuat. Layanan mana yang harus dipakai?'
    },
    options: [
      { en: 'AWS Systems Manager', id: 'AWS Systems Manager' },
      { en: 'AWS Firewall Manager', id: 'AWS Firewall Manager' },
      { en: 'AWS Security Hub', id: 'AWS Security Hub' },
      { en: 'Amazon Detective', id: 'Amazon Detective' }
    ],
    answer: 1,
    why: {
      en: 'AWS Firewall Manager integrates with AWS Organizations to centrally configure, roll out, and audit firewall rules (WAF, Shield Advanced, VPC security groups, AWS Network Firewall) across all existing and new accounts.',
      id: 'AWS Firewall Manager terintegrasi dengan AWS Organizations untuk mengatur dan menerapkan aturan firewall (WAF, Shield Advanced, VPC security groups, Network Firewall) secara terpusat ke seluruh akun lama maupun baru.'
    },
    wrong: [
      { en: 'AWS Systems Manager manages server patching and operational parameters rather than multi-account WAF and Shield policies.', id: 'AWS Systems Manager untuk patch server dan parameter operasi, bukan pengelolaan terpusat WAF dan Shield lintas akun.' },
      { en: '', id: '' },
      { en: 'AWS Security Hub aggregates security findings and compliance checks rather than centrally deploying firewall rules.', id: 'AWS Security Hub mengumpulkan temuan keamanan, bukan mendeploy aturan firewall lintas akun.' },
      { en: 'Amazon Detective investigates security incident root causes rather than enforcing firewall policies.', id: 'Amazon Detective menginvestigasi akar masalah insiden keamanan, bukan menerapkan aturan firewall.' }
    ],
    keywords: [
      ['centrally configure and enforce AWS WAF rules', 'atur & terapkan aturan WAF terpusat', 'Fungsi inti AWS Firewall Manager'],
      ['across 30 accounts in AWS Organizations', 'lintas banyak akun Organizations', 'Multi-account firewall governance → AWS Firewall Manager']
    ],
    tip: {
      en: 'Centrally manage WAF, Shield Advanced & Security Groups across Organizations → AWS Firewall Manager',
      id: 'Kelola aturan WAF, Shield & Security Group lintas akun Organizations → AWS Firewall Manager'
    }
  },
  {
    id: 'clf-d2-29',
    domain: 2,
    task: '2.4',
    q: {
      en: 'A company wants to deploy a specific third-party next-generation firewall appliance from a well-known security vendor into its AWS VPC with consolidated AWS billing. Where can the company find and subscribe to this product?',
      id: 'Sebuah perusahaan ingin memasang appliance next-generation firewall pihak ketiga dari vendor keamanan ternama ke dalam AWS VPC-nya dengan tagihan tergabung di AWS. Di mana perusahaan bisa menemukan dan berlangganan produk ini?'
    },
    options: [
      { en: 'AWS Artifact', id: 'AWS Artifact' },
      { en: 'AWS Service Catalog', id: 'AWS Service Catalog' },
      { en: 'AWS Marketplace', id: 'AWS Marketplace' },
      { en: 'AWS Knowledge Center', id: 'AWS Knowledge Center' }
    ],
    answer: 2,
    why: {
      en: 'AWS Marketplace is a curated digital catalog where customers can discover, subscribe to, and deploy thousands of third-party software and security products (firewalls, SIEMs, endpoint protection) directly onto their AWS bill.',
      id: 'AWS Marketplace adalah katalog digital resmi tempat pelanggan menemukan, berlangganan, dan men-deploy ribuan produk software & keamanan pihak ketiga (firewall, SIEM, dll.) yang tagihannya langsung digabung ke tagihan AWS.'
    },
    wrong: [
      { en: 'AWS Artifact provides AWS compliance reports and legal agreements, not third-party firewall appliances.', id: 'AWS Artifact berisi laporan kepatuhan dan perjanjian AWS, bukan produk firewall pihak ketiga.' },
      { en: 'AWS Service Catalog distributes an organization own pre-approved internal templates rather than serving as a public vendor store.', id: 'AWS Service Catalog membagikan katalog template internal perusahaan sendiri, bukan toko produk vendor eksternal.' },
      { en: '', id: '' },
      { en: 'AWS Knowledge Center hosts troubleshooting articles and FAQs rather than deployable software.', id: 'AWS Knowledge Center berisi artikel FAQ & troubleshooting, bukan software yang bisa di-deploy.' }
    ],
    keywords: [
      ['third-party next-generation firewall', 'firewall pihak ketiga dari vendor', 'Produk keamanan pihak ketiga → AWS Marketplace'],
      ['consolidated AWS billing', 'tagihan tergabung di AWS', 'Pembelian & tagihan terintegrasi di AWS Marketplace']
    ],
    tip: {
      en: 'Third-party security software (firewalls, SIEM, antivirus) on your AWS bill → AWS Marketplace',
      id: 'Produk keamanan pihak ketiga (firewall, SIEM) dengan tagihan AWS → AWS Marketplace'
    }
  },
  {
    id: 'clf-d2-30',
    domain: 2,
    task: '2.4',
    q: {
      en: 'An account administrator wants an automated check to flag security issues such as Amazon S3 buckets with open public permissions, EC2 security groups allowing unrestricted SSH (0.0.0.0/0), and a root account missing MFA. Which AWS service performs these checks?',
      id: 'Seorang administrator akun ingin pemeriksaan otomatis yang menandai masalah keamanan seperti bucket Amazon S3 yang terbuka ke publik, security group EC2 yang membuka SSH ke 0.0.0.0/0, dan akun root tanpa MFA. Layanan AWS mana yang melakukan pemeriksaan ini?'
    },
    options: [
      { en: 'AWS CloudFormation', id: 'AWS CloudFormation' },
      { en: 'Amazon Route 53', id: 'Amazon Route 53' },
      { en: 'AWS Systems Manager', id: 'AWS Systems Manager' },
      { en: 'AWS Trusted Advisor', id: 'AWS Trusted Advisor' }
    ],
    answer: 3,
    why: {
      en: 'AWS Trusted Advisor inspects your AWS environment and flags security best-practice gaps—including public S3 buckets, unrestricted security group ports (0.0.0.0/0), missing MFA on the root account, and exposed IAM access keys.',
      id: 'AWS Trusted Advisor memeriksa akun AWS dan menandai celah best practice keamanan—seperti bucket S3 publik, port security group terbuka ke 0.0.0.0/0, root tanpa MFA, dan access key yang terekspos.'
    },
    wrong: [
      { en: 'AWS CloudFormation provisions infrastructure from IaC templates rather than auditing live accounts for open ports and root MFA.', id: 'AWS CloudFormation membuat infrastruktur dari template IaC, bukan memeriksa port terbuka atau MFA root.' },
      { en: 'Amazon Route 53 provides DNS routing and domain registration, not security posture checks.', id: 'Amazon Route 53 adalah layanan DNS dan domain, bukan pemeriksa celah keamanan akun.' },
      { en: 'AWS Systems Manager manages server patching and operational commands rather than account-wide root MFA and public bucket advisory checks.', id: 'AWS Systems Manager untuk patch server dan operasi, bukan pemeriksaan saran best practice seperti MFA root.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['open public permissions', 'izin terbuka ke publik', 'Cek keamanan klasik AWS Trusted Advisor'],
      ['unrestricted SSH (0.0.0.0/0)', 'SSH terbuka ke semua IP', 'Pemeriksaan Security Group di Trusted Advisor'],
      ['root account missing MFA', 'akun root tanpa MFA', 'Cek keamanan dasar Trusted Advisor']
    ],
    tip: {
      en: 'Check public S3, open ports (0.0.0.0/0), root MFA, exposed keys → AWS Trusted Advisor',
      id: 'Cek S3 publik, port terbuka (0.0.0.0/0), MFA root, key terekspos → AWS Trusted Advisor'
    }
  },
  {
    id: 'clf-d2-31',
    domain: 2,
    task: '2.4',
    q: {
      en: 'A security lead wants to stay up to date on official AWS security announcements, deep-dive security architectures, and answers to frequent security troubleshooting questions. Which official AWS resources provide this information?',
      id: 'Seorang security lead ingin selalu mengikuti pengumuman keamanan resmi AWS, artikel mendalam arsitektur keamanan, dan jawaban atas pertanyaan troubleshooting keamanan yang sering muncul. Sumber resmi AWS mana yang menyediakannya?'
    },
    options: [
      { en: 'AWS Security Center, AWS Security Blog, and AWS Knowledge Center', id: 'AWS Security Center, AWS Security Blog, dan AWS Knowledge Center' },
      { en: 'AWS Pricing Calculator and AWS Cost Explorer', id: 'AWS Pricing Calculator dan AWS Cost Explorer' },
      { en: 'AWS Quick Sight (formerly Amazon QuickSight) and Amazon Athena', id: 'AWS Quick Sight (dulu Amazon QuickSight) dan Amazon Athena' },
      { en: 'AWS DataSync and AWS Storage Gateway', id: 'AWS DataSync dan AWS Storage Gateway' }
    ],
    answer: 0,
    why: {
      en: 'AWS provides official security guidance and updates through the AWS Security Center (overview of cloud security capabilities), AWS Security Blog (in-depth articles and announcements), and AWS Knowledge Center (frequently asked questions and troubleshooting).',
      id: 'AWS menyediakan panduan dan info keamanan resmi melalui AWS Security Center, AWS Security Blog (artikel mendalam & update keamanan), serta AWS Knowledge Center (FAQ & troubleshooting resmi).'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'Pricing Calculator and Cost Explorer are cost estimation and billing analysis tools, not security information portals.', id: 'Pricing Calculator dan Cost Explorer adalah alat estimasi & analisis biaya, bukan portal informasi keamanan.' },
      { en: 'AWS Quick Sight (formerly QuickSight) and Athena are BI and SQL analytics services, not security documentation resources.', id: 'AWS Quick Sight (dulu QuickSight) dan Athena adalah layanan BI dan analitik SQL, bukan dokumentasi keamanan.' },
      { en: 'DataSync and Storage Gateway are data transfer and hybrid storage services, not security blogs or FAQs.', id: 'DataSync dan Storage Gateway adalah layanan transfer data dan storage hybrid, bukan sumber dokumentasi keamanan.' }
    ],
    keywords: [
      ['official AWS security announcements', 'pengumuman keamanan resmi AWS', 'AWS Security Center & AWS Security Blog'],
      ['frequent security troubleshooting questions', 'pertanyaan troubleshooting yang sering muncul', 'AWS Knowledge Center']
    ],
    tip: {
      en: 'Official AWS security info → AWS Security Center, AWS Security Blog, AWS Knowledge Center',
      id: 'Info keamanan resmi AWS → AWS Security Center, AWS Security Blog, AWS Knowledge Center'
    }
  },
  {
    id: 'clf-d2-32',
    domain: 2,
    task: '2.4',
    q: {
      en: 'An enterprise with multiple AWS accounts wants to share a centralized VPC subnet and AWS Transit Gateway securely across accounts without duplicating resources in every account. Which AWS service enables this?',
      id: 'Sebuah perusahaan dengan banyak akun AWS ingin membagikan subnet VPC dan AWS Transit Gateway secara aman lintas akun tanpa menduplikasi resource di setiap akun. Layanan AWS mana yang memungkinkannya?'
    },
    options: [
      { en: 'AWS Certificate Manager (ACM)', id: 'AWS Certificate Manager (ACM)' },
      { en: 'AWS Resource Access Manager (AWS RAM)', id: 'AWS Resource Access Manager (AWS RAM)' },
      { en: 'Amazon Macie', id: 'Amazon Macie' },
      { en: 'AWS CloudHSM', id: 'AWS CloudHSM' }
    ],
    answer: 1,
    why: {
      en: 'AWS Resource Access Manager (AWS RAM) lets you securely share supported AWS resources—such as VPC subnets, Transit Gateways, and License Manager configurations—with other AWS accounts or within AWS Organizations, eliminating resource duplication.',
      id: 'AWS Resource Access Manager (AWS RAM) memungkinkan kamu membagikan resource AWS tertentu (seperti subnet VPC, Transit Gateway, konfigurasi License Manager) secara aman lintas akun atau di dalam AWS Organizations tanpa duplikasi.'
    },
    wrong: [
      { en: 'ACM manages SSL/TLS certificates rather than sharing VPC subnets or Transit Gateways across accounts.', id: 'ACM mengelola sertifikat SSL/TLS, bukan membagikan subnet VPC atau Transit Gateway lintas akun.' },
      { en: '', id: '' },
      { en: 'Amazon Macie discovers sensitive data in S3 rather than sharing network resources across accounts.', id: 'Amazon Macie menemukan data sensitif di S3, bukan membagikan resource jaringan lintas akun.' },
      { en: 'AWS CloudHSM provides dedicated hardware cryptographic modules rather than multi-account resource sharing.', id: 'AWS CloudHSM adalah hardware enkripsi khusus, bukan layanan berbagi resource antar akun.' }
    ],
    keywords: [
      ['share a centralized VPC subnet and AWS Transit Gateway', 'bagikan subnet VPC & Transit Gateway', 'Contoh paling umum penggunaan AWS RAM'],
      ['across accounts without duplicating resources', 'lintas akun tanpa duplikasi', 'Fungsi utama AWS Resource Access Manager (RAM)']
    ],
    tip: {
      en: 'Share subnets, Transit Gateways & resources securely across AWS accounts → AWS RAM',
      id: 'Bagikan subnet, Transit Gateway & resource aman lintas akun → AWS RAM'
    }
  },

  // ===================== DOMAIN 3: Cloud Technology and Services (36 questions) =====================
  {
    id: 'clf-d3-01',
    domain: 3,
    task: '3.1',
    q: {
      en: 'An infrastructure team needs to deploy identical VPCs, subnets, security groups, and EC2 fleets repeatedly across development, staging, and production environments with minimal manual errors. Which AWS approach and service BEST fits this requirement?',
      id: 'Sebuah tim infrastruktur perlu men-deploy VPC, subnet, security group, dan fleet EC2 yang identik berulang kali ke environment development, staging, dan production dengan kesalahan manual seminimal mungkin. Pendekatan dan layanan AWS mana yang PALING sesuai?'
    },
    options: [
      { en: 'Provisioning manually in the AWS Management Console each time', id: 'Provisioning manual di AWS Management Console setiap kali' },
      { en: 'Using AWS CloudFormation templates as Infrastructure as Code (IaC)', id: 'Menggunakan template AWS CloudFormation sebagai Infrastructure as Code (IaC)' },
      { en: 'Using AWS Support tickets to ask AWS engineers to create the VPCs', id: 'Membuka tiket AWS Support agar engineer AWS membuatkan VPC' },
      { en: 'Deploying via Amazon CloudFront edge locations', id: 'Men-deploy lewat edge locations Amazon CloudFront' }
    ],
    answer: 1,
    why: {
      en: 'AWS CloudFormation lets you define cloud resources in JSON or YAML templates (Infrastructure as Code), enabling repeatable, version-controlled, consistent deployments across multiple environments.',
      id: 'AWS CloudFormation memungkinkan kamu mendefinisikan resource cloud dalam template JSON/YAML (Infrastructure as Code), sehingga deployment bisa diulang secara konsisten dan bebas error manual lintas environment.'
    },
    wrong: [
      { en: 'Manual console clicks are fine for learning or one-time tasks, not repeatable multi-environment provisioning.', id: 'Klik manual di Console cocok untuk belajar atau tugas sekali jalan, bukan provisioning berulang lintas environment.' },
      { en: '', id: '' },
      { en: 'AWS Support does not manually build customer VPCs and EC2 fleets on demand.', id: 'AWS Support tidak membuatkan VPC dan EC2 pelanggan secara manual berdasarkan tiket.' },
      { en: 'Amazon CloudFront is a CDN for content delivery, not an infrastructure provisioning tool.', id: 'Amazon CloudFront adalah CDN pengiriman konten, bukan alat provisioning infrastruktur.' }
    ],
    keywords: [
      ['repeatedly across development, staging, and production', 'berulang lintas dev, staging, prod', 'Proses repeatable → Infrastructure as Code'],
      ['minimal manual errors', 'minim kesalahan manual', 'Template konsisten → AWS CloudFormation']
    ],
    tip: {
      en: 'Repeatable, consistent infrastructure across environments → AWS CloudFormation (IaC)',
      id: 'Provisioning infrastruktur berulang & konsisten → AWS CloudFormation (IaC)'
    }
  },
  {
    id: 'clf-d3-02',
    domain: 3,
    task: '3.1',
    q: {
      en: 'A Python backend developer wants their application code to upload invoice PDFs directly to Amazon S3 and write metadata into Amazon DynamoDB programmatically. Which AWS tool should the developer include in the application?',
      id: 'Seorang developer backend Python ingin kode aplikasinya mengunggah file PDF faktur langsung ke Amazon S3 dan menulis metadata ke Amazon DynamoDB secara terprogram. Alat AWS mana yang harus disertakan developer di dalam aplikasi?'
    },
    options: [
      { en: 'AWS Management Console', id: 'AWS Management Console' },
      { en: 'AWS Well-Architected Tool', id: 'AWS Well-Architected Tool' },
      { en: 'AWS SDK (such as AWS SDK for Python / Boto3)', id: 'AWS SDK (seperti AWS SDK for Python / Boto3)' },
      { en: 'AWS Trusted Advisor', id: 'AWS Trusted Advisor' }
    ],
    answer: 2,
    why: {
      en: 'AWS Software Development Kits (SDKs) provide language-specific libraries (Python/Boto3, JavaScript, Java, Go, etc.) so application source code can call AWS service APIs programmatically.',
      id: 'AWS SDK menyediakan pustaka bahasa pemrograman resmi (Python/Boto3, JS, Java, Go, dll.) agar kode aplikasi bisa memanggil API layanan AWS secara langsung.'
    },
    wrong: [
      { en: 'The AWS Management Console is a web browser UI for human operators, not embedded inside Python app code.', id: 'AWS Management Console adalah UI web untuk manusia, bukan pustaka di dalam kode Python.' },
      { en: 'AWS Well-Architected Tool reviews architectures against the 6 pillars rather than providing S3/DynamoDB API clients.', id: 'AWS Well-Architected Tool untuk meninjau 6 pilar arsitektur, bukan klien API S3/DynamoDB.' },
      { en: '', id: '' },
      { en: 'AWS Trusted Advisor gives best-practice recommendations rather than programming libraries.', id: 'AWS Trusted Advisor memberi rekomendasi best practice, bukan pustaka pemrograman.' }
    ],
    keywords: [
      ['Python backend developer', 'developer Python', 'Akses dari dalam kode aplikasi → AWS SDK'],
      ['application code to upload', 'kode aplikasi mengunggah', 'Pemanggilan API terprogram dari kode → AWS SDK']
    ],
    tip: {
      en: 'Call AWS APIs from inside application code → AWS SDK | Terminal scripts → AWS CLI | Web UI → Console',
      id: 'Panggil AWS dari kode aplikasi → AWS SDK | Skrip terminal → AWS CLI | UI web → Console'
    }
  },
  {
    id: 'clf-d3-03',
    domain: 3,
    task: '3.1',
    q: {
      en: 'A manufacturing factory must run real-time robotics control workloads on-premises with ultra-low latency while still using the same AWS APIs, tools, and services connected to its cloud VPC. Which cloud deployment model and AWS service BEST fit?',
      id: 'Sebuah pabrik manufaktur harus menjalankan kontrol robotika real-time di lokasi on-premises dengan latensi super rendah namun tetap memakai API, alat, dan layanan AWS yang sama dan terhubung ke VPC cloud-nya. Model deployment cloud dan layanan AWS mana yang PALING cocok?'
    },
    options: [
      { en: 'All-in cloud deployment with Amazon Lightsail', id: 'Deployment all-in cloud dengan Amazon Lightsail' },
      { en: 'On-premises only with Amazon S3 Glacier', id: 'On-premises saja dengan Amazon S3 Glacier' },
      { en: 'Public cloud only with AWS Amplify', id: 'Public cloud saja dengan AWS Amplify' },
      { en: 'Hybrid cloud deployment with AWS Outposts', id: 'Deployment hybrid cloud dengan AWS Outposts' }
    ],
    answer: 3,
    why: {
      en: 'A hybrid deployment combines on-premises infrastructure with AWS Cloud. AWS Outposts delivers AWS-designed physical racks directly to your on-premises facility so you run AWS services locally with ultra-low latency using the same AWS APIs.',
      id: 'Deployment hybrid menggabungkan on-premises dengan AWS Cloud. AWS Outposts memasang rak hardware resmi AWS di lokasi on-premises agar kamu bisa menjalankan layanan & API AWS secara lokal dengan latensi sangat rendah.'
    },
    wrong: [
      { en: 'All-in cloud places all compute in remote AWS Regions, which may not meet factory-floor ultra-low-latency needs.', id: 'All-in cloud menaruh seluruh compute di Region AWS jarak jauh sehingga tidak cocok untuk latensi super rendah di lantai pabrik.' },
      { en: 'Amazon S3 Glacier is for long-term cloud archival storage, not running on-premises robotics compute.', id: 'Amazon S3 Glacier untuk arsip jangka panjang di cloud, bukan compute robotika on-premises.' },
      { en: 'AWS Amplify hosts frontend web and mobile apps in the cloud rather than running on-premises factory hardware.', id: 'AWS Amplify meng-host aplikasi web/mobile di cloud, bukan menjalankan hardware pabrik lokal.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['on-premises with ultra-low latency', 'on-premises berlatensi super rendah', 'Menunjukkan kebutuhan hardware AWS lokal → AWS Outposts'],
      ['same AWS APIs', 'API AWS yang sama', 'Ciri khas hybrid cloud memakai AWS Outposts']
    ],
    tip: {
      en: 'Run AWS hardware & APIs inside your own data center / factory → Hybrid cloud + AWS Outposts',
      id: 'Jalankan hardware & API AWS di lokasi on-premises sendiri → Hybrid cloud + AWS Outposts'
    }
  },
  {
    id: 'clf-d3-04',
    domain: 3,
    task: '3.1',
    q: {
      en: 'A large enterprise wants to quickly set up a secure, governed multi-account AWS environment ("landing zone") with automated account creation and pre-configured guardrails. Which AWS service is designed for this?',
      id: 'Sebuah perusahaan besar ingin menyiapkan lingkungan multi-akun AWS ("landing zone") yang aman dan tertata dengan cepat, lengkap dengan pembuatan akun otomatis dan guardrail siap pakai. Layanan AWS mana yang dirancang untuk ini?'
    },
    options: [
      { en: 'AWS Control Tower', id: 'AWS Control Tower' },
      { en: 'AWS Elastic Beanstalk', id: 'AWS Elastic Beanstalk' },
      { en: 'Amazon WorkSpaces Applications (formerly AppStream 2.0)', id: 'Amazon WorkSpaces Applications (dulu AppStream 2.0)' },
      { en: 'AWS CodeBuild', id: 'AWS CodeBuild' }
    ],
    answer: 0,
    why: {
      en: 'AWS Control Tower automates setting up and governing a secure multi-account AWS environment (landing zone) built on AWS Organizations, complete with Account Factory and preventive/detective guardrails.',
      id: 'AWS Control Tower mengotomatisasi pembuatan dan tata kelola lingkungan multi-akun AWS (landing zone) berbasis AWS Organizations lengkap dengan Account Factory dan guardrail keamanan.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'AWS Elastic Beanstalk deploys individual web applications (PaaS), not multi-account enterprise landing zones.', id: 'AWS Elastic Beanstalk untuk deploy aplikasi web (PaaS), bukan landing zone multi-akun.' },
      { en: 'Amazon WorkSpaces Applications (formerly AppStream 2.0) streams desktop applications to user browsers, not governing AWS accounts.', id: 'Amazon WorkSpaces Applications (dulu AppStream 2.0) untuk streaming aplikasi desktop ke browser, bukan tata kelola akun AWS.' },
      { en: 'AWS CodeBuild compiles source code and runs unit tests rather than provisioning governed AWS accounts.', id: 'AWS CodeBuild untuk compile kode dan unit test, bukan membuat landing zone multi-akun.' }
    ],
    keywords: [
      ['multi-account AWS environment ("landing zone")', 'lingkungan multi-akun (landing zone)', 'Definisi persis AWS Control Tower'],
      ['pre-configured guardrails', 'guardrail siap pakai', 'Fitur utama AWS Control Tower']
    ],
    tip: {
      en: 'Governed multi-account landing zone + guardrails + Account Factory → AWS Control Tower',
      id: 'Landing zone multi-akun + guardrail siap pakai → AWS Control Tower'
    }
  },
  {
    id: 'clf-d3-05',
    domain: 3,
    task: '3.2',
    q: {
      en: 'Which statement accurately describes an AWS Availability Zone (AZ)?',
      id: 'Pernyataan mana yang secara akurat menggambarkan AWS Availability Zone (AZ)?'
    },
    options: [
      { en: 'A caching server located inside a customer office building', id: 'Server cache yang ditempatkan di dalam gedung kantor pelanggan' },
      { en: 'One or more discrete data centers with redundant power, networking, and connectivity that do not share a single point of failure with other AZs', id: 'Satu atau lebih data center fisik diskrit dengan listrik, jaringan, dan konektivitas cadangan yang tidak berbagi single point of failure dengan AZ lain' },
      { en: 'A collection of multiple geographic Regions spread across different continents', id: 'Kumpulan beberapa Region geografis yang tersebar di berbagai benua' },
      { en: 'A virtual subnet inside an Amazon VPC that always spans three different countries', id: 'Subnet virtual di dalam Amazon VPC yang selalu membentang di tiga negara berbeda' }
    ],
    answer: 1,
    why: {
      en: 'Each Availability Zone consists of one or more discrete physical data centers with independent power, cooling, and physical security, physically separated within a Region so AZs do not share a single point of failure.',
      id: 'Setiap Availability Zone terdiri dari satu atau lebih data center fisik diskrit dengan listrik, pendingin, dan keamanan independen, terpisah secara fisik dalam satu Region sehingga tidak berbagi single point of failure.'
    },
    wrong: [
      { en: 'Edge locations cache content for CloudFront (not inside customer offices), and AWS Outposts is hardware placed in customer facilities.', id: 'Edge locations bukan AZ, dan hardware di gedung pelanggan adalah AWS Outposts.' },
      { en: '', id: '' },
      { en: 'Regions contain multiple AZs, not the other way around.', id: 'Justru satu Region berisi beberapa AZ, bukan sebaliknya.' },
      { en: 'A VPC subnet is tied to a single AZ inside a single Region, never spanning three countries.', id: 'Subnet VPC selalu terikat pada satu AZ dalam satu Region, tidak lintas negara.' }
    ],
    keywords: [
      ['AWS Availability Zone (AZ)', 'Availability Zone AWS', '1+ data center diskrit, tanpa single point of failure'],
      ['accurately describes', 'menggambarkan secara akurat', 'Hierarki: Region berisi beberapa AZ terisolasi']
    ],
    tip: {
      en: 'Region = multiple isolated AZs | AZ = 1+ discrete data centers, no shared single point of failure',
      id: 'Region = beberapa AZ terisolasi | AZ = 1+ data center diskrit tanpa single point of failure'
    }
  },
  {
    id: 'clf-d3-06',
    domain: 3,
    task: '3.2',
    q: {
      en: 'A global banking application must keep European citizen data physically stored inside the European Union for legal data sovereignty while also serving customers in Asia with low latency and maintaining disaster recovery across continents. Which AWS Global Infrastructure design is required?',
      id: 'Sebuah aplikasi perbankan global wajib menyimpan data warga Eropa secara fisik di dalam Uni Eropa demi data sovereignty, sekaligus melayani nasabah di Asia dengan latensi rendah dan menjaga disaster recovery lintas benua. Desain AWS Global Infrastructure mana yang dibutuhkan?'
    },
    options: [
      { en: 'Single Availability Zone within one AWS Region', id: 'Satu Availability Zone dalam satu AWS Region' },
      { en: 'Multiple subnets within one Availability Zone', id: 'Beberapa subnet dalam satu Availability Zone' },
      { en: 'Multi-Region architecture across multiple AWS Regions', id: 'Arsitektur Multi-Region di beberapa AWS Region' },
      { en: 'Single VPC with an Internet Gateway only', id: 'Satu VPC dengan Internet Gateway saja' }
    ],
    answer: 2,
    why: {
      en: 'Using multiple AWS Regions is required for cross-continent disaster recovery, business continuity, serving geographically dispersed users with low latency, and meeting regional data sovereignty laws.',
      id: 'Arsitektur Multi-Region diperlukan untuk disaster recovery lintas wilayah, business continuity, latensi rendah bagi pengguna global, dan kepatuhan data sovereignty negara/kawasan.'
    },
    wrong: [
      { en: 'A single AZ in one Region fails all three goals: no HA, no cross-continent DR, and cannot satisfy regional residency across continents.', id: 'Satu AZ di satu Region tidak menyediakan HA, DR lintas benua, maupun kepatuhan lokasi data berbeda.' },
      { en: 'Multiple subnets in one AZ still share one geographic location and one AZ failure domain.', id: 'Beberapa subnet di satu AZ tetap berada di lokasi geografis dan satu AZ yang sama.' },
      { en: '', id: '' },
      { en: 'A VPC is scoped to a single AWS Region and cannot alone provide Multi-Region data sovereignty or cross-continent DR.', id: 'Satu VPC hanya berada di satu Region dan tidak bisa menyediakan Multi-Region DR atau data sovereignty lintas benua.' }
    ],
    keywords: [
      ['legal data sovereignty', 'kedaulatan data (hukum wilayah)', 'Alasan utama memilih Multi-Region'],
      ['serving customers in Asia with low latency', 'latensi rendah lintas benua', 'Menempatkan Region dekat pengguna global'],
      ['disaster recovery across continents', 'DR lintas benua', 'Membutuhkan Multi-Region']
    ],
    tip: {
      en: 'DR + business continuity + global low latency + data sovereignty → Multi-Region',
      id: 'DR + business continuity + latensi global + data sovereignty → Multi-Region'
    }
  },
  {
    id: 'clf-d3-07',
    domain: 3,
    task: '3.2',
    q: {
      en: 'A video news website hosted in us-east-1 serves images and short clips to readers worldwide. Readers in Australia and Japan complain about slow page loads. Which AWS infrastructure component and service will speed up delivery by caching content close to viewers?',
      id: 'Sebuah situs berita video yang di-host di us-east-1 menyajikan gambar dan klip pendek ke pembaca di seluruh dunia. Pembaca di Australia dan Jepang mengeluh halaman lambat dimuat. Komponen infrastruktur dan layanan AWS mana yang mempercepat pengiriman dengan caching dekat pembaca?'
    },
    options: [
      { en: 'AWS Direct Connect and Amazon EBS', id: 'AWS Direct Connect dan Amazon EBS' },
      { en: 'AWS Transit Gateway and Amazon EFS', id: 'AWS Transit Gateway dan Amazon EFS' },
      { en: 'NAT Gateways and AWS PrivateLink', id: 'NAT Gateway dan AWS PrivateLink' },
      { en: 'AWS Edge Locations and Amazon CloudFront', id: 'AWS Edge Locations dan Amazon CloudFront' }
    ],
    answer: 3,
    why: {
      en: 'Amazon CloudFront is a global Content Delivery Network (CDN) that caches static and dynamic web content at AWS Edge Locations around the world, drastically reducing latency for international viewers.',
      id: 'Amazon CloudFront adalah CDN global yang menyimpan cache konten web di AWS Edge Locations di seluruh dunia sehingga pembaca di Australia dan Jepang mendapat respons jauh lebih cepat.'
    },
    wrong: [
      { en: 'Direct Connect links a private office/data center to AWS, and EBS is block storage for EC2—neither caches public web media globally.', id: 'Direct Connect menghubungkan kantor privat ke AWS dan EBS adalah disk EC2, bukan cache web global.' },
      { en: 'Transit Gateway routes VPC traffic and EFS is shared file storage, not a global web CDN.', id: 'Transit Gateway merutekan VPC dan EFS adalah file storage, bukan CDN global.' },
      { en: 'NAT Gateways and PrivateLink handle private VPC networking rather than global viewer caching.', id: 'NAT Gateway dan PrivateLink untuk jaringan privat VPC, bukan cache konten pembaca global.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['readers worldwide', 'pembaca di seluruh dunia', 'Distribusi global → Edge Locations'],
      ['caching content close to viewers', 'cache konten dekat pembaca', 'Definisi CDN → Amazon CloudFront']
    ],
    tip: {
      en: 'Cache web/media content globally close to end users → AWS Edge Locations + Amazon CloudFront',
      id: 'Cache konten web/media dekat pengguna global → Edge Locations + Amazon CloudFront'
    }
  },
  {
    id: 'clf-d3-08',
    domain: 3,
    task: '3.2',
    q: {
      en: 'A team is choosing which AWS Region to deploy a new customer-facing application into. Which set of factors should guide AWS Region selection?',
      id: 'Sebuah tim sedang memilih AWS Region untuk men-deploy aplikasi baru bagi pelanggan. Faktor-faktor mana yang harus memandu pemilihan AWS Region?'
    },
    options: [
      { en: 'Compliance/data governance requirements, proximity (latency) to end users, available AWS services, and regional pricing', id: 'Persyaratan kepatuhan/tata kelola data, kedekatan (latensi) ke pengguna, ketersediaan layanan AWS, dan harga per Region' },
      { en: 'The number of IAM users in the account and the AWS Support plan tier', id: 'Jumlah IAM user di akun dan tingkat paket AWS Support' },
      { en: 'Only alphabetical order of Region codes because pricing and services are identical everywhere', id: 'Hanya urutan abjad kode Region karena harga dan layanan selalu identik di mana saja' },
      { en: 'The brand of web browser used by the developers', id: 'Merek browser web yang dipakai oleh para developer' }
    ],
    answer: 0,
    why: {
      en: 'The four classic AWS Region selection criteria are: (1) compliance and data residency laws, (2) proximity/low latency to users, (3) availability of specific AWS services/features, and (4) regional pricing differences.',
      id: 'Empat faktor utama memilih AWS Region adalah: (1) kepatuhan & lokasi data, (2) kedekatan/latensi ke pengguna, (3) ketersediaan layanan/fitur AWS tertentu, dan (4) perbedaan harga tiap Region.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'IAM is a global service and support plans apply across the account regardless of which Region you pick.', id: 'IAM bersifat global dan paket Support berlaku untuk akun, bukan penentu pilihan Region.' },
      { en: 'Both AWS pricing and the availability of newer AWS services can vary across Regions.', id: 'Harga layanan dan ketersediaan fitur baru AWS dapat berbeda antar Region.' },
      { en: 'Developer browser choice has no effect on AWS Region architecture selection.', id: 'Pilihan browser developer tidak berpengaruh pada pemilihan AWS Region.' }
    ],
    keywords: [
      ['choosing which AWS Region', 'memilih AWS Region', '4 faktor: compliance, latency, layanan tersedia, harga'],
      ['Region selection', 'pemilihan Region', 'Ingat CLSP: Compliance, Latency, Services, Pricing']
    ],
    tip: {
      en: '4 Region selection factors (CLSP): Compliance, Latency, Service availability, Pricing',
      id: '4 faktor pilih Region (CLSP): Compliance, Latency, ketersediaan Services, Pricing'
    }
  },
  {
    id: 'clf-d3-09',
    domain: 3,
    task: '3.3',
    q: {
      en: 'A scientific team runs high-performance video transcoding and complex mathematical simulations that heavily saturate CPU cores. Which Amazon EC2 instance family is BEST optimized for this workload?',
      id: 'Sebuah tim sains menjalankan transcoding video performa tinggi dan simulasi matematika kompleks yang sangat membebani core CPU. Keluarga instance Amazon EC2 mana yang PALING optimal untuk beban kerja ini?'
    },
    options: [
      { en: 'Storage Optimized', id: 'Storage Optimized' },
      { en: 'Compute Optimized', id: 'Compute Optimized' },
      { en: 'Memory Optimized', id: 'Memory Optimized' },
      { en: 'General Purpose burstable', id: 'General Purpose burstable' }
    ],
    answer: 1,
    why: {
      en: 'Compute Optimized EC2 instances (such as the C family) offer high-performance processors ideal for compute-bound workloads like scientific modeling, batch processing, media transcoding, and dedicated game servers.',
      id: 'EC2 Compute Optimized (keluarga C) memakai prosesor performa tinggi yang dirancang khusus untuk beban kerja berat CPU seperti simulasi ilmiah, transcoding video, dan server game.'
    },
    wrong: [
      { en: 'Storage Optimized instances prioritize ultra-high local sequential read/write IOPS for large local datasets rather than raw CPU intensity.', id: 'Storage Optimized fokus pada kecepatan IOPS disk lokal tinggi, bukan beban CPU murni.' },
      { en: '', id: '' },
      { en: 'Memory Optimized instances prioritize large RAM capacity for in-memory databases and analytics rather than CPU-bound transcoding.', id: 'Memory Optimized fokus pada kapasitas RAM besar untuk in-memory database, bukan beban berat CPU.' },
      { en: 'General Purpose burstable instances balance CPU, memory, and networking for moderate baseline workloads rather than sustained heavy CPU saturation.', id: 'General Purpose burstable untuk beban seimbang moderat, bukan saturasi CPU berat terus-menerus.' }
    ],
    keywords: [
      ['heavily saturate CPU cores', 'sangat membebani core CPU', 'Beban CPU-bound → Compute Optimized (C family)'],
      ['EC2 instance family', 'keluarga instance EC2', 'General, Compute, Memory, Storage, Accelerated']
    ],
    tip: {
      en: 'CPU-heavy (HPC, transcoding) → Compute Optimized | Huge RAM → Memory Optimized | High local disk IOPS → Storage Optimized',
      id: 'Berat CPU → Compute Optimized | RAM besar → Memory Optimized | IOPS disk lokal tinggi → Storage Optimized'
    }
  },
  {
    id: 'clf-d3-10',
    domain: 3,
    task: '3.3',
    q: {
      en: 'An e-commerce app needs to generate thumbnail images automatically every time a seller uploads a photo to Amazon S3. The team wants zero server management and wants to pay only for the milliseconds of execution time. Which AWS compute service should they choose?',
      id: 'Sebuah aplikasi e-commerce perlu membuat gambar thumbnail secara otomatis setiap kali penjual mengunggah foto ke Amazon S3. Tim ingin tanpa manajemen server sama sekali dan hanya membayar per milidetik waktu eksekusi. Layanan compute AWS mana yang harus dipilih?'
    },
    options: [
      { en: 'Amazon EC2', id: 'Amazon EC2' },
      { en: 'Amazon Lightsail', id: 'Amazon Lightsail' },
      { en: 'AWS Lambda', id: 'AWS Lambda' },
      { en: 'AWS Outposts', id: 'AWS Outposts' }
    ],
    answer: 2,
    why: {
      en: 'AWS Lambda is an event-driven serverless compute service that can trigger directly from Amazon S3 upload events, scales automatically, requires zero server administration, and bills only for actual compute duration.',
      id: 'AWS Lambda adalah compute serverless berbasis event yang langsung terpanggil saat ada unggahan ke S3, skala otomatis tanpa kelola server, dan hanya menagih waktu eksekusi aktual.'
    },
    wrong: [
      { en: 'Amazon EC2 requires provisioning, patching, and paying for running virtual servers even during idle periods.', id: 'Amazon EC2 mengharuskan kamu mengelola, mem-patch, dan membayar server yang menyala meski sepi.' },
      { en: 'Amazon Lightsail provides fixed-price virtual private servers that still require OS management and run continuously.', id: 'Amazon Lightsail adalah VPS berharga tetap bulanan yang tetap perlu dikelola OS-nya.' },
      { en: '', id: '' },
      { en: 'AWS Outposts installs physical racks on-premises, which is the opposite of zero server management.', id: 'AWS Outposts adalah rak fisik di on-premises, berlawanan dengan kebutuhan tanpa server.' }
    ],
    keywords: [
      ['every time a seller uploads a photo to Amazon S3', 'setiap kali ada upload ke S3', 'Pemicu event-driven → AWS Lambda'],
      ['zero server management', 'tanpa manajemen server', 'Compute serverless → AWS Lambda'],
      ['milliseconds of execution time', 'milidetik waktu eksekusi', 'Model billing khas AWS Lambda']
    ],
    tip: {
      en: 'Event-driven short code + zero servers + pay per millisecond → AWS Lambda',
      id: 'Kode event-driven + tanpa server + bayar per milidetik → AWS Lambda'
    }
  },
  {
    id: 'clf-d3-11',
    domain: 3,
    task: '3.3',
    q: {
      en: 'A company runs microservices packaged as Docker containers using Amazon ECS and Amazon EKS, but the operations team does not want to provision, patch, or scale underlying EC2 worker nodes. Which AWS serverless compute engine solves this?',
      id: 'Sebuah perusahaan menjalankan microservices dalam container Docker memakai Amazon ECS dan Amazon EKS, tetapi tim operasi tidak mau menyediakan, mem-patch, atau menskalakan node EC2 di bawahnya. Mesin compute serverless AWS mana yang menyelesaikannya?'
    },
    options: [
      { en: 'Amazon ECR', id: 'Amazon ECR' },
      { en: 'AWS Batch', id: 'AWS Batch' },
      { en: 'AWS Elastic Beanstalk', id: 'AWS Elastic Beanstalk' },
      { en: 'AWS Fargate', id: 'AWS Fargate' }
    ],
    answer: 3,
    why: {
      en: 'AWS Fargate is a serverless compute engine that works with both Amazon ECS and Amazon EKS so you run containers without provisioning or managing underlying EC2 instances.',
      id: 'AWS Fargate adalah mesin compute serverless untuk Amazon ECS dan Amazon EKS sehingga kamu bisa menjalankan container tanpa menyediakan atau mengurus instance EC2 di bawahnya.'
    },
    wrong: [
      { en: 'Amazon ECR is a container image registry for storing Docker images, not a compute engine that runs containers.', id: 'Amazon ECR adalah registry penyimpanan image Docker, bukan mesin yang menjalankan container.' },
      { en: 'AWS Batch runs scheduled batch computing jobs rather than serving as the serverless launch type for ECS/EKS microservices.', id: 'AWS Batch untuk pekerjaan batch terjadwal, bukan mesin serverless bagi container ECS/EKS.' },
      { en: 'AWS Elastic Beanstalk is a PaaS for web apps that still provisions EC2 instances under the hood.', id: 'AWS Elastic Beanstalk adalah PaaS aplikasi web yang di belakang layar tetap membuat instance EC2.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['Amazon ECS and Amazon EKS', 'orkestrasi container ECS & EKS', 'Pasangan langsung AWS Fargate'],
      ['not want to provision, patch, or scale underlying EC2', 'tidak mau kelola EC2 di bawah container', 'Serverless containers → AWS Fargate']
    ],
    tip: {
      en: 'Run ECS / EKS containers without managing EC2 nodes → AWS Fargate',
      id: 'Jalankan container ECS / EKS tanpa urus server EC2 → AWS Fargate'
    }
  },
  {
    id: 'clf-d3-12',
    domain: 3,
    task: '3.3',
    q: {
      en: 'A web storefront experiences unpredictable traffic surges. The architects want to distribute incoming HTTPS requests across healthy EC2 web servers in multiple AZs and automatically add or remove instances as CPU demand changes. Which combination of services is BEST?',
      id: 'Sebuah toko online mengalami lonjakan traffic tak menentu. Arsitek ingin membagi permintaan HTTPS masuk ke web server EC2 yang sehat di beberapa AZ sekaligus menambah atau mengurangi instance otomatis saat beban CPU berubah. Kombinasi layanan mana yang PALING tepat?'
    },
    options: [
      { en: 'Application Load Balancer (ELB) and Amazon EC2 Auto Scaling', id: 'Application Load Balancer (ELB) dan Amazon EC2 Auto Scaling' },
      { en: 'Amazon Route 53 and AWS Backup', id: 'Amazon Route 53 dan AWS Backup' },
      { en: 'Amazon SQS and Amazon S3', id: 'Amazon SQS dan Amazon S3' },
      { en: 'AWS Direct Connect and Amazon EBS', id: 'AWS Direct Connect dan Amazon EBS' }
    ],
    answer: 0,
    why: {
      en: 'An Application Load Balancer (part of Elastic Load Balancing) routes incoming HTTP/HTTPS traffic only to healthy instances across AZs, while EC2 Auto Scaling dynamically adds or terminates instances to match demand (elasticity).',
      id: 'Application Load Balancer (bagian dari ELB) membagi traffic HTTP/HTTPS hanya ke instance sehat lintas AZ, sedangkan EC2 Auto Scaling otomatis menambah/mengurangi instance mengikuti beban (elasticity).'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'Route 53 provides DNS routing and AWS Backup handles automated backups—neither scales EC2 capacity dynamically.', id: 'Route 53 untuk DNS dan AWS Backup untuk cadangan data, bukan membagi HTTPS & menskalakan EC2 otomatis.' },
      { en: 'SQS queues messages and S3 stores objects rather than load balancing live HTTPS connections to EC2.', id: 'SQS adalah antrean pesan dan S3 adalah object storage, bukan load balancer HTTPS untuk EC2.' },
      { en: 'Direct Connect links on-premises networks and EBS is block storage, not traffic distribution or auto scaling.', id: 'Direct Connect untuk koneksi on-premises dan EBS adalah disk blok, bukan load balancer atau auto scaling.' }
    ],
    keywords: [
      ['distribute incoming HTTPS requests', 'membagi permintaan HTTPS masuk', 'Layer 7 HTTP/HTTPS → Application Load Balancer (ELB)'],
      ['automatically add or remove instances', 'tambah/kurangi instance otomatis', 'Elasticity → EC2 Auto Scaling']
    ],
    tip: {
      en: 'Distribute HTTP/HTTPS traffic → ALB (ELB) | Auto-adjust instance count → Auto Scaling',
      id: 'Bagi traffic HTTP/HTTPS → ALB (ELB) | Tambah/kurangi instance otomatis → Auto Scaling'
    }
  },
  {
    id: 'clf-d3-13',
    domain: 3,
    task: '3.3',
    q: {
      en: 'A small development team wants to deploy a Node.js web app quickly by simply uploading its code package, letting AWS automatically handle EC2 provisioning, load balancing, auto scaling, and health monitoring while still keeping control over the underlying resources if needed. Which service fits BEST?',
      id: 'Sebuah tim pengembang kecil ingin men-deploy aplikasi web Node.js dengan cepat cukup dengan mengunggah paket kodenya, membiarkan AWS otomatis mengurus provisioning EC2, load balancing, auto scaling, dan monitoring kesehatan sambil tetap bisa mengontrol resource dasarnya bila perlu. Layanan mana yang PALING cocok?'
    },
    options: [
      { en: 'AWS Lambda', id: 'AWS Lambda' },
      { en: 'AWS Elastic Beanstalk', id: 'AWS Elastic Beanstalk' },
      { en: 'Amazon EKS', id: 'Amazon EKS' },
      { en: 'AWS Batch', id: 'AWS Batch' }
    ],
    answer: 1,
    why: {
      en: 'AWS Elastic Beanstalk is a Platform as a Service (PaaS): developers upload their application code (Node.js, Java, Python, .NET, etc.), and AWS automates provisioning, load balancing, scaling, and monitoring while still allowing access to underlying EC2/RDS resources.',
      id: 'AWS Elastic Beanstalk adalah layanan PaaS: developer cukup unggah kode aplikasi, lalu AWS mengotomatisasi provisioning, load balancing, scaling, dan monitoring, sementara akses ke resource EC2 di bawahnya tetap terbuka.'
    },
    wrong: [
      { en: 'AWS Lambda runs individual event-driven functions without exposing underlying EC2 instances or managing traditional full web server stacks.', id: 'AWS Lambda menjalankan fungsi event-driven tanpa akses ke instance EC2 di bawahnya.' },
      { en: '', id: '' },
      { en: 'Amazon EKS requires containerizing the app and managing Kubernetes manifests and clusters, adding unnecessary complexity for simple code upload.', id: 'Amazon EKS mengharuskan containerisasi dan pengelolaan cluster Kubernetes yang jauh lebih kompleks.' },
      { en: 'AWS Batch is designed for asynchronous batch compute jobs, not hosting interactive web applications.', id: 'AWS Batch dibuat untuk pekerjaan batch asinkron, bukan menghosting aplikasi web interaktif.' }
    ],
    keywords: [
      ['simply uploading its code package', 'cukup mengunggah paket kode', 'Ciri khas PaaS → AWS Elastic Beanstalk'],
      ['handle EC2 provisioning, load balancing, auto scaling', 'urus provisioning, load balancing, scaling otomatis', 'Fungsi inti Elastic Beanstalk']
    ],
    tip: {
      en: 'Upload web app code + AWS automates EC2/ELB/scaling (PaaS) → AWS Elastic Beanstalk',
      id: 'Unggah kode web + AWS urus EC2/ELB/scaling otomatis (PaaS) → AWS Elastic Beanstalk'
    }
  },
  {
    id: 'clf-d3-14',
    domain: 3,
    task: '3.4',
    q: {
      en: 'A company wants a managed relational database compatible with PostgreSQL that delivers up to three times the throughput of standard PostgreSQL, automatically scales storage up to 128 TiB, and replicates data across three Availability Zones. Which AWS database should they choose?',
      id: 'Sebuah perusahaan ingin database relasional terkelola yang kompatibel dengan PostgreSQL dengan throughput hingga tiga kali lipat PostgreSQL standar, storage auto-scale hingga 128 TiB, dan replikasi data lintas tiga Availability Zone. Database AWS mana yang harus dipilih?'
    },
    options: [
      { en: 'Amazon DynamoDB', id: 'Amazon DynamoDB' },
      { en: 'Amazon ElastiCache', id: 'Amazon ElastiCache' },
      { en: 'Amazon Aurora', id: 'Amazon Aurora' },
      { en: 'Amazon Neptune', id: 'Amazon Neptune' }
    ],
    answer: 2,
    why: {
      en: 'Amazon Aurora is an AWS cloud-native relational database compatible with MySQL (up to 5x faster) and PostgreSQL (up to 3x faster), featuring auto-scaling distributed storage across 3 AZs for high durability and availability.',
      id: 'Amazon Aurora adalah database relasional cloud-native buatan AWS yang kompatibel dengan MySQL (s.d. 5× lebih cepat) dan PostgreSQL (s.d. 3× lebih cepat), dengan storage terdistribusi auto-scale di 3 AZ.'
    },
    wrong: [
      { en: 'Amazon DynamoDB is a serverless NoSQL key-value database, not a PostgreSQL-compatible relational SQL engine.', id: 'Amazon DynamoDB adalah database NoSQL key-value, bukan database SQL kompatibel PostgreSQL.' },
      { en: 'Amazon ElastiCache is an in-memory caching service (Valkey/Redis/Memcached), not a durable relational PostgreSQL database.', id: 'Amazon ElastiCache adalah cache in-memory, bukan database relasional PostgreSQL persisten.' },
      { en: '', id: '' },
      { en: 'Amazon Neptune is a graph database for connected relationships rather than a PostgreSQL relational database.', id: 'Amazon Neptune adalah graph database untuk data berelasi, bukan database relasional PostgreSQL.' }
    ],
    keywords: [
      ['managed relational database compatible with PostgreSQL', 'DB relasional kompatibel PostgreSQL', 'Amazon RDS / Aurora'],
      ['three times the throughput', 'throughput 3× lebih cepat', 'Ciri khas Amazon Aurora (5× MySQL / 3× PostgreSQL)']
    ],
    tip: {
      en: 'Cloud-native MySQL (5x) / PostgreSQL (3x) + auto-scaling distributed storage → Amazon Aurora',
      id: 'Relasional cloud-native MySQL (5×) / PostgreSQL (3×) + storage auto-scale → Amazon Aurora'
    }
  },
  {
    id: 'clf-d3-15',
    domain: 3,
    task: '3.4',
    q: {
      en: 'A mobile shopping app needs a fully managed, serverless NoSQL database that stores user shopping carts as key-value pairs and delivers consistent single-digit millisecond performance at any traffic scale. Which service fits BEST?',
      id: 'Sebuah aplikasi belanja mobile butuh database NoSQL serverless terkelola penuh yang menyimpan keranjang belanja sebagai pasangan key-value dan memberi performa konsisten milidetik satu digit pada skala traffic berapa pun. Layanan mana yang PALING cocok?'
    },
    options: [
      { en: 'Amazon RDS for MySQL', id: 'Amazon RDS for MySQL' },
      { en: 'Amazon Redshift', id: 'Amazon Redshift' },
      { en: 'Amazon DocumentDB', id: 'Amazon DocumentDB' },
      { en: 'Amazon DynamoDB', id: 'Amazon DynamoDB' }
    ],
    answer: 3,
    why: {
      en: 'Amazon DynamoDB is a fully managed, serverless key-value and document NoSQL database built to deliver consistent single-digit millisecond latency at virtually any scale—ideal for shopping carts and session state.',
      id: 'Amazon DynamoDB adalah database NoSQL key-value serverless terkelola penuh dengan latensi milidetik satu digit di skala apa pun—sangat ideal untuk keranjang belanja dan sesi pengguna.'
    },
    wrong: [
      { en: 'Amazon RDS for MySQL is a relational SQL database that requires instance sizing rather than serverless key-value NoSQL scaling.', id: 'Amazon RDS for MySQL adalah database relasional SQL, bukan NoSQL key-value serverless.' },
      { en: 'Amazon Redshift is an analytical SQL data warehouse for petabyte reporting, not millisecond shopping carts.', id: 'Amazon Redshift adalah data warehouse analitik SQL, bukan penyimpanan keranjang belanja milidetik.' },
      { en: 'Amazon DocumentDB is a MongoDB-compatible JSON document cluster rather than AWS serverless key-value DynamoDB.', id: 'Amazon DocumentDB adalah database dokumen kompatibel MongoDB berbasis cluster, bukan key-value serverless.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['serverless NoSQL database', 'database NoSQL serverless', 'Menunjuk langsung ke Amazon DynamoDB'],
      ['key-value pairs', 'pasangan key-value', 'Model data utama DynamoDB'],
      ['single-digit millisecond performance', 'latensi milidetik satu digit', 'Kata kunci klasik Amazon DynamoDB']
    ],
    tip: {
      en: 'Serverless NoSQL key-value + single-digit millisecond latency at any scale → Amazon DynamoDB',
      id: 'NoSQL key-value serverless + latensi milidetik satu digit → Amazon DynamoDB'
    }
  },
  {
    id: 'clf-d3-16',
    domain: 3,
    task: '3.4',
    q: {
      en: 'A high-traffic gaming leaderboard queries the same top-100 player rankings thousands of times per second, overloading the primary Amazon RDS database. Which AWS service should be placed in front of RDS to serve frequent reads from memory with microsecond latency?',
      id: 'Sebuah papan peringkat (leaderboard) game bertraffic tinggi menanyakan 100 pemain teratas ribuan kali per detik sehingga membebani database utama Amazon RDS. Layanan AWS mana yang sebaiknya dipasang di depan RDS untuk melayani pembacaan berulang dari memori berlatensi mikrodetik?'
    },
    options: [
      { en: 'Amazon ElastiCache', id: 'Amazon ElastiCache' },
      { en: 'Amazon S3 Glacier', id: 'Amazon S3 Glacier' },
      { en: 'Amazon Athena', id: 'Amazon Athena' },
      { en: 'AWS Glue', id: 'AWS Glue' }
    ],
    answer: 0,
    why: {
      en: 'Amazon ElastiCache provides fully managed in-memory caching (Valkey, Redis, Memcached) with sub-millisecond/microsecond latency, offloading repetitive read queries like leaderboards and session caches from RDS.',
      id: 'Amazon ElastiCache menyediakan caching in-memory terkelola (Valkey, Redis, Memcached) berlatensi mikrodetik untuk meringankan beban query baca berulang seperti leaderboard dari RDS.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'Amazon S3 Glacier is low-cost cold archival storage, not an in-memory cache.', id: 'Amazon S3 Glacier adalah arsip dingin berbiaya rendah, bukan cache in-memory.' },
      { en: 'Amazon Athena runs ad-hoc SQL queries on S3 files rather than microsecond in-memory caching.', id: 'Amazon Athena untuk query SQL ad-hoc di S3, bukan cache in-memory mikrodetik.' },
      { en: 'AWS Glue is a serverless ETL and Data Catalog service rather than a real-time memory cache.', id: 'AWS Glue adalah layanan ETL dan Data Catalog, bukan cache memori real-time.' }
    ],
    keywords: [
      ['gaming leaderboard', 'papan peringkat game', 'Use case klasik in-memory Redis/Valkey → ElastiCache'],
      ['from memory with microsecond latency', 'dari memori berlatensi mikrodetik', 'Definisi Amazon ElastiCache']
    ],
    tip: {
      en: 'Offload frequent DB reads + leaderboards + microsecond in-memory cache → Amazon ElastiCache',
      id: 'Ringankan baca DB + leaderboard + cache in-memory mikrodetik → Amazon ElastiCache'
    }
  },
  {
    id: 'clf-d3-17',
    domain: 3,
    task: '3.4',
    q: {
      en: 'A fraud-analytics team needs to query complex many-to-many relationships between accounts, devices, shared addresses, and transactions in real time to uncover fraud rings. Which AWS database is purpose-built for highly connected graph data?',
      id: 'Sebuah tim analitik fraud perlu menelusuri relasi kompleks banyak-ke-banyak antara akun, perangkat, alamat bersama, dan transaksi secara real-time untuk membongkar jaringan penipuan. Database AWS mana yang dibuat khusus untuk data graf yang saling terhubung erat?'
    },
    options: [
      { en: 'Amazon RDS for SQL Server', id: 'Amazon RDS for SQL Server' },
      { en: 'Amazon Neptune', id: 'Amazon Neptune' },
      { en: 'Amazon Redshift', id: 'Amazon Redshift' },
      { en: 'Amazon ElastiCache', id: 'Amazon ElastiCache' }
    ],
    answer: 1,
    why: {
      en: 'Amazon Neptune is a fast, fully managed graph database purpose-built for storing and navigating billions of highly connected relationships such as fraud detection networks, social graphs, and knowledge graphs.',
      id: 'Amazon Neptune adalah graph database terkelola penuh yang dirancang khusus untuk menyimpan dan menelusuri miliaran relasi terhubung seperti jaringan deteksi fraud, jejaring sosial, dan knowledge graph.'
    },
    wrong: [
      { en: 'Relational SQL databases struggle with deep multi-hop relationship joins at real-time scale compared to a native graph engine.', id: 'Database relasional SQL kurang efisien untuk penelusuran relasi bertingkat banyak secara real-time dibanding graph database.' },
      { en: '', id: '' },
      { en: 'Amazon Redshift is a columnar analytical data warehouse rather than a real-time graph relationship database.', id: 'Amazon Redshift adalah data warehouse analitik kolumnar, bukan graph database real-time.' },
      { en: 'Amazon ElastiCache is an in-memory cache, not a persistent graph database.', id: 'Amazon ElastiCache adalah cache in-memory, bukan graph database persisten.' }
    ],
    keywords: [
      ['complex many-to-many relationships', 'relasi kompleks banyak-ke-banyak', 'Struktur data graf → Amazon Neptune'],
      ['highly connected graph data', 'data graf terhubung erat', 'Purpose-built graph DB → Amazon Neptune']
    ],
    tip: {
      en: 'Highly connected relationships (social network, fraud rings, knowledge graph) → Amazon Neptune',
      id: 'Relasi saling terhubung kompleks (jejaring sosial, fraud ring) → Amazon Neptune'
    }
  },
  {
    id: 'clf-d3-18',
    domain: 3,
    task: '3.4',
    q: {
      en: 'When is hosting a database directly on Amazon EC2 preferable over using Amazon RDS?',
      id: 'Kapan menjalankan database langsung di atas Amazon EC2 lebih dipilih dibandingkan memakai Amazon RDS?'
    },
    options: [
      { en: 'When the team wants AWS to handle automated OS patching, minor engine upgrades, and Multi-AZ failover automatically', id: 'Saat tim ingin AWS otomatis mengurus patching OS, upgrade engine minor, dan Multi-AZ failover' },
      { en: 'When the team wants zero operational overhead for database maintenance', id: 'Saat tim menginginkan beban operasional perawatan database seminimal mungkin' },
      { en: 'When the workload requires full root OS access, custom kernel tweaks, or a niche database engine not supported by Amazon RDS', id: 'Saat beban kerja membutuhkan akses root OS penuh, setelan kernel custom, atau engine database khusus yang tidak didukung Amazon RDS' },
      { en: 'When the team wants serverless automatic scaling without managing instances', id: 'Saat tim ingin penskalaan otomatis serverless tanpa mengelola instance' }
    ],
    answer: 2,
    why: {
      en: 'Running a database on Amazon EC2 gives full control over the OS, storage layout, custom extensions, and unsupported DB engines—at the trade-off of managing patching, backups, and high availability yourself.',
      id: 'Menjalankan database di Amazon EC2 memberi kontrol penuh atas OS, konfigurasi custom, atau engine DB yang belum didukung RDS—dengan konsekuensi tim harus mengurus sendiri patching, backup, dan HA.'
    },
    wrong: [
      { en: 'Automated OS patching, engine upgrades, and Multi-AZ failover are key benefits of managed Amazon RDS, not self-managed EC2.', id: 'Patching OS otomatis, upgrade engine, dan Multi-AZ failover adalah keunggulan Amazon RDS, bukan EC2 mandiri.' },
      { en: 'Minimal operational overhead strongly favors AWS managed databases like RDS, Aurora, or DynamoDB.', id: 'Beban operasional minimal justru alasan memilih managed DB seperti RDS/Aurora/DynamoDB.' },
      { en: '', id: '' },
      { en: 'Serverless scaling without managing instances points to Aurora Serverless or DynamoDB, not EC2.', id: 'Penskalaan serverless tanpa kelola instance mengarah ke Aurora Serverless atau DynamoDB, bukan EC2.' }
    ],
    keywords: [
      ['hosting a database directly on Amazon EC2', 'jalankan DB langsung di EC2', 'Pilih EC2 hanya bila butuh kontrol penuh OS/engine custom'],
      ['preferable over using Amazon RDS', 'lebih dipilih daripada RDS', 'Trade-off kontrol penuh vs managed overhead']
    ],
    tip: {
      en: 'Need OS root access / custom DB engine → DB on EC2 | Less admin overhead → Managed RDS/Aurora',
      id: 'Butuh kontrol root OS / engine tak didukung RDS → DB di EC2 | Minim urus infra → Managed RDS/Aurora'
    }
  },
  {
    id: 'clf-d3-19',
    domain: 3,
    task: '3.5',
    q: {
      en: 'A network engineer needs to explicitly DENY traffic from a specific malicious IP address range at the VPC subnet boundary before packets reach any EC2 instance. Which VPC security feature supports explicit DENY rules and operates statelessly at the subnet level?',
      id: 'Seorang network engineer perlu memblokir (DENY) secara eksplisit traffic dari rentang alamat IP berbahaya di batas subnet VPC sebelum paket mencapai instance EC2 mana pun. Fitur keamanan VPC mana yang mendukung aturan DENY eksplisit dan bekerja secara stateless di level subnet?'
    },
    options: [
      { en: 'Security Group', id: 'Security Group' },
      { en: 'AWS IAM Policy', id: 'AWS IAM Policy' },
      { en: 'Internet Gateway', id: 'Internet Gateway' },
      { en: 'Network ACL (NACL)', id: 'Network ACL (NACL)' }
    ],
    answer: 3,
    why: {
      en: 'Network ACLs (NACLs) operate at the subnet level, are stateless (return traffic must be explicitly allowed), and support numbered Allow and Deny rules evaluated in order—making them ideal for blocking specific bad IP ranges.',
      id: 'Network ACL (NACL) bekerja di tingkat subnet, bersifat stateless, serta mendukung aturan Allow dan Deny berurutan berdasarkan nomor—cocok untuk memblokir IP berbahaya tertentu.'
    },
    wrong: [
      { en: 'Security Groups operate at the instance/ENI level, are stateful, and support ONLY Allow rules (no explicit Deny).', id: 'Security Group bekerja di tingkat instance, bersifat stateful, dan HANYA mendukung aturan Allow (tidak ada Deny).' },
      { en: 'IAM policies control AWS API permissions for users and roles, not subnet packet filtering.', id: 'IAM policy mengatur izin API AWS untuk user/role, bukan menyaring paket IP subnet.' },
      { en: 'An Internet Gateway enables VPC connectivity to the public internet rather than acting as a subnet Deny list.', id: 'Internet Gateway menghubungkan VPC ke internet publik, bukan daftar blokir IP subnet.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['explicitly DENY traffic from a specific malicious IP', 'blokir (DENY) IP tertentu', 'Security Group hanya Allow; butuh Deny → NACL'],
      ['statelessly at the subnet level', 'stateless di level subnet', 'Ciri khas Network ACL (NACL)']
    ],
    tip: {
      en: 'Security Group = Instance, Stateful, Allow only | Network ACL = Subnet, Stateless, Allow & Deny',
      id: 'Security Group = Instance, Stateful, Allow saja | NACL = Subnet, Stateless, Allow & Deny'
    }
  },
  {
    id: 'clf-d3-20',
    domain: 3,
    task: '3.5',
    q: {
      en: 'Application servers sit inside a private VPC subnet with no public IP addresses. They need outbound access to the internet to download OS security updates, while blocking any unsolicited inbound connections from the internet. Which VPC component should be added in a public subnet?',
      id: 'Server aplikasi berada di dalam private subnet VPC tanpa alamat IP publik. Server tersebut butuh akses keluar ke internet untuk mengunduh pembaruan keamanan OS, sambil mencegah koneksi masuk dari internet. Komponen VPC mana yang harus ditambahkan di public subnet?'
    },
    options: [
      { en: 'NAT Gateway', id: 'NAT Gateway' },
      { en: 'AWS Direct Connect', id: 'AWS Direct Connect' },
      { en: 'Amazon CloudFront', id: 'Amazon CloudFront' },
      { en: 'AWS Client VPN', id: 'AWS Client VPN' }
    ],
    answer: 0,
    why: {
      en: 'A NAT Gateway placed in a public subnet allows instances in private subnets to initiate outbound connections to the internet (such as downloading patches) while preventing external hosts from initiating inbound connections to them.',
      id: 'NAT Gateway yang dipasang di public subnet memungkinkan instance di private subnet mengakses internet keluar (mis. unduh patch) sembari memblokir koneksi masuk langsung dari internet.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'AWS Direct Connect establishes a private fiber connection to an on-premises data center rather than outbound internet patching.', id: 'AWS Direct Connect adalah jalur fiber privat ke data center on-premises, bukan akses internet keluar dari private subnet.' },
      { en: 'Amazon CloudFront is a CDN for delivering web content to global users, not routing outbound private-subnet OS updates.', id: 'Amazon CloudFront adalah CDN pengiriman konten web, bukan gerbang internet keluar untuk private subnet.' },
      { en: 'AWS Client VPN lets remote employees connect into a VPC rather than giving private servers outbound internet access.', id: 'AWS Client VPN untuk karyawan remote masuk ke VPC, bukan akses keluar server private subnet.' }
    ],
    keywords: [
      ['private VPC subnet', 'private subnet VPC', 'Tidak punya akses internet langsung'],
      ['outbound access to the internet', 'akses keluar ke internet', 'Outbound only dari private subnet → NAT Gateway'],
      ['blocking any unsolicited inbound', 'cegah koneksi masuk dari luar', 'Fungsi keamanan utama NAT Gateway']
    ],
    tip: {
      en: 'Private subnet outbound internet (updates) + block inbound → NAT Gateway (in public subnet)',
      id: 'Private subnet akses internet keluar (patch) + blokir masuk → NAT Gateway'
    }
  },
  {
    id: 'clf-d3-21',
    domain: 3,
    task: '3.5',
    q: {
      en: 'A company wants to register a custom domain name (example.com), translate human-readable domain names into IP addresses, and automatically route traffic away from an unhealthy Region using health checks. Which AWS service provides this?',
      id: 'Sebuah perusahaan ingin mendaftarkan nama domain custom (example.com), menerjemahkan nama domain ke alamat IP, dan otomatis mengalihkan traffic dari Region yang tidak sehat memakai health check. Layanan AWS mana yang menyediakannya?'
    },
    options: [
      { en: 'Amazon API Gateway', id: 'Amazon API Gateway' },
      { en: 'Amazon Route 53', id: 'Amazon Route 53' },
      { en: 'AWS PrivateLink', id: 'AWS PrivateLink' },
      { en: 'AWS Transit Gateway', id: 'AWS Transit Gateway' }
    ],
    answer: 1,
    why: {
      en: 'Amazon Route 53 is a highly available, scalable cloud Domain Name System (DNS) service offering domain registration, DNS routing policies (latency, geolocation, failover), and automated health checks.',
      id: 'Amazon Route 53 adalah layanan DNS cloud yang sangat andal, menyediakan registrasi domain, berbagai kebijakan routing (latency, geolocation, failover), dan health check otomatis.'
    },
    wrong: [
      { en: 'Amazon API Gateway creates and manages REST/WebSocket APIs rather than registering domains or serving DNS records.', id: 'Amazon API Gateway mengelola REST/WebSocket API, bukan registrasi domain atau DNS.' },
      { en: '', id: '' },
      { en: 'AWS PrivateLink provides private VPC connectivity to services without crossing the public internet.', id: 'AWS PrivateLink menyediakan koneksi privat antar VPC/layanan tanpa internet publik.' },
      { en: 'AWS Transit Gateway acts as a central network hub interconnecting VPCs and on-premises networks.', id: 'AWS Transit Gateway adalah hub jaringan penghubung banyak VPC dan on-premises.' }
    ],
    keywords: [
      ['register a custom domain name', 'daftarkan nama domain', 'Registrasi domain → Amazon Route 53'],
      ['translate human-readable domain names into IP', 'terjemahkan domain ke IP (DNS)', 'Layanan DNS AWS → Amazon Route 53'],
      ['health checks', 'pemeriksaan kesehatan endpoint', 'Failover routing DNS di Route 53']
    ],
    tip: {
      en: 'DNS + domain registration + health checks & failover routing → Amazon Route 53',
      id: 'DNS + registrasi domain + health check & failover → Amazon Route 53'
    }
  },
  {
    id: 'clf-d3-22',
    domain: 3,
    task: '3.5',
    q: {
      en: 'A media company transfers terabytes of video daily between its on-premises studio and AWS VPC. It requires consistent, dedicated network bandwidth and lower latency that bypasses the public internet completely. Which connectivity option should it choose?',
      id: 'Sebuah perusahaan media mentransfer terabyte video setiap hari antara studio on-premises dan AWS VPC. Mereka butuh bandwidth jaringan privat yang konsisten serta latensi rendah tanpa melewati internet publik sama sekali. Opsi konektivitas mana yang harus dipilih?'
    },
    options: [
      { en: 'AWS Site-to-Site VPN', id: 'AWS Site-to-Site VPN' },
      { en: 'Internet Gateway', id: 'Internet Gateway' },
      { en: 'AWS Direct Connect', id: 'AWS Direct Connect' },
      { en: 'AWS Client VPN', id: 'AWS Client VPN' }
    ],
    answer: 2,
    why: {
      en: 'AWS Direct Connect establishes a dedicated private physical fiber network connection from your on-premises environment to AWS, bypassing the public internet for consistent throughput and lower latency.',
      id: 'AWS Direct Connect membangun jalur fiber optik fisik privat khusus dari on-premises ke AWS tanpa melewati internet publik, memberikan bandwidth konsisten dan latensi rendah.'
    },
    wrong: [
      { en: 'AWS Site-to-Site VPN creates an encrypted tunnel over the public internet, so bandwidth and latency are subject to internet variability.', id: 'AWS Site-to-Site VPN melewati internet publik yang terenkripsi, sehingga bandwidth dan latensinya bergantung kondisi internet.' },
      { en: 'An Internet Gateway connects a VPC directly to the public internet rather than providing a private studio fiber link.', id: 'Internet Gateway menghubungkan VPC ke internet publik, bukan jalur fiber privat ke studio.' },
      { en: '', id: '' },
      { en: 'AWS Client VPN connects individual remote user laptops over the public internet rather than dedicated studio fiber.', id: 'AWS Client VPN untuk laptop karyawan remote lewat internet publik, bukan jalur fiber khusus studio.' }
    ],
    keywords: [
      ['consistent, dedicated network bandwidth', 'bandwidth privat konsisten', 'Ciri khas AWS Direct Connect'],
      ['bypasses the public internet completely', 'tidak lewat internet publik sama sekali', 'Dedicated fiber → AWS Direct Connect (bukan VPN)']
    ],
    tip: {
      en: 'Dedicated private fiber bypassing public internet → AWS Direct Connect | Fast encrypted over internet → Site-to-Site VPN',
      id: 'Fiber privat tanpa internet publik → Direct Connect | Cepat terenkripsi lewat internet → Site-to-Site VPN'
    }
  },
  {
    id: 'clf-d3-23',
    domain: 3,
    task: '3.5',
    q: {
      en: 'An enterprise has grown to 60 Amazon VPCs plus two on-premises data centers. Maintaining hundreds of point-to-point VPC peering connections has become unmanageable. Which AWS networking service replaces that mesh with a single central hub?',
      id: 'Sebuah perusahaan telah berkembang menjadi 60 Amazon VPC ditambah dua data center on-premises. Mengelola ratusan koneksi VPC peering satu-ke-satu menjadi sangat rumit. Layanan jaringan AWS mana yang mengganti jaringan rumit itu dengan satu hub terpusat?'
    },
    options: [
      { en: 'Amazon CloudFront', id: 'Amazon CloudFront' },
      { en: 'AWS Global Accelerator', id: 'AWS Global Accelerator' },
      { en: 'Amazon API Gateway', id: 'Amazon API Gateway' },
      { en: 'AWS Transit Gateway', id: 'AWS Transit Gateway' }
    ],
    answer: 3,
    why: {
      en: 'AWS Transit Gateway acts as a regional cloud router (hub-and-spoke topology) that connects thousands of VPCs and on-premises VPN/Direct Connect links through one central hub instead of complex point-to-point peering meshes.',
      id: 'AWS Transit Gateway bertindak sebagai router hub-and-spoke terpusat yang menghubungkan banyak VPC serta jaringan on-premises lewat satu titik tanpa harus membuat ratusan VPC peering satu-ke-satu.'
    },
    wrong: [
      { en: 'Amazon CloudFront is a web CDN for end users rather than an internal VPC-to-VPC routing hub.', id: 'Amazon CloudFront adalah CDN web, bukan hub routing antar-VPC.' },
      { en: 'AWS Global Accelerator optimizes global user traffic to public endpoints with static anycast IPs, not interconnecting 60 internal VPCs.', id: 'AWS Global Accelerator mengoptimalkan traffic pengguna global lewat IP anycast statis, bukan hub 60 VPC.' },
      { en: 'Amazon API Gateway fronts HTTP/WebSocket APIs rather than acting as a multi-VPC network hub.', id: 'Amazon API Gateway mengelola endpoint API, bukan hub jaringan multi-VPC.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['60 Amazon VPCs plus two on-premises data centers', 'puluhan VPC + on-premises', 'Skala banyak VPC butuh hub terpusat'],
      ['single central hub', 'satu hub terpusat', 'Hub-and-spoke → AWS Transit Gateway']
    ],
    tip: {
      en: 'Connect many VPCs + on-premises through one central hub → AWS Transit Gateway',
      id: 'Hubungkan banyak VPC + on-premises lewat satu hub pusat → AWS Transit Gateway'
    }
  },
  {
    id: 'clf-d3-24',
    domain: 3,
    task: '3.6',
    q: {
      en: 'A legal firm must retain compliance records in Amazon S3 for 7 years at the lowest possible storage cost. The records are almost never read, and a 12-hour retrieval window during an audit is acceptable. Which S3 storage class should they use?',
      id: 'Sebuah firma hukum wajib menyimpan dokumen kepatuhan di Amazon S3 selama 7 tahun dengan biaya penyimpanan serendah mungkin. Dokumen hampir tidak pernah dibuka, dan waktu pengambilan 12 jam saat audit masih bisa diterima. Kelas storage S3 mana yang harus dipakai?'
    },
    options: [
      { en: 'Amazon S3 Glacier Deep Archive', id: 'Amazon S3 Glacier Deep Archive' },
      { en: 'Amazon S3 Standard', id: 'Amazon S3 Standard' },
      { en: 'Amazon S3 Standard-IA', id: 'Amazon S3 Standard-IA' },
      { en: 'Amazon S3 Glacier Instant Retrieval', id: 'Amazon S3 Glacier Instant Retrieval' }
    ],
    answer: 0,
    why: {
      en: 'Amazon S3 Glacier Deep Archive is the lowest-cost S3 storage class, built for long-term regulatory archives accessed once or twice a year with a standard retrieval time of 12 hours (or up to 48 hours bulk).',
      id: 'Amazon S3 Glacier Deep Archive adalah kelas storage S3 termurah, khusus untuk arsip kepatuhan jangka panjang yang sangat jarang diakses dengan waktu pengambilan 12 jam.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'S3 Standard is the most expensive general tier, meant for frequently accessed hot data.', id: 'S3 Standard adalah kelas paling mahal untuk data yang sering diakses.' },
      { en: 'S3 Standard-IA is for infrequently accessed data needing millisecond retrieval, costing much more than Glacier Deep Archive.', id: 'S3 Standard-IA untuk data jarang diakses yang butuh ambil instan milidetik, jauh lebih mahal dari Deep Archive.' },
      { en: 'S3 Glacier Instant Retrieval costs more because it guarantees millisecond retrieval rather than a 12-hour restore window.', id: 'S3 Glacier Instant Retrieval lebih mahal karena memberi pengambilan instan milidetik, bukan 12 jam.' }
    ],
    keywords: [
      ['lowest possible storage cost', 'biaya penyimpanan serendah mungkin', 'Kelas termurah → S3 Glacier Deep Archive'],
      ['retain compliance records in Amazon S3 for 7 years', 'retensi kepatuhan 7 tahun', 'Arsip jangka panjang'],
      ['12-hour retrieval window', 'waktu ambil 12 jam', 'Waktu retrieval standar S3 Glacier Deep Archive']
    ],
    tip: {
      en: 'Lowest-cost long-term S3 archive + 12h retrieval OK → S3 Glacier Deep Archive',
      id: 'Arsip S3 termurah jangka panjang + tunggu 12 jam boleh → S3 Glacier Deep Archive'
    }
  },
  {
    id: 'clf-d3-25',
    domain: 3,
    task: '3.6',
    q: {
      en: 'An analytics team stores millions of datasets in Amazon S3 whose access frequency is unpredictable and changes over time. The team wants automatic cost savings without writing custom transition schedules or paying retrieval fees. Which S3 storage class fits BEST?',
      id: 'Sebuah tim analitik menyimpan jutaan dataset di Amazon S3 dengan frekuensi akses yang tidak terduga dan sering berubah. Tim ingin penghematan biaya otomatis tanpa membuat jadwal transisi manual atau membayar biaya retrieval. Kelas storage S3 mana yang PALING cocok?'
    },
    options: [
      { en: 'Amazon S3 One Zone-IA', id: 'Amazon S3 One Zone-IA' },
      { en: 'Amazon S3 Intelligent-Tiering', id: 'Amazon S3 Intelligent-Tiering' },
      { en: 'Amazon S3 Glacier Flexible Retrieval', id: 'Amazon S3 Glacier Flexible Retrieval' },
      { en: 'Amazon S3 Standard', id: 'Amazon S3 Standard' }
    ],
    answer: 1,
    why: {
      en: 'Amazon S3 Intelligent-Tiering automatically monitors object access patterns and moves data between frequent, infrequent, and archive instant access tiers for a small monthly monitoring fee, with no retrieval charges.',
      id: 'Amazon S3 Intelligent-Tiering memantau pola akses objek dan otomatis memindahkannya ke tier lebih murah tanpa biaya retrieval saat pola akses tidak menentu atau berubah-ubah.'
    },
    wrong: [
      { en: 'S3 One Zone-IA stores data in a single AZ for infrequently accessed reproducible data and charges retrieval fees.', id: 'S3 One Zone-IA menyimpan di satu AZ saja dan mengenakan biaya retrieval.' },
      { en: '', id: '' },
      { en: 'S3 Glacier Flexible Retrieval requires manual or lifecycle transitions and charges retrieval fees with minutes-to-hours restore times.', id: 'S3 Glacier Flexible Retrieval butuh aturan lifecycle/manual dan punya waktu tunggu serta biaya retrieval.' },
      { en: 'S3 Standard keeps all objects at the highest frequent-access price even when they go cold.', id: 'S3 Standard menahan semua objek di tarif termahal walau sudah jarang dibuka.' }
    ],
    keywords: [
      ['access frequency is unpredictable and changes over time', 'pola akses tak terduga & berubah-ubah', 'Kata kunci wajib → S3 Intelligent-Tiering'],
      ['automatic cost savings', 'hemat otomatis', 'Pindah tier otomatis di S3 Intelligent-Tiering']
    ],
    tip: {
      en: 'Unknown or changing S3 access patterns → Amazon S3 Intelligent-Tiering',
      id: 'Pola akses S3 tidak diketahui / berubah-ubah → Amazon S3 Intelligent-Tiering'
    }
  },
  {
    id: 'clf-d3-26',
    domain: 3,
    task: '3.6',
    q: {
      en: 'An engineer attaches a storage volume to an Amazon EC2 instance to store application database files that MUST survive if the EC2 instance is stopped and later restarted. Which block storage option should be used?',
      id: 'Seorang engineer memasang volume storage ke instance Amazon EC2 untuk menyimpan file database aplikasi yang HARUS tetap ada meskipun instance EC2 dihentikan (stop) lalu dinyalakan ulang. Opsi block storage mana yang harus dipakai?'
    },
    options: [
      { en: 'EC2 Instance Store', id: 'EC2 Instance Store' },
      { en: 'Amazon S3', id: 'Amazon S3' },
      { en: 'Amazon Elastic Block Store (Amazon EBS)', id: 'Amazon Elastic Block Store (Amazon EBS)' },
      { en: 'Amazon CloudFront', id: 'Amazon CloudFront' }
    ],
    answer: 2,
    why: {
      en: 'Amazon EBS provides persistent block-level storage volumes attached to EC2 instances within an Availability Zone; data persists independently of EC2 stop/start cycles and can be backed up via EBS snapshots to S3.',
      id: 'Amazon EBS menyediakan volume block storage persisten yang menempel ke EC2 dalam satu AZ; datanya tetap bertahan saat EC2 di-stop/start dan bisa di-backup ke S3 lewat snapshot.'
    },
    wrong: [
      { en: 'EC2 Instance Store is ephemeral/temporary physically attached storage—all data is permanently lost when the instance stops or terminates.', id: 'EC2 Instance Store bersifat sementara (ephemeral)—seluruh datanya langsung hilang saat instance di-stop atau di-terminate.' },
      { en: 'Amazon S3 is object storage accessed over HTTP/API, not an attached block volume for live database files.', id: 'Amazon S3 adalah object storage via API/HTTP, bukan volume block storage untuk file database aktif.' },
      { en: '', id: '' },
      { en: 'Amazon CloudFront is a content delivery network, not EC2 block storage.', id: 'Amazon CloudFront adalah CDN, bukan block storage EC2.' }
    ],
    keywords: [
      ['MUST survive if the EC2 instance is stopped', 'wajib bertahan saat EC2 di-stop', 'Persisten → Amazon EBS (bukan Instance Store)'],
      ['block storage option', 'opsi block storage', 'EBS (persisten) vs Instance Store (ephemeral)']
    ],
    tip: {
      en: 'Persistent block disk for EC2 → Amazon EBS | Temporary scratch/cache lost on stop → Instance Store',
      id: 'Disk blok persisten untuk EC2 → Amazon EBS | Disk sementara hilang saat stop → Instance Store'
    }
  },
  {
    id: 'clf-d3-27',
    domain: 3,
    task: '3.6',
    q: {
      en: 'Twenty Linux web servers running on Amazon EC2 across three Availability Zones need simultaneous read/write access to a single shared POSIX/NFS file directory that grows automatically as files are added. Which AWS storage service fits BEST?',
      id: 'Dua puluh web server Linux di Amazon EC2 yang tersebar di tiga Availability Zone butuh akses baca/tulis bersamaan ke satu direktori file NFS/POSIX bersama yang membesar otomatis saat file bertambah. Layanan storage AWS mana yang PALING cocok?'
    },
    options: [
      { en: 'Amazon EBS', id: 'Amazon EBS' },
      { en: 'Amazon S3 Glacier Deep Archive', id: 'Amazon S3 Glacier Deep Archive' },
      { en: 'EC2 Instance Store', id: 'EC2 Instance Store' },
      { en: 'Amazon Elastic File System (Amazon EFS)', id: 'Amazon Elastic File System (Amazon EFS)' }
    ],
    answer: 3,
    why: {
      en: 'Amazon EFS is a serverless, elastic NFS file system that can be mounted simultaneously by hundreds or thousands of Linux EC2 instances across multiple Availability Zones and scales automatically.',
      id: 'Amazon EFS adalah file system NFS serverless yang elastis, bisa di-mount bersamaan oleh banyak instance EC2 Linux lintas beberapa Availability Zone, dan kapasitasnya membesar otomatis.'
    },
    wrong: [
      { en: 'Amazon EBS volumes are tied to a single Availability Zone and generally attach to a single EC2 instance rather than serving as a multi-AZ shared NFS filesystem.', id: 'Volume Amazon EBS terikat pada satu AZ saja, bukan shared NFS multi-AZ.' },
      { en: 'S3 Glacier Deep Archive is offline cold object archival storage, not a live shared filesystem.', id: 'S3 Glacier Deep Archive adalah arsip objek dingin, bukan file system aktif bersama.' },
      { en: 'EC2 Instance Store is temporary local storage pinned to a single physical host.', id: 'EC2 Instance Store adalah disk lokal sementara yang terikat ke satu host fisik.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['Linux web servers', 'server Linux', 'Shared Linux NFS → Amazon EFS (Windows SMB → FSx)'],
      ['across three Availability Zones', 'lintas tiga AZ', 'Multi-AZ shared file storage → Amazon EFS'],
      ['shared POSIX/NFS file directory', 'direktori file NFS bersama', 'Protokol inti Amazon EFS']
    ],
    tip: {
      en: 'Shared elastic Linux NFS across multiple AZs → Amazon EFS | Managed Windows SMB → Amazon FSx',
      id: 'Shared NFS Linux elastis multi-AZ → Amazon EFS | Windows SMB terkelola → Amazon FSx'
    }
  },
  {
    id: 'clf-d3-28',
    domain: 3,
    task: '3.6',
    q: {
      en: 'A hospital runs an on-premises medical imaging application that needs low-latency local access to recent scans while seamlessly backing up and storing the full archive in Amazon S3. Which hybrid storage service provides a local cache bridged to AWS cloud storage?',
      id: 'Sebuah rumah sakit menjalankan aplikasi pencitraan medis on-premises yang butuh akses lokal berlatensi rendah ke hasil scan terbaru sambil menyimpan seluruh arsipnya ke Amazon S3 secara mulus. Layanan storage hybrid mana yang menyediakan cache lokal yang terhubung ke storage cloud AWS?'
    },
    options: [
      { en: 'AWS Storage Gateway', id: 'AWS Storage Gateway' },
      { en: 'AWS Backup', id: 'AWS Backup' },
      { en: 'Amazon EFS', id: 'Amazon EFS' },
      { en: 'AWS Snowball Edge', id: 'AWS Snowball Edge' }
    ],
    answer: 0,
    why: {
      en: 'AWS Storage Gateway connects on-premises environments to AWS cloud storage (S3, EBS, Glacier) through File, Volume, and Tape Gateways, keeping frequently accessed data cached locally for low latency.',
      id: 'AWS Storage Gateway menjembatani aplikasi on-premises dengan storage cloud AWS (S3, EBS, Glacier) lewat File/Volume/Tape Gateway sambil menyimpan cache lokal berlatensi rendah untuk data terbaru.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'AWS Backup centrally schedules and automates backups across AWS services rather than providing an on-premises local cache gateway.', id: 'AWS Backup mengelola jadwal backup terpusat antar layanan AWS, bukan menyediakan cache lokal on-premises.' },
      { en: 'Amazon EFS is a cloud-native NFS file system for Linux workloads rather than an on-premises cached hybrid gateway to S3.', id: 'Amazon EFS adalah file system NFS di cloud, bukan gateway cache lokal on-premises ke S3.' },
      { en: 'AWS Snowball Edge (closed to new customers) was a physical device for offline bulk migration rather than a continuous cached file gateway.', id: 'AWS Snowball Edge (ditutup bagi pelanggan baru) adalah perangkat transfer massal offline, bukan gateway file cache berkelanjutan.' }
    ],
    keywords: [
      ['on-premises medical imaging application', 'aplikasi on-premises', 'Kebutuhan storage hybrid'],
      ['local cache bridged to AWS cloud storage', 'cache lokal terhubung ke cloud storage', 'Definisi langsung AWS Storage Gateway']
    ],
    tip: {
      en: 'On-prem apps + local low-latency cache + cloud S3/archive backend → AWS Storage Gateway',
      id: 'Aplikasi on-prem + cache lokal cepat + backend cloud AWS → AWS Storage Gateway'
    }
  },
  {
    id: 'clf-d3-29',
    domain: 3,
    task: '3.7',
    q: {
      en: 'A customer support center wants to automatically convert recorded phone calls into text transcripts, detect whether customers sound positive or frustrated, and translate transcripts into Indonesian. Which combination of AWS AI services accomplishes all three tasks without building custom ML models?',
      id: 'Sebuah pusat layanan pelanggan ingin otomatis mengubah rekaman telepon menjadi teks transkrip, mendeteksi apakah pelanggan bersikap positif atau kecewa, lalu menerjemahkan transkrip ke bahasa Indonesia. Kombinasi layanan AI AWS mana yang menyelesaikan ketiga tugas ini tanpa melatih model ML sendiri?'
    },
    options: [
      { en: 'Amazon Polly, Amazon Rekognition, and Amazon Kendra', id: 'Amazon Polly, Amazon Rekognition, dan Amazon Kendra' },
      { en: 'Amazon Transcribe, Amazon Comprehend, and Amazon Translate', id: 'Amazon Transcribe, Amazon Comprehend, dan Amazon Translate' },
      { en: 'Amazon Textract, Amazon Lex, and Amazon SageMaker AI', id: 'Amazon Textract, Amazon Lex, dan Amazon SageMaker AI' },
      { en: 'Amazon Kinesis, AWS Glue, and Amazon Redshift', id: 'Amazon Kinesis, AWS Glue, dan Amazon Redshift' }
    ],
    answer: 1,
    why: {
      en: 'Amazon Transcribe converts speech to text, Amazon Comprehend performs NLP sentiment and entity analysis on text, and Amazon Translate translates text across languages—all as managed APIs without custom ML training.',
      id: 'Amazon Transcribe mengubah suara menjadi teks, Amazon Comprehend melakukan analisis sentimen/NLP pada teks, dan Amazon Translate menerjemahkan bahasa—semuanya siap pakai via API.'
    },
    wrong: [
      { en: 'Polly converts text to speech (reverse of transcribe), Rekognition analyzes images/video, and Kendra is enterprise search.', id: 'Polly mengubah teks jadi suara (kebalikan Transcribe), Rekognition untuk gambar/video, dan Kendra untuk enterprise search.' },
      { en: '', id: '' },
      { en: 'Textract extracts text from scanned documents/forms, Lex builds chatbots, and SageMaker AI is for building custom ML models.', id: 'Textract untuk dokumen pindaian/OCR, Lex untuk chatbot, dan SageMaker AI untuk melatih model ML custom.' },
      { en: 'Kinesis, Glue, and Redshift are data analytics and warehousing services, not speech/NLP/translation AI APIs.', id: 'Kinesis, Glue, dan Redshift adalah layanan analitik data, bukan API speech/NLP/terjemahan.' }
    ],
    keywords: [
      ['recorded phone calls into text', 'rekaman telepon jadi teks', 'Speech-to-text → Amazon Transcribe'],
      ['positive or frustrated', 'sentimen positif atau kecewa', 'Sentiment analysis → Amazon Comprehend'],
      ['translate transcripts', 'terjemahkan transkrip', 'Terjemahan bahasa → Amazon Translate']
    ],
    tip: {
      en: 'Speech→Text = Transcribe | Sentiment/NLP = Comprehend | Translate = Translate | Text→Speech = Polly',
      id: 'Suara→Teks = Transcribe | Sentimen/NLP = Comprehend | Terjemah = Translate | Teks→Suara = Polly'
    }
  },
  {
    id: 'clf-d3-30',
    domain: 3,
    task: '3.7',
    q: {
      en: 'A data analyst needs to run ad-hoc SQL queries directly against terabytes of CSV and Parquet sales logs stored in Amazon S3 without provisioning servers or loading data into a database first. Which AWS analytics service should the analyst use?',
      id: 'Seorang analis data perlu menjalankan query SQL ad-hoc langsung terhadap terabyte log penjualan CSV dan Parquet di Amazon S3 tanpa menyiapkan server atau memuat data ke database dulu. Layanan analitik AWS mana yang harus dipakai?'
    },
    options: [
      { en: 'Amazon Redshift', id: 'Amazon Redshift' },
      { en: 'Amazon EMR', id: 'Amazon EMR' },
      { en: 'Amazon Athena', id: 'Amazon Athena' },
      { en: 'Amazon Kinesis', id: 'Amazon Kinesis' }
    ],
    answer: 2,
    why: {
      en: 'Amazon Athena is an interactive, serverless query service that lets you analyze data directly in Amazon S3 using standard SQL—paying only per query based on data scanned, with no servers or ETL load required.',
      id: 'Amazon Athena adalah layanan query interaktif serverless untuk menjalankan SQL standar langsung di file Amazon S3—bayar sesuai data yang dipindai tanpa mengelola server atau memuat ke database.'
    },
    wrong: [
      { en: 'Amazon Redshift is a data warehouse where data is typically loaded into tables for structured petabyte analytics rather than quick ad-hoc serverless S3 queries.', id: 'Amazon Redshift adalah data warehouse untuk analitik terstruktur, bukan sekadar query ad-hoc langsung di file S3 tanpa server.' },
      { en: 'Amazon EMR provisions big-data Hadoop/Spark clusters, adding cluster management overhead unnecessary for simple SQL on S3.', id: 'Amazon EMR menjalankan cluster big data Hadoop/Spark yang lebih kompleks untuk sekadar SQL ad-hoc di S3.' },
      { en: '', id: '' },
      { en: 'Amazon Kinesis ingests and processes real-time streaming data rather than querying stored S3 files with SQL.', id: 'Amazon Kinesis menangkap dan mengolah data streaming real-time, bukan query SQL file S3.' }
    ],
    keywords: [
      ['ad-hoc SQL queries directly against', 'query SQL ad-hoc langsung', 'Serverless SQL di S3 → Amazon Athena'],
      ['stored in Amazon S3 without provisioning servers', 'file di S3 tanpa server', 'Ciri khas Amazon Athena']
    ],
    tip: {
      en: 'Serverless ad-hoc SQL queries directly on S3 files → Amazon Athena',
      id: 'Query SQL ad-hoc serverless langsung di file S3 → Amazon Athena'
    }
  },
  {
    id: 'clf-d3-31',
    domain: 3,
    task: '3.7',
    q: {
      en: 'After ingesting and transforming ride-hailing trip records in AWS, a business team wants a serverless AWS business intelligence (BI) service to build interactive KPI dashboards and visual reports for executives without managing BI servers. Which AWS service fits BEST?',
      id: 'Setelah menangkap dan mengolah data perjalanan transportasi online di AWS, tim bisnis ingin layanan business intelligence (BI) serverless di AWS untuk membuat dashboard KPI interaktif dan laporan visual bagi eksekutif tanpa mengelola server BI. Layanan AWS mana yang PALING cocok?'
    },
    options: [
      { en: 'Amazon Kinesis', id: 'Amazon Kinesis' },
      { en: 'AWS Glue', id: 'AWS Glue' },
      { en: 'Amazon Athena', id: 'Amazon Athena' },
      { en: 'AWS Quick Sight (formerly Amazon QuickSight, part of AWS Quick)', id: 'AWS Quick Sight (dulu Amazon QuickSight, bagian dari AWS Quick)' }
    ],
    answer: 3,
    why: {
      en: 'AWS Quick Sight (formerly Amazon QuickSight, within the AWS Quick workspace—listed as Amazon Quick / QuickSight in the exam guide) is a serverless BI service for building interactive dashboards and business visualizations without managing servers.',
      id: 'AWS Quick Sight (dulu Amazon QuickSight, bagian dari ruang kerja AWS Quick; di exam guide tertulis Amazon Quick / QuickSight) adalah layanan BI serverless untuk membuat dashboard interaktif dan visualisasi bisnis tanpa mengelola server.'
    },
    wrong: [
      { en: 'Amazon Kinesis ingests and processes real-time streaming data rather than serving interactive BI dashboards.', id: 'Amazon Kinesis untuk menangkap dan memproses data streaming real-time, bukan dashboard BI interaktif.' },
      { en: 'AWS Glue provides serverless ETL and a Data Catalog to clean and transform data rather than visualizing executive BI dashboards.', id: 'AWS Glue adalah layanan ETL serverless dan Data Catalog untuk menyiapkan data, bukan membuat dashboard BI.' },
      { en: 'Amazon Athena runs serverless ad-hoc SQL queries on S3 files rather than providing a visual BI dashboarding tool.', id: 'Amazon Athena untuk query SQL ad-hoc di S3, bukan alat visualisasi dashboard BI.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['serverless AWS business intelligence (BI) service', 'layanan BI serverless AWS', 'Dashboard BI = AWS Quick Sight (dulu Amazon QuickSight)'],
      ['interactive KPI dashboards', 'dashboard KPI interaktif', 'Bagian dari ruang kerja AWS Quick (Amazon Quick)']
    ],
    tip: {
      en: 'Serverless BI dashboards → AWS Quick Sight (formerly Amazon QuickSight) inside AWS Quick (formerly Amazon Quick)',
      id: 'Dashboard BI serverless → AWS Quick Sight (dulu Amazon QuickSight) di dalam AWS Quick (dulu Amazon Quick)'
    }
  },
  {
    id: 'clf-d3-32',
    domain: 3,
    task: '3.7',
    q: {
      en: 'A data science team wants a comprehensive AWS platform to prepare training datasets, train custom deep learning models on GPU clusters, tune hyperparameters, and deploy production endpoints. Which AWS service should they use?',
      id: 'Sebuah tim data science ingin platform AWS lengkap untuk menyiapkan dataset latih, melatih model deep learning custom di cluster GPU, menyetel hyperparameter, dan men-deploy endpoint produksi. Layanan AWS mana yang harus dipakai?'
    },
    options: [
      { en: 'Amazon SageMaker AI', id: 'Amazon SageMaker AI' },
      { en: 'Amazon Lex', id: 'Amazon Lex' },
      { en: 'Amazon Rekognition', id: 'Amazon Rekognition' },
      { en: 'Amazon Athena', id: 'Amazon Athena' }
    ],
    answer: 0,
    why: {
      en: 'Amazon SageMaker AI is AWS end-to-end machine learning platform for building, training, tuning, and deploying custom ML and deep learning models at scale.',
      id: 'Amazon SageMaker AI adalah platform machine learning lengkap dari AWS untuk membangun, melatih, menyetel, dan men-deploy model ML/deep learning custom berskala besar.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'Amazon Lex is a managed conversational chatbot service, not a general custom model training platform.', id: 'Amazon Lex adalah layanan pembuat chatbot, bukan platform melatih model deep learning custom.' },
      { en: 'Amazon Rekognition is a pre-trained computer vision API for images and video rather than a custom ML training workbench.', id: 'Amazon Rekognition adalah API visi komputer siap pakai, bukan platform melatih model custom.' },
      { en: 'Amazon Athena runs serverless SQL queries on S3 rather than training GPU deep learning models.', id: 'Amazon Athena menjalankan query SQL di S3, bukan melatih model deep learning di GPU.' }
    ],
    keywords: [
      ['train custom deep learning models', 'melatih model deep learning custom', 'Platform ML custom → Amazon SageMaker AI'],
      ['deploy production endpoints', 'deploy endpoint produksi', 'Siklus ML penuh di SageMaker AI']
    ],
    tip: {
      en: 'Build, train, tune & deploy custom ML models → Amazon SageMaker AI',
      id: 'Bangun, latih, setel & deploy model ML custom → Amazon SageMaker AI'
    }
  },
  {
    id: 'clf-d3-33',
    domain: 3,
    task: '3.8',
    q: {
      en: 'An order-processing web frontend needs to decouple itself from a slower fulfillment backend so sudden order spikes are safely buffered in a message queue until backend workers pull and process them without losing orders. Which AWS service fits BEST?',
      id: 'Frontend pemrosesan pesanan perlu dipisahkan (decouple) dari backend pemenuhan yang lebih lambat agar lonjakan pesanan tertampung aman dalam antrean pesan sampai worker backend mengambil dan memprosesnya tanpa kehilangan pesanan. Layanan AWS mana yang PALING cocok?'
    },
    options: [
      { en: 'Amazon SNS', id: 'Amazon SNS' },
      { en: 'Amazon SQS', id: 'Amazon SQS' },
      { en: 'Amazon EventBridge', id: 'Amazon EventBridge' },
      { en: 'Amazon SES', id: 'Amazon SES' }
    ],
    answer: 1,
    why: {
      en: 'Amazon SQS (Simple Queue Service) is a fully managed message queue that decouples producers from consumers and buffers traffic spikes safely until backend workers pull and process messages.',
      id: 'Amazon SQS (Simple Queue Service) adalah antrean pesan terkelola yang memisahkan (decouple) produsen dan konsumen serta menampung lonjakan pesanan dengan aman sampai worker backend mengambil dan memprosesnya.'
    },
    wrong: [
      { en: 'Amazon SNS provides push-based pub/sub fan-out to subscribers (SMS, email, HTTP, or SQS queues), rather than buffering messages in a pull-based queue for workers.', id: 'Amazon SNS menyebarkan notifikasi pub/sub (fan-out) secara push ke banyak subscriber, bukan antrean buffer pull untuk worker.' },
      { en: '', id: '' },
      { en: 'Amazon EventBridge is a serverless event bus that routes events to targets based on content-matching rules rather than serving as a durable work-buffering queue.', id: 'Amazon EventBridge adalah event bus untuk merutekan event berdasarkan aturan pencocokan isi, bukan antrean buffer pekerjaan.' },
      { en: 'Amazon SES sends transactional and marketing emails rather than buffering backend microservice orders.', id: 'Amazon SES digunakan untuk mengirim email aplikasi, bukan menampung antrean pesanan antar microservices.' }
    ],
    keywords: [
      ['decouple itself', 'memisahkan komponen (decouple)', 'Antrean pesan pull → Amazon SQS'],
      ['buffered in a message queue', 'tampung dalam antrean pesan', 'Buffer lonjakan beban = Amazon SQS (fan-out = SNS; routing = EventBridge)']
    ],
    tip: {
      en: 'Buffer work / decouple with a queue = Amazon SQS | Fan-out notifications = SNS | Content-based routing = EventBridge',
      id: 'Antrean buffer / decouple = Amazon SQS | Sebarkan ke banyak subscriber = SNS | Routing aturan isi = EventBridge'
    }
  },
  {
    id: 'clf-d3-34',
    domain: 3,
    task: '3.8',
    q: {
      en: 'A distributed engineering team needs distributed tracing to follow requests end-to-end across multiple microservices and pinpoint latency bottlenecks. Which AWS developer tool analyzes and visualizes these service traces?',
      id: 'Sebuah tim engineering terdistribusi membutuhkan distributed tracing untuk melacak permintaan ujung-ke-ujung lintas beberapa microservices dan menemukan sumber bottleneck latensi. Alat developer AWS mana yang menganalisis dan memvisualisasikan trace layanan tersebut?'
    },
    options: [
      { en: 'AWS CodeBuild', id: 'AWS CodeBuild' },
      { en: 'AWS CodePipeline', id: 'AWS CodePipeline' },
      { en: 'AWS X-Ray', id: 'AWS X-Ray' },
      { en: 'Amazon WorkSpaces Applications (formerly AppStream 2.0)', id: 'Amazon WorkSpaces Applications (dulu AppStream 2.0)' }
    ],
    answer: 2,
    why: {
      en: 'AWS X-Ray provides distributed tracing and service maps to analyze requests and debug latency bottlenecks across microservices. Note: X-Ray itself remains active, while X-Ray SDKs and daemon entered maintenance on 25 February 2026—so use OpenTelemetry for new application instrumentation.',
      id: 'AWS X-Ray menyediakan distributed tracing dan peta layanan untuk melacak permintaan dan mendiagnosis bottleneck microservices. Catatan: layanan X-Ray tetap aktif, sementara X-Ray SDK dan daemon masuk maintenance sejak 25 Feb 2026—gunakan OpenTelemetry untuk instrumentasi aplikasi baru.'
    },
    wrong: [
      { en: 'AWS CodeBuild compiles source code and runs unit tests rather than tracing live microservice requests.', id: 'AWS CodeBuild untuk compile kode dan menjalankan unit test, bukan melacak request microservices.' },
      { en: 'AWS CodePipeline automates CI/CD build, test, and deploy stages rather than visualizing distributed request traces.', id: 'AWS CodePipeline mengotomatisasi alur rilis CI/CD, bukan memvisualisasikan distributed tracing.' },
      { en: '', id: '' },
      { en: 'Amazon WorkSpaces Applications (formerly AppStream 2.0) streams desktop applications to browsers rather than tracing backend microservices.', id: 'Amazon WorkSpaces Applications (dulu AppStream 2.0) untuk streaming aplikasi desktop ke browser, bukan tracing microservices.' }
    ],
    keywords: [
      ['distributed tracing', 'pelacakan terdistribusi', 'Tracing microservices → AWS X-Ray (instrumentasi baru via OpenTelemetry)'],
      ['pinpoint latency bottlenecks', 'temukan sumber bottleneck latensi', 'Peta layanan & trace = AWS X-Ray']
    ],
    tip: {
      en: 'Distributed tracing across microservices → AWS X-Ray (use OpenTelemetry for new instrumentation; X-Ray SDK/daemon in maintenance)',
      id: 'Distributed tracing lintas microservices → AWS X-Ray (instrumentasi baru pakai OpenTelemetry; SDK/daemon X-Ray maintenance)'
    }
  },
  {
    id: 'clf-d3-35',
    domain: 3,
    task: '3.8',
    q: {
      en: 'An engineering department wants contractors to stream a single CAD desktop application directly into a web browser without installing software locally or provisioning full persistent virtual desktops. Which AWS End-User Computing service fits BEST?',
      id: 'Sebuah departemen engineering ingin kontraktor menjalankan streaming satu aplikasi desktop CAD langsung di browser web tanpa instalasi lokal maupun desktop virtual penuh. Layanan End-User Computing AWS mana yang PALING cocok?'
    },
    options: [
      { en: 'Amazon WorkSpaces', id: 'Amazon WorkSpaces' },
      { en: 'Amazon WorkSpaces Secure Browser', id: 'Amazon WorkSpaces Secure Browser' },
      { en: 'Amazon Connect (Connect Customer)', id: 'Amazon Connect (Connect Customer)' },
      { en: 'Amazon WorkSpaces Applications (formerly Amazon AppStream 2.0)', id: 'Amazon WorkSpaces Applications (dulu Amazon AppStream 2.0)' }
    ],
    answer: 3,
    why: {
      en: 'Amazon WorkSpaces Applications (renamed from Amazon AppStream 2.0; keep both names in mind for the exam) streams individual desktop applications directly into a user browser without local installation.',
      id: 'Amazon WorkSpaces Applications (nama baru dari Amazon AppStream 2.0; ingat kedua nama untuk ujian) men-streaming aplikasi desktop tertentu langsung ke browser pengguna tanpa instalasi lokal.'
    },
    wrong: [
      { en: 'Amazon WorkSpaces provides full persistent Windows or Linux virtual desktops (DaaS) rather than streaming only a single desktop app.', id: 'Amazon WorkSpaces menyediakan desktop virtual Windows/Linux penuh, bukan streaming satu aplikasi desktop saja.' },
      { en: 'Amazon WorkSpaces Secure Browser (in maintenance for existing customers) provides managed browser access to internal web applications rather than streaming heavy desktop CAD binaries.', id: 'Amazon WorkSpaces Secure Browser (khusus pelanggan lama) untuk akses browser aman ke aplikasi web internal, bukan streaming aplikasi desktop CAD.' },
      { en: 'Amazon Connect (Connect Customer) is a cloud contact center service, not an application streaming service.', id: 'Amazon Connect (Connect Customer) adalah layanan cloud contact center, bukan streaming aplikasi desktop.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['stream a single CAD desktop application directly into a web browser', 'streaming aplikasi desktop ke browser', 'App streaming → Amazon WorkSpaces Applications (dulu AppStream 2.0)'],
      ['without installing software locally', 'tanpa instalasi lokal', 'Berbeda dari WorkSpaces (desktop penuh)']
    ],
    tip: {
      en: 'Stream desktop apps to browser → Amazon WorkSpaces Applications (formerly AppStream 2.0) | Full virtual desktop → WorkSpaces',
      id: 'Stream aplikasi desktop ke browser → WorkSpaces Applications (dulu AppStream 2.0) | Desktop virtual penuh → WorkSpaces'
    }
  },
  {
    id: 'clf-d3-36',
    domain: 3,
    task: '3.8',
    q: {
      en: 'A smart-agriculture startup deploys 500,000 soil moisture sensors across farms that must securely connect over MQTT, send telemetry into AWS, and be managed at scale, while the company also builds a quick web dashboard for farmers with built-in hosting and authentication. Which two AWS services fit BEST?',
      id: 'Sebuah startup pertanian pintar memasang 500.000 sensor kelembapan tanah yang harus terhubung aman lewat MQTT, mengirim telemetri ke AWS, dan dikelola dalam skala besar, sementara perusahaan juga membangun web dashboard cepat untuk petani dengan hosting dan autentikasi terintegrasi. Dua layanan AWS mana yang PALING cocok?'
    },
    options: [
      { en: 'AWS IoT Core and AWS Amplify', id: 'AWS IoT Core dan AWS Amplify' },
      { en: 'AWS Outposts and Amazon Lightsail', id: 'AWS Outposts dan Amazon Lightsail' },
      { en: 'Amazon SES and Amazon SQS', id: 'Amazon SES dan Amazon SQS' },
      { en: 'AWS Direct Connect and Amazon Route 53', id: 'AWS Direct Connect dan Amazon Route 53' }
    ],
    answer: 0,
    why: {
      en: 'AWS IoT Core securely connects and manages billions of IoT devices via MQTT/HTTPS and routes their messages to AWS services, while AWS Amplify accelerates building and hosting full-stack frontend web and mobile apps.',
      id: 'AWS IoT Core menghubungkan dan mengelola miliaran perangkat IoT secara aman via MQTT/HTTPS, sedangkan AWS Amplify mempercepat pembangunan dan hosting aplikasi frontend web & mobile full-stack.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'AWS Outposts installs on-premises hardware racks and Lightsail is a simple VPS—neither is built for 500,000 MQTT IoT sensors.', id: 'Outposts adalah rak hardware on-premises dan Lightsail adalah VPS sederhana, bukan platform 500.000 sensor MQTT.' },
      { en: 'SES sends email and SQS queues messages; neither provides an IoT device broker or frontend web hosting platform.', id: 'SES untuk email dan SQS untuk antrean pesan, bukan broker perangkat IoT atau hosting frontend.' },
      { en: 'Direct Connect provides private fiber links and Route 53 provides DNS rather than IoT device management and rapid frontend hosting.', id: 'Direct Connect adalah jalur fiber privat dan Route 53 adalah DNS, bukan manajemen IoT dan hosting frontend.' }
    ],
    keywords: [
      ['500,000 soil moisture sensors', '500.000 sensor IoT', 'Kelola perangkat IoT skala besar → AWS IoT Core'],
      ['connect over MQTT', 'koneksi lewat MQTT', 'Protokol inti AWS IoT Core'],
      ['quick web dashboard for farmers with built-in hosting', 'bangun & host web frontend cepat', 'Frontend web/mobile → AWS Amplify']
    ],
    tip: {
      en: 'Manage billions of IoT sensors (MQTT) → AWS IoT Core | Rapid frontend web/mobile hosting → AWS Amplify',
      id: 'Kelola sensor IoT (MQTT) → AWS IoT Core | Bangun & host web/mobile cepat → AWS Amplify'
    }
  },

  // ===================== DOMAIN 4: Billing, Pricing, and Support (14 questions) =====================
  {
    id: 'clf-d4-01',
    domain: 4,
    task: '4.1',
    q: {
      en: 'A bioinformatics lab runs stateless, fault-tolerant genomic batch jobs that can be paused and resumed at any time. The lab wants the maximum possible discount—up to 90% off On-Demand prices—on Amazon EC2. Which purchasing option should they choose?',
      id: 'Sebuah lab bioinformatika menjalankan pekerjaan batch genomik yang stateless, tahan gangguan (fault-tolerant), dan bisa dijeda lalu dilanjutkan kapan saja. Lab ingin diskon maksimal—hingga 90% lebih murah dari On-Demand—di Amazon EC2. Opsi pembelian mana yang harus dipilih?'
    },
    options: [
      { en: 'Dedicated Hosts', id: 'Dedicated Hosts' },
      { en: 'On-Demand Capacity Reservations', id: 'On-Demand Capacity Reservations' },
      { en: 'Spot Instances', id: 'Spot Instances' },
      { en: 'Standard Reserved Instances', id: 'Standard Reserved Instances' }
    ],
    answer: 2,
    why: {
      en: 'Amazon EC2 Spot Instances let you take advantage of unused EC2 capacity at up to 90% off On-Demand prices. Because AWS can reclaim them with a 2-minute interruption notice, they are ideal for stateless, fault-tolerant, flexible batch workloads.',
      id: 'Amazon EC2 Spot Instances memanfaatkan kapasitas EC2 menganggur dengan diskon hingga 90% dari harga On-Demand. Karena bisa diinterupsi AWS (notifikasi 2 menit), opsi ini sangat ideal untuk beban batch yang stateless dan fault-tolerant.'
    },
    wrong: [
      { en: 'Dedicated Hosts are physical single-tenant servers meant for BYOL compliance and cost significantly more than Spot Instances.', id: 'Dedicated Hosts adalah server fisik single-tenant untuk lisensi BYOL dan jauh lebih mahal daripada Spot Instances.' },
      { en: 'On-Demand Capacity Reservations reserve capacity at full On-Demand rates rather than giving a 90% discount.', id: 'On-Demand Capacity Reservations mencadangkan kapasitas dengan tarif penuh On-Demand, bukan diskon 90%.' },
      { en: '', id: '' },
      { en: 'Standard Reserved Instances require a 1- or 3-year commitment and offer up to 72% off rather than 90% off for interruptible batch workloads.', id: 'Standard Reserved Instances butuh komitmen 1–3 tahun dengan diskon hingga 72%, bukan 90% untuk beban fleksibel yang tahan interupsi.' }
    ],
    keywords: [
      ['stateless, fault-tolerant genomic batch jobs', 'batch stateless & tahan gangguan', 'Cocok untuk Spot Instances'],
      ['up to 90% off On-Demand', 'hemat hingga 90% dari On-Demand', 'Angka diskon khas EC2 Spot Instances']
    ],
    tip: {
      en: 'Stateless + fault-tolerant + interruptible + up to 90% off → Spot Instances',
      id: 'Stateless + fault-tolerant + bisa diinterupsi + hemat s.d. 90% → Spot Instances'
    }
  },
  {
    id: 'clf-d4-02',
    domain: 4,
    task: '4.1',
    q: {
      en: 'A growing SaaS company has steady baseline compute usage for the next 3 years, but plans to modernize from Amazon EC2 to AWS Fargate and AWS Lambda and may switch AWS Regions during that period. Which purchasing option provides steep discounts while maintaining full flexibility across EC2 families, Regions, Fargate, and Lambda?',
      id: 'Sebuah perusahaan SaaS yang berkembang memiliki pemakaian compute dasar yang stabil selama 3 tahun ke depan, tetapi berencana beralih dari Amazon EC2 ke AWS Fargate dan AWS Lambda serta mungkin pindah Region selama periode itu. Opsi pembelian mana yang memberi diskon besar sekaligus tetap fleksibel lintas keluarga EC2, Region, Fargate, dan Lambda?'
    },
    options: [
      { en: 'Zonal Reserved Instances', id: 'Zonal Reserved Instances' },
      { en: 'EC2 Instance Savings Plans', id: 'EC2 Instance Savings Plans' },
      { en: 'Dedicated Instances', id: 'Dedicated Instances' },
      { en: 'Compute Savings Plans', id: 'Compute Savings Plans' }
    ],
    answer: 3,
    why: {
      en: 'Compute Savings Plans offer up to 66% savings in exchange for a 1- or 3-year hourly spend commitment and automatically apply across any EC2 instance family, size, OS, tenancy, or Region—as well as AWS Fargate and AWS Lambda.',
      id: 'Compute Savings Plans memberi diskon besar untuk komitmen belanja 1 atau 3 tahun dan otomatis berlaku fleksibel lintas keluarga/ukuran/OS EC2, lintas Region, serta mencakup AWS Fargate dan AWS Lambda.'
    },
    wrong: [
      { en: 'Zonal Reserved Instances lock capacity to a specific Availability Zone and EC2 configuration, and do not cover Fargate or Lambda.', id: 'Zonal Reserved Instances terikat pada satu AZ dan konfigurasi EC2 tertentu serta tidak mencakup Fargate atau Lambda.' },
      { en: 'EC2 Instance Savings Plans lock you into a specific EC2 instance family in one Region and do not apply to AWS Fargate or Lambda.', id: 'EC2 Instance Savings Plans terikat pada satu keluarga EC2 di satu Region dan tidak berlaku untuk Fargate atau Lambda.' },
      { en: 'Dedicated Instances isolate EC2 on single-tenant hardware without providing cross-service Savings Plan discounts.', id: 'Dedicated Instances mengisolasi EC2 di hardware single-tenant, bukan rencana diskon lintas layanan.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['steady baseline compute usage for the next 3 years', 'pemakaian stabil 3 tahun', 'Cocok untuk komitmen 1–3 tahun (Savings Plans / RI)'],
      ['EC2 to AWS Fargate and AWS Lambda', 'lintas EC2, Fargate, dan Lambda', 'Hanya Compute Savings Plans yang mencakup ketiganya'],
      ['switch AWS Regions', 'pindah AWS Region', 'Fleksibilitas lintas Region khas Compute Savings Plans']
    ],
    tip: {
      en: 'Flexible across EC2 families, Regions, Fargate AND Lambda → Compute Savings Plans',
      id: 'Fleksibel lintas keluarga EC2, Region, Fargate DAN Lambda → Compute Savings Plans'
    }
  },
  {
    id: 'clf-d4-03',
    domain: 4,
    task: '4.1',
    q: {
      en: 'A company purchases a 3-year Amazon EC2 Reserved Instance in its management account, but expects it may need to exchange the instance family and operating system midway through the term. Which RI type allows this exchange, and what happens to unused RI hours when the company uses AWS Organizations consolidated billing?',
      id: 'Sebuah perusahaan membeli Amazon EC2 Reserved Instance 3 tahun di akun manajemennya, tetapi memperkirakan mungkin perlu menukar keluarga instance dan sistem operasinya di tengah masa kontrak. Jenis RI mana yang mengizinkan penukaran ini, dan apa yang terjadi pada jam RI yang tidak terpakai saat memakai consolidated billing AWS Organizations?'
    },
    options: [
      { en: 'Convertible RI; unused RI discounts can automatically be shared with matching instances in other member accounts in the organization', id: 'Convertible RI; diskon RI yang tidak terpakai otomatis dapat dibagikan ke instance yang cocok di akun anggota lain dalam organisasi' },
      { en: 'Standard RI; unused RI hours are refunded as cash at the end of each month', id: 'Standard RI; jam RI yang tidak terpakai dikembalikan dalam bentuk uang tunai setiap akhir bulan' },
      { en: 'Convertible RI; RI discounts can never cross account boundaries in AWS Organizations', id: 'Convertible RI; diskon RI tidak pernah bisa lintas batas akun di AWS Organizations' },
      { en: 'Spot RI; unused hours roll over indefinitely after the 3-year term ends', id: 'Spot RI; jam tidak terpakai diakumulasikan selamanya setelah masa 3 tahun berakhir' }
    ],
    answer: 0,
    why: {
      en: 'Convertible Reserved Instances allow exchanging for another Convertible RI of equal or greater value with a different instance family, OS, or tenancy. In AWS Organizations consolidated billing (with RI sharing enabled by default), unused RI discounts apply automatically to matching usage in other member accounts.',
      id: 'Convertible RI memungkinkan penukaran ke keluarga instance, OS, atau tenancy lain selama masa kontrak. Di AWS Organizations consolidated billing, diskon RI yang tersisa otomatis dibagikan ke pemakaian yang cocok di akun anggota lain.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'Standard RIs do not allow changing instance family or OS, and unused RI hours are never refunded as cash.', id: 'Standard RI tidak bisa tukar keluarga instance/OS, dan jam RI yang tidak terpakai tidak pernah dikembalikan tunai.' },
      { en: 'RI sharing across accounts in AWS Organizations is enabled by default for consolidated billing.', id: 'Pembagian diskon RI lintas akun di AWS Organizations justru aktif secara default.' },
      { en: 'There is no "Spot RI" product, and unused RI hours do not roll over beyond the hour.', id: 'Tidak ada produk "Spot RI", dan jam RI yang tidak terpakai tidak diakumulasi.' }
    ],
    keywords: [
      ['exchange the instance family and operating system', 'menukar keluarga instance & OS', 'Kemampuan khusus Convertible RI'],
      ['AWS Organizations consolidated billing', 'consolidated billing Organizations', 'Mendukung pembagian diskon RI lintas akun']
    ],
    tip: {
      en: 'Exchange instance family/OS = Convertible RI | Consolidated billing automatically shares RI discounts across accounts',
      id: 'Tukar keluarga/OS = Convertible RI | Consolidated billing otomatis bagi diskon RI antar akun'
    }
  },
  {
    id: 'clf-d4-04',
    domain: 4,
    task: '4.1',
    q: {
      en: 'Which statement accurately describes AWS data transfer pricing?',
      id: 'Pernyataan mana yang secara akurat menggambarkan aturan biaya data transfer di AWS?'
    },
    options: [
      { en: 'Data transfer IN from the internet is billed at the highest rate, while outbound data transfer to the internet is always free', id: 'Data transfer MASUK dari internet bertarif tertinggi, sedangkan keluar ke internet selalu gratis' },
      { en: 'Data transfer IN from the internet and within the same AZ via private IP are generally free, while outbound to the internet, inter-Region, and cross-AZ transfers are often charged depending on the service and path', id: 'Data transfer MASUK dari internet dan di dalam AZ yang sama via private IP umumnya gratis, sedangkan keluar ke internet, antar-Region, dan antar-AZ sering berbayar bergantung layanan dan jalurnya' },
      { en: 'All data transfer across Regions and Availability Zones is always free of charge', id: 'Semua transfer data antar-Region dan antar-AZ selalu gratis' },
      { en: 'AWS charges a flat monthly data transfer fee regardless of volume or destination', id: 'AWS mengenakan biaya transfer data bulanan tetap tanpa memandang volume atau tujuan' }
    ],
    answer: 1,
    why: {
      en: 'In AWS, inbound data transfer from the internet and same-AZ transfers over private IPs are generally free. Outbound data transfer to the internet, inter-Region transfer, and cross-AZ transfer are often charged depending on the service and path (for example, eligible services include a monthly internet egress allowance, and inter-AZ replication inside Amazon RDS Multi-AZ is free).',
      id: 'Di AWS, data transfer masuk (inbound) dari internet dan di dalam AZ yang sama lewat private IP umumnya gratis. Data keluar ke internet (outbound), antar-Region, dan antar-AZ sering berbayar bergantung layanan dan jalurnya (misalnya ada kuota gratis egress bulanan untuk layanan tertentu, dan replikasi antar-AZ di RDS Multi-AZ gratis).'
    },
    wrong: [
      { en: 'This is reversed: inbound from the internet is generally free, whereas outbound data transfer to the internet is often charged beyond free allowances.', id: 'Ini terbalik: masuk dari internet umumnya gratis, sedangkan keluar ke internet sering berbayar di luar kuota gratis.' },
      { en: '', id: '' },
      { en: 'Inter-Region and cross-AZ transfers are often charged per GB depending on the service and path (not always free).', id: 'Transfer antar-Region maupun antar-AZ sering dikenakan biaya per GB bergantung layanan dan jalurnya (tidak selalu gratis).' },
      { en: 'AWS data transfer pricing is metered per GB based on service, direction, and destination, not a single flat monthly fee.', id: 'Biaya data transfer AWS dihitung per GB sesuai layanan, arah, dan tujuan, bukan tarif flat bulanan.' }
    ],
    keywords: [
      ['AWS data transfer pricing', 'biaya data transfer AWS', 'Inbound & same-AZ private IP umumnya gratis; outbound/cross-AZ/inter-Region sering berbayar, cek layanan & jalur'],
      ['accurately describes', 'menggambarkan secara akurat', 'Perhatikan pengecualian seperti kuota egress & replikasi RDS Multi-AZ']
    ],
    tip: {
      en: 'Inbound internet & same-AZ private IP: generally free | Outbound, cross-AZ, inter-Region: often charged, check service & path',
      id: 'Inbound internet & same-AZ private IP: umumnya gratis | Outbound, cross-AZ, inter-Region: sering berbayar, cek layanan & jalur'
    }
  },
  {
    id: 'clf-d4-05',
    domain: 4,
    task: '4.1',
    q: {
      en: 'A company must guarantee that 10 specific EC2 instances are immediately available in us-east-1a for a critical 3-week regulatory reporting event, without committing to a 1-year or 3-year Reserved Instance term. Which EC2 purchasing option meets this need?',
      id: 'Sebuah perusahaan harus menjamin 10 instance EC2 tertentu langsung tersedia di us-east-1a untuk acara pelaporan regulasi penting selama 3 minggu, tanpa mengikat kontrak Reserved Instance 1 atau 3 tahun. Opsi pembelian EC2 mana yang memenuhi kebutuhan ini?'
    },
    options: [
      { en: 'Spot Instances', id: 'Spot Instances' },
      { en: 'Regional Reserved Instances', id: 'Regional Reserved Instances' },
      { en: 'On-Demand Capacity Reservations', id: 'On-Demand Capacity Reservations' },
      { en: 'AWS Free Tier (new-customer Free plan)', id: 'AWS Free Tier (paket Free pelanggan baru)' }
    ],
    answer: 2,
    why: {
      en: 'On-Demand Capacity Reservations let you reserve EC2 compute capacity in a specific Availability Zone for any duration (such as 3 weeks) and cancel anytime with no 1- or 3-year commitment.',
      id: 'On-Demand Capacity Reservations memungkinkan kamu memesan kapasitas EC2 di Availability Zone tertentu untuk durasi berapa pun (mis. 3 minggu) tanpa komitmen 1 atau 3 tahun.'
    },
    wrong: [
      { en: 'Spot Instances offer no capacity guarantee and can be reclaimed by AWS whenever capacity is needed.', id: 'Spot Instances tidak menjamin ketersediaan kapasitas dan bisa dihentikan AWS sewaktu-waktu.' },
      { en: 'Regional Reserved Instances require a 1- or 3-year term and do not provide a capacity reservation in a specific AZ.', id: 'Regional Reserved Instances butuh kontrak 1–3 tahun dan tidak mencadangkan kapasitas di satu AZ spesifik.' },
      { en: '', id: '' },
      { en: 'The current new-customer AWS Free plan runs for up to 6 months or until credits (up to USD 200, including conditional credits) are exhausted, and it never reserves dedicated AZ capacity.', id: 'Paket AWS Free Tier pelanggan baru berlaku hingga 6 bulan atau sampai kredit (s.d. USD 200 termasuk kredit bersyarat) habis, dan tidak pernah mencadangkan kapasitas AZ.' }
    ],
    keywords: [
      ['guarantee that 10 specific EC2 instances are immediately available in us-east-1a', 'jamin kapasitas di AZ spesifik', 'Butuh reservasi kapasitas AZ'],
      ['3-week', 'jangka pendek 3 minggu', 'Tanpa komitmen 1–3 tahun → On-Demand Capacity Reservations']
    ],
    tip: {
      en: 'Guarantee EC2 capacity in a specific AZ for short/any duration (no 1-3 yr term) → On-Demand Capacity Reservations',
      id: 'Jamin kapasitas EC2 di AZ tertentu untuk durasi bebas tanpa kontrak 1–3 thn → On-Demand Capacity Reservations'
    }
  },
  {
    id: 'clf-d4-06',
    domain: 4,
    task: '4.2',
    q: {
      en: 'Before migrating a three-tier web application to AWS, a solutions architect needs to build an itemized monthly cost estimate for EC2, RDS, S3, and data transfer to present to the CFO—without even opening an AWS account yet. Which tool should the architect use?',
      id: 'Sebelum memigrasikan aplikasi web three-tier ke AWS, seorang solutions architect perlu menyusun estimasi biaya bulanan rinci untuk EC2, RDS, S3, dan data transfer untuk dipresentasikan ke CFO—bahkan sebelum membuka akun AWS. Alat mana yang harus dipakai?'
    },
    options: [
      { en: 'AWS Cost Explorer', id: 'AWS Cost Explorer' },
      { en: 'AWS Budgets', id: 'AWS Budgets' },
      { en: 'AWS Cost and Usage Report (CUR)', id: 'AWS Cost and Usage Report (CUR)' },
      { en: 'AWS Pricing Calculator', id: 'AWS Pricing Calculator' }
    ],
    answer: 3,
    why: {
      en: 'AWS Pricing Calculator is a free public web tool used to model architectures and estimate monthly AWS costs BEFORE deploying workloads, with no AWS account required.',
      id: 'AWS Pricing Calculator adalah alat web publik gratis untuk memodelkan arsitektur dan menghitung estimasi biaya bulanan AWS SEBELUM deploy, bahkan tanpa perlu memiliki akun AWS.'
    },
    wrong: [
      { en: 'AWS Cost Explorer analyzes historical and forecasted spending inside an existing active AWS account, not pre-deployment architecture estimates.', id: 'AWS Cost Explorer menganalisis pengeluaran historis di akun AWS yang sudah berjalan, bukan estimasi sebelum deploy.' },
      { en: 'AWS Budgets sets spending thresholds and alerts on live account costs rather than estimating a brand-new architecture pre-account.', id: 'AWS Budgets memasang batas anggaran dan peringatan pada akun aktif, bukan estimasi arsitektur sebelum punya akun.' },
      { en: 'AWS CUR exports granular billing line items from actual past AWS usage, not pre-migration estimates.', id: 'AWS CUR mengekspor rincian tagihan dari pemakaian aktual yang sudah terjadi, bukan estimasi awal.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['Before migrating', 'sebelum migrasi / deploy', 'Estimasi biaya awal → AWS Pricing Calculator'],
      ['monthly cost estimate', 'estimasi biaya bulanan', 'Fungsi inti AWS Pricing Calculator']
    ],
    tip: {
      en: 'Estimate monthly AWS costs BEFORE deploying → AWS Pricing Calculator',
      id: 'Hitung estimasi biaya bulanan SEBELUM deploy → AWS Pricing Calculator'
    }
  },
  {
    id: 'clf-d4-07',
    domain: 4,
    task: '4.2',
    q: {
      en: 'A finance manager wants to receive an automatic email notification whenever monthly AWS spending is forecasted to exceed $5,000, while an engineering manager wants to inspect visual charts of the last 12 months of spending broken down by service. Which two tools satisfy these requirements?',
      id: 'Seorang manajer keuangan ingin menerima notifikasi email otomatis setiap kali pengeluaran AWS bulanan diproyeksikan melewati $5.000, sementara manajer engineering ingin melihat grafik visual pengeluaran 12 bulan terakhir per layanan. Dua alat mana yang memenuhi kedua kebutuhan ini?'
    },
    options: [
      { en: 'AWS Budgets and AWS Cost Explorer', id: 'AWS Budgets dan AWS Cost Explorer' },
      { en: 'AWS Pricing Calculator and AWS Artifact', id: 'AWS Pricing Calculator dan AWS Artifact' },
      { en: 'AWS Trusted Advisor and Service Quotas', id: 'AWS Trusted Advisor dan Service Quotas' },
      { en: 'AWS License Manager and AWS Health Dashboard', id: 'AWS License Manager dan AWS Health Dashboard' }
    ],
    answer: 0,
    why: {
      en: 'AWS Budgets sends automated email/SNS alerts when actual or forecasted costs cross custom thresholds (like $5,000), while AWS Cost Explorer provides interactive graphs of historical spending (default up to 13 months, optional monthly history up to 38 months) and forecasts up to 18 months by service.',
      id: 'AWS Budgets mengirim notifikasi otomatis saat biaya aktual atau proyeksi melewati batas ($5.000), sedangkan AWS Cost Explorer menampilkan grafik tren pengeluaran historis (bawaan hingga 13 bulan, opsional bulanan hingga 38 bulan) dan proyeksi hingga 18 bulan per layanan.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'Pricing Calculator estimates costs pre-deployment and Artifact provides compliance documents—neither tracks live spend or sends budget alerts.', id: 'Pricing Calculator untuk estimasi sebelum deploy dan Artifact untuk laporan kepatuhan, bukan alert anggaran atau grafik historis.' },
      { en: 'Trusted Advisor checks best practices and Service Quotas manages service limits rather than custom budget alerts and 12-month spend charts.', id: 'Trusted Advisor memeriksa best practice dan Service Quotas mengatur batas layanan, bukan alert anggaran dan grafik belanja 12 bulan.' },
      { en: 'License Manager tracks software licenses and Health Dashboard shows service outages, not budget alerts or spend graphs.', id: 'License Manager melacak lisensi software dan Health Dashboard menampilkan status layanan, bukan grafik tagihan.' }
    ],
    keywords: [
      ['automatic email notification whenever monthly AWS spending is forecasted to exceed', 'notifikasi otomatis saat proyeksi biaya lewat batas', 'Alert batas anggaran → AWS Budgets'],
      ['visual charts of the last 12 months of spending', 'grafik visual pengeluaran 12 bulan terakhir', 'Visualisasi tren biaya → AWS Cost Explorer']
    ],
    tip: {
      en: 'Threshold alerts (actual/forecast) = AWS Budgets | Visual historical trends & forecast = AWS Cost Explorer',
      id: 'Peringatan batas anggaran = AWS Budgets | Grafik tren historis & proyeksi = AWS Cost Explorer'
    }
  },
  {
    id: 'clf-d4-08',
    domain: 4,
    task: '4.2',
    q: {
      en: 'A FinOps team needs the most comprehensive, granular line-item billing dataset delivered to Amazon S3 for SQL analysis in Amazon Athena, broken down by custom Department and Project labels. Which billing report and tagging step are required?',
      id: 'Sebuah tim FinOps membutuhkan dataset tagihan per baris item yang paling rinci dan lengkap dikirim ke Amazon S3 untuk dianalisis dengan SQL di Amazon Athena, dipisah berdasarkan label custom Department dan Project. Laporan tagihan dan langkah tagging apa yang diperlukan?'
    },
    options: [
      { en: 'AWS Pricing Calculator export and IAM groups', id: 'Ekspor AWS Pricing Calculator dan IAM group' },
      { en: 'AWS Cost and Usage Report (CUR) and activating user-defined cost allocation tags in the Billing console', id: 'AWS Cost and Usage Report (CUR) dan mengaktifkan user-defined cost allocation tags di Billing console' },
      { en: 'AWS CloudTrail logs and AWS Config rules', id: 'Log AWS CloudTrail dan aturan AWS Config' },
      { en: 'AWS Trusted Advisor report and Amazon CloudWatch alarms', id: 'Laporan AWS Trusted Advisor dan alarm Amazon CloudWatch' }
    ],
    answer: 1,
    why: {
      en: 'The AWS Cost and Usage Report (CUR) is the most granular billing dataset available (delivered to S3 in CSV/Parquet for Athena or AWS Quick Sight / formerly QuickSight). To split costs by custom Department/Project labels, apply user-defined tags to resources AND activate them as Cost Allocation Tags in the Billing console.',
      id: 'AWS Cost and Usage Report (CUR) adalah laporan tagihan paling rinci per baris item (dikirim ke S3 untuk Athena atau AWS Quick Sight / dulu QuickSight). Agar label custom Department/Project muncul di laporan, user-defined cost allocation tags wajib diaktifkan dulu di Billing console.'
    },
    wrong: [
      { en: 'Pricing Calculator only estimates hypothetical future costs, and IAM groups manage user permissions rather than resource billing tags.', id: 'Pricing Calculator hanya estimasi sebelum deploy, dan IAM group mengatur izin user, bukan tag tagihan.' },
      { en: '', id: '' },
      { en: 'CloudTrail and Config track API calls and resource configuration compliance rather than granular line-item billing datasets.', id: 'CloudTrail dan Config melacak panggilan API dan konfigurasi, bukan dataset tagihan rinci.' },
      { en: 'Trusted Advisor and CloudWatch do not generate granular line-item S3 billing reports broken down by cost allocation tags.', id: 'Trusted Advisor dan CloudWatch tidak menghasilkan file laporan tagihan rinci di S3.' }
    ],
    keywords: [
      ['most comprehensive, granular line-item billing dataset', 'dataset tagihan per baris paling rinci', 'Definisi AWS Cost and Usage Report (CUR)'],
      ['Department and Project labels', 'label custom Department & Project', 'User-defined cost allocation tags (wajib diaktifkan di Billing console)']
    ],
    tip: {
      en: 'Most granular billing file to S3 → CUR | Track cost by team/project → Activate user-defined Cost Allocation Tags',
      id: 'Laporan tagihan paling rinci ke S3 → CUR | Pisah biaya per tim → Aktifkan Cost Allocation Tags'
    }
  },
  {
    id: 'clf-d4-09',
    domain: 4,
    task: '4.2',
    q: {
      en: 'A holding company owns six subsidiaries, each running its own separate AWS account. By uniting all six accounts under AWS Organizations with Consolidated Billing, what financial advantages does the holding company gain?',
      id: 'Sebuah perusahaan induk memiliki enam anak perusahaan yang masing-masing menjalankan akun AWS terpisah. Dengan menggabungkan keenam akun di bawah AWS Organizations menggunakan Consolidated Billing, keuntungan finansial apa yang didapat perusahaan induk?'
    },
    options: [
      { en: 'All Amazon EC2 usage across the six accounts becomes completely free under AWS Free Tier', id: 'Seluruh pemakaian Amazon EC2 di keenam akun menjadi gratis sepenuhnya di bawah AWS Free Tier' },
      { en: 'AWS automatically deletes unused S3 objects across all member accounts every night', id: 'AWS otomatis menghapus objek S3 yang tidak terpakai di semua akun anggota tiap malam' },
      { en: 'One combined bill, aggregated usage across all accounts to qualify for volume pricing discounts faster, and RI/Savings Plans sharing', id: 'Satu tagihan gabungan, penggabungan pemakaian lintas akun agar lebih cepat mendapat diskon volume, serta pembagian diskon RI/Savings Plans' },
      { en: 'Each subsidiary receives a free dedicated Technical Account Manager (TAM)', id: 'Setiap anak perusahaan otomatis mendapat Technical Account Manager (TAM) gratis' }
    ],
    answer: 2,
    why: {
      en: 'AWS Organizations Consolidated Billing combines payment into one payer account, pools usage across all member accounts to reach tiered volume discounts (such as S3 and data transfer tiers) sooner, and shares Reserved Instance and Savings Plans discounts across accounts.',
      id: 'Consolidated Billing di AWS Organizations menggabungkan pembayaran ke satu akun pembayar, menyatukan total pemakaian lintas akun agar lebih cepat mencapai diskon volume, serta membagikan diskon RI dan Savings Plans antar akun.'
    },
    wrong: [
      { en: 'Free Tier applies per organization rather than making all EC2 usage free across six subsidiaries.', id: 'Free Tier justru dihitung bersama per organisasi, bukan membuat semua EC2 gratis.' },
      { en: 'Consolidated billing never deletes customer S3 data; lifecycle deletion is configured explicitly by customers.', id: 'Consolidated billing tidak pernah menghapus data S3 pelanggan.' },
      { en: '', id: '' },
      { en: 'A Technical Account Manager (TAM) is part of AWS Enterprise Support, not an automatic free perk of AWS Organizations.', id: 'TAM adalah fitur AWS Enterprise Support, bukan bonus gratis dari AWS Organizations.' }
    ],
    keywords: [
      ['six subsidiaries, each running its own separate AWS account', 'banyak akun AWS terpisah', 'Gunakan AWS Organizations Consolidated Billing'],
      ['Consolidated Billing', 'tagihan gabungan', 'Satu tagihan + volume discounts + RI/Savings Plans sharing']
    ],
    tip: {
      en: 'AWS Organizations Consolidated Billing = 1 bill + pooled volume discounts + RI/SP sharing',
      id: 'Consolidated Billing = 1 tagihan + gabung volume discount + bagi diskon RI/Savings Plans'
    }
  },
  {
    id: 'clf-d4-10',
    domain: 4,
    task: '4.3',
    q: {
      en: 'A global airline runs mission-critical booking systems on AWS and requires a designated Technical Account Manager (TAM), proactive architecture guidance, and an initial human response target under 15 minutes for business-critical system-down cases. Which AWS Support plan is the minimum tier that fits?',
      id: 'Sebuah maskapai global menjalankan sistem pemesanan mission-critical di AWS dan membutuhkan Technical Account Manager (TAM) khusus, panduan arsitektur proaktif, serta target respons manusia awal di bawah 15 menit untuk kasus sistem bisnis-kritis yang down. Paket AWS Support minimum mana yang cocok?'
    },
    options: [
      { en: 'Basic Support', id: 'Basic Support' },
      { en: 'AWS Business Support+', id: 'AWS Business Support+' },
      { en: 'AWS re:Post Community', id: 'AWS re:Post Community' },
      { en: 'AWS Enterprise Support', id: 'AWS Enterprise Support' }
    ],
    answer: 3,
    why: {
      en: 'AWS Enterprise Support is the minimum tier with a designated Technical Account Manager (TAM) and an initial human response target under 15 minutes for business/mission-critical system down (compared with <30 min for Business Support+ and <5 min for Unified Operations). Note: AWS Countdown Premium has separate terms; legacy Developer, old Business, and Enterprise On-Ramp end 1 Jan 2027 in commercial Regions.',
      id: 'AWS Enterprise Support adalah tingkat minimum yang menyertakan designated Technical Account Manager (TAM) dan target respons manusia awal di bawah 15 menit untuk sistem bisnis-kritis down (dibanding <30 menit di Business Support+ dan <5 menit di Unified Operations). Catatan: Countdown Premium memiliki ketentuan terpisah; paket lama Developer, Business lama, dan Enterprise On-Ramp berakhir 1 Jan 2027 di Region komersial.'
    },
    wrong: [
      { en: 'Basic Support is free and covers only account/billing inquiries, documentation, and core Trusted Advisor checks—no TAM or technical support cases.', id: 'Basic Support gratis hanya mencakup dukungan akun/tagihan dan dokumentasi, tanpa TAM atau tiket teknis.' },
      { en: 'AWS Business Support+ provides 24/7 technical support (<30 min critical target) and Health API access, but does not include a designated TAM or <15 min critical response.', id: 'AWS Business Support+ memberi dukungan teknis 24/7 (target kritis <30 menit) dan Health API, tetapi tidak menyertakan TAM khusus atau respons <15 menit.' },
      { en: 'AWS re:Post is a free community Q&A forum, not a mission-critical support plan with a TAM.', id: 'AWS re:Post adalah forum tanya-jawab komunitas gratis, bukan paket support dengan TAM.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['designated Technical Account Manager (TAM)', 'TAM khusus', 'Petunjuk utama AWS Enterprise Support'],
      ['under 15 minutes for business-critical system-down', 'target respons kritis <15 menit', 'Target kritis: Business+ <30m | Enterprise <15m | Unified Ops <5m']
    ],
    tip: {
      en: 'Designated TAM + <15-min critical system-down target → AWS Enterprise Support (Business+ <30m; Unified Ops <5m)',
      id: 'Designated TAM + target kritis <15 menit → AWS Enterprise Support (Business+ <30m; Unified Ops <5m)'
    }
  },
  {
    id: 'clf-d4-11',
    domain: 4,
    task: '4.3',
    q: {
      en: 'A growing company runs production workloads on AWS and wants 24/7 technical support via phone, chat, and email, full access to all AWS Trusted Advisor checks, and programmatic access to the AWS Health API—without paying for Enterprise-tier services like a TAM. Which current AWS Support option is MOST cost-effective?',
      id: 'Sebuah perusahaan yang sedang berkembang menjalankan beban kerja produksi di AWS dan membutuhkan dukungan teknis 24/7 lewat telepon, chat, dan email, akses penuh ke seluruh pemeriksaan AWS Trusted Advisor, serta akses terprogram ke AWS Health API—tanpa membayar layanan kelas Enterprise seperti TAM. Opsi AWS Support saat ini mana yang PALING hemat biaya?'
    },
    options: [
      { en: 'AWS Business Support+', id: 'AWS Business Support+' },
      { en: 'Basic Support', id: 'Basic Support' },
      { en: 'AWS Enterprise Support', id: 'AWS Enterprise Support' },
      { en: 'AWS Unified Operations', id: 'AWS Unified Operations' }
    ],
    answer: 0,
    why: {
      en: 'In the current CLF-C02 support lineup (Basic Support, AWS Business Support+, AWS Enterprise Support, AWS Unified Operations), AWS Business Support+ is the most cost-effective tier that adds 24/7 technical support (under-30-minute critical system-down target, distinct from production down), full Trusted Advisor checks, and the AWS Health API. Legacy Developer, old Business, and Enterprise On-Ramp plans end 1 Jan 2027 in commercial Regions (with a GovCloud US exception).',
      id: 'Dalam jajaran paket dukungan CLF-C02 terbaru (Basic Support, AWS Business Support+, AWS Enterprise Support, AWS Unified Operations), AWS Business Support+ adalah tingkat paling hemat yang menambah dukungan teknis 24/7 (target kritis <30 menit, dibedakan dari production down), cek penuh Trusted Advisor, dan AWS Health API. Paket lama Developer, Business lama, dan Enterprise On-Ramp berakhir 1 Jan 2027 di Region komersial (pengecualian GovCloud US).'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'Basic Support is free but does not provide 24/7 technical support cases, full Trusted Advisor checks, or AWS Health API access.', id: 'Basic Support gratis tetapi tidak menyediakan tiket dukungan teknis 24/7, cek penuh Trusted Advisor, maupun AWS Health API.' },
      { en: 'AWS Enterprise Support includes those features plus a TAM, making it more expensive than necessary here.', id: 'AWS Enterprise Support mencakup fitur tersebut plus TAM sehingga lebih mahal dari yang dibutuhkan.' },
      { en: 'AWS Unified Operations is the highest operational support tier above Enterprise Support, far exceeding the cost-effective production requirement.', id: 'AWS Unified Operations adalah tingkat dukungan operasional tertinggi di atas Enterprise, jauh lebih mahal dari kebutuhan.' }
    ],
    keywords: [
      ['24/7 technical support', 'dukungan teknis 24/7', 'Mulai tersedia di AWS Business Support+'],
      ['full access to all AWS Trusted Advisor checks', 'cek penuh Trusted Advisor', 'Termasuk di AWS Business Support+'],
      ['AWS Health API', 'akses API AWS Health', 'Tersedia di AWS Business Support+ ke atas']
    ],
    tip: {
      en: 'Current support tiers: Basic (free) < Business Support+ (24/7 tech, full TA, Health API) < Enterprise (TAM) < Unified Operations',
      id: 'Urutan paket Support: Basic (gratis) < Business Support+ (24/7 teknis, TA penuh, Health API) < Enterprise (TAM) < Unified Operations'
    }
  },
  {
    id: 'clf-d4-12',
    domain: 4,
    task: '4.3',
    q: {
      en: 'An operations team wants personalized real-time alerts about scheduled EC2 hardware maintenance and AWS service disruptions that specifically affect their own running resources, integrated automatically with their internal incident management system. Which AWS service and API should they use?',
      id: 'Sebuah tim operasi ingin peringatan real-time yang dipersonalisasi mengenai jadwal maintenance hardware EC2 dan gangguan layanan AWS yang khusus memengaruhi resource mereka sendiri, lalu terintegrasi otomatis ke sistem manajemen insiden internal. Layanan dan API AWS mana yang harus dipakai?'
    },
    options: [
      { en: 'AWS Cost Explorer API', id: 'AWS Cost Explorer API' },
      { en: 'AWS Health Dashboard and the AWS Health API', id: 'AWS Health Dashboard dan AWS Health API' },
      { en: 'AWS Artifact and AWS Audit Manager', id: 'AWS Artifact dan AWS Audit Manager' },
      { en: 'AWS Pricing Calculator and AWS Budgets', id: 'AWS Pricing Calculator dan AWS Budgets' }
    ],
    answer: 1,
    why: {
      en: 'AWS Health Dashboard gives a personalized view of AWS service health, outages, and scheduled maintenance events affecting your specific resources, and the AWS Health API allows programmatic integration into monitoring and ticketing tools.',
      id: 'AWS Health Dashboard menampilkan status layanan, gangguan, dan jadwal maintenance yang khusus memengaruhi resource akunmu, sementara AWS Health API memungkinkan integrasi otomatis ke sistem monitoring/insiden internal.'
    },
    wrong: [
      { en: 'AWS Cost Explorer API analyzes billing and usage costs rather than EC2 hardware maintenance or service outage events.', id: 'AWS Cost Explorer API untuk analisis biaya tagihan, bukan jadwal maintenance EC2 atau gangguan layanan.' },
      { en: '', id: '' },
      { en: 'AWS Artifact and Audit Manager focus on compliance reports and audit evidence, not operational service health alerts.', id: 'AWS Artifact dan Audit Manager berfokus pada laporan kepatuhan dan bukti audit, bukan notifikasi kesehatan layanan.' },
      { en: 'Pricing Calculator and Budgets manage cost estimation and spending alerts rather than AWS service health events.', id: 'Pricing Calculator dan Budgets untuk estimasi dan batas anggaran, bukan status gangguan layanan AWS.' }
    ],
    keywords: [
      ['personalized real-time alerts about scheduled EC2 hardware maintenance', 'notifikasi personal jadwal maintenance & gangguan', 'Fungsi AWS Health Dashboard'],
      ['integrated automatically with their internal incident management', 'integrasi otomatis sistem insiden', 'Akses terprogram → AWS Health API']
    ],
    tip: {
      en: 'Account-specific service outages & scheduled maintenance → AWS Health Dashboard & AWS Health API',
      id: 'Gangguan layanan & jadwal maintenance khusus akunmu → AWS Health Dashboard & Health API'
    }
  },
  {
    id: 'clf-d4-13',
    domain: 4,
    task: '4.3',
    q: {
      en: 'A security analyst discovers that an external IP address belonging to AWS is launching port scans and phishing attacks against their company website. Which AWS team should the analyst contact to report suspected abuse of AWS resources?',
      id: 'Seorang analis keamanan menemukan alamat IP eksternal milik AWS sedang melancarkan port scan dan serangan phishing ke situs web perusahaannya. Tim AWS mana yang harus dihubungi analis tersebut untuk melaporkan dugaan penyalahgunaan resource AWS?'
    },
    options: [
      { en: 'AWS Solutions Architects', id: 'AWS Solutions Architects' },
      { en: 'AWS Professional Services', id: 'AWS Professional Services' },
      { en: 'AWS Trust and Safety team', id: 'AWS Trust and Safety team' },
      { en: 'AWS Partner Network (APN)', id: 'AWS Partner Network (APN)' }
    ],
    answer: 2,
    why: {
      en: 'The AWS Trust and Safety team handles reports of suspected abuse originating from AWS resources, including spam, phishing, port scanning, malware distribution, and denial-of-service attacks.',
      id: 'AWS Trust and Safety team adalah tim resmi AWS yang menangani laporan dugaan penyalahgunaan (abuse) dari resource AWS, seperti spam, phishing, port scanning, malware, dan serangan DDoS.'
    },
    wrong: [
      { en: 'AWS Solutions Architects help customers design well-architected cloud solutions rather than investigating external abuse reports.', id: 'AWS Solutions Architects membantu merancang arsitektur cloud, bukan menangani laporan penyalahgunaan (abuse).' },
      { en: 'AWS Professional Services is a paid consulting organization for enterprise cloud transformation projects, not an abuse reporting desk.', id: 'AWS Professional Services adalah konsultan proyek transformasi cloud, bukan tim laporan penyalahgunaan.' },
      { en: '', id: '' },
      { en: 'The AWS Partner Network (APN) is the global partner community of ISVs and System Integrators, not the abuse response team.', id: 'AWS Partner Network (APN) adalah komunitas partner (ISV & SI), bukan tim penanganan laporan abuse.' }
    ],
    keywords: [
      ['launching port scans and phishing attacks', 'serangan port scan & phishing', 'Tindakan penyalahgunaan resource AWS'],
      ['report suspected abuse of AWS resources', 'lapor dugaan penyalahgunaan resource AWS', 'Hubungi AWS Trust and Safety team']
    ],
    tip: {
      en: 'Report abuse (phishing, spam, port scans, attacks) from AWS resources → AWS Trust and Safety team',
      id: 'Lapor penyalahgunaan (phishing, spam, port scan) dari IP AWS → AWS Trust and Safety team'
    }
  },
  {
    id: 'clf-d4-14',
    domain: 4,
    task: '4.3',
    q: {
      en: 'A company wants to purchase third-party software from Independent Software Vendors (ISVs) with centralized procurement governance, entitlement tracking, and consolidated cost management, while also engaging certified System Integrators (SIs) to help migrate workloads. Which AWS ecosystem resources support these needs?',
      id: 'Sebuah perusahaan ingin membeli software pihak ketiga dari Independent Software Vendors (ISVs) dengan tata kelola pengadaan terpusat, pelacakan hak pakai (entitlement), dan manajemen biaya terintegrasi, sekaligus menggandeng System Integrators (SIs) tersertifikasi untuk membantu migrasi. Sumber ekosistem AWS mana yang mendukung kebutuhan ini?'
    },
    options: [
      { en: 'AWS Artifact and AWS CloudTrail', id: 'AWS Artifact dan AWS CloudTrail' },
      { en: 'AWS Config and Amazon Inspector', id: 'AWS Config dan Amazon Inspector' },
      { en: 'AWS Snow Family and AWS Outposts', id: 'AWS Snow Family dan AWS Outposts' },
      { en: 'AWS Marketplace and the AWS Partner Network (APN)', id: 'AWS Marketplace dan AWS Partner Network (APN)' }
    ],
    answer: 3,
    why: {
      en: 'AWS Marketplace lets organizations procure ISV software with built-in cost management, governance, and entitlement controls, while the AWS Partner Network (APN) connects customers with certified ISVs and System Integrators (SIs) for migration and implementation.',
      id: 'AWS Marketplace memudahkan pembelian software ISV lengkap dengan cost management, governance, dan entitlement, sedangkan AWS Partner Network (APN) menghubungkan pelanggan dengan ISV dan System Integrators (SI) tersertifikasi untuk migrasi.'
    },
    wrong: [
      { en: 'AWS Artifact provides AWS compliance reports and CloudTrail logs API calls—neither is a third-party software catalog or partner network.', id: 'AWS Artifact berisi dokumen kepatuhan dan CloudTrail mencatat API, bukan katalog software atau jaringan partner.' },
      { en: 'AWS Config and Amazon Inspector audit configurations and scan CVEs rather than providing ISV procurement and SI consulting.', id: 'AWS Config dan Amazon Inspector untuk audit konfigurasi dan scan CVE, bukan pengadaan ISV dan konsultan SI.' },
      { en: 'Snow Family and Outposts are physical hardware services for data transfer and hybrid cloud, not partner ecosystems.', id: 'Snow Family dan Outposts adalah perangkat hardware fisik, bukan katalog software pihak ketiga atau jaringan partner.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['Independent Software Vendors (ISVs)', 'vendor software independen (ISV)', 'Bagian dari AWS Partner Network & AWS Marketplace'],
      ['governance, entitlement tracking, and consolidated cost management', 'governance, entitlement, & manajemen biaya', 'Fitur utama AWS Marketplace'],
      ['System Integrators (SIs)', 'partner konsultan/implementasi SI', 'Bagian dari AWS Partner Network (APN)']
    ],
    tip: {
      en: 'ISV software + cost/governance/entitlement = AWS Marketplace | ISVs & System Integrators = AWS Partner Network (APN)',
      id: 'Software ISV + cost/governance/entitlement = AWS Marketplace | ISV & System Integrator = APN'
    }
  },
  {
    id: 'cq-01',
    domain: 1,
    task: '1.1',
    source: 'https://docs.aws.amazon.com/whitepapers/latest/aws-overview/six-advantages-of-cloud-computing.html',
    q: {
      en: 'A product engineering team creates new test environments in minutes to run short experiments and discards them immediately afterward without waiting for hardware procurement. Which advantage of cloud computing does this illustrate BEST?',
      id: 'Sebuah tim produk membuat environment pengujian baru dalam hitungan menit untuk eksperimen singkat lalu langsung menghapusnya tanpa menunggu proses pengadaan hardware. Keunggulan cloud computing mana yang PALING tepat digambarkan?'
    },
    options: [
      { en: 'Increased speed and agility', id: 'Increased speed and agility (kecepatan dan kelincahan)' },
      { en: 'High availability', id: 'High availability (ketersediaan tinggi)' },
      { en: 'Fault tolerance', id: 'Fault tolerance (toleransi kegagalan)' },
      { en: 'Data sovereignty', id: 'Data sovereignty (kedaulatan data)' }
    ],
    answer: 0,
    why: {
      en: 'Agility (increased speed and agility) means teams can provision IT resources in minutes instead of waiting weeks for hardware procurement, making experimentation fast and low-cost.',
      id: 'Agility berarti tim bisa menyiapkan resource IT dalam hitungan menit tanpa menunggu berminggu-minggu untuk pengadaan hardware, sehingga eksperimen jauh lebih cepat dan murah.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'High availability keeps production workloads online with minimal downtime rather than speeding up experiment provisioning.', id: 'High availability fokus menjaga aplikasi tetap aktif dengan downtime minimal, bukan kecepatan mencoba eksperimen.' },
      { en: 'Fault tolerance keeps a system operating uninterrupted even when components fail, not spinning up disposable test environments.', id: 'Fault tolerance menjaga sistem tetap jalan saat komponen rusak, bukan soal cepat membuat dan membuang environment tes.' },
      { en: 'Data sovereignty governs where data is stored under local laws rather than provisioning speed.', id: 'Data sovereignty mengatur lokasi penyimpanan data sesuai hukum setempat, bukan kecepatan eksperimen.' }
    ],
    keywords: [
      ['creates new test environments in minutes', 'buat environment tes dalam hitungan menit', 'Cepat mencoba eksperimen = Agility'],
      ['without waiting for hardware procurement', 'tanpa menunggu pengadaan hardware', 'Keunggulan cloud: speed and agility']
    ],
    tip: {
      en: 'Provision and discard test environments in minutes without procurement wait -> Agility',
      id: 'Buat dan hapus environment tes dalam menit tanpa tunggu beli server -> Agility'
    }
  },
  {
    id: 'cq-02',
    domain: 1,
    task: '1.2',
    source: 'https://docs.aws.amazon.com/wellarchitected/latest/framework/ops-design-principles.html',
    q: {
      en: 'An operations team reduces deployment risk by shipping small, reversible changes regularly and updating its operational runbooks after every review. Which AWS Well-Architected Framework pillar aligns BEST with these practices?',
      id: 'Sebuah tim operasional menurunkan risiko deployment dengan merilis perubahan kecil yang mudah dibatalkan secara rutin serta memperbarui runbook operasional setelah tiap evaluasi. Pilar AWS Well-Architected Framework mana yang PALING sesuai?'
    },
    options: [
      { en: 'Sustainability', id: 'Sustainability' },
      { en: 'Operational Excellence', id: 'Operational Excellence' },
      { en: 'Cost Optimization', id: 'Cost Optimization' },
      { en: 'Performance Efficiency', id: 'Performance Efficiency' }
    ],
    answer: 1,
    why: {
      en: 'The Operational Excellence pillar includes making frequent, small, reversible changes and refining operations procedures (runbooks) frequently so teams learn and lower release risk.',
      id: 'Pilar Operational Excellence mencakup prinsip perubahan kecil yang rutin dan mudah dibatalkan (small, reversible changes) serta rutin menyempurnakan runbook operasional.'
    },
    wrong: [
      { en: 'Sustainability focuses on minimizing environmental impact and energy usage of cloud workloads.', id: 'Sustainability fokus mengurangi dampak lingkungan dan konsumsi energi workload cloud.' },
      { en: '', id: '' },
      { en: 'Cost Optimization focuses on avoiding unnecessary spend and matching capacity to business value.', id: 'Cost Optimization fokus menghindari pemborosan biaya, bukan cara aman merilis perubahan dan runbook.' },
      { en: 'Performance Efficiency focuses on selecting the right compute, storage, and database resources for speed.', id: 'Performance Efficiency fokus memilih resource yang tepat demi kinerja optimal.' }
    ],
    keywords: [
      ['small, reversible changes', 'perubahan kecil mudah dibatalkan', 'Prinsip utama Operational Excellence'],
      ['operational runbooks', 'runbook operasional', 'Menyempurnakan prosedur operasi = Operational Excellence']
    ],
    tip: {
      en: 'Frequent small reversible changes + continually refined runbooks -> Operational Excellence',
      id: 'Perubahan kecil mudah dibatalkan + perbaikan runbook rutin -> Operational Excellence'
    }
  },
  {
    id: 'cq-03',
    domain: 1,
    task: '1.3',
    source: 'https://docs.aws.amazon.com/whitepapers/latest/overview-aws-cloud-adoption-framework/foundational-capabilities.html',
    q: {
      en: 'During a cloud migration guided by the AWS Cloud Adoption Framework (AWS CAF), one workstream closes staff cloud skills gaps through training while another builds a standardized multi-account landing environment and CI/CD pipelines. Which pair of AWS CAF perspectives covers these two workstreams?',
      id: 'Dalam migrasi cloud memakai AWS Cloud Adoption Framework (AWS CAF), satu tim menutup kesenjangan keahlian staf lewat pelatihan sementara tim lain membangun landing environment multi-akun standar dan pipeline CI/CD. Pasangan perspektif AWS CAF mana yang mencakup kedua tim ini?'
    },
    options: [
      { en: 'Business and Governance', id: 'Business dan Governance' },
      { en: 'Governance and Operations', id: 'Governance dan Operations' },
      { en: 'People and Platform', id: 'People dan Platform' },
      { en: 'Business and Operations', id: 'Business dan Operations' }
    ],
    answer: 2,
    why: {
      en: 'The People perspective focuses on workforce readiness, culture, and closing skills gaps, while the Platform perspective builds the enterprise-grade technical foundation such as multi-account landing zones and delivery pipelines.',
      id: 'Perspektif People fokus pada kesiapan SDM, budaya, dan pelatihan, sedangkan perspektif Platform membangun fondasi teknis seperti landing environment dan pipeline delivery.'
    },
    wrong: [
      { en: 'Business aligns cloud investments with business value and Governance orchestrates compliance, risk, and financial controls.', id: 'Business menyelaraskan nilai bisnis dan Governance mengatur tata kelola, risiko, serta kontrol keuangan.' },
      { en: 'Operations focuses on day-to-day workload health and observability rather than closing staff training gaps or building the landing platform.', id: 'Operations fokus menjaga kesehatan operasional harian, bukan pelatihan SDM dan arsitektur fondasi teknis.' },
      { en: '', id: '' },
      { en: 'Business and Operations do not cover workforce skills development or platform architecture foundations.', id: 'Business dan Operations tidak mencakup pengembangan keahlian SDM maupun pembangunan fondasi teknis.' }
    ],
    keywords: [
      ['closes staff cloud skills gaps', 'menutup kesenjangan keahlian staf', 'Pelatihan dan SDM = People perspective'],
      ['standardized multi-account landing environment', 'landing environment standar', 'Fondasi teknis = Platform perspective']
    ],
    tip: {
      en: 'CAF skills/training -> People | Technical landing foundation -> Platform',
      id: 'CAF pelatihan SDM -> People | Fondasi teknis landing zone -> Platform'
    }
  },
  {
    id: 'cq-04',
    domain: 1,
    task: '1.3',
    source: 'https://docs.aws.amazon.com/prescriptive-guidance/latest/large-migration-guide/migration-strategies.html',
    q: {
      en: 'During portfolio discovery, a migration team finds an obsolete internal application with zero active users and a second legacy application that must remain on premises until its vendor license expires next year. Which 7 Rs migration strategy pairing applies to these two applications?',
      id: 'Saat inventarisasi aplikasi, tim migrasi menemukan satu aplikasi lama yang sudah tidak punya pengguna aktif, dan aplikasi legacy kedua yang harus tetap di on-premises sampai lisensi vendor habis tahun depan. Pasangan strategi migrasi 7 Rs mana yang tepat untuk kedua aplikasi itu?'
    },
    options: [
      { en: 'Unused app -> Rehost; license-constrained app -> Repurchase immediately', id: 'Aplikasi mati -> Rehost; aplikasi terikat lisensi -> Repurchase sekarang' },
      { en: 'Unused app -> Refactor; license-constrained app -> Retire immediately', id: 'Aplikasi mati -> Refactor; aplikasi terikat lisensi -> Retire sekarang' },
      { en: 'Unused app -> Retain; license-constrained app -> Replatform', id: 'Aplikasi mati -> Retain; aplikasi terikat lisensi -> Replatform' },
      { en: 'Unused app -> Retire; license-constrained app -> Retain', id: 'Aplikasi mati -> Retire; aplikasi terikat lisensi -> Retain' }
    ],
    answer: 3,
    why: {
      en: 'Retire decommissions applications that are no longer needed, saving cost and reducing surface area. Retain keeps an application in its source environment for now when constraints such as licensing make migration premature.',
      id: 'Retire menonaktifkan aplikasi yang tidak dipakai lagi, sedangkan Retain menunda migrasi dan mempertahankan aplikasi di tempat asal sementara waktu misalnya karena kendala lisensi.'
    },
    wrong: [
      { en: 'Rehosting an unused application wastes money migrating dead workloads, and repurchasing now violates the active license constraint.', id: 'Me-rehost aplikasi tanpa pengguna hanya membuang biaya, dan langsung repurchase menabrak kendala lisensi.' },
      { en: 'Refactoring a dead app wastes engineering effort, and retiring an active app before its license expires breaks business continuity.', id: 'Me-refactor aplikasi mati buang waktu, dan langsung mematikan aplikasi yang masih terikat lisensi merusak operasi.' },
      { en: 'Retaining an unused app keeps unnecessary maintenance costs instead of decommissioning it.', id: 'Menahan aplikasi tanpa pengguna tetap menimbulkan biaya perawatan, padahal seharusnya di-retire.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['zero active users', 'tidak punya pengguna aktif', 'Aplikasi tidak terpakai -> Retire'],
      ['remain on premises until its vendor license expires', 'tetap on-premises sampai lisensi habis', 'Migrasi ditunda -> Retain']
    ],
    tip: {
      en: 'Unused app -> Retire (decommission) | Wait for license/constraint -> Retain (revisit later)',
      id: 'Aplikasi mati -> Retire | Tunda migrasi karena lisensi/kendala -> Retain'
    }
  },
  {
    id: 'cq-05',
    domain: 1,
    task: '1.3',
    source: 'https://docs.aws.amazon.com/prescriptive-guidance/latest/large-migration-guide/migration-strategies.html',
    q: {
      en: 'An enterprise moves an entire on-premises virtualization platform and its hosted virtual machines to AWS at the hypervisor level without rewriting the guest applications or buying new hardware. Which of the 7 Rs migration strategies is this?',
      id: 'Sebuah perusahaan memindahkan seluruh platform virtualisasi on-premises beserta VM di dalamnya ke AWS di level hypervisor tanpa menulis ulang aplikasi guest atau membeli hardware baru. Strategi migrasi 7 Rs mana yang dimaksud?'
    },
    options: [
      { en: 'Relocate', id: 'Relocate' },
      { en: 'Refactor', id: 'Refactor' },
      { en: 'Repurchase', id: 'Repurchase' },
      { en: 'Retire', id: 'Retire' }
    ],
    answer: 0,
    why: {
      en: 'Relocate (hypervisor-level lift and shift) moves infrastructure or a virtualization platform to the cloud without rewriting applications, modifying existing operations, or purchasing new hardware.',
      id: 'Relocate memindahkan seluruh platform virtualisasi di level hypervisor ke cloud sekaligus tanpa menulis ulang aplikasi guest atau membeli hardware baru.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'Refactor re-architects and rewrites application code using cloud-native features.', id: 'Refactor merancang dan menulis ulang kode aplikasi memakai fitur cloud-native.' },
      { en: 'Repurchase replaces an existing application with a different commercial or SaaS product.', id: 'Repurchase mengganti aplikasi lama dengan produk komersial atau SaaS baru.' },
      { en: 'Retire turns off applications that are no longer useful instead of migrating them.', id: 'Retire mematikan aplikasi yang tidak dibutuhkan lagi, bukan memindahkannya.' }
    ],
    keywords: [
      ['entire on-premises virtualization platform', 'seluruh platform virtualisasi on-premises', 'Pindah platform virtualisasi sekaligus = Relocate'],
      ['without rewriting the guest applications', 'tanpa menulis ulang aplikasi guest', 'Ciri khas Relocate di level hypervisor']
    ],
    tip: {
      en: 'Move an entire virtualization platform at hypervisor level without rewriting apps -> Relocate',
      id: 'Pindahkan platform virtualisasi sekaligus tanpa ubah kode aplikasi -> Relocate'
    }
  },
  {
    id: 'cq-06',
    domain: 2,
    task: '2.1',
    source: 'https://docs.aws.amazon.com/lambda/latest/dg/runtimes-update.html',
    q: {
      en: 'A company deploys an AWS Lambda function packaged as a container image. A security fix is released for the language runtime inside the container base image. Under the AWS Shared Responsibility Model, what must the customer do?',
      id: 'Sebuah perusahaan men-deploy fungsi AWS Lambda yang dikemas sebagai container image. Perbaikan keamanan baru dirilis untuk runtime bahasa di dalam base image container tersebut. Sesuai AWS Shared Responsibility Model, apa yang harus dilakukan pelanggan?'
    },
    options: [
      { en: 'Wait for AWS to automatically rebuild and redeploy the customer container image', id: 'Menunggu AWS otomatis membangun ulang dan men-deploy ulang container image pelanggan' },
      { en: 'Rebuild the container image with the updated base image and redeploy the Lambda function', id: 'Membangun ulang container image dengan base image terbaru lalu men-deploy ulang fungsi Lambda' },
      { en: 'Patch the underlying AWS Lambda host operating system directly', id: 'Menambal sistem operasi host fisik AWS Lambda secara langsung' },
      { en: 'Replace physical servers inside the AWS Availability Zone', id: 'Mengganti server fisik di dalam Availability Zone AWS' }
    ],
    answer: 1,
    why: {
      en: 'While AWS patches managed Lambda runtimes for .zip deployments, customers who package Lambda functions as container images are responsible for rebuilding with the updated base image and redeploying the function image.',
      id: 'Untuk fungsi Lambda berbasis container image, pelanggan bertanggung jawab memperbarui base image (rebuild) dan men-deploy ulang image fungsi tersebut, tidak otomatis ditambal AWS seperti managed .zip runtime.'
    },
    wrong: [
      { en: 'AWS automatically patches managed runtimes for .zip archives, not customer-built container images.', id: 'AWS menambal otomatis managed runtime untuk arsip .zip, bukan container image buatan pelanggan.' },
      { en: '', id: '' },
      { en: 'AWS manages and patches the underlying Lambda execution host infrastructure; customers do not have host OS access.', id: 'AWS mengelola dan menambal OS host di bawah Lambda; pelanggan tidak mengakses host tersebut.' },
      { en: 'Physical server hardware is strictly AWS responsibility (security of the cloud).', id: 'Hardware server fisik sepenuhnya tanggung jawab AWS (security of the cloud).' }
    ],
    keywords: [
      ['Lambda function packaged as a container image', 'Lambda dikemas sebagai container image', 'Tanggung jawab pelanggan atas runtime dalam image'],
      ['security fix is released for the language runtime', 'perbaikan keamanan untuk runtime bahasa', 'Pelanggan harus rebuild + redeploy image']
    ],
    tip: {
      en: 'Lambda container image runtime patch -> Customer rebuilds with updated base image and redeploys',
      id: 'Patch runtime pada container image Lambda -> Pelanggan rebuild dari base image baru lalu redeploy'
    }
  },
  {
    id: 'cq-07',
    domain: 2,
    task: '2.2',
    source: 'https://aws.amazon.com/compliance/services-in-scope/',
    q: {
      en: 'An external compliance auditor asks for AWS third-party assurance reports (such as SOC or ISO) and verification that a specific AWS service is covered under that compliance program. Which two AWS resources provide this evidence?',
      id: 'Seorang auditor kepatuhan eksternal meminta laporan jaminan pihak ketiga AWS (seperti SOC atau ISO) beserta bukti apakah layanan AWS tertentu tercakup dalam program kepatuhan tersebut. Dua sumber AWS mana yang menyediakan bukti ini?'
    },
    options: [
      { en: 'AWS Cost Explorer and AWS Pricing Calculator', id: 'AWS Cost Explorer dan AWS Pricing Calculator' },
      { en: 'VPC Flow Logs and Amazon CloudWatch', id: 'VPC Flow Logs dan Amazon CloudWatch' },
      { en: 'AWS Artifact reports and AWS Services in Scope by Compliance Program', id: 'Laporan AWS Artifact dan AWS Services in Scope by Compliance Program' },
      { en: 'AWS Budgets and AWS Compute Optimizer', id: 'AWS Budgets dan AWS Compute Optimizer' }
    ],
    answer: 2,
    why: {
      en: 'AWS Artifact provides on-demand access to AWS security and compliance assurance reports, and the AWS Services in Scope by Compliance Program page verifies which specific services fall under each compliance program.',
      id: 'AWS Artifact menyediakan dokumen laporan kepatuhan AWS secara on-demand, sedangkan AWS Services in Scope by Compliance Program memastikan layanan mana saja yang tercakup dalam program kepatuhan itu.'
    },
    wrong: [
      { en: 'Cost Explorer and Pricing Calculator are billing and cost estimation tools, not compliance audit evidence.', id: 'Cost Explorer dan Pricing Calculator adalah alat biaya dan estimasi, bukan bukti kepatuhan.' },
      { en: 'VPC Flow Logs and CloudWatch monitor network flows and metrics rather than supplying AWS compliance certificates.', id: 'VPC Flow Logs dan CloudWatch memantau jaringan dan metrik, bukan dokumen sertifikasi kepatuhan AWS.' },
      { en: '', id: '' },
      { en: 'AWS Budgets and Compute Optimizer manage spending alerts and rightsizing rather than compliance scope.', id: 'AWS Budgets dan Compute Optimizer untuk anggaran dan ukuran resource, bukan cakupan kepatuhan.' }
    ],
    keywords: [
      ['third-party assurance reports', 'laporan jaminan pihak ketiga', 'Dokumen audit = AWS Artifact'],
      ['specific AWS service is covered under that compliance program', 'layanan tercakup dalam program kepatuhan', 'Cek daftar Services in Scope by Compliance Program']
    ],
    tip: {
      en: 'Compliance reports -> AWS Artifact | Check service coverage -> Services in Scope by Compliance Program',
      id: 'Laporan kepatuhan -> AWS Artifact | Cek cakupan layanan -> Services in Scope by Compliance Program'
    }
  },
  {
    id: 'cq-08',
    domain: 2,
    task: '2.2',
    source: 'https://docs.aws.amazon.com/vpc/latest/userguide/flow-logs.html',
    q: {
      en: 'During a security investigation, an auditor needs IP network traffic accept/reject metadata for VPC network interfaces as well as records of who called AWS API actions in the account. Which two AWS features satisfy both requirements?',
      id: 'Saat investigasi keamanan, auditor membutuhkan metadata lalu lintas IP (diterima/ditolak) untuk network interface VPC sekaligus catatan siapa yang memanggil API AWS di akun tersebut. Dua fitur AWS mana yang memenuhi keduanya?'
    },
    options: [
      { en: 'AWS Budgets and AWS Artifact', id: 'AWS Budgets dan AWS Artifact' },
      { en: 'AWS Config snapshots and AWS Pricing Calculator', id: 'Snapshot AWS Config dan AWS Pricing Calculator' },
      { en: 'AWS Artifact and AWS Trusted Advisor', id: 'AWS Artifact dan AWS Trusted Advisor' },
      { en: 'VPC Flow Logs and AWS CloudTrail', id: 'VPC Flow Logs dan AWS CloudTrail' }
    ],
    answer: 3,
    why: {
      en: 'VPC Flow Logs capture metadata about IP traffic accepted or rejected at VPC, subnet, or network interface level, while AWS CloudTrail logs API call history including caller identity and timestamp.',
      id: 'VPC Flow Logs mencatat metadata arus lalu lintas IP (accept/reject) di interface jaringan VPC, sedangkan AWS CloudTrail mencatat riwayat panggilan API beserta identitas pemanggilnya.'
    },
    wrong: [
      { en: 'AWS Budgets tracks spend thresholds and AWS Artifact stores compliance reports; neither logs network flows or API calls.', id: 'AWS Budgets memantau anggaran dan AWS Artifact menyimpan laporan kepatuhan; keduanya tidak mencatat arus IP atau API.' },
      { en: 'AWS Config records resource configuration changes rather than IP flow metadata, and Pricing Calculator only estimates cost.', id: 'AWS Config mencatat perubahan konfigurasi resource bukan arus IP, dan Pricing Calculator hanya estimasi biaya.' },
      { en: 'Artifact and Trusted Advisor do not record per-interface IP accept/reject flows or API caller audit trails.', id: 'Artifact dan Trusted Advisor tidak mencatat lalu lintas IP maupun jejak panggilan API.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['IP network traffic accept/reject metadata', 'metadata lalu lintas IP diterima/ditolak', 'Jejak jaringan = VPC Flow Logs'],
      ['who called AWS API actions', 'siapa yang memanggil API AWS', 'Identitas pemanggil API = AWS CloudTrail']
    ],
    tip: {
      en: 'VPC IP accept/reject traffic metadata -> VPC Flow Logs | API caller identity -> AWS CloudTrail',
      id: 'Metadata arus IP accept/reject -> VPC Flow Logs | Identitas pemanggil API -> AWS CloudTrail'
    }
  },
  {
    id: 'cq-09',
    domain: 2,
    task: '2.3',
    source: 'https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_policies_scps.html',
    q: {
      en: 'An administrator broadens a Service Control Policy (SCP) in AWS Organizations to allow Amazon S3 actions for a member account, yet a newly created IAM user in that account still receives Access Denied on S3. Why?',
      id: 'Seorang admin melonggarkan Service Control Policy (SCP) di AWS Organizations agar akun anggota boleh memakai aksi Amazon S3, tetapi IAM user baru di akun tersebut tetap mendapat Access Denied saat mengakses S3. Mengapa?'
    },
    options: [
      { en: 'An SCP only sets the maximum permissions boundary and does not grant permissions by itself', id: 'SCP hanya menentukan batas izin maksimum (guardrail) dan tidak pernah memberikan izin secara langsung' },
      { en: 'SCPs automatically grant permissions only after 24 hours', id: 'SCP otomatis memberikan izin baru setelah 24 jam' },
      { en: 'Enabling MFA on the IAM user is what grants Amazon S3 permissions', id: 'Mengaktifkan MFA pada IAM user adalah cara memberikan izin Amazon S3' },
      { en: 'SCPs only filter billing reports and have no effect on IAM access', id: 'SCP hanya menyaring laporan tagihan dan tidak berpengaruh pada akses IAM' }
    ],
    answer: 0,
    why: {
      en: 'In AWS Organizations, an SCP defines the maximum available permissions (a ceiling/guardrail) for member accounts. It never grants permissions—you must still attach an IAM identity-based or resource-based policy that explicitly allows the action.',
      id: 'Di AWS Organizations, SCP hanya memasang batas atas izin (pagar/guardrail) untuk akun anggota dan tidak memberi izin apa pun. Pengguna tetap butuh IAM policy atau resource policy yang secara eksplisit mengizinkan aksi tersebut.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'SCPs never grant permissions regardless of how long you wait; an explicit IAM allow policy is still required.', id: 'SCP tidak pernah memberi izin sampai kapan pun; tetap perlu policy IAM yang mengizinkan.' },
      { en: 'MFA adds an authentication factor rather than granting IAM authorization to S3.', id: 'MFA menambah faktor autentikasi, bukan memberikan izin akses ke S3.' },
      { en: 'SCPs govern maximum IAM permissions across accounts, not billing report filtering.', id: 'SCP mengatur batas maksimum izin akses lintas akun, bukan menyaring laporan tagihan.' }
    ],
    keywords: [
      ['broadens a Service Control Policy (SCP)', 'melonggarkan SCP', 'SCP hanya pagar batas atas, tidak memberi izin'],
      ['newly created IAM user in that account still receives Access Denied', 'IAM user baru tetap Access Denied', 'Tetap perlu IAM/resource policy untuk memberi izin']
    ],
    tip: {
      en: 'SCP = permission ceiling (guardrail) only; it NEVER grants permissions without an IAM/resource policy',
      id: 'SCP = pagar batas izin saja; TIDAK PERNAH memberi izin tanpa IAM/resource policy'
    }
  },
  {
    id: 'cq-10',
    domain: 2,
    task: '2.3',
    source: 'https://docs.aws.amazon.com/IAM/latest/UserGuide/id_credentials_getting-report.html',
    q: {
      en: 'A security analyst wants a single downloadable CSV file listing all local IAM users in an AWS account along with their password age, access key rotation dates, and MFA enrollment status. Which AWS IAM feature provides this?',
      id: 'Seorang analis keamanan menginginkan satu file CSV yang bisa diunduh berisi daftar seluruh IAM user lokal di satu akun AWS lengkap dengan umur password, tanggal rotasi access key, dan status aktivasi MFA. Fitur AWS IAM mana yang menyediakannya?'
    },
    options: [
      { en: 'AWS Artifact compliance bundle', id: 'Bundel kepatuhan AWS Artifact' },
      { en: 'IAM credential report', id: 'IAM credential report' },
      { en: 'AWS Cost and Usage Report', id: 'AWS Cost and Usage Report' },
      { en: 'Amazon CloudWatch metrics', id: 'Metrik Amazon CloudWatch' }
    ],
    answer: 1,
    why: {
      en: 'An IAM credential report is an account-level downloadable CSV listing every IAM user and the status of their passwords, access keys, and MFA devices for quick credential hygiene audits.',
      id: 'IAM credential report menghasilkan satu file CSV tingkat akun yang memuat semua IAM user beserta status password, umur access key, dan MFA untuk audit keamanan kredensial.'
    },
    wrong: [
      { en: 'AWS Artifact downloads AWS third-party compliance reports rather than your account IAM user credentials.', id: 'AWS Artifact menyediakan dokumen kepatuhan pihak ketiga milik AWS, bukan daftar kredensial IAM user akun Anda.' },
      { en: '', id: '' },
      { en: 'AWS Cost and Usage Report details billing line items rather than IAM password age or MFA status.', id: 'AWS Cost and Usage Report berisi rincian tagihan, bukan umur password atau status MFA IAM.' },
      { en: 'CloudWatch collects operational metrics and logs rather than generating an IAM credential CSV audit.', id: 'CloudWatch mengumpulkan metrik dan log operasional, bukan laporan CSV kredensial IAM.' }
    ],
    keywords: [
      ['single downloadable CSV file', 'satu file CSV yang bisa diunduh', 'Format khas IAM credential report'],
      ['password age, access key rotation dates, and MFA enrollment status', 'umur password, rotasi kunci, dan status MFA', 'Audit kredensial pengguna = IAM credential report']
    ],
    tip: {
      en: 'Single downloadable CSV auditing IAM user passwords, access keys & MFA -> IAM credential report',
      id: 'Satu CSV untuk audit password, umur access key & MFA semua IAM user -> IAM credential report'
    }
  },
  {
    id: 'cq-11',
    domain: 2,
    task: '2.4',
    source: 'https://docs.aws.amazon.com/securityhub/latest/userguide/what-is-securityhub.html',
    q: {
      en: 'A cloud governance team needs automated security standards checks (such as CIS AWS Foundations Benchmark) alongside a separate service that recommends best practices and alerts on AWS service quota utilization. Which two AWS services fit BEST?',
      id: 'Sebuah tim tata kelola cloud memerlukan pengecekan otomatis standar keamanan (seperti CIS AWS Foundations Benchmark) sekaligus layanan terpisah yang memberi rekomendasi best practice dan peringatan batas kuota layanan (service limits). Dua layanan AWS mana yang PALING cocok?'
    },
    options: [
      { en: 'AWS Shield Standard and AWS WAF', id: 'AWS Shield Standard dan AWS WAF' },
      { en: 'Amazon Route 53 and AWS WAF', id: 'Amazon Route 53 dan AWS WAF' },
      { en: 'AWS Security Hub CSPM and AWS Trusted Advisor', id: 'AWS Security Hub CSPM dan AWS Trusted Advisor' },
      { en: 'AWS Shield Standard and Amazon Route 53', id: 'AWS Shield Standard dan Amazon Route 53' }
    ],
    answer: 2,
    why: {
      en: 'AWS Security Hub CSPM runs automated security posture checks against standards like CIS benchmarks and aggregates findings, while AWS Trusted Advisor provides best-practice checks including service quota utilization.',
      id: 'AWS Security Hub CSPM menjalankan cek standar keamanan otomatis (seperti CIS) dan menggabungkan temuan, sedangkan AWS Trusted Advisor memberi rekomendasi best practice termasuk pemantauan batas kuota layanan.'
    },
    wrong: [
      { en: 'AWS Shield Standard mitigates DDoS attacks and AWS WAF filters HTTP/HTTPS web requests; neither runs CIS posture checks or quota advice.', id: 'Shield Standard menahan DDoS dan AWS WAF menyaring trafik HTTP/HTTPS; keduanya bukan cek standar CIS atau kuota layanan.' },
      { en: 'Route 53 is a DNS service and WAF filters web traffic; neither audits CIS controls or service quotas.', id: 'Route 53 adalah layanan DNS dan WAF menyaring trafik web; bukan audit CIS atau batas layanan.' },
      { en: '', id: '' },
      { en: 'Shield Standard and Route 53 handle DDoS protection and DNS routing rather than security benchmarks and quota checks.', id: 'Shield Standard dan Route 53 untuk DDoS dan DNS, bukan benchmark keamanan atau rekomendasi batas layanan.' }
    ],
    keywords: [
      ['CIS AWS Foundations Benchmark', 'standar CIS', 'Cek standar keamanan = AWS Security Hub CSPM'],
      ['AWS service quota utilization', 'batas kuota layanan', 'Rekomendasi best practice & kuota = AWS Trusted Advisor']
    ],
    tip: {
      en: 'CIS security standards checks -> AWS Security Hub CSPM | Best practices & service quotas -> AWS Trusted Advisor',
      id: 'Cek standar keamanan CIS -> AWS Security Hub CSPM | Best practice & batas kuota -> AWS Trusted Advisor'
    }
  },
  {
    id: 'cq-12',
    domain: 3,
    task: '3.2',
    source: 'https://docs.aws.amazon.com/global-infrastructure/latest/regions/aws-regions-availability-zones.html',
    q: {
      en: 'Due to regulatory requirements, a web application must remain inside a single AWS Region while surviving a localized power or facility disruption at one data center. Which architectural approach meets this goal?',
      id: 'Karena aturan regulasi, sebuah aplikasi web harus tetap berada di dalam satu AWS Region namun tetap bertahan jika terjadi gangguan listrik atau fasilitas lokal di satu data center. Pendekatan arsitektur mana yang memenuhi tujuan ini?'
    },
    options: [
      { en: 'Run all application servers inside a single Availability Zone', id: 'Menjalankan semua server aplikasi di dalam satu Availability Zone saja' },
      { en: 'Replicate all application servers and data to a foreign AWS Region', id: 'Mereplikasi semua server aplikasi dan data ke AWS Region di negara lain' },
      { en: 'Replace all compute instances with CloudFront edge caches only', id: 'Mengganti semua instance compute hanya dengan cache edge CloudFront' },
      { en: 'Deploy serving capacity across multiple independent Availability Zones in that Region and distribute traffic across them', id: 'Men-deploy kapasitas aplikasi di beberapa Availability Zone independen dalam Region itu dan mendistribusikan trafik ke semuanya' }
    ],
    answer: 3,
    why: {
      en: 'Availability Zones within a single Region have independent power, cooling, and physical security. Spreading instances across multiple AZs behind a load balancer keeps the workload in one Region while surviving a localized AZ outage.',
      id: 'Availability Zone dalam satu Region punya listrik, pendingin, dan lokasi fisik terpisah. Menyebar instance ke beberapa AZ lalu membagi trafik lewat load balancer menjaga aplikasi tetap di satu Region sekaligus tahan gangguan lokal.'
    },
    wrong: [
      { en: 'Using a single AZ leaves the application with a single point of failure if that facility experiences an outage.', id: 'Memakai satu AZ saja membuat aplikasi tumbang total jika fasilitas AZ itu terganggu.' },
      { en: 'Copying data to a foreign Region violates the requirement to keep the application inside a single Region.', id: 'Menyalin ke Region negara lain melanggar aturan agar aplikasi tetap di dalam satu Region.' },
      { en: 'Edge caches speed up static delivery but cannot replace backend application compute.', id: 'Cache edge hanya mempercepat konten statis, tidak bisa menggantikan seluruh compute backend.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['remain inside a single AWS Region', 'tetap berada di dalam satu AWS Region', 'Gunakan beberapa AZ dalam Region yang sama'],
      ['surviving a localized power or facility disruption', 'bertahan dari gangguan listrik/fasilitas lokal', 'Isolasi kegagalan lokal = multi-AZ + load balancing']
    ],
    tip: {
      en: 'Stay in one Region + survive localized data-center failure -> Deploy across multiple AZs and distribute traffic',
      id: 'Tetap satu Region + tahan gangguan satu data center -> Sebar di beberapa AZ independen + bagi trafik'
    }
  },
  {
    id: 'cq-13',
    domain: 3,
    task: '3.3',
    source: 'https://docs.aws.amazon.com/decision-guides/latest/decision-guides/choosing-aws-compute-service.html',
    q: {
      en: 'A platform team needs a private AWS registry to store and scan Docker container images, and a managed Kubernetes control plane to orchestrate those containers in production. Which pair of AWS services should they choose?',
      id: 'Sebuah tim platform membutuhkan registry privat AWS untuk menyimpan dan memindai image container Docker, serta control plane Kubernetes terkelola untuk mengorkestrasi container tersebut di produksi. Pasangan layanan AWS mana yang tepat?'
    },
    options: [
      { en: 'Amazon ECR and Amazon EKS', id: 'Amazon ECR dan Amazon EKS' },
      { en: 'Amazon S3 and Amazon ECS', id: 'Amazon S3 dan Amazon ECS' },
      { en: 'Amazon S3 and AWS Lambda', id: 'Amazon S3 dan AWS Lambda' },
      { en: 'Amazon ECR and AWS Lambda', id: 'Amazon ECR dan AWS Lambda' }
    ],
    answer: 0,
    why: {
      en: 'Amazon ECR (Elastic Container Registry) is AWS managed container image registry, and Amazon EKS (Elastic Kubernetes Service) provides a managed Kubernetes control plane for orchestrating containers.',
      id: 'Amazon ECR (Elastic Container Registry) adalah registry penyimpanan image container privat terkelola, dan Amazon EKS (Elastic Kubernetes Service) mengelola control plane Kubernetes.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'Amazon S3 is general object storage rather than a Docker container registry, and ECS is AWS-native orchestration rather than Kubernetes.', id: 'Amazon S3 adalah penyimpanan objek bukan registry Docker, dan ECS adalah orkestrasi native AWS bukan Kubernetes.' },
      { en: 'S3 is not a container registry and Lambda runs serverless functions rather than managing a Kubernetes cluster.', id: 'S3 bukan registry container dan Lambda menjalankan fungsi serverless, bukan cluster Kubernetes.' },
      { en: 'AWS Lambda executes event-driven serverless functions rather than providing a managed Kubernetes control plane.', id: 'AWS Lambda menjalankan fungsi berbasis event, bukan control plane Kubernetes terkelola.' }
    ],
    keywords: [
      ['private AWS registry to store and scan Docker container images', 'registry privat untuk image container', 'Simpan image container = Amazon ECR'],
      ['managed Kubernetes control plane', 'control plane Kubernetes terkelola', 'Kelola Kubernetes = Amazon EKS']
    ],
    tip: {
      en: 'Store private container images -> Amazon ECR | Managed Kubernetes -> Amazon EKS',
      id: 'Simpan image container privat -> Amazon ECR | Kubernetes terkelola -> Amazon EKS'
    }
  },
  {
    id: 'cq-14',
    domain: 3,
    task: '3.4',
    source: 'https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_ReadRepl.html',
    q: {
      en: 'An Amazon RDS Multi-AZ DB instance with a single standby handles heavy reporting queries that slow down primary database writes. The team needs extra read capacity without sending read queries to the failover standby. What should they do?',
      id: 'Sebuah Amazon RDS Multi-AZ DB instance (single standby) menanggung banyak kueri laporan sehingga memperlambat transaksi tulis di database utama. Tim butuh kapasitas baca tambahan tanpa mengirim kueri ke standby failover. Apa yang harus dilakukan?'
    },
    options: [
      { en: 'Point reporting queries directly at the Multi-AZ standby instance', id: 'Mengarahkan kueri laporan langsung ke instance standby Multi-AZ' },
      { en: 'Create an Amazon RDS read replica for the reporting workload', id: 'Membuat Amazon RDS read replica untuk beban kueri laporan' },
      { en: 'Run AWS Schema Conversion Tool (AWS SCT) against the database', id: 'Menjalankan AWS Schema Conversion Tool (AWS SCT) pada database' },
      { en: 'Increase the automated backup retention period', id: 'Memperpanjang masa retensi backup otomatis' }
    ],
    answer: 1,
    why: {
      en: 'A single-standby RDS Multi-AZ deployment uses the standby strictly for high-availability failover and does not serve read traffic. Adding a read replica scales read throughput asynchronously and offloads reporting queries from the primary.',
      id: 'Standby pada RDS Multi-AZ (single standby) hanya untuk failover high availability dan tidak melayani trafik baca. Menambahkan read replica menambah kapasitas baca secara asinkron sehingga beban laporan terpisah dari database utama.'
    },
    wrong: [
      { en: 'A standard Multi-AZ single-standby instance cannot serve read queries directly; it exists for automatic failover.', id: 'Instance standby pada Multi-AZ standar tidak bisa menerima kueri baca langsung; fungsinya untuk failover otomatis.' },
      { en: '', id: '' },
      { en: 'AWS SCT converts database schemas during heterogeneous migrations rather than scaling live read traffic.', id: 'AWS SCT dipakai mengonversi skema antar-engine database saat migrasi, bukan menambah kapasitas baca.' },
      { en: 'Longer backup retention helps recovery history but does not increase database read throughput.', id: 'Retensi backup lebih lama hanya menyimpan cadangan lebih lama, tidak menambah kapasitas baca.' }
    ],
    keywords: [
      ['RDS Multi-AZ DB instance with a single standby', 'RDS Multi-AZ dengan satu standby', 'Standby hanya untuk HA failover, bukan untuk baca'],
      ['extra read capacity', 'kapasitas baca tambahan', 'Skala baca = Read replica']
    ],
    tip: {
      en: 'RDS Multi-AZ single standby = failover HA (no reads) | Scale read queries = Read replica',
      id: 'RDS Multi-AZ single standby = failover HA (bukan baca) | Tambah kapasitas baca = Read replica'
    }
  },
  {
    id: 'cq-15',
    domain: 3,
    task: '3.5',
    source: 'https://aws.amazon.com/global-accelerator/faqs/',
    q: {
      en: 'A gaming company hosts a global multiplayer UDP game across multiple AWS Regions and needs two static public IP addresses with health-based routing over the AWS global network to the nearest healthy Region. Which AWS service should they use?',
      id: 'Sebuah perusahaan game menjalankan game multiplayer UDP global di beberapa AWS Region dan membutuhkan dua alamat IP publik tetap (static) dengan routing berbasis health check lewat jaringan global AWS ke Region sehat terdekat. Layanan AWS mana yang tepat?'
    },
    options: [
      { en: 'Amazon CloudFront', id: 'Amazon CloudFront' },
      { en: 'NAT Gateway', id: 'NAT Gateway' },
      { en: 'AWS Global Accelerator', id: 'AWS Global Accelerator' },
      { en: 'AWS PrivateLink', id: 'AWS PrivateLink' }
    ],
    answer: 2,
    why: {
      en: 'AWS Global Accelerator provides static anycast IP addresses and routes both TCP and UDP traffic over the AWS global network with continuous endpoint health checks and fast regional failover.',
      id: 'AWS Global Accelerator menyediakan alamat IP statis (anycast) dan merutekan trafik TCP maupun UDP lewat jaringan global AWS lengkap dengan health check dan failover antar-Region.'
    },
    wrong: [
      { en: 'Amazon CloudFront is a CDN optimized for caching HTTP/HTTPS web content rather than routing raw UDP game traffic over static IPs.', id: 'Amazon CloudFront adalah CDN untuk caching konten web HTTP/HTTPS, bukan routing UDP game dengan IP statis.' },
      { en: 'NAT Gateway enables outbound internet access from private subnets within a single VPC, not global multi-Region routing.', id: 'NAT Gateway untuk akses internet keluar dari private subnet dalam satu VPC, bukan routing global lintas Region.' },
      { en: '', id: '' },
      { en: 'AWS PrivateLink provides private VPC endpoint connectivity without exposing public static IPs to global internet players.', id: 'AWS PrivateLink untuk koneksi privat antar-VPC/layanan tanpa IP publik internet.' }
    ],
    keywords: [
      ['global multiplayer UDP game', 'game multiplayer UDP global', 'TCP/UDP non-HTTP lintas Region = AWS Global Accelerator'],
      ['two static public IP addresses with health-based routing', 'IP publik tetap dengan routing berbasis health check', 'Ciri khas AWS Global Accelerator']
    ],
    tip: {
      en: 'Static public IPs + TCP/UDP global health-based routing -> AWS Global Accelerator (not CloudFront)',
      id: 'IP publik tetap + routing global TCP/UDP berbasis kesehatan -> AWS Global Accelerator'
    }
  },
  {
    id: 'cq-16',
    domain: 3,
    task: '3.6',
    source: 'https://aws.amazon.com/fsx/windows/',
    q: {
      en: 'A Windows engineering team needs fully managed native SMB file shares integrated with Active Directory, plus a single centralized AWS service to define and audit backup policies across those shares and other AWS storage resources. Which pair of services fits BEST?',
      id: 'Sebuah tim Windows membutuhkan file share SMB native yang terkelola penuh dan terintegrasi Active Directory, ditambah satu layanan AWS terpusat untuk mengatur dan mengaudit kebijakan backup untuk file share itu dan resource penyimpanan lainnya. Pasangan layanan mana yang PALING cocok?'
    },
    options: [
      { en: 'Amazon EFS and S3 Lifecycle', id: 'Amazon EFS dan S3 Lifecycle' },
      { en: 'EC2 instance store and AWS Backup', id: 'EC2 instance store dan AWS Backup' },
      { en: 'Amazon EFS and AWS Backup', id: 'Amazon EFS dan AWS Backup' },
      { en: 'Amazon FSx for Windows File Server and AWS Backup', id: 'Amazon FSx for Windows File Server dan AWS Backup' }
    ],
    answer: 3,
    why: {
      en: 'Amazon FSx for Windows File Server provides fully managed native Windows file shares over SMB with Active Directory support, and AWS Backup centrally manages and audits backup policies across AWS storage and database services.',
      id: 'Amazon FSx for Windows File Server menyediakan file share Windows SMB native terkelola dengan integrasi Active Directory, dan AWS Backup mengelola kebijakan cadangan secara terpusat lintas layanan.'
    },
    wrong: [
      { en: 'Amazon EFS is a Linux NFS file system rather than native Windows SMB, and S3 Lifecycle only transitions/expires S3 objects.', id: 'Amazon EFS memakai protokol NFS untuk Linux bukan SMB Windows, dan S3 Lifecycle hanya untuk objek S3.' },
      { en: 'EC2 instance store is ephemeral local disk storage that loses data on stop/termination, not a shared SMB file server.', id: 'EC2 instance store bersifat sementara (ephemeral) dan lokal di satu instance, bukan file share SMB.' },
      { en: 'Amazon EFS uses the NFS protocol for Linux workloads rather than native Windows SMB shares.', id: 'Amazon EFS menggunakan NFS untuk Linux, bukan file share SMB native Windows.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['native SMB file shares integrated with Active Directory', 'file share SMB native terintegrasi Active Directory', 'Windows SMB = Amazon FSx for Windows File Server'],
      ['centralized AWS service to define and audit backup policies', 'layanan terpusat untuk kebijakan backup', 'Kelola cadangan terpusat = AWS Backup']
    ],
    tip: {
      en: 'Windows native SMB shares -> FSx for Windows File Server | Central backup policies -> AWS Backup',
      id: 'File share SMB Windows -> FSx for Windows File Server | Kebijakan cadangan terpusat -> AWS Backup'
    }
  },
  {
    id: 'cq-17',
    domain: 3,
    task: '3.6',
    source: 'https://docs.aws.amazon.com/AmazonS3/latest/userguide/object-lifecycle-mgmt.html',
    q: {
      en: 'An analytics archive in Amazon S3 must automatically move objects to a cheaper storage class after 90 days and permanently delete them after 365 days. Which two Amazon S3 Lifecycle rule actions accomplish this?',
      id: 'Arsip analitik di Amazon S3 harus otomatis memindahkan objek ke kelas penyimpanan yang lebih murah setelah 90 hari dan menghapusnya secara permanen setelah 365 hari. Dua aksi aturan Amazon S3 Lifecycle mana yang menjalankan ini?'
    },
    options: [
      { en: 'Transition actions and expiration actions', id: 'Aksi transition dan aksi expiration' },
      { en: 'S3 Transfer Acceleration and S3 Versioning', id: 'S3 Transfer Acceleration dan S3 Versioning' },
      { en: 'Read replicas and cross-Region replication', id: 'Read replica dan cross-Region replication' },
      { en: 'S3 Versioning alone without lifecycle rules', id: 'S3 Versioning saja tanpa aturan lifecycle' }
    ],
    answer: 0,
    why: {
      en: 'Amazon S3 Lifecycle rules use transition actions to move objects to lower-cost storage classes (such as S3 Standard-IA or S3 Glacier) and expiration actions to automatically delete objects after a defined age.',
      id: 'Aturan Amazon S3 Lifecycle memakai aksi transition untuk menurunkan objek ke kelas penyimpanan lebih murah, dan aksi expiration untuk menghapus objek otomatis saat melewati batas umur.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'Transfer Acceleration speeds up uploads over CloudFront edge locations, and Versioning keeps multiple object versions rather than tiering or deleting by age.', id: 'Transfer Acceleration mempercepat upload dan Versioning menyimpan riwayat versi, bukan menurunkan kelas atau menghapus berdasarkan umur.' },
      { en: 'Read replicas apply to databases and CRR copies objects to another Region rather than transitioning tiers or expiring old files.', id: 'Read replica untuk database dan CRR menyalin ke Region lain, bukan menurunkan kelas atau kedaluwarsakan objek.' },
      { en: 'Versioning preserves old versions instead of moving or expiring objects after 90 and 365 days.', id: 'Versioning justru mempertahankan versi lama, bukan memindahkan kelas atau menghapus otomatis.' }
    ],
    keywords: [
      ['move objects to a cheaper storage class after 90 days', 'pindah ke kelas penyimpanan lebih murah', 'Turunkan kelas = Transition action'],
      ['permanently delete them after 365 days', 'hapus permanen setelah 365 hari', 'Kedaluwarsakan objek = Expiration action']
    ],
    tip: {
      en: 'S3 Lifecycle: move to cheaper storage class = Transition | auto-delete after age = Expiration',
      id: 'S3 Lifecycle: turunkan kelas penyimpanan = Transition | hapus otomatis = Expiration'
    }
  },
  {
    id: 'cq-18',
    domain: 3,
    task: '3.8',
    source: 'https://docs.aws.amazon.com/decision-guides/latest/decision-guides/sns-or-sqs-or-eventbridge.html',
    q: {
      en: 'An e-commerce platform publishes order events onto a central event bus and wants only events whose JSON attributes match a specific high-value order pattern to trigger a downstream workflow. Which AWS feature should be used?',
      id: 'Sebuah platform e-commerce mengirim event pesanan ke sebuah event bus pusat dan ingin hanya event yang atribut JSON-nya cocok dengan pola pesanan bernilai tinggi saja yang memicu workflow hilir. Fitur AWS mana yang harus dipakai?'
    },
    options: [
      { en: 'Amazon SQS visibility timeout', id: 'Amazon SQS visibility timeout' },
      { en: 'Amazon EventBridge rule', id: 'Aturan Amazon EventBridge (EventBridge rule)' },
      { en: 'Amazon SES', id: 'Amazon SES' },
      { en: 'Amazon SNS broadcast without filters', id: 'Siaran Amazon SNS tanpa filter' }
    ],
    answer: 1,
    why: {
      en: 'Amazon EventBridge evaluates incoming events on an event bus against content-based JSON event patterns in rules and routes only matching events to target workflows.',
      id: 'Amazon EventBridge mencocokkan isi atribut JSON pada event yang masuk ke event bus dengan pola di dalam rule, lalu merutekan hanya event yang cocok ke target workflow.'
    },
    wrong: [
      { en: 'SQS visibility timeout prevents other consumers from seeing a message while it is being processed; it does not filter JSON events on an event bus.', id: 'Visibility timeout di SQS mencegah pesan diambil dua worker bersamaan, bukan memfilter isi JSON pada event bus.' },
      { en: '', id: '' },
      { en: 'Amazon SES sends and receives email rather than routing JSON application events to workflows.', id: 'Amazon SES untuk kirim/terima email, bukan routing event JSON ke workflow.' },
      { en: 'An unfiltered SNS broadcast pushes every published message to all subscribers instead of matching specific JSON event attributes on an event bus.', id: 'Siaran SNS tanpa filter mengirim semua pesan ke semua pelanggan tanpa mencocokkan pola JSON di event bus.' }
    ],
    keywords: [
      ['central event bus', 'event bus pusat', 'Event bus = Amazon EventBridge'],
      ['JSON attributes match a specific high-value order pattern', 'atribut JSON cocok dengan pola', 'Filter event berdasarkan isi = EventBridge rule']
    ],
    tip: {
      en: 'Match JSON event attributes on an event bus to route to targets -> Amazon EventBridge rule',
      id: 'Filter event berdasarkan isi atribut JSON di event bus -> Amazon EventBridge rule'
    }
  },
  {
    id: 'cq-19',
    domain: 4,
    task: '4.1',
    source: 'https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/reserved-instances-scope.html',
    q: {
      en: 'A buyer wants both an Amazon EC2 Reserved Instance billing discount and a guaranteed capacity reservation in one specific Availability Zone. Which purchasing option provides both?',
      id: 'Seorang pembeli ingin mendapatkan diskon tagihan Amazon EC2 Reserved Instance sekaligus reservasi kapasitas terjamin di satu Availability Zone tertentu. Opsi pembelian mana yang menyediakan keduanya?'
    },
    options: [
      { en: 'Regional Reserved Instance', id: 'Regional Reserved Instance' },
      { en: 'Compute Savings Plans', id: 'Compute Savings Plans' },
      { en: 'Matching Zonal Reserved Instance', id: 'Matching Zonal Reserved Instance (Zonal RI)' },
      { en: 'EC2 Spot Instance request', id: 'Permintaan EC2 Spot Instance' }
    ],
    answer: 2,
    why: {
      en: 'A Zonal Reserved Instance (Zonal RI) applies the billing discount to matching instances in a specific Availability Zone AND reserves EC2 capacity in that AZ. Regional RIs and Savings Plans provide discounts without capacity reservation.',
      id: 'Zonal Reserved Instance (Zonal RI) memberi diskon tagihan sekaligus reservasi kapasitas di satu Availability Zone spesifik. Regional RI dan Savings Plans hanya memberi diskon tanpa reservasi kapasitas.'
    },
    wrong: [
      { en: 'A Regional RI offers AZ flexibility and instance size flexibility within the Region, but it does NOT reserve capacity in an AZ.', id: 'Regional RI memberi fleksibilitas AZ dan ukuran instance, tetapi TIDAK mereservasi kapasitas di AZ.' },
      { en: 'Compute Savings Plans offer flexible hourly spend discounts across compute services, but they do not include capacity reservations.', id: 'Compute Savings Plans memberi diskon komitmen per jam yang fleksibel, tetapi tidak menyertakan reservasi kapasitas.' },
      { en: '', id: '' },
      { en: 'Spot Instances use spare EC2 capacity that can be interrupted by AWS and never guarantee reserved capacity.', id: 'Spot Instance memakai kapasitas sisa yang bisa diinterupsi AWS, tidak menjamin kapasitas.' }
    ],
    keywords: [
      ['EC2 Reserved Instance billing discount', 'diskon EC2 Reserved Instance', 'Bandingkan Regional RI vs Zonal RI'],
      ['guaranteed capacity reservation in one specific Availability Zone', 'reservasi kapasitas di satu AZ spesifik', 'Diskon + kapasitas satu AZ = Zonal RI']
    ],
    tip: {
      en: 'RI discount + capacity reservation in one specific AZ -> Zonal RI (Regional RI & Savings Plans do not reserve capacity)',
      id: 'Diskon RI + kapasitas di satu AZ -> Zonal RI (Regional RI & Savings Plans tidak mereservasi kapasitas)'
    }
  },
  {
    id: 'cq-20',
    domain: 4,
    task: '4.2',
    source: 'https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/cost-alloc-tags.html',
    q: {
      en: 'A finance team notices that engineers have already attached a Project tag to every AWS resource, yet Cost Explorer still cannot group monthly spending by Project. What must the team do next?',
      id: 'Tim keuangan melihat para engineer sudah menempelkan tag Project pada setiap resource AWS, tetapi Cost Explorer tetap belum bisa mengelompokkan pengeluaran bulanan berdasarkan Project. Apa yang harus dilakukan tim selanjutnya?'
    },
    options: [
      { en: 'Create a new Service Control Policy (SCP) in AWS Organizations', id: 'Membuat Service Control Policy (SCP) baru di AWS Organizations' },
      { en: 'Enable AWS CloudTrail data events on all buckets', id: 'Mengaktifkan AWS CloudTrail data events di semua bucket' },
      { en: 'Purchase Reserved Instances for the tagged resources', id: 'Membeli Reserved Instances untuk resource yang sudah diberi tag' },
      { en: 'Activate the Project key as a cost allocation tag in Billing, then group by the active tag in Cost Explorer', id: 'Mengaktifkan kunci tag Project sebagai cost allocation tag di Billing, lalu mengelompokkan biaya berdasarkan tag aktif itu di Cost Explorer' }
    ],
    answer: 3,
    why: {
      en: 'User-defined resource tags do not appear in billing reports until you explicitly activate them as cost allocation tags in the Billing and Cost Management console. Once active, Cost Explorer can filter and group spend by that tag going forward.',
      id: 'Tag buatan pengguna belum muncul di laporan biaya sebelum diaktifkan secara eksplisit sebagai cost allocation tag di konsol Billing. Setelah aktif, barulah Cost Explorer bisa mengelompokkan biaya berdasarkan tag tersebut.'
    },
    wrong: [
      { en: 'An SCP sets permission guardrails across accounts and does not activate tags for billing attribution.', id: 'SCP mengatur batas izin akses antar-akun, bukan mengaktifkan tag untuk laporan biaya.' },
      { en: 'CloudTrail data events log object-level API calls rather than enabling cost allocation tag grouping.', id: 'CloudTrail data events mencatat panggilan API level objek, bukan mengelompokkan tag biaya.' },
      { en: 'Purchasing Reserved Instances reduces hourly rates but does not make inactive tags visible in Cost Explorer.', id: 'Membeli Reserved Instance menurunkan tarif, tetapi tidak membuat tag yang belum aktif muncul di Cost Explorer.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['already attached a Project tag', 'sudah menempelkan tag Project', 'Tag ada tapi belum aktif di Billing'],
      ['Cost Explorer still cannot group monthly spending by Project', 'Cost Explorer belum bisa mengelompokkan biaya', 'Harus aktifkan cost allocation tag dulu']
    ],
    tip: {
      en: 'Tags exist but missing from Cost Explorer -> Activate the cost allocation tag in Billing first',
      id: 'Tag sudah dipasang tapi belum muncul di Cost Explorer -> Aktifkan dulu cost allocation tag di Billing'
    }
  },
  {
    id: 'cq-m01',
    domain: 1,
    task: '1.1',
    select: 2,
    source: 'https://docs.aws.amazon.com/whitepapers/latest/aws-overview/six-advantages-of-cloud-computing.html',
    q: {
      en: 'A company wants to launch test environments in minutes and adjust compute capacity automatically as demand changes. Which AWS Cloud benefits meet these goals? (Select TWO.)',
      id: 'Sebuah perusahaan ingin membuat lingkungan uji dalam hitungan menit dan menyesuaikan kapasitas komputasi otomatis saat permintaan berubah. Manfaat AWS Cloud mana yang memenuhi tujuan ini? (Pilih DUA.)'
    },
    options: [
      { en: 'Agility', id: 'Agility' },
      { en: 'Fault tolerance', id: 'Fault tolerance' },
      { en: 'Elasticity', id: 'Elasticity' },
      { en: 'Data sovereignty', id: 'Data sovereignty' },
      { en: 'Dedicated tenancy', id: 'Dedicated tenancy' }
    ],
    answer: [0, 2],
    why: {
      en: 'Agility shortens the time to experiment by provisioning test environments in minutes, while elasticity automatically adjusts compute capacity up or down to match changing demand.',
      id: 'Agility mempercepat waktu eksperimen dengan menyiapkan lingkungan uji dalam hitungan menit, sedangkan elasticity menyesuaikan kapasitas naik atau turun secara otomatis mengikuti permintaan.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'Fault tolerance focuses on continuing operation without interruption during component failures rather than rapid experimentation or demand scaling.', id: 'Fault tolerance berfokus tetap berjalan saat terjadi kegagalan komponen, bukan eksperimen cepat atau penyesuaian kapasitas.' },
      { en: '', id: '' },
      { en: 'Data sovereignty concerns legal rules over where data resides, not speed of experimentation or elastic scaling.', id: 'Data sovereignty menyangkut aturan hukum lokasi penyimpanan data, bukan kecepatan eksperimen atau skala otomatis.' },
      { en: 'Dedicated tenancy isolates physical host hardware for compliance rather than providing agile experimentation or automatic demand scaling.', id: 'Dedicated tenancy mengisolasi hardware fisik demi kepatuhan, bukan eksperimen cepat atau skala otomatis.' }
    ],
    keywords: [
      ['launch test environments in minutes', 'buat lingkungan uji dalam hitungan menit', 'Cepat bereksperimen -> Agility'],
      ['adjust compute capacity automatically as demand changes', 'sesuaikan kapasitas mengikuti permintaan', 'Lentur ikut beban -> Elasticity']
    ],
    tip: {
      en: 'Fast experimentation -> Agility | Match capacity to demand -> Elasticity | Stay online during failures -> Availability',
      id: 'Cepat mencoba -> Agility | Ikuti naik-turun beban -> Elasticity | Tetap jalan saat gangguan -> Availability'
    }
  },
  {
    id: 'cq-m02',
    domain: 1,
    task: '1.3',
    select: 2,
    source: 'https://docs.aws.amazon.com/whitepapers/latest/overview-aws-cloud-adoption-framework/foundational-capabilities.html',
    q: {
      en: 'During cloud adoption, one team builds employee cloud skills while another builds a standardized multi-account environment. Which AWS CAF perspectives cover these workstreams? (Select TWO.)',
      id: 'Saat adopsi cloud, satu tim membangun keterampilan cloud karyawan sementara tim lain membangun lingkungan multi-akun yang terstandar. Perspektif AWS CAF mana yang mencakup kedua pekerjaan ini? (Pilih DUA.)'
    },
    options: [
      { en: 'Business', id: 'Business' },
      { en: 'People', id: 'People' },
      { en: 'Governance', id: 'Governance' },
      { en: 'Platform', id: 'Platform' },
      { en: 'Operations', id: 'Operations' }
    ],
    answer: [1, 3],
    why: {
      en: 'In the AWS Cloud Adoption Framework (CAF), the People perspective develops workforce readiness and cloud skills, while the Platform perspective designs and builds the standardized cloud environment.',
      id: 'Dalam AWS CAF, perspektif People mengembangkan kesiapan budaya dan keterampilan karyawan, sedangkan perspektif Platform merancang dan membangun lingkungan cloud yang terstandar.'
    },
    wrong: [
      { en: 'The Business perspective links cloud investments to business outcomes rather than training staff or building landing zones.', id: 'Perspektif Business menghubungkan investasi cloud ke hasil bisnis, bukan pelatihan staf atau fondasi teknis.' },
      { en: '', id: '' },
      { en: 'The Governance perspective prioritizes initiatives and manages organizational risk rather than building skills or cloud platforms.', id: 'Perspektif Governance mengelola prioritas dan risiko organisasi, bukan membangun keterampilan atau platform.' },
      { en: '', id: '' },
      { en: 'The Operations perspective focuses on running and supporting cloud workloads reliably after they are built.', id: 'Perspektif Operations berfokus menjalankan dan menjaga keandalan layanan setelah platform dibangun.' }
    ],
    keywords: [
      ['employee cloud skills', 'keterampilan cloud karyawan', 'Kesiapan & skill orang -> People perspective'],
      ['standardized multi-account environment', 'lingkungan multi-akun terstandar', 'Bangun fondasi teknis -> Platform perspective']
    ],
    tip: {
      en: 'Skills & readiness -> People | Build cloud foundation -> Platform | Business outcomes -> Business | Risk -> Governance',
      id: 'Skill & kesiapan -> People | Bangun fondasi cloud -> Platform | Hasil bisnis -> Business | Risiko -> Governance'
    }
  },
  {
    id: 'cq-m03',
    domain: 1,
    task: '1.3',
    select: 2,
    source: 'https://docs.aws.amazon.com/prescriptive-guidance/latest/large-migration-guide/migration-strategies.html',
    q: {
      en: 'A company identifies one legacy application with no active users and another that must wait until a vendor license expires. Which migration strategies fit these applications? (Select TWO.)',
      id: 'Sebuah perusahaan menemukan satu aplikasi lama tanpa pengguna aktif dan satu aplikasi lain yang harus menunggu masa lisensi vendor berakhir. Strategi migrasi mana yang cocok untuk keduanya? (Pilih DUA.)'
    },
    options: [
      { en: 'Retire the application that has no users', id: 'Retire aplikasi yang sudah tidak memiliki pengguna' },
      { en: 'Rehost the unused application onto Amazon EC2', id: 'Rehost aplikasi yang tidak terpakai ke Amazon EC2' },
      { en: 'Refactor the unused application for cloud-native code', id: 'Refactor aplikasi yang tidak terpakai menjadi cloud-native' },
      { en: 'Retain the application waiting on vendor licensing', id: 'Retain aplikasi yang menunggu masa lisensi vendor' },
      { en: 'Repurchase the constrained application before license expiry', id: 'Repurchase aplikasi yang terikat lisensi sebelum berakhir' }
    ],
    answer: [0, 3],
    why: {
      en: 'Under the 7 Rs migration strategies, Retire decommissions unused applications to save cost, while Retain keeps a constrained workload on-premises until licensing or business conditions allow a change.',
      id: 'Dalam strategi migrasi 7 Rs, Retire mematikan aplikasi yang tidak dipakai lagi, sedangkan Retain mempertahankan beban kerja yang terkendala sampai syarat lisensi atau bisnis siap.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'Rehosting an unused application wastes migration effort and ongoing cloud spend.', id: 'Memindahkan aplikasi yang tidak dipakai ke EC2 membuang waktu migrasi dan biaya cloud.' },
      { en: 'Refactoring an unused application invests engineering time into software nobody needs.', id: 'Merombak ulang kode aplikasi yang tidak dipakai membuang tenaga engineering.' },
      { en: '', id: '' },
      { en: 'Repurchasing replaces an app with a different product such as SaaS rather than waiting for an existing license constraint to clear.', id: 'Repurchase mengganti aplikasi dengan produk baru seperti SaaS, bukan menunda migrasi karena kendala lisensi.' }
    ],
    keywords: [
      ['no active users', 'tidak ada pengguna aktif', 'Matikan aplikasi tak terpakai -> Retire'],
      ['wait until a vendor license expires', 'tunggu lisensi vendor berakhir', 'Tunda/pertahankan sementara -> Retain']
    ],
    tip: {
      en: 'Unused app -> Retire | Constrained app kept as-is for now -> Retain | Replace with SaaS -> Repurchase',
      id: 'Aplikasi tak terpakai -> Retire | Tertahan kendala -> Retain | Ganti ke SaaS -> Repurchase'
    }
  },
  {
    id: 'cq-m04',
    domain: 2,
    task: '2.1',
    select: 2,
    source: 'https://docs.aws.amazon.com/lambda/latest/dg/runtimes-update.html',
    q: {
      en: 'A security fix is released for the base image used by an AWS Lambda container function. Under the AWS shared responsibility model, which actions belong to the customer? (Select TWO.)',
      id: 'Perbaikan keamanan dirilis untuk base image yang dipakai fungsi container AWS Lambda. Dalam model tanggung jawab bersama AWS, tindakan mana yang menjadi tugas pelanggan? (Pilih DUA.)'
    },
    options: [
      { en: 'Patch the underlying AWS physical host servers', id: 'Menambal server host fisik AWS di bawahnya' },
      { en: 'Rebuild the container image with the updated base', id: 'Membangun ulang container image dengan base terbaru' },
      { en: 'Maintain physical security at the AWS data center', id: 'Menjaga keamanan fisik di data center AWS' },
      { en: 'Manage the underlying Lambda execution host OS', id: 'Mengelola sistem operasi host eksekusi Lambda' },
      { en: 'Redeploy the updated image to the Lambda function', id: 'Men-deploy ulang image terbaru ke fungsi Lambda' }
    ],
    answer: [1, 4],
    why: {
      en: 'When deploying AWS Lambda functions as container images, the customer is responsible for rebuilding the image with updated base runtime fixes and redeploying it, while AWS manages the underlying host and physical infrastructure.',
      id: 'Untuk fungsi AWS Lambda berbasis container image, pelanggan bertanggung jawab membangun ulang image dengan base terbaru lalu men-deploy ulang, sementara AWS mengelola host dan infrastruktur fisiknya.'
    },
    wrong: [
      { en: 'Patching physical host servers is an AWS responsibility under Security of the Cloud.', id: 'Menambal server host fisik adalah tanggung jawab AWS (Security of the Cloud).' },
      { en: '', id: '' },
      { en: 'Physical data center security is always managed by AWS.', id: 'Keamanan fisik data center selalu dikelola oleh AWS.' },
      { en: 'AWS manages the underlying Lambda execution host operating system.', id: 'AWS mengelola sistem operasi host eksekusi Lambda di balik layar.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['base image used by an AWS Lambda container function', 'base image fungsi container Lambda', 'Owner image harus rebuild dengan base baru'],
      ['shared responsibility model', 'tanggung jawab bersama', 'Setelah rebuild, pelanggan wajib redeploy image']
    ],
    tip: {
      en: 'Lambda container images: customer rebuilds & redeploys updated images; AWS manages the underlying host',
      id: 'Lambda container image: pelanggan rebuild & redeploy image terbaru; AWS mengelola host di bawahnya'
    }
  },
  {
    id: 'cq-m05',
    domain: 2,
    task: '2.2',
    select: 2,
    source: 'https://aws.amazon.com/artifact/faq/',
    q: {
      en: 'A compliance team needs downloadable AWS assurance reports and verification that a specific AWS service is covered by a compliance program. Which resources provide this information? (Select TWO.)',
      id: 'Tim kepatuhan membutuhkan laporan jaminan resmi AWS yang bisa diunduh dan konfirmasi bahwa layanan AWS tertentu tercakup dalam program kepatuhan. Sumber mana yang menyediakan informasi ini? (Pilih DUA.)'
    },
    options: [
      { en: 'AWS Artifact downloadable compliance reports', id: 'Laporan kepatuhan yang dapat diunduh di AWS Artifact' },
      { en: 'AWS Cost Explorer monthly spend reports', id: 'Laporan pengeluaran bulanan AWS Cost Explorer' },
      { en: 'AWS services in scope by compliance program', id: 'Daftar layanan AWS dalam cakupan program kepatuhan' },
      { en: 'Amazon VPC Flow Logs traffic metadata', id: 'Metadata lalu lintas jaringan Amazon VPC Flow Logs' },
      { en: 'AWS Pricing Calculator workload cost estimates', id: 'Estimasi biaya beban kerja AWS Pricing Calculator' }
    ],
    answer: [0, 2],
    why: {
      en: 'AWS Artifact provides on-demand downloads of AWS compliance reports (such as SOC and ISO), and the AWS Services in Scope by Compliance Program list confirms whether a specific service is covered.',
      id: 'AWS Artifact menyediakan unduhan laporan kepatuhan resmi AWS (seperti SOC dan ISO), dan daftar AWS Services in Scope memastikan apakah layanan tertentu termasuk dalam program kepatuhan tersebut.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'AWS Cost Explorer analyzes historical and forecasted spending rather than compliance assurance.', id: 'AWS Cost Explorer menganalisis riwayat dan proyeksi biaya, bukan jaminan kepatuhan.' },
      { en: '', id: '' },
      { en: 'VPC Flow Logs record IP traffic accept/reject metadata rather than AWS compliance program scope.', id: 'VPC Flow Logs mencatat metadata arus IP, bukan laporan atau cakupan program kepatuhan AWS.' },
      { en: 'AWS Pricing Calculator estimates projected cloud costs rather than compliance coverage.', id: 'AWS Pricing Calculator memperkirakan biaya cloud, bukan cakupan kepatuhan layanan.' }
    ],
    keywords: [
      ['downloadable AWS assurance reports', 'laporan jaminan AWS untuk diunduh', 'Unduh laporan SOC/ISO -> AWS Artifact'],
      ['specific AWS service is covered by a compliance program', 'layanan tercakup program kepatuhan', 'Cek daftar layanan -> Services in scope']
    ],
    tip: {
      en: 'AWS compliance reports -> AWS Artifact | Check service coverage -> Services in Scope by Compliance Program',
      id: 'Laporan kepatuhan AWS -> AWS Artifact | Cek cakupan layanan -> AWS Services in Scope'
    }
  },
  {
    id: 'cq-m06',
    domain: 2,
    task: '2.2',
    select: 2,
    source: 'https://docs.aws.amazon.com/vpc/latest/userguide/flow-logs.html',
    q: {
      en: 'An auditor needs IP traffic accept/reject metadata for VPC network interfaces and a record of who called AWS APIs. Which AWS services provide these records? (Select TWO.)',
      id: 'Seorang auditor membutuhkan metadata lalu lintas IP diterima/ditolak untuk antarmuka jaringan VPC dan catatan siapa yang memanggil API AWS. Layanan AWS mana yang menyediakan catatan ini? (Pilih DUA.)'
    },
    options: [
      { en: 'AWS Config', id: 'AWS Config' },
      { en: 'VPC Flow Logs', id: 'VPC Flow Logs' },
      { en: 'Amazon CloudWatch', id: 'Amazon CloudWatch' },
      { en: 'AWS CloudTrail', id: 'AWS CloudTrail' },
      { en: 'AWS Artifact', id: 'AWS Artifact' }
    ],
    answer: [1, 3],
    why: {
      en: 'VPC Flow Logs capture IP traffic accept/reject metadata going to and from network interfaces in a VPC, while AWS CloudTrail records API calls and caller identities across an AWS account.',
      id: 'VPC Flow Logs mencatat metadata arus IP (diterima/ditolak) pada antarmuka jaringan VPC, sedangkan AWS CloudTrail mencatat panggilan API dan identitas pemanggil di akun AWS.'
    },
    wrong: [
      { en: 'AWS Config tracks resource configuration history and compliance rules rather than IP flows or API caller trails.', id: 'AWS Config merekam riwayat konfigurasi resource, bukan arus lalu lintas IP atau jejak panggilan API.' },
      { en: '', id: '' },
      { en: 'Amazon CloudWatch monitors performance metrics, alarms, and application logs rather than acting as the API audit log or VPC IP flow capture.', id: 'Amazon CloudWatch memantau metrik performa dan alarm, bukan sumber utama jejak panggilan API atau metadata arus IP.' },
      { en: '', id: '' },
      { en: 'AWS Artifact distributes AWS compliance reports rather than recording account traffic or API calls.', id: 'AWS Artifact berisi laporan kepatuhan AWS, bukan pencatat trafik jaringan atau panggilan API.' }
    ],
    keywords: [
      ['IP traffic accept/reject metadata', 'metadata lalu lintas IP diterima/ditolak', 'Arus IP di VPC -> VPC Flow Logs'],
      ['who called AWS APIs', 'siapa memanggil API AWS', 'Audit panggilan API -> AWS CloudTrail']
    ],
    tip: {
      en: 'IP traffic metadata -> VPC Flow Logs | Who called APIs -> CloudTrail | Resource history -> Config',
      id: 'Arus IP -> VPC Flow Logs | Siapa panggil API -> CloudTrail | Riwayat konfigurasi -> Config'
    }
  },
  {
    id: 'cq-m07',
    domain: 2,
    task: '2.4',
    select: 2,
    source: 'https://docs.aws.amazon.com/securityhub/latest/userguide/what-is-securityhub.html',
    q: {
      en: 'A cloud team wants automated compliance checks against standards such as CIS and separate best-practice recommendations including service limits. Which AWS services meet these needs? (Select TWO.)',
      id: 'Tim cloud menginginkan pemeriksaan kepatuhan otomatis terhadap standar seperti CIS serta rekomendasi best practice terpisah termasuk batas layanan. Layanan AWS mana yang memenuhi kebutuhan ini? (Pilih DUA.)'
    },
    options: [
      { en: 'AWS Security Hub CSPM', id: 'AWS Security Hub CSPM' },
      { en: 'AWS Shield Standard', id: 'AWS Shield Standard' },
      { en: 'Amazon GuardDuty', id: 'Amazon GuardDuty' },
      { en: 'AWS Trusted Advisor', id: 'AWS Trusted Advisor' },
      { en: 'Amazon Inspector', id: 'Amazon Inspector' }
    ],
    answer: [0, 3],
    why: {
      en: 'AWS Security Hub CSPM runs automated security standard checks such as CIS benchmarks, while AWS Trusted Advisor provides best-practice recommendations covering cost, security, fault tolerance, performance, and service limits.',
      id: 'AWS Security Hub CSPM menjalankan pemeriksaan standar keamanan seperti CIS, sedangkan AWS Trusted Advisor memberi rekomendasi best practice termasuk keamanan, biaya, dan batas layanan.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'AWS Shield Standard provides automatic DDoS protection rather than CIS checks or service-limit recommendations.', id: 'AWS Shield Standard menyediakan proteksi DDoS otomatis, bukan pemeriksaan CIS atau saran batas layanan.' },
      { en: 'Amazon GuardDuty detects threats and anomalous account activity rather than auditing CIS compliance or service quotas.', id: 'Amazon GuardDuty mendeteksi ancaman dan anomali, bukan memeriksa standar CIS atau kuota layanan.' },
      { en: '', id: '' },
      { en: 'Amazon Inspector scans EC2, ECR, and Lambda for software vulnerabilities rather than providing service-limit recommendations.', id: 'Amazon Inspector memindai celah kerentanan software, bukan rekomendasi batas layanan.' }
    ],
    keywords: [
      ['checks against standards such as CIS', 'cek standar seperti CIS', 'Standar keamanan -> AWS Security Hub CSPM'],
      ['best-practice recommendations including service limits', 'saran best practice termasuk batas layanan', 'Optimasi & limit -> AWS Trusted Advisor']
    ],
    tip: {
      en: 'Security standards (CIS) -> Security Hub CSPM | Best-practice checks & service limits -> Trusted Advisor',
      id: 'Pemeriksaan standar CIS -> Security Hub CSPM | Rekomendasi best practice & batas layanan -> Trusted Advisor'
    }
  },
  {
    id: 'cq-m08',
    domain: 3,
    task: '3.2',
    select: 2,
    source: 'https://docs.aws.amazon.com/global-infrastructure/latest/regions/aws-regions-availability-zones.html',
    q: {
      en: 'An application must remain inside a single AWS Region while staying available during a localized data-center failure. Which architectural choices meet these requirements? (Select TWO.)',
      id: 'Sebuah aplikasi wajib tetap berada di dalam satu AWS Region namun harus tetap tersedia bila satu data center mengalami gangguan lokal. Pilihan arsitektur mana yang memenuhi syarat ini? (Pilih DUA.)'
    },
    options: [
      { en: 'Deploy resources across multiple Availability Zones', id: 'Sebarkan resource di beberapa Availability Zone' },
      { en: 'Run all instances inside one Availability Zone', id: 'Jalankan semua instance di satu Availability Zone saja' },
      { en: 'Distribute traffic using Elastic Load Balancing', id: 'Bagikan lalu lintas memakai Elastic Load Balancing' },
      { en: 'Copy application data to a foreign AWS Region', id: 'Salin data aplikasi ke AWS Region di negara lain' },
      { en: 'Replace application servers with edge caches', id: 'Ganti server aplikasi dengan cache di lokasi edge' }
    ],
    answer: [0, 2],
    why: {
      en: 'Availability Zones inside one Region are physically isolated data-center facilities; deploying across multiple AZs and distributing traffic with Elastic Load Balancing keeps the app available during a single-AZ failure without leaving the Region.',
      id: 'Availability Zone dalam satu Region terpisah secara fisik; menyebar resource ke beberapa AZ dan membagi trafik lewat Elastic Load Balancing menjaga ketersediaan saat satu AZ terganggu tanpa keluar Region.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'Running everything in a single Availability Zone leaves the application vulnerable to a localized failure.', id: 'Menjalankan semua instance di satu AZ membuat aplikasi rentan jika data center tersebut terganggu.' },
      { en: '', id: '' },
      { en: 'Copying data to a foreign Region violates the requirement to stay inside one Region.', id: 'Menyalin data ke Region negara lain melanggar syarat tetap berada di satu Region.' },
      { en: 'Edge caches serve static or cached content near users and cannot replace backend application servers.', id: 'Cache edge hanya mempercepat pengiriman konten, tidak menggantikan server aplikasi backend.' }
    ],
    keywords: [
      ['single AWS Region', 'tetap di satu Region', 'Isolasi lokal dalam satu Region -> Multiple Availability Zones'],
      ['localized data-center failure', 'gangguan satu data center', 'Bagi trafik antar-AZ -> Elastic Load Balancing']
    ],
    tip: {
      en: 'Stay in one Region + survive data-center failure -> Multiple Availability Zones + Elastic Load Balancing',
      id: 'Tetap satu Region + tahan gangguan lokal -> Multi-AZ + Elastic Load Balancing'
    }
  },
  {
    id: 'cq-m09',
    domain: 3,
    task: '3.3',
    select: 2,
    source: 'https://docs.aws.amazon.com/decision-guides/latest/decision-guides/choosing-aws-compute-service.html',
    q: {
      en: 'A development team needs a private registry to store container images and a managed Kubernetes service to orchestrate containerized workloads. Which AWS services meet these requirements? (Select TWO.)',
      id: 'Tim pengembang membutuhkan registri privat untuk menyimpan container image dan layanan Kubernetes terkelola untuk mengorkestrasi container. Layanan AWS mana yang memenuhi kebutuhan ini? (Pilih DUA.)'
    },
    options: [
      { en: 'Amazon ECS', id: 'Amazon ECS' },
      { en: 'AWS Lambda', id: 'AWS Lambda' },
      { en: 'Amazon ECR', id: 'Amazon ECR' },
      { en: 'AWS Batch', id: 'AWS Batch' },
      { en: 'Amazon EKS', id: 'Amazon EKS' }
    ],
    answer: [2, 4],
    why: {
      en: 'Amazon Elastic Container Registry (Amazon ECR) stores and manages private container images, while Amazon Elastic Kubernetes Service (Amazon EKS) runs a managed Kubernetes control plane for container orchestration.',
      id: 'Amazon ECR menyimpan dan mengelola container image privat, sedangkan Amazon EKS menyediakan layanan orkestrasi Kubernetes terkelola.'
    },
    wrong: [
      { en: 'Amazon ECS orchestrates containers using AWS-native orchestration rather than Kubernetes.', id: 'Amazon ECS mengorkestrasi container dengan orkestrator bawaan AWS, bukan Kubernetes.' },
      { en: 'AWS Lambda runs serverless event-driven functions rather than storing container registries or orchestrating Kubernetes clusters.', id: 'AWS Lambda menjalankan fungsi serverless berbasis event, bukan registri image atau cluster Kubernetes.' },
      { en: '', id: '' },
      { en: 'AWS Batch schedules batch computing jobs rather than serving as an image registry or Kubernetes service.', id: 'AWS Batch menjadwalkan pekerjaan batch, bukan registri image atau Kubernetes terkelola.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['private registry to store container images', 'registri privat penyimpan container image', 'Simpan image -> Amazon ECR'],
      ['managed Kubernetes service', 'layanan Kubernetes terkelola', 'Orkestrasi Kubernetes -> Amazon EKS']
    ],
    tip: {
      en: 'Store container images -> Amazon ECR | Managed Kubernetes -> Amazon EKS | AWS-native container orchestration -> Amazon ECS',
      id: 'Simpan image -> Amazon ECR | Kubernetes terkelola -> Amazon EKS | Orkestrasi bawaan AWS -> Amazon ECS'
    }
  },
  {
    id: 'cq-m10',
    domain: 3,
    task: '3.6',
    select: 2,
    source: 'https://aws.amazon.com/fsx/windows/',
    q: {
      en: 'A Windows engineering team needs native SMB shared file storage and centralized backup policies across multiple AWS storage services. Which AWS services meet these requirements? (Select TWO.)',
      id: 'Tim Windows membutuhkan penyimpanan file bersama SMB bawaan dan kebijakan backup terpusat lintas beberapa layanan penyimpanan AWS. Layanan AWS mana yang memenuhi syarat ini? (Pilih DUA.)'
    },
    options: [
      { en: 'Amazon FSx for Windows File Server', id: 'Amazon FSx for Windows File Server' },
      { en: 'Amazon EFS', id: 'Amazon EFS' },
      { en: 'Amazon EC2 Instance Store', id: 'Amazon EC2 Instance Store' },
      { en: 'AWS Backup', id: 'AWS Backup' },
      { en: 'Amazon S3 Lifecycle', id: 'Amazon S3 Lifecycle' }
    ],
    answer: [0, 3],
    why: {
      en: 'Amazon FSx for Windows File Server provides fully managed native Windows SMB file shares, while AWS Backup centralizes and automates backup policies across supported AWS services.',
      id: 'Amazon FSx for Windows File Server menyediakan file share Windows SMB bawaan yang terkelola penuh, sedangkan AWS Backup memusatkan kebijakan backup lintas layanan AWS.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'Amazon EFS provides shared Linux NFS file storage rather than native Windows SMB shares.', id: 'Amazon EFS adalah file storage NFS untuk Linux, bukan Windows SMB bawaan.' },
      { en: 'EC2 Instance Store is temporary local block storage that loses data when an instance stops or terminates.', id: 'EC2 Instance Store adalah penyimpanan lokal sementara yang hilang saat instance dihentikan.' },
      { en: '', id: '' },
      { en: 'S3 Lifecycle transitions or expires S3 objects rather than centrally governing backups across multiple AWS services.', id: 'S3 Lifecycle memindahkan atau menghapus objek S3, bukan mengelola backup terpusat lintas layanan.' }
    ],
    keywords: [
      ['native SMB shared file storage', 'berbagi file SMB Windows', 'Windows SMB -> Amazon FSx for Windows File Server'],
      ['centralized backup policies across multiple AWS storage services', 'kebijakan backup terpusat lintas layanan', 'Backup terpusat -> AWS Backup']
    ],
    tip: {
      en: 'Windows SMB file share -> FSx for Windows File Server | Linux NFS -> EFS | Centralized backup -> AWS Backup',
      id: 'File share Windows SMB -> FSx for Windows File Server | Linux NFS -> EFS | Backup terpusat -> AWS Backup'
    }
  },
  {
    id: 'cq-m11',
    domain: 3,
    task: '3.6',
    select: 2,
    source: 'https://docs.aws.amazon.com/AmazonS3/latest/userguide/object-lifecycle-mgmt.html',
    q: {
      en: 'A company wants Amazon S3 objects to move to a cheaper archive class after 90 days and be deleted automatically after 365 days. Which S3 Lifecycle actions achieve this? (Select TWO.)',
      id: 'Sebuah perusahaan ingin objek Amazon S3 pindah ke kelas arsip lebih murah setelah 90 hari dan terhapus otomatis setelah 365 hari. Aksi S3 Lifecycle mana yang mewujudkan hal ini? (Pilih DUA.)'
    },
    options: [
      { en: 'Transfer Acceleration', id: 'Transfer Acceleration' },
      { en: 'Transition actions', id: 'Transition actions' },
      { en: 'Cross-Region Replication', id: 'Cross-Region Replication' },
      { en: 'Object Lock retention', id: 'Object Lock retention' },
      { en: 'Expiration actions', id: 'Expiration actions' }
    ],
    answer: [1, 4],
    why: {
      en: 'Amazon S3 Lifecycle supports two action types: Transition actions move objects to another storage class after a set age, and Expiration actions automatically delete objects when they expire.',
      id: 'Amazon S3 Lifecycle memiliki dua aksi utama: Transition memindahkan objek ke kelas penyimpanan lain setelah umur tertentu, dan Expiration menghapus objek secara otomatis saat kedaluwarsa.'
    },
    wrong: [
      { en: 'S3 Transfer Acceleration speeds up long-distance uploads using edge locations rather than changing storage classes or deleting old objects.', id: 'S3 Transfer Acceleration mempercepat unggahan jarak jauh lewat edge, bukan memindahkan kelas atau menghapus objek.' },
      { en: '', id: '' },
      { en: 'Cross-Region Replication copies objects to another AWS Region rather than aging them into archive or expiring them.', id: 'Cross-Region Replication menyalin objek ke Region lain, bukan menurunkan kelas atau menghapus objek lama.' },
      { en: 'S3 Object Lock prevents objects from being deleted during a retention period rather than scheduling automatic transitions or deletions.', id: 'S3 Object Lock mencegah penghapusan objek selama masa retensi, bukan memindahkan kelas atau menjadwalkan hapus otomatis.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['move to a cheaper archive class', 'pindah ke kelas arsip lebih murah', 'Turunkan kelas -> Transition actions'],
      ['deleted automatically after 365 days', 'hapus otomatis setelah kedaluwarsa', 'Hapus otomatis -> Expiration actions']
    ],
    tip: {
      en: 'S3 Lifecycle: change storage class -> Transition | delete old objects -> Expiration | prevent deletion -> Object Lock',
      id: 'S3 Lifecycle: pindah kelas -> Transition | hapus otomatis -> Expiration | cegah penghapusan -> Object Lock'
    }
  },
  {
    id: 'cq-m12',
    domain: 4,
    task: '4.2',
    select: 2,
    source: 'https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/cost-alloc-tags.html',
    q: {
      en: 'Engineers already attached a Project tag to AWS resources, but finance still cannot group monthly spend by project. Which actions should the team take next? (Select TWO.)',
      id: 'Para engineer sudah memasang tag Project pada resource AWS, tetapi tim keuangan tetap belum bisa mengelompokkan pengeluaran bulanan per proyek. Tindakan mana yang harus diambil selanjutnya? (Pilih DUA.)'
    },
    options: [
      { en: 'Attach a Service Control Policy in AWS Organizations', id: 'Pasang Service Control Policy di AWS Organizations' },
      { en: 'Activate the user-defined cost allocation tag in Billing', id: 'Aktifkan user-defined cost allocation tag di Billing' },
      { en: 'Enable AWS CloudTrail data events for all accounts', id: 'Aktifkan AWS CloudTrail data events untuk semua akun' },
      { en: 'Group monthly spend by the active tag in Cost Explorer', id: 'Kelompokkan biaya bulanan berdasarkan tag aktif di Cost Explorer' },
      { en: 'Purchase Reserved Instances for the tagged resources', id: 'Beli Reserved Instances untuk resource yang diberi tag' }
    ],
    answer: [1, 3],
    why: {
      en: 'User-defined tags do not show up in billing tools until activated as cost allocation tags in the Billing console; once active, finance can filter and group monthly spend by that tag in AWS Cost Explorer.',
      id: 'Tag buatan pengguna baru muncul di laporan tagihan setelah diaktifkan sebagai cost allocation tag di konsol Billing; setelah aktif, tim keuangan bisa mengelompokkan biaya berdasarkan tag tersebut di Cost Explorer.'
    },
    wrong: [
      { en: 'A Service Control Policy sets permission boundaries for accounts and does not activate tags for billing reports.', id: 'Service Control Policy membatasi izin akun, bukan mengaktifkan tag untuk laporan biaya.' },
      { en: '', id: '' },
      { en: 'CloudTrail data events record object-level API activity rather than grouping costs by resource tag.', id: 'CloudTrail data events mencatat aktivitas API level objek, bukan mengelompokkan biaya berdasarkan tag.' },
      { en: '', id: '' },
      { en: 'Purchasing Reserved Instances lowers compute rates but does not make inactive tags available in Cost Explorer.', id: 'Membeli Reserved Instance memberi diskon komputasi, tidak mengaktifkan pengelompokan tag di Cost Explorer.' }
    ],
    keywords: [
      ['already attached a Project tag', 'tag Project sudah dipasang', 'Langkah wajib -> Activate cost allocation tag'],
      ['group monthly spend by project', 'kelompokkan pengeluaran bulanan per proyek', 'Analisis per tag -> Cost Explorer']
    ],
    tip: {
      en: 'Tags applied but missing from reports -> Activate cost allocation tag in Billing + group in Cost Explorer',
      id: 'Tag sudah ada tapi belum muncul di laporan -> Aktifkan cost allocation tag di Billing + kelompokkan di Cost Explorer'
    }
  }
];
if (window.TRACK_CLF) {
  window.TRACK_CLF.questions = window.CLF_QUESTIONS;
}
