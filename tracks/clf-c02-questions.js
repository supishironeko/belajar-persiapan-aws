/* AWS Certified Cloud Practitioner (CLF-C02) - Original Bilingual Practice Question Bank */
window.CLF_QUESTIONS = [
  // ===================== DOMAIN 1: Cloud Concepts (26 questions) =====================
  {
    id: 'clf-d1-01',
    domain: 1,
    task: '1.1',
    source: 'https://docs.aws.amazon.com/whitepapers/latest/aws-overview/six-advantages-of-cloud-computing.html',
    q: {
      en: 'Which AWS Cloud benefit allows compute capacity to grow during traffic spikes and shrink automatically when demand drops?',
      id: 'Manfaat AWS Cloud mana yang memungkinkan kapasitas komputasi bertambah saat lonjakan traffic dan menyusut otomatis ketika permintaan turun?'
    },
    options: [
      { en: 'Elasticity', id: 'Elasticity' },
      { en: 'High availability', id: 'High availability' },
      { en: 'Global reach', id: 'Global reach' },
      { en: 'Economies of scale', id: 'Economies of scale' }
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
      ['grow during traffic spikes', 'bertambah saat lonjakan traffic', 'Kapasitas naik otomatis saat ramai -> Elasticity'],
      ['shrink automatically when demand drops', 'menyusut otomatis ketika permintaan turun', 'Kapasitas turun saat sepi -> Elasticity']
    ],
    tip: {
      en: 'Automatically scale up AND down with demand -> Elasticity',
      id: 'Otomatis membesar DAN mengecil ikut traffic -> Elasticity'
    }
  },
  {
    id: 'clf-d1-02',
    domain: 1,
    task: '1.1',
    source: 'https://docs.aws.amazon.com/whitepapers/latest/aws-overview/six-advantages-of-cloud-computing.html',
    q: {
      en: 'Which cloud computing advantage lets a company reach users across multiple continents quickly without buying local hardware?',
      id: 'Keunggulan cloud computing mana yang memungkinkan perusahaan menjangkau pengguna di berbagai benua dengan cepat tanpa membeli hardware lokal?'
    },
    options: [
      { en: 'Trade fixed expense for variable expense', id: 'Trade fixed expense for variable expense' },
      { en: 'Go global in minutes', id: 'Go global in minutes' },
      { en: 'Stop guessing capacity', id: 'Stop guessing capacity' },
      { en: 'Benefit from economies of scale', id: 'Benefit from economies of scale' }
    ],
    answer: 1,
    why: {
      en: 'AWS global infrastructure lets teams deploy applications into multiple Regions around the world in minutes, providing low latency to international users without physical setup.',
      id: 'Infrastruktur global AWS memungkinkan tim men-deploy aplikasi ke berbagai Region di dunia dalam hitungan menit sehingga pengguna lintas benua mendapat latensi rendah tanpa beli server fisik.'
    },
    wrong: [
      { en: 'Trading fixed for variable expense focuses on the pay-as-you-go billing model rather than rapid international deployment.', id: 'Mengubah biaya tetap menjadi biaya variabel membahas model pembayaran sesuai pakai, bukan kecepatan deployment lintas benua.' },
      { en: '', id: '' },
      { en: 'Stopping capacity guessing addresses matching compute size to workload demand, not launching across continents.', id: 'Berhenti menebak kapasitas membahas penyesuaian ukuran kapasitas dengan beban, bukan peluncuran lintas benua.' },
      { en: 'Economies of scale lowers unit pricing through aggregated AWS usage rather than deploying workloads near global users.', id: 'Economies of scale menurunkan harga satuan lewat skala agregat AWS, bukan men-deploy aplikasi dekat pengguna global.' }
    ],
    keywords: [
      ['across multiple continents', 'di berbagai benua', 'Menunjukkan kebutuhan jangkauan global'],
      ['quickly without buying local hardware', 'dengan cepat tanpa membeli hardware lokal', 'Menekankan kecepatan deploy global -> Go global in minutes']
    ],
    tip: {
      en: 'Deploy near international users quickly without local data centers -> Go global in minutes',
      id: 'Deploy cepat ke berbagai benua tanpa beli server fisik -> Go global in minutes'
    }
  },
  {
    id: 'clf-d1-03',
    domain: 1,
    task: '1.1',
    source: 'https://docs.aws.amazon.com/whitepapers/latest/aws-overview/six-advantages-of-cloud-computing.html',
    q: {
      en: 'A retail team previously waited weeks for IT procurement to supply servers. On AWS, developers launch resources immediately to test new ideas. Which cloud benefit does this demonstrate?',
      id: 'Sebuah tim ritel sebelumnya menunggu berminggu-minggu agar pengadaan IT menyediakan server. Di AWS, developer langsung menyalakan resource untuk menguji ide baru. Manfaat cloud mana yang ditunjukkan ini?'
    },
    options: [
      { en: 'Stop guessing capacity', id: 'Stop guessing capacity' },
      { en: 'Go global in minutes', id: 'Go global in minutes' },
      { en: 'Increased speed and agility', id: 'Increased speed and agility' },
      { en: 'Stop running data centers', id: 'Stop running data centers' }
    ],
    answer: 2,
    why: {
      en: 'Increased speed and agility means reducing the time to make IT resources available from weeks to minutes, lowering the cost of experimentation and speeding up innovation.',
      id: 'Increased speed and agility berarti memangkas waktu penyediaan resource IT dari berminggu-minggu menjadi hitungan menit sehingga tim bebas bereksperimen dan berinovasi lebih cepat.'
    },
    wrong: [
      { en: 'Stopping capacity guessing addresses scaling resources up or down to avoid idle hardware rather than accelerating developer innovation.', id: 'Berhenti menebak kapasitas membahas penyesuaian kapasitas agar tidak mubazir, bukan mempercepat inovasi developer.' },
      { en: 'Going global in minutes focuses on deploying applications into worldwide AWS Regions rather than speeding up internal server provisioning.', id: 'Go global in minutes berfokus pada deployment ke berbagai Region dunia, bukan memangkas waktu pengadaan server internal.' },
      { en: '', id: '' },
      { en: 'Stopping data center operations focuses on avoiding physical facility upkeep rather than cutting provisioning lead times for new ideas.', id: 'Berhenti menjalankan data center berfokus pada penghapusan perawatan fasilitas fisik, bukan mempercepat uji coba ide baru.' }
    ],
    keywords: [
      ['waited weeks for IT procurement', 'menunggu berminggu-minggu untuk pengadaan IT', 'Hambatan pengadaan server tradisional'],
      ['launch resources immediately', 'langsung menyalakan resource', 'Ciri khas Increased speed and agility di cloud']
    ],
    tip: {
      en: 'Provision in minutes instead of weeks + test new ideas fast -> Increased speed and agility',
      id: 'Dari berminggu-minggu jadi langsung tersedia + cepat uji ide -> Increased speed and agility'
    }
  },
  {
    id: 'clf-d1-04',
    domain: 1,
    task: '1.1',
    source: 'https://docs.aws.amazon.com/whitepapers/latest/aws-overview/global-infrastructure.html',
    q: {
      en: 'Which AWS Cloud benefit keeps an application accessible to users even when a physical data center loses power?',
      id: 'Manfaat AWS Cloud mana yang menjaga aplikasi tetap dapat diakses pengguna meskipun sebuah data center fisik kehilangan daya listrik?'
    },
    options: [
      { en: 'Economies of scale', id: 'Economies of scale' },
      { en: 'Pay-as-you-go pricing', id: 'Pay-as-you-go pricing' },
      { en: 'Rapid elasticity', id: 'Rapid elasticity' },
      { en: 'High availability', id: 'High availability' }
    ],
    answer: 3,
    why: {
      en: 'Deploying redundant components across multiple isolated Availability Zones delivers high availability so the application remains accessible even if a single facility loses power.',
      id: 'Menyebar komponen cadangan ke beberapa Availability Zone terpisah menghadirkan high availability sehingga aplikasi tetap dapat diakses meski satu fasilitas kehilangan listrik.'
    },
    wrong: [
      { en: 'Economies of scale refers to lower costs from aggregate cloud volume, not uptime during facility outages.', id: 'Economies of scale adalah penghematan harga karena skala besar, bukan menjaga uptime saat gangguan.' },
      { en: 'Pay-as-you-go pricing describes consumption billing rather than resilience against power failures.', id: 'Pay-as-you-go pricing membahas model bayar sesuai pakai, bukan ketahanan terhadap pemadaman listrik.' },
      { en: 'Rapid elasticity adjusts capacity up and down with traffic demand rather than keeping services online during a facility outage.', id: 'Rapid elasticity menyesuaikan kapasitas naik-turun sesuai traffic, bukan menjaga layanan aktif saat data center padam.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['keeps an application accessible', 'menjaga aplikasi tetap dapat diakses', 'Tujuan utama High availability'],
      ['physical data center loses power', 'data center fisik kehilangan daya listrik', 'Pola Multi-AZ menjaga ketersediaan tinggi']
    ],
    tip: {
      en: 'Stay online across multiple AZs despite a data center failure -> High availability',
      id: 'Tetap aktif lintas AZ saat satu data center tumbang -> High availability'
    }
  },
  {
    id: 'clf-d1-05',
    domain: 1,
    task: '1.1',
    source: 'https://docs.aws.amazon.com/whitepapers/latest/aws-overview/six-advantages-of-cloud-computing.html',
    q: {
      en: 'Which AWS Cloud benefit lets a company focus on customers instead of racking, powering, and cooling servers?',
      id: 'Manfaat AWS Cloud mana yang memungkinkan perusahaan fokus pada pelanggan alih-alih memasang rak, daya, dan pendingin server?'
    },
    options: [
      { en: 'Stop running and maintaining data centers', id: 'Berhenti menjalankan dan merawat data center' },
      { en: 'Trade capital expense for variable expense', id: 'Mengubah biaya modal menjadi biaya variabel' },
      { en: 'Benefit from massive economies of scale', id: 'Mendapat manfaat economies of scale yang masif' },
      { en: 'Stop guessing about compute capacity', id: 'Berhenti menebak kebutuhan kapasitas komputasi' }
    ],
    answer: 0,
    why: {
      en: 'Moving to AWS eliminates undifferentiated heavy lifting such as racking, stacking, powering, and cooling servers, so IT teams can focus on projects that differentiate the business.',
      id: 'Pindah ke AWS menghilangkan pekerjaan rutin fisik seperti memasang rak, listrik, dan pendingin server sehingga tim IT bisa fokus membangun nilai bagi pelanggan.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'Trading capital expense for variable expense addresses shifting from upfront purchases to pay-as-you-go billing rather than removing physical server upkeep.', id: 'Mengubah biaya modal menjadi biaya variabel membahas pergeseran ke model bayar sesuai pakai, bukan menghapus pekerjaan fisik ruang server.' },
      { en: 'Massive economies of scale explains lower unit pricing from aggregated customer demand rather than eliminating racking and cooling tasks.', id: 'Economies of scale menjelaskan harga satuan lebih rendah dari skala pelanggan AWS, bukan penghapusan tugas pasang rak dan pendingin.' },
      { en: 'Stopping capacity guesswork addresses matching resources to changing demand rather than avoiding physical data center upkeep.', id: 'Berhenti menebak kapasitas membahas penyesuaian resource terhadap permintaan, bukan menghindari perawatan fisik data center.' }
    ],
    keywords: [
      ['racking, powering, and cooling servers', 'memasang rak, daya, dan pendingin server', 'Contoh undifferentiated heavy lifting data center fisik'],
      ['focus on customers', 'fokus pada pelanggan', 'Tujuan berhenti menjalankan dan merawat data center sendiri']
    ],
    tip: {
      en: 'Avoid racking, powering, and cooling hardware -> Stop running and maintaining data centers',
      id: 'Lepas urusan rak, listrik, dan pendingin server -> Stop running and maintaining data centers'
    }
  },
  {
    id: 'clf-d1-06',
    domain: 1,
    task: '1.1',
    source: 'https://docs.aws.amazon.com/whitepapers/latest/aws-overview/six-advantages-of-cloud-computing.html',
    q: {
      en: 'An online retailer previously bought servers sized for peak holiday sales, leaving most hardware idle all year. Which cloud benefit directly solves this problem?',
      id: 'Sebuah perusahaan ritel online sebelumnya membeli server berukuran besar demi puncak promo liburan, sehingga sebagian besar hardware menganggur sepanjang tahun. Manfaat cloud mana yang langsung mengatasi masalah ini?'
    },
    options: [
      { en: 'Go global in minutes', id: 'Go global in minutes' },
      { en: 'Stop guessing capacity', id: 'Stop guessing capacity' },
      { en: 'Benefit from economies of scale', id: 'Benefit from economies of scale' },
      { en: 'Stop running data centers', id: 'Stop running data centers' }
    ],
    answer: 1,
    why: {
      en: 'Stopping capacity guessing lets you access only the compute capacity you need and scale up or down on demand instead of over-provisioning servers for rare seasonal peaks.',
      id: 'Stop guessing capacity memungkinkan kamu memakai kapasitas seperlunya dan menskalakannya naik atau turun sesuai permintaan, tanpa membeli server berlebih demi satu musim puncak.'
    },
    wrong: [
      { en: 'Going global in minutes addresses rapid international deployment rather than avoiding over-provisioned idle servers.', id: 'Go global in minutes membahas deployment cepat ke luar negeri, bukan menghindari server menganggur akibat salah taksir kapasitas.' },
      { en: '', id: '' },
      { en: 'Economies of scale lowers AWS unit costs through aggregate global demand rather than preventing seasonal over-provisioning.', id: 'Economies of scale menurunkan harga satuan AWS lewat skala global, bukan mengatasi kelebihan beli kapasitas musiman.' },
      { en: 'Stopping data center operations avoids physical facility upkeep rather than specifically addressing capacity over-provisioning.', id: 'Berhenti menjalankan data center menghindari perawatan ruang server fisik, bukan secara khusus menyelesaikan salah prediksi kapasitas.' }
    ],
    keywords: [
      ['sized for peak holiday sales', 'berukuran besar demi puncak promo liburan', 'Ciri over-provisioning di on-premises'],
      ['most hardware idle all year', 'sebagian besar hardware menganggur', 'Diselesaikan oleh Stop guessing capacity']
    ],
    tip: {
      en: 'Over-provisioned for peak / idle most of the year -> Stop guessing capacity',
      id: 'Beli kebesaran demi puncak lalu menganggur -> Stop guessing capacity'
    }
  },
  {
    id: 'clf-d1-07',
    domain: 1,
    task: '1.2',
    source: 'https://docs.aws.amazon.com/wellarchitected/latest/framework/ops-design-principles.html',
    q: {
      en: 'Which AWS Well-Architected Framework pillar emphasizes performing operations as code and making small, frequent, reversible changes?',
      id: 'Pilar AWS Well-Architected Framework mana yang menekankan pelaksanaan operasi sebagai kode serta perubahan kecil yang sering dan dapat dibatalkan?'
    },
    options: [
      { en: 'Performance Efficiency', id: 'Performance Efficiency' },
      { en: 'Reliability', id: 'Reliability' },
      { en: 'Operational Excellence', id: 'Operational Excellence' },
      { en: 'Sustainability', id: 'Sustainability' }
    ],
    answer: 2,
    why: {
      en: 'The Operational Excellence pillar focuses on performing operations as code, making frequent, small, reversible changes, anticipating failure, and learning from operational events.',
      id: 'Pilar Operational Excellence berfokus pada menjalankan operasi sebagai kode, perubahan kecil yang sering dan dapat dibatalkan, mengantisipasi kegagalan, serta belajar dari setiap insiden.'
    },
    wrong: [
      { en: 'Performance Efficiency focuses on selecting the right compute, storage, and database resources for workload efficiency, not release procedures.', id: 'Performance Efficiency berfokus memilih tipe compute, storage, dan database yang tepat, bukan prosedur rilis.' },
      { en: 'Reliability focuses on recovering automatically from infrastructure failures and scaling horizontally to meet demand.', id: 'Reliability berfokus pada pemulihan otomatis dari kegagalan infrastruktur dan penskalaan horizontal.' },
      { en: '', id: '' },
      { en: 'Sustainability focuses on minimizing environmental impact and energy usage of cloud workloads.', id: 'Sustainability berfokus pada pengurangan dampak lingkungan dan konsumsi energi beban kerja cloud.' }
    ],
    keywords: [
      ['performing operations as code', 'pelaksanaan operasi sebagai kode', 'Prinsip utama Operational Excellence'],
      ['small, frequent, reversible changes', 'perubahan kecil yang sering dan dapat dibatalkan', 'Desain prinsip khas Operational Excellence']
    ],
    tip: {
      en: 'Operations as code + small reversible changes -> Operational Excellence',
      id: 'Operasi sebagai kode + perubahan kecil yang dapat dibatalkan -> Operational Excellence'
    }
  },
  {
    id: 'clf-d1-08',
    domain: 1,
    task: '1.2',
    source: 'https://docs.aws.amazon.com/wellarchitected/latest/framework/rel-design-principles.html',
    q: {
      en: 'Which AWS Well-Architected Framework pillar focuses on automatic failure recovery, failover testing, and horizontal scaling?',
      id: 'Pilar AWS Well-Architected Framework mana yang berfokus pada pemulihan kegagalan otomatis, pengujian failover, dan penskalaan horizontal?'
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
      id: 'Pilar Reliability menekankan pemulihan otomatis dari kegagalan, rutin menguji prosedur recovery dan failover, serta skala horizontal untuk menghilangkan single point of failure.'
    },
    wrong: [
      { en: 'Cost Optimization focuses on avoiding unnecessary spending and matching pricing models to usage rather than failover testing.', id: 'Cost Optimization berfokus menghindari biaya tak perlu dan memilih model harga, bukan uji failover.' },
      { en: 'Security focuses on protecting data, identities, and networks from unauthorized access.', id: 'Security berfokus melindungi data, identitas, dan jaringan dari akses tidak sah.' },
      { en: 'Operational Excellence focuses on running and improving daily operational procedures and deployments as code.', id: 'Operational Excellence berfokus pada prosedur operasi dan rilis sebagai kode.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['automatic failure recovery', 'pemulihan kegagalan otomatis', 'Prinsip desain pilar Reliability'],
      ['failover testing', 'pengujian failover', 'Test recovery procedures -> Reliability'],
      ['horizontal scaling', 'penskalaan horizontal', 'Menghindari single point of failure -> Reliability']
    ],
    tip: {
      en: 'Auto-recover + test recovery + scale horizontally -> Reliability',
      id: 'Pulih otomatis + uji failover + skala horizontal -> Reliability'
    }
  },
  {
    id: 'clf-d1-09',
    domain: 1,
    task: '1.2',
    source: 'https://docs.aws.amazon.com/wellarchitected/latest/framework/sus-design-principles.html',
    q: {
      en: 'Which AWS Well-Architected Framework pillar focuses on minimizing environmental impact and maximizing resource utilization for cloud workloads?',
      id: 'Pilar AWS Well-Architected Framework mana yang berfokus meminimalkan dampak lingkungan dan memaksimalkan utilisasi resource untuk beban kerja cloud?'
    },
    options: [
      { en: 'Sustainability', id: 'Sustainability' },
      { en: 'Security', id: 'Security' },
      { en: 'Reliability', id: 'Reliability' },
      { en: 'Operational Excellence', id: 'Operational Excellence' }
    ],
    answer: 0,
    why: {
      en: 'The Sustainability pillar focuses on minimizing the environmental impacts of running cloud workloads by maximizing resource utilization, choosing efficient hardware, and adopting managed services.',
      id: 'Pilar Sustainability berfokus meminimalkan dampak lingkungan dari beban kerja cloud dengan memaksimalkan utilisasi resource, memilih hardware hemat energi, dan memakai layanan terkelola.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'Security focuses on confidentiality, integrity, and access controls rather than carbon footprint reduction.', id: 'Security berfokus pada kerahasiaan, integritas, dan kontrol akses, bukan pengurangan jejak karbon.' },
      { en: 'Reliability focuses on resilience and recovery from disruptions, not energy consumption.', id: 'Reliability berfokus pada ketahanan dan pemulihan gangguan, bukan konsumsi energi.' },
      { en: 'Operational Excellence addresses automated operations and continuous process improvement rather than environmental impact.', id: 'Operational Excellence membahas otomatisasi operasi dan perbaikan proses, bukan dampak lingkungan.' }
    ],
    keywords: [
      ['minimizing environmental impact', 'meminimalkan dampak lingkungan', 'Tujuan langsung pilar Sustainability'],
      ['maximizing resource utilization', 'memaksimalkan utilisasi resource', 'Mengurangi pemborosan energi -> Sustainability']
    ],
    tip: {
      en: 'Reduce energy use / environmental impact / maximize utilization -> Sustainability',
      id: 'Kurangi konsumsi energi & dampak lingkungan -> Sustainability'
    }
  },
  {
    id: 'clf-d1-10',
    domain: 1,
    task: '1.2',
    source: 'https://docs.aws.amazon.com/wellarchitected/latest/framework/perf-design-principles.html',
    q: {
      en: 'Which AWS Well-Architected Framework pillar focuses on selecting efficient compute resources, adopting managed serverless services, and lowering user latency?',
      id: 'Pilar AWS Well-Architected Framework mana yang berfokus memilih resource komputasi yang efisien, mengadopsi layanan serverless terkelola, dan menurunkan latensi pengguna?'
    },
    options: [
      { en: 'Security', id: 'Security' },
      { en: 'Performance Efficiency', id: 'Performance Efficiency' },
      { en: 'Cost Optimization', id: 'Cost Optimization' },
      { en: 'Sustainability', id: 'Sustainability' }
    ],
    answer: 1,
    why: {
      en: 'The Performance Efficiency pillar focuses on using IT and computing resources efficiently by selecting the right resource types, adopting managed serverless architectures, and deploying close to users for low latency.',
      id: 'Pilar Performance Efficiency berfokus memakai resource komputasi secara efisien dengan memilih tipe resource yang tepat, memakai arsitektur serverless terkelola, dan deploy dekat pengguna demi latensi rendah.'
    },
    wrong: [
      { en: 'Security covers identity, encryption, and threat protection rather than workload speed and technology selection.', id: 'Security mencakup identitas, enkripsi, dan proteksi ancaman, bukan kecepatan beban kerja.' },
      { en: '', id: '' },
      { en: 'Cost Optimization centers on minimizing financial spend rather than lowering latency and selecting faster architectures.', id: 'Cost Optimization berpusat pada efisiensi biaya, bukan menurunkan latensi pengguna.' },
      { en: 'Sustainability targets energy and carbon efficiency rather than latency and compute performance.', id: 'Sustainability menargetkan efisiensi energi dan karbon, bukan latensi dan performa komputasi.' }
    ],
    keywords: [
      ['managed serverless services', 'layanan serverless terkelola', 'Prinsip Performance Efficiency'],
      ['lowering user latency', 'menurunkan latensi pengguna', 'Fokus performa -> Performance Efficiency']
    ],
    tip: {
      en: 'Serverless + right compute/storage choice + low latency -> Performance Efficiency',
      id: 'Serverless + pilih tipe resource tepat + latensi rendah -> Performance Efficiency'
    }
  },
  {
    id: 'clf-d1-11',
    domain: 1,
    task: '1.2',
    source: 'https://docs.aws.amazon.com/wellarchitected/latest/framework/sec-design-principles.html',
    q: {
      en: 'Which AWS Well-Architected Framework pillar focuses on strong identity foundations, data encryption, and enabling traceability across workloads?',
      id: 'Pilar AWS Well-Architected Framework mana yang berfokus pada fondasi identitas yang kuat, enkripsi data, dan keterlacakan aktivitas di seluruh beban kerja?'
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
      { en: 'Performance Efficiency deals with selecting efficient resource types rather than identity controls and traceability.', id: 'Performance Efficiency membahas pemilihan resource cepat, bukan kontrol identitas dan jejak audit.' }
    ],
    keywords: [
      ['strong identity foundations', 'fondasi identitas yang kuat', 'Prinsip utama pilar Security'],
      ['data encryption', 'enkripsi data', 'Protect data in transit and at rest -> Security'],
      ['enabling traceability', 'keterlacakan aktivitas', 'Enable traceability -> Security']
    ],
    tip: {
      en: 'Strong identity + encryption + traceability -> Security pillar',
      id: 'Fondasi identitas + enkripsi + jejak audit -> Pilar Security'
    }
  },
  {
    id: 'clf-d1-12',
    domain: 1,
    task: '1.2',
    source: 'https://aws.amazon.com/well-architected-tool/',
    q: {
      en: 'Which free AWS service helps teams review cloud workloads against AWS architectural best practices and track improvement plans?',
      id: 'Layanan AWS gratis mana yang membantu tim meninjau beban kerja cloud terhadap best practice arsitektur AWS dan melacak rencana perbaikan?'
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
      { en: 'AWS Pricing Calculator estimates monthly AWS charges before deployment rather than reviewing architectural best practices.', id: 'AWS Pricing Calculator menghitung estimasi tagihan bulanan sebelum deploy, bukan meninjau best practice arsitektur.' },
      { en: 'AWS CloudFormation provisions infrastructure from templates rather than assessing architectural risk.', id: 'AWS CloudFormation membuat resource dari template IaC, bukan menilai risiko arsitektur.' },
      { en: 'AWS Service Catalog distributes approved IT templates to teams rather than performing architectural reviews.', id: 'AWS Service Catalog membagikan katalog template IT resmi ke tim, bukan melakukan tinjauan arsitektur.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['review cloud workloads', 'meninjau beban kerja cloud', 'Fungsi utama AWS Well-Architected Tool'],
      ['AWS architectural best practices', 'best practice arsitektur AWS', 'Tinjauan 6 pilar gratis -> AWS Well-Architected Tool']
    ],
    tip: {
      en: 'Free self-service review of workloads against AWS best practices -> AWS Well-Architected Tool',
      id: 'Review gratis beban kerja terhadap best practice AWS -> AWS Well-Architected Tool'
    }
  },
  {
    id: 'clf-d1-13',
    domain: 1,
    task: '1.2',
    source: 'https://docs.aws.amazon.com/wellarchitected/latest/framework/cost-design-principles.html',
    q: {
      en: 'Which AWS Well-Architected Framework pillar emphasizes adopting a consumption model, attributing expenditure to teams, and avoiding unnecessary spending?',
      id: 'Pilar AWS Well-Architected Framework mana yang menekankan penerapan model konsumsi, atribusi pengeluaran ke tiap tim, dan penghindaran biaya yang tidak perlu?'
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
      ['consumption model', 'model konsumsi', 'Prinsip Adopt a consumption model -> Cost Optimization'],
      ['attributing expenditure', 'atribusi pengeluaran', 'Lacak biaya per tim -> Cost Optimization']
    ],
    tip: {
      en: 'Consumption model + attribute spend + avoid waste -> Cost Optimization',
      id: 'Model konsumsi + atribusi biaya + kurangi pemborosan -> Cost Optimization'
    }
  },
  {
    id: 'clf-d1-14',
    domain: 1,
    task: '1.3',
    source: 'https://docs.aws.amazon.com/whitepapers/latest/overview-aws-cloud-adoption-framework/foundational-capabilities.html',
    q: {
      en: 'Which group of AWS Cloud Adoption Framework (AWS CAF) perspectives focuses on strategy alignment, workforce readiness, and organizational risk controls?',
      id: 'Kelompok perspektif AWS Cloud Adoption Framework (AWS CAF) mana yang berfokus pada penyelarasan strategi, kesiapan tenaga kerja, dan kontrol risiko organisasi?'
    },
    options: [
      { en: 'Platform, Security, and Operations', id: 'Platform, Security, dan Operations' },
      { en: 'Business, People, and Governance', id: 'Business, People, dan Governance' },
      { en: 'Business, Platform, and Security', id: 'Business, Platform, dan Security' },
      { en: 'People, Governance, and Operations', id: 'People, Governance, dan Operations' }
    ],
    answer: 1,
    why: {
      en: 'AWS CAF organizes capabilities into six perspectives: three business-focused (Business, People, Governance) and three technical (Platform, Security, Operations). Strategy alignment, workforce readiness, and risk controls belong to Business, People, and Governance.',
      id: 'AWS CAF memiliki 6 perspektif: 3 fokus bisnis (Business, People, Governance) dan 3 fokus teknis (Platform, Security, Operations). Strategi, kesiapan SDM, dan kontrol risiko masuk ke Business, People, dan Governance.'
    },
    wrong: [
      { en: 'Platform, Security, and Operations are the three technical perspectives of AWS CAF, focused on architecture, protection, and running workloads.', id: 'Platform, Security, dan Operations adalah 3 perspektif teknis AWS CAF yang berfokus pada arsitektur, keamanan, dan operasional.' },
      { en: '', id: '' },
      { en: 'Platform and Security are technical perspectives rather than workforce readiness and organizational governance.', id: 'Platform dan Security adalah perspektif teknis, bukan kesiapan tenaga kerja dan tata kelola organisasi.' },
      { en: 'Operations is a technical perspective focused on running workloads reliably rather than aligning strategic investment.', id: 'Operations adalah perspektif teknis untuk menjaga keandalan operasional, bukan penyelarasan strategi.' }
    ],
    keywords: [
      ['strategy alignment', 'penyelarasan strategi', 'Fokus perspektif Business'],
      ['workforce readiness', 'kesiapan tenaga kerja', 'Fokus perspektif People'],
      ['organizational risk controls', 'kontrol risiko organisasi', 'Fokus perspektif Governance']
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
    source: 'https://docs.aws.amazon.com/prescriptive-guidance/latest/large-migration-guide/migration-strategies.html',
    q: {
      en: 'A company must exit a leased data center quickly and moves its virtual machines to Amazon EC2 without code changes. Which migration strategy is this?',
      id: 'Sebuah perusahaan harus segera keluar dari data center sewaannya dan memindahkan mesin virtual ke Amazon EC2 tanpa perubahan kode. Strategi migrasi mana ini?'
    },
    options: [
      { en: 'Refactor', id: 'Refactor' },
      { en: 'Repurchase', id: 'Repurchase' },
      { en: 'Rehost', id: 'Rehost' },
      { en: 'Retain', id: 'Retain' }
    ],
    answer: 2,
    why: {
      en: 'Rehost (also called lift-and-shift) moves applications to the cloud without code changes, making it the fastest way to meet urgent data center exit deadlines.',
      id: 'Rehost (lift-and-shift) memindahkan aplikasi langsung ke cloud tanpa ubah kode, sehingga paling cepat untuk mengejar tenggat penutupan data center.'
    },
    wrong: [
      { en: 'Refactor (re-architect) redesigns applications using cloud-native features, which requires significant time and code changes.', id: 'Refactor mendesain ulang aplikasi jadi cloud-native sehingga butuh perubahan kode dan waktu lama.' },
      { en: 'Repurchase replaces an existing application with a different commercial or SaaS product.', id: 'Repurchase mengganti aplikasi lama dengan produk komersial atau SaaS lain.' },
      { en: '', id: '' },
      { en: 'Retain keeps the application in the on-premises environment rather than migrating it now.', id: 'Retain berarti membiarkan aplikasi tetap berada di on-premises tanpa dimigrasikan dulu.' }
    ],
    keywords: [
      ['exit a leased data center quickly', 'segera keluar dari data center sewaan', 'Cocok untuk migrasi cepat Rehost'],
      ['without code changes', 'tanpa perubahan kode', 'Definisi lift-and-shift -> Rehost']
    ],
    tip: {
      en: 'Move fast as-is without code changes (lift-and-shift) -> Rehost',
      id: 'Pindah cepat apa adanya tanpa ubah kode (lift-and-shift) -> Rehost'
    }
  },
  {
    id: 'clf-d1-16',
    domain: 1,
    task: '1.3',
    source: 'https://docs.aws.amazon.com/prescriptive-guidance/latest/large-migration-guide/migration-strategies.html',
    q: {
      en: 'A company moves an application to AWS without changing its core code, but switches its self-managed database to Amazon RDS. Which migration strategy is this?',
      id: 'Sebuah perusahaan memindahkan aplikasi ke AWS tanpa mengubah kode intinya, tetapi mengganti database yang dikelola sendiri ke Amazon RDS. Strategi migrasi mana ini?'
    },
    options: [
      { en: 'Retire', id: 'Retire' },
      { en: 'Rehost', id: 'Rehost' },
      { en: 'Repurchase', id: 'Repurchase' },
      { en: 'Replatform', id: 'Replatform' }
    ],
    answer: 3,
    why: {
      en: 'Replatform (lift, tinker, and shift) makes targeted cloud optimizations, such as switching to a managed database like Amazon RDS, without rewriting the core architecture of the application.',
      id: 'Replatform (lift, tinker, and shift) melakukan optimasi cloud ringan, seperti pindah ke database terkelola Amazon RDS, tanpa menulis ulang arsitektur inti aplikasi.'
    },
    wrong: [
      { en: 'Retire means decommissioning applications that are no longer needed.', id: 'Retire berarti mematikan aplikasi yang sudah tidak terpakai.' },
      { en: 'Rehost moves both app and self-managed database as-is onto EC2 without adopting managed database services.', id: 'Rehost memindahkan aplikasi dan database apa adanya ke EC2 tanpa menggantinya ke layanan terkelola.' },
      { en: 'Repurchase means switching to a completely different SaaS product rather than running the existing application.', id: 'Repurchase berarti berpindah ke produk SaaS baru, bukan tetap menjalankan aplikasi yang lama.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['without changing its core code', 'tanpa mengubah kode intinya', 'Bukan Refactor penuh'],
      ['self-managed database to Amazon RDS', 'database mandiri ke Amazon RDS', 'Optimasi ringan -> Replatform']
    ],
    tip: {
      en: 'Keep core code + swap self-managed DB to RDS (lift-tinker-shift) -> Replatform',
      id: 'Kode inti sama + ganti DB mandiri ke RDS -> Replatform'
    }
  },
  {
    id: 'clf-d1-17',
    domain: 1,
    task: '1.3',
    source: 'https://docs.aws.amazon.com/prescriptive-guidance/latest/large-migration-guide/migration-strategies.html',
    q: {
      en: 'Which migration strategy replaces a legacy licensed on-premises application with a cloud-based SaaS subscription?',
      id: 'Strategi migrasi mana yang mengganti aplikasi on-premises berlisensi lama dengan langganan SaaS berbasis cloud?'
    },
    options: [
      { en: 'Repurchase', id: 'Repurchase' },
      { en: 'Refactor', id: 'Refactor' },
      { en: 'Relocate', id: 'Relocate' },
      { en: 'Replatform', id: 'Replatform' }
    ],
    answer: 0,
    why: {
      en: 'Repurchase (often called drop and shop) means moving from a traditional license to a different commercial product, typically a SaaS offering.',
      id: 'Repurchase (drop and shop) berarti meninggalkan software berlisensi lama dan beralih membeli atau berlangganan produk baru, biasanya berupa layanan SaaS.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'Refactor means rewriting and re-architecting your own application using cloud-native services rather than buying a SaaS tool.', id: 'Refactor berarti menulis ulang aplikasi sendiri menjadi cloud-native, bukan berlangganan SaaS.' },
      { en: 'Relocate moves workloads at the hypervisor level without changing applications.', id: 'Relocate memindahkan workload di level hypervisor tanpa mengganti aplikasi.' },
      { en: 'Replatform keeps your application while optimizing underlying components like moving a database to RDS.', id: 'Replatform tetap memakai aplikasi lama dengan optimasi komponen seperti pindah ke RDS.' }
    ],
    keywords: [
      ['legacy licensed on-premises', 'berlisensi lama di on-premises', 'Ciri strategi drop-and-shop'],
      ['cloud-based SaaS subscription', 'langganan SaaS berbasis cloud', 'Pindah ke SaaS -> Repurchase']
    ],
    tip: {
      en: 'Replace legacy software with a SaaS subscription (drop and shop) -> Repurchase',
      id: 'Ganti aplikasi lama dengan langganan SaaS -> Repurchase'
    }
  },
  {
    id: 'clf-d1-18',
    domain: 1,
    task: '1.3',
    source: 'https://docs.aws.amazon.com/dms/latest/userguide/Welcome.html',
    q: {
      en: 'Which AWS service copies existing tables and continuously replicates ongoing changes to Amazon Aurora with minimal downtime?',
      id: 'Layanan AWS mana yang menyalin tabel yang ada dan mereplikasi perubahan berkelanjutan ke Amazon Aurora dengan downtime minimal?'
    },
    options: [
      { en: 'AWS Schema Conversion Tool (AWS SCT)', id: 'AWS Schema Conversion Tool (AWS SCT)' },
      { en: 'AWS Database Migration Service (AWS DMS)', id: 'AWS Database Migration Service (AWS DMS)' },
      { en: 'AWS Application Migration Service', id: 'AWS Application Migration Service' },
      { en: 'AWS Storage Gateway', id: 'AWS Storage Gateway' }
    ],
    answer: 1,
    why: {
      en: 'AWS Database Migration Service (AWS DMS) copies database data and supports ongoing change replication so the source stays operational with minimal downtime during cutover. Schema conversion between different engines is handled separately by AWS SCT or DMS schema conversion.',
      id: 'AWS Database Migration Service (AWS DMS) menyalin data dan mendukung replikasi perubahan berkelanjutan agar sumber tetap beroperasi dengan downtime minimal saat cutover. Konversi skema antar engine berbeda ditangani terpisah oleh AWS SCT atau DMS schema conversion.'
    },
    wrong: [
      { en: 'AWS SCT converts database schemas and stored procedure code between different engines; it does not continuously replicate live table changes.', id: 'AWS SCT mengonversi skema dan kode database antar engine berbeda, bukan mereplikasi perubahan data secara berkelanjutan.' },
      { en: '', id: '' },
      { en: 'AWS Application Migration Service (also called AWS Transform MGN) rehosts physical or virtual servers to Amazon EC2 rather than performing live logical table replication to Aurora.', id: 'AWS Application Migration Service (kini juga disebut AWS Transform MGN) me-rehost server fisik atau VM ke EC2, bukan replikasi tabel database ke Aurora.' },
      { en: 'AWS Storage Gateway connects on-premises apps to cloud file, volume, or tape storage rather than replicating live relational databases.', id: 'AWS Storage Gateway adalah jembatan storage hybrid on-premises ke cloud, bukan layanan replikasi database.' }
    ],
    keywords: [
      ['continuously replicates ongoing changes', 'mereplikasi perubahan berkelanjutan', 'Replikasi data DB live -> AWS DMS'],
      ['minimal downtime', 'downtime minimal', 'Penyalinan & replikasi berkelanjutan -> AWS DMS']
    ],
    tip: {
      en: 'Copy & continuously replicate database changes with minimal downtime -> AWS DMS (Convert schema -> AWS SCT)',
      id: 'Salin & replikasi perubahan database dengan downtime minimal -> AWS DMS (Konversi skema -> AWS SCT)'
    }
  },
  {
    id: 'clf-d1-19',
    domain: 1,
    task: '1.3',
    source: 'https://docs.aws.amazon.com/mgn/latest/ug/what-is-mgn.html',
    q: {
      en: 'Which AWS service automates lift-and-shift rehosting of physical and virtual servers onto Amazon EC2 with minimal downtime?',
      id: 'Layanan AWS mana yang mengotomatiskan rehost lift-and-shift server fisik dan virtual ke Amazon EC2 dengan downtime minimal?'
    },
    options: [
      { en: 'AWS Direct Connect', id: 'AWS Direct Connect' },
      { en: 'AWS Database Migration Service (AWS DMS)', id: 'AWS Database Migration Service (AWS DMS)' },
      { en: 'AWS Application Migration Service', id: 'AWS Application Migration Service' },
      { en: 'AWS Storage Gateway', id: 'AWS Storage Gateway' }
    ],
    answer: 2,
    why: {
      en: 'AWS Application Migration Service (product docs also refer to it as AWS Transform MGN) automates lift-and-shift rehosting by continuously replicating physical or virtual servers to Amazon EC2 with minimal cutover downtime.',
      id: 'AWS Application Migration Service (dokumentasi produk kini juga menyebutnya AWS Transform MGN) mengotomatiskan rehost lift-and-shift dengan mereplikasi server fisik atau virtual ke Amazon EC2 secara berkelanjutan.'
    },
    wrong: [
      { en: 'AWS Direct Connect provides a dedicated private network link to AWS, not automated server replication and EC2 cutover.', id: 'AWS Direct Connect adalah koneksi jaringan privat ke AWS, bukan layanan replikasi server dan cutover ke EC2.' },
      { en: 'AWS DMS migrates and replicates databases rather than rehosting full physical and virtual servers to EC2.', id: 'AWS DMS untuk migrasi dan replikasi database, bukan rehost server fisik atau VM utuh ke EC2.' },
      { en: '', id: '' },
      { en: 'AWS Storage Gateway provides hybrid cloud storage access for on-premises applications rather than automated server rehosting to EC2.', id: 'AWS Storage Gateway menyediakan akses storage cloud hybrid untuk aplikasi on-premises, bukan rehost server otomatis ke EC2.' }
    ],
    keywords: [
      ['automates lift-and-shift rehosting', 'mengotomatiskan rehost lift-and-shift', 'Rehost server ke EC2 -> AWS Application Migration Service'],
      ['physical and virtual servers onto Amazon EC2', 'server fisik dan virtual ke EC2', 'Berbeda dari DMS (database) dan Storage Gateway (storage hybrid)']
    ],
    tip: {
      en: 'Automated lift-and-shift server rehosting to EC2 -> AWS Application Migration Service',
      id: 'Rehost server lift-and-shift otomatis ke EC2 -> AWS Application Migration Service'
    }
  },
  {
    id: 'clf-d1-20',
    domain: 1,
    task: '1.3',
    source: 'https://docs.aws.amazon.com/whitepapers/latest/overview-aws-cloud-adoption-framework/accelerating-business-outcomes.html',
    q: {
      en: 'Which outcome is highlighted by the AWS Cloud Adoption Framework (AWS CAF) as a core result of cloud transformation?',
      id: 'Hasil mana yang disoroti oleh AWS Cloud Adoption Framework (AWS CAF) sebagai capaian inti dari transformasi cloud?'
    },
    options: [
      { en: 'Automatic migration of legacy code to serverless', id: 'Migrasi otomatis kode legacy ke serverless' },
      { en: 'Full transfer of workload compliance to AWS', id: 'Pengalihan penuh kepatuhan beban kerja ke AWS' },
      { en: 'Fixed monthly billing across all compute services', id: 'Tagihan bulanan tetap di semua layanan komputasi' },
      { en: 'Reduced business risk and improved ESG performance', id: 'Penurunan risiko bisnis dan peningkatan kinerja ESG' }
    ],
    answer: 3,
    why: {
      en: 'AWS CAF specifically connects cloud transformation to four key business outcomes: reduced business risk, improved environmental, social, and governance (ESG) performance, increased revenue, and increased operational efficiency.',
      id: 'AWS CAF secara resmi menghubungkan transformasi cloud ke 4 hasil bisnis utama: penurunan risiko bisnis (reduced business risk), peningkatan kinerja ESG, peningkatan pendapatan (increased revenue), dan peningkatan efisiensi operasional.'
    },
    wrong: [
      { en: 'AWS CAF is an organizational guidance framework, not a tool that automatically rewrites legacy code into serverless functions.', id: 'AWS CAF adalah kerangka panduan organisasi, bukan alat yang otomatis menulis ulang kode lama menjadi serverless.' },
      { en: 'Compliance is shared between AWS and the customer; customers remain responsible for their own data and workload compliance.', id: 'Kepatuhan adalah tanggung jawab bersama; pelanggan tetap bertanggung jawab atas kepatuhan data dan aplikasinya.' },
      { en: 'AWS uses consumption-based variable pricing rather than flat fixed monthly billing across all compute services.', id: 'AWS memakai model harga variabel sesuai pemakaian, bukan tagihan tetap bulanan untuk semua layanan komputasi.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['AWS Cloud Adoption Framework (AWS CAF)', 'kerangka adopsi cloud AWS', 'Merujuk pada 4 manfaat bisnis resmi AWS CAF'],
      ['core result of cloud transformation', 'capaian inti transformasi cloud', 'Reduced risk, improved ESG, increased revenue, operational efficiency']
    ],
    tip: {
      en: 'AWS CAF outcomes: reduced business risk, improved ESG, increased revenue, operational efficiency',
      id: '4 hasil AWS CAF: risiko bisnis turun, ESG naik, revenue naik, efisiensi operasional naik'
    }
  },
  {
    id: 'clf-d1-21',
    domain: 1,
    task: '1.4',
    source: 'https://docs.aws.amazon.com/whitepapers/latest/aws-overview/six-advantages-of-cloud-computing.html',
    q: {
      en: 'Which cloud economics principle describes replacing large upfront server purchases with ongoing pay-as-you-go IT spending?',
      id: 'Prinsip ekonomi cloud mana yang menggambarkan penggantian pembelian server besar di awal dengan pengeluaran IT bayar sesuai pakai yang berkelanjutan?'
    },
    options: [
      { en: 'Trading fixed expenses for variable expenses', id: 'Mengubah biaya tetap menjadi biaya variabel' },
      { en: 'Benefiting from massive economies of scale', id: 'Mendapat manfaat economies of scale yang masif' },
      { en: 'Eliminating upfront capacity guesswork', id: 'Menghilangkan tebakan kapasitas di awal' },
      { en: 'Deploying globally across multiple Regions', id: 'Men-deploy secara global di beberapa Region' }
    ],
    answer: 0,
    why: {
      en: 'Moving from buying hardware upfront (fixed capital expense) to paying only for the cloud resources consumed (variable operating expense) is a foundational cloud economics advantage.',
      id: 'Berpindah dari membeli hardware di depan (biaya tetap/CapEx) menjadi membayar sesuai pemakaian cloud (biaya variabel/OpEx) adalah prinsip dasar ekonomi cloud.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'Economies of scale explains lower unit costs from aggregated AWS demand rather than shifting upfront purchases to variable spend.', id: 'Economies of scale menjelaskan harga satuan lebih rendah dari skala AWS, bukan pergeseran belanja awal ke biaya variabel.' },
      { en: 'Stopping capacity guesswork focuses on matching resources to demand spikes rather than changing CapEx into OpEx.', id: 'Menghilangkan tebakan kapasitas berfokus pada penyesuaian kapasitas saat lonjakan, bukan perubahan CapEx ke OpEx.' },
      { en: 'Deploying globally across Regions improves international user latency rather than describing the CapEx-to-OpEx shift.', id: 'Deploy global lintas Region menurunkan latensi pengguna internasional, bukan menjelaskan pergeseran CapEx ke OpEx.' }
    ],
    keywords: [
      ['large upfront server purchases', 'pembelian server besar di awal', 'Biaya tetap (CapEx) di on-premises'],
      ['ongoing pay-as-you-go IT spending', 'pengeluaran IT bayar sesuai pakai', 'Trade fixed expenses for variable expenses']
    ],
    tip: {
      en: 'CapEx (upfront hardware) -> OpEx (pay as you use) = Trade fixed for variable expense',
      id: 'CapEx (modal awal) -> OpEx (bayar sesuai pakai) = Ubah biaya tetap jadi variabel'
    }
  },
  {
    id: 'clf-d1-22',
    domain: 1,
    task: '1.4',
    source: 'https://docs.aws.amazon.com/compute-optimizer/latest/ug/what-is-compute-optimizer.html',
    q: {
      en: 'What is the cloud economics practice of matching Amazon EC2 instance sizes to actual workload demand to avoid overpaying?',
      id: 'Apa praktik ekonomi cloud untuk mencocokkan ukuran instance Amazon EC2 dengan kebutuhan beban kerja nyata agar tidak membayar berlebih?'
    },
    options: [
      { en: 'Economies of scale', id: 'Economies of scale' },
      { en: 'Rightsizing', id: 'Rightsizing' },
      { en: 'Consolidated billing', id: 'Consolidated billing' },
      { en: 'Elastic load balancing', id: 'Elastic load balancing' }
    ],
    answer: 1,
    why: {
      en: 'Rightsizing is the process of matching instance types and sizes to actual workload performance and capacity requirements at the lowest possible cost, often guided by AWS Compute Optimizer.',
      id: 'Rightsizing adalah proses mencocokkan ukuran dan tipe instance dengan kebutuhan pemakaian nyata agar biaya paling efisien, sering dibantu oleh AWS Compute Optimizer.'
    },
    wrong: [
      { en: 'Economies of scale refers to AWS lowering prices due to massive aggregate customer volume across its platform.', id: 'Economies of scale adalah penurunan harga oleh AWS karena skala raksasa seluruh pelanggannya.' },
      { en: '', id: '' },
      { en: 'Consolidated billing combines bills across AWS Organizations accounts for volume discounts rather than resizing underutilized instances.', id: 'Consolidated billing menggabungkan tagihan akun di AWS Organizations demi diskon volume, bukan menyesuaikan ukuran instance.' },
      { en: 'Elastic load balancing distributes incoming traffic across targets rather than adjusting instance sizes to reduce waste.', id: 'Elastic load balancing membagi traffic masuk ke target, bukan mengecilkan ukuran instance yang terlalu besar.' }
    ],
    keywords: [
      ['matching Amazon EC2 instance sizes', 'mencocokkan ukuran instance EC2', 'Menyesuaikan tipe & ukuran instance -> Rightsizing'],
      ['actual workload demand', 'kebutuhan beban kerja nyata', 'Hindari over-provisioning -> Rightsizing']
    ],
    tip: {
      en: 'Match over-provisioned instances to real usage -> Rightsizing (Compute Optimizer)',
      id: 'Sesuaikan ukuran instance yang kebesaran ke pemakaian nyata -> Rightsizing'
    }
  },
  {
    id: 'clf-d1-23',
    domain: 1,
    task: '1.4',
    source: 'https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/dedicated-hosts-overview.html',
    q: {
      en: 'A company wants to reuse existing per-socket software licenses on AWS with visibility into underlying physical servers. Which Amazon EC2 purchasing option meets this need?',
      id: 'Sebuah perusahaan ingin memakai ulang lisensi software per-socket yang sudah dimilikinya di AWS dengan visibilitas ke server fisik dasarnya. Opsi pembelian Amazon EC2 mana yang memenuhi kebutuhan ini?'
    },
    options: [
      { en: 'Amazon EC2 Spot Instances', id: 'Amazon EC2 Spot Instances' },
      { en: 'Amazon EC2 On-Demand Instances', id: 'Amazon EC2 On-Demand Instances' },
      { en: 'Amazon EC2 Dedicated Hosts', id: 'Amazon EC2 Dedicated Hosts' },
      { en: 'Amazon EC2 Reserved Instances', id: 'Amazon EC2 Reserved Instances' }
    ],
    answer: 2,
    why: {
      en: 'Amazon EC2 Dedicated Hosts provide physical servers dedicated to your use with visibility into sockets and physical cores, enabling Bring Your Own License (BYOL) compliance (which can also be tracked with AWS License Manager).',
      id: 'Amazon EC2 Dedicated Hosts menyediakan server fisik khusus dengan visibilitas ke socket dan core fisik sehingga mendukung aturan Bring Your Own License (BYOL), yang juga dapat dilacak dengan AWS License Manager.'
    },
    wrong: [
      { en: 'Spot Instances run on shared multi-tenant capacity and can be interrupted, so they do not support per-socket BYOL licensing.', id: 'Spot Instances berjalan di kapasitas bersama dan bisa diinterupsi, sehingga tidak mendukung lisensi BYOL per-socket.' },
      { en: 'On-Demand Instances default to shared tenancy without exposing physical socket and core counts for per-socket licensing.', id: 'On-Demand Instances memakai tenancy bersama secara default tanpa menampilkan jumlah socket dan core fisik untuk lisensi per-socket.' },
      { en: '', id: '' },
      { en: 'Reserved Instances provide a billing discount for steady usage rather than exposing dedicated physical host sockets for BYOL.', id: 'Reserved Instances memberikan diskon tagihan untuk pemakaian stabil, bukan menyediakan visibilitas socket server fisik untuk BYOL.' }
    ],
    keywords: [
      ['reuse existing per-socket software licenses', 'memakai ulang lisensi software per-socket', 'Strategi Bring Your Own License (BYOL) butuh Dedicated Hosts'],
      ['visibility into underlying physical servers', 'visibilitas ke server fisik dasarnya', 'Ciri khas Amazon EC2 Dedicated Hosts']
    ],
    tip: {
      en: 'Reuse per-socket/per-core licenses + physical server visibility -> Amazon EC2 Dedicated Hosts',
      id: 'Pakai ulang lisensi per-socket/core + visibilitas server fisik -> Amazon EC2 Dedicated Hosts'
    }
  },
  {
    id: 'clf-d1-24',
    domain: 1,
    task: '1.4',
    source: 'https://aws.amazon.com/economics/',
    q: {
      en: 'Which facility expenses should be included alongside server purchase costs in an on-premises Total Cost of Ownership (TCO) analysis?',
      id: 'Biaya fasilitas mana yang harus disertakan bersama harga beli server dalam analisis Total Cost of Ownership (TCO) on-premises?'
    },
    options: [
      { en: 'AWS Support fees and data transfer charges', id: 'Biaya AWS Support dan tarif transfer data' },
      { en: 'CloudFront edge caching and DNS query fees', id: 'Biaya caching edge CloudFront dan query DNS' },
      { en: 'Third-party SaaS subscriptions on AWS', id: 'Langganan SaaS pihak ketiga di AWS' },
      { en: 'Power, cooling, real estate, and maintenance', id: 'Listrik, pendingin, sewa ruang, dan perawatan' }
    ],
    answer: 3,
    why: {
      en: 'True on-premises TCO includes far more than server purchase prices: facility real estate, electricity, cooling, physical security, networking equipment, and ongoing maintenance labor.',
      id: 'Perhitungan TCO on-premises yang akurat mencakup lebih dari sekadar harga beli server: sewa ruang, listrik, pendingin, keamanan fisik, perangkat jaringan, dan biaya perawatan operasional.'
    },
    wrong: [
      { en: 'AWS Support and AWS data transfer are cloud operating expenses, not on-premises facility costs.', id: 'AWS Support dan transfer data AWS adalah biaya operasional cloud, bukan biaya fasilitas on-premises.' },
      { en: 'CloudFront caching and DNS query fees are AWS cloud networking costs rather than on-premises data center expenses.', id: 'Biaya caching CloudFront dan query DNS adalah biaya jaringan cloud AWS, bukan biaya data center on-premises.' },
      { en: 'Third-party SaaS subscriptions on AWS are cloud software charges rather than on-premises facility overhead.', id: 'Langganan SaaS pihak ketiga di AWS adalah biaya software cloud, bukan beban fasilitas on-premises.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['on-premises Total Cost of Ownership (TCO)', 'Total Cost of Ownership (TCO) on-premises', 'Harus menghitung seluruh biaya fasilitas di luar harga server'],
      ['facility expenses', 'biaya fasilitas', 'Listrik, pendingin, sewa ruang, dan perawatan']
    ],
    tip: {
      en: 'On-prem TCO beyond server price = power + cooling + real estate + maintenance',
      id: 'TCO on-prem di luar harga server = listrik + pendingin + ruang + perawatan'
    }
  },
  {
    id: 'clf-d1-25',
    domain: 1,
    task: '1.4',
    source: 'https://docs.aws.amazon.com/whitepapers/latest/aws-overview/six-advantages-of-cloud-computing.html',
    q: {
      en: 'Which cloud economics benefit enables AWS to offer lower pay-as-you-go prices by aggregating usage across millions of customers?',
      id: 'Manfaat ekonomi cloud mana yang memungkinkan AWS menawarkan harga pay-as-you-go lebih rendah dengan menggabungkan pemakaian jutaan pelanggan?'
    },
    options: [
      { en: 'Economies of scale', id: 'Economies of scale' },
      { en: 'Dedicated physical tenancy', id: 'Dedicated physical tenancy' },
      { en: 'Global edge distribution', id: 'Global edge distribution' },
      { en: 'Automated workload scaling', id: 'Automated workload scaling' }
    ],
    answer: 0,
    why: {
      en: 'By aggregating demand from millions of customers worldwide, AWS achieves massive economies of scale in hardware purchasing and operations, translating into lower pay-as-you-go prices.',
      id: 'Dengan menggabungkan kebutuhan jutaan pelanggan di seluruh dunia, AWS mencapai economies of scale besar-besaran dalam pengadaan hardware dan operasional sehingga harga pay-as-you-go lebih rendah.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'Dedicated physical tenancy isolates hardware for one customer and typically costs more than shared multi-tenant infrastructure.', id: 'Dedicated physical tenancy mengisolasi hardware untuk satu pelanggan dan biasanya lebih mahal daripada infrastruktur bersama.' },
      { en: 'Global edge distribution lowers content delivery latency for end users rather than reducing unit pricing via aggregate customer volume.', id: 'Distribusi edge global menurunkan latensi pengiriman konten, bukan menurunkan harga satuan lewat skala pemakaian jutaan pelanggan.' },
      { en: 'Automated workload scaling matches capacity to traffic changes rather than explaining AWS platform-wide unit price reductions.', id: 'Penskalaan otomatis menyesuaikan kapasitas dengan traffic, bukan menjelaskan penurunan harga satuan dari skala platform AWS.' }
    ],
    keywords: [
      ['lower pay-as-you-go prices', 'harga pay-as-you-go lebih rendah', 'Hasil dari skala ekonomi'],
      ['aggregating usage across millions of customers', 'menggabungkan pemakaian jutaan pelanggan', 'Definisi Economies of scale']
    ],
    tip: {
      en: 'Millions of customers aggregated -> lower unit costs = Economies of scale',
      id: 'Gabungan jutaan pelanggan -> biaya satuan turun = Economies of scale'
    }
  },
  {
    id: 'clf-d1-26',
    domain: 1,
    task: '1.4',
    source: 'https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/Welcome.html',
    q: {
      en: 'A team replaces manual server setup with automated AWS CloudFormation templates. What is a primary operational and economic benefit of this automation?',
      id: 'Sebuah tim mengganti konfigurasi server manual dengan template AWS CloudFormation otomatis. Apa manfaat operasional dan ekonomi utama dari otomatisasi ini?'
    },
    options: [
      { en: 'Eliminating IAM permissions for deployments', id: 'Menghilangkan kebutuhan izin IAM untuk deployment' },
      { en: 'Reducing human error and repetitive labor', id: 'Mengurangi human error dan pekerjaan manual berulang' },
      { en: 'Removing charges for outbound data transfer', id: 'Menghapus biaya transfer data keluar ke internet' },
      { en: 'Converting On-Demand instances to Spot pricing', id: 'Mengubah instance On-Demand menjadi harga Spot' }
    ],
    answer: 1,
    why: {
      en: 'Automating infrastructure provisioning with AWS CloudFormation templates reduces costly configuration mistakes (human error), lowers manual labor costs, and enables fast, repeatable deployments.',
      id: 'Mengotomatiskan penyediaan infrastruktur dengan template AWS CloudFormation mengurangi kesalahan konfigurasi manual (human error), menekan biaya tenaga kerja, dan memungkinkan deployment berulang yang cepat.'
    },
    wrong: [
      { en: 'Automated tools like AWS CloudFormation still operate strictly under IAM permissions.', id: 'Alat otomatis seperti AWS CloudFormation tetap berjalan mengikuti izin IAM.' },
      { en: '', id: '' },
      { en: 'Outbound data transfer to the internet remains billed according to AWS data transfer pricing.', id: 'Transfer data keluar ke internet tetap dikenakan biaya sesuai tarif data transfer AWS.' },
      { en: 'CloudFormation deploys whatever pricing model you specify; it does not automatically convert On-Demand to Spot.', id: 'CloudFormation men-deploy model harga sesuai template, tidak otomatis mengubah On-Demand menjadi Spot.' }
    ],
    keywords: [
      ['replaces manual server setup', 'mengganti konfigurasi server manual', 'Manfaat otomatisasi infrastruktur'],
      ['AWS CloudFormation templates', 'template AWS CloudFormation', 'Mengurangi human error & kerja manual berulang']
    ],
    tip: {
      en: 'Automation with CloudFormation -> less human error + lower labor cost + repeatable speed',
      id: 'Otomatisasi dengan CloudFormation -> minim error + hemat tenaga + cepat & repeatable'
    }
  },

  // ===================== DOMAIN 2: Security and Compliance (32 questions) =====================
  {
    id: 'clf-d2-01',
    domain: 2,
    task: '2.1',
    source: 'https://aws.amazon.com/compliance/shared-responsibility-model/',
    q: {
      en: 'Under the AWS Shared Responsibility Model, which security task is strictly the responsibility of AWS ("Security OF the Cloud")?',
      id: 'Dalam AWS Shared Responsibility Model, tugas keamanan mana yang sepenuhnya menjadi tanggung jawab AWS ("Security OF the Cloud")?'
    },
    options: [
      { en: 'Configuring Amazon S3 bucket access policies', id: 'Mengatur kebijakan akses bucket Amazon S3' },
      { en: 'Patching the guest operating system on Amazon EC2', id: 'Memasang patch sistem operasi tamu pada Amazon EC2' },
      { en: 'Securing physical data centers and host hardware', id: 'Mengamankan data center fisik dan hardware host' },
      { en: 'Enabling multi-factor authentication for IAM users', id: 'Mengaktifkan multi-factor authentication untuk user IAM' }
    ],
    answer: 2,
    why: {
      en: 'AWS is responsible for "Security OF the Cloud," which includes physical security of data centers, server hardware, global networking infrastructure, and the virtualization layer.',
      id: 'AWS bertanggung jawab atas "Security OF the Cloud", termasuk keamanan fisik data center, hardware server, infrastruktur jaringan global, dan lapisan virtualisasi.'
    },
    wrong: [
      { en: 'S3 bucket policies and data access permissions are customer responsibilities ("Security IN the Cloud").', id: 'Kebijakan bucket S3 dan izin data adalah tanggung jawab pelanggan ("Security IN the Cloud").' },
      { en: 'Patching the guest operating system on Amazon EC2 instances is always the customer responsibility.', id: 'Patching sistem operasi tamu pada instance Amazon EC2 selalu menjadi tanggung jawab pelanggan.' },
      { en: '', id: '' },
      { en: 'Managing IAM users and enabling MFA are customer identity responsibilities.', id: 'Mengelola user IAM dan mengaktifkan MFA adalah tanggung jawab identitas milik pelanggan.' }
    ],
    keywords: [
      ['Shared Responsibility Model', 'model tanggung jawab bersama', 'Memisahkan Security OF vs IN the Cloud'],
      ['Security OF the Cloud', 'keamanan DARI cloud', 'Mencakup fisik data center, hardware, jaringan global, dan hypervisor']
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
    source: 'https://aws.amazon.com/compliance/shared-responsibility-model/',
    q: {
      en: 'When running workloads on Amazon EC2, which task is the customer duty under the AWS Shared Responsibility Model?',
      id: 'Saat menjalankan beban kerja di Amazon EC2, tugas mana yang menjadi kewajiban pelanggan dalam AWS Shared Responsibility Model?'
    },
    options: [
      { en: 'Maintaining physical data center security', id: 'Menjaga keamanan fisik data center' },
      { en: 'Replacing failed host server hardware', id: 'Mengganti hardware server host yang rusak' },
      { en: 'Updating the virtualization hypervisor', id: 'Memperbarui hypervisor virtualisasi' },
      { en: 'Patching the guest operating system', id: 'Memasang patch sistem operasi tamu' }
    ],
    answer: 3,
    why: {
      en: 'Amazon EC2 is an infrastructure service where the customer manages everything inside the instance, including guest OS updates, installed applications, and security group firewall rules.',
      id: 'Amazon EC2 adalah layanan infrastruktur di mana pelanggan mengelola seluruh isi di dalam instance, termasuk pembaruan guest OS, aplikasi, dan aturan firewall security group.'
    },
    wrong: [
      { en: 'Physical data center security is strictly an AWS responsibility under Security OF the Cloud.', id: 'Keamanan fisik data center sepenuhnya tanggung jawab AWS di bawah Security OF the Cloud.' },
      { en: 'Replacing failed physical host hardware is managed entirely by AWS.', id: 'Penggantian hardware server host fisik yang rusak sepenuhnya dikelola AWS.' },
      { en: 'AWS maintains and updates the virtualization hypervisor layer beneath EC2.', id: 'AWS merawat dan memperbarui lapisan hypervisor virtualisasi di bawah EC2.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['workloads on Amazon EC2', 'beban kerja di Amazon EC2', 'Pelanggan kelola guest OS, aplikasi, dan firewall'],
      ['customer duty', 'kewajiban pelanggan', 'Patching guest OS pada EC2 adalah tugas pelanggan']
    ],
    tip: {
      en: 'Amazon EC2 -> Customer patches guest OS & configures security groups',
      id: 'Amazon EC2 -> Pelanggan patch guest OS & atur security group'
    }
  },
  {
    id: 'clf-d2-03',
    domain: 2,
    task: '2.1',
    source: 'https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/UsingWithRDS.html',
    q: {
      en: 'When using a managed Amazon RDS instance instead of self-hosting on Amazon EC2, which task shifts to AWS?',
      id: 'Saat memakai instance Amazon RDS terkelola alih-alih mengelola sendiri di Amazon EC2, tugas mana yang berpindah ke AWS?'
    },
    options: [
      { en: 'Patching the underlying operating system', id: 'Memasang patch sistem operasi di bawahnya' },
      { en: 'Designing application tables and schemas', id: 'Merancang tabel dan skema aplikasi' },
      { en: 'Managing user permissions and passwords', id: 'Mengelola izin pengguna dan kata sandi' },
      { en: 'Choosing encryption and backup policies', id: 'Memilih kebijakan enkripsi dan backup' }
    ],
    answer: 0,
    why: {
      en: 'On a managed Amazon RDS instance, AWS takes over patching the underlying operating system and hardware maintenance, while the customer still manages database schemas, user access, encryption choices, and backup policies.',
      id: 'Pada instance Amazon RDS terkelola, AWS mengambil alih patching sistem operasi dasar dan perawatan hardware, sedangkan pelanggan tetap mengelola skema, akses pengguna, enkripsi, dan kebijakan backup.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'Customers always design and maintain their own application schemas and data models in Amazon RDS.', id: 'Pelanggan selalu merancang dan merawat skema serta model data aplikasinya sendiri di Amazon RDS.' },
      { en: 'Database accounts, IAM authentication, and user permissions remain the customer responsibility.', id: 'Akun database, autentikasi IAM, dan izin pengguna tetap menjadi tanggung jawab pelanggan.' },
      { en: 'Customers decide whether to enable encryption and configure backup retention windows in RDS.', id: 'Pelanggan sendiri yang menentukan aktivasi enkripsi serta masa retensi backup di RDS.' }
    ],
    keywords: [
      ['managed Amazon RDS instance', 'instance Amazon RDS terkelola', 'Layanan terkelola menggeser tugas OS ke AWS'],
      ['task shifts to AWS', 'tugas berpindah ke AWS', 'Di RDS, AWS mengelola patching OS dasar & hardware']
    ],
    tip: {
      en: 'Amazon RDS -> AWS patches underlying OS & hardware; customer owns schema, access & encryption',
      id: 'Amazon RDS -> AWS patch OS dasar & hardware; pelanggan urus skema, akses & enkripsi'
    }
  },
  {
    id: 'clf-d2-04',
    domain: 2,
    task: '2.1',
    source: 'https://docs.aws.amazon.com/lambda/latest/dg/lambda-security.html',
    q: {
      en: 'Under the AWS Shared Responsibility Model, which task remains the customer responsibility when using AWS Lambda?',
      id: 'Dalam AWS Shared Responsibility Model, tugas mana yang tetap menjadi tanggung jawab pelanggan saat menggunakan AWS Lambda?'
    },
    options: [
      { en: 'Patching the underlying host servers', id: 'Memasang patch server host di bawahnya' },
      { en: 'Securing function code and IAM roles', id: 'Mengamankan kode fungsi dan IAM role' },
      { en: 'Securing physical data center access', id: 'Mengamankan akses fisik data center' },
      { en: 'Updating the underlying host operating system', id: 'Memperbarui sistem operasi host di bawahnya' }
    ],
    answer: 1,
    why: {
      en: 'With AWS Lambda, AWS manages the underlying physical servers, host operating system, and managed runtimes, while the customer remains responsible for securing function code, dependencies, IAM roles, and application data.',
      id: 'Pada AWS Lambda, AWS mengelola server fisik, sistem operasi host, dan managed runtime di bawahnya, sedangkan pelanggan tetap bertanggung jawab atas keamanan kode fungsi, library, IAM role, dan data aplikasi.'
    },
    wrong: [
      { en: 'AWS manages and patches the underlying physical host servers for AWS Lambda.', id: 'AWS yang mengelola dan mem-patch server host fisik di bawah AWS Lambda.' },
      { en: '', id: '' },
      { en: 'Physical data center access controls are inherited controls managed solely by AWS.', id: 'Kontrol akses fisik data center adalah kontrol bawaan yang sepenuhnya dikelola AWS.' },
      { en: 'AWS maintains and updates the underlying host operating system for Lambda execution environments.', id: 'AWS merawat dan memperbarui sistem operasi host di lingkungan eksekusi Lambda.' }
    ],
    keywords: [
      ['using AWS Lambda', 'menggunakan AWS Lambda', 'AWS urus infra & OS host; pelanggan urus kode, IAM, data'],
      ['customer responsibility', 'tanggung jawab pelanggan', 'Kode fungsi dan IAM role selalu milik pelanggan']
    ],
    tip: {
      en: 'AWS Lambda -> AWS manages host OS & infra; customer owns code, IAM roles & data',
      id: 'AWS Lambda -> AWS urus OS host & infra; pelanggan urus kode, IAM role & data'
    }
  },
  {
    id: 'clf-d2-05',
    domain: 2,
    task: '2.1',
    source: 'https://aws.amazon.com/compliance/shared-responsibility-model/',
    q: {
      en: 'Which activity is classified as a shared control between AWS and the customer under the Shared Responsibility Model?',
      id: 'Aktivitas mana yang diklasifikasikan sebagai shared control (kontrol bersama) antara AWS dan pelanggan dalam Shared Responsibility Model?'
    },
    options: [
      { en: 'Physical security of data center rooms', id: 'Keamanan fisik ruang data center' },
      { en: 'Classifying sensitive data in Amazon S3', id: 'Mengklasifikasikan data sensitif di Amazon S3' },
      { en: 'Patch management and awareness training', id: 'Manajemen patch dan pelatihan kesadaran keamanan' },
      { en: 'Maintaining global fiber backbone links', id: 'Merawat jalur fiber tulang punggung global' }
    ],
    answer: 2,
    why: {
      en: 'Shared controls apply to both AWS and the customer in separate contexts: Patch Management (AWS patches infrastructure; customer patches guest OS and apps), Configuration Management, and Awareness & Training (each trains its own staff).',
      id: 'Shared controls berlaku bagi AWS dan pelanggan di lapisan masing-masing: Patch Management (AWS patch infrastruktur; pelanggan patch guest OS dan aplikasi), Configuration Management, serta Awareness & Training (masing-masing melatih stafnya).'
    },
    wrong: [
      { en: 'Physical data center security is an inherited control owned solely by AWS.', id: 'Keamanan fisik data center adalah inherited control yang sepenuhnya ditangani AWS.' },
      { en: 'Classifying customer data in Amazon S3 is a customer-specific control owned solely by the customer.', id: 'Klasifikasi data pelanggan di Amazon S3 adalah kontrol khusus milik pelanggan sendiri.' },
      { en: '', id: '' },
      { en: 'Global fiber backbone maintenance is strictly an AWS responsibility under Security OF the Cloud.', id: 'Perawatan jalur fiber global sepenuhnya tanggung jawab AWS di bawah Security OF the Cloud.' }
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
    source: 'https://aws.amazon.com/compliance/shared-responsibility-model/',
    q: {
      en: 'In the AWS Shared Responsibility Model, what type of control are physical data center locks and fire suppression?',
      id: 'Dalam AWS Shared Responsibility Model, termasuk jenis kontrol apakah kunci pintu fisik data center dan sistem pemadam kebakaran?'
    },
    options: [
      { en: 'Customer-specific control', id: 'Customer-specific control' },
      { en: 'Application-layer control', id: 'Application-layer control' },
      { en: 'Shared control', id: 'Shared control' },
      { en: 'Inherited control', id: 'Inherited control' }
    ],
    answer: 3,
    why: {
      en: 'Physical and environmental controls, such as door locks, security guards, fire suppression, and climate control, are Inherited Controls that customers fully inherit from AWS.',
      id: 'Kontrol fisik dan lingkungan, seperti kunci pintu, penjagaan, pemadam kebakaran, dan pendingin ruangan, adalah Inherited Controls yang sepenuhnya diwarisi pelanggan dari AWS.'
    },
    wrong: [
      { en: 'Customer-specific controls are implemented solely by the customer, such as encrypting data inside an application.', id: 'Customer-specific controls diterapkan sepenuhnya oleh pelanggan, seperti enkripsi di dalam aplikasi.' },
      { en: 'Fire suppression and door locks are physical facility controls, not application-layer software controls.', id: 'Pemadam kebakaran dan kunci pintu adalah kontrol fasilitas fisik, bukan lapisan aplikasi.' },
      { en: 'Customers do not share physical access duties in AWS data centers; these controls are fully inherited from AWS.', id: 'Pelanggan tidak berbagi tugas akses fisik di data center AWS; kontrol ini 100% diwarisi dari AWS.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['physical data center locks and fire suppression', 'kunci fisik data center & pemadam api', 'Contoh klasik kontrol fisik & lingkungan'],
      ['type of control', 'jenis kontrol', 'Kontrol fisik & lingkungan -> Inherited control']
    ],
    tip: {
      en: 'Physical & environmental controls (locks, guards, fire suppression) -> Inherited controls',
      id: 'Kontrol fisik & lingkungan (kunci, penjaga, pemadam api) -> Inherited controls'
    }
  },
  {
    id: 'clf-d2-07',
    domain: 2,
    task: '2.1',
    source: 'https://docs.aws.amazon.com/AmazonS3/latest/userguide/security.html',
    q: {
      en: 'When storing files in Amazon S3, which security task is the customer responsibility under the Shared Responsibility Model?',
      id: 'Saat menyimpan file di Amazon S3, tugas keamanan mana yang menjadi tanggung jawab pelanggan dalam Shared Responsibility Model?'
    },
    options: [
      { en: 'Configuring bucket policies and access permissions', id: 'Mengatur bucket policy dan izin akses' },
      { en: 'Securing physical storage drives in data centers', id: 'Mengamankan drive penyimpanan fisik di data center' },
      { en: 'Replacing failed disks inside S3 storage racks', id: 'Mengganti disk rusak di dalam rak storage S3' },
      { en: 'Maintaining the underlying S3 storage hardware', id: 'Merawat hardware penyimpanan S3 di bawahnya' }
    ],
    answer: 0,
    why: {
      en: 'Amazon S3 is a managed storage service: AWS secures the underlying storage hardware and software platform, while the customer is responsible for data classification, bucket policies, IAM access permissions, and encryption settings.',
      id: 'Amazon S3 adalah layanan penyimpanan terkelola: AWS mengamankan hardware dan platform S3 di bawahnya, sedangkan pelanggan bertanggung jawab atas klasifikasi data, bucket policy, izin akses IAM, dan pengaturan enkripsi.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'Securing physical storage drives inside AWS data centers is strictly an AWS responsibility.', id: 'Mengamankan drive penyimpanan fisik di data center AWS sepenuhnya tanggung jawab AWS.' },
      { en: 'Replacing failed storage disks and hardware decommissioning are managed solely by AWS.', id: 'Penggantian disk rusak dan pemusnahan hardware sepenuhnya dikelola AWS.' },
      { en: 'Maintaining the underlying S3 storage hardware is part of AWS Security OF the Cloud.', id: 'Merawat hardware penyimpanan S3 di bawahnya termasuk tanggung jawab AWS (Security OF the Cloud).' }
    ],
    keywords: [
      ['storing files in Amazon S3', 'menyimpan file di Amazon S3', 'AWS urus hardware S3; pelanggan urus akses & enkripsi'],
      ['customer responsibility', 'tanggung jawab pelanggan', 'Bucket policy dan izin akses adalah milik pelanggan']
    ],
    tip: {
      en: 'Amazon S3 -> AWS secures storage hardware; customer controls bucket policies, permissions & encryption',
      id: 'Amazon S3 -> AWS amankan hardware storage; pelanggan atur bucket policy, izin & enkripsi'
    }
  },
  {
    id: 'clf-d2-08',
    domain: 2,
    task: '2.1',
    source: 'https://aws.amazon.com/compliance/shared-responsibility-model/',
    q: {
      en: 'A company stores data on Amazon EBS volumes. Under the AWS Shared Responsibility Model, which task is handled by AWS?',
      id: 'Sebuah perusahaan menyimpan data di volume Amazon EBS. Dalam AWS Shared Responsibility Model, tugas mana yang ditangani oleh AWS?'
    },
    options: [
      { en: 'Encrypting data stored on the volumes', id: 'Mengenkripsi data yang disimpan di volume' },
      { en: 'Destroying storage drives at end of life', id: 'Menghancurkan drive penyimpanan di akhir masa pakai' },
      { en: 'Managing user access to the volumes', id: 'Mengelola akses pengguna ke volume tersebut' },
      { en: 'Creating and retaining volume snapshots', id: 'Membuat dan menyimpan snapshot volume' }
    ],
    answer: 1,
    why: {
      en: 'Physical media disposal and hardware decommissioning at end of life are completely handled by AWS as part of Security OF the Cloud.',
      id: 'Pemusnahan media penyimpanan fisik dan hardware di akhir masa pakainya sepenuhnya ditangani oleh AWS sebagai bagian dari Security OF the Cloud.'
    },
    wrong: [
      { en: 'Customers choose whether to enable EBS encryption and manage their encryption keys.', id: 'Pelanggan sendiri yang memilih aktivasi enkripsi EBS dan mengelola kunci enkripsinya.' },
      { en: '', id: '' },
      { en: 'Managing IAM policies and user access to EBS volumes is a customer responsibility.', id: 'Mengelola kebijakan IAM dan akses pengguna ke volume EBS adalah tanggung jawab pelanggan.' },
      { en: 'Scheduling and retaining EBS snapshots for backup is controlled by the customer.', id: 'Menjadwalkan dan menyimpan snapshot EBS untuk backup adalah kendali pelanggan.' }
    ],
    keywords: [
      ['Amazon EBS volumes', 'volume Amazon EBS', 'Bedakan kontrol data pelanggan vs hardware fisik AWS'],
      ['handled by AWS', 'ditangani oleh AWS', 'Pemusnahan drive fisik -> tanggung jawab AWS']
    ],
    tip: {
      en: 'Physical hardware & storage drive destruction at end of life -> 100% AWS',
      id: 'Pemusnahan hardware & drive fisik di akhir masa pakai -> 100% tanggung jawab AWS'
    }
  },
  {
    id: 'clf-d2-09',
    domain: 2,
    task: '2.2',
    source: 'https://docs.aws.amazon.com/artifact/latest/ug/what-is-aws-artifact.html',
    q: {
      en: 'Which AWS service provides on-demand access to AWS compliance reports and online agreements such as a HIPAA BAA?',
      id: 'Layanan AWS mana yang menyediakan akses on-demand ke laporan kepatuhan AWS serta perjanjian online seperti HIPAA BAA?'
    },
    options: [
      { en: 'AWS Trusted Advisor', id: 'AWS Trusted Advisor' },
      { en: 'AWS Config', id: 'AWS Config' },
      { en: 'AWS Artifact', id: 'AWS Artifact' },
      { en: 'AWS Security Hub', id: 'AWS Security Hub' }
    ],
    answer: 2,
    why: {
      en: 'AWS Artifact is the self-service portal for downloading AWS security and compliance reports (such as SOC, ISO, and PCI) and accepting AWS agreements such as the HIPAA Business Associate Addendum (BAA).',
      id: 'AWS Artifact adalah portal mandiri untuk mengunduh laporan keamanan dan kepatuhan AWS (seperti SOC, ISO, PCI) serta meninjau dan menerima perjanjian AWS seperti HIPAA BAA.'
    },
    wrong: [
      { en: 'AWS Trusted Advisor checks your account against best practices rather than providing downloadable AWS compliance reports or BAA agreements.', id: 'AWS Trusted Advisor memeriksa akun terhadap best practice, bukan menyediakan unduhan laporan kepatuhan AWS atau perjanjian BAA.' },
      { en: 'AWS Config records and evaluates resource configuration changes rather than hosting compliance agreements.', id: 'AWS Config merekam dan mengevaluasi perubahan konfigurasi resource, bukan portal dokumen perjanjian kepatuhan.' },
      { en: '', id: '' },
      { en: 'AWS Security Hub aggregates security findings and runs posture checks rather than providing downloadable audit reports or BAA agreements.', id: 'AWS Security Hub mengumpulkan temuan keamanan akun, bukan menyediakan laporan audit SOC/ISO atau BAA.' }
    ],
    keywords: [
      ['AWS compliance reports', 'laporan kepatuhan AWS', 'AWS Artifact Reports'],
      ['online agreements such as a HIPAA BAA', 'perjanjian online seperti HIPAA BAA', 'AWS Artifact Agreements']
    ],
    tip: {
      en: 'Download AWS compliance reports (SOC/ISO/PCI) + accept Agreements (BAA) -> AWS Artifact',
      id: 'Unduh laporan kepatuhan AWS (SOC/ISO/PCI) + setujui Agreements (BAA) -> AWS Artifact'
    }
  },
  {
    id: 'clf-d2-10',
    domain: 2,
    task: '2.2',
    source: 'https://docs.aws.amazon.com/awscloudtrail/latest/userguide/cloudtrail-user-guide.html',
    q: {
      en: 'Which AWS service records user activity and account actions so teams can audit who made changes?',
      id: 'Layanan AWS mana yang mencatat aktivitas pengguna dan tindakan di akun sehingga tim dapat mengaudit siapa yang membuat perubahan?'
    },
    options: [
      { en: 'Amazon CloudWatch', id: 'Amazon CloudWatch' },
      { en: 'Amazon Inspector', id: 'Amazon Inspector' },
      { en: 'Amazon GuardDuty', id: 'Amazon GuardDuty' },
      { en: 'AWS CloudTrail', id: 'AWS CloudTrail' }
    ],
    answer: 3,
    why: {
      en: 'AWS CloudTrail logs user activity and account actions across the AWS Management Console, CLI, and SDKs, recording who made a change, when it occurred, and which resource was affected.',
      id: 'AWS CloudTrail mencatat aktivitas pengguna dan tindakan akun di AWS Management Console, CLI, dan SDK, termasuk siapa yang membuat perubahan, kapan terjadi, dan resource mana yang terdampak.'
    },
    wrong: [
      { en: 'Amazon CloudWatch monitors performance metrics, application logs, and operational alarms rather than user activity audit trails.', id: 'Amazon CloudWatch memantau metrik performa, log aplikasi, dan alarm operasional, bukan jejak audit aktivitas pengguna.' },
      { en: 'Amazon Inspector scans EC2 instances, container images, and Lambda functions for software vulnerabilities.', id: 'Amazon Inspector memindai kerentanan software di EC2, ECR, dan Lambda.' },
      { en: 'Amazon GuardDuty analyzes telemetry to alert on threats rather than serving as the primary account activity audit log.', id: 'Amazon GuardDuty menganalisis telemetri untuk mendeteksi ancaman, bukan pencatat utama riwayat aktivitas audit akun.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['records user activity', 'mencatat aktivitas pengguna', 'Audit "siapa melakukan apa" -> AWS CloudTrail'],
      ['audit who made changes', 'mengaudit siapa yang membuat perubahan', 'Fungsi inti AWS CloudTrail']
    ],
    tip: {
      en: 'Audit who performed actions in your AWS account -> AWS CloudTrail',
      id: 'Audit siapa melakukan tindakan apa di akun AWS -> AWS CloudTrail'
    }
  },
  {
    id: 'clf-d2-11',
    domain: 2,
    task: '2.2',
    source: 'https://docs.aws.amazon.com/config/latest/developerguide/WhatIsConfig.html',
    q: {
      en: 'Which AWS service continuously tracks resource setting changes over time and evaluates them against internal compliance rules?',
      id: 'Layanan AWS mana yang terus melacak perubahan pengaturan resource dari waktu ke waktu dan mengevaluasinya terhadap aturan kepatuhan internal?'
    },
    options: [
      { en: 'AWS Config', id: 'AWS Config' },
      { en: 'AWS CloudTrail', id: 'AWS CloudTrail' },
      { en: 'Amazon Macie', id: 'Amazon Macie' },
      { en: 'AWS Artifact', id: 'AWS Artifact' }
    ],
    answer: 0,
    why: {
      en: 'AWS Config continuously records resource configuration histories and evaluates them against desired compliance rules, alerting teams when resource settings drift out of compliance.',
      id: 'AWS Config terus merekam riwayat konfigurasi resource dan mengevaluasinya terhadap aturan kepatuhan, lalu memberi peringatan jika pengaturan resource menyimpang.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'AWS CloudTrail logs who performed account actions, whereas AWS Config tracks resource setting history and evaluates rule compliance.', id: 'AWS CloudTrail mencatat siapa yang melakukan tindakan, sedangkan AWS Config melacak riwayat pengaturan resource dan mengecek kepatuhan aturan.' },
      { en: 'Amazon Macie discovers sensitive personal data stored inside Amazon S3 objects rather than tracking resource setting history.', id: 'Amazon Macie menemukan data pribadi sensitif di dalam objek S3, bukan melacak riwayat perubahan pengaturan resource.' },
      { en: 'AWS Artifact provides AWS-level compliance reports rather than evaluating your account resource settings.', id: 'AWS Artifact menyediakan laporan kepatuhan milik AWS, bukan mengevaluasi pengaturan resource akunmu.' }
    ],
    keywords: [
      ['tracks resource setting changes over time', 'melacak perubahan pengaturan resource dari waktu ke waktu', 'Riwayat pengaturan resource -> AWS Config'],
      ['evaluates them against internal compliance rules', 'mengevaluasi terhadap aturan kepatuhan', 'Cek kepatuhan aturan -> AWS Config']
    ],
    tip: {
      en: 'Track resource setting history & evaluate compliance rules -> AWS Config',
      id: 'Rekam riwayat pengaturan resource & cek kepatuhan aturan -> AWS Config'
    }
  },
  {
    id: 'clf-d2-12',
    domain: 2,
    task: '2.2',
    source: 'https://docs.aws.amazon.com/guardduty/latest/ug/what-is-guardduty.html',
    q: {
      en: 'Which AWS service provides continuous threat detection to identify malicious activity and unauthorized behavior across AWS accounts?',
      id: 'Layanan AWS mana yang menyediakan deteksi ancaman berkelanjutan untuk mengidentifikasi aktivitas berbahaya dan perilaku tidak sah di akun AWS?'
    },
    options: [
      { en: 'AWS WAF', id: 'AWS WAF' },
      { en: 'Amazon GuardDuty', id: 'Amazon GuardDuty' },
      { en: 'AWS Certificate Manager (ACM)', id: 'AWS Certificate Manager (ACM)' },
      { en: 'AWS Key Management Service (AWS KMS)', id: 'AWS Key Management Service (AWS KMS)' }
    ],
    answer: 1,
    why: {
      en: 'Amazon GuardDuty is a managed threat detection service that continuously monitors AWS accounts, workloads, and data using machine learning and threat intelligence to spot malicious activity and unauthorized behavior.',
      id: 'Amazon GuardDuty adalah layanan deteksi ancaman terkelola yang terus memantau akun, beban kerja, dan data AWS memakai machine learning dan intelijen ancaman untuk mendeteksi aktivitas berbahaya dan perilaku tidak sah.'
    },
    wrong: [
      { en: 'AWS WAF filters incoming HTTP/HTTPS web requests rather than continuously monitoring accounts for broader malicious behavior.', id: 'AWS WAF menyaring permintaan web HTTP/HTTPS, bukan memantau akun secara menyeluruh untuk perilaku berbahaya.' },
      { en: '', id: '' },
      { en: 'ACM provisions and renews SSL/TLS certificates for encryption in transit, not threat detection.', id: 'ACM menyediakan dan memperpanjang sertifikat SSL/TLS untuk enkripsi in transit, bukan deteksi ancaman.' },
      { en: 'AWS KMS manages cryptographic encryption keys rather than monitoring for malicious account activity.', id: 'AWS KMS mengelola kunci enkripsi, bukan memantau aktivitas akun berbahaya.' }
    ],
    keywords: [
      ['continuous threat detection', 'deteksi ancaman berkelanjutan', 'Kata kunci utama Amazon GuardDuty'],
      ['malicious activity and unauthorized behavior', 'aktivitas berbahaya dan perilaku tidak sah', 'Deteksi cerdas -> Amazon GuardDuty']
    ],
    tip: {
      en: 'Continuous ML-powered threat detection across accounts -> Amazon GuardDuty',
      id: 'Deteksi ancaman cerdas berkelanjutan di akun AWS -> Amazon GuardDuty'
    }
  },
  {
    id: 'clf-d2-13',
    domain: 2,
    task: '2.2',
    source: 'https://docs.aws.amazon.com/inspector/latest/user/what-is-inspector.html',
    q: {
      en: 'Which AWS service automatically scans Amazon EC2 instances, container images, and AWS Lambda functions for software vulnerabilities?',
      id: 'Layanan AWS mana yang otomatis memindai instance Amazon EC2, image container, dan fungsi AWS Lambda untuk menemukan kerentanan software?'
    },
    options: [
      { en: 'Amazon Macie', id: 'Amazon Macie' },
      { en: 'Amazon Detective', id: 'Amazon Detective' },
      { en: 'Amazon Inspector', id: 'Amazon Inspector' },
      { en: 'AWS Shield', id: 'AWS Shield' }
    ],
    answer: 2,
    why: {
      en: 'Amazon Inspector automatically discovers and continuously scans Amazon EC2 instances, Amazon ECR container images, and AWS Lambda functions for software vulnerabilities and unintended network exposure.',
      id: 'Amazon Inspector secara otomatis memindai instance EC2, image container ECR, dan fungsi Lambda terus-menerus untuk mendeteksi kerentanan software dan eksposur jaringan tak disengaja.'
    },
    wrong: [
      { en: 'Amazon Macie scans Amazon S3 buckets for sensitive personal data, not software vulnerabilities in EC2 or containers.', id: 'Amazon Macie memindai bucket S3 mencari data sensitif, bukan kerentanan software di EC2 atau container.' },
      { en: 'Amazon Detective helps analysts investigate the root cause of security findings after they are detected.', id: 'Amazon Detective membantu menginvestigasi akar masalah temuan keamanan setelah terdeteksi.' },
      { en: '', id: '' },
      { en: 'AWS Shield protects workloads against DDoS attacks rather than scanning for software vulnerabilities.', id: 'AWS Shield melindungi dari serangan DDoS, bukan memindai kerentanan software.' }
    ],
    keywords: [
      ['automatically scans', 'otomatis memindai', 'Ciri khas Amazon Inspector'],
      ['software vulnerabilities', 'kerentanan software', 'Pemindaian EC2, container, Lambda -> Amazon Inspector']
    ],
    tip: {
      en: 'Automated software vulnerability scanning (EC2, ECR, Lambda) -> Amazon Inspector',
      id: 'Pemindaian kerentanan software otomatis (EC2, ECR, Lambda) -> Amazon Inspector'
    }
  },
  {
    id: 'clf-d2-14',
    domain: 2,
    task: '2.2',
    source: 'https://docs.aws.amazon.com/macie/latest/user/what-is-macie.html',
    q: {
      en: 'Which AWS service uses machine learning to automatically discover and classify sensitive personal data in Amazon S3?',
      id: 'Layanan AWS mana yang memakai machine learning untuk otomatis menemukan dan mengklasifikasikan data pribadi sensitif di Amazon S3?'
    },
    options: [
      { en: 'AWS Secrets Manager', id: 'AWS Secrets Manager' },
      { en: 'AWS Config', id: 'AWS Config' },
      { en: 'Amazon GuardDuty', id: 'Amazon GuardDuty' },
      { en: 'Amazon Macie', id: 'Amazon Macie' }
    ],
    answer: 3,
    why: {
      en: 'Amazon Macie uses machine learning and pattern matching to automatically discover, classify, and alert on sensitive data such as PII and financial records stored in Amazon S3.',
      id: 'Amazon Macie memakai machine learning dan pencocokan pola untuk menemukan, mengklasifikasikan, dan memberi peringatan atas data sensitif seperti PII dan data finansial di Amazon S3.'
    },
    wrong: [
      { en: 'AWS Secrets Manager stores and rotates application credentials like database passwords rather than scanning S3 buckets for PII.', id: 'AWS Secrets Manager menyimpan dan merotasi password aplikasi, bukan memindai S3 mencari PII.' },
      { en: 'AWS Config records resource setting changes rather than inspecting S3 file contents for sensitive personal data.', id: 'AWS Config merekam perubahan pengaturan resource, bukan memeriksa isi file S3 mencari data pribadi sensitif.' },
      { en: 'Amazon GuardDuty detects malicious account and network threats rather than classifying PII inside S3 objects.', id: 'Amazon GuardDuty mendeteksi ancaman berbahaya di akun/jaringan, bukan mengklasifikasikan PII di dalam objek S3.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['sensitive personal data', 'data pribadi sensitif', 'PII / data sensitif -> Amazon Macie'],
      ['in Amazon S3', 'di Amazon S3', 'Temukan PII di S3 -> Amazon Macie']
    ],
    tip: {
      en: 'Discover & classify PII / sensitive data in Amazon S3 -> Amazon Macie',
      id: 'Temukan & klasifikasikan PII / data sensitif di Amazon S3 -> Amazon Macie'
    }
  },
  {
    id: 'clf-d2-15',
    domain: 2,
    task: '2.2',
    source: 'https://docs.aws.amazon.com/securityhub/latest/userguide/what-is-securityhub.html',
    q: {
      en: 'Which AWS service aggregates findings from Amazon GuardDuty, Amazon Inspector, and Amazon Macie into a single dashboard?',
      id: 'Layanan AWS mana yang menggabungkan temuan dari Amazon GuardDuty, Amazon Inspector, dan Amazon Macie ke dalam satu dasbor?'
    },
    options: [
      { en: 'AWS Security Hub', id: 'AWS Security Hub' },
      { en: 'Amazon CloudWatch', id: 'Amazon CloudWatch' },
      { en: 'AWS Artifact', id: 'AWS Artifact' },
      { en: 'AWS Directory Service', id: 'AWS Directory Service' }
    ],
    answer: 0,
    why: {
      en: 'AWS Security Hub (including AWS Security Hub CSPM) aggregates findings from services like GuardDuty, Inspector, and Macie into one view and runs automated checks against security standards such as CIS Benchmarks and PCI DSS.',
      id: 'AWS Security Hub (termasuk AWS Security Hub CSPM) menggabungkan temuan dari GuardDuty, Inspector, dan Macie ke satu dasbor serta menjalankan cek standar keamanan otomatis seperti CIS Benchmarks dan PCI DSS.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'Amazon CloudWatch monitors operational metrics and logs rather than aggregating findings across security services and compliance benchmarks.', id: 'Amazon CloudWatch memantau metrik dan log operasional, bukan mengagregasi temuan lintas layanan keamanan dan benchmark.' },
      { en: 'AWS Artifact lets you download AWS compliance documents rather than aggregating live findings across your accounts.', id: 'AWS Artifact untuk mengunduh laporan kepatuhan AWS, bukan dasbor agregasi temuan langsung di akunmu.' },
      { en: 'AWS Directory Service provides managed Microsoft Active Directory rather than finding aggregation.', id: 'AWS Directory Service adalah layanan Active Directory terkelola, bukan dasbor agregasi temuan.' }
    ],
    keywords: [
      ['aggregates findings', 'menggabungkan temuan', 'Ciri utama AWS Security Hub'],
      ['single dashboard', 'satu dasbor', 'Gabungkan GuardDuty, Inspector, Macie -> AWS Security Hub']
    ],
    tip: {
      en: 'Aggregate GuardDuty/Inspector/Macie findings + standards checks -> AWS Security Hub',
      id: 'Gabungkan temuan GuardDuty/Inspector/Macie + cek standar -> AWS Security Hub'
    }
  },
  {
    id: 'clf-d2-16',
    domain: 2,
    task: '2.2',
    source: 'https://docs.aws.amazon.com/kms/latest/developerguide/overview.html',
    q: {
      en: 'Which pair of AWS services provides SSL/TLS certificates for data in transit and cryptographic keys for data at rest?',
      id: 'Pasangan layanan AWS mana yang menyediakan sertifikat SSL/TLS untuk data in transit dan kunci kriptografi untuk data at rest?'
    },
    options: [
      { en: 'AWS WAF and AWS Firewall Manager', id: 'AWS WAF dan AWS Firewall Manager' },
      { en: 'AWS Certificate Manager and AWS KMS', id: 'AWS Certificate Manager dan AWS KMS' },
      { en: 'AWS CloudTrail and AWS Config', id: 'AWS CloudTrail dan AWS Config' },
      { en: 'Amazon Cognito and AWS Shield', id: 'Amazon Cognito dan AWS Shield' }
    ],
    answer: 1,
    why: {
      en: 'AWS Certificate Manager (ACM) provisions and renews SSL/TLS certificates for encryption in transit (HTTPS), while AWS Key Management Service (AWS KMS) creates and manages cryptographic keys for encryption at rest across EBS, S3, RDS, and more.',
      id: 'AWS Certificate Manager (ACM) menyediakan dan memperpanjang sertifikat SSL/TLS untuk enkripsi in transit (HTTPS), sedangkan AWS KMS membuat dan mengelola kunci kriptografi untuk enkripsi at rest di EBS, S3, RDS, dan layanan lain.'
    },
    wrong: [
      { en: 'AWS WAF filters web requests and Firewall Manager manages firewall policies across accounts; neither issues TLS certificates or encryption keys.', id: 'AWS WAF menyaring permintaan web dan Firewall Manager mengelola aturan firewall lintas akun; keduanya bukan penerbit sertifikat TLS atau kunci enkripsi.' },
      { en: '', id: '' },
      { en: 'CloudTrail and Config provide activity auditing and configuration tracking rather than TLS certificates or encryption keys.', id: 'CloudTrail dan Config untuk audit aktivitas dan pelacakan konfigurasi, bukan sertifikat TLS atau kunci enkripsi.' },
      { en: 'Cognito manages web and mobile user sign-in and Shield mitigates DDoS attacks rather than managing certificates or encryption keys.', id: 'Cognito untuk autentikasi pengguna dan Shield untuk proteksi DDoS, bukan manajemen sertifikat atau kunci enkripsi.' }
    ],
    keywords: [
      ['SSL/TLS certificates for data in transit', 'sertifikat SSL/TLS untuk data in transit', 'Enkripsi in transit -> AWS Certificate Manager (ACM)'],
      ['cryptographic keys for data at rest', 'kunci kriptografi untuk data at rest', 'Kunci enkripsi terkelola -> AWS KMS']
    ],
    tip: {
      en: 'In transit (SSL/TLS certs) -> ACM | At rest (cryptographic keys) -> AWS KMS',
      id: 'In transit (sertifikat TLS) -> ACM | At rest (kunci enkripsi) -> AWS KMS'
    }
  },
  {
    id: 'clf-d2-17',
    domain: 2,
    task: '2.3',
    source: 'https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html',
    q: {
      en: 'An application on Amazon EC2 needs read access to an Amazon S3 bucket. What is the AWS best practice for granting permissions?',
      id: 'Sebuah aplikasi di Amazon EC2 memerlukan akses baca ke bucket Amazon S3. Apa praktik terbaik AWS untuk memberikan izin ini?'
    },
    options: [
      { en: 'Store root user keys on the EC2 instance', id: 'Simpan access key root user di instance EC2' },
      { en: 'Make the Amazon S3 bucket publicly readable', id: 'Buat bucket Amazon S3 dapat dibaca publik' },
      { en: 'Attach an IAM role to the EC2 instance', id: 'Pasang IAM role ke instance EC2 tersebut' },
      { en: 'Hardcode IAM user keys in the source code', id: 'Tulis langsung access key IAM user di kode sumber' }
    ],
    answer: 2,
    why: {
      en: 'Attaching an IAM role to the EC2 instance supplies automatically rotated, temporary credentials without storing long-term access keys on disk or in source code, adhering to least privilege.',
      id: 'Memasang IAM role ke instance EC2 memberikan kredensial sementara yang dirotasi otomatis tanpa menyimpan access key permanen di disk atau kode sumber, sekaligus menerapkan least privilege.'
    },
    wrong: [
      { en: 'Root access keys should never be created or stored on instances; compromising them exposes the entire AWS account.', id: 'Root access key tidak boleh dibuat apalagi disimpan di EC2 karena membahayakan seluruh akun AWS.' },
      { en: 'Making an S3 bucket public exposes internal data to everyone on the internet.', id: 'Membuat bucket S3 publik akan membocorkan data internal ke siapa saja di internet.' },
      { en: '', id: '' },
      { en: 'Hardcoding long-term IAM user keys in source code creates a major credential leak risk.', id: 'Menulis access key IAM secara hardcode di kode sumber berisiko tinggi bocor.' }
    ],
    keywords: [
      ['application on Amazon EC2', 'aplikasi di Amazon EC2', 'Gunakan IAM Role (kredensial sementara), jangan access key statis'],
      ['best practice for granting permissions', 'praktik terbaik memberikan izin', 'Pasang IAM role dengan least privilege']
    ],
    tip: {
      en: 'EC2 / Lambda accessing other AWS services -> Attach an IAM Role (never hardcode keys)',
      id: 'EC2 / Lambda akses layanan AWS lain -> Pasang IAM Role (jangan hardcode key)'
    }
  },
  {
    id: 'clf-d2-18',
    domain: 2,
    task: '2.3',
    source: 'https://docs.aws.amazon.com/IAM/latest/UserGuide/id_root-user.html',
    q: {
      en: 'Which task requires signing in as the AWS account root user instead of using an IAM administrator?',
      id: 'Tugas mana yang mengharuskan masuk sebagai AWS account root user alih-alih menggunakan administrator IAM?'
    },
    options: [
      { en: 'Launching new Amazon EC2 instances in a VPC', id: 'Menjalankan instance Amazon EC2 baru di VPC' },
      { en: 'Viewing monthly spending in AWS Cost Explorer', id: 'Melihat pengeluaran bulanan di AWS Cost Explorer' },
      { en: 'Creating new IAM roles and managed policies', id: 'Membuat IAM role dan managed policy baru' },
      { en: 'Changing the root email or enabling MFA Delete', id: 'Mengubah email root atau mengaktifkan MFA Delete' }
    ],
    answer: 3,
    why: {
      en: 'Sensitive account-level tasks require the root user, including changing root user settings (email or password), enabling Amazon S3 MFA Delete, closing a standalone AWS account, and restoring IAM permissions when locked out.',
      id: 'Tindakan sensitif tingkat akun wajib memakai root user, termasuk mengubah pengaturan root (email atau password), mengaktifkan Amazon S3 MFA Delete, menutup akun AWS mandiri, dan memulihkan izin IAM yang terkunci.'
    },
    wrong: [
      { en: 'Launching EC2 instances and VPC resources is standard daily work done with IAM users or roles.', id: 'Menjalankan EC2 dan resource VPC adalah pekerjaan harian standar lewat IAM.' },
      { en: 'IAM identities can view Billing and Cost Explorer once billing access is granted.', id: 'Identitas IAM bisa diberi akses melihat Billing dan Cost Explorer.' },
      { en: 'IAM administrators routinely create IAM roles and policies without needing the root user.', id: 'Administrator IAM bisa membuat role dan policy tanpa memerlukan root user.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['AWS account root user', 'AWS account root user', 'Tugas khusus root: ubah email/password root, S3 MFA Delete, tutup akun mandiri'],
      ['instead of using an IAM administrator', 'alih-alih administrator IAM', 'Membedakan tugas harian IAM vs tindakan khusus root']
    ],
    tip: {
      en: 'Root-only tasks: change root email/password, close standalone account, restore locked IAM admin, S3 MFA Delete',
      id: 'Tugas khusus Root: ubah email/password root, tutup akun mandiri, pulihkan admin IAM terkunci, S3 MFA Delete'
    }
  },
  {
    id: 'clf-d2-19',
    domain: 2,
    task: '2.3',
    source: 'https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html',
    q: {
      en: 'What is an AWS best practice for protecting the root user of a new AWS account?',
      id: 'Apa praktik terbaik AWS untuk melindungi root user pada akun AWS yang baru dibuat?'
    },
    options: [
      { en: 'Enable MFA and avoid creating root access keys', id: 'Aktifkan MFA dan hindari membuat access key root' },
      { en: 'Create root access keys for emergency access', id: 'Buat access key root untuk akses darurat' },
      { en: 'Delete the root user after creating IAM users', id: 'Hapus root user setelah membuat IAM user' },
      { en: 'Use the root user for daily admin operations', id: 'Gunakan root user untuk operasi admin harian' }
    ],
    answer: 0,
    why: {
      en: 'AWS recommends enabling MFA on the root user, avoiding root access keys, locking away the strong password, and using IAM Identity Center or IAM roles for daily administration.',
      id: 'AWS menyarankan mengaktifkan MFA di root user, menghindari pembuatan access key root, menyimpan password kuat di tempat aman, dan memakai IAM Identity Center atau IAM role untuk administrasi harian.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'Creating root access keys increases account takeover risk; AWS recommends avoiding them completely.', id: 'Membuat access key root meningkatkan risiko pembajakan akun; AWS menyarankan untuk tidak membuatnya sama sekali.' },
      { en: 'The root user cannot be deleted without closing the entire AWS account; instead it should be secured and rarely used.', id: 'Root user tidak bisa dihapus tanpa menutup seluruh akun AWS; solusinya adalah dikunci rapat dan jarang dipakai.' },
      { en: 'Using the root user for daily administration violates least privilege; use IAM roles or IAM Identity Center instead.', id: 'Memakai root user untuk administrasi harian melanggar least privilege; gunakan IAM role atau IAM Identity Center.' }
    ],
    keywords: [
      ['best practice for protecting the root user', 'praktik terbaik melindungi root user', 'Aktifkan MFA + tanpa root access keys'],
      ['new AWS account', 'akun AWS baru', 'Kunci rapat root user sejak awal']
    ],
    tip: {
      en: 'Protect Root: enable MFA + avoid root access keys + use IAM / Identity Center for daily work',
      id: 'Amankan Root: aktifkan MFA + hindari root access keys + pakai IAM / Identity Center harian'
    }
  },
  {
    id: 'clf-d2-20',
    domain: 2,
    task: '2.3',
    source: 'https://docs.aws.amazon.com/singlesignon/latest/userguide/what-is.html',
    q: {
      en: 'A company with dozens of AWS accounts wants employees to sign in once with existing corporate credentials to access all assigned accounts. Which AWS service should it use?',
      id: 'Sebuah perusahaan dengan puluhan akun AWS ingin karyawannya masuk sekali memakai kredensial kantor yang sudah ada untuk mengakses semua akun yang ditugaskan. Layanan AWS mana yang harus dipakai?'
    },
    options: [
      { en: 'Amazon Cognito', id: 'Amazon Cognito' },
      { en: 'AWS IAM Identity Center', id: 'AWS IAM Identity Center' },
      { en: 'AWS Secrets Manager', id: 'AWS Secrets Manager' },
      { en: 'AWS Resource Access Manager (RAM)', id: 'AWS Resource Access Manager (RAM)' }
    ],
    answer: 1,
    why: {
      en: 'AWS IAM Identity Center is the recommended service for centrally managing workforce single sign-on (SSO) across multiple AWS Organizations accounts and cloud applications using existing corporate credentials.',
      id: 'AWS IAM Identity Center adalah layanan resmi untuk mengelola akses Single Sign-On (SSO) karyawan secara terpusat ke banyak akun AWS Organizations dan aplikasi cloud memakai kredensial kantor.'
    },
    wrong: [
      { en: 'Amazon Cognito manages customer sign-up and sign-in for consumer web and mobile apps, not enterprise workforce access to AWS accounts.', id: 'Amazon Cognito untuk login pengguna aplikasi web/mobile (pelanggan akhir), bukan SSO karyawan ke banyak akun AWS.' },
      { en: '', id: '' },
      { en: 'AWS Secrets Manager stores and rotates database credentials and API keys, not workforce single sign-on.', id: 'AWS Secrets Manager menyimpan dan merotasi password/API key, bukan layanan SSO karyawan.' },
      { en: 'AWS RAM shares VPC subnets and AWS resources across accounts rather than handling employee sign-in.', id: 'AWS RAM membagikan resource seperti subnet antar akun, bukan mengatur login karyawan.' }
    ],
    keywords: [
      ['dozens of AWS accounts', 'puluhan akun AWS', 'Akses multi-akun karyawan -> AWS IAM Identity Center'],
      ['sign in once with existing corporate credentials', 'masuk sekali dengan kredensial kantor', 'Federasi SSO -> AWS IAM Identity Center']
    ],
    tip: {
      en: 'Workforce SSO across multiple AWS Organizations accounts -> AWS IAM Identity Center',
      id: 'SSO karyawan ke banyak akun AWS Organizations -> AWS IAM Identity Center'
    }
  },
  {
    id: 'clf-d2-21',
    domain: 2,
    task: '2.3',
    source: 'https://docs.aws.amazon.com/cognito/latest/developerguide/what-is-amazon-cognito.html',
    q: {
      en: 'Which AWS service adds user sign-up, sign-in, and social login for millions of web and mobile app users?',
      id: 'Layanan AWS mana yang menambahkan pendaftaran, login, dan social login bagi jutaan pengguna aplikasi web dan mobile?'
    },
    options: [
      { en: 'AWS IAM Identity Center', id: 'AWS IAM Identity Center' },
      { en: 'AWS Directory Service', id: 'AWS Directory Service' },
      { en: 'Amazon Cognito', id: 'Amazon Cognito' },
      { en: 'AWS Organizations', id: 'AWS Organizations' }
    ],
    answer: 2,
    why: {
      en: 'Amazon Cognito provides scalable customer identity and access management (sign-up, sign-in, MFA, and social identity providers) for millions of web and mobile application users.',
      id: 'Amazon Cognito dirancang khusus untuk autentikasi jutaan pengguna aplikasi web dan mobile, lengkap dengan registrasi, login, MFA, dan login media sosial.'
    },
    wrong: [
      { en: 'AWS IAM Identity Center is designed for internal workforce SSO to AWS accounts, not millions of consumer app users.', id: 'AWS IAM Identity Center ditujukan untuk SSO karyawan internal ke akun AWS, bukan jutaan pengguna aplikasi konsumen.' },
      { en: 'AWS Directory Service runs managed Microsoft Active Directory for corporate domains, not consumer social logins.', id: 'AWS Directory Service untuk Microsoft Active Directory perusahaan, bukan login sosial jutaan konsumen.' },
      { en: '', id: '' },
      { en: 'AWS Organizations manages multiple AWS accounts and consolidated billing, not end-user app authentication.', id: 'AWS Organizations mengelola banyak akun AWS dan tagihan gabungan, bukan autentikasi pengguna aplikasi.' }
    ],
    keywords: [
      ['user sign-up, sign-in, and social login', 'pendaftaran, login, dan social login', 'Fungsi utama Amazon Cognito'],
      ['millions of web and mobile app users', 'jutaan pengguna aplikasi web dan mobile', 'Skala konsumen -> Amazon Cognito']
    ],
    tip: {
      en: 'Web/mobile customer sign-up, sign-in & social login at scale -> Amazon Cognito',
      id: 'Registrasi, login & social login pengguna web/mobile -> Amazon Cognito'
    }
  },
  {
    id: 'clf-d2-22',
    domain: 2,
    task: '2.3',
    source: 'https://docs.aws.amazon.com/secretsmanager/latest/userguide/intro.html',
    q: {
      en: 'Which AWS service securely stores database passwords and automatically rotates them on a schedule?',
      id: 'Layanan AWS mana yang menyimpan password database secara aman dan otomatis merotasinya sesuai jadwal?'
    },
    options: [
      { en: 'AWS Key Management Service', id: 'AWS Key Management Service' },
      { en: 'AWS Certificate Manager', id: 'AWS Certificate Manager' },
      { en: 'AWS CloudTrail', id: 'AWS CloudTrail' },
      { en: 'AWS Secrets Manager', id: 'AWS Secrets Manager' }
    ],
    answer: 3,
    why: {
      en: 'AWS Secrets Manager securely stores database credentials and API keys encrypted at rest and provides built-in automatic password rotation for services like Amazon RDS and Amazon Aurora.',
      id: 'AWS Secrets Manager menyimpan kredensial database dan API key secara terenkripsi serta memiliki fitur bawaan rotasi password otomatis untuk layanan seperti Amazon RDS dan Amazon Aurora.'
    },
    wrong: [
      { en: 'AWS Key Management Service manages cryptographic encryption keys rather than storing or rotating database passwords.', id: 'AWS Key Management Service mengelola kunci enkripsi, bukan menyimpan atau merotasi password database.' },
      { en: 'AWS Certificate Manager issues and renews SSL/TLS certificates rather than managing database credentials.', id: 'AWS Certificate Manager menerbitkan dan memperpanjang sertifikat SSL/TLS, bukan mengelola kredensial database.' },
      { en: 'AWS CloudTrail records account activity audit logs rather than storing or rotating application credentials.', id: 'AWS CloudTrail mencatat log audit aktivitas akun, bukan menyimpan atau merotasi kredensial.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['database passwords', 'password database', 'Kredensial rahasia aplikasi -> AWS Secrets Manager'],
      ['automatically rotates them', 'otomatis merotasinya', 'Fitur unggulan AWS Secrets Manager']
    ],
    tip: {
      en: 'Store DB passwords/API keys + automatic rotation -> AWS Secrets Manager',
      id: 'Simpan password DB/API key + rotasi otomatis -> AWS Secrets Manager'
    }
  },
  {
    id: 'clf-d2-23',
    domain: 2,
    task: '2.3',
    source: 'https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html',
    q: {
      en: 'A junior analyst needs read-only access to one Amazon S3 bucket, so an administrator grants only that permission and nothing more. Which security practice is this?',
      id: 'Seorang analis junior hanya memerlukan akses baca ke satu bucket Amazon S3, sehingga administrator hanya memberikan izin tersebut dan tidak lebih. Praktik keamanan mana ini?'
    },
    options: [
      { en: 'Principle of least privilege', id: 'Principle of least privilege' },
      { en: 'Shared responsibility model', id: 'Shared responsibility model' },
      { en: 'Multi-factor authentication', id: 'Multi-factor authentication' },
      { en: 'Defense in depth at the edge', id: 'Defense in depth at the edge' }
    ],
    answer: 0,
    why: {
      en: 'The principle of least privilege means granting users, groups, or roles only the exact minimum permissions required to perform their specific tasks and nothing more.',
      id: 'Principle of least privilege berarti memberikan izin seminimal mungkin yang benar-benar dibutuhkan untuk menyelesaikan pekerjaan dan tidak lebih.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'The shared responsibility model divides security duties between AWS and the customer rather than scoping individual IAM permissions.', id: 'Shared responsibility model membagi tugas keamanan antara AWS dan pelanggan, bukan membatasi izin IAM per individu.' },
      { en: 'Multi-factor authentication adds an extra sign-in verification step rather than limiting what actions a user can perform.', id: 'Multi-factor authentication menambah lapisan verifikasi login, bukan membatasi izin akses yang diberikan.' },
      { en: 'Edge defense protects traffic with services like CloudFront, WAF, and Shield rather than scoping an IAM policy.', id: 'Pertahanan di edge memakai CloudFront, WAF, dan Shield, bukan pembatasan izin IAM.' }
    ],
    keywords: [
      ['read-only access to one Amazon S3 bucket', 'akses baca ke satu bucket S3', 'Batasi akses seperlunya'],
      ['only that permission and nothing more', 'hanya izin itu dan tidak lebih', 'Definisi Principle of least privilege']
    ],
    tip: {
      en: 'Grant only the exact minimum permissions needed -> Principle of least privilege',
      id: 'Beri izin seminimal mungkin sesuai kebutuhan -> Principle of least privilege'
    }
  },
  {
    id: 'clf-d2-24',
    domain: 2,
    task: '2.3',
    source: 'https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html',
    q: {
      en: 'Twenty developers need identical permissions to deploy AWS Lambda functions and view logs. What is the BEST way to manage their IAM permissions?',
      id: 'Dua puluh developer membutuhkan izin identik untuk men-deploy fungsi AWS Lambda dan melihat log. Apa cara TERBAIK untuk mengelola izin IAM mereka?'
    },
    options: [
      { en: 'Attach an inline policy to each IAM user', id: 'Pasang inline policy ke tiap IAM user' },
      { en: 'Attach a managed policy to a shared IAM group', id: 'Pasang managed policy ke IAM group bersama' },
      { en: 'Share one IAM user login among all developers', id: 'Bagikan satu login IAM user ke semua developer' },
      { en: 'Assign root credentials to the developer team', id: 'Berikan kredensial root kepada tim developer' }
    ],
    answer: 1,
    why: {
      en: 'IAM best practice is to assign permissions to an IAM group using managed policies and place individual IAM users into that group, making updates simple without sharing logins.',
      id: 'Best practice IAM adalah memasang managed policy ke IAM group lalu memasukkan tiap IAM user ke dalamnya, sehingga pembaruan izin mudah tanpa berbagi akun login.'
    },
    wrong: [
      { en: 'Duplicating inline policies across twenty individual users is error-prone and hard to maintain when permissions change.', id: 'Menyalin inline policy ke dua puluh user satu per satu rawan kesalahan dan sulit dirawat saat izin berubah.' },
      { en: '', id: '' },
      { en: 'Sharing a single IAM user breaks individual accountability in AWS CloudTrail audit logs.', id: 'Berbagi satu akun IAM user menghilangkan akuntabilitas individu di log audit AWS CloudTrail.' },
      { en: 'Root credentials must never be shared for daily developer tasks.', id: 'Kredensial root tidak boleh pernah dibagikan untuk tugas developer harian.' }
    ],
    keywords: [
      ['identical permissions', 'izin identik', 'Kelompokkan user dengan izin sama ke dalam IAM group'],
      ['BEST way to manage their IAM permissions', 'cara TERBAIK kelola izin IAM', 'Pasang managed policy ke IAM group']
    ],
    tip: {
      en: 'Multiple users needing the same permissions -> Put users in an IAM Group + attach managed policy',
      id: 'Banyak user dengan izin sama -> Masukkan ke IAM Group + pasang managed policy'
    }
  },
  {
    id: 'clf-d2-25',
    domain: 2,
    task: '2.3',
    source: 'https://docs.aws.amazon.com/systems-manager/latest/userguide/systems-manager-parameter-store.html',
    q: {
      en: 'Which AWS capability stores application configuration data and encrypted secrets in a hierarchy without built-in automatic password rotation?',
      id: 'Kemampuan AWS mana yang menyimpan data konfigurasi aplikasi dan rahasia terenkripsi dalam struktur hierarki tanpa fitur rotasi password otomatis bawaan?'
    },
    options: [
      { en: 'AWS Certificate Manager (ACM)', id: 'AWS Certificate Manager (ACM)' },
      { en: 'AWS Key Management Service (KMS)', id: 'AWS Key Management Service (KMS)' },
      { en: 'AWS Systems Manager Parameter Store', id: 'AWS Systems Manager Parameter Store' },
      { en: 'AWS Resource Access Manager (RAM)', id: 'AWS Resource Access Manager (RAM)' }
    ],
    answer: 2,
    why: {
      en: 'AWS Systems Manager Parameter Store provides secure, hierarchical storage for configuration data and encrypted secrets, with standard parameters available at no additional charge (unlike Secrets Manager, it does not include built-in password rotation).',
      id: 'AWS Systems Manager Parameter Store menyediakan penyimpanan hierarkis yang aman untuk konfigurasi dan rahasia terenkripsi dengan tier standar gratis (berbeda dari Secrets Manager, tidak ada rotasi password otomatis bawaan).'
    },
    wrong: [
      { en: 'AWS Certificate Manager provisions and renews SSL/TLS certificates rather than storing hierarchical app configuration.', id: 'AWS Certificate Manager menerbitkan dan memperpanjang sertifikat SSL/TLS, bukan menyimpan konfigurasi aplikasi hierarkis.' },
      { en: 'AWS KMS manages cryptographic keys used for encryption rather than acting as a hierarchical configuration store.', id: 'AWS KMS mengelola kunci enkripsi, bukan tempat penyimpanan konfigurasi hierarkis.' },
      { en: '', id: '' },
      { en: 'AWS RAM shares AWS resources across accounts rather than storing application configuration data.', id: 'AWS RAM membagikan resource AWS lintas akun, bukan menyimpan data konfigurasi aplikasi.' }
    ],
    keywords: [
      ['application configuration data', 'data konfigurasi aplikasi', 'Fungsi utama Systems Manager Parameter Store'],
      ['hierarchy without built-in automatic password rotation', 'hierarki tanpa rotasi password otomatis bawaan', 'Pembeda Parameter Store vs Secrets Manager']
    ],
    tip: {
      en: 'Hierarchical config & secrets (no built-in auto-rotation) -> Systems Manager Parameter Store',
      id: 'Konfigurasi & rahasia hierarkis (tanpa auto-rotasi bawaan) -> Systems Manager Parameter Store'
    }
  },
  {
    id: 'clf-d2-26',
    domain: 2,
    task: '2.4',
    source: 'https://docs.aws.amazon.com/waf/latest/developerguide/waf-chapter.html',
    q: {
      en: 'Which AWS service filters web traffic to block common exploits such as SQL injection and cross-site scripting?',
      id: 'Layanan AWS mana yang menyaring traffic web untuk memblokir serangan umum seperti SQL injection dan cross-site scripting?'
    },
    options: [
      { en: 'AWS Shield Standard', id: 'AWS Shield Standard' },
      { en: 'Amazon Inspector', id: 'Amazon Inspector' },
      { en: 'AWS Network ACL', id: 'AWS Network ACL' },
      { en: 'AWS WAF', id: 'AWS WAF' }
    ],
    answer: 3,
    why: {
      en: 'AWS WAF (Web Application Firewall) inspects HTTP/HTTPS web requests on CloudFront, Application Load Balancer, and API Gateway to block common web exploits such as SQL injection and cross-site scripting (XSS).',
      id: 'AWS WAF (Web Application Firewall) memeriksa permintaan web HTTP/HTTPS di CloudFront, Application Load Balancer, dan API Gateway untuk memblokir serangan seperti SQL injection dan XSS.'
    },
    wrong: [
      { en: 'AWS Shield Standard mitigates network and transport DDoS attacks rather than filtering SQL injection or cross-site scripting payloads.', id: 'AWS Shield Standard menahan serangan DDoS jaringan, bukan menyaring serangan aplikasi seperti SQL injection atau XSS.' },
      { en: 'Amazon Inspector scans compute workloads for software vulnerabilities rather than filtering live web traffic.', id: 'Amazon Inspector memindai kerentanan software, bukan menyaring traffic web secara langsung.' },
      { en: 'Network ACLs filter IP addresses and ports at the subnet level and cannot inspect web requests for SQL injection or XSS.', id: 'Network ACL hanya menyaring IP dan port di level subnet, tidak bisa memeriksa isi permintaan web untuk SQLi atau XSS.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['filters web traffic', 'menyaring traffic web', 'Web Application Firewall -> AWS WAF'],
      ['SQL injection and cross-site scripting', 'SQL injection dan cross-site scripting', 'Serangan web umum -> AWS WAF']
    ],
    tip: {
      en: 'Block SQL injection, XSS, and web application attacks -> AWS WAF',
      id: 'Blokir SQL injection, XSS, dan serangan aplikasi web -> AWS WAF'
    }
  },
  {
    id: 'clf-d2-27',
    domain: 2,
    task: '2.4',
    source: 'https://docs.aws.amazon.com/waf/latest/developerguide/shield-chapter.html',
    q: {
      en: 'Which AWS service provides enhanced DDoS mitigation, 24/7 response team support, and cost protection against scaling charges?',
      id: 'Layanan AWS mana yang menyediakan mitigasi DDoS lanjutan, dukungan tim respons 24/7, dan proteksi biaya terhadap lonjakan scaling?'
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
      { en: 'AWS Shield Standard is automatic at no extra cost for basic DDoS protection, but it does not include 24/7 response team access or DDoS cost protection.', id: 'AWS Shield Standard gratis untuk proteksi DDoS dasar, tetapi tidak menyertakan akses tim respons 24/7 maupun proteksi biaya scaling.' },
      { en: 'Amazon GuardDuty detects threats in account telemetry but does not mitigate DDoS traffic or offer DDoS cost protection.', id: 'Amazon GuardDuty mendeteksi ancaman di telemetri akun, bukan memitigasi DDoS atau memberi proteksi biaya.' },
      { en: 'AWS Trusted Advisor provides best-practice account checks rather than active DDoS mitigation.', id: 'AWS Trusted Advisor memberi rekomendasi best practice akun, bukan mitigasi DDoS aktif.' }
    ],
    keywords: [
      ['enhanced DDoS mitigation', 'mitigasi DDoS lanjutan', 'Layanan proteksi DDoS -> AWS Shield Advanced'],
      ['24/7 response team support', 'dukungan tim respons 24/7', 'Eksklusif di AWS Shield Advanced'],
      ['cost protection against scaling charges', 'proteksi biaya lonjakan scaling', 'Fitur khas AWS Shield Advanced']
    ],
    tip: {
      en: 'DDoS + 24/7 SRT + DDoS scaling cost protection -> AWS Shield Advanced (basic free = Shield Standard)',
      id: 'DDoS + 24/7 SRT + proteksi biaya scaling -> AWS Shield Advanced (dasar gratis = Shield Standard)'
    }
  },
  {
    id: 'clf-d2-28',
    domain: 2,
    task: '2.4',
    source: 'https://docs.aws.amazon.com/waf/latest/developerguide/fms-chapter.html',
    q: {
      en: 'Which AWS service centrally configures and manages AWS WAF rules and security groups across multiple accounts in AWS Organizations?',
      id: 'Layanan AWS mana yang secara terpusat mengatur dan mengelola aturan AWS WAF serta security group di banyak akun dalam AWS Organizations?'
    },
    options: [
      { en: 'AWS Systems Manager', id: 'AWS Systems Manager' },
      { en: 'AWS Firewall Manager', id: 'AWS Firewall Manager' },
      { en: 'AWS Security Hub', id: 'AWS Security Hub' },
      { en: 'Amazon Detective', id: 'Amazon Detective' }
    ],
    answer: 1,
    why: {
      en: 'AWS Firewall Manager integrates with AWS Organizations to centrally configure, roll out, and audit firewall rules (WAF, Shield Advanced, and VPC security groups) across all existing and new accounts.',
      id: 'AWS Firewall Manager terintegrasi dengan AWS Organizations untuk mengatur dan menerapkan aturan firewall (WAF, Shield Advanced, dan VPC security group) secara terpusat ke seluruh akun lama maupun baru.'
    },
    wrong: [
      { en: 'AWS Systems Manager manages server patching and operational parameters rather than multi-account WAF and security group baselines.', id: 'AWS Systems Manager untuk patch server dan parameter operasi, bukan pengelolaan terpusat WAF dan security group lintas akun.' },
      { en: '', id: '' },
      { en: 'AWS Security Hub aggregates security findings and compliance checks rather than centrally deploying firewall rules.', id: 'AWS Security Hub mengumpulkan temuan keamanan, bukan mendeploy aturan firewall lintas akun.' },
      { en: 'Amazon Detective investigates security incident root causes rather than enforcing firewall policies.', id: 'Amazon Detective menginvestigasi akar masalah insiden keamanan, bukan menerapkan aturan firewall.' }
    ],
    keywords: [
      ['centrally configures and manages AWS WAF rules', 'mengatur & mengelola aturan WAF secara terpusat', 'Fungsi inti AWS Firewall Manager'],
      ['across multiple accounts in AWS Organizations', 'di banyak akun dalam AWS Organizations', 'Tata kelola firewall multi-akun -> AWS Firewall Manager']
    ],
    tip: {
      en: 'Centrally manage WAF, Shield Advanced & Security Groups across Organizations -> AWS Firewall Manager',
      id: 'Kelola aturan WAF, Shield & Security Group lintas akun Organizations -> AWS Firewall Manager'
    }
  },
  {
    id: 'clf-d2-29',
    domain: 2,
    task: '2.4',
    source: 'https://docs.aws.amazon.com/marketplace/latest/buyerguide/what-is-marketplace.html',
    q: {
      en: 'Where can a company discover, subscribe to, and deploy third-party firewall software with consolidated AWS billing?',
      id: 'Di mana perusahaan dapat menemukan, berlangganan, dan men-deploy software firewall pihak ketiga dengan tagihan tergabung di AWS?'
    },
    options: [
      { en: 'AWS Artifact', id: 'AWS Artifact' },
      { en: 'AWS Service Catalog', id: 'AWS Service Catalog' },
      { en: 'AWS Marketplace', id: 'AWS Marketplace' },
      { en: 'AWS Knowledge Center', id: 'AWS Knowledge Center' }
    ],
    answer: 2,
    why: {
      en: 'AWS Marketplace is a curated digital catalog where customers can discover, subscribe to, and deploy thousands of third-party software and security products directly onto their AWS bill.',
      id: 'AWS Marketplace adalah katalog digital resmi tempat pelanggan menemukan, berlangganan, dan men-deploy ribuan produk software dan keamanan pihak ketiga yang tagihannya langsung digabung ke tagihan AWS.'
    },
    wrong: [
      { en: 'AWS Artifact provides AWS compliance reports and legal agreements, not third-party firewall software.', id: 'AWS Artifact berisi laporan kepatuhan dan perjanjian AWS, bukan produk firewall pihak ketiga.' },
      { en: 'AWS Service Catalog distributes an organization own pre-approved internal templates rather than serving as a public vendor catalog.', id: 'AWS Service Catalog membagikan katalog template internal perusahaan sendiri, bukan katalog produk vendor pihak ketiga.' },
      { en: '', id: '' },
      { en: 'AWS Knowledge Center hosts troubleshooting articles and FAQs rather than deployable software subscriptions.', id: 'AWS Knowledge Center berisi artikel FAQ dan troubleshooting, bukan langganan software yang bisa di-deploy.' }
    ],
    keywords: [
      ['third-party firewall software', 'software firewall pihak ketiga', 'Produk vendor pihak ketiga -> AWS Marketplace'],
      ['consolidated AWS billing', 'tagihan tergabung di AWS', 'Pembelian & tagihan terintegrasi di AWS Marketplace']
    ],
    tip: {
      en: 'Third-party security software (firewalls, SIEM, antivirus) on your AWS bill -> AWS Marketplace',
      id: 'Produk keamanan pihak ketiga (firewall, SIEM) dengan tagihan AWS -> AWS Marketplace'
    }
  },
  {
    id: 'clf-d2-30',
    domain: 2,
    task: '2.4',
    source: 'https://docs.aws.amazon.com/awssupport/latest/user/trusted-advisor.html',
    q: {
      en: 'An administrator wants automated checks to flag public Amazon S3 buckets, unrestricted security group ports, and a root account missing MFA. Which AWS service performs these checks?',
      id: 'Seorang administrator menginginkan pemeriksaan otomatis untuk menandai bucket Amazon S3 publik, port security group yang terbuka bebas, dan akun root tanpa MFA. Layanan AWS mana yang melakukan pemeriksaan ini?'
    },
    options: [
      { en: 'AWS CloudFormation', id: 'AWS CloudFormation' },
      { en: 'Amazon Route 53', id: 'Amazon Route 53' },
      { en: 'AWS Systems Manager', id: 'AWS Systems Manager' },
      { en: 'AWS Trusted Advisor', id: 'AWS Trusted Advisor' }
    ],
    answer: 3,
    why: {
      en: 'AWS Trusted Advisor inspects your AWS environment and flags security best-practice gaps, including public S3 buckets, unrestricted security group ports, missing MFA on the root account, and exposed access keys.',
      id: 'AWS Trusted Advisor memeriksa akun AWS dan menandai celah best practice keamanan, seperti bucket S3 publik, port security group terbuka bebas, root tanpa MFA, dan access key yang terekspos.'
    },
    wrong: [
      { en: 'AWS CloudFormation provisions infrastructure from templates rather than auditing live accounts for open ports and root MFA.', id: 'AWS CloudFormation membuat infrastruktur dari template, bukan memeriksa port terbuka atau MFA root.' },
      { en: 'Amazon Route 53 provides DNS routing and domain registration, not security posture checks.', id: 'Amazon Route 53 adalah layanan DNS dan domain, bukan pemeriksa celah keamanan akun.' },
      { en: 'AWS Systems Manager manages server patching and operational tasks rather than account-wide root MFA and public bucket advisory checks.', id: 'AWS Systems Manager untuk patch server dan operasi, bukan pemeriksaan saran best practice seperti MFA root.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['public Amazon S3 buckets', 'bucket Amazon S3 publik', 'Cek keamanan klasik AWS Trusted Advisor'],
      ['root account missing MFA', 'akun root tanpa MFA', 'Cek keamanan dasar Trusted Advisor']
    ],
    tip: {
      en: 'Check public S3, open ports, root MFA, exposed keys -> AWS Trusted Advisor',
      id: 'Cek S3 publik, port terbuka, MFA root, key terekspos -> AWS Trusted Advisor'
    }
  },
  {
    id: 'clf-d2-31',
    domain: 2,
    task: '2.4',
    source: 'https://repost.aws/knowledge-center',
    q: {
      en: 'Which official AWS resource provides curated answers and troubleshooting guidance for frequently asked customer questions?',
      id: 'Sumber resmi AWS mana yang menyediakan jawaban terkurasi dan panduan troubleshooting untuk pertanyaan pelanggan yang sering diajukan?'
    },
    options: [
      { en: 'AWS Knowledge Center', id: 'AWS Knowledge Center' },
      { en: 'AWS Pricing Calculator', id: 'AWS Pricing Calculator' },
      { en: 'AWS Well-Architected Tool', id: 'AWS Well-Architected Tool' },
      { en: 'AWS Management Console', id: 'AWS Management Console' }
    ],
    answer: 0,
    why: {
      en: 'The AWS Knowledge Center (available on AWS re:Post) publishes official, curated articles and troubleshooting guidance answering the most frequently asked customer questions across AWS services.',
      id: 'AWS Knowledge Center (tersedia di AWS re:Post) menerbitkan artikel resmi terkurasi dan panduan troubleshooting yang menjawab pertanyaan pelanggan yang paling sering diajukan di layanan AWS.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'AWS Pricing Calculator estimates projected cloud costs rather than publishing troubleshooting articles.', id: 'AWS Pricing Calculator memperkirakan biaya cloud, bukan menerbitkan artikel troubleshooting.' },
      { en: 'AWS Well-Architected Tool reviews workloads against architectural pillars rather than acting as a troubleshooting FAQ library.', id: 'AWS Well-Architected Tool meninjau beban kerja terhadap pilar arsitektur, bukan perpustakaan FAQ troubleshooting.' },
      { en: 'The AWS Management Console is the web interface for managing AWS resources rather than a curated FAQ and troubleshooting knowledge base.', id: 'AWS Management Console adalah antarmuka web untuk mengelola resource AWS, bukan basis pengetahuan FAQ dan troubleshooting.' }
    ],
    keywords: [
      ['curated answers and troubleshooting guidance', 'jawaban terkurasi dan panduan troubleshooting', 'Fungsi utama AWS Knowledge Center'],
      ['frequently asked customer questions', 'pertanyaan pelanggan yang sering diajukan', 'Portal FAQ resmi -> AWS Knowledge Center']
    ],
    tip: {
      en: 'Official AWS FAQs and troubleshooting articles -> AWS Knowledge Center',
      id: 'Artikel FAQ dan troubleshooting resmi AWS -> AWS Knowledge Center'
    }
  },
  {
    id: 'clf-d2-32',
    domain: 2,
    task: '2.4',
    source: 'https://docs.aws.amazon.com/ram/latest/userguide/what-is.html',
    q: {
      en: 'Which AWS service securely shares VPC subnets and AWS Transit Gateways across multiple accounts without duplicating them?',
      id: 'Layanan AWS mana yang membagikan subnet VPC dan AWS Transit Gateway secara aman lintas banyak akun tanpa menduplikasinya?'
    },
    options: [
      { en: 'AWS Certificate Manager (ACM)', id: 'AWS Certificate Manager (ACM)' },
      { en: 'AWS Resource Access Manager (AWS RAM)', id: 'AWS Resource Access Manager (AWS RAM)' },
      { en: 'Amazon Macie', id: 'Amazon Macie' },
      { en: 'AWS CloudHSM', id: 'AWS CloudHSM' }
    ],
    answer: 1,
    why: {
      en: 'AWS Resource Access Manager (AWS RAM) lets you securely share supported AWS resources, such as VPC subnets and Transit Gateways, across AWS accounts or within AWS Organizations without duplicating them.',
      id: 'AWS Resource Access Manager (AWS RAM) memungkinkan kamu membagikan resource AWS yang didukung, seperti subnet VPC dan Transit Gateway, secara aman lintas akun atau di dalam AWS Organizations tanpa duplikasi.'
    },
    wrong: [
      { en: 'ACM manages SSL/TLS certificates rather than sharing VPC subnets or Transit Gateways across accounts.', id: 'ACM mengelola sertifikat SSL/TLS, bukan membagikan subnet VPC atau Transit Gateway lintas akun.' },
      { en: '', id: '' },
      { en: 'Amazon Macie discovers sensitive data in S3 rather than sharing network resources across accounts.', id: 'Amazon Macie menemukan data sensitif di S3, bukan membagikan resource jaringan lintas akun.' },
      { en: 'AWS CloudHSM provides dedicated hardware cryptographic modules rather than multi-account resource sharing.', id: 'AWS CloudHSM adalah hardware enkripsi khusus, bukan layanan berbagi resource antar akun.' }
    ],
    keywords: [
      ['shares VPC subnets and AWS Transit Gateways', 'membagikan subnet VPC dan Transit Gateway', 'Contoh paling umum penggunaan AWS RAM'],
      ['across multiple accounts without duplicating', 'lintas banyak akun tanpa duplikasi', 'Fungsi utama AWS Resource Access Manager (AWS RAM)']
    ],
    tip: {
      en: 'Share subnets, Transit Gateways & resources securely across AWS accounts -> AWS RAM',
      id: 'Bagikan subnet, Transit Gateway & resource aman lintas akun -> AWS RAM'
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
      en: 'Which AWS Cloud advantage lets teams create test environments quickly and discard them immediately after short experiments?',
      id: 'Keunggulan AWS Cloud mana yang memungkinkan tim membuat lingkungan uji dengan cepat dan langsung menghapusnya setelah eksperimen singkat?'
    },
    options: [
      { en: 'Speed and agility', id: 'Speed and agility' },
      { en: 'High availability', id: 'High availability' },
      { en: 'Fault tolerance', id: 'Fault tolerance' },
      { en: 'Data sovereignty', id: 'Data sovereignty' }
    ],
    answer: 0,
    why: {
      en: 'Speed and agility means teams can provision IT resources in minutes instead of waiting weeks for hardware procurement, making experimentation fast and low-cost.',
      id: 'Speed and agility berarti tim bisa menyiapkan resource IT dalam hitungan menit tanpa menunggu berminggu-minggu untuk pengadaan hardware, sehingga eksperimen jauh lebih cepat dan murah.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'High availability keeps production workloads online with minimal downtime rather than speeding up experiment provisioning.', id: 'High availability fokus menjaga aplikasi tetap aktif dengan downtime minimal, bukan kecepatan mencoba eksperimen.' },
      { en: 'Fault tolerance keeps a system operating uninterrupted even when components fail, not spinning up disposable test environments.', id: 'Fault tolerance menjaga sistem tetap jalan saat komponen rusak, bukan soal cepat membuat dan membuang environment tes.' },
      { en: 'Data sovereignty governs where data is stored under local laws rather than provisioning speed.', id: 'Data sovereignty mengatur lokasi penyimpanan data sesuai hukum setempat, bukan kecepatan eksperimen.' }
    ],
    keywords: [
      ['create test environments quickly', 'buat lingkungan uji dengan cepat', 'Cepat mencoba eksperimen -> Speed and agility'],
      ['short experiments', 'eksperimen singkat', 'Keunggulan cloud: speed and agility']
    ],
    tip: {
      en: 'Provision and discard test environments quickly -> Speed and agility',
      id: 'Buat dan hapus lingkungan uji dengan cepat -> Speed and agility'
    }
  },
  {
    id: 'cq-02',
    domain: 1,
    task: '1.2',
    source: 'https://docs.aws.amazon.com/wellarchitected/latest/framework/ops-design-principles.html',
    q: {
      en: 'Which AWS Well-Architected Framework pillar recommends anticipating failure through game days and refining runbooks after every incident?',
      id: 'Pilar AWS Well-Architected Framework mana yang menganjurkan antisipasi kegagalan melalui game day dan penyempurnaan runbook setelah setiap insiden?'
    },
    options: [
      { en: 'Sustainability', id: 'Sustainability' },
      { en: 'Operational Excellence', id: 'Operational Excellence' },
      { en: 'Cost Optimization', id: 'Cost Optimization' },
      { en: 'Performance Efficiency', id: 'Performance Efficiency' }
    ],
    answer: 1,
    why: {
      en: 'The Operational Excellence pillar recommends anticipating failure (such as running game days), learning from all operational events, and refining runbooks regularly.',
      id: 'Pilar Operational Excellence menganjurkan antisipasi kegagalan (seperti menjalankan game day), belajar dari setiap kejadian operasional, dan menyempurnakan runbook secara rutin.'
    },
    wrong: [
      { en: 'Sustainability focuses on minimizing environmental impact and energy usage of cloud workloads.', id: 'Sustainability fokus mengurangi dampak lingkungan dan konsumsi energi workload cloud.' },
      { en: '', id: '' },
      { en: 'Cost Optimization focuses on avoiding unnecessary spend and matching capacity to business value.', id: 'Cost Optimization fokus menghindari pemborosan biaya, bukan cara melatih kesiapan insiden dan runbook.' },
      { en: 'Performance Efficiency focuses on selecting the right compute, storage, and database resources for speed.', id: 'Performance Efficiency fokus memilih resource yang tepat demi kinerja optimal.' }
    ],
    keywords: [
      ['anticipating failure through game days', 'antisipasi kegagalan melalui game day', 'Prinsip utama Operational Excellence'],
      ['refining runbooks after every incident', 'penyempurnaan runbook setelah insiden', 'Belajar dari insiden -> Operational Excellence']
    ],
    tip: {
      en: 'Anticipate failure (game days) + continually refine runbooks -> Operational Excellence',
      id: 'Antisipasi kegagalan (game day) + perbaikan runbook rutin -> Operational Excellence'
    }
  },
  {
    id: 'cq-03',
    domain: 1,
    task: '1.3',
    source: 'https://docs.aws.amazon.com/whitepapers/latest/overview-aws-cloud-adoption-framework/foundational-capabilities.html',
    q: {
      en: 'In an AWS CAF migration, one team trains staff on cloud skills while another builds a standardized multi-account landing environment. Which AWS CAF perspectives cover these two workstreams?',
      id: 'Dalam migrasi AWS CAF, satu tim melatih staf tentang keterampilan cloud sementara tim lain membangun landing environment multi-akun yang terstandar. Perspektif AWS CAF mana yang mencakup kedua pekerjaan ini?'
    },
    options: [
      { en: 'Business and Governance', id: 'Business dan Governance' },
      { en: 'Governance and Operations', id: 'Governance dan Operations' },
      { en: 'People and Platform', id: 'People dan Platform' },
      { en: 'Business and Operations', id: 'Business dan Operations' }
    ],
    answer: 2,
    why: {
      en: 'The People perspective focuses on workforce readiness, culture, and closing skills gaps, while the Platform perspective builds the enterprise-grade technical foundation such as multi-account landing zones.',
      id: 'Perspektif People fokus pada kesiapan SDM, budaya, dan pelatihan, sedangkan perspektif Platform membangun fondasi teknis seperti landing environment multi-akun.'
    },
    wrong: [
      { en: 'Business aligns cloud investments with business value and Governance orchestrates compliance, risk, and financial controls.', id: 'Business menyelaraskan nilai bisnis dan Governance mengatur tata kelola, risiko, serta kontrol keuangan.' },
      { en: 'Operations focuses on day-to-day workload health and observability rather than closing staff training gaps or building the landing platform.', id: 'Operations fokus menjaga kesehatan operasional harian, bukan pelatihan SDM dan arsitektur fondasi teknis.' },
      { en: '', id: '' },
      { en: 'Business and Operations do not cover workforce skills development or platform architecture foundations.', id: 'Business dan Operations tidak mencakup pengembangan keahlian SDM maupun pembangunan fondasi teknis.' }
    ],
    keywords: [
      ['trains staff on cloud skills', 'melatih staf tentang keterampilan cloud', 'Pelatihan dan SDM -> People perspective'],
      ['standardized multi-account landing environment', 'landing environment multi-akun terstandar', 'Fondasi teknis -> Platform perspective']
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
      en: 'Which migration strategy involves re-architecting an application using cloud-native features to add new capabilities and improve agility?',
      id: 'Strategi migrasi mana yang melibatkan perancangan ulang arsitektur aplikasi menggunakan fitur cloud-native untuk menambah kapabilitas baru dan meningkatkan kelincahan?'
    },
    options: [
      { en: 'Rehost', id: 'Rehost' },
      { en: 'Relocate', id: 'Relocate' },
      { en: 'Retain', id: 'Retain' },
      { en: 'Refactor', id: 'Refactor' }
    ],
    answer: 3,
    why: {
      en: 'Refactor (or re-architect) redesigns and modifies an application using cloud-native features such as microservices or serverless to add features, improve scaling, or boost agility.',
      id: 'Refactor (re-architect) merancang ulang dan memodifikasi aplikasi memakai fitur cloud-native seperti microservices atau serverless untuk menambah fitur, meningkatkan skala, atau mempercepat kelincahan.'
    },
    wrong: [
      { en: 'Rehost moves an application to the cloud as-is without modifying its code or architecture.', id: 'Rehost memindahkan aplikasi apa adanya ke cloud tanpa mengubah kode atau arsitekturnya.' },
      { en: 'Relocate moves workloads at the hypervisor level without rewriting or redesigning applications.', id: 'Relocate memindahkan beban kerja di level hypervisor tanpa menulis atau merancang ulang aplikasi.' },
      { en: 'Retain keeps an application in its source environment for now rather than redesigning it for the cloud.', id: 'Retain mempertahankan aplikasi di lingkungan asal untuk sementara waktu, bukan merancangnya ulang untuk cloud.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['re-architecting an application', 'perancangan ulang arsitektur aplikasi', 'Definisi utama Refactor'],
      ['cloud-native features', 'fitur cloud-native', 'Merombak aplikasi menjadi cloud-native -> Refactor']
    ],
    tip: {
      en: 'Re-architect and rewrite using cloud-native features -> Refactor',
      id: 'Rancang ulang dan ubah kode menjadi cloud-native -> Refactor'
    }
  },
  {
    id: 'cq-05',
    domain: 1,
    task: '1.3',
    source: 'https://docs.aws.amazon.com/prescriptive-guidance/latest/large-migration-guide/migration-strategies.html',
    q: {
      en: 'Which 7 Rs migration strategy moves an on-premises virtualization platform to AWS at the hypervisor level without rewriting applications?',
      id: 'Strategi migrasi 7 Rs mana yang memindahkan platform virtualisasi on-premises ke AWS pada level hypervisor tanpa menulis ulang aplikasi?'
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
      id: 'Relocate memindahkan seluruh platform virtualisasi di level hypervisor ke cloud sekaligus tanpa menulis ulang aplikasi atau membeli hardware baru.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'Refactor re-architects and rewrites application code using cloud-native features.', id: 'Refactor merancang dan menulis ulang kode aplikasi memakai fitur cloud-native.' },
      { en: 'Repurchase replaces an existing application with a different commercial or SaaS product.', id: 'Repurchase mengganti aplikasi lama dengan produk komersial atau SaaS baru.' },
      { en: 'Retire turns off applications that are no longer useful instead of migrating them.', id: 'Retire mematikan aplikasi yang tidak dibutuhkan lagi, bukan memindahkannya.' }
    ],
    keywords: [
      ['on-premises virtualization platform', 'platform virtualisasi on-premises', 'Pindah platform virtualisasi sekaligus -> Relocate'],
      ['hypervisor level without rewriting', 'level hypervisor tanpa menulis ulang', 'Ciri khas Relocate']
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
    source: 'https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/security.html',
    q: {
      en: 'When a company uses Amazon DynamoDB, which security task remains the responsibility of the customer?',
      id: 'Ketika perusahaan menggunakan Amazon DynamoDB, tugas keamanan mana yang tetap menjadi tanggung jawab pelanggan?'
    },
    options: [
      { en: 'Patching the underlying database servers', id: 'Memasang patch server database di bawahnya' },
      { en: 'Managing table access and IAM policies', id: 'Mengelola akses tabel dan kebijakan IAM' },
      { en: 'Replacing failed storage drives in racks', id: 'Mengganti drive penyimpanan rusak di rak' },
      { en: 'Securing physical data center facilities', id: 'Mengamankan fasilitas data center fisik' }
    ],
    answer: 1,
    why: {
      en: 'Amazon DynamoDB is a fully managed service where AWS handles server hardware, operating systems, and database software patching, while the customer remains responsible for table access controls, IAM policies, and data classification.',
      id: 'Amazon DynamoDB adalah layanan terkelola penuh di mana AWS mengurus hardware server, sistem operasi, dan patch software database, sedangkan pelanggan tetap bertanggung jawab atas kontrol akses tabel, kebijakan IAM, dan klasifikasi data.'
    },
    wrong: [
      { en: 'AWS patches and maintains the underlying database servers and software for Amazon DynamoDB.', id: 'AWS mem-patch dan merawat server serta software database di bawah Amazon DynamoDB.' },
      { en: '', id: '' },
      { en: 'Replacing failed storage drives in AWS facilities is strictly an AWS responsibility.', id: 'Mengganti drive penyimpanan yang rusak di fasilitas AWS sepenuhnya tanggung jawab AWS.' },
      { en: 'Physical data center security is always managed by AWS under Security OF the Cloud.', id: 'Keamanan fisik data center selalu dikelola oleh AWS di bawah Security OF the Cloud.' }
    ],
    keywords: [
      ['uses Amazon DynamoDB', 'menggunakan Amazon DynamoDB', 'Layanan terkelola penuh: AWS urus server/OS, pelanggan urus akses & data'],
      ['responsibility of the customer', 'tanggung jawab pelanggan', 'Akses tabel dan kebijakan IAM milik pelanggan']
    ],
    tip: {
      en: 'Amazon DynamoDB -> AWS manages servers & OS patching; customer manages table access & IAM',
      id: 'Amazon DynamoDB -> AWS urus server & patch OS; pelanggan kelola akses tabel & IAM'
    }
  },
  {
    id: 'cq-07',
    domain: 2,
    task: '2.2',
    source: 'https://aws.amazon.com/compliance/services-in-scope/',
    q: {
      en: 'Which AWS resource confirms whether a specific AWS service is covered under a regulatory standard such as HIPAA or PCI DSS?',
      id: 'Sumber AWS mana yang memastikan apakah layanan AWS tertentu tercakup dalam standar regulasi seperti HIPAA atau PCI DSS?'
    },
    options: [
      { en: 'AWS Security Hub', id: 'AWS Security Hub' },
      { en: 'AWS Trusted Advisor', id: 'AWS Trusted Advisor' },
      { en: 'AWS Services in Scope', id: 'AWS Services in Scope' },
      { en: 'AWS Cost Explorer', id: 'AWS Cost Explorer' }
    ],
    answer: 2,
    why: {
      en: 'The AWS Services in Scope by Compliance Program resource lists which specific AWS services are eligible or covered under regulatory standards such as HIPAA, PCI DSS, SOC, and ISO.',
      id: 'Sumber AWS Services in Scope by Compliance Program mencantumkan layanan AWS mana saja yang tercakup atau memenuhi syarat untuk standar regulasi seperti HIPAA, PCI DSS, SOC, dan ISO.'
    },
    wrong: [
      { en: 'AWS Security Hub aggregates account security findings rather than listing which AWS services are eligible under HIPAA or PCI DSS.', id: 'AWS Security Hub mengumpulkan temuan keamanan akun, bukan daftar layanan AWS yang tercakup dalam HIPAA atau PCI DSS.' },
      { en: 'AWS Trusted Advisor checks account best practices rather than publishing compliance program service coverage.', id: 'AWS Trusted Advisor memeriksa best practice akun, bukan daftar cakupan layanan per program kepatuhan.' },
      { en: '', id: '' },
      { en: 'AWS Cost Explorer analyzes historical and forecasted cloud spending rather than compliance eligibility.', id: 'AWS Cost Explorer menganalisis riwayat dan proyeksi biaya cloud, bukan cakupan kepatuhan layanan.' }
    ],
    keywords: [
      ['specific AWS service is covered', 'layanan AWS tertentu tercakup', 'Cek daftar AWS Services in Scope'],
      ['regulatory standard such as HIPAA or PCI DSS', 'standar regulasi seperti HIPAA atau PCI DSS', 'Cakupan layanan per program -> AWS Services in Scope']
    ],
    tip: {
      en: 'Check whether an AWS service is covered by HIPAA/PCI/ISO -> AWS Services in Scope',
      id: 'Cek apakah layanan AWS tercakup HIPAA/PCI/ISO -> AWS Services in Scope'
    }
  },
  {
    id: 'cq-08',
    domain: 2,
    task: '2.2',
    source: 'https://docs.aws.amazon.com/vpc/latest/userguide/flow-logs.html',
    q: {
      en: 'Which AWS feature captures information about IP traffic going to and from network interfaces in an Amazon VPC?',
      id: 'Fitur AWS mana yang mencatat informasi tentang lalu lintas IP yang masuk dan keluar dari antarmuka jaringan di dalam Amazon VPC?'
    },
    options: [
      { en: 'AWS CloudTrail', id: 'AWS CloudTrail' },
      { en: 'AWS Config', id: 'AWS Config' },
      { en: 'AWS Artifact', id: 'AWS Artifact' },
      { en: 'VPC Flow Logs', id: 'VPC Flow Logs' }
    ],
    answer: 3,
    why: {
      en: 'VPC Flow Logs capture information about IP traffic going to and from network interfaces in a VPC, including whether traffic was accepted or rejected by security rules.',
      id: 'VPC Flow Logs mencatat informasi lalu lintas IP yang masuk dan keluar dari antarmuka jaringan di VPC, termasuk apakah lalu lintas diterima atau ditolak aturan keamanan.'
    },
    wrong: [
      { en: 'AWS CloudTrail logs account and API activity rather than VPC network interface IP traffic.', id: 'AWS CloudTrail mencatat aktivitas akun dan API, bukan lalu lintas IP antarmuka jaringan VPC.' },
      { en: 'AWS Config records resource setting changes over time rather than capturing VPC IP traffic logs.', id: 'AWS Config merekam perubahan pengaturan resource dari waktu ke waktu, bukan mencatat arus lalu lintas IP VPC.' },
      { en: 'AWS Artifact provides downloadable AWS compliance reports rather than VPC network logging.', id: 'AWS Artifact menyediakan laporan kepatuhan AWS, bukan pencatatan lalu lintas jaringan VPC.' },
      { en: '', id: '' }
    ],
    keywords: [
      ['IP traffic going to and from', 'lalu lintas IP masuk dan keluar', 'Jejak arus jaringan -> VPC Flow Logs'],
      ['network interfaces in an Amazon VPC', 'antarmuka jaringan di Amazon VPC', 'Fitur pencatat trafik VPC -> VPC Flow Logs']
    ],
    tip: {
      en: 'Capture IP traffic metadata for VPC network interfaces -> VPC Flow Logs',
      id: 'Catat metadata lalu lintas IP antarmuka jaringan VPC -> VPC Flow Logs'
    }
  },
  {
    id: 'cq-09',
    domain: 2,
    task: '2.3',
    source: 'https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_policies_scps.html',
    q: {
      en: 'An administrator allows Amazon S3 in an AWS Organizations Service Control Policy (SCP), but an IAM user in a member account still gets Access Denied. Why?',
      id: 'Seorang admin mengizinkan Amazon S3 dalam Service Control Policy (SCP) AWS Organizations, tetapi IAM user di akun anggota tetap mendapat Access Denied. Mengapa?'
    },
    options: [
      { en: 'SCPs only set maximum limits and never grant access', id: 'SCP hanya menetapkan batas maksimum dan tidak memberi akses' },
      { en: 'SCP changes take 24 hours to propagate to accounts', id: 'Perubahan SCP butuh 24 jam untuk aktif di akun' },
      { en: 'Users must enable MFA before an SCP grants access', id: 'Pengguna wajib mengaktifkan MFA agar SCP memberi akses' },
      { en: 'SCPs apply only to billing reports and not access', id: 'SCP hanya berlaku untuk laporan tagihan, bukan akses' }
    ],
    answer: 0,
    why: {
      en: 'In AWS Organizations, an SCP defines the maximum available permissions (a guardrail) for member accounts. It never grants permissions; you must still attach an IAM identity-based or resource-based policy that explicitly allows the action.',
      id: 'Di AWS Organizations, SCP hanya memasang batas atas izin (guardrail) untuk akun anggota dan tidak pernah memberi izin. Pengguna tetap memerlukan kebijakan IAM atau resource policy yang mengizinkan aksi tersebut.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'SCPs never grant permissions regardless of how long you wait; an explicit IAM allow policy is still required.', id: 'SCP tidak pernah memberi izin sampai kapan pun; tetap perlu kebijakan IAM yang mengizinkan.' },
      { en: 'MFA adds an authentication factor rather than making an SCP grant Amazon S3 permissions.', id: 'MFA menambah faktor autentikasi, bukan membuat SCP memberikan izin Amazon S3.' },
      { en: 'SCPs govern maximum IAM permissions across accounts, not billing report filtering.', id: 'SCP mengatur batas maksimum izin akses lintas akun, bukan menyaring laporan tagihan.' }
    ],
    keywords: [
      ['Service Control Policy (SCP)', 'Service Control Policy (SCP)', 'SCP hanya pagar batas atas, tidak memberi izin'],
      ['still gets Access Denied', 'tetap mendapat Access Denied', 'Tetap perlu IAM atau resource policy untuk memberi izin']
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
      en: 'Which AWS IAM feature generates a downloadable CSV listing all users password ages, access key dates, and MFA status?',
      id: 'Fitur AWS IAM mana yang menghasilkan file CSV yang dapat diunduh berisi umur password, tanggal access key, dan status MFA semua pengguna?'
    },
    options: [
      { en: 'AWS Artifact report', id: 'Laporan AWS Artifact' },
      { en: 'IAM credential report', id: 'IAM credential report' },
      { en: 'AWS Cost and Usage Report', id: 'AWS Cost and Usage Report' },
      { en: 'Amazon CloudWatch metrics', id: 'Metrik Amazon CloudWatch' }
    ],
    answer: 1,
    why: {
      en: 'An IAM credential report is an account-level downloadable CSV listing every IAM user and the status of their passwords, access keys, and MFA devices for credential hygiene audits.',
      id: 'IAM credential report menghasilkan satu file CSV tingkat akun yang memuat semua IAM user beserta status password, access key, dan perangkat MFA untuk audit kredensial.'
    },
    wrong: [
      { en: 'AWS Artifact downloads AWS third-party compliance reports rather than your account IAM user credentials.', id: 'AWS Artifact menyediakan dokumen kepatuhan pihak ketiga milik AWS, bukan daftar kredensial IAM user akun Anda.' },
      { en: '', id: '' },
      { en: 'AWS Cost and Usage Report details billing line items rather than IAM password age or MFA status.', id: 'AWS Cost and Usage Report berisi rincian tagihan, bukan umur password atau status MFA IAM.' },
      { en: 'CloudWatch collects operational metrics and logs rather than generating an IAM credential CSV audit.', id: 'CloudWatch mengumpulkan metrik dan log operasional, bukan laporan CSV kredensial IAM.' }
    ],
    keywords: [
      ['downloadable CSV', 'file CSV yang dapat diunduh', 'Format khas IAM credential report'],
      ['password ages, access key dates, and MFA status', 'umur password, tanggal access key, status MFA', 'Audit kredensial pengguna -> IAM credential report']
    ],
    tip: {
      en: 'Downloadable CSV auditing IAM user passwords, access keys & MFA -> IAM credential report',
      id: 'CSV untuk audit password, access key & MFA semua IAM user -> IAM credential report'
    }
  },
  {
    id: 'cq-11',
    domain: 2,
    task: '2.4',
    source: 'https://docs.aws.amazon.com/detective/latest/userguide/what-is-detective.html',
    q: {
      en: 'Which AWS service helps teams analyze and visualize data to investigate the root cause of potential threats?',
      id: 'Layanan AWS mana yang membantu tim menganalisis dan memvisualisasikan data untuk menyelidiki akar penyebab potensi ancaman?'
    },
    options: [
      { en: 'AWS Shield Standard', id: 'AWS Shield Standard' },
      { en: 'AWS Firewall Manager', id: 'AWS Firewall Manager' },
      { en: 'Amazon Detective', id: 'Amazon Detective' },
      { en: 'AWS Secrets Manager', id: 'AWS Secrets Manager' }
    ],
    answer: 2,
    why: {
      en: 'Amazon Detective automatically collects log data from AWS resources and uses analytics and visualizations to help teams investigate and identify the root cause of potential security findings.',
      id: 'Amazon Detective otomatis mengumpulkan data log dari resource AWS serta memakai analitik dan visualisasi untuk membantu tim menyelidiki dan menemukan akar penyebab potensi temuan keamanan.'
    },
    wrong: [
      { en: 'AWS Shield Standard provides automatic DDoS mitigation rather than root-cause investigation visualizations.', id: 'AWS Shield Standard menyediakan mitigasi DDoS otomatis, bukan visualisasi investigasi akar penyebab.' },
      { en: 'AWS Firewall Manager centrally deploys firewall policies across accounts rather than investigating incident root causes.', id: 'AWS Firewall Manager menerapkan kebijakan firewall secara terpusat lintas akun, bukan menyelidiki akar penyebab insiden.' },
      { en: '', id: '' },
      { en: 'AWS Secrets Manager stores and rotates credentials rather than analyzing logs to investigate threats.', id: 'AWS Secrets Manager menyimpan dan merotasi kredensial, bukan menganalisis log untuk menyelidiki ancaman.' }
    ],
    keywords: [
      ['analyze and visualize data', 'menganalisis dan memvisualisasikan data', 'Grafik investigasi -> Amazon Detective'],
      ['investigate the root cause', 'menyelidiki akar penyebab', 'Fungsi inti Amazon Detective']
    ],
    tip: {
      en: 'Investigate and visualize root cause of security findings -> Amazon Detective',
      id: 'Selidiki dan visualisasikan akar penyebab temuan keamanan -> Amazon Detective'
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
      { en: 'Retain the application until licensing permits', id: 'Retain aplikasi hingga ketentuan lisensi memungkinkan' },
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
      { en: 'Rebuild the image using the updated base', id: 'Membangun ulang image memakai base terbaru' },
      { en: 'Maintain physical security at the AWS data center', id: 'Menjaga keamanan fisik di data center AWS' },
      { en: 'Manage the underlying Lambda execution host OS', id: 'Mengelola sistem operasi host eksekusi Lambda' },
      { en: 'Redeploy the updated image to AWS Lambda', id: 'Men-deploy ulang image terbaru ke AWS Lambda' }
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
    source: 'https://docs.aws.amazon.com/artifact/latest/ug/what-is-aws-artifact.html',
    q: {
      en: 'A team needs official third-party audit documents for AWS and confirmation that a specific AWS service meets a regulatory standard. Which two resources provide this? (Select TWO.)',
      id: 'Sebuah tim membutuhkan dokumen audit pihak ketiga resmi untuk AWS dan konfirmasi bahwa layanan AWS tertentu memenuhi standar regulasi. Dua sumber mana yang menyediakannya? (Pilih DUA.)'
    },
    options: [
      { en: 'AWS Artifact', id: 'AWS Artifact' },
      { en: 'AWS Cost Explorer', id: 'AWS Cost Explorer' },
      { en: 'AWS Services in Scope', id: 'AWS Services in Scope' },
      { en: 'Amazon VPC Flow Logs', id: 'Amazon VPC Flow Logs' },
      { en: 'AWS Pricing Calculator', id: 'AWS Pricing Calculator' }
    ],
    answer: [0, 2],
    why: {
      en: 'AWS Artifact provides on-demand downloads of AWS audit and compliance reports (such as SOC and ISO), and the AWS Services in Scope by Compliance Program list confirms whether a specific service is covered.',
      id: 'AWS Artifact menyediakan unduhan laporan audit dan kepatuhan resmi AWS (seperti SOC dan ISO), sedangkan daftar AWS Services in Scope memastikan apakah layanan tertentu tercakup dalam standar tersebut.'
    },
    wrong: [
      { en: '', id: '' },
      { en: 'AWS Cost Explorer analyzes historical and forecasted spending rather than audit assurance.', id: 'AWS Cost Explorer menganalisis riwayat dan proyeksi biaya, bukan jaminan audit.' },
      { en: '', id: '' },
      { en: 'VPC Flow Logs record IP traffic accept/reject metadata rather than AWS compliance coverage.', id: 'VPC Flow Logs mencatat metadata arus IP, bukan laporan atau cakupan kepatuhan AWS.' },
      { en: 'AWS Pricing Calculator estimates projected cloud costs rather than compliance coverage.', id: 'AWS Pricing Calculator memperkirakan biaya cloud, bukan cakupan kepatuhan layanan.' }
    ],
    keywords: [
      ['official third-party audit documents', 'dokumen audit pihak ketiga resmi', 'Unduh laporan SOC/ISO -> AWS Artifact'],
      ['specific AWS service meets a regulatory standard', 'layanan AWS memenuhi standar regulasi', 'Cek daftar layanan -> AWS Services in Scope']
    ],
    tip: {
      en: 'AWS audit reports -> AWS Artifact | Check service coverage -> AWS Services in Scope',
      id: 'Laporan audit AWS -> AWS Artifact | Cek cakupan layanan -> AWS Services in Scope'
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
