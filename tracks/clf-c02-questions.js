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
      en: 'A development team migrates its self-managed PostgreSQL database from Amazon EC2 to Amazon RDS. How does responsibility shift under the AWS Shared Responsibility Model?',
      id: 'Sebuah tim pengembang memindahkan database PostgreSQL yang tadinya dikelola sendiri di EC2 ke Amazon RDS. Bagaimana pergeseran tanggung jawab menurut AWS Shared Responsibility Model?'
    },
    options: [
      { en: 'AWS takes over patching the underlying OS and database engine, while the customer still manages schema, access control, and encryption settings', id: 'AWS mengambil alih patching OS dasar dan database engine, sementara pelanggan tetap mengelola skema, kontrol akses, dan pengaturan enkripsi' },
      { en: 'AWS takes over all customer data classification and IAM user permissions', id: 'AWS mengambil alih seluruh klasifikasi data pelanggan dan izin user IAM' },
      { en: 'The customer must still manually patch the RDS underlying Linux operating system', id: 'Pelanggan tetap harus mem-patch sistem operasi Linux di bawah RDS secara manual' },
      { en: 'There is no shift in responsibility between EC2 and Amazon RDS', id: 'Tidak ada pergeseran tanggung jawab antara EC2 dan Amazon RDS' }
    ],
    answer: 0,
    why: {
      en: 'Amazon RDS is a managed database service: AWS handles underlying OS patching, database engine patching, and automated backups, while the customer remains responsible for database schema, query optimization, firewall/SG access, and choosing encryption.',
      id: 'Amazon RDS adalah layanan database terkelola: AWS mengurus patching OS dasar, patching database engine, dan backup otomatis, sedangkan pelanggan tetap mengatur skema, akses/firewall, dan opsi enkripsi.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'Customers always retain responsibility for their own data classification and IAM access policies.', id: 'Pelanggan selalu bertanggung jawab atas klasifikasi data dan kebijakan akses IAM miliknya.' },
      { en: 'RDS does not expose SSH access to the underlying OS; AWS patches it for you.', id: 'RDS tidak memberikan akses SSH ke OS dasarnya; AWS yang mem-patch OS tersebut.' },
      { en: 'Moving from IaaS (EC2) to a managed service (RDS) shifts OS and DB engine maintenance from the customer to AWS.', id: 'Pindah dari IaaS (EC2) ke layanan terkelola (RDS) jelas menggeser tugas patch OS & DB engine ke AWS.' }
    ],
    keywords: [
      ['Amazon EC2 to Amazon RDS', 'pindah dari EC2 ke RDS', 'Pergeseran tanggung jawab IaaS → Managed Service'],
      ['responsibility shift', 'pergeseran tanggung jawab', 'Di RDS, AWS patch OS & DB engine; pelanggan urus data & akses']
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
      en: 'An engineering team builds a serverless API using AWS Lambda. Which items remain the customer responsibility for AWS Lambda?',
      id: 'Sebuah tim engineering membangun API serverless memakai AWS Lambda. Hal mana saja yang tetap menjadi tanggung jawab pelanggan pada AWS Lambda?'
    },
    options: [
      { en: 'Patching the Lambda execution environment OS and underlying server hardware', id: 'Mem-patch OS lingkungan eksekusi Lambda dan hardware server di bawahnya' },
      { en: 'Writing secure function code, configuring IAM execution roles, and protecting application data', id: 'Menulis kode fungsi yang aman, mengatur IAM execution role, dan melindungi data aplikasi' },
      { en: 'Managing physical rack access and environmental controls in the AWS data center', id: 'Mengelola akses rak fisik dan kontrol lingkungan di data center AWS' },
      { en: 'Updating the managed Python runtime binaries provided by AWS', id: 'Memperbarui biner runtime Python terkelola yang disediakan oleh AWS' }
    ],
    answer: 1,
    why: {
      en: 'With AWS Lambda, AWS manages the underlying infrastructure, OS, and managed language runtimes. The customer remains responsible for the security of their function code, third-party dependencies, IAM roles/permissions, and data.',
      id: 'Pada AWS Lambda, AWS mengelola infrastruktur, OS, dan runtime bahasa terkelola. Pelanggan tetap bertanggung jawab atas keamanan kode fungsi, library pihak ketiga, IAM role/izin, dan data aplikasi.'
    },
    wrong: [
      { en: 'AWS manages and patches the underlying OS and hardware for Lambda execution environments.', id: 'AWS yang mengelola dan mem-patch OS dasar serta hardware lingkungan eksekusi Lambda.' },
      { en: '', id: '' },
      { en: 'Physical data center security and HVAC are inherited controls managed solely by AWS.', id: 'Keamanan fisik dan pendingin data center adalah kontrol bawaan yang sepenuhnya dikelola AWS.' },
      { en: 'AWS maintains and patches the managed Lambda runtimes.', id: 'AWS merawat dan mem-patch runtime terkelola di Lambda.' }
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
      { en: 'AWS Security Hub', id: 'AWS Security Hub' },
      { en: 'Amazon CloudWatch', id: 'Amazon CloudWatch' },
      { en: 'AWS Artifact', id: 'AWS Artifact' },
      { en: 'AWS Directory Service', id: 'AWS Directory Service' }
    ],
    answer: 0,
    why: {
      en: 'AWS Security Hub gives a comprehensive view of your security posture across accounts by aggregating findings from GuardDuty, Inspector, Macie, and partners, and running automated security standard checks (CIS, PCI DSS, AWS Foundational Security Best Practices).',
      id: 'AWS Security Hub menyajikan gambaran terpusat postur keamanan dengan menggabungkan temuan dari GuardDuty, Inspector, Macie, serta menjalankan pemeriksaan standar keamanan otomatis (CIS, PCI DSS).'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'Amazon CloudWatch monitors operational metrics and logs rather than aggregating security posture standards like CIS Benchmarks.', id: 'Amazon CloudWatch memantau metrik & log operasional, bukan mengagregasi temuan standar keamanan CIS.' },
      { en: 'AWS Artifact lets you download AWS compliance documents rather than aggregating live security findings.', id: 'AWS Artifact untuk mengunduh laporan kepatuhan AWS, bukan dasbor agregasi temuan keamanan.' },
      { en: 'AWS Directory Service provides managed Microsoft Active Directory rather than security finding aggregation.', id: 'AWS Directory Service adalah layanan Active Directory terkelola, bukan dasbor agregasi temuan keamanan.' }
    ],
    keywords: [
      ['single dashboard that aggregates findings', 'satu dasbor penggabung temuan', 'Ciri utama AWS Security Hub'],
      ['CIS Benchmarks', 'standar kepatuhan CIS', 'Cek standar keamanan otomatis di Security Hub']
    ],
    tip: {
      en: 'Aggregate GuardDuty/Inspector/Macie findings + CIS/PCI posture checks → AWS Security Hub',
      id: 'Gabungkan temuan GuardDuty/Inspector/Macie + cek standar CIS → AWS Security Hub'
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
      { en: 'Closing the AWS account or changing the AWS Support plan', id: 'Menutup akun AWS atau mengubah/membatalkan paket AWS Support' }
    ],
    answer: 3,
    why: {
      en: 'Certain sensitive account-level actions require the root user: closing the AWS account, changing or canceling the AWS Support plan, changing root account email/password/name, restoring IAM permissions when locked out, registering as a seller in the RI Marketplace, and enabling S3 MFA Delete.',
      id: 'Beberapa tindakan sensitif tingkat akun hanya bisa dilakukan root user: menutup akun AWS, mengubah/membatalkan paket AWS Support, mengubah email/password/nama root, memulihkan izin IAM yang terkunci, daftar penjual di RI Marketplace, dan mengaktifkan MFA Delete di S3.'
    },
    wrong: [
      { en: 'Creating EC2 instances and VPCs is standard daily work that should be done with IAM users or roles.', id: 'Membuat EC2 dan VPC adalah pekerjaan harian standar yang seharusnya dilakukan lewat IAM.' },
      { en: 'IAM users can be granted access to Billing and Cost Explorer once billing access is enabled.', id: 'User IAM bisa diberi akses melihat Billing dan Cost Explorer.' },
      { en: 'IAM administrators routinely create IAM roles and policies without needing the root user.', id: 'Administrator IAM bisa membuat role dan policy tanpa memerlukan root user.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['ONLY be performed by the AWS account root user', 'HANYA bisa oleh root user', 'Tugas khusus root: tutup akun, ubah Support plan, S3 MFA Delete'],
      ['CANNOT be delegated to an IAM administrator', 'tidak bisa didelegasikan ke admin IAM', 'Membedakan tugas harian IAM vs tindakan khusus root']
    ],
    tip: {
      en: 'Root-only tasks: close account, change/cancel Support plan, change root settings, S3 MFA Delete',
      id: 'Tugas khusus Root: tutup akun, ubah paket Support, ubah akun root, aktifkan S3 MFA Delete'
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
      en: 'AWS best practices for protecting the root user are: enable MFA, never create (or delete any existing) root access keys, use a strong unique password locked away safely, and perform everyday work using IAM / IAM Identity Center identities.',
      id: 'Praktik terbaik melindungi root user: aktifkan MFA, jangan membuat (atau hapus) root access keys, simpan password kuat di tempat aman, dan pakai IAM / IAM Identity Center untuk aktivitas harian.'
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
      { en: 'Amazon QuickSight and Amazon Athena', id: 'Amazon QuickSight dan Amazon Athena' },
      { en: 'AWS Snow Family and AWS Storage Gateway', id: 'AWS Snow Family dan AWS Storage Gateway' }
    ],
    answer: 0,
    why: {
      en: 'AWS provides official security guidance and updates through the AWS Security Center (overview of cloud security capabilities), AWS Security Blog (in-depth articles and announcements), and AWS Knowledge Center (frequently asked questions and troubleshooting).',
      id: 'AWS menyediakan panduan dan info keamanan resmi melalui AWS Security Center, AWS Security Blog (artikel mendalam & update keamanan), serta AWS Knowledge Center (FAQ & troubleshooting resmi).'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'Pricing Calculator and Cost Explorer are cost estimation and billing analysis tools, not security information portals.', id: 'Pricing Calculator dan Cost Explorer adalah alat estimasi & analisis biaya, bukan portal informasi keamanan.' },
      { en: 'QuickSight and Athena are BI and SQL analytics services, not security documentation resources.', id: 'QuickSight dan Athena adalah layanan BI dan analitik SQL, bukan dokumentasi keamanan.' },
      { en: 'Snow Family and Storage Gateway are data transfer and hybrid storage services, not security blogs or FAQs.', id: 'Snow Family dan Storage Gateway adalah layanan transfer data dan storage hybrid, bukan sumber dokumentasi keamanan.' }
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
  }
];
if (window.TRACK_CLF) {
  window.TRACK_CLF.questions = window.CLF_QUESTIONS;
}
